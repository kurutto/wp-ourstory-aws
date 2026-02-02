'use strict';
  let modalBtn = document.getElementsByClassName('modal-btn');
  var ytPlayers = [];
  var ytPlaying;
  for(let i=0,len=modalBtn.length;i<len;i++){
    modalBtn[i].addEventListener('click',function(){
      var tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      var firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      function onYouTubeIframeAPIReady() {
        ytPlayers[i] = new YT.Player(ytData[i]['area'], {
          videoId: ytData[i]['id'],
          width: '100%',
          height: '100%',
          playerVars: {
            rel: 0,
            autoplay:0
          },
          events: {
            'onStateChange': onPlayerStateChange
          }
        });
      }
  function onPlayerStateChange(event) {
    for (var i=0,len=ytData.length; i<len; i++) {
      var thisState = ytPlayers[i].getPlayerState();
      if (thisState == 1 && ytPlaying == undefined) {
          ytPlaying = i;
      } 
    }
  }

    },false);
  }
  

window.addEventListener('load',function(){
  let youtubes = document.getElementsByClassName('youtube');
  let overlay = document.getElementById('overlay');

  //posterがある場合追記
  for(let i=0,len=youtubes.length;i<len;i++){
    let youtube = youtubes[i];
    let poster = youtube.firstElementChild;
    poster.addEventListener('click',function(){
      youtube.classList.add('active');
      ytPlayers[i].playVideo();
    },false);
  }
  //modalがある場合追記
  function modalPlayerStop(){
    for (var i=0,len=ytData.length; i<len; i++) {
      if(ytPlayers[i].getPlayerState() == 1){
        ytPlayers[i].stopVideo();
        youtubes[i].classList.remove('active');
      }
    }
  }
  overlay.addEventListener('click',modalPlayerStop,false);
  main.addEventListener('click',function(e){
    if(e.target.id == 'modal-close'){
      modalPlayerStop();
    }
  },false);
},false);
