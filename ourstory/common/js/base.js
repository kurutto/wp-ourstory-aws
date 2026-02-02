'use strict';

//ナビゲーション
document.addEventListener('DOMContentLoaded',function(){
  var navBtn = document.querySelector('.c-nav__btn');
  var navBack = document.querySelector('.c-nav__back');
  var nav = document.querySelector('.c-nav');
  navBtn.addEventListener('click',function(){
    if(this.classList.contains('is-open')){
      navClose();
    }else{
      navOpen();
    }
  },false);
  navBack.addEventListener('click',function(){
    if(this.classList.contains('is-open')){
      navClose();
    }else{
      navOpen();
    }
  },false);
  window.addEventListener('resize',navClose,false);
  nav.addEventListener('click',navClose,false);
  function navClose(){
    navBtn.classList.remove('is-open');
    navBack.classList.remove('is-open');
    nav.classList.remove('is-active');
  }
  function navOpen(){
    navBtn.classList.add('is-open');
    navBack.classList.add('is-open');
    nav.classList.add('is-active');
  }
},false);