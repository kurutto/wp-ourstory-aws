

import { Modal } from "./module/modal.js";

(function(){
  let main = document.getElementById('main');
  main.addEventListener('click',function(e){
    if(e.target.dataset.modal){
      new Modal(e.target);
    }
  },false);
}).call(this);