@echo off
setlocal EnableExtensions EnableDelayedExpansion

cd /d "%~dp0"
if errorlevel 1 (
    echo ERROR: Could not change to the project folder.
    exit /b 1
)

where javac >nul 2>nul
if errorlevel 1 (
    echo ERROR: javac was not found. Install a JDK 11 or later and add its bin folder to PATH.
    exit /b 1
)
where java >nul 2>nul
if errorlevel 1 (
    echo ERROR: java was not found. Install a JDK 11 or later and add its bin folder to PATH.
    exit /b 1
)

if not exist "out" mkdir "out"
if errorlevel 1 (
    echo ERROR: Could not create the out folder.
    exit /b 1
)

set "SOURCES="
for /r "src" %%F in (*.java) do set "SOURCES=!SOURCES! "%%F""
if not defined SOURCES (
    echo ERROR: No Java source files were found under src.
    exit /b 1
)

echo Compiling Java source files...
javac --add-modules jdk.httpserver -d "out" !SOURCES!
if errorlevel 1 (
    echo ERROR: Compilation failed.
    exit /b 1
)

echo Starting server.HotelServer...
java --add-modules jdk.httpserver -cp "out" server.HotelServer
set "SERVER_RESULT=%ERRORLEVEL%"
if not "%SERVER_RESULT%"=="0" (
    echo ERROR: The server stopped with exit code %SERVER_RESULT%.
)
exit /b %SERVER_RESULT%
