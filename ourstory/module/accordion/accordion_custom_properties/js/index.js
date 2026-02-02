'use strict';

(function(){
  let accordionBtn = document.getElementById('accordion-btn');
  let accordionContents = document.getElementById('accordion-contents');
  let contentsH;
  let contentsHpx;
  accordionBtn.addEventListener('click',function(){
    contentsH = accordionContents.clientHeight;
    if(!accordionContents.classList.contains('active')){
      accordionContents.style.display = 'block';
      contentsHpx = accordionContents.clientHeight + 'px';
      accordionContents.style.setProperty('--contents-height-first','0px');
      accordionContents.style.setProperty('--contents-height-second',contentsHpx);
      accordionContents.classList.add('active');
      this.textContent = 'CLOSE';
    }else{
      accordionContents.classList.add('close');
      contentsHpx = contentsH + 'px'
      accordionContents.style.setProperty('--contents-height-first',contentsHpx);
      accordionContents.style.setProperty('--contents-height-second','0px');
      this.textContent = 'OPEN';
    }
  },false);
  accordionContents.addEventListener('animationend',function(){
    if(accordionContents.classList.contains('close')){
      accordionContents.style.setProperty('--contents-height-first','');
      accordionContents.style.setProperty('--contents-height-second','');
      accordionContents.style.display = '';
      accordionContents.classList.remove('active');
      accordionContents.classList.remove('close');
    }
  },false);
}).call(this);