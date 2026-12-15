<div align="center">

# Maxiaobang WeChat Cover

**马小帮公众号封面 Skill**

给它一篇文章，或者一句画面描述。一次做出公众号横版头图和 1∶1 转发卡。

[快速安装](#install) · [复制指令](#try) · [效果展示](#showcase) · [常见问题](#faq) · [MIT 许可证](LICENSE)

<img src="maxiaobang-wechat-cover/assets/duel/wide.png" alt="同桌答题横图，橙色机器人埋头写，青蓝色机器人握着铅笔偷瞄" width="375"> &nbsp; <img src="maxiaobang-wechat-cover/assets/duel/square.png" alt="同桌答题方卡，蓝色机器人从右上方探头看向左下方的笔尖" width="160">

*同一份资料，两个 AI 谁答得更好？*

</div>

很多时候，文章已经写完了，最难的却是想出一张让人愿意点开的封面。写 AI 模型对比，脑子里马上冒出来的可能是两个机器人并排站着。可它们在干什么？

这篇稿子里有个细节。作者建议把同一份公开资料交给两个模型，比较它们的回答。于是，两个机器人就成了同桌。一个写得铅笔屑乱飞，另一个笔还悬着，眼睛已经瞟到隔壁的答卷上了。

我把自己给「马小帮」公众号做封面时常用的方法整理成了这个 Skill。**从原文挑一个有意思的瞬间，把它画出来，再为转发卡换一次镜头。** 如果你已经想好了画面，直接说想画什么就行。

> [!NOTE]
> 这是给 AI 助手使用的创作技能。出图需要助手具备图片生成能力。只有文字模型时，也能先拿到两份绘图提示词，带到你常用的绘图工具里使用。

## 一次得到什么

| 成品 | 默认尺寸 | 构图重点 |
| --- | --- | --- |
| 公众号横版头图 | 900 × 383 PNG | 交代谁在做什么，画面里发生了什么变化 |
| 方形转发卡 | 900 × 900 PNG | 重新安排远近和上下位置，让动作在小图里也能看清 |

- **根据文章设计**。支持正文、助手能读取的文件或链接。长文或工具合集会挑一个代表性细节。
- **直接按描述画**。可以只给一句话，也可以把主体、动作、配色、留白和禁用元素说清楚。
- **文章和想法一起给**。以你的画面要求为先，结合正文检查有没有夸大功能、漏掉条件。
- **只改一张**。已满意的横图可以保留，只补方卡。也能单独改表情、视线或构图。
- **默认无字，不预设画风**。想做安静的水彩画、简洁的平面图，或者想加一句标题，都可以直接说明。
- **方便复用**。在能写文件的环境里，按规范保留生成原图、成图、提示词、中文替代文字和缩略图。

<a id="install"></a>

## 快速安装

下面以 Codex 为例。选择一种方式即可。

### 方法一　把这段话发给 Codex

```text
请用 $skill-installer 安装这个 GitHub 仓库里的 Skill
https://github.com/maxiaobang7/Maxiaobang-WeChat-Cover/tree/main/maxiaobang-wechat-cover
安装后检查是否能找到 maxiaobang-wechat-cover，并告诉我怎么调用。
```

### 方法二　下载后手动安装

1. [下载仓库 ZIP](https://github.com/maxiaobang7/Maxiaobang-WeChat-Cover/archive/refs/heads/main.zip) 并解压。
2. 打开解压后的目录，找到里面的 `maxiaobang-wechat-cover` 文件夹。它里面应当直接放着 `SKILL.md`、`agents`、`assets`、`references` 和 `scripts`。
3. 把这一整个文件夹复制到下面的一个位置。只复制 `SKILL.md` 会丢失案例和导出工具。如果已经有同名版本，先备份。

| 使用范围 | 放置位置 |
| --- | --- |
| Windows 当前用户 | `%USERPROFILE%\.agents\skills\maxiaobang-wechat-cover\` |
| macOS 或 Linux 当前用户 | `~/.agents/skills/maxiaobang-wechat-cover/` |
| 只在当前项目使用 | `项目目录/.agents/skills/maxiaobang-wechat-cover/` |

打开新会话，输入 `$maxiaobang-wechat-cover` 试试。如果列表里没出现，重启 Codex，再检查是不是多套了一层解压目录。更多安装位置见 [Codex Skills 文档](https://developers.openai.com/codex/skills/)。

<a id="try"></a>

## 复制一段，马上试试

### 1. 已经有文章了

把下面的短稿直接拿来测试，或者替换成你自己的正文。

```text
请用 $maxiaobang-wechat-cover 读完下面的文章，选一个最值得画的细节，
直接生成一张公众号横版头图和一张 1:1 转发卡。两张都不要字。
请把成图、提示词和中文图片描述一起给我。

地铁里录下的一段对话，车厢里的轰隆声几乎盖住了说话声。
把原录音和分离人声后的版本放在一起听，
你可以特别留意，那声很轻的笑还在不在。
```

比如这篇文章，可以把车厢的轰鸣想象成一整列地铁，让一把大钳子把它从录音里夹出来。留在话筒一端的波形，就代表想听清的人声。

<img src="maxiaobang-wechat-cover/assets/noise/wide.png" alt="黄钳把地铁从录音里夹起来，留下人声波形" width="300"> &nbsp; <img src="maxiaobang-wechat-cover/assets/noise/square.png" alt="方图里车头抬起，波形延伸到右下角的麦克风" width="120">

### 2. 只有一句画面描述

```text
用 $maxiaobang-wechat-cover 做一组公众号封面。
小朋友点了一下绘本的发声按钮，小恐龙探出头来找早餐。
它拼命往上看，一枚煎蛋正趴在自己脑袋上。不要文字。
```

### 3. 文章和构图要求一起给

```text
用 $maxiaobang-wechat-cover 阅读我附上的文章，画横版头图和方卡。
文章讲 PPT 里的独立对象可以单独移动。
我想让鼠标拖起一枚红色火箭，原位留着同形的凹槽，旁边的行星保持不动。
不要画成火箭发射，也不要出现软件名称。
```

### 4. 已经有满意的横图，只补方卡

上传原图后发送下面这段。

```text
请用 $maxiaobang-wechat-cover 保留这张横图，只补一张 900×900 的方形转发卡。
保持角色和配色，把动作双方放到对角线两端。请重新构图，别直接裁中间。
给我一张 120×120 的小图，让我看看转发时还能不能看懂。
```

### 5. 想先看创意，暂时不出图

```text
请用 $maxiaobang-wechat-cover 读附件，先给我三个不同的封面创意。
每个创意说清楚来自正文哪一句、第一眼能看到什么、方卡怎么安排。
我选好之前先不生成图片。
```

只想要绘图指令时，也可以说「给横图和方卡各写一条能独立使用的提示词，先别画图」。

<a id="showcase"></a>

## 效果展示

下面是实际生成的小图。横图和方卡讲同一件事，但相机的位置会变。试着只看右边一列，看看自己还能不能猜出发生了什么。

| 文章里的问题 | 横版头图 | 方形转发卡 |
| --- | --- | --- |
| **怎么备份作品？**<br>画框里的老虎把自画像副本送进保险箱。 | ![幼虎保留原画，存好副本](maxiaobang-wechat-cover/assets/backup/wide.png) | ![虎爪把画纸送进保险箱](maxiaobang-wechat-cover/assets/backup/square.png) |
| **这颗心是什么意思？**<br>黑柴举起放大镜，研究一条只有爱心的消息。 | ![黑柴仔细研究爱心消息](maxiaobang-wechat-cover/assets/shiba/wide.png) | ![放大的眼睛盯住左下角的爱心](maxiaobang-wechat-cover/assets/shiba/square.png) |
| **谁拿走了小恐龙的早餐？**<br>点一下绘本，答案藏在它的眼神里。 | ![小恐龙从书中探头找早餐](maxiaobang-wechat-cover/assets/dino/wide.png) | ![顶着煎蛋的小恐龙和点读按钮](maxiaobang-wechat-cover/assets/dino/square.png) |
| **电视开机满屏推荐？**<br>常用应用露出来了，推荐层还在死死扒着屏幕。 | ![手指拎起橙色毛团](maxiaobang-wechat-cover/assets/tv/wide.png) | ![毛团的吸盘还黏在屏幕上](maxiaobang-wechat-cover/assets/tv/square.png) |
| **让 AI 先问我**<br>人还没开口，话筒先从对话气泡里递了出来。 | ![聊天气泡反过来采访人](maxiaobang-wechat-cover/assets/interview/wide.png) | ![人物后仰看向话筒](maxiaobang-wechat-cover/assets/interview/square.png) |
| **能只改一个 PPT 元素吗？**<br>火箭被拖走，旁边的行星留在原位。 | ![鼠标拖起一枚火箭](maxiaobang-wechat-cover/assets/slides/wide.png) | ![火箭和原来的空位同时入镜](maxiaobang-wechat-cover/assets/slides/square.png) |

这些场景用来展示创意和取景。机器人同桌答题没有对应的实测排名，钳子夹起列车也不代表某个工具能清除全部噪音。

## 它怎样从文章里挑画面？

1. **找一句有用的细节。** 例如「AI 一次只问我一个问题」，就比「提升提问效率」更容易画。
2. **把细节变成一个动作。** 话筒应该从谁手里递给谁？这一步决定读者能不能看出反向采访。
3. **让表情接住动作。** 人刚想开口就被采访，眼神和后仰比多放几个图标更有用。
4. **给方卡重新选镜头。** 横图可以从左到右展开，方卡可以把脸和话筒安排在对角线上。
5. **缩小检查。** 看 300 像素宽的横图和 120 像素见方的转发卡。关键动作被裁掉，就只重画有问题的那一张。

想了解具体规则，可以看 [Skill 主文件](maxiaobang-wechat-cover/SKILL.md)、[按描述创作](maxiaobang-wechat-cover/references/brief.md) 和 [构图案例](maxiaobang-wechat-cover/references/creative.md)。

## 可选的本地导出工具

日常对话创作可以直接用上面的指令。需要批量整理成图、保留提示词和检查尺寸时，仓库附带两个本地脚本，使用 Node.js 18.3 或更高版本和 FFmpeg，无需安装 npm 包。

| 工具 | 用途 |
| --- | --- |
| [export-pair.mjs](maxiaobang-wechat-cover/scripts/export-pair.mjs) | 接收分别绘制的横图和方图，导出两张 PNG、缩略图和记录 |
| [export-cover.mjs](maxiaobang-wechat-cover/scripts/export-cover.mjs) | 导出单张封面，支持指定尺寸 |

下面的命令在仓库根目录执行。先把两张原图和两份提示词放到同一目录，并按实际画面修改图片描述。

```sh
node maxiaobang-wechat-cover/scripts/export-pair.mjs --wide wide.png --square square.png --wide-prompt wide.txt --square-prompt square.txt --wide-alt "橙色机器人低头写答案，青蓝机器人瞟向同桌" --square-alt "青蓝机器人从右上方看向左下角的笔尖" --article "同一份资料，两个 AI 谁答得更好？" --focus "黄笔已经落纸，红笔还悬着" --out covers/duel-v1
```

脚本处理已有图片，不调用绘图模型。导出后可以在 `wide/` 和 `square/` 里分别找到成图、预览、提示词和记录。`pair.json` 保存两张图的关联信息。更多参数和目录示例见 [导出说明](maxiaobang-wechat-cover/references/export.md)。

<a id="faq"></a>

## 常见问题

**微信文章链接打不开怎么办？**

直接粘贴正文或上传文稿。长文可以先给标题、核心段落和结论。只有标题时，告诉助手「按标题自由设计」即可。

**可以自己指定风格、加文字吗？**

可以。说清你想保留的文字、画面位置、颜色或参考图。默认两张图都无字。加了字之后，发布前请逐字核对。

**生成结果太普通，怎么让它重做？**

试试说「保留第一个方案里的主角，换一个动作。让读者看得出它为什么着急。只改方卡，横图不动」。如果选题本身不对，可以要求回到原稿，另找一个具体情节。

**需要 API Key 吗？**

本仓库的本地导出脚本不需要密钥。生成图片所用的模型、账户、费用和额度取决于你正在使用的 AI 助手。仓库没有附带账号、密钥或生图额度。

**上传文章和参考图前，需要注意什么？**

请先去掉个人信息、未公开的客户资料和密钥，只使用有权处理的素材。交给在线助手的内容如何处理，取决于你使用的服务。导出记录可能含文件名和提示词，对外分享前请先检查。

## 反馈与许可

欢迎在 [Issues](https://github.com/maxiaobang7/Maxiaobang-WeChat-Cover/issues) 分享建议。附上去除隐私后的文章片段、希望画出的动作和实际缩略图，会更容易定位问题。

Skill 指令、脚本和文档采用 [MIT 许可证](LICENSE)。仓库中的 AI 生成示例缩略图用于说明构图效果。本仓库不包含高清案例原图、完整案例提示词库或离线图库。

由 [马小帮](https://github.com/maxiaobang7) 维护。
