'use strict';

function modal(toModalLink){
  let target = document.querySelector(toModalLink.getAttribute('href'));
  let overlay = document.getElementById('overlay');
  let close;
  modalOpen();

  function modalOpen(){
    toModalLink.addEventListener('click',(e)=>{
      e.preventDefault();
      close = document.createElement('div');
      close.setAttribute('id','modal-close');
      close.textContent = (document.documentElement.lang = 'ja' ? '閉じる' : 'close');
      target.append(close);
      target.classList.add('modal-open');
      overlay.classList.add('modal-open');
      overlay.addEventListener('click',()=>{
        modalClose();
      },false);
      close.addEventListener('click',()=>{
        modalClose();
      },false);
    },false);
  }
  function modalClose(){
    close.remove();
    target.classList.remove('modal-open');
    overlay.classList.remove('modal-open');
  }
}