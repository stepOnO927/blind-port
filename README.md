# 盲港 · BLIND PORT

[官方网站](https://blind-port.vercel.app/) · [直接游玩](https://blind-port.vercel.app/play.html)

单人 3D 集装箱竞拍游戏。带着 17,500 美元来到热那亚，调查货柜、参与拍卖、拆箱验货，也可以整柜转卖。所有金额和货物履历均为虚构设定。

![热那亚港的 027 号柜](site/assets/genova.jpg)

## 1.0 港口风云

- 12 座港口、351 种货物、12 位对手和 8 组各含三柜的联单故事。
- 第一组从 027 号柜开始。注意封号和上一柜的私人笔记，前一次交割可能改变后面的谈判。
- 想试试整柜批发，从 030 号柜开始。24 箱来自同一批次，拍前查验不会透露货物种类。
- 建议使用支持 WebGL 2 的 Chrome 或 Edge。在线和离线各自保存进度，换设备或切换版本前可在设置中导出 JSON。
- 0.7 是另一个分支的扩充版，部分物品编号与 1.0 不同。请分开保存进度。

## 项目结构

- `site/` 为静态官网目录，首页是 `index.html`，单文件游戏是 `play.html`，旧版离线压缩包位于 `archive/`。
- `source/` 为 1.0 的构建源码，包含 Three.js 和对应的许可文件。默认使用系统朗读，无须外部 API。
- 在 `source/` 目录运行 `node release.cjs` 即可重新生成 `outputs/Blind-Port-10.html`。更新官网时，将构建产物复制为 `site/play.html`。官网从 `main` 的 `site/` 目录部署。
