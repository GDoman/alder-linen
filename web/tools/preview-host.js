// Esc closes the outer local preview unless an in-app modal is open.
window.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    window.parent !== window &&
    !event.defaultPrevented &&
    !document.querySelector('[aria-modal="true"]')
  ) window.parent.postMessage("alderlinen-demo:escape", window.location.origin);
});
