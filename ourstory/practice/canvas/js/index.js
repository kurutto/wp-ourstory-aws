'use strict';

(function(){
  let container1 = document.getElementById('container1');
  let container1W;
  let container1H;
  let spaceStar;
  let blinkSpaceStar;
  let blinkSpaceStar2;
  let lastInnerWidth = window.innerWidth ;
  window.addEventListener('load',createSpace);
  window.addEventListener('resize',function(){
    if ( lastInnerWidth != window.innerWidth ) {
      clearSpace();
      createSpace();
      lastInnerWidth = window.innerWidth ;
    }
  });
  function createSpace(){
    //共通変数
    container1W = container1.clientWidth;
    container1H = container1.clientHeight;
    let keyLatio1 = container1W/500;//500はcanvas width の初期値
    let randumX;
    let randumY;
    let windowW = window.innerWidth;

    //静止star
    let spaceStarElm = document.getElementById('space-star');
    spaceStarElm.width = container1W;
    spaceStarElm.height = container1H;
    spaceStar = spaceStarElm.getContext('2d');
    let stars = [];
    let stargrad = [];
    for(let i=0;i<400*keyLatio1;i++){
      createStar(1,i,stars,stargrad,spaceStar);
    }
    for(let i=400*keyLatio1;i<440*keyLatio1;i++){
      createStar(2,i,stars,stargrad,spaceStar);
    }
    if(windowW>750){
      for(let i=440*keyLatio1;i<450*keyLatio1;i++){
        createStar(3,i,stars,stargrad,spaceStar);
      }
    }
    //瞬くstar
    //タイミング１
    let blinkSpaceStarElm = document.getElementById('blink-space-star');
    blinkSpaceStarElm.width = container1W;
    blinkSpaceStarElm.height = container1H;
    blinkSpaceStar = blinkSpaceStarElm.getContext('2d');
    let blinkStars = [];
    let blinksStargrad = [];
    for(let i=0;i<Math.floor(20*keyLatio1);i++){
      createStar(1,i,blinkStars,blinksStargrad,blinkSpaceStar);
    }
    for(let i=Math.floor(20*keyLatio1);i<Math.floor(25*keyLatio1);i++){
      createStar(2,i,blinkStars,blinksStargrad,blinkSpaceStar);
    }
    if(windowW>750){
      for(let i=Math.floor(25*keyLatio1);i<Math.floor(28*keyLatio1);i++){
        createStar(3,i,blinkStars,blinksStargrad,blinkSpaceStar);
      }
    }
    blinkStar(blinkSpaceStar,blinkStars,blinksStargrad,200);

    //タイミング2
    let blinkSpaceStar2Elm = document.getElementById('blink-space-star2');
    blinkSpaceStar2Elm.width = container1W;
    blinkSpaceStar2Elm.height = container1H;
    blinkSpaceStar2 = blinkSpaceStar2Elm.getContext('2d');
    let blinkStars2 = [];
    let blinksStargrad2 = [];
    for(let i=0;i<Math.floor(20*keyLatio1);i++){
      createStar(1,i,blinkStars2,blinksStargrad2,blinkSpaceStar2);
    }
    for(let i=Math.floor(20*keyLatio1);i<Math.floor(25*keyLatio1);i++){
      createStar(2,i,blinkStars2,blinksStargrad2,blinkSpaceStar2);
    }
    if(windowW>750){
      for(let i=Math.floor(25*keyLatio1);i<Math.floor(28*keyLatio1);i++){
        createStar(3,i,blinkStars2,blinksStargrad2,blinkSpaceStar2);
      }
    }
    let timer = setTimeout(function(){blinkStar(blinkSpaceStar2,blinkStars2,blinksStargrad2,200)},500);

    window.addEventListener('resize',function(){
      clearTimeout(timer);
    });

    //共通function
    function createStar(r,i,starArr,starItem,canvas){
      randumX = Math.floor(Math.random()*(499*keyLatio1))+1;
      randumY = Math.floor(Math.random()*(281*keyLatio1))+1;
      starArr[i] = [randumX,randumY,r];
      starItem[i] = canvas.createRadialGradient(randumX, randumY, 0, randumX, randumY, r);
      starItemStyle(starItem[i],canvas);
    }

    function starItemStyle(starItem,canvas){
      starItem.addColorStop(0, '#fff');
      starItem.addColorStop(0.1, '#fff');
      starItem.addColorStop(1, 'rgba(255, 255, 255, 0)');
      canvas.fillStyle = starItem;
      canvas.fillRect(0,0,500*keyLatio1,281*keyLatio1);
    }

    function blinkStar(canvas,starArr,gradArr,time){
      let count = 0;
      let rAdd = 0;
      let rAddL = 0;
      let len;
      if(windowW>750){
        len = Math.floor(28*keyLatio1);
      }else{
        len = Math.floor(25*keyLatio1);
      }
      let timer2 = setInterval(
        function(){
          if(count == 10){
            count = 0;
          }
          if(count < 5){
            rAdd = 0.1;
            rAddL = 0.2;
          }else{
            rAdd = -0.1;
            rAddL = -0.2;
          };
          count++;
          canvas.clearRect(0,0,500*keyLatio1,281*keyLatio1);
            for(let i=0;i<len;i++){
              if(i<Math.floor(25*keyLatio1)){
                starArr[i][2] += rAdd;
              }else{
                starArr[i][2] += rAddL;
              }
            gradArr[i] = canvas.createRadialGradient(starArr[i][0], starArr[i][1], 0, starArr[i][0], starArr[i][1], starArr[i][2]);
            starItemStyle(gradArr[i],canvas);
          }
      },time);
      window.addEventListener('resize',function(){
        clearInterval(timer2);
      });
    }
  }

  function clearSpace(){
    container1W = container1.clientWidth;
    container1H = container1.clientHeight;
    spaceStar.clearRect(0, 0, container1W, container1H);
    blinkSpaceStar.clearRect(0, 0, container1W, container1H);
    blinkSpaceStar2.clearRect(0, 0, container1W, container1H);
  }
}).call(this);

//ufo
var canvas, stage, exportRoot, anim_container, dom_overlay_container, fnStartAnimation;
function init() {
	canvas = document.getElementById("canvas");
	anim_container = document.getElementById("animation_container");
	dom_overlay_container = document.getElementById("dom_overlay_container");
	var comp=AdobeAn.getComposition("885959F58F47494D9DBC88BFDE41AE69");
	var lib=comp.getLibrary();
	handleComplete({},comp);
}
function handleComplete(evt,comp) {
	//This function is always called, irrespective of the content. You can use the variable "stage" after it is created in token create_stage.
	var lib=comp.getLibrary();
	var ss=comp.getSpriteSheet();
	exportRoot = new lib.ufo8();
	stage = new lib.Stage(canvas);	
	//Registers the "tick" event listener.
	fnStartAnimation = function() {
		stage.addChild(exportRoot);
		createjs.Ticker.framerate = lib.properties.fps;
		createjs.Ticker.addEventListener("tick", stage);
	}	    
	//Code to support hidpi screens and responsive scaling.
	AdobeAn.makeResponsive(true,'width',true,1,[canvas,anim_container,dom_overlay_container]);	
	AdobeAn.compositionLoaded(lib.properties.id);
	fnStartAnimation();
}