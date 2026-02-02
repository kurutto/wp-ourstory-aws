'use strict';

export class Modal{
  constructor(toModalLink){
    this.toModalLink = toModalLink;
    this.target = document.querySelector(toModalLink.dataset.modal);
    this.overlay = document.getElementById('overlay');
    this.close;
    this.modalOpen();
  }
  modalOpen(){
    this.close = document.createElement('div');
    this.close.setAttribute('id','modal-close');
    this.close.textContent = '×'/*(document.documentElement.lang = 'ja' ? '閉じる' : 'close')*/;
    this.target.append(this.close);
    this.target.classList.add('modal-open');
    this.overlay.classList.add('modal-open');
    this.overlay.addEventListener('click',()=>{
      this.modalClose();
    },false);
    this.close.addEventListener('click',()=>{
      this.modalClose();
    },false);
  }
  modalClose(){
    this.close.remove();
    this.target.classList.remove('modal-open');
    this.overlay.classList.remove('modal-open');
  }
}