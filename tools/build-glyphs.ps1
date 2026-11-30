# Draws the toolbar glyphs Citrouille Paint and Taperlettre use, pixel by pixel, as 16x16
# PNGs in assets/ui/glyphs. Run from the project root:
#   powershell -File "tools\build-glyphs.ps1"
#
# Each glyph is a map of letters, one per pixel; '.' is transparent. They are drawn here
# rather than cut from a reference because none of the references has them.
#   K black  W white  G grey  L light grey  D dark grey
#   Y yellow  y dark yellow  R red  r dark red  B blue  b navy  N brown  P pink
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'
$out = Join-Path (Get-Location) 'assets\ui\glyphs'
if (-not (Test-Path $out)) { New-Item -ItemType Directory -Path $out | Out-Null }

# a case-sensitive table, since b and B are different colours
$pal = New-Object System.Collections.Hashtable ([StringComparer]::Ordinal)
$colours = 'K=000000 W=FFFFFF G=808080 L=C0C0C0 D=404040 Y=FFFF00 y=808000 R=FF0000 r=800000 B=0000FF b=000080 N=804000 P=FF80C0'
foreach ($c in $colours -split ' ') { $kv = $c -split '='; $pal[$kv[0]] = $kv[1] }
$blank = '................'
$defs = [ordered]@{}

function Rows($top, [string[]]$rows) {
  $all = @()
  for ($i = 0; $i -lt 16; $i++) { $all += $blank }
  for ($i = 0; $i -lt $rows.Count; $i++) { $all[$top + $i] = $rows[$i] }
  return ,$all
}

# ---- Citrouille Paint's tools ----
$defs['tool-pencil'] = Rows 1 @(
  '...........KKK..', '..........KPPPK.', '.........KYPPK..', '........KYYYK...',
  '.......KYYYK....', '......KYYYK.....', '.....KYYYK......', '....KYYYK.......',
  '...KYYYK........', '...KWYK.........', '..KWWK..........', '..KDK...........',
  '..KK............')
$defs['tool-brush'] = Rows 1 @(
  '............KK..', '...........KNNK.', '..........KNNK..', '.........KNNK...',
  '........KNNK....', '.......KLLK.....', '......KLLLK.....', '.....KKKLK......',
  '....KBBKK.......', '...KBBBK........', '...KBBK.........', '..KBBK..........',
  '..KKK...........')
$defs['tool-airbrush'] = Rows 1 @(
  '..K.K...........', '.K.K.K..........', '..K.K...........', '........KK......',
  '.......KLLK.....', '......KGGGGK....', '......KLLLLK....', '......KLWWLK....',
  '......KLWWLK....', '......KLLLLK....', '......KLLLLK....', '......KLLLLK....',
  '......KKKKKK....')
$defs['tool-eraser'] = Rows 3 @(
  '......KKKKKKKK..', '.....KPPPPPPKK..', '....KPPPPPPKWK..', '...KPPPPPPKWWK..',
  '..KKKKKKKKWWWK..', '..KWWWWWWKWWK...', '..KWWWWWWKWK....', '..KWWWWWWKK.....',
  '..KKKKKKKK......')
$defs['tool-fill'] = Rows 2 @(
  '......K.........', '.....KLK........', '....KLWLK.......', '...KLWWWLK......',
  '..KLWWWWWLK.....', '.KLWWWWWWWLK....', '..KLWWWWWLKBB...', '...KLWWWLK.BBB..',
  '....KLWLK..BBB..', '.....KLK....B...', '......K.........')
$defs['tool-pick'] = Rows 1 @(
  '............KK..', '...........KKKK.', '..........KKKKK.', '.........KKKKK..',
  '........KWKKK...', '.......KWWK.....', '......KWWK......', '.....KWWK.......',
  '....KWWK........', '...KWWK.........', '..KWWK..........', '..KKK...........',
  '.K..............')
$defs['tool-zoom'] = Rows 1 @(
  '....KKKK........', '..KKLWWLKK......', '..KLWWWWLK......', '.KLWWWWWWLK.....',
  '.KWWWWWWWWK.....', '.KWWWWWWWWK.....', '.KLWWWWWWLK.....', '..KLWWWWLK......',
  '..KKLWWLKK......', '....KKKKKKK.....', '.........KKK....', '..........KKK...',
  '...........KKK..', '............KK..')
$line = @()
for ($r = 1; $r -le 13; $r++) { $line += ('.' * ($r + 1)) + 'K' + ('.' * (14 - $r)) }
$defs['tool-line'] = Rows 1 $line
$defs['tool-rect'] = Rows 3 @(
  '..KKKKKKKKKKKK..', '..K..........K..', '..K..........K..', '..K..........K..',
  '..K..........K..', '..K..........K..', '..K..........K..', '..K..........K..',
  '..K..........K..', '..KKKKKKKKKKKK..')
$defs['tool-ellipse'] = Rows 3 @(
  '.....KKKKKK.....', '...KK......KK...', '..K..........K..', '.K............K.',
  '.K............K.', '.K............K.', '..K..........K..', '...KK......KK...',
  '.....KKKKKK.....')

# ---- Taperlettre's toolbar ----
$defs['tp-save'] = Rows 1 @(
  '.KKKKKKKKKKKKKK.', '.KbbWWWWWWWWbbK.', '.KbbWWWWWWWWbbK.', '.KbbWWWWWWWWbbK.',
  '.KbbWWWWWWWWbbK.', '.KbbbbbbbbbbbbK.', '.KbbbbbbbbbbbbK.', '.KbbLLLLLLLLbbK.',
  '.KbbLLKKLLLLbbK.', '.KbbLLKKLLLLbbK.', '.KbbLLKKLLLLbbK.', '.KbbLLLLLLLLbbK.',
  '.KKKKKKKKKKKKKK.')
$defs['tp-cut'] = Rows 1 @(
  '...K.......K....', '...K.......K....', '....K.....K.....', '....K.....K.....',
  '.....K...K......', '......K.K.......', '.......K........', '......b.b.......',
  '....bbb.bbb.....', '...b..b.b..b....', '...b..b.b..b....', '....bb...bb.....')
$defs['tp-copy'] = Rows 1 @(
  '.KKKKKK.........', '.KWWWWKK........', '.KWKKWKWK.......', '.KWWWWWWK.......',
  '.KWKKKKKKKKK....', '.KWWWWKWWWWKK...', '.KWKKKKWKKWKWK..', '.KWWWWKWWWWWWK..',
  '.KKKKKKWKKKKWK..', '......KWWWWWWK..', '......KWKKKKWK..', '......KWWWWWWK..',
  '......KKKKKKKK..')
$defs['tp-paste'] = Rows 1 @(
  '.....KKKK.......', '..KKKKLLKKKK....', '..KNNKKKKNNK....', '..KNNNNNNNNK....',
  '..KNNNNKKKKKKK..', '..KNNNNKWWWWWKK.', '..KNNNNKWKKKWKWK', '..KNNNNKWWWWWWWK',
  '..KNNNNKWKKKKKWK', '..KNNNNKWWWWWWWK', '..KNNNNKWKKKKKWK', '..KKKKKKWWWWWWWK',
  '.......KKKKKKKKK')
$defs['tp-undo'] = Rows 2 @(
  '....K...........', '...KK...........', '..KbKKKKKK......', '.KbbbbbbbbKK....',
  '..KbKKKKKKbbK...', '...KK.....KbbK..', '....K......KbK..', '...........KbK..',
  '..........KbbK..', '........KKbbK...', '........KbbK....', '........KKK.....')

# ---- Taperlettre's format bar ----
# B, C and U sit in the middle of their 23x22 buttons, which draw a glyph 3px in from
# the corner; an 8px-wide letter can only come within half a pixel of the middle
$defs['tp-bold'] = Rows 4 @(
  '.....KKKKKK.....', '......KK..KK....', '......KK..KK....', '......KKKKK.....',
  '......KK..KK....', '......KK..KK....', '.....KKKKKK.....')
# cunaric, the slanted type, marked with a slanted C
$defs['tp-cunaric'] = Rows 4 @(
  '.......KKKK.....', '......KK..KK....', '.....KK.........', '.....KK.........',
  '....KK..........', '....KK...KK.....', '.....KKKK.......')
$defs['tp-underline'] = Rows 4 @(
  '....KKK..KKK....', '.....K....K.....', '.....K....K.....', '.....K....K.....',
  '.....K....K.....', '......KKKK......', $blank, '....KKKKKKKK....')
$full = '..KKKKKKKKKKKK..'
$defs['tp-left'] = Rows 3 @($full, $blank, '..KKKKKKKK......', $blank, $full, $blank, '..KKKKKKKK......', $blank, $full)
$defs['tp-center'] = Rows 3 @($full, $blank, '....KKKKKKKK....', $blank, $full, $blank, '....KKKKKKKK....', $blank, $full)
$defs['tp-right'] = Rows 3 @($full, $blank, '......KKKKKKKK..', $blank, $full, $blank, '......KKKKKKKK..', $blank, $full)
$defs['tp-bullets'] = Rows 3 @('..KK.KKKKKKKKK..', '..KK............', $blank, $blank,
  '..KK.KKKKKKKKK..', '..KK............', $blank, $blank, '..KK.KKKKKKKKK..', '..KK............')

# ---- Help's toolbar ----
# Hide and Show are a window split into the tabs pane and the topic pane, with an arrow
# over the topic pane: pointing left to fold the tabs away, right to bring them back.
# Options is a sheet of paper with lines of writing. They are grey like the Back and
# Forward buttons beside them, which are Explorer's.
$defs['hp-hide'] = Rows 2 @(
  '.KKKKKKKKKKKKKK.', '.KGGGGGGGGGGGGK.', '.KKKKKKKKKKKKKK.', '.KLLLLKWWWWWWWK.',
  '.KLLLLKWWKWWWWK.', '.KLLLLKWKKWWWWK.', '.KLLLLKKKKKKKWK.', '.KLLLLKWKKWWWWK.',
  '.KLLLLKWWKWWWWK.', '.KLLLLKWWWWWWWK.', '.KKKKKKKKKKKKKK.')
$defs['hp-show'] = Rows 2 @(
  '.KKKKKKKKKKKKKK.', '.KGGGGGGGGGGGGK.', '.KKKKKKKKKKKKKK.', '.KLLLLKWWWWWWWK.',
  '.KLLLLKWWWWKWWK.', '.KLLLLKWWWWKKWK.', '.KLLLLKWKKKKKKK.', '.KLLLLKWWWWKKWK.',
  '.KLLLLKWWWWKWWK.', '.KLLLLKWWWWWWWK.', '.KKKKKKKKKKKKKK.')
$defs['hp-options'] = Rows 1 @(
  '...KKKKKKK......', '...KWWWWWKK.....', '...KWWWWWKWK....', '...KWWWWWKKKK...',
  '...KWGGGGWWWK...', '...KWWWWWWWWK...', '...KWGGGGGGWK...', '...KWWWWWWWWK...',
  '...KWGGGGGGWK...', '...KWWWWWWWWK...', '...KWGGGGGGWK...', '...KWWWWWWWWK...',
  '...KWGGGGWWWK...', '...KKKKKKKKKK...')

foreach ($name in $defs.Keys) {
  $rows = $defs[$name]
  $bmp = New-Object System.Drawing.Bitmap -ArgumentList 16, 16, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  for ($y = 0; $y -lt 16; $y++) {
    if ($rows[$y].Length -ne 16) { throw "$name row $y is $($rows[$y].Length) wide" }
    for ($x = 0; $x -lt 16; $x++) {
      $ch = [string]$rows[$y][$x]
      if ($ch -eq '.') { continue }
      if (-not $pal.ContainsKey($ch)) { throw "$name row $y has unknown colour $ch" }
      $bmp.SetPixel($x, $y, [System.Drawing.ColorTranslator]::FromHtml('#' + $pal[$ch]))
    }
  }
  $bmp.Save((Join-Path $out ($name + '.png')), [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}
Write-Output ("{0} glyphs written to {1}" -f $defs.Count, $out)
