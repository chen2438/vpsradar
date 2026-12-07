---
title: "Datascale 韩国首尔 EPYC KVM VPS 开放国际购 月付 $4 起"
date: 2026-12-04 06:42:45
updated: 2026-12-04 06:42:45
translation_key: datascale/2026-12-04-seoul-epyc-kvm-from-4-monthly
categories:
- datascale
tags:
- 韩国VPS
- KVM
- BGP
- 新品
description: "Datascale 韩国首尔 AMD EPYC KVM VPS 面向海外用户开放美元结算，Nano 1核1G 月付 $4，Micro 2核2G 1TB 月付 $6，支持 BYO-ASN。"
price: "$4/月起"
location: "韩国首尔 (NetRealty SEL1)"
network: "3 Gbps 共享端口 · 支持 BYO-ASN BGP"
buy_url: "https://console.datascale.kr/signup"
copyright: false
---
## Datascale 韩国首尔 AMD EPYC KVM VPS 开放海外注册

韩国云服务商 Datascale（Deluna Labs Inc. / Tefexia Co., Ltd. 旗下）在 LowEndTalk 宣布面向韩国以外用户开放首尔机房（NetRealty SEL1）KVM VPS，支持美元结算且海外账号无需手机或身份认证。

### 套餐列表（AMD EPYC · KVM · 含税循环价）

| 套餐 | vCPU | 内存 | SSD | 月流量 | 端口 | IP | 月付 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Nano | 1 | 1 GB | 25 GB | 500 GB | 3 Gbps 共享 | 1 IPv4 | $4/月 |
| Micro | 2 | 2 GB | 40 GB | 1 TB | 3 Gbps 共享 | 1 IPv4 | $6/月 |

注册时选择非韩国地区即可在控制台看到美元价格（官网公开页显示的是面向韩国本土账号的韩元价格）。

### 网络与功能说明

- **流量超额策略**：超出套餐流量后可选择按 `$0.01/GiB` 计费，或关闭超额计费并在续费前限速至 `300 kbps`。
- **IP 与 BGP**：目前仅提供 IPv4，暂不支持 IPv6；支持 BYO-ASN（自带 ASN 与 IP 段广播），每个 ASN 一次性设置费 `$75`，无月费或按前缀收费，RPKI 每小时自动复验（文档：[datascale.kr/docs/bgp-zone](https://datascale.kr/docs/bgp-zone)）。
- **系统与自动化**：支持 Ubuntu、Debian、Rocky、AlmaLinux、CentOS Stream、Fedora、openSUSE、Alpine、Arch（均通过 cloud-init 部署），内置 DDoS 防护，并提供自研面板、API 与 MCP Server（[datascale.kr/docs/api](https://datascale.kr/docs/api)）。
- **测试信息**：Looking Glass 为 [datascale.kr/looking-glass](https://datascale.kr/looking-glass)，测试 IPv4 为 `165.140.21.9`。
- **支付与限制**：支持国际信用卡/借记卡美元支付；默认禁止邮件发信（商业非营销用途可申请例外）。

## 来源

- LowEndTalk 商家公告（主帖 2026-12-04 06:42:45 UTC+8）：https://lowendtalk.com/discussion/224501/datascale-seoul-south-korea-amd-epyc-kvm-from-4-mo-2-vcpu-2-gb-1-tb-for-6-mo-byo-asn

> 优惠信息来自第三方公开渠道,以官网为准。价格、库存、优惠码与活动时间随时可能变化,请以商家官网实际页面为准。
