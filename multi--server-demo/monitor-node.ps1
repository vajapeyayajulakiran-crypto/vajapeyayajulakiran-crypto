# Duration in seconds
$duration = 30
$outputFile = "node_system_metrics.csv"

Write-Host "Monitoring system and Node.js processes for $duration seconds..."

# Prepare CSV header
"Timestamp,SystemCPU (%),SystemMemory (%),ProcessId,ProcessCPU (%),ProcessMemory (MB),ScriptName" | Out-File $outputFile -Encoding UTF8

# Track previous CPU values and history for averages
$prevCpuTimes = @{}
$logicalCores = (Get-CimInstance Win32_ComputerSystem).NumberOfLogicalProcessors
$processStats = @{}  # store arrays of CPU% and Memory values

$endTime = (Get-Date).AddSeconds($duration)
while ((Get-Date) -lt $endTime) {
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

    # Get system-level CPU and memory
    $systemCPU = (Get-Counter '\Processor(_Total)\% Processor Time').CounterSamples.CookedValue
    $systemMem = (Get-Counter '\Memory\% Committed Bytes In Use').CounterSamples.CookedValue

    # Get all Node.js processes
    Get-CimInstance Win32_Process -Filter "Name='node.exe'" | ForEach-Object {
        $procId = $_.ProcessId
        $cmdLine = $_.CommandLine

        # Get CPU & Memory for this PID
        $proc = Get-Process -Id $procId -ErrorAction SilentlyContinue
        if ($proc) {
            # CPU delta (seconds used since last sample)
            $prevCpu = $prevCpuTimes[$procId]
            $currentCpu = $proc.CPU
            $prevCpuTimes[$procId] = $currentCpu

            $procCPUPercent = 0
            if ($prevCpu) {
                $cpuDelta = $currentCpu - $prevCpu
                $procCPUPercent = ($cpuDelta / 1) * (100 / $logicalCores) # interval=1s
            }

            $procMem = ($proc.WorkingSet / 1MB)

            # Extract script name robustly (first .js in command line)
            $scriptName = "unknown"
            if ($cmdLine -match "\S+\.js") {
                $scriptName = Split-Path $matches[0] -Leaf
            }

            # Save to history for averages
            if (-not $processStats.ContainsKey($procId)) {
                $processStats[$procId] = @{
                    Script   = $scriptName
                    CpuList  = @()
                    MemList  = @()
                }
            }
            $processStats[$procId].CpuList += $procCPUPercent
            $processStats[$procId].MemList += $procMem

            # Output CSV line
            "$timestamp,{0:N2},{1:N2},$procId,{2:N2},{3:N2},$scriptName" -f $systemCPU, $systemMem, $procCPUPercent, $procMem | Out-File $outputFile -Append -Encoding UTF8
        }
    }

    Start-Sleep -Seconds 1
}

# --- Append summary rows ---
Add-Content $outputFile "`nSummary Averages:"
Add-Content $outputFile "ProcessId,ScriptName,AvgCPU (%),AvgMemory (MB)"

foreach ($procId in $processStats.Keys) {
    $stats = $processStats[$pid]
    $avgCPU = ($stats.CpuList | Measure-Object -Average).Average
    $avgMem = ($stats.MemList | Measure-Object -Average).Average
    "{0},{1},{2:N2},{3:N2}" -f $pid, $stats.Script, $avgCPU, $avgMem | Out-File $outputFile -Append -Encoding UTF8
}

Write-Host "Monitoring complete. Data saved to '$outputFile'"
