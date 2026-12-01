(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Staging / Slow-in-out / Follow-through：滚动入场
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

  // Anticipation：按钮按下前轻微蓄力（非 reduce）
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
        hint.textContent = "已复制 clone 命令";
      } catch {
        input.select();
        hint.textContent = "请手动复制";
      }
    });
  }
})();
