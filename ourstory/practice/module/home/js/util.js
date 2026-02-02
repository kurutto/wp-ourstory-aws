'use strict';

export class Pager{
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

export class linkList{
  constructor(area,dataname,listname,dataurl,callback){
    this.area = area;
    this.dataname = dataname;
    this.listname = listname;
    this.dataurl = dataurl;
    this.callback = callback;
  }
  pagerSet(area,list,displayList,len){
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
      area.appendChild(pager);
      var pagerItemList = area.getElementsByClassName('pager-item');
      var list = list;
      var displayList = displayList;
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
  generateList(){
    var dataname = this.dataname;
    var listname = this.listname;
    var callback = this.callback;
    var area = this.area;
    let xhr = new XMLHttpRequest();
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
            area.appendChild(p);
          }else{
            var dataList = data[dataname];
            var len = dataList.length;
            var list = document.getElementById(listname);
            var displayList = function(min,max){
              var frag = document.createDocumentFragment();
              for(var i = min;i<max;i++){
                if(dataList[i]!==undefined){
                  callback(dataList,i,frag);
                }
              }
              list.appendChild(frag);
            }
            displayList(0,10);
            let listPager = new Pager(area,list,displayList,len);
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