import { modal } from "/ourstory/module/js/modal.js";
import { youtubeModal } from "/ourstory/module/js/youtubeModal.js";

const modalItems = document.querySelectorAll(".c-modal__btn__item");
const closeTxt = "×";
modalItems.forEach((modalItem) => {
  modal(modalItem, closeTxt);
});
youtubeModal();
