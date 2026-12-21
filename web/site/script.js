(() => {
  const pieces = {
    lune: {
      name: "Lune Sofa",
      finish: "Ivory bouclé",
      file: "lune.jpg",
      size: "185 × 92 × 73 cm",
      price: "$1,299",
      copy: "Two generous seats in a single curved silhouette. A fine looped weave gives the ivory upholstery its texture.",
    },
    reed: {
      name: "Reed Coffee Table",
      finish: "Oiled walnut",
      file: "reed.jpg",
      size: "90 × 90 × 36 cm",
      price: "$349",
      copy: "A round top floats above a fluted base. The soft edge leaves an easy path around the sofa.",
    },
    clay: {
      name: "Clay Table Lamp",
      finish: "Terracotta & linen",
      file: "clay.jpg",
      size: "34 × 34 × 51 cm",
      price: "$119",
      copy: "Light filters through a tapered linen shade and warms the unglazed ceramic base. Fits one E27 bulb.",
    },
  };
  const views = {
    browse: {
      file: "app-home.webp",
      alt: "Alder & Linen app home screen with room categories and a two-column catalogue.",
      label: "01 / The home screen",
    },
    chair: {
      file: "app-chair.webp",
      alt: "Alder & Linen details for the Moss Lounge Chair, with price, size, finish and quantity.",
      label: "02 / A piece in detail",
    },
    bag: {
      file: "app-bag.webp",
      alt: "Alder & Linen bag screen with selected furniture, quantities, delivery and total.",
      label: "03 / The bag",
    },
  };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!reduced.matches) document.body.classList.add("motion-ok");
  const modal = document.getElementById("piece-dialog");
  if (typeof modal.showModal === "function") {
    let source;
    let downOnBackdrop = false;
    for (const link of document.querySelectorAll(
      ".tile[data-piece], #pin-link",
    )) {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        source = link;
        const p = pieces[link.dataset.piece];
        const image = document.getElementById("piece-image");
        image.src = "assets/" + p.file;
        image.alt = p.name + " in " + p.finish;
        document.getElementById("piece-meta").textContent = p.finish;
        document.getElementById("piece-title").textContent = p.name;
        document.getElementById("piece-copy").textContent = p.copy;
        document.getElementById("piece-size").textContent = p.size;
        document.getElementById("piece-price").textContent = p.price;
        modal.showModal();
        document.documentElement.style.overflow = "hidden";
        modal.querySelector("[autofocus]").focus({ preventScroll: true });
      });
    }
    modal
      .querySelectorAll("[data-close]")
      .forEach((el) => el.addEventListener("click", () => modal.close()));
    modal.addEventListener("pointerdown", (e) => {
      downOnBackdrop = e.target === modal;
    });
    modal.addEventListener("click", (e) => {
      if (downOnBackdrop && e.target === modal) modal.close();
      downOnBackdrop = false;
    });
    modal.addEventListener("close", () => {
      document.documentElement.style.overflow = "";
      if (source?.id === "pin-link" && source.closest("[hidden]"))
        activePin?.focus({ preventScroll: true });
      else source?.focus({ preventScroll: true });
    });
  }
  const hero = document.querySelector(".hero");
  const card = document.getElementById("pin-card");
  const pins = [...document.querySelectorAll(".pin")];
  const pinLink = document.getElementById("pin-link");
  let activePin;
  function placeCard() {
    if (!activePin || card.hidden) return;
    const heroRect = hero.getBoundingClientRect();
    const pin = activePin.getBoundingClientRect();
    const x = pin.left - heroRect.left;
    const y = pin.top - heroRect.top;
    const w = card.offsetWidth,
      h = card.offsetHeight;
    const candidates = [
      [x + pin.width / 2 - w / 2, y - h - 5],
      [x + pin.width / 2 - w / 2, y + pin.height + 5],
      [x - w - 5, y + pin.height / 2 - h / 2],
      [x + pin.width + 5, y + pin.height / 2 - h / 2],
    ];
    const nearby = [...pins, document.querySelector(".hero-actions")].map((p) =>
      p.getBoundingClientRect(),
    );
    const fitted = candidates
      .map(([left, top], idx) => {
        const a = Math.max(12, Math.min(heroRect.width - w - 12, left));
        const b = Math.max(70, Math.min(heroRect.height - h - 16, top));
        const collisions = nearby.filter(
          (p) =>
            a + w > p.left - heroRect.left &&
            a < p.right - heroRect.left &&
            b + h > p.top - heroRect.top &&
            b < p.bottom - heroRect.top,
        ).length;
        return {
          a,
          b,
          score:
            collisions * 1000 +
            Math.max(
              0,
              -b - heroRect.top,
              b + heroRect.top + h - window.innerHeight,
            ) *
              3 +
            idx * 4 +
            Math.abs(a - left) * 0.13 +
            Math.abs(b - top),
        };
      })
      .sort((a, b) => a.score - b.score);
    const { a, b } = fitted[0];
    card.style.left = a + "px";
    card.style.top = b + "px";
    card.style.setProperty("--origin", x + pin.width / 2 - a + "px 100%");
  }
  function closeCard(returnFocus) {
    if (!activePin) return;
    card.hidden = true;
    activePin.setAttribute("aria-expanded", "false");
    if (returnFocus) activePin.focus({ preventScroll: true });
    activePin = null;
  }
  pins.forEach((pin) => {
    pin.setAttribute("aria-controls", card.id);
    pin.setAttribute("aria-expanded", "false");
    pin.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (activePin === pin) {
        closeCard(true);
        return;
      }
      closeCard(false);
      activePin = pin;
      const item = pieces[pin.dataset.piece];
      pin.setAttribute("aria-expanded", "true");
      document.getElementById("pin-title").textContent = item.name;
      document.getElementById("pin-price").textContent = item.price + " · Demo";
      document.getElementById("pin-photo").src = "assets/" + item.file;
      pinLink.dataset.piece = pin.dataset.piece;
      pinLink.href = "#" + pin.dataset.piece;
      card.hidden = false;
      placeCard();
      if (e.detail === 0) pinLink.focus({ preventScroll: true });
    });
  });
  document
    .getElementById("pin-close")
    .addEventListener("click", () => closeCard(true));
  document.addEventListener("click", (e) => {
    if (
      activePin &&
      !modal.open &&
      !modal.contains(e.target) &&
      !card.contains(e.target) &&
      !e.target.closest(".pin")
    )
      closeCard(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.open && activePin) closeCard(true);
  });
  window.addEventListener("resize", placeCard, { passive: true });

  const demo = document.getElementById("demo-dialog");
  const frame = demo.querySelector("iframe");
  const runtime = document.getElementById("demo-runtime");
  const launch = document.getElementById("demo-start");
  let launcher;
  if (typeof demo.showModal === "function") {
    document.querySelectorAll("[data-demo]").forEach((link) => {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        launcher = link;
        demo.showModal();
        document.documentElement.style.overflow = "hidden";
      });
    });
    if (window.location.protocol === "file:") {
      launch.hidden = true;
      demo.querySelector(".demo-window").hidden = true;
      document.getElementById("demo-file").hidden = false;
    }
    launch.addEventListener("click", () => {
      runtime.hidden = false;
      demo.classList.add("demo-runtime-on");
      if (!frame.hasAttribute("src")) frame.src = "demo/";
      frame.focus();
    });
    demo
      .querySelector("[data-demo-close]")
      .addEventListener("click", () => demo.close());
    let pointerDown = false;
    demo.addEventListener("pointerdown", (e) => {
      pointerDown = e.target === demo;
    });
    demo.addEventListener("click", (e) => {
      if (pointerDown && e.target === demo) demo.close();
      pointerDown = false;
    });
    demo.addEventListener("close", () => {
      document.documentElement.style.overflow = "";
      launcher?.focus({ preventScroll: true });
    });
    if (window.location.protocol !== "file:") {
      window.addEventListener("message", (e) => {
        if (
          e.origin === window.location.origin &&
          e.source === frame.contentWindow &&
          e.data === "alderlinen-demo:escape" &&
          demo.open
        )
          demo.close();
      });
    }
  }

  const stage = document.querySelector(".app-stage");
  let tiltFrame = 0;
  let pointer = { x: 0, y: 0 };
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduced.matches) return;
    pointer = { x: e.clientX, y: e.clientY };
    if (tiltFrame) return;
    tiltFrame = requestAnimationFrame(() => {
      tiltFrame = 0;
      const rect = stage.getBoundingClientRect();
      stage.style.setProperty(
        "--tilt-x",
        ((pointer.x - rect.left) / rect.width - 0.5) * 8 + "deg",
      );
      stage.style.setProperty(
        "--tilt-y",
        ((pointer.y - rect.top) / rect.height - 0.5) * -8 + "deg",
      );
    });
  });
  stage.addEventListener("pointerleave", () => {
    if (tiltFrame) cancelAnimationFrame(tiltFrame);
    tiltFrame = 0;
    stage.style.removeProperty("--tilt-x");
    stage.style.removeProperty("--tilt-y");
  });
  const chapters = document.querySelector(".chapters");
  const buttons = [...chapters.querySelectorAll("button")];
  const preview = document.getElementById("app-image");
  const caption = document.getElementById("app-caption");
  chapters.hidden = false;
  let revision = 0;
  buttons.forEach((button) =>
    button.addEventListener("click", async () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      const turn = ++revision;
      const view = views[button.dataset.screen];
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === button)),
      );
      const loader = new Image();
      loader.src = "assets/" + view.file;
      try {
        await loader.decode();
      } catch {
        /* Allows assignment on browsers without decode. */
      }
      if (turn !== revision) return;
      preview.src = loader.src;
      preview.alt = view.alt;
      caption.textContent = view.label;
      preview.getAnimations?.().forEach((a) => a.cancel());
      if (!reduced.matches)
        preview.animate([{ opacity: 0.55 }, { opacity: 1 }], {
          duration: 420,
          easing: "ease-out",
        });
    }),
  );
})();
