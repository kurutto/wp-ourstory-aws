export const showMore = (item, openText, closeText, scroll) => {
  const showMoreBtn = item.querySelector(".c-show-more--btn");
  const showMoreBody = item.querySelector(".c-show-more--body");

  showMoreBtn.addEventListener("click", () => {
    if (item.classList.contains("is-open")) {
      item.classList.remove("is-open");
      showMoreBtn.textContent = openText;
      if (scroll) {
        const showMoreBodyH = showMoreBody.offsetHeight;
        scrollBy(0, -showMoreBodyH);
      }
    } else {
      item.classList.add("is-open");
      showMoreBtn.textContent = closeText;
    }
  });
};
