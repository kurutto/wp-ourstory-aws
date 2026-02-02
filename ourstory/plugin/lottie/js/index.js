'use strict';
(function(){
  let lottieOuter = document.getElementById('lottie-outer');
  let lottie = document.getElementById('lottie');
  let animation = bodymovin.loadAnimation({
    container: lottie, 
    renderer: 'svg', // 描画形式
    loop: false, // trueにしたらループ。1回再生の場合はfalse
    autoplay: false, // 自動再生
    path: 'data.json', // jsonのパスを指定
    rendererSettings: {
      className: 'lottie-svg'
    }
  });
  //intersection observer
  let options = {
    rootMargin: "0px",
    threshold: 0.8
  };
  function callback(entries){
    for(let i=0;i<entries.length;i++){
      if(entries[i].isIntersecting){
        animation.play();
      }
    }
  }
  let observer = new IntersectionObserver(callback, options);
  observer.observe(lottieOuter);
}).call(this);