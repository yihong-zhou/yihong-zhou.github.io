---
layout: about
bilingual: true
title: About
permalink: /
description: Yihong Zhou is a postdoctoral researcher at the University of Oxford working on power system optimisation, multi-agent learning and flexible electricity demand.
profile:
  image: portrait2026.jpg
announcements:
  enabled: true
  limit: 3

# The order here is the display order. Paper metadata comes from papers.bib.
featured_papers:
  zhou2024strengthened:
    en: Our linear approximation reduces the number of constraints without adding conservatism. In robustness maximisation experiments, it was over 100 times faster than other convex approximations.
    zh: 我们在不增加保守性的前提下减少了约束数量。在鲁棒性最大化实验中，该方法相较于其他凸近似方法实现了超过 100 倍的加速。
  zhou2026gradmap:
    en: GradMAP uses differentiable three-phase AC load flow to train agents without parameter sharing. On a single workstation GPU, training took 15 minutes for 1,000 agents on IEEE 123 and 40 minutes for 100,000 agents on IEEE 8500.
    zh: GradMAP 将可微三相交流潮流计算嵌入训练过程，智能体之间不共享参数。使用单张工作站级 GPU，在 IEEE 123 节点系统上训练 1,000 个智能体用时 15 分钟，在 IEEE 8500 节点系统上训练 10 万个智能体用时 40 分钟。
  zhou2026gridintelligent:
    en: By adjusting GPU power limits during BERT training, we made electricity demand track a primary frequency response signal. We tested this approach on NVIDIA A6000 and 2080 Ti GPUs.
    zh: 我们在模型训练过程中动态调整 GPU 的功率上限，使数据中心的用电功率跟随一次调频信号变化，并在 NVIDIA A6000 和 2080 Ti 上验证了跟踪效果。
---

<div class="lang-panel lang-panel-en" lang="en">
  <p>{{ site.data.research.data_centres.en }} I use optimisation and multi-agent learning to schedule computing workloads and EV charging. I also develop GPU-accelerated solvers for AC power flow.</p>
  <p>I received my PhD in 2025 from the University of Edinburgh, where I studied the flexibility of distributed energy resources. I also completed my MSc in Artificial Intelligence there in 2021.</p>
</div>
<div class="lang-panel lang-panel-zh" lang="zh-Hans">
  <p>{{ site.data.research.data_centres.zh }} 我用优化和多智能体学习方法调度计算任务和电动汽车充电，也开发基于 GPU 的交流潮流求解器。</p>
  <p>我于 2025 年在爱丁堡大学获得博士学位，博士期间主要研究分布式能源的灵活性。此前，我于 2021 年在该校获得人工智能硕士学位。</p>
</div>
