# Builds the plain page icon (assets/icons/file16.png and file32.png), which files of an
# unknown type and shortcuts show. It is the Windows 98 page from the icon pack with the
# Windows flag taken off and the Citrouille pumpkin from the Start button put on instead.
# Run from the project root:
#   powershell -File "tools\build-file-icon.ps1"
# -Out writes the two files somewhere else, to look at them first.
param([string]$Out = 'assets\icons')
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'
$root = Get-Location
$pack = Join-Path $root 'assets\win98_icons\windows98-icons\png'
if (-not (Test-Path $Out)) { New-Item -ItemType Directory -Path $Out | Out-Null }

function Col([string]$hex) { [System.Drawing.ColorTranslator]::FromHtml('#' + $hex) }
$white = Col 'FFFFFF'

# The pumpkin, read off the Start button sprite: 15x14 pixels starting 4 across and 3
# down, everything that is not the button face.
$start = [System.Drawing.Bitmap]::FromFile((Join-Path $root 'assets\ui\start.png'))
$face = $start.GetPixel(1, 1).ToArgb()
$pumpkin = @()
for ($y = 0; $y -lt 14; $y++) {
  for ($x = 0; $x -lt 15; $x++) {
    $c = $start.GetPixel(4 + $x, 3 + $y)
    if ($c.ToArgb() -ne $face) { $pumpkin += , @($x, $y, $c) }
  }
}
$start.Dispose()

# At 16px there is room for 7x7, so it is drawn small by hand from the same four colours:
# stem, then the light, middle and dark bands, two rows each, as on the big one.
#   s stem  l light  m middle  d dark
$small = @(
  '...s...',
  '.lllll.',
  'lllllll',
  'mmmmmmm',
  'mmmmmmm',
  'ddddddd',
  '.ddddd.')
$pal = @{ 's' = (Col '41A032'); 'l' = (Col 'FFD1B4'); 'm' = (Col 'FF9550'); 'd' = (Col 'FF7921') }

function Page($src, $crop, $clear, $draw) {
  $b = [System.Drawing.Bitmap]::FromFile($src)
  # the pack's 32px page sits in a 32x32 square; the icon in use is cut to its outline
  if ($crop) {
    $r = $crop
    $c = New-Object System.Drawing.Bitmap -ArgumentList $r.Width, $r.Height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    for ($y = 0; $y -lt $r.Height; $y++) { for ($x = 0; $x -lt $r.Width; $x++) { $c.SetPixel($x, $y, $b.GetPixel($r.X + $x, $r.Y + $y)) } }
    $b.Dispose(); $b = $c
  } else {
    $c = New-Object System.Drawing.Bitmap -ArgumentList $b.Width, $b.Height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    for ($y = 0; $y -lt $b.Height; $y++) { for ($x = 0; $x -lt $b.Width; $x++) { $c.SetPixel($x, $y, $b.GetPixel($x, $y)) } }
    $b.Dispose(); $b = $c
  }
  # the flag and its trail lie inside this part of the white page and nothing else does
  for ($y = $clear.Y; $y -lt $clear.Bottom; $y++) { for ($x = $clear.X; $x -lt $clear.Right; $x++) { $b.SetPixel($x, $y, $white) } }
  & $draw $b
  return $b
}

function Opaque($src) {
  $b = [System.Drawing.Bitmap]::FromFile($src)
  $x0 = $b.Width; $y0 = $b.Height; $x1 = -1; $y1 = -1
  for ($y = 0; $y -lt $b.Height; $y++) { for ($x = 0; $x -lt $b.Width; $x++) {
    if ($b.GetPixel($x, $y).A -gt 0) { $x0 = [Math]::Min($x0, $x); $y0 = [Math]::Min($y0, $y); $x1 = [Math]::Max($x1, $x); $y1 = [Math]::Max($y1, $y) } } }
  $b.Dispose()
  return New-Object System.Drawing.Rectangle $x0, $y0, ($x1 - $x0 + 1), ($y1 - $y0 + 1)
}

# 32px: the flag filled rows 10 to 23; the pumpkin takes the same rows, centred on the
# white of the page (columns 1 to 23, the 24th being its shadow)
$src32 = Join-Path $pack 'file_windows-0.png'
$big = Page $src32 (Opaque $src32) (New-Object System.Drawing.Rectangle 1, 10, 23, 14) {
  param($b)
  foreach ($p in $pumpkin) { $b.SetPixel(5 + $p[0], 10 + $p[1], $p[2]) }
}
$big.Save((Join-Path $Out 'file32.png'), [System.Drawing.Imaging.ImageFormat]::Png); $big.Dispose()

# 16px: the flag filled rows 6 to 11 of the white columns 3 to 12; the 7px pumpkin takes
# columns 5 to 11, which centres it on the page between its outline and its shadow
$small16 = Page (Join-Path $pack 'file_windows-1.png') $null (New-Object System.Drawing.Rectangle 3, 6, 10, 6) {
  param($b)
  for ($y = 0; $y -lt $small.Count; $y++) { for ($x = 0; $x -lt 7; $x++) {
    $ch = [string]$small[$y][$x]
    if ($ch -ne '.') { $b.SetPixel(5 + $x, 5 + $y, $pal[$ch]) } } }
}
$small16.Save((Join-Path $Out 'file16.png'), [System.Drawing.Imaging.ImageFormat]::Png); $small16.Dispose()
Write-Output "file16.png and file32.png written to $Out"
