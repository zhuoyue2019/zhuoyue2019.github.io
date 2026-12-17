# 6G 的"能力开放"和"感知使能"

<!-- 本页由 scripts/eli5_to_site.py 从本地学习页转换生成；改内容请改源页后重新转换 -->

<div class="eli5 eli5-vol02" markdown>

<div class="hero">
<div class="kicker">TR 23.801-02 · 分册02 · 白话 ELI5 版</div>
<p>两条精读线 · 面向非专家</p>
<div class="oneline">💡 <b>一句话：5G 的能力开放是"散装的"（NEF/CAPIF/SEAL 各开各的门），6G 想收拢成"统一总站 + 智能前台"；同时把感知能力做成一条给各行业的"流水线"。</b>两条线其实是一件事的两面——都是"怎么把网络能力安全地交给外面的人用"。</div>
</div>

<div class="stat-row">
<div class="stat"><span class="big-num">2</span>条精读线<br><span class="src">开放 + 感知使能</span></div>
<div class="stat"><span class="big-num">7</span>个开放课题<br><span class="src">线A §4.1</span></div>
<div class="stat"><span class="big-num">4</span>节感知链条<br><span class="src">线B §4.6</span></div>
<div class="stat"><span class="big-num">6</span>组速览<br><span class="src">其余一分钟</span></div>
</div>

## ① 背景：5G 开放是"三个部门各开各的窗"

<div class="card">
<p>5G 时代，第三方应用想用网络能力，得找三个部门：<b>NEF</b>（开放核心网能力）、<b>CAPIF</b>（管 API 框架）、<b>SEAL</b>（管垂直行业使能）。每个部门一套规则，想办事得跑三个窗口。</p>
<div class="analogy"><span class="a-label">类比</span><br>
5G 能力开放 = 政府办事大厅开了三个窗口，每个窗口只管一类事，办综合业务要来回跑。<br>
6G 想建 = 一个<b>统一服务大厅</b>，所有能力（通信/感知/AI/数据）从一个门进出，前台还能"听懂人话"（intent）和"服务 AI 助手"（AI agent）。<br>
<span class="src">※ 这只是方向，标准里"大厅"具体长什么样还在吵（新建 vs 翻新）。</span>
</div>
</div>

## ② 线A：能力开放总线（§4.1）—— 7 个课题走一遍

<div class="exe">
<div class="exe-card">
<h3>1.1 Intent 入口</h3>
<p class="small">说需求不说步骤："我要 A 区域视频覆盖"，而不是"先调定位 API 再调视频 API"。</p>
</div>
<div class="exe-card">
<h3>1.2 能耗横切面</h3>
<p class="small">调 API 像网购，每个服务标"碳账单"，按需选"要快"还是"要省"。</p>
</div>
<div class="exe-card">
<h3>1.3 AI 代理当调用方</h3>
<p class="small">AI agent 不是人点按钮——它带"一句话需求"来，要能语义搜索 API、打包跨部门的"场景套餐"。</p>
</div>
<div class="exe-card">
<h3>1.4 跨运营商开放</h3>
<p class="small">你家没有的传感器，借邻居家的用——6G 新能力太贵，可能只在部分地区部署。</p>
</div>
<div class="exe-card">
<h3>1.5 API 性能画像</h3>
<p class="small">以前只问"做不做得出来"，现在要问"多久上菜、烧多少 token"——给每个 API 建性能档案。</p>
</div>
<div class="exe-card">
<h3>1.6 目标 UE 在不在</h3>
<p class="small">快递员出发前先看收件人在不在家——避免"授权了却扑空"。</p>
</div>
<div class="exe-card">
<h3>1.7 CAPIF 名分</h3>
<p class="small">新框架和旧 CAPIF 是"继承"还是"取代"？——读 6G 开放体系的"地图钥匙"。</p>
</div>
</div>

<div class="card">
<p><span class="tag amber">隐藏高价值</span> <b>1.3 "场景级 API 编排"</b>：让 AI agent 说一句需求、自动串起多个 API 完成场景任务——这与"融合控制节点作为外部 AF 编排公网能力"的思路同构。若 6G 把它标准化，现有编排方案就是它的实现。</p>
</div>

## ③ 线B：感知使能流水线（§4.6）—— 4 个课题串成链条

<div class="flowbox">
<div class="stage"><div class="s-num">6.1</div><div class="s-name">感知融合</div>Wi-Fi/摄像头/LiDAR<br>+ 基站感知拼成一张态势图</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">6.2</div><div class="s-name">垂直交付</div>同一批感知数据<br>按各行业"菜系"加工成成品</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">6.3</div><div class="s-name">跨网联邦</div>目标跨运营商移动<br>感知服务像漫游一样自动切换</div>
<div class="arrow">→</div>
<div class="stage"><div class="s-num">6.4</div><div class="s-name">感知验证</div>拿"真值"当标准答案核对<br>发现偏差、反馈改进</div>
</div>

<div class="grid2">
<div class="card">
<h3><span class="tag teal">类比</span></h3>
<p>6.1 感知融合 = <b>侦察情报融合中心</b>：核心网感知是"肉眼"，应用层传感器是"红外/激光/光学工具箱"，拼成完整态势。<span class="small">难点：时空同步——LiDAR 15ms 一帧、摄像头 30FPS，哪帧和哪帧配对？</span></p>
</div>
<div class="card">
<h3><span class="tag teal">类比</span></h3>
<p>6.4 感知验证 = <b>给感知装质检科</b>：感知结果是"目击者证词"会看错，拿第三方真值当"标准答案"核对，发现偏差反馈改进。<span class="small">这是感知从"能用"到"敢用"的最后一公里。</span></p>
</div>
</div>

## ④ 对跟踪主线最重要的 3 个点

<table>
<thead><tr><th>主线</th><th>对应课题</th><th>为什么重要</th></tr></thead>
<tbody>
<tr><td class="k">感知置信度</td><td>6.4 感知验证</td><td>"置信度"从各家私有参数变成 6G 标准的评估/验证输出——依赖感知做决策的应用有了标准化的验证闭环</td></tr>
<tr><td class="k">专网借用公网感知</td><td>6.1 感知融合</td><td>"公网借眼、专网出手"本质就是非 3GPP 感知融合——6G 若标准化，竞争点上移到"多源冲突时如何仲裁"</td></tr>
<tr><td class="k">UAS 跨域监管</td><td>6.3 跨网感知联邦</td><td>无人机跨运营商飞行是第一用例——补齐 UAS 跨域监管的完整图景</td></tr>
</tbody>
</table>

## ⑤ 别搞混

<div class="card">
<div class="boundary"><span class="b-label">边界 1</span><br>
线A 归 SA6（应用层入口），线B 归 SA6（使能层）。但"intent 怎么进核心网"归 SA2（分册01 KI#7）——<b>本册只讲应用层入口，别把核心网那半边也算进来</b>。
</div>
<div class="boundary"><span class="b-label">边界 2</span><br>
感知使能 ≠ 感知本身。RAN 怎么发信号测目标归 TS 23.137 / 分册01 KI#20；<b>本册管的是"感知结果怎么加工、交付、验证"</b>——需求侧的"谁能用、怎么用"是分册03 KI#1.5。
</div>
<div class="boundary"><span class="b-label">待核实</span><br>
原文标注 `[需核实]` 的推断（如能耗是否影响设备选型指标、1.3 与现有开放框架的边界）——SA#114 后以会议决议为准。
</div>
</div>

<footer>
<p>来源：TR 23.801-02 v0.6.0 正文（SP-261135 汇报版 v1.0.0 无正文）· 分册02 白话解读 · 与分册01 KI#7 / 分册03 KI#1.5 交叉核对</p>
<p>📖 完整精读版：<a href="../vol02-full/">分册 02 全文</a>（逐个 KI 展开：为什么需要 → 说人话 → 3GPP 怎么解 → 和哪些标准、场景相关）</p>
</footer>

</div>
