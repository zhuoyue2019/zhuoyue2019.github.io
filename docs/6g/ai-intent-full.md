# AI/Intent 双路径研读笔记

> **日期**：2026-12-10（SA#114 全会 Day 3）
> **题目**：6G 里 AI agent 和 intent 的关系
> **方法**：双路径并行——① **原文精读路径**（TR 23.801 原文解析 + 分册 01 白话精读 + SA#114 全会情报三层叠加）② **AI 辅助检索路径**（把 TR 23.801-01 的 KI#7/18/19 三个分节交给 AI 检索工具，带出处问两轮）
> **结论速览**：AI agent 是"执行体"，intent 是"表达方式"——AI agent 通过接收和实现 intent 来做事。6G 核心问题是"这个执行体长在网络的哪里、叫什么、谁管"。两条路径结论互证，且各有一块对方给不了的：AI 检索补功能实体细节，原文精读补 SA#114 最新决策。

---

## 一、题目拆解

"6G 里 AI agent 和 intent 的关系"在标准里被拆成两个层面研究：

| 层面 | KI | 问题 |
|------|----|------|
| 网络侧消化 intent | **KI#18 AI for 6G** | intent 从哪来、谁来实现、AI 能力怎么发现/编排 |
| 用户/应用侧 AI agent | **KI#19 6G Network for AI** | UE/AF 的 AI agent 怎么通过 6G 网络发现彼此、通信 |

**intent 是贯穿 KI#1/7/18/19 的系统级概念**，不是 KI#18 独有：

- KI#1（NAS/信令）：intent 的 NAS 承载（传输层）
- KI#7（Exposure）：§7.5 Intent-Based Exposure（北向接口）
- KI#18：intent 的**理解与实现**（核心）
- KI#19：AI agent 之间的通信（应用侧）

> **读任何一个 intent 方案都要问：它把哪一段留给 KI#1？** —— 这是原文精读确认过的咬合关系。

---

## 二、原文精读路径答案（三层叠加）

### 1️⃣ 原文层（TR 23.801-01）

> **AI agent**（§5.18/§5.19 NOTE 1）：指**自主地代表用户、系统和/或应用执行任务的智能体**的一般概念。⚠️ SA WG1 定义尚未定稿——6G 标准对 AI agent 只有概念框架，Rel-21 规范化文字未落。

### 2️⃣ 精读层（分册 01 白话解读）

**KI#18 的核心：intent 谁来执行（三种架构之争）**，22 方案归 7 类：

| 方案 | 思路 | 比喻 |
|------|------|------|
| 18.1 专用 AI Agent NF | 新建专门处理 intent 的 NF | "新大脑器官" |
| 18.2 嵌入现有 NF | 现有 NF 加 intent 能力 | "给每个器官装智力" |
| 18.3 PS 域内新分离域 | 核心网内独立 AI 域 | "脑子单开一室" |

配套机制：intent **传输**（NAS 段归 KI#1）、**实现**（调已定义流程 vs AI 动态编排）、**结构**（只说"要什么"）、**ML 生命周期**（推理/训练）、**AI 能力编排**（发现/注册/中介）、**监控闭环**（18.19-21）、**运营商控制**（18.22）。

**KI#19 的另一面：网络给 AI agent 当"保姆"**——agent 发现/通信、CN 直接提供 AI 服务、**AI 流量特征（19.5，FFS 未定）**。

### 3️⃣ 情报层（SA#114，2026-12-08~11）

- **主席提案（SP-261247）**：intent 由**单一 TBDF** 处理——"专用 NF"路线胜出，名称 FFS，块间接口不标准化
- **intent 传输**：**CP+UP 双通道**，新专用 NAS 消息，Rel-21 **不做 NAS-MM/SM piggyback**
- **AI 可选共识**：17 家运营商 + 中国阵营 + Qualcomm + Ericsson 一致——**AI 参与基本连接=可选、建议性**，基本连接不依赖 AI
- **残余分歧**：AI NF 组织**一个 vs 两个**（MediaTek vs 中国移动）
- **Ericsson 立场**：intent 只走 UP 或专用 NAS 容器，**不引入独立 AI Agent NF 进连接流程**

> **一句话现状**：AI agent 定义未定稿 + intent 执行体定为单一 TBDF（待批准）+ AI 参与连接可选化（全员同意）——**主架构方向已明确，细节在 SA#114 收口**。

---

## 三、AI 辅助检索路径答案

**来源**：TR 23.801-01 的 s06_07（KI#7）/ s06_18（KI#18）/ s06_19（KI#19）三个 DOCX
**提问方式**：把三个分节原文交给 AI 检索工具，围绕本题提问两轮，要求回答标注出处。

### 第一轮：AI agent 与 intent 的关系

**① Intent 定义**：发起的期望，含需求、目标、条件、指南和约束，**不指定如何实现**（引用 s06_18）

**② 关系 = "需求载体 vs 认知解析与闭环执行者"**：
- **Intent 是 AI Agent 的业务输入与驱动载体**：外部 AI agent（UE 的 AI Domain Client / AF AI agent）经 agentic 协议或 CP/UP，把需求封装成高层 Intent 提交网络
- **AI Agent 是 Intent 的理解者、编排者与执行者**：网络侧 AI agent 接收后做鉴权校验、语义解释、意图分解、任务规划，映射为具体网络操作

**③ 三阶段执行管线（TR 23.801 提出）**：
- **Stage 1 Intent**：非确定性抽象高层目标（UE/AF/运营商生成）
- **Stage 2 Skill**：能力仓库中注册的语义技能 Profile（Tool Schema），AI agent 匹配推理
- **Stage 3 Service Directive**：确定性 3GPP 服务指令（SBI 调用），翻译功能下发给网元

**④ Intent 由谁处理（4 类实体）**：
1. 专用 6G CN AI 网元（**NW-Agent**）：Intent Handler + Planner/Planning Agent + 接入中介（IIF/IEG）
2. 嵌入式网元 + **Intent Serving Function (ISF)**：IHLF（校验解释）+ IFLF（分解调度）
3. 独立 **AI Domain**：AI Domain Entry Point + Service Functionality
4. 北向暴露接入点：6G NEF/CNEF/IEG → 内部 NW-Agent 或 **ITF**（意图翻译功能）

### 第二轮：NW-Agent vs ISF vs AI Domain 三架构对比

**处理流程差异**：

| 阶段 | NW-Agent | ISF | AI Domain |
|------|----------|-----|-----------|
| 接入 | UE 经 CP(NAS)/UP；AF 经 NEF/IEG → 接入中介 | UE/AF → IHLF | UE 经 AI1/专用 AI PDU Session；AF 经 AI2 → Entry Point |
| 解析 | Intent Handler 校验/解释/澄清 | IHLF 鉴权/合规/解释 | Service Functionality 结合上下文语义理解 |
| 分解 | Planner → Task Plan + Tool Profile | IHLF→IFLF 分解、定 SBI 服务 | 技能仓库匹配 Skill Profile（`mcp://skill/...`） |
| 映射 | 桥接中介调 6G SBI/三方 Tool | IFLF→GWLF 直接转确定性 SBI | Translator：Intent/Skill → Service Directives，跨域调 PCF/SMF |
| 闭环 | Operator Control Intermediary 审计 + 反馈调整 | IHLF 统一返回结果 | PS 域返回 AI 域，**AI 域停用不影响 PS 基础业务** |

**优缺点对比**：

| | NW-Agent | ISF | AI Domain |
|---|---|---|---|
| 优势 | 多 Agent 协同/复杂推理；开放集成（3GPP+厂商+三方）；全生命周期闭环自愈 | 对现有网元冲击小；纯 SBI 门槛低；管控路径集中 | 业务/网络强解耦；高效 UP 传输大上下文；漫游 Split CP/UP 本地低时延 |
| 劣势 | 需定义 Agent/Tool 接口协议、标准化复杂度高；多 Agent 治理难 | 集中式单点（IHLF/IFLF 集于一身） | 架构重（PS 外新增整域）；部署成本高 |

**适用场景**：
- **NW-Agent**：高度复杂、跨域协同、全闭环自愈、多模态智能。例：全网 QoE 实时保障、异构算网一体编排
- **ISF**：运营商主导、标准策略/会话管理演进的常规意图控制。例：确定性 QoS 调节、切片动态替换、PDU 会话修改——**适合 5G 平滑过渡 6G**
- **AI Domain**：三方 AF/端侧 AI agent 深度交互、高吞吐/高频 intent、漫游。例：端网协同 AI 训练/推理、三方智能体安全接入（AI2）、漫游 LBO 低时延

---

## 四、双路径互证与互补

### 互证（两条路径结论一致）
1. **intent 定义**：AI 检索"不指定如何实现" ↔ 原文精读"只说要什么，不说怎么做" ✅
2. **三阶段管线**（Intent→Skill→Service Directive）↔ 本地 KI#18 方案 18.4/18.6/18.7（intent 结构/实现） ✅
3. **ISF 架构 = 5G 平滑过渡** ↔ SA#114 五阵营"演进基座"共识 ✅——**TR 23.801 原文的方案对比方向与全会讨论一致**

### 互补（各自不可替代）

| 内容 | AI 检索有 | 原文精读有 |
|------|:---:|:---:|
| 具体功能实体名（IIF/IEG/ISF/IHLF/IFLF/GWLF/ITF/NW-Agent/Planner/Entry Point） | ✅ | ❌（精读未穷举） |
| AI1/AI2 接口、`mcp://skill/` 技能仓库细节 | ✅ | ❌ |
| 三架构逐阶段流程表 | ✅（原文级） | ⚠️（方案对比级） |
| SA#114 最新决策（TBDF/双通道/AI 可选/AI NF 一个 vs 两个） | ❌（只认上传的旧 TR） | ✅ |
| 条款级引用（§5.18/19、方案编号） | ⚠️（分节 docx 级） | ✅ |

---

## 五、结论：AI agent 与 intent 的关系（综合版）

1. **intent 是"要什么"，AI agent 是"怎么办"**：intent 表达目标/条件/约束，AI agent 负责理解、分解、规划、执行并闭环。
2. **6G 网络里 AI agent 有两类**：网络侧（NW-Agent/AI Domain 内）执行 intent；用户/应用侧（UE AI Domain Client / AF AI agent）提交 intent。
3. **执行体放哪是核心架构之争**：TR 23.801 提了 NW-Agent（专用多 Agent）/ ISF（集中式 SBI）/ AI Domain（独立域）三条路；SA#114 主席提案倾向**单一 TBDF**（对应 ISF 路线 + AI 可选化）。
4. **对跟踪的意义**：NWDAF 知识可平移（5G 数据→分析 → 6G 分析→意图→执行）；intent 是多 KI 横切概念；AI NF 一个 vs 两个、TBDF 名称、AI agent 定义都是 SA#114 后要盯的收口点。

---

