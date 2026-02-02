import { getViewport, onViewportChange } from "/ourstory/module/js/viewport.js";

export const tabNavPC = (root, breakPoint) => {
  const tabsWrap = root.querySelector(".c-tab-nav-pc--tabs-wrap");
  const tabs = root.querySelectorAll(".c-tab-nav-pc--tab");
  let tabCurrentTxt = root.querySelector(
    ".c-tab-nav-pc--tab.is-current"
  ).textContent;
  const contents = root.querySelectorAll(".c-tab-nav-pc--content");
  let btnFlg = false;
  const changeBtnSet = (width) => {
    if (breakPoint > width && btnFlg === false) {
      const changeBtn = document.createElement("p");
      changeBtn.setAttribute("class", "c-tab-nav-pc--change-btn");
      const changeBtnInner = document.createElement("button");
      changeBtnInner.textContent = tabCurrentTxt;
      changeBtn.appendChild(changeBtnInner);
      root.prepend(changeBtn);
      btnFlg = true;
    } else if (breakPoint > width && btnFlg === true) {
      root.querySelector(".c-tab-nav-pc--change-btn button").textContent =
        tabCurrentTxt;
      return;
    } else if (breakPoint <= width && btnFlg === true) {
      root.querySelector(".c-tab-nav-pc--change-btn").remove();
      btnFlg = false;
    }
  };
  changeBtnSet();
  onViewportChange((viewport) => {
    tabsWrap.classList.remove("is-open");
    changeBtnSet(viewport.width);
  });

  root.addEventListener("click", (e) => {
    if (e.target.closest(".c-tab-nav-pc--change-btn")) {
      tabsWrap.classList.toggle("is-open");
    }
    const tab = e.target.closest(".c-tab-nav-pc--tab");
    if (tab) {
      tabs.forEach((item) => {
        item.classList.remove("is-current");
      });
      tab.classList.add("is-current");
      if (breakPoint > getViewport().width) {
        tabCurrentTxt = tab.textContent;
        changeBtnSet(getViewport().width);
      }
      const target = tab.dataset.target;
      contents.forEach((content) => {
        content.classList.toggle("is-current", content.dataset.id === target);
      });
      tabsWrap.classList.remove("is-open");
    }
  });
};
