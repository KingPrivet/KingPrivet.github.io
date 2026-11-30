(() => {
  const TRANSLATIONS = {
    ru: {
      nav_features: "Фичи",
      nav_download: "Скачать",
      nav_guide: "Запуск",
      hero_title: "Твой быстрый Arch.<br />Готовый с флешки.",
      hero_subtitle:
        "LumaOS — чистая кастомная сборка на базе Arch Linux с Hyprland, оболочкой illogical-impulse и встроенным установщиком.",
      hero_cta_download: "Скачать ISO",
      hero_cta_guide: "Как запустить",
      chip_live: "Live: luma / luma",
      term_ready: "✓ Готово к установке на SSD/NVMe или к работе прямо с Live USB",
      features_eyebrow: "ОСОБЕННОСТИ",
      features_title: "Сделана для скорости и стиля",
      f1_title: "Hyprland + illogical-impulse",
      f1_desc:
        "Плавный тайлинг на Wayland, современная панель Quickshell, аккуратные анимации, хоткеи скриншотов и адаптивная палитра Material You прямо из коробки.",
      f2_title: "luma install",
      f2_desc:
        "Встроенный установщик на рабочем столе и в CLI — перенесёт Live-систему на NVMe или SSD за пару минут.",
      f3_title: "Всё нужное сразу",
      f3_desc:
        "Настроенные fish, kitty, foot, yay (AUR), Flatpak (Flathub), PipeWire, Discord и свежие пакеты без личных файлов, кэша и мусора.",
      f4_title: "Live-сессия без барьеров",
      f4_desc:
        "Live-пользователь luma (пароль luma), вход через SDDM, фирменный звук запуска и быстрая пересборка образа через ./build.sh за 2–4 минуты.",
      dl_eyebrow: "ЗАГРУЗКА",
      dl_title: "LumaOS ISO",
      dl_desc:
        "Актуальный Live-образ (x86_64, UEFI + BIOS). Подходит для Ventoy и прямой записи на USB-флешку, запуска в QEMU и установки на диск через luma install.",
      dl_btn: "Скачать ISO (5.2 GB)",
      guide_eyebrow: "БЫСТРЫЙ СТАРТ",
      guide_title: "Запись и тестирование",
      tab_usb: "Запись на USB (Linux)",
      tab_windows: "Windows (Rufus / Ventoy)",
      tab_qemu: "Тест в QEMU",
      tab_build: "Сборка из исходников",
      note_usb:
        "Замени /dev/sdX на свою флешку (проверь через lsblk). Также образ отлично работает через Ventoy.",
      note_windows:
        "1. Скачай Rufus (rufus.ie) или Ventoy (ventoy.net). 2. Выбери lumaos.iso и свою флешку (в Rufus при запросе выбери режим DD-образа). 3. Перезагрузи ПК, открой Boot Menu (F12 / F11 / F8 / Esc) и отключи Secure Boot в BIOS.",
      note_qemu: "Быстрый запуск собранного ISO в виртуальной машине с KVM и UEFI.",
      note_build:
        "Соберёт локальный AUR-репозиторий и упакует свежий ISO в out/ (пересборка занимает 2–4 минуты).",
      copy: "Копировать",
      copied: "Скопировано в буфер обмена",
      footer_by: "Сделано",
      dl_pending: "Добавь ссылку на ISO (SourceForge / archive.org / облако) в app.js",
    },
    en: {
      nav_features: "Features",
      nav_download: "Download",
      nav_guide: "Quick Start",
      hero_title: "Your fast Arch.<br />Ready from USB.",
      hero_subtitle:
        "LumaOS is a clean custom Arch Linux build featuring Hyprland, illogical-impulse, and a built-in GUI installer.",
      hero_cta_download: "Download ISO",
      hero_cta_guide: "Quick Start",
      chip_live: "Live: luma / luma",
      term_ready: "✓ Ready to install on SSD/NVMe or run straight from Live USB",
      features_eyebrow: "HIGHLIGHTS",
      features_title: "Built for speed and style",
      f1_title: "Hyprland + illogical-impulse",
      f1_desc:
        "Fluid Wayland tiling, modern Quickshell bar, smooth animations, screenshot hotkeys, and adaptive Material You theming out of the box.",
      f2_title: "luma install",
      f2_desc:
        "Built-in installer on the desktop and CLI — deploy your Live system to NVMe or SSD in just a few minutes.",
      f3_title: "Ready Out of the Box",
      f3_desc:
        "Preconfigured fish, kitty, foot, yay (AUR), Flatpak (Flathub), PipeWire, Discord, and clean packages with zero personal profiles or leftover cache.",
      f4_title: "Frictionless Live Session",
      f4_desc:
        "Live user luma (password: luma), SDDM login, custom startup chime, and fast 2–4 minute ISO rebuilds via ./build.sh.",
      dl_eyebrow: "DOWNLOAD",
      dl_title: "LumaOS ISO",
      dl_desc:
        "Latest Live ISO image (x86_64, UEFI + BIOS). Works great with Ventoy, direct USB-stick flashing, QEMU, and disk installation via luma install.",
      dl_btn: "Download ISO (5.2 GB)",
      guide_eyebrow: "QUICK START",
      guide_title: "Flash & Test",
      tab_usb: "Flash to USB (Linux)",
      tab_windows: "Windows (Rufus / Ventoy)",
      tab_qemu: "Test in QEMU",
      tab_build: "Build from source",
      note_usb:
        "Replace /dev/sdX with your target USB drive (check with lsblk). Also works seamlessly with Ventoy.",
      note_windows:
        "1. Download Rufus (rufus.ie) or Ventoy (ventoy.net). 2. Select lumaos.iso and your USB drive (choose DD Image mode if Rufus prompts). 3. Reboot, open Boot Menu (F12 / F11 / F8 / Esc), and disable Secure Boot in BIOS.",
      note_qemu: "Boot the built ISO image instantly inside a KVM + UEFI virtual machine.",
      note_build:
        "Builds the local AUR repo and packages a fresh ISO into out/ (subsequent rebuilds take 2–4 minutes).",
      copy: "Copy",
      copied: "Copied to clipboard",
      footer_by: "Crafted by",
      dl_pending: "Add your hosted ISO URL (SourceForge / archive.org / Drive) in app.js",
    },
  };

  // Optional: set your hosted ISO URL here when uploaded
  const ISO_DOWNLOAD_URL = "https://sourceforge.net/projects/lumaos/files/lumaos.iso/download";

  const html = document.documentElement;
  const snackbar = document.getElementById("snackbar");
  let snackbarTimer = null;

  function showSnackbar(text) {
    snackbar.textContent = text;
    snackbar.classList.add("show");
    clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(() => snackbar.classList.remove("show"), 2600);
  }

  function applyLang(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.ru;
    html.lang = lang;
    localStorage.setItem("luma_lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key === "hero_title") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".seg-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("luma_theme", theme);
  }

  function applyPalette(palette) {
    html.setAttribute("data-palette", palette);
    localStorage.setItem("luma_palette", palette);
    document.querySelectorAll(".palette-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.palette === palette);
    });
  }

  // Restore saved preferences
  applyLang(localStorage.getItem("luma_lang") || "ru");
  applyTheme(localStorage.getItem("luma_theme") || "dark");
  applyPalette(localStorage.getItem("luma_palette") || "lavender");

  // Language switcher
  document.querySelectorAll(".seg-item").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Palette picker
  document.querySelectorAll(".palette-dot").forEach((dot) => {
    dot.addEventListener("click", () => applyPalette(dot.dataset.palette));
  });

  // Guide tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
    });
  });

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const lang = html.lang || "ru";
        showSnackbar(TRANSLATIONS[lang].copied);
      } catch {
        showSnackbar(text);
      }
    });
  });

  // Download button
  document.getElementById("downloadBtn").addEventListener("click", () => {
    if (ISO_DOWNLOAD_URL) {
      window.open(ISO_DOWNLOAD_URL, "_blank", "noopener");
    } else {
      const lang = html.lang || "ru";
      showSnackbar(TRANSLATIONS[lang].dl_pending);
    }
  });
})();
