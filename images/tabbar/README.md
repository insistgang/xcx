# TabBar 图标说明

小程序实际使用 `src/images/tabbar/` 下已提交的 8 个 PNG 图标。Taro 根据 `src/app.config.js` 自动复制到 `dist/images/tabbar/`。本目录保留历史说明，不是构建输入。

图标为 81×81 像素、透明背景，普通态为 `#999999`，选中态为 `#4A90E2`。需要重绘时在项目根目录运行 `node scripts/generate-tabbar-icons.js`，检查源码中的 PNG 变更后提交。运行 `npm run verify` 可验证构建产物包含全部图标。
