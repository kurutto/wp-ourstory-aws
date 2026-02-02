'use strict';

window.addEventListener('load',function(){
  var windowH = document.documentElement.clientHeight;
  var fadeIn = document.getElementsByClassName('fade-in');
  var fadeInLen = fadeIn.length;
  function callback(entries){//entriesには交差オブジェクト全てが入る
    for(var i=0,len=entries.length;i<len;i++){
      if(entries[i].isIntersecting){
        entries[i].target.classList.add('active');
        window.alert(i);
      }
    }
  }
  var options = {
    threshold:0.9,
    rootMargin: '0px 0px -50px 0px',
  };
  var observer = new IntersectionObserver(callback,options);
  for(var i=0;i<fadeInLen;i++){
    observer.observe(fadeIn.item(i));//監視対象
  }
  window.addEventListener('load',function(){
    var viewTopY = window.pageYOffset;
    var viewBottomY = viewTopY + windowH;
    for(var i=0;i<fadeInLen;i++){
      var item = fadeIn.item(i);
      var itemOffset = item.getBoundingClientRect().top + viewTopY;
      if(itemOffset < viewBottomY){
        item.classList.add('active');
      }
    }
  },false);
},false);