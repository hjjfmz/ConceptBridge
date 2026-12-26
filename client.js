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
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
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
var import_react6 = __toESM(require("react"), 1);

// src/Entry.jsx
var import_react = __toESM(require("react"), 1);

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
var samples = rows.map(([zh, en, line2, brief, f1, f2, back, analogy, limit, question, answer, why], i) => {
  const focus = line2.match(/\[(.+?)\]/)[1];
  const original = { focus, sentence: line2.replace(/[\[\]]/g, ""), source: "教学例句 · 非论文引文" };
  return { id: "example" + i, zh, en, brief, frames: [f1, f2].map(([scene, a, b, caption, forward, reverse]) => ({ scene, a, b, caption, ...forward && { forward, reverse } })), back, analogy, limit, question, answer, why, original, history: [original] };
});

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
    /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-top pe-bar" }, /* @__PURE__ */ import_react.default.createElement("b", null, /* @__PURE__ */ import_react.default.createElement("svg", { viewBox: "0 0 32 24", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M2 19V9m28 10V9M2 16Q16-6 30 16M2 19h28", stroke: "#408aba", strokeWidth: "2.5", fill: "none", strokeLinecap: "round" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M9 10v8m7-11v11m7-8v8", stroke: "#8cc9f0", strokeWidth: "2" })), "ConceptBridge ", /* @__PURE__ */ import_react.default.createElement("span", null, "v", "2.0.0")), value && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", onClick: () => back() }, "返回输入"), value?.kind === "card" && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", onClick: () => back(true) }, "新问题"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "pe-close", "aria-label": "关闭", onClick: () => dialog.current.close() }, "×")),
    /* @__PURE__ */ import_react.default.createElement("div", { hidden: !!value, className: "pe-form" }, /* @__PURE__ */ import_react.default.createElement("fieldset", { disabled: !!busy }, /* @__PURE__ */ import_react.default.createElement(Entry, { key: session, busy: !!busy, submit: (d) => send({ op: "explain", input: d }), onEdit: () => warn("") })), busy && /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-progress", role: "status" }, /* @__PURE__ */ import_react.default.createElement("progress", null), busy), error && /* @__PURE__ */ import_react.default.createElement("p", { role: "alert" }, error), /* @__PURE__ */ import_react.default.createElement("small", null, "新提问会发送给当前模型，讲解保存在本机概念本中。"), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-links" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !!busy, onClick: () => {
      warn("");
      show({ kind: "samples" });
    }, title: "离线查看样卡，无需模型" }, "查看样卡"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !!busy, onClick: () => send({ op: "list" }) }, "打开概念本"))),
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
var import_react5 = __toESM(require("react"), 1);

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

// src/Diagram.jsx
var import_react4 = __toESM(require("react"), 1);

// src/Examples.jsx
var import_react2 = __toESM(require("react"), 1);
var line = "#315d80";
var pale = "#d9edff";
var blue = "#3488bd";
var soft = "#89c3e5";
function Pin({ x, y }) {
  return /* @__PURE__ */ import_react2.default.createElement("g", { transform: "translate(" + x + " " + y + ")", fill: blue }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M0 0C-5-9-17-20-17-31a17 17 0 1 1 34 0C17-20 5-9 0 0Z" }), /* @__PURE__ */ import_react2.default.createElement("circle", { cy: "-31", r: "7", fill: "#fff" }));
}
function Shapes({ scene }) {
  switch (scene) {
    case "shop":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("rect", { x: "40", y: "60", width: "104", height: "69", rx: "4", fill: pale }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M42 32h100l13 31H29Z", fill: soft }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M57 33l-7 29h18l4-29m19 0v29h19l-4-29M126 33l7 29", fill: "#fff", stroke: "#fff" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M29 63q10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0 10 20 21 0", fill: soft }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M52 85h41v28H52zM105 129V85h26v44", fill: "white" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M178 80h38l-8-8m8 8-8 8", fill: "none" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M241 40l39-10 43 9 40-8v92l-40 10-43-9-39 9Z", fill: pale }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M280 30v94m43-85v94M243 85l43 9 44-20 31 11", stroke: "#fff", strokeWidth: "5", fill: "none" }), /* @__PURE__ */ import_react2.default.createElement(Pin, { x: 314, y: 91 }));
    case "tool":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M180 83Q121 88 57 138M180 83Q121 78 57 28", fill: "none", stroke: line, strokeWidth: "24" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M180 83Q121 88 57 138M180 83Q121 78 57 28", fill: "none", stroke: soft, strokeWidth: "18" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M140 72 180 68 228 38 312 51 310 66 235 62 190 99 140 94Z", fill: pale }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M140 93 180 98 228 128 312 114 310 99 235 103 190 66 140 72Z", fill: pale }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M228 38 312 51 310 66 235 62M228 128 312 114 310 99 235 103", fill: blue }), /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "178", cy: "83", r: "12", fill: "white" }), /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "270", cy: "83", r: "63", strokeDasharray: "5 5", stroke: blue, fill: "none" }));
    case "rope":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M23 93Q52 70 96 87T163 75M252 105C179 6 380 4 364 87C352 153 233 142 277 73C299 39 342 88 292 100", fill: "none", strokeWidth: "12" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M23 93Q52 70 96 87T163 75M252 105C179 6 380 4 364 87C352 153 233 142 277 73C299 39 342 88 292 100", fill: "none", stroke: soft, strokeWidth: "9", strokeDasharray: "3 3" }), [[23, 93], [163, 75], [252, 105], [292, 100]].map(([x, y]) => /* @__PURE__ */ import_react2.default.createElement("circle", { key: x, cx: x, cy: y, r: "11", fill: blue })), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M183 82h33l-8-8m8 8-8 8", fill: "none" }));
    case "earbud":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("rect", { x: "99", y: "12", width: "202", height: "66", rx: "30", fill: pale }), /* @__PURE__ */ import_react2.default.createElement("rect", { x: "107", y: "20", width: "186", height: "50", rx: "25", fill: "#f3faff", stroke: soft }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M95 82H305V111Q305 150 268 150H132Q95 150 95 111Z", fill: pale }), /* @__PURE__ */ import_react2.default.createElement("rect", { x: "91", y: "64", width: "218", height: "62", rx: "31", fill: "white" }), [151, 249].map((x) => /* @__PURE__ */ import_react2.default.createElement("g", { key: x, transform: "translate(" + x + " 95)" }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M-22 10Q-36-22-4-19L23-11Q40 13 8 17Q-14 23-22 10Z", fill: "#a9cfe8", stroke: soft }))), /* @__PURE__ */ import_react2.default.createElement("g", { className: "cb-drop" }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M235 81q-17 6-6 23 6 7 22 0l16 6q15 2 10-12l-23-14q-7-10-19-3Z", fill: blue }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M235 88q-7 2-3 8", stroke: "white", strokeWidth: "4" })), /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "200", cy: "137", r: "2", fill: line }));
    case "fog":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M18 109 88 26 137 90 205 18 284 96 333 39 390 109", fill: pale, stroke: soft }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M62 145Q235 109 180 95T211 64H226Q159 82 215 96T162 145Z", fill: blue }), [0, 1, 2].map((i) => /* @__PURE__ */ import_react2.default.createElement("g", { key: i, transform: "translate(" + (80 + i * 38) + " " + (21 + i * 20) + ")", stroke: "white", strokeWidth: "14", opacity: ".9" }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M0 6h202M44 14h173" }))), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M140 124Q202 116 200 98T217 69", stroke: line, strokeDasharray: "4 5", fill: "none" }));
    case "residue":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M34 84H363", strokeWidth: "5" }), ["G", "A", "L", "S", "V", "R", "T"].map((ch, i) => /* @__PURE__ */ import_react2.default.createElement("g", { key: i, transform: "translate(" + (47 + i * 51) + " 84)" }, /* @__PURE__ */ import_react2.default.createElement("rect", { x: "-20", y: "-20", width: "40", height: "40", rx: "8", fill: i === 3 ? blue : pale }), /* @__PURE__ */ import_react2.default.createElement("text", { y: "7", fontSize: "21", textAnchor: "middle", stroke: "none", fill: i === 3 ? "white" : line }, ch))), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M200 20v32l-7-7m7 7 7-7", stroke: blue, fill: "none", strokeWidth: "3" }));
  }
}
function ExampleShape({ scene }) {
  return /* @__PURE__ */ import_react2.default.createElement("g", { stroke: line, strokeWidth: "2", strokeLinecap: "round" }, /* @__PURE__ */ import_react2.default.createElement(Shapes, { scene }));
}

// src/Relations.jsx
var import_react3 = __toESM(require("react"), 1);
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
  return /* @__PURE__ */ import_react3.default.createElement("text", { x, y, textAnchor: "middle", fontWeight: bold ? 600 : 400, fill: color, fontSize: Math.min(size, width / Math.max(1, units / (count > 1 ? 1.8 : 1))) }, /* @__PURE__ */ import_react3.default.createElement("tspan", { x, dy: count > 1 ? -8 : 0 }, words.slice(0, split)), count > 1 && /* @__PURE__ */ import_react3.default.createElement("tspan", { x, dy: "16" }, words.slice(split)));
}
function Picture({ frame, children }) {
  return /* @__PURE__ */ import_react3.default.createElement("svg", { viewBox: "0 0 400 160", role: "img", "aria-label": [frame.a, frame.forward, frame.b, frame.reverse, frame.middle].filter(Boolean).join(" · "), strokeLinejoin: "round", strokeLinecap: "round" }, children);
}
function Glyph({ name: name2, side }) {
  const person = /人|研究|作者|学生|老师|读者/.test(name2);
  const trail = /环境|小路|道路/.test(name2);
  const ai = /模型|AI|助手|算法|系统/i.test(name2);
  return /* @__PURE__ */ import_react3.default.createElement("g", { stroke: "currentColor", fill: "none", strokeWidth: "2.4" }, person ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("circle", { cy: "-7", r: "7" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M-15 14q1-12 15-12t15 12z" })) : trail ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M-19 9-8-8 0 2l9-14L21 9H7Q-4 6 0 16M-19 9H-8Q-14 11-12 16" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "-12", cy: "-15", r: "3" })) : ai ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("rect", { x: "-17", y: "-12", width: "34", height: "26", rx: "8" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0-12v-6M-7-2v4M7-2v4M-4 7q4 2 8 0" })) : side ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0-19 17-9v18L0 19-17 9V-9zM0 0v18M0 0l16-9M0 0l-16-9" })) : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("circle", { cy: "-9", r: "7" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "9", cy: "7", r: "7" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "-9", cy: "7", r: "7" })));
}
function Feedback({ frame: f }) {
  const [active, set] = (0, import_react3.useState)(0);
  const labels = [f.forward || "影响对方", f.reverse || "反过来影响"];
  const colors = [blue2, violet];
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(Picture, { frame: f }, [f.a, f.b].map((n, i) => /* @__PURE__ */ import_react3.default.createElement("g", { key: i, transform: "translate(" + (i ? 328 : 72) + " 77)", color: colors[i] }, /* @__PURE__ */ import_react3.default.createElement("circle", { r: "34", fill: i ? "#efeeff" : sky, stroke: "currentColor", strokeWidth: "1.5" }), /* @__PURE__ */ import_react3.default.createElement(Glyph, { name: n, side: i }), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 0, y: 58, width: 116, bold: true }, n))), labels.map((s, i) => /* @__PURE__ */ import_react3.default.createElement("g", { key: i, opacity: active && active !== i + 1 ? 0.26 : 1 }, /* @__PURE__ */ import_react3.default.createElement("g", { transform: i ? "rotate(180 200 77)" : void 0, fill: "none", stroke: colors[i], strokeWidth: active === i + 1 ? 3.8 : 2.5 }, /* @__PURE__ */ import_react3.default.createElement("path", { className: active === i + 1 ? "cb-flowing" : "", d: "M111 62Q200 6 289 62" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M277 63l12-1-5-11" })), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 200, y: i ? 144 : 19, width: 170, size: 13, color: colors[i], bold: true }, s))), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 200, y: 82, color: "#516b85", size: 13 }, active ? "第 " + active + " 个方向" : "双向影响")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-directions" }, ["一起看", f.a + " → " + f.b, f.b + " → " + f.a].map((v, i) => /* @__PURE__ */ import_react3.default.createElement("button", { key: i, type: "button", "aria-pressed": active === i, onClick: () => set(i) }, v))));
}
var grains = Array.from({ length: 7 }, () => []);
var state = 23;
for (let y = 0; y < 45; y++) for (let x = 0; x < 50; x++) {
  state = state * 16807 % 2147483647;
  grains[state % 7].push("M" + 2 * x + " " + 2 * y + "h2v2h-2z");
}
var texture = /* @__PURE__ */ import_react3.default.createElement("g", { shapeRendering: "crispEdges" }, grains.map((p, i) => /* @__PURE__ */ import_react3.default.createElement("path", { key: i, d: p.join(""), fill: ["#153859", "#305983", "#658eb0", "#93b4ce", "#b3cde2", "#d8edfb", "#fff"][i] })));
function Landscape({ x, noise, reverse }) {
  return /* @__PURE__ */ import_react3.default.createElement("g", { transform: "translate(" + x + " 21)" }, /* @__PURE__ */ import_react3.default.createElement("rect", { width: "100", height: "90", fill: "#cceaff" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: reverse ? 74 : 25, cy: "21", r: "10", fill: "#fff3c4" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: reverse ? "M0 54 35 16 73 57 88 47 100 56V90H0Z" : "M0 54 25 31 42 46 66 13 100 57V90H0Z", fill: "#679fc6" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: reverse ? "M22 30 35 16 50 32 35 27Z" : "M53 31 66 13 81 32 66 26Z", fill: "white" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0 52Q21 48 45 60T100 54V90H0Z", fill: "#23557d" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0 70Q29 67 58 71T100 70V90H0Z", fill: "#8ec6e5" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M11 78h18m8 5h17m20-6h16", stroke: "#d6f1ff", strokeWidth: "2" }), /* @__PURE__ */ import_react3.default.createElement("g", { opacity: noise }, texture), /* @__PURE__ */ import_react3.default.createElement("rect", { width: "100", height: "90", fill: "none", stroke: border }));
}
function Noise({ frame: f }) {
  const [amount, set] = (0, import_react3.useState)(50);
  const reverse = f.scene === "denoise";
  const level = reverse ? 100 - amount : amount;
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(Picture, { frame: f }, [0, 1, 2].map((i) => /* @__PURE__ */ import_react3.default.createElement(Landscape, { key: i, x: 12 + 138 * i, noise: i === 1 ? level / 100 : Number(reverse ? i === 0 : i === 2), reverse })), [122, 260].map((x) => /* @__PURE__ */ import_react3.default.createElement("path", { key: x, d: "M" + x + " 66h18m-6-6 6 6-6 6", stroke: blue2, strokeWidth: "2", fill: "none" })), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 62, y: 140 }, f.a), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 200, y: 140, color: blue2, bold: true }, reverse ? "逐步去噪" : "逐步加噪"), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 338, y: 140 }, f.b)), /* @__PURE__ */ import_react3.default.createElement(Slider, { label: reverse ? "去噪进度" : "加噪进度", value: amount, set }));
}
function Slider({ label, value, set }) {
  return /* @__PURE__ */ import_react3.default.createElement("label", { className: "cb-scrub" }, label, /* @__PURE__ */ import_react3.default.createElement("input", { type: "range", "aria-label": label, min: "0", max: "100", value, onChange: (e) => set(+e.target.value) }), /* @__PURE__ */ import_react3.default.createElement("output", null, value, "%"));
}
function Pose({ frame: f }) {
  const [bend, set] = (0, import_react3.useState)(80);
  const arm = f.scene === "hinge";
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(Picture, { frame: f }, [0, 1].map((i) => /* @__PURE__ */ import_react3.default.createElement("g", { key: i, transform: "translate(" + (96 + i * 208) + " 93)" }, arm ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M-78-10Q-60-19-35-12L0-8V9L-62 14Q-87 16-78-10Z", fill: "#aad7f3", stroke: ink, strokeWidth: "2" }), /* @__PURE__ */ import_react3.default.createElement("g", { transform: "rotate(" + -i * bend * 1.12 + ")" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0-9Q20-13 52-5L66-12Q72-13 67-6L80-6Q87-3 81 1Q84 7 70 10L52 6Q27 12 0 9Z", fill: "#e1f2ff", stroke: ink, strokeWidth: "2" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M48-6v12", stroke: blue2, strokeWidth: "5" }))) : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M-79-9Q-75-47-51-26T-25-10L0 0", stroke: "#82bce6", fill: "none", strokeWidth: "12" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M-79-9Q-75-47-51-26T-25-10L0 0", stroke: ink, fill: "none", strokeWidth: "2" }), /* @__PURE__ */ import_react3.default.createElement("g", { transform: "rotate(" + -i * bend * 0.95 + ")" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0 0C30-11 21 26 43 10S48-28 70-12", stroke: "#8e86c7", strokeWidth: "12", fill: "none" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M0 0C30-11 21 26 43 10S48-28 70-12", stroke: "#534c8e", strokeWidth: "2", fill: "none" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "70", cy: "-12", r: "7", fill: "white", stroke: violet, strokeWidth: "3" }))), /* @__PURE__ */ import_react3.default.createElement("circle", { r: "8", fill: "white", stroke: blue2, strokeWidth: "3" }), /* @__PURE__ */ import_react3.default.createElement("circle", { r: "3", fill: blue2 }), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 0, y: 50, width: 160, bold: true }, i ? f.b : f.a))), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M185 75h30m-8-8 8 8-8 8", stroke: blue2, strokeWidth: "2", fill: "none" })), /* @__PURE__ */ import_react3.default.createElement(Slider, { label: arm ? "屈肘程度" : "转动程度", value: bend, set }));
}
function Node({ x, y, text, accent: accent2 = false }) {
  return /* @__PURE__ */ import_react3.default.createElement("g", { transform: "translate(" + x + " " + y + ")" }, /* @__PURE__ */ import_react3.default.createElement("rect", { x: "-56", y: "-22", width: "112", height: "44", rx: "12", stroke: accent2 ? blue2 : border, strokeWidth: "1.6", fill: accent2 ? sky : "#fff" }), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 0, y: 5, width: 100, bold: true }, text));
}
function Relation({ frame: f }) {
  const { a, b, middle: m, scene } = f;
  const combine = scene === "merge";
  const compare = scene === "compare";
  const link = scene === "pair";
  return /* @__PURE__ */ import_react3.default.createElement(Picture, { frame: f }, m && (scene === "split" || combine) ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M126 80H200V36H274M200 80V124H274", stroke: blue2, strokeWidth: "2", fill: "none" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: combine ? "M136 73l-9 7 9 7" : "M264 29l9 7-9 7M264 117l9 7-9 7", stroke: blue2, strokeWidth: "2", fill: "none" }), /* @__PURE__ */ import_react3.default.createElement(Node, { x: 70, y: 80, text: combine ? b : a, accent: true }), /* @__PURE__ */ import_react3.default.createElement(Node, { x: 330, y: 36, text: combine ? a : b }), /* @__PURE__ */ import_react3.default.createElement(Node, { x: 330, y: 124, text: m })) : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(Node, { x: 70, y: 75, text: a }), /* @__PURE__ */ import_react3.default.createElement(Node, { x: 330, y: 75, text: b, accent: true }), compare ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M200 29v97", stroke: border, strokeDasharray: "4 4" }), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 70, y: 124 }, f.forward), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 330, y: 124 }, f.reverse)) : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M126 75H274", stroke: blue2, strokeWidth: "2" }), m && !link && /* @__PURE__ */ import_react3.default.createElement("path", { d: "M134 69l8 6-8 6", stroke: blue2, strokeWidth: "2", fill: "none" }), !link && /* @__PURE__ */ import_react3.default.createElement("path", { d: "M264 68l9 7-9 7", stroke: blue2, strokeWidth: "2", fill: "none" }), m ? /* @__PURE__ */ import_react3.default.createElement(Node, { x: 200, y: 75, text: m }) : /* @__PURE__ */ import_react3.default.createElement(Label, { x: 200, y: 58 }, f.forward || (link ? "关联" : "")), scene === "cycle" && /* @__PURE__ */ import_react3.default.createElement("path", { d: "M330 99C330 164 70 164 70 99m-6 8 6-8 6 8", stroke: violet, strokeWidth: "2", fill: "none" }))));
}
function Alignment({ frame: f }) {
  const fixed = f.scene === "conserve";
  const rows2 = f.scene === "versions" ? ["清晨风很轻", "傍晚风渐大"] : fixed ? ["ADKLG", "CQKSA", "TDKYT", "LSKAV"] : ["ATGCA", "A–GCA", "ATG–A"];
  return /* @__PURE__ */ import_react3.default.createElement(Picture, { frame: f }, rows2.map((s, i) => /* @__PURE__ */ import_react3.default.createElement("g", { key: i, transform: "translate(0 " + (fixed ? 8 + 37 * i : 15 + 47 * i) + ")" }, /* @__PURE__ */ import_react3.default.createElement(Label, { x: 55, y: 21, width: 85 }, i === 0 ? f.a : i === 1 ? f.b : (fixed ? "物种" : "序列") + (i === 2 ? "丙" : "丁")), [...s].map((ch, j) => /* @__PURE__ */ import_react3.default.createElement("g", { key: j, transform: "translate(" + (112 + j * 52) + " 0)" }, /* @__PURE__ */ import_react3.default.createElement("rect", { width: "43", height: "31", rx: "6", fill: j === 2 ? sky : "white", stroke: j === 2 ? blue2 : border }), /* @__PURE__ */ import_react3.default.createElement(Label, { x: 21, y: 21, color: j === 2 ? blue2 : ink, bold: true }, ch))))));
}
function special(scene) {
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
  return /* @__PURE__ */ import_react4.default.createElement("circle", { cx: x, cy: y, r, fill: on ? accent : light, stroke: on ? edge : ink2, strokeWidth: "2" });
}
function Arrow() {
  return /* @__PURE__ */ import_react4.default.createElement("path", { d: "M173 80h52m-8-7 8 7-8 7", fill: "none", stroke: ink2, strokeWidth: "2" });
}
function Shape({ scene }) {
  switch (scene) {
    case "shop":
    case "tool":
    case "rope":
    case "fog":
    case "earbud":
    case "residue":
      return /* @__PURE__ */ import_react4.default.createElement(ExampleShape, { scene });
    case "door":
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M44 137H355M62 137V41L166 19l104 22v96", fill: light, stroke: ink2, strokeWidth: "3" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M51 43l115-26 115 26", stroke: ink2, strokeWidth: "7", fill: "none" }), [83, 135, 187, 239].map((x) => /* @__PURE__ */ import_react4.default.createElement("g", { key: x }, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M" + x + " 51h-11v22h24V51z", fill: "#fff", stroke: ink2, strokeWidth: "2" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M" + x + " 51v22", stroke: mid, strokeWidth: "2" }))), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M142 137V87h48v50", fill: ink2 }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M166 90v47", stroke: mid, strokeWidth: "2" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M221 103 292 67M221 103l71 10", stroke: edge, strokeDasharray: "4 4", fill: "none" }), /* @__PURE__ */ import_react4.default.createElement("rect", { x: "205", y: "95", width: "26", height: "16", rx: "3", fill: accent, stroke: edge, strokeWidth: "2" }), /* @__PURE__ */ import_react4.default.createElement("circle", { cx: "315", cy: "89", r: "39", fill: "#f5fbff", stroke: edge, strokeWidth: "2" }), /* @__PURE__ */ import_react4.default.createElement("rect", { x: "287", y: "71", width: "56", height: "36", rx: "6", fill: accent }), /* @__PURE__ */ import_react4.default.createElement("text", { x: "315", y: "96", fontSize: "21", fontWeight: "700", fill: "#fff", textAnchor: "middle" }, "12"));
    case "dock":
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M66 88C38 57 83 20 120 35C151 4 194 23 199 46C229 36 246 48 243 68L230 84Q245 104 226 116Q215 139 177 125Q139 155 112 127Q65 139 66 88Z", fill: light, stroke: ink2, strokeWidth: "3" }), /* @__PURE__ */ import_react4.default.createElement("g", { fill: "none", stroke: mid, strokeWidth: "5", strokeLinecap: "round" }, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M82 86Q93 48 111 71T139 102T163 68T204 79T184 111" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M112 111Q132 83 126 55T162 51T194 46" })), /* @__PURE__ */ import_react4.default.createElement("g", { className: "cb-approach" }, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M252 62l42 32 39-51m-39 51 23 37", fill: "none", stroke: ink2, strokeWidth: "19", strokeLinejoin: "round", strokeLinecap: "round" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M252 62l42 32 39-51m-39 51 23 37", fill: "none", stroke: mid, strokeWidth: "11", strokeLinejoin: "round", strokeLinecap: "round" })), [[222, 48], [237, 56], [239, 71]].map(([x, y]) => /* @__PURE__ */ import_react4.default.createElement(Dot, { key: x, x, y, on: true, r: 8 })), /* @__PURE__ */ import_react4.default.createElement("circle", { cx: "231", cy: "61", r: "29", fill: "none", stroke: edge, strokeWidth: "1.8", strokeDasharray: "4 4" }));
    case "fold": {
      const p = "256,55 256,90 291,105 325,88 326,51 292,34 287,69";
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement(Arrow, null), ["28,80 50,80 72,80 94,80 116,80 138,80 160,80", p].map((s, i) => /* @__PURE__ */ import_react4.default.createElement("g", { key: s, className: i ? "cb-in" : "" }, /* @__PURE__ */ import_react4.default.createElement("polyline", { points: s, stroke: ink2, strokeWidth: "5", strokeLinejoin: "round", fill: "none" }), s.split(" ").map((v, k) => /* @__PURE__ */ import_react4.default.createElement(Dot, { key: k, x: v.split(",")[0], y: v.split(",")[1], on: k === 0 || k === 6 })))));
    }
    case "pocket":
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M65 58h86c11 0 5 48 49 48s38-48 49-48h86q25 71-33 76H98Q45 129 65 58Z", fill: light, stroke: ink2, strokeWidth: "3" }), /* @__PURE__ */ import_react4.default.createElement("circle", { className: "cb-drop", cx: "200", cy: "63", r: "34", fill: accent, stroke: edge, strokeWidth: "3" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M184 55q3-8 12-9", fill: "none", stroke: "#ffffff", strokeWidth: "6", strokeLinecap: "round" }));
    case "beads":
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M40 56Q200 151 360 56", fill: "none", stroke: ink2, strokeWidth: "5" }), Array.from({ length: 11 }, (_, k) => /* @__PURE__ */ import_react4.default.createElement(Dot, { key: k, x: 40 + 32 * k, y: 56 + 190 * k * (10 - k) / 100, r: 15, on: k === 7 })), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M264 40v27l-5-6m5 6 5-6", fill: "none", stroke: edge, strokeWidth: "2.5" }));
    case "match":
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, [0, 1].map((i) => /* @__PURE__ */ import_react4.default.createElement("g", { key: i }, Array.from({ length: 8 }, (_, k) => k === 2 && i === 1 ? /* @__PURE__ */ import_react4.default.createElement("path", { key: k, d: "M132 109h16", stroke: ink2, strokeWidth: "3" }) : /* @__PURE__ */ import_react4.default.createElement("rect", { key: k, x: 45 + k * 40, y: 36 + i * 56, width: "30", height: "32", rx: "6", fill: k === 5 ? accent : (k + i) % 3 ? light : mid, stroke: ink2, strokeWidth: "1.6" })))), /* @__PURE__ */ import_react4.default.createElement("rect", { x: "240", y: "26", width: "40", height: "108", rx: "10", stroke: edge, strokeWidth: "2", strokeDasharray: "5 4", fill: "none" }));
    case "map":
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("rect", { x: "46", y: "45", width: "102", height: "70", rx: "12", fill: light, stroke: ink2, strokeWidth: "3" }), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M60 65h74M60 80h60M60 95h47", stroke: ink2, strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ import_react4.default.createElement(Arrow, null), /* @__PURE__ */ import_react4.default.createElement("path", { d: "M254 30v95h101M254 62h59v63", fill: "none", stroke: ink2, strokeWidth: "2", strokeDasharray: "4 2" }), /* @__PURE__ */ import_react4.default.createElement(Dot, { x: "313", y: "62", on: true, r: 12 }));
    case "group":
    case "highlight":
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("ellipse", { cx: "199", cy: "80", rx: "147", ry: "63", fill: "#eaf6ff", stroke: ink2, strokeWidth: "2" }), Array.from({ length: 21 }, (_, i) => /* @__PURE__ */ import_react4.default.createElement(Dot, { key: i, x: 91 + i % 7 * 35, y: 49 + Math.floor(i / 7) * 31, r: 11, on: i === 12 || i === 11 || scene === "group" && (i === 4 || i === 5) })), /* @__PURE__ */ import_react4.default.createElement("rect", { x: "209", y: scene === "group" ? 29 : 59, width: "78", height: scene === "group" ? 72 : 42, rx: "21", fill: "none", stroke: edge, strokeWidth: "2", strokeDasharray: "4 3" }));
    case "path":
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M75 98C164 148 199 27 323 52", fill: "none", stroke: ink2, strokeDasharray: "8 7", strokeWidth: "3" }), /* @__PURE__ */ import_react4.default.createElement(Dot, { x: "75", y: "98", r: 21 }), /* @__PURE__ */ import_react4.default.createElement("circle", { cx: "323", cy: "52", r: "43", fill: "#91c0ff", fillOpacity: ".45" }), /* @__PURE__ */ import_react4.default.createElement(Dot, { x: "323", y: "52", r: 17, on: true }));
    default:
      return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M118 80H282", stroke: ink2, strokeWidth: "6" }), /* @__PURE__ */ import_react4.default.createElement(Dot, { x: "118", y: "80", r: 43 }), /* @__PURE__ */ import_react4.default.createElement(Dot, { x: "282", y: "80", r: 43, on: true }));
  }
}
function Diagram({ frame }) {
  const Visual = special(frame.scene);
  if (Visual) return /* @__PURE__ */ import_react4.default.createElement("div", { className: "cb-diagram cb-visual", "data-scene": frame.scene }, /* @__PURE__ */ import_react4.default.createElement(Visual, { frame }));
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: "cb-diagram", "data-scene": frame.scene }, /* @__PURE__ */ import_react4.default.createElement("svg", { viewBox: "0 0 400 160", role: "img", "aria-label": frame.a + " 与 " + frame.b, strokeLinejoin: "round" }, /* @__PURE__ */ import_react4.default.createElement(Shape, { scene: frame.scene })), /* @__PURE__ */ import_react4.default.createElement("div", { className: "cb-legend" }, frame.scene === "dock" ? /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("span", null, frame.a), /* @__PURE__ */ import_react4.default.createElement("span", null, "接触区"), /* @__PURE__ */ import_react4.default.createElement("em", null, "Y 形 · ", frame.b)) : ["fold", "match", "rope", "shop"].includes(frame.scene) ? /* @__PURE__ */ import_react4.default.createElement("em", null, frame.scene === "match" ? "上排" : "左侧", " · ", frame.a, "　 ", frame.scene === "match" ? "下排" : "右侧", " · ", frame.b) : /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("span", null, frame.a), /* @__PURE__ */ import_react4.default.createElement("span", null, frame.b))));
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
.cb .cb-header,.cb .cb-heading,.cb .cb-actions,.cb .cb-samplefoot,.cb .cb-nav,.cb form{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.cb .cb-header{margin:0 0 16px}
.cb .cb-header b{font-size:19px}
.cb .cb-header b+small{margin-left:12px}
.cb .cb-brief{margin:7px 0 16px;font-size:16px}
.cb-stage{border:1px solid var(--line);border-radius:17px;background:var(--mist);overflow:hidden}
.cb-steps{display:grid;grid-template-columns:repeat(3,1fr);padding:0 10px;border-bottom:1px solid var(--line)}
.cb .cb-steps button{background:transparent;color:var(--dim);border:none;border-radius:0;padding:12px 0 10px;border-bottom:3px solid transparent}
.cb .cb-steps button:hover:not(:disabled){border-bottom-color:transparent;background:#e9f1ff}
.cb .cb-steps button[aria-pressed=true],.cb .cb-steps button[aria-pressed=true]:hover{font-weight:700;border-bottom-color:var(--sea);color:var(--sea)}
.cb-steps i{display:inline-grid;place-items:center;width:21px;height:21px;font:600 12px Arial;border-radius:50%;background:var(--paper);margin-right:5px}
.cb-steps [aria-pressed=true] i{background:var(--sea);color:var(--paper)}
.cb-diagram,.cb-paper{min-height:180px;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:8px 12px}
.cb-diagram{background:linear-gradient(#f5fbff,#fff 55%,#f5fbff);color:#24435f}
.cb-diagram svg{display:block;width:100%;max-width:460px;max-height:184px}
.cb-legend em{font-style:normal}.cb-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;align-items:center;font-size:13px;color:#476883;text-align:center}
.cb-legend span:before{display:inline-block;content:'';width:9px;height:9px;border-radius:50%;margin-right:6px;background:#88c6f1}
.cb-legend span+span:before{background:#3685bc}
.cb .cb-caption{margin:6px 20px 12px;min-height:3.3em;text-align:center;text-wrap:pretty}
.cb .cb-nav{margin:0 16px 15px}
.cb-quote{border-left:3px solid var(--sea);margin:12px 0;padding:10px 14px;background:var(--paper);max-width:100%;white-space:pre-wrap}
.cb-quote div{font:17px/1.6 Georgia,"Microsoft YaHei",serif}
.cb-quote mark{background:#d7eeff;color:#245880;padding:1px 2px}
.cb .cb-history{margin-top:12px}
.cb summary{cursor:pointer;color:var(--sea);font-size:14px}
.cb-notes{display:grid;grid-template-columns:1fr 1fr;gap:26px;padding:18px 0 16px}
.cb strong{font-size:14px;color:var(--sea);font-weight:700}
.cb-notes>div+div strong{color:var(--warm)}.cb [role=alert]{color:#b13232}
.cb-notes p,.cb-quiz p{margin-top:4px;font-size:14px}
.cb-quiz{border-top:1px solid var(--line);padding:14px 0;display:grid;align-items:center;grid-template-columns:1fr auto;column-gap:12px}
.cb-quiz button{grid-area:1/2/3/3}
.cb-quiz p,.cb-quiz strong{grid-column:1}
.cb .cb-answer,.cb [role=status]{grid-column:1/-1;padding:10px 14px;border-radius:9px;background:var(--mist);margin:8px 0;color:var(--sea)}
.cb .cb-actions,.cb .cb-samplefoot{margin-top:12px}

.cb .cb-rows{max-height:410px;overflow:auto}
.cb .cb-rows button{display:flex;width:100%;text-align:left;align-items:center;justify-content:space-between;gap:8px;border-radius:0;border-width:0 0 1px;padding:11px 4px}
.cb-rows small{display:block}
.cb-rows button>small{flex:none}
.cb-main{min-width:0}
.cb select{width:100%;margin-bottom:18px}
@container (max-width:500px){
  .cb-notes{grid-template-columns:1fr;gap:10px}
  .cb .cb-header small{display:block;margin:2px 0}
  .cb .cb-steps button{font-size:13px}
  .cb button{padding:6px 10px}
  .cb .cb-caption{margin:6px 12px 12px;text-align:left}
  .cb .cb-quiz{display:block}
  .cb .cb-quiz button{margin-top:10px}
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
`;

// src/View.jsx
function Quote({ item }) {
  const [evidence, toggle] = (0, import_react5.useState)(false);
  const fragment = evidence && item.explanation?.anchor || item.focus;
  const i = item.sentence.indexOf(fragment);
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-quote" }, /* @__PURE__ */ import_react5.default.createElement("div", null, i < 0 ? item.sentence : /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, item.sentence.slice(0, i), /* @__PURE__ */ import_react5.default.createElement("mark", null, fragment), item.sentence.slice(i + fragment.length))), /* @__PURE__ */ import_react5.default.createElement("small", null, item.source || "未注明来源"), item.question && /* @__PURE__ */ import_react5.default.createElement("p", null, "提问　", item.question), item.explanation && /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-reading" }, /* @__PURE__ */ import_react5.default.createElement("p", null, item.explanation.back), item.explanation.anchor && /* @__PURE__ */ import_react5.default.createElement("button", { type: "button", "aria-pressed": evidence, onClick: () => toggle(!evidence) }, evidence ? "标回概念词" : "定位判断用词 · " + item.explanation.anchor), /* @__PURE__ */ import_react5.default.createElement("p", null, /* @__PURE__ */ import_react5.default.createElement("strong", null, "判断边界　"), item.explanation.boundary), item.explanation.prerequisite && /* @__PURE__ */ import_react5.default.createElement("details", null, /* @__PURE__ */ import_react5.default.createElement("summary", null, "补一个前置概念"), item.explanation.prerequisite)));
}
function Quiz({ card }) {
  const [show, set] = (0, import_react5.useState)(false);
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-quiz" }, /* @__PURE__ */ import_react5.default.createElement("strong", null, "想一想"), /* @__PURE__ */ import_react5.default.createElement("p", null, card.question), !show ? /* @__PURE__ */ import_react5.default.createElement("button", { onClick: () => set(true) }, "查看答案") : /* @__PURE__ */ import_react5.default.createElement("p", { className: "cb-answer" }, /* @__PURE__ */ import_react5.default.createElement("b", null, card.answer), " ", card.why));
}
function Card({ card: c, sample = false }) {
  const [step, setStep] = (0, import_react5.useState)(0);
  const f = visualFrame(c, step);
  return /* @__PURE__ */ import_react5.default.createElement("article", { className: "cb-card" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-heading" }, /* @__PURE__ */ import_react5.default.createElement("h2", null, c.zh, " ", /* @__PURE__ */ import_react5.default.createElement("span", { lang: "en" }, c.en)), c.context && /* @__PURE__ */ import_react5.default.createElement("small", null, c.context)), /* @__PURE__ */ import_react5.default.createElement("p", { className: "cb-brief" }, c.brief), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-stage" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-steps" }, ["生活里", "科学里", "回到原句"].map((t, i) => /* @__PURE__ */ import_react5.default.createElement("button", { key: t, onClick: () => setStep(i), "aria-pressed": i === step }, /* @__PURE__ */ import_react5.default.createElement("i", null, i + 1), t))), /* @__PURE__ */ import_react5.default.createElement("div", { key: step, className: "cb-in", "aria-live": "polite" }, f ? /* @__PURE__ */ import_react5.default.createElement(Diagram, { frame: f }) : /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-paper" }, /* @__PURE__ */ import_react5.default.createElement(Quote, { item: { ...c.original, explanation: null } })), /* @__PURE__ */ import_react5.default.createElement("p", { className: "cb-caption" }, f?.caption || c.back)), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-nav" }, /* @__PURE__ */ import_react5.default.createElement("button", { disabled: !step, onClick: () => setStep(step - 1) }, "‹　上一格"), /* @__PURE__ */ import_react5.default.createElement("small", null, step + 1, " / 3"), /* @__PURE__ */ import_react5.default.createElement("button", { className: "cb-primary", onClick: () => setStep((step + 1) % 3) }, step === 2 ? "再看一遍" : "下一格　›"))), !sample && /* @__PURE__ */ import_react5.default.createElement("details", { className: "cb-history" }, /* @__PURE__ */ import_react5.default.createElement("summary", null, "原句与来源 · ", c.history.length, " 条"), c.history.map((h, i) => /* @__PURE__ */ import_react5.default.createElement(Quote, { key: i, item: h }))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-notes" }, /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("strong", null, "可以这样想"), /* @__PURE__ */ import_react5.default.createElement("p", null, c.analogy)), /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement("strong", null, "类比的局限"), /* @__PURE__ */ import_react5.default.createElement("p", null, c.limit))), /* @__PURE__ */ import_react5.default.createElement(Quiz, { card: c }));
}
function Gallery() {
  const [index, select] = (0, import_react5.useState)(0);
  const c = samples[index];
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb cb-gallery" }, /* @__PURE__ */ import_react5.default.createElement("style", null, style_default), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-main" }, /* @__PURE__ */ import_react5.default.createElement("select", { "aria-label": "选择样卡", value: index, onChange: (e) => select(+e.target.value) }, samples.map((s, i) => /* @__PURE__ */ import_react5.default.createElement("option", { key: i, value: i }, "样卡 ", i + 1, " · ", s.zh, " / ", s.en))), /* @__PURE__ */ import_react5.default.createElement(Card, { key: c.id, card: c, sample: true }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-samplefoot" }, /* @__PURE__ */ import_react5.default.createElement("small", null, "教学例句 · 仅作示意"), /* @__PURE__ */ import_react5.default.createElement("button", { onClick: () => select((index + 1) % samples.length) }, "下一张样卡 ›"))));
}
function Book({ page, request }) {
  const [p, update] = (0, import_react5.useState)(page), [query, search] = (0, import_react5.useState)(page.query), [card, open] = (0, import_react5.useState)(null);
  const [confirm, ask] = (0, import_react5.useState)(false), [busy, wait] = (0, import_react5.useState)(false);
  const [msg, note] = (0, import_react5.useState)(""), [error, warn] = (0, import_react5.useState)("");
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
  const list = async (offset = 0, q = query) => {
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
    await list(p.start, p.query);
    note("已从概念本移除。");
  });
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-book" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-header" }, /* @__PURE__ */ import_react5.default.createElement("b", null, "概念本"), /* @__PURE__ */ import_react5.default.createElement("button", { disabled: busy, onClick: () => run(() => card ? list(p.start, p.query) : list(0, "")) }, card ? "‹ 返回列表" : "刷新")), error && /* @__PURE__ */ import_react5.default.createElement("p", { role: "alert" }, error), busy && /* @__PURE__ */ import_react5.default.createElement("progress", { "aria-label": "正在读写概念本" }), msg && /* @__PURE__ */ import_react5.default.createElement("p", { role: "status" }, msg), card ? /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement(Card, { key: card.id, card }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-actions" }, confirm ? /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("button", { onClick: () => ask(false) }, "取消"), /* @__PURE__ */ import_react5.default.createElement("button", { disabled: busy, onClick: remove }, "确认从概念本删除")) : /* @__PURE__ */ import_react5.default.createElement("button", { onClick: () => ask(true) }, "删除"))) : /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("form", { onSubmit: (e) => {
    e.preventDefault();
    run(() => list());
  } }, /* @__PURE__ */ import_react5.default.createElement("input", { "aria-label": "搜索", maxLength: 2400, placeholder: "中文、英文、原句或来源", value: query, onChange: (e) => search(e.target.value) }), /* @__PURE__ */ import_react5.default.createElement("button", { disabled: busy }, "搜索")), /* @__PURE__ */ import_react5.default.createElement("small", null, "共 ", p.total, " 个概念"), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-rows" }, p.rows.map((r) => /* @__PURE__ */ import_react5.default.createElement("button", { key: r.id, disabled: busy, onClick: () => run(() => select(r)) }, /* @__PURE__ */ import_react5.default.createElement("span", null, /* @__PURE__ */ import_react5.default.createElement("b", null, r.zh), " ", r.en, " ", r.context && "· " + r.context, /* @__PURE__ */ import_react5.default.createElement("small", null, r.source)), /* @__PURE__ */ import_react5.default.createElement("span", null, "›")))), !p.rows.length && /* @__PURE__ */ import_react5.default.createElement("p", null, p.query ? "没找到匹配项。清空搜索框后再搜索。" : "还没有讲解，返回输入即可开始。"), /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-actions" }, p.start > 0 && /* @__PURE__ */ import_react5.default.createElement("button", { disabled: busy, onClick: () => run(() => list(p.start - 20, p.query)) }, "上一页"), p.start + 20 < p.total && /* @__PURE__ */ import_react5.default.createElement("button", { disabled: busy, onClick: () => run(() => list(p.start + 20, p.query)) }, "下一页"))));
}
function Saved({ value, request }) {
  const [page, set] = (0, import_react5.useState)(null), [error, warn] = (0, import_react5.useState)("");
  if (page) return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("button", { onClick: () => set(null) }, "‹ 回到这张卡"), /* @__PURE__ */ import_react5.default.createElement(Book, { page, request }));
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb-header" }, /* @__PURE__ */ import_react5.default.createElement("small", null, value.reused ? "已找到旧卡" : "已收进概念本"), /* @__PURE__ */ import_react5.default.createElement("button", { onClick: async () => {
    try {
      set(await request({ op: "list" }));
    } catch (e) {
      warn(e.message);
    }
  } }, "打开概念本")), error && /* @__PURE__ */ import_react5.default.createElement("p", { role: "alert" }, error), value.reading?.explanation && /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("strong", null, "读回这句话"), /* @__PURE__ */ import_react5.default.createElement(Quote, { item: value.reading })), !value.reading?.explanation && value.reused && value.card.history[0].sentence !== value.card.original.sentence && /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement(Quote, { item: value.card.history[0] }), /* @__PURE__ */ import_react5.default.createElement("small", null, "沿用首次讲解。词义不同时，可返回输入并补充新语境。")), value.reused && value.reading?.explanation && /* @__PURE__ */ import_react5.default.createElement("small", null, "下方沿用收藏的概念图，第三格已切换到这次的原句。"), /* @__PURE__ */ import_react5.default.createElement(Card, { card: value.reading?.explanation ? { ...value.card, original: value.reading, back: value.reading.explanation.back } : value.card }), ["表位", "蛋白质折叠", "氨基酸残基"].includes(value.card.zh) && /* @__PURE__ */ import_react5.default.createElement("details", null, /* @__PURE__ */ import_react5.default.createElement("summary", null, "拖动试试，沿链距离和空间距离一样吗？"), /* @__PURE__ */ import_react5.default.createElement("style", null, entry_default), /* @__PURE__ */ import_react5.default.createElement(Fold, null)));
}
function Row({ request, value }) {
  if (value.kind === "samples") return /* @__PURE__ */ import_react5.default.createElement(Gallery, null);
  return /* @__PURE__ */ import_react5.default.createElement("div", { className: "cb" }, /* @__PURE__ */ import_react5.default.createElement("style", null, style_default), value.kind === "book" ? /* @__PURE__ */ import_react5.default.createElement(Book, { page: value.page, request }) : /* @__PURE__ */ import_react5.default.createElement(Saved, { value, request }));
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
    return /* @__PURE__ */ import_react6.default.createElement(Launcher, { key: props.sessionKey, ...props, Result: Row });
  }
  ctx.slots.inject(tool, () => ctx.slots.register({ name: tool, id: "concept-book-entry", inject: bind }, Button));
  const slot = "conversation.chat.commandview";
  ctx.slots.inject(slot, () => ctx.slots.register({ name: slot, key: "card" }, () => null));
}

return module.exports;}});
