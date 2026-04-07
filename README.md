# Claw Desktop Monitor

一个基于 Übersicht 的 macOS 桌面监控仪表盘，用于实时显示 OpenClaw 进程状态和 DeepSeek API 余额。

![preview](preview.png)

## 功能

- 🟢 OpenClaw 进程状态监控（每 30 秒刷新）
- 💰 DeepSeek API 余额实时显示
- 毛玻璃风格 UI，融入 macOS 桌面

## 依赖

- [Übersicht](https://tracesof.net/uebersicht/) - 桌面 widget 引擎
- [OpenClaw](https://openclaw.ai) - AI 助手框架
- DeepSeek API Key（[申请地址](https://platform.deepseek.com)）

## 安装

### 1. 安装 Übersicht

```bash
brew install ubersicht
```

或者从 [官网](https://tracesof.net/uebersicht/) 下载安装。

### 2. 配置 API Key

编辑 `deepseek.widget/index.jsx`，将第 5 行的 `your_deepseek_api_key_here` 替换为你的 DeepSeek API Key：

```js
const DEEPSEEK_API_KEY = "sk-xxxxxxxxxxxxxxxx"
```

### 3. 安装 Widget

```bash
cp -r deepseek.widget ~/Library/Application\ Support/Übersicht/widgets/
```

### 4. 启动 Übersicht

```bash
/Applications/Übersicht.app/Contents/MacOS/Übersicht &
```

### 5. 设置开机自启（可选）

```bash
cp com.ubersicht.plist ~/Library/LaunchAgents/
launchctl load ~/Library/LaunchAgents/com.ubersicht.plist
```

## 自定义位置

编辑 `deepseek.widget/index.jsx` 中的 `className`：

```js
export const className = `
  left: 20px;   // 距左边距离
  top: 20px;    // 距顶部距离
  ...
`
```

- 放右上角：将 `left` 改为 `right`
- 放底部：将 `top` 改为 `bottom`

## 扩展更多监控

widget 采用父子卡片结构，OpenClaw 为父卡片，DeepSeek 余额为子卡片。后续可在 `render` 函数中添加更多子卡片，监控其他服务。

## License

MIT
