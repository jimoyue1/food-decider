@echo off
chcp 65001 >nul
echo ========================================
echo   纠结食堂 · Android APK 打包脚本
echo ========================================
echo.

cd /d "%~dp0.."

echo [1/4] 构建前端...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ 前端构建失败！
    pause
    exit /b 1
)
echo ✅ 前端构建完成

echo.
echo [2/4] 同步到 Capacitor Android...
call npx cap sync android
if %errorlevel% neq 0 (
    echo ❌ Capacitor 同步失败！
    pause
    exit /b 1
)
echo ✅ Capacitor 同步完成

echo.
echo [3/4] 构建 APK...
cd android
call gradlew assembleRelease
if %errorlevel% neq 0 (
    echo ❌ APK 构建失败！尝试 assembleDebug...
    call gradlew assembleDebug
    if %errorlevel% neq 0 (
        echo ❌ APK 构建失败！
        pause
        exit /b 1
    )
    echo ✅ Debug APK 构建完成
    echo [4/4] 复制 APK 到 public...
    copy /Y app\build\outputs\apk\debug\app-debug.apk ..\public\app-release.apk
) else (
    echo ✅ Release APK 构建完成
    echo [4/4] 复制 APK 到 public...
    copy /Y app\build\outputs\apk\release\app-release.apk ..\public\app-release.apk
)

echo.
echo ========================================
echo   ✅ 打包完成！
echo   APK 位置: public\app-release.apk
echo ========================================
pause
