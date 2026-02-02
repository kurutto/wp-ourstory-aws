'use strict';

import { Modal } from "./module/modal.js";

(function(){
  let modalLinks = document.getElementsByClassName('modal-link');
  for(let modalLink of modalLinks){
    new Modal(modalLink);
  }
}).call(this);