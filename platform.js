(function () {
  // Prevent duplicate initialization if this script is loaded more than once.
  if (window.__jsUniversityPlatformInitialized) return;
  window.__jsUniversityPlatformInitialized = true;

  const menuButton = document.getElementById("menuToggle");
  const navigation = document.getElementById("mainNav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });
  }

  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();
})();