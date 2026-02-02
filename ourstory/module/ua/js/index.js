'use strict';

(function(){
  //スマートフォン、タブレット、パソコン判定
  let agent = window.navigator.userAgent.toLowerCase();
  let smartphone = (agent.indexOf('iphone') != -1) || (agent.indexOf('ipod') != -1) || ((agent.indexOf('android') != -1) && (agent.indexOf('mobile')) != -1) || (agent.indexOf('opera mini') != -1);
  let tablet = (agent.indexOf('ipad') != -1) || ((agent.indexOf('android') != -1) && (agent.indexOf('mobile') === -1));
  //iOS判定
  let ios = (agent.indexOf('ipad') != -1) || (agent.indexOf('iphone') != -1) || (agent.indexOf('ipad') != -1);
  //ブラウザ判定
  let edge = (agent.indexOf('edg') != -1);
  let chrome;
  if(ios){
    chrome = (agent.indexOf('crios') != -1);
  }else{
    chrome = (agent.indexOf('chrome') != -1) && (agent.indexOf('edg') === -1)  && (agent.indexOf('opr') === -1);
  }
  let firefox = (agent.indexOf('firefox') != -1);
  let opera = (agent.indexOf('opr') != -1);
  let safari = (agent.indexOf('safari') != -1) && (agent.indexOf('chrome') === -1);
  let ie = ((agent.indexOf('msie') != -1) && (agent.indexOf('opr') === -1)) || (agent.indexOf('trident') != -1);
  //デバイス判定表示
  let device = document.getElementById('device');
  if(smartphone){
    device.textContent = 'スマートフォン';
  }else if(tablet){
    device.textContent = 'タブレット';
  }else{
    device.textContent = 'パソコン';
  }
  //ブラウザ判定表示
  let browser = document.getElementById('browser');
  if(edge){
    browser.textContent = 'Edge';
  }else if(chrome){
    browser.textContent = 'Chrome';
  }else if(firefox){
    browser.textContent = 'FireFox';
  }else if(opera){
    browser.textContent = 'Opera';
  }else if(safari){
    browser.textContent = 'Safari';
  }else if(ie){
    browser.textContent = 'InternetExplore';
  }
  let ua = document.getElementById('ua');
  ua.textContent = window.navigator.userAgent;

}).call(this);