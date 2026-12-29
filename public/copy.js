function addCopyButton(container, getCode) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "code-copy";
  button.textContent = "Copy";
  button.setAttribute("aria-live", "polite");
  let reset;
  const restore = () => {
    clearTimeout(reset);
    button.textContent = "Copy";
    button.removeAttribute("aria-label");
  };
  button.addEventListener("click", async () => {
    const code = getCode();
    restore();
    try {
      await navigator.clipboard.writeText(code.textContent.replace(/\n$/, ""));
      button.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Selected";
      button.setAttribute("aria-label", "Code selected. Use your keyboard to copy.");
    }
    reset = setTimeout(restore, 2000);
  });
  container.append(button);
}

for (const pre of document.querySelectorAll("main pre")) {
  const code = pre.querySelector("code");
  if (!code) continue;
  const source = pre.closest(".source-block");
  if (source) {
    const heading = source.querySelector(".file-heading");
    const actions = document.createElement("div");
    actions.className = "code-actions";
    const download = heading.querySelector("a");
    if (download) actions.append(download);
    addCopyButton(actions, () => code);
    heading.append(actions);
  } else {
    const block = document.createElement("div");
    block.className = "code-block";
    const toolbar = document.createElement("div");
    toolbar.className = "code-toolbar";
    const language = document.createElement("span");
    language.textContent = code.className.replace("language-", "") || "text";
    toolbar.append(language);
    addCopyButton(toolbar, () => code);
    pre.before(block);
    block.append(toolbar, pre);
  }
}
