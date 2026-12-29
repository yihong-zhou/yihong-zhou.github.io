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
description_zh: 与牛津大学周羿宏开展研究合作，方向包括人工智能数据中心、大规模电网运行、学习与优化方法。
---

<article class="language-panels academic-page">
  <header class="collab-intro">
    {% capture workshop_caption %}
      <span>{% if page.locale == 'zh' %}FleXEdge 研讨会，牛津，2026 年 2 月{% else %}FleXEdge workshop, Oxford, February 2026{% endif %}</span>
    {% endcapture %}
    {% include figure.liquid path="/assets/img/202602FlexEdge.jpg" loading="eager" sizes="(max-width: 480px) 95vw, (max-width: 767px) 448px, 320px" alt="FleXEdge researchers at the University of Oxford" caption=workshop_caption cache_bust=true %}
    <div class="home-bio">
      <h1 class="post-title">{{ page.title }}</h1>
      {% if page.locale == 'zh' %}
        <div class="lang-panel lang-panel-zh" lang="zh-Hans">
          <p>欢迎就以下研究方向与我合作。</p>
          <p>如果你有具体的项目想法，可以来信简单介绍一下。</p>
        </div>
      {% else %}
        <div class="lang-panel lang-panel-en">
          <p>I’m open to collaborations within my research interests below.</p>
          <p>If you have a project in mind, please email me a few lines about it.</p>
        </div>
      {% endif %}
      <div class="home-contact">
        <a href="mailto:{{ site.data.socials.email | encode_email }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i>{{ site.data.socials.email }}</a>
      </div>
    </div>
  </header>

  <section class="home-section">
    <div class="home-heading">
      <h2><span>{% if page.locale == 'zh' %}研究方向{% else %}Research interests{% endif %}</span></h2>
      <a href="{{ '/publications/' | prepend: page.lang_prefix | relative_url }}">
        <span>{% if page.locale == 'zh' %}相关论文{% else %}Publications{% endif %}</span>
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </div>
    {% assign lang = page.locale %}
    <dl class="academic-list lang-panel lang-panel-{{ lang }}" lang="{{ page.lang }}">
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
                    <a href="{{ '/publications/' | prepend: page.lang_prefix | relative_url }}#{{ ref.key }}">{{ ref.label }}</a>
                  {% endif %}
                </li>
              {% endfor %}
            </ul>
          </dd>
        </div>
      {% endfor %}
    </dl>
  </section>

  <section class="home-section">
    <div class="home-heading">
      <h2><span>{% if page.locale == 'zh' %}合作方式{% else %}Joint projects{% endif %}</span></h2>
      <a href="{{ '/talks/' | prepend: page.lang_prefix | relative_url }}">
        <span>{% if page.locale == 'zh' %}学术报告{% else %}Talks{% endif %}</span>
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </div>
    {% if page.locale == 'en' %}
      <dl class="academic-list lang-panel lang-panel-en">
        <div>
          <dt>Academic research</dt>
          <dd>I welcome joint papers and grant proposals and am open to co-supervising MSc and DPhil students.</dd>
        </div>
        <div>
          <dt>Industry pilots</dt>
          <dd>I'm open to providing suggestions on industry problems or supporting collaboration that translates my research.</dd>
        </div>
        <div>
          <dt>Seminars and workshops</dt>
          <dd>I’m happy to give a seminar or panel talks that fall within my research interests.</dd>
        </div>
      </dl>
    {% else %}
      <dl class="academic-list lang-panel lang-panel-zh" lang="zh-Hans">
        <div>
          <dt>学术合作</dt>
          <dd>我愿与同行合作撰写论文、申请科研经费，也欢迎联合指导硕士生和博士生。</dd>
        </div>
        <div>
          <dt>行业试点</dt>
          <dd>我可以就企业遇到的具体问题提供建议，也愿与企业合作，将研究成果应用到实际项目中。</dd>
        </div>
        <div>
          <dt>学术报告与研讨会</dt>
          <dd>我乐意就研究方向相关的话题作学术报告或参加圆桌讨论。</dd>
        </div>
      </dl>
    {% endif %}
  </section>
</article>
