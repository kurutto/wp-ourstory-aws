'use strict';

(function(){
  let videos = document.getElementsByTagName('video');
  let images = document.getElementsByTagName('img');
  let items = [...videos,...images];
  let itemsLen = items.length;
  console.log(itemsLen);
  let loadedCount;
  let percent=10;
  let progressElem = document.getElementById('progress-bar');
  let percentElem = document.getElementById('percent');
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

  let count = function(){
    setTimeout(function(){
      loadedCount = 0;
      for(let i=0;i<itemsLen;i++){
        if(items[i].complete){
          loadedCount += 1;
        }else if(items[i].readyState == 4){
          loadedCount += 1;
        }
      }
      console.log('count:'+loadedCount)
      percent = Math.floor(loadedCount/itemsLen*100);
      progressElem.setAttribute('value',percent);
      percentElem.textContent = percent;
    

      if(loadedCount != itemsLen ){
        setTimeout(function(){progressCover.classList.add('loaded');},500);
      }else{
        count();
      }
    },delay);
  }


  function numberChange(){
    nbChangeDuration = Math.floor(delay/(percent-currentNb));
    console.log('duration:'+nbChangeDuration);
      rollingAnimationOne = nbPlace[2].animate([
        {transform:'translateY(-1em)'}
      ],{
        duration:nbChangeDuration*10,
      });
      if(onePlace[0].textContent == 9){
        tensChange();
      }
      if(tensPlace[0].textContent == 9 && onePlace[0].textContent == 9){
        hundredsChange();
      }
      rollingAnimationOne.addEventListener('finish',function(){

    console.log(currentNb);
        function onePlaceSet(){
          return new Promise(function(resolve,reject){
              nbPlace[2].style.transform = 'translateY(0)';
            if(onePlace[0].textContent == 9){
              onePlace[0].textContent = -1;
            }
            if(onePlace[1].textContent == 9){
              onePlace[1].textContent = -1;
            }
            onePlace[0].textContent = Math.floor(onePlace[0].textContent)+1;
            onePlace[1].textContent = Math.floor(onePlace[1].textContent)+1;
            currentNb++;
            resolve();
          })
        }
        onePlaceSet().then(function(){
          if(currentNb < percent){
            numberChange();
          }
        });
      });
  }
  function tensChange(){
    rollingAnimationTens = nbPlace[1].animate([
      {transform:'translateY(-1em)'}
    ],{
      duration:(nbChangeDuration*10 < 200) ? 200 : nbChangeDuration*10,
      easing:'ease-in-out',
    });
    rollingAnimationTens.addEventListener('finish',function(){
        nbPlace[1].style.transform = 'translateY(0)';
        if(tensPlace[0].textContent == 9){
          tensPlace[0].textContent = -1;
        }
        if(tensPlace[1].textContent == 9){
          tensPlace[1].textContent = -1;
        }
        tensPlace[0].textContent = Math.floor(tensPlace[0].textContent)+1;
        tensPlace[1].textContent = Math.floor(tensPlace[1].textContent)+1;
    });
  }
  function hundredsChange(){
    rollingAnimationHundreds = nbPlace[0].animate([
      {transform:'translateY(-1em)'}
    ],{
      duration:nbChangeDuration*15,
    });
    rollingAnimationHundreds.addEventListener('finish',function(){
      nbPlace[0].style.transform = 'translateY(0)';
      hundredsPlace[0].textContent = 1;
    });
  }
  numberChange();
  count();
}).call(this);