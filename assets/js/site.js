/* ==========================================================================
   Teacher Map v1.0 — Official Website Interactive Controller
   Pure Vanilla JS | Zero External Dependencies | RTL Accessible
   ========================================================================== */

(function () {
  'use strict';

  var THEME_STORAGE_KEY = 'teachermap_site_theme';
  var activeHeroScene = 'overview';

  var DEFAULT_RELEASE_META = {
    version: '1.0',
    webUrl: 'https://teacher-map.pages.dev',
    android: {
      fileName: 'TeacherMap_v1.0.apk',
      minOs: 'Android 8.0 - 15',
      sizeBytes: 10341746,
      sizeLabel: '9.86 MB',
      sha256: '9a4cbbd56f21920a202299de7c86516e59bc642d8e76063cb4c3810c3b9387fa',
      downloadUrl: 'downloads/TeacherMap_v1.0.apk'
    },
    windows: {
      fileName: 'TeacherMap_v1.0_x64.exe',
      minOs: 'Windows 7 SP1 - 11 (x64)',
      defenderClean: true,
      sizeBytes: 15526400,
      sizeLabel: '14.81 MB',
      sha256: '6233e6b8ca1667a3ba4a1ab5676369517cb7619ddb79bd7e068059e79b1ee7b5',
      downloadUrl: 'downloads/TeacherMap_v1.0_x64.exe'
    }
  };

  var HERO_SCENES = {
    overview: {
      title: 'Teacher Map 1.0 — Windows Manager',
      desktopLight: './assets/screens/manager_home_light.png',
      desktopDark: './assets/screens/manager_home_dark.png',
      desktopCaptionLight: 'لوحة المدير الرئيسية على ويندوز — الوضع الفاتح',
      desktopCaptionDark: 'لوحة المدير الرئيسية على ويندوز — الوضع الداكن',
      phoneLight: './assets/screens/driver_home_light.png',
      phoneDark: './assets/screens/driver_home_dark.png',
      phoneCaptionLight: 'شاشة المندوب اليومية على أندرويد — الوضع الفاتح',
      phoneCaptionDark: 'شاشة المندوب اليومية على أندرويد — الوضع الداكن'
    },
    maps: {
      title: 'Teacher Map 1.0 — Route Planner & Offline Maps',
      desktopLight: './assets/screens/manager_planning_light.png',
      desktopDark: './assets/screens/manager_planning_dark.png',
      desktopCaptionLight: 'تخطيط خطوط السير وتثبيت المحلات على خريطة السويداء — الوضع الفاتح',
      desktopCaptionDark: 'تخطيط خطوط السير وتثبيت المحلات على خريطة السويداء — الوضع الداكن',
      phoneLight: './assets/screens/driver_map_light.png',
      phoneDark: './assets/screens/driver_map_dark.png',
      phoneCaptionLight: 'خريطة السويداء المدمجة للمندوب دون إنترنت — الوضع الفاتح',
      phoneCaptionDark: 'خريطة السويداء المدمجة للمندوب دون إنترنت — الوضع الداكن'
    },
    finance: {
      title: 'Teacher Map 1.0 — Treasury & Fast POS',
      desktopLight: './assets/screens/manager_finance_light.png',
      desktopDark: './assets/screens/manager_finance_dark.png',
      desktopCaptionLight: 'خزينة الليرة السورية والدولار وتسويات الصناديق — الوضع الفاتح',
      desktopCaptionDark: 'خزينة الليرة السورية والدولار وتسويات الصناديق — الوضع الداكن',
      phoneLight: './assets/screens/driver_pos_light.png',
      phoneDark: './assets/screens/driver_pos_dark.png',
      phoneCaptionLight: 'شاشة الفوترة السريعة بلمسة واحدة — الوضع الفاتح',
      phoneCaptionDark: 'شاشة الفوترة السريعة بلمسة واحدة — الوضع الداكن'
    }
  };

  /* ------------------------------------------------------------------------
     1. Theme Controller (Light Alabaster Default + Dark Obsidian Toggle)
     ------------------------------------------------------------------------ */
  function readSavedTheme() {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch (err) {
      return 'light';
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (err) {
      // Ignore restricted storage cleanly
    }
  }

  function getActiveTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function setImageWithFallback(imgEl, zoomEl, primarySrc, fallbackSrc, caption) {
    if (!primarySrc) return;
    if (zoomEl) {
      zoomEl.setAttribute('data-lightbox-src', primarySrc);
      if (caption) zoomEl.setAttribute('data-lightbox-caption', caption);
    }
    if (!imgEl) return;

    imgEl.onerror = null;
    imgEl.onload = function () {
      imgEl.onerror = null;
    };
    if (fallbackSrc && fallbackSrc !== primarySrc) {
      imgEl.onerror = function () {
        imgEl.onerror = null;
        imgEl.setAttribute('src', fallbackSrc);
        if (zoomEl) {
          zoomEl.setAttribute('data-lightbox-src', fallbackSrc);
        }
      };
    }
    if (imgEl.getAttribute('src') !== primarySrc) {
      imgEl.setAttribute('src', primarySrc);
    }
    if (caption) imgEl.setAttribute('alt', caption);
  }

  function renderHeroScene(sceneKey, theme) {
    var key = HERO_SCENES[sceneKey] ? sceneKey : 'overview';
    activeHeroScene = key;
    var scene = HERO_SCENES[key];
    var isDark = (theme || getActiveTheme()) === 'dark';

    var desktopSrc = isDark ? scene.desktopDark : scene.desktopLight;
    var desktopCaption = isDark ? scene.desktopCaptionDark : scene.desktopCaptionLight;
    var phoneSrc = isDark ? scene.phoneDark : scene.phoneLight;
    var phoneCaption = isDark ? scene.phoneCaptionDark : scene.phoneCaptionLight;

    var desktopTitle = document.getElementById('hero-desktop-title');
    if (desktopTitle) desktopTitle.textContent = scene.title;

    var desktopImg = document.getElementById('hero-desktop-img');
    var desktopZoom = document.getElementById('hero-desktop-zoom');
    setImageWithFallback(desktopImg, desktopZoom, desktopSrc, scene.desktopLight, desktopCaption);

    var phoneImg = document.getElementById('hero-phone-img');
    var phoneZoom = document.getElementById('hero-phone-zoom');
    setImageWithFallback(phoneImg, phoneZoom, phoneSrc, scene.phoneLight, phoneCaption);

    document.querySelectorAll('[data-hero-scene]').forEach(function (pill) {
      var active = pill.getAttribute('data-hero-scene') === key;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', String(active));
    });
  }

  function applyVariantButton(group, btn, theme) {
    var targetImgId = group.getAttribute('data-variant-target');
    var targetZoomId = group.getAttribute('data-variant-zoom');
    var targetFrameId = group.getAttribute('data-variant-frame');
    var targetImg = targetImgId ? document.getElementById(targetImgId) : null;
    var targetZoom = targetZoomId ? document.getElementById(targetZoomId) : null;
    var targetFrame = targetFrameId ? document.getElementById(targetFrameId) : null;

    var activeTheme = theme || getActiveTheme();
    var newSrc = btn.getAttribute('data-variant-src');
    var fallbackSrc = btn.getAttribute('data-variant-light') || '';
    if (!newSrc) {
      newSrc = activeTheme === 'dark'
        ? btn.getAttribute('data-variant-dark')
        : btn.getAttribute('data-variant-light');
    }
    var newCaption = btn.getAttribute('data-variant-caption') || '';
    var frameType = btn.getAttribute('data-variant-frame-type');

    if (newSrc) {
      setImageWithFallback(targetImg, targetZoom, newSrc, fallbackSrc, newCaption);
    }
    if (targetFrame && frameType) {
      targetFrame.className = frameType === 'phone' ? 'showcase-phone-frame' : 'showcase-desktop-frame';
    }

    group.querySelectorAll('.variant-btn').forEach(function (b) {
      var active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  function syncShowcaseScreensToTheme(theme) {
    document.querySelectorAll('[data-theme-sync="screen"]').forEach(function (group) {
      var targetBtn = group.querySelector('[data-variant-mode="' + theme + '"]');
      if (targetBtn) {
        applyVariantButton(group, targetBtn, theme);
      }
    });

    document.querySelectorAll('[data-theme-sync="pair"]').forEach(function (group) {
      var activeBtn = group.querySelector('.variant-btn.is-active') || group.querySelector('.variant-btn');
      if (activeBtn) {
        applyVariantButton(group, activeBtn, theme);
      }
    });
  }

  function applyTheme(theme, options) {
    var normalized = theme === 'dark' ? 'dark' : 'light';
    var isDark = normalized === 'dark';
    var opts = options || {};

    document.documentElement.setAttribute('data-theme', normalized);

    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#090D16' : '#F7F8F6');
    }

    var nextShortLabel = isDark ? 'الوضع الفاتح' : 'الوضع الداكن';
    var nextLongLabel = isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن';

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', nextLongLabel);
    });

    document.querySelectorAll('[data-theme-label]').forEach(function (el) {
      el.textContent = nextShortLabel;
    });

    document.querySelectorAll('[data-theme-label-long]').forEach(function (el) {
      el.textContent = nextLongLabel;
    });

    if (opts.syncScreens) {
      renderHeroScene(activeHeroScene, normalized);
      syncShowcaseScreensToTheme(normalized);
    }

    if (opts.announce) {
      var liveRegion = document.getElementById('site-live-region');
      if (liveRegion) {
        liveRegion.textContent = isDark ? 'تم تفعيل الوضع الداكن.' : 'تم تفعيل الوضع الفاتح.';
      }
    }
  }

  function initTheme() {
    var initialTheme = readSavedTheme();
    applyTheme(initialTheme, { syncScreens: true, announce: false });

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = getActiveTheme() === 'dark' ? 'light' : 'dark';
        saveTheme(next);
        applyTheme(next, { syncScreens: true, announce: true });
      });
    });

    document.querySelectorAll('[data-hero-scene]').forEach(function (pill) {
      pill.addEventListener('click', function () {
        renderHeroScene(pill.getAttribute('data-hero-scene'), getActiveTheme());
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header & Accessible Mobile Drawer
     ------------------------------------------------------------------------ */
  function initHeader() {
    var header = document.getElementById('site-header');
    var toggleBtn = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('mobile-drawer-backdrop');
    var iconMenu = document.getElementById('nav-icon-menu');
    var iconClose = document.getElementById('nav-icon-close');

    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!toggleBtn || !drawer) return;

    function setDrawerOpen(isOpen, options) {
      var wasOpen = drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', isOpen);
      if (backdrop) backdrop.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
      if (iconMenu) iconMenu.style.display = isOpen ? 'none' : 'block';
      if (iconClose) iconClose.style.display = isOpen ? 'block' : 'none';

      if (isOpen && !wasOpen) {
        var firstFocusable = drawer.querySelector('a[href], button:not([disabled])');
        if (firstFocusable && typeof firstFocusable.focus === 'function') {
          firstFocusable.focus({ preventScroll: true });
        }
      } else if (!isOpen && wasOpen && options && options.restoreFocus) {
        if (typeof toggleBtn.focus === 'function') {
          toggleBtn.focus({ preventScroll: true });
        }
      }
    }

    toggleBtn.addEventListener('click', function () {
      setDrawerOpen(!drawer.classList.contains('is-open'), { restoreFocus: true });
    });

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setDrawerOpen(false, { restoreFocus: true });
      });
    }

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1023 && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('click', function (e) {
      if (!drawer.classList.contains('is-open')) return;
      if (header && header.contains(e.target)) return;
      setDrawerOpen(false);
    });

    var DRAWER_FOCUSABLE =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function getDrawerFocusables() {
      var list = [];
      if (toggleBtn && !toggleBtn.disabled && (toggleBtn.offsetParent !== null || toggleBtn.getClientRects().length > 0)) {
        list.push(toggleBtn);
      }
      var drawerNodes = Array.prototype.slice.call(drawer.querySelectorAll(DRAWER_FOCUSABLE));
      for (var i = 0; i < drawerNodes.length; i++) {
        var el = drawerNodes[i];
        if (el.offsetParent !== null || el.getClientRects().length > 0) {
          list.push(el);
        }
      }
      return list;
    }

    document.addEventListener('keydown', function (e) {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        setDrawerOpen(false, { restoreFocus: true });
        return;
      }
      if (e.key === 'Tab') {
        var focusables = getDrawerFocusables();
        if (!focusables.length) {
          e.preventDefault();
          return;
        }
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        var active = document.activeElement;
        var inTrap = active === toggleBtn || drawer.contains(active);
        if (e.shiftKey) {
          if (!inTrap || active === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (!inTrap || active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Accessible RTL Tablist (6-Tab Real Screenshot Gallery)
     ------------------------------------------------------------------------ */
  function initShowcaseTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"][data-showcase]'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"][data-showcase-panel]'));
    if (!tabs.length || !panels.length) return;

    function activateTab(tabId, focusTab) {
      tabs.forEach(function (tab) {
        var selected = tab.getAttribute('data-showcase') === tabId;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        if (selected && focusTab) tab.focus();
      });

      panels.forEach(function (panel) {
        var match = panel.getAttribute('data-showcase-panel') === tabId;
        panel.classList.toggle('is-active', match);
        if (match) {
          panel.removeAttribute('hidden');
          panel.querySelectorAll('img[loading="lazy"]').forEach(function (lazyImg) {
            lazyImg.setAttribute('loading', 'eager');
          });
        } else {
          panel.setAttribute('hidden', '');
        }
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute('data-showcase'), false);
      });

      tab.addEventListener('keydown', function (e) {
        var nextIndex = null;
        if (e.key === 'ArrowLeft') {
          nextIndex = (index + 1) % tabs.length;
        } else if (e.key === 'ArrowRight') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          nextIndex = 0;
        } else if (e.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          e.preventDefault();
          activateTab(tabs[nextIndex].getAttribute('data-showcase'), true);
        }
      });
    });

    document.querySelectorAll('[data-variant-group]').forEach(function (group) {
      group.querySelectorAll('.variant-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyVariantButton(group, btn, getActiveTheme());
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Accessible RTL Lightbox Modal
     ------------------------------------------------------------------------ */
  function initLightbox() {
    var modal = document.getElementById('lightbox');
    var img = document.getElementById('lightbox-img');
    var caption = document.getElementById('lightbox-caption');
    var closeBtn = document.getElementById('lightbox-close');

    if (!modal || !img || !closeBtn) return;

    var lastFocused = null;
    var FOCUSABLE =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function openLightbox(src, title, triggerEl) {
      if (!src) return;
      var text = title || 'معاينة مكبّرة';
      lastFocused = triggerEl || document.activeElement;
      img.removeAttribute('hidden');
      img.setAttribute('src', src);
      img.setAttribute('alt', text);
      if (caption) caption.textContent = text;

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      closeBtn.focus();
    }

    function closeLightbox() {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      img.setAttribute('hidden', '');
      img.removeAttribute('src');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-lightbox-src]');
      if (!trigger) return;
      e.preventDefault();
      openLightbox(
        trigger.getAttribute('data-lightbox-src'),
        trigger.getAttribute('data-lightbox-caption'),
        trigger
      );
    });

    closeBtn.addEventListener('click', closeLightbox);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (e.key === 'Tab') {
        var focusables = Array.prototype.slice.call(modal.querySelectorAll(FOCUSABLE));
        if (!focusables.length) {
          e.preventDefault();
          return;
        }
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !modal.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modal.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Executive FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
    if (!items.length) return;

    items.forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var wasOpen = item.classList.contains('is-open');

        items.forEach(function (other) {
          other.classList.remove('is-open');
          var otherBtn = other.querySelector('.faq-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Release Metadata Hydration (./downloads/release-meta.json) + Copy SHA
     ------------------------------------------------------------------------ */
  function normalizeRelativeUrl(rawUrl, fallbackFileName) {
    var candidate = typeof rawUrl === 'string' ? rawUrl.trim() : '';
    if (
      candidate &&
      !/^https?:\/\//i.test(candidate) &&
      candidate.indexOf('//') !== 0 &&
      candidate.indexOf('/') !== 0
    ) {
      return candidate.indexOf('./') === 0 ? candidate : './' + candidate;
    }
    return './downloads/' + fallbackFileName;
  }

  function formatBytes(bytes) {
    if (!bytes || typeof bytes !== 'number' || bytes <= 0) return '';
    if (bytes >= 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    }
    return Math.round(bytes / 1024) + ' KB';
  }

  function isRealSha256(val) {
    return typeof val === 'string' && /^[a-f0-9]{64}$/i.test(val.trim());
  }

  function truncateSha256(hash) {
    var clean = hash.trim();
    if (clean.length <= 28) return clean;
    return clean.slice(0, 12) + '...' + clean.slice(-12);
  }

  function fallbackCopyText(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('aria-hidden', 'true');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.width = '1px';
      ta.style.height = '1px';
      ta.style.opacity = '0.01';
      ta.style.fontSize = '16px';
      document.body.appendChild(ta);

      try {
        ta.focus({ preventScroll: true });
        ta.select();
        if (typeof ta.setSelectionRange === 'function') {
          ta.setSelectionRange(0, text.length);
        }
        var ok = Boolean(document.execCommand && document.execCommand('copy'));
        if (ok) resolve();
        else reject(new Error('copy failed'));
      } catch (err) {
        reject(err);
      } finally {
        if (ta.parentNode) ta.parentNode.removeChild(ta);
      }
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopyText(text);
      });
    }
    return fallbackCopyText(text);
  }

  function hydratePlatform(platformKey, rawData, fallbackData) {
    var data = Object.assign({}, fallbackData, rawData || {});
    var fileName = data.fileName || fallbackData.fileName;
    var downloadUrl = normalizeRelativeUrl(data.downloadUrl, fileName);
    var sizeText =
      data.sizeLabel && data.sizeLabel !== '...'
        ? data.sizeLabel
        : formatBytes(data.sizeBytes) || fallbackData.sizeLabel;

    document.querySelectorAll('[data-' + platformKey + '="fileName"]').forEach(function (el) {
      el.textContent = fileName;
    });

    document.querySelectorAll('[data-' + platformKey + '="minOs"]').forEach(function (el) {
      el.textContent = data.minOs || fallbackData.minOs;
    });

    document.querySelectorAll('[data-' + platformKey + '="sizeLabel"]').forEach(function (el) {
      el.textContent = sizeText;
    });

    document.querySelectorAll('[data-download-link="' + platformKey + '"]').forEach(function (link) {
      link.setAttribute('href', downloadUrl);
      link.setAttribute('download', fileName);
    });

    var shaValid = isRealSha256(data.sha256);
    var shaClean = shaValid ? data.sha256.trim().toLowerCase() : '';
    var shaDisplay = shaValid ? truncateSha256(shaClean) : '';

    document.querySelectorAll('[data-' + platformKey + '="sha256"]').forEach(function (el) {
      if (shaValid) {
        el.textContent = shaDisplay;
        el.classList.remove('is-expanded');
        el.setAttribute('title', shaClean);
      }
    });

    if (platformKey === 'windows' && data.defenderClean === false) {
      document.querySelectorAll('[data-windows="defenderTrust"]').forEach(function (el) {
        el.textContent = 'ملف محمول واحد بلا تثبيت · تحقّق من سلامة الملف عبر بصمة SHA-256 أدناه';
      });
    }

    document.querySelectorAll('[data-copy-sha="' + platformKey + '"]').forEach(function (btn) {
      if (shaValid) {
        btn.disabled = false;
        btn.setAttribute('aria-disabled', 'false');
        btn.setAttribute('data-sha-full', shaClean);
      } else {
        btn.disabled = true;
        btn.setAttribute('aria-disabled', 'true');
        btn.removeAttribute('data-sha-full');
      }
    });
  }

  function applyReleaseMeta(meta) {
    var merged = meta && typeof meta === 'object' ? meta : DEFAULT_RELEASE_META;
    var version = String(merged.version || DEFAULT_RELEASE_META.version).replace(/^v/i, '');

    document.querySelectorAll('[data-meta="version"]').forEach(function (el) {
      el.textContent = version;
    });

    if (typeof merged.webUrl === 'string' && /^https:\/\//i.test(merged.webUrl)) {
      document.querySelectorAll('[data-web-link]').forEach(function (el) {
        el.setAttribute('href', merged.webUrl);
      });
    }

    hydratePlatform('android', merged.android, DEFAULT_RELEASE_META.android);
    hydratePlatform('windows', merged.windows, DEFAULT_RELEASE_META.windows);
  }

  function initCopyShaButtons() {
    document.querySelectorAll('[data-copy-sha]').forEach(function (btn) {
      var resetTimer = null;
      btn.addEventListener('click', function () {
        var fullHash = btn.getAttribute('data-sha-full');
        if (!fullHash) return;
        var platformKey = btn.getAttribute('data-copy-sha');
        var labelEl = btn.querySelector('[data-copy-label]');
        var errorEl = platformKey
          ? document.querySelector('[data-copy-error="' + platformKey + '"]')
          : null;
        var shaBar = btn.closest('.sha-bar');
        var hashEl = shaBar ? shaBar.querySelector('.sha-bar__hash') : null;

        copyTextToClipboard(fullHash)
          .then(function () {
            btn.classList.remove('is-copy-error');
            btn.classList.add('is-copied');
            if (labelEl) labelEl.textContent = 'تم النسخ';
            if (errorEl) {
              errorEl.textContent = '';
              errorEl.setAttribute('hidden', '');
            }
            if (hashEl) {
              hashEl.classList.remove('is-expanded');
              hashEl.textContent = truncateSha256(fullHash);
            }
            var liveRegion = document.getElementById('site-live-region');
            if (liveRegion) {
              liveRegion.textContent = 'تم نسخ بصمة التحقق SHA-256.';
            }
            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(function () {
              resetTimer = null;
              btn.classList.remove('is-copied');
              if (labelEl) labelEl.textContent = 'نسخ';
            }, 2200);
          })
          .catch(function () {
            btn.classList.remove('is-copied');
            btn.classList.add('is-copy-error');
            if (labelEl) labelEl.textContent = 'تعذّر النسخ';
            if (hashEl) {
              hashEl.textContent = fullHash;
              hashEl.classList.add('is-expanded');
            }
            var errMsg = 'تعذّر النسخ التلقائي — تم إظهار البصمة الكاملة لتحديدها ونسخها يدوياً.';
            if (errorEl) {
              errorEl.textContent = errMsg;
              errorEl.removeAttribute('hidden');
            }
            var liveRegion = document.getElementById('site-live-region');
            if (liveRegion) {
              liveRegion.textContent = errMsg;
            }
            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(function () {
              resetTimer = null;
              btn.classList.remove('is-copy-error');
              if (labelEl) labelEl.textContent = 'نسخ';
            }, 5000);
          });
      });
    });
  }

  function loadReleaseMeta() {
    applyReleaseMeta(DEFAULT_RELEASE_META);

    if (window.location.protocol === 'file:' || typeof window.fetch !== 'function') {
      return;
    }

    window
      .fetch('./downloads/release-meta.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (data && typeof data === 'object') {
          applyReleaseMeta(data);
        }
      })
      .catch(function () {
        // Keep embedded defaults cleanly if offline
      });
  }

  /* ------------------------------------------------------------------------
     7. Post-Download Step-2 Reminder Toast
     ------------------------------------------------------------------------ */
  function initDownloadReminderToast() {
    var downloadLinks = document.querySelectorAll('[data-download-link]');
    if (!downloadLinks.length) return;

    var toastEl = null;
    var titleEl = null;
    var textEl = null;
    var hideTimer = null;

    var REMINDERS = {
      android: {
        title: 'بدأ تحميل تطبيق أندرويد (APK)',
        text: 'الخطوة التالية: افتح الملف المحمّل، وإذا طلب النظام الإذن فعّل «السماح من هذا المصدر» مرة واحدة ثم اضغط تثبيت.'
      },
      windows: {
        title: 'بدأ تحميل نسخة ويندوز المحمولة (EXE)',
        text: 'الخطوة التالية: شغّل الملف مباشرة بلا تثبيت؛ وإذا ظهرت نافذة Windows SmartScreen اضغط «معلومات إضافية» ثم «تشغيل على أي حال».'
      }
    };

    function createSvgIcon(paths) {
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'icon-ltr');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.9');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < paths.length; i++) {
        var spec = paths[i];
        var node = document.createElementNS(ns, spec.tag);
        for (var k in spec.attrs) {
          if (Object.prototype.hasOwnProperty.call(spec.attrs, k)) {
            node.setAttribute(k, spec.attrs[k]);
          }
        }
        svg.appendChild(node);
      }
      return svg;
    }

    function hideToast() {
      if (!toastEl) return;
      if (hideTimer) {
        window.clearTimeout(hideTimer);
        hideTimer = null;
      }
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('hidden', '');
    }

    function ensureToast() {
      if (toastEl) return toastEl;

      toastEl = document.createElement('div');
      toastEl.id = 'download-toast';
      toastEl.className = 'download-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.setAttribute('hidden', '');

      var iconBox = document.createElement('div');
      iconBox.className = 'download-toast__icon';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.appendChild(
        createSvgIcon([
          { tag: 'path', attrs: { d: 'M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5' } },
          { tag: 'path', attrs: { d: 'M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2' } }
        ])
      );

      var body = document.createElement('div');
      body.className = 'download-toast__body';

      titleEl = document.createElement('div');
      titleEl.className = 'download-toast__title';

      textEl = document.createElement('p');
      textEl.className = 'download-toast__text';

      var guideLink = document.createElement('a');
      guideLink.className = 'download-toast__link';
      guideLink.setAttribute('href', '#install-guides');
      guideLink.textContent = 'عرض خطوات التثبيت بالتفصيل';
      guideLink.addEventListener('click', hideToast);

      body.appendChild(titleEl);
      body.appendChild(textEl);
      body.appendChild(guideLink);

      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'download-toast__close';
      closeBtn.setAttribute('aria-label', 'إغلاق تذكير التثبيت');
      closeBtn.appendChild(
        createSvgIcon([
          { tag: 'line', attrs: { x1: '6', y1: '6', x2: '18', y2: '18' } },
          { tag: 'line', attrs: { x1: '18', y1: '6', x2: '6', y2: '18' } }
        ])
      );
      closeBtn.addEventListener('click', hideToast);

      toastEl.appendChild(iconBox);
      toastEl.appendChild(body);
      toastEl.appendChild(closeBtn);
      document.body.appendChild(toastEl);

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && toastEl && toastEl.classList.contains('is-visible')) {
          hideToast();
        }
      });

      return toastEl;
    }

    function showReminder(platformKey) {
      var info = REMINDERS[platformKey] || REMINDERS.android;
      var el = ensureToast();
      titleEl.textContent = info.title;
      textEl.textContent = info.text;
      el.removeAttribute('hidden');
      window.requestAnimationFrame(function () {
        el.classList.add('is-visible');
      });

      var liveRegion = document.getElementById('site-live-region');
      if (liveRegion) {
        liveRegion.textContent = info.title + ' — ' + info.text;
      }

      if (hideTimer) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(hideToast, 14000);
    }

    downloadLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var platformKey = link.getAttribute('data-download-link');
        if (platformKey === 'android' || platformKey === 'windows') {
          showReminder(platformKey);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initShowcaseTabs();
    initTheme();
    initLightbox();
    initFaq();
    initCopyShaButtons();
    initDownloadReminderToast();
    loadReleaseMeta();
  });
})();
