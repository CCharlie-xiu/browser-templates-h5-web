(() => {
  const btn = document.getElementById("copyClone");
  const input = document.getElementById("cloneUrl");
  const hint = document.getElementById("copyHint");
  if (!btn || !input) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(input.value);
      hint.textContent = "已复制 clone 命令";
    } catch {
      input.select();
      hint.textContent = "请手动复制输入框内容";
    }
  });
})();
