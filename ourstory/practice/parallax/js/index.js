'use strict';

(function(){
  let parallaxItem = document.getElementsByClassName('parallax-item');
  let parallaxItemLen = parallaxItem.length;
  let parallaxAmount = 0.1;
  let scrollTop;
  let windowH = window.innerHeight;
  for(let i = 0;i<parallaxItemLen;i++){
    let parallaxItemContainer = parallaxItem[i].parentElement;
    let containerTop = parallaxItemContainer.getBoundingClientRect().top + window.scrollY;
    let inContainerScrollTop;
    let parallaxTop;
    window.addEventListener('scroll',function(){
      scrollTop = window.scrollY;
      inContainerScrollTop = scrollTop + windowH - containerTop;
      parallaxTop = inContainerScrollTop * parallaxAmount * (-1);
      parallaxItem[i].style.transform = 'translateY(' + parallaxTop + 'px)';
    },false);
  }
}).call(this);