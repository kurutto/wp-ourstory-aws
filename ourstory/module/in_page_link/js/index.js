'use strict';

document.addEventListener('DOMContentLoaded',function(){
  let inPageLinks = document.querySelectorAll('a[href^="#"]');
  let len = inPageLinks.length;
  let header = document.getElementsByTagName('header');
  let headerH = header[0].clientHeight;
  window.addEventListener('resize',function(){
    headerH = header[0].clientHeight;
    console.log(headerH);
  },false);
  for (let i=0;i<len;i++){
    inPageLinks[i].addEventListener('click',function(e){
      e.preventDefault();
      let hash = this.hash;
      let id = hash.replace('#','');
      let elem = document.getElementById(id);
      let place = elem.offsetTop - headerH;
      window.scrollTo({
        top : place,
        left : 0,
        behavior : "smooth"
      });
    },false);
  }
},false);