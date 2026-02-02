'use strict';

//UA判定
(function(){
  let browser;
  let body = document.getElementsByTagName('body');
  // isOLDIE
  if(navigator.userAgent.search(/msie [6.]|msie [7.]|msie [8.]|msie [9.]|msie [10.]/i) !=-1){
    body[0].classList.add('is-oldie');
  }

  // モダンブラウザ判定
  let uaLower = navigator.userAgent.toLowerCase();
  if(uaLower.indexOf('edge/') > -1){
    body[0].classList.add('is-edge');
  }else if(uaLower.indexOf('trident/7.0') > -1){
    body[0].classList.add('is-ie11');
  }else if(uaLower.indexOf('firefox') > -1){
    body[0].classList.add('is-firefox');
  }else if(uaLower.indexOf('chrome') > -1){
    body[0].classList.add('is-chrome');
  }else if(uaLower.indexOf('safari') > -1){
    body[0].classList.add('is-safari');
  }
  if(navigator.userAgent.search(/android/i) !=-1){
    body[0].classList.add('is-android');
  }
}).call(this);