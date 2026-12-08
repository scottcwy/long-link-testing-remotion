# 长链路测试 · Remotion 复刻

一段 8 秒的中文动态图形。红色英文在宋体标题前逐字展开，两侧的手掌托起齿轮。镜头沿着纸面上的虚线上移，进入 SWE Marathon 评分表。数字依次排入三行，黄色底块横向扫过前两项。

[MotionFace 参考片段](https://motionface.cc/?recording=1f6419af-0fba-4b69-b76f-55bdc6196a29)

## 预览和渲染

使用 Node.js 22 和 npm。在仓库根目录运行以下命令打开 Remotion Studio。

```sh
npm ci
npm start
```

渲染完整 H.264 视频及 AAC 立体声音轨。

```sh
npm run render
```

输出文件为 `out/long-link-testing.mp4`。首次渲染时 Remotion 会下载所需的 Chrome Headless Shell。合成 ID 为 `LongLinkTesting`，画幅为 1920 × 1080，帧率为 30 fps，共 240 帧。

## 时间线

| 帧（从 0 开始） | 画面 |
| --- | --- |
| 0–27 | 三组汉字从不同方向收拢并逐渐清晰，红色英文由左至右显现，手掌和齿轮分层上移。 |
| 28–63 | 镜头向上加速，标题退出，SWE Marathon 表头和前景齿轮从下方进入。 |
| 51–109 | 三行名称、分数交错出现，每个字符从基线下方落位。 |
| 103–135 | 黄色底块在 42.0 和 35.0 后方展开，第三行 39.0 保留纸底。 |
| 136–238 | 表格随镜头轻微漂移，前景手掌与齿轮独立浮动。 |
| 239 | 硬切至讲解者的实拍静帧，保留切点上的字幕。 |

## 工程结构

- `src/index.jsx` 注册合成，将音轨与画面放在同一条时间线上。
- `src/Scene.jsx` 绘制标题、手掌拼贴、评分表、黄色底块和字幕。文字保留为 SVG 文本。
- `src/timing.js` 保存镜头与各图层的关键帧、字幕文本和入点。坐标以 960 × 540 为基准，按两倍尺寸输出。
- `src/assets.js` 在渲染前等待字体和图像加载。
- `public/art/` 包含从参考片提取的手掌、齿轮和末帧照片，以及由纸纹采样重建的背景。标题和评分表使用开源字体近似原片字形。本地字体子集覆盖片中用字，修改文案时可替换对应字体文件。
- `public/narration.m4a` 保留参考片的原始 AAC 声轨。使用照片或声音时请尊重原素材权利。
- `licenses/` 收录随工程分发的 Noto Serif SC、Noto Sans SC、Montserrat、Roboto Condensed 和 Source Serif 4 字体的许可证。
