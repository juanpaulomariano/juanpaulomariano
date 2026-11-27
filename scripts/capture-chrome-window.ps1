# Captures ONE Chrome window at native screen resolution and saves it as PNG.
# Used to take the GoHighLevel workflow screenshots for the featured section
# at full sharpness (the browser extension's own screenshots are downscaled to
# about 1500px wide, which is why the first gallery looked blurred).
#
#   capture-chrome-window.ps1 -TitleLike "10.10 Agreement" -Out C:\path\file.png `
#       -Front -WaitClean -CropLeft 11 -CropTop 225 -CropW 2560 -CropH 1314
#
# - Only the window whose title contains -TitleLike is captured (PrintWindow),
#   never the whole desktop.
# - Chrome stops painting a window that is fully hidden behind others, so the
#   page comes out blank. -Front raises the window for the capture WITHOUT
#   giving it keyboard focus, then puts it back behind whatever had focus.
# - While Claude's browser extension is acting on a tab it draws an orange
#   glow and a "Claude is working here" badge over the page. -WaitClean waits
#   for that to clear (about 16 seconds after the extension's last action)
#   and retries until the page edge is no longer orange.
#
# Exit codes: 0 saved, 2 no such window, 3 window minimized, 4 overlay never cleared.
param(
  [Parameter(Mandatory = $true)][string]$TitleLike,
  [Parameter(Mandatory = $true)][string]$Out,
  [int]$CropLeft = -1, [int]$CropTop = -1, [int]$CropW = -1, [int]$CropH = -1,
  [switch]$Front,
  [switch]$WaitClean,
  [int]$SettleMs = 900,
  [int]$InitialWaitMs = 0,
  [int]$MaxTries = 14
)

Add-Type -AssemblyName System.Drawing
Add-Type @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class Win {
  public delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc cb, IntPtr l);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr hdc, uint flags);
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr h, IntPtr after, int x, int y, int cx, int cy, uint flags);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
}
"@

[void][Win]::SetProcessDPIAware()
if ($InitialWaitMs -gt 0) { Start-Sleep -Milliseconds $InitialWaitMs }

$script:found = [IntPtr]::Zero
$script:title = ""
$cb = [Win+EnumProc] {
  param($h, $l)
  if (-not [Win]::IsWindowVisible($h)) { return $true }
  $sb = New-Object System.Text.StringBuilder 512
  [void][Win]::GetWindowText($h, $sb, 512)
  $t = $sb.ToString()
  if ($t -like "*$TitleLike*" -and $t -like "*Chrome*") { $script:found = $h; $script:title = $t; return $false }
  return $true
}
[void][Win]::EnumWindows($cb, [IntPtr]::Zero)
if ($script:found -eq [IntPtr]::Zero) { Write-Output "NOT_FOUND"; exit 2 }
if ([Win]::IsIconic($script:found)) { Write-Output "MINIMIZED"; exit 3 }
$hwnd = $script:found

$NOACT = 0x13   # SWP_NOSIZE | SWP_NOMOVE | SWP_NOACTIVATE
$previous = [IntPtr]::Zero
if ($Front) {
  $previous = [Win]::GetForegroundWindow()
  [void][Win]::SetWindowPos($hwnd, [IntPtr](-1), 0, 0, 0, 0, $NOACT)   # topmost, not activated
  Start-Sleep -Milliseconds $SettleMs
}

function Grab {
  $r = New-Object Win+RECT
  [void][Win]::GetWindowRect($hwnd, [ref]$r)
  $w = $r.R - $r.L; $h = $r.B - $r.T
  $b = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($b)
  $hdc = $g.GetHdc()
  [void][Win]::PrintWindow($hwnd, $hdc, 2)   # PW_RENDERFULLCONTENT
  $g.ReleaseHdc($hdc); $g.Dispose()
  return $b
}

# The extension's glow is orange along the page's left edge: clearly more red
# than blue. The page itself is white or pale blue-grey there.
function IsOrange($b) {
  $x = [Math]::Max(0, $CropLeft) + 3
  $top = [Math]::Max(0, $CropTop)
  $hh = if ($CropH -gt 0) { $CropH } else { $b.Height - $top }
  foreach ($f in 0.3, 0.5, 0.7) {
    $p = $b.GetPixel($x, [int]($top + $hh * $f))
    if (($p.R - $p.B) -gt 45) { return $true }
  }
  return $false
}

$bmp = Grab
$tries = 1
if ($WaitClean) {
  while ((IsOrange $bmp) -and $tries -lt $MaxTries) {
    $bmp.Dispose()
    Start-Sleep -Milliseconds 2000
    $bmp = Grab
    $tries++
  }
}
$stillOrange = $WaitClean -and (IsOrange $bmp)

if ($Front) {
  [void][Win]::SetWindowPos($hwnd, [IntPtr](-2), 0, 0, 0, 0, $NOACT)   # not topmost
  if ($previous -ne [IntPtr]::Zero -and $previous -ne $hwnd) {
    [void][Win]::SetWindowPos($hwnd, $previous, 0, 0, 0, 0, $NOACT)    # directly behind the user's window
  }
}

if ($stillOrange) { $bmp.Dispose(); Write-Output "OVERLAY_STILL_ON after $tries tries"; exit 4 }

$full = "{0}x{1}" -f $bmp.Width, $bmp.Height
if ($CropW -gt 0 -and $CropH -gt 0) {
  $rect = New-Object System.Drawing.Rectangle $CropLeft, $CropTop, $CropW, $CropH
  $cropped = $bmp.Clone($rect, $bmp.PixelFormat)
  $bmp.Dispose(); $bmp = $cropped
}
$bmp.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
Write-Output ("OK saved={0}x{1} window={2} tries={3} title={4}" -f $bmp.Width, $bmp.Height, $full, $tries, $script:title)
$bmp.Dispose()
