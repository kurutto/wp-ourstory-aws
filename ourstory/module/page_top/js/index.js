'use strict';

(function(){
  let pageTop = document.getElementById('page-top');
  pageTop.addEventListener('click',function(){
    window.scroll({
      top : 0,
      left : 0,
      behavior : 'smooth'
    });
  },false);
}).call(this);
  