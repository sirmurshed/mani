@echo off
setlocal
set "BIN=%~dp0runtime\win-x64\node.exe"
if not exist "%BIN%" set "BIN=node"
"%BIN%" "%~dp0mani.mjs" %*
exit /b %errorlevel%
