'use strict';
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
var ytPlayers = [];
function onYouTubeIframeAPIReady() {
  for(var i = 0,len = ytData.length;i<len;i++){
    ytPlayers[i] = new YT.Player(ytData[i]['area'], {
      videoId: ytData[i]['id'],
      width: '100%',
      height: '100%',
      playerVars: {
        rel: 0,
        autoplay:0
      },
      events: {
        'onReady': onPlayerReady
      }
    });
  }
}

function onPlayerReady(event) {
  var poster = event.target.getIframe().parentElement.previousElementSibling;
  poster.addEventListener('click',function(){
    event.target.seekTo(0);
    this.style.display = 'none';
    event.target.playVideo();
  },false);
}

//modalがある場合追記
window.addEventListener('load',function(){
  let youtubes = document.getElementsByClassName('youtube');
  let overlay = document.getElementById('overlay');
  function modalPlayerStop(){
    for (var i=0,len=ytData.length; i<len; i++) {
      if(ytPlayers[i].getPlayerState() == 1){
        ytPlayers[i].stopVideo();
        youtubes[i].firstElementChild.style.display = '';
      }
    }
  }
  overlay.addEventListener('click',modalPlayerStop,false);
  
  document.querySelector('main').addEventListener('click',function(e){
    if(e.target.id == 'modal-close'){
      modalPlayerStop();
    }
  },false);
},false);
