# AI agent 和 intent，到底什么关系？

<!-- 本页由 scripts/eli5_to_site.py 从本地学习页转换生成；改内容请改源页后重新转换 -->

<div class="eli5 eli5-ai-intent" markdown>

<div class="hero">
<div class="kicker">6G · 一句话讲清楚</div>
<p>2026-12 标准研究笔记 · 面向非专家版（原文精读 + AI 辅助检索双路径）</p>
<div class="oneline">💡 <b>intent 是「你要什么」，AI agent 是「怎么帮你做到」。</b>6G 让网络自己学会听懂人话，AI agent 就是那个负责听懂并干活的"脑子"。</div>
</div>

<div class="stat-row">
<div class="stat"><span class="big-num">2</span>个主角<br><span class="src">intent &amp; AI agent</span></div>
<div class="stat"><span class="big-num">3</span>步流水线<br><span class="src">Intent→Skill→指令</span></div>
<div class="stat"><span class="big-num">4</span>种执行体<br><span class="src">谁来实现 intent</span></div>
<div class="stat"><span class="big-num">3</span>条路线<br><span class="src">架构怎么选</span></div>
</div>

## ① 为什么 5G 不够，6G 要"长脑子"？

<div class="card">
<p><span class="tag blue">背景</span></p>
<p>5G 的网络像一个<b>按手册办事的机关</b>：每个请求都查表执行。旁边有个分析员 <b>NWDAF</b> 负责看数据、递建议，但<b>做决定的还是人写的规则</b>。</p>
<p>6G 想让这个机关<b>长出自主性</b>：你说"我要一个流畅的视频会议"，网络自己决定"调高带宽 + 换条路 + 提前预测卡顿"。这就是 intent 和 AI agent 登场的意义。</p>
<div class="analogy"><span class="a-label">类比</span><br>
5G 网络 = 一台按菜谱做菜的机器：每个菜照抄步骤，旁边有个助手（NWDAF）告诉你"可能要糊了"，但火候还是厨师定的。<br>
6G 网络 = 一位会自己看情况的厨师：你说"今晚想吃清淡点"，他根据冰箱里有什么、几个人吃，自己定菜单。<br>
<span class="src">※ 类比到这里为止：机器做菜没有"理解"，AI agent 的"理解"也只是程序化的匹配和规划，不是人那样的意识。</span>
</div>
</div>

## ② 两个主角：intent 与 AI agent

<div class="grid2">
<div class="card">
<h3><span class="tag amber">主角 1</span> Intent（意图）</h3>
<p><b>是"要求"，不是"做法"。</b></p>
<p>官方定义（TR 23.801）：intent 是发起的期望，包含<b>需求、目标、条件、指南和约束</b>——但<b>不指定怎么实现</b>。</p>
<p class="small">例子：不说"给我 5Gbps 带宽"，而说"我要这个视频会议不卡"。</p>
</div>
<div class="card">
<h3><span class="tag teal">主角 2</span> AI agent（AI 智能体）</h3>
<p><b>是"执行者"，负责听懂和干活。</b></p>
<p>标准定义：自主代表用户、系统或应用执行任务的智能体。<span class="small">⚠️ 但目前 SA WG1 的定义<b>还没定稿</b>，还是研究级概念。</span></p>
<p class="small">例子：收到"视频会议不卡"，它分解成"查位置 → 调 QoS → 预测拥塞 → 改路由"并执行。</p>
</div>
</div>

<div class="card">
<h3>关系一句话</h3>
<p style="font-size:1.1em; font-weight:700; text-align:center; margin:10px 0;">intent 是<span class="pill">业务输入/驱动载体</span> → AI agent 是<span class="pill">理解者·编排者·执行者</span></p>
<div class="analogy"><span class="a-label">类比</span><br>
把 6G 网络想象成一家<b>客服中心</b>：用户打来说"我要修好我的网"（这是 intent），客服（AI agent）负责听清需求、拆成几个工单、安排师傅、最后回访确认修好了。<br>
<span class="src">※ 客服会"假装听懂"，AI agent 也只是按预训练的模式匹配——不是真正的语言理解。这是行业普遍接受的分寸。</span>
</div>
</div>

## ③ intent 怎么变成真正的网络操作？—— 三步流水线

<div class="flowbox">
<div class="stage"><div class="s-num">1</div><div class="s-name">Intent</div>抽象的"要什么"<br><span class="small">（UE / AF / 运营商提出）</span></div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">2</div><div class="s-name">Skill</div>匹配网络能力仓库<br><span class="small">（工具技能的"说明书"）</span></div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">3</div><div class="s-name">Service Directive</div>确定的 3GPP 服务指令<br><span class="small">（真正调网元接口干活）</span></div>
</div>

<p class="sub">就像：想修手机（Intent）→ 查师傅会哪些项目（Skill）→ 下单指派具体维修单（Service Directive）。</p>

## ④ "听懂 + 干活"的脑子，放在网络的哪里？

<p class="sub">标准里讨论了 4 种放法（执行体），这是 6G 架构争论的核心。</p>

<div class="exe">
<div class="exe-card">
<h3>1. 专用 AI 网元</h3>
<p class="who">NW-Agent / AI Agent NF</p>
<p>新建一个专门的"大脑器官"，里面有 Intent Handler（校验）、Planner（规划）等角色。</p>
</div>
<div class="exe-card">
<h3>2. 集中式意图服务</h3>
<p class="who">ISF（Intent Serving Function）</p>
<p>一个集中网元，拆成 IHLF（听清+校验）和 IFLF（分解+调度），只走标准接口，对老网元影响小。</p>
</div>
<div class="exe-card">
<h3>3. 独立 AI 域</h3>
<p class="who">Separated AI Domain</p>
<p>在核心网里单独划一个 AI 部门，与通信域隔离。AI 出问题不影响基本打电话/上网。</p>
</div>
<div class="exe-card">
<h3>4. 北向入口</h3>
<p class="who">NEF / IEG / ITF</p>
<p>第三方应用从外面进来时的"门卫"，负责鉴权、翻译、转发给内部的脑子。</p>
</div>
</div>

<p class="sub">※ 这个"脑子放哪"的问题，正是 SA#114 全会（2026-12 正在开）要收口的焦点。</p>

## ⑤ 三条路线怎么选？—— 一张表看明白

<table>
<thead><tr><th style="width:16%">维度</th><th>NW-Agent（多 Agent 协同）</th><th>ISF（集中式）</th><th>AI Domain（独立域）</th></tr></thead>
<tbody>
<tr><td class="k">接入方式</td><td>UE 走控制面/用户面；AF 走网关</td><td>UE / AF 直接找 IHLF</td><td>UE 走 AI1 接口；AF 走 AI2 接口</td></tr>
<tr><td class="k">怎么分解</td><td>Planner 拆成任务计划，调动多个专业 Agent</td><td>IHLF→IFLF 拆解，定标准 SBI 服务</td><td>在技能仓库匹配 Skill（如 mcp://skill/...）</td></tr>
<tr><td class="k">最大优点</td><td class="pro-item">最灵活，能处理复杂跨域任务，全闭环自愈</td><td class="pro-item">对老网元冲击小，标准落地门槛低，易管控</td><td class="pro-item">AI 与通信强隔离，AI 挂不毁通信，漫游低时延</td></tr>
<tr><td class="k">最大缺点</td><td class="con-item">要定义新接口协议，多 Agent 难治理</td><td class="con-item">集中式单点，可能成为瓶颈</td><td class="con-item">架构最重，部署成本高</td></tr>
<tr><td class="k">适合谁</td><td>复杂创新业务：全网 QoE 保障、算网一体</td><td>常规意图控制：QoS 调节、切片替换——<b>5G 平滑过渡 6G</b></td><td>高频大流量 AI 交互、端网协同训练、漫游</td></tr>
</tbody>
</table>

## ⑥ 最新进展：SA#114 全会正在定方向

<div class="card">
<p><span class="tag red">情报 · 2026-12-08~11 全会进行中</span></p>
<p>主席提案方向（待正式批准）：</p>
<ul style="margin:10px 0 10px 22px;">
<li>intent 由<b>单一 TBDF</b> 处理 → 对应上面<b>第 2 种（集中式 ISF）</b>路线，名字待定</li>
<li>intent 传输走<b>控制面 + 用户面双通道</b>，用新专用 NAS 消息，不用 NAS 消息"搭便车"</li>
<li>AI 参与基本连接 = <b>可选、给建议</b>，基本连接不依赖 AI（17 家运营商 + 各阵营一致）</li>
<li>残余分歧：AI 网元用<b>一个还是两个</b>（MediaTek 一个 vs 中国移动两个）</li>
</ul>
<div class="boundary"><span class="b-label">别搞混</span><br>
AI agent 参与优化 ≠ 基本连接靠 AI。六家阵营全同意：6G 该"能打电话打电话"，AI 是增强项，不是地基。这也是运营商最看重的底线。
</div>
</div>

## ⑦ 常见误区

<div class="card">
<div class="boundary"><span class="b-label">误区 1</span><br>
"AI agent 是 6G 的一个正式功能" —— <b>不是。</b>目前只是研究概念，正式定义还没定稿。
</div>
<div class="boundary"><span class="b-label">误区 2</span><br>
"intent 和 AI 是同一件事" —— <b>不是。</b>intent 是"要求"，AI agent 是"执行者"，也可能有非 AI 的方式处理 intent。
</div>
<div class="boundary"><span class="b-label">误区 3</span><br>
"6G 网络离不开 AI" —— <b>不是。</b>全会共识：基本连接不依赖 AI，AI 出问题网络照样跑。
</div>
</div>

## ⑧ 这份结论是怎么来的？—— 双路径交叉验证

<div class="grid2">
<div class="card">
<h3><span class="tag blue">原文精读</span> 标准原文 + 情报</h3>
<p>读 TR 23.801 原文、分册白话解读，叠加 SA#114 全会最新决策。</p>
<p class="pro-item">✔ 能给出"条款级"引用 + 今天会议的最新立场</p>
</div>
<div class="card">
<h3><span class="tag teal">AI 辅助检索</span> 交原文问 AI</h3>
<p>把 KI#7/18/19 三个分节交给 AI 检索工具，带出处问两轮。</p>
<p class="pro-item">✔ 从原文里扒出了具体功能实体名（IIF/IEG/IHLF/IFLF/GWLF/ITF…）</p>
</div>
</div>

<div class="card">
<p><b>两条路径结论一致</b>（intent 是表达、AI agent 是执行），又互补：AI 检索补细节实体，原文精读补最新决策。正是这样交叉，才敢给上面这些结论。</p>
</div>

<footer>
<p>来源：TR 23.801-01（v0.11.0）§5.18/§5.19 · 分册 01 白话精读（KI#18/19/22）· SA#114 全会情报（SP-261247 等）· AI 辅助检索两轮问答</p>
<p>📖 完整研读笔记：<a href="../ai-intent-full/">AI / Intent 研读笔记（全文）</a> · 本文为面向非专家的可视化解释版</p>
<p class="small">标准仍在演进，AI agent 定义未定稿、TBDF 名称待定、AI 网元一个/两个待收口——读完后以 SA#114 最终决议为准。</p>
</footer>

</div>
