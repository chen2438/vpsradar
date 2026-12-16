---
title: "CubePath 上线 Spot 抢占式 VPS 最高立减 60% 2GB 含 IPv4 约 $3.12/月起"
date: 2026-12-15 19:17:46
updated: 2026-12-15 19:17:46
translation_key: cubepath/2026-12-15-spot-vps-launch-60off
categories:
- cubepath
tags:
- 美国VPS
- 欧洲VPS
- 新品
description: "CubePath 上线欧美 Spot 抢占式 VPS，比常规计算价最高优惠 60%，按小时计费，2 GB 内存含 IPv4 月均约 $3.12 起，可选巴塞罗那/休斯顿/迈阿密/阿什本。"
price: "$3.12/月起（按小时）"
location: "西班牙巴塞罗那 / 美国休斯顿 / 迈阿密 / 阿什本"
network: "1 Gbps · IPv4 + IPv6 · 含 DDoS 防护"
buy_url: "https://cubepath.com/docs/products/deployment/vps-spot-instances"
copyright: false
---
## CubePath 上线 Spot 抢占式 VPS（最高四折 / 立减 60%）

CubePath 在 LowEndTalk 宣布正式推出 **Spot Instances（抢占式实例）**，提供与常规 General Purpose VPS 相同的算力资源，计算单价最高比常规价低 60%，按小时计费无合约限制，亦可用于 Kubernetes 节点池。

### 套餐与参考价（按 730 小时/月 + $1.50/月公网 IPv4 折算）

| vCPU | 内存 | NVMe | 月流量 | 小时单价（仅 VPS） | 含 IPv4 月均参考价 |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 GB | 40 GB | 3 TB（休斯顿为 4 TB） | $0.00222/小时 | $3.12/月 |
| 2 | 4 GB | 80 GB | 5 TB | $0.00444/小时 | $4.74/月 |
| 4 | 8 GB | 100 GB | 10 TB | $0.00833/小时 | $7.58/月 |

### 机房与风险提示

- **可选机房**：西班牙巴塞罗那、美国德州休斯顿、佛州迈阿密、弗吉尼亚阿什本；Looking Glass 见 [cubepath.com/looking-glass](https://cubepath.com/looking-glass)。
- **特性**：NVMe 硬盘、1 Gbps 端口、DDoS 防护、IPv6、内网互通，支持 API / CLI / Terraform。
- **抢占风险（重要）**：Spot 实例依赖空闲库存，当平台回收容量时**实例及其磁盘可能被永久删除**；通常提前 2 分钟通过控制台、邮件与 Webhook 通知，但紧急情况可能无预警中断，无 SLA 赔偿且不支持 Windows，仅适合开发测试、CI/CD 与无状态批处理任务。

## 来源

- LowEndTalk 商家公告（主帖 2026-12-15 19:17:46 UTC+8）：https://lowendtalk.com/discussion/225071/cubepath-new-spot-vps-up-to-60-off-2-gb-ram-from-3-12-mo-with-ipv4-us-eu
- 官方 Spot 文档：https://cubepath.com/docs/products/deployment/vps-spot-instances

> 优惠信息来自第三方公开渠道,以官网为准。价格、库存、优惠码与活动时间随时可能变化,请以商家官网实际页面为准。
