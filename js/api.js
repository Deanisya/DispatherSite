(() => {
  "use strict";

  const feedback = document.createElement("span");
  feedback.className = "sr-only";
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");
  document.body.append(feedback);

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    let timer;
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.dataset.copyTarget);
      if (!target) return;
      window.clearTimeout(timer);
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(target.textContent);
        button.textContent = "Скопировано";
        button.dataset.copied = "true";
        feedback.textContent = "Пример скопирован в буфер обмена";
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(target);
        selection?.removeAllRanges();
        selection?.addRange(range);
        target.focus();
        button.textContent = "Нажмите Ctrl+C / ⌘C";
        feedback.textContent = "Пример выделен. Скопируйте его сочетанием Ctrl+C или Command+C";
      }
      timer = window.setTimeout(() => {
        button.textContent = "Копировать";
        delete button.dataset.copied;
      }, 2600);
    });
  });
})();
