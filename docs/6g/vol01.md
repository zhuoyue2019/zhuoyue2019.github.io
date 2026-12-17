# 6G 核心网长什么样？

<!-- 本页由 scripts/eli5_to_site.py 从本地学习页转换生成；改内容请改源页后重新转换 -->

<div class="eli5 eli5-vol01" markdown>

<div class="hero">
<div class="kicker">TR 23.801-01 · 分册01 · 全册 ELI5 版</div>
<p>24 个关键问题（KI）的白话解释 · 面向非专家</p>
<div class="oneline">💡 <b>一句话：6G 核心网基本确定是"5G 的深度进化版"，不是推倒重来。</b>几乎每个设计课题都写"以 5G 为起点"——但中间反复出现"新造 vs 增强"的较量，还多了感知、AI、算力这几样 5G 没有的"新器官"。</div>
</div>

<div class="stat-row">
<div class="stat"><span class="big-num">24</span>个课题<br><span class="src">全册 KI</span></div>
<div class="stat"><span class="big-num">5</span>个批次<br><span class="src">分批精读</span></div>
<div class="stat"><span class="big-num">5</span>场争论<br><span class="src">"新建 vs 演进"</span></div>
<div class="stat"><span class="big-num">4</span>大新器官<br><span class="src">感知/AI/数据/算力</span></div>
</div>

## ① 背景：5G 核心网像一家公司

<div class="card">
<p>5G 核心网是把很多"网元"（功能模块）连起来的一张网。它们互相找对方帮忙，靠一套"服务化架构"（SBA）：<b>你要找同事，先打给前台（NRF）问谁是干这活的</b>，前台给你简历，你再打过去，中间还可能要总机转接（SCP）。</p>
<div class="analogy"><span class="a-label">类比</span><br>
5G 核心网 = 一家公司：前台（NRF）管名录、总机（SCP）管转接，找人办事要"先问再打"。<br>
6G 的问题 = 公司人更多了、活更急了（感知、AI、算力都是新部门），老前台和总机成了瓶颈。<br>
<span class="src">※ 类比到这里为止：核心网是软件，不是真有人。但"问路成本高、拓扑暴露大"的麻烦是真的。</span>
</div>
</div>

## ② 全册地图：5 个批次把 6G 核心网拼完整

<div class="flowbox">
<div class="stage"><div class="s-num">批1</div><div class="s-name">地基</div>KI#2 服务化架构<br>KI#17 5G→6G 搬家</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">批2</div><div class="s-name">新眼睛+天网</div>KI#20 通感一体<br>KI#23 卫星/无人机接入</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">批3</div><div class="s-name">体验+大门</div>KI#5 QoS 协作<br>KI#7 能力开放统一大门</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">批4</div><div class="s-name">大脑+保姆+算力</div>KI#18 网络长大脑<br>KI#19 AI 宝宝保姆<br>KI#22 算网一体</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">批5</div><div class="s-name">收尾</div>KI#16 监管优先<br>8 个 KI 一分钟速览<br>全册结论</div>
</div>

<p class="sub">批次 1-5 恰好是"地基 → 新能力 → 体验/开放 → 智能 → 监管"，读完就能拼出 6G 核心网的完整设计全景。</p>

## ③ 全册核心悬念：同一场争论吵了 5 次

<p class="sub">"为 6G 新造，还是在 5G 上增强？"——不是吵一次，是至少五处同构分歧。</p>

<table>
<thead><tr><th style="width:20%">课题</th><th>新造派</th><th>增强派</th></tr></thead>
<tbody>
<tr><td class="k">KI#7 能力开放</td><td>全新 6G 开放框架</td><td>增强 5G 的 NEF</td></tr>
<tr><td class="k">KI#18 AI for 6G</td><td>专用 AI 网元（新大脑器官）</td><td>给现有网元装智力</td></tr>
<tr><td class="k">KI#22 算网一体</td><td>核心网主导、新 CP 功能</td><td>沿用 5G 边缘计算机制</td></tr>
<tr><td class="k">KI#4 用户面</td><td>N4 接口改 SBI</td><td>PFCP 协议演进</td></tr>
<tr><td class="k">KI#1 控制信令</td><td>模块化 NAS</td><td>5G NAS 演进</td></tr>
</tbody>
</table>

<div class="card">
<p>这个思维模式贯穿全册，<b>SA#114 全会（2026-12）的方向性结论，会一次性影响这 5 个课题的走向</b>。所以跟踪 6G 架构，盯"新造 vs 演进"就够了。</p>
</div>

## ④ 4 大"新器官"不是孤立的，是闭环

<div class="flowbox">
<div class="stage"><div class="s-num">感知</div><div class="s-name">KI#20</div>网络长出"眼睛"，探测环境</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">数据</div><div class="s-name">KI#21</div>感知结果/AI 训练数据怎么传</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">AI</div><div class="s-name">KI#18/19</div>理解和执行意图</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">算力</div><div class="s-name">KI#22</div>推理/训练需要计算资源</div>
</div>

<div class="loop-note">⟳ 算力支撑 AI 推理 → AI 调度感知 → 感知产生数据 → 数据喂给 AI，一圈转起来</div>

<p class="sub">读任何一个新器官都要连带另外三个——这是全册最强的内部依赖链。</p>

## ⑤ 几个外行也能懂的关键概念

<div class="grid2">
<div class="card">
<h3><span class="tag amber">intent（意图）</span></h3>
<p>只说<b>"要什么"</b>（目标、条件、约束），<b>不说"怎么做"</b>。你说"我要视频会议不卡"，网络自己想办法。</p>
</div>
<div class="card">
<h3><span class="tag teal">QoS 协作</span></h3>
<p>5G 的 QoS 像"办固定宽带套餐"；6G 像"叫车"——UE/应用/网络三方商量着来，目标达不到还能优雅降级。</p>
</div>
<div class="card">
<h3><span class="tag blue">单注册迁移</span></h3>
<p>5G 用户搬进 6G 用"一个户口本（UDM）+ 两个家互通"。双注册已否决，单注册是基线。</p>
</div>
<div class="card">
<h3><span class="tag amber">感知（ISAC）</span></h3>
<p>5G 是"保安用望远镜盯一个点"；6G 是"一套监控系统"——有摄像头、中控、存储，还能对外卖感知服务。</p>
</div>
<div class="card">
<h3><span class="tag teal">算网一体</span></h3>
<p>5G 只负责把货送到最近仓库；6G 一边派单、一边看哪家仓库闲、哪家熟手多——通信和计算联合调度。</p>
</div>
<div class="card">
<h3><span class="tag blue">AI agent 保姆</span></h3>
<p>用户手机里的 AI 助手想找"附近能帮订票的 AI"——6G 网络负责登记、寻找、牵线（KI#19）。</p>
</div>
</div>

## ⑥ 三个还没定的事（SA#114 之后回头看）

<div class="card">
<p><span class="tag red">待定</span></p>
<ul style="margin:10px 0 10px 22px;">
<li><b>MCX 优先处理方案还没成文</b>——消防对讲关键时刻不被挤掉属于 KI#16，但 3GPP 只写了 MPS，没写 MCX 专属方案</li>
<li><b>AI 流量特征归哪个工作组</b>（KI#19.5）——待 TSG SA 全会定</li>
<li><b>SA2/SA5 数据框架分工</b>（KI#21）——避免两家各做一套数据底座</li>
</ul>
<div class="boundary"><span class="b-label">别搞混</span><br>
全册的方案大多是"研究级"（TR），不是最终规范。6G 现在定了方向，细节要到 Rel-21 规范化阶段（2028 年前后）才落文字。
</div>
</div>

## ⑦ 三条跟踪主线的锚点都定位了

<table>
<thead><tr><th>主线</th><th>锚点课题</th><th>要点</th></tr></thead>
<tbody>
<tr><td class="k">MCX 应急通信</td><td>KI#16 + 分册03</td><td>MPS 方案已写、MCX 优先未成文——观察 01-C</td></tr>
<tr><td class="k">ISAC / 无人机</td><td>KI#20 + KI#23</td><td>感知模式族、卫星/星载核心网——批2 精读</td></tr>
<tr><td class="k">AI / 算力</td><td>KI#18 / 19 / 22</td><td>NWDAF 知识升级路标 + 算网一体——批4 精读</td></tr>
</tbody>
</table>

<footer>
<p>来源：TR 23.801-01（v0.11.0）正文 · 分册01 白话解读（全 24 KI 精读）· 全景地图 · SA#114 全会情报（SP-261247 等）</p>
<p>📖 完整精读版：<a href="../vol01-full/">分册 01 全文</a>（逐个 KI 展开：为什么需要 → 说人话 → 3GPP 怎么解 → 和哪些标准、场景相关）</p>
<p class="small">标准仍在演进；"演进派占优"是方案层面现状，SA#114 后以全会决议为准。</p>
</footer>

</div>
