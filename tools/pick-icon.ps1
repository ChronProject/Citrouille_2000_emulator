# Pulls one icon at a given size out of assets/win98_icons and copies it into
# assets/icons under a name of your choosing.
#
#   tools\pick-icon.ps1 -Base computer -Size 16 -Name my-computer16
#   tools\pick-icon.ps1 -Base directory -Size 16 -List        # just show what matches
#
# The pack names files <base>-<n>.png where n is an arbitrary index, not the size, so
# the right variant has to be found by measuring rather than assumed.

param(
  [Parameter(Mandatory=$true)][string]$Base,
  [int]$Size = 16,
  [string]$Name,
  [switch]$List
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$pack = "$root\assets\win98_icons\windows98-icons\png"
if (-not (Test-Path $pack)) { throw "icon pack not found at $pack" }

if ($List) {
  Get-ChildItem $pack -Filter "$Base*" | ForEach-Object {
    $im = New-Object System.Drawing.Bitmap $_.FullName
    "{0,-40} {1}x{2}" -f $_.Name, $im.Width, $im.Height
    $im.Dispose()
  }
  return
}

$match = $null
foreach ($f in Get-ChildItem $pack -Filter "$Base-*.png" | Sort-Object Name) {
  $im = New-Object System.Drawing.Bitmap $f.FullName
  $w = $im.Width; $im.Dispose()
  if ($w -eq $Size) { $match = $f.FullName; break }
}
if (-not $match) { throw "no ${Size}px variant of '$Base' in the pack" }

if (-not $Name) { $Name = "$Base$Size" }
Copy-Item $match "$root\assets\icons\$Name.png" -Force
Write-Output ("{0}.png  <-  {1}" -f $Name, (Split-Path $match -Leaf))
