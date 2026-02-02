import { showMore } from "/ourstory/module/js/showMore.js";

(function () {
  const showMoreItems = document.querySelectorAll(".c-show-more:not(.-scroll)");
  showMoreItems.forEach((showMoreItem) => {
    showMore(showMoreItem, "OPEN", "CLOSE", false);
  });
  const showMoreScrollItems = document.querySelectorAll(".c-show-more.-scroll");
  showMoreScrollItems.forEach((showMoreScrollItem) => {
    showMore(showMoreScrollItem, "開く", "閉じる", true);
  });
})();
