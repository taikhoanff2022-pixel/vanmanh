const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const formatVND = (value) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value);

const cars = [
  {
    id: "CITY",
    name: "CITY",
    price: 559_000_000,
    body: "Sedan",
    engine: "1.5L DOHC i-VTEC",
    seats: 5,
    gearbox: "CVT",
    drive: "FWD",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80",
    blurb: "Sedan đô thị linh hoạt, tiết kiệm nhiên liệu, công nghệ an toàn.",
  },
  {
    id: "BR-V",
    name: "BR-V",
    price: 705_000_000,
    body: "MPV/Crossover",
    engine: "1.5L i-VTEC",
    seats: 7,
    gearbox: "CVT",
    drive: "FWD",
    image:
      "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1600&q=80",
    blurb: "7 chỗ rộng rãi, phù hợp gia đình, tối ưu tiện nghi và đa dụng.",
  },
  {
    id: "HR-V",
    name: "HR-V",
    price: 826_000_000,
    body: "SUV",
    engine: "1.5L Turbo",
    seats: 5,
    gearbox: "CVT",
    drive: "FWD",
    image:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1600&q=80",
    blurb: "SUV thiết kế sắc nét, nội thất tối giản sang trọng, vận hành mạnh.",
  },
  {
    id: "CIVIC",
    name: "CIVIC",
    price: 799_000_000,
    body: "Sedan",
    engine: "1.5L Turbo",
    seats: 5,
    gearbox: "CVT",
    drive: "FWD",
    image:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1600&q=80",
    blurb: "Phong cách thể thao, cảm giác lái chắc chắn, trang bị hiện đại.",
  },
  {
    id: "CR-V",
    name: "CR-V",
    price: 1_109_000_000,
    body: "SUV",
    engine: "1.5L Turbo",
    seats: 7,
    gearbox: "CVT",
    drive: "AWD",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80",
    blurb: "SUV đa dụng, không gian rộng, phù hợp đi phố và đường dài.",
  },
  {
    id: "ACCORD",
    name: "ACCORD",
    price: 1_319_000_000,
    body: "Sedan",
    engine: "1.5L Turbo VTEC",
    seats: 5,
    gearbox: "CVT",
    drive: "FWD",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80",
    blurb: "Sedan hạng D sang trọng, cách âm tốt, nhiều công nghệ hỗ trợ lái.",
  },
  {
    id: "WR-V",
    name: "WR-V",
    price: 649_000_000,
    body: "Crossover",
    engine: "1.5L i-VTEC",
    seats: 5,
    gearbox: "CVT",
    drive: "FWD",
    image:
      "https://images.unsplash.com/photo-1514316703755-dca7d581fe14?auto=format&fit=crop&w=1600&q=80",
    blurb: "Gầm cao đô thị, thiết kế trẻ, trang bị thực dụng và bền bỉ.",
  },
  {
    id: "ODYSSEY",
    name: "ODYSSEY",
    price: 1_999_000_000,
    body: "MPV",
    engine: "2.4L i-VTEC",
    seats: 7,
    gearbox: "AT",
    drive: "FWD",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    blurb: "MPV cao cấp, tiện nghi như phòng khách, phù hợp gia đình doanh nhân.",
  },
];

const selectedCompare = new Map();
let lastFocusEl = null;

const pad2 = (n) => String(n).padStart(2, "0");
const formatTime = (d = new Date()) => `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;

const openModal = (modal) => {
  if (!modal) return;
  lastFocusEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeBtn = $("[data-close-modal]", modal);
  if (closeBtn) closeBtn.focus({ preventScroll: true });
  modal.dispatchEvent(new CustomEvent("modal:open"));
};

const closeModal = (modal) => {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusEl) lastFocusEl.focus({ preventScroll: true });
  lastFocusEl = null;
  modal.dispatchEvent(new CustomEvent("modal:close"));
};

const closeTopModal = () => {
  const open = $$(".modal.is-open");
  if (!open.length) return;
  closeModal(open[open.length - 1]);
};

const initModalSystem = () => {
  document.addEventListener("click", (e) => {
    const t = e.target;
    const closeBtn = t && t.closest && t.closest("[data-close-modal]");
    if (!closeBtn) return;
    const modal = closeBtn.closest(".modal");
    if (modal) closeModal(modal);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeTopModal();
  });
};

const setTheme = (theme) => {
  const html = document.documentElement;
  if (theme === "dark") {
    html.setAttribute("data-theme", "dark");
  } else {
    html.removeAttribute("data-theme");
  }
  localStorage.setItem("theme", theme);
  const pressed = theme === "dark";
  const toggle = $("#themeToggle");
  if (toggle) toggle.setAttribute("aria-pressed", String(pressed));
  const icon = $("#themeToggle i");
  if (icon) icon.className = pressed ? "bi bi-sun" : "bi bi-moon-stars";
};

const getInitialTheme = () => {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const initHeader = () => {
  const header = $("#header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
};

const initScrollSpy = () => {
  const links = $$(".nav__link");
  const map = new Map(links.map((a) => [a.getAttribute("href"), a]));
  const targets = ["#home", "#cars", "#bikes", "#offers", "#service", "#contact"]
    .map((id) => $(id))
    .filter(Boolean);
  if (!links.length || !targets.length) return;

  const computeActive = () => {
    const top = window.scrollY + 110;
    let activeId = "#home";
    for (const el of targets) {
      if (el.offsetTop <= top) activeId = `#${el.id}`;
    }
    for (const [id, a] of map.entries()) a.classList.toggle("is-active", id === activeId);
  };
  computeActive();
  window.addEventListener("scroll", computeActive, { passive: true });
};

const initDrawer = () => {
  const drawer = $("#mobileDrawer");
  const openBtn = $("#menuToggle");
  if (!drawer || !openBtn) return;

  const open = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
    const first = $(".drawer__link", drawer);
    if (first) first.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
    openBtn.focus({ preventScroll: true });
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("is-open");
    if (isOpen) close();
    else open();
  });

  drawer.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.closest("[data-close-drawer]")) close();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
  });
};

const initToTop = () => {
  const btn = $("#toTop");
  if (!btn) return;
  const onScroll = () => btn.classList.toggle("is-show", window.scrollY > 420);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
};

const initHeroSlider = () => {
  const slider = $("#heroSlider");
  if (!slider) return;

  const slides = $$("[data-slide]", slider);
  const dotsWrap = $("#heroDots");
  const prev = $("[data-hero-prev]", slider);
  const next = $("[data-hero-next]", slider);
  if (!slides.length || !dotsWrap) return;

  let index = 0;
  let timer = null;
  let paused = false;

  const setActive = (i, userInitiated = false) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle("is-active", idx === index));
    $$("button.dot", dotsWrap).forEach((d, idx) => d.classList.toggle("is-active", idx === index));
    if (userInitiated) restart();
  };

  const createDots = () => {
    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `dot${i === 0 ? " is-active" : ""}`;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", `Banner ${i + 1}`);
      b.addEventListener("click", () => setActive(i, true));
      dotsWrap.appendChild(b);
    });
  };

  const goNext = (userInitiated = false) => setActive(index + 1, userInitiated);
  const goPrev = (userInitiated = false) => setActive(index - 1, userInitiated);

  const start = () => {
    if (timer) return;
    timer = window.setInterval(() => {
      if (!paused) goNext(false);
    }, 6500);
  };

  const stop = () => {
    if (!timer) return;
    window.clearInterval(timer);
    timer = null;
  };

  const restart = () => {
    stop();
    start();
  };

  createDots();
  setActive(0);
  start();

  if (prev) prev.addEventListener("click", () => goPrev(true));
  if (next) next.addEventListener("click", () => goNext(true));

  slider.addEventListener("pointerenter", () => {
    paused = true;
  });
  slider.addEventListener("pointerleave", () => {
    paused = false;
  });
  window.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
};

const renderCars = () => {
  const grid = $("#carGrid");
  if (!grid) return;

  const cardHTML = (car) => {
    const price = formatVND(car.price);
    return `
      <article class="card" data-car="${car.id}">
        <div class="card__media">
          <img class="card__img" src="${car.image}" alt="Mẫu xe ${car.name}" loading="lazy" decoding="async" />
          <div class="tag">${car.body}</div>
        </div>
        <div class="card__body">
          <div class="card__titleRow">
            <div class="card__name">${car.name}</div>
            <div class="card__price">${price}</div>
          </div>
          <div class="card__meta">
            <span class="pill"><i class="bi bi-people" aria-hidden="true"></i>${car.seats} chỗ</span>
            <span class="pill"><i class="bi bi-speedometer2" aria-hidden="true"></i>${car.engine}</span>
          </div>
          <div class="card__actions">
            <button class="btn btn--soft btn--tiny" type="button" data-detail="${car.id}">
              <i class="bi bi-eye" aria-hidden="true"></i>
              <span>Xem chi tiết</span>
            </button>
            <button class="btn btn--primary btn--tiny" type="button" data-compare="${car.id}">
              <i class="bi bi-plus-circle" aria-hidden="true"></i>
              <span>So sánh</span>
            </button>
          </div>
        </div>
      </article>
    `;
  };

  grid.innerHTML = cars.map(cardHTML).join("");

  grid.addEventListener("click", (e) => {
    const t = e.target;
    const detailBtn = t && t.closest("[data-detail]");
    const compareBtn = t && t.closest("[data-compare]");
    if (detailBtn) {
      const id = detailBtn.getAttribute("data-detail");
      focusContactWithModel(id);
      return;
    }
    if (compareBtn) {
      const id = compareBtn.getAttribute("data-compare");
      toggleCompare(id);
      return;
    }
  });
};

const focusContactWithModel = (id) => {
  const select = $('select[name="model"]');
  if (select) select.value = id;
  const hint = $("#formHint");
  if (hint) {
    hint.textContent = `Đã chọn mẫu xe: ${id}. Hãy điền thông tin để nhận báo giá.`;
    window.setTimeout(() => {
      if (hint.textContent.includes("Đã chọn mẫu xe")) hint.textContent = "";
    }, 4500);
  }
  const contact = $("#contact");
  if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
};

const updateCompareUI = () => {
  const count = selectedCompare.size;
  const badge = $("#compareCount");
  if (badge) badge.textContent = String(count);

  const bar = $("#compareBar");
  const chips = $("#compareChips");
  if (!bar || !chips) return;

  chips.innerHTML = "";
  for (const car of selectedCompare.values()) {
    const chip = document.createElement("div");
    chip.className = "compareChip";
    chip.innerHTML = `<span>${car.name}</span><button type="button" aria-label="Bỏ chọn ${car.name}" data-remove="${car.id}"><i class="bi bi-x" aria-hidden="true"></i></button>`;
    chips.appendChild(chip);
  }

  bar.classList.toggle("is-show", count > 0);
  bar.setAttribute("aria-hidden", count === 0 ? "true" : "false");

  $$("#carGrid [data-compare]").forEach((btn) => {
    const id = btn.getAttribute("data-compare");
    const isOn = selectedCompare.has(id);
    const icon = $("i", btn);
    if (icon) icon.className = isOn ? "bi bi-check-circle" : "bi bi-plus-circle";
    btn.querySelector("span").textContent = isOn ? "Đã chọn" : "So sánh";
  });
};

const toggleCompare = (id) => {
  const car = cars.find((c) => c.id === id);
  if (!car) return;
  if (selectedCompare.has(id)) selectedCompare.delete(id);
  else {
    if (selectedCompare.size >= 3) {
      const hint = $("#formHint");
      if (hint) {
        hint.textContent = "Bạn chỉ có thể so sánh tối đa 3 mẫu xe.";
        window.setTimeout(() => {
          if (hint.textContent.includes("tối đa 3")) hint.textContent = "";
        }, 3800);
      }
      return;
    }
    selectedCompare.set(id, car);
  }
  updateCompareUI();
};

const buildCompareTable = () => {
  const root = $("#compareTable");
  if (!root) return;
  const items = Array.from(selectedCompare.values());
  if (!items.length) {
    root.innerHTML = "";
    return;
  }
  const cols = items.map((c) => `<th>${c.name}</th>`).join("");
  const row = (label, fn) => `<tr><th>${label}</th>${items.map((c) => `<td>${fn(c)}</td>`).join("")}</tr>`;
  const table = `
    <table>
      <thead>
        <tr>
          <th>Thông số</th>
          ${cols}
        </tr>
      </thead>
      <tbody>
        ${row("Giá", (c) => `<strong>${formatVND(c.price)}</strong>`)}
        ${row("Kiểu dáng", (c) => c.body)}
        ${row("Động cơ", (c) => c.engine)}
        ${row("Số chỗ", (c) => `${c.seats} chỗ`)}
        ${row("Hộp số", (c) => c.gearbox)}
        ${row("Dẫn động", (c) => c.drive)}
      </tbody>
    </table>
  `;
  root.innerHTML = table;
};

const initCompare = () => {
  const openCompare = $("#openCompare");
  const clear = $("#clearCompare");
  const now = $("#compareNow");
  const bar = $("#compareBar");
  const modal = $("#compareModal");
  if (!bar || !modal) return;

  const openCompareModal = () => {
    buildCompareTable();
    openModal(modal);
  };

  if (openCompare) openCompare.addEventListener("click", () => (selectedCompare.size ? openCompareModal() : null));
  if (now) now.addEventListener("click", () => (selectedCompare.size ? openCompareModal() : null));

  if (clear) {
    clear.addEventListener("click", () => {
      selectedCompare.clear();
      updateCompareUI();
    });
  }

  bar.addEventListener("click", (e) => {
    const t = e.target;
    const remove = t && t.closest("[data-remove]");
    if (!remove) return;
    const id = remove.getAttribute("data-remove");
    selectedCompare.delete(id);
    updateCompareUI();
  });

  updateCompareUI();
};

const renderFeatured = () => {
  const track = $("#featuredTrack");
  const dotsWrap = $("#featuredDots");
  if (!track || !dotsWrap) return;

  track.innerHTML = cars
    .map(
      (c) => `
      <article class="fcard" data-feature="${c.id}">
        <img class="fcard__img" src="${c.image}" alt="Xe ${c.name}" loading="lazy" decoding="async" />
        <div class="fcard__body">
          <div class="fcard__title">
            <span>${c.name}</span>
            <span class="fcard__price">${formatVND(c.price)}</span>
          </div>
          <div class="fcard__text">${c.blurb}</div>
          <div class="card__actions">
            <button class="btn btn--soft btn--tiny" type="button" data-detail="${c.id}">
              <i class="bi bi-eye" aria-hidden="true"></i>
              <span>Xem chi tiết</span>
            </button>
            <button class="btn btn--primary btn--tiny" type="button" data-compare="${c.id}">
              <i class="bi bi-plus-circle" aria-hidden="true"></i>
              <span>So sánh</span>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  dotsWrap.innerHTML = cars
    .map((_, i) => `<button class="dot${i === 0 ? " is-active" : ""}" type="button" aria-label="Xe ${i + 1}"></button>`)
    .join("");

  const dots = $$(".dot", dotsWrap);
  const getSlideWidth = () => {
    const first = $(".fcard", track);
    if (!first) return 320;
    const rect = first.getBoundingClientRect();
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "14");
    return rect.width + (Number.isFinite(gap) ? gap : 14);
  };

  const setActiveDot = (i) => dots.forEach((d, idx) => d.classList.toggle("is-active", idx === i));

  const updateActiveFromScroll = () => {
    const w = getSlideWidth();
    const i = Math.max(0, Math.min(cars.length - 1, Math.round(track.scrollLeft / w)));
    setActiveDot(i);
  };

  track.addEventListener("scroll", () => window.requestAnimationFrame(updateActiveFromScroll), { passive: true });
  updateActiveFromScroll();

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      const w = getSlideWidth();
      track.scrollTo({ left: w * i, behavior: "smooth" });
    });
  });

  track.addEventListener("click", (e) => {
    const t = e.target;
    const detailBtn = t && t.closest("[data-detail]");
    const compareBtn = t && t.closest("[data-compare]");
    if (detailBtn) focusContactWithModel(detailBtn.getAttribute("data-detail"));
    if (compareBtn) toggleCompare(compareBtn.getAttribute("data-compare"));
  });
};

const initFeaturedNav = () => {
  const track = $("#featuredTrack");
  const prev = $("[data-featured-prev]");
  const next = $("[data-featured-next]");
  if (!track || !prev || !next) return;

  const getStep = () => {
    const first = $(".fcard", track);
    if (!first) return 320;
    const rect = first.getBoundingClientRect();
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "14");
    return rect.width + (Number.isFinite(gap) ? gap : 14);
  };

  prev.addEventListener("click", () => track.scrollBy({ left: -getStep(), behavior: "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: getStep(), behavior: "smooth" }));
};

const initForms = () => {
  const contactForm = $("#contactForm");
  const newsletterForm = $("#newsletterForm");
  const testDriveForm = $("#testDriveForm");

  const setError = (form, name, message) => {
    const input = form ? form.elements[name] : null;
    const field = input && input.closest ? input.closest(".field") : null;
    if (field) field.classList.toggle("is-invalid", Boolean(message));
    if (input && input.setAttribute) input.setAttribute("aria-invalid", message ? "true" : "false");
    const err = form ? $(`[data-error-for="${name}"]`, form) : null;
    if (err) err.textContent = message || "";
  };

  const clearErrors = (form) => {
    if (!form) return;
    $$("[data-error-for]", form).forEach((el) => (el.textContent = ""));
    $$(".field", form).forEach((f) => f.classList.remove("is-invalid"));
    $$("input,select,textarea", form).forEach((el) => el.setAttribute("aria-invalid", "false"));
  };

  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(v);

  const normalizePhone = (v) => v.replace(/[^\d+]/g, "").replace(/^(\+?84)0/, "$1");
  const isPhoneVN = (v) => /^(0\d{9}|\+?84\d{9})$/.test(v);

  const showSuccess = (title, text) => {
    const modal = $("#successModal");
    const root = $("#successContent");
    if (root) {
      root.innerHTML = `
        <div class="success__row">
          <div class="success__icon" aria-hidden="true"><i class="bi bi-check2-circle"></i></div>
          <div>
            <div class="success__title">${title}</div>
            <div class="success__text">${text}</div>
          </div>
        </div>
      `;
    }
    if (modal) openModal(modal);
  };

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors(contactForm);
      const name = String(contactForm.elements.name.value || "").trim();
      const phoneRaw = String(contactForm.elements.phone.value || "").trim();
      const phone = normalizePhone(phoneRaw);
      const email = String(contactForm.elements.email.value || "").trim();
      const model = String(contactForm.elements.model.value || "").trim();
      const note = String(contactForm.elements.note.value || "").trim();

      let ok = true;
      if (name.length < 2) {
        setError(contactForm, "name", "Vui lòng nhập họ tên hợp lệ.");
        ok = false;
      }
      if (!phoneRaw) {
        setError(contactForm, "phone", "Vui lòng nhập số điện thoại.");
        ok = false;
      } else if (!isPhoneVN(phone)) {
        setError(contactForm, "phone", "Số điện thoại chưa đúng định dạng (VD: 09xxxxxxxx hoặc +84xxxxxxxxx).");
        ok = false;
      }
      if (email && !isEmail(email)) {
        setError(contactForm, "email", "Email chưa đúng định dạng.");
        ok = false;
      }
      if (!model) {
        setError(contactForm, "model", "Vui lòng chọn mẫu xe quan tâm.");
        ok = false;
      }
      if (note && note.length < 10) {
        setError(contactForm, "note", "Nội dung tư vấn nên từ 10 ký tự trở lên.");
        ok = false;
      }

      if (!ok) return;

      const hint = $("#formHint");
      if (hint) hint.textContent = "";
      showSuccess("Gửi yêu cầu thành công", `Cảm ơn ${name}. Chúng tôi sẽ liên hệ qua ${phoneRaw} để tư vấn mẫu ${model}.`);
      contactForm.reset();
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const hint = $("#newsletterHint");
      if (hint) hint.textContent = "Đăng ký thành công. Cảm ơn bạn!";
      newsletterForm.reset();
    });
  }

  if (testDriveForm) {
    const dateInput = testDriveForm.elements.tdDate;
    if (dateInput && dateInput.setAttribute) {
      const today = new Date();
      const min = `${today.getFullYear()}-${pad2(today.getMonth() + 1)}-${pad2(today.getDate())}`;
      dateInput.setAttribute("min", min);
    }

    let pendingBooking = null;
    const tdModal = $("#testDriveModal");
    if (tdModal) tdModal.addEventListener("modal:close", () => (pendingBooking = null));

    const showConfirm = (booking) => {
      const modal = $("#testDriveModal");
      const root = $("#testDriveConfirm");
      if (root) {
        root.innerHTML = `
          <div class="success__row">
            <div class="success__icon" aria-hidden="true"><i class="bi bi-calendar2-event"></i></div>
            <div>
              <div class="success__title">Thông tin đặt lịch</div>
              <div class="success__text">
                <strong>${booking.model}</strong> · ${booking.date} · ${booking.time}<br />
                Showroom: ${booking.showroom}<br />
                Ghi chú: ${booking.note ? booking.note : "Không có"}
              </div>
            </div>
          </div>
        `;
      }
      pendingBooking = booking;
      if (modal) openModal(modal);
    };

    const validateTestDrive = () => {
      clearErrors(testDriveForm);
      const model = String(testDriveForm.elements.tdModel.value || "").trim();
      const date = String(testDriveForm.elements.tdDate.value || "").trim();
      const time = String(testDriveForm.elements.tdTime.value || "").trim();
      const showroom = String(testDriveForm.elements.tdShowroom.value || "").trim();
      const note = String(testDriveForm.elements.tdNote.value || "").trim();

      let ok = true;
      if (!model) {
        setError(testDriveForm, "tdModel", "Vui lòng chọn mẫu xe.");
        ok = false;
      }
      if (!date) {
        setError(testDriveForm, "tdDate", "Vui lòng chọn ngày.");
        ok = false;
      }
      if (!time) {
        setError(testDriveForm, "tdTime", "Vui lòng chọn giờ.");
        ok = false;
      }
      if (!showroom) {
        setError(testDriveForm, "tdShowroom", "Vui lòng chọn showroom.");
        ok = false;
      }
      return ok
        ? {
            id: `td_${Date.now()}`,
            model,
            date,
            time,
            showroom,
            note,
            createdAt: new Date().toISOString(),
          }
        : null;
    };

    testDriveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const booking = validateTestDrive();
      if (!booking) return;
      const hint = $("#testDriveHint");
      if (hint) hint.textContent = "";
      showConfirm(booking);
    });

    const confirmBtn = $("#confirmTestDrive");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        if (!pendingBooking) return;
        const key = "testDriveBookings";
        const existing = (() => {
          try {
            const raw = localStorage.getItem(key);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
          } catch {
            return [];
          }
        })();
        existing.unshift(pendingBooking);
        localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
        closeModal($("#testDriveModal"));
        showSuccess("Đặt lịch thành công", `Lịch lái thử ${pendingBooking.model} đã được lưu. Chúng tôi sẽ xác nhận sớm.`);
        pendingBooking = null;
        testDriveForm.reset();
      });
    }
  }
};

const renderReviews = () => {
  const track = $("#reviewTrack");
  const dotsWrap = $("#reviewDots");
  if (!track || !dotsWrap) return;

  const reviews = [
    {
      name: "Minh Anh",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      text: "Tư vấn rõ ràng, quy trình đặt lịch nhanh. Nhận xe đúng hẹn, trải nghiệm showroom rất chuyên nghiệp.",
    },
    {
      name: "Quang Huy",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      text: "Hỗ trợ trả góp chi tiết, hồ sơ gọn. Xe bàn giao sạch sẽ, hướng dẫn sử dụng kỹ.",
    },
    {
      name: "Thảo Vy",
      stars: 4,
      avatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=200&q=80",
      text: "Nhân viên nhiệt tình, có nhiều lựa chọn xe và ưu đãi. Chatbot trả lời nhanh các câu hỏi cơ bản.",
    },
    {
      name: "Đức Long",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      text: "Dịch vụ hậu mãi tốt, đặt lịch bảo dưỡng dễ. Tổng đài 24/7 phản hồi nhanh khi cần hỗ trợ.",
    },
  ];

  const starHTML = (n) =>
    Array.from({ length: 5 })
      .map((_, i) => `<i class="bi ${i < n ? "bi-star-fill" : "bi-star"}" aria-hidden="true"></i>`)
      .join("");

  track.innerHTML = reviews
    .map(
      (r) => `
      <article class="reviewCard">
        <div class="reviewCard__top">
          <div class="reviewCard__avatar" aria-hidden="true"><img src="${r.avatar}" alt="" loading="lazy" decoding="async" /></div>
          <div>
            <div class="reviewCard__name">${r.name}</div>
            <div class="reviewCard__stars" aria-label="${r.stars} sao">${starHTML(r.stars)}</div>
          </div>
        </div>
        <div class="reviewCard__text">“${r.text}”</div>
      </article>
    `
    )
    .join("");

  dotsWrap.innerHTML = reviews
    .map((_, i) => `<button class="dot${i === 0 ? " is-active" : ""}" type="button" aria-label="Đánh giá ${i + 1}"></button>`)
    .join("");

  const dots = $$(".dot", dotsWrap);
  let index = 0;
  let timer = null;

  const setActive = (i, user) => {
    index = (i + reviews.length) % reviews.length;
    const w = track.getBoundingClientRect().width;
    track.scrollTo({ left: w * index, behavior: "smooth" });
    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === index));
    if (user) restart();
  };

  const start = () => {
    if (timer) return;
    timer = window.setInterval(() => setActive(index + 1, false), 6500);
  };

  const stop = () => {
    if (!timer) return;
    window.clearInterval(timer);
    timer = null;
  };

  const restart = () => {
    stop();
    start();
  };

  dots.forEach((d, i) => d.addEventListener("click", () => setActive(i, true)));

  const prev = $("[data-review-prev]");
  const next = $("[data-review-next]");
  if (prev) prev.addEventListener("click", () => setActive(index - 1, true));
  if (next) next.addEventListener("click", () => setActive(index + 1, true));

  track.addEventListener("pointerenter", stop);
  track.addEventListener("pointerleave", start);

  start();
};

const initFAQ = () => {
  const root = $("#faqRoot");
  if (!root) return;
  root.addEventListener("click", (e) => {
    const t = e.target;
    const btn = t && t.closest && t.closest(".faqItem__btn");
    if (!btn) return;
    const item = btn.closest(".faqItem");
    const panel = $(".faqItem__panel", item);
    if (!item || !panel) return;

    const isOpen = item.classList.contains("is-open");
    const closeOthers = () => {
      $$(".faqItem.is-open", root).forEach((it) => {
        if (it === item) return;
        const b = $(".faqItem__btn", it);
        const p = $(".faqItem__panel", it);
        if (!b || !p) return;
        it.classList.remove("is-open");
        b.setAttribute("aria-expanded", "false");
        p.style.height = `${p.scrollHeight}px`;
        requestAnimationFrame(() => (p.style.height = "0px"));
        const onEnd = () => {
          p.hidden = true;
          p.style.height = "";
          p.removeEventListener("transitionend", onEnd);
        };
        p.addEventListener("transitionend", onEnd);
      });
    };

    if (isOpen) {
      item.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      panel.style.height = `${panel.scrollHeight}px`;
      requestAnimationFrame(() => (panel.style.height = "0px"));
      const onEnd = () => {
        panel.hidden = true;
        panel.style.height = "";
        panel.removeEventListener("transitionend", onEnd);
      };
      panel.addEventListener("transitionend", onEnd);
      return;
    }

    closeOthers();
    item.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    panel.style.height = "0px";
    requestAnimationFrame(() => (panel.style.height = `${panel.scrollHeight}px`));
    const onEnd = () => {
      panel.style.height = "";
      panel.removeEventListener("transitionend", onEnd);
    };
    panel.addEventListener("transitionend", onEnd);
  });
};

const initChat = () => {
  const widget = $("#chatWidget");
  const fab = $("#chatFab");
  const panel = $("#chatPanel");
  const closeBtn = $("#chatClose");
  const body = $("#chatBody");
  const form = $("#chatForm");
  const input = $("#chatInput");
  if (!widget || !fab || !panel || !body || !form || !input) return;

  const agentAvatar =
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=80&q=80";

  const scrollToEnd = () => {
    body.scrollTop = body.scrollHeight;
  };

  const addMsg = ({ from, text }) => {
    const d = new Date();
    const time = formatTime(d);
    const el = document.createElement("div");
    el.className = `msg ${from === "bot" ? "msg--bot" : "msg--me"}`;
    const avatar =
      from === "bot"
        ? `<span class="msg__avatar" aria-hidden="true"><img src="${agentAvatar}" alt="" /></span>`
        : "";
    el.innerHTML = `
      <div class="msg__bubble">${text}</div>
      <div class="msg__meta">
        ${avatar}
        <span>${from === "bot" ? "Hỗ trợ" : "Bạn"}</span>
        <span aria-hidden="true">·</span>
        <span>${time}</span>
      </div>
    `;
    body.appendChild(el);
    scrollToEnd();
  };

  const findCarByText = (q) => {
    const t = q.toLowerCase();
    return cars.find((c) => t.includes(c.id.toLowerCase()) || t.includes(c.name.toLowerCase()));
  };

  const botReply = (userText) => {
    const q = userText.toLowerCase();
    const car = findCarByText(q);
    if (q.includes("xin chào") || q.includes("chào") || q.includes("hello")) {
      return "Xin chào quý khách. Bạn cần tư vấn mẫu xe nào?";
    }
    if (q.includes("giá") || q.includes("bao nhiêu") || q.includes("gia xe")) {
      if (car) return `Giá tham khảo ${car.name}: <strong>${formatVND(car.price)}</strong>. Bạn muốn nhận báo giá lăn bánh hay trả góp?`;
      const top = cars
        .slice(0, 4)
        .map((c) => `${c.name}: <strong>${formatVND(c.price)}</strong>`)
        .join("<br />");
      return `Bạn muốn hỏi giá mẫu nào? Dưới đây là một số mẫu phổ biến:<br />${top}`;
    }
    if (q.includes("trả góp") || q.includes("tra gop") || q.includes("lãi suất") || q.includes("lai suat")) {
      return "Trả góp lãi suất từ <strong>3.9%</strong>. Hồ sơ thường gồm CCCD/CMND + chứng minh thu nhập. Bạn muốn trả trước bao nhiêu %?";
    }
    if (q.includes("bảo hành") || q.includes("bao hanh")) {
      return "Bảo hành tiêu chuẩn <strong>3 năm / 100.000 km</strong> (tùy điều kiện đến trước). Bạn muốn tư vấn lịch bảo dưỡng định kỳ không?";
    }
    if (q.includes("lái thử") || q.includes("lai thu")) {
      return `Bạn có thể đặt lịch lái thử ngay tại mục <a href="#testdrive">Đặt lịch lái thử</a>. Cho mình xin mẫu xe, ngày và showroom bạn muốn.`;
    }
    if (car) {
      return `Mẫu <strong>${car.name}</strong> hiện có giá tham khảo <strong>${formatVND(car.price)}</strong>. Bạn quan tâm trả góp hay nhận báo giá lăn bánh?`;
    }
    return "Mình có thể hỗ trợ về giá xe, trả góp, bảo hành, lái thử. Bạn cần tư vấn nội dung nào?";
  };

  const open = () => {
    widget.classList.add("is-open");
    widget.setAttribute("aria-hidden", "false");
    fab.setAttribute("aria-expanded", "true");
    input.focus({ preventScroll: true });
  };

  const close = () => {
    widget.classList.remove("is-open");
    widget.setAttribute("aria-hidden", "true");
    fab.setAttribute("aria-expanded", "false");
    fab.focus({ preventScroll: true });
  };

  fab.addEventListener("click", () => (widget.classList.contains("is-open") ? close() : open()));
  if (closeBtn) closeBtn.addEventListener("click", close);

  const seed = () => {
    if (body.childElementCount) return;
    addMsg({ from: "bot", text: "Xin chào quý khách" });
    addMsg({ from: "bot", text: "Bạn cần tư vấn mẫu xe nào?" });
  };

  seed();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = String(input.value || "").trim();
    if (!text) return;
    input.value = "";
    addMsg({ from: "me", text: text.replace(/</g, "&lt;").replace(/>/g, "&gt;") });
    window.setTimeout(() => addMsg({ from: "bot", text: botReply(text) }), 520);
  });
};

const initThemeToggle = () => {
  const initial = getInitialTheme();
  setTheme(initial);

  const toggle = () => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  const btn = $("#themeToggle");
  const btnMobile = $("#themeToggleMobile");
  if (btn) btn.addEventListener("click", toggle);
  if (btnMobile) btnMobile.addEventListener("click", toggle);
};

const initLoader = () => {
  const loader = $("#loader");
  if (!loader) return;
  window.addEventListener("load", () => {
    window.setTimeout(() => loader.classList.add("is-hidden"), 250);
  });
};

const initYear = () => {
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());
};

const initReducedMotion = () => {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) return;
  document.documentElement.style.scrollBehavior = "auto";
};

document.addEventListener("DOMContentLoaded", () => {
  initReducedMotion();
  initThemeToggle();
  initLoader();
  initModalSystem();
  initHeader();
  initScrollSpy();
  initDrawer();
  initHeroSlider();
  renderCars();
  renderFeatured();
  initFeaturedNav();
  renderReviews();
  initFAQ();
  initCompare();
  initToTop();
  initForms();
  initChat();
  initYear();
});
