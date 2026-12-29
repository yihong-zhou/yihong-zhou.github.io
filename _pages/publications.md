---
layout: default
show_all_authors: true
permalink: /publications/
title: Publications
description: Peer-reviewed work and preprints across power systems, optimization, and artificial intelligence.
title_zh: 论文
nav: true
nav_order: 2
description_zh: 周羿宏在电力系统、优化和人工智能领域的学术论文与预印本。
bilingual: true
---

<article class="publications-index-shell">
  <div class="publications-tools">
    <h1 class="post-title">{{ page.title }}</h1>
    <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">
      <i class="ai ai-google-scholar" aria-hidden="true"></i> Google Scholar
    </a>
    {% include bib_search.liquid %}
  </div>
  {% if site.bib_search %}
    <div class="publication-results">
      <span id="bib-status" role="status"></span>
      <button id="bib-clear" type="button" hidden>{% if page.locale == 'zh' %}显示全部{% else %}Show all{% endif %}</button>
    </div>
  {% endif %}
  <div class="publications-index">
    {% bibliography %}
  </div>
</article>
