# public/ 目录说明

## app-release.apk

当前是占位文件。要生成真正的 APK，有两种方式：

### 方式一：Android Studio 编译（推荐）

1. 安装 [Android Studio](https://developer.android.com/studio)
2. 用 Android Studio 打开本项目的 `android/` 目录
3. 等待 Gradle 同步完成
4. 菜单：`Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
5. 编译完成后，将生成的 APK 复制到此目录：
   ```
   copy android\app\build\outputs\apk\debug\app-debug.apk public\app-release.apk
   ```

### 方式二：命令行编译

确保已安装 Android SDK 并配置 `ANDROID_HOME` 环境变量，然后运行：

```bash
npm run build:android
```

然后手动在 Android Studio 中完成编译，或执行 Gradle：

```bash
cd android
./gradlew assembleDebug   # macOS/Linux
gradlew assembleDebug     # Windows
```

### 部署后

APK 文件会随着 `npm run build` 一起输出到 `dist/` 目录。
发布到 Vercel 后，用户访问 `/app-release.apk` 即可下载。
