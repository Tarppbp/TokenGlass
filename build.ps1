$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$python = Join-Path $PSScriptRoot 'build\venv\Scripts\python.exe'
if (!(Test-Path -LiteralPath $python)) {
    python -m venv build\venv
    if ($LASTEXITCODE) { throw 'Unable to create virtual environment' }
}
& $python -m pip install --disable-pip-version-check -r requirements.txt
if ($LASTEXITCODE) { throw 'Dependency installation failed' }
& $python -m PyInstaller --noconfirm --onefile --windowed --name TokenGlass --icon app.ico --add-data 'ui;ui' --add-data 'prices.json;.' --add-data 'app.ico;.' --distpath . --workpath build\pack --specpath . --log-level WARN app.py
if ($LASTEXITCODE) { throw 'Build failed' }
Get-Item -LiteralPath .\TokenGlass.exe | Select-Object FullName,Length
