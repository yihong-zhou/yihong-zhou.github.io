---
layout: default
title: Collaboration
description: Joint research on electricity demand, network constraints and the operation of AI data centres with Yihong Zhou at the University of Oxford.
permalink: /collaboration/
nav: true
nav_order: 6
bilingual: true
back_to_top: false
---

<article class="language-panels academic-page">
  <header class="collab-intro">
    {% capture workshop_caption %}
      <span class="lang-panel lang-panel-en">FleXEdge workshop, Oxford, February 2026</span>
      <span class="lang-panel lang-panel-zh" lang="zh-Hans">FleXEdge 研讨会，牛津，2026 年 2 月</span>
    {% endcapture %}
    {% include figure.liquid path="/assets/img/202602FlexEdge.jpg" loading="eager" sizes="(max-width: 480px) 95vw, (max-width: 767px) 448px, 320px" alt="FleXEdge researchers at the University of Oxford" caption=workshop_caption cache_bust=true %}
    <div class="home-bio">
      <h1 class="post-title"><span class="lang-panel lang-panel-en">{{ page.title }}</span><span class="lang-panel lang-panel-zh" lang="zh-Hans">研究合作</span></h1>
      <div class="lang-panel lang-panel-en">
        <p>I’d like to work with researchers, network operators and aggregators to test scheduling methods against real operating data from EV fleets and AI data centres.</p>
        <p>If you have a project in mind, please email me a few lines about it.</p>
      </div>
      <div class="lang-panel lang-panel-zh" lang="zh-Hans">
        <p>我想和同行、电网运营商及负荷聚合商一起，用电动汽车车队和 AI 数据中心的实际运行数据检验调度方案。</p>
        <p>欢迎来信，简单介绍一下你想研究的问题。</p>
      </div>
      <div class="home-contact">
        <a href="mailto:{{ site.data.socials.email | encode_email }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i>{{ site.data.socials.email }}</a>
      </div>
    </div>
  </header>

  <section class="home-section">
    <div class="home-heading">
      <h2><span class="lang-panel lang-panel-en">Research interests</span><span class="lang-panel lang-panel-zh" lang="zh-Hans">研究方向</span></h2>
      <a href="{{ '/publications/' | relative_url }}">
        <span class="lang-panel lang-panel-en">Publications</span><span class="lang-panel lang-panel-zh" lang="zh-Hans">相关论文</span>
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </div>
    <dl class="academic-list lang-panel lang-panel-en">
      <div>
        <dt>AI data centres</dt>
        <dd>{{ site.data.research.data_centres.en }} <a href="{{ '/publications/' | relative_url }}#zhou2026gridintelligent">Our GPU experiments</a> show how training workloads can respond to changes in grid frequency.</dd>
      </div>
      <div>
        <dt>Electric vehicle charging</dt>
        <dd>How much <a href="{{ '/publications/' | relative_url }}#zhou2024aggregated">reserve capacity</a> can an aggregator offer before it knows which cars will plug in? How can it <a href="{{ '/publications/' | relative_url }}#zhou2026gradmap">coordinate charging</a> within local voltage limits?</dd>
      </div>
      <div>
        <dt>Heating and energy costs</dt>
        <dd>Can heat pumps help households out of fuel poverty? We studied this question alongside the cost of network upgrades in <a href="{{ '/publications/' | relative_url }}#zhou2024evaluating">England and Scotland</a>. I’d like to compare our findings with other regions.</dd>
      </div>
    </dl>
    <dl class="academic-list lang-panel lang-panel-zh" lang="zh-Hans">
      <div>
        <dt>AI 数据中心</dt>
        <dd>{{ site.data.research.data_centres.zh }} 我们在<a href="{{ '/publications/' | relative_url }}#zhou2026gridintelligent">实机实验</a>中验证了通过调节 GPU 功率，让模型训练负荷参与电网一次调频的方法。</dd>
      </div>
      <div>
        <dt>电动汽车充电</dt>
        <dd>还不知道明天有哪些车会接入充电桩，聚合商今天能承诺多少<a href="{{ '/publications/' | relative_url }}#zhou2024aggregated">备用容量</a>？怎样在满足配电网电压约束的前提下<a href="{{ '/publications/' | relative_url }}#zhou2026gradmap">协调车辆充电</a>？</dd>
      </div>
      <div>
        <dt>供暖与能源负担</dt>
        <dd>推广热泵能否缓解能源贫困？当地配电网需要投入多少改造资金？我们在<a href="{{ '/publications/' | relative_url }}#zhou2024evaluating">英格兰和苏格兰</a>研究了这两个问题，也希望与其他地区的同行做比较研究。</dd>
      </div>
    </dl>
  </section>

  <section class="home-section">
    <div class="home-heading">
      <h2><span class="lang-panel lang-panel-en">Joint projects</span><span class="lang-panel lang-panel-zh" lang="zh-Hans">合作方式</span></h2>
      <a href="{{ '/talks/' | relative_url }}">
        <span class="lang-panel lang-panel-en">Talks</span><span class="lang-panel lang-panel-zh" lang="zh-Hans">学术报告</span>
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </div>
    <dl class="academic-list lang-panel lang-panel-en">
      <div>
        <dt>Academic research</dt>
        <dd>I welcome joint papers and grant proposals on distributionally robust optimisation or safe learning in power systems. I’m also open to co-supervising MSc and DPhil students.</dd>
      </div>
      <div>
        <dt>Industry pilots</dt>
        <dd>We could use a week of your operating data to test a new schedule. When would it have breached a voltage limit or missed a reserve commitment?</dd>
      </div>
      <div>
        <dt>Seminars and workshops</dt>
        <dd>I’m happy to give a seminar or bring network engineers and researchers together, as we did at our <a href="{{ '/talks/' | relative_url }}#sageflex-workshop">Oxford workshop on safeguarded AI agents</a>.</dd>
      </div>
    </dl>
    <dl class="academic-list lang-panel lang-panel-zh" lang="zh-Hans">
      <div>
        <dt>学术合作</dt>
        <dd>我愿与同行合作撰写论文、申请科研项目，尤其关注分布鲁棒优化和电力系统中的安全学习。也欢迎讨论联合指导硕士或博士生的机会。</dd>
      </div>
      <div>
        <dt>行业试点</dt>
        <dd>我们可以先用一周的历史运行数据回测新的调度方案，看看哪些时段会出现电压越限，或无法交付承诺的备用容量。</dd>
      </div>
      <div>
        <dt>学术报告与研讨会</dt>
        <dd>我乐意受邀作学术报告，也愿意像在<a href="{{ '/talks/' | relative_url }}#sageflex-workshop">牛津大学安全 AI 智能体研讨会</a>上那样，邀请电网工程师和研究人员一起讨论实际运行中的问题。</dd>
      </div>
    </dl>
  </section>
</article>
