const form = document.querySelector("form[data-mail-draft]");
if (form) {
  const draft = document.querySelector("#draft-link");
  const result = document.querySelector("#draft-result");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const subject = encodeURIComponent(form.dataset.subject);
    const body = [
      "Имя: " + values.get("name"),
      "Почта: " + values.get("email"),
      "",
      values.get("message")
    ].join("\r\n");
    draft.href = form.action + "?subject=" + subject + "&body=" + encodeURIComponent(body);
    draft.hidden = false;
    result.textContent = "Черновик готов.";
    draft.focus();
  });
  form.addEventListener("input", () => {
    draft.hidden = true;
    draft.removeAttribute("href");
    result.textContent = "";
  });
}
