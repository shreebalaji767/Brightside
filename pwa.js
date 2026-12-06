(() => {
  const script = document.currentScript;
  const base = new URL(".", script ? script.src : location.href);
  const byId = id => document.getElementById(id);
  let installPrompt = null;
  const header = document.querySelector("header");
  const isLandingPage = /\/(?:index\.html)?$/.test(location.pathname);
  if (isLandingPage || document.body.classList.contains("landing-page")) {
    document.querySelectorAll(".pwa-install-button").forEach(button => button.remove());
  }\n  if (header) {
    const nav = header.querySelector("nav");
    if (nav) {
      if (!nav.id) nav.id = "siteNav";
      if (!header.querySelector(".mobile-menu-toggle, .menu-toggle")) {
        const toggle = document.createElement("button");
        toggle.className = "mobile-menu-toggle";
        toggle.type = "button";
        toggle.setAttribute("aria-label", "Open navigation");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
        toggle.addEventListener("click", () => {
          const open = nav.classList.toggle("mobile-open");
          toggle.setAttribute("aria-expanded", String(open));
          toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
          toggle.textContent = open ? "×" : "☰";
        });
        header.insertBefore(toggle, nav);
      }
      nav.addEventListener("click", event => {
        if (event.target.closest("a")) nav.classList.remove("mobile-open");
      });
    }
    if (!isLandingPage) {
    const install = document.createElement("button");
    install.className = "pwa-install-button";
    install.type = "button";
    install.textContent = "↓ Install app";
    install.setAttribute("aria-label", "Install JavaScript University app");
    install.addEventListener("click", async () => {
      if (installPrompt) {
        const promptEvent = installPrompt;
        installPrompt = null;
        try {
          promptEvent.prompt();
          const choice = await promptEvent.userChoice;
          install.hidden = true;
          if (choice.outcome === "accepted") showMessage("JavaScript University is being installed.");
          else showMessage("Installation was dismissed. Use your browser menu to install later.");
        } catch {
          install.hidden = false;
          showMessage("The install prompt could not be opened. Try your browser menu instead.");
        }
      } else {
        showMessage("To install: open your browser menu and choose “Install app” or “Add to Home Screen”.");
      }
    });
    const target = header.querySelector(".top-cta, .lab-label") || nav || header;
    target.insertAdjacentElement(target.matches(".top-cta,.lab-label") ? "beforebegin" : "afterend", install);
    if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) install.hidden = true;
    window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; install.hidden = false; });
    window.addEventListener("appinstalled", () => { install.hidden = true; showMessage("App installed. Welcome to the academy!"); });
    }
  }
  function showMessage(message) {
    let toast = byId("academyToast");
    if (!toast) { toast = document.createElement("div"); toast.id = "academyToast"; toast.className = "academy-toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast); }
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("visible"), 4200);
  }
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => navigator.serviceWorker.register(new URL("service-worker.js", base)).catch(() => {}));
  }
})();