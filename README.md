# 盲港 0.7 · HIGH STAKES

这个分支保存《盲港》0.7 的可玩版本、源码和回归测试，当前主线请看 [main](https://github.com/stepOnO927/blind-port)。

## 直接玩

下载 [index.html](https://github.com/stepOnO927/blind-port/raw/refs/heads/release/v0.7/index.html)，用支持 WebGL 2 的 Chrome 或 Edge 打开。全部模型、图鉴和渲染库已经打包，离线也能运行。切换文件或版本前，建议从游戏设置导出 JSON 存档。

- 每柜可指定一次估价、验真或开门。退出后能看其他买家继续竞价的结果。
- 进入图鉴，切换「新增 250」和「精修 50」，可旋转检查并对照模型。
- 新档首日最高为传说。第二天起，日场和高端专场均有概率出现神话、圣遗物和孤品。

## 从源码构建

使用 Node.js 在仓库根目录执行以下命令。

```sh
node work/release.cjs
node work/check-models.cjs
node work/test-bidding.cjs
node work/qa04.cjs
```

构建文件位于 `outputs/Blind-Port-07.html`。随附的 `index.html` 与标准离线版内容相同。浏览器测试另需 Playwright 和 Chrome。详见[开发与测试说明](work/README.md)。

模型为程序化 3D，语音默认关闭，可启用系统朗读。本分支不包含专属声线录音。Three.js 的许可见 [work/LICENSE](work/LICENSE)。
