export const tabNav = (root) => {
  const tabs = root.querySelectorAll(".c-tab-nav--tab");
  const contents = root.querySelectorAll(".c-tab-nav--content");
  root.addEventListener("click", (e) => {
    const tab = e.target.closest(".c-tab-nav--tab");
    if (!tab) return;

    tabs.forEach((item) => {
      item.classList.remove("is-current");
    });
    tab.classList.add("is-current");
    const target = tab.dataset.target;
    contents.forEach((content) => {
      content.classList.toggle("is-current", content.dataset.id === target);
    });
  });
};
