---
layout: default
title: Talks
permalink: /talks/
description: Conference talks, panels and workshops on power systems, electricity markets and AI data centres.
title_zh: 学术报告
nav: true
nav_order: 4
bilingual: true
---

<article class="language-panels academic-page">
  <h1 class="post-title"><span class="lang-panel lang-panel-en">{{ page.title }}</span><span class="lang-panel lang-panel-zh" lang="zh-Hans">学术报告</span></h1>
  {% assign years = site.data.talks | group_by: 'year' %}
  {% assign languages = 'en,zh' | split: ',' %}
  {% for year in years %}
    <section class="home-section">
      <div class="home-heading"><h2>{{ year.name }}</h2></div>
      {% for talk in year.items %}
        {% assign talk_id = talk.en.title | slugify | prepend: 'talk-' %}
        <article class="talk-entry" id="{{ talk.id | default: talk_id }}">
          {% if talk.image %}
            {% assign photo = talk.image | prepend: '/assets/img/' %}
            {% include figure.liquid path=photo sizes="(max-width: 767px) 95vw, 272px" zoomable=true alt=talk.alt %}
          {% else %}
            <div class="talk-meta">
              <span class="lang-panel lang-panel-en">{{ talk.en.venue }}</span>
              <span class="lang-panel lang-panel-zh" lang="zh-Hans">{{ talk.zh.venue }}</span>
            </div>
          {% endif %}
          <div class="talk-body">
            {% for lang in languages %}
              {% assign copy = talk[lang] %}
              <div class="lang-panel lang-panel-{{ lang }}" lang="{% if lang == 'zh' %}zh-Hans{% else %}en{% endif %}">
                <h3>{{ copy.title }}</h3>
                {% if talk.image %}<p class="talk-meta">{{ copy.venue }}</p>{% endif %}
                <p>{{ copy.text }}</p>
              </div>
            {% endfor %}
            {% if talk.links %}
              <div class="home-paper-links">
                {% for link in talk.links %}
                  <a href="{{ link.url | relative_url }}"><span class="lang-panel lang-panel-en">{{ link.en }}</span><span class="lang-panel lang-panel-zh" lang="zh-Hans">{{ link.zh }}</span></a>
                {% endfor %}
              </div>
            {% endif %}
            {% if talk.photos %}
              <details>
                <summary>
                  <span class="lang-panel lang-panel-en">Photos ({{ talk.photos.size }})</span>
                  <span class="lang-panel lang-panel-zh" lang="zh-Hans">现场照片（{{ talk.photos.size }}）</span>
                </summary>
                <div class="talk-gallery">
                  {% for item in talk.photos %}
                    {% assign photo = item.image | prepend: '/assets/img/' %}
                    {% include figure.liquid path=photo sizes="(max-width: 767px) 95vw, 250px" zoomable=true alt=item.alt %}
                  {% endfor %}
                </div>
              </details>
            {% endif %}
          </div>
        </article>
      {% endfor %}
    </section>
  {% endfor %}
</article>
