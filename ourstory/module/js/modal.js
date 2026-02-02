export const modal = (modalItem, closeTxt) => {
  const target = document.getElementById(modalItem.dataset.modalId);
  const overlay = document.getElementById("c-overlay");
  let close;

  const modalOpen = () => {
    modalItem.addEventListener("click", (e) => {
      e.preventDefault();
      close = document.createElement("div");
      close.setAttribute("id", "c-modal__close");
      close.textContent = closeTxt;
      target.append(close);
      target.classList.add("modal-open");
      overlay.classList.add("modal-open");
      overlay.addEventListener(
        "click",
        () => {
          modalClose();
        },
        { once: true }
      );
      close.addEventListener(
        "click",
        () => {
          modalClose();
        },
        { once: true }
      );
    });
  };
  const modalClose = () => {
    close.remove();
    target.classList.remove("modal-open");
    overlay.classList.remove("modal-open");
  };
  modalOpen();
};
