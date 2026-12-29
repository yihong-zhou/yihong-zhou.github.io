---
layout: default
permalink: /cv/
title: CV
title_zh: 简历
nav: true
nav_order: 5
description: English and Chinese CVs of Dr Yihong Zhou, University of Oxford.
description_zh: 周羿宏的中文简历，涵盖教育经历、研究工作、论文及学术服务。
bilingual: true
---

<article class="cv-page-shell">
  <h1 class="post-title">{% if page.locale == 'zh' %}个人简历{% else %}Curriculum vitae{% endif %}</h1>
  <div class="cv-lang-labels" role="group" aria-label="{% if page.locale == 'zh' %}简历语言{% else %}CV language{% endif %}">
    <a href="{{ page.english_url | relative_url }}" lang="en" hreflang="en"{% if page.locale == 'en' %} aria-current="page"{% endif %}>English CV</a>
    <a href="{{ page.chinese_url | relative_url }}" lang="zh-Hans" hreflang="zh-Hans"{% if page.locale == 'zh' %} aria-current="page"{% endif %}>中文简历</a>
  </div>

  <div class="language-panels cv-language-panels">
    {% if page.locale == 'en' %}
    <section class="cv-english" lang="en">
      {% assign pdf = '/assets/pdf/Yihong_Zhou_CV_en.pdf' | relative_url | bust_file_cache %}
      <div class="cv-page-toolbar">
        <a href="{{ pdf }}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i> Open PDF</a>
        <a href="{{ pdf }}" download><i class="fa-solid fa-download" aria-hidden="true"></i> Download</a>
        <a href="https://github.com/yihong-zhou/Yihong-Zhou-CV/blob/main/main.tex" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-code" aria-hidden="true"></i> TeX source</a>
      </div>
      <details class="cv-reader">
        <summary>View full PDF here</summary>
        <iframe class="cv-page-embed" src="{{ pdf }}#view=FitH" title="Yihong Zhou English CV" loading="lazy"></iframe>
      </details>
      <a class="cv-preview" href="{{ pdf }}" target="_blank" rel="noopener noreferrer">
        <img src="{{ '/assets/pdf/Yihong_Zhou_CV_en.png' | relative_url | bust_file_cache }}" width="1323" height="1871" alt="First page of Yihong Zhou’s CV. Open full PDF.">
      </a>
    </section>
    {% else %}
    <section class="cv-chinese" lang="zh-Hans">
      {% assign pdf = '/assets/pdf/Yihong_Zhou_CV_zh.pdf' | relative_url | bust_file_cache %}
      <div class="cv-page-toolbar">
        <a href="{{ pdf }}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i> 打开 PDF</a>
        <a href="{{ pdf }}" download><i class="fa-solid fa-download" aria-hidden="true"></i> 下载</a>
        <a href="https://github.com/yihong-zhou/Yihong-Zhou-CV/blob/main/Chinese.tex" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-code" aria-hidden="true"></i> TeX 源码</a>
      </div>
      <details class="cv-reader">
        <summary>在本页查看完整 PDF</summary>
        <iframe class="cv-page-embed" src="{{ pdf }}#view=FitH" title="周羿宏中文简历" loading="lazy"></iframe>
      </details>
      <a class="cv-preview" href="{{ pdf }}" target="_blank" rel="noopener noreferrer">
        <img src="{{ '/assets/pdf/Yihong_Zhou_CV_zh.png' | relative_url | bust_file_cache }}" width="1323" height="1871" alt="周羿宏简历首页，打开完整 PDF">
      </a>
    </section>
    {% endif %}
  </div>
</article>
