---
layout: default
title: Talks
permalink: /talks/
description: Conference talks, panels and workshops on power systems, electricity markets and AI data centres.
title_zh: 学术报告
nav: true
nav_order: 4
bilingual: true
description_zh: 周羿宏在电力系统、电力市场与人工智能数据中心领域的学术报告、圆桌讨论与研讨会。
---

<article class="language-panels academic-page">
  <h1 class="post-title">{{ page.title }}</h1>
  {% assign years = site.data.talks | group_by: 'year' %}
  {% for year in years %}
    <section class="home-section">
      <div class="home-heading"><h2>{{ year.name }}</h2></div>
      {% for talk in year.items %}
        {% assign copy = talk[page.locale] %}
        {% assign talk_id = talk.en.title | slugify | prepend: 'talk-' %}
        <article class="talk-entry" id="{{ talk.id | default: talk_id }}">
          {% if talk.image %}
            {% assign photo = talk.image | prepend: '/assets/img/' %}
            {% include figure.liquid path=photo sizes="(max-width: 767px) 95vw, 272px" zoomable=true alt=talk.alt %}
          {% else %}
            <div class="talk-meta">
              {{ copy.venue }}
            </div>
          {% endif %}
          <div class="talk-body">
            <div class="lang-panel lang-panel-{{ page.locale }}" lang="{{ page.lang }}">
              <h3>{{ copy.title }}</h3>
              {% if talk.image %}<p class="talk-meta">{{ copy.venue }}</p>{% endif %}
              <p>{{ copy.text }}</p>
            </div>
            {% if talk.links %}
              <div class="home-paper-links">
                {% for link in talk.links %}
                  <a href="{{ link.url | relative_url }}">{{ link[page.locale] }}</a>
                {% endfor %}
              </div>
            {% endif %}
            {% if talk.photos %}
              <details>
                <summary>
                  <span>{% if page.locale == 'zh' %}现场照片（{{ talk.photos.size }}）{% else %}Photos ({{ talk.photos.size }}){% endif %}</span>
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
