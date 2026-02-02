'use strict';

(function(){ 
  //スマートフォン、タブレット、パソコン判定
  let agent = window.navigator.userAgent.toLowerCase();
  let smartphone = (agent.indexOf('iphone') != -1) || (agent.indexOf('ipod') != -1) || ((agent.indexOf('android') != -1) && (agent.indexOf('mobile')) != -1);
  let tablet = (agent.indexOf('ipad') != -1) || ((agent.indexOf('android') != -1) && (agent.indexOf('mobile') === -1));

  let progressCover = document.getElementById('progress-cover');
  let videos = document.getElementsByTagName('video');
  let images = document.getElementsByTagName('img');
  let items = [...videos,...images];
  let itemsLen = items.length;
  let imgLoadedCount = 0;
  let videoLoadedCount = 0;
  let loadedCount;
  const startTime = performance.now();
  let times = [];
  let timesSpan = [];
  let supanDurationBase;
  let startDuration;
  if(smartphone || tablet){
    supanDurationBase = 0.3;
    startDuration = 1000;
  }else{
    supanDurationBase = 0.5;
    startDuration = 500;
  }
  let itemsPercentSpan = 100/itemsLen;
  let currentItemsPercent = itemsPercentSpan;
  function setTimesSpan(){
    times.push( performance.now() - startTime);
    if(timesSpan.length == 0){
      timesSpan.push(times[0]);
    }else{
      if(times[times.length-1]-times[times.length-2]<120){
        timesSpan.push(times[times.length-1] - times[times.length-2]);
      }else{
        timesSpan.push(120);
      }
    }
    loadedCount = Math.floor(imgLoadedCount)+Math.floor(videoLoadedCount);
  }
  for (let i = 0; i < images.length; i++) {
    var img = new Image(); // 画像の作成
    // 画像読み込み完了したとき
    img.onload = function() {
      imgLoadedCount += 1;
      setTimesSpan();
      // console.log('loaded:a'+loadedCount+',time:' + times + '.span:' + timesSpan);
    }
    // 画像読み込み失敗したとき
    img.onerror = function() {
      imgLoadedCount += 1;
      setTimesSpan();
      // console.log('loaded:a'+loadedCount+',time:' + times + '.span:' + timesSpan);
    }
    img.src = images[i].src; // 画像にsrcを指定して読み込み開始
  };
  for (let i = 0; i < videos.length; i++) {
    var video = document.createElement('video');
    video.addEventListener('canplay',function(){
      videoLoadedCount++;
      setTimesSpan();
      // console.log('loaded:b'+loadedCount+',time:' + times + '.span:' + timesSpan);
    });
    video.src = videos[i].src; 
    video.load();
  };
  let nbPlace = document.getElementsByClassName('nb-place');
  let nb = [];
  for(let i=0;i<nbPlace.length;i++){
    nb[i] = [];
    for(let j=0;j<2;j++){
      nb[i][j] = nbPlace[i].getElementsByClassName('nb')[j];
    }
  }
  let percentCount = 0;
  let itemCount = 0;

  let rollingAnimation;
  setTimeout(function(){
    nbChange(Math.floor(2),null);
    function nbChange(placeId,duration){
      if(percentCount >= currentItemsPercent){
        itemCount++;
        currentItemsPercent += itemsPercentSpan;
      }
      // console.log('timespan:' + timesSpan[itemCount]+',itemCount:' + itemCount);
        rollingAnimation = nbPlace[placeId].animate([
          {transform:'translateY(-1em)'}
        ],{
          duration:(duration ? duration : (30+timesSpan[itemCount]*supanDurationBase)),
          easing:'cubic-bezier(.62,0,.09,.99)',
        });
          
        rollingAnimation.addEventListener('finish',function(){
          nbPlace[placeId].style.transform = 'translateY(0)';
          if(nb[placeId][0].textContent == 9){
            nb[placeId][0].textContent = -1;
          }
          if(nb[placeId][1].textContent == 9){
            nb[placeId][1].textContent = -1;
          }
          nb[placeId][0].textContent = Math.floor(nb[placeId][0].textContent)+1;
          nb[placeId][1].textContent = Math.floor(nb[placeId][1].textContent)+1;
          percentCount += 1;
          if(placeId == 2){
            if(percentCount < 99){
              nbChange(2);
            }
          }
          if(percentCount%10 == 9){
            nbChange(Math.floor(1),300);
          }
          if(percentCount == 99){
            nbChange(Math.floor(0),600);
            setTimeout(function(){
              progressCover.classList.add('loaded');
            },800);

          }
      });
    }
  },startDuration);
  
}).call(this);