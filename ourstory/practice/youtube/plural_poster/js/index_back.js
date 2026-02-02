'use strict';
  var tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  var firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
  var ytPlayers = [];
  var ytPlaying, ytStop, ytPlay;
  var len = ytData.length;
  function onYouTubeIframeAPIReady() {
    for(var i = 0;i<len;i++){
      ytPlayers[i] = new YT.Player(ytData[i]['area'], {
        videoId: ytData[i]['id'],
        width: '100%',
        playerVars: {
          rel: 0
        },
        events: {
          'onReady': onPlayerReady,
          'onStateChange': onPlayerStateChange
        }
      });
    }
  }
  function onPlayerReady(event) {
    event.target.playVideo();
  }
  function onPlayerStateChange(event) {
    for (var i=0; i<len; i++) {
      var thisState = ytPlayers[i].getPlayerState();
      if (thisState == 1 && ytPlaying == undefined) {
          ytPlaying = i;
      } else if (thisState == 1 && ytPlaying != i) {
          ytStop = ytPlaying;
          ytPlay = i;
      } else {}
    }
    // 同時再生があった場合、元々再生していた方を停止する
    if (ytStop != undefined) {
      ytPlayers[ytStop].pauseVideo();
      ytStop = undefined;
    }
    // 現在再生中のプレーヤー番号を保存しておく
    if (ytPlay != undefined) {
      ytPlaying = ytPlay;
      ytPlay = undefined;
    }
  }