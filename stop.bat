@echo off
chcp 65001 > nul
title useMemo 検証アプリ 停止

echo.
echo ================================================
echo  useMemo 検証アプリ 停止スクリプト
echo ================================================
echo.

echo [1/2] ポート 3000 (React) を停止します...
for /f "tokens=5" %%p in ('netstat -aon ^| findstr ":3000 "') do (
    echo   PID %%p を終了します
    taskkill /PID %%p /F >nul 2>&1
)

echo [2/2] ポート 8080 (Spring Boot) を停止します...
for /f "tokens=5" %%p in ('netstat -aon ^| findstr ":8080 "') do (
    echo   PID %%p を終了します
    taskkill /PID %%p /F >nul 2>&1
)

echo.
echo  停止完了
echo.
pause
