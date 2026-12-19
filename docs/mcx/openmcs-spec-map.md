# OpenMCS 实测，到底验证了哪几条规范？

!!! info "证据与对照范围"
    **证据构成：** 规范规定｜实现观察｜**核验状态：** 尚未完成分级
    对照结果仅针对所列规范条款与实验条件，不构成标准符合性认证。「未观察到」不等于「不支持」，「存在差异」不等于「违反标准」。[勘误与核验](errata.md)

<!-- 本页由 scripts/eli5_to_site.py 从本地学习页转换生成；改内容请改源页后重新转换 -->

<div class="eli5 eli5-openmcs-spec-map" markdown>

<div class="hero">
<div class="kicker">MCX 学习 · 实验 × 规范 · ELI5 版</div>
<div class="oneline">冒烟的 5 个场景里，只有 1 个真正跑到 TS 24.379 / 24.380 的核心流程（MCPTT 预安排组呼）。MCVideo 冒烟只证明服务起来了，没有验证 TS 24.281 的任何流程。紧急场景首次 pcap 为空，是缺抓包镜像，补齐后重跑 26 项全过。</div>
</div>

<div class="stat-row">
<div class="stat"><span class="big">5</span><span class="small">冒烟场景（去重后）</span></div>
<div class="stat"><span class="big">3</span><span class="small">已有 SIP 报文核验（组呼、SDS、紧急）</span></div>
<div class="stat"><span class="big warn">1</span><span class="small">只测"服务起来"（MCVideo）</span></div>
<div class="stat"><span class="big">26</span><span class="small">紧急场景重跑通过项（含 3 项报文检查）</span></div>
</div>

## 1. 先把"5 个场景"拆开

<p class="sub">依据：OpenMCS 仓库 <code>tools/regress.py</code>（main 分支）里 <code>smoke</code> 标签对应的 3 个 lab。实测用的是 v1.0.0 标签，本表依据的是 main 分支，场景列表如有出入以 v1.0.0 为准。</p>

<table>
<tr><th>Lab</th><th>包含场景</th></tr>
<tr><td class="k">smoke</td><td>prearranged_scenario</td></tr>
<tr><td class="k">smoke-mcdata</td><td>mcdata_sds_scenario、outbound_flow_scenario</td></tr>
<tr><td class="k">smoke-mcvideo</td><td>mcvideo_server_scenario、prearranged_scenario（重复）、tls_profile_check</td></tr>
</table>

<p>去掉重复的 prearranged_scenario 正好 5 个，与页面的"5 个场景（3 个 lab）"吻合。同时可以看出，<code>--select smoke</code> 已经包含 smoke-mcdata 的两个场景，所以页面里单列的 smoke-mcdata 一行是 smoke 的子集，不是额外的 2 个。</p>

<div class="analogy"><div class="lab">类比</div>
把 MCX 规范想成一本交通法规，OpenMCS 是模拟驾校。冒烟测试相当于"能起步、能挂挡、能过一个路口"。
它告诉你车能开，但没有告诉你高速上稳不稳，也没有告诉你和别家的车会不会撞。</div>

## 2. 场景 → 条款对照表

<p class="sub">条款号来自各场景源码注释，并已在本地下载的 TS 24.379 / 24.380 / 24.281 / 24.282（Rel-20，k10，即 v20.1.0）里逐条核对过标题存在。仓库引用的是 v19.x，条号一致，但条款正文可能有版本差异，细读时以本地版本为准。</p>

<table>
<tr><th>场景</th><th>对应条款</th><th>它实际检查了什么</th><th>证据强度</th></tr>
<tr>
<td class="k">prearranged_scenario<br><span class="small">MCPTT 预安排组呼</span></td>
<td>
24.379 §10.1.1.2.1 按需预安排组呼（客户端 §10.1.1.2.1.1）<br>
§10.1.1.4.6 迟到加入（控制功能发起）<br>
§10.1.1.2.3.1 离开，§10.1.1.2.4.1 / §10.1.1.4.5.1 重新加入<br>
§6.3.3.4 会议事件 NOTIFY，§6.3.8.1 组呼释放策略<br>
24.380 §6.3.4.3 / §6.3.4.4 话权服务器的 Floor Idle / Floor Taken 状态<br>
33.180 §5.7.3 GMK 更新（仅 <code>--check-key-refresh</code>）
</td>
<td>迟到加入、离开、重入、发起者离开则整呼释放、两组并行各自独立话权</td>
<td><span class="pill">功能项 + 报文均通过</span><br><span class="small">12-16 补抓包后 verify_prearranged 通过：198 条 SIP 消息、4 次发起 INVITE、4 次扇出 INVITE、8 个方向 BYE、34 条会议通知、0 重传。话权状态机的对应关系是根据 "floor-gated media" 推断的，场景注释没有直接写 24.380 条号</span></td>
</tr>
<tr>
<td class="k">mcdata_sds_scenario<br><span class="small">MCData 短数据</span></td>
<td>
24.282 §9.2.2 基于信令面的独立 SDS<br>
§12.2 在网处置通知（送达/已读）<br>
§8.2.3、§8.3.2.4 归属状态流程，§11.1 传输控制<br>
§16.2 在网紧急告警
</td>
<td>SDS 收发、送达/已读通知、自组织群、功能别名、未送达重投、紧急告警</td>
<td><span class="pill">功能项 + 报文均通过</span><br><span class="small">12-16 verify_mcdata_sds 通过：494 条 SIP 消息，SDS 上行 54 / 下行 44，处置通知上行 21 / 下行 11，拒绝码符合预期</span></td>
</tr>
<tr>
<td class="k">outbound_flow_scenario<br><span class="small">无监听端的 UE 如何被呼到</span></td>
<td>
RFC 5626 §4.2、§5.3.1（430 Flow Failed）、§6<br>
24.379 §9.2.1.3 归属状态确定、§11.1.1.2.1.1 私密呼叫客户端发起
</td>
<td>UE 只开一条到 SIP 核心的连接、没有监听端口，核心仍能通过这条连接把 NOTIFY 和 INVITE 送到；连接断开后下一次呼叫立刻返回 430</td>
<td><span class="pill blue">主要考 SIP 层</span><br><span class="small">"outbound" 一词在 24.379/380/281/282 里都没有出现，这个场景的核心条款是 RFC 5626，不是 MC 规范</span></td>
</tr>
<tr>
<td class="k">mcvideo_server_scenario<br><span class="small">MCVideo 服务起来了吗</span></td>
<td>TS 24.281（只涉及服务画像与 PSI，没有流程条款）；RFC 3261 §11 OPTIONS</td>
<td>MCVideo 服务器启动、报告自己的服务类型和 PSI、能通过 SIP 核心用 OPTIONS 到达，且不影响 MCPTT。场景注释自己写明"目前还不提供任何 MCVideo 流程"</td>
<td><span class="pill amber">只证明部署</span></td>
</tr>
<tr>
<td class="k">tls_profile_check</td>
<td>33.210 §6.2、33.180 §6.1（本地尚未入库）</td>
<td>每个 TLS 监听口与 ClientHello 的配置符合安全规范</td>
<td><span class="pill blue">安全配置</span></td>
</tr>
<tr>
<td class="k">mcvideo-emergency<br><span class="small">页面里判 FAIL 的那个</span></td>
<td>
24.281 §4.6 优先呼叫与告警<br>
§6.2.8.1.1 / §9.2.1.2.1.1 紧急组呼发起，§6.2.8.1.3 / §9.2.1.2.1.4 取消<br>
§6.3.2.1.6.1 优先组呼的授权判定（未授权升级被拒）<br>
§6.2.8.1.9 / §6.2.8.1.11 紧迫危险发起与取消<br>
§6.2.8.3.2 紧急私密呼叫，§10.2.2 带传输控制的私密呼叫<br>
§11.2.1.1 / §11.2.1.2 紧急告警发起与取消<br>
24.581 §4.1.1.2 在网传输与接收控制（紧急用户的抢占式传输）；§6.3.4.4.7 收到带抢占优先级的 Transmission Media Request
</td>
<td>首次：23 项功能检查全过，抓包 0 字节，判 FAIL。<br>12-16 补抓包镜像重跑：26 项全过，抓包 263,834 字节，MV-EM-08 的 3 项报文检查通过。<br><span class="small">已读抓包：紧急组呼 INVITE 带 <code>Resource-Priority: mcpttp.15</code>，紧迫危险为 <code>mcpttp.10</code>，告警是 SIP MESSAGE，正文含 alert-ind 和位置信息体。（2026-12-19 核原文注：RFC 8101 §3.2 数值越大优先级越高、.15 最高；TS 24.379 §6.3.3.1.19 取值来自服务配置、无固定映射，故实验室配置里紧急 .15 高于紧迫危险 .10，不可读作 .10 抢占 .15。）</span></td>
<td><span class="pill">功能与报文均过</span><br><span class="small">抓包靠本地补的镜像产出，不是官方镜像的结果</span></td>
</tr>
</table>

<div class="boundary"><div class="lab">边界</div>
<p>1) 这张表说明的是"场景想验证哪些条款"和"它自己报告的检查项"。其中组呼、SDS、紧急三个场景已重跑并核验报文（见 2c 节），其余场景只读了源码。<br>
2) MCVideo 的传输控制（话权）在 TS 24.581，不在 24.380。紧急场景注释引用了 24.581（场景引用 v19.2.0，本页对照用 v19.3.0），对照见下面 2b 节。<br>
3) 互通、时延、MOS、QoS 都没有测，页面已说明，这里不重复推断。<br>4) 紧急场景重跑所用的抓包镜像是在 Codespace 里临时拼的：拉取仓库固定的 netshoot，再包一层忽略 <code>-Z</code> 的 tcpdump，打成 <code>openmcx-dev:0.1</code>。</p>
</div>

## 2b. 视频话权：24.380 的"双胞胎"是 24.581

<p>MCPTT 用 24.380 管话权（Floor），MCVideo 用 24.581 管传输控制（Transmission）。两份规范的状态机标题一一对应，术语换了名字。下表的标题都在本地规范里核对过。</p>

<table>
<tr><th>状态（话权服务器侧）</th><th>TS 24.380（MCPTT）</th><th>TS 24.581（MCVideo）</th></tr>
<tr><td class="k">空闲</td><td>§6.3.4.3 'G: Floor Idle'</td><td>§6.3.4.3 'G: Transmit Idle'</td></tr>
<tr><td class="k">占用</td><td>§6.3.4.4 'G: Floor Taken'</td><td>§6.3.4.4 'G: Transmit Taken'</td></tr>
<tr><td class="k">撤销中</td><td>§6.3.4.5 'G: pending Floor Revoke'</td><td>§6.3.4.5 'G: pending Transmission Revoke'</td></tr>
<tr><td class="k">抢占</td><td>§6.3.4.4.7 收到带抢占优先级的 Floor Request（状态 'G: Floor Taken'）</td><td>§6.3.4.4.7 收到<b>带</b>抢占优先级的 Transmission Media Request；§6.3.4.4.7A <b>不带</b>抢占优先级</td></tr>
</table>

<p>对照 MV-EM-05：client-c 在讲，client-a 升级为紧急后请求发言，client-a 获得发言权、client-c 被撤销。这对应 24.581 的 Transmit Taken 状态收到带抢占优先级的请求这一分支。测试文档把依据写成 24.581 §4.1.1.2。</p>

### 2b-1. 同样的机制，不同的编号——别被编号骗了

<p>把两份规范第 11 章的定时器表逐项对完之后，有个结果和直觉相反：<b>机制是一样的，编号是乱的</b>。</p>

<table>
<tr><th>语义</th><th>TS 24.380（语音）</th><th>TS 24.581（视频）</th><th>默认值</th></tr>
<tr><td class="k">撤销后重发撤销</td><td>T8 Floor Revoke</td><td><b>T3</b> Transmission Revoke</td><td>都是 1 s</td></tr>
<tr><td class="k">授权后重发授权</td><td>T20 Floor Granted（C20=3）</td><td><b>T4</b> Transmission Granted（C4=3）</td><td>都是 1 s</td></tr>
<tr><td class="k">空闲后重发空闲</td><td>T7 Floor Idle（C7=10）</td><td><b>T2</b> Transmission Idle（C2=10）</td><td>都取决于无线接入网</td></tr>
<tr><td class="k">呼叫挂起</td><td>T4 Inactivity</td><td><b>T1</b> Inactivity</td><td>都是 30 s</td></tr>
<tr><td class="k">客户端请求重发</td><td>T101 + C101=3</td><td>T100 + C100=3</td><td>合计都要 &lt; 6 s</td></tr>
</table>

<p>类比：两家公司的考勤制度内容一模一样，但报销单号、请假单号、加班单号的编号顺序完全错开。照着编号抄，一定抄错行。</p>

<p>具体错在哪：24.380 的 <code>T1</code> 是"媒体结束"、<code>T2</code> 是"讲话超时"、<code>T3</code> 是"停止讲话宽限"；到了 24.581，<code>T1</code> 变成"呼叫挂起"、<code>T2</code> 变成"空闲重发"、<code>T3</code> 变成"撤销重发"。<b>四个编号，四个含义全换。</b>所以引用定时器只能按语义引，不能按编号引。</p>

### 2b-2. 视频话权真正不一样的地方

<table>
<tr><th>维度</th><th>语音（24.380）</th><th>视频（24.581）</th></tr>
<tr><td class="k">同时能讲的人</td><td>一个</td><td>多个（<code>MaxSimultaneousVideoStreams</code>，C9 默认 4）</td></tr>
<tr><td class="k">讲太久会不会被掐</td><td>会：T2 默认最大 30 s，宽限期后强制撤销</td><td>第 11 章里<b>没有对应定时器</b>，只按抢占和拒绝码处理</td></tr>
<tr><td class="k">收的人要不要单独授权</td><td>不要</td><td>要：Receive Media Request/Response（T103/T104，C103/C104=3）</td></tr>
<tr><td class="k">撤销了但媒体还在路上</td><td>没有这个命名状态</td><td>有：§6.3.5.7 <code>U: not permitted but sends media</code>，服务器不转发，靠 T3 重发撤销</td></tr>
<tr><td class="k">离网谁说了算</td><td>对等，谁抢到谁讲</td><td>可以授权委托：<code>O: transmission arbitration</code> → <code>O: pending delegated</code>（T208 默认 3 s）</td></tr>
</table>

<p>一句话总结：<b>语音话权担心"讲太久"，视频话权担心"好几路一起讲、撤哪一路"。</b>高时延链路把这两个风险放大的方式不一样，所以不能只做一套伸缩逻辑套两边。</p>

<div class="boundary"><div class="lab">边界</div>
以上差异只核对了第 11 章的表和第 6 章状态机小节标题，§6.3.4.4.7 / §6.3.4.4.7A 的抢占条文没有逐条精读。"视频侧没有最长发言定时器"是按关键词搜 24.581 全文得出的，24.484 服务配置文档里有没有对应叶节点<b>没有查</b>。实测侧只跑过语音（MCPTT）和 SDS，没有跑过 24.581 的视频传输控制。
</div>

<div class="boundary"><div class="lab">边界</div>
测试文档自己写明：24.281 附录 G 的"进行中"状态机用的是共享内核（按 TS 24.379 的行为），场景只检查可见结果，不检查状态机本身。所以这里的"抢占通过"只说明结果对，不说明 24.581 状态机被逐条验证。两份规范的抢占条款都只核对了标题，条文内容没有逐条精读。
</div>

## 2c. 报文核验（2026-12-16）

<p>之前 prearranged、SDS、紧急三个场景的 pcap 都是 0 字节，原因是抓包镜像 <code>openmcx-dev:0.1</code> 不在预置镜像里。补上后（方法与紧急场景相同）三个场景的报文都跑通了：紧急 26/26；prearranged 用 <code>verify_prearranged.py</code> 验证通过；SDS 用 <code>verify_mcdata_sds.py</code> 验证通过。结果文件保存在本地实验记录中。</p>

<div class="boundary"><div class="lab">边界</div>
<p>这三个场景的报文验证只覆盖明文 SIP 与 RTP 的转发正确性，没有测时延、MOS，也没有与独立实现互通。prearranged 的 <code>accepted_refreshes</code> 为 0，说明会话刷新流程没有在这次运行里被触发，不能据此说该流程已验证。</p>
</div>

## 3. 用这张表学习：三步读法

<div class="flow">
<div class="step"><b>① 选一个场景</b>先选 prearranged（最完整），用实验室把组呼跑起来，记下信令与话权包的先后顺序。</div>
<div class="step"><b>② 回到条款</b>按上表条号打开本地规范：先看 24.379 §10.1.1.2.1 的信令流，再看 24.380 §6.3.4 的话权状态。</div>
<div class="step"><b>③ 对一次</b>能解释"为什么这条消息出现在这里"就停，不用它去推断性能或互通。</div>
</div>

## 4. 延伸阅读

<table>
<tr><th>想继续读</th><th>去哪里</th></tr>
<tr><td class="k">实验本身</td><td><a href="../openmcs-lab/">OpenMCS 实测</a>：怎么搭、跑了什么、更正记录。</td></tr>
<tr><td class="k">组呼与话权</td><td><a href="../deep-dive/24379/">TS 24.379 MCPTT 协议</a> · <a href="../deep-dive/24380/">TS 24.380 MCPTT 媒体面控制</a></td></tr>
<tr><td class="k">视频与数据</td><td><a href="../deep-dive/24281/">TS 24.281 MCVideo 协议</a> · <a href="../deep-dive/24581/">TS 24.581 MCVideo 媒体面控制</a> · <a href="../deep-dive/24282/">TS 24.282 MCData 协议</a></td></tr>
<tr><td class="k">还没覆盖</td><td><span class="pill amber">TS 33.180 安全</span><span class="pill amber">TS 33.210 网络域安全</span>：本次实验都是明文，没有涉及。</td></tr>
</table>

<footer>
来源：本站 OpenMCS 实测页；github.com/openMCS/openmcs-server 的 tools/regress.py、tests/integration/*_scenario.py 注释、docs/architecture/mcptt-standards-and-acceptance.md；3GPP TS 24.379 / 24.380 / 24.281 / 24.282 v20.1.0、TS 24.581 v19.3.0 原文。<br>
生成于 2026-12-15。条号已核对标题存在，条款正文未逐条精读，状态：draft。
</footer>

</div>
