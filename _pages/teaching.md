---
layout: default
title: Teaching
permalink: /teaching/
description: Student supervision at Oxford and teaching in machine learning and smart grids at Edinburgh.
title_zh: 教学
nav: true
nav_order: 3
bilingual: true
back_to_top: false
description_zh: 周羿宏在牛津大学的学生指导工作及在爱丁堡大学的机器学习与智能电网教学经历。
---

<article class="language-panels academic-page">
  <h1 class="post-title"><span>{% if page.locale == 'zh' %}教学与指导{% else %}{{ page.title }}{% endif %}</span></h1>

  <section class="home-section">
    <div class="home-heading">
      <h2 class="teaching-school">
        <img src="{{ '/assets/img/oxford-crest.png' | relative_url }}" alt="">
        <span>{% if page.locale == 'zh' %}牛津大学{% else %}University of Oxford{% endif %}</span>
      </h2>
      <span>{% if page.locale == 'zh' %}目前{% else %}Present{% endif %}</span>
    </div>
    {% if page.locale == 'en' %}
      <dl class="academic-list lang-panel lang-panel-en">
        <div>
          <dt>Student supervision</dt>
          <dd>I’ve co-supervised three DPhil students and five MSc and undergraduate dissertation projects.</dd>
        </div>
        <div>
          <dt>Research computing</dt>
          <dd>I manage the servers and shared coding environment for the <a href="https://psaloxford.github.io/">Power Systems Architecture Lab</a>.</dd>
        </div>
      </dl>
    {% else %}
      <dl class="academic-list lang-panel lang-panel-zh" lang="zh-Hans">
        <div>
          <dt>学生指导</dt>
          <dd>我在牛津参与指导了 3 名博士生，以及 5 项硕士论文和本科毕业设计。</dd>
        </div>
        <div>
          <dt>实验室计算环境</dt>
          <dd>我负责维护<a href="https://psaloxford.github.io/">电力系统架构实验室</a>的服务器和共享开发环境。</dd>
        </div>
      </dl>
    {% endif %}
  </section>

  <section class="home-section">
    <div class="home-heading">
      <h2 class="teaching-school">
        <img src="{{ '/assets/img/edinburgh-crest.png' | relative_url }}" alt="">
        <span>{% if page.locale == 'zh' %}爱丁堡大学{% else %}The University of Edinburgh{% endif %}</span>
      </h2>
      <span>{% if page.locale == 'zh' %}2022 年 1 月至 2023 年 5 月{% else %}Jan 2022 – May 2023{% endif %}</span>
    </div>
    {% if page.locale == 'en' %}
      <dl class="academic-list lang-panel lang-panel-en">
        <div>
          <dt>Teaching assistant</dt>
          <dd>I taught lab sessions and marked coursework for <em>Data Analysis and Machine Learning</em> and <em>Distributed Energy Resources and Smart Grids</em>.</dd>
        </div>
        <div>
          <dt>Teaching Awards</dt>
          <dd>Outstanding Course nomination, Edinburgh University Students’ Association (EUSA), 2023.</dd>
        </div>
      </dl>
    {% else %}
      <dl class="academic-list lang-panel lang-panel-zh" lang="zh-Hans">
        <div>
          <dt>课程助教</dt>
          <dd>我担任《数据分析与机器学习》和《分布式能源与智能电网》两门课的助教，负责实验课教学和作业批改。</dd>
        </div>
        <div>
          <dt>教学奖提名</dt>
          <dd>2023 年获爱丁堡大学学生会（EUSA）教学奖“杰出课程”提名。</dd>
        </div>
      </dl>
    {% endif %}
  </section>
</article>
