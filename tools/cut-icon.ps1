# Cuts one icon out of "assets/ui/generic assets.png" and saves it at its native size.
#
# The sheet holds several blocks at different native sizes (48, 32 and 16 px), so nothing
# needs scaling: pick from the block that already matches what you want. Downscaling a 48px
# icon to 16 throws away detail that was drawn by hand at 16.
#
#   tools\cut-icon.ps1 -X 690 -Y 1080 -Name find
#
# X,Y is any point inside the icon. The script floods outward from there to find the
# icon's tight bounding box, so you do not need to be precise. Add -Preview to write a
# magnified copy next to it for checking.

param(
  [Parameter(Mandatory=$true)][int]$X,
  [Parameter(Mandatory=$true)][int]$Y,
  [Parameter(Mandatory=$true)][string]$Name,
  [int]$MaxSize = 64,
  [switch]$Preview
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root  = Split-Path -Parent $PSScriptRoot
$sheet = New-Object System.Drawing.Bitmap "$root\assets\ui\generic assets.png"

function Opaque($x, $y) {
  if ($x -lt 0 -or $y -lt 0 -or $x -ge $sheet.Width -or $y -ge $sheet.Height) { return $false }
  return $sheet.GetPixel($x, $y).A -gt 8
}

# walk outward from the seed until a fully clear gap of 3px is found on each side
function EdgeLeft($x0, $y0) {
  $gap = 0
  for ($x = $x0; $x -ge 0 -and $x0 - $x -lt $MaxSize; $x--) {
    $hit = $false
    for ($y = $y0 - $MaxSize; $y -le $y0 + $MaxSize; $y++) { if (Opaque $x $y) { $hit = $true; break } }
    if ($hit) { $gap = 0 } else { $gap++; if ($gap -ge 3) { return $x + $gap } }
  }
  return $x0 - $MaxSize
}
function EdgeRight($x0, $y0) {
  $gap = 0
  for ($x = $x0; $x -lt $sheet.Width -and $x - $x0 -lt $MaxSize; $x++) {
    $hit = $false
    for ($y = $y0 - $MaxSize; $y -le $y0 + $MaxSize; $y++) { if (Opaque $x $y) { $hit = $true; break } }
    if ($hit) { $gap = 0 } else { $gap++; if ($gap -ge 3) { return $x - $gap } }
  }
  return $x0 + $MaxSize
}
function EdgeTop($x0, $y0, $l, $r) {
  $gap = 0
  for ($y = $y0; $y -ge 0 -and $y0 - $y -lt $MaxSize; $y--) {
    $hit = $false
    for ($x = $l; $x -le $r; $x++) { if (Opaque $x $y) { $hit = $true; break } }
    if ($hit) { $gap = 0 } else { $gap++; if ($gap -ge 3) { return $y + $gap } }
  }
  return $y0 - $MaxSize
}
function EdgeBottom($x0, $y0, $l, $r) {
  $gap = 0
  for ($y = $y0; $y -lt $sheet.Height -and $y - $y0 -lt $MaxSize; $y++) {
    $hit = $false
    for ($x = $l; $x -le $r; $x++) { if (Opaque $x $y) { $hit = $true; break } }
    if ($hit) { $gap = 0 } else { $gap++; if ($gap -ge 3) { return $y - $gap } }
  }
  return $y0 + $MaxSize
}

$l = EdgeLeft  $X $Y
$r = EdgeRight $X $Y
$t = EdgeTop    $X $Y $l $r
$b = EdgeBottom $X $Y $l $r
$w = $r - $l + 1
$h = $b - $t + 1

if ($w -le 0 -or $h -le 0) { throw "no icon found at $X,$Y" }

$dest = "$root\assets\icons\$Name.png"
$out = New-Object System.Drawing.Bitmap $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($out)
$g.DrawImage($sheet, (New-Object System.Drawing.Rectangle 0,0,$w,$h),
                     (New-Object System.Drawing.Rectangle $l,$t,$w,$h), 'Pixel')
$g.Dispose()
$out.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)

if ($Preview) {
  $z = 8
  $p = New-Object System.Drawing.Bitmap ($w*$z+20), ($h*$z+20)
  $pg = [System.Drawing.Graphics]::FromImage($p)
  $pg.Clear([System.Drawing.Color]::Magenta)
  $pg.InterpolationMode = 'NearestNeighbor'; $pg.PixelOffsetMode = 'Half'
  $pg.DrawImage($out, (New-Object System.Drawing.Rectangle 10,10,($w*$z),($h*$z)))
  $pg.Dispose()
  $p.Save("$root\assets\icons\$Name.preview.png", [System.Drawing.Imaging.ImageFormat]::Png)
  $p.Dispose()
}

$out.Dispose()
$sheet.Dispose()
Write-Output ("cut {0}  {1}x{2}  from sheet at {3},{4}" -f $Name, $w, $h, $l, $t)
