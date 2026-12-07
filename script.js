const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("is-open", !expanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}

const previewForm = document.querySelector("#preview-form");

if (previewForm) {
  const params = new URLSearchParams(window.location.search);
  const requestedType = params.get("type");
  const interest = previewForm.elements.namedItem("interest");
  if (interest && ["seller", "shopper"].includes(requestedType)) {
    interest.value = requestedType;
  }

  const showDemoConfirmation = () => {
    if (!previewForm.reportValidity()) return;

    window.location.assign("success.html");
  };

  previewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    showDemoConfirmation();
  });
  document.querySelector("#demo-submit")?.addEventListener("click", showDemoConfirmation);
}
