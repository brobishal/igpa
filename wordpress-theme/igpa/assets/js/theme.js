(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const PRIMARY = "relative overflow-hidden border-transparent bg-primary text-primary-foreground duration-300 before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-white/30 before:to-transparent before:opacity-0 before:transition-all before:duration-700 hover:-translate-y-0.5 hover:bg-deep hover:shadow-button hover:before:translate-x-[450%] hover:before:opacity-100 motion-reduce:before:hidden motion-reduce:hover:translate-y-0".split(" ");
  const OUTLINE = "border-border bg-background duration-300 hover:-translate-y-0.5 hover:border-maroon hover:bg-blush hover:text-deep hover:shadow-button-soft motion-reduce:hover:translate-y-0 aria-expanded:bg-muted aria-expanded:text-foreground".split(" ");
  const press = (button, on) => {
    button.setAttribute("aria-pressed", on);
    button.classList.remove(...(on ? OUTLINE : PRIMARY));
    button.classList.add(...(on ? PRIMARY : OUTLINE));
  };

  // Header shadow once the page has moved.
  const header = $("[data-site-header]");
  const onScroll = () => {
    const scrolled = window.scrollY > 96;
    header.classList.toggle("shadow-[0_12px_32px_-22px_rgba(53,9,11,0.7)]", scrolled);
    header.toggleAttribute("data-scrolled", scrolled);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Figures on the home page count up when they scroll into view.
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && "IntersectionObserver" in window) {
    $$("[data-count]:not([data-events-slider])").forEach((el) => {
      const [, number, suffix] = el.dataset.count.match(/^(\d+)(.*)$/) ?? [];
      if (!number) return;
      const io = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / 1400, 1);
          el.textContent = Math.round(Number(number) * (1 - Math.pow(1 - t, 4))) + suffix;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      io.observe(el);
    });
  }

  // Events on the home page: three cards show; the list slides up by itself and loops.
  $$("[data-events-slider]").forEach((box) => {
    const list = $("[data-events-list]", box);
    const n = Number(box.dataset.count);
    const slides = n > 3;
    let idx = 0;
    let paused = false;
    const go = (i, animate = true) => {
      list.style.transition = animate ? "" : "none";
      list.style.translate = `0 calc(${i} * -9rem)`;
      idx = i;
    };
    const next = () => go(Math.min(idx + 1, n));
    const prev = () => {
      if (idx > 0) return go(idx - 1);
      go(n, false);
      requestAnimationFrame(() => requestAnimationFrame(() => go(n - 1)));
    };
    list.addEventListener("transitionend", () => {
      if (idx >= n) go(idx - n, false);
    });
    if (!slides) return;
    $("[data-events-next]", box)?.addEventListener("click", next);
    $("[data-events-prev]", box)?.addEventListener("click", prev);
    box.addEventListener("mouseenter", () => (paused = true));
    box.addEventListener("mouseleave", () => (paused = false));
    box.addEventListener("focusin", () => (paused = true));
    box.addEventListener("focusout", () => (paused = false));
    if (!reduced) setInterval(() => !paused && next(), 4000);
  });
  // Eased mouse-wheel scrolling (Lenis). Touch screens and reduced motion keep the browser's own scrolling.
  if (!reduced && window.Lenis) {
    new window.Lenis({ autoRaf: true, anchors: true, autoToggle: true, allowNestedScroll: true, stopInertiaOnNavigate: true, lerp: 0.12 });
  }

  // Blocks fade up as they scroll into view, on every page. Nothing is hidden in the HTML, so the page still reads without JavaScript.
  if (!reduced && "IntersectionObserver" in window && el_animate()) {
    const home = document.body.classList.contains("home") || document.body.classList.contains("page-template-page-ne");
    const rise = home ? 48 : 16;
    const blocks = $$("#main .wrap > *").flatMap((block) => {
      const group = block.children.length > 1 && (block.matches("ul, ol") || getComputedStyle(block).display === "grid");
      return (group ? [...block.children] : [block]).filter((el) => !el.matches("[class*='hero-']"));
    });
    blocks.forEach((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      // Leave what is already on screen alone: hiding it now would make it blink.
      if (bottom < 0 || top < window.innerHeight) return;
      el.style.opacity = "0";
      el.style.transform = `translateY(${rise}px)`;
      const delay = ([...el.parentElement.children].indexOf(el) % 4) * (home ? 120 : 50);
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries[0].isIntersecting) return;
          io.disconnect();
          el.animate(
            [{ opacity: 0, transform: `translateY(${rise}px)` }, { opacity: 1, transform: "translateY(0)" }],
            { duration: home ? 800 : 450, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
          ).finished.then(() => {
            el.style.removeProperty("opacity");
            el.style.removeProperty("transform");
          });
          el.style.removeProperty("opacity");
          el.style.removeProperty("transform");
        },
        { rootMargin: home ? "0px 0px -80px 0px" : "0px 0px 80px 0px" }
      );
      io.observe(el);
    });
  }
  function el_animate() {
    return typeof Element.prototype.animate === "function";
  }
  // Mega menu. Short delays stop the panel flashing as the pointer crosses the menu.
  let open = null;
  let timer;
  const SHOWN = ["visible", "translate-y-0", "opacity-100"];
  const GONE = ["invisible", "-translate-y-1", "opacity-0"];
  const set = (item, on) => {
    const panel = $("[data-mega-panel]", item);
    panel.classList.remove(...(on ? GONE : SHOWN));
    panel.classList.add(...(on ? SHOWN : GONE));
    $("[data-mega-link]", item).classList.toggle("bg-white/12", on);
    $("[data-mega-link] svg", item).classList.toggle("rotate-180", on);
    $("[data-mega-link] svg", item).classList.toggle("opacity-100", on);
  };
  const instant = (item, on) => $("[data-mega-panel]", item).classList.toggle("transition-none", on);
  const show = (item, wait) => {
    clearTimeout(timer);
    if (open) {
      // Moving between menus swaps the content with no fade.
      if (open !== item) {
        instant(open, true);
        instant(item, true);
        set(open, false);
        set(item, true);
        open = item;
      }
      return;
    }
    timer = setTimeout(() => {
      instant(item, false);
      set(item, true);
      open = item;
    }, wait);
  };
  const hide = (wait) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!open) return;
      instant(open, false);
      set(open, false);
      open = null;
    }, wait);
  };
  $$("[data-mega]").forEach((item) => {
    item.addEventListener("mouseenter", () => show(item, 100));
    item.addEventListener("mouseleave", () => hide(200));
    item.addEventListener("focusin", () => show(item, 0));
    item.addEventListener("focusout", (e) => {
      if (!item.contains(e.relatedTarget)) hide(0);
    });
    item.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hide(0);
    });
  });

  // Search drop-down.
  const searchPanel = $("[data-search-panel]");
  const toggles = $$("[data-search-toggle]");
  const setSearch = (on) => {
    searchPanel.hidden = !on;
    toggles.forEach((b) => {
      b.setAttribute("aria-expanded", on);
      $("[data-open-icon]", b).hidden = on;
      $("[data-close-icon]", b).hidden = !on;
    });
    if (on) $("input", searchPanel).focus();
  };
  toggles.forEach((b) => b.addEventListener("click", () => setSearch(searchPanel.hidden)));

  // Mobile menu.
  const sheet = $("[data-sheet]");
  const opener = $("[data-sheet-open]");
  const setSheet = (on) => {
    sheet.hidden = !on;
    opener.setAttribute("aria-expanded", on);
    document.body.style.overflow = on ? "hidden" : "";
    $$("#main, footer, [data-site-header]").forEach((el) => (el.inert = on));
    (on ? $("[aria-label=Close]", sheet) : opener).focus();
  };
  opener.addEventListener("click", () => setSheet(true));
  $$("[data-sheet-close]").forEach((el) => el.addEventListener("click", () => setSheet(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !sheet.hidden) setSheet(false);
  });

  // Copy buttons.
  $$("[data-copy]").forEach((button) => {
    const label = $("[data-copy-label]", button);
    const original = label.textContent;
    const state = (done) => {
      label.textContent = done ? "Copied" : original;
      $("[data-copy-icon]", button).hidden = done;
      $("[data-check-icon]", button).hidden = !done;
    };
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(button.dataset.copy);
      state(true);
      setTimeout(() => state(false), 2000);
    });
  });

  // Newsletter sign-up.
  $$("[data-subscribe]").forEach((form) => {
    const status = $("[role=status]", form);
    const button = $("button[type=submit]", form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      button.disabled = true;
      button.textContent = "Sending…";
      status.textContent = "";
      let ok = false;
      let message = "We could not reach the server. Please try again.";
      try {
        const res = await fetch(window.igpa.subscribe, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: data.get("email"), lists: ["monthly", "publications", "events"].filter((k) => data.has(k)) }),
        });
        ({ message } = await res.json());
        ok = res.ok;
      } catch {}
      status.className = ok ? "mt-3 font-semibold text-maroon" : "mt-3 text-destructive";
      status.textContent = message;
      button.disabled = false;
      button.textContent = "Subscribe";
    });
  });

  // Contact form.
  $$("[data-contact]").forEach((form) => {
    const status = $("[role=status]", form);
    const button = $("button[type=submit]", form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      button.disabled = true;
      status.textContent = "Sending…";
      let message = "We could not reach the server. Please try again.";
      try {
        const res = await fetch(window.igpa.contact, { method: "POST", body: new FormData(form) });
        ({ message } = await res.json());
        if (res.ok) form.reset();
      } catch {}
      window.turnstile?.reset();
      status.textContent = message;
      button.disabled = false;
    });
  });

  // Publication filters. They live in the address, so a filtered list can be shared.
  const library = $("[data-library]");
  if (library) {
    const query = $("[data-query]", library);
    const sort = $("[data-sort]", library);
    const clear = $("[data-clear]", library);
    const boxes = $$("input[type=checkbox]", library);
    const pills = $$("[data-type-pick]", library);
    const menus = $$("[data-filter]", library);
    const chips = $("[data-chips]", library);
    const featured = $("[data-featured]", library);
    const list = $("[data-list]", library);
    const rows = $$("li", list);
    const params = new URLSearchParams(location.search);
    query.value = params.get("q") ?? "";
    sort.value = params.get("sort") ?? "newest";
    let type = params.get("type") ?? "";
    boxes.forEach((b) => (b.checked = params.getAll(b.name).includes(b.value)));

    const apply = (save) => {
      const picked = {};
      boxes.filter((b) => b.checked).forEach((b) => (picked[b.name] ??= []).push(b.value));
      // Everything except the type, so each type button can show how many items it would list.
      const matching = rows.filter(
        (row) =>
          row.dataset.text.toLowerCase().includes(query.value.toLowerCase()) &&
          Object.entries(picked).every(([key, values]) => {
            const has = key === "area" || key === "author" ? row.dataset[key].split(" ") : [row.dataset[key]];
            return values.some((v) => has.includes(v));
          }),
      );
      const results = matching.filter((row) => !type || row.dataset.type === type);
      results.sort((a, b) =>
        sort.value === "az"
          ? a.dataset.title.localeCompare(b.dataset.title)
          : a.dataset.date.localeCompare(b.dataset.date) * (sort.value === "oldest" ? 1 : -1),
      );

      const next = new URLSearchParams();
      if (query.value) next.set("q", query.value);
      if (sort.value !== "newest") next.set("sort", sort.value);
      if (type) next.set("type", type);
      boxes.filter((b) => b.checked).forEach((b) => next.append(b.name, b.value));

      const top = featured && !next.size;
      rows.forEach((row) => (row.hidden = !results.includes(row) || (top && row === results[0])));
      results.forEach((row) => list.append(row));
      if (featured) featured.hidden = !top;

      pills.forEach((pill) => {
        const value = pill.dataset.typePick;
        pill.setAttribute("aria-pressed", value === type);
        $("[data-type-count]", pill).textContent = matching.filter((row) => !value || row.dataset.type === value).length;
      });
      $$("[data-picked]", library).forEach((badge) => {
        const count = picked[badge.dataset.picked]?.length ?? 0;
        badge.textContent = count;
        badge.hidden = !count;
      });
      chips.replaceChildren(
        ...boxes
          .filter((b) => b.checked)
          .map((box) => {
            const chip = $("[data-chip]", library).content.firstElementChild.cloneNode(true);
            $("[data-chip-label]", chip).textContent = box.dataset.label;
            chip.addEventListener("click", () => {
              box.checked = false;
              apply(true);
            });
            return chip;
          }),
      );
      $("[data-count]", library).textContent = `${results.length} of ${rows.length} items`;
      $("[data-empty]", library).hidden = results.length > 0;
      clear.hidden = !next.size;
      if (save) history.replaceState(null, "", next.size ? `?${next}` : location.pathname);
    };

    query.addEventListener("input", () => apply(true));
    sort.addEventListener("change", () => apply(true));
    boxes.forEach((b) => b.addEventListener("change", () => apply(true)));
    pills.forEach((pill) =>
      pill.addEventListener("click", () => {
        type = pill.dataset.typePick;
        apply(true);
      }),
    );
    clear.addEventListener("click", () => {
      query.value = "";
      sort.value = "newest";
      type = "";
      boxes.forEach((b) => (b.checked = false));
      apply(true);
    });
    // Drop-downs close on a click elsewhere or Escape.
    document.addEventListener("click", (e) => menus.forEach((m) => m.contains(e.target) || (m.open = false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") menus.forEach((m) => (m.open = false));
    });
    apply(false);
  }

  // Projects by focus area.
  $$("[data-project-filter]").forEach((root) => {
    const buttons = $$("button[data-area]", root);
    const items = $$("[data-areas]", root);
    buttons.forEach((button) =>
      button.addEventListener("click", () => {
        buttons.forEach((b) => press(b, b === button));
        const area = button.dataset.area;
        items.forEach((item) => (item.hidden = area !== "" && !item.dataset.areas.split(" ").includes(area)));
        $("[data-empty]", root).hidden = items.some((item) => !item.hidden);
      }),
    );
  });

  // Projects by province.
  $$("[data-provinces]").forEach((root) => {
    const buttons = $$("button[data-province]", root);
    buttons.forEach((button) =>
      button.addEventListener("click", () => {
        buttons.forEach((b) => press(b, b === button));
        $$("[data-province-panel]", root).forEach((p) => (p.hidden = p.dataset.provincePanel !== button.dataset.province));
      }),
    );
  });

  // Site search.
  const search = $("[data-search-results]");
  if (search) {
    const input = $("input", search);
    const run = () => {
      const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      let total = 0;
      $$("section", search).forEach((section) => {
        let shown = 0;
        $$("li", section).forEach((li) => {
          const match = words.length > 0 && words.every((w) => li.dataset.text.toLowerCase().includes(w));
          li.hidden = !match;
          shown += match;
        });
        section.hidden = !shown;
        total += shown;
      });
      $("[role=status]", search).textContent = words.length ? `${total} results` : "Type a word to search.";
    };
    input.value = new URLSearchParams(location.search).get("q") ?? "";
    input.addEventListener("input", () => {
      history.replaceState(null, "", `?q=${encodeURIComponent(input.value)}`);
      run();
    });
    run();
  }
})();
