const buttons = [...document.querySelectorAll(".tabs button")];
function select(id) {
  const match = buttons.find((button) => button.dataset.tab === id) || buttons[0];
  buttons.forEach((button) => {
    const active = button === match;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    select(button.dataset.tab);
    history.replaceState(null, "", "#" + button.dataset.tab);
  });
});
select(location.hash.replace("#", ""));
