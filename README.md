<a id="top"></a>
<a id="maxiaobang-wechat-cover"></a>

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/header-mobile.webp">
    <img src="docs/header.webp" width="100%" alt="马小帮公众号封面 Skill · Maxiaobang WeChat Cover。左边是土豆姐文章的原刊头图，右边是用 Skill 另画的方形转发卡。">
  </picture>
</p>

<div align="center">

**贴一篇文章，或用一句话描述画面。**<br>横图和方卡各画一张，微信后台只上传一张。

[实发封面](#published) · [12 组演示](#showcase) · [微信怎么裁](#upload) · [安装](#install) · [用法](#try) · [答疑](#faq)

</div>

**Maxiaobang WeChat Cover** 是我根据「马小帮」公众号的封面创作经验整理的 AI Skill。它会从文章里挑一个适合画出来的细节，再为横图和方卡分别构图。

比如上面这篇[「土豆姐」AI 提示词](https://mp.weixin.qq.com/s/2p142gCf0t7R5kLyBOkiEg)，正文有 8 段提示词，封面只用了第一段里的一句话。

> 先别急着给攻略，像采访一样问我三个最影响安排的问题。

平时是人问 AI，这回轮到 AI 把话筒递过来了。横图里，女孩在左，气泡在右。如果只裁中间，剩下的主角就成了话筒。**方卡换了个镜头**，气泡从右上角探出来，女孩抬头，两张脸和那支话筒都在。

<a id="published"></a>

## 马小帮公众号 · 13 张实发封面

这些是我在公众号用过的头图，也是这套 Skill 的灵感来源。比如写图片压缩，我让一把夹子挤出了鹦鹉照片里的像素。写电脑追剧，就让看得入迷的白猫从屏幕里探出头。

<p align="center">
  <img src="docs/history/squoosh.webp" width="49%" alt="Squoosh 图片压缩，巨夹压紧鹦鹉照片，彩色像素从左边挤出来" title="Squoosh 图片压缩"> <img src="docs/history/drama-cat.webp" width="49%" alt="在电脑上看短剧，白猫趴在显示器边缘，背后还播着古装剧" title="在电脑上看短剧"><br>
  <img src="docs/history/audio-pingpong.webp" width="49%" alt="AI 听声辨球，机器人耳边的声波一路连到乒乓球的击球点" title="AI 听声辨球"> <img src="docs/history/slides.webp" width="49%" alt="把文稿做成 PPT，散开的文稿卷成一张带有可编辑形状的幻灯片" title="把文稿做成 PPT"><br>
  <img src="docs/history/desk-break.webp" width="49%" alt="久坐后动一动，穿红鞋的人一步跨出电脑键盘" title="久坐后动一动"> <img src="docs/history/storage.webp" width="49%" alt="硬盘空间清理，黄色机械爪提起一团红色文件夹，绿色文件夹仍在原处" title="硬盘空间清理"><br>
  <img src="docs/history/web-styles.webp" width="49%" alt="给网页换风格，荧光黄光标掀起灰白网页，翻出蓝色的另一面" title="给网页换风格"> <img src="docs/history/model-dock.webp" width="49%" alt="一个入口接入多个模型，三块彩色模块一起按进同一个插槽" title="一个入口接入多个模型"><br>
  <img src="docs/history/shopping.webp" width="49%" alt="双十一选购，屏幕上亮起的小包裹被拉到怀里变成大纸箱" title="双十一选购"> <img src="docs/history/video-save.webp" width="49%" alt="把视频保存到本地，手把胶片从播放器拉进文件夹" title="把视频保存到本地">
</p>

### 保留实发头图，补画一张方卡

以下两组和首屏一样，**左边是公众号实发头图，右边是后来用 Skill 补画的方卡**。

**元宝搜索**　零散的网页穿过圆环，变成一张答案卡。方卡让纸张从左下方涌进来。

<p align="center">
  <img src="docs/history/search.webp" width="100%" alt="左图是一叠灰色网页从左向右穿过绿环，汇成一张图文卡。右图改为从左下方穿向右上方。">
</p>

**医保找药**　把绕路找药的麻烦画成一座迷宫。方卡换到手的后方，药店依然在路的尽头。

<p align="center">
  <img src="docs/history/pharmacy.webp" width="100%" alt="左图是红白胶囊冲开路网，远处的药店亮着灯。右图从手后方看胶囊开出通往右上角药店的路。">
</p>

[安装 Skill](#install) 后，上传手头的横图，把这段话发给助手就能试。

```text
请用 $maxiaobang-wechat-cover 保留这张头图，只补一张 900×900 转发卡。
保留角色、配色和关键动作，重新安排远近和位置。请再给一张 120×120 小图检查效果。
```

<a id="upload"></a>

## 微信后台只传一张，怎么保留两种构图？

**v2.5.0 新增微信上传图。** 让助手根据文章做封面，照常拿到横图和方卡。打开微信的「编辑封面」，只上传第三个文件 **wechat-upload-2680x800.jpg**。这张图由脚本在本地拼好，左边是横图，右边是方卡。

<p align="center"><img src="docs/wechat-crop.webp" width="100%" alt="选择 1:1 拖到最右，选择 2.35:1 拖到最左，两个框都保持满高。"></p>

1. 点 **1:1（公众号列表和转发卡片）**，把方框拖到最右。
2. 点 **2.35:1（看一看）**，把横框拖到最左。
3. 两个框都贴住图片的上下边缘。检查右侧两处预览，别把隔壁的画面裁进来。

已经有两张图？把它们一起发给装好新版 Skill 的助手，说「**保留原图，帮我拼一张微信上传图。**」无需重新生图。旧版用户可以让助手从本仓库更新 Skill，重开对话后使用。

<a id="install"></a>

## 安装到 Codex

复制下面两行发给 Codex，安装后就可以在对话里使用。

```text
请用 $skill-installer 安装下面这个 Skill，完成后检查能否找到 maxiaobang-wechat-cover。
https://github.com/maxiaobang7/Maxiaobang-WeChat-Cover/tree/main/maxiaobang-wechat-cover
```

<details>
<summary><strong>也可以下载 ZIP 手动安装</strong> · Windows / macOS / Linux</summary>

1. [下载仓库 ZIP](https://github.com/maxiaobang7/Maxiaobang-WeChat-Cover/archive/refs/heads/main.zip) 并解压。
2. 打开解压后的目录，找到里面的 `maxiaobang-wechat-cover` 文件夹。它里面应当直接放着 `SKILL.md`、`agents`、`assets`、`references` 和 `scripts`。
3. 把这一整个文件夹复制到下面的一个位置。只复制 `SKILL.md` 会丢失案例和导出工具。如果已经有同名版本，先备份。

| 使用范围 | 放置位置 |
| --- | --- |
| Windows 当前用户 | `%USERPROFILE%\.agents\skills\maxiaobang-wechat-cover\` |
| macOS 或 Linux 当前用户 | `~/.agents/skills/maxiaobang-wechat-cover/` |
| 只在当前项目使用 | `项目目录/.agents/skills/maxiaobang-wechat-cover/` |

打开新会话，输入 `$maxiaobang-wechat-cover` 试试。如果列表里没出现，重启 Codex，再检查是不是多套了一层解压目录。更多安装位置见 [Codex Skills 文档](https://developers.openai.com/codex/skills/)。

</details>

### 第一次试用

下面这段可以直接发。最后两行换成你的正文、可读取的文章链接或附件也行。

```text
请用 $maxiaobang-wechat-cover 根据下面的文章做公众号封面。
选出最值得画的一个细节，直接生成横版头图和方形转发卡，两张都不要字。

地铁里录下的一段对话，车厢的轰隆声几乎盖住了说话声。
把原录音和分离人声后的版本放在一起听，留意那声很轻的笑还在不在。
```

[看看第 02 组](#case-02)，一把钳子就把地铁从录音里夹走了。

> [!NOTE]
> 出图需要 AI 助手支持图片生成。只有文字模型时，可以先让它写两条独立的绘图提示词。自动拼接需助手能执行本地图片处理，配套脚本使用 Node.js 18.3+ 和 FFmpeg。

<a id="showcase"></a>

## 12 组横图与方卡演示

下面是为演示 Skill 制作的 12 组新图。每组左边是 **900 × 383 头图**，右边是 **900 × 900 转发卡**，保留两张独立 PNG，另附一张无缝拼接的上传 JPG。这里并排展示缩略图，方便比较。

[01 电视](#case-01) · [02 降噪](#case-02) · [03 听球](#case-03) · [04 绘本](#case-04)<br>
[05 菜谱](#case-05) · [06 视频](#case-06) · [07 采访](#case-07) · [08 PPT](#case-08)<br>
[09 备份](#case-09) · [10 编曲](#case-10) · [11 聊天](#case-11) · [12 对比](#case-12)

<a id="case-01"></a>

`01` **电视一开机，常用应用去哪了？**

<p align="center">
  <img src="docs/gallery/tv.webp" width="100%" alt="橙色毛团被从电视上揭起，应用露出来。转发卡拉近到手指和仍然黏着的吸盘。">
</p>

把满屏推荐画成一只毛团。都被拎起来了，吸盘还紧紧扒着屏幕。

<a id="case-02"></a>

`02` **地铁里录的对话，怎么去掉轰隆声？**

<p align="center">
  <img src="docs/gallery/noise.webp" width="100%" alt="黄钳从波形里夹起列车，青色波形连到麦克风。方卡里车头和话筒分居斜对角。">
</p>

把噪音画成一整列地铁，钳子夹走它，留下连着话筒的人声。

<a id="case-03"></a>

`03` **只听一段录音，能猜出在打什么球吗？**

<p align="center">
  <img src="docs/gallery/audio.webp" width="100%" alt="耳机与红球拍之间的声波变成橙色乒乓球。方卡把机械耳和击球点放在左上和右下。">
</p>

沿着声波看过去，它在碰到球拍的那一刻变成了乒乓球。

<a id="case-04"></a>

`04` **点一下绘本，谁在找早餐？**

<p align="center">
  <img src="docs/gallery/dino.webp" width="100%" alt="手指按下绘本的点读键，小恐龙抬头找顶着的煎蛋。方卡保留向上看的眼睛和右下角的按钮。">
</p>

小恐龙快把书翻遍了。顺着它的眼神看，煎蛋就在头顶。

<p align="right"><a href="#showcase">返回目录 ↑</a>　·　<a href="#install">安装 Skill</a></p>

---

<a id="case-05"></a>

`05` **菜谱里的「少许」到底是多少？**

<p align="center">
  <img src="docs/gallery/cook.webp" width="100%" alt="厨师眯眼刮平一勺盐。方卡从勺子前方看过去，筷子和视线都落在盐粒上。">
</p>

厨师眯起一只眼，拿筷子贴着勺沿刮盐。那股认真劲儿就是笑点。

<a id="case-06"></a>

`06` **给自己的视频留一份本地备份**

<p align="center">
  <img src="docs/gallery/video.webp" width="100%" alt="横图中冲浪者从左侧屏幕冲向右侧文件夹。方卡让冲浪者迎面滑向近处的文件夹。">
</p>

冲浪者滑出显示器，脚下的海浪卷成胶片，正好滑进文件夹。

<a id="case-07"></a>

`07` **反向采访，换 AI 来提问**

<p align="center">
  <img src="docs/gallery/interview.webp" width="100%" alt="橙帽男子被对话气泡里弹出的红话筒吓了一跳。方卡由右下向左上递出话筒。">
</p>

同样是开头那篇「土豆姐」。这次用弹簧把话筒送到嘴边，人还没想好怎么答，身体已经往后仰了。

<a id="case-08"></a>

`08` **一页 PPT，能只改一个元素吗？**

<p align="center">
  <img src="docs/gallery/slides.webp" width="100%" alt="带选框的红色火箭被光标拖起，行星留在原位。方卡保留火箭、光标和原处的空位。">
</p>

光标挪走了火箭，原来的位置留着凹槽，旁边的行星纹丝不动。

<p align="right"><a href="#showcase">返回目录 ↑</a>　·　<a href="#install">安装 Skill</a></p>

---

<a id="case-09"></a>

`09` **卸载软件前，先把作品备份好**

<p align="center">
  <img src="docs/gallery/backup.webp" width="100%" alt="画框里的小虎把自画像副本推入保险箱。方卡把虎脸、爪子和小画像拉到近处。">
</p>

画框里留着原作，保险箱里多了一份副本。看那顶蓝帽子，再看吐出来的小舌头，两张虎脸对上了。

<a id="case-10"></a>

`10` **音序表里的格子怎么变成鼓点？**

<p align="center">
  <img src="docs/gallery/music.webp" width="100%" alt="黄色音频块从音序表移到军鼓，接触处泛起震纹。方卡从上往下看见空格和敲击点。">
</p>

光标拖出一格，往鼓面上一敲。左边的空位和右边的震纹连起了这一下。

<a id="case-11"></a>

`11` **对方只回了一颗心，什么意思？**

<p align="center">
  <img src="docs/gallery/shiba.webp" width="100%" alt="黑柴隔着放大镜研究一颗红心。方卡里，镜片放大的眼睛看向左下方的消息。">
</p>

消息只有一个表情，狗头军师却连放大镜都用上了。

<a id="case-12"></a>

`12` **同一份资料，两个 AI 谁答得更好？**

<p align="center">
  <img src="docs/gallery/duel.webp" width="100%" alt="橙色机器人埋头写，青蓝机器人偷瞄。方卡把写字的同桌移到左下，偷看的眼睛留在右上。">
</p>

黄铅笔写得飞快，红铅笔还悬着。换成方卡，视线从右上角一路落到同桌的笔尖。

<a id="try"></a>

## 更多可以直接复制的指令

**只说一句想画什么**

```text
用 $maxiaobang-wechat-cover 做一组公众号封面。小朋友按下绘本里的喇叭键，
一只小恐龙探出头找早餐。它使劲往上看，一枚煎蛋正趴在它脑袋上。
```

**文章和构图要求一起给**

```text
用 $maxiaobang-wechat-cover 读我附上的 PPT 教程，做一组头图和方卡。
画鼠标拖起一枚红色火箭，原位留下同形的凹槽，旁边的行星保持不动。
画面要让人看懂只移动了一个元素，别画成火箭发射。
```

**还没想好，先看三个创意**

```text
请用 $maxiaobang-wechat-cover 读附件，给我三个不同的封面创意。
每个创意说清楚来自正文哪一句、第一眼能看到什么、方卡怎么安排。
我选好之前先别画图。
```

**已经有图，只改一处**

```text
用 $maxiaobang-wechat-cover 只改方卡。保留主角、配色和动作，
把镜头拉近，让眼睛和笔尖都留在画面内。横图保持原样。
```

<a id="faq"></a>

## 常见问题

<details>
<summary><strong>只有一句话、一个标题，或微信文章打不开，也能用吗？</strong></summary>

可以。给一个标题并说「按标题自由设计」，或者直接描述画面。希望紧扣原文时，粘贴正文或上传文稿即可。长文可以先给标题、关键段落和结论。

</details>

<details>
<summary><strong>每次都必须用示例里的画风吗？能加文字吗？</strong></summary>

默认无字，不固定画风。你可以指定水彩、平面插画、写实摄影等风格，上传参考图，或者明确要求只画一张。需要文字时，说明文案、位置和留白方向，生成后记得逐字核对。

</details>

<details>
<summary><strong>怎样判断一张方卡有没有画好？</strong></summary>

把它缩到 120 × 120，看看谁在做什么、动作落在哪里。比如第 12 组，右上角那双眼睛要看向左下角的笔尖。只看见两个机器人，就还少了「偷瞄」的意思。

</details>

<details>
<summary><strong>需要 API Key 吗？可以只拿提示词吗？</strong></summary>

本地导出脚本不需要密钥。绘图模型、费用和可用次数取决于你使用的 AI 助手。只需要提示词时，直接告诉它「横图和方卡各给一条能独立使用的提示词，先不要出图」。

</details>

<details>
<summary><strong>如何导出原图、成图、提示词和预览？</strong></summary>

用下面的脚本可以整理成图、保留提示词和检查尺寸。运行时需要 Node.js 18.3 或更高版本和 FFmpeg，无需安装 npm 包。

| 工具 | 用途 |
| --- | --- |
| [export-pair.mjs](maxiaobang-wechat-cover/scripts/export-pair.mjs) | 接收分别绘制的横图和方图，导出两张 PNG、微信上传 JPG、缩略图和记录 |
| [export-upload.mjs](maxiaobang-wechat-cover/scripts/export-upload.mjs) | 已有横图与方卡时直接合成 2680×800 JPG |
| [export-cover.mjs](maxiaobang-wechat-cover/scripts/export-cover.mjs) | 导出单张封面，支持指定尺寸 |

下面的命令在仓库根目录执行。先把两张原图和两份提示词放到同一目录，并按实际画面修改图片描述。

```sh
node maxiaobang-wechat-cover/scripts/export-pair.mjs --wide wide.png --square square.png --wide-prompt wide.txt --square-prompt square.txt --wide-alt "橙色机器人低头写答案，青蓝机器人瞟向同桌" --square-alt "青蓝机器人从右上方看向左下角的笔尖" --article "同一份资料，两个 AI 谁答得更好？" --focus "黄笔已经落纸，红笔还悬着" --out covers/duel-v1
```

脚本处理已有图片，不调用绘图模型。导出后可以在 `wide/` 和 `square/` 里分别找到成图、预览、提示词和记录。`pair.json` 保存图片的关联信息和上传图的裁剪坐标。只需要两张 PNG 时加 `--no-upload`。更多参数和目录示例见 [导出说明](maxiaobang-wechat-cover/references/export.md)。

</details>

<details>
<summary><strong>使用自己的稿件和参考图要注意什么？</strong></summary>

上传前请移除个人信息、客户资料和密钥，只使用有权处理的素材。在线助手如何处理上传内容取决于你使用的服务。分享导出记录前，记得检查其中的文件名和提示词。

</details>

## 项目资料与许可

[Skill 主文件](maxiaobang-wechat-cover/SKILL.md) · [按描述创作](maxiaobang-wechat-cover/references/brief.md) · [构图方法](maxiaobang-wechat-cover/references/creative.md) · [导出说明](maxiaobang-wechat-cover/references/export.md) · [提交反馈](https://github.com/maxiaobang7/Maxiaobang-WeChat-Cover/issues)

Skill 指令、脚本和文档采用 [MIT 许可证](LICENSE)。历史封面和演示图以缩略图展示，供对照构图。画面中的夸张情节仅用于表达选题。仓库不含高清原图、完整案例提示词库和离线图库。

<p align="center">由 <a href="https://github.com/maxiaobang7">马小帮</a> 维护　·　<a href="#top">回到顶部 ↑</a></p>
