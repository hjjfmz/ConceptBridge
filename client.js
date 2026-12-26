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
var import_react4 = __toESM(require("react"), 1);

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
    ["beads", "蛋白质链", "一个残基", "沿着蛋白质链数，亮起的位置对应一个氨基酸单元。"],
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
    ["fold", "展开的绳", "盘起的绳", "把绳子盘起来，两处隔得很远的绳结也能挨在一起。"],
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
    ["pocket", "盒内凹槽", "小物件", "把耳机放回盒子，它落进专门的凹槽里。"],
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
    ["change", "手臂伸展", "手臂弯曲", "把手肘弯起来。骨头还是那些骨头，手的位置却变了。"],
    ["change", "姿态甲", "姿态乙", "链条在某处转动，两端的距离随之改变，连接顺序仍然一样。"],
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
    ["highlight", "整把工具", "夹持部分", "看一把钳子，负责夹住东西的是其中一块。"],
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
    ["match", "旧版歌词", "新版歌词", "把两版歌词上下对照。多出来的一个字，可以在另一行留个空。"],
    ["match", "序列甲", "序列乙", "这里截取两行。留出空位后，亮色列中的单元就能直接比较。"],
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
    ["match", "版本一", "版本二", "比较两个版本的句子，找到几次改写后仍然保留下来的字。"],
    ["match", "物种甲", "物种乙", "看同一列。若许多物种在这里都很相似，这个位置就比较保守。"],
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
    ["map", "一家店", "地图坐标", "用一对坐标记录一家店的位置，就可以计算它离另一家店有多远。"],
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
    ["path", "起点", "可能的终点", "雾里看一条路，越往远处，越难看准它通向哪里。"],
    ["path", "已知信息", "预测位置", "虚线表示存在不确定性。模型对这段环的位置把握较低。"],
    "阅读这段预测结构时要谨慎，尤其别把环的位置当作已经测准的坐标。",
    "雾里的路仍然存在，只是你看不清它的走向。",
    "不同模型定义分数的方式不同，数值不一定能直接读成正确率。",
    "低置信度是否证明这段环一定预测错了？",
    "不能证明。",
    "它提示预测有不确定性，真实误差还需要独立证据判断。"
  ]
];
var samples = rows.map(([zh, en, line, brief, f1, f2, back, analogy, limit, question, answer, why], i) => {
  const focus = line.match(/\[(.+?)\]/)[1];
  const original = { focus, sentence: line.replace(/[\[\]]/g, ""), source: "教学例句 · 非论文引文" };
  return { id: "example" + i, zh, en, brief, frames: [f1, f2].map(([scene, a, b, caption]) => ({ scene, a, b, caption })), back, analogy, limit, question, answer, why, original, history: [original] };
});

// src/entry.css
var entry_default = '.pe-launch,.paper-entry button,.pe-bar button,.pe-links button,.pe-fold button{cursor:pointer;border:none;background:transparent;font:inherit;color:#1d4ebc;padding:5px 8px;border-radius:8px}\n.pe-launch{font-size:13px;font-weight:600;white-space:nowrap;border:1px solid #c3d8f9;background:#dfeeff;color:#1d4ebc;padding:4px 9px;line-height:19px}\n.pe-launch:hover,.paper-entry button:hover,.pe-bar button:hover,.pe-links button:hover,.pe-fold button:hover{background:#dfeeff}\n.pe-dialog{width:min(620px,94vw);max-width:94vw;max-height:90dvh;margin:auto;padding:0;border:1px solid #e0e9fa;border-radius:18px;box-shadow:0 20px 80px #102a5733;background:#fff;color:#172c4c;font:15px/1.6 "Microsoft YaHei UI",sans-serif;overflow:auto;overscroll-behavior:contain;color-scheme:light;text-align:left;white-space:normal;box-sizing:border-box}\n.pe-dialog[data-result]{width:min(750px,94vw)}\n.pe-dialog::backdrop{background:#162c513d;backdrop-filter:blur(3px)}\n.pe-dialog .pe-bar{position:sticky;top:0;z-index:2;background:#fff;border-bottom:1px solid #e7eefb;gap:4px;padding:13px 18px 13px 24px}\n.pe-bar b{display:flex;align-items:center;gap:8px;margin-right:auto;font:650 17px/1.4 "Segoe UI",sans-serif;letter-spacing:-.4px;color:#184ab8}\n.pe-bar b span{font:500 12px/1.5 "Segoe UI",sans-serif;letter-spacing:0;color:#5c6e89}\n.pe-dialog .pe-bar button{font-size:14px;line-height:22px}\n.pe-dialog .pe-bar .pe-close{color:#586a84;font:22px/22px Arial;width:32px}\n.pe-form,.pe-output{padding:20px 24px}\n.pe-output>.cb{margin:0}\n.pe-form[hidden]{display:none!important}\n.pe-form fieldset{margin:0;min-width:0;padding:0;border:0}\n.pe-form [role=alert],.pe-progress{margin:14px 0 0;padding:10px 14px;color:#a02727;background:#fff4f4;border-radius:8px;font-size:14px;overflow-wrap:anywhere}\n.pe-progress{display:flex;align-items:center;gap:12px;background:#f3f7fe;color:#1d4ebc}\n.pe-progress progress{width:25%;height:7px;accent-color:#225adc}\n.pe-form>small,.pe-fold small{display:block;font-size:13px;line-height:1.6;color:#586a84;margin:15px 0 0}\n.pe-top,.pe-foot,.pe-row,.pe-links,.pe-bend{display:flex;align-items:center;gap:6px;justify-content:space-between;flex-wrap:wrap}\n.pe-top button{font-size:18px}\n.pe-links{margin-top:16px;border-top:1px solid #e7eefb;padding-top:12px;font-size:14px;justify-content:flex-start;gap:8px}\n.pe-links button{padding:5px 8px}.pe-links button:first-child{margin-left:-8px}\n.pe-links button+button{color:#445d7b}\n.paper-entry .pe-foot>div{display:flex;align-items:center;flex-wrap:wrap;gap:6px}\n.paper-entry .pe-foot>div button{font-size:13px;background:#f1f6ff;border-radius:6px}\n.paper-entry .pe-foot>div button:hover{background:#dfeeff}\n.pe-form .pe-foot{margin-top:18px}\n.paper-entry{color:#172c4c;font:15px/1.65 "Microsoft YaHei UI",sans-serif}\n.paper-entry *,.pe-dialog *{box-sizing:border-box}\n.paper-entry>label{display:block;font-size:20px;font-weight:700;letter-spacing:.01em}\n.paper-entry textarea,.paper-entry input{display:block;width:100%;resize:vertical;background:#f9fbff;color:#172c4c;font:16px/1.6 "Microsoft YaHei UI",sans-serif;border:1px solid #d9e3f3;border-radius:10px;padding:12px 16px;margin:10px 0 0;cursor:text}\n.paper-entry textarea::placeholder,.paper-entry input::placeholder{color:#697b95}\n.paper-entry :focus-visible,.pe-launch:focus-visible,.pe-dialog :focus-visible{outline:2px solid #225adc;outline-offset:2px}\n.paper-entry .pe-row,.paper-entry .pe-foot{color:#586a84;font-size:13px;margin-top:6px}\n.paper-entry button{font-size:14px;min-height:30px;border:none;background:transparent;border-radius:8px;padding:4px 8px;color:#1d4ebc}\n.paper-entry .pe-extra{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:8px 0 12px}\n.pe-extra label{min-width:0;font-size:14px}\n.pe-extra label:first-child{grid-column:1/-1}\n.paper-entry .pe-extra input{margin-top:4px;font-size:14px;padding:8px}\n.paper-entry .pe-go:hover:not(:disabled){background:#184ab8}\n.paper-entry .pe-go{font-size:16px;font-weight:600;min-width:118px;padding:10px 21px;background:#225adc;color:white;border:none}\n.paper-entry .pe-go:disabled{background:#d9e3f3;color:#586a84;opacity:1;cursor:default}\n.pe-row span{max-width:100%;overflow-wrap:anywhere}\n.pe-row button.pe-clear{background:#dfeeff;color:#183b90;overflow-wrap:anywhere;max-width:100%}\n.pe-fold{background:#f3f7fe;color:#172c4c;padding:16px 20px;border-radius:14px;margin:12px 0;font:14px/1.55 "Microsoft YaHei UI",sans-serif}\n.pe-fold .pe-top button{font-size:13px;background:#fff;color:#225adc;padding:4px 10px;border:1px solid #d9e3f3}\n.pe-fold svg{display:block;width:100%;height:auto;max-height:185px}\n.pe-fold .pe-bend{font-size:13px;flex-wrap:nowrap}\n.pe-fold input[type=range]{flex:1;min-width:0;height:20px;cursor:ew-resize;accent-color:#1d4ebc;min-height:20px;padding:0;border:none;background:transparent}\n.pe-stats{text-align:center;padding-top:10px}\n.pe-fold .pe-stats b{color:#1d4ebc}\n.pe-form fieldset:disabled button,.pe-links button:disabled{opacity:.6;cursor:wait}\n@media(max-width:540px){\n .pe-form,.pe-output{padding:16px}\n .pe-dialog .pe-bar{padding:10px 9px 10px 16px}\n .pe-dialog .pe-bar button{font-size:13px;padding:4px}\n .pe-bar b{font-size:15px;gap:4px}\n .paper-entry .pe-go{width:100%;margin-top:8px}\n .paper-entry .pe-extra{grid-template-columns:1fr}\n .paper-entry .pe-row{gap:0}\n .pe-links{gap:0}\n}\n@media(max-width:390px){.pe-dialog[data-result] .pe-bar b{display:grid;gap:0;font-size:14px}}\n';

// src/Entry.jsx
var demoLine = "The model predicts epitope residues on the antigen surface.";
var examples = [["论文原句", demoLine], ["概念", "蛋白质折叠"], ["问题", "序列上相隔很远的残基，折叠后能挨在一起吗？"]];
function serialize(input) {
  return "/card @" + JSON.stringify(input);
}
function Entry({ submit, initial = {}, offline = false, busy = false, onEdit = () => {
} }) {
  const [sentence, edit] = (0, import_react.useState)(initial.sentence || ""), [question, ask] = (0, import_react.useState)(initial.question || ""), [focus, pick] = (0, import_react.useState)(initial.focus || ""), [source, cite] = (0, import_react.useState)(initial.source || ""), [context, label] = (0, import_react.useState)(initial.context || ""), [more, toggle] = (0, import_react.useState)(!!(initial.question || initial.source || initial.context));
  const field = (0, import_react.useRef)(null);
  const change = (s) => {
    edit(s);
    pick("");
    onEdit();
  };
  const run = () => {
    if (!busy && sentence.trim()) submit({ sentence: sentence.trim(), question: question.trim(), focus, source: source.trim(), context: context.trim() });
  };
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "paper-entry" }, /* @__PURE__ */ import_react.default.createElement("style", null, entry_default), /* @__PURE__ */ import_react.default.createElement("label", null, "哪句话没读懂？", /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      ref: field,
      disabled: busy,
      value: sentence,
      maxLength: 2400,
      rows: 3,
      placeholder: "粘贴论文原句，或直接输入一个概念、一个问题…",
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
  } }, "重点讲「", focus, "」 ×") : "选中原句中的词，可指定讲解重点"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", "aria-expanded": more, onClick: () => toggle(!more) }, more ? "收起" : "＋ 补充问题或来源")), more && /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-extra" }, /* @__PURE__ */ import_react.default.createElement("label", null, "具体想问什么？", /* @__PURE__ */ import_react.default.createElement("input", { maxLength: 300, value: question, onChange: (e) => {
    ask(e.target.value);
    onEdit();
  }, placeholder: "例如，这里的预测等于实验验证吗？" })), /* @__PURE__ */ import_react.default.createElement("label", null, "来源与位置", /* @__PURE__ */ import_react.default.createElement("input", { maxLength: 250, value: source, onChange: (e) => {
    cite(e.target.value);
    onEdit();
  }, placeholder: "论文标题、页码或段落" })), /* @__PURE__ */ import_react.default.createElement("label", null, "语境", /* @__PURE__ */ import_react.default.createElement("input", { maxLength: 60, value: context, onChange: (e) => {
    label(e.target.value);
    onEdit();
  }, placeholder: "例如，抗体识别" }))), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-foot" }, /* @__PURE__ */ import_react.default.createElement("div", null, "填入示例", examples.map(([name2, s]) => /* @__PURE__ */ import_react.default.createElement("button", { key: name2, disabled: busy, onClick: () => {
    change(s);
    ask("");
    cite("");
    label("");
    field.current?.focus();
  } }, name2))), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "pe-go", disabled: busy || !sentence.trim(), onClick: run }, busy ? "正在讲解…" : offline ? "拆开看" : "讲明白")));
}
function Launcher({ execute, request, Result }) {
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
  async function send(cmd) {
    if (sending.current) return;
    sending.current = true;
    wait(cmd.startsWith("/card @") ? "正在生成讲解…" : "正在读取概念本…");
    warn("");
    try {
      const result = await execute(cmd);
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
  return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "pe-launch", title: "ConceptBridge · 讲解原句或术语", onClick: (e) => {
    e.stopPropagation();
    if (!dialog.current.open) dialog.current.showModal();
    if (!value) dialog.current.querySelector("textarea")?.focus();
  } }, "讲明白"), /* @__PURE__ */ import_react.default.createElement("style", null, entry_default), /* @__PURE__ */ import_react.default.createElement(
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
    /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-top pe-bar" }, /* @__PURE__ */ import_react.default.createElement("b", null, "ConceptBridge ", /* @__PURE__ */ import_react.default.createElement("span", null, "v", "1.0.0")), value && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", onClick: () => back() }, "返回输入"), value?.kind === "card" && /* @__PURE__ */ import_react.default.createElement("button", { type: "button", onClick: () => back(true) }, "新问题"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "pe-close", "aria-label": "关闭", onClick: () => dialog.current.close() }, "×")),
    /* @__PURE__ */ import_react.default.createElement("div", { hidden: !!value, className: "pe-form" }, /* @__PURE__ */ import_react.default.createElement("fieldset", { disabled: !!busy }, /* @__PURE__ */ import_react.default.createElement(Entry, { key: session, busy: !!busy, submit: (d) => send(serialize(d)), onEdit: () => warn("") })), busy && /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-progress", role: "status" }, /* @__PURE__ */ import_react.default.createElement("progress", null), busy), error && /* @__PURE__ */ import_react.default.createElement("p", { role: "alert" }, error), /* @__PURE__ */ import_react.default.createElement("small", null, "原句、问题和语境会发送给当前模型。讲解保存在本机，DSH 会记录本次提问。"), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-links" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !!busy, onClick: () => {
      warn("");
      show({ kind: "samples" });
    }, title: "离线查看 10 张样卡，无需模型" }, "查看样卡"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !!busy, onClick: () => send("/card 概念本") }, "打开概念本"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: !!busy, onClick: () => send("/card 复习") }, "今天待复习"))),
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
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-fold" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-top" }, /* @__PURE__ */ import_react.default.createElement("b", null, "沿链很远，空间也远吗？"), /* @__PURE__ */ import_react.default.createElement("button", { onClick: () => set(bend < 50 ? 100 : 0) }, bend < 50 ? "折起来" : "拉直")), /* @__PURE__ */ import_react.default.createElement("svg", { viewBox: "0 0 358 178", role: "img", "aria-label": "示意链两端标为 A 和 B，弯曲后直线距离缩短，沿链始终相隔十二段" }, /* @__PURE__ */ import_react.default.createElement("g", { transform: "translate(" + (179 - x / 2) + " " + (78 - Math.min(...pts.map((p) => p[1])) / 2) + ")" }, /* @__PURE__ */ import_react.default.createElement("polyline", { points: pts.map((p) => p.join(",")).join(" "), fill: "none", stroke: "#244677", strokeWidth: "4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M0 0L" + x + " " + y, stroke: "#2b63ed", strokeWidth: "2.5", strokeDasharray: "4 4" }), pts.map(([a, b], i) => /* @__PURE__ */ import_react.default.createElement("circle", { key: i, cx: a, cy: b, r: i % 12 ? 6.6 : 8, fill: i % 12 ? "#cde4ff" : "#2b63ed", stroke: i % 12 ? "#1d4ebc" : "#183b90", strokeWidth: "1.65" })), /* @__PURE__ */ import_react.default.createElement("g", { textAnchor: "middle", fontSize: "13", fill: "#183b90", fontWeight: "700" }, /* @__PURE__ */ import_react.default.createElement("text", { y: "24" }, "A"), /* @__PURE__ */ import_react.default.createElement("text", { x, y: "24" }, "B")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-bend" }, "拉直", /* @__PURE__ */ import_react.default.createElement("input", { type: "range", min: "0", max: "100", "aria-label": "弯曲程度", value: bend, onChange: (e) => set(+e.target.value) }), "弯曲"), /* @__PURE__ */ import_react.default.createElement("div", { className: "pe-stats" }, "沿链 ", /* @__PURE__ */ import_react.default.createElement("b", null, "12 段"), "　直线约 ", /* @__PURE__ */ import_react.default.createElement("b", null, dist.toFixed(1), " 段长")), /* @__PURE__ */ import_react.default.createElement("small", null, "拖动滑块，观察 A 和 B。几何示意只比较距离，不能据此判断真实接触或表位。"));
}

// src/View.jsx
var import_react3 = __toESM(require("react"), 1);

// src/Diagram.jsx
var import_react2 = __toESM(require("react"), 1);
var ink = "#244677";
var teal = "#7eb5f9";
var light = "#cde4ff";
var orange = "#2b63ed";
var rust = "#183b90";
function Dot({ x, y, r = 9, on = false }) {
  return /* @__PURE__ */ import_react2.default.createElement("circle", { cx: x, cy: y, r, fill: on ? orange : light, stroke: on ? rust : ink, strokeWidth: "2" });
}
function Arrow() {
  return /* @__PURE__ */ import_react2.default.createElement("path", { d: "M173 80h52m-8-7 8 7-8 7", fill: "none", stroke: ink, strokeWidth: "2" });
}
function Shape({ scene }) {
  switch (scene) {
    case "door":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M44 137H355M62 137V41L166 19l104 22v96", fill: light, stroke: ink, strokeWidth: "3" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M51 43l115-26 115 26", stroke: ink, strokeWidth: "7", fill: "none" }), [83, 135, 187, 239].map((x) => /* @__PURE__ */ import_react2.default.createElement("g", { key: x }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M" + x + " 51h-11v22h24V51z", fill: "#fff", stroke: ink, strokeWidth: "2" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M" + x + " 51v22", stroke: teal, strokeWidth: "2" }))), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M142 137V87h48v50", fill: ink }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M166 90v47", stroke: teal, strokeWidth: "2" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M221 103 292 67M221 103l71 10", stroke: rust, strokeDasharray: "4 4", fill: "none" }), /* @__PURE__ */ import_react2.default.createElement("rect", { x: "205", y: "95", width: "26", height: "16", rx: "3", fill: orange, stroke: rust, strokeWidth: "2" }), /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "315", cy: "89", r: "39", fill: "#f3f7fe", stroke: rust, strokeWidth: "2" }), /* @__PURE__ */ import_react2.default.createElement("rect", { x: "287", y: "71", width: "56", height: "36", rx: "6", fill: orange }), /* @__PURE__ */ import_react2.default.createElement("text", { x: "315", y: "96", fontSize: "21", fontWeight: "700", fill: "#fff", textAnchor: "middle" }, "12"));
    case "dock":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M66 88C38 57 83 20 120 35C151 4 194 23 199 46C229 36 246 48 243 68L230 84Q245 104 226 116Q215 139 177 125Q139 155 112 127Q65 139 66 88Z", fill: light, stroke: ink, strokeWidth: "3" }), /* @__PURE__ */ import_react2.default.createElement("g", { fill: "none", stroke: teal, strokeWidth: "5", strokeLinecap: "round" }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M82 86Q93 48 111 71T139 102T163 68T204 79T184 111" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M112 111Q132 83 126 55T162 51T194 46" })), /* @__PURE__ */ import_react2.default.createElement("g", { className: "cb-approach" }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M252 62l42 32 39-51m-39 51 23 37", fill: "none", stroke: ink, strokeWidth: "19", strokeLinejoin: "round", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M252 62l42 32 39-51m-39 51 23 37", fill: "none", stroke: teal, strokeWidth: "11", strokeLinejoin: "round", strokeLinecap: "round" })), [[222, 48], [237, 56], [239, 71]].map(([x, y]) => /* @__PURE__ */ import_react2.default.createElement(Dot, { key: x, x, y, on: true, r: 8 })), /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "231", cy: "61", r: "29", fill: "none", stroke: rust, strokeWidth: "1.8", strokeDasharray: "4 4" }));
    case "fold":
    case "change": {
      const fold = scene === "fold";
      const p = fold ? "256,55 256,90 291,105 325,88 326,51 292,34 287,69" : "249,43 276,52 304,62 329,72 313,96 287,109 260,117";
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement(Arrow, null), ["28,80 50,80 72,80 94,80 116,80 138,80 160,80", p].map((s, i) => /* @__PURE__ */ import_react2.default.createElement("g", { key: s, className: i ? "cb-in" : "" }, /* @__PURE__ */ import_react2.default.createElement("polyline", { points: s, stroke: ink, strokeWidth: "5", strokeLinejoin: "round", fill: "none" }), s.split(" ").map((v, k) => /* @__PURE__ */ import_react2.default.createElement(Dot, { key: k, x: v.split(",")[0], y: v.split(",")[1], on: k === 0 || k === 6 })))));
    }
    case "pocket":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M65 58h86c11 0 5 48 49 48s38-48 49-48h86q25 71-33 76H98Q45 129 65 58Z", fill: light, stroke: ink, strokeWidth: "3" }), /* @__PURE__ */ import_react2.default.createElement("circle", { className: "cb-drop", cx: "200", cy: "63", r: "34", fill: orange, stroke: rust, strokeWidth: "3" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M184 55q3-8 12-9", fill: "none", stroke: "#ffffff", strokeWidth: "6", strokeLinecap: "round" }));
    case "beads":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M40 56Q200 151 360 56", fill: "none", stroke: ink, strokeWidth: "5" }), Array.from({ length: 11 }, (_, k) => /* @__PURE__ */ import_react2.default.createElement(Dot, { key: k, x: 40 + 32 * k, y: 56 + 190 * k * (10 - k) / 100, r: 15, on: k === 7 })), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M264 40v27l-5-6m5 6 5-6", fill: "none", stroke: rust, strokeWidth: "2.5" }));
    case "match":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, [0, 1].map((i) => /* @__PURE__ */ import_react2.default.createElement("g", { key: i }, Array.from({ length: 8 }, (_, k) => k === 2 && i === 1 ? /* @__PURE__ */ import_react2.default.createElement("path", { key: k, d: "M132 109h16", stroke: ink, strokeWidth: "3" }) : /* @__PURE__ */ import_react2.default.createElement("rect", { key: k, x: 45 + k * 40, y: 36 + i * 56, width: "30", height: "32", rx: "6", fill: k === 5 ? orange : (k + i) % 3 ? light : teal, stroke: ink, strokeWidth: "1.6" })))), /* @__PURE__ */ import_react2.default.createElement("rect", { x: "240", y: "26", width: "40", height: "108", rx: "10", stroke: rust, strokeWidth: "2", strokeDasharray: "5 4", fill: "none" }));
    case "map":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("rect", { x: "46", y: "45", width: "102", height: "70", rx: "12", fill: light, stroke: ink, strokeWidth: "3" }), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M60 65h74M60 80h60M60 95h47", stroke: ink, strokeWidth: "4", strokeLinecap: "round" }), /* @__PURE__ */ import_react2.default.createElement(Arrow, null), /* @__PURE__ */ import_react2.default.createElement("path", { d: "M254 30v95h101M254 62h59v63", fill: "none", stroke: ink, strokeWidth: "2", strokeDasharray: "4 2" }), /* @__PURE__ */ import_react2.default.createElement(Dot, { x: "313", y: "62", on: true, r: 12 }));
    case "group":
    case "highlight":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("ellipse", { cx: "199", cy: "80", rx: "147", ry: "63", fill: "#dfeeff", stroke: ink, strokeWidth: "2" }), Array.from({ length: 21 }, (_, i) => /* @__PURE__ */ import_react2.default.createElement(Dot, { key: i, x: 91 + i % 7 * 35, y: 49 + Math.floor(i / 7) * 31, r: 11, on: i === 12 || i === 11 || scene === "group" && (i === 4 || i === 5) })), /* @__PURE__ */ import_react2.default.createElement("rect", { x: "209", y: scene === "group" ? 29 : 59, width: "78", height: scene === "group" ? 72 : 42, rx: "21", fill: "none", stroke: rust, strokeWidth: "2", strokeDasharray: "4 3" }));
    case "path":
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M75 98C164 148 199 27 323 52", fill: "none", stroke: ink, strokeDasharray: "8 7", strokeWidth: "3" }), /* @__PURE__ */ import_react2.default.createElement(Dot, { x: "75", y: "98", r: 21 }), /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "323", cy: "52", r: "43", fill: "#91c0ff", fillOpacity: ".45" }), /* @__PURE__ */ import_react2.default.createElement(Dot, { x: "323", y: "52", r: 17, on: true }));
    default:
      return /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M118 80H282", stroke: ink, strokeWidth: "6" }), /* @__PURE__ */ import_react2.default.createElement(Dot, { x: "118", y: "80", r: 43 }), /* @__PURE__ */ import_react2.default.createElement(Dot, { x: "282", y: "80", r: 43, on: true }));
  }
}
function Diagram({ frame }) {
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-diagram" }, /* @__PURE__ */ import_react2.default.createElement("svg", { viewBox: "0 0 400 160", role: "img", "aria-label": frame.a + " 与 " + frame.b, strokeLinejoin: "round" }, /* @__PURE__ */ import_react2.default.createElement(Shape, { scene: frame.scene })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "cb-legend" }, frame.scene === "dock" ? /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("span", null, frame.a), /* @__PURE__ */ import_react2.default.createElement("span", null, "接触区"), /* @__PURE__ */ import_react2.default.createElement("em", null, "Y 形 · ", frame.b)) : ["fold", "change", "match"].includes(frame.scene) ? /* @__PURE__ */ import_react2.default.createElement("em", null, frame.scene === "match" ? "上排" : "左侧", " · ", frame.a, "　 ", frame.scene === "match" ? "下排" : "右侧", " · ", frame.b) : /* @__PURE__ */ import_react2.default.createElement(import_react2.default.Fragment, null, /* @__PURE__ */ import_react2.default.createElement("span", null, frame.a), /* @__PURE__ */ import_react2.default.createElement("span", null, frame.b))));
}

// src/style.css
var style_default = `.cb{color-scheme:light;--ink:#172c4c;--dim:#586a84;--sea:#225adc;--line:#d9e3f3;--mist:#f3f7fe;--paper:#fff;--warm:#183b90;color:var(--ink);background:var(--paper);font:15px/1.65 "Microsoft YaHei UI","PingFang SC",sans-serif;width:100%;max-width:740px;min-width:0;margin:6px 0;box-sizing:border-box;overflow-wrap:anywhere;container-type:inline-size;text-align:left;white-space:normal}
.cb *{box-sizing:border-box}
.cb h2,.cb p,.cb details,.cb form{margin:0;padding:0}
.cb h2{color:var(--ink);font-size:25px;line-height:1.4;font-weight:700}
.cb h2 span{font:500 19px Georgia,serif;color:var(--dim);margin-left:4px}
.cb small{font-size:13px;color:var(--dim);line-height:1.5}
.cb button,.cb select,.cb input{appearance:auto;font:inherit;font-size:14px;line-height:1.45;color:var(--ink);border:1px solid var(--line);background:var(--paper);border-radius:9px;cursor:pointer;padding:7px 14px;min-height:34px;min-width:0}
.cb input{cursor:text;flex:1}
.cb button:hover:not(:disabled),.cb button[aria-pressed=true]{background:var(--mist);color:var(--sea);border-color:var(--sea)}
.cb :focus-visible{outline:3px solid #2b63ed;outline-offset:2px}
.cb button:disabled{opacity:.47;cursor:default}
.cb button.cb-primary{background:var(--sea);color:var(--paper);border-color:transparent;font-weight:600}
.cb button.cb-primary:hover:not(:disabled){background:#183b90;color:white}
.cb .cb-header,.cb .cb-heading,.cb .cb-actions,.cb .cb-samplefoot,.cb .cb-nav,.cb form,.cb-tabs{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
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
.cb-diagram{background-color:#f3f7fe;color:#172c4c;background-image:radial-gradient(#a4c2ec66 1px,transparent 1px);background-position:center;background-size:18px 18px}
.cb-diagram svg{display:block;width:100%;max-width:415px;max-height:175px}
.cb-legend em{font-style:normal}.cb-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;align-items:center;font-size:13px;color:#445d7b;text-align:center}
.cb-legend span:before{display:inline-block;content:'';width:9px;height:9px;border-radius:50%;margin-right:6px;background:#7eb5f9}
.cb-legend span+span:before{background:#2b63ed}
.cb .cb-caption{margin:6px 20px 12px;min-height:3.3em;text-align:center;text-wrap:pretty}
.cb .cb-nav{margin:0 16px 15px}
.cb-quote{border-left:3px solid var(--sea);margin:12px 0;padding:10px 14px;background:var(--paper);max-width:100%;white-space:pre-wrap}
.cb-quote div{font:17px/1.6 Georgia,"Microsoft YaHei",serif}
.cb-quote mark{background:#cde4ff;color:#183b90;padding:1px 2px}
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
.cb .cb-tabs{justify-content:flex-start;margin:12px 0}
.cb .cb-rows{max-height:410px;overflow:auto}
.cb .cb-rows button{display:flex;width:100%;text-align:left;align-items:center;justify-content:space-between;gap:8px;border-radius:0;border-width:0 0 1px;padding:11px 4px}
.cb-rows small{display:block}
.cb-rows button>small{flex:none}
.cb-recall{padding:16px;border-radius:12px;background:var(--mist)}
.cb-recall button,.cb-recall h2{margin-top:12px}
.cb-gallery aside,.cb-demo aside{display:none}
.cb-main{min-width:0}
.cb select{width:100%;margin-bottom:18px}
.cb-demo{max-width:950px;margin:0 auto;background:transparent}
.cb-demo .cb-header{margin:0 0 22px}
.cb-demo .cb-header b{font-size:22px;letter-spacing:.03em}
.cb-demo .cb-main{background:#fff;border-radius:20px;padding:clamp(16px,3cqw,30px);box-shadow:0 6px 36px #15377410}
.cb-demo .cb-samplefoot{border-top:1px solid var(--line);padding-top:14px;margin-top:0}
@container (min-width:760px){
  .cb-demo .cb-layout{display:grid;grid-template-columns:180px 1fr;gap:24px}
  .cb-demo aside{display:flex;flex-direction:column;gap:3px;align-items:stretch}
  .cb-demo aside button{background:transparent;border:none;text-align:left;padding:11px 16px;font-size:15px}
  .cb-demo aside button[aria-pressed=true]{background:#cde4ff;font-weight:700}
  .cb-demo select{display:none}
}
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
 .cb-in{animation:cbappear .28s ease-out both}.cb-approach{animation:cbjoin .75s ease-out both}.cb-drop{animation:cbdrop .6s ease-out both}
 @keyframes cbappear{from{opacity:.25;transform:translateY(4px)}}
 @keyframes cbjoin{from{transform:translate(48px,-18px)}}
 @keyframes cbdrop{from{transform:translateY(-36px)}}
}
.cb .cb-quote .cb-reading{font:15px/1.7 "Microsoft YaHei UI",sans-serif;margin-top:10px}.cb-reading p+p,.cb-reading details{margin-top:8px}
`;

// src/View.jsx
function Quote({ item }) {
  const [evidence, toggle] = (0, import_react3.useState)(false);
  const fragment = evidence && item.explanation?.anchor || item.focus;
  const i = item.sentence.indexOf(fragment);
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-quote" }, /* @__PURE__ */ import_react3.default.createElement("div", null, i < 0 ? item.sentence : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, item.sentence.slice(0, i), /* @__PURE__ */ import_react3.default.createElement("mark", null, fragment), item.sentence.slice(i + fragment.length))), /* @__PURE__ */ import_react3.default.createElement("small", null, item.source || "未注明来源"), item.question && /* @__PURE__ */ import_react3.default.createElement("p", null, "提问　", item.question), item.explanation && /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-reading" }, /* @__PURE__ */ import_react3.default.createElement("p", null, item.explanation.back), item.explanation.anchor && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", "aria-pressed": evidence, onClick: () => toggle(!evidence) }, evidence ? "标回概念词" : "定位判断用词 · " + item.explanation.anchor), /* @__PURE__ */ import_react3.default.createElement("p", null, /* @__PURE__ */ import_react3.default.createElement("strong", null, "判断边界　"), item.explanation.boundary), item.explanation.prerequisite && /* @__PURE__ */ import_react3.default.createElement("details", null, /* @__PURE__ */ import_react3.default.createElement("summary", null, "补一个前置概念"), item.explanation.prerequisite)));
}
function Quiz({ card, open = false }) {
  const [show, set] = (0, import_react3.useState)(open);
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-quiz" }, /* @__PURE__ */ import_react3.default.createElement("strong", null, "想一想"), /* @__PURE__ */ import_react3.default.createElement("p", null, card.question), !show ? /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => set(true) }, "查看答案") : /* @__PURE__ */ import_react3.default.createElement("p", { className: "cb-answer" }, /* @__PURE__ */ import_react3.default.createElement("b", null, card.answer), " ", card.why));
}
function Card({ card: c, review = false, replay = 0, sample = false }) {
  const [step, setStep] = (0, import_react3.useState)(0);
  const f = c.frames[step];
  return /* @__PURE__ */ import_react3.default.createElement("article", { className: "cb-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-heading" }, /* @__PURE__ */ import_react3.default.createElement("h2", null, c.zh, " ", /* @__PURE__ */ import_react3.default.createElement("span", { lang: "en" }, c.en)), c.context && /* @__PURE__ */ import_react3.default.createElement("small", null, c.context)), /* @__PURE__ */ import_react3.default.createElement("p", { className: "cb-brief" }, c.brief), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-stage" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-steps" }, ["生活里", "科学里", "回到原句"].map((t, i) => /* @__PURE__ */ import_react3.default.createElement("button", { key: t, onClick: () => setStep(i), "aria-pressed": i === step }, /* @__PURE__ */ import_react3.default.createElement("i", null, i + 1), t))), /* @__PURE__ */ import_react3.default.createElement("div", { key: step + ":" + replay, className: "cb-in", "aria-live": "polite" }, f ? /* @__PURE__ */ import_react3.default.createElement(Diagram, { frame: f }) : /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-paper" }, /* @__PURE__ */ import_react3.default.createElement(Quote, { item: { ...c.original, explanation: null } })), /* @__PURE__ */ import_react3.default.createElement("p", { className: "cb-caption" }, f?.caption || c.back)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-nav" }, /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !step, onClick: () => setStep(step - 1) }, "‹　上一格"), /* @__PURE__ */ import_react3.default.createElement("small", null, step + 1, " / 3"), /* @__PURE__ */ import_react3.default.createElement("button", { className: "cb-primary", onClick: () => setStep((step + 1) % 3) }, step === 2 ? "再看一遍" : "下一格　›"))), !sample && /* @__PURE__ */ import_react3.default.createElement("details", { className: "cb-history" }, /* @__PURE__ */ import_react3.default.createElement("summary", null, "原句与来源 · ", c.history.length, " 条"), c.history.map((h, i) => /* @__PURE__ */ import_react3.default.createElement(Quote, { key: i, item: h }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-notes" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("strong", null, "可以这样想"), /* @__PURE__ */ import_react3.default.createElement("p", null, c.analogy)), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("strong", null, "类比的局限"), /* @__PURE__ */ import_react3.default.createElement("p", null, c.limit))), /* @__PURE__ */ import_react3.default.createElement(Quiz, { card: c, open: review }));
}
function Gallery({ standalone = false, embedded = false }) {
  const [index, select] = (0, import_react3.useState)(0), [recall, mode] = (0, import_react3.useState)(false), [hidden, hide] = (0, import_react3.useState)(false);
  const pick = (i) => {
    select(i);
    hide(recall);
  };
  const c = samples[index];
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb " + (standalone ? "cb-demo" : "cb-gallery") }, /* @__PURE__ */ import_react3.default.createElement("style", null, style_default), /* @__PURE__ */ import_react3.default.createElement("header", { className: "cb-header" }, /* @__PURE__ */ import_react3.default.createElement("div", null, !embedded && /* @__PURE__ */ import_react3.default.createElement("b", null, "ConceptBridge"), /* @__PURE__ */ import_react3.default.createElement("small", null, "教学样卡 · ", index + 1, " / ", samples.length)), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => {
    mode(!recall);
    hide(!recall);
  } }, recall ? "退出回忆" : "试试先回忆")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-layout" }, /* @__PURE__ */ import_react3.default.createElement("aside", null, samples.map((s, i) => /* @__PURE__ */ import_react3.default.createElement("button", { key: s.id, "aria-pressed": i === index, onClick: () => pick(i) }, s.zh))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-main" }, /* @__PURE__ */ import_react3.default.createElement("select", { "aria-label": "选择样卡", value: index, onChange: (e) => pick(+e.target.value) }, samples.map((s, i) => /* @__PURE__ */ import_react3.default.createElement("option", { key: i, value: i }, i + 1, " · ", s.zh, " / ", s.en))), hidden ? /* @__PURE__ */ import_react3.default.createElement(Recall, { c, reveal: () => hide(false) }) : /* @__PURE__ */ import_react3.default.createElement(Card, { key: c.id, card: c, review: recall, sample: true }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-samplefoot" }, /* @__PURE__ */ import_react3.default.createElement("small", null, "自写例句 · 仅作示意 · 不计入复习"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => pick((index + 1) % samples.length) }, "下一张样卡 ›")))));
}
function Recall({ c, reveal }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-recall" }, /* @__PURE__ */ import_react3.default.createElement("small", null, "先回忆一下，这个词在原句里是什么意思？"), /* @__PURE__ */ import_react3.default.createElement("h2", null, c.zh, " ", /* @__PURE__ */ import_react3.default.createElement("span", null, c.en)), /* @__PURE__ */ import_react3.default.createElement(Quote, { item: { ...c.original, explanation: null } }), /* @__PURE__ */ import_react3.default.createElement("p", null, c.question), /* @__PURE__ */ import_react3.default.createElement("button", { className: "cb-primary", onClick: reveal }, "看卡片"));
}
function Book({ page, request }) {
  const [p, update] = (0, import_react3.useState)(page), [query, search] = (0, import_react3.useState)(page.query), [card, open] = (0, import_react3.useState)(null);
  const [reveal, show] = (0, import_react3.useState)(false), [confirm, ask] = (0, import_react3.useState)(false), [busy, wait] = (0, import_react3.useState)(false);
  const [msg, note] = (0, import_react3.useState)(""), [error, warn] = (0, import_react3.useState)(""), [rated, done] = (0, import_react3.useState)(false), [replay, play] = (0, import_react3.useState)(0);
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
  const list = async (dueOnly = p.dueOnly, offset = 0, q = query) => {
    const next = await request({ op: "list", query: q, dueOnly, offset });
    update(next);
    search(q);
    open(null);
    ask(false);
  };
  const select = async (row) => {
    const c = await request({ op: "open", id: row.id });
    open(c);
    done(false);
    ask(false);
    show(!p.dueOnly || c.due > p.today);
  };
  const rate = (remember) => run(async () => {
    const saved = await request({ op: "rate", id: card.id, rev: card.rev, remember });
    open(saved);
    done(true);
    note("已记录，下次复习在 " + saved.due);
    if (!remember) play((x) => x + 1);
  });
  const remove = () => run(async () => {
    await request({ op: "remove", id: card.id, rev: card.rev, confirm: card.id });
    open(null);
    await list();
    note("已从概念本移除，历史聊天中的快照仍保留。");
  });
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-book" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-header" }, /* @__PURE__ */ import_react3.default.createElement("b", null, "概念本"), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: busy, onClick: () => run(() => card ? list(p.dueOnly, p.start, p.query) : list(p.dueOnly, 0, "")) }, card ? "‹ 返回列表" : "刷新")), error && /* @__PURE__ */ import_react3.default.createElement("p", { role: "alert" }, error), busy && /* @__PURE__ */ import_react3.default.createElement("progress", { "aria-label": "正在读写概念本" }), msg && /* @__PURE__ */ import_react3.default.createElement("p", { role: "status" }, msg), card ? /* @__PURE__ */ import_react3.default.createElement("div", null, reveal ? /* @__PURE__ */ import_react3.default.createElement(Card, { key: card.id + ":" + replay, card, review: p.dueOnly }) : /* @__PURE__ */ import_react3.default.createElement(Recall, { c: card, reveal: () => show(true) }), reveal && p.dueOnly && !rated && card.due <= p.today && /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-actions" }, /* @__PURE__ */ import_react3.default.createElement("button", { disabled: busy, onClick: () => rate(false) }, "忘了，再看一遍"), /* @__PURE__ */ import_react3.default.createElement("button", { className: "cb-primary", disabled: busy, onClick: () => rate(true) }, "记得")), rated && /* @__PURE__ */ import_react3.default.createElement("button", { className: "cb-primary", disabled: busy, onClick: () => run(async () => {
    const next = await request({ op: "list", dueOnly: true, query: p.query });
    update(next);
    open(null);
    if (next.rows.length) await select(next.rows[0]);
    else note("这组卡片今天复习完了。");
  }) }, "继续复习 ›"), !p.dueOnly && /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-actions" }, /* @__PURE__ */ import_react3.default.createElement("small", null, "下次复习 ", card.due), confirm ? /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => ask(false) }, "取消"), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: busy, onClick: remove }, "确认从概念本删除")) : /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => ask(true) }, "删除"))) : /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("form", { onSubmit: (e) => {
    e.preventDefault();
    run(() => list());
  } }, /* @__PURE__ */ import_react3.default.createElement("input", { "aria-label": "搜索", placeholder: "中文、英文、原句或来源", value: query, onChange: (e) => search(e.target.value) }), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: busy }, "搜索")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-tabs" }, /* @__PURE__ */ import_react3.default.createElement("button", { "aria-pressed": !p.dueOnly, disabled: busy, onClick: () => run(() => list(false)) }, "全部 ", p.total), /* @__PURE__ */ import_react3.default.createElement("button", { "aria-pressed": p.dueOnly, disabled: busy, onClick: () => run(() => list(true)) }, "今天待复习 ", p.due)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-rows" }, p.rows.map((r) => /* @__PURE__ */ import_react3.default.createElement("button", { key: r.id, disabled: busy, onClick: () => run(() => select(r)) }, /* @__PURE__ */ import_react3.default.createElement("span", null, /* @__PURE__ */ import_react3.default.createElement("b", null, r.zh), " ", r.en, " ", r.context && "· " + r.context, /* @__PURE__ */ import_react3.default.createElement("small", null, r.source)), /* @__PURE__ */ import_react3.default.createElement("small", null, r.due <= p.today ? "待复习" : r.due, " ›")))), !p.rows.length && /* @__PURE__ */ import_react3.default.createElement("p", null, p.query ? "没找到匹配项。清空搜索框后再搜索。" : p.dueOnly ? "今天没有到期的卡片。" : "还没有卡片。试试在对话框输入 /card 表位"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-actions" }, p.start > 0 && /* @__PURE__ */ import_react3.default.createElement("button", { disabled: busy, onClick: () => run(() => list(p.dueOnly, p.start - 20, p.query)) }, "上一页"), p.start + 20 < (p.dueOnly ? p.due : p.total) && /* @__PURE__ */ import_react3.default.createElement("button", { disabled: busy, onClick: () => run(() => list(p.dueOnly, p.start + 20, p.query)) }, "下一页")), /* @__PURE__ */ import_react3.default.createElement("small", null, "输入 /card 加原句来制卡，或输入 /card 示例 看教学样卡。历史列表请点刷新。")));
}
function Saved({ value, request }) {
  const [page, set] = (0, import_react3.useState)(null), [error, warn] = (0, import_react3.useState)("");
  if (page) return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => set(null) }, "‹ 回到这张卡"), /* @__PURE__ */ import_react3.default.createElement(Book, { page, request }));
  return /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb-header" }, /* @__PURE__ */ import_react3.default.createElement("small", null, value.reused ? "已找到旧卡" : "已收进概念本", " · 当时排期 ", value.card.due), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: async () => {
    try {
      set(await request({ op: "list" }));
    } catch (e) {
      warn(e.message);
    }
  } }, "打开概念本")), error && /* @__PURE__ */ import_react3.default.createElement("p", { role: "alert" }, error), value.reading?.explanation && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("strong", null, "读回这句话"), /* @__PURE__ */ import_react3.default.createElement(Quote, { item: value.reading })), !value.reading?.explanation && value.reused && value.card.history[0].sentence !== value.card.original.sentence && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement(Quote, { item: value.card.history[0] }), /* @__PURE__ */ import_react3.default.createElement("small", null, "沿用首次讲解。词义不同可用 /card 原句 | 来源 | 新语境 另存。")), value.reused && value.reading?.explanation && /* @__PURE__ */ import_react3.default.createElement("small", null, "下方沿用收藏的概念图，第三格已切换到这次的原句。"), /* @__PURE__ */ import_react3.default.createElement(Card, { card: value.reading?.explanation ? { ...value.card, original: value.reading, back: value.reading.explanation.back } : value.card }), ["表位", "蛋白质折叠", "氨基酸残基"].includes(value.card.zh) && /* @__PURE__ */ import_react3.default.createElement("details", null, /* @__PURE__ */ import_react3.default.createElement("summary", null, "拖动试试，沿链距离和空间距离一样吗？"), /* @__PURE__ */ import_react3.default.createElement("style", null, entry_default), /* @__PURE__ */ import_react3.default.createElement(Fold, null)));
}
function Row({ node, request, value }) {
  if (node?.args?.trim().startsWith("~{")) return null;
  let v = value;
  if (node?.outcome?.kind === "success") try {
    v = JSON.parse(node.outcome.text);
  } catch {
  }
  if (v?.kind === "local") return null;
  if (v?.kind === "samples") return /* @__PURE__ */ import_react3.default.createElement(Gallery, { embedded: !!value });
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "cb" }, /* @__PURE__ */ import_react3.default.createElement("style", null, style_default), !value && !node?.outcome ? /* @__PURE__ */ import_react3.default.createElement("div", { role: "status" }, "正在整理概念卡… ", /* @__PURE__ */ import_react3.default.createElement("progress", null)) : v?.kind === "book" ? /* @__PURE__ */ import_react3.default.createElement(Book, { page: v.page, request }) : v?.kind === "card" ? /* @__PURE__ */ import_react3.default.createElement(Saved, { value: v, request }) : /* @__PURE__ */ import_react3.default.createElement("p", { role: "alert" }, node?.outcome?.text || "卡片暂时无法显示。"));
}

// src/client.jsx
var name = "dsh-conceptbridge";
var inject = ["slots", "remote", "remote.commands"];
function apply(ctx) {
  const bind = (sessionId) => {
    async function execute(cmd) {
      const reply = await ctx.remote.commands.execute(sessionId, cmd, []);
      if (!reply?.ok || !reply.value) throw Error(reply?.error?.message || "未找到概念本命令，请确认插件已启用。");
      const { result } = reply.value;
      if (result?.kind !== "success") throw Error(result?.text || "没有收到讲解，请重试。");
      let data;
      try {
        data = JSON.parse(result.text);
      } catch {
        throw Error("未收到有效的讲解，请重试。");
      }
      if (!["card", "book", "samples", "local"].includes(data?.kind)) throw Error("无法识别结果，请重试。");
      return data;
    }
    return { sessionKey: sessionId, execute, request: async (action) => (await execute("/card ~" + JSON.stringify(action))).payload };
  };
  const tool = "conversation.input.right";
  function Button(props) {
    return /* @__PURE__ */ import_react4.default.createElement(Launcher, { key: props.sessionKey, ...props, Result: Row });
  }
  ctx.slots.inject(tool, () => ctx.slots.register({ name: tool, id: "concept-book-entry", inject: bind }, Button));
  const slot = "conversation.chat.commandview";
  ctx.slots.inject(slot, () => ctx.slots.register({ name: slot, key: "card", inject: (id) => ({ request: bind(id).request }) }, Row));
}

return module.exports;}});
