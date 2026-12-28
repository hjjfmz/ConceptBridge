window.__ModuleLoader__.load({id:'dsh-conceptbridge',factory:(require)=>{const module={exports:{}};const exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.jsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(client_exports);
var import_react7 = __toESM(require("react"), 1);

// src/Entry.jsx
var import_react = __toESM(require("react"), 1);

// composition.js
var fail = () => {
  throw Error("图解结构不完整，请重新生成。");
};
function list(value, max, min = 0) {
  if (!Array.isArray(value) || value.length < min || value.length > max) fail();
  return value;
}
function word(x, max = 16) {
  if (typeof x !== "string" || !x.trim() || x.trim().length > max) fail();
  return x.trim();
}
function index(x, max) {
  if (!Number.isInteger(x) || x < 0 || x > max) fail();
  return x;
}
var point = (n) => ({ x: index(n.x, 4), y: index(n.y, 3) });
function distinct(nodes) {
  if (new Set(nodes.map((n) => n.x + "," + n.y)).size !== nodes.length) fail();
}
function composition(f) {
  const meta = { scene: f.scene, title: word(f.title || "图解", 28), caption: f.caption ? word(f.caption, 200) : "" };
  if (f.scene === "visibility") {
    const items = list(f.items, 10, 2).map((x) => word(x, 10));
    const rule = f.rule;
    if (!["causal", "window", "custom", "all"].includes(rule)) fail();
    const diagram = { ...meta, items, rule, current: index(f.current ?? Math.floor((items.length - 1) / 2), items.length - 1) };
    if (rule === "window") diagram.radius = index(f.radius, items.length - 1);
    if (rule === "custom") {
      diagram.rows = list(f.rows, items.length, items.length).map((row) => {
        if (typeof row !== "string" || row.length !== items.length || /[^01]/.test(row)) fail();
        return row;
      });
    }
    return diagram;
  }
  if (f.scene !== "canvas") fail();
  const nodes = list(f.nodes, 16, 1).map((n) => ({
    ...point(n),
    id: word(n.id, 16),
    label: word(n.label, 16),
    shape: ["box", "circle", "diamond", "dot"].includes(n.shape) ? n.shape : "box",
    tone: ["blue", "violet", "amber", "slate"].includes(n.tone) ? n.tone : "blue",
    ...n.note ? { note: word(n.note, 100) } : {}
  }));
  const ids = new Set(nodes.map((n) => n.id));
  if (ids.size !== nodes.length) fail();
  distinct(nodes);
  const ref = (x) => ids.has(x) ? x : fail();
  const edges = list(f.edges ?? [], 28).map((e) => {
    if (e.from === e.to) fail();
    return {
      from: ref(e.from),
      to: ref(e.to),
      label: e.label ? word(e.label, 10) : "",
      line: ["link", "dashed", "both"].includes(e.line) ? e.line : "arrow"
    };
  });
  const states = list(f.states ?? [], 8).map((s) => {
    const move = list(s.move ?? [], nodes.length).map((m) => ({ id: ref(m.id), ...point(m) }));
    if (new Set(move.map((m) => m.id)).size !== move.length) fail();
    const active = list(s.active ?? [], nodes.length).map(ref);
    const hidden = list(s.hidden ?? [], nodes.length).map(ref);
    if (active.some((id) => hidden.includes(id))) fail();
    const shown = nodes.filter((n) => !hidden.includes(n.id));
    if (!shown.length) fail();
    distinct(shown.map((n) => move.find((m) => m.id === n.id) || n));
    return { name: word(s.name, 16), active, hidden, move, note: s.note ? word(s.note, 150) : "" };
  });
  return { ...meta, nodes, edges, states };
}
function visibility(f, i) {
  return f.items.map((_, j) => Number(f.rule === "custom" ? f.rows[i][j] === "1" : f.rule === "all" || j <= i && (f.rule !== "window" || j >= i - f.radius)));
}
var causalFigure = composition({
  scene: "visibility",
  rule: "causal",
  current: 2,
  title: "读到这里，能看到哪些词？",
  items: ["今天", "天气", "很", "好", "适合", "散步"],
  caption: "训练时可以把整句放进去。掩码挡住右边的词，让模型只能根据已读到的内容预测下一个词。"
});
var causalBrief = "以自回归生成中的因果掩码为例，每个位置可以关注自己和前面的位置，不能偷看后面的词。";
function diffusionFigure(card, question = "") {
  const name2 = [card.zh, card.en, question].join(" ");
  const text = name2 + " " + card.brief + " " + card.back;
  if (!/扩散模型|diffusion model|去噪生成|多步去噪|multi.step denois/i.test(text) || /蛋白|分子|物理扩散|气体|热传导|机器人|动作规划|语音|音频|时间序列|图扩散|graph diffusion/i.test(text)) return;
  if (/一步|单步|one.step|single.step/i.test(name2) && /多步|分步|multi.step/i.test(name2))
    return { scene: "sampling", title: "一次生成与逐步更新", a: "一步生成", b: "多步生成", caption: "两行使用同一张示意图，比较更新次数。实际画质取决于模型和训练方式。" };
  if (!/图像|图画|图片|画面|像素|image|文生图|生成图|绘画/i.test(text) && !/为什么.*扩散模型|扩散模型.*(优势|好处|用途)|why.*diffusion model/i.test(name2)) return;
  return {
    scene: "denoise",
    title: "从噪声到图像，每一步改变什么？",
    a: "随机噪声",
    b: "生成图像",
    caption: "以图像生成为例。拖动滑块，看画面怎样逐渐成形。图中用预设景物演示中间状态。"
  };
}
function presentation(card, reading = card.history?.[0]) {
  const reply = reading?.explanation;
  const v = reply?.visual ? { ...card, points: void 0, doubts: void 0, analogy: "", limit: "", question: "", answer: "", why: "", partial: false, ...reply.visual, back: reply.back } : card;
  if (!v.frames?.length) {
    const frame = diffusionFigure(v, reading?.question || reading?.sentence);
    if (frame) return { ...v, frames: [frame], partial: false };
  }
  const name2 = v.zh + " " + v.en;
  const causal = /因果掩码|因果注意力|causal (?:self[- ])?attention/i.test(name2) || /掩码注意力|masked (?:self[- ])?attention/i.test(name2) && /未来|偷看|后续|后面|因果|自回归|future/i.test(v.brief);
  if (v.points?.length || !causal || /填充|padding|滑动窗口|局部注意力|双向注意力/i.test(name2 + v.brief)) return v;
  if (v.frames?.some((f) => f.scene === "visibility")) return v;
  return { ...v, brief: causalBrief, frames: [causalFigure], analogy: "", limit: "" };
}

// samples.js
var rows = [
  [
    "表位",
    "Epitope",
    "The model predicts [epitope] residues on the antigen surface.",
    "在这里，表位是抗原上被某个抗体识别并接触的那一小片区域。",
    ["door", "整栋楼", "门牌", "找一户人家时，先看门旁那块牌子。你只用了楼上的一小片信息。"],
    ["dock", "抗原", "抗体", "抗体的一端贴近抗原。虚线圈出的接触区就是这里要找的表位。"],
    "模型要标出抗原表面哪些残基可能被抗体接触。图里用深蓝色圆点表示这些位置。",
    "抗原像一栋楼，表位像抗体能认出的门牌。",
    "门牌是一整块，表位却可能由序列上相距很远、折叠后才靠近的残基组成。",
    "序列上第 12 位和第 86 位有可能属于同一个表位吗？",
    "有可能。",
    "序号描述的是链上的顺序。折叠后，两处可能出现在同一片接触面。"
  ],
  [
    "氨基酸残基",
    "Amino acid residue",
    "One [residue] is highlighted in the protein chain.",
    "氨基酸连成蛋白质后，链中每个氨基酸留下的那个单元就叫残基。",
    ["beads", "项链", "一颗珠子", "手指沿着项链滑动，停在其中一颗珠子上。"],
    ["residue", "蛋白质链", "一个残基", "沿着蛋白质链数，亮起的位置对应一个氨基酸单元。"],
    "图中标出的是链上的一个单元，未必是游离的氨基酸。",
    "一条项链由许多珠子串成，链上每颗珠子对应一个位置。",
    "串珠时珠子原样保留。氨基酸形成肽键时，参与连接的基团发生化学变化。",
    "一条由 50 个氨基酸单元组成的链有多少个残基？",
    "50 个。",
    "这里是在数链上的单元，连接两个单元的肽键要另外数。"
  ],
  [
    "蛋白质折叠",
    "Protein folding",
    "The sequence influences protein [folding].",
    "蛋白质折叠是链条在相互作用和环境影响下形成空间结构的过程。",
    ["rope", "展开的绳", "盘起的绳", "把绳子盘起来，两处隔得很远的绳结也能挨在一起。"],
    ["fold", "残基顺序", "空间结构", "顺序不变，链条弯转后，亮出的两个位置成了空间上的邻居。"],
    "作者说链上各个单元的排列顺序会影响它如何形成空间结构。",
    "绳上两个结的间距可以沿绳量，也可以直接量空间直线距离。",
    "蛋白质链会受到多种相互作用和环境的约束，不能任意盘绕。",
    "折叠以后，链上第 3 位会变成第 8 位吗？",
    "不会。",
    "改变的是空间位置，沿链编号的顺序没有改变。"
  ],
  [
    "结合口袋",
    "Binding pocket",
    "The ligand occupies a [binding pocket] in the protein.",
    "这里指蛋白质表面能容纳结合分子的一个凹陷区域。",
    ["earbud", "盒内凹槽", "小物件", "把耳机放回盒子，它落进专门的凹槽里。"],
    ["pocket", "结合口袋", "配体", "亮色的小分子位于蛋白质的凹陷处，周围的位置都可能与它接触。"],
    "这句话交代了配体所在的位置，没有给出结合强度。",
    "凹槽能帮助你想象一个小分子坐在哪里。",
    "真实分子会动，结合还受电荷和周围环境影响。形状合适只是线索。",
    "只凭两个轮廓很贴合，能断言结合很强吗？",
    "不能。",
    "轮廓没有告诉我们相互作用和环境带来的能量变化。"
  ],
  [
    "构象",
    "Conformation",
    "The protein adopts a different [conformation].",
    "同一个分子在连接关系不变时可以摆出不同的空间姿态，每种姿态都叫一种构象。",
    ["hinge", "手臂伸展", "手臂弯曲", "把手肘弯起来。骨头还是那些骨头，手的位置却变了。"],
    ["pose", "姿态甲", "姿态乙", "链条在某处转动，两端的距离随之改变，连接顺序仍然一样。"],
    "作者观察到蛋白质换了一种空间姿态。单凭这句无法推断序列发生了改变。",
    "伸手和屈肘对应同一条链的两种姿态。",
    "蛋白质有很多可动部位，也会受到周围分子的影响。",
    "看到两种构象，能直接认定有两种序列吗？",
    "不能。",
    "同一个序列也能呈现多种空间姿态。"
  ],
  [
    "结构域",
    "Protein domain",
    "The protein contains a DNA-binding [domain].",
    "结构域是蛋白质里形成相对独立三维结构的一部分，常承担某种功能。",
    ["tool", "整把工具", "夹持部分", "看一把钳子，负责夹住东西的是其中一块。"],
    ["highlight", "整个蛋白质", "结构域", "圈出的部分形成相对独立的结构，在这里参与结合 DNA。"],
    "句中说蛋白质里有一部分能与 DNA 结合。",
    "从整把工具中找出负责夹持的部分，有助于区分整体和局部。",
    "结构域可以彼此协作，边界也未必对应序列上连续的一段。",
    "有一个结合 DNA 的结构域，就能说整条链都接触 DNA 吗？",
    "不能。",
    "原句只把这项功能归给了其中一部分。"
  ],
  [
    "多序列比对",
    "Multiple sequence alignment",
    "We built a [multiple sequence alignment] of related proteins.",
    "把若干条相关序列排成多行，尽量让可能出自共同祖先同一位置的单元排在同一列。",
    ["match", "旧版文字", "新版文字", "把两版文字上下对照。多出来的一个字，可以在另一行留个空。"],
    ["sequence", "序列甲", "序列乙", "这里截取三行。留出空位后，亮色列中的单元就能直接比较。"],
    "作者把多条相关蛋白质序列排在一起，方便逐列比较。",
    "比较不同版本的文字时，用空位保持对应片段对齐。",
    "比对是对对应关系的推测。排在同一列，也不保证推测一定正确。",
    "比对中出现短横线，表示原蛋白里有一个特殊氨基酸吗？",
    "没有。",
    "短横线表示为了对齐而引入的空位。"
  ],
  [
    "序列保守性",
    "Sequence conservation",
    "This position shows high [sequence conservation] across species.",
    "比较不同物种的相关序列时，某个对应位置很少变化，就说它保守。",
    ["versions", "版本一", "版本二", "比较两个版本的句子，找到几次改写后仍然保留下来的字。"],
    ["conserve", "物种甲", "物种乙", "看同一列。若许多物种在这里都很相似，这个位置就比较保守。"],
    "比较范围内，这个对应位置的序列变化很少。结论针对选入比较的物种。",
    "像反复修改的文章里一直保留的字。",
    "样本的亲缘关系和选择范围都会影响结论，保守也不能独立证明某项功能。",
    "一个位置高度保守，能推出整条链都一样吗？",
    "不能。",
    "同一列很接近，其他列仍然可能有差异。"
  ],
  [
    "嵌入表示",
    "Embedding",
    "A protein [embedding] was computed for each sequence.",
    "这里指模型把一条蛋白质序列编码成一组数字，供后续计算使用。",
    ["shop", "一家店", "地图坐标", "用一对坐标记录一家店的位置，就可以计算它离另一家店有多远。"],
    ["map", "蛋白质序列", "向量", "模型把序列表示成数字。图上的点只画出两个方向，实际通常有很多维。"],
    "研究者为每条序列算出一组数字，后面可以用来比较或预测。",
    "从店名到坐标，原本难以直接计算的对象有了数字表示。",
    "向量的距离取决于训练任务。两个点靠近，未必意味着分子的真实空间位置靠近。",
    "两个嵌入向量靠得很近，说明两个蛋白在细胞里挨着吗？",
    "不能这样推断。",
    "这里比较的是表示空间里的相似性，细胞里的位置需要其他证据。"
  ],
  [
    "置信度",
    "Confidence score",
    "The predicted loop has a low [confidence score].",
    "这里的分数表示模型对这段预测结构有多大把握。",
    ["fog", "起点", "可能的终点", "雾里看一条路，越往远处，越难看准它通向哪里。"],
    ["path", "已知信息", "预测位置", "虚线表示存在不确定性。模型对这段环的位置把握较低。"],
    "阅读这段预测结构时要谨慎，尤其别把环的位置当作已经测准的坐标。",
    "雾里的路仍然存在，只是你看不清它的走向。",
    "不同模型定义分数的方式不同，数值不一定能直接读成正确率。",
    "低置信度是否证明这段环一定预测错了？",
    "不能证明。",
    "它提示预测有不确定性，真实误差还需要独立证据判断。"
  ],
  [
    "共同演化",
    "Co-evolution",
    "We study the [co-evolution] of researchers and AI assistants.",
    "双方持续改变彼此面对的条件，各自的下一步又会受到对方影响。",
    ["feedback", "行人", "小路", "人们常走的地方慢慢形成小路。小路一旦出现，又会吸引更多人沿着它走。", "踩出路径", "引导路线"],
    ["feedback", "研究者", "AI 助手", "研究者的反馈影响后续版本，更新后的助手又会改变研究者的工作方式。", "反馈推动改版", "改变工作方式"],
    "作者关心研究者和 AI 助手怎样在使用与更新中相互塑造。",
    "人走出路，路也影响人怎么走。沿着两个箭头看，就能找到双方各自的作用。",
    "工具通常需要开发者更新。这个类比没有说模型会在每次对话中自动学习。",
    "两者同一天发生变化，就能证明存在共同演化吗？",
    "不能。",
    "还要看是否存在持续的双向影响。"
  ],
  [
    "扩散模型",
    "Diffusion model",
    "A [diffusion model] generates images from random noise.",
    "训练时让模型学习如何去噪。生成时从随机噪声出发，逐步形成一张新图。",
    ["noise", "清晰照片", "随机噪声", "想象照片上逐渐铺满雪花点。拖动滑块，看看山的轮廓何时变得难以分辨。"],
    ["denoise", "随机噪声", "生成图像", "生成时，模型从随机噪声开始，分多步把杂乱的信号变成有结构的图像。"],
    "作者在说如何从噪声生成图像。这句话没有指定要复原哪一张照片。",
    "从模糊的色块开始作画，每一步都让画面多一点细节。",
    "示意图用预设图案演示变化。真实模型从数据中学习去噪，生成结果可以有很多种。",
    "相同提示下，每次生成的图一定相同吗？",
    "不一定。",
    "初始噪声或采样过程不同，结果可能不同。"
  ]
];
var samples = rows.map(([zh, en, line2, brief, f1, f2, back, analogy, limit, question, answer, why2], i) => {
  const focus = line2.match(/\[(.+?)\]/)[1];
  const original = { focus, sentence: line2.replace(/[\[\]]/g, ""), source: "教学例句 · 非论文引文" };
  return { id: "example" + i, zh, en, brief, frames: [f1, f2].map(([scene, a, b, caption, forward, reverse]) => ({ scene, a, b, caption, ...forward && { forward, reverse } })), back, analogy, limit, question, answer, why: why2, original, history: [original] };
});
function example(id, zh, en, brief, frames, back) {
  const original = { focus: zh, sentence: zh, source: "教学示例", mode: "概念" };
  return { id, zh, en, brief, frames: frames.map((f) => ["canvas", "visibility"].includes(f.scene) ? composition(f) : f), back, original, history: [original] };
}
samples.push(
  example(
    "causal",
    "掩码注意力机制",
    "Masked Attention",
    causalBrief,
    [causalFigure],
    "每个词暂按一个 token 展示。允许关注的位置中，模型还会分别计算注意力权重。"
  ),
  example("route", "专家路由", "Mixture-of-Experts Routing", "模型为每个输入挑选合适的子网络处理。切换输入，观察被选中的路径。", [{
    scene: "canvas",
    title: "同一个模型怎样分配任务？",
    nodes: [
      { id: "in", x: 0, y: 1, label: "输入", shape: "circle", note: "这里用一个词代表送入路由器的向量。" },
      { id: "r", x: 1, y: 1, label: "路由器", shape: "diamond", tone: "violet", note: "根据输入打分，选择参与计算的专家。" },
      ...["甲", "乙", "丙"].map((n, i) => ({ id: "e" + i, label: "专家" + n, x: 2, y: i })),
      { id: "out", x: 3, y: 1, label: "输出", tone: "amber", note: "选中的专家完成计算后，结果传给后续网络。" }
    ],
    edges: [{ from: "in", to: "r" }, ...[0, 1, 2].flatMap((i) => [{ from: "r", to: "e" + i }, { from: "e" + i, to: "out" }])],
    states: ["输入 A", "输入 B", "输入 C"].map((name2, i) => ({ name: name2, active: ["in", "r", "e" + i, "out"], note: name2 + " 在这一层选择了专家" + ["甲", "乙", "丙"][i] + "。点击路由器或专家查看连接。" })),
    caption: "图中每次只选一位专家，实际模型也可以同时选择多位。"
  }], "研究中常用这种分工来增加模型容量，同时控制每次计算的成本。"),
  example("queue", "先进先出", "FIFO", "排在队首的先离开，新来的排在队尾。", [{
    scene: "canvas",
    title: "谁会先离开？",
    nodes: ["甲", "乙", "丙", "丁"].map((s, i) => ({ id: s, x: i, y: 0, label: s, shape: "circle", tone: i === 0 ? "amber" : "blue" })),
    states: [
      { name: "排队", hidden: ["丁"], active: ["甲"], note: "甲最早到，排在队首。" },
      { name: "丁加入", active: ["丁"], note: "丁排在丙后面，不能越过已经在等的人。" },
      { name: "甲离开", hidden: ["甲"], active: ["乙"], move: ["乙", "丙", "丁"].map((id, x) => ({ id, x, y: 0 })), note: "甲离开后，乙来到队首。" }
    ],
    caption: "先到的人先走，后来的人只能在队尾等。"
  }], "队列从一端加入、从另一端取出，顺序就不会被打乱。"),
  example("window", "滑动窗口注意力", "Sliding Window Attention", "这里的每个位置只能看自己和前面最近的两个位置。", [{
    scene: "visibility",
    items: ["风", "吹", "过", "山", "和", "海"],
    rule: "window",
    radius: 2,
    current: 4,
    title: "窗口往右移，哪些词会离开？",
    caption: "选择第 5 行，开头的「风」和「吹」已经移出了窗口。"
  }], "可见范围由窗口宽度决定，距离太远的位置也会被挡住。")
);
var examples = [
  ["一片区域可以有多大？", "一块表位可以包含多个残基。把它理解为一片接触面，更容易看懂作者为何要预测多个位置。", "残基指什么？", "折叠后怎么靠近？", 1, 2],
  ["为什么叫残基？", "氨基酸连成链时发生化学变化，留在链中的部分因此有了这个名字。", "沿链位置和空间位置？", "什么是表位？", 2, 0],
  ["沿链距离和直线距离", "想想一根弯成 U 形的绳子。两端几乎碰到时，沿绳走一遍的路程仍和原来一样长。", "构象也会变化吗？", "链上单元是什么？", 4, 1],
  ["形状只是一个线索", "口袋和小分子都能动，电荷和周围环境也会影响结合。看着合适，不能由此判断结合有多强。", "口袋的姿态会变吗？", "抗体接触的表位是什么？", 4, 0],
  ["同一个分子也能换姿势", "想想手臂从伸展到弯曲。位置发生了变化，骨头之间的连接关系依然保留。", "折叠如何改变空间距离？", "怎么数残基？", 2, 1],
  ["怎么理解相对独立？", "一把钳子有负责夹持的部分，也要靠手柄传力。结构域可以各有分工，也能互相配合。", "折叠是什么意思？", "什么是残基？", 2, 1],
  ["短横线表示什么？", "对照两个版本的文字，某行少了一个字就暂时留空。空位帮助对齐后面的字，本身不代表氨基酸。", "对齐后怎么看保守性？", "每一格是什么？", 7, 1],
  ["先看比较了谁", "几个近亲物种本来就容易相似。换一组亲缘关系较远的物种，同一位置可能呈现不同结果。", "怎样把位置对齐？", "保守的是哪个单元？", 6, 1],
  ["两个点很近说明什么？", "取决于训练任务。模型可能把功能相近的序列放得很近，两个分子在细胞里却相隔很远。", "和真实空间位置的区别？", "输入序列由什么组成？", 2, 1],
  ["低分说明预测错了吗？", "像隔着雾看路，视线不好时也可能猜对方向。要判断真实偏差，还需要独立证据。", "预测的是哪种姿态？", "模型如何表示序列？", 4, 8],
  ["同时变化就够了吗？", "下雨时雨伞和雨靴的销量可能一起上涨。两者都受天气影响，却未必相互影响。", "怎样看出双向影响？", "为什么不算共同演化？", "both", "rain"],
  ["每次结果都一样吗？", "相同的提示词搭配不同的初始噪声，也可能生成不同的构图。这里的固定图案只展示变化过程。", "为什么训练要加噪？", "生成时怎么去噪？", "noise", "denoise"],
  ["为什么要遮住后文？", "训练时整句都在。让「很」预测下一个词，如果能直接读到「好」，模型就有机会照抄答案。", "横轴和纵轴？", "Query 和 Key？", "axis", "qk"],
  ["计算量省在哪里？", "假设有八位专家，每个词只交给两位处理，另外六位就不用为这个词做同样的计算。", "输入向量是什么？", "只能选一个专家吗？", 8, "top"],
  ["排队和处理速度", "先到的人先被叫号。若有多个柜台，先被叫到的人却不一定先办完。", "新成员站在哪？", "谁先离开？", "in", "out"],
  ["窗口的左边界", "这里每次只保留三个位置。读到「和」时，即使「风」在前文里，也已经离当前词太远了。", "和普通因果掩码有何区别？", "矩阵怎么读？", 12, "axis"]
];
for (const [i, c] of samples.entries()) {
  const [title, text, a, b] = examples[i];
  c.points = [{ title, text }];
  c.doubts = [a, b];
}
var mask = samples[12];
mask.back = "这里把每个词当作一个 token，点一个词，就能查看它能使用哪些位置的信息。";
mask.points.push({ title: "看得见就同样重要吗？", text: "可见只代表有资格参与计算。模型给这些词分配的权重可能相差很大。" });
var why = example(
  "whyDiffusion",
  "为什么要用扩散模型？",
  "Diffusion Model",
  "生成复杂画面时，扩散模型可以分多次调整结果，在每一步用提示词引导画面。",
  [diffusionFigure({ zh: "图像扩散模型" })],
  "比如画一座雪山，每一步都能参考当前画面和「雪山」这个要求，继续调整山的轮廓和积雪。"
);
why.points = [
  { title: "从哪里开始？", text: "文生图通常从随机噪声开始。同一句提示词换一份初始噪声，山峰的位置就可能变。" },
  { title: "多步有什么代价？", text: "每次更新都要运行模型。交互速度很重要时，经过专门训练的少步模型也值得考虑。" }
];
why.doubts = ["多步比一步好在哪？", "去噪是什么意思？"];
samples.push(why);
samples[10].points.push({ title: "论文里的反馈从哪来？", text: "研究者的使用反馈可以推动下一版工具改进。更新后的工具又可能改变他们的工作习惯。" });
function detail(zh, brief, frame, title, text, doubts = []) {
  return { zh, en: "", brief, points: [{ title, text }], doubts, frames: [frame.scene === "canvas" || frame.scene === "visibility" ? composition(frame) : frame] };
}
function queryKey() {
  return detail("Query 和 Key", "把当前词的 Query 想成检索条件，每个候选词的 Key 像一张索引卡。两者配对打分。", {
    scene: "canvas",
    title: "「很」怎样和不同的词配对？",
    nodes: [
      { id: "q", label: "很 Query", x: 0, y: 0, tone: "violet", note: "这一轮固定用「很」的查询向量。" },
      ...["今天", "天气", "很"].map((w, i) => ({ id: "k" + i, label: w + " Key", x: i === 1 ? 1 : 0, y: i === 2 ? 1 : 2, note: "拿「" + w + "」的键向量与当前查询向量比较。" })),
      { id: "s", label: "匹配分数", x: 1, y: 1, tone: "amber" }
    ],
    edges: ["q", "k0", "k1", "k2"].map((from) => ({ from, to: "s" })),
    states: ["今天", "天气", "很"].map((w, i) => ({ name: "看「" + w + "」", hidden: [0, 1, 2].filter((k) => k !== i).map((k) => "k" + k), move: [{ id: "k" + i, x: 0, y: 2 }], note: "「很」的 Query 与「" + w + "」的 Key 形成一对，算出一个分数。" })),
    caption: "切换候选词，留意 Query 保持不变。这里只拆开看配对关系，实际计算可以并行。"
  }, "为什么「很」出现两次？", "同一个位置既能发出查询，也能被自己关注。它的 Query 和 Key 由两组不同的参数算出。", ["对应矩阵的哪一格？", "后面的 Key 呢？"]);
}
function previewAnswer(c, q) {
  const i = samples.indexOf(c), which = c.doubts.indexOf(q);
  if (c.id === "whyDiffusion") {
    if (which) return detail("去噪", "想象画面上布满雪花点，去噪的目标是让有意义的形状逐渐显现。", c.frames[0], "形状从哪里来？", "模型在训练中看过许多带噪样本，学会了在不同噪声程度下怎样调整画面。这里的山景仅供演示。");
    const result = detail(
      "多步去噪",
      "多步生成让模型每次只估计一小段变化，下一步还能根据更新后的画面调整方向。",
      diffusionFigure({ zh: "多步去噪和一步生成" }),
      "一步能做到吗？",
      "可以。经过专门训练的一步模型也能快速生成好图。比较质量时还要看训练方法和计算预算。"
    );
    result.en = "Multi-step denoising";
    result.back = "比如画雪山，一步模型要直接给出完整山景。多步模型可以先形成轮廓，再沿着轮廓细化山脊。";
    return result;
  }
  const target = i < 0 ? which ? "hide" : "axis" : examples[i][4 + which] ?? "hide";
  if (typeof target === "number") return samples[target];
  if (target === "qk") return queryKey();
  if (target === "axis") {
    const win = i === 15;
    return detail("行与列怎么读", "纵轴每一行代表一个发起查询的位置，横轴每一列代表一个可以被查看的候选位置。", {
      ...win ? c.frames[0] : causalFigure,
      items: win ? ["风", "吹", "过", "山"] : ["今天", "天气", "很", "好"],
      current: 2,
      title: "先找第三行，再沿着这一行读",
      caption: win ? "第 3 行第 2 列亮起，说明「过」可以看到「吹」。" : "第 3 行第 2 列亮起，说明「很」能看到「天气」。把行和列交换试试。"
    }, "换个方向还成立吗？", "第 2 行第 3 列是灰色的。站在第二个位置，第三个位置仍属于未来。");
  }
  if (target === "hide") return detail("防止提前看到答案", "假设要用「今天 天气 很」预测紧接着的「好」。", {
    ...causalFigure,
    items: ["今天", "天气", "很", "好"],
    title: "「好」什么时候才可见？",
    caption: "切换第 3 行和第 4 行。第 4 行读到了「好」，它要预测的也已经是下一个词。"
  }, "为什么能一次训练整句？", "不同位置各用自己的可见范围。整句可以一起送入模型，右侧的信息仍会在各行分别被挡住。");
  if (target === "rain") return detail("共同原因", "两件事一起发生，可能有第三个因素同时推动了它们。", {
    scene: "canvas",
    title: "雨伞和雨靴为什么一起热销？",
    nodes: [{ id: "r", label: "下雨", x: 0, y: 1 }, { id: "a", label: "雨伞热销", x: 1, y: 0 }, { id: "b", label: "雨靴热销", x: 1, y: 2 }],
    edges: [{ from: "r", to: "a" }, { from: "r", to: "b" }]
  }, "看箭头的方向", "两条箭头都从下雨出发，还没有证据说明雨伞的销量会改变雨靴的销量，反过来也一样。");
  if (target === "both") return detail("相互影响", "先找一个方向，再问能否找到反过来的影响。", c.frames[0], "沿着小路再走一圈", "第一批人踩出小路，小路影响后来者的选择，后来者又把路踩得更明显。");
  if (target === "noise" || target === "denoise") return target === "noise" ? detail("加噪", "给清晰图片叠加不同程度的随机扰动，得到难度不同的训练样本。", c.frames[0], "为什么要有不同程度？", "生成的早期几乎全是噪声，后期已能看清轮廓。模型要学会应对这两种情况。") : detail("去噪", "从随机噪声出发，反复利用模型的估计更新当前画面。", c.frames[1], "每一步解决什么？", "模型只需估计当前噪声水平下怎样调整画面，许多次小调整才形成最终图像。");
  const f = c.frames[0];
  if (target === "top") return detail("同时选择两位专家", "在这个例子中，路由器同时选中甲和乙，最后把两路结果加权合并。", {
    ...f,
    title: "哪两条路径在工作？",
    states: [{ name: "选甲乙", active: ["in", "r", "e0", "e1", "out"], note: "丙不参与本次计算。" }, { name: "选乙丙", active: ["in", "r", "e1", "e2", "out"], note: "换一个输入，这次甲不参与。" }],
    caption: "同一词可以被分配给多位专家。"
  }, "怎么选？", "路由器为每位专家打分，再挑出分数最高的两位。");
  const enter = target === "in";
  return detail(enter ? "入队" : "出队", enter ? "队尾在丙之后，丁排到这里。" : "甲先走，原来排第二的乙成为队首。", {
    ...f,
    states: enter ? f.states.slice(0, 2) : f.states.slice(1),
    title: enter ? "谁在队尾？" : "谁接替了甲？"
  }, "留意乙和丙", "不论是加入还是离开，乙始终排在丙前面。");
}

// src/entry.css
var entry_default = '.pe-launch,.paper-entry button,.pe-bar button,.pe-links button,.pe-fold button{cursor:pointer;border:none;background:transparent;font:inherit;color:#246fa5;padding:5px 8px;border-radius:8px}\n.pe-launch{font-size:13px;font-weight:600;white-space:nowrap;border:1px solid #c7e4f8;background:#eaf6ff;color:#246fa5;padding:4px 9px;line-height:19px}\n.pe-launch:hover,.paper-entry button:hover,.pe-bar button:hover,.pe-links button:hover,.pe-fold button:hover{background:#eaf6ff}\n.pe-dialog{width:min(620px,94vw);max-width:94vw;max-height:90dvh;margin:auto;padding:0;border:1px solid #e0e9fa;border-radius:18px;box-shadow:0 20px 80px #102a5733;background:#fff;color:#203c56;font:15px/1.6 "Microsoft YaHei UI",sans-serif;overflow:auto;overscroll-behavior:contain;color-scheme:light;text-align:left;white-space:normal;box-sizing:border-box}\n.pe-dialog[data-result]{width:min(750px,94vw)}\n.pe-dialog::backdrop{background:#162c513d;backdrop-filter:blur(3px)}\n.pe-dialog .pe-bar{position:sticky;top:0;z-index:2;background:#fff;border-bottom:1px solid #e6f0f7;gap:4px;padding:13px 18px 13px 24px}\n.pe-bar b{display:flex;align-items:center;gap:8px;margin-right:auto;font:650 17px/1.4 "Segoe UI",sans-serif;letter-spacing:-.4px;color:#256792}\n.pe-bar b span{font:500 12px/1.5 "Segoe UI",sans-serif;letter-spacing:0;color:#5c6e89}\n.pe-dialog .pe-bar button{font-size:14px;line-height:22px}\n.pe-dialog .pe-bar .pe-close{color:#597086;font:22px/22px Arial;width:32px}\n.pe-form,.pe-output{padding:20px 24px}\n.pe-output>.cb{margin:0}\n.pe-form[hidden]{display:none!important}\n.pe-form fieldset{margin:0;min-width:0;padding:0;border:0}\n.pe-form [role=alert],.pe-progress{margin:14px 0 0;padding:10px 14px;color:#a02727;background:#fff4f4;border-radius:8px;font-size:14px;overflow-wrap:anywhere}\n.pe-progress{display:flex;align-items:center;gap:12px;background:#f5fbff;color:#246fa5}\n.pe-progress progress{width:25%;height:7px;accent-color:#246fa5}\n.pe-form>small,.pe-fold small{display:block;font-size:13px;line-height:1.6;color:#597086;margin:15px 0 0}\n.pe-top,.pe-foot,.pe-row,.pe-links,.pe-bend{display:flex;align-items:center;gap:6px;justify-content:space-between;flex-wrap:wrap}\n.pe-top button{font-size:18px}\n.pe-links{margin-top:16px;border-top:1px solid #e6f0f7;padding-top:12px;font-size:14px;justify-content:flex-start;gap:8px}\n.pe-links button{padding:5px 8px}.pe-links button:first-child{margin-left:-8px}\n.pe-links button+button{color:#476883}\n.pe-form .pe-foot{margin-top:16px;justify-content:flex-end;gap:16px}\n.pe-modes{display:flex;gap:4px;border-bottom:1px solid #deebf4}\n.paper-entry .pe-modes button{display:inline-flex;justify-content:center;align-items:center;gap:7px;padding:9px 18px 12px;border-radius:0;font-size:16px;line-height:22px;color:#536d84;border-bottom:2px solid transparent}\n.paper-entry .pe-modes button[aria-pressed=true]{color:#216ca2;border-color:#4295cc;font-weight:600}\n.paper-entry .pe-modes svg{width:18px;height:18px}\n.pe-bar b svg{height:24px;width:28px}\n.pe-form .paper-entry textarea:focus{border-color:#77b8e2;box-shadow:0 0 0 3px #edf7ff;outline:none;background:white}\n.pe-form .pe-foot span{font-family:"Segoe UI",sans-serif;color:#667e92}\n.pe-form>small{font-size:12px}\n@media(max-width:540px){.pe-form .pe-foot span{display:none}.paper-entry .pe-modes button{flex:1;padding-inline:2px}.pe-bar b svg{display:none}}\n.paper-entry{color:#203c56;font:15px/1.65 "Microsoft YaHei UI",sans-serif}\n.paper-entry *,.pe-dialog *{box-sizing:border-box}\n.paper-entry>label{display:block;margin-top:16px}\n.paper-entry textarea,.paper-entry input{display:block;width:100%;resize:vertical;background:#fbfdff;color:#203c56;font:16px/1.6 "Microsoft YaHei UI",sans-serif;border:1px solid #d7e7f3;border-radius:12px;padding:14px 16px;margin:0;cursor:text}\n.paper-entry textarea::placeholder,.paper-entry input::placeholder{color:#788899;opacity:1}\n.paper-entry :focus-visible,.pe-launch:focus-visible,.pe-dialog :focus-visible{outline:2px solid #86bfe9;outline-offset:2px}\n.paper-entry .pe-row,.paper-entry .pe-foot{color:#597086;font-size:13px;margin-top:6px}\n.paper-entry button{font-size:14px;min-height:30px;border:none;background:transparent;border-radius:8px;padding:4px 8px;color:#246fa5}\n.paper-entry .pe-extra{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:8px 0 12px}\n.pe-extra label{min-width:0;font-size:14px}\n.pe-extra label:first-child{grid-column:1/-1}\n.paper-entry .pe-extra input{margin-top:4px;font-size:14px;padding:8px}\n.paper-entry .pe-go:hover:not(:disabled){background:#226997}\n.paper-entry .pe-go{font-size:16px;font-weight:600;min-width:118px;padding:10px 21px;background:#327dad;color:white;border:none}\n.paper-entry .pe-go:disabled{background:#d7e7f3;color:#597086;opacity:1;cursor:default}\n.pe-row span{max-width:100%;overflow-wrap:anywhere}\n.pe-row button.pe-clear{background:#eaf6ff;color:#245880;overflow-wrap:anywhere;max-width:100%}\n.pe-fold{background:#f5fbff;color:#203c56;padding:16px 20px;border-radius:14px;margin:12px 0;font:14px/1.55 "Microsoft YaHei UI",sans-serif}\n.pe-fold .pe-top button{font-size:13px;background:#fff;color:#246fa5;padding:4px 10px;border:1px solid #d7e7f3}\n.pe-fold svg{display:block;width:100%;height:auto;max-height:185px}\n.pe-fold .pe-bend{font-size:13px;flex-wrap:nowrap}\n.pe-fold input[type=range]{flex:1;min-width:0;height:20px;cursor:ew-resize;accent-color:#246fa5;min-height:20px;padding:0;border:none;background:transparent}\n.pe-stats{text-align:center;padding-top:10px}\n.pe-fold .pe-stats b{color:#246fa5}\n.pe-form fieldset:disabled button,.pe-links button:disabled{opacity:.6;cursor:wait}\n@media(max-width:540px){\n .pe-form,.pe-output{padding:16px}\n .pe-dialog .pe-bar{padding:10px 9px 10px 16px}\n .pe-dialog .pe-bar button{font-size:13px;padding:4px}\n .pe-bar b{font-size:15px;gap:4px}\n .paper-entry .pe-go{width:100%;margin-top:8px}\n .paper-entry .pe-extra{grid-template-columns:1fr}\n .paper-entry .pe-row{gap:0}\n .pe-links{gap:0}\n}\n@media(max-width:390px){.pe-dialog[data-result] .pe-bar b{display:grid;gap:0;font-size:14px}}\n';

// src/Entry.jsx
var demoLine = "The model predicts epitope residues on the antigen surface.";
var modes = [
  ["原句", demoLine, "选中原句中的词，可指定讲解重点"],
  ["概念", "例如，扩散模型（Diffusion model）", "输入中文或英文术语"],
  ["问题", "为什么两个系统同时变化，不一定是共同演化？", "用自己的话写下疑问"]
];
function Entry({ submit, initial = {}, offline = false, busy = false, onEdit = () => {
} }) {
  const [sentence, edit] = (0, import_react.useState)(initial.sentence || ""), [question, ask] = (0, import_react.useState)(initial.question || ""), [focus, pick] = (0, import_react.useState)(initial.focus || ""), [source, cite] = (0, import_react.useState)(initial.source || ""), [context, label] = (0, import_react.useState)(initial.context || ""), [more, toggle] = (0, import_react.useState)(!!(initial.question || initial.source || initial.context));
  const field = (0, import_react.useRef)(null);
  const [tab, select] = (0, import_react.useState)(0);
  const [mode, hint, tip] = modes[tab];
  const change = (s) => {
    edit(s);
    pick("");
    onEdit();
  };
  const run = () => {
    if (!busy && sentence.trim()) submit({ mode, sentence: sentence.trim(), question: question.trim(), focus, source: source.trim(), context: context.trim() });
  };
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "paper-entry" }, /* @__PURE__ */ import_react.default.createElement("style", null, entry_default), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-modes", role: "group", "aria-label": "输入类型" }, modes.map(([name2], i) => /* @__PURE__ */ import_react.default.createElement("button", { type: "button", key: name2, "aria-pressed": i === tab, onClick: () => {
    select(i);
    onEdit();
    field.current?.focus();
  } }, /* @__PURE__ */ import_react.default.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("path", { d: ["M4 6h16M4 12h16M4 18h10", "M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10", "M21 11a9 9 0 0 1-12 8.5L3 21l1.4-5.3A9 9 0 1 1 21 11ZM9 8a3 3 0 1 1 5 2.2q-2 1-2 2.5M12 16h.01"][i] })), name2))), /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      ref: field,
      disabled: busy,
      value: sentence,
      maxLength: 2400,
      rows: 4,
      "aria-label": mode,
      placeholder: hint,
      onChange: (e) => change(e.target.value),
      onSelect: (e) => {
        const t = e.currentTarget, s = t.value.slice(t.selectionStart, t.selectionEnd).trim();
        if (!busy && s && s.length <= 140 && s !== t.value.trim()) {
          pick(s);
          onEdit();
        }
      },
      onKeyDown: (e) => {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !e.nativeEvent.isComposing) {
          e.preventDefault();
          run();
        }
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-row" }, /* @__PURE__ */ import_react.default.createElement("span", null, focus ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "pe-clear", onClick: () => {
    pick("");
    onEdit();
  } }, "重点讲「", focus, "」 ×") : tip), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", "aria-expanded": more, onClick: () => toggle(!more) }, more ? "收起" : "＋ 补充问题或来源")), more && /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-extra" }, /* @__PURE__ */ import_react.default.createElement("label", null, "具体想问什么？", /* @__PURE__ */ import_react.default.createElement("input", { maxLength: 300, value: question, onChange: (e) => {
    ask(e.target.value);
    onEdit();
  }, placeholder: "例如，这里的预测等于实验验证吗？" })), /* @__PURE__ */ import_react.default.createElement("label", null, "来源与位置", /* @__PURE__ */ import_react.default.createElement("input", { maxLength: 250, value: source, onChange: (e) => {
    cite(e.target.value);
    onEdit();
  }, placeholder: "论文标题、页码或段落" })), /* @__PURE__ */ import_react.default.createElement("label", null, "语境", /* @__PURE__ */ import_react.default.createElement("input", { maxLength: 60, value: context, onChange: (e) => {
    label(e.target.value);
    onEdit();
  }, placeholder: "例如，抗体识别" }))), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-foot" }, /* @__PURE__ */ import_react.default.createElement("span", null, "Ctrl + Enter"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "pe-go", disabled: busy || !sentence.trim(), onClick: run }, busy ? "正在讲解…" : offline ? "拆开看" : "开始讲解")));
}
function Launcher({ request, Result }) {
  const dialog = (0, import_react.useRef)(null), sending = (0, import_react.useRef)(false);
  const [busy, wait] = (0, import_react.useState)(""), [error, warn] = (0, import_react.useState)(""), [session, next] = (0, import_react.useState)(0), [value, show] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    if (dialog.current) dialog.current.scrollTop = 0;
  }, [value]);
  const back = (clear = false) => {
    show(null);
    warn("");
    if (clear) next((i) => i + 1);
    requestAnimationFrame(() => dialog.current?.querySelector("textarea")?.focus());
  };
  async function send(action) {
    if (sending.current) return;
    sending.current = true;
    wait(action.op === "explain" ? "正在生成讲解…" : "正在读取概念本…");
    warn("");
    try {
      const data = await request(action);
      const result = action.op === "list" ? { kind: "book", page: data } : data;
      if (!["book", "card"].includes(result?.kind)) throw Error("没有收到卡片，请重试。");
      show(result);
    } catch (e) {
      warn(e?.message || "暂时无法读取结果，请保留输入后重试。");
    } finally {
      sending.current = false;
      wait("");
    }
  }
  const stop = (e) => e.stopPropagation();
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "pe-launch", title: "ConceptBridge · 讲解原句、概念或问题", onClick: (e) => {
    e.stopPropagation();
    if (!dialog.current.open) dialog.current.showModal();
    if (!value) dialog.current.querySelector("textarea")?.focus();
  } }, "进入知桥"), /* @__PURE__ */ import_react.default.createElement("style", null, entry_default), /* @__PURE__ */ import_react.default.createElement(
    "dialog",
    {
      className: "pe-dialog",
      ref: dialog,
      "data-result": value?.kind,
      "aria-label": "论文概念讲解",
      onKeyDown: stop,
      onClick: stop,
      onMouseDown: stop,
      onPointerDown: stop
    },
    /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-top pe-bar" }, /* @__PURE__ */ import_react.default.createElement("b", null, /* @__PURE__ */ import_react.default.createElement("svg", { viewBox: "0 0 32 24", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M2 19V9m28 10V9M2 16Q16-6 30 16M2 19h28", stroke: "#408aba", strokeWidth: "2.5", fill: "none", strokeLinecap: "round" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9 10v8m7-11v11m7-8v8", stroke: "#8cc9f0", strokeWidth: "2" })), "ConceptBridge ", /* @__PURE__ */ import_react.default.createElement("span", null, "v", "3.1.0")), value && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", onClick: () => back() }, "返回输入"), value?.kind === "card" && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", onClick: () => back(true) }, "新问题"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "pe-close", "aria-label": "关闭", onClick: () => dialog.current.close() }, "×")),
    /* @__PURE__ */ import_react.default.createElement("div", { hidden: !!value, className: "pe-form" }, /* @__PURE__ */ import_react.default.createElement("fieldset", { disabled: !!busy }, /* @__PURE__ */ import_react.default.createElement(Entry, { key: session, busy: !!busy, submit: (d) => send({ op: "explain", input: d }), onEdit: () => warn("") })), busy && /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-progress", role: "status" }, /* @__PURE__ */ import_react.default.createElement("progress", null), busy), error && /* @__PURE__ */ import_react.default.createElement("p", { role: "alert" }, error), /* @__PURE__ */ import_react.default.createElement("small", null, "提问和追问会发送给当前模型。缺图或修订首答时可能多请求一次。首次讲解保存在本机，追问只在当前窗口显示。重新提交旧版问题会更新讲解。"), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-links" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !!busy, onClick: () => {
      warn("");
      show({ kind: "samples" });
    }, title: "样卡可离线查看，选择追问时会使用当前模型" }, "查看样卡"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !!busy, onClick: () => send({ op: "list" }) }, "打开概念本"))),
    value && /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-output" }, /* @__PURE__ */ import_react.default.createElement(Result, { value, request }))
  ));
}
function Fold() {
  const [bend, set] = (0, import_react.useState)(80);
  const angle = bend * 0.01 * Math.PI * 1.83 / 12;
  let x = 0, y = 0;
  const pts = [[x, y]];
  for (let i = 0; i < 12; i++) {
    x += 24 * Math.cos((i - 5.5) * angle);
    y += 24 * Math.sin((i - 5.5) * angle);
    pts.push([x, y]);
  }
  const dist = Math.hypot(x, y) / 24;
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-fold" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-top" }, /* @__PURE__ */ import_react.default.createElement("b", null, "沿链很远，空间也远吗？"), /* @__PURE__ */ import_react.default.createElement("button", { onClick: () => set(bend < 50 ? 100 : 0) }, bend < 50 ? "折起来" : "拉直")), /* @__PURE__ */ import_react.default.createElement("svg", { viewBox: "0 0 358 178", role: "img", "aria-label": "示意链两端标为 A 和 B，弯曲后直线距离缩短，沿链始终相隔十二段" }, /* @__PURE__ */ import_react.default.createElement("g", { transform: "translate(" + (179 - x / 2) + " " + (78 - Math.min(...pts.map((p) => p[1])) / 2) + ")" }, /* @__PURE__ */ import_react.default.createElement("polyline", { points: pts.map((p) => p.join(",")).join(" "), fill: "none", stroke: "#325e80", strokeWidth: "4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M0 0L" + x + " " + y, stroke: "#3685bc", strokeWidth: "2.5", strokeDasharray: "4 4" }), pts.map(([a, b], i) => /* @__PURE__ */ import_react.default.createElement("circle", { key: i, cx: a, cy: b, r: i % 12 ? 6.6 : 8, fill: i % 12 ? "#d7eeff" : "#3685bc", stroke: i % 12 ? "#246fa5" : "#245880", strokeWidth: "1.65" })), /* @__PURE__ */ import_react.default.createElement("g", { textAnchor: "middle", fontSize: "13", fill: "#245880", fontWeight: "700" }, /* @__PURE__ */ import_react.default.createElement("text", { y: "24" }, "A"), /* @__PURE__ */ import_react.default.createElement("text", { x, y: "24" }, "B")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-bend" }, "拉直", /* @__PURE__ */ import_react.default.createElement("input", { type: "range", min: "0", max: "100", "aria-label": "弯曲程度", value: bend, onChange: (e) => set(+e.target.value) }), "弯曲"), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-stats" }, "沿链 ", /* @__PURE__ */ import_react.default.createElement("b", null, "12 段"), "　直线约 ", /* @__PURE__ */ import_react.default.createElement("b", null, dist.toFixed(1), " 段长")), /* @__PURE__ */ import_react.default.createElement("small", null, "拖动滑块，观察 A 和 B。几何示意只比较距离，不能据此判断真实接触或表位。"));
}

// src/View.jsx
var import_react6 = __toESM(require("react"), 1);

// visual.js
function visualFrame(card, step) {
  const f = card.frames[step];
  if (!f) return null;
  const title = card.zh + " " + card.en;
  const hint = f.a + " " + f.b + " " + f.caption;
  let scene = f.scene;
  if (/共同演化|协同演化|协同进化|共同进化|co[- ]?evolution|双向反馈|相互塑造/i.test(title) && !/共变|协变|序列比对|相关性/.test(hint)) scene = "feedback";
  else if (/扩散模型|diffusion model/i.test(title) && /图|雪花|噪|像素|画|照片/.test(hint))
    scene = /从噪|去噪|生成图|逐渐清晰|还原|擦掉|逆向|denois/i.test(hint) ? "denoise" : "noise";
  else if (/构象|\bconformations?\b/i.test(title) && /手臂|肘|前臂/.test(hint)) scene = "hinge";
  else if (/构象|\bconformations?\b/i.test(title) && step === 1 && ["change", "fold", "pair", "pose"].includes(scene)) scene = "pose";
  else if (["change", "pair", "fold"].includes(scene)) {
    if (/相互影响|互相影响|彼此改变|相互改变|相互适应|互相塑造|双向反馈/.test(hint)) scene = "feedback";
    else if (/去噪|消除噪声/.test(hint)) scene = "denoise";
    else if (/加噪|加入噪声/.test(hint)) scene = "noise";
    else if (scene === "fold" && !/折叠|卷曲|绳|链|盘起|fold|coil/i.test(hint)) scene = "flow";
    else if (scene === "change") scene = "flow";
  }
  if (scene === "map" && /店|商铺/.test(hint)) scene = "shop";
  if (scene === "fold" && /绳/.test(hint)) scene = "rope";
  if (scene === "highlight" && /钳子/.test(hint)) scene = "tool";
  if (scene === "pocket" && /耳机/.test(hint)) scene = "earbud";
  if (scene === "path" && /雾/.test(hint)) scene = "fog";
  if (scene === "beads" && /残基/.test(hint) && step === 1) scene = "residue";
  if (scene === "match" && step === 0 && /保守性|conservation/i.test(title)) scene = "versions";
  if (scene === "match" && step === 1 && /保守性|conservation/i.test(title)) scene = "conserve";
  if (scene === "match" && step === 1 && /多序列比对|multiple sequence alignment/i.test(title)) scene = "sequence";
  if (scene === "feedback" && !f.forward && !f.reverse) {
    if (/人|行人/.test(f.a) && /环境/.test(f.b)) return { ...f, scene, forward: "改变环境", reverse: "影响学习与行动" };
    if (/研究者/.test(f.a) && /模型|助手/.test(f.b) && /反馈/.test(f.caption)) return { ...f, scene, forward: "反馈推动更新", reverse: "改变研究方式" };
  }
  return { ...f, scene };
}

// src/Composition.jsx
var import_react2 = __toESM(require("react"), 1);
function Mask({ frame: f, report }) {
  const [at, set] = (0, import_react2.useState)(f.current);
  const words = f.items, mask2 = visibility(f, at), count = mask2.reduce((a, b) => a + b, 0);
  const current = words[at];
  (0, import_react2.useLayoutEffect)(() => report?.("第" + (at + 1) + "行「" + current + "」，列依次为 " + words.join("、") + "，该行可见性 " + mask2.join("") + "（1 可见）"), [at, report]);
  const describe2 = (i) => "第 " + (i + 1) + " 个位置，" + words[i];
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-mask", style: { "--count": words.length } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-track", role: "group", "aria-label": "选择观察位置" }, words.map((w, i) => /* @__PURE__ */ import_react2.default.createElement(
    "button",
    {
      key: i,
      type: "button",
      "aria-label": describe2(i),
      "aria-pressed": at === i,
      "data-visible": mask2[i],
      onClick: () => set(i)
    },
    /* @__PURE__ */ import_react2.default.createElement("span", null, mask2[i] ? w : /* @__PURE__ */ import_react2.default.createElement("svg", { width: "16", height: "18", viewBox: "0 0 16 18", fill: "none", stroke: "currentColor", strokeWidth: "1.6", "aria-hidden": "true" }, /* @__PURE__ */ import_react2.default.createElement("rect", { x: "2", y: "7", width: "12", height: "9", rx: "2" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M5 7V5a3 3 0 0 1 6 0v2M8 10v3" })))
  ))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-transport" }, /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", "aria-label": "前一个位置", disabled: !at, onClick: () => set(at - 1) }, "‹"), /* @__PURE__ */ import_react2.default.createElement("span", { "aria-live": "polite" }, "当前位置 ", /* @__PURE__ */ import_react2.default.createElement("b", null, current), "　可见 ", count, " / ", words.length), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", "aria-label": "后一个位置", disabled: at === words.length - 1, onClick: () => set(at + 1) }, "›")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-matrix-wrap" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-matrix", role: "group", "aria-label": "按行切换观察位置" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-columns" }, /* @__PURE__ */ import_react2.default.createElement("span", null), words.map((w, i) => /* @__PURE__ */ import_react2.default.createElement("span", { key: i }, w))), words.map((w, i) => /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", key: i, "aria-pressed": at === i, "aria-label": describe2(i) + "，可见位置 " + visibility(f, i).flatMap((v, k) => v ? [k + 1] : []).join("、"), onClick: () => set(i) }, /* @__PURE__ */ import_react2.default.createElement("span", null, w), visibility(f, i).map((v, j) => /* @__PURE__ */ import_react2.default.createElement("i", { key: j, "data-visible": v, "data-current": i === at && j === at }))))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-readout" }, /* @__PURE__ */ import_react2.default.createElement("strong", null, "读第 ", at + 1, " 行"), /* @__PURE__ */ import_react2.default.createElement("p", null, count ? "可用的信息有「" + words.filter((_, i) => mask2[i]).join(" · ") + "」。" : "这一行没有可用信息。"), /* @__PURE__ */ import_react2.default.createElement("p", null, count === words.length ? "这一行没有被挡住的位置。" : f.rule === "causal" ? "右边的 " + (words.length - count) + " 个位置被遮住了。" : "其余位置都被遮住了。"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-key" }, /* @__PURE__ */ import_react2.default.createElement("span", null, "可见"), /* @__PURE__ */ import_react2.default.createElement("span", null, "遮挡")), /* @__PURE__ */ import_react2.default.createElement("small", null, "蓝色深浅用于突出当前行，不代表权重。"))));
}
var themes = { blue: ["#e1f2ff", "#2475ab"], slate: ["#f0f4f8", "#536882"], violet: ["#f0edff", "#7060b6"], amber: ["#fff0d4", "#92601f"] };
function direction(dx, dy) {
  const d = Math.hypot(dx, dy) || 1;
  return [dx / d, dy / d];
}
function port(n, dx, dy) {
  const [x, y] = direction(dx, dy);
  const r = n.shape === "circle" ? 37 : n.shape === "dot" ? 12 : n.shape === "diamond" ? 1 / (Math.abs(x) / 59 + Math.abs(y) / 42) : Math.min(53 / Math.abs(x), 26 / Math.abs(y));
  return { x: n.x + x * (r + 3), y: n.y + y * (r + 3) };
}
function Arrow({ end, from, color }) {
  const [x, y] = direction(end.x - from.x, end.y - from.y);
  const a = end.x - x * 9, b = end.y - y * 9;
  return /* @__PURE__ */ import_react2.default.createElement("path", { d: "M" + end.x + " " + end.y + "L" + (a - y * 4.5) + " " + (b + x * 4.5) + "L" + (a + y * 4.5) + " " + (b - x * 4.5) + "Z", fill: color });
}
function Wire({ a, b, edge: edge2, lit, offset }) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const [ux, uy] = direction(dx, dy);
  const via = { x: (a.x + b.x) / 2 - uy * offset, y: (a.y + b.y) / 2 + ux * offset };
  const p = port(a, via.x - a.x, via.y - a.y), q = port(b, via.x - b.x, via.y - b.y);
  const color = lit ? "#3287c5" : "#9abacf";
  const x = (p.x + q.x + 2 * via.x) / 4, y = (p.y + q.y + 2 * via.y) / 4;
  const width = Math.min(118, edge2.label.length * 13 + 10);
  return /* @__PURE__ */ import_react2.default.createElement("g", { opacity: lit ? 1 : 0.5 }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M" + p.x + " " + p.y + " Q" + via.x + " " + via.y + " " + q.x + " " + q.y, stroke: color, strokeWidth: lit ? 2.5 : 1.7, strokeDasharray: edge2.line === "dashed" ? "5 4" : void 0, fill: "none" }), edge2.line !== "link" && /* @__PURE__ */ import_react2.default.createElement(Arrow, { end: q, from: via, color }), edge2.line === "both" && /* @__PURE__ */ import_react2.default.createElement(Arrow, { end: p, from: via, color }), edge2.label && /* @__PURE__ */ import_react2.default.createElement("g", { transform: "translate(" + (x + (Math.abs(dx) < 1 ? (x > 166 ? -1 : 1) * (width / 2 + 6) : 0)) + " " + (y - (Math.abs(dx) > 0 ? 14 : 0)) + ")" }, /* @__PURE__ */ import_react2.default.createElement("rect", { x: -width / 2, y: "-10", width, height: "20", rx: "6", fill: "#f8fcff" }), /* @__PURE__ */ import_react2.default.createElement("text", { textAnchor: "middle", y: "4", fontSize: Math.min(13, 108 / edge2.label.length), fill: "#375b76" }, edge2.label)));
}
function Vertex({ n, selected, active, muted, onPick }) {
  const [bg, ink3] = themes[n.tone];
  const line2 = selected ? 3 : active ? 2 : 1.4;
  const label = Array.from(n.label);
  const capacity = n.shape === "circle" || n.shape === "diamond" ? 4 : 7;
  const parts = n.label.match(/^(.{1,7})\s+(.{1,7})$/u);
  const lines = label.length > capacity && parts ? [parts[1], parts[2]] : label.length <= capacity ? [n.label] : [label.slice(0, Math.ceil(label.length / 2)).join(""), label.slice(Math.ceil(label.length / 2)).join("")];
  return /* @__PURE__ */ import_react2.default.createElement("g", { role: "button", tabIndex: 0, "aria-label": n.label, "aria-pressed": selected, className: "cb-vertex", style: { transform: "translate(" + n.x + "px," + n.y + "px)", opacity: muted ? 0.54 : 1 }, onClick: onPick, onKeyDown: (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onPick();
    }
  } }, /* @__PURE__ */ import_react2.default.createElement("g", { stroke: ink3, strokeWidth: line2, fill: selected ? ink3 : bg }, n.shape === "circle" ? /* @__PURE__ */ import_react2.default.createElement("circle", { r: "37" }) : n.shape === "dot" ? /* @__PURE__ */ import_react2.default.createElement("circle", { r: "12" }) : n.shape === "diamond" ? /* @__PURE__ */ import_react2.default.createElement("path", { d: "M0-42 59 0 0 42-59 0Z" }) : /* @__PURE__ */ import_react2.default.createElement("rect", { x: "-53", y: "-26", width: "106", height: "52", rx: "12" })), /* @__PURE__ */ import_react2.default.createElement("text", { textAnchor: "middle", fontSize: Math.min(15, capacity * 14 / Math.ceil(label.length / lines.length)), fill: selected && n.shape !== "dot" ? "white" : ink3, fontWeight: "600" }, lines.map((s, i) => /* @__PURE__ */ import_react2.default.createElement("tspan", { x: "0", y: (n.shape === "dot" ? 33 : 5) + (i - (lines.length - 1) / 2) * 16, key: i }, s))));
}
function Canvas({ frame: f, report }) {
  const [at, set] = (0, import_react2.useState)(0), [pick, choose] = (0, import_react2.useState)("");
  const state2 = f.states[at], active = state2?.active || [];
  const positions = [...f.nodes, ...f.states.flatMap((s) => s.move)];
  const xs = [...new Set(positions.map((n) => n.x))].sort((a, b) => a - b);
  const ys = [...new Set(positions.map((n) => n.y))].sort((a, b) => a - b);
  const host = (0, import_react2.useRef)(null);
  const [compact, resize] = (0, import_react2.useState)(false);
  (0, import_react2.useLayoutEffect)(() => {
    const observer = new ResizeObserver((entries) => {
      const width = entries[0].contentRect.width;
      if (width > 0) resize(width < 500);
    });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  const rotate = compact && xs.length > ys.length && !(f.caption + f.states.map((s) => s.note).join("")).match(/左|右|上方|下方|横向|纵向/);
  const cols = rotate ? ys : xs, rows2 = rotate ? xs : ys;
  const sx = compact ? 142 : 166, sy = compact ? 115 : 126;
  const w = cols.length * sx + 20, h = rows2.length * sy + 14;
  const shown = f.nodes.filter((n) => !state2?.hidden.includes(n.id)).map((n) => {
    const pos = state2?.move.find((m) => m.id === n.id) || n;
    return { ...n, x: 10 + sx * (cols.indexOf(rotate ? pos.y : pos.x) + 0.5), y: 7 + sy * (rows2.indexOf(rotate ? pos.x : pos.y) + 0.5) };
  });
  const nodes = new Map(shown.map((n) => [n.id, n]));
  const edges = f.edges.filter((e) => nodes.has(e.from) && nodes.has(e.to));
  const related = pick ? edges.filter((e) => [e.from, e.to].includes(pick)).flatMap((e) => [e.from, e.to]) : active;
  const selected = nodes.get(pick);
  (0, import_react2.useLayoutEffect)(() => report?.([state2?.name, state2?.note, selected?.label, selected?.note].filter(Boolean).join("，")), [at, pick, report]);
  const lit = (id) => pick ? pick === id || related.includes(id) : !active.length || active.includes(id);
  const links = edges.filter((e) => [e.from, e.to].includes(pick)).map((e) => nodes.get(e.from).label + " " + (e.label || (e.line === "link" ? "—" : e.line === "both" ? "↔" : "→")) + " " + nodes.get(e.to).label);
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-canvas" }, f.states.length > 1 && /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-modes", role: "group", "aria-label": "切换图中状态" }, f.states.map((s, i) => /* @__PURE__ */ import_react2.default.createElement("button", { key: i, type: "button", "aria-pressed": at === i, onClick: () => {
    choose("");
    set(i);
  } }, s.name))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-scroll", ref: host }, /* @__PURE__ */ import_react2.default.createElement("svg", { viewBox: "0 0 " + w + " " + h, role: "group", "aria-label": f.title, style: { width: Math.min(740, w * 1.18), maxWidth: "100%", minWidth: Math.round((compact ? 0.64 : 0.76) * w) } }, edges.map((e, i) => {
    const a = nodes.get(e.from), b = nodes.get(e.to);
    const crossed = shown.some((n) => n !== a && n !== b && (n.x - a.x) * (b.y - a.y) === (n.y - a.y) * (b.x - a.x) && (n.x - a.x) * (n.x - b.x) + (n.y - a.y) * (n.y - b.y) < 0);
    const side = a.x === b.x ? Math.sign(b.y - a.y) * (a.x <= w / 2 ? 1 : -1) : Math.sign(b.x - a.x) * (a.y <= h / 2 ? -1 : 1);
    const offset = crossed ? side * 110 : edges.some((r) => e.from === r.to && e.to === r.from) ? 40 : 0;
    return /* @__PURE__ */ import_react2.default.createElement(Wire, { key: i, a, b, edge: e, offset, lit: pick ? [e.from, e.to].includes(pick) : lit(e.from) && lit(e.to) });
  }), shown.map((n) => /* @__PURE__ */ import_react2.default.createElement(Vertex, { key: n.id, n, selected: pick === n.id, active: lit(n.id), muted: !lit(n.id), onPick: () => choose(pick === n.id ? "" : n.id) })))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-inspect", "aria-live": "polite" }, selected ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("b", null, selected.label), "　", selected.note || links.join("，") || "当前选中的对象", " ", /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", onClick: () => choose("") }, "查看全图")) : state2?.note || "点击图中对象，查看它和其他对象的联系。"));
}
function Composition({ frame, report }) {
  return frame.scene === "canvas" ? /* @__PURE__ */ import_react2.default.createElement(Canvas, { frame, report }) : /* @__PURE__ */ import_react2.default.createElement(Mask, { frame, report });
}

// src/Diagram.jsx
var import_react5 = __toESM(require("react"), 1);

// src/Examples.jsx
var import_react3 = __toESM(require("react"), 1);
var line = "#315d80";
var pale = "#d9edff";
var blue = "#3488bd";
var soft = "#89c3e5";
function Pin({ x, y }) {
  return /* @__PURE__ */ import_react3.default.createElement("g", { transform: "translate(" + x + " " + y + ")", fill: blue }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0 0C-5-9-17-20-17-31a17 17 0 1 1 34 0C17-20 5-9 0 0Z" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cy: "-31", r: "7", fill: "#fff" }));
}
function Shapes({ scene }) {
  switch (scene) {
    case "shop":
      return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("rect", { x: "40", y: "60", width: "104", height: "69", rx: "4", fill: pale }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M42 32h100l13 31H29Z", fill: soft }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M57 33l-7 29h18l4-29m19 0v29h19l-4-29M126 33l7 29", fill: "#fff", stroke: "#fff" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M29 63q10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0", fill: soft }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M52 85h41v28H52zM105 129V85h26v44", fill: "white" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M178 80h38l-8-8m8 8-8 8", fill: "none" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M241 40l39-10 43 9 40-8v92l-40 10-43-9-39 9Z", fill: pale }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M280 30v94m43-85v94M243 85l43 9 44-20 31 11", stroke: "#fff", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ import_react3.default.createElement(Pin, { x: 314, y: 91 }));
    case "tool":
      return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M180 83Q121 88 57 138M180 83Q121 78 57 28", fill: "none", stroke: line, strokeWidth: "24" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M180 83Q121 88 57 138M180 83Q121 78 57 28", fill: "none", stroke: soft, strokeWidth: "18" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M140 72 180 68 228 38 312 51 310 66 235 62 190 99 140 94Z", fill: pale }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M140 93 180 98 228 128 312 114 310 99 235 103 190 66 140 72Z", fill: pale }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M228 38 312 51 310 66 235 62M228 128 312 114 310 99 235 103", fill: blue }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "178", cy: "83", r: "12", fill: "white" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "270", cy: "83", r: "63", strokeDasharray: "5 5", stroke: blue, fill: "none" }));
    case "rope":
      return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M23 93Q52 70 96 87T163 75M252 105C179 6 380 4 364 87C352 153 233 142 277 73C299 39 342 88 292 100", fill: "none", strokeWidth: "12" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M23 93Q52 70 96 87T163 75M252 105C179 6 380 4 364 87C352 153 233 142 277 73C299 39 342 88 292 100", fill: "none", stroke: soft, strokeWidth: "9", strokeDasharray: "3 3" }), [[23, 93], [163, 75], [252, 105], [292, 100]].map(([x, y]) => /* @__PURE__ */ import_react3.default.createElement("circle", { key: x, cx: x, cy: y, r: "11", fill: blue })), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M183 82h33l-8-8m8 8-8 8", fill: "none" }));
    case "earbud":
      return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("rect", { x: "99", y: "12", width: "202", height: "66", rx: "30", fill: pale }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "107", y: "20", width: "186", height: "50", rx: "25", fill: "#f3faff", stroke: soft }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M95 82H305V111Q305 150 268 150H132Q95 150 95 111Z", fill: pale }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "91", y: "64", width: "218", height: "62", rx: "31", fill: "white" }), [151, 249].map((x) => /* @__PURE__ */ import_react3.default.createElement("g", { key: x, transform: "translate(" + x + " 95)" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M-22 10Q-36-22-4-19L23-11Q40 13 8 17Q-14 23-22 10Z", fill: "#a9cfe8", stroke: soft }))), /* @__PURE__ */ import_react3.default.createElement("g", { className: "cb-drop" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M235 81q-17 6-6 23 6 7 22 0l16 6q15 2 10-12l-23-14q-7-10-19-3Z", fill: blue }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M235 88q-7 2-3 8", stroke: "white", strokeWidth: "4" })), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "200", cy: "137", r: "2", fill: line }));
    case "fog":
      return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M18 109 88 26 137 90 205 18 284 96 333 39 390 109", fill: pale, stroke: soft }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M62 145Q235 109 180 95T211 64H226Q159 82 215 96T162 145Z", fill: blue }), [0, 1, 2].map((i) => /* @__PURE__ */ import_react3.default.createElement("g", { key: i, transform: "translate(" + (80 + i * 38) + " " + (21 + i * 20) + ")", stroke: "white", strokeWidth: "14", opacity: ".9" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0 6h202M44 14h173" }))), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M140 124Q202 116 200 98T217 69", stroke: line, strokeDasharray: "4 5", fill: "none" }));
    case "residue":
      return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M34 84H363", strokeWidth: "5" }), ["G", "A", "L", "S", "V", "R", "T"].map((ch, i) => /* @__PURE__ */ import_react3.default.createElement("g", { key: i, transform: "translate(" + (47 + i * 51) + " 84)" }, /* @__PURE__ */ import_react3.default.createElement("rect", { x: "-20", y: "-20", width: "40", height: "40", rx: "8", fill: i === 3 ? blue : pale }), /* @__PURE__ */ import_react3.default.createElement("text", { y: "7", fontSize: "21", textAnchor: "middle", stroke: "none", fill: i === 3 ? "white" : line }, ch))), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M200 20v32l-7-7m7 7 7-7", stroke: blue, fill: "none", strokeWidth: "3" }));
  }
}
function ExampleShape({ scene }) {
  return /* @__PURE__ */ import_react3.default.createElement("g", { stroke: line, strokeWidth: "2", strokeLinecap: "round" }, /* @__PURE__ */ import_react3.default.createElement(Shapes, { scene }));
}

// src/Relations.jsx
var import_react4 = __toESM(require("react"), 1);
var ink = "#254c73";
var sky = "#e0f2ff";
var blue2 = "#277cb7";
var border = "#92bfdf";
var violet = "#7b72ba";
function Label({ x, y, width = 108, children, size = 14, color = ink, bold = false }) {
  const words = String(children || "");
  const units = [...words].reduce((n, c) => n + (/[ -~]/.test(c) ? 0.56 : 1), 0);
  const count = Math.ceil(units * size / width);
  const split = count > 1 ? Math.ceil(words.length / 2) : words.length;
  return /* @__PURE__ */ import_react4.default.createElement("text", { x, y, textAnchor: "middle", fontWeight: bold ? 600 : 400, fill: color, fontSize: Math.min(size, width / Math.max(1, units / (count > 1 ? 1.8 : 1))) }, /* @__PURE__ */ import_react4.default.createElement("tspan", { x, dy: count > 1 ? -8 : 0 }, words.slice(0, split)), count > 1 && /* @__PURE__ */ import_react4.default.createElement("tspan", { x, dy: "16" }, words.slice(split)));
}
function Picture({ frame, children }) {
  return /* @__PURE__ */ import_react4.default.createElement("svg", { viewBox: "0 0 400 160", role: "img", "aria-label": [frame.a, frame.forward, frame.b, frame.reverse, frame.middle].filter(Boolean).join(" · "), strokeLinejoin: "round", strokeLinecap: "round" }, children);
}
function Glyph({ name: name2, side }) {
  const person = /人|研究|作者|学生|老师|读者/.test(name2);
  const trail = /环境|小路|道路/.test(name2);
  const ai = /模型|AI|助手|算法|系统/i.test(name2);
  return /* @__PURE__ */ import_react4.default.createElement("g", { stroke: "currentColor", fill: "none", strokeWidth: "2.4" }, person ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("circle", { cy: "-7", r: "7" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M-15 14q1-12 15-12t15 12z" })) : trail ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M-19 9-8-8 0 2l9-14L21 9H7Q-4 6 0 16M-19 9H-8Q-14 11-12 16" }), /* @__PURE__ */ import_react4.default.createElement("circle", { cx: "-12", cy: "-15", r: "3" })) : ai ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("rect", { x: "-17", y: "-12", width: "34", height: "26", rx: "8" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M0-12v-6M-7-2v4M7-2v4M-4 7q4 2 8 0" })) : side ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M0-19 17-9v18L0 19-17 9V-9zM0 0v18M0 0l16-9M0 0l-16-9" })) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("circle", { cy: "-9", r: "7" }), /* @__PURE__ */ import_react4.default.createElement("circle", { cx: "9", cy: "7", r: "7" }), /* @__PURE__ */ import_react4.default.createElement("circle", { cx: "-9", cy: "7", r: "7" })));
}
function Feedback({ frame: f }) {
  const [active, set] = (0, import_react4.useState)(0);
  const labels = [f.forward || "影响对方", f.reverse || "反过来影响"];
  const colors = [blue2, violet];
  return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(Picture, { frame: f }, [f.a, f.b].map((n, i) => /* @__PURE__ */ import_react4.default.createElement("g", { key: i, transform: "translate(" + (i ? 328 : 72) + " 77)", color: colors[i] }, /* @__PURE__ */ import_react4.default.createElement("circle", { r: "34", fill: i ? "#efeeff" : sky, stroke: "currentColor", strokeWidth: "1.5" }), /* @__PURE__ */ import_react4.default.createElement(Glyph, { name: n, side: i }), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 0, y: 58, width: 116, bold: true }, n))), labels.map((s, i) => /* @__PURE__ */ import_react4.default.createElement("g", { key: i, opacity: active && active !== i + 1 ? 0.26 : 1 }, /* @__PURE__ */ import_react4.default.createElement("g", { transform: i ? "rotate(180 200 77)" : void 0, fill: "none", stroke: colors[i], strokeWidth: active === i + 1 ? 3.8 : 2.5 }, /* @__PURE__ */ import_react4.default.createElement("path", { className: active === i + 1 ? "cb-flowing" : "", d: "M111 62Q200 6 289 62" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M277 63l12-1-5-11" })), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 200, y: i ? 144 : 19, width: 170, size: 13, color: colors[i], bold: true }, s))), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 200, y: 82, color: "#516b85", size: 13 }, active ? "第 " + active + " 个方向" : "双向影响")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "cb-directions" }, ["一起看", f.a + " → " + f.b, f.b + " → " + f.a].map((v, i) => /* @__PURE__ */ import_react4.default.createElement("button", { key: i, type: "button", "aria-pressed": active === i, onClick: () => set(i) }, v))));
}
var grains = Array.from({ length: 7 }, () => []);
var state = 23;
for (let y = 0; y < 45; y++) for (let x = 0; x < 50; x++) {
  state = state * 16807 % 2147483647;
  grains[state % 7].push("M" + 2 * x + " " + 2 * y + "h2v2h-2z");
}
var texture = /* @__PURE__ */ import_react4.default.createElement("g", { shapeRendering: "crispEdges" }, grains.map((p, i) => /* @__PURE__ */ import_react4.default.createElement("path", { key: i, d: p.join(""), fill: ["#153859", "#305983", "#658eb0", "#93b4ce", "#b3cde2", "#d8edfb", "#fff"][i] })));
function Landscape({ x, noise, reverse }) {
  return /* @__PURE__ */ import_react4.default.createElement("g", { transform: "translate(" + x + " 21)" }, /* @__PURE__ */ import_react4.default.createElement("rect", { width: "100", height: "90", fill: "#cceaff" }), /* @__PURE__ */ import_react4.default.createElement("circle", { cx: reverse ? 74 : 25, cy: "21", r: "10", fill: "#fff3c4" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: reverse ? "M0 54 35 16 73 57 88 47 100 56V90H0Z" : "M0 54 25 31 42 46 66 13 100 57V90H0Z", fill: "#679fc6" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: reverse ? "M22 30 35 16 50 32 35 27Z" : "M53 31 66 13 81 32 66 26Z", fill: "white" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M0 52Q21 48 45 60T100 54V90H0Z", fill: "#23557d" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M0 70Q29 67 58 71T100 70V90H0Z", fill: "#8ec6e5" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M11 78h18m8 5h17m20-6h16", stroke: "#d6f1ff", strokeWidth: "2" }), /* @__PURE__ */ import_react4.default.createElement("g", { opacity: noise }, texture), /* @__PURE__ */ import_react4.default.createElement("rect", { width: "100", height: "90", fill: "none", stroke: border }));
}
function Sampling({ report }) {
  const [step, set] = (0, import_react4.useState)(2);
  (0, import_react4.useLayoutEffect)(() => report?.("多步路径当前第 " + step + " 次更新，共 3 次。一步路径只更新 1 次。"), [step, report]);
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "cb-sampling" }, ["一步生成", "多步生成"].map((label, row) => /* @__PURE__ */ import_react4.default.createElement("div", { key: row, className: "cb-lane" }, /* @__PURE__ */ import_react4.default.createElement("b", null, label), /* @__PURE__ */ import_react4.default.createElement("svg", { viewBox: "0 0 448 100", role: "img", "aria-label": label + "，" + (row ? "逐次减少噪声" : "直接得到结果") }, row ? [0, 1, 2].map((i) => /* @__PURE__ */ import_react4.default.createElement("path", { key: i, d: "M" + (104 + 116 * i) + " 49h12", stroke: border, strokeWidth: "2" })) : /* @__PURE__ */ import_react4.default.createElement("path", { d: "M104 49H345", stroke: border, strokeDasharray: "5 5", strokeWidth: "2" }), (row ? [0, 1, 2, 3] : [0, 3]).map((i) => /* @__PURE__ */ import_react4.default.createElement("g", { key: i, transform: "translate(" + (i * 116 + 4) + " 0)" }, i > 0 && /* @__PURE__ */ import_react4.default.createElement("path", { d: "M-10 45l5 4-5 4", fill: "none", stroke: blue2, strokeWidth: "2.5" }), /* @__PURE__ */ import_react4.default.createElement("g", { transform: "translate(0 -17)", opacity: row && i > step ? 0.22 : 1 }, /* @__PURE__ */ import_react4.default.createElement(Landscape, { x: 0, noise: [1, 0.74, 0.37, 0][i], reverse: true })), row === 1 && step === i && /* @__PURE__ */ import_react4.default.createElement("rect", { x: "-2", y: "2", width: "104", height: "94", rx: "3", fill: "none", stroke: blue2, strokeWidth: "3" }))), !row && /* @__PURE__ */ import_react4.default.createElement("g", null, /* @__PURE__ */ import_react4.default.createElement("rect", { x: "161", y: "31", width: "126", height: "36", rx: "18", fill: sky }), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 224, y: 55, size: 17, bold: true, color: blue2 }, "直接输出"))))), /* @__PURE__ */ import_react4.default.createElement("label", { className: "cb-scrub" }, "多步路径", /* @__PURE__ */ import_react4.default.createElement("input", { type: "range", min: "0", max: "3", step: "1", "aria-label": "多步更新次数", value: step, onChange: (e) => set(+e.target.value) }), /* @__PURE__ */ import_react4.default.createElement("output", null, step, " / 3")), /* @__PURE__ */ import_react4.default.createElement("p", null, ["从同一份噪声出发。", "第一次更新得到一个粗略结果。", "第二次更新可以参考上一步留下的轮廓。", "第三次更新得到示意图。每多一步，都需要再计算一次。"][step]));
}
function Noise({ frame: f, report }) {
  const [amount, set] = (0, import_react4.useState)(50);
  const reverse = f.scene === "denoise";
  const level = reverse ? 100 - amount : amount;
  (0, import_react4.useLayoutEffect)(() => report?.((reverse ? "去噪" : "加噪") + "进度 " + amount + "%"), [amount, reverse, report]);
  return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(Picture, { frame: f }, [0, 1, 2].map((i) => /* @__PURE__ */ import_react4.default.createElement(Landscape, { key: i, x: 12 + 138 * i, noise: i === 1 ? level / 100 : Number(reverse ? i === 0 : i === 2), reverse })), [122, 260].map((x) => /* @__PURE__ */ import_react4.default.createElement("path", { key: x, d: "M" + x + " 66h18m-6-6 6 6-6 6", stroke: blue2, strokeWidth: "2", fill: "none" })), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 62, y: 140 }, f.a), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 200, y: 140, color: blue2, bold: true }, reverse ? "逐步去噪" : "逐步加噪"), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 338, y: 140 }, f.b)), /* @__PURE__ */ import_react4.default.createElement(Slider, { label: reverse ? "去噪进度" : "加噪进度", value: amount, set }));
}
function Slider({ label, value, set }) {
  return /* @__PURE__ */ import_react4.default.createElement("label", { className: "cb-scrub" }, label, /* @__PURE__ */ import_react4.default.createElement("input", { type: "range", "aria-label": label, min: "0", max: "100", value, onChange: (e) => set(+e.target.value) }), /* @__PURE__ */ import_react4.default.createElement("output", null, value, "%"));
}
function Pose({ frame: f }) {
  const [bend, set] = (0, import_react4.useState)(80);
  const arm = f.scene === "hinge";
  return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(Picture, { frame: f }, [0, 1].map((i) => /* @__PURE__ */ import_react4.default.createElement("g", { key: i, transform: "translate(" + (96 + i * 208) + " 93)" }, arm ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M-78-10Q-60-19-35-12L0-8V9L-62 14Q-87 16-78-10Z", fill: "#aad7f3", stroke: ink, strokeWidth: "2" }), /* @__PURE__ */ import_react4.default.createElement("g", { transform: "rotate(" + -i * bend * 1.12 + ")" }, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M0-9Q20-13 52-5L66-12Q72-13 67-6L80-6Q87-3 81 1Q84 7 70 10L52 6Q27 12 0 9Z", fill: "#e1f2ff", stroke: ink, strokeWidth: "2" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M48-6v12", stroke: blue2, strokeWidth: "5" }))) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M-79-9Q-75-47-51-26T-25-10L0 0", stroke: "#82bce6", fill: "none", strokeWidth: "12" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M-79-9Q-75-47-51-26T-25-10L0 0", stroke: ink, fill: "none", strokeWidth: "2" }), /* @__PURE__ */ import_react4.default.createElement("g", { transform: "rotate(" + -i * bend * 0.95 + ")" }, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M0 0C30-11 21 26 43 10S48-28 70-12", stroke: "#8e86c7", strokeWidth: "12", fill: "none" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M0 0C30-11 21 26 43 10S48-28 70-12", stroke: "#534c8e", strokeWidth: "2", fill: "none" }), /* @__PURE__ */ import_react4.default.createElement("circle", { cx: "70", cy: "-12", r: "7", fill: "white", stroke: violet, strokeWidth: "3" }))), /* @__PURE__ */ import_react4.default.createElement("circle", { r: "8", fill: "white", stroke: blue2, strokeWidth: "3" }), /* @__PURE__ */ import_react4.default.createElement("circle", { r: "3", fill: blue2 }), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 0, y: 50, width: 160, bold: true }, i ? f.b : f.a))), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M185 75h30m-8-8 8 8-8 8", stroke: blue2, strokeWidth: "2", fill: "none" })), /* @__PURE__ */ import_react4.default.createElement(Slider, { label: arm ? "屈肘程度" : "转动程度", value: bend, set }));
}
function Node({ x, y, text, accent: accent2 = false }) {
  return /* @__PURE__ */ import_react4.default.createElement("g", { transform: "translate(" + x + " " + y + ")" }, /* @__PURE__ */ import_react4.default.createElement("rect", { x: "-56", y: "-22", width: "112", height: "44", rx: "12", stroke: accent2 ? blue2 : border, strokeWidth: "1.6", fill: accent2 ? sky : "#fff" }), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 0, y: 5, width: 100, bold: true }, text));
}
function Relation({ frame: f }) {
  const { a, b, middle: m, scene } = f;
  const combine = scene === "merge";
  const compare = scene === "compare";
  const link = scene === "pair";
  return /* @__PURE__ */ import_react4.default.createElement(Picture, { frame: f }, m && (scene === "split" || combine) ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M126 80H200V36H274M200 80V124H274", stroke: blue2, strokeWidth: "2", fill: "none" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: combine ? "M136 73l-9 7 9 7" : "M264 29l9 7-9 7M264 117l9 7-9 7", stroke: blue2, strokeWidth: "2", fill: "none" }), /* @__PURE__ */ import_react4.default.createElement(Node, { x: 70, y: 80, text: combine ? b : a, accent: true }), /* @__PURE__ */ import_react4.default.createElement(Node, { x: 330, y: 36, text: combine ? a : b }), /* @__PURE__ */ import_react4.default.createElement(Node, { x: 330, y: 124, text: m })) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(Node, { x: 70, y: 75, text: a }), /* @__PURE__ */ import_react4.default.createElement(Node, { x: 330, y: 75, text: b, accent: true }), compare ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M200 29v97", stroke: border, strokeDasharray: "4 4" }), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 70, y: 124 }, f.forward), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 330, y: 124 }, f.reverse)) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M126 75H274", stroke: blue2, strokeWidth: "2" }), m && !link && /* @__PURE__ */ import_react4.default.createElement("path", { d: "M134 69l8 6-8 6", stroke: blue2, strokeWidth: "2", fill: "none" }), !link && /* @__PURE__ */ import_react4.default.createElement("path", { d: "M264 68l9 7-9 7", stroke: blue2, strokeWidth: "2", fill: "none" }), m ? /* @__PURE__ */ import_react4.default.createElement(Node, { x: 200, y: 75, text: m }) : /* @__PURE__ */ import_react4.default.createElement(Label, { x: 200, y: 58 }, f.forward || (link ? "关联" : "")), scene === "cycle" && /* @__PURE__ */ import_react4.default.createElement("path", { d: "M330 99C330 164 70 164 70 99m-6 8 6-8 6 8", stroke: violet, strokeWidth: "2", fill: "none" }))));
}
function Alignment({ frame: f }) {
  const fixed = f.scene === "conserve";
  const rows2 = f.scene === "versions" ? ["清晨风很轻", "傍晚风渐大"] : fixed ? ["ADKLG", "CQKSA", "TDKYT", "LSKAV"] : ["ATGCA", "A–GCA", "ATG–A"];
  return /* @__PURE__ */ import_react4.default.createElement(Picture, { frame: f }, rows2.map((s, i) => /* @__PURE__ */ import_react4.default.createElement("g", { key: i, transform: "translate(0 " + (fixed ? 8 + 37 * i : 15 + 47 * i) + ")" }, /* @__PURE__ */ import_react4.default.createElement(Label, { x: 55, y: 21, width: 85 }, i === 0 ? f.a : i === 1 ? f.b : (fixed ? "物种" : "序列") + (i === 2 ? "丙" : "丁")), [...s].map((ch, j) => /* @__PURE__ */ import_react4.default.createElement("g", { key: j, transform: "translate(" + (112 + j * 52) + " 0)" }, /* @__PURE__ */ import_react4.default.createElement("rect", { width: "43", height: "31", rx: "6", fill: j === 2 ? sky : "white", stroke: j === 2 ? blue2 : border }), /* @__PURE__ */ import_react4.default.createElement(Label, { x: 21, y: 21, color: j === 2 ? blue2 : ink, bold: true }, ch))))));
}
function special(scene) {
  if (scene === "sampling") return Sampling;
  if (scene === "feedback") return Feedback;
  if (["noise", "denoise"].includes(scene)) return Noise;
  if (["hinge", "pose"].includes(scene)) return Pose;
  if (["conserve", "sequence", "versions"].includes(scene)) return Alignment;
  if (["change", "flow", "cycle", "split", "merge", "pair", "compare"].includes(scene)) return Relation;
  return null;
}

// src/Diagram.jsx
var ink2 = "#325e80";
var mid = "#88c6f1";
var light = "#d7eeff";
var accent = "#3685bc";
var edge = "#245880";
function Dot({ x, y, r = 9, on = false }) {
  return /* @__PURE__ */ import_react5.default.createElement("circle", { cx: x, cy: y, r, fill: on ? accent : light, stroke: on ? edge : ink2, strokeWidth: "2" });
}
function Arrow2() {
  return /* @__PURE__ */ import_react5.default.createElement("path", { d: "M173 80h52m-8-7 8 7-8 7", fill: "none", stroke: ink2, strokeWidth: "2" });
}
function Shape({ scene }) {
  switch (scene) {
    case "shop":
    case "tool":
    case "rope":
    case "fog":
    case "earbud":
    case "residue":
      return /* @__PURE__ */ import_react5.default.createElement(ExampleShape, { scene });
    case "door":
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M44 137H355M62 137V41L166 19l104 22v96", fill: light, stroke: ink2, strokeWidth: "3" }), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M51 43l115-26 115 26", stroke: ink2, strokeWidth: "7", fill: "none" }), [83, 135, 187, 239].map((x) => /* @__PURE__ */ import_react5.default.createElement("g", { key: x }, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M" + x + " 51h-11v22h24V51z", fill: "#fff", stroke: ink2, strokeWidth: "2" }), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M" + x + " 51v22", stroke: mid, strokeWidth: "2" }))), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M142 137V87h48v50", fill: ink2 }), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M166 90v47", stroke: mid, strokeWidth: "2" }), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M221 103 292 67M221 103l71 10", stroke: edge, strokeDasharray: "4 4", fill: "none" }), /* @__PURE__ */ import_react5.default.createElement("rect", { x: "205", y: "95", width: "26", height: "16", rx: "3", fill: accent, stroke: edge, strokeWidth: "2" }), /* @__PURE__ */ import_react5.default.createElement("circle", { cx: "315", cy: "89", r: "39", fill: "#f5fbff", stroke: edge, strokeWidth: "2" }), /* @__PURE__ */ import_react5.default.createElement("rect", { x: "287", y: "71", width: "56", height: "36", rx: "6", fill: accent }), /* @__PURE__ */ import_react5.default.createElement("text", { x: "315", y: "96", fontSize: "21", fontWeight: "700", fill: "#fff", textAnchor: "middle" }, "12"));
    case "dock":
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M66 88C38 57 83 20 120 35C151 4 194 23 199 46C229 36 246 48 243 68L230 84Q245 104 226 116Q215 139 177 125Q139 155 112 127Q65 139 66 88Z", fill: light, stroke: ink2, strokeWidth: "3" }), /* @__PURE__ */ import_react5.default.createElement("g", { fill: "none", stroke: mid, strokeWidth: "5", strokeLinecap: "round" }, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M82 86Q93 48 111 71T139 102T163 68T204 79T184 111" }), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M112 111Q132 83 126 55T162 51T194 46" })), /* @__PURE__ */ import_react5.default.createElement("g", { className: "cb-approach" }, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M252 62l42 32 39-51m-39 51 23 37", fill: "none", stroke: ink2, strokeWidth: "19", strokeLinejoin: "round", strokeLinecap: "round" }), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M252 62l42 32 39-51m-39 51 23 37", fill: "none", stroke: mid, strokeWidth: "11", strokeLinejoin: "round", strokeLinecap: "round" })), [[222, 48], [237, 56], [239, 71]].map(([x, y]) => /* @__PURE__ */ import_react5.default.createElement(Dot, { key: x, x, y, on: true, r: 8 })), /* @__PURE__ */ import_react5.default.createElement("circle", { cx: "231", cy: "61", r: "29", fill: "none", stroke: edge, strokeWidth: "1.8", strokeDasharray: "4 4" }));
    case "fold": {
      const p = "256,55 256,90 291,105 325,88 326,51 292,34 287,69";
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement(Arrow2, null), ["28,80 50,80 72,80 94,80 116,80 138,80 160,80", p].map((s, i) => /* @__PURE__ */ import_react5.default.createElement("g", { key: s, className: i ? "cb-in" : "" }, /* @__PURE__ */ import_react5.default.createElement("polyline", { points: s, stroke: ink2, strokeWidth: "5", strokeLinejoin: "round", fill: "none" }), s.split(" ").map((v, k) => /* @__PURE__ */ import_react5.default.createElement(Dot, { key: k, x: v.split(",")[0], y: v.split(",")[1], on: k === 0 || k === 6 })))));
    }
    case "pocket":
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M65 58h86c11 0 5 48 49 48s38-48 49-48h86q25 71-33 76H98Q45 129 65 58Z", fill: light, stroke: ink2, strokeWidth: "3" }), /* @__PURE__ */ import_react5.default.createElement("circle", { className: "cb-drop", cx: "200", cy: "63", r: "34", fill: accent, stroke: edge, strokeWidth: "3" }), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M184 55q3-8 12-9", fill: "none", stroke: "#ffffff", strokeWidth: "6", strokeLinecap: "round" }));
    case "beads":
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M40 56Q200 151 360 56", fill: "none", stroke: ink2, strokeWidth: "5" }), Array.from({ length: 11 }, (_, k) => /* @__PURE__ */ import_react5.default.createElement(Dot, { key: k, x: 40 + 32 * k, y: 56 + 190 * k * (10 - k) / 100, r: 15, on: k === 7 })), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M264 40v27l-5-6m5 6 5-6", fill: "none", stroke: edge, strokeWidth: "2.5" }));
    case "match":
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, [0, 1].map((i) => /* @__PURE__ */ import_react5.default.createElement("g", { key: i }, Array.from({ length: 8 }, (_, k) => k === 2 && i === 1 ? /* @__PURE__ */ import_react5.default.createElement("path", { key: k, d: "M132 109h16", stroke: ink2, strokeWidth: "3" }) : /* @__PURE__ */ import_react5.default.createElement("rect", { key: k, x: 45 + k * 40, y: 36 + i * 56, width: "30", height: "32", rx: "6", fill: k === 5 ? accent : (k + i) % 3 ? light : mid, stroke: ink2, strokeWidth: "1.6" })))), /* @__PURE__ */ import_react5.default.createElement("rect", { x: "240", y: "26", width: "40", height: "108", rx: "10", stroke: edge, strokeWidth: "2", strokeDasharray: "5 4", fill: "none" }));
    case "map":
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("rect", { x: "46", y: "45", width: "102", height: "70", rx: "12", fill: light, stroke: ink2, strokeWidth: "3" }), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M60 65h74M60 80h60M60 95h47", stroke: ink2, strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ import_react5.default.createElement(Arrow2, null), /* @__PURE__ */ import_react5.default.createElement("path", { d: "M254 30v95h101M254 62h59v63", fill: "none", stroke: ink2, strokeWidth: "2", strokeDasharray: "4 2" }), /* @__PURE__ */ import_react5.default.createElement(Dot, { x: "313", y: "62", on: true, r: 12 }));
    case "group":
    case "highlight":
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("ellipse", { cx: "199", cy: "80", rx: "147", ry: "63", fill: "#eaf6ff", stroke: ink2, strokeWidth: "2" }), Array.from({ length: 21 }, (_, i) => /* @__PURE__ */ import_react5.default.createElement(Dot, { key: i, x: 91 + i % 7 * 35, y: 49 + Math.floor(i / 7) * 31, r: 11, on: i === 12 || i === 11 || scene === "group" && (i === 4 || i === 5) })), /* @__PURE__ */ import_react5.default.createElement("rect", { x: "209", y: scene === "group" ? 29 : 59, width: "78", height: scene === "group" ? 72 : 42, rx: "21", fill: "none", stroke: edge, strokeWidth: "2", strokeDasharray: "4 3" }));
    case "path":
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M75 98C164 148 199 27 323 52", fill: "none", stroke: ink2, strokeDasharray: "8 7", strokeWidth: "3" }), /* @__PURE__ */ import_react5.default.createElement(Dot, { x: "75", y: "98", r: 21 }), /* @__PURE__ */ import_react5.default.createElement("circle", { cx: "323", cy: "52", r: "43", fill: "#91c0ff", fillOpacity: ".45" }), /* @__PURE__ */ import_react5.default.createElement(Dot, { x: "323", y: "52", r: 17, on: true }));
    default:
      return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("path", { d: "M118 80H282", stroke: ink2, strokeWidth: "6" }), /* @__PURE__ */ import_react5.default.createElement(Dot, { x: "118", y: "80", r: 43 }), /* @__PURE__ */ import_react5.default.createElement(Dot, { x: "282", y: "80", r: 43, on: true }));
  }
}
function Diagram({ frame, report }) {
  const Visual = special(frame.scene);
  if (Visual) return /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-diagram cb-visual", "data-scene": frame.scene }, /* @__PURE__ */ import_react5.default.createElement(Visual, { frame, report }));
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-diagram", "data-scene": frame.scene }, /* @__PURE__ */ import_react5.default.createElement("svg", { viewBox: "0 0 400 160", role: "img", "aria-label": frame.a + " 与 " + frame.b, strokeLinejoin: "round" }, /* @__PURE__ */ import_react5.default.createElement(Shape, { scene: frame.scene })), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-legend" }, frame.scene === "dock" ? /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("span", null, frame.a), /* @__PURE__ */ import_react5.default.createElement("span", null, "接触区"), /* @__PURE__ */ import_react5.default.createElement("em", null, "Y 形 · ", frame.b)) : ["fold", "match", "rope", "shop"].includes(frame.scene) ? /* @__PURE__ */ import_react5.default.createElement("em", null, frame.scene === "match" ? "上排" : "左侧", " · ", frame.a, "　 ", frame.scene === "match" ? "下排" : "右侧", " · ", frame.b) : /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("span", null, frame.a), /* @__PURE__ */ import_react5.default.createElement("span", null, frame.b))));
}

// core.js
var key = (s) => s.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
var short = (s, n) => typeof s === "string" && s.trim().length <= n ? s.trim() : "";
function doubtsOf(list2) {
  const out = [], seen = /* @__PURE__ */ new Set();
  if (Array.isArray(list2)) for (const s of list2) {
    const label = short(s, 33).replace(/[?？。！!]+$/u, "").trim();
    if (!label || label.length > 32 || seen.has(key(label))) continue;
    seen.add(key(label));
    out.push(label + "？");
    if (out.length === 2) break;
  }
  return out.length >= 2 ? out : [];
}
function pointsOf(list2) {
  const out = [];
  if (Array.isArray(list2)) for (const p of list2) {
    const title = short(p?.title, 36), text = short(p?.text, 240);
    if (text && !out.some((v) => v.text === text)) out.push({ title, text });
    if (out.length === 3) break;
  }
  return out;
}

// src/style.css
var style_default = `.cb{color-scheme:light;--ink:#203c56;--dim:#597086;--sea:#246fa5;--line:#d7e7f3;--mist:#f5fbff;--paper:#fff;--warm:#245880;color:var(--ink);background:var(--paper);font:15px/1.65 "Microsoft YaHei UI","PingFang SC",sans-serif;width:100%;max-width:740px;min-width:0;margin:6px 0;box-sizing:border-box;overflow-wrap:anywhere;container-type:inline-size;text-align:left;white-space:normal}
.cb *{box-sizing:border-box}
.cb h2,.cb p,.cb details,.cb form{margin:0;padding:0}
.cb h2{color:var(--ink);font-size:25px;line-height:1.4;font-weight:700}
.cb h2 span{font:500 19px Georgia,serif;color:var(--dim);margin-left:4px}
.cb small{font-size:13px;color:var(--dim);line-height:1.5}
.cb button,.cb select,.cb input{appearance:auto;font:inherit;font-size:14px;line-height:1.45;color:var(--ink);border:1px solid var(--line);background:var(--paper);border-radius:9px;cursor:pointer;padding:7px 14px;min-height:34px;min-width:0}
.cb input{cursor:text;flex:1}
.cb button:hover:not(:disabled),.cb button[aria-pressed=true]{background:var(--mist);color:var(--sea);border-color:var(--sea)}
.cb :focus-visible{outline:3px solid #3685bc;outline-offset:2px}
.cb button:disabled{opacity:.47;cursor:default}
.cb button.cb-primary{background:#327dad;color:var(--paper);border-color:transparent;font-weight:600}
.cb button.cb-primary:hover:not(:disabled){background:#245880;color:white}
.cb .cb-header,.cb .cb-heading,.cb .cb-actions,.cb .cb-samplefoot,.cb form{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.cb .cb-header{margin:0 0 16px}
.cb .cb-header b{font-size:19px}
.cb .cb-header b+small{margin-left:12px}
.cb .cb-brief{margin:7px 0 16px;font-size:16px}
.cb-stage{margin:14px 0;border:1px solid var(--line);border-radius:15px;background:var(--mist);overflow:hidden}
.cb .cb-stage h3{margin:0;padding:15px 20px 6px;font:600 16px/1.55 "Microsoft YaHei UI",sans-serif;color:var(--ink)}
.cb-diagram{min-height:180px;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:12px}
.cb-diagram{background:linear-gradient(#f5fbff,#fff 55%,#f5fbff);color:#24435f}
.cb-diagram svg{display:block;width:100%;max-width:460px;max-height:184px}
.cb-legend em{font-style:normal}.cb-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;align-items:center;font-size:13px;color:#476883;text-align:center}
.cb-legend span:before{display:inline-block;content:'';width:9px;height:9px;border-radius:50%;margin-right:6px;background:#88c6f1}
.cb-legend span+span:before{background:#3685bc}
.cb .cb-caption{margin:0;padding:12px 19px 14px;font-size:14px;background:white;border-top:1px solid var(--line);color:#37536f;text-wrap:pretty}
.cb-quote{border-left:3px solid var(--sea);margin:12px 0;padding:10px 14px;background:var(--paper);max-width:100%;white-space:pre-wrap}
.cb-quote div{font:17px/1.6 Georgia,"Microsoft YaHei",serif}
.cb-quote mark{background:#d7eeff;color:#245880;padding:1px 2px}
.cb .cb-history{margin-top:12px}
.cb summary{cursor:pointer;color:var(--sea);font-size:14px}
.cb strong{font-size:14px;color:var(--sea);font-weight:700}
.cb [role=alert]{color:#b13232}
.cb [role=status]{padding:10px 14px;border-radius:9px;background:var(--mist);margin:8px 0;color:var(--sea)}
.cb-reader>section[hidden],.cb-book .cb-reader[data-follow=true]+.cb-actions,
.cb-saved:has(>.cb-reader[data-follow=true])>.cb-header,.cb-saved>.cb-reader[data-follow=true]+details{display:none!important}
.cb .cb-points{margin-top:21px}
.cb .cb-points h3{color:var(--sea);font:700 15px/1.5 "Microsoft YaHei UI",sans-serif;margin:0 0 9px;display:flex;align-items:center;gap:8px}
.cb-points h3:before{content:'';width:4px;height:15px;border-radius:2px;background:#69b5e7}
.cb-points ul{padding:0;margin:0;list-style:none}
.cb-points li{font-size:14px;color:#39566f;line-height:1.8;padding-left:15px;position:relative;text-wrap:pretty}
.cb-points li:before{content:'';position:absolute;left:0;top:10px;width:5px;height:5px;border-radius:50%;background:#87bfe6}
.cb-points li+li{margin-top:8px}
.cb-points b{color:var(--ink);font-weight:700;margin-right:9px}
.cb-guide,.cb-step{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:16px 0 8px;scroll-margin-bottom:22px}
.cb-guide .cb-help,.cb-options button{display:inline-flex;align-items:center;gap:5px;color:#1c6096;font-size:14px;font-weight:700;line-height:1.55;background:#edf7ff;border-color:#afd5ef;min-height:36px;white-space:normal;text-align:left}
.cb-guide .cb-help{background:#2675af;color:white;border-color:transparent;padding:7px 12px}
.cb-guide .cb-help:hover:not(:disabled),.cb-guide .cb-help[aria-expanded=true]{color:white;background:#1d6294}
.cb-help[aria-expanded=true] svg{transform:rotate(180deg)}
.cb-options{display:flex;gap:8px;flex-wrap:wrap;width:100%}
.cb-options button:hover:not(:disabled){background:#dcefff;color:#124c79}
.cb-guide [role]{flex-basis:100%}
.cb-guide small{flex:1;min-width:150px}
.cb-step{margin:0 0 14px;color:var(--sea);font-size:14px}
.cb .cb-return{scroll-margin-top:80px;color:var(--sea)}
.cb-end{display:block;margin-top:16px}
.cb .cb-actions,.cb .cb-samplefoot{margin-top:12px}

.cb .cb-rows{max-height:410px;overflow:auto}
.cb .cb-rows button{display:flex;width:100%;text-align:left;align-items:center;justify-content:space-between;gap:8px;border-radius:0;border-width:0 0 1px;padding:11px 4px}
.cb-rows small{display:block}
.cb-rows button>small{flex:none}
.cb-main{min-width:0}
.cb select{width:100%;margin-bottom:18px}
@container (max-width:500px){
  .cb .cb-header small{display:block;margin:2px 0}
  .cb button{padding:6px 10px}
  .cb .cb-caption{padding:10px 12px;text-align:left}
  .cb .cb-header b{font-size:18px}
  .cb .cb-legend{gap:10px}
}
@media(prefers-reduced-motion:no-preference){
 .cb-approach{animation:cbjoin .75s ease-out both}.cb-drop{animation:cbdrop .6s ease-out both}
 @keyframes cbjoin{from{transform:translate(48px,-18px)}}
 @keyframes cbdrop{from{transform:translateY(-36px)}}
}
.cb .cb-quote .cb-reading{font:15px/1.7 "Microsoft YaHei UI",sans-serif;margin-top:10px}.cb-reading p+p,.cb-reading details{margin-top:8px}

.cb .cb-scrub,.cb-directions{display:flex;align-items:center;justify-content:center;gap:10px;font-size:13px;color:#3d6281}
.cb .cb-scrub{width:min(98%,375px);padding:4px 0;white-space:nowrap}
.cb .cb-scrub input[type=range]{min-width:0;width:60%;padding:0;min-height:20px;accent-color:#3685bb;cursor:ew-resize}
.cb-scrub output{min-width:39px;text-align:right;font-variant-numeric:tabular-nums}
.cb-directions{flex-wrap:wrap;gap:6px}
.cb .cb-directions button{padding:4px 10px;font-size:13px;min-height:30px;max-width:100%;white-space:normal}
.cb .cb-directions button[aria-pressed=true]{background:#e0f2ff;border-color:#90c4e9}
.cb-book form{margin-bottom:12px}
.cb .cb-book>.cb-header{margin-bottom:12px}
.cb .cb-rows{margin-top:6px}
.cb .cb-rows button span{min-width:0;white-space:normal}
@media(prefers-reduced-motion:no-preference){.cb-flowing{stroke-dasharray:8 6;animation:cbFlow .8s linear 2}@keyframes cbFlow{to{stroke-dashoffset:-28}}}

.cb .cb-ask{width:100%;display:flex;flex-wrap:nowrap;align-items:flex-end;gap:10px;padding:10px 11px;background:#f7fbff;border:1px solid #c7deef;border-radius:12px;margin:2px 0 0}
.cb .cb-ask:focus-within{border-color:#579fd3;box-shadow:0 0 0 3px #ebf6ff}
.cb .cb-ask textarea{appearance:none;font:14px/1.6 "Microsoft YaHei UI",sans-serif;color:var(--ink);border:0;outline:none;flex:1;min-width:0;padding:2px 3px;margin:0;resize:vertical;background:transparent;min-height:46px;max-height:170px}
.cb .cb-ask textarea::placeholder{color:#657e96}
.cb .cb-ask button{flex-shrink:0;font-weight:700}
.cb .cb-ask button:disabled{background:#dcebf7;color:#536d84;opacity:1}
.cb-step b{flex:1;min-width:130px}
.cb .cb-brief{margin-bottom:9px;text-wrap:pretty}
.cb-card>.cb-reading{color:#37536f}
.cb-sampling{width:100%;max-width:540px;display:grid;gap:10px;justify-items:center;padding:2px 0 5px}
.cb-lane{display:flex;width:100%;align-items:center;gap:8px}
.cb-lane b{font-size:14px;color:#245880;flex-shrink:0}
.cb .cb-lane svg{width:100%;min-width:0;max-height:none}
.cb-sampling p{font-size:14px;color:var(--ink)}
@container (max-width:450px){.cb-lane{display:block}.cb-lane b{display:block;font-size:13px;margin-bottom:4px}}
`;

// src/composition.css
var composition_default = `.cb .cb-reading{margin:14px 0;line-height:1.8}
.cb .cb-mask{padding:9px 20px 16px}
.cb .cb-track{display:flex;justify-content:center;gap:7px;flex-wrap:wrap;margin:2px auto 12px}
.cb .cb-track button{display:grid;place-items:center;flex:1;max-width:108px;min-width:42px;padding:0 6px;height:auto;min-height:47px;color:#1e6291;background:#dceffe;border-color:#b3d9f2;font-size:16px;font-weight:600;white-space:normal;overflow-wrap:anywhere}
.cb .cb-track button span{display:grid;place-items:center;max-width:100%;min-width:0}
.cb .cb-track button[data-visible="0"]{background:repeating-linear-gradient(130deg,#f3f7fa,#f3f7fa 5px,#e8eff5 5px,#e8eff5 7px);color:#758ca1;border:1px dashed #b6c9d7}
.cb .cb-track button[aria-pressed=true]{background:#2477b2;border-color:#2477b2;color:white;box-shadow:0 3px 7px #44779520}
.cb .cb-track button[data-visible="0"][aria-pressed=true]{box-shadow:0 0 0 2px #277aaf;color:#276795}
.cb .cb-track button:hover:not(:disabled){border-color:#2477b2;box-shadow:0 0 0 2px #cbe7f9}
.cb-transport{display:flex;justify-content:center;align-items:center;gap:16px;font-size:14px;color:#536e85;font-variant-numeric:tabular-nums}
.cb-transport b{color:#146798}
.cb .cb-transport button{display:grid;place-items:center;padding:0;width:32px;height:30px;min-height:30px;font:22px/1 Arial;border-radius:8px}
.cb-matrix-wrap{display:flex;gap:22px;align-items:center;margin-top:15px;padding-top:12px;border-top:1px solid #dcebf6}
.cb-matrix{min-width:0;flex:1.5}
.cb-columns,.cb .cb-matrix button{display:grid;grid-template-columns:minmax(40px,1.3fr) repeat(var(--count), minmax(0,1fr));align-items:stretch;gap:4px;min-height:0;border:0;width:100%;font-size:13px;padding:2px 4px;border-radius:6px;background:transparent;color:#466885;text-align:center;white-space:normal}
.cb-matrix span{display:grid;place-items:center;min-width:0;overflow-wrap:anywhere;line-height:1.3}
.cb-columns{padding-bottom:6px}
.cb .cb-matrix button[aria-pressed=true]{background:#d9edfc;color:#145987;font-weight:700}
.cb .cb-matrix button:hover:not(:disabled){background:#e5f1ff}
.cb-matrix i,.cb-key span:before{border-radius:4px;background:#e6eef5;min-height:21px}
.cb-matrix i[data-visible="1"]{background:#a6d5f5}
.cb-matrix [aria-pressed=true] i[data-visible="1"]{background:#468ec4}
.cb-matrix [aria-pressed=true] i[data-visible="0"]{background:#f8fcff}
.cb-matrix i[data-current=true]{outline:2px solid #125586;outline-offset:-2px}
.cb-readout{flex:1;min-width:0;line-height:1.7}
.cb .cb-readout p{margin:4px 0;font-size:14px}
.cb-key{display:flex;gap:16px;font-size:13px;color:#4c677d;margin:10px 0 3px}
.cb-key span:before{display:inline-block;content:'';width:14px;min-height:12px;margin-right:6px;vertical-align:-1px;background:#68b3e9}
.cb-key span+span:before{background:#e6eef5;box-shadow:inset 0 0 0 1px #cbdce8}
.cb .cb-modes{display:flex;justify-content:center;gap:7px;flex-wrap:wrap;padding:9px 10px 4px}
.cb .cb-modes button[aria-pressed=true]{background:#2777b0;color:white;font-weight:600}
.cb-scroll{overflow-x:auto;overscroll-behavior:contain}
.cb-scroll svg{display:block;margin:auto;max-height:600px}
.cb-vertex{cursor:pointer;outline:none}
.cb .cb-vertex:focus-visible>g,.cb-vertex:hover>g{stroke-width:3}
.cb-inspect{min-height:44px;color:#265a80;text-align:center;padding:6px 16px 14px;font-size:14px}
.cb .cb-inspect button{padding:2px 7px;min-height:24px;font-size:13px}
@media(prefers-reduced-motion:no-preference){.cb-vertex{transition:transform .26s ease,opacity .18s ease}.cb-matrix i,.cb-track button{transition:background-color .18s ease}}
@container (max-width:540px){
 .cb h2 span{display:block;margin:2px 0 0;font-size:17px}
 .cb .cb-stage h3{padding:12px 12px 5px}
 .cb .cb-mask{padding:7px 10px 12px}
 .cb .cb-track{gap:4px}
 .cb .cb-track button{padding:0 3px;min-width:35px;min-height:39px;font-size:14px}
 .cb-matrix-wrap{flex-direction:column;align-items:stretch;gap:13px}
 .cb .cb-matrix button,.cb-columns{font-size:12px;gap:3px;padding:2px}
 .cb .cb-transport{gap:8px;font-size:13px}
 .cb .cb-inspect{font-size:13px}
 .cb-matrix i{min-height:18px}
}
`;

// src/View.jsx
var css = style_default + composition_default;
function Quote({ item }) {
  const [evidence, toggle] = (0, import_react6.useState)(false);
  const fragment = evidence && item.explanation?.anchor || item.focus;
  const i = item.sentence.indexOf(fragment);
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-quote" }, /* @__PURE__ */ import_react6.default.createElement("div", null, i < 0 ? item.sentence : /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, item.sentence.slice(0, i), /* @__PURE__ */ import_react6.default.createElement("mark", null, fragment), item.sentence.slice(i + fragment.length))), /* @__PURE__ */ import_react6.default.createElement("small", null, item.source || "未注明来源"), item.question && /* @__PURE__ */ import_react6.default.createElement("p", null, "提问　", item.question), item.explanation && /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-reading" }, /* @__PURE__ */ import_react6.default.createElement("p", null, item.explanation.back), item.explanation.anchor && /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", "aria-pressed": evidence, onClick: () => toggle(!evidence) }, evidence ? "标回概念词" : "定位判断用词 · " + item.explanation.anchor), item.explanation.boundary && /* @__PURE__ */ import_react6.default.createElement("p", null, /* @__PURE__ */ import_react6.default.createElement("strong", null, "判断边界　"), item.explanation.boundary), item.explanation.prerequisite && /* @__PURE__ */ import_react6.default.createElement("details", null, /* @__PURE__ */ import_react6.default.createElement("summary", null, "补一个前置概念"), item.explanation.prerequisite)));
}
function Figure({ frame, report }) {
  const dynamic = ["visibility", "canvas"].includes(frame.scene);
  return /* @__PURE__ */ import_react6.default.createElement("figure", { className: "cb-stage", "data-scene": frame.scene }, frame.title && /* @__PURE__ */ import_react6.default.createElement("h3", null, frame.title), dynamic ? /* @__PURE__ */ import_react6.default.createElement(Composition, { frame, report }) : /* @__PURE__ */ import_react6.default.createElement(Diagram, { frame, report }), frame.caption && /* @__PURE__ */ import_react6.default.createElement("figcaption", { className: "cb-caption" }, frame.caption));
}
function notes(c, back) {
  const points = pointsOf(c.points);
  if (points.length) return points;
  const legacy = [c.analogy, c.limit].filter(Boolean).join(" ");
  const text = legacy || back || c.brief;
  return [{ title: "", text }];
}
function describe(c, item, back, points, seen, root) {
  const figures = c.frames.map((f, i) => {
    const labels = new Map(f.nodes?.map((n) => [n.id, n.label]));
    const edges = f.edges?.map((e) => [labels.get(e.from), e.label || e.line, labels.get(e.to)].join(" ")).join("；");
    return [f.title, seen[i], f.rule, f.caption, f.a, f.b, [...labels.values()].join("、"), edges?.slice(0, 340)].filter(Boolean).join(" ");
  }).join("\n");
  return [
    c.brief,
    back,
    c.context,
    item?.question,
    root,
    figures,
    ...points.map((p) => p.title + " " + p.text),
    item?.sentence
  ].filter(Boolean).join("\n").slice(0, 5e3);
}
function Guide({ card, request, context, advance, turn }) {
  const [expanded, toggle] = (0, import_react6.useState)(false), [options, set] = (0, import_react6.useState)(() => doubtsOf(card.doubts));
  const [busy, wait] = (0, import_react6.useState)(""), [error, warn] = (0, import_react6.useState)("");
  const [draft, edit] = (0, import_react6.useState)("");
  const lock = (0, import_react6.useRef)(false), box = (0, import_react6.useRef)(null);
  (0, import_react6.useLayoutEffect)(() => {
    if (expanded) box.current?.scrollIntoView({ block: "nearest" });
  }, [expanded, options, busy, error]);
  async function run(question) {
    if (lock.current) return;
    lock.current = true;
    warn("");
    wait(question || "…");
    try {
      const result = request ? await request({ op: question ? "follow" : "suggest", topic: card.zh, summary: context(), question, turn, level: card.level || 2 }) : previewAnswer(card, question);
      if (!box.current) return;
      if (question) {
        if (!result?.zh || !Array.isArray(result.frames)) throw Error("没有收到新讲解，请再选一次。");
        advance(result, question);
      } else {
        const list2 = doubtsOf(result?.doubts);
        if (!list2.length) throw Error("暂时没有得到具体问题。");
        set(list2);
      }
    } catch (e) {
      warn(e.message || "暂时无法生成讲解，请重试。");
    } finally {
      lock.current = false;
      wait("");
    }
  }
  if (!request && !options.length) return /* @__PURE__ */ import_react6.default.createElement("small", { className: "cb-end" }, "离线示例到这里结束。在 DSH 里可以继续追问。");
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-guide", ref: box }, /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      "aria-expanded": expanded,
      className: "cb-help",
      disabled: !!busy,
      onClick: () => {
        toggle(!expanded);
        warn("");
        if (!expanded && !options.length && !draft.trim()) run();
      }
    },
    "没懂？",
    /* @__PURE__ */ import_react6.default.createElement("svg", { width: "14", height: "14", viewBox: "0 0 16 16", "aria-hidden": "true" }, /* @__PURE__ */ import_react6.default.createElement("path", { d: "m3 6 5 5 5-5", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }))
  ), expanded && /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("small", null, request ? "选一个问题，或直接写下你的疑惑。" : "选出没看懂的地方，试看下一张图。"), /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-options", role: "group", "aria-label": "哪里没懂" }, options.map((q) => /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", key: q, disabled: !!busy, onClick: () => run(q) }, q))), /* @__PURE__ */ import_react6.default.createElement("form", { className: "cb-ask", onSubmit: (e) => {
    e.preventDefault();
    if (request && draft.trim()) run(draft.trim());
  } }, /* @__PURE__ */ import_react6.default.createElement(
    "textarea",
    {
      "aria-label": "自己追问",
      rows: 2,
      maxLength: 600,
      disabled: !request || !!busy,
      value: draft,
      onChange: (e) => {
        edit(e.target.value);
        warn("");
      },
      onKeyDown: (e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
          e.preventDefault();
          if (request && draft.trim() && !busy) run(draft.trim());
        }
      },
      placeholder: request ? "用自己的话问，比如「这一步为什么有用？」" : "在 DSH 中可以输入自己的问题"
    }
  ), /* @__PURE__ */ import_react6.default.createElement("button", { type: "submit", className: "cb-primary", disabled: !request || !!busy || !draft.trim() }, "追问")), busy && /* @__PURE__ */ import_react6.default.createElement("p", { role: "status" }, busy === "…" ? "正在整理可能的疑问…" : "正在重新讲解「" + busy + "」"), error && /* @__PURE__ */ import_react6.default.createElement("p", { role: "alert" }, error, " ", !options.length ? /* @__PURE__ */ import_react6.default.createElement("button", { onClick: () => run() }, "重试") : "可以重新选择或修改后再问。")));
}
function Reading({ card, sample, reading, request, root, advance, turn }) {
  const c = presentation(card, reading);
  const item = reading || c.history?.[0] || c.original;
  const back = item?.explanation?.back || c.back;
  const isPassage = item?.mode === "原句" || !item?.mode && item?.sentence !== item?.focus;
  const points = notes(c, back);
  const seen = (0, import_react6.useRef)({});
  const detail2 = back && back !== c.brief && !points.some((p) => p.text === back);
  return /* @__PURE__ */ import_react6.default.createElement("article", { className: "cb-card" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-heading" }, /* @__PURE__ */ import_react6.default.createElement("h2", null, c.zh, " ", /* @__PURE__ */ import_react6.default.createElement("span", { lang: "en" }, c.en)), c.context && /* @__PURE__ */ import_react6.default.createElement("small", null, c.context)), /* @__PURE__ */ import_react6.default.createElement("p", { className: "cb-brief" }, c.brief), isPassage && item && /* @__PURE__ */ import_react6.default.createElement(Quote, { item: detail2 ? item.explanation ? item : { ...item, explanation: { back } } : { ...item, explanation: void 0 } }), !isPassage && detail2 && /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-reading" }, /* @__PURE__ */ import_react6.default.createElement("p", null, back)), c.frames.map((f, i) => /* @__PURE__ */ import_react6.default.createElement(
    Figure,
    {
      key: i,
      frame: f.title || ["visibility", "canvas"].includes(f.scene) ? f : visualFrame(c, i),
      report: (s) => {
        seen.current[i] = s;
      }
    }
  )), c.partial && /* @__PURE__ */ import_react6.default.createElement("small", null, c.frames.length ? "部分图形无法显示，已保留文字讲解。" : "本次未能生成有效图解，已保留文字讲解。"), /* @__PURE__ */ import_react6.default.createElement("section", { className: "cb-points", "aria-label": "补充理解" }, /* @__PURE__ */ import_react6.default.createElement("h3", null, "补充理解"), /* @__PURE__ */ import_react6.default.createElement("ul", null, points.map(({ title, text }, i) => /* @__PURE__ */ import_react6.default.createElement("li", { key: i }, title && /* @__PURE__ */ import_react6.default.createElement("b", null, title), text)))), /* @__PURE__ */ import_react6.default.createElement(Guide, { card: c, turn, request, context: () => describe(c, item, back, points, seen.current, root), advance }), !sample && c.history?.length > 0 && /* @__PURE__ */ import_react6.default.createElement("details", { className: "cb-history" }, /* @__PURE__ */ import_react6.default.createElement("summary", null, "原句与来源 · ", c.history.length, " 条"), c.history.map((h, i) => /* @__PURE__ */ import_react6.default.createElement(Quote, { key: i, item: h }))));
}
function Card({ card, reading, sample = false, request }) {
  const [trail, set] = (0, import_react6.useState)([]);
  const host = (0, import_react6.useRef)(null), last = (0, import_react6.useRef)(0);
  const depth = trail.length;
  (0, import_react6.useLayoutEffect)(() => {
    if (last.current === depth) return;
    const next = depth > last.current;
    last.current = depth;
    const target = host.current.querySelector(next ? ".cb-return" : ":scope > section:not([hidden]) .cb-help");
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: next ? "start" : "center" });
  }, [depth]);
  const initial = reading || card.history?.[0];
  const root = [card.zh, initial?.sentence?.slice(0, 850), initial?.question, ...trail.slice(-3).map((t) => t.question)].filter(Boolean).join(" ");
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-reader", "data-follow": depth > 0, ref: host }, depth > 0 && /* @__PURE__ */ import_react6.default.createElement("div", { key: "previous", className: "cb-step" }, /* @__PURE__ */ import_react6.default.createElement("button", { type: "button", className: "cb-return", onClick: () => set((t) => t.slice(0, -1)) }, "‹ 上一张"), /* @__PURE__ */ import_react6.default.createElement("b", null, trail.at(-1).question)), [{ card, reading, sample }, ...trail].map((props, i) => /* @__PURE__ */ import_react6.default.createElement("section", { key: i, hidden: i !== depth }, /* @__PURE__ */ import_react6.default.createElement(Reading, { ...props, turn: i + 1, request, root: i ? root : "", advance: (card2, question) => set((t) => [...t, { card: card2, question, sample: true }]) }))));
}
function Gallery({ request }) {
  const [index2, select] = (0, import_react6.useState)(() => samples.findIndex((c2) => c2.id === "whyDiffusion"));
  const c = samples[index2];
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb cb-gallery" }, /* @__PURE__ */ import_react6.default.createElement("style", null, css), /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-main" }, /* @__PURE__ */ import_react6.default.createElement("select", { "aria-label": "选择样卡", value: index2, onChange: (e) => select(+e.target.value) }, samples.map((s, i) => /* @__PURE__ */ import_react6.default.createElement("option", { key: i, value: i }, "样卡 ", i + 1, " · ", s.zh, " / ", s.en))), /* @__PURE__ */ import_react6.default.createElement(Card, { key: c.id, card: c, sample: true, request }), /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-samplefoot" }, /* @__PURE__ */ import_react6.default.createElement("small", null, "教学例句 · 仅作示意"), /* @__PURE__ */ import_react6.default.createElement("button", { onClick: () => select((index2 + 1) % samples.length) }, "下一张样卡 ›"))));
}
function Book({ page, request }) {
  const [p, update] = (0, import_react6.useState)(page), [query, search] = (0, import_react6.useState)(page.query), [card, open] = (0, import_react6.useState)(null);
  const [confirm, ask] = (0, import_react6.useState)(false), [busy, wait] = (0, import_react6.useState)(false);
  const [msg, note] = (0, import_react6.useState)(""), [error, warn] = (0, import_react6.useState)("");
  const run = async (fn) => {
    if (busy) return;
    wait(true);
    warn("");
    note("");
    try {
      await fn();
    } catch (e) {
      warn(e.message);
    } finally {
      wait(false);
    }
  };
  const list2 = async (offset = 0, q = query) => {
    const next = await request({ op: "list", query: q, offset });
    update(next);
    search(q);
    open(null);
    ask(false);
  };
  const select = async (row) => {
    const c = await request({ op: "open", id: row.id });
    open(c);
    ask(false);
  };
  const remove = () => run(async () => {
    await request({ op: "remove", id: card.id, rev: card.rev, confirm: card.id });
    open(null);
    await list2(p.start, p.query);
    note("已从概念本移除。");
  });
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-book" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-header" }, /* @__PURE__ */ import_react6.default.createElement("b", null, "概念本"), /* @__PURE__ */ import_react6.default.createElement("button", { disabled: busy, onClick: () => run(() => card ? list2(p.start, p.query) : list2(0, "")) }, card ? "‹ 返回列表" : "刷新")), error && /* @__PURE__ */ import_react6.default.createElement("p", { role: "alert" }, error), busy && /* @__PURE__ */ import_react6.default.createElement("progress", { "aria-label": "正在读写概念本" }), msg && /* @__PURE__ */ import_react6.default.createElement("p", { role: "status" }, msg), card ? /* @__PURE__ */ import_react6.default.createElement("div", null, /* @__PURE__ */ import_react6.default.createElement(Card, { key: card.id, card, request }), /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-actions" }, confirm ? /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("button", { onClick: () => ask(false) }, "取消"), /* @__PURE__ */ import_react6.default.createElement("button", { disabled: busy, onClick: remove }, "确认从概念本删除")) : /* @__PURE__ */ import_react6.default.createElement("button", { onClick: () => ask(true) }, "删除"))) : /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("form", { onSubmit: (e) => {
    e.preventDefault();
    run(() => list2());
  } }, /* @__PURE__ */ import_react6.default.createElement("input", { "aria-label": "搜索", maxLength: 2400, placeholder: "中文、英文、原句或来源", value: query, onChange: (e) => search(e.target.value) }), /* @__PURE__ */ import_react6.default.createElement("button", { disabled: busy }, "搜索")), /* @__PURE__ */ import_react6.default.createElement("small", null, "共 ", p.total, " 个概念"), /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-rows" }, p.rows.map((r) => /* @__PURE__ */ import_react6.default.createElement("button", { key: r.id, disabled: busy, onClick: () => run(() => select(r)) }, /* @__PURE__ */ import_react6.default.createElement("span", null, /* @__PURE__ */ import_react6.default.createElement("b", null, r.zh), " ", r.en, " ", r.context && "· " + r.context, /* @__PURE__ */ import_react6.default.createElement("small", null, r.source)), /* @__PURE__ */ import_react6.default.createElement("span", null, "›")))), !p.rows.length && /* @__PURE__ */ import_react6.default.createElement("p", null, p.query ? "没找到匹配项。清空搜索框后再搜索。" : "还没有讲解，返回输入即可开始。"), /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-actions" }, p.start > 0 && /* @__PURE__ */ import_react6.default.createElement("button", { disabled: busy, onClick: () => run(() => list2(p.start - 20, p.query)) }, "上一页"), p.start + 20 < p.total && /* @__PURE__ */ import_react6.default.createElement("button", { disabled: busy, onClick: () => run(() => list2(p.start + 20, p.query)) }, "下一页"))));
}
function Saved({ value, request }) {
  const [page, set] = (0, import_react6.useState)(null), [error, warn] = (0, import_react6.useState)("");
  if (page) return /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement("button", { onClick: () => set(null) }, "‹ 回到这张卡"), /* @__PURE__ */ import_react6.default.createElement(Book, { page, request }));
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-saved" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb-header" }, /* @__PURE__ */ import_react6.default.createElement("small", null, value.reused ? "已找到旧卡" : "已收进概念本"), /* @__PURE__ */ import_react6.default.createElement("button", { onClick: async () => {
    try {
      set(await request({ op: "list" }));
    } catch (e) {
      warn(e.message);
    }
  } }, "打开概念本")), error && /* @__PURE__ */ import_react6.default.createElement("p", { role: "alert" }, error), /* @__PURE__ */ import_react6.default.createElement(Card, { card: value.card, reading: value.reading, request }), ["表位", "蛋白质折叠", "氨基酸残基"].includes(value.card.zh) && /* @__PURE__ */ import_react6.default.createElement("details", null, /* @__PURE__ */ import_react6.default.createElement("summary", null, "拖动试试，沿链距离和空间距离一样吗？"), /* @__PURE__ */ import_react6.default.createElement("style", null, entry_default), /* @__PURE__ */ import_react6.default.createElement(Fold, null)));
}
function Row({ request, value }) {
  if (value.kind === "samples") return /* @__PURE__ */ import_react6.default.createElement(Gallery, { request });
  return /* @__PURE__ */ import_react6.default.createElement("div", { className: "cb" }, /* @__PURE__ */ import_react6.default.createElement("style", null, css), value.kind === "book" ? /* @__PURE__ */ import_react6.default.createElement(Book, { page: value.page, request }) : /* @__PURE__ */ import_react6.default.createElement(Saved, { value, request }));
}

// remote.js
var service = "conceptBridge";
function stringCodec(typeSymbol, maxLength) {
  return { mode: "strict", typeSymbol, create: () => ({ parse(value) {
    if (typeof value !== "string" || !value.length || value.length > maxLength) throw Error("Invalid request");
    return value;
  } }) };
}
var remote = {
  package: "dsh-conceptbridge",
  descriptors: [{
    id: "dsh-conceptbridge#conceptBridge/request",
    namespace: service,
    service,
    method: "request",
    invocation: { kind: "direct" },
    scope: { context: "agent", wire: "agentId" },
    parameters: [
      { name: "agent", wire: "agentId", source: "lookup", lookup: "agent", codec: stringCodec("@deepseek-ai/dsh-session/types#SessionId", 512) },
      { name: "payload", wire: "payload", source: "json", codec: stringCodec("dsh-conceptbridge#payload", 24e3) }
    ],
    cancellation: { parameter: "signal" },
    result: { mode: "src-json" }
  }]
};

// src/client.jsx
var name = "dsh-conceptbridge";
var inject = ["slots", "remote"];
async function apply(ctx) {
  await ctx.remote.$mount(remote);
  ctx.inject(["remote.conceptBridge"], mount);
}
function mount(ctx) {
  const bind = (sessionKey) => ({
    sessionKey,
    async request(action) {
      const reply = await ctx.remote.conceptBridge.request(sessionKey, JSON.stringify(action));
      if (!reply?.ok) throw Error(reply?.error?.message || "无法连接知桥，请检查插件版本并重启 DSH。");
      if (reply.value?.error) throw Error(reply.value.error);
      if (!reply.value?.data) throw Error("未收到讲解，请重试。");
      return reply.value.data;
    }
  });
  const tool = "conversation.input.right";
  function Button(props) {
    return /* @__PURE__ */ import_react7.default.createElement(Launcher, { key: props.sessionKey, ...props, Result: Row });
  }
  ctx.slots.inject(tool, () => ctx.slots.register({ name: tool, id: "concept-book-entry", inject: bind }, Button));
  const slot = "conversation.chat.commandview";
  ctx.slots.inject(slot, () => ctx.slots.register({ name: slot, key: "card" }, () => null));
}

return module.exports;}});
