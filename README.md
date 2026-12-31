# 盲港 · BLIND PORT

[官方网站](https://blind-port.vercel.app/) · [直接游玩](https://blind-port.vercel.app/play.html)

单人 3D 集装箱竞拍游戏。带着 $17,500 来到热那亚，调查货柜、翻图鉴、出价和拆箱。游戏内的交易、人物和金额均为虚构设定。

![热那亚港的 027 号柜](site/assets/genova.jpg)

## 1.1.1 港口风云

这版把 0.7 的 600 种货物、公开线索估价、主动点验、拍后复盘和行家收购，与 1.0 的八组联单、整柜批发、对手记忆、商会和庄园经营合在一起。另保留 1.0 的陶瓷马桶，图鉴共 601 种。

- 每柜一局。进场前选择简单、中等、苦难或竞争。对手数量、愿付上限和跳价幅度随难度改变。落槌后保留资金、货物、联单和买家关系。
- 前两档有场边顾问。首柜提示三脚架后，可以直接查这件实物的图鉴价格。所有难度都能在竞拍中搜索、查看 3D 模型，再回到本局。全盲和批发仍按保密规则提供提示。
- 热那亚的 027、028、029 号柜属于同一支车队。买下首柜并亲自开箱，留意工具箱里的记录。首日不出神话或更高，缺件的 17 号赛车是史诗级，配齐复原后升至传说。
- 030 号是同批次 24 箱批发货。中标后可整柜转卖、自己开封或分批卸货。
- 自动进度与三个手动存档位都存放在当前浏览器。换设备或清理缓存前先导出 JSON。0.7 的酒吧推车沿用编号 350，1.0 的陶瓷马桶迁到 600。请保留旧版原档。

### 旧版存档

游戏主页选择「存档管理 → 导入 JSON」。先确认来源、天数、现金和库存数量，再确认导入。已有自动进度时会保留一份「导入前备份」，下次导入时会替换这份备份。三个手动存档独立保留。

1.1.1 把珠宝证书编号与联单信息分开记录，修复了旧存档打开仓库时报错或刷新后不能恢复进度的问题。旧版原档、1.1 已导出的进度和同一浏览器的自动进度都可以迁移。建议切换设备前另存一份 JSON。

## 构建和发布回归

[Release regression](https://github.com/stepOnO927/blind-port/actions/workflows/release-regression.yml) 在推送分支或标签、创建或更新 PR、发布 GitHub Release 时运行，也能在 Actions 页手动运行。工作流只有仓库读取权限，不会部署或修改官网。

- 从源码重新构建离线版，逐字节比对 `site/play.html`，检查首页版本、游玩和下载入口、601 种货物标注。随后模拟竞拍，验证对手估价和 250 种扩展货物的生成。
- 用 Chromium 检查 601 个模型、四档难度、顾问、图鉴、存读档、暗标和手机视口，再运行联单剧情、对手、市场和经营场景。模型检查和剧情场景的测试入口只加入内存副本。
- 从历史提交自动读取 0.7 和 1.0 原版，核对 SHA-256，实际导出再导入存档。检查编号 350 冲突、嵌套物品、备份、竞拍续局、珠宝证书和模型一致性。旧版缺失或校验失败会直接报错。
- 界面、旧档和四组经营场景分别并行执行。CI 的软件渲染环境设置 `BP_QA_SOFTWARE=1`，保留桌面和手机的 CSS 视口与 WebGL 渲染，按 0.35 倍像素比绘制，并为慢速操作预留 90 秒。出错时查看失败步骤日志。浏览器已生成的截图和场景报告会作为 `browser-diagnostics` 附件保留 7 天。

### 本地复现

使用 Node.js 24 和包含完整历史的 Git 仓库，在 `source` 目录执行。构建和模拟不需要安装依赖。已有 Chrome 时可直接将 `CHROME_PATH` 设为可执行文件的完整路径，跳过浏览器安装和下面的环境变量设置。

```sh
npm test
npm ci --ignore-scripts
npx playwright install --with-deps --no-shell chromium
export CHROME_PATH="$(node -p "require('playwright').chromium.executablePath()")"
npm run test:browser
npm run test:legacy
```

PowerShell 中可用 `$env:CHROME_PATH = node -p "require('playwright').chromium.executablePath()"`。浅克隆可先执行 `git fetch --unshallow`。源码包不含 Git 历史时，可把 `V07` 和 `V10` 设为对应原版 HTML 的路径，仍须通过相同校验。

官网从 main 的 `site` 目录部署。要更新游戏，在 `source` 下运行 `node release.cjs`，检查 `outputs/Blind-Port-11.html`，确认后复制到 `../site/play.html`，同步更新首页再跑回归。可用 `node qa11.cjs https://blind-port.vercel.app/play.html` 单独复测线上版本。Three.js 及许可证位于 `source` 目录。语音默认关闭，可使用系统中文朗读或载入本机录音。
