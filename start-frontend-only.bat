@echo off
chcp 65001 > nul
title useMemo 検証アプリ（フロントのみ）

echo.
echo ================================================
echo  React フロントエンドのみ起動します
echo  (ダミーデータモード - バックエンド不要)
echo ================================================
echo.

start "React Frontend [port:3000]" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo  ブラウザで http://localhost:3000 を開いてください
echo.
timeout /t 3 /nobreak > nul
start http://localhost:3000
