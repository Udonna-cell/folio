const loaderScreen = document.querySelector<HTMLElement>("section#load");

// OPTIMIZE: # Mind Organizer report — 2026-12-08 @@stabug due:2026-12-08
if (loaderScreen) {
  document.body.style.overflow = "hidden";

  const hideLoader = () => {
    loaderScreen.style.opacity = "0";
    loaderScreen.style.transition = "opacity 0.5s ease";
    setTimeout(() => {
      loaderScreen.style.display = "none";
      document.body.style.overflow = "auto";
    }, 500);
  };

  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader);
    // Fallback timer in case load event takes too long
    setTimeout(hideLoader, 5000);
  }
}