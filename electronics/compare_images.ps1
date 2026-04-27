$text = Get-Content .\index.js -Raw
$refs = [regex]::Matches($text,'image:\s*''([^'']+)''') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
$files = Get-ChildItem -File | Select-Object -ExpandProperty Name
$missing = $refs | Where-Object { $_ -notin $files }
Write-Host "refs $($refs.Count)"
Write-Host "missing $($missing.Count)"
foreach ($m in $missing) { Write-Host "MISSING $m" }
