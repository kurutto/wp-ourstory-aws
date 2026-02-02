'use strict';

document.addEventListener('DOMContentLoaded',function(){
  //kv area
  function kvSizeSet(){
    var windowW = document.documentElement.clientWidth;
    var windowH = document.documentElement.clientHeight;
    console.log(windowH);
    var kvVideoBox = document.getElementById('kv-video-box');
    var kvVideo = document.getElementById('kv-video');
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

  //news area
  var newsListArea = document.getElementById('site-update-area');
  var xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function(){
    if(xhr.readyState === 4){
      if(xhr.status === 200){
        var data = JSON.parse(xhr.responseText);
        if(data === null){
          var prosessInfo = document.getElementById('process_info');
          prosessInfo.remove();
          var p = document.createElement('p');
          p.setAttribute('id','processInfo');
          p.textContent = '現在記事はありません';
          newsListArea.appendChild(p);
        }else{
          var news = data.news;
          var len = news.length;
          var newsList = document.getElementById('update-list');
          function displayNewsList(min,max){
            var frag = document.createDocumentFragment();
            for(var i = min;i<max;i++){
              if(news[i]!==undefined){
                var li = document.createElement('li');
                var anchor = document.createElement('a');
                var spanDate = document.createElement('span');
                spanDate.setAttribute('class','date');
                var spanTitle = document.createElement('span');
                spanTitle.setAttribute('class','title');
                anchor.href = news[i].link;
                var date = document.createTextNode(news[i].date);
                spanDate.appendChild(date);
                anchor.appendChild(spanDate);
                var title = document.createTextNode(news[i].title);
                spanTitle.appendChild(title);
                anchor.appendChild(spanTitle);
                li.appendChild(anchor);
                frag.appendChild(li);
              }
            }
            newsList.appendChild(frag);
          }
          displayNewsList(0,10);
          if(len>10){
            var pagerLen = Math.ceil(len/10);
            var pager = document.createElement('ul');
            pager.setAttribute('id','pager');
            var pagerFrag = document.createDocumentFragment();
            for(var i=0;i<pagerLen;i++){
              var pagerItem = document.createElement('li');
              var pagerNo = i + 1;
              var pagerItemId = 'pager-item'+ pagerNo;
              pagerItem.setAttribute('id', pagerItemId);
              pagerItem.classList.add('pager-item');
              var pagerText = document.createTextNode(pagerNo);
              pagerItem.appendChild(pagerText);
              pagerFrag.appendChild(pagerItem);
            }
            pager.appendChild(pagerFrag);
            newsListArea.appendChild(pager);
            var pagerItemList = document.getElementsByClassName('pager-item');
            for(var i=0;i<pagerLen;i++){
              pagerItemList[i].addEventListener('click',function(e){
                var elem = e.target;
                var elemId = elem.getAttribute('id');
                var elemNo = Number(elemId.replace(/[^0-9]/g,''));
                var changeMin = (elemNo-1) * 10;
                var changeMax = changeMin + 10;
                while (newsList.firstChild) {
                  newsList.removeChild(newsList.firstChild);
                }
                displayNewsList(changeMin,changeMax);
              },false);
            }
          }
        }
      }else{
        window.alert('サーバエラーが発生しました');
      }
    }else{
      console.log('通信中');
    }
  };
  xhr.open('GET','/ourstory/home/data/news_list.json',true);
  xhr.send(null);
},false);