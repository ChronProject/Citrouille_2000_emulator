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

# hotspots, in 1x pixels
$hot = @{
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
# reference for them, except the hand, copied from Windows as described above.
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
