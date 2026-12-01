(() => {
  const THEME_KEY = "bt-marketing-theme";
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    if (themeMeta) themeMeta.content = next === "dark" ? "#0c0e12" : "#223d36";
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        next === "dark" ? "切换到浅色模式" : "切换到深色模式"
      );
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const cur = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodes = [...document.querySelectorAll("[data-reveal]")];
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((n) => io.observe(n));
  } else {
    nodes.forEach((n) => n.classList.add("is-in"));
  }

  if (!reduce) {
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("pointerdown", () => {
        btn.style.transform = "translateY(1px) scale(0.98)";
      });
      btn.addEventListener("pointerup", () => {
        btn.style.transform = "";
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  const copyBtn = document.getElementById("copyClone");
  const input = document.getElementById("cloneUrl");
  const hint = document.getElementById("copyHint");
  if (copyBtn && input) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(input.value);
        if (hint) hint.textContent = "已复制模版路径";
      } catch {
        input.select();
        if (hint) hint.textContent = "请手动复制";
      }
    });
  }
})();
