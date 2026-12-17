# Alex 的知识库

围绕 3GPP 标准与应急通信的长期跟踪：读原文、写白话、做实验、盯版本。每个栏目都按「总览 → 逐篇解读 → 跟踪动态」组织。

<!-- AUTO:HOME START -->
<!-- 本段由 export_site_status.py 生成，请勿手改 -->

| 跟踪规范 | 已解析全文 | 知识条目 | 站点页面 |
| :---: | :---: | :---: | :---: |
| **29** | **16** | **308** | **69** |

**下一个标准节点**：FS_6G_ARC 研究计划结束（2027-03-03，还有 76 天）；TSG#115 Stage 3 冻结 & Rel-21 Stage-1 冻结（2027-03-15，还有 88 天）

### 各栏目一览

| 栏目 | 页面数 | 最近更新 |
| --- | ---: | --- |
| [MCX 关键任务通信](mcx/index.md) | 39 | 2026-12-17 |
| [6G 追踪](6g/index.md) | 12 | 2026-11-29 |
| [3GPP UAS](3gpp-uas/index.md) | 9 | 2026-11-23 |
| [跟踪平台](tracking/index.md) | 3 | 2026-12-17 |
| [应急政策](emergency/index.md) | 3 | 2026-10-30 |

### 最近更新

- 2026-12-17 · MCX 新增「实测 × 规范对照」：OpenMCS 场景对应哪些条款，含 24.380/24.581 话权定时器编号错位
- 2026-12-16 · OpenMCS 实测 v1.2
- 2026-12-16 · OpenMCS 实测更正：抓包为空的真实原因是缺 openmcx-dev 镜像，补齐后紧急场景 26 项全过
- 2026-12-13 · MCX 新增 OpenMCS 实测文：Codespaces 跑通 R19 MCX 无头实验室
- 2026-12-08 · MCX 跟踪更新 2026-12-08
- 2026-11-29 · 6G 跟踪页：发布 I3 定论到线上（SA2#178 结论已核实）

<small>统计生成于 2026-12-17 · 详见 [知识库状态](tracking/status.md)</small>

<!-- AUTO:HOME END -->

## 从哪里开始

<div class="grid cards" markdown>

-   **📻 MCX 关键任务通信**

    ---

    MCPTT / MCVideo / MCData 的需求、架构、协议，25 份规范逐篇白话解读，外加一次开源实验栈实测。

    [总览](mcx/index.md) · [标准深入理解](mcx/deep-dive/index.md) · [OpenMCS 实测](mcx/openmcs-lab.md) · [跟踪动态](mcx/tracking.md)

-   **🛰️ 6G 追踪**

    ---

    6G 核心网架构研究（FS_6G_ARC）：AI 应该站在哪里的三条路线，以及关键决策节点。

    [总览](6g/index.md) · [三条路线之争](6g/core-routes.md) · [跟踪动态](6g/tracking.md)

-   **📡 3GPP UAS**

    ---

    无人机系统在 3GPP 中的业务需求、系统架构、安全与空口增强，含 Rel-20 ISAC for UAV 深度报告。

    [总览](3gpp-uas/index.md) · [关键规范清单](3gpp-uas/specs.md) · [标准深入理解](3gpp-uas/deep-dive/index.md)

-   **📊 跟踪平台**

    ---

    规范版本与低空政策的定期核对，以及本地知识库的规模与里程碑倒计时。

    [总览](tracking/index.md) · [知识库状态](tracking/status.md) · [低空政策跟踪](tracking/policy.md)

-   **🚨 应急政策**

    ---

    应急管理体系框架、近五年政策清单与相关法律法规。

    [总览](emergency/index.md) · [政策清单](emergency/policy-list-2021-2026.md) · [法律法规](emergency/laws.md)

-   **🔧 免费 API**

    ---

    OpenAI 兼容工具的免费模型接入配置手册。

    [配置手册](free-api/config.md)

</div>

## 使用说明

- 右上角搜索框支持中文全文检索。
- 白话解读以原文为准；条目标注「待核」的表示还没有回到原文逐条确认。
- 首页上方的数字和「最近更新」由脚本生成，随内容更新自动刷新。
