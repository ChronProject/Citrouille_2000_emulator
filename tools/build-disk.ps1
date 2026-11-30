# Reads the drive folder and writes js/disk.js, which is what the machine boots from.
#
#   drive\A, drive\C, drive\D ...   one folder per drive letter
#
# Browsers will not list a folder or read a file from a page opened as file://, so the
# page cannot look at drive\ itself. This turns it into a script the page can load.
# Run it (or double click build-disk.bat) after changing anything in drive\.
#
# What becomes what:
#   text files (.txt .ini .bat .log .inf)   their text is copied in, so Notepad opens it
#   a non-text file whose whole content is a line like "size: 88 KB"
#                                           a placeholder: it shows as an 88 KB file, and
#                                           opening it gives what a real one would
#   any other file                          listed at its real size; pictures and sounds
#                                           are opened straight from drive\
#   a .wav or .mp3                          also has its format read, for Sound's Properties
#   a .doc that is text, plain or with simple tags like <b> and <p>
#                                           its text is copied in, so Taperlettre opens it
# desktop.ini, Thumbs.db, .gitkeep and hidden or system files are skipped. Google Drive puts a
# desktop.ini in every folder, so they would otherwise turn up everywhere.

$ErrorActionPreference = 'Stop'
$root  = Split-Path -Parent $PSScriptRoot
$drive = Join-Path $root 'drive'
$out   = Join-Path $root 'js\disk.js'

$TEXT  = @('txt', 'ini', 'bat', 'log', 'inf')
$SKIP  = @('desktop.ini', 'thumbs.db', '.ds_store', '.gitkeep')
$PLACEHOLDER = '^\s*size\s*[:=]\s*(\d+)\s*(kb)?\s*$'
$utf8 = New-Object System.Text.UTF8Encoding $false

function Get-Ext($name) {
    $i = $name.LastIndexOf('.')
    if ($i -lt 0) { return '' }
    return $name.Substring($i + 1).ToLowerInvariant()
}

function Get-Kb($bytes) {
    return [int][Math]::Ceiling($bytes / 1024.0)
}

# What a sound holds, for Sound's Properties: its format, channels and rate, and how many
# bytes of sound there are. A wave file says so in its header and an MP3 in the header of
# its first frame. tag is the wave format number: 1 is PCM, 85 is MPEG Layer-3, which is
# also what an MP3 is given. Anything that is neither gives nothing.
function Read-Sound($file) {
    $b = [IO.File]::ReadAllBytes($file)
    $n = $b.Length
    $ascii = [Text.Encoding]::ASCII

    if ($n -ge 12 -and $ascii.GetString($b, 0, 4) -eq 'RIFF' -and $ascii.GetString($b, 8, 4) -eq 'WAVE') {
        $info = [ordered]@{}
        $p = 12
        while ($p + 8 -le $n) {
            $id   = $ascii.GetString($b, $p, 4)
            $len  = [long][BitConverter]::ToUInt32($b, $p + 4)
            $body = $p + 8
            if ($id -eq 'fmt ' -and $body + 16 -le $n) {
                $info.tag      = [int][BitConverter]::ToUInt16($b, $body)
                $info.channels = [int][BitConverter]::ToUInt16($b, $body + 2)
                $info.rate     = [int][BitConverter]::ToUInt32($b, $body + 4)
                $info.bits     = [int][BitConverter]::ToUInt16($b, $body + 14)
            } elseif ($id -eq 'data') {
                $info.bytes = [Math]::Min($len, [long]($n - $body))
                break
            }
            $p = $body + $len + ($len % 2)
        }
        if ($info.Contains('tag') -and $info.Contains('bytes')) { return $info }
        return $null
    }

    # an MP3: step over an ID3 tag if there is one, then find the first frame
    $p = 0
    if ($n -ge 10 -and $ascii.GetString($b, 0, 3) -eq 'ID3') {
        $p = 10 + (($b[6] -band 0x7F) -shl 21) + (($b[7] -band 0x7F) -shl 14) +
                  (($b[8] -band 0x7F) -shl 7) + ($b[9] -band 0x7F)
    }
    $start = $p
    $limit = [Math]::Min($n - 4, $p + 65536)
    while ($p -le $limit -and -not ($b[$p] -eq 0xFF -and ($b[$p + 1] -band 0xE0) -eq 0xE0)) { $p++ }
    if ($p -gt $limit) { return $null }

    $ver   = ($b[$p + 1] -shr 3) -band 3       # 3 MPEG-1, 2 MPEG-2, 0 MPEG-2.5
    $layer = ($b[$p + 1] -shr 1) -band 3       # 1 is Layer III
    $bi    = ($b[$p + 2] -shr 4) -band 15
    $si    = ($b[$p + 2] -shr 2) -band 3
    $mode  = ($b[$p + 3] -shr 6) -band 3       # 3 is mono
    if ($layer -ne 1 -or $ver -eq 1 -or $bi -eq 0 -or $bi -eq 15 -or $si -eq 3) { return $null }

    if ($ver -eq 3) {
        $kbps  = (0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320)[$bi]
        $rates = 44100, 48000, 32000
    } else {
        $kbps  = (0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160)[$bi]
        $rates = if ($ver -eq 2) { 22050, 24000, 16000 } else { 11025, 12000, 8000 }
    }
    return [ordered]@{
        tag = 85; channels = $(if ($mode -eq 3) { 1 } else { 2 }); rate = $rates[$si]
        kbps = $kbps; bytes = [long]($n - $start)
    }
}

function Read-Folder($dir, $rel) {
    $nodes = New-Object System.Collections.ArrayList
    foreach ($item in Get-ChildItem -LiteralPath $dir -Force) {
        if ($SKIP -contains $item.Name.ToLowerInvariant()) { continue }
        if ($item.Attributes -band ([IO.FileAttributes]::Hidden -bor [IO.FileAttributes]::System)) { continue }
        $path = if ($rel) { "$rel/$($item.Name)" } else { $item.Name }

        if ($item.PSIsContainer) {
            [void]$nodes.Add([ordered]@{ name = $item.Name; children = @(Read-Folder $item.FullName $path) })
            continue
        }

        $ext = Get-Ext $item.Name
        $node = [ordered]@{ name = $item.Name; size = (Get-Kb $item.Length) }
        $isDocText = $false
        if ($ext -eq 'doc' -and $item.Length -lt 1048576) {
            # A Taperlettre document can be written as text: plain, or marked up with simple
            # tags such as <b> and <p>. A placeholder line or real binary bytes are not.
            $bytes = [IO.File]::ReadAllBytes($item.FullName)
            $raw = [IO.File]::ReadAllText($item.FullName, $utf8)
            if (($bytes -notcontains 0) -and ($raw -notmatch $PLACEHOLDER)) { $isDocText = $true }
        }
        if ($isDocText) {
            $node.text = $raw
            if ($raw -match '<[a-zA-Z]') { $node.rich = $true }
        } elseif ($TEXT -contains $ext) {
            $node.text = [IO.File]::ReadAllText($item.FullName, $utf8)
        } else {
            $fake = $null
            if ($item.Length -lt 64) {
                $line = [IO.File]::ReadAllText($item.FullName, $utf8)
                if ($line -match $PLACEHOLDER) { $fake = [int]$Matches[1] }
            }
            if ($fake -ne $null) { $node.size = $fake }
            else {
                $node.src = "drive/$path"
                if ($ext -eq 'wav' -or $ext -eq 'mp3') {
                    $wave = Read-Sound $item.FullName
                    if ($wave) { $node.wave = $wave }
                }
            }
        }
        [void]$nodes.Add($node)
    }
    return $nodes.ToArray()
}

if (-not (Test-Path -LiteralPath $drive)) { throw "No drive folder at $drive" }

$disk = [ordered]@{}
foreach ($letter in Get-ChildItem -LiteralPath $drive -Directory | Sort-Object Name) {
    if ($letter.Name -notmatch '^[A-Za-z]$') {
        Write-Warning "Skipping drive\$($letter.Name): drive folders are named by a single letter."
        continue
    }
    $key = $letter.Name.ToUpperInvariant() + ':'
    $disk[$key] = @(Read-Folder $letter.FullName $letter.Name)
}

$json = $disk | ConvertTo-Json -Depth 100 -Compress
$js = "/* Generated by tools\build-disk.ps1 from the drive folder. Do not edit this file:`r`n" +
      "   change what is in drive\ and run build-disk.bat again. */`r`n" +
      "var DISK = $json;`r`n"
[IO.File]::WriteAllText($out, $js, $utf8)

$files = 0; $folders = 0
function Count-Nodes($list) {
    foreach ($n in $list) {
        if ($n.Contains('children')) { $script:folders++; Count-Nodes $n.children } else { $script:files++ }
    }
}
foreach ($k in $disk.Keys) { Count-Nodes $disk[$k] }
Write-Host "Wrote js\disk.js: $($disk.Count) drives, $folders folders, $files files."
