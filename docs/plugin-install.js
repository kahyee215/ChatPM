document.querySelectorAll('.pi-copy').forEach(button => {
  const panel = button.closest('.plugin-install');
  const prompt = panel.querySelector('.pi-prompt');
  const label = button.textContent;
  const zh = panel.lang === 'zh-CN';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      button.textContent = zh ? '已复制 ✓' : 'Copied ✓';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(prompt);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = zh ? '请手动复制选中文字' : 'Copy the selected text';
    }
    setTimeout(() => {button.textContent = label}, 3200);
  });
});
