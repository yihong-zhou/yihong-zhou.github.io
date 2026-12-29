---
layout: default
title: Collaboration
description: Research collaboration with Yihong Zhou at the University of Oxford on AI data centres, large-scale power grid operation, learning and optimisation.
permalink: /collaboration/
title_zh: 研究合作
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
        <p>I’m interested in working on how to make data centres and power grids more friendly to each other.</p>
        <p>If you have a project in mind, please email me a few lines about it.</p>
      </div>
      <div class="lang-panel lang-panel-zh" lang="zh-Hans">
        <p>我希望研究数据中心与电网如何更好地相互配合。</p>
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
    {% assign languages = 'en,zh' | split: ',' %}
    {% for lang in languages %}
      <dl class="academic-list lang-panel lang-panel-{{ lang }}" lang="{% if lang == 'zh' %}zh-Hans{% else %}en{% endif %}">
        {% for topic in site.data.research.interests %}
          <div>
            <dt>{{ topic.title[lang] }}</dt>
            <dd>
              {% assign description = topic.description | default: site.data.research[topic.intro] %}
              <p>{{ description[lang] }}</p>
              <ul class="research-refs" aria-label="{% if lang == 'zh' %}参考文献{% else %}References{% endif %}">
                {% for ref in topic.references %}
                  <li{% if ref.forthcoming %} class="forthcoming"{% endif %}>
                    {% if ref.forthcoming %}
                      {{ ref.label }} {% if lang == 'zh' %}（即将发布）{% else %}(to be released soon){% endif %}
                    {% else %}
                      <a href="{{ '/publications/' | relative_url }}#{{ ref.key }}">{{ ref.label }}</a>
                    {% endif %}
                  </li>
                {% endfor %}
              </ul>
            </dd>
          </div>
        {% endfor %}
      </dl>
    {% endfor %}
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
