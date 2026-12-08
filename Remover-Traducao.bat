@echo off
setlocal
chcp 65001 >nul
title Antigravity - Traducao PT-BR
set "MODO=remover"
set "APPDIR=%LOCALAPPDATA%\Programs\antigravity"
if not "%~1"=="" set "APPDIR=%~1"
call :rodar
exit /b %RC%

:rodar
if not exist "%APPDIR%\Antigravity.exe" (
  echo Antigravity nao encontrado em "%APPDIR%".
  echo Se ele foi instalado em outra pasta, arraste essa pasta sobre este arquivo.
  set "RC=1"
  pause
  goto :eof
)
echo.
echo  Remover a traducao PT-BR do Antigravity
echo  Feche o Antigravity antes de continuar (inclusive o icone perto do relogio).
echo.
set "LOG=%TEMP%\antigravity-ptbr-%RANDOM%%RANDOM%.txt"
set "ELECTRON_RUN_AS_NODE=1"
"%APPDIR%\Antigravity.exe" "%~dp0instalador\traducao.cjs" %MODO% "%APPDIR%" > "%LOG%" 2>&1
set "RC=%errorlevel%"
set "ELECTRON_RUN_AS_NODE="
type "%LOG%"
del /f /q "%LOG%" >nul 2>&1
for /l %%i in (1,1,10) do if exist "%APPDIR%\Antigravity.exe.ptbr-antigo" (del /f /q "%APPDIR%\Antigravity.exe.ptbr-antigo" >nul 2>&1 & if exist "%APPDIR%\Antigravity.exe.ptbr-antigo" timeout /t 1 /nobreak >nul)
echo.
if "%RC%"=="0" (echo  Pronto. O Antigravity voltou ao original em ingles.) else (echo  Nada foi alterado. Veja a mensagem acima.)
echo.
pause
goto :eof
