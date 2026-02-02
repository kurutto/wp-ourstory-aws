'use strict';

(function(){
  let percentNumber = document.getElementById('percent-number');
  let nbPlace = percentNumber.getElementsByClassName('nb-place');
  let onePlace = nbPlace[2].getElementsByClassName('num');
  let tensPlace = nbPlace[1].getElementsByClassName('num');
  let firstNb = 0;
  let targetNb = 67;
  let targetNbTen = Math.floor((targetNb/10)%10);
  let targetNbOne = Math.floor((targetNb/1)%10);
  let nbChangeDuration = Math.floor(5000/(targetNb-firstNb));
  onePlace[0].textContent = 0;
  onePlace[1].textContent = 1;
  tensPlace[0].textContent = 0;
  tensPlace[1].textContent = 1;
  let rollingAnimationOne;
  let rollingAnimationTens;
  function numberChange(){
    rollingAnimationOne = nbPlace[2].animate([
      {transform:'translateY(-1.7em)'}
    ],{
      duration:nbChangeDuration,
    });
    rollingAnimationOne.addEventListener('finish',function(){
      nbPlace[2].style.transform = 'translateY(0)';
      onePlace[0].textContent = Math.floor(onePlace[0].textContent)+1;
      onePlace[1].textContent = Math.floor(onePlace[1].textContent)+1;
      if(onePlace[0].textContent > 9){
        onePlace[0].textContent = 0;
        rollingAnimationTens = nbPlace[1].animate([
            {transform:'translateY(-1.7em)'}
          ],{
            duration:500,
          });
          rollingAnimationTens.addEventListener('finish',function(){
            nbPlace[1].style.transform = 'translateY(0)';
            tensPlace[0].textContent = Math.floor(tensPlace[0].textContent)+1;
            tensPlace[1].textContent = Math.floor(tensPlace[1].textContent)+1;
            if(tensPlace[0].textContent > 9){
              tensPlace[0].textContent = 0
            }
            if(tensPlace[1].textContent > 9){
              tensPlace[1].textContent = 0
            }

          });
      }
      if(onePlace[1].textContent > 9){
        onePlace[1].textContent = 0;
      }
      if(onePlace[0].textContent!=targetNbOne || tensPlace[0].textContent!=targetNbTen){
        numberChange();

      }
    });

  }
  numberChange();

}).call(this);