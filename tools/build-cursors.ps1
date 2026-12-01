# Draws the pointers used by the shell. Run from the project root:
#   powershell -File "toolsuild-cursors.ps1"
#
# The straight ones are written out as pixel maps; the two diagonals are generated from
# their geometry, because a 45 degree double arrow is easier to get right that way than
# by hand. Every one is written at 1x and again at 2x by whole-pixel doubling.

# Draws the standard pointers of the period as PNGs.
#   K = black outline   W = white fill   . = transparent
# Each is written at 1x and again at 2x by whole-pixel doubling, so a cursor stays sharp
# when the screen is scaled up. The hotspot is recorded in cursors.txt for the CSS.
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

$out = Join-Path (Get-Location) 'assets\cursors'
if (-not (Test-Path $out)) { New-Item -ItemType Directory -Path $out | Out-Null }

$defs = @{}

$defs['text'] = @'
WWW.WWW
WKKKKKW
WWWKWWW
..WKW..
..WKW..
..WKW..
..WKW..
..WKW..
..WKW..
..WKW..
..WKW..
..WKW..
..WKW..
WWWKWWW
WKKKKKW
WWW.WWW
'@

$defs['wait'] = @'
KKKKKKKKKK
KWWWWWWWWK
KWWWWWWWWK
KWKKKKKKWK
KWWKKKKWWK
.KWWKKWWK.
.KWWKKWWK.
..KWWWWK..
..KWWWWK..
..KWWWWK..
.KWWWWWWK.
.KWWWWWWK.
KWWKKKKWWK
KWKKKKKKWK
KWKKKKKKWK
KKKKKKKKKK
'@

$defs['size-ew'] = @'
....K.......K....
...KK.......KK...
..KWK.......KWK..
.KWWKKKKKKKKKWWK.
KWWWWWWWWWWWWWWWK
.KWWKKKKKKKKKWWK.
..KWK.......KWK..
...KK.......KK...
....K.......K....
'@

$defs['size-ns'] = @'
....K....
...KWK...
..KWWWK..
.KWWWWWK.
KKKKWKKKK
...KWK...
...KWK...
...KWK...
...KWK...
...KWK...
...KWK...
KKKKWKKKK
.KWWWWWK.
..KWWWK..
...KWK...
....K....
'@

# the four-way arrow a window shows while Move from its window menu is carrying it
$defs['move'] = @'
.......K.......
......KWK......
.....KWWWK.....
....KKKWKKK....
...K..KWK..K...
..KK..KWK..KK..
.KWKKKKWKKKKWK.
KWWWWWWWWWWWWWK
.KWKKKKWKKKKWK.
..KK..KWK..KK..
...K..KWK..K...
....KKKWKKK....
.....KWWWK.....
......KWK......
.......K.......
'@

# the pointing hand over a link, or over an icon when Folder Options opens items with a
# single click. It is not drawn: it is copied pixel for pixel from Windows' own, cursor
# resource 108 in the common controls library (comctl32.dll version 5.82, which Windows
# still keeps in WinSxS), cropped to its 17x22 outline. Its hotspot is the fingertip.
$defs['hand'] = @'
.....KK..........
....KWWK.........
....KWWK.........
....KWWK.........
....KWWK.........
....KWWKKK.......
....KWWKWWKKK....
....KWWKWWKWWKK..
....KWWKWWKWWKWK.
KKK.KWWKWWKWWKWWK
KWWKKWWWWWWWWKWWK
KWWWKWWWWWWWWWWWK
.KWWKWWWWWWWWWWWK
..KWKWWWWWWWWWWWK
..KWWWWWWWWWWWWWK
...KWWWWWWWWWWWWK
...KWWWWWWWWWWWK.
....KWWWWWWWWWWK.
....KWWWWWWWWWWK.
.....KWWWWWWWWK..
.....KWWWWWWWWK..
.....KKKKKKKKKK..
'@

# the "no drop" pointer, over a place that will not take what is being dragged. It is
# not drawn: it is ole32.dll's drag-and-drop cursor resource 1, unchanged since Windows
# 95 (Windows 11's copy still has it), cropped to its 20x20 outline. Its hotspot is the
# centre of the circle.
$defs['no'] = @'
.......WWWWWW.......
.....WWKKKKKKWW.....
....WKKKKKKKKKKW....
...WKKKKWWWWKKKKW...
..WKKKWW....WWKKKW..
.WKKKKKW......WKKKW.
.WKKWKKKW......WKKW.
WKKKWWKKKW.....WKKKW
WKKW..WKKKW.....WKKW
WKKW...WKKKW....WKKW
WKKW....WKKKW...WKKW
WKKW.....WKKKW..WKKW
WKKKW.....WKKKWWKKKW
.WKKW......WKKKWKKW.
.WKKKW......WKKKKKW.
..WKKKWW.....WKKKW..
...WKKKKWWWWWKKKW...
....WKKKKKKKKKKW....
.....WWKKKKKKWW.....
.......WWWWWW.......
'@

# Five pointers the machine itself never shows, drawn for Mouse Properties' Pointers list.
# None is drawn by hand: each is copied pixel for pixel from Windows' own classic pointers,
# which user32.dll still keeps (its 32x32 arrow, cursor resource 100, is cursor sample.png
# but for one pixel), each cropped to its outline.
# Help Select, the arrow and question mark of What's This?: user32.dll cursor resource 112
$defs['help'] = @'
K.....................
KK..........WWWWWWW...
KWK........WKKKKKKKW..
KWWK......WKKKWWKKKKW.
KWWWK....WKKKW..WKKKKW
KWWWWK...WKKKW..WKKKKW
KWWWWWK..WKKKW..WKKKKW
KWWWWWWK.WKKKW..WKKKW.
KWWWWWWWKWWWWW.WKKKW..
KWWWWWWWWK....WKKKW...
KWWWWWKKKKK..WKKKW....
KWWKWWK......WKKKW....
KWK.KWWK.....WKKKW....
KK..KWWK......WWW.....
K....KWWK....WKKKW....
.....KWWK...WKKKKKW...
......KWWK...WKKKW....
......KWWK....WWW.....
.......KK.............
'@

# Working In Background, the arrow with a small hourglass: user32.dll cursor resource 111
$defs['working'] = @'
K.....................
KK..........KKKKKKKKKK
KWK.........KKWWWWWWKK
KWWK........KKKKKKKKKK
KWWWK........KWWWWWWK.
KWWWWK.......KWWWWWWK.
KWWWWWK......KWWWKWWK.
KWWWWWWK.....KKWKWWKK.
KWWWWWWWK.....KKWWKK..
KWWWWWWWWK.....KKWK...
KWWWWWWWWWK...KKWWKK..
KWWWWWWKKKKK.KKWWWWKK.
KWWWKWWK.....KWWKWWWK.
KWWKKWWK.....KWKWKWWK.
KWK..KWWK....KKWKWKWK.
KK...KWWK...KKKKKKKKKK
K.....KWWK..KKWWWWWWKK
......KWWK..KKKKKKKKKK
.......KWWK...........
.......KWWK...........
........KK............
'@

# Precision Select: user32.dll cursor resource 103, a cross of 2-pixel lines 24 pixels
# across that inverts the screen under it. A picture cannot invert, so its lines are black
# with a white edge, the way Windows Black draws its cross and as the I-beam above is.
$defs['cross'] = @'
...........WWWW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
WWWWWWWWWWWWKKWWWWWWWWWWWW
WKKKKKKKKKKKKKKKKKKKKKKKKW
WKKKKKKKKKKKKKKKKKKKKKKKKW
WWWWWWWWWWWWKKWWWWWWWWWWWW
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WKKW...........
...........WWWW...........
'@

# Handwriting, the pen: user32.dll cursor resource 113
$defs['pen'] = @'
WW......................
WKWW....................
.WKKWW..................
.WKKKKW.................
..WKKWKW................
..WKKKWKW...............
...WKKWWKW..............
....WKKWWKW.............
.....WKKWWKW............
......WKKWWKW...........
.......WKKWWKW..........
........WKKWWKW..W......
.........WKKWWKWWKW.....
..........WKWKWKWKKW....
...........WKKKWKKKKW...
............WKKKWKWKKW..
.............WKKKWKWKKW.
..............WKKKWKWKKW
...............WKKKWKWKW
................WKKKWKKW
.................WKKKWKW
..................WKKKKW
...................WKKW.
....................WW..
'@

# Alternate Select, the upward arrow: user32.dll cursor resource 104
$defs['up'] = @'
....W....
...WKW...
..WKKKW..
.WKKKKKW.
WKKKKKKKW
WWWWKWWWW
...WKW...
...WKW...
...WKW...
...WKW...
...WKW...
...WKW...
...WKW...
...WKW...
...WKW...
...WKW...
...WKW...
...WKW...
...WWW...
'@

# hotspots, in 1x pixels
$hot = @{
  'help'       = @(0, 0)
  'working'    = @(0, 0)
  'cross'      = @(13, 13)
  'pen'        = @(1, 1)
  'up'         = @(4, 0)
  'hand'       = @(5, 0)
  'no'         = @(9, 9)
  'move'       = @(7, 7)
  'arrow'      = @(0, 0)
  'text'       = @(3, 8)
  'wait'       = @(5, 8)
  'size-ew'    = @(8, 4)
  'size-ns'    = @(4, 8)
  'size-nwse'  = @(6, 6)
  'size-nesw'  = @(6, 6)
}

# The pointer itself is canon: cursor sample.png in the project root is the reference, so
# it is copied through rather than redrawn. The others are drawn, because there is no
# reference for them, except the hand, the "no drop" pointer and the five for the
# Pointers list, copied from Windows as described above.
$canon = Join-Path (Get-Location) 'cursor sample.png'
if (Test-Path $canon) {
  $src = [System.Drawing.Bitmap]::FromFile($canon)
  foreach ($scale in 1, 2, 3) {
    $bmp = New-Object System.Drawing.Bitmap -ArgumentList ($src.Width * $scale), ($src.Height * $scale), ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    for ($y = 0; $y -lt $src.Height; $y++) {
      for ($x = 0; $x -lt $src.Width; $x++) {
        $c = $src.GetPixel($x, $y)
        for ($a = 0; $a -lt $scale; $a++) {
          for ($b = 0; $b -lt $scale; $b++) { $bmp.SetPixel($x * $scale + $b, $y * $scale + $a, $c) }
        }
      }
    }
    $sfx = if ($scale -eq 1) { '' } else { '@' + $scale + 'x' }
    $bmp.Save((Join-Path $out ('arrow' + $sfx + '.png')), [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
  }
  Write-Output ("{0,-12} {1}x{2}  hotspot 0,0   (from cursor sample.png)" -f 'arrow', $src.Width, $src.Height)
  $src.Dispose()
} else {
  Write-Output 'cursor sample.png not found, the pointer was left alone'
}

$lines = @()

foreach ($name in $defs.Keys | Sort-Object) {
  $rows = ($defs[$name] -split "`r?`n") | Where-Object { $_.Length -gt 0 }
  $w = ($rows | Measure-Object -Property Length -Maximum).Maximum
  $h = $rows.Count
  foreach ($scale in 1, 2, 3) {
    $bmp = New-Object System.Drawing.Bitmap -ArgumentList ($w * $scale), ($h * $scale), ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    for ($y = 0; $y -lt $h; $y++) {
      $row = $rows[$y]
      for ($x = 0; $x -lt $w; $x++) {
        $ch = if ($x -lt $row.Length) { $row[$x] } else { '.' }
        $col = switch ($ch) {
          'K' { [System.Drawing.Color]::FromArgb(255, 0, 0, 0) }
          'W' { [System.Drawing.Color]::FromArgb(255, 255, 255, 255) }
          default { [System.Drawing.Color]::FromArgb(0, 255, 255, 255) }
        }
        for ($sy = 0; $sy -lt $scale; $sy++) {
          for ($sx = 0; $sx -lt $scale; $sx++) {
            $bmp.SetPixel($x * $scale + $sx, $y * $scale + $sy, $col)
          }
        }
      }
    }
    $suffix = if ($scale -eq 1) { '' } else { '@' + $scale + 'x' }
    $bmp.Save((Join-Path $out ($name + $suffix + '.png')), [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
  }
  $lines += ("{0,-12} {1}x{2}  hotspot {3},{4}" -f $name, $w, $h, $hot[$name][0], $hot[$name][1])
}
$lines | ForEach-Object { Write-Output $_ }

# ---- the two diagonals ----

$out=Join-Path (Get-Location) 'assets\cursors'
# The arrow lives on an inner square one pixel in from every side, so the outline has
# somewhere to go. Without that margin the two heads ran into the corners of the canvas
# and were left with no black edge along their outer sides.
$N=17; $INSET=1; $HEAD=5
function Body([int]$x,[int]$y){
  $u = $x - $INSET; $v = $y - $INSET
  $last = $N - 1 - 2*$INSET
  if ($u -lt 0 -or $v -lt 0 -or $u -gt $last -or $v -gt $last) { return $false }
  if ([Math]::Abs($u-$v) -le 1) { return $true }
  if ($u + $v -le $HEAD) { return $true }
  if ($u + $v -ge (2*$last - $HEAD)) { return $true }
  return $false
}
$body=New-Object 'bool[,]' $N,$N
for($y=0;$y -lt $N;$y++){ for($x=0;$x -lt $N;$x++){ $body[$x,$y]=(Body $x $y) } }
foreach($flip in $false,$true){
  $name = if($flip){'size-nesw'}else{'size-nwse'}
  foreach($scale in 1,2,3){
    $bmp=New-Object System.Drawing.Bitmap -ArgumentList ($N*$scale),($N*$scale),([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    for($y=0;$y -lt $N;$y++){ for($x=0;$x -lt $N;$x++){
      $sx = if($flip){ $N-1-$x } else { $x }
      $isBody=$body[$sx,$y]; $isEdge=$false
      if(-not $isBody){
        for($dy=-1;$dy -le 1 -and -not $isEdge;$dy++){ for($dx=-1;$dx -le 1;$dx++){
          $nx=$sx+$dx; $ny=$y+$dy
          if($nx -ge 0 -and $ny -ge 0 -and $nx -lt $N -and $ny -lt $N -and $body[$nx,$ny]){ $isEdge=$true; break } }}
      }
      $col = if($isBody){[System.Drawing.Color]::White}
             elseif($isEdge){[System.Drawing.Color]::Black}
             else{[System.Drawing.Color]::FromArgb(0,255,255,255)}
      for($a=0;$a -lt $scale;$a++){ for($b=0;$b -lt $scale;$b++){ $bmp.SetPixel($x*$scale+$b,$y*$scale+$a,$col) }}
    }}
    $sfx = if($scale -eq 1){''}else{'@' + $scale + 'x'}
    $bmp.Save((Join-Path $out ($name+$sfx+'.png')),[System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
  }
}
Write-Output "regenerated at ${N}x${N}, head $HEAD"

# ---- Mouse Properties' pointer schemes ----

# Every pointer above, drawn again for the schemes Mouse Properties offers, each in a
# folder of its own under assets\cursors, with the same names, at 1x, 2x and 3x:
#   large        each pixel 2 by 2 (4 by 4 and 6 by 6 at 2x and 3x)
#   xlarge       each pixel 3 by 3 (6 and 9)
#   inverted     Windows Inverted: the outline black and the body inverting the screen
#                under it, which no picture can do, so the folder holds the pointer as it
#                looks over white (all black) for Mouse Properties' lists, and at 1x the
#                two layers js/cplfx.js draws it from: <name>-edge.png, the outline, and
#                <name>-body.png, the body in white, which it inverts the screen with
#   black        Windows Black: a black body and a white outline
# and each of those, and the standard one, again with "-shadow" (shadow, large-shadow and
# so on): a shadow of the pointer two pixels down and to the right, black at a third. A
# browser shows no pointer larger than 128 pixels, so a pointer that would come out
# larger takes the largest whole-pixel scale that fits; js/cplfx.js works out its
# hotspot the same way.
$variants = @(
  @('large', 2, $false), @('xlarge', 3, $false), @('inverted', 1, $true), @('black', 1, $true), @('standard', 1, $false)
)
$names = @('arrow', 'text', 'wait', 'size-ew', 'size-ns', 'size-nwse', 'size-nesw', 'move', 'hand', 'no',
            'help', 'working', 'cross', 'pen', 'up')
foreach ($v in $variants) {
  foreach ($shadow in $false, $true) {
    if ($v[0] -eq 'standard' -and -not $shadow) { continue }
    $dir = $v[0]
    if ($shadow) { $dir = if ($v[0] -eq 'standard') { 'shadow' } else { $v[0] + '-shadow' } }
    $vout = Join-Path $out $dir
    if (-not (Test-Path $vout)) { New-Item -ItemType Directory -Path $vout | Out-Null }
    foreach ($name in $names) {
      $src = [System.Drawing.Bitmap]::FromFile((Join-Path $out ($name + '.png')))
      $pad = if ($shadow) { 2 } else { 0 }
      $w = $src.Width + $pad; $h = $src.Height + $pad
      foreach ($scale in 1, 2, 3) {
        $f = [Math]::Min($v[1] * $scale, [Math]::Floor(128 / [Math]::Max($w, $h)))
        $bmp = New-Object System.Drawing.Bitmap -ArgumentList ($w * $f), ($h * $f), ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $g = New-Object 'System.Drawing.Color[,]' $w, $h
        for ($y = 0; $y -lt $h; $y++) { for ($x = 0; $x -lt $w; $x++) { $g[$x, $y] = [System.Drawing.Color]::FromArgb(0, 0, 0, 0) } }
        if ($shadow) {
          for ($y = 0; $y -lt $src.Height; $y++) { for ($x = 0; $x -lt $src.Width; $x++) {
            if ($src.GetPixel($x, $y).A -gt 0) { $g[($x + 2), ($y + 2)] = [System.Drawing.Color]::FromArgb(85, 0, 0, 0) } } }
        }
        for ($y = 0; $y -lt $src.Height; $y++) { for ($x = 0; $x -lt $src.Width; $x++) {
          $c = $src.GetPixel($x, $y)
          if ($c.A -eq 0) { continue }
          if ($v[2]) { $c = [System.Drawing.Color]::FromArgb($c.A, 255 - $c.R, 255 - $c.G, 255 - $c.B) }
          $g[$x, $y] = $c } }
        for ($y = 0; $y -lt $h; $y++) { for ($x = 0; $x -lt $w; $x++) {
          $c = $g[$x, $y]
          for ($a = 0; $a -lt $f; $a++) { for ($b = 0; $b -lt $f; $b++) { $bmp.SetPixel($x * $f + $b, $y * $f + $a, $c) } } } }
        $sfx = if ($scale -eq 1) { '' } else { '@' + $scale + 'x' }
        $bmp.Save((Join-Path $vout ($name + $sfx + '.png')), [System.Drawing.Imaging.ImageFormat]::Png)
        $bmp.Dispose()
      }
      $src.Dispose()
    }
  }
}
Write-Output 'pointer schemes written'

# Windows Inverted, as its own pointers (C:\Windows\Cursors\arrow_i.cur and the rest)
# are: where the standard pointer is black the inverted one is black too, and where it is
# white the screen under it is inverted. Drawn over white, that is all black.
foreach ($dir in 'inverted', 'inverted-shadow') {
  $vout = Join-Path $out $dir
  $pad = if ($dir -eq 'inverted') { 0 } else { 2 }
  foreach ($name in $names) {
    $src = [System.Drawing.Bitmap]::FromFile((Join-Path $out ($name + '.png')))
    $w = $src.Width + $pad; $h = $src.Height + $pad
    foreach ($scale in 1, 2, 3) {
      $f = [Math]::Min($scale, [Math]::Floor(128 / [Math]::Max($w, $h)))
      $look = New-Object System.Drawing.Bitmap -ArgumentList ($w * $f), ($h * $f), ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
      $edge = New-Object System.Drawing.Bitmap -ArgumentList $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
      $body = New-Object System.Drawing.Bitmap -ArgumentList $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
      for ($y = 0; $y -lt $h; $y++) { for ($x = 0; $x -lt $w; $x++) {
        $c = [System.Drawing.Color]::FromArgb(0, 0, 0, 0); $e = $c; $bd = $c
        $sx = $x; $sy = $y
        $in = $sx -lt $src.Width -and $sy -lt $src.Height
        $p = if ($in) { $src.GetPixel($sx, $sy) } else { [System.Drawing.Color]::FromArgb(0, 0, 0, 0) }
        if ($p.A -gt 0) {
          $c = [System.Drawing.Color]::Black
          if ($p.R -gt 127) { $bd = [System.Drawing.Color]::White } else { $e = [System.Drawing.Color]::Black }
        } elseif ($pad -gt 0 -and $x -ge 2 -and $y -ge 2 -and ($x - 2) -lt $src.Width -and ($y - 2) -lt $src.Height -and $src.GetPixel($x - 2, $y - 2).A -gt 0) {
          $c = [System.Drawing.Color]::FromArgb(85, 0, 0, 0); $e = $c
        }
        $edge.SetPixel($x, $y, $e); $body.SetPixel($x, $y, $bd)
        for ($a = 0; $a -lt $f; $a++) { for ($b = 0; $b -lt $f; $b++) { $look.SetPixel($x * $f + $b, $y * $f + $a, $c) } }
      } }
      $sfx = if ($scale -eq 1) { '' } else { '@' + $scale + 'x' }
      $look.Save((Join-Path $vout ($name + $sfx + '.png')), [System.Drawing.Imaging.ImageFormat]::Png)
      if ($scale -eq 1) {
        $edge.Save((Join-Path $vout ($name + '-edge.png')), [System.Drawing.Imaging.ImageFormat]::Png)
        $body.Save((Join-Path $vout ($name + '-body.png')), [System.Drawing.Imaging.ImageFormat]::Png)
      }
      $look.Dispose(); $edge.Dispose(); $body.Dispose()
    }
    $src.Dispose()
  }
}
Write-Output 'inverted pointers written'
