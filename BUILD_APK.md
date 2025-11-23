# 构建 Android APK 文件指南

本项目已配置好 Capacitor，可以将 Web 应用打包为 Android APK 文件。

## 前置要求

1. **Java Development Kit (JDK)**
   - 需要 JDK 11 或更高版本
   - 检查安装：`java -version`

2. **Android Studio**（推荐）
   - 下载地址：https://developer.android.com/studio
   - 安装 Android SDK 和构建工具

3. **Android SDK**
   - 如果使用命令行构建，需要安装 Android SDK
   - 设置环境变量 `ANDROID_HOME` 指向 SDK 目录

## 构建步骤

### 方法一：使用 Android Studio（推荐）

1. **打开项目**
   ```bash
   npm run android:build
   ```
   这会自动构建 Web 应用并打开 Android Studio。

2. **在 Android Studio 中构建 APK**
   - 等待 Gradle 同步完成
   - 点击菜单：`Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
   - 或者使用快捷键：`Ctrl+Shift+A` (Windows/Linux) 或 `Cmd+Shift+A` (Mac)，输入 "Build APK"

3. **找到生成的 APK**
   - 构建完成后，点击通知中的 "locate" 链接
   - 或者导航到：`android/app/build/outputs/apk/debug/app-debug.apk`

4. **构建发布版本（Release APK）**
   - 点击菜单：`Build` → `Generate Signed Bundle / APK`
   - 选择 APK
   - 创建或选择密钥库（Keystore）
   - 选择 release 构建类型
   - 生成的 APK 位于：`android/app/build/outputs/apk/release/app-release.apk`

### 方法二：使用命令行（Gradle）

1. **构建 Web 应用并同步**
   ```bash
   npm run cap:build
   ```

2. **构建 Debug APK**
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
   APK 文件位置：`android/app/build/outputs/apk/debug/app-debug.apk`

3. **构建 Release APK**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
   APK 文件位置：`android/app/build/outputs/apk/release/app-release.apk`

   **注意**：Release APK 需要签名。首次构建需要配置签名，参考下面的签名配置部分。

## 签名配置（Release APK）

### 生成密钥库

```bash
keytool -genkey -v -keystore grand-prix-focus-release.keystore -alias grand-prix-focus -keyalg RSA -keysize 2048 -validity 10000
```

### 配置签名

1. 在 `android/app/build.gradle` 中添加签名配置：

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file('grand-prix-focus-release.keystore')
            storePassword 'your-store-password'
            keyAlias 'grand-prix-focus'
            keyPassword 'your-key-password'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

2. 或者使用环境变量（更安全）：

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file(System.getenv("KEYSTORE_FILE") ?: "grand-prix-focus-release.keystore")
            storePassword System.getenv("KEYSTORE_PASSWORD") ?: ""
            keyAlias System.getenv("KEY_ALIAS") ?: "grand-prix-focus"
            keyPassword System.getenv("KEY_PASSWORD") ?: ""
        }
    }
    ...
}
```

## 常用命令

- `npm run build` - 构建 Web 应用
- `npm run cap:sync` - 同步 Web 应用到 Android 项目
- `npm run cap:build` - 构建并同步（推荐）
- `npm run android:build` - 构建、同步并打开 Android Studio

## 安装 APK 到设备

### 使用 ADB（Android Debug Bridge）

1. 启用设备的开发者选项和 USB 调试
2. 连接设备到电脑
3. 安装 APK：
   ```bash
   adb install android/app/build/outputs/apk/debug/app-debug.apk
   ```

### 直接传输

将 APK 文件传输到 Android 设备，然后在设备上点击安装。

## 故障排除

### Gradle 构建失败

- 确保已安装 Android SDK
- 检查 `local.properties` 文件中的 `sdk.dir` 路径是否正确
- 尝试清理构建：`cd android && ./gradlew clean`

### 找不到 Java

- 确保已安装 JDK 11 或更高版本
- 设置 `JAVA_HOME` 环境变量

### 同步失败

- 确保先运行 `npm run build` 构建 Web 应用
- 检查 `dist` 目录是否存在且包含构建文件

## 更新应用

每次修改代码后，需要：

1. 构建 Web 应用：`npm run build`
2. 同步到 Android：`npm run cap:sync`
3. 重新构建 APK

## 注意事项

- Debug APK 可以直接安装，但体积较大且未优化
- Release APK 需要签名，体积更小且已优化
- 首次构建可能需要较长时间下载依赖
- 确保设备允许安装来自未知来源的应用

