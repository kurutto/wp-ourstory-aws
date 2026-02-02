'use strict';

(function(){
  let pageTop = document.getElementById('page-top');
  pageTop.addEventListener('click',function(){
    let startPosition = window.pageYOffset || window.scrollY;
    let goalPosition = 0;
    let currentPosition = startPosition;
    let speed = 0.3;
    let delay = 20;
    let halfPosition = (startPosition - goalPosition) / 2;
    let scroll = setInterval(
      function(){
        currentPosition -= (currentPosition > halfPosition) ? (1 + startPosition - currentPosition) * speed : currentPosition * speed;
        window.scroll(0,currentPosition);
        if(currentPosition < 1){
          clearInterval(scroll);
        }
      }
    ,delay);
  },false);
}).call(this);
  