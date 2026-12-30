@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==================================================
echo   TallyPayout 本地预览一键启动
echo ==================================================
echo.

if not exist "node_modules" (
  echo [1/2] 首次运行，正在安装依赖...
  call npm install
)

echo [启动中] 即将自动打开浏览器: http://localhost:3000
echo [提示]   预览结束后，直接关闭本窗口即可停止服务。
echo.

start "" cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:3000"
call npm run dev
pause
