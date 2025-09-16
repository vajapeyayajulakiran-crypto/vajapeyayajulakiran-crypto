# Configuration
$duration = 30   # seconds
$interval = 1    # sample every 1 second
$outputFile = "nginx_system_metrics.csv"

# Intro
Write-Host "Monitoring system and nginx process for $duration seconds..."

# Initialize CSV Header
"Timestamp,CPU_Usage_Percent,Available_MB,NGINX_CPU,NGINX_Mem_MB,GPU_Usage,Disk_Read_Bps,Disk_Write_Bps,Net_Sent_Bps,Net_Recv_Bps" | Out-File -Encoding utf8 $outputFile

# Get counters for disk and ethernet
$diskRead = "\PhysicalDisk(_Total)\Disk Read Bytes/sec"
$diskWrite = "\PhysicalDisk(_Total)\Disk Write Bytes/sec"
$netSent = "\Network Interface(*)\Bytes Sent/sec"
$netRecv = "\Network Interface(*)\Bytes Received/sec"
$gpuUtil = "\GPU Engine(*)\Utilization Percentage"

# Monitoring loop
for ($i = 0; $i -lt $duration; $i += $interval) {
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

    # CPU & Memory
    $cpu = (Get-Counter "\Processor(_Total)\% Processor Time").CounterSamples[0].CookedValue
    $mem = (Get-Counter "\Memory\Available MBytes").CounterSamples[0].CookedValue

    # NGINX Process
    $nginx = Get-Process -Name "nginx" -ErrorAction SilentlyContinue | Measure-Object -Property CPU, WorkingSet -Sum
    $nginxCpu = if ($nginx) { [math]::Round($nginx.Sum.CPU, 2) } else { 0 }
    $nginxMem = if ($nginx) { [math]::Round($nginx.Sum.WorkingSet / 1MB, 2) } else { 0 }

    # Disk
    $diskReadBps = (Get-Counter $diskRead).CounterSamples | Measure-Object -Property CookedValue -Sum | Select-Object -ExpandProperty Sum
    $diskWriteBps = (Get-Counter $diskWrite).CounterSamples | Measure-Object -Property CookedValue -Sum | Select-Object -ExpandProperty Sum

    # Network
    $netSentBps = (Get-Counter $netSent).CounterSamples | Measure-Object -Property CookedValue -Sum | Select-Object -ExpandProperty Sum
    $netRecvBps = (Get-Counter $netRecv).CounterSamples | Measure-Object -Property CookedValue -Sum | Select-Object -ExpandProperty Sum

    # GPU
    $gpuSamples = (Get-Counter $gpuUtil -ErrorAction SilentlyContinue).CounterSamples
    $gpuAvg = if ($gpuSamples.Count -gt 0) {
        ($gpuSamples | Measure-Object -Property CookedValue -Average).Average
    } else {
        0
    }

    # Output row
    "$timestamp,$([math]::Round($cpu,2)),$([math]::Round($mem,2)),$nginxCpu,$nginxMem,$([math]::Round($gpuAvg,2)),$([math]::Round($diskReadBps,2)),$([math]::Round($diskWriteBps,2)),$([math]::Round($netSentBps,2)),$([math]::Round($netRecvBps,2))" | Out-File -Append -Encoding utf8 $outputFile

    Start-Sleep -Seconds $interval
}

# Done
Write-Host "✅ Monitoring complete. Data saved to '$outputFile'"
