// Builds a TrueType font whose glyphs are the exact 1-bit pixel bitmaps that GDI
// produces for a given system font at a given pixel size.
//
// Why: browsers always anti-alias outline fonts. A font whose outlines are made only of
// axis-aligned rectangles on whole-pixel boundaries produces no anti-aliasing at its
// design size or any integer multiple of it, which is what the Citrouille artwork looks
// like. unitsPerEm is 2048 and one pixel is 128 units, so the design size is 16px.

using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Runtime.InteropServices;
using System.Windows.Forms;

public class PixelFont
{
    // One pixel is PX font units and the em is the design size in pixels, so the font is
    // used at font-size:<designPpem>px and every integer multiple of it.
    const int PEN_X = 10;   // where Render draws; glyph x is measured from here
    const int PX = 128;
    static int UPEM = 1408;
    static int DESIGN_PPEM = 11;

    class Glyph
    {
        public int Code;
        public int Advance;               // pixels
        public int Lsb;                   // pixels, from GetCharABCWidths
        public List<int[]> Rects = new List<int[]>();  // x0,y0,x1,y1 in pixels, y up from baseline
        public int XMin, YMin, XMax, YMax;
    }

    // ---------- binary writer, big endian ----------
    class BE
    {
        public MemoryStream M = new MemoryStream();
        public void U8(int v) { M.WriteByte((byte)v); }
        public void U16(int v) { M.WriteByte((byte)(v >> 8)); M.WriteByte((byte)v); }
        public void S16(int v) { U16(v & 0xFFFF); }
        public void U32(long v)
        {
            M.WriteByte((byte)(v >> 24)); M.WriteByte((byte)(v >> 16));
            M.WriteByte((byte)(v >> 8)); M.WriteByte((byte)v);
        }
        public void Tag(string s) { foreach (char c in s) M.WriteByte((byte)c); }
        public void Pad4() { while (M.Length % 4 != 0) M.WriteByte(0); }
        public byte[] A { get { return M.ToArray(); } }
    }

    // The characters of the UI fonts: ASCII, all of Windows-1252, and a few arrows.
    static List<int> LatinChars()
    {
        var chars = new List<int>();
        for (int c = 0x20; c <= 0x7E; c++) chars.Add(c);
        // The whole of Windows-1252 on top of ASCII. That is the set Notepad shows when
        // it is handed bytes that are not text, so a binary file opened as text stays in
        // the pixel font instead of falling back to a real one for half its characters.
        for (int c = 0xA0; c <= 0xFF; c++) chars.Add(c);
        int[] extra = { 0x20AC, 0x201A, 0x0192, 0x201E, 0x2026, 0x2020, 0x2021, 0x02C6,
                        0x2030, 0x0160, 0x2039, 0x0152, 0x017D, 0x2018, 0x2019, 0x201C,
                        0x201D, 0x2022, 0x2013, 0x2014, 0x02DC, 0x2122, 0x0161, 0x203A,
                        0x0153, 0x017E, 0x0178,
                        0x2190, 0x2192, 0x25B2, 0x25BC, 0x25C4, 0x25BA };
        foreach (int c in extra) chars.Add(c);
        return chars;
    }

    public static void Build(string fontName, int pixelSize, bool bold, string outPath, string familyName)
    {
        BuildChars(fontName, pixelSize, bold, LatinChars(), 0, outPath, familyName);
    }

    // Taperlettre's other faces, Arial and the rest. They are built like the UI fonts, with
    // four differences that faces of other designs need:
    //   - the face has to be the one asked for: GDI quietly hands back another face for a
    //     name it does not have, and this stops instead
    //   - the baseline is the face's own ascent from GetTextMetrics, since in a symbol face
    //     "x" is a picture and does not sit on the baseline
    //   - a character the face has no glyph for is left out, so the browser draws it from
    //     the next family in the stack (the UI font) and not as the face's empty box
    //   - the backslash is mirrored from the slash only where the face draws U+005C as a
    //     yen sign, which the Japanese builds of Tahoma and Microsoft Sans Serif do
    // A symbol face (Symbol, Wingdings, Webdings, Marlett) is asked for with
    // SYMBOL_CHARSET (2). GDI draws the picture at each character's byte, so "J" in Wingdings
    // is the smiling face and the characters 0x20 to 0xFF are all there is; that is how
    // WordPad shows a letter typed in one.
    static bool Faithful = false;

    // A glyph of a face replaced by a picture of our own, for Marlett's Windows flag
    // (tools/marlett-pumpkin.txt holds the picture). The picture fills the ink box the
    // original glyph has at that size, so it keeps the size and baseline; the original's
    // bitmap is never used. The file has a "master" picture, which is cut down to the box by
    // area coverage, and may have a "size N" picture for a pixel size, drawn by hand where the
    // cut-down one is unreadable, which is used as it is. Rows are # for ink and . for none.
    static int OvCode = 0;
    static string OvPath = null;
    public static void SetGlyphOverride(int code, string path) { OvCode = code; OvPath = path; }

    static List<string> OvRows(string section)
    {
        var rows = new List<string>();
        bool on = false;
        foreach (string raw in File.ReadAllLines(OvPath))
        {
            string l = raw.Trim();
            if (l.Length == 0 || l[0] == '/' || l.StartsWith("//")) continue;
            if (l[0] == '#' && l.Length > 1 && l[1] == ' ') continue;   // a comment
            if (l == "master" || l.StartsWith("size "))
            {
                on = (l == section);
                continue;
            }
            if (on) rows.Add(l);
        }
        return rows;
    }

    static bool[,] Overridden(bool[,] orig, int w, int h, int pixelSize)
    {
        int x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
                if (orig[x, y]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        if (x1 < 0) return orig;
        int bw = x1 - x0 + 1, bh = y1 - y0 + 1;
        var res = new bool[w, h];
        Console.WriteLine("glyph override at " + pixelSize + " px: the ink box is " + bw + " by " + bh);
        var hand = OvRows("size " + pixelSize);
        if (hand.Count > 0)
        {
            int hw = 0;
            foreach (string r in hand) if (r.Length > hw) hw = r.Length;
            int ox = x0 + (bw - hw) / 2, oy = y1 + 1 - hand.Count;
            for (int j = 0; j < hand.Count; j++)
                for (int i = 0; i < hand[j].Length; i++)
                    if (hand[j][i] == '#' && ox + i >= 0 && oy + j >= 0) res[ox + i, oy + j] = true;
            return res;
        }
        var m = OvRows("master");
        int mw = 0, mh = m.Count;
        foreach (string r in m) if (r.Length > mw) mw = r.Length;
        double sc = Math.Min((double)bw / mw, (double)bh / mh);
        int tw = Math.Max(1, (int)Math.Round(mw * sc)), th = Math.Max(1, (int)Math.Round(mh * sc));
        int tx = x0 + (bw - tw) / 2, ty = y1 + 1 - th;   // centred, standing on the box's bottom
        for (int j = 0; j < th; j++)
            for (int i = 0; i < tw; i++)
            {
                // the share of the master picture under this pixel that is ink
                double ax = (double)i * mw / tw, bx = (double)(i + 1) * mw / tw;
                double ay = (double)j * mh / th, by = (double)(j + 1) * mh / th;
                double ink = 0, area = 0;
                for (int yy = (int)Math.Floor(ay); yy < by && yy < mh; yy++)
                    for (int xx = (int)Math.Floor(ax); xx < bx && xx < mw; xx++)
                    {
                        double cw = Math.Min(bx, xx + 1) - Math.Max(ax, xx);
                        double chh = Math.Min(by, yy + 1) - Math.Max(ay, yy);
                        if (cw <= 0 || chh <= 0) continue;
                        area += cw * chh;
                        if (xx < m[yy].Length && m[yy][xx] == '#') ink += cw * chh;
                    }
                if (area > 0 && ink / area >= 0.5) res[tx + i, ty + j] = true;
            }
        return res;
    }
    public static void BuildFace(string fontName, int pixelSize, bool bold, bool symbol,
                                 string outPath, string familyName)
    {
        Faithful = true;
        try
        {
            List<int> chars;
            if (symbol)
            {
                chars = new List<int>();
                for (int c = 0x20; c <= 0x7E; c++) chars.Add(c);
                for (int c = 0xA0; c <= 0xFF; c++) chars.Add(c);
            }
            else chars = LatinChars();
            BuildChars(fontName, pixelSize, bold, chars, symbol ? 2 : 0, outPath, familyName);
        }
        finally { Faithful = false; }
    }

    // The GDI charset the face is asked for: ANSI_CHARSET (0) for the Western fonts. A
    // Japanese face is asked for with SHIFTJIS_CHARSET (128), or GDI substitutes another.
    static int GdiCharSet = 0;

    // The same build over a chosen list of characters, for the extra faces made by
    // tools/build-script-fonts.ps1: runes, Japanese, and currency signs the Tahoma set
    // lacks. Characters past U+FFFF get a format 12 cmap beside the format 4 one.
    public static void BuildChars(string fontName, int pixelSize, bool bold, List<int> chars, int charset,
                                  string outPath, string familyName)
    {
        DESIGN_PPEM = pixelSize;
        UPEM = pixelSize * PX;
        GdiCharSet = charset;
        chars = new List<int>(new SortedSet<int>(chars));   // no duplicates

        chars.Sort();

        var style = bold ? FontStyle.Bold : FontStyle.Regular;
        var font = new Font(fontName, pixelSize, style, GraphicsUnit.Pixel);
        if (Faithful)
        {
            string got = FaceOf(font);
            if (!string.Equals(got, fontName, StringComparison.OrdinalIgnoreCase))
                throw new Exception(fontName + " is not installed (GDI gave " + got + ")");
            chars = chars.FindAll(c => HasGlyph(font, c));
        }

        // find the baseline by rendering a tall glyph and measuring
        int canvasW = pixelSize * 4 + 20, canvasH = pixelSize * 4 + 20;
        int originY = pixelSize * 2;
        int baseline = Faithful ? originY + AscentOf(font) : FindBaseline(font, canvasW, canvasH, originY);
        bool yen = !Faithful || (charset == 0 && SameMask(Render(font, "\\", canvasW, canvasH, originY),
                                                           Render(font, "\u00A5", canvasW, canvasH, originY), canvasW, canvasH));

        var glyphs = new List<Glyph>();
        int ascent = 0, descent = 0, maxAdv = 0;

        // GDI's empty box, which is what a key with no picture draws in Marlett
        bool[,] notdef = (OvCode != 0 && Faithful) ? Render(font, "!", canvasW, canvasH, originY) : null;
        foreach (int code in chars)
        {
            string s = char.ConvertFromUtf32(code);
            int[] m = Metrics(font, code, s);
            var g = new Glyph { Code = code, Advance = m[0], Lsb = m[1] };
            if (g.Advance > maxAdv) maxAdv = g.Advance;

            bool[,] mask = Render(font, s, canvasW, canvasH, originY);
            if (code == 0x5C && yen) mask = MirrorSlash(font, canvasW, canvasH, originY, g);
            if (OvCode != 0 && Faithful)
            {
                // a glyph the face is built without: none at all where it has no picture
                // (GDI draws its empty box there, where the real font shows nothing), and
                // the override's picture in the ink box of the glyph it replaces
                if (SameMask(mask, notdef, canvasW, canvasH)) mask = new bool[canvasW, canvasH];
                else if (code == OvCode)
                    mask = Overridden(mask, canvasW, canvasH, pixelSize);
            }
            RectsFromMask(mask, canvasW, canvasH, baseline, g);


            foreach (var r in g.Rects)
            {
                if (r[3] > ascent) ascent = r[3];
                if (r[1] < descent) descent = r[1];
            }
            glyphs.Add(g);
        }

        WriteTtf(glyphs, ascent, descent, maxAdv, outPath, familyName, bold);
        font.Dispose();
        Console.WriteLine("wrote " + outPath + "  glyphs=" + glyphs.Count +
                          " ascent=" + ascent + "px descent=" + descent +
                          "px design=" + DESIGN_PPEM + "px");
    }

    // GDI pads both MeasureText and DrawText even with NoPadding, so neither the measured
    // width nor the drawn position tells you where the pen really is. GetCharABCWidths
    // gives the true left side bearing, ink width and right side bearing in pixels.
    [StructLayout(LayoutKind.Sequential)]
    struct ABC { public int abcA; public uint abcB; public int abcC; }

    [DllImport("gdi32.dll", CharSet = CharSet.Unicode)]
    static extern bool GetCharABCWidthsW(IntPtr hdc, uint first, uint last,
                                         [Out] ABC[] abc);
    [DllImport("gdi32.dll")] static extern IntPtr SelectObject(IntPtr hdc, IntPtr o);
    [DllImport("gdi32.dll")] static extern bool DeleteObject(IntPtr o);

    static readonly TextFormatFlags MF =
        TextFormatFlags.NoPadding | TextFormatFlags.NoPrefix | TextFormatFlags.SingleLine;

    // returns {advance, lsb}; falls back to a difference measurement for anything GDI
    // will not report ABC widths for
    static int[] Metrics(Font font, int code, string s)
    {
        using (var bmp = new Bitmap(1, 1))
        using (var g = Graphics.FromImage(bmp))
        {
            IntPtr hdc = g.GetHdc();
            IntPtr hf = AnsiHfont(font);   // same charset the glyphs are rendered with
            IntPtr old = SelectObject(hdc, hf);
            var abc = new ABC[1];
            bool ok = code <= 0xFFFF && GetCharABCWidthsW(hdc, (uint)code, (uint)code, abc);
            SelectObject(hdc, old);
            DeleteObject(hf);
            g.ReleaseHdc(hdc);
            if (ok) return new int[] { abc[0].abcA + (int)abc[0].abcB + abc[0].abcC, abc[0].abcA };
        }
        int one = TextRenderer.MeasureText(s, font, new Size(4000, 100), MF).Width;
        int two = TextRenderer.MeasureText(s + s, font, new Size(4000, 100), MF).Width;
        return new int[] { two - one, 0 };
    }

    static int FindBaseline(Font font, int w, int h, int originY)
    {
        // "x" sits on the baseline; its lowest ink row is the baseline row.
        bool[,] m = Render(font, "x", w, h, originY);
        int lowest = -1;
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
                if (m[x, y]) { lowest = y; break; }
        for (int y = h - 1; y >= 0; y--)
        {
            bool any = false;
            for (int x = 0; x < w; x++) if (m[x, y]) { any = true; break; }
            if (any) { lowest = y; break; }
        }
        return lowest + 1;   // baseline is just under the last ink row of "x"
    }

    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    class LOGFONT
    {
        public int lfHeight, lfWidth, lfEscapement, lfOrientation, lfWeight;
        public byte lfItalic, lfUnderline, lfStrikeOut, lfCharSet,
                    lfOutPrecision, lfClipPrecision, lfQuality, lfPitchAndFamily;
        [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 32)] public string lfFaceName;
    }

    [DllImport("gdi32.dll", CharSet = CharSet.Unicode)]
    static extern IntPtr CreateFontIndirectW([In] LOGFONT lf);
    [DllImport("gdi32.dll", CharSet = CharSet.Unicode)]
    static extern bool TextOutW(IntPtr hdc, int x, int y, string s, int len);
    [DllImport("gdi32.dll")] static extern int SetBkMode(IntPtr hdc, int mode);
    [DllImport("gdi32.dll")] static extern uint SetTextColor(IntPtr hdc, uint c);

    // Draws through raw GDI with NONANTIALIASED_QUALITY. TextRenderer and DrawString both
    // honour the machine's font-smoothing setting, and thresholding ClearType output adds
    // a fringe pixel to every stem, which makes every glyph a pixel too fat.
    // ToLogFont leaves lfCharSet at DEFAULT_CHARSET, which resolves to the system
    // default. On a Japanese-locale machine that is Shift-JIS, where 0x5C is the yen
    // sign, so every backslash was drawn as a yen sign. Pinning it to ANSI_CHARSET
    // gives the Western glyph set whatever locale the machine happens to be set to.
    static IntPtr AnsiHfont(Font font)
    {
        var lf = new LOGFONT();
        font.ToLogFont(lf);
        lf.lfQuality = 3;                       // NONANTIALIASED_QUALITY
        lf.lfCharSet = (byte)GdiCharSet;        // ANSI_CHARSET unless BuildChars asks otherwise
        return CreateFontIndirectW(lf);
    }

    [DllImport("gdi32.dll", CharSet = CharSet.Unicode)]
    static extern int GetTextFaceW(IntPtr hdc, int n, System.Text.StringBuilder s);
    [DllImport("gdi32.dll", CharSet = CharSet.Unicode)]
    static extern bool GetTextMetricsW(IntPtr hdc, [Out] byte[] tm);
    [DllImport("gdi32.dll", CharSet = CharSet.Unicode)]
    static extern uint GetGlyphIndicesW(IntPtr hdc, string s, int n, [Out] ushort[] idx, uint flags);

    // runs f on a screen DC with the face selected, the way Render and Metrics select it
    static T WithDc<T>(Font font, Func<IntPtr, T> f)
    {
        using (var bmp = new Bitmap(1, 1))
        using (var g = Graphics.FromImage(bmp))
        {
            IntPtr hdc = g.GetHdc();
            IntPtr hf = AnsiHfont(font);
            IntPtr old = SelectObject(hdc, hf);
            try { return f(hdc); }
            finally { SelectObject(hdc, old); DeleteObject(hf); g.ReleaseHdc(hdc); }
        }
    }

    // the face GDI really drew with
    static string FaceOf(Font font)
    {
        return WithDc(font, hdc => { var sb = new System.Text.StringBuilder(64); GetTextFaceW(hdc, 64, sb); return sb.ToString(); });
    }

    // tmAscent, the second field of TEXTMETRIC: the pixels from the top of the cell to the
    // baseline, where TextOut puts the top of the cell at the y it is given
    static int AscentOf(Font font)
    {
        return WithDc(font, hdc => { var tm = new byte[64]; GetTextMetricsW(hdc, tm); return BitConverter.ToInt32(tm, 4); });
    }

    // GGI_MARK_NONEXISTING_GLYPHS gives 0xFFFF for a character the face has no glyph for
    static bool HasGlyph(Font font, int code)
    {
        if (code > 0xFFFF) return false;
        return WithDc(font, hdc => { var idx = new ushort[1]; GetGlyphIndicesW(hdc, ((char)code).ToString(), 1, idx, 1); return idx[0] != 0xFFFF; });
    }

    static bool SameMask(bool[,] a, bool[,] b, int w, int h)
    {
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
                if (a[x, y] != b[x, y]) return false;
        return true;
    }

    // The Japanese-region builds of Tahoma and Microsoft Sans Serif, which are what is
    // installed here, draw U+005C as a yen sign: that is the JIS X 0201 convention, and
    // no charset flag turns it off, so GDI will not hand back a reverse solidus at all.
    // Every path in the shell showed "C:\u00A5Citrouille". Drawing the font's own forward
    // slash and mirroring it about its ink box gives a backslash at the typeface's exact
    // weight, slope and advance, which no substitute font would match.
    static bool[,] MirrorSlash(Font font, int w, int h, int originY, Glyph g)
    {
        bool[,] fwd = Render(font, "/", w, h, originY);
        int x0 = w, x1 = -1;
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
                if (fwd[x, y]) { if (x < x0) x0 = x; if (x > x1) x1 = x; }

        var outMask = new bool[w, h];
        if (x1 < 0) return outMask;
        for (int y = 0; y < h; y++)
            for (int x = x0; x <= x1; x++)
                if (fwd[x, y]) outMask[x0 + x1 - x, y] = true;

        // the mirrored glyph is the same width, so it keeps the slash's advance
        int[] fm = Metrics(font, '/', "/");
        g.Advance = fm[0];
        g.Lsb = fm[1];
        return outMask;
    }

    static bool[,] Render(Font font, string s, int w, int h, int originY)


    {
        var bmp = new Bitmap(w, h, PixelFormat.Format32bppArgb);
        using (var g = Graphics.FromImage(bmp))
        {
            g.Clear(Color.White);
            IntPtr hf = AnsiHfont(font);
            IntPtr hdc = g.GetHdc();
            IntPtr old = SelectObject(hdc, hf);
            SetBkMode(hdc, 1);                      // TRANSPARENT
            SetTextColor(hdc, 0x000000);
            TextOutW(hdc, PEN_X, originY, s, s.Length);
            SelectObject(hdc, old);
            g.ReleaseHdc(hdc);
            DeleteObject(hf);
        }
        var m = new bool[w, h];
        var bd = bmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
        var buf = new byte[bd.Stride * h];
        System.Runtime.InteropServices.Marshal.Copy(bd.Scan0, buf, 0, buf.Length);
        bmp.UnlockBits(bd);
        for (int y = 0; y < h; y++)
            for (int x = 0; x < w; x++)
                m[x, y] = buf[y * bd.Stride + x * 4] < 128;   // blue channel; black ink
        bmp.Dispose();
        return m;
    }

    // greedy rectangle decomposition: horizontal runs merged downward while identical.
    // Horizontal placement is anchored to the ink, not to the drawing origin: the
    // leftmost ink column is placed at the glyph's true left side bearing.
    static void RectsFromMask(bool[,] mask, int w, int h, int baseline, Glyph g)
    {
        // Anchor to the pen, which is where TextOut was told to draw. GetCharABCWidths
        // reports abcA = -1 for most Tahoma glyphs, but that is an overhang allowance,
        // not where the ink starts: measured, every glyph's ink begins exactly at the pen.
        // Trusting abcA shifts the whole font a pixel left and clips the first character
        // of any string that sits against a clipping edge.
        int ox = PEN_X;

        var used = new bool[w, h];
        for (int y = 0; y < h; y++)
        {
            int x = 0;
            while (x < w)
            {
                if (!mask[x, y] || used[x, y]) { x++; continue; }
                int x2 = x;
                while (x2 + 1 < w && mask[x2 + 1, y] && !used[x2 + 1, y]) x2++;
                int y2 = y;
                while (y2 + 1 < h)
                {
                    bool ok = true;
                    for (int k = x; k <= x2; k++)
                        if (!mask[k, y2 + 1] || used[k, y2 + 1]) { ok = false; break; }
                    if (!ok) break;
                    y2++;
                }
                for (int yy = y; yy <= y2; yy++)
                    for (int xx = x; xx <= x2; xx++) used[xx, yy] = true;

                // to glyph space: x relative to the pen, y up from the baseline
                int gx0 = x - ox, gx1 = x2 + 1 - ox;
                int gy1 = baseline - y, gy0 = baseline - (y2 + 1);
                g.Rects.Add(new int[] { gx0, gy0, gx1, gy1 });
                x = x2 + 1;
            }
        }
        g.XMin = int.MaxValue; g.YMin = int.MaxValue; g.XMax = int.MinValue; g.YMax = int.MinValue;
        foreach (var r in g.Rects)
        {
            if (r[0] < g.XMin) g.XMin = r[0];
            if (r[1] < g.YMin) g.YMin = r[1];
            if (r[2] > g.XMax) g.XMax = r[2];
            if (r[3] > g.YMax) g.YMax = r[3];
        }
        if (g.Rects.Count == 0) { g.XMin = g.YMin = g.XMax = g.YMax = 0; }
    }

    static void WriteTtf(List<Glyph> glyphs, int ascentPx, int descentPx, int maxAdvPx,
                         string path, string family, bool bold)
    {
        int n = glyphs.Count + 1;   // glyph 0 = .notdef

        // ----- glyf + loca -----
        var glyf = new BE();
        var locaOffsets = new List<long>();
        locaOffsets.Add(0);
        glyf.Pad4();                                  // .notdef: empty glyph
        locaOffsets.Add(glyf.M.Length);

        int xMinAll = 0, yMinAll = 0, xMaxAll = 0, yMaxAll = 0;

        foreach (var gl in glyphs)
        {
            if (gl.Rects.Count == 0) { locaOffsets.Add(glyf.M.Length); continue; }

            int x0 = gl.XMin * PX, y0 = gl.YMin * PX, x1 = gl.XMax * PX, y1 = gl.YMax * PX;
            if (x0 < xMinAll) xMinAll = x0;
            if (y0 < yMinAll) yMinAll = y0;
            if (x1 > xMaxAll) xMaxAll = x1;
            if (y1 > yMaxAll) yMaxAll = y1;

            glyf.S16(gl.Rects.Count);
            glyf.S16(x0); glyf.S16(y0); glyf.S16(x1); glyf.S16(y1);
            for (int i = 0; i < gl.Rects.Count; i++) glyf.U16(i * 4 + 3);   // endPtsOfContours
            glyf.U16(0);                                                    // instructionLength

            int total = gl.Rects.Count * 4;
            for (int i = 0; i < total; i++) glyf.U8(0x01);                  // all points on-curve

            int px = 0, py = 0;
            var dxs = new List<int>(); var dys = new List<int>();
            foreach (var r in gl.Rects)
            {
                int a0 = r[0] * PX, b0 = r[1] * PX, a1 = r[2] * PX, b1 = r[3] * PX;
                int[,] pts = { { a0, b0 }, { a0, b1 }, { a1, b1 }, { a1, b0 } };  // clockwise, y up
                for (int i = 0; i < 4; i++)
                {
                    dxs.Add(pts[i, 0] - px); dys.Add(pts[i, 1] - py);
                    px = pts[i, 0]; py = pts[i, 1];
                }
            }
            foreach (int d in dxs) glyf.S16(d);
            foreach (int d in dys) glyf.S16(d);
            glyf.Pad4();
            locaOffsets.Add(glyf.M.Length);
        }

        var loca = new BE();
        foreach (long o in locaOffsets) loca.U32(o);       // long format

        // ----- hmtx -----
        var hmtx = new BE();
        hmtx.U16(0); hmtx.S16(0);                          // .notdef
        foreach (var gl in glyphs) { hmtx.U16(gl.Advance * PX); hmtx.S16(gl.XMin * PX); }

        // ----- cmap format 4 -----
        var segs = new List<int[]>();
        int i2 = 0;
        int bmp = 0;
        while (bmp < glyphs.Count && glyphs[bmp].Code <= 0xFFFF) bmp++;
        while (i2 < bmp)
        {
            int start = glyphs[i2].Code, j = i2;
            while (j + 1 < bmp && glyphs[j + 1].Code == glyphs[j].Code + 1) j++;
            segs.Add(new int[] { start, glyphs[j].Code, i2 + 1 });
            i2 = j + 1;
        }
        segs.Add(new int[] { 0xFFFF, 0xFFFF, 0 });

        var sub = new BE();
        int segCount = segs.Count;
        // entrySelector = floor(log2(segCount)); searchRange = 2 * 2^entrySelector.
        // OTS checks this exactly and rejects the whole font if it is off by one.
        int entrySel = 0;
        while ((1 << (entrySel + 1)) <= segCount) entrySel++;
        int searchRange = 2 * (1 << entrySel);
        sub.U16(4);
        sub.U16(16 + segCount * 8);
        sub.U16(0);
        sub.U16(segCount * 2);
        sub.U16(searchRange);
        sub.U16(entrySel);
        sub.U16(segCount * 2 - searchRange);
        foreach (var s in segs) sub.U16(s[1]);            // endCode
        sub.U16(0);                                        // reservedPad
        foreach (var s in segs) sub.U16(s[0]);            // startCode
        foreach (var s in segs)
        {
            if (s[0] == 0xFFFF) sub.S16(1);
            else sub.S16((s[2] - s[0]) & 0xFFFF);         // idDelta
        }
        foreach (var s in segs) sub.U16(0);               // idRangeOffset

        // format 12 maps every character, those past U+FFFF included. It is written only
        // when there are some, so the UI fonts come out exactly as they always have.
        BE sub12 = null;
        if (bmp < glyphs.Count)
        {
            var groups = new List<int[]>();
            int g0 = 0;
            while (g0 < glyphs.Count)
            {
                int j = g0;
                while (j + 1 < glyphs.Count && glyphs[j + 1].Code == glyphs[j].Code + 1) j++;
                groups.Add(new int[] { glyphs[g0].Code, glyphs[j].Code, g0 + 1 });
                g0 = j + 1;
            }
            sub12 = new BE();
            sub12.U16(12); sub12.U16(0); sub12.U32(16 + 12 * groups.Count); sub12.U32(0);
            sub12.U32(groups.Count);
            foreach (var gr in groups) { sub12.U32(gr[0]); sub12.U32(gr[1]); sub12.U32(gr[2]); }
        }

        var cmap = new BE();
        cmap.U16(0); cmap.U16(sub12 == null ? 1 : 2);
        int subAt = 4 + 8 * (sub12 == null ? 1 : 2);
        cmap.U16(3); cmap.U16(1); cmap.U32(subAt);
        if (sub12 != null) { cmap.U16(3); cmap.U16(10); cmap.U32(subAt + sub.A.Length); }
        cmap.M.Write(sub.A, 0, sub.A.Length);
        if (sub12 != null) cmap.M.Write(sub12.A, 0, sub12.A.Length);

        // ----- head -----
        var head = new BE();
        head.U32(0x00010000); head.U32(0x00010000); head.U32(0);
        head.U32(0x5F0F3CF5);
        head.U16(bold ? 3 : 3);          // flags: baseline at y=0, lsb at x=0
        head.U16(UPEM);
        head.U32(0); head.U32(3752179200L);
        head.U32(0); head.U32(3752179200L);
        head.S16(xMinAll); head.S16(yMinAll); head.S16(xMaxAll); head.S16(yMaxAll);
        head.U16(bold ? 1 : 0);
        head.U16(DESIGN_PPEM);
        head.S16(2);
        head.S16(1);                      // indexToLocFormat = long
        head.S16(0);

        // ----- hhea -----
        // ascent - descent must be an EVEN number of pixels. Otherwise CSS half-leading
        // is a half pixel, the baseline lands off-grid, and the browser anti-aliases
        // every glyph vertically no matter how exact the outlines are.
        int ascPx = ascentPx, descPx = descentPx;
        if (((ascPx - descPx) & 1) != 0) ascPx++;
        int asc = ascPx * PX, desc = descPx * PX;
        var hhea = new BE();
        hhea.U32(0x00010000);
        hhea.S16(asc); hhea.S16(desc); hhea.S16(0);
        hhea.U16(maxAdvPx * PX);
        hhea.S16(0); hhea.S16(0); hhea.S16(xMaxAll);
        hhea.S16(1); hhea.S16(0); hhea.S16(0);
        hhea.S16(0); hhea.S16(0); hhea.S16(0); hhea.S16(0);
        hhea.S16(0);
        hhea.U16(n);

        // ----- maxp -----
        int maxPts = 0, maxCon = 0;
        foreach (var gl in glyphs)
        {
            if (gl.Rects.Count * 4 > maxPts) maxPts = gl.Rects.Count * 4;
            if (gl.Rects.Count > maxCon) maxCon = gl.Rects.Count;
        }
        var maxp = new BE();
        maxp.U32(0x00010000); maxp.U16(n);
        maxp.U16(maxPts); maxp.U16(maxCon);
        maxp.U16(0); maxp.U16(0); maxp.U16(2); maxp.U16(0);
        maxp.U16(0); maxp.U16(0); maxp.U16(0); maxp.U16(0);
        maxp.U16(0); maxp.U16(0); maxp.U16(0);

        // ----- OS/2, version 4, exactly 96 bytes -----
        var os2 = new BE();
        os2.U16(4);                       // version
        os2.S16(maxAdvPx * PX / 2);       // xAvgCharWidth
        os2.U16(bold ? 700 : 400);        // usWeightClass
        os2.U16(5);                       // usWidthClass
        os2.U16(0);                       // fsType
        os2.S16(PX * 3); os2.S16(PX * 3); // ySubscriptX/YSize
        os2.S16(0); os2.S16(PX);          // ySubscriptX/YOffset
        os2.S16(PX * 3); os2.S16(PX * 3); // ySuperscriptX/YSize
        os2.S16(0); os2.S16(PX * 3);      // ySuperscriptX/YOffset
        os2.S16(PX); os2.S16(PX * 3);     // yStrikeoutSize, Position
        os2.S16(0);                       // sFamilyClass
        for (int k = 0; k < 10; k++) os2.U8(0);          // panose
        os2.U32(3); os2.U32(0); os2.U32(0); os2.U32(0);  // ulUnicodeRange 1-4
        os2.Tag("CTRL");                                  // achVendID
        os2.U16(bold ? 0x0020 : 0x0040);  // fsSelection
        os2.U16(0x20); os2.U16(0xFFFF);   // usFirst/LastCharIndex
        os2.S16(asc); os2.S16(desc); os2.S16(0);          // sTypoAscender/Descender/LineGap
        os2.U16(asc); os2.U16(-desc);     // usWinAscent/Descent
        os2.U32(1); os2.U32(0);           // ulCodePageRange 1-2
        os2.S16(PX * 5); os2.S16(PX * 8); // sxHeight, sCapHeight
        os2.U16(0x20); os2.U16(0x20);     // usDefaultChar, usBreakChar
        os2.U16(1);                       // usMaxContext
        if (os2.M.Length != 96) throw new Exception("OS/2 is " + os2.M.Length + " bytes, expected 96");

        // ----- name -----
        string sub1 = bold ? "Bold" : "Regular";
        string[] strs = { family, sub1, family + " " + sub1 + " CTRL", family + " " + sub1,
                          "Version 1.000", family.Replace(" ", "") + "-" + sub1 };
        int[] ids = { 1, 2, 3, 4, 5, 6 };
        var nameRecs = new BE();
        var nameData = new MemoryStream();
        var recs = new List<int[]>();
        for (int k = 0; k < strs.Length; k++)
        {
            byte[] b = System.Text.Encoding.BigEndianUnicode.GetBytes(strs[k]);
            recs.Add(new int[] { ids[k], (int)nameData.Length, b.Length });
            nameData.Write(b, 0, b.Length);
        }
        var name = new BE();
        name.U16(0); name.U16(recs.Count); name.U16(6 + recs.Count * 12);
        foreach (var r in recs)
        {
            name.U16(3); name.U16(1); name.U16(0x0409);
            name.U16(r[0]); name.U16(r[2]); name.U16(r[1]);
        }
        name.M.Write(nameData.ToArray(), 0, (int)nameData.Length);

        // ----- gasp -----
        // Grid-fit at every size, never gray-scale. This is how Tahoma itself renders
        // aliased at small sizes, and without it the rasterizer smooths the outlines even
        // though every edge already sits on a pixel boundary.
        var gasp = new BE();
        gasp.U16(1);            // version
        gasp.U16(1);            // numRanges
        gasp.U16(0xFFFF);       // rangeMaxPPEM
        gasp.U16(0x0001);       // GASP_GRIDFIT, no GASP_DOGRAY

        // ----- post -----
        var post = new BE();
        post.U32(0x00030000); post.U32(0);
        post.S16(0); post.S16(0);
        post.U32(1);
        post.U32(0); post.U32(0); post.U32(0); post.U32(0);

        // ----- assemble -----
        var tables = new SortedDictionary<string, byte[]>(StringComparer.Ordinal);
        tables["OS/2"] = os2.A; tables["cmap"] = cmap.A; tables["gasp"] = gasp.A;
        tables["glyf"] = glyf.A;
        tables["head"] = head.A; tables["hhea"] = hhea.A; tables["hmtx"] = hmtx.A;
        tables["loca"] = loca.A; tables["maxp"] = maxp.A; tables["name"] = name.A;
        tables["post"] = post.A;

        int numTables = tables.Count;
        int sr = 16, es = 0;
        while (sr * 2 <= numTables * 16) { sr *= 2; es++; }
        var outp = new BE();
        outp.U32(0x00010000);
        outp.U16(numTables); outp.U16(sr); outp.U16(es); outp.U16(numTables * 16 - sr);

        int offset = 12 + numTables * 16;
        var offsets = new Dictionary<string, int>();
        foreach (var kv in tables)
        {
            byte[] data = kv.Value;
            outp.Tag(kv.Key);
            outp.U32(Checksum(data));
            outp.U32(offset);
            outp.U32(data.Length);
            offsets[kv.Key] = offset;
            offset += (data.Length + 3) & ~3;
        }
        foreach (var kv in tables)
        {
            outp.M.Write(kv.Value, 0, kv.Value.Length);
            while (outp.M.Length % 4 != 0) outp.M.WriteByte(0);
        }

        byte[] file = outp.A;
        // checkSumAdjustment
        long sum = Checksum(file);
        long adj = (0xB1B0AFBAL - sum) & 0xFFFFFFFFL;
        int headOff = offsets["head"] + 8;
        file[headOff] = (byte)(adj >> 24); file[headOff + 1] = (byte)(adj >> 16);
        file[headOff + 2] = (byte)(adj >> 8); file[headOff + 3] = (byte)adj;

        File.WriteAllBytes(path, file);
    }

    // Packs a finished TrueType file as WOFF 1.0: the same tables in the same order, each
    // compressed with zlib, which every browser unpacks back into the identical font.
    // A traced glyph is a long list of rectangles that differ only in their coordinates,
    // so the glyph table of a big size shrinks to about an eighth of its size.
    public static void ToWoff(string ttfPath, string woffPath)
    {
        byte[] ttf = File.ReadAllBytes(ttfPath);
        int numTables = (ttf[4] << 8) | ttf[5];
        var tags = new byte[numTables][];
        var sums = new long[numTables];
        var raw = new byte[numTables][];
        var packed = new byte[numTables][];
        for (int i = 0; i < numTables; i++)
        {
            int e = 12 + i * 16;
            tags[i] = new byte[] { ttf[e], ttf[e + 1], ttf[e + 2], ttf[e + 3] };
            sums[i] = U32At(ttf, e + 4);
            int off = (int)U32At(ttf, e + 8), len = (int)U32At(ttf, e + 12);
            raw[i] = new byte[len];
            Array.Copy(ttf, off, raw[i], 0, len);
            byte[] z = Zlib(raw[i]);
            // a table that does not get smaller is stored as it is, as WOFF requires
            packed[i] = z.Length < len ? z : raw[i];
        }

        var offsets = new int[numTables];
        int at = 44 + numTables * 20;
        for (int i = 0; i < numTables; i++) { offsets[i] = at; at += (packed[i].Length + 3) & ~3; }

        var w = new BE();
        w.Tag("wOFF");
        w.U32(0x00010000);                // flavor: TrueType outlines
        w.U32(at);                        // length of the whole WOFF file
        w.U16(numTables);
        w.U16(0);                         // reserved
        w.U32(ttf.Length);                // totalSfntSize: the unpacked font, padding included
        w.U16(1); w.U16(0);               // version 1.0
        w.U32(0); w.U32(0); w.U32(0);     // no metadata
        w.U32(0); w.U32(0);               // no private data
        for (int i = 0; i < numTables; i++)
        {
            w.M.Write(tags[i], 0, 4);
            w.U32(offsets[i]);
            w.U32(packed[i].Length);
            w.U32(raw[i].Length);
            w.U32(sums[i]);
        }
        for (int i = 0; i < numTables; i++)
        {
            w.M.Write(packed[i], 0, packed[i].Length);
            w.Pad4();
        }
        if (w.M.Length != at) throw new Exception("WOFF is " + w.M.Length + " bytes, expected " + at);
        File.WriteAllBytes(woffPath, w.A);
    }

    static long U32At(byte[] d, int i)
    {
        return ((long)d[i] << 24) | ((long)d[i + 1] << 16) | ((long)d[i + 2] << 8) | d[i + 3];
    }

    // A zlib stream: the two-byte header, raw deflate data, then the Adler-32 checksum of
    // the uncompressed bytes. .NET only writes the raw deflate part.
    static byte[] Zlib(byte[] data)
    {
        var ms = new MemoryStream();
        ms.WriteByte(0x78); ms.WriteByte(0xDA);
        using (var z = new System.IO.Compression.DeflateStream(ms,
                   System.IO.Compression.CompressionLevel.Optimal, true))
            z.Write(data, 0, data.Length);
        uint a = 1, b = 0;
        foreach (byte x in data) { a = (a + x) % 65521; b = (b + a) % 65521; }
        uint adler = (b << 16) | a;
        ms.WriteByte((byte)(adler >> 24)); ms.WriteByte((byte)(adler >> 16));
        ms.WriteByte((byte)(adler >> 8)); ms.WriteByte((byte)adler);
        return ms.ToArray();
    }

    static long Checksum(byte[] d)
    {
        long sum = 0;
        int i = 0;
        while (i + 3 < d.Length)
        {
            sum += ((long)d[i] << 24) | ((long)d[i + 1] << 16) | ((long)d[i + 2] << 8) | d[i + 3];
            i += 4;
        }
        if (i < d.Length)
        {
            long last = 0;
            for (int k = 0; k < 4; k++)
            {
                long b = (i + k < d.Length) ? (long)d[i + k] : 0L;
                last = (last << 8) + b;
            }
            sum += last;
        }
        return sum & 0xFFFFFFFFL;
    }
}
