---
layout: about
bilingual: true
title: About
title_zh: 首页
description_zh: 周羿宏，牛津大学博士后研究员，研究方向包括电网运行、多智能体学习和大规模优化，近期关注数据中心的用电灵活性。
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
    en: Our linear approximation reduces the number of constraints without adding conservatism. In robustness maximisation experiments, it was <strong>over 100 times faster</strong> than other convex approximations.
    zh: 我们在不增加保守性的前提下减少了约束数量。在鲁棒性最大化实验中，该方法相较于其他凸近似方法实现了<strong>超过 100 倍</strong>的加速。
  zhou2026gradmap:
    en: GradMAP trains agents <strong>without parameter sharing</strong> using differentiable three-phase AC load flow. On one workstation GPU, we trained <strong>1,000 agents in 15 minutes</strong> on IEEE 123 and 100,000 in 40 minutes on IEEE 8500.
    zh: GradMAP 将可微三相交流潮流计算嵌入训练过程，<strong>智能体之间不共享参数</strong>。使用单张工作站级 GPU，在 IEEE 123 节点系统上训练 <strong>1,000 个智能体用时 15 分钟</strong>，在 IEEE 8500 节点系统上训练 10 万个智能体用时 40 分钟。
  zhou2026gridintelligent:
    en: By adjusting GPU power limits during BERT training, we made electricity demand track a primary frequency response signal. We tested this on <strong>NVIDIA A6000 and 2080 Ti GPUs</strong>.
    zh: 我们在模型训练过程中动态调整 GPU 的功率上限，使数据中心的用电功率跟随一次调频信号变化，并在 <strong>NVIDIA A6000 和 2080 Ti</strong> 上验证了跟踪效果。
---

{% if page.locale == 'zh' %}
  <div class="lang-panel lang-panel-zh" lang="zh-Hans">
    <p>我的研究聚焦于电网运行、多智能体学习和大规模优化。最近，我尤其关注数据中心的用电灵活性，希望在尽量不影响计算任务的前提下，让这一关键数字基础设施对电网更加友好。</p>
  </div>
{% else %}
  <div class="lang-panel lang-panel-en" lang="en">
    <p>My research is focused on power grid operation, multi-agent learning and large-scale optimisation. I'm recently in particular working on data centre flexibility, trying to make this critical digital infrastructure more friendly to the grid while having minimal impact on compute.</p>
  </div>
{% endif %}
