# OpenMCS 实测：开源 R19 MCX 服务端真能跑吗？

!!! info "证据与适用范围"
    **证据构成：** 实现观察（OpenMCS 实验室）｜**核验状态：** 尚未完成分级
    本页实测结果仅代表所列实现及实验条件下的观察，不等同于其他实现行为或完整的标准符合性结论。[实测 × 规范对照](openmcs-spec-map.md) · [勘误与核验](errata.md)

> 一句话导读：在一台 4 核/16GB 的 amd64 Codespaces 上，OpenMCS 的冒烟场景全部通过。视频紧急呼叫首次因抓包为空被判 FAIL，原因是抓包镜像缺失；补齐后重跑，26 项检查全部通过。
> 版本：v1.2 ｜ 更新：2026-12-16（更正抓包原因；厘清场景计数与 outbound flow 的考察对象） ｜ 实测环境：GitHub Codespaces 4 核/16GB

!!! tip "配套阅读"
    这次实测到底覆盖了 TS 24.379 / 24.380 / 24.281 / 24.282 / 24.581 的哪些条款、哪些没覆盖，见 [实测 × 规范对照](openmcs-spec-map.md)。

## 结论先行

能跑，但“能跑”的边界必须说清楚。

这里的“能跑”，指的是在指定架构和官方预置镜像的前提下，容器能够启动、客户端能够完成授权、选定场景能够执行并给出结果；它回答的是“这套开源栈在当前机器上有没有形成可观察的运行闭环”。而“可交付”还要回答互通、性能、运维、许可、支持等一整套问题，一次冒烟实测回答不了这些。

在 amd64 环境、使用官方预置镜像 openmcx/\*:1.0.0 的前提下，`--select smoke` 展开的 5 个场景全部通过。这 5 个来自 3 个 lab（`smoke`、`smoke-mcdata`、`smoke-mcvideo`），其中 `smoke` 标签本身就包含 smoke-mcdata 的两个场景，`--select smoke-mcdata` 单独跑出的 2 个场景是这 5 个的子集，不是额外的 7 个。mcvideo-emergency 首次运行时 23 项功能检查全过，但工具最终判定为 FAIL，因为抓包文件是 0 字节。这一条首次结果按 FAIL 记录，不折算成通过。2026-12-16 补齐抓包镜像后重跑，26 项检查（含 3 项 SIP 报文检查）全部通过，详见“更正与重跑”。

同时，这不代表它可以上生产：它没有做互通认证，是单系统版本，时延和 MOS 都没有测过。许可证是 AGPL-3.0，对收费产品或单位部署而言是一条红线。我的定位判断是——它是一个合格的规范验证台和内容素材来源，不是一套可交付的 MCX 平台。

## OpenMCS 是什么

仓库是 openMCS/openmcs-server，2026-10-03 建仓，采用 AGPL-3.0 许可证。2026-12-13 查询时为 15 星、301 次提交。

它实现的是 3GPP Rel-19 的三大 MCX 业务：MCPTT（语音）、MCData（数据）、MCVideo（视频），外加公共服务——身份 IdMS 走 OIDC，组管理 GMS 走 XCAP，配置 CMS，密钥 KMS，位置 LMS。SIP 核心用的是 Kamailio，整套系统容器化部署。客户端提供 Android App、浏览器调度台和无头 Linux 客户端三类。

从结构上看，它把 SIP 信令核心、各业务服务和公共服务拆开，再用容器编排拼在一起。这种拆分对学习比较友好：出问题时可以按信令、媒体控制、公共服务分层定位，而不是面对一个黑盒。但拆分也意味着运行它依赖的是整套容器环境，而不是单个进程，这也是后面机器条件会成为硬门槛的原因。

官网称它为“全球首个开源主权 MCX 栈”。**此说法存疑**：早年的 MCOP/Nemergent 就已经有开源的 MCPTT 实现。更严谨的表述是，三业务齐全的 R19 栈可能是首个；“全球首个开源 MCX 栈”这句话需要打问号，引用时应注明来源是官网自述。

## 为什么选 Codespaces 跑

容器化的 MCX 系统对机器有硬要求：架构要 amd64，内存要够，内核要支持 SCTP。

这三个条件不是“配置建议”，而是会直接决定能否复现的硬门槛。架构不对，官方预置镜像就跑不起来；内存不够，多个容器和数据库同时运行时没有余量；内核不支持 SCTP，依赖该传输的 SIP 流程就无法按原样跑通。任何一项缺失，失败都不会表现为“功能不对”，而会表现为起不来、超时或链路不通，排查成本很高。

先后被排除的选项：Oracle Always Free 的 Ampere 是 ARM 架构，跑不了预置镜像；同一免费额度里的 AMD 微型机只有 1GB 内存，不够。手头还有一台 1GB 的免费微型机，内存不够且在跑着别的服务，不能动。某些云端 notebook 实例本身是容器环境，大概率没有 Docker，而且 UDP 端口出不去，官方那套面向手机的教程在它上面根本跑不了。

最终选 GitHub Codespaces：4 核、16GB 内存、32GB 存储，amd64 架构，内核支持 SCTP，并且在免费额度之内。对一次性实测来说，这是成本最低的组合；它的价值是满足复现条件且便宜，而不是性能好或适合长期部署。

## 实测过程与三个坑

实测日期 2026-12-13，区域为 Codespaces Europe West，全程约 43 分钟。

第一步 checkout v1.0.0 标签；第二步拉取 10 个 openmcx/\*:1.0.0 镜像，成功后重打为无前缀标签，因为 compose 文件里用的是无前缀名字。按官方教程 1 的口径，整套系统是 17 个容器（含 MySQL 等）。整个过程不是一条命令到底，而是先解决依赖、镜像标签和测试夹具三个前置问题，再进入场景执行。

三个坑，按踩到的顺序：

**① 依赖脚本没跑。** 直接执行回归脚本会报错退出。必须先运行 `python3 tools/fetch-dependencies.py` 把 compose 二进制拉下来。这一步在文档里不算显眼，但它是前置条件。现象与根因的距离在于：看到的是回归脚本报错，根因却是脚本依赖的 compose 二进制没有就位。排查提示是先把脚本依赖补齐，再谈场景失败。

**② Kamailio 镜像名对不上。** 实验室生成的 compose 里，SIP 核心的镜像名是 openmcx-kamailio:6.1.4-2，而 Docker Hub 上只有 :1.0.0。不手动执行 `docker tag openmcx/openmcx-kamailio:1.0.0 openmcx-kamailio:6.1.4-2`，SIP 核心就起不来，外在表现是客户端授权全部超时。这个现象和根因隔得比较远，容易误判成账号或 OIDC 配置问题，值得先记一笔。排查提示是先对照 compose 里的镜像名与本地镜像标签，再查账号配置。

**③ 语音夹具不在仓库里。** artifacts/speech/alpha.wav、bravo.wav 缺失。官方的 `tools/mcx speech` 生成路径依赖自建 openmcx-dev 镜像，而预置镜像路线没有这个镜像。改用 `espeak-ng -s 135` 合成、再用 ffmpeg 转成 16kHz 单声道，等价生成后测试通过。这里的现象是夹具缺失导致语音测试无法执行，根因是预置镜像路线与自建镜像路线的工具可用性不同；排查提示是先检查 artifacts/speech，再决定补夹具还是换生成路径。

## 结果

| 选择项 | 场景数 | 结果 | 耗时 |
| --- | --- | --- | --- |
| `--select smoke` | 5（3 个 lab） | 5 passed / 0 failed | 2 分 22 秒 |
| `--select smoke-mcdata` | 2 | 2 passed / 0 failed | 1 分 54 秒 |
| mcvideo-emergency（首次） | 23 项功能检查 | 功能项全过，抓包判定 FAIL | — |
| mcvideo-emergency（12-16 补抓包镜像重跑） | 26 项检查 | 1 passed / 0 failed，抓包 263,834 字节 | 约 0.6 分钟 |

smoke-mcdata 的两个场景是 MCData SDS 与 outbound flow；后者主要验证 SIP 层：UE 只开一条到 SIP 核心的连接、没有监听端口时，核心仍能通过这条连接送达 NOTIFY 与 INVITE（RFC 5626），它引用的 TS 24.379 条款只描述经这条连接传送的请求本身。mcvideo-emergency 的 23 项功能检查覆盖紧急 INVITE、紧急告警、优先级抢占、紧急组呼建立与拆除等。

这张表要分两层读：场景选择项看 passed/failed，mcvideo-emergency 看功能检查与工具汇总判定。首次运行里 23 项功能检查全过，说明紧急呼叫相关流程在功能层面被走到；抓包 0 字节，说明没有可用的报文证据，工具判 FAIL 是对证据缺失的正确反应。重跑结果见下一节。

## 更正与重跑（2026-12-16）

首版把 mcvideo-emergency 的 FAIL 解释为“抓包在 Codespaces 环境里全为空”，并建议“换环境或改用 debug TCP 日志”。这个解释不对，现更正如下。

**抓包为空的真实原因是抓包镜像缺失，与 Codespaces 和 TLS 无关。** 回归脚本默认就是明文 `--debug-sip` 的 TCP 实验，只有加 `--tls` 才加密。场景用一个 tcpdump 容器抓包，镜像名是 `openmcx-dev:0.1`，它属于自建镜像路线，预置镜像路线里没有，所以抓包容器根本没起来。证据是首次运行留下的抓包日志：`Unable to find image 'openmcx-dev:0.1' locally`。这和语音夹具缺失是同一类问题。同一次运行里 `prearranged-wire.pcap`、`mcdata-sds-wire.pcap` 也是 0 字节，是同一个原因。

**补救方法（仅在实验环境本地，不改仓库）。** 先拉取仓库 `tools/tutorial-compose.py` 里按摘要固定的 netshoot 镜像（自带 tcpdump），打成 `openmcx-dev:0.1` 标签。直接使用时 tcpdump 报 `Couldn't change to 'root' uid=0 gid=0: Operation not permitted`：场景给抓包容器 `--cap-drop ALL --cap-add NET_RAW`，而 `-Z root` 的用户切换需要 `CAP_SETUID/SETGID`。因此我在这个镜像里加了一个包装脚本，丢掉 `-Z` 参数后再调用 tcpdump。

**重跑结果。** 同一台 Codespace、同一套 1.0.0 预置镜像，`tools/regress.py --select =mcvideo-emergency`：1 passed / 0 failed，26 项检查全部通过，其中 MV-EM-08 的 3 项 SIP 报文检查此前因没有抓包而无法执行，现在通过。抓包文件 263,834 字节、308 个报文。我读了抓包：紧急组呼的 INVITE 带 `Resource-Priority: mcpttp.15`，紧迫危险的 INVITE 带 `mcpttp.10`，紧急告警是 SIP MESSAGE，正文含 `alert-ind` 为 true 的 mcvideo-info 和 mcvideo-location-info 两个部分。（2026-12-19 核原文注：RFC 8101 §3.2 数值越大优先级越高、.15 最高；TS 24.379 §6.3.3.1.19 取值来自服务配置、无固定映射，故实验室配置里紧急 .15 高于紧迫危险 .10，不可读作 .10 抢占 .15。）

**这个结果该怎么读。** 它说明预置镜像路线下这个场景在功能层和 SIP 报文层都能通过，但抓包是靠我临时拼的镜像补出来的，不是官方镜像的产物。它仍然只是单系统冒烟，不涉及时延、互通和性能。首次 FAIL 的记录保留，不改写。

## 边界与不适用场景

未做互通认证。单系统版：没有系统间互联/网关，没有离网 ProSe，没有 LMR/GSM-R 互通，没有 FRMCS 扩展。QoS 经 NEF 的部分未做，时延与 MOS 未测。

逐项看，这些缺失对实际应急场景的含义不同：未做互通认证，意味着不能对外声称与其它 MCX 实现或网络设备完成标准互通；没有系统间互联/网关，说明验证的是单系统内流程，而不是跨系统互联；没有离网 ProSe，意味着不覆盖脱离网络覆盖时的直接通信形态；没有 LMR/GSM-R 互通，意味着不能用来验证与既有系统的对接；没有 FRMCS 扩展，则说明它不是面向铁路通信的完整验证环境。QoS 经 NEF 的部分未做、时延与 MOS 未测，则意味着它不能回答服务质量与性能是否达标。

再加上许可证：AGPL-3.0 意味着把它作为网络服务提供出去也要开源。对收费产品或单位内部部署，这是需要先过法务的红线，不是“回头再说”的事项。

手机端是调试版 APK 侧载，只应该装在测试机上，不要装主力机。

## 对 MCX 学习和工作的价值

作为规范验证台，它是有用的：实验室场景可以对照 TS 23.280（MCX 公共功能架构）、TS 24.379（MCPTT 协议）、TS 24.380（MCPTT 媒体面控制，话权控制）、TS 24.281（MCVideo 协议）、TS 24.282（MCData 协议）来读。具体用法是先选一个场景，记录信令、媒体控制和数据流，再回到条款找对应过程；用到“能解释一条流程为什么这样走”为止，不要用它推断性能或互通结论。对做应急通信的人而言，能在云端实验室里把一次组呼、一次紧急告警跑起来并观察报文流向，比只看条款直观得多。

作为检测支撑，它适合做被测目标或对照环境：在已知场景下观察通过/失败、查看日志和抓包（若环境能产出），用来验证检测脚本的判定逻辑；用到“能稳定复现一个已知结果”为止，不要把它当成认证或选型依据。

作为内容素材，截图、流程、失败点都可以用于培训和文章；用到“说明一个概念或一个坑”为止，引用时必须标注环境与版本，不能把单次实测外推为产品结论。但要记住它的身份是学习与验证工具，不是选型对象。真要评估商用 MCX，互通认证、QoS、时延这些它一项都没有。

## 复现命令清单

```bash
git fetch --tags && git checkout v1.0.0

for n in openmcx-mcptt-server openmcx-mcvideo-server openmcx-mcdata-server openmcx-common openmcx-http-proxy openmcx-user-db openmcx-kamailio openmcx-client openmcx-admin openmcx-setup; do docker pull openmcx/$n:1.0.0 && docker tag openmcx/$n:1.0.0 $n:1.0.0; done

docker tag openmcx/openmcx-kamailio:1.0.0 openmcx-kamailio:6.1.4-2

python3 tools/fetch-dependencies.py

# 语音夹具：espeak-ng -s 135 合成 alpha/bravo，ffmpeg 转 16kHz 单声道，放入 artifacts/speech/

python3 tools/regress.py --images 1.0.0 --client-image openmcx-client:1.0.0 --select smoke

python3 tools/regress.py --images 1.0.0 --client-image openmcx-client:1.0.0 --select smoke-mcdata
```

## 互动演示试点（场景 + 信令 + 证据）

三集试点，每集标注证据等级：实测依据或仅规范依据。

### 第 1 集：紧急告警不是通话（实测依据）

<iframe src="../demo-emergency-alert.html" width="100%" height="980" style="border:0" loading="lazy" title="紧急告警演示"></iframe>

### 第 2 集：紧急也分两档（实测依据）

<iframe src="../demo-emergency-priority.html" width="100%" height="980" style="border:0" loading="lazy" title="紧急分两档演示"></iframe>

### 第 3 集：话权一次一人（仅规范依据）

<iframe src="../demo-floor-control.html" width="100%" height="980" style="border:0" loading="lazy" title="话权控制演示"></iframe>


## 来源

- GitHub 仓库：https://github.com/openMCS/openmcs-server
- 教程 1：https://github.com/openMCS/openmcs-server/blob/main/tutorials/end-to-end/01-mcx-over-wlan-android/README.md
- 限制说明：https://github.com/openMCS/openmcs-server/blob/main/docs/LIMITATIONS.md
- 官网：https://www.openmcs.com/

**本系列**：[总览](index.md) · [关键规范清单](specs.md) · [架构详解](architecture.md) · [3GPP vs 中国对照](comparison.md) · [应急视角](emergency.md) · [跟踪动态](tracking.md) · [OpenMCS 实测](openmcs-lab.md) · [实测 × 规范对照](openmcs-spec-map.md)

