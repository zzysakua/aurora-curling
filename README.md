# Aurora Curling · 极光冰壶

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/zzysakua/aurora-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/zzysakua/aurora-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

一款完整原创的单文件离线冰壶游戏，为 [make.fun](https://make.fun/bounty/best-curling-game-20261228-2125) 免费冰壶游戏悬赏制作。运行：`node main.ts` 后打开游戏，或直接用桌面浏览器打开 `game/index.html`。

## 运行方式

直接用桌面浏览器打开 `index.html` 即可游玩。无外部资源、无联网依赖、无需安装任何东西（单个 HTML 文件，CSS/JS 全部内联）。

## 玩法

你（红壶）对阵 AI（蓝壶），每局（End）双方各投 4 壶、轮流出手，后手（最后一投）逐局轮换。局末大本营内离圆心最近的一方得分，得分壶数为「比对手最近壶更靠近圆心的壶数」；总分高者赢下整场，平局自动加赛一局。

- **瞄准**：移动鼠标或 `←` / `→`，虚线为预计轨迹、虚线圈为预计停点
- **投壶**：按住鼠标或空格蓄力（力度条往复摆动），松开出手；力度条白色区是滑到圆心的参考力度
- **旋转**：`A` / `D` 或鼠标滚轮，旋转让冰壶在滑行中弯曲（左弯/右弯）
- **扫冰**：壶滑行时按住 `S`、鼠标或「按住扫冰」按钮，扫冰降低摩擦（滑得更远）并减小弯曲，有体力条限制
- **暂停/重开/静音**：`P` / `R` / `M`，或点侧栏按钮
- 触屏亦可：触摸拖动瞄准、按住蓄力、松开投壶

## 功能清单

- 投壶系统：瞄准、蓄力力度、旋转弯曲、轨迹预览
- 物理模拟：冰面摩擦减速、旋转引起的横向弯曲（越慢弯得越明显）、等质量弹性碰撞与动量交换、碰撞时旋转传递、出界/未过前卫线（hog line）判废
- 扫冰：双刷动画 + 冰屑粒子，真实影响摩擦与弯曲程度，带体力消耗/恢复
- AI 对手：会做进营（draw）、掩护（guard）、打击（takeout）决策，并预估弯曲提前修正瞄准；三档难度（简单/普通/困难）对应不同的瞄准与力度误差、打击积极性
- 完整比赛流程：2/4/6 局可选、轮流投壶、后手轮换、逐局计分板、剩余壶数指示、当前局/当前回合横幅、最近壶金圈标记、胜负判定与平局加赛
- 开始 / 暂停 / 重开、难度与局数选择、教程提示（随阶段变化的上下文提示）
- 音效全部由 WebAudio 实时生成（投壶、碰撞咔哒声随撞击强度变化、扫冰噪声、得分/胜利旋律），可静音
- 画面：冰面渐变与反光带、冰粒（pebble）质感、大本营同心圆、带花岗岩斑点与旋转手柄的冰壶、投影、极光主题侧栏

## 验证

- `index.html?test=1` 内置自检：开局流程、参考力度停点、碰撞动量、旋转弯曲方向、AI 计划、计分规则，结果写入页面 DOM（`#test-result`）
- `index.html?demo=1` 为演示局面（中局场景），用于截图展示
- 已用无头 Chromium 打开验证：无控制台报错、可开始游戏（详见交付报告）

## 说明

本游戏为原创设计与代码，未使用任何第三方素材、图片、字体或库；音效为程序合成。尚未提交到 make.fun。
