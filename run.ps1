# Usage: .\run <target> <command>
#   .\run dotnet build
#   .\run dotnet test
#   .\run dotnet restore
#   .\run dotnet clean
#   .\run ui install
#   .\run ui build
#   .\run ui test
#   .\run demo build
#   .\run demo dev
#   .\run cli install
#   .\run cli build
#   .\run cli check [-- --api <url> --provider <id> --no-follow]
#   .\run all build
#   .\run all test
#   .\run dynamo start — start shared infra (_local) then provision authstack tables
#   .\run dynamo stop  — remove authstack table-init container (shared infra keeps running)
#   .\run dynamo view  — open DynamoDB Admin UI
#
#   Shared infra (DynamoDB, Mailpit) lives in _local/. Start/stop it directly:
#     cd ..\_local && docker compose up -d
#     cd ..\_local && docker compose down

param(
    [Parameter(Mandatory, Position = 0)]
    [ValidateSet('dotnet', 'ui', 'cli', 'demo', 'all', 'dynamo')]
    [string] $Target,

    [Parameter(Mandatory, Position = 1)]
    [string] $Command,

    [Parameter(ValueFromRemainingArguments)]
    [string[]] $Rest
)

$root = $PSScriptRoot

function Write-Banner([string] $target, [string] $command, [switch] $ExtraLine) {
    Write-Host ""
    Write-Host "-----"
    Write-Host ">>> $target $command"
    if ($ExtraLine) { Write-Host "" }
}

switch ($Target) {
    'dotnet' {
        Write-Banner dotnet $Command -ExtraLine
        $sln = Join-Path $root 'src\sdk\authstack-dotnet\AuthStackId.AuthStack.sln'
        switch ($Command) {
            'build'   { dotnet build   $sln }
            'test'    { dotnet test    $sln }
            'restore' { dotnet restore $sln }
            'clean'   { dotnet clean   $sln }
            default   { Write-Error "Unknown dotnet command: $Command" ; exit 1 }
        }
    }
    'ui' {
        Write-Banner ui $Command
        $uiDir = Join-Path $root 'src\sdk\authstack-ui'
        Push-Location $uiDir
        try {
            switch ($Command) {
                'install' { npm install }
                'build'   { npm run build }
                'test'    { npm test }
                default   { Write-Error "Unknown ui command: $Command" ; exit 1 }
            }
        } finally {
            Pop-Location
        }
    }
    'cli' {
        Write-Banner cli $Command
        $cliDir = Join-Path $root 'src\sdk\authstack-cli'
        Push-Location $cliDir
        try {
            switch ($Command) {
                'install' { npm install }
                'build'   { npm run build }
                'check'   { node dist/index.js check @Rest }
                'hint'    { node dist/index.js hint }
                default   { Write-Error "Unknown cli command: $Command" ; exit 1 }
            }
        } finally {
            Pop-Location
        }
    }
    'demo' {
        Write-Banner demo $Command -ExtraLine
        $demoCsproj = Join-Path $root 'src\demo\Demo.csproj'
        switch ($Command) {
            'build' { dotnet build $demoCsproj }
            'dev'   { dotnet run --project $demoCsproj }
            default { Write-Error "Unknown demo command: $Command" ; exit 1 }
        }
    }
    'all' {
        switch ($Command) {
            'build' {
                & $PSCommandPath dotnet build
                & $PSCommandPath ui build
                & $PSCommandPath cli build
                & $PSCommandPath demo build
            }
            'test' {
                & $PSCommandPath dotnet test
                & $PSCommandPath ui test
            }
            default { Write-Error "Unknown all command: $Command" ; exit 1 }
        }
    }
    'dynamo' {
        Write-Banner dynamo $Command
        $localDir = Join-Path $root '..\_local'
        $dockerDir = Join-Path $root 'src\demo\docker'
        switch ($Command) {
            'start' {
                Push-Location $localDir
                try   { docker compose up -d }
                finally { Pop-Location }
                Push-Location $dockerDir
                try   { docker compose -f dynamo.yml up --wait }
                finally { Pop-Location }
            }
            'stop' {
                Push-Location $dockerDir
                try   { docker compose -f dynamo.yml down }
                finally { Pop-Location }
            }
            'view' {
                Write-Host "Opening DynamoDB Admin UI at http://localhost:8001"
                Start-Process 'http://localhost:8001'
            }
            default { Write-Error "Unknown dynamo command: $Command" ; exit 1 }
        }
    }
}
