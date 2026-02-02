'use strict';

(function(){
  let modalLinks = document.getElementsByClassName('modal-link');
  for(let modalLink of modalLinks){
    let modalId = modalLink.dataset.modal;
    let modalBox = document.getElementById(modalId);
    let modalBack = modalBox.getElementsByClassName('modal-back');
    modalLink.addEventListener('click',function(){
      modalBox.classList.add('modal-open');
    },false);
    let modalClose = modalBox.getElementsByClassName('modal-close');
    modalClose[0].addEventListener('click',function(){
      modalBox.classList.remove('modal-open');
    },false);
    modalBack[0].addEventListener('click',function(){
      modalBox.classList.remove('modal-open');
    },false);

  }
}).call(this);