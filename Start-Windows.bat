@echo off
setlocal
cd /d "%~dp0"
set "KV_PHP="
for /f "delims=" %%P in ('where php.exe 2^>nul') do call :tryphp "%%P"
for /d %%D in ("C:\laragon\bin\php\php-*") do call :tryphp "%%~fD\php.exe"
call :tryphp "C:\xampp\php\php.exe"
if not defined KV_PHP (
 echo PHP 8.2+ with mbstring, DOM and OpenSSL is required. Check PATH.
 pause
 exit /b 1
)
if not exist ".env" copy ".env.example" ".env" >nul
findstr /B /C:"APP_KEY=base64:" .env >nul
if errorlevel 1 (
 "%KV_PHP%" artisan key:generate
 if errorlevel 1 goto failed
)
echo Kabina local UI - Open http://127.0.0.1:8000
"%KV_PHP%" artisan serve --host=127.0.0.1 --port=8000
if errorlevel 1 goto failed
exit /b
:tryphp
if defined KV_PHP exit /b
if not exist "%~1" exit /b
"%~1" -r "exit(PHP_VERSION_ID >= 80200 && extension_loaded('mbstring') && extension_loaded('dom') && extension_loaded('openssl') ? 0 : 1);" >nul 2>nul
if not errorlevel 1 set "KV_PHP=%~1"
exit /b
:failed
echo Unable to start. Please check the PHP error above.
pause
exit /b 1
