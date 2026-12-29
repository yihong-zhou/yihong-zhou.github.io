---
layout: default
permalink: /cv/
title: CV
title_zh: 简历
nav: true
nav_order: 5
description: English and Chinese CVs of Dr Yihong Zhou, University of Oxford.
---

<article class="cv-page-shell">
  <h1 class="post-title">Curriculum vitae</h1>
  <input class="lang-toggle-input" type="radio" name="cv-lang" id="cv-lang-en" checked>
  <input class="lang-toggle-input" type="radio" name="cv-lang" id="cv-lang-zh">
  <div class="cv-lang-labels" role="group" aria-label="CV language">
    <label for="cv-lang-en">English CV</label>
    <label for="cv-lang-zh" lang="zh-Hans">中文简历</label>
  </div>

  <div class="language-panels cv-language-panels">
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
  </div>
</article>
