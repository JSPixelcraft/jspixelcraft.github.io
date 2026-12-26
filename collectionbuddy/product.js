(() => {
  const video = document.getElementById("cb-trailer");
  const playButton = document.querySelector(".cb-trailer-play");
  const lang = () => document.documentElement.lang === "en" ? "en" : "de";
  const syncPoster = () => {
    if (!video) return;
    const value = video.dataset[lang() === "en" ? "enPoster" : "dePoster"];
    if (value && video.getAttribute("poster") !== value) {
      video.pause();
      video.setAttribute("poster", value);
      if (playButton) playButton.hidden = false;
    }
  };
  new MutationObserver(syncPoster).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  syncPoster();
  if (video && playButton) {
    playButton.addEventListener("click", () => video.play().catch(() => { playButton.hidden = false; }));
    video.addEventListener("play", () => { playButton.hidden = true; });
    video.addEventListener("ended", () => { playButton.hidden = false; });
  }

  // Enlarge actual app screenshots without leaving the product page.
  if (!("HTMLDialogElement" in window)) return;
  const dialog = document.createElement("dialog");
  dialog.className = "cb-image-dialog";
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "×";
  const picture = document.createElement("img");
  const caption = document.createElement("p");
  caption.id = "cb-image-caption";
  dialog.setAttribute("aria-labelledby", caption.id);
  dialog.append(close, picture, caption);
  document.body.append(dialog);
  let trigger = null;
  let previousOverflow = "";
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    document.body.style.overflow = previousOverflow;
    trigger?.focus();
    picture.removeAttribute("src");
  });
  document.querySelectorAll(".cb-image-button").forEach(button => button.addEventListener("click", () => {
    const source = button.querySelector("img");
    if (!source) return;
    trigger = button;
    picture.src = source.currentSrc || source.src;
    picture.alt = source.alt;
    caption.textContent = source.alt;
    close.setAttribute("aria-label", lang() === "en" ? "Close screenshot" : "Bild schließen");
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    close.focus();
  }));
})();
