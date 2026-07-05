@echo off
chcp 65001 > nul
title useMemo 検証アプリ 起動

echo.
echo ================================================
echo  useMemo 動作検証アプリ 起動スクリプト
echo ================================================
echo.

:: ---- Java / Maven チェック ----
where mvn >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] mvn コマンドが見つかりません。
    echo           Spring Boot バックエンドはスキップします。
    echo           フロントエンドはローカルダミーデータで動作します。
    echo.
    goto :start_frontend
)

:: ---- バックエンド起動（別ウィンドウ） ----
echo [1/2] Spring Boot バックエンドを起動します... (ポート 8080)
start "SpringBoot Backend [port:8080]" cmd /k "cd /d %~dp0backend && mvn spring-boot:run"

echo.
echo     バックエンドの起動を 8 秒待ちます...
timeout /t 8 /nobreak > nul

:start_frontend
:: ---- フロントエンド起動（別ウィンドウ） ----
echo [2/2] React フロントエンドを起動します... (ポート 3000)
start "React Frontend [port:3000]" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo ================================================
echo  起動完了
echo  ブラウザで http://localhost:3000 を開いてください
echo ================================================
echo.
echo  左画面: useMemo なし (オレンジ)
echo  右画面: useMemo あり (グリーン)
echo.
echo  各画面は独立した状態を持ちます。
echo  同じ操作をして「再render数」を見比べてください。
echo.
pause
