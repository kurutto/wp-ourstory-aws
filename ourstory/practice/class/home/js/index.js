'use strict';

document.addEventListener('DOMContentLoaded',function(){
  //kv area
  var kvVideoBox = document.getElementById('kv-video-box');
  var windowW = document.documentElement.clientWidth;
  var windowH = document.documentElement.clientHeight;
  if(windowW<=750){
    kvVideoBox.insertAdjacentHTML('beforeend','<video autoplay muted playsinline loop preload="auto" src="mp4/spring_sp.mp4" id="kv-video"></video>');
  }else{
    kvVideoBox.insertAdjacentHTML('beforeend','<video autoplay muted playsinline loop preload="auto" src="mp4/spring_pc.mp4" id="kv-video"></video>');
  }
  var kvVideo = document.getElementById('kv-video');
  kvVideoBox.classList.add('apear');
  function kvSizeSet(){
    windowW = document.documentElement.clientWidth;
    windowH = document.documentElement.clientHeight;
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

  //news area,module area common
  class Pager{
    constructor(area,list,displayList,len){
      this.area = area;
      this.list = list;
      this.displayList = displayList;
      this.len = len;
    }
    pagerSet(){
      if(this.len>10){
        var pagerLen = Math.ceil(this.len/10);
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
        this.area.appendChild(pager);
        var pagerItemList = this.area.getElementsByClassName('pager-item');
        var list = this.list;
        var displayList = this.displayList;
        for(var j=0;j<pagerLen;j++){
          pagerItemList[j].addEventListener('click',function(e){
            var elem = e.target;
            var elemId = elem.getAttribute('id');
            var elemNo = Number(elemId.replace(/[^0-9]/g,''));
            var changeMin = (elemNo-1) * 10;
            var changeMax = changeMin + 10;
            while (list.firstChild) {
              list.removeChild(list.firstChild);
            }
            displayList(changeMin,changeMax);
          },false);
        }
      }
    }
  }

  class linkList{
    constructor(area,dataname,listname,dataurl,callback){
      this.area = area;
      this.dataname = dataname;
      this.listname = listname;
      this.dataurl = dataurl;
      this.callback = callback;
    }
    generateList(){
      let xhr = new XMLHttpRequest();
      xhr.onreadystatechange = () => {
        if(xhr.readyState === 4){
          if(xhr.status === 200){
            var data = JSON.parse(xhr.responseText);
            if(data === null){
              var prosessInfo = document.getElementById('process_info');
              prosessInfo.remove();
              var p = document.createElement('p');
              p.setAttribute('id','processInfo');
              p.textContent = '現在記事はありません';
              this.area.appendChild(p);
            }else{
              var dataList = data[this.dataname];
              var len = dataList.length;
              var list = document.getElementById(this.listname);
              var displayList = (min,max) =>{
                var frag = document.createDocumentFragment();
                for(var i = min;i<max;i++){
                  if(dataList[i]!==undefined){
                    this.callback(dataList,i,frag);
                  }
                }
                list.appendChild(frag);
              }
              displayList(0,10);
              let listPager = new Pager(this.area,list,displayList,len);
              listPager.pagerSet();
            }
          }else{
            window.alert('サーバエラーが発生しました');
          }
        }else{
          console.log('通信中');
        }
      };
      xhr.open('GET',this.dataurl,true);
      xhr.send(null);
    }
  }

  //site update area
  function generateUpdateList(dataList,i,frag){
    var li = document.createElement('li');
    var anchor = document.createElement('a');
    var spanDate = document.createElement('span');
    spanDate.classList.add('date');
    var spanTitle = document.createElement('span');
    spanTitle.classList.add('title');
    anchor.href = dataList[i].link;
    var date = document.createTextNode(dataList[i].date);
    spanDate.appendChild(date);
    anchor.appendChild(spanDate);
    var title = document.createTextNode(dataList[i].title);
    spanTitle.appendChild(title);
    anchor.appendChild(spanTitle);
    li.appendChild(anchor);
    frag.appendChild(li);
  }
  var siteUpdateArea = document.getElementById('site-update-area');
  let updateList = new linkList(siteUpdateArea,'updates','update-list','/ourstory/practice/class/home/data/updates_list.json',generateUpdateList);
  updateList.generateList();

  //module area
  function generateModuleList(dataList,i,frag){
    var li = document.createElement('li');
    var anchor = document.createElement('a');
    anchor.href = dataList[i].link;
    var text = document.createTextNode(dataList[i].title + '（' + dataList[i].date + '）');
    anchor.appendChild(text);
    li.appendChild(anchor);
    frag.appendChild(li);
  }
  var moduleArea = document.getElementById('module-area');
  let moduleList = new linkList(moduleArea,'modules','module-list','/ourstory/practice/class/home/data/modules_list.json',generateModuleList);
  moduleList.generateList();
},false);