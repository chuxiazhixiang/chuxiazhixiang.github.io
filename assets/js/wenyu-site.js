(() => {
  const languageStorageKey = "wenyu-language";
  const scriptUrl = new URL(document.currentScript?.src ?? `${window.location.origin}/assets/js/wenyu-site.js`);
  const siteRootUrl = new URL("../../", scriptUrl);
  const zundaPatternUrl = new URL("../img/zunda-pattern.png", scriptUrl).href;
  const zundamonPatternUrl = new URL("../img/zundamon-pattern.png", scriptUrl).href;
  const faviconUrl = new URL("../img/zundamon-favicon.png", scriptUrl).href;
  const appleTouchIconUrl = new URL("../img/zundamon-apple-touch.png", scriptUrl).href;
  const easterEggSide = Math.random() < 0.5 ? "left" : "right";
  const easterEggPositionRandom = Math.random();
  const pageByPath = {
    "/": "home",
    "/publications/": "publications",
    "/a7f3c91e/": "cd",
    "/cv/": "cv",
  };
  const navKeyByPath = {
    "/": "nav.home",
    "/publications/": "nav.publications",
    "/a7f3c91e/": "nav.cd",
    "/cv/": "nav.cv",
  };
  const translations = {
    zh: {
      "nav.home": "首页",
      "nav.publications": "论文",
      "nav.cd": "CD 收藏",
      "nav.cv": "简历",
      "home.bioAcademic": "我是浙江大学控制科学与工程学院的博士生，师从王越教授，研究方向为视觉-语言-动作模型（VLA）。",
      "home.bioPersonal": "我喜欢玩游戏、看动漫和听音乐。俊达萌是我最喜欢的角色诺达！なみぐる、海茶、Kikuo则是我最喜欢的P主。",
      "home.publicationsTitle": "代表论文",
      "home.publicationsLink": "全部论文",
      "home.publicationsEmpty": "论文列表待更新。",
      "publications.emptyTitle": "论文列表待更新",
      "publications.emptyBody": "内容将在后续补充。",
      "cv.emptyTitle": "简历待更新",
      "cv.emptyBody": "内容将在后续补充。",
      "cd.title": "我的CD收藏",
      "cd.displayNotice": "本页仅作个人收藏展示，图片版权归各自权利人所有。",
      "cd.placeholderNote": "角色头像仅作版式占位，尚未录入真实收藏。",
      "cd.sortBy": "排序",
      "cd.sortYear": "年份",
      "cd.sortArtist": "Artist",
      "cd.sortAlbum": "专辑名",
      "cd.sortUpdated": "更新时间",
      "cd.sortAscending": "正序",
      "cd.sortDescending": "倒序",
      "cd.viewAll": "查看全部",
      "cd.showLess": "收起",
      "cd.openScans": "扫描件",
      "cd.closeScans": "关闭",
      "cd.scanPrevious": "上一张扫描图",
      "cd.scanNext": "下一张扫描图",
      "cd.scanZoom": "放大",
      "cd.scanOverview": "全部扫描件",
      "cd.redaction.signature": "签名已打码",
      "cd.redaction.qr": "二维码已打码",
      "cd.redaction.puzzle": "谜题已打码",
      "cd.scanLoading": "正在载入扫描图…",
      "cd.scanLoadFailed": "扫描图暂时无法载入，请重新打开或切换图片。",
      "cd.scanUnavailable": "请通过 HTTPS 或本地预览打开扫描图集。",
      languageLabel: "语言",
      footer: "© 2026 Wenyu Meng",
      footerCreditPrefix: "角色素材：",
      footerCreditLink: "東北ずん子・ずんだもんプロジェクト官方素材（依据使用规范）",
      easterEggLabel: "一枚方向不太一样的俊达饼",
      pages: {
        home: {
          documentTitle: "孟文瑜 Wenyu Meng",
          heading: "孟文瑜 Wenyu Meng",
          description: "浙江大学控制科学与工程学院，中国",
        },
        publications: {
          documentTitle: "论文 | 孟文瑜 Wenyu Meng",
          heading: "论文",
          description: "研究论文与学术成果",
        },
        cv: {
          documentTitle: "简历 | 孟文瑜 Wenyu Meng",
          heading: "简历",
          description: "个人简历",
        },
        cd: {
          documentTitle: "我的CD收藏 | 初夏之香",
        },
      },
    },
    en: {
      "nav.home": "Home",
      "nav.publications": "Publications",
      "nav.cd": "CD Collection",
      "nav.cv": "CV",
      "home.bioAcademic":
        "I am a Ph.D. student in the College of Control Science and Engineering at Zhejiang University, advised by Prof. Yue Wang. My research focuses on vision-language-action (VLA) models.",
      "home.bioPersonal":
        "In my spare time, I enjoy gaming, watching anime, and listening to music. Zundamon is my favorite character noda! My favorite Vocaloid producers include namigroove, umicha, and Kikuo.",
      "home.publicationsTitle": "Selected publications",
      "home.publicationsLink": "All publications",
      "home.publicationsEmpty": "Publication list forthcoming.",
      "publications.emptyTitle": "Publication list forthcoming",
      "publications.emptyBody": "Research publications will be added here.",
      "cv.emptyTitle": "Curriculum vitae forthcoming",
      "cv.emptyBody": "The full CV will be added here.",
      "cd.title": "My CD Collection",
      "cd.displayNotice": "For personal display only. Image rights remain with their owners.",
      "cd.placeholderNote": "Character portraits are layout placeholders; no collection entries have been added yet.",
      "cd.sortBy": "Sort by",
      "cd.sortYear": "Year",
      "cd.sortArtist": "Artist",
      "cd.sortAlbum": "Album",
      "cd.sortUpdated": "Recently updated",
      "cd.sortAscending": "ascending",
      "cd.sortDescending": "descending",
      "cd.viewAll": "View all",
      "cd.showLess": "Show less",
      "cd.openScans": "Scans",
      "cd.closeScans": "Close",
      "cd.scanPrevious": "Previous scan",
      "cd.scanNext": "Next scan",
      "cd.scanZoom": "Zoom",
      "cd.scanOverview": "All scans",
      "cd.redaction.signature": "Signature masked",
      "cd.redaction.qr": "QR code masked",
      "cd.redaction.puzzle": "Puzzle masked",
      "cd.scanLoading": "Loading scan…",
      "cd.scanLoadFailed": "Could not load this scan. Reopen it or move to another image.",
      "cd.scanUnavailable": "Open the gallery over HTTPS or in the local preview.",
      languageLabel: "Language",
      footer: "© 2026 Wenyu Meng",
      footerCreditPrefix: "Character artwork: ",
      footerCreditLink: "official Tohoku Zunko / Zundamon Project assets (used under the guidelines)",
      easterEggLabel: "A zunda mochi facing the wrong way",
      pages: {
        home: {
          documentTitle: "Wenyu Meng",
          heading: "Wenyu Meng",
          description: "College of Control Science and Engineering, Zhejiang University, China",
        },
        publications: {
          documentTitle: "Publications | Wenyu Meng",
          heading: "Publications",
          description: "Research publications and academic work",
        },
        cv: {
          documentTitle: "CV | Wenyu Meng",
          heading: "CV",
          description: "Curriculum vitae",
        },
        cd: {
          documentTitle: "My CD Collection | chuxiazhixiang",
        },
      },
    },
  };
  let refreshSortControl = () => {};

  const normalizePath = (value) => {
    const path = new URL(value, window.location.origin).pathname;
    return path === "/" ? path : `${path.replace(/\/$/, "")}/`;
  };

  const createLanguageSwitch = () => {
    const navList = document.querySelector(".navbar-menu-list");
    if (!navList || navList.querySelector("[data-language-switch]")) return;

    const item = document.createElement("li");
    item.className = "language-switch-container";
    item.dataset.languageSwitch = "";
    item.innerHTML = `
      <div class="language-switch" role="group">
        <button type="button" data-language="zh" aria-label="切换到中文">中</button>
        <button type="button" data-language="en" aria-label="Switch to English">EN</button>
      </div>
    `;

    navList.insertBefore(item, navList.querySelector(".toggle-container"));
  };

  const applySiteIcons = () => {
    let favicon = document.querySelector('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.append(favicon);
    }
    favicon.href = faviconUrl;

    let appleTouchIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (!appleTouchIcon) {
      appleTouchIcon = document.createElement("link");
      appleTouchIcon.rel = "apple-touch-icon";
      document.head.append(appleTouchIcon);
    }
    appleTouchIcon.href = appleTouchIconUrl;
  };

  const renderZundaPattern = (pattern, side) => {
    pattern.replaceChildren();
    if (window.innerWidth <= 1120) return;

    const gutterWidth = Math.max(0, (window.innerWidth - 1010) / 2);
    const primaryBasis = { x: 48.5, y: 28 };
    const secondaryBasis = { x: -24, y: 42 };
    const overscan = 22;
    const latticeLimit = Math.ceil((window.innerHeight + gutterWidth + overscan * 4) / 24);
    let cells = [];

    for (let primary = -latticeLimit; primary <= latticeLimit; primary += 1) {
      for (let secondary = -latticeLimit; secondary <= latticeLimit; secondary += 1) {
        const x = gutterWidth / 2 + primary * primaryBasis.x + secondary * secondaryBasis.x;
        const y = 24 + primary * primaryBasis.y + secondary * secondaryBasis.y;
        if (x < -overscan || x > gutterWidth + overscan || y < -overscan || y > window.innerHeight + overscan) {
          continue;
        }

        const type = Math.abs(primary + secondary) % 2 === 0 ? "mochi" : "fairy";
        const tone = ["fresh", "soft", "sage"][(((primary * 2 + secondary) % 3) + 3) % 3];
        cells.push({ x, y, type, tone, primary, secondary });
      }
    }

    const mochiCount = cells.filter((cell) => cell.type === "mochi").length;
    const fairyCount = cells.length - mochiCount;
    if (mochiCount !== fairyCount) {
      const excessType = mochiCount > fairyCount ? "mochi" : "fairy";
      const excessCount = Math.abs(mochiCount - fairyCount);
      const centerX = gutterWidth / 2;
      const centerY = window.innerHeight / 2;
      const cellsToRemove = new Set(
        cells
          .filter((cell) => cell.type === excessType)
          .sort((first, second) => (second.x - centerX) ** 2 + (second.y - centerY) ** 2 - ((first.x - centerX) ** 2 + (first.y - centerY) ** 2))
          .slice(0, excessCount)
      );
      cells = cells.filter((cell) => !cellsToRemove.has(cell));
    }

    let easterEggCell = null;
    if (side === easterEggSide && pageByPath[normalizePath(window.location.pathname)] !== "cd") {
      const horizontalMargin = 20;
      const topMargin = window.innerHeight * 0.18;
      const bottomMargin = window.innerHeight * 0.82;
      const eligibleCells = cells.filter(
        (cell) =>
          cell.type === "mochi" &&
          cell.x >= horizontalMargin &&
          cell.x <= gutterWidth - horizontalMargin &&
          cell.y >= topMargin &&
          cell.y <= bottomMargin
      );
      easterEggCell = eligibleCells[Math.floor(easterEggPositionRandom * eligibleCells.length)] ?? null;
    }

    cells.forEach((cell) => {
      const isEasterEgg = cell === easterEggCell;
      const item = document.createElement(isEasterEgg ? "a" : "span");
      item.className = `zunda-pattern-item zunda-pattern-item--${cell.type} zunda-pattern-item--${cell.tone}`;
      item.style.left = `${cell.x}px`;
      item.style.top = `${cell.y}px`;
      item.dataset.patternPrimary = cell.primary;
      item.dataset.patternSecondary = cell.secondary;

      if (isEasterEgg) {
        item.classList.add("zunda-easter-egg");
        item.href = new URL("a7f3c91e/", siteRootUrl).href;
        item.dataset.zundaEasterEgg = "";
        item.setAttribute("aria-label", translations[getSavedLanguage()].easterEggLabel);
      } else {
        item.setAttribute("aria-hidden", "true");
      }

      const image = document.createElement("img");
      image.src = cell.type === "mochi" ? zundaPatternUrl : zundamonPatternUrl;
      image.alt = "";
      item.append(image);
      pattern.append(item);
    });
  };

  const createZundaDetails = () => {
    if (!document.querySelector(".zunda-gutter-pattern")) {
      ["left", "right"].forEach((side) => {
        const pattern = document.createElement("div");
        pattern.className = `zunda-gutter-pattern zunda-gutter-pattern--${side}`;
        pattern.dataset.patternSide = side;
        document.body.append(pattern);
        renderZundaPattern(pattern, side);
      });
    }

    const footer = document.querySelector("footer .container");
    if (!footer || footer.dataset.wenyuFooter === "") return;

    const mainCopy = document.createElement("span");
    mainCopy.className = "wenyu-footer-copy";

    const credit = document.createElement("span");
    credit.className = "wenyu-footer-credit";
    const creditPrefix = document.createElement("span");
    creditPrefix.dataset.footerCreditPrefix = "";
    const creditLink = document.createElement("a");
    creditLink.dataset.footerCreditLink = "";
    creditLink.href = "https://zunko.jp/guideline.html";
    creditLink.target = "_blank";
    creditLink.rel = "noopener noreferrer";
    credit.append(creditPrefix, creditLink);

    footer.replaceChildren(mainCopy, credit);
    footer.dataset.wenyuFooter = "";
  };

  const getSavedLanguage = () => {
    try {
      return localStorage.getItem(languageStorageKey) === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  };

  const saveLanguage = (language) => {
    try {
      localStorage.setItem(languageStorageKey, language);
    } catch {
      // The language still changes for the current page when storage is unavailable.
    }
  };

  const applyLanguage = (language) => {
    const copy = translations[language];
    const pageKey = pageByPath[normalizePath(window.location.pathname)] ?? "home";
    const pageCopy = copy.pages[pageKey];

    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = pageCopy.documentTitle;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (key === "cd.count") {
        const count = Number(element.dataset.i18nCount ?? 0);
        element.textContent = language === "zh" ? `${count} 张CD` : `${count} ${count === 1 ? "CD" : "CDs"}`;
        return;
      }
      if (copy[key]) element.textContent = copy[key];
    });

    document.querySelectorAll(".navbar-menu-list .nav-link").forEach((link) => {
      const key = navKeyByPath[normalizePath(link.href)];
      if (!key) return;
      const currentLabel = link.querySelector(".sr-only");
      link.firstChild.textContent = copy[key];
      if (currentLabel) link.append(` `, currentLabel);
    });

    const brand = document.querySelector(".navbar-brand");
    if (brand) {
      brand.textContent =
        pageKey === "cd" ? (language === "zh" ? "初夏之香" : "chuxiazhixiang") : language === "zh" ? "孟文瑜 Wenyu Meng" : "Wenyu Meng";
    }

    const heading = document.querySelector(".post-title");
    const description = document.querySelector(".post-header .desc, .post-header .post-description");
    if (heading && pageCopy.heading) heading.textContent = pageCopy.heading;
    if (description && pageCopy.description) description.textContent = pageCopy.description;

    const footerCopy = document.querySelector(".wenyu-footer-copy");
    const footerCreditPrefix = document.querySelector("[data-footer-credit-prefix]");
    const footerCreditLink = document.querySelector("[data-footer-credit-link]");
    const easterEgg = document.querySelector("[data-zunda-easter-egg]");
    if (footerCopy) footerCopy.textContent = copy.footer;
    if (footerCreditPrefix) footerCreditPrefix.textContent = copy.footerCreditPrefix;
    if (footerCreditLink) footerCreditLink.textContent = copy.footerCreditLink;
    if (easterEgg) easterEgg.setAttribute("aria-label", copy.easterEggLabel);

    const switchGroup = document.querySelector(".language-switch");
    if (switchGroup) switchGroup.setAttribute("aria-label", copy.languageLabel);
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    refreshSortControl();
  };

  applySiteIcons();
  createLanguageSwitch();
  createZundaDetails();
  let currentLanguage = getSavedLanguage();
  applyLanguage(currentLanguage);

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.language;
      if (language === currentLanguage) return;
      currentLanguage = language;
      saveLanguage(language);
      applyLanguage(language);
    });
  });

  const viewAllButton = document.querySelector("[data-cd-view-all]");
  const collectionGrid = document.querySelector("#cd-collection-grid");
  const collectionItems = [...document.querySelectorAll("[data-cd-item]")];
  const scanDialog = document.querySelector("#cd-scan-dialog");
  if (scanDialog && collectionGrid) {
    const scanTitle = scanDialog.querySelector("#cd-scan-title");
    const overview = scanDialog.querySelector(".cd-scan-back");
    const thumbnails = scanDialog.querySelector(".cd-scan-thumbnails");
    const viewer = scanDialog.querySelector(".cd-scan-viewer");
    const canvas = viewer.querySelector(".cd-scan-image");
    const context = canvas.getContext("2d");
    const lens = viewer.querySelector(".cd-scan-lens");
    const lensContext = lens.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const position = viewer.querySelector(".cd-scan-position");
    const previous = viewer.querySelector(".cd-scan-prev");
    const next = viewer.querySelector(".cd-scan-next");
    const zoom = viewer.querySelector(".cd-scan-zoom");
    const status = scanDialog.querySelector(".cd-scan-status");
    const chineseScanParts = {
      Front: "封面",
      "Signed cover": "签名封面",
      "Inside cover": "封面内侧",
      Booklet: "小册子",
      Disc: "盘面",
      Back: "封底",
      "Inside tray": "托盘内页",
      Obi: "侧标",
      "Inside obi": "侧标内侧",
      Sticker: "贴纸",
      Bookmark: "书签",
      "Back of bookmark": "书签背面",
    };
    let galleryKey;
    let scans = [];
    let index = 0;
    let maxWidth = 1;
    let maxHeight = 1;
    let bitmap;
    let activeImageRequest;
    let thumbnailRequest;
    let artworkBounds;
    let lensTarget;
    let lensPosition;
    let lensFrame;
    let lastLensTime;
    let zoomEnabled = false;

    const scanCaption = (scan) => {
      const part = currentLanguage === "zh" ? (chineseScanParts[scan.part] ?? scan.part) : scan.part;
      return scan.page ? `${part} ${scan.page}` : part;
    };

    const scanRedaction = (scan) => translations[currentLanguage][`cd.redaction.${scan.redaction}`] ?? "";

    const displayStatus = (messageKey) => {
      status.hidden = !messageKey;
      status.textContent = messageKey ? translations[currentLanguage][messageKey] : "";
    };

    const hideLens = () => {
      if (lensFrame) cancelAnimationFrame(lensFrame);
      lensFrame = undefined;
      lensTarget = undefined;
      lensPosition = undefined;
      lastLensTime = undefined;
      lens.style.opacity = "0";
    };

    const redrawScan = () => {
      if (!context || viewer.hidden) return;
      const { width, height } = canvas.getBoundingClientRect();
      if (width < 1 || height < 1) return;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * density);
      const pixelHeight = Math.round(height * density);
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      context.setTransform(density, 0, 0, density, 0, 0);
      context.clearRect(0, 0, width, height);
      artworkBounds = undefined;
      hideLens();
      if (!bitmap) return;

      const fit = Math.min(width / maxWidth, height / maxHeight, 1);
      const naturalWidth = bitmap.width * fit;
      const naturalHeight = bitmap.height * fit;
      const left = (width - naturalWidth) / 2;
      const top = (height - naturalHeight) / 2;
      artworkBounds = { left, top, right: left + naturalWidth, bottom: top + naturalHeight, fit };
      context.imageSmoothingQuality = "high";
      context.drawImage(bitmap, left, top, naturalWidth, naturalHeight);
    };

    const drawLens = (time) => {
      lensFrame = undefined;
      if (!bitmap || !artworkBounds || !lensTarget) return;
      const { left, top, right, bottom, fit } = artworkBounds;
      const elapsed = lastLensTime === undefined ? 16 : Math.min(time - lastLensTime, 64);
      const ease = reducedMotion.matches ? 1 : 1 - Math.exp(-elapsed / 28);
      lastLensTime = time;
      lensPosition ??= { ...lensTarget };
      lensPosition.x += (lensTarget.x - lensPosition.x) * ease;
      lensPosition.y += (lensTarget.y - lensPosition.y) * ease;
      const settled = Math.hypot(lensTarget.x - lensPosition.x, lensTarget.y - lensPosition.y) < 0.25;
      if (settled) lensPosition = { ...lensTarget };

      const { x, y } = lensPosition;
      const radius = lens.clientWidth / 2;
      const diameter = radius * 2;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      const pixels = Math.round(diameter * density);
      if (lens.width !== pixels || lens.height !== pixels) lens.width = lens.height = pixels;
      lensContext.setTransform(density, 0, 0, density, 0, 0);
      lensContext.clearRect(0, 0, diameter, diameter);
      lensContext.imageSmoothingQuality = "high";
      // The artwork coordinate under the pointer stays at the centre of the lens.
      const magnification = 2.5;
      lensContext.drawImage(
        bitmap,
        radius - (x - left) * magnification,
        radius - (y - top) * magnification,
        bitmap.width * fit * magnification,
        bitmap.height * fit * magnification
      );
      lens.style.transform = `translate3d(${x - radius}px, ${y - radius}px, 0)`;
      const outside = Math.hypot(Math.max(left - x, x - right, 0), Math.max(top - y, y - bottom, 0));
      lens.style.opacity = String(Math.max(0, 1 - outside / 24));
      if (!settled) lensFrame = requestAnimationFrame(drawLens);
    };

    const decodeBase64 = (encoded) => Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
    // The public viewer key makes these files inconvenient to save as images.
    // It is available to every visitor and does not enforce access control.
    const decodeScan = async (bytes) => {
      if (bytes.byteLength < 29) throw new Error("Invalid encrypted scan");
      galleryKey ??= crypto.subtle.importKey("raw", decodeBase64(scanDialog.dataset.galleryKey), "AES-GCM", false, ["decrypt"]);
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.subarray(0, 12) }, await galleryKey, bytes.subarray(12));
    };

    const readScan = async (url, signal) => {
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error("Scan missing");
      const bytes = await decodeScan(new Uint8Array(await response.arrayBuffer()));
      return createImageBitmap(new Blob([bytes], { type: "image/webp" }));
    };

    const loadThumbnail = async (scan, thumbnail, signal) => {
      try {
        const image = await readScan(scan.thumbnail, signal);
        if (!signal.aborted) {
          const ctx = thumbnail.getContext("2d");
          const fit = Math.min(thumbnail.width / image.width, thumbnail.height / image.height);
          const width = image.width * fit;
          const height = image.height * fit;
          ctx.drawImage(image, (thumbnail.width - width) / 2, (thumbnail.height - height) / 2, width, height);
          thumbnail.dataset.loaded = "";
        }
        image.close();
      } catch {
        // The labelled button still opens the full scan if its thumbnail fails.
      }
    };

    const fillThumbnails = () => {
      thumbnailRequest = new AbortController();
      const signal = thumbnailRequest.signal;
      const tiles = scans.map((scan, scanIndex) => {
        const tile = document.createElement("li");
        const button = document.createElement("button");
        const thumbnail = document.createElement("canvas");
        const caption = document.createElement("span");
        button.type = "button";
        button.className = "cd-scan-thumbnail";
        button.dataset.scanIndex = scanIndex;
        thumbnail.width = 400;
        thumbnail.height = 300;
        thumbnail.setAttribute("aria-hidden", "true");
        caption.className = "cd-scan-thumb-label";
        caption.textContent = scanCaption(scan);
        const redaction = scanRedaction(scan);
        if (redaction) {
          const note = document.createElement("small");
          note.className = "cd-scan-redaction";
          note.textContent = redaction;
          caption.append(note);
        }
        button.append(thumbnail, caption);
        tile.append(button);
        void loadThumbnail(scan, thumbnail, signal);
        return tile;
      });
      thumbnails.replaceChildren(...tiles);
      thumbnails.setAttribute("aria-label", translations[currentLanguage]["cd.scanOverview"]);
    };

    const setZoom = (enabled) => {
      zoomEnabled = enabled;
      hideLens();
      scanDialog.toggleAttribute("data-zoom", enabled);
      zoom.setAttribute("aria-pressed", String(enabled));
    };

    const loadScan = async (nextIndex) => {
      activeImageRequest?.abort();
      const request = new AbortController();
      activeImageRequest = request;
      bitmap?.close();
      bitmap = undefined;
      setZoom(false);
      zoom.disabled = true;
      viewer.hidden = false;
      overview.hidden = false;
      scanDialog.setAttribute("data-detail", "");
      index = (nextIndex + scans.length) % scans.length;
      thumbnails.querySelector("[aria-current]")?.removeAttribute("aria-current");
      const current = thumbnails.children[index].firstElementChild;
      current.setAttribute("aria-current", "true");
      current.scrollIntoView({ block: "nearest", inline: "nearest" });
      const scan = scans[index];
      const caption = [scanCaption(scan), scanRedaction(scan)].filter(Boolean).join(" · ");
      position.textContent = `${index + 1} / ${scans.length} · ${caption}`;
      canvas.setAttribute("aria-label", caption);
      previous.disabled = next.disabled = scans.length < 2;
      displayStatus("cd.scanLoading");
      redrawScan();

      try {
        const image = await readScan(scan.src, request.signal);
        if (request.signal.aborted) {
          image.close();
          return;
        }
        bitmap = image;
        zoom.disabled = false;
        displayStatus();
        redrawScan();
      } catch {
        if (!request.signal.aborted) displayStatus("cd.scanLoadFailed");
      }
    };

    const showOverview = () => {
      activeImageRequest?.abort();
      bitmap?.close();
      bitmap = undefined;
      canvas.width = canvas.height = 1;
      setZoom(false);
      viewer.hidden = true;
      overview.hidden = true;
      scanDialog.removeAttribute("data-detail");
      displayStatus();
      const current = thumbnails.children[index]?.firstElementChild;
      current?.removeAttribute("aria-current");
      current?.focus();
    };

    collectionGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-cd-open-scans]");
      if (!button) return;
      const item = button.closest("[data-cd-item]");
      scans = [...item.querySelector("[data-cd-scans]").content.querySelectorAll("[data-src]")].map((entry) => entry.dataset);
      if (!scans.length) return;
      index = 0;
      maxWidth = Math.max(1, ...scans.map((scan) => Number(scan.width) || 1));
      maxHeight = Math.max(1, ...scans.map((scan) => Number(scan.height) || 1));
      scanTitle.textContent = item.dataset.cdAlbum;
      zoom.title = translations[currentLanguage]["cd.scanZoom"];
      scanDialog.removeAttribute("data-detail");
      displayStatus();
      viewer.hidden = true;
      overview.hidden = true;
      scanDialog.showModal();
      if (!window.crypto?.subtle || !context || !lensContext || !scanDialog.dataset.galleryKey) {
        displayStatus("cd.scanUnavailable");
        return;
      }
      fillThumbnails();
    });

    thumbnails.addEventListener("click", (event) => {
      const button = event.target.closest("[data-scan-index]");
      if (button) void loadScan(Number(button.dataset.scanIndex));
    });
    const isBackdrop = (event) => {
      const { left, right, top, bottom } = scanDialog.getBoundingClientRect();
      return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom;
    };
    let pressedBackdrop = false;
    scanDialog.addEventListener("pointerdown", (event) => {
      pressedBackdrop = event.isPrimary && event.button === 0 && isBackdrop(event);
    });
    scanDialog.addEventListener("pointerup", (event) => {
      pressedBackdrop = pressedBackdrop && isBackdrop(event);
    });
    scanDialog.addEventListener("pointercancel", () => {
      pressedBackdrop = false;
    });
    scanDialog.addEventListener(
      "click",
      (event) => {
        // Touch hit testing can shift the click onto a nearby control.
        if (!pressedBackdrop || event.detail === 0) return;
        pressedBackdrop = false;
        event.preventDefault();
        event.stopPropagation();
        scanDialog.close();
      },
      true
    );
    overview.addEventListener("click", showOverview);
    previous.addEventListener("click", () => loadScan(index - 1));
    next.addEventListener("click", () => loadScan(index + 1));
    scanDialog.addEventListener("cancel", (event) => {
      if (viewer.hidden) return;
      event.preventDefault();
      showOverview();
    });
    scanDialog.addEventListener("keydown", (event) => {
      if (viewer.hidden || scans.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      void loadScan(index + (event.key === "ArrowLeft" ? -1 : 1));
    });
    const moveLens = (event) => {
      if (!bitmap || !zoomEnabled || !artworkBounds) return;
      if (event.pointerType !== "mouse" && !event.buttons) return;
      const bounds = canvas.getBoundingClientRect();
      lensTarget = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      if (!lensFrame) lensFrame = requestAnimationFrame(drawLens);
    };
    canvas.addEventListener("pointermove", moveLens);
    canvas.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse") moveLens(event);
    });
    canvas.addEventListener("pointerleave", hideLens);
    canvas.addEventListener("pointercancel", hideLens);
    canvas.addEventListener("pointerup", (event) => {
      if (event.pointerType !== "mouse") hideLens();
    });
    scanDialog.addEventListener("contextmenu", (event) => {
      if (event.target instanceof HTMLCanvasElement) event.preventDefault();
    });
    zoom.addEventListener("click", () => {
      setZoom(!zoomEnabled);
    });
    new ResizeObserver(redrawScan).observe(canvas);
    scanDialog.addEventListener("close", () => {
      setZoom(false);
      activeImageRequest?.abort();
      thumbnailRequest?.abort();
      thumbnails.replaceChildren();
      bitmap?.close();
      bitmap = undefined;
      canvas.width = 1;
      canvas.height = 1;
    });
  }
  const sortControl = document.querySelector("[data-cd-sort-control]");
  const sortOptionButtons = [...document.querySelectorAll("[data-cd-sort-option]")];
  const sortTranslationKeys = {
    album: "cd.sortAlbum",
    artist: "cd.sortArtist",
    updated: "cd.sortUpdated",
    year: "cd.sortYear",
  };
  const descendingByDefault = { album: false, artist: false, updated: true, year: true };
  let currentSort = "year";
  let sortDescending = descendingByDefault[currentSort];

  const updateCollectionVisibility = () => {
    const isExpanded = viewAllButton?.getAttribute("aria-expanded") === "true";
    collectionItems.forEach((item, index) => {
      item.hidden = !isExpanded && index >= 6;
    });
  };

  viewAllButton?.addEventListener("click", () => {
    const isExpanded = viewAllButton.getAttribute("aria-expanded") === "true";
    viewAllButton.setAttribute("aria-expanded", String(!isExpanded));
    updateCollectionVisibility();

    const label = viewAllButton.querySelector("[data-i18n]");
    if (label) {
      label.dataset.i18n = isExpanded ? "cd.viewAll" : "cd.showLess";
      label.textContent = translations[currentLanguage][label.dataset.i18n];
    }
  });

  const sortCollection = () => {
    collectionItems.sort((first, second) => {
      const yearDifference = Number(first.dataset.cdYear) - Number(second.dataset.cdYear);
      const artistDifference = first.dataset.cdArtist.localeCompare(second.dataset.cdArtist, undefined, {
        numeric: true,
        sensitivity: "base",
      });
      const albumDifference = first.dataset.cdAlbum.localeCompare(second.dataset.cdAlbum, undefined, {
        numeric: true,
        sensitivity: "base",
      });
      const updatedDifference = first.dataset.cdUpdated.localeCompare(second.dataset.cdUpdated);
      const originalOrder = Number(first.dataset.cdOrder) - Number(second.dataset.cdOrder);
      let primaryDifference = yearDifference;

      if (currentSort === "artist") primaryDifference = artistDifference;
      if (currentSort === "album") primaryDifference = albumDifference;
      if (currentSort === "updated") primaryDifference = updatedDifference;

      return (sortDescending ? -primaryDifference : primaryDifference) || albumDifference || artistDifference || originalOrder;
    });
    collectionItems.forEach((item) => collectionGrid?.append(item));
    updateCollectionVisibility();
  };

  refreshSortControl = () => {
    if (!sortControl) return;
    const copy = translations[currentLanguage];
    const sortKey = sortTranslationKeys[currentSort];
    const directionKey = sortDescending ? "cd.sortDescending" : "cd.sortAscending";
    sortControl.setAttribute("aria-label", copy["cd.sortBy"]);
    sortOptionButtons.forEach((button) => {
      const isCurrent = button.dataset.cdSortOption === currentSort;
      const buttonKey = sortTranslationKeys[button.dataset.cdSortOption];
      const icon = button.querySelector("i");
      button.setAttribute("aria-pressed", String(isCurrent));
      button.setAttribute("aria-label", isCurrent ? `${copy[buttonKey]}, ${copy[directionKey]}` : copy[buttonKey]);
      if (icon) icon.className = `fa-solid ${sortDescending ? "fa-arrow-down" : "fa-arrow-up"}`;
    });
  };

  sortOptionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextSort = button.dataset.cdSortOption;
      if (nextSort === currentSort) {
        sortDescending = !sortDescending;
      } else {
        currentSort = nextSort;
        sortDescending = descendingByDefault[currentSort];
      }
      sortCollection();
      refreshSortControl();
    });
  });

  refreshSortControl();

  let patternResizeFrame;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(patternResizeFrame);
    patternResizeFrame = requestAnimationFrame(() => {
      document.querySelectorAll(".zunda-gutter-pattern").forEach((pattern) => {
        renderZundaPattern(pattern, pattern.dataset.patternSide);
      });
    });
  });

  const stage = document.querySelector("[data-disc-stage]");
  const disc = document.querySelector("[data-disc]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const collectionCovers = [...document.querySelectorAll("[data-cd-cover-option]")];

  if (disc && collectionCovers.length > 0) {
    const selectedCover = collectionCovers[Math.floor(Math.random() * collectionCovers.length)];
    disc.src = selectedCover.dataset.coverSrc;
    disc.dataset.collectionCover = "";
  }

  if (!stage || !disc || reducedMotion.matches) return;

  let frame;
  const updateDisc = (event) => {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      disc.style.setProperty("--disc-rotate-x", `${-y * 40}deg`);
      disc.style.setProperty("--disc-rotate-y", `${x * 48}deg`);
      disc.style.setProperty("--disc-shift-x", `${x * 18}px`);
      disc.style.setProperty("--disc-shift-y", `${y * 18}px`);
      disc.style.setProperty("--disc-scale", "1.055");
      stage.style.setProperty("--disc-shadow-x", `${x * 16}px`);
      stage.style.setProperty("--disc-shadow-scale", `${1.08 - Math.abs(y) * 0.18}`);
    });
  };

  const resetDisc = () => {
    disc.style.removeProperty("--disc-rotate-x");
    disc.style.removeProperty("--disc-rotate-y");
    disc.style.removeProperty("--disc-shift-x");
    disc.style.removeProperty("--disc-shift-y");
    disc.style.removeProperty("--disc-scale");
    stage.style.removeProperty("--disc-shadow-x");
    stage.style.removeProperty("--disc-shadow-scale");
  };

  stage.addEventListener("pointermove", updateDisc);
  stage.addEventListener("pointerleave", resetDisc);
})();
