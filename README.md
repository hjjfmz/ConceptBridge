![知桥 ConceptBridge · 理解，始于更清晰的疑问。](docs/images/bridge.png)

<p align="center">
  <a href="https://github.com/hjjfmz/ConceptBridge/releases/download/v4.0.0/ConceptBridge-v4.0.0.html"><strong>离线体验</strong></a> ·
  <a href="#安装到-dsh">安装插件</a> ·
  <a href="https://github.com/hjjfmz/ConceptBridge/releases">版本更新</a> ·
  <a href="https://github.com/hjjfmz/ConceptBridge/issues">反馈建议</a>
</p>

# 查一个词，又冒出三个新词

这是否是你初读不熟悉领域论文的情况：出发点只是想读懂论文里的一句话。然而十分钟后，浏览器里多了七个标签页，论文还停在原来那一行。

**知桥（ConceptBridge）** 是一款帮助你初读论文的 DeepSeek Harness（DSH）插件。贴一句原文，理清作者的思路；遇到陌生概念，用交互图解看它怎么起作用；还说不清哪里卡住了？点 **「没懂？」**，从两个具体问题里选一个，沿着刚才的例子接着问。

## 模型能偷看下一个词吗？

读到「掩码注意力」，你可能见过这样的说法——因果掩码会挡住未来的词。可训练时，整句话明明都交给模型了。**到底挡住了什么？**

<p align="center">
  <img src="docs/images/attention.gif" width="680" alt="掩码注意力样卡演示。切换当前词，观察可见范围，再点「没懂？」追问「横轴和纵轴？」并对照第二行与第三行。">
</p>

点 **「没懂？」→「横轴和纵轴？」**，把行和列对调试试。

- **第 3 行第 2 列**亮着。读到「很」，能看到前面的「天气」。
- **第 2 行第 3 列**却是灰的。读到「天气」，下一个词「很」正是要预测的答案。

这就是**因果掩码**的作用。训练时，模型可以同时处理整句话，但每个位置只能看到自己和前面的词。

> **跟着动图试一次**　下载[离线体验版](https://github.com/hjjfmz/ConceptBridge/releases/download/v4.0.0/ConceptBridge-v4.0.0.html)，用浏览器打开，选「概念图解」里的第 13 张样卡。中英文例句、17 张图解和预设追问都能离线体验。要输入自己的问题，请安装插件。

## 安装到 DSH

1. 打开 DeepSeek Harness，进入 **插件 → 添加插件 → 安装第三方插件**。
2. 把下面的地址粘贴到 **包名或地址**，安装并启用知桥。

   ```text
   https://github.com/hjjfmz/ConceptBridge/releases/download/v4.0.0/ConceptBridge-v4.0.0.tgz
   ```

3. 完全退出并重新打开 DSH。在会话中选好模型，点击输入区旁的 **进入知桥**。

<details>
<summary>地址安装失败，或仍看到旧版首页？</summary>

下载我们最新的 [v4.0.0 安装包](https://github.com/hjjfmz/ConceptBridge/releases/download/v4.0.0/ConceptBridge-v4.0.0.tgz)，保存到一个新文件夹，把文件的完整路径填进「包名或地址」，无需解压。安装后重启 DSH。新版首页有一座淡蓝色的桥，点右上角 ⓘ 可以查看版本号。

</details>

## 读到哪里，就从哪里问

<p align="center">
  <img src="docs/images/entry.png" width="560" alt="知桥输入窗口，顶部可以切换原句、概念和问题。">
</p>

| 卡在哪里 | 入口 | 可以这样试 |
| --- | --- | --- |
| 整句读不通 | **原句** | 直接粘贴整句，点「读懂原句」，无需提前选词。 |
| 术语很陌生 | **概念** | 输入「共同演化」，先看看两个物种怎样相互影响。 |
| 想知道原因 | **问题** | 直接问「扩散模型为什么要分很多步去噪？」 |

### 一句话里，哪个词改变了结论？

> Although the model performed well on familiar data, its accuracy dropped on new datasets, **especially when few labels were available**.

读到这里，你可能会想，**只有标注少的时候，准确率才会下降吗？**

<p align="center">
  <img src="docs/images/sentence.png" width="680" alt="点选 especially 引出的片段，知桥说明标注少时下降尤其明显，其他情况下也可能下降。">
</p>

这里的 *especially* 是「尤其」。作者说的是标注少时下降更明显。把它读成「只有」，就给结论多加了一个原文没有的条件。

### 如果第一遍还没懂

点开 **「没懂？」**，如果两个建议都没问到点上，就在下方写自己的问题。知桥会参考你正在看的片段或图中状态，按追问调整讲解的深浅。比如，刚看完扩散模型的图解，你可以往两个方向问。

- 想听个例子，就问「先别用公式，拿画一座山举例行吗？」
- 想比较两种方法，可以问「跟一步生成相比，多步去噪的优势和代价是什么？」

点 **「返回上一步」**，还能回到刚才选中的位置。

<details>
<summary>模型、费用与隐私</summary>

知桥使用 DSH 当前会话选中的模型。输入的内容会发送给该模型，追问时还会附带相关原文、上次讲解和所选片段或图中状态。一次讲解可能需要多次模型调用，费用取决于你的模型服务。请勿提交未经授权的未公开材料。

插件不自动保存概念卡，也不会把讲解插入工作区聊天记录。模型服务如何处理数据，取决于你使用的服务及其设置。图解用于建立初步直觉，关键结论请回到论文核对。

</details>

## 接下来想改进什么

我最想收集两类例子。

- **图画出来了，关系却没看明白。** 比如讲共同演化，图里画了两种生物，却没画清它们怎样影响彼此的演化。
- **点了「没懂？」，两个选项都没问到点上。** 比如你想知道方法在什么条件下会失效，两个选项却都在问术语的定义。

如果你也遇到过，欢迎[在 Issues 里留个例子](https://github.com/hjjfmz/ConceptBridge/issues/new)。写下你问了什么、读完解释后还有哪一步没想通，就能帮我改进图解和追问。涉及未公开内容时，换成自己编的例句也可以。

在 [Releases](https://github.com/hjjfmz/ConceptBridge/releases) 查看后续版本，或在仓库右上角选择 **Watch → Custom → Releases** 订阅更新。
