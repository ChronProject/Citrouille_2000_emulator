# Citrouille Tarte 2000

A browser reimplementation of the Citrouille desktop from Chron. 800x600, scaled to fit
whatever window you open it in.

Open `index.html` in any browser. No server needed.

## Dev shortcuts

| URL | Effect |
| --- | --- |
| `index.html` | normal boot, once the page is clicked |
| `index.html#dev` | skip the click and the boot screen |
| `index.html#dev:minesweeper,solitaire` | skip boot and open those programs |
| `index.html#dev:startmenu` | skip boot and open the Start menu |
| `index.html#dev:path=C:\My Documents` | skip boot and open a folder in Explorer, or a file in the program its type opens with |
| `index.html#dev:jsbars` | draw the scroll bars with `js/scrollbars.js`, as Firefox gets them (see **Scroll bars**); combines with the rest |

App ids: `file-explorer`, `my-computer`, `recycle-bin`, `browser`, `notepad`, `imageview`,
`calculator`, `cmd`, `paint`, `taperlettre`, `taskmgr`, `minesweeper`, `solitaire`, `wab`,
`charmap`, `dialer`, `hypertrm`, `cleanmgr`, `defrag`, `backup`, `cdplayer`, `sound`,
`mplayer`, `magnify`, `osk`, `narrator`, `utilman`, `help`, `welcome`.

## What works

### Desktop and shell

- Boot: a black screen until clicked, the boot screen with its progress bar, then the desktop.
- Desktop icons: select, drag a marquee, double click, right click.
- Windows: drag, resize, minimise, maximise, close, z-order, double click the title bar to
  maximise.
- Taskbar with window buttons, Quick Launch, tray and a live clock.
- Start menu with Run and the Shut Down dialog. Quick Launch, pinned entries, Programs and
  Favourites can be dragged into a new order.
- Startup (`C:\Citrouille\Start Menu\Programs\Startup`): what is put in it opens at every logon.
- My Computer and File Explorer over the drives, with the usual selection and clipboard keys.
- Recycle Bin with Windows 2000's Properties: size limit per drive, delete confirmation, and
  removal without the bin.
- Folder Options: single or double click, same or new window, hidden files and extensions,
  File Types.
- Font viewer for the files in the Fonts folder (`js/fontview.js`).
- Keyboard: menu bars, menus, dialogs and the shortcut keys the menus list. The browser or the
  computer keeps Ctrl+N, Ctrl+T, Ctrl+W, Ctrl+Tab, Ctrl+Esc and the Windows key, and Alt+F4
  may close the browser window too.
- Logon and security: Log Off, Lock Computer, Stand by and Change Password. Ctrl+Alt+End
  stands in for Ctrl+Alt+Delete.
- Getting Started at startup, until "Show this screen at startup" is cleared.

### Programs

- **Citrouille Search** (`js/browser.js`, `search.exe`): the web browser; see **The web**.
- **Notepad**, **Image Viewer**, **Task Manager**.
- **Calculator**: standard, with memory and keyboard entry.
- **Command Prompt**: the everyday commands on the machine's disks, `.bat` files, history and
  Tab completion.
- **Citrouille Paint**: the drawing tools, flip, rotate, invert, resize, `.bmp` saving and
  set as wallpaper.
- **Taperlettre**: the word processor for `.doc` files, with WordPad's ruler, indents, tab
  stops, resizable objects, its own undo list and Windows 2000's stock fonts at WordPad's sizes
  (see **Type**).
- **Minesweeper** (`js/minesweeper.js`): all three levels and Custom, marks, sound and best
  times. `Minesweeper.seed(n)` makes fields repeatable.
- **Solitaire** (`js/solitaire.js`): Klondike, Draw One or Three, Standard, Vegas or no
  scoring, twelve card backs. `Solitaire.seed(n)` makes deals repeatable.
- **Help** (Start > Help, F1, `.chm` files): Contents, Index and Search. Topics are in
  `js/help.js`. A step's control names are set with `b()` and must be strings of the machine,
  typed text and key names with `t()`, task headings with `h()`.
- **Accessories**: Character Map (names from `tools/build-charnames.py`), Address Book (vCard,
  `.wab` and CSV), Phone Dialer and HyperTerminal. The machine has no modem; put one in
  `localStorage` `c2k.cpl.modems` to try a call.
- **System Tools** (shared code in `js/systools.js`): Disk Cleanup, Disk Defragmenter and
  Backup (`js/backup*.js`), which writes and restores real `.bkf` files on the machine's disks.
- **Entertainment**: CD Player (D: holds an audio disc, `tools/build-cd-disc.py`), Sound
  Recorder (records from the microphone, edits PCM `.wav`) and Citrouille Media Player (audio
  and video the browser can play).
- **Accessibility**: Magnifier, On-Screen Keyboard, Narrator (`speechSynthesis`) and Utility
  Manager. On-Screen Keyboard types through `CPLFX.deliver`; Narrator speaks through one
  engine object, `NARRATOR.setEngine`, which the checks replace.

### Control Panel

The 22 applets Windows 2000 Professional had by default, with all their tabs. Settings are kept
in `localStorage` `c2k.cpl.*`; where the machine has nothing to change, keeping the setting is
all it does. The ones with visible effects:

- **Display**: wallpaper, screen savers, colour schemes and per-item fonts and sizes, effects,
  640x480 to 1024x768, 256 and High Colour.
- **Accessibility Options**: StickyKeys, FilterKeys, ToggleKeys, SoundSentry, High Contrast,
  MouseKeys.
- **Mouse**, **Keyboard**: pointer schemes, swapped buttons, speeds, repeat and caret blink.
- **Date/Time**, **Regional Options**: the Weltenzyklopädie's time zones, sixteen locales on
  the Rundean calendar, input locales, and the language of menus and dialogs.
- **Users and Passwords**, **Power Options**, **Scheduled Tasks**, **Sounds**: all act.
- **System**, **Add/Remove Programs**, **Printers**, **Network and Dial-up Connections**,
  **Phone and Modem Options** (countries in `js/countries.js`).

## The web

Citrouille Search has tabs that can be dragged into other windows, Favourites, History, Internet
Options, zoom (50% to 200%; 125% is full size) and Save As for pictures, video, audio and link
targets. News and Directory are unavailable for now. A site that cannot be shown gets one "The
page cannot be displayed" page. A real browser keeps Ctrl+T and Ctrl+W, so tabs are opened and
closed with + and X. Favourites and history are `localStorage` `c2k.search.favourites` and
`c2k.search.history`.

What it shows:

- **Its own pages**, in `js/web.js`.
- **Real old-style sites** found through [Wiby](https://wiby.me/), listed in `js/wiby-index.js`
  by `tools/build-wiby-index.py`, which asks Wiby ahead of time. Sites that do not load or may
  not be framed are removed with `tools/measure-sites.mjs`, then `tools/check-relay.mjs`. Only
  https sites are listed. A site opens in a sandboxed frame, fetched from its real server.
- **The Weltenzyklopädie and Weltwörterbuch**, read through their `api.php` by
  `js/wikireader.js` and drawn in the Nostalgia skin under `kn.weltenzyklopadie.org/articles/`
  and `kn.weltworterbuch.org/articles/`, with dates in Chron's calendar. They can be read and
  searched, not edited. Their search does not ignore accents, so the accented words they use are
  listed in `js/wiki-words.js` (`python tools/build-wiki-words.py`).

The optional relay (`relay/`, a Cloudflare Worker; its address goes in `js/relay-config.js`)
makes the address box, History and Back follow links inside real sites, lets any address be
visited, and supplies site icons.

## Where to add content

| File | Holds |
| --- | --- |
| `js/web.js` | the in-world web. Add `url: {title, keywords, html}` entries and Citrouille Search indexes them. |
| `drive\` | everything on the machine's disks. See **The disk**. |
| `tools\system-files.txt` | the names, sizes and descriptions of the system files on C:. |
| `js/apps.js` | the shell's programs and their list (`registry`). |
| `js/main.js` | desktop icon layout and Start menu contents. |
| `js/savers.js` | the screen savers other than Blank. Add a kind to `run` and `KINDS`, and to `has` and `settings` if it has settings. |

Everything in `drive\` is placeholder text built only from names visible in the Citrouille
artwork. None of it is canon.

## The disk

The machine's drives are the folders in `drive\`: `drive\C` is C:, `drive\A` is A:,
`drive\D` is D:. A new single-letter folder, such as `drive\E`, becomes another drive.
To add a file to the machine, put it in the matching folder and double click
`build-disk.bat`, then reload the page.

The build step is needed because a page opened from a file is not allowed to read a
folder. `build-disk.bat` runs `tools\build-disk.ps1`, which reads `drive\` and writes
`js\disk.js`, and the machine boots from that. Never edit `js\disk.js` by hand; it is
rewritten on every build.

| What you put in | What the machine does with it |
| --- | --- |
| a text file: `.txt` `.ini` `.bat` `.log` `.inf` | copies the text in, so Notepad opens it |
| a `.doc` written as text, plain or with tags such as `<b>` and `<p>` | copies it in, so Taperlettre opens it with its formatting |
| a picture: `.bmp` `.png` `.gif` `.jpg` | opens it in Image Viewer, straight from `drive\` |
| a sound: `.wav` | plays it in Sound Recorder, straight from `drive\`, and the recorder can read its samples back (a page opened from a file cannot read `drive\`, and then the sound plays but is not edited) |
| a sound or video: `.mp3` `.ogg` `.avi` `.mpg` `.mpeg` `.mp4` `.webm` | opens in Citrouille Media Player, straight from `drive\`, as far as the browser can play it |
| a non-text file containing only a line like `size: 88 KB` | a placeholder: it is listed as an 88 KB file and opens the way a real one would (gibberish in Notepad for a `.doc`, "No preview available" for a picture) |
| any other file | listed at its real size |
| a line in `tools\system-files.txt` | a system file kept as a name and a size, with its insides made when it is opened (see **System files** below) |

`desktop.ini`, `Thumbs.db` and hidden or system files are skipped. Google Drive puts a
`desktop.ini` in every folder, so they would otherwise show up everywhere. `.gitkeep` is
skipped too: git does not store empty folders, so each empty folder in `drive\` holds one
to keep it.

The shell's own folders work like real ones:

- `C:\Citrouille\Desktop` is the desktop. A file put there shows up as a desktop icon.
- `C:\Citrouille\Start Menu`, `Start Menu\Programs` and `Quick Launch` are read the same
  way.
- The event sounds are the files in `C:\Citrouille\Media`. Replace one, keeping its name,
  to change the sound. Starting up, shutting down and the Recycle Bin have the machine's
  own; the rest are Windows 2000's, from the winsounds.com pack, and play where Windows
  2000's default scheme played them: `chord.wav` when a message box opens (information,
  warning and error alike; a question is silent), `ding.wav` when Alt and a letter, or a
  letter in an open menu, means nothing, `start.wav` when Explorer or Help goes to a
  folder or topic, and `notify.wav` for new mail. `chimes`, `tada`, `ringin`, `ringout`
  and the three `ir_` sounds are on the disk as they were on Windows 2000, played by
  nothing. `start.wav` and `ir_begin.wav` came compressed as Microsoft ADPCM, which
  browsers do not play, so they are decoded to plain 16-bit PCM, the same samples.
- The applications put their own `.exe` files and shortcuts in at boot, next to whatever
  the disk holds. They are not files in `drive\`.

If one of the shell's folders is missing from `drive\`, the machine makes it empty rather
than failing.

### System files

`tools\system-files.txt` lists the files of a Windows 2000 style install: the libraries,
programs, drivers, Control Panel applets and code pages of `C:\Citrouille\System`, the
drivers of `System\drivers`, the registry hives and event logs of `C:\Citrouille\Config`,
and the stock cursors of `C:\Citrouille\Cursors`. One file to a line: path, size in KB,
kind, flags, description and the files it imports (the header of the file explains the
columns). `build-disk.ps1` reads it, makes the folders and writes the files into
`js\disk.js` as a name and a size. Change a name or a size in the table and build again;
nothing else needs touching. A `~` before a size marks one that is believable but was not
remembered from Windows 2000.

These files are stand-ins. They are not the real `js\` and `assets\` files, which stay
where they are because the page loads them before the disk exists. The sizes are Windows
2000's (a kernel library of 692 KB, an event log of 64 KB) and not those of the code. The
insides are not stored: `js\sysfile.js` makes them when a file is opened, from its name
and size, so the same file always gives the same bytes. Notepad, Command Prompt's `type`
and Open With show what a real one would:

- a program file (`.dll` `.exe` `.cpl` `.drv` `.sys` `.ocx`) starts with `MZ`, the DOS
  stub ("This program cannot be run in DOS mode."), the Rich header and a PE header, then
  the sections `.text` `.data` `.rsrc` `.reloc` (drivers have `INIT` too), an import table
  naming the files of this machine (`KERNEL.dll`, `USER.dll`, ...) with the function names
  each uses, an export table, and a version resource: Citrouille Corporation, Citrouille
  Tarte 2000, version 5.00.2195.1 and the file description. The rest is code-like filler up
  to the size. The programs the machine makes for its own applications, such as
  `calc.exe`, get the same header, with the application's name as the description.
- a registry hive starts with `regf` and holds `hbin` blocks of keys and values, an event
  log starts with `LfLe` and holds a few records, a code page (`.nls`) is a table of
  words.
- a cursor (`.cur`) is a real 32 by 32 cursor file of 326 bytes, drawn in black and white,
  and Image Viewer shows it. The shapes are the machine's own stand-ins and not the
  artwork under `assets\cursors`.

A zero byte shows as a blank in Notepad, as it does in Windows 2000, so the 16-bit text of
a version resource reads `C i t r o u i l l e`.

A line marked `u` is in use: it cannot be deleted, renamed or moved, nor can the folder it
is in. The others are ordinary files that can be deleted and restored from the Recycle Bin.
Each file also carries a date (`mtime` on the node, set by `@date` in the table, 7 December
1999 5:00 AM like the rest of Windows 2000) that survives a checkout, which a file date in
`drive\` would not. The machine does not show dates anywhere yet.

Hidden and system files work as in Windows 2000. A line's flags can carry `h` (hidden), `s`
(system) and `r` (read-only), and a line of kind `attr` or `file` gives them to something
already in `drive\`. Hidden files are left out of Explorer, the Open and Save dialogs, the
Start menu, the desktop and Find, and Command Prompt's `dir` leaves out hidden and system
ones unless it is given `/a` (or `/a:h`, `/a:s`, `/a:r`, `/a:d`, `/a:-h` and so on).
Folder Options > View decides the rest: "Show hidden files and folders" lists the hidden
ones, drawn dimmed, but one that is hidden and system stays out while "Hide protected
operating system files" is ticked, and unticking that asks first. Both choices are
`hidden` and `hideProtected` in `SHELL.folderOpts`, kept in localStorage as
`c2k.cpl.folder`. The root of C: has `pagefile.sys` (181 MB, the size of the machine's
paging file), `boot.ini`, the boot loader `tarldr` and `tardetect.com`, all hidden and
system; `C:\Recycled` and `Uninstall Information` are hidden and system, and `C:\Citrouille\Inf`
is hidden. Properties has no attribute boxes and Command Prompt has no `attrib`, so there
is nothing yet to change them from inside the machine. The read-only flag is kept and not
acted on.

Double clicking a `.cpl` file (in Explorer, Find, the Start menu or the Run box) opens the
Control Panel applet it stands for, by the same route as the applet's own icon in Control
Panel, and the file wears that applet's icon. The seventh column of the table names the
applet (`main.cpl` is Mouse, `desk.cpl` Display, `sysdm.cpl` System and so on). Opening any
other placeholder program or library says there is no program associated with it, the same
as for any other file the machine does not run. A line with
kind `note` gives a description and imports to a file that is already in `drive\` (such as
`gdi.dll`), and one with kind `file` gives a date to a text file in `drive\` (the `.inf`
files in `C:\Citrouille\Inf`). `C:\Citrouille\Repair\setup.log` is written from the table at
each build, so it lists every file in it.

## Type

The UI does not use a system font. `tools/PixelFont.cs` builds real TrueType fonts whose
glyphs are the exact 1-bit bitmaps GDI produces for **Tahoma at 11px** (everything, shown
as Loxbury in Taperlettre and the Fonts folder) and **Microsoft Sans Serif Bold at 11px**
(window captions only, which is what the artwork uses). Every outline is axis-aligned rectangles on whole-pixel boundaries, so the type
stays hard-edged at 11px and at every integer multiple of it, the way the artwork looks.

Rebuild them with:

```
powershell -File "tools\build-fonts.ps1"
```

That regenerates `assets/fonts/*.ttf` and `css/fonts.css`, which embeds them as data URIs.
They have to be embedded: browsers refuse to fetch fonts over `file://`. It also rebuilds
Taperlettre's font sizes, those of the other stock fonts included; see **Assets**. A full
run is slow, so `-Only 'Arial,Verdana'` builds just those faces (by the
name the machine shows, the family or the real font), several can run side by side, and
`-CssOnly` then writes `css/font-sizes.css` from the files that are there. A face that is
not installed stops the build; GDI would quietly hand back another one. The runes, kana and
signs go through `tools\build-script-fonts.ps1` the same way.

Things worth knowing if you touch this:

- Use `font-size:11px` only. Any other size puts the outlines off the pixel grid. The
  sized families in `css/font-sizes.css` are the exception: each is used at the pixel size
  its name ends in.
- Keep every `line-height` **even**. The font's content box is 14px (ascent 12, descent 2),
  so an odd line-height gives a half-pixel of leading and the baseline lands off-grid. Make
  heights and paddings add up to whole pixels around the 14px line: a 21px button is 3px +
  14px + 4px, a 19px field 2px + 14px + 3px.
- The other stock fonts are built by `PixelFont.BuildFace`, which differs from the UI
  fonts in four ways: the baseline is the face's own ascent from `GetTextMetrics` (in a
  symbol face "x" is a picture), a character the face lacks is left out so the browser falls
  back to the UI font and not to an empty box, the backslash is mirrored from the slash
  only where the face draws it as a yen sign, and Symbol, Wingdings (Citdings), Webdings and
  Marlett are asked for with `SYMBOL_CHARSET`, so each character 0x20 to 0xFF draws the
  picture at that byte, as WordPad shows a letter typed in them.
  Marlett differs from the real font in two places: the Windows flag (the glyph of "W") is a
  Microsoft logo, so the Tarte logo's pumpkin as a one-colour picture stands in its place, in the
  flag's ink box and on its baseline (`tools/marlett-pumpkin.txt`, from `tools/cut-marlett-pumpkin.py`,
  with hand-drawn pictures for 5 to 12 px; `PixelFont.SetGlyphOverride`), and a key the font has
  no picture for draws nothing, as in the real font, and not GDI's empty box.
- Anything centred in an odd amount of room (`text-align:center`, `margin:auto`, flex or
  grid centring) lands on a half pixel and blurs. Windows centres with whole numbers and
  puts the odd pixel on the right or below; `win2k.css` does the same with `.pxc` (for an
  invisible box such as a button label's span) and `.pxm` (for a visible one such as an
  icon), described under "whole-pixel centring" there. In a row centred on a 21px button
  or a 19px field, a 14px label gets a 15px box.
- Advances come from `GetCharABCWidths`, not `MeasureText`, which pads every string.
- Side bearings do **not** come from `GetCharABCWidths`. It reports `abcA = -1` for most
  Tahoma glyphs, but that is an overhang allowance, not where ink starts: measured, every
  glyph's ink begins exactly at the pen. Trusting it shifts the whole font a pixel left
  and clips the first character of anything sitting against a clipping edge. Glyph x is
  measured from the pen instead.
- Glyphs are traced from raw GDI with `NONANTIALIASED_QUALITY`; anything that goes through
  ClearType adds a fringe pixel to every stem and fattens the whole face.

## Scaling

Whole-pixel scaling by default: 1x, 2x, 3x depending on the window, never anything in
between, because a fractional scale resamples the sprites and the type. Right-click the
black space around the screen to switch to stretch-to-fit; the choice is remembered. The
setting belongs to the page, not the machine, so it is not in any of the machine's menus.

Three traps, all of which produced soft or bumpy edges before they were fixed:

- Scale with `zoom`, not `transform`. A transform makes the browser either draw every box
  and letter again at the new size, each smoothed on its own, or (on a `will-change`
  layer) stretch the layer's texture with smoothing, on the GPU and in software alike.
  `zoom` re-lays-out at the target size so everything rasterises natively.
- What has to land on whole pixels is **device** pixels, not CSS pixels. On a display
  running at 125% or 150%, `devicePixelRatio` is not 1, so an integer CSS scale is still a
  fractional device scale. `fit()` picks the integer device scale first and works back to
  the CSS zoom that produces it.
- The screen is centred in the window, and an odd number of spare device pixels would put
  all of it on a half pixel. `fit()` takes the odd pixel off the stage's right or bottom.

Stretch-to-fit works like an emulator: the screen is drawn at 800x600 and that picture is
enlarged pixel by pixel (nearest neighbour), so each pixel comes out one or two device
pixels wide, unevenly, but nothing is smoothed. No CSS scaling can do that, because the
browser ignores `image-rendering` on page layers. It uses the HTML-in-Canvas API instead
(`drawElementImage` and the canvas `paint` event, present in Edge 158): the screen sits
inside a canvas as a drawable child, still laid out and clickable, the canvas copies it
into its 800x600 bitmap whenever it changes, and the canvas is shown at the stretched size
with `image-rendering:pixelated`. Two limits:

- It needs the page served over http(s), such as GitHub Pages or any local server.
  Opened straight from disk, the browser treats every picture as another site's and
  leaves it out of the copy, so there, and in browsers without the API, stretch-to-fit
  falls back to scaling with a transform, which is smoothed.
- Switching the setting moves the screen in or out of the canvas, which resets the scroll
  positions of anything scrolled inside it.

## Scroll bars

`css/win2k.css` draws the classic scroll bar with `::-webkit-scrollbar` rules, which Chrome
and Edge follow and Firefox ignores. Where `CSS.supports('selector(::-webkit-scrollbar)')`
is false, `js/scrollbars.js` draws the same bar itself (`#dev:jsbars`, or `localStorage`
`c2k.jsbars` set to `1`, forces that in Chrome and Edge too):

- Every element on the screen whose overflow is `auto` or `scroll` gets one, including
  those made later, which a MutationObserver finds.
- The element hides the browser's own bar (`scrollbar-width:none`) and makes its right or
  bottom border 16px wider, so its content narrows exactly as it would for a real bar. Its
  sunken edge, a `border-image`, keeps its own width, so the bar sits inside it.
- The bar is a set of plain boxes laid over that border, inserted straight after the
  element and styled by the `.jsb` rules, which repeat the `::-webkit-scrollbar` ones.

At 1x the two are identical pixel for pixel, thumbs included: the script sizes the thumb
by Edge's formula, the track times the visible part, rounded, never under 17px. Edge works
it out in device pixels, so at 2x and above its thumb can come out half a screen pixel
longer or shorter, where the script's stays on whole screen pixels. Pressing follows
Windows 2000 rather than Edge: an arrow scrolls one line of the pane (14px in Notepad,
16px in a list), the track a whole page, both repeat while held, and a dragged thumb
springs back when the pointer strays more than eight bar widths to the side.

## Assets

All sliced at 1:1 out of the original files, nothing redrawn:

| Asset | Source |
| --- | --- |
| `assets/wallpaper.png` | layer 1 of `citrouille 2000.pdn` |
| `assets/icons/*.png` | layer 2 of the same file, which holds the icons on transparency |
| `assets/ui/start.png`, `sep.png`, `ql-*.png`, `tray-*.png` | layer 4, one sprite per part, so the Start button can actually depress |
| `assets/ui/start-pumpkin.png` | the pumpkin of `assets/ui/start.png` (x 4 to 18, y 3 to 16), its button face made clear, by `tools/cut-start-pumpkin.py`; the button is now drawn in CSS with its word as text, so that the word follows the language, and in Kanish it is `start.png` pixel for pixel |
| `assets/ui/btn-*.png` | the title bar buttons, from a window on layer 3 |
| `assets/ui/tb-*.png` | Explorer's Back, Forward and Up buttons, cut at 1:1 from a Windows 2000 screenshot (Wikipedia, `File:Windows 2000 scaling at 200%.png`), whose fonts are scaled but whose toolbar bitmaps are not |
| `assets/browser/*.png` | Citrouille Search's tab strip, tab, toolbar buttons, address list button and site icons, cut pixel for pixel from `Maps/Vokando-Buravetian fancy.png` by `tools/build-browser-art.py`; a button state the artwork does not show is the other state's face with this button's arrow, the tab's right end is the left one mirrored (where two tabs meet, their sides are straight and a pixel apart), and a tab that is not in front (the artwork has only one) is the same tab with its face greyed |
| `assets/browser/loading.gif` | the ring of dots a loading tab shows, drawn by `tools/build-loading-gif.py` |
| `assets/icons24/`, `js/icons24.js` | the Start menu's 24px icons, every 32px picture shrunk by nearest neighbour by `tools/build-icons24.py`; run it after adding or changing a 32px icon |
| `assets/icons/search-browser32.png`, `search-browser16.png` | Citrouille Search's icons: `Organisations/Citrouille/Citrouille search icon.png` (36 by 34) shrunk to 32 by 30 by nearest neighbour and centred in a 32 square, that shrunk to 24 for the Start menu (`search-browser24.png`), and `assets/ui/pumpkin16.png` |
| `assets/icons/folder16.png` | the 16px block of a Windows 98 icon sheet |
| `assets/icons/file16.png`, `file32.png` | the plain page that shortcuts and files of an unknown type show: the Windows 98 icon pack's `file_windows-1` and `-0` (cut to its outline), with the Windows flag taken off and the Citrouille pumpkin put on, by `tools/build-file-icon.ps1`. The 32px pumpkin is the Start button's, pixel for pixel; the 16px one is drawn small from its colours |
| `assets/icons/desktop16.png`, `taskmgr16.png`, `taskmgr32.png`, `clock16.png`, `volctl16.png`, `multimedia16.png`, `multimedia32.png`, `search16.png`, `search32.png`, `folder-open16.png`, `sm-run16.png` | copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`desktop-4`, `computer_taskmgr-1` and `-0`, `clock-0`, `mixer_sound-1`, `multimedia-5` and `-0`, `search_file-2` and `-1`, `directory_open_cool-4`, `application_hourglass_small-5`) |
| `assets/ui/check.png`, `check-dis.png`, `radio.png`, `radio-on.png` | the check mark and option button faces, drawn pixel by pixel so no browser control shows inside the machine |
| `assets/icons/calc16.png`, `calc32.png`, `cmd16.png`, `cmd32.png`, `paint16.png`, `paint32.png`, `taper16.png`, `taper32.png`, `file-doc16.png`, `file-doc32.png`, `printer16.png` | copied unchanged from the same Windows 98 icon pack (`calculator-1` and `-0`, `console_prompt-1` and `-0`, `paint_old-1` and `-0`, `write_wordpad-0` and `-1`, `write_file-0` and `-1`, `printer-4`) |
| `assets/icons/control16.png`, `control32.png`, `display16.png`, `display32.png`, `timedate16.png`, `timedate32.png`, `fonts16.png`, `fonts32.png`, `mmsys16.png`, `mmsys32.png`, `help-book16.png`, `help-page16.png`, `file-chm16.png`, `file-chm32.png` | copied unchanged from the same pack (`directory_control_panel-1` and `-2`, `display_properties-0` and `-2`, `time_and_date-1` and `-0`, `directory_fonts-2` and `-1`, `loudspeaker_rays-1` and `-0`, `help_book_small-1`, `help_sheet-1`, `help_sheet-1` and `-0`) |
| `assets/icons/msg-info16.png`, `msg-info32.png`, `msg-warning*`, `msg-error*`, `msg-question*` | the message box symbols, each box showing its kind's: copied unchanged from the same pack (`msg_information`, `msg_warning`, `msg_error` and `msg_question`, `-2` for 16px and `-0` for 32px) |
| `assets/icons/imgview16.png`, `imgview32.png` | Image Viewer's icon, cut at 1:1 from the picture windows' title bars in `Maps/Vokando-Buravetian fancy.png`, where it is 15x15 and sits in the corner of the 16px square; the 32px one is that at an exact 2x, as no larger version is drawn anywhere |
| `assets/ui/glyphs/*.png` | Citrouille Paint's tool buttons, the glyphs on Taperlettre's toolbar and format bar, and Help's Hide, Show and Options buttons (`hp-*.png`), drawn pixel by pixel by `tools/build-glyphs.ps1` |
| `assets/cursors/move*.png` | the four-way arrow Move from a window menu shows, drawn by `tools/build-cursors.ps1` like the other pointers |
| `assets/cursors/hand*.png` | the hand shown over Help's links and, with single-click opening, over icons: not drawn but copied pixel for pixel from Windows' own, cursor resource 108 in `comctl32.dll` version 5.82 (kept in `C:\Windows\WinSxS`), written out by the same script |
| `assets/cursors/large/`, `xlarge/`, `inverted/`, `black/`, `shadow/` and each of the first four with `-shadow` | Mouse Properties' pointer schemes: every pointer above, made from the 1x ones by `tools/build-cursors.ps1`: each pixel 2 or 3 pixels square for large and extra large (at most 128 pixels across, the most a browser shows), black and white swapped for Black; for Inverted, as Windows' own `arrow_i.cur` and the rest in `C:\Windows\Cursors` are, the pointer as it looks over white and, at 1x, its black outline (`-edge`) and its body (`-body`), which `js/cplfx.js` inverts the screen with; and for the shadow a copy of the pointer two pixels down and to the right in black at a third |
| `assets/cursors/help*.png`, `working*.png`, `cross*.png`, `pen*.png`, `up*.png` | Help Select, Working In Background, Precision Select, Handwriting and Alternate Select, shown only in Mouse Properties' Pointers list: copied pixel for pixel from Windows' classic pointers in `user32.dll` (cursor resources 112, 111, 103, 113 and 104), each cropped to its outline, by `tools/build-cursors.ps1`. Windows' cross inverted the screen under it, which a picture cannot, so its 2-pixel lines are black with a white edge, as Windows Black draws its cross |
| `assets/cursors/no*.png` | the "no drop" pointer over a place that refuses a dragged file: copied pixel for pixel from `ole32.dll`'s drag-and-drop cursor resource 1, unchanged since Windows 95, cropped to its 20x20 outline, written out by the same script |
| `assets/ui/tzmap.png` | Date/Time's world map, 356 by 184 like Windows 2000's: the user's `Maps/Chron_Timezones.png` with its land and sea told apart by their fill colours, reduced to 356 pixels wide by area averaging and put in Windows' two colours, navy sea and green land, by `tools/build-tz-map.py` |
| `assets/ui/tray-kn.png` | the user's own input locale indicator, kept as drawn |
| `assets/ui/tray-ak.png`, `-av`, `-cu`, `-fl`, `-gw`, `-kg`, `-kr`, `-sw`, `-vn` | the other codes, drawn to match it by `tools/build-tray-locales.py`: its box and colours, the letters in the machine's 11px UI font (`assets/fonts/CitrouilleUI-Regular.ttf`) on KN's top row, centred by their ink. The script draws KN the same way first and stops unless it matches `tray-kn.png` pixel for pixel |
| `assets/ui/welcome-banner.png` | the logo on Getting Started's banner, cut from `assets/tarte-logo.png` by `tools/build-welcome-banner.py`: the pumpkin (from column 1113, where the "e" of Tarte ends) moved in front of the "Tarte / Citrouille / 2000" lettering with 50px between them, then reduced to 46px tall by area averaging, since it is smooth art and not pixel art. It stays transparent over the banner's black-to-orange gradient |
| `assets/tarte-logo.png` | `Tarte 2000 logo.png` from the Chron artwork, unchanged: the source for the banner above |
| `assets/icons/register32.png`, `tour32.png`, `connworld32.png` | Getting Started's Register Now, Discover Tarte and Connect to the Internet: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`registration-0`, `help_book_computer-0`, `connected_world-0`) |
| `assets/boot.png` | `Citrouille Tarte 2000 loading.png`, with the progress bar cleared and its two lines of text taken out, by `tools/build-boot.py`; the text is written over it in the UI font, so that it follows the language (see **Languages**), and in Kanish it lands on the artwork's pixels |
| `assets/ui/boot-copyright.png` | "Copyright ©" cut at 1:1 from `Citrouille Tarte 2000 loading.png` by `tools/build-boot.py`, since its "y" and its copyright sign are not the UI font's; shown in Kanish only, every other language writing its own word for Copyright as text |
| `assets/fonts/sizes/CitrouilleUI-*.woff`, `CitrouilleMono-*.woff` | Taperlettre's font sizes, not sliced but traced like the UI fonts by `tools/build-fonts.ps1` from the installed Tahoma and Consolas, regular and bold: every pixel size from 4 to 48 (3 to 36 pt, so a typed 13 or 10.5 has one too) plus 64, 80 and 96 px, the two larger WordPad sizes and the font viewer's 60 pt. `CitrouilleUI-21-Bold.woff` is Tahoma Bold at 21 px, which is 16 pt. Only the sizes `css/fonts.css` lacks are built: 185 files, 2.0 MB in all, packed as WOFF (the same font, zlib-compressed). Every pixel size up to 96 would add another 4.5 MB |
| `assets/fonts/sizes/Citrouille<Name>-<px>-<Weight>.woff` | the rest of Windows 2000's stock fonts at the same 48 sizes, traced by `tools/build-fonts.ps1` through `PixelFont.BuildFace` from the fonts installed on the machine that builds them: `Arial` (Arial), `ArialBlack` (Arial Black), `Verdana` (Verdana), `Impact` (Impact), `CourierNew` (Courier New), `LucidaConsole` (Lucida Console), `TimesNewCuran` (Times New Roman), `Giorgia` (Georgia), `ValdinoLinetype` (Palatino Linotype), `LucidaSansUniversal` (Lucida Sans Unicode), `Citdings` (Wingdings), `SansSerif` (Microsoft Sans Serif, shown as Citrouille Sans Serif), `ComicSansCT` (Comic Sans MS), `TrebuchetCT` (Trebuchet MS), `Symbol`, `Webdings`, `Marlett`. Regular and bold; where the real font has no bold (Lucida Console, Lucida Sans Unicode, Microsoft Sans Serif, Arial Black, Impact and the four symbol fonts) the bold is the one GDI makes up, as Windows draws them. 1,632 files, 19.6 MB |
| `assets/fonts/sizes/CitrouilleScript-<px>-<runes, gothic, signs, signs-bold>.woff` | the runes (Segoe UI Historic), the Japanese (MS UI Gothic) and the signs (Tahoma) of `css/script-fonts.css` at every size but 11 px (80 px included), which is embedded; built by `tools/build-script-fonts.ps1`, 188 files, 3.3 MB. The runes and the Japanese have no bold, so one file serves both weights |
| `drive/C/Citrouille/Fonts/*.ttf` | placeholders in the form `size: 276 KB`, one for each stock font, as `loxbury.ttf` and `citmono.ttf` are: `arial.ttf`, `ariblk.ttf`, `verdana.ttf`, `impact.ttf`, `cour.ttf`, `lucon.ttf`, `times.ttf`, `giorgia.ttf`, `valdino.ttf`, `l_10646.ttf` (Lucida Sans Universal), `citdings.ttf`, `citsans.ttf`, `comic.ttf`, `trebuc.ttf`, `symbol.ttf`, `webdings.ttf`, `marlett.ttf`. The sizes are plausible Windows 2000 ones, from memory, not measured |
| `css/font-sizes.css` | written by the same build step: one `@font-face` per size, family named by pixel size (`"Citrouille UI 21"`). It loads the files by `url()` rather than embedding them, so a browser fetches only the sizes a document uses. Over `file://` a browser that refuses to fetch fonts draws those sizes in the installed Tahoma or Consolas instead, through a `local()` fallback. It also names the installed outlines themselves (`"Citrouille UI Scalable"`, `"Citrouille Arial Scalable"` and so on), which Taperlettre uses for a size above 48 px that has no pixel font |
| `assets/icons/` `access16.png`, `access32.png`, `joystick16.png`, `joystick32.png`, `inetopt16.png`, `inetopt32.png`, `keyboard32.png`, `mouse16.png`, `mouse32.png`, `telephony16.png`, `telephony32.png`, `power16.png`, `power32.png`, `scanner16.png`, `scanner32.png`, `system16.png`, `system32.png`, `users16.png`, `users32.png`, `hardware16.png`, `hardware32.png`, `appwiz16.png`, `appwiz32.png`, `admintools16.png`, `admintools32.png`, `netconn16.png`, `netconn32.png`, `printers16.png`, `printers32.png`, `schedtasks16.png`, `schedtasks32.png`, `regional16.png`, `regional32.png`, `printer32.png`, `addprinter16.png`, `addprinter32.png`, `netwiz16.png`, `netwiz32.png`, `inetconn32.png`, `lan16.png`, `lan32.png`, `lan-unplugged16.png`, `netproto16.png`, `addtask16.png`, `addtask32.png`, `task16.png`, `task32.png`, `components16.png`, `components32.png`, `cdinstall32.png`, `folder-open32.png`, `kbdelay32.png`, `kbrate32.png`, `mousespeed32.png`, `mousesnap32.png`, `settings16.png`, `key16.png`, `compmgmt16.png`, `compmgmt32.png`, `tools16.png`, `eventlog16.png`, `eventlog32.png`, `services16.png`, `services32.png`, `perf16.png`, `perf32.png`, `secpol16.png`, `secpol32.png`, `odbc16.png`, `odbc32.png`, `comsvc16.png`, `comsvc32.png` | the Control Panel applets, their folders' items, wizards and consoles: copied unchanged from the Windows 98 icon pack in `assets/win98_icons`, in the same order (`accessibility-5`, `accessibility-3`, `joystick-1`, `joystick-3`, `internet_options-3`, `internet_options-4`, `keyboard-4`, `mouse-3`, `mouse-1`, `telephony-5`, `telephony-3`, `ac_plug-1`, `ac_plug-0`, `scanner_camera-5`, `scanner_camera-3`, `computer-1`, `computer-3`, `users_key-5`, `users_key-3`, `hardware-1`, `hardware-3`, `appwizard-1`, `appwizard-3`, `directory_admin_tools-1`, `directory_admin_tools-3`, `directory_network_conn-1`, `directory_network_conn-3`, `template_printer-3`, `template_printer-4`, `template_sched_task-2`, `template_sched_task-3`, `globe_map-4`, `globe_map-5`, `printer-5`, `printer_feeding_slot-1`, `printer_feeding_slot-0`, `internet_connection_wiz-5`, `internet_connection_wiz-3`, `internet_connection_wiz-3`, `network_normal_two_pcs-1`, `network_normal_two_pcs-2`, `conn_pcs_no_network`, `network-1`, `template_sched_task-0`, `template_sched_task-1`, `template_sched_task-0`, `sched_tasks`, `package-0`, `package-1`, `installer-2`, `directory_open_cool-5`, `keyboard_delay`, `keyboard_repeat_rate`, `mouse_speed`, `mouse_snap`, `settings_gear-5`, `key_padlock-1`, `computer-1`, `computer_gear`, `tools_gear-1`, `catalog-0`, `event_log`, `gears-1`, `gears-0`, `bar_graph-0`, `bar_graph-1`, `certificate_seal_lock-0`, `certificate_seal_lock-1`, `odbc-1`, `odbc-3`, `gears_3-1`, `gears_3-0`) |
| `assets/icons/tarte16.png`, `tarte32.png` | the Tarte logo, which System Properties shows: the Start button's 15x14 pumpkin from `assets/ui/start.png` (x 4 to 18, y 3 to 16), every pixel that is not the button face, on a clear 16x16 one row down; the 32px one is it at an exact 2x |
| `css/script-fonts.css` | written by `tools/build-script-fonts.ps1`, which traces glyphs like `tools/build-fonts.ps1` does (GDI, `NONANTIALIASED_QUALITY`, through `tools/PixelFont.cs`) and adds them to the Citrouille UI family by `unicode-range`, embedded at 11px and as `CitrouilleScript-*.woff` files loaded by `url()` for each of the other sizes (`"Citrouille UI 21"` and so on), so a rune or a kana typed in Taperlettre at any size is drawn in pixels of that size: the Krenish-Gwerinish runes from the installed Segoe UI Historic (`seguihis.ttf`), every rune the user's script converter's `krenogwero` table writes, U+102D0 included; the Japanese of the Akasoran dates from MS UI Gothic (`msgothic.ttc`), the Japanese Windows 2000 UI font, at 11px, where GDI draws its embedded bitmaps; and the Kanish krone, pysau and scilling signs (U+20AD, U+03A8, U+A7A8) from Tahoma, which the Tahoma set in `css/fonts.css` lacks |
| `assets/icons/minesweeper-source34.png` | the user's `mindsweeper icon 32.png` (`Organisations/Citrouille`), copied unchanged. It is 34 by 34, not 32 |
| `assets/icons/minesweeper32.png`, `minesweeper16.png` | Minesweeper's icons, by `tools/build-minesweeper-icons.py`: the 32px one is the source shrunk 34 to 32 with no smoothing and no averaging (nearest neighbour, which drops source rows and columns 8 and 25; those rows are copies of their neighbours, so nothing is lost); the 16px one is that shrunk with no smoothing and no averaging, keeping the pixel at the odd column and odd row of each 2 by 2 block, so it has only colours the artwork has (black, white and two greys) |
| `assets/ui/minesweeper.png`, `ms-field.png`, `ms-outer.png` | Minesweeper's pictures, drawn pixel by pixel in the style of Windows 2000's by `tools/build-minesweeper-art.py` (the sheet's layout is in the script's header): sixteen 16px cells, the twelve 13 by 23 seven-segment digits and five 24px face buttons, and the 3px sunken edge round the field and the 3px raised edge round the game as `border-image`s. The classic colours; the digits' shapes, flag and mine are this machine's own |
| `assets/icons/solitaire32.png`, `solitaire16.png` | Solitaire's icons: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`game_solitaire-0` and `-1`). No Citrouille artwork exists for it |
| `assets/icons/magnify32.png`, `magnify16.png`, `osk32.png`, `osk16.png`, `narrator32.png`, `narrator16.png` | Magnifier's, On-Screen Keyboard's and Narrator's icons: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`magnifying_glass-0` and `-1`, `screen_keyboard-0` and `-1`, `loudspeaker_rays-0` and `-1`). Utility Manager uses `access32.png` and `access16.png`, already here. No Citrouille artwork exists for any of them |
| `assets/ui/cards.png`, `cardbacks.png`, `cardslots.png` | Solitaire's cards, drawn pixel by pixel by `tools/build-cards.py`: the 52 faces (71 by 96, thirteen across and clubs, diamonds, hearts and spades down, the corners left clear, the rank with a small suit beside it so a stack shows both, pips laid out as on playing cards, a jack, queen and king drawn as plain pictures), twelve backs of the machine's own designs (crosshatch, weave, castle, island, hand of cards, robot, roses, fish, shell, pyramids, sun, night), and three pictures of an empty place (a pile, a deck that can be turned over, a deck that cannot). The size and the order of the suits are those of Windows' `cards.dll`; none of the pictures are. The suits are the usual four |
| `assets/icons/cdplayer32.png`, `cdplayer16.png` | CD Player's icons, and the icon of D: while an audio disc is in: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`cd_audio_cd-0` and `-1`). No Citrouille artwork exists for it |
| `assets/icons/mplayer32.png`, `mplayer16.png` | Citrouille Media Player's icons: copied unchanged from the same pack (`active_movie-1` and `-0`, the ActiveMovie of Windows Media Player 6.4's day). No Citrouille artwork exists for it |
| `assets/icons/sndrec32.png`, `sndrec16.png` | Sound Recorder's icons: copied unchanged from the same pack (`microphone-0` and `-1`). No Citrouille artwork exists for it |
| `assets/ui/media-glyphs.png` | the pictures on the transport buttons of the three programs (play, stop, pause, record, rewind, fast forward, previous, next, skip back and forward, eject, speaker, muted speaker), sixteen 16 by 16 cells across with the greyed copy of each in the row below, drawn pixel by pixel by `tools/build-media-art.py` |
| `drive/D/Track01.cda.wav` to `Track04.cda.wav` | the audio disc in D:, four short tunes of sine tones, 8 Bit Mono at 11.025 kHz, made by `tools/build-cd-disc.py`: not recorded from anything |
| `assets/icons/diskclean32.png`, `diskclean16.png` | Disk Cleanup's icons: copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`clean_drive-0` and `-2`, the 32px and 16px pictures). No Citrouille artwork exists for it |
| `assets/icons/defrag32.png`, `defrag16.png` | Disk Defragmenter's icons: copied unchanged from the Windows 98 icon pack (`defragment-0` and `-1`) |
| `assets/icons/backup32.png`, `backup16.png` | Backup's icons, also the `.bkf` file type's: copied unchanged from the Windows 98 icon pack (`backup_devices_2-0` and `-1`) |
| `assets/icons/charmap32.png`, `charmap16.png`, `hypertrm32.png`, `hypertrm16.png`, `wab32.png`, `wab16.png` | Character Map's, HyperTerminal's and Address Book's icons, copied unchanged from the Windows 98 icon pack in `assets/win98_icons` (`charmap_w2k-0` and `-1`, `modem-2` and `-0`, `address_book-0` and `-1`) by `tools/build-comms-icons.py`; the pack has no HyperTerminal icon, so the telephone on its modem stands in for it, and a saved connection shows the same |
| `assets/icons/dialer32.png`, `dialer16.png` | Phone Dialer's icons: the 32 and 16 pixel pictures of `phone_desk.ico` in the same pack, read out of the .ico by the same script (the pack has no png of it) |
| `assets/ui/glyphs/ht-send.png`, `ht-receive.png`, `ht-props.png`, `ht-hang.png` | HyperTerminal's toolbar pictures for Send, Receive, Properties and Disconnect, 16 by 16, drawn pixel by pixel by `tools/build-hypertrm-art.py` in the pack's style (a page with an arrow or a tick; `ht-hang.png` is `dialer16.png` with a red bar across it). New, Open and Call use `file16.png`, `folder-open16.png` and `dialer16.png` |
| `assets/ui/glyphs/wab-group.png`, `wab-delete.png` | Address Book's group mark (two people) and Delete cross, 16 by 16, drawn pixel by pixel by `tools/build-wab-art.py` in the pack's style, as the pack has no 16 pixel picture of either |

Two glyphs are drawn by hand, pixel by pixel, because no reference shows them: the restore
button, since no maximised window appears in any of the art, and the enabled maximise
button, because the only one in the art is greyed out. The disabled one is kept as
`btn-max-disabled.png`.

The Windows 2000 screenshot shows Forward only greyed and Up only enabled, so the enabled
Forward is the enabled Back mirrored, and the greyed Up is made from the enabled one the
way the system greys an icon. The two drop-down arrows are drawn by hand. The real buttons
change to colour icons when pointed at, but no reference shows the colour versions, so here
they stay grey and only raise their edge.

The inactive tab caps are the active ones recoloured, so an inactive tab still flares on
an edge that does not meet another tab.

The window chrome is not sprited. It is CSS, using the exact palette sampled from the
artwork: face `#D4D0C8`, highlight `#FFFFFF`, shadow `#808080`, dark `#404040`, active
caption `#0B256B` to `#A6CAF0`, inactive caption a flat `#6080B4`. Pressed taskbar buttons
get the classic 50% dither.
The scroll bars are CSS too, the same dither for the track and arrows built from 1px rows
of inline SVG; see **Scroll bars**.

The browser chrome is measured, not guessed: a 20px tab strip running `#000000` to
`#616161` over a 1px `#1E1E1E` line, then a 30px toolbar running `#F3F2F0` to `#D8D4CD`
with 16px controls sitting 9px down.

## Languages

Regional Options' General tab has a **Menus and dialogs** list, as Windows 2000 had with
the Multilingual User Interface. The choice is kept with the other settings
(`localStorage` `c2k.cpl.language`) and, like the real one, takes effect at the next
startup: the machine says so when it is applied. Shut down and click the screen to start
again in the new language.

| In the list | Translated as | Dictionary |
| --- | --- | --- |
| Kanish (Kanland) | British English, the text in the scripts | none |
| Kanish (Athanasia) | American English | `js/lang/kn-AT.js`, made by `tools/build-lang-kn-AT.py` |
| Kagan | German | `js/lang/kg.js` |
| Fellnorian | Norwegian Bokmål | `js/lang/fl.js` |
| Avansch | Danish | `js/lang/av.js` |
| Cunarian | Italian | `js/lang/cu.js` |
| Voseni (Vosennac) | French | `js/lang/vn.js` |
| Voseni (New Cona) | Quebec French | `js/lang/vn-NC.js`, only where Quebec differs |
| Akasoran | Japanese | `js/lang/ak.js` |
| Krenish | Swedish, shown in the Krenish-Gwerinish runes | `js/lang/kr.js` |
| Gweraeg | Welsh, shown in the runes | `js/lang/gw.js` |

How it works, in `js/lang.js`:

- Every piece of text the system shows is listed in `js/lang/catalogue.js`, keyed by its
  Kanish wording. Text built from parts is a template: `Cannot find "{0}".`. A menu label
  keeps its access key, `E&xit`. `help:<id>` is a whole Help topic.
- A dictionary maps those keys to the translation. A translated label carries its own
  access key, which must be unique in its menu. `start|&Help` is a key for one menu only,
  here the Start menu, for a label worded differently there.
- With any language but Kanish (Kanland), whatever the scripts write into the page goes
  through the dictionary as it is written, so no call site needs changing and the code
  still works on the Kanish text. What is missing stays in Kanish. A variety names its
  parent in `js/lang.js` and holds only its differences: New Cona falls back to Vosennac,
  Athanasia to Kanland.
- What is never translated: the names and contents of what is on the disk (Explorer,
  the desktop and the Start menu show them as they are), documents, what the user types,
  and `js/lang/keep.txt`: countries, places, time zones, the calendar's months and days,
  the Chron names already French, and the language names in the list.
- `js/lang/names.txt` holds the rules for the Chron names and terms and the forms decided
  for each language. Akasoran writes the Chron names in katakana and Krenish and Gweraeg
  show everything in runes; `js/lang.js` does both as the text is shown.

To add or finish a language:

1. After changing any wording in the scripts, rebuild the catalogue and the Athanasian
   spelling: `python tools/build-lang-catalogue.py`, then `python tools/build-lang-kn-AT.py`.
   Text the scripts build out of other text goes in `js/lang/extra.txt`; strings the
   builder takes for text but the system never shows go in `js/lang/skip.txt`.
2. Fill the language's file in `js/lang/`, `LANG.add('<id>', { strings }, { help })`, in
   the form `js/lang/kg.js` has: every key and string in double quotes. A new language
   also needs a row in `LIST` in `js/lang.js` and a `<script>` line in `index.html`.
3. List what is still missing: `python tools/lang-coverage.py <id>`, or with `--count`
   for the numbers only. It exits 1 while anything is missing.
4. For Akasoran, run `powershell -File "tools\build-script-fonts.ps1"` afterwards: it
   takes every Japanese character `js/lang/ak.js` uses from MS UI Gothic. The pixel fonts
   already cover the Latin letters the other languages need, and the runes.

## Known gaps

- Paint's tools show the arrow instead of their own pointers, and Taperlettre's page shows the
  arrow instead of the I-beam.
- The Start menu's "Citrouille 2000" banner is 14px bold, which has no pixel font, so it is
  smoothed.
- Inactive browser tabs are a guess: no reference art shows one.
- In Taperlettre, a size above 36 points other than 48 and 72 is cut to whole pixels by an SVG
  filter, and two such runs meeting inside a selection show a faint 1-pixel seam.
- Which sound each event used is from Windows 98's and NT 4.0's schemes and memory. Nothing
  plays New Mail Notification.
- A drive's Properties sheet has no Tools tab; `SYSTOOLS.openFor` is what its buttons would call.
- Some wording is written here and not copied from Windows: Disk Cleanup's descriptions, Phone
  Dialer's messages and some of Address Book's. German follows German Windows 2000 only where
  it was known.
- Mouse: a page cannot move the computer's pointer, so with a non-default speed or
  acceleration, Snap To or MouseKeys, the first click takes Pointer Lock and the machine draws
  its own pointer. The browser shows its notice, Escape gives the pointer back, and while it is
  held a press does not place the caret and CSS hover does nothing.
- With the buttons swapped, the caret the right button places is measured on a copy of the box,
  so a font the copy cannot match can put it a character off.
- Accessibility Options: a key StickyKeys or FilterKeys holds back is typed again in script, so
  only characters, editing keys, caret keys and the Ctrl edit commands work. Keyboard repeats
  other than the default are made the same way.
- Display: a tall font such as Impact overflows its row a little, large Marlett glyphs are
  approximated, and 256 Colours dithers the wallpaper with its own pattern.
- A new language of menus and dialogs takes effect at the next startup. The Help viewer's
  Alt+C, Alt+N and Alt+S and Taperlettre's B, C and U buttons stay as they are.
