'use strict';

export class Modal{
  constructor(linkClass,datasetName,backAreaClass,openClass,closeClass){
    this.modalLinks = document.getElementsByClassName(linkClass);
    this.datasetName = datasetName;
    this.modalBack = backAreaClass;
    this.modalOpen = openClass;
    this.modalClose = closeClass;
  }
  modalOpenClose(){
    for(let modalLink of this.modalLinks){
      let modalId = modalLink.dataset[this.datasetName];
      let modalBox = document.getElementById(modalId);
      modalLink.addEventListener('click',()=>{
        modalBox.classList.add(this.modalOpen);
      });
      let modalClose = modalBox.getElementsByClassName(this.modalClose);
      modalClose[0].addEventListener('click',()=>{
        modalBox.classList.remove(this.modalOpen);
      });
      let modalBack = modalBox.getElementsByClassName(this.modalBack);
      modalBack[0].addEventListener('click',()=>{
        modalBox.classList.remove(this.modalOpen);
      });
    }
  }
}