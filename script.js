const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".desktop-nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".cat-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.type !== filter);
    });
  });
});

const modal = document.querySelector(".donate-modal");
document.querySelectorAll(".donate-open").forEach((button) => {
  button.addEventListener("click", () => modal.showModal());
});
document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

document.querySelectorAll(".amounts button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".amounts .selected")?.classList.remove("selected");
    button.classList.add("selected");
    document.querySelector(".modal-donate").href =
      `https://www.paypal.com/paypalme/marcy567/${button.dataset.amount.replace("$", "")}`;
  });
});

