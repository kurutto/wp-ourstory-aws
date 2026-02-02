'use strict';

import { Modal } from "./module/modal.js";

(function(){
  let modal01 = new Modal('modal-link','modal','modal-back','modal-open','modal-close');
  modal01.modalOpenClose();
}).call(this);