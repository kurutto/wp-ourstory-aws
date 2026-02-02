import { modal } from "/ourstory/module/js/modal.js";

(function () {
  const modalItems = document.querySelectorAll(".c-modal__btn__item");
  const closeTxt = "閉じる";
  modalItems.forEach((modalItem) => {
    modal(modalItem, closeTxt);
  });
})();
