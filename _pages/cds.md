---
layout: default
title: My CD Collection
permalink: /a7f3c91e/
nav: false
nav_order: 2
sitemap: false
---

<link rel="stylesheet" href="{{ '/assets/css/wenyu-site.css' | relative_url | bust_file_cache }}">

{% assign cd_count = site.data.cds | size %}
{% assign cds_by_year = site.data.cds | sort: "year" | reverse %}

<main class="wenyu-cds">
  <header class="cd-header">
    <div class="cd-heading">
      <h1 data-i18n="cd.title">My CD Collection</h1>
      <div class="archive-meta">
        <span data-i18n="cd.count" data-i18n-count="{{ cd_count }}">{{ cd_count }} {% if cd_count == 1 %}CD{% else %}CDs{% endif %}</span>
      </div>
      <p class="cd-display-note" data-i18n="cd.displayNotice">For personal display only. Image rights remain with their owners.</p>
    </div>

    <div class="disc-stage" data-disc-stage aria-hidden="true">
      <img
        src="{% if cd_count > 0 %}data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7{% else %}{{ '/assets/img/cd-hologram.png' | relative_url }}{% endif %}"
        alt="" data-disc decoding="async"
      >
      {% for cd in site.data.cds %}
        {% if cd.cover %}
          <span data-cd-cover-option data-cover-src="{{ cd.cover | relative_url | escape }}" hidden></span>
        {% endif %}
      {% endfor %}
      <span class="disc-shadow"></span>
    </div>

  </header>

  <section class="cd-catalogue">
    {% if cd_count > 1 %}
      <div class="cd-catalogue-actions">
        <div class="cd-sort-control" data-cd-sort-control>
          <span class="cd-sort-caption" data-i18n="cd.sortBy">Sort by</span>
          <div class="cd-sort-choices" role="group">
            <button type="button" aria-pressed="true" data-cd-sort-option="year">
              <span data-i18n="cd.sortYear">Year</span><i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
            </button>
            <button type="button" aria-pressed="false" data-cd-sort-option="artist">
              <span data-i18n="cd.sortArtist">Artist</span><i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
            </button>
            <button type="button" aria-pressed="false" data-cd-sort-option="album">
              <span data-i18n="cd.sortAlbum">Album</span><i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
            </button>
            <button type="button" aria-pressed="false" data-cd-sort-option="updated">
              <span data-i18n="cd.sortUpdated">Recently updated</span><i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        {% if cd_count > 6 %}
          <button class="cd-view-all" type="button" data-cd-view-all aria-controls="cd-collection-grid" aria-expanded="false">
            <span data-i18n="cd.viewAll">View all</span>
            <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
        {% endif %}
      </div>
    {% endif %}

    {% if cd_count > 0 %}
      <ol class="cd-grid" id="cd-collection-grid">
        {% for cd in cds_by_year %}
          <li
            class="cd-item"
            data-cd-item
            data-cd-year="{{ cd.year | escape }}"
            data-cd-artist="{{ cd.artist | escape }}"
            data-cd-album="{{ cd.album | escape }}"
            data-cd-updated="{{ cd.updated | escape }}"
            data-cd-order="{{ forloop.index0 }}"
            {% if forloop.index > 6 %}hidden{% endif %}
          >
            {% if cd.cover and cd.scans %}
              <button class="cd-cover-button" type="button" data-cd-open-scans aria-haspopup="dialog">
                <img src="{{ cd.cover | replace: '/assets/img/cds/', '/assets/img/cds/cover-thumbs/' | relative_url | escape }}" alt="{{ cd.album | escape }}" loading="lazy" decoding="async">
                <span class="cd-cover-action" data-i18n="cd.openScans">Scans</span>
              </button>
              <template data-cd-scans>
                {% for scan in cd.scans %}
                  <span
                    data-src="{{ scan.image | relative_url | escape }}?v={{ site.data.cd_gallery.revision | escape }}"
                    data-thumbnail="{{ scan.image | replace_first: '/scans/', '/scan-thumbs/' | relative_url | escape }}?v={{ site.data.cd_gallery.revision | escape }}"
                    data-part="{{ scan.part | escape }}"
                    data-page="{{ scan.page }}"
                    {% if scan.redaction %}data-redaction="{{ scan.redaction | escape }}"{% endif %}
                    data-width="{{ scan.width }}"
                    data-height="{{ scan.height }}"
                  ></span>
                {% endfor %}
              </template>
            {% elsif cd.cover %}
              <img src="{{ cd.cover | replace: '/assets/img/cds/', '/assets/img/cds/cover-thumbs/' | relative_url | escape }}" alt="" loading="lazy" decoding="async">
            {% endif %}
            <div>
              <strong>{{ cd.album | escape }}</strong><span>{{ cd.artist | escape }}</span><small>{{ cd.year }}</small>
            </div>
          </li>
        {% endfor %}
      </ol>
    {% else %}
      <div class="cd-placeholder">
        <p class="cd-placeholder-note" data-i18n="cd.placeholderNote">Character portraits are layout placeholders; no collection entries have been added yet.</p>
        <ul class="cd-placeholder-grid">
          <li>
            <figure>
              <div class="cd-placeholder-portrait cd-placeholder-portrait--zundamon">
                <img src="{{ '/assets/img/zundamon-official.png' | relative_url }}" alt="ずんだもん">
              </div>
              <figcaption>ずんだもん</figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div class="cd-placeholder-portrait cd-placeholder-portrait--zunko">
                <img src="{{ '/assets/img/cd-placeholders/tohoku-zunko.png' | relative_url }}" alt="東北ずん子">
              </div>
              <figcaption>東北ずん子</figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div class="cd-placeholder-portrait cd-placeholder-portrait--itako">
                <img src="{{ '/assets/img/cd-placeholders/tohoku-itako.png' | relative_url }}" alt="東北イタコ">
              </div>
              <figcaption>東北イタコ</figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div class="cd-placeholder-portrait cd-placeholder-portrait--kiritan">
                <img src="{{ '/assets/img/cd-placeholders/tohoku-kiritan.png' | relative_url }}" alt="東北きりたん">
              </div>
              <figcaption>東北きりたん</figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div class="cd-placeholder-portrait cd-placeholder-portrait--metan">
                <img src="{{ '/assets/img/cd-placeholders/shikoku-metan.png' | relative_url }}" alt="四国めたん">
              </div>
              <figcaption>四国めたん</figcaption>
            </figure>
          </li>
          <li>
            <figure>
              <div class="cd-placeholder-portrait cd-placeholder-portrait--sora">
                <img src="{{ '/assets/img/cd-placeholders/kyushu-sora.png' | relative_url }}" alt="九州そら">
              </div>
              <figcaption>九州そら</figcaption>
            </figure>
          </li>
        </ul>
      </div>
    {% endif %}

  </section>

{% if cd_count > 0 %}

<dialog class="cd-scan-dialog" id="cd-scan-dialog" aria-labelledby="cd-scan-title"
  data-gallery-key="{{ site.data.cd_gallery.viewer_key | escape }}">
<header class="cd-scan-header">
<h2 id="cd-scan-title"></h2>
<div class="cd-scan-header-actions">
<button type="button" class="cd-scan-back" data-i18n="cd.scanOverview" hidden>All scans</button>
<form method="dialog"><button type="submit" data-i18n="cd.closeScans" autofocus>Close</button></form>
</div>
</header>
<section class="cd-scan-viewer" hidden>
<div class="cd-scan-frame">
<canvas class="cd-scan-image" width="1" height="1" role="img"></canvas>
<canvas class="cd-scan-lens" width="1" height="1" aria-hidden="true"></canvas>
</div>
<div class="cd-scan-toolbar">
<button type="button" class="cd-scan-prev">
<span aria-hidden="true">←</span><span class="sr-only" data-i18n="cd.scanPrevious">Previous scan</span>
</button>
<p class="cd-scan-position" aria-live="polite"></p>
<button type="button" class="cd-scan-next">
<span aria-hidden="true">→</span><span class="sr-only" data-i18n="cd.scanNext">Next scan</span>
</button>
<button type="button" class="cd-scan-zoom" aria-pressed="false">
<span class="cd-scan-zoom-icon" aria-hidden="true"></span><span class="sr-only" data-i18n="cd.scanZoom">Zoom</span>
</button>
</div>
</section>
<ul class="cd-scan-thumbnails" aria-label="All scans"></ul>
<p class="cd-scan-status" role="status" hidden></p>
</dialog>
{% endif %}

</main>

<script src="{{ '/assets/js/wenyu-site.js' | relative_url | bust_file_cache }}" defer></script>
