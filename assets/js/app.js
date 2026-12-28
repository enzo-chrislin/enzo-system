/* ==========================================================================
   SGC 新晶成國際企業有限公司 — Shared Layout & Interactive Logic
   ========================================================================== */

(function () {
  const DATA = window.SGC_DATA;
  if (!DATA) return;

  const LOGO_SVG = `
    <svg class="brand-logo-svg" viewBox="0 0 232 78" role="img" aria-label="SGC 新晶成國際企業有限公司">
      <g class="logo-mark" transform="translate(21, 5) skewX(-15)" fill="none" stroke-width="9.2" stroke-linecap="butt" stroke-linejoin="round">
        <path d="M 56 5 H 14 Q 5 5 5 12 Q 5 19 14 19 H 44 Q 53 19 53 26 Q 53 33 44 33 H 2" />
        <path d="M 126 5 H 82 Q 73 5 73 14 V 24 Q 73 33 82 33 H 117 Q 126 33 126 24 V 20 H 100" />
        <path d="M 194 5 H 152 Q 143 5 143 14 V 24 Q 143 33 152 33 H 194" />
      </g>
      <text class="logo-text" x="115" y="67" text-anchor="middle" font-family="'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" font-weight="800" font-size="17.2" letter-spacing="1.4">新晶成國際企業有限公司</text>
    </svg>
  `;

  const NAV_ITEMS = [
    { href: "index.html", key: "index", label: "首頁" },
    { href: "led-wall.html", key: "led-wall", label: "LED 電視牆" },
    { href: "products.html", key: "products", label: "產品系列" },
    { href: "cases.html", key: "cases", label: "工程實績" },
    { href: "about.html", key: "about", label: "關於我們" },
    { href: "contact.html", key: "contact", label: "聯絡我們" }
  ];

  function getCurrentPageKey() {
    const path = window.location.pathname.replace(/\/+$/, "");
    const seg = path.split("/").pop() || "index";
    const clean = seg.replace(/\.html$/i, "").toLowerCase();
    return clean === "" ? "index" : clean;
  }

  /* ------------------------------------------------------------------------
     Theme Initialization & Switcher
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("sgc_theme", theme);
    document.querySelectorAll("[data-theme-label]").forEach((el) => {
      el.textContent = theme === "light" ? "深色劇院模式" : "標準明亮模式";
    });
    document.querySelectorAll("[data-theme-icon]").forEach((el) => {
      el.innerHTML =
        theme === "light"
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
          : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    });
  }

  function initTheme() {
    const saved = localStorage.getItem("sgc_theme") || "dark";
    applyTheme(saved);
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-toggle-theme]");
      if (!btn) return;
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      applyTheme(isLight ? "dark" : "light");
    });
  }

  /* ------------------------------------------------------------------------
     Shared Header & Footer Injection
     ------------------------------------------------------------------------ */
  function renderLayout() {
    const activeKey = getCurrentPageKey();
    const headerHost = document.getElementById("site-header");
    const productMenu = DATA.productMenu || [];

    const desktopProductDropdown = `
      <li class="nav-item-dropdown">
        <a class="nav-link ${activeKey === "products" ? "active" : ""}" href="products.html" aria-haspopup="true">
          <span>產品系列</span>
          <svg class="nav-caret" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M4.2 6l3.8 4 3.8-4H4.2z"/>
          </svg>
        </a>
        <div class="dropdown-panel" role="menu" aria-label="產品系列分類">
          <ul class="dropdown-list">
            ${productMenu
              .map((cat) => {
                const hasKids = cat.children && cat.children.length > 0;
                return `
                  <li class="dropdown-item" role="none">
                    <a class="dropdown-link ${hasKids ? "" : "no-children"}" href="${cat.href}" role="menuitem" ${hasKids ? 'aria-haspopup="true"' : ""}>
                      <span>${cat.label}</span>
                      ${
                        hasKids
                          ? `<svg class="dropdown-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>`
                          : ""
                      }
                    </a>
                    ${
                      hasKids
                        ? `
                          <div class="submenu-panel" role="menu" aria-label="${cat.label}子分類">
                            <div class="submenu-title">${cat.label}</div>
                            <ul class="dropdown-list">
                              ${cat.children
                                .map(
                                  (child) =>
                                    `<li role="none"><a class="dropdown-link" href="${child.href}" role="menuitem"><span>${child.label}</span></a></li>`
                                )
                                .join("")}
                            </ul>
                          </div>
                        `
                        : ""
                    }
                  </li>
                `;
              })
              .join("")}
          </ul>
        </div>
      </li>
    `;

    if (headerHost) {
      headerHost.className = "site-header";
      headerHost.innerHTML = `
        <div class="container nav-inner">
          <a href="index.html" class="brand-link" aria-label="SGC 新晶成國際企業有限公司首頁">
            ${LOGO_SVG}
          </a>

          <nav aria-label="主導覽列">
            <ul class="nav-links">
              ${NAV_ITEMS.map((item) =>
                item.key === "products"
                  ? desktopProductDropdown
                  : `<li><a class="nav-link ${item.key === activeKey ? "active" : ""}" href="${item.href}">${item.label}</a></li>`
              ).join("")}
            </ul>
          </nav>

          <div class="nav-actions">
            <button type="button" class="theme-toggle" data-toggle-theme aria-label="切換顯示模式">
              <span data-theme-icon></span>
              <span data-theme-label>標準明亮模式</span>
            </button>
            <a href="contact.html" class="btn btn-primary btn-sm nav-cta-desktop">免費場勘諮詢</a>
            <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="開啟選單" aria-expanded="false">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
          </div>
        </div>
      `;

      const drawer = document.createElement("div");
      drawer.className = "mobile-drawer";
      drawer.id = "mobileDrawer";
      drawer.innerHTML = `
        ${NAV_ITEMS.map((item) => {
          if (item.key !== "products") {
            return `<a class="nav-link ${item.key === activeKey ? "active" : ""}" href="${item.href}">${item.label}<span>→</span></a>`;
          }
          return `
            <div>
              <button type="button" class="mobile-accordion-btn ${activeKey === "products" ? "active" : ""}" id="mobileProductToggle" aria-expanded="true">
                <span>產品系列</span>
                <span>▾</span>
              </button>
              <div class="mobile-sublist open" id="mobileProductSublist">
                ${productMenu
                  .map(
                    (cat) => `
                      <div class="mobile-cat-group">
                        <a class="mobile-cat-head" href="${cat.href}">
                          <span>${cat.label}</span>
                          ${cat.children && cat.children.length ? "<span>›</span>" : ""}
                        </a>
                        ${
                          cat.children && cat.children.length
                            ? `<div class="mobile-cat-children">${cat.children
                                .map((ch) => `<a class="mobile-cat-chip" href="${ch.href}">${ch.label}</a>`)
                                .join("")}</div>`
                            : ""
                        }
                      </div>
                    `
                  )
                  .join("")}
              </div>
            </div>
          `;
        }).join("")}
        <div style="margin-top: 16px; display: grid; gap: 10px;">
          <a href="contact.html" class="btn btn-primary">預約免費場勘與規劃</a>
          <a href="${DATA.company.phoneHref}" class="btn btn-secondary">致電 ${DATA.company.phone}</a>
        </div>
      `;
      document.body.appendChild(drawer);

      const menuBtn = document.getElementById("mobileMenuBtn");
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });

      const prodToggle = document.getElementById("mobileProductToggle");
      const prodSublist = document.getElementById("mobileProductSublist");
      if (prodToggle && prodSublist) {
        prodToggle.addEventListener("click", () => {
          const open = prodSublist.classList.toggle("open");
          prodToggle.setAttribute("aria-expanded", String(open));
        });
      }
    }

    const footerHost = document.getElementById("site-footer");
    if (footerHost) {
      footerHost.className = "site-footer";
      footerHost.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand-link" style="--logo-primary:#ffffff; --logo-sub:#e2e8f0;">
                ${LOGO_SVG}
              </a>
              <p>${DATA.company.mission}</p>
            </div>

            <div class="footer-col">
              <h4>網站導覽</h4>
              <ul class="footer-links">
                <li><a href="led-wall.html">LED 電視牆專區</a></li>
                <li><a href="products.html">完整產品系列</a></li>
                <li><a href="cases.html">工程實績案例</a></li>
                <li><a href="about.html">關於新晶成</a></li>
                <li><a href="contact.html">線上諮詢與地圖</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>核心解決方案</h4>
              <ul class="footer-links">
                <li><a href="products.html?cat=led">室內小間距 / 戶外 LED 電視牆</a></li>
                <li><a href="products.html?cat=audio">PA 音響、擴大機與家用劇院</a></li>
                <li><a href="products.html?cat=lighting">舞台電腦燈、雷射與特效</a></li>
                <li><a href="products.html?cat=conference">SGC 數位會議與電子桌牌</a></li>
                <li><a href="products.html?cat=cable">專業工程訊號線材</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>聯絡資訊</h4>
              <ul class="footer-links">
                <li>電話：<a href="${DATA.company.phoneHref}">${DATA.company.phone}</a></li>
                <li>傳真：${DATA.company.fax}</li>
                <li>信箱：<a href="mailto:${DATA.company.email}">${DATA.company.email}</a></li>
                <li>地址：${DATA.company.address}</li>
                <li><a href="${DATA.company.facebook}" target="_blank" rel="noopener noreferrer">Facebook 粉絲專頁 ↗</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${DATA.company.name} (SGC). All rights reserved.</span>
            <span>LED 電視牆 ｜ 舞台燈光音響規劃設計 ｜ 數位會議與廣播系統 ｜ CERWIN-VEGA · QSC · ONKYO</span>
          </div>
        </div>
      `;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (headerHost) {
          headerHost.classList.toggle("scrolled", window.scrollY > 18);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     Interactive LED Pitch Workbench (index.html & led-wall.html)
     ------------------------------------------------------------------------ */
  function initLedWorkbench() {
    const root = document.getElementById("ledWorkbench");
    if (!root) return;

    let activeSeriesKey = "fine";
    let activePitchIdx = 0;

    const tabs = root.querySelectorAll("[data-led-series]");
    const pillsHost = root.querySelector("#ledPitchPills");
    const imgEl = root.querySelector("#ledVisualImg");
    const badgeEl = root.querySelector("#ledSeriesBadge");
    const titleEl = root.querySelector("#ledSeriesTitle");
    const descEl = root.querySelector("#ledSeriesDesc");
    const hudCodeEl = root.querySelector("#ledHudCode");
    const hudDistEl = root.querySelector("#ledHudDist");
    const specSpacing = root.querySelector("#specSpacing");
    const specDistance = root.querySelector("#specDistance");
    const specBrightness = root.querySelector("#specBrightness");
    const specRefresh = root.querySelector("#specRefresh");
    const specUsage = root.querySelector("#specUsage");
    const venuesEl = root.querySelector("#ledVenues");
    const ctaBtn = root.querySelector("#ledInquiryBtn");

    function render() {
      const series = DATA.ledSeries[activeSeriesKey];
      const pitch = series.pitches[activePitchIdx] || series.pitches[0];

      tabs.forEach((t) => {
        t.classList.toggle("active", t.dataset.ledSeries === activeSeriesKey);
      });

      if (imgEl) imgEl.src = series.image;
      if (badgeEl) badgeEl.textContent = series.badge;
      if (titleEl) titleEl.textContent = series.title;
      if (descEl) descEl.textContent = series.description;
      if (hudCodeEl) hudCodeEl.textContent = `點間距 ${pitch.code} (${pitch.spacing})`;
      if (hudDistEl) hudDistEl.textContent = `最佳觀距 ${pitch.distance}`;

      if (pillsHost) {
        pillsHost.innerHTML = series.pitches
          .map(
            (p, idx) =>
              `<button type="button" class="pitch-pill ${idx === activePitchIdx ? "active" : ""}" data-pitch-idx="${idx}">${p.code}</button>`
          )
          .join("");
      }

      if (specSpacing) specSpacing.textContent = `${pitch.code}（燈珠間距 ${pitch.spacing}）`;
      if (specDistance) specDistance.textContent = pitch.distance;
      if (specBrightness) specBrightness.textContent = pitch.brightness;
      if (specRefresh) specRefresh.textContent = pitch.refresh;
      if (specUsage) specUsage.textContent = pitch.usage;

      if (venuesEl) {
        venuesEl.innerHTML = series.venues.map((v) => `<span class="venue-tag">${v}</span>`).join("");
      }

      if (ctaBtn) {
        ctaBtn.href = `contact.html?topic=${encodeURIComponent("LED 電視牆規劃")}&model=${encodeURIComponent(
          `${series.title} ${pitch.code}`
        )}`;
      }
    }

    tabs.forEach((t) => {
      t.addEventListener("click", () => {
        activeSeriesKey = t.dataset.ledSeries;
        activePitchIdx = 0;
        render();
      });
    });

    if (pillsHost) {
      pillsHost.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-pitch-idx]");
        if (!pill) return;
        activePitchIdx = Number(pill.dataset.pitchIdx);
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     LED Pitch Calculator (led-wall.html)
     ------------------------------------------------------------------------ */
  function initLedCalculator() {
    const envEl = document.getElementById("calcEnv");
    const distEl = document.getElementById("calcDist");
    const distValEl = document.getElementById("calcDistVal");
    const widthEl = document.getElementById("calcWidth");
    const heightEl = document.getElementById("calcHeight");
    const pitchOut = document.getElementById("calcPitchOut");
    const seriesOut = document.getElementById("calcSeriesOut");
    const resOut = document.getElementById("calcResOut");
    const noteOut = document.getElementById("calcNoteOut");
    const quoteBtn = document.getElementById("calcQuoteBtn");

    if (!envEl || !distEl) return;

    function update() {
      const env = envEl.value;
      const dist = Number(distEl.value);
      const w = Math.max(1, Number(widthEl.value) || 4);
      const h = Math.max(1, Number(heightEl.value) || 2.25);
      if (distValEl) distValEl.textContent = `${dist.toFixed(1)} 公尺`;

      let pitch = "P2.5";
      let mm = 2.5;
      let seriesName = "室內全彩 LED 電視牆";
      let note = "平衡預算與細膩度的黃金規格，適合禮堂、會議室與商場。";

      if (env === "indoor") {
        if (dist <= 2.0) {
          pitch = "P1.2";
          mm = 1.2;
          seriesName = "室內小間距 LED 電視牆";
          note = "極致近距離無顆粒感，適合指揮中心、董事會議室與精品展示牆。";
        } else if (dist <= 3.0) {
          pitch = "P1.5";
          mm = 1.5;
          seriesName = "室內小間距 LED 電視牆";
          note = "兼顧超高解析度與企業預算，適合企業接待大廳與簡報廳。";
        } else if (dist <= 4.0) {
          pitch = "P1.8";
          mm = 1.8;
          seriesName = "室內小間距 LED 電視牆";
          note = "近中距離高清表現，適合預售屋展示中心、展館與多功能室。";
        } else if (dist <= 5.5) {
          pitch = "P2";
          mm = 2.0;
          seriesName = "室內全彩 LED 電視牆";
          note = "大型會議廳與飯店宴會廳主力型號，色彩均勻飽和。";
        } else if (dist <= 8.0) {
          pitch = "P2.5";
          mm = 2.5;
          seriesName = "室內全彩 LED 電視牆";
          note = "學校禮堂、婚慶與商場舞台最受歡迎的高 CP 值型號。";
        } else if (dist <= 12.0) {
          pitch = "P3";
          mm = 3.0;
          seriesName = "室內全彩 LED 電視牆";
          note = "中大型活動空間與中庭看板首選，維護簡便耐用。";
        } else {
          pitch = "P4";
          mm = 4.0;
          seriesName = "室內全彩 LED 電視牆";
          note = "大型體育館與遠距舞台主背景牆的經濟高效方案。";
        }
      } else {
        seriesName = "戶外全彩 LED 電視牆";
        if (dist <= 4.0) {
          pitch = "P2.5";
          mm = 2.5;
          note = "戶外近距離高清防水看板，適合精品櫥窗與商街形象牆。";
        } else if (dist <= 6.0) {
          pitch = "P3";
          mm = 3.0;
          note = "高亮度戶外近中距看板，日照下依然鮮明銳利。";
        } else if (dist <= 9.0) {
          pitch = "P4";
          mm = 4.0;
          note = "廣場舞台、車站入口與商業外牆的穩定主力規格。";
        } else if (dist <= 13.0) {
          pitch = "P5";
          mm = 5.0;
          note = "兼具高亮度與耐候性，適合園區大門與競賽場館。";
        } else if (dist <= 18.0) {
          pitch = "P6";
          mm = 6.0;
          note = "大型廣場與交通樞紐戶外資訊牆的高效能選擇。";
        } else if (dist <= 25.0) {
          pitch = "P8";
          mm = 8.0;
          note = "遠距高亮度戶外大屏，適合體育場館與大型廣告牆。";
        } else {
          pitch = "P10";
          mm = 10.0;
          note = "超遠距離巨型建築外牆與地標看板專用規格。";
        }
      }

      const pxW = Math.round((w * 1000) / mm);
      const pxH = Math.round((h * 1000) / mm);
      const area = (w * h).toFixed(2);

      if (pitchOut) pitchOut.textContent = pitch;
      if (seriesOut) seriesOut.textContent = seriesName;
      if (resOut) resOut.textContent = `預估解析度約 ${pxW.toLocaleString()} × ${pxH.toLocaleString()} px（面積 ${area} m²）`;
      if (noteOut) noteOut.textContent = note;
      if (quoteBtn) {
        const modelStr = `${seriesName} ${pitch}（約 ${w}m × ${h}m，觀距 ${dist}m）`;
        quoteBtn.href = `contact.html?topic=${encodeURIComponent("LED 電視牆估價")}&model=${encodeURIComponent(modelStr)}`;
      }
    }

    [envEl, distEl, widthEl, heightEl].forEach((el) => {
      if (el) el.addEventListener("input", update);
    });
    update();
  }

  /* ------------------------------------------------------------------------
     Product Catalog Explorer (products.html)
     ------------------------------------------------------------------------ */
  function initProductCatalog() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const catBar = document.getElementById("productCatBar");
    const subBar = document.getElementById("productSubBar");
    const searchInput = document.getElementById("productSearch");
    const countEl = document.getElementById("productCount");

    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get("cat") || "all";
    let activeSub = params.get("sub") || "all";
    let keyword = "";

    function renderCats() {
      if (!catBar) return;
      catBar.innerHTML = DATA.categories
        .map(
          (c) =>
            `<button type="button" class="filter-pill ${c.id === activeCat ? "active" : ""}" data-cat="${c.id}">${c.label}</button>`
        )
        .join("");
    }

    function renderSubs() {
      if (!subBar) return;
      const pool = activeCat === "all" ? DATA.products : DATA.products.filter((p) => p.category === activeCat);
      const subs = Array.from(new Set(pool.map((p) => p.subcategory)));
      if (subs.length <= 1) {
        subBar.innerHTML = "";
        return;
      }
      subBar.innerHTML = [
        `<button type="button" class="subfilter-pill ${activeSub === "all" ? "active" : ""}" data-sub="all">全部子類 (${pool.length})</button>`,
        ...subs.map((s) => {
          const n = pool.filter((p) => p.subcategory === s).length;
          return `<button type="button" class="subfilter-pill ${activeSub === s ? "active" : ""}" data-sub="${s}">${s} (${n})</button>`;
        })
      ].join("");
    }

    function renderGrid() {
      const q = keyword.trim().toLowerCase();
      const filtered = DATA.products.filter((p) => {
        if (activeCat !== "all" && p.category !== activeCat) return false;
        if (activeSub !== "all" && p.subcategory !== activeSub) return false;
        if (q) {
          const hay = [p.name, p.brand, p.subcategory, p.summary, ...p.highlights, ...p.specs].join(" ").toLowerCase();
          return hay.includes(q);
        }
        return true;
      });

      if (countEl) {
        countEl.textContent = `顯示 ${filtered.length} / ${DATA.products.length} 項精選設備與系統`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="feature-card" style="grid-column: 1 / -1; text-align:center; padding: 48px 24px;">
            <h3>找不到符合「${keyword}」的產品</h3>
            <p style="margin: 10px 0 20px;">請嘗試其他型號關鍵字，或直接聯絡新晶成專員為您查找專屬設備規格。</p>
            <a href="contact.html" class="btn btn-primary btn-sm">聯絡專員查詢</a>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (p) => `
          <article class="product-card">
            <div class="product-top">
              <span class="product-cat-badge">${p.subcategory}</span>
              <span class="product-brand">${p.brand}</span>
            </div>
            <h3 class="product-name">${p.name}</h3>
            ${p.price ? `<div class="product-price">${p.price}</div>` : ""}
            <p class="product-summary">${p.summary}</p>
            <div class="product-highlights">
              ${p.highlights.map((h) => `<span class="card-tag">${h}</span>`).join("")}
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-open-product="${p.id}">詳細規格</button>
              <a href="contact.html?topic=${encodeURIComponent("產品報價諮詢")}&model=${encodeURIComponent(p.name)}" class="btn btn-primary btn-sm" style="flex:1;">立即詢價</a>
            </div>
          </article>
        `
        )
        .join("");
    }

    if (catBar) {
      catBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        activeCat = btn.dataset.cat;
        activeSub = "all";
        renderCats();
        renderSubs();
        renderGrid();
      });
    }

    if (subBar) {
      subBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-sub]");
        if (!btn) return;
        activeSub = btn.dataset.sub;
        renderSubs();
        renderGrid();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        keyword = e.target.value;
        renderGrid();
      });
    }

    // Spec Modal
    const modal = document.getElementById("specModal");
    if (modal) {
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-open-product]");
        if (!btn) return;
        const item = DATA.products.find((p) => p.id === btn.dataset.openProduct);
        if (!item) return;
        modal.querySelector("#modalBrand").textContent = `${item.brand} · ${item.subcategory}`;
        modal.querySelector("#modalTitle").textContent = item.name;
        modal.querySelector("#modalSummary").textContent = item.summary;
        modal.querySelector("#modalSpecs").innerHTML = item.specs.map((s) => `<li>${s}</li>`).join("");
        modal.querySelector("#modalInquiry").href = `contact.html?topic=${encodeURIComponent("產品報價諮詢")}&model=${encodeURIComponent(item.name)}`;
        modal.classList.add("open");
      });

      modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target.closest("[data-close-modal]")) {
          modal.classList.remove("open");
        }
      });
    }

    renderCats();
    renderSubs();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     Cases Gallery (cases.html & homepage preview)
     ------------------------------------------------------------------------ */
  function initCases() {
    const grid = document.getElementById("caseGrid");
    if (!grid) return;

    const filterBar = document.getElementById("caseFilterBar");
    let activeCat = "all";

    const filters = [
      { id: "all", label: `全部實績 (${DATA.cases.length})` },
      { id: "led", label: `LED 電視牆 (${DATA.cases.filter((c) => c.category === "led").length})` },
      { id: "conference", label: `會議系統案例 (${DATA.cases.filter((c) => c.category === "conference").length})` },
      { id: "av", label: `燈光音響施工 (${DATA.cases.filter((c) => c.category === "av").length})` }
    ];

    function renderFilters() {
      if (!filterBar) return;
      filterBar.innerHTML = filters
        .map(
          (f) =>
            `<button type="button" class="filter-pill ${f.id === activeCat ? "active" : ""}" data-case-cat="${f.id}">${f.label}</button>`
        )
        .join("");
    }

    function renderGrid() {
      const list = activeCat === "all" ? DATA.cases : DATA.cases.filter((c) => c.category === activeCat);
      grid.innerHTML = list
        .map(
          (c) => `
          <article class="case-card">
            <div class="case-media">
              <img src="${c.image}" alt="${c.title}" loading="lazy" />
              <span class="solution-badge">${c.categoryLabel}</span>
              <div class="case-media-meta">
                <span style="font-size:0.82rem; font-weight:700;">${c.location}</span>
                <span class="mono" style="font-size:0.8rem; opacity:0.85;">${c.year}</span>
              </div>
            </div>
            <div class="case-body">
              <h3>${c.title}</h3>
              <p>${c.summary}</p>
              <div class="card-tags">
                ${c.highlights.map((h) => `<span class="card-tag">${h}</span>`).join("")}
              </div>
              <a href="contact.html?topic=${encodeURIComponent("類似工程諮詢")}&model=${encodeURIComponent(c.title)}" class="card-link">規劃類似專案 <span>→</span></a>
            </div>
          </article>
        `
        )
        .join("");
    }

    if (filterBar) {
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-case-cat]");
        if (!btn) return;
        activeCat = btn.dataset.caseCat;
        renderFilters();
        renderGrid();
      });
    }

    renderFilters();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     Contact Form with URL Pre-fill & Static-Safe Handoff
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("inquiryForm");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const topicParam = params.get("topic");
    const modelParam = params.get("model");
    const topicSelect = form.querySelector("#inqTopic");
    const messageEl = form.querySelector("#inqMessage");

    if (topicParam && topicSelect) {
      const matched = Array.from(topicSelect.options).find((o) => o.value.includes(topicParam) || topicParam.includes(o.value));
      if (matched) topicSelect.value = matched.value;
    }
    if (modelParam && messageEl && !messageEl.value) {
      messageEl.value = `您好，我想諮詢「${modelParam}」的規劃配置與報價，場地位置與預計施作時間如下：\n`;
    }

    const statusBox = document.getElementById("formStatus");
    const mailtoLink = document.getElementById("formMailto");
    const copyBtn = document.getElementById("formCopyBtn");

    let latestSummary = "";

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#inqName").value.trim();
      const title = form.querySelector('input[name="salutation"]:checked')?.value || "先生";
      const phone = form.querySelector("#inqPhone").value.trim();
      const email = form.querySelector("#inqEmail").value.trim();
      const topic = topicSelect ? topicSelect.value : "LED 電視牆規劃";
      const msg = messageEl.value.trim();

      latestSummary = [
        `【新晶成國際企業有限公司｜網站線上諮詢單】`,
        `聯絡人：${name} ${title}`,
        `聯絡電話：${phone}`,
        `聯絡信箱：${email}`,
        `諮詢項目：${topic}`,
        `問題與場地說明：\n${msg}`
      ].join("\n");

      const subject = encodeURIComponent(`[官網諮詢] ${topic} - ${name}${title}`);
      const body = encodeURIComponent(latestSummary);

      if (mailtoLink) {
        mailtoLink.href = `mailto:${DATA.company.email}?subject=${subject}&body=${body}`;
      }
      if (statusBox) {
        statusBox.classList.add("show");
        statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!latestSummary) return;
        try {
          await navigator.clipboard.writeText(latestSummary);
          copyBtn.textContent = "已複製諮詢內容 ✓";
          setTimeout(() => (copyBtn.textContent = "複製諮詢摘要"), 2400);
        } catch {
          copyBtn.textContent = "請改點右側開啟郵件寄出";
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderLayout();
    initTheme();
    initReveal();
    initLedWorkbench();
    initLedCalculator();
    initProductCatalog();
    initCases();
    initContactForm();
  });
})();
