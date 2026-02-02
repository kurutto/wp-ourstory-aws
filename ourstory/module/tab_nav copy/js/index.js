'use strict';

document.addEventListener('DOMContentLoaded',function(){
  let tabNav = document.getElementById('tab-nav');
  let tab = document.getElementsByClassName('tab');
  let tabContents = document.getElementsByClassName('tab-contents');
  let tabLen = tab.length;
  let contentsId;
  tabNav.addEventListener('click',function(e){
    let target = e.target;
    if(target.classList.contains('tab')){
      for(let i=0;i<tabLen;i++){
        tab[i].classList.remove('current');
        tabContents[i].classList.remove('current');
      }
      target.classList.add('current');
      contentsId = target.dataset.contents;
      document.getElementById(contentsId).classList.add('current');
    }
  },false);
},false);