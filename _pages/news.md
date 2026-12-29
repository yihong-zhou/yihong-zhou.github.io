---
layout: default
title: News
permalink: /news/
bilingual: true
title_zh: 动态
description: Research news, publications and talks by Yihong Zhou.
description_zh: 周羿宏的论文发表、学术报告与研究动态。
---

<article class="academic-page language-panels">
  <h1 class="post-title">{{ page.title }}</h1>
  {% assign years = site.news | sort: 'date' | reverse | group_by_exp: 'item', 'item.date | date: "%Y"' %}
  {% for year in years %}
    <section class="home-section">
      <div class="home-heading"><h2>{{ year.name }}</h2></div>
      {% include news.liquid items=year.items %}
    </section>
  {% endfor %}
</article>
