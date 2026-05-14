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
#   .\run all build
#   .\run all test

param(
    [Parameter(Mandatory, Position = 0)]
    [ValidateSet('dotnet', 'ui', 'demo', 'all')]
    [string] $Target,

    [Parameter(Mandatory, Position = 1)]
    [string] $Command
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
        $sln = Join-Path $root 'src\sdk\authstack-dotnet\Codesense.AuthStack.sln'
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
                & $PSCommandPath demo build
            }
            'test' {
                & $PSCommandPath dotnet test
                & $PSCommandPath ui test
            }
            default { Write-Error "Unknown all command: $Command" ; exit 1 }
        }
    }
}
