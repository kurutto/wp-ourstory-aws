'use strict';

(function(){
  let videos = document.getElementsByTagName('video');
  let images = document.getElementsByTagName('img');
  let items = [...videos,...images];
  let itemsLen = items.length;
  let imgLoadedCount = 0;
  let videoLoadedCount = 0;
  let loadedCount;
  let loadedPercent = 0;
  let progressCover = document.getElementById('progress-cover');
  let delay = 50;

  let percentNumber = document.getElementById('percent-number');
  let nbPlace = percentNumber.getElementsByClassName('nb-place');
  let onePlace = nbPlace[2].getElementsByClassName('num');
  let tensPlace = nbPlace[1].getElementsByClassName('num');
  let hundredsPlace = nbPlace[0].getElementsByClassName('num');
  let currentNb = 0;
  let nbChangeDuration;
  let rollingAnimationOne;
  let rollingAnimationTens;
  let rollingAnimationHundreds;

  count();

  function count(){
    setTimeout(function(){
      imgLoadedCount = 0;
      for(let i=0;i<images.length;i++){
        if(images[i].complete){
          imgLoadedCount += 1;
          loadedCount = Math.floor(imgLoadedCount)+Math.floor(videoLoadedCount);
          console.log('loaded:a'+loadedCount)
        }
      }
      if(imgLoadedCount != images.length){
        count();
      }
    },delay);
  }
  for(let i = 0;i < videos.length;i++){
    videos[i].addEventListener('canplay',function(){
      videoLoadedCount++;
      loadedCount = Math.floor(imgLoadedCount)+Math.floor(videoLoadedCount);
      console.log('loaded:b'+loadedCount)
    });
  }

  // function numberChange(){
  //   nbChangeDuration = Math.floor(delay/(100-currentNb));
  //   console.log('duration:'+nbChangeDuration);
  //   rollingAnimationOne = nbPlace[2].animate([
  //     {transform:'translateY(-1em)'}
  //   ],{
  //     duration:nbChangeDuration*5,
  //   });
  //   if(onePlace[0].textContent == 9){
  //     tensChange();
  //   }
  //   if(tensPlace[0].textContent == 9 && onePlace[0].textContent == 9){
  //     hundredsChange();
  //   }
  //   rollingAnimationOne.addEventListener('finish',function(){
  //     nbPlace[2].style.transform = 'translateY(0)';
  //     if(onePlace[0].textContent == 9){
  //       onePlace[0].textContent = -1;
  //     }
  //     if(onePlace[1].textContent == 9){
  //       onePlace[1].textContent = -1;
  //     }
  //     onePlace[0].textContent = Math.floor(onePlace[0].textContent)+1;
  //     onePlace[1].textContent = Math.floor(onePlace[1].textContent)+1;
  //     currentNb++;
  //     if(currentNb != 100){
  //       numberChange();
  //     }
  //   });
  // }
  // function tensChange(){
  //   rollingAnimationTens = nbPlace[1].animate([
  //     {transform:'translateY(-1em)'}
  //   ],{
  //     duration:(nbChangeDuration*5 < 200) ? 200 : nbChangeDuration*5,
  //     easing:'ease-in-out',
  //   });
  //   rollingAnimationTens.addEventListener('finish',function(){
  //     nbPlace[1].style.transform = 'translateY(0)';
  //     if(tensPlace[0].textContent == 9){
  //       tensPlace[0].textContent = -1;
  //     }
  //     if(tensPlace[1].textContent == 9){
  //       tensPlace[1].textContent = -1;
  //     }
  //     tensPlace[0].textContent = Math.floor(tensPlace[0].textContent)+1;
  //     tensPlace[1].textContent = Math.floor(tensPlace[1].textContent)+1;
  //   });
  // }
  // function hundredsChange(){
  //   rollingAnimationHundreds = nbPlace[0].animate([
  //     {transform:'translateY(-1em)'}
  //   ],{
  //     duration:nbChangeDuration*5,
  //   });
  //   rollingAnimationHundreds.addEventListener('finish',function(){
  //     nbPlace[0].style.transform = 'translateY(0)';
  //     hundredsPlace[0].textContent = 1;
      
  //     setTimeout(function(){progressCover.classList.add('loaded');},500);
  //   });
  // }
  // numberChange();
}).call(this);