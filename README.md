<div align="center">

# 🏎️ Grand Prix Focus

**F1 主题的专注时钟与番茄钟应用**

[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF.svg)](https://vitejs.dev/)
[![Capacitor](https://img.shields.io/badge/Capacitor-7.4.4-119EFF.svg)](https://capacitorjs.com/)

一个融合了 F1 赛车美学的生产力工具，将番茄工作法与 F1 赛车的紧张刺激完美结合。

</div>

---

## ✨ 功能特性

### 🕐 时钟模式
- **实时时钟显示** - 支持本地时间和全球 F1 赛道时区
- **赛道选择器** - 查看各大赛道的当地时间
- **F1 赛程日历** - 查看完整的 F1 赛季赛程安排
- **实时遥测数据** - 显示当前日期和时区信息

### ⏱️ 番茄钟模式
- **三种工作模式**：
  - 🏁 **Grand Prix** (25分钟) - 专注工作时段
  - 🛑 **Pit Stop** (5分钟) - 短暂休息
  - 🚩 **Red Flag** (15分钟) - 长时间休息
- **RPM 进度条** - 以 F1 引擎转速表风格显示工作进度
- **数字计时器** - 大字体显示剩余时间
- **智能策略消息** - 使用 Gemini AI 生成 F1 风格的激励消息

### 🎨 设计特色
- **F1 赛车美学** - 碳纤维纹理、红色主题、数字字体
- **响应式设计** - 完美适配桌面和移动设备
- **流畅动画** - 平滑的过渡和状态变化
- **音效反馈** - 计时结束时的提示音

---

## 🚀 快速开始

### 前置要求

- **Node.js** 18+ 
- **npm** 或 **yarn**
- **Gemini API Key** (用于生成策略消息)

### 安装步骤

1. **克隆仓库**
   ```bash
   git clone https://github.com/your-username/grand-prix-focus.git
   cd grand-prix-focus
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   
   创建 `.env.local` 文件（或 `.env`）：
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   > 💡 获取 Gemini API Key: 访问 [Google AI Studio](https://makersuite.google.com/app/apikey)

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

   应用将在 `http://localhost:3000` 运行

---

## 📱 构建 Android APK

本项目已配置好 Capacitor，可以打包为 Android 应用。

### 前置要求

- **Java Development Kit (JDK)** 17+
- **Android Studio** (推荐) 或 **Android SDK**

### 构建步骤

#### 方法一：使用 Android Studio（推荐）

```bash
npm run android:build
```

这会自动构建并打开 Android Studio，然后：
1. 等待 Gradle 同步完成
2. 点击 `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
3. APK 文件位于：`android/app/build/outputs/apk/debug/app-debug.apk`

#### 方法二：使用命令行

```bash
# 构建 Web 应用并同步
npm run cap:build

# 构建 APK
cd android
./gradlew assembleDebug
```

生成的 APK：`android/app/build/outputs/apk/debug/app-debug.apk`

### 详细说明

查看 [BUILD_APK.md](./BUILD_APK.md) 获取完整的构建指南，包括：
- 签名配置
- Release 版本构建
- 故障排除
- 安装到设备

---

## 🛠️ 技术栈

- **前端框架**: React 19.2.0
- **开发语言**: TypeScript 5.8.2
- **构建工具**: Vite 6.2.0
- **移动端**: Capacitor 7.4.4
- **AI 集成**: Google Gemini API
- **样式**: Tailwind CSS (CDN)

---

## 📁 项目结构

```
grand-prix-focus/
├── components/          # React 组件
│   ├── PitWall.tsx     # 策略消息显示组件
│   ├── RpmBar.tsx      # RPM 进度条组件
│   └── TelemetryData.tsx # 遥测数据组件
├── services/           # 服务层
│   ├── geminiService.ts # Gemini API 集成
│   └── trackData.ts    # F1 赛道和赛程数据
├── android/            # Android 原生项目
├── App.tsx            # 主应用组件
├── index.tsx          # 应用入口
├── types.ts           # TypeScript 类型定义
├── vite.config.ts     # Vite 配置
├── capacitor.config.ts # Capacitor 配置
└── package.json       # 项目依赖
```

---

## 🎮 使用说明

### 时钟模式

1. 点击顶部的 **Clock** 按钮切换到时钟模式
2. 使用下拉菜单选择不同的 F1 赛道时区
3. 点击 **📅 Calendar** 按钮查看完整赛程

### 番茄钟模式

1. 点击顶部的 **Timer** 按钮切换到番茄钟模式
2. 选择工作模式：
   - **Grand Prix** - 25 分钟专注工作
   - **Pit Stop** - 5 分钟短暂休息
   - **Red Flag** - 15 分钟长时间休息
3. 点击 **Lights Out** 开始计时
4. 点击 **Box Box** 暂停计时
5. 点击 **Abort** 重置计时器

### 策略消息

- 开始工作或休息时，应用会自动调用 Gemini API 生成 F1 风格的激励消息
- 消息会显示在底部的 "Pit Wall" 区域

---

## 🔧 开发脚本

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# Capacitor 相关
npm run cap:sync      # 同步 Web 应用到原生项目
npm run cap:open      # 打开原生 IDE
npm run cap:build     # 构建并同步
npm run android:build # 构建并打开 Android Studio
```

---

## 🌍 F1 赛道支持

应用支持以下 F1 赛道的时区：

- 🇦🇺 澳大利亚 - 墨尔本
- 🇧🇭 巴林 - 萨基尔
- 🇸🇦 沙特阿拉伯 - 吉达
- 🇯🇵 日本 - 铃鹿
- 🇨🇳 中国 - 上海
- 🇺🇸 美国 - 奥斯汀
- 🇧🇷 巴西 - 英特拉格斯
- 🇦🇪 阿联酋 - 阿布扎比
- ... 以及更多

完整列表请查看 `services/trackData.ts`

---

## ⚙️ 配置

### 修改工作时间

编辑 `App.tsx` 中的常量：

```typescript
const WORK_TIME = 25 * 60;      // 25 分钟
const SHORT_BREAK = 5 * 60;     // 5 分钟
const LONG_BREAK = 15 * 60;     // 15 分钟
```

### 自定义赛道数据

编辑 `services/trackData.ts` 添加或修改赛道信息。

---

## 🐛 故障排除

### Gemini API 错误

- 确保 `.env.local` 中设置了正确的 `GEMINI_API_KEY`
- 检查 API 配额是否已用完
- 验证网络连接

### Android 构建失败

- 确保已安装 JDK 17+
- 检查 Android SDK 是否正确配置
- 查看 [BUILD_APK.md](./BUILD_APK.md) 中的故障排除部分

### 端口被占用

修改 `vite.config.ts` 中的端口号：

```typescript
server: {
  port: 3000, // 改为其他端口
}
```

---

## 📝 许可证

本项目采用 MIT 许可证。详见 [LICENSE](./LICENSE) 文件。

---

## 🙏 致谢

- [React](https://reactjs.org/) - UI 框架
- [Vite](https://vitejs.dev/) - 构建工具
- [Capacitor](https://capacitorjs.com/) - 跨平台框架
- [Google Gemini](https://deepmind.google/technologies/gemini/) - AI 能力
- [Tailwind CSS](https://tailwindcss.com/) - 样式框架

---

## 📮 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

---

## 📧 联系方式

如有问题或建议，请通过以下方式联系：

- 📧 提交 [Issue](https://github.com/your-username/grand-prix-focus/issues)
- 💬 讨论 [Discussions](https://github.com/your-username/grand-prix-focus/discussions)

---

<div align="center">

**用 F1 的速度，专注你的工作！** 🏁

Made with ❤️ and 🏎️

</div>
