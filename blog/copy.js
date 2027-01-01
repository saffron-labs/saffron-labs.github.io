// The Copy button on a prompt box. If copying is blocked, the prompt is selected so it can be copied by hand.
for (const box of document.querySelectorAll(".prompt")) {
  const button = box.querySelector(".copy"), text = box.querySelector("pre");
  let timer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    let done = false;
    try {
      await navigator.clipboard.writeText(text.textContent);
      done = true;
    } catch {
      getSelection().selectAllChildren(text);
      try { done = document.execCommand("copy"); } catch {}
      if (done) getSelection().removeAllRanges();
    }
    button.textContent = done ? "Copied" : "Selected, copy it now";
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = "Copy"; }, 2500);
  });
}
