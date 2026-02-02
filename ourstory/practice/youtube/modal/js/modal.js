

import { Modal } from "./module/modal.js";

window.addEventListener('load',function(){
  let main = document.querySelector('main');
  main.addEventListener('click',function(e){
    if(e.target.dataset.modal){
      new Modal(e.target);
    }
  },false);}
,false);
  