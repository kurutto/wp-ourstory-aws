'use strict';

import { Modal } from "./module/modal.js";

(function(){
  let main = document.querySelector('main');
  main.addEventListener('click',function(e){
    if(e.target.dataset.modal){
      new Modal(e.target);
    }
  },false);
}).call(this);