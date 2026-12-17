# 6G 给"应急对讲"带来了什么

<!-- 本页由 scripts/eli5_to_site.py 从本地学习页转换生成；改内容请改源页后重新转换 -->

<div class="eli5 eli5-vol03" markdown>

<div class="hero">
<div class="kicker">TR 23.801-03 · 分册03 · 白话 ELI5 版</div>
<p>MC 关键任务通信的 21 个课题 · 面向非专家</p>
<div class="oneline">💡 <b>一句话：应急通信（公安/消防的对讲、视频、数据）在 6G 有三个大方向——"会说话"（听懂人话、机器人入编）、"断网也能用"（卫星、脱网直连、孤岛站点）、"能感知"（把网络当眼睛）。</b>其中最核心的一仗是"三个对讲机合成一台"（MC 服务融合）。</div>
</div>

<div class="stat-row">
<div class="stat"><span class="big-num">21</span>个课题<br><span class="src">全册 KI</span></div>
<div class="stat"><span class="big-num">4</span>个工作项<br><span class="src">WT#1~#4</span></div>
<div class="stat"><span class="big-num">5</span>个 P0 重点<br><span class="src">最高优先级</span></div>
<div class="stat"><span class="big-num">1</span>个灵魂课题<br><span class="src">MC 服务融合</span></div>
</div>

## ① 背景：MC 是"关键任务通信"

<div class="card">
<p>MC（Mission Critical）是指挥调度用的"专业三件套"：<b>MCPTT</b>（对讲）、<b>MCVideo</b>（视频）、<b>MCData</b>（数据）。公安、消防、应急用它指挥——特点是 <b>可靠性优先</b>（话权建立要快到 <300ms），不是"能用就行"的普通通信。</p>
<div class="analogy"><span class="a-label">类比</span><br>
普通手机 = 家用聊天软件，卡顿重拨都行。<br>
MC = 给军警用的指挥电台：关键时刻不能断，一声令下要秒通。<br>
<span class="src">※ 本册讨论的是"6G 给这套专业通信补什么能力"，不是手机网络本身。</span>
</div>
</div>

## ② WT#1：6G 给 MC 带来 5 件新本事

<div class="exe">
<div class="exe-card amber-line">
<h3>1.1 PDT 互通</h3>
<p class="small">中国的警用对讲（PDT）和 3GPP 的 MC 是两套体系——6G 升级"翻译官"（IWF），让它们能互相通话。<span class="src">P0</span></p>
</div>
<div class="exe-card amber-line">
<h3>1.2 泛在覆盖</h3>
<p class="small">地面基站全毁还有卫星/高空平台/无人机——难点在"切换时话权不丢、组呼跨天地还正常"。<span class="src">P0</span></p>
</div>
<div class="exe-card">
<h3>1.3 AI 助理</h3>
<p class="small">说一句"给三中队开通视频回传"就自动执行——目前还是"占坑型"课题，等 6G AI 框架成熟。<span class="src">P3</span></p>
</div>
<div class="exe-card">
<h3>1.4 机器人入编</h3>
<p class="small">侦察机器人能不能分一个 MC 身份、成为组里正式成员？——"机器人入编考试"。<span class="src">P1 新场景</span></p>
</div>
<div class="exe-card amber-line">
<h3>1.5 ISAC 侦察兵</h3>
<p class="small">让基站长出"眼睛"：直接问系统"这片区域有几个活动目标"，而不是派人去翻。<span class="src">P0</span></p>
</div>
</div>

## ③ WT#2：6G 网络底座（4 个跟进型课题）

<div class="grid2">
<div class="card">
<h3>2.1 会话连接 · 2.3 切片</h3>
<p>6G 门厅布局变了，MC 的"进门手续"要不要重办？切片在 5G 已支持 MC 独立"专属车道"，6G 延续。</p>
<p class="small">都等 SA2 结果，跟踪即可。</p>
</div>
<div class="card">
<h3>2.2 QoS 特性 · 2.4 迁移</h3>
<p>6G 的 QoS 加新参数维度，MC 能不能跑得更好？用户在 4G/5G/6G 间漫游搬家，迁移协议怎么定？</p>
<p class="small">2.2 决定 MC 业务能否按预测提前预留资源；2.4 依赖 SA2 漫游结论。</p>
</div>
</div>

## ④ WT#3：MC 应用架构演进 —— 本分册的灵魂

<div class="exe">
<div class="exe-card teal-line">
<h3>3.6 MC 服务融合 ⭐灵魂</h3>
<p class="small">今天应急要带三台设备（对讲机/摄像头/传真机），6G 合成"一台智能终端"——语音+视频+文件随叫随到。<span class="src">P0，SA#114 重点观察</span></p>
</div>
<div class="exe-card">
<h3>3.4 融合用户档案</h3>
<p class="small">一个消防员在系统里"分裂"成三个身份（三套账号）——先合并档案，服务融合才有基础。<span class="src">P1</span></p>
</div>
<div class="exe-card">
<h3>3.3 / 3.5 脱网定位</h3>
<p class="small">隧道/地下室没基站，对讲机自己变"小基站+测距仪"；或"队友互助+基站补位"的混合打法。<span class="src">P1</span></p>
</div>
<div class="exe-card">
<h3>3.1 / 3.2 双层韧性</h3>
<p class="small">话务员病了（MC 服务器挂）怎么办？后台系统瘫痪了怎么办？——"怎么接状态而不让用户察觉"。<span class="src">P2</span></p>
</div>
<div class="exe-card">
<h3>3.7 地理区域目标</h3>
<p class="small">从"按名单建群"升级为"按地图建群"——调度员画个圈，圈内授权用户自动入组。<span class="src">P0</span></p>
</div>
<div class="exe-card">
<h3>3.8 MC 网关 UE</h3>
<p class="small">一台"翻译机"贴近老式对讲机，把它们代理进 MC 系统——省掉四级中转。<span class="src">P1</span></p>
</div>
</div>

<div class="card">
<p><span class="tag red">为什么 3.6 是灵魂</span> <b>正反两面</b>：正面——融合后单一服务器掌握全部媒体态，前馈仲裁输入更全；反面——<b>融合方向能否被采纳本身未定，所有以"统一 MC 服务器"为前提的方案都要等 SA#114 及后续决议</b>。</p>
</div>

## ⑤ WT#4：杂项但有硬货（4 个）

<table>
<thead><tr><th>课题</th><th>说人话</th><th>优先级</th></tr></thead>
<tbody>
<tr><td class="k">4.1 脱网位置管理</td><td>测距是"感知"，位置管理是"分发"——位置怎么传给队友</td><td>中</td></tr>
<tr><td class="k">4.2 一人多机寻址</td><td>从"给张三打电话"升级为"给张三的胸前执法记录仪打电话"</td><td>低</td></tr>
<tr><td class="k">4.3 KPI 劣化告知</td><td>组呼里一个人信号差，所有人体验一起劣化——要做"告知机制"</td><td>中</td></tr>
<tr><td class="k">4.4 隔离站点韧性</td><td>基站变"离线便利店"——回传断了，本地用户还能自力更生</td><td>中</td></tr>
</tbody>
</table>

## ⑥ 全册跟踪优先级总览

<table>
<thead><tr><th style="width:18%">优先级</th><th>课题</th><th>理由</th></tr></thead>
<tbody>
<tr><td class="k">P0 最高</td><td>#1.1 #1.2 #1.5 #3.6 #3.7</td><td>6G 时代 MC 形态变化最大的五处 + SA#114 观察重点</td></tr>
<tr><td class="k">P1 高</td><td>#1.4 #3.4 #3.8 #3.3/#3.5</td><td>新场景（机器人入编/网关 UE）或融合前置条件</td></tr>
<tr><td class="k">P2 中</td><td>#2.2 #2.4 #3.1/3.2 #4.1 #4.3 #4.4</td><td>部署/韧性相关，SA#114 后重看</td></tr>
<tr><td class="k">P3 低</td><td>#1.3 #2.1 #2.3 #4.2</td><td>占坑或业务面窄，跟踪即可</td></tr>
</tbody>
</table>

## ⑦ 别搞混 / 待核实

<div class="card">
<div class="boundary"><span class="b-label">边界 1</span><br>
<b>MCX 优先处理方案还没成文</b>（KI#16）——分册 01 只写了 MPS（特权用户的优先通道），MCX 专属优先还在"欠着"。这是 SA#114 观察项 01-C 的重点。
</div>
<div class="boundary"><span class="b-label">边界 2</span><br>
3.3 完全脱网 vs 3.5 有网/半网是<b>两种场景</b>——别混。3.5 的争议点是定位服务器（SLPS）放 MC 系统侧还是队长 UE 上。
</div>
<div class="boundary"><span class="b-label">待核实</span><br>
机器人是否需要专用 5QI、SLPS 位置之争的方案对比、终端级互通的密钥透传方案——以 §5 方案章节与 SA#114 决议为准。
</div>
</div>

<footer>
<p>来源：TR 23.801-03 v0.5.0 · 分册03 白话解读 · 与分册01 KI#16 / 分册02 线B 交叉核对 · SA#114 全会情报</p>
<p>📖 完整精读版：<a href="../vol03-full/">分册 03 全文</a>（逐个 KI 展开：为什么需要 → 说人话 → 3GPP 怎么解 → 和哪些标准、场景相关）</p>
</footer>

</div>
