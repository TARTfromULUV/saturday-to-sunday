# stop-s2s.ps1 - update.bat: stop the S2S that runs from this folder, and only that one.
# By command line, not window title: Windows Terminal owns the title, so closing by title left the old S2S running.
# Exit 0: nothing from this folder is running any more. Exit 1: it still is.
param([Parameter(Mandatory = $true)][string]$Folder)
$bat = (Join-Path ([IO.Path]::GetFullPath($Folder).TrimEnd('\')) 'S2S.bat')
function Get-S2S { @(Get-CimInstance Win32_Process -Filter "Name='cmd.exe'" | Where-Object { $_.CommandLine -and $_.CommandLine.IndexOf($bat, [StringComparison]::OrdinalIgnoreCase) -ge 0 }) }
function Get-Under($ids) { @(Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $ids -contains $_.ParentProcessId }) }
$cmds = Get-S2S
$all = @($cmds.ProcessId) + @((Get-Under @($cmds.ProcessId)).ProcessId) | Where-Object { $_ }
foreach ($c in $cmds) { & taskkill.exe /pid $c.ProcessId /t /f 2>&1 | Out-Null }
for ($i = 0; $i -lt 20; $i++) {
  if (-not @($all | Where-Object { Get-Process -Id $_ -ErrorAction SilentlyContinue }).Count) { exit 0 }
  Start-Sleep -Milliseconds 500
}
exit 1
