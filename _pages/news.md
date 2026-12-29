---
layout: default
title: News
permalink: /news/
bilingual: true
---

<article class="academic-page language-panels">
  <h1 class="post-title"><span class="lang-panel lang-panel-en">News</span><span class="lang-panel lang-panel-zh" lang="zh-Hans">动态</span></h1>
  {% assign years = site.news | sort: 'date' | reverse | group_by_exp: 'item', 'item.date | date: "%Y"' %}
  {% for year in years %}
    <section class="home-section">
      <div class="home-heading"><h2>{{ year.name }}</h2></div>
      {% include news.liquid items=year.items %}
    </section>
  {% endfor %}
</article>
