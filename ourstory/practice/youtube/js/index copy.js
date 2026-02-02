'use strict';
  var tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  var firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
  var ytPlayers = [];
  var ytPlaying;
  function onYouTubeIframeAPIReady() {
    for(var i = 0,len = ytData.length;i<len;i++){
      ytPlayers[i] = new YT.Player(ytData[i]['area'], {
        videoId: ytData[i]['id'],
        width: '100%',
        height: '100%',
        playerVars: {
          rel: 0
        },
        events: {
          'onReady': onPlayerReady,
          'onStateChange': onPlayerStateChange
        }
      });
    }
    let elem = document.getElementById('youtube01');
    console.log(Object.values(ytPlayers[0]).indexOf(elem));
  }
  function onPlayerReady(event) {
    event.target.playVideo();
  }
  function onPlayerStateChange(event) {
    for (var i=0,len=ytData.length; i<len; i++) {
      var thisState = ytPlayers[i].getPlayerState();
      if (thisState == 1 && ytPlaying == undefined) {
          ytPlaying = i;
      } 
    }
    // 再生時、先に再生しているものがあれば停止する
    if (event.target.getPlayerState() == 1 && ytPlaying != ytPlayers.indexOf(event.target) ) {
      ytPlayers[ytPlaying].pauseVideo();
      ytPlaying = ytPlayers.indexOf(event.target);
    }
  }

//posterがある場合追記
  window.addEventListener('DOMContentLoaded',function(){
    let youtubes = document.getElementsByClassName('youtube');
    for(let i=0;i<youtubes.length;i++){
      let youtube = youtubes[i];
      let poster = youtube.firstElementChild;
      poster.addEventListener('click',function(){
        youtube.classList.add('active');
        let youtubeElem = youtube.getElementsByTagName('iframe');
        console.log(youtubeElem);
        for(let i=0,len=ytPlayers.length;i<len;i++){
          console.log(Object.values(ytPlayers[i]));
          if(Object.values(ytPlayers[i]).indexOf(youtubeElem[0]) != -1){
            ytPlayers[i].playVideo();
          }
        }
      },false);
    }
  },false);

//modalがある場合追記
(function(){
}).call(this);