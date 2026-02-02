'use strict';

import {linkList} from './util.js';
import {generateUpdateList} from './update.js';
import {generateModuleList} from './module.js';

document.addEventListener('DOMContentLoaded',function(){
  //kv area
  var kvVideoBox = document.getElementById('kv-video-box');
  var windowW = document.documentElement.clientWidth;
  var windowH = document.documentElement.clientHeight;
  if(windowW<=750){
    kvVideoBox.insertAdjacentHTML('beforeend','<video autoplay muted playsinline loop preload="auto" src="mp4/spring_sp.mp4" id="kv-video"></video>');
  }else{
    kvVideoBox.insertAdjacentHTML('beforeend','<video autoplay muted playsinline loop preload="auto" src="mp4/spring_pc.mp4" id="kv-video"></video>');
  }
  var kvVideo = document.getElementById('kv-video');
  kvVideoBox.classList.add('apear');
  function kvSizeSet(){
    windowW = document.documentElement.clientWidth;
    windowH = document.documentElement.clientHeight;
    kvVideoBox.style.height = windowH + 'px';
    var wRatio = windowH/windowW;
    if(wRatio >= 9/16){
      kvVideo.style.height = '100%';
      kvVideo.style.width = 'auto';
    }else{
      kvVideo.style.height = 'auto';
      kvVideo.style.width = '100%';
    }
  }
  function kvTxt(){
    var kvTextItem = document.getElementsByClassName('kv-txt-item');
    var kvTxtBox = document.getElementById('kv-txt-box');
    for(var i=0,len=kvTextItem.length;i<len;i++){
      var item = kvTextItem[i];
      var totalLength = item.getTotalLength() + 'px';
      item.style.setProperty('--kvtxt-stroke-dasharray',totalLength);
      item.style.setProperty('--kvtxt-stroke-dashoffset',totalLength);
      item.setAttribute('class','kv-txt-item loaded');
    }
  }
  kvSizeSet();
  kvTxt();
  window.addEventListener('resize',function(){
    kvSizeSet();
  },false);


  //site update area
  var siteUpdateArea = document.getElementById('site-update-area');
  let updateList = new linkList(siteUpdateArea,'updates','update-list','/ourstory/practice/class/home/data/updates_list.json',generateUpdateList);
  updateList.generateList();

  //module area
  var moduleArea = document.getElementById('module-area');
  let moduleList = new linkList(moduleArea,'modules','module-list','/ourstory/practice/class/home/data/modules_list.json',generateModuleList);
  moduleList.generateList();
},false);