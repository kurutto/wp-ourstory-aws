'use strict';

(function(){
  let activeItem;
  function activeItemSet(swiperElem,swiperItem){
    let activeIndex = swiperItem.activeIndex;
    activeItem = swiperElem.getElementsByClassName('swiper-slide')[activeIndex];
  }
  //.swiper1
  let swiper1Elem = document.getElementsByClassName('swiper1')[0];
  let swiper1Videos = swiper1Elem.querySelectorAll('video');
  let swiper1VideosLen = swiper1Videos.length;
  const swiper1 = new Swiper('.swiper1', {
    // Optional parameters
    slidesPerView: 1,
    loop:true,
    speed:1000,
    autoplay:{
      delay:3000,
      disableOnInteraction: false,
    },
    breakpoints: {
      751:{
        slidesPerView: 'auto',
        centeredSlides: true,
      }
    },
    // pagination
    pagination: {
      el: '.swiper-pagination',
    },
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    on:{
      beforeSlideChangeStart:function(){
        for(let i=0;i<swiper1VideosLen;i++){
          swiper1Videos[i].pause();
        }
      },
      slideChangeTransitionStart:function(){
        activeItemSet(swiper1Elem,this);
        let activeVideo = activeItem.getElementsByTagName('video')[0];
        if(activeVideo){
          let videoDuration = activeVideo.duration * 1000;
          activeVideo.parentElement.setAttribute('data-swiper-autoplay',videoDuration);
          activeVideo.currentTime = 0;
        }
      },
      slideChangeTransitionEnd: function(){
        activeItemSet(swiper1Elem,this);
        let activeVideo = activeItem.getElementsByTagName('video')[0];
        if(activeVideo){
          activeVideo.play();
        }
      },
    }
  });
  //.swiper2
  let swiper2Elem = document.getElementsByClassName('swiper2')[0];
  let swiper2Videos = swiper2Elem.querySelectorAll('video');
  let swiper2VideosLen = swiper2Videos.length;
  const swiper2 = new Swiper('.swiper2', {
    // Optional parameters
    slidesPerView: 1,
    centeredSlides: true,
    loop:true,
    speed:1000,
    autoplay:{
      delay:3000,
      disableOnInteraction: false,
    },
    breakpoints: {
      751:{
        slidesPerView: 'auto',
        centeredSlides: true,
      }
    },
    // pagination
    pagination: {
      el: '.swiper-pagination',
    },
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    on:{
      beforeSlideChangeStart:function(){
        for(let i=0;i<swiper2VideosLen;i++){
          swiper2Videos[i].pause();
        }
      },
      beforeTransitionStart:function (){
        activeItemSet(swiper2Elem,this);
        let nextElemW = activeItem.clientWidth;
        swiper2Elem.style.setProperty('--swiper-next-width',nextElemW + 'px');
      },
      slideChangeTransitionStart:function(){
        activeItemSet(swiper2Elem,this);
        let activeVideo = activeItem.getElementsByTagName('video')[0];
        if(activeVideo){
          let videoDuration = activeVideo.duration * 1000;
          activeVideo.parentElement.setAttribute('data-swiper-autoplay',videoDuration);
          activeVideo.currentTime = 0;
        }
      },
      slideChangeTransitionEnd: function(){
        activeItemSet(swiper2Elem,this);
        let activeVideo = activeItem.getElementsByTagName('video')[0];
        if(activeVideo){
          activeVideo.play();
        }
      },
    }
  });
  // swiper2.autoplay.stop();

  //ページ内共通
  let swiperObj = {swiper1 : swiper1 , swiper2 :swiper2};
  let windowH = window.innerHeight;


  //ウィンドウサイズ750pxでswiperのvideoをスマホ版とパソコン版で切り替え
  //切り替え時スライダー遷移の残り時間と動画の残り再生時間を同じに
  let switchVideos = document.getElementsByClassName('switch-video');
  let switchVideosLen = switchVideos.length;
  let windowW = window.innerWidth;
  if(windowW>750){
    switchVideo('_sp','_pc');
  }
  window.addEventListener('resize',function(){
    windowW = window.innerWidth;
    if(windowW > 750){
      switchVideo('_sp','_pc');
    }else if (windowW <= 750){
      switchVideo('_pc','_sp');
    }
  },false);
  function switchVideo(current,next){
    for(let i=0;i<switchVideosLen;i++){
      let videoElemSlideIdx = switchVideos[i].getAttribute('data-swiper-slide-index');
      let videoElem = document.querySelectorAll('[data-swiper-slide-index="'+videoElemSlideIdx+'"]')[0].firstElementChild;
      // let videoElem = switchVideos[i].firstElementChild;
      let src = videoElem.getAttribute('src');
      if(src.indexOf(next) == -1){//_pcと_spを切り替える必要がある時
        alert(videoElem);
        let videoTotalTime = videoElem.duration;//動画の全体の再生時間(s)
        let videoCurrentTime = videoElem.currentTime;//動画の現在の再生時間(s)
        let swiperClassList = switchVideos[i].closest('.swiper').classList.value.split(' ');
        let videoSwiperName = swiperClassList.find((value) => value.indexOf('swiper') != -1 && value != 'swiper');//動画のswiperオブジェクトクラス名
        let videoSwiper = swiperObj[videoSwiperName];//動画のswiperオブジェクト
        videoElem.pause();//切り替えるタイミングで動画を止める
        let replaceSrc = src.replace(current,next);
        videoElem.setAttribute('src',replaceSrc);
        if(switchVideos[i].classList.contains('swiper-slide-active') && !videoSwiper.animating) {//動画が現在のスライドでスライダーの遷移が終わっている時
          let videoLeftTime = Math.floor((videoTotalTime - videoCurrentTime) * 1000);//動画の残り時間(ms)
          switchVideos[i].setAttribute('data-swiper-autoplay',videoLeftTime);//動画の残り時間をスライダー遷移の残り時間にセット
          videoElem.currentTime = videoCurrentTime;
          videoElem.play();
        }
      }
    }
  }
  // //画面に現れたらスライドを開始
  // let swiperScrollStartItems = document.getElementsByClassName('swiper-scroll-start');
  // let swiperScrollStartItemsLen = swiperScrollStartItems.length;
  // function callbackSwiper(entries,observer){
  //   for(let i=0;i<swiperScrollStartItemsLen;i++){
  //     if(entries[i].isIntersecting){
  //       let scrollSwiperClassList = swiperScrollStartItems[i].classList.value.split(' ');
  //       let scrollSwiperName = scrollSwiperClassList.find((value) => value.indexOf('swiper') != -1 && value != 'swiper');//swiperオブジェクトクラス名
  //       let scrollSwiper = swiperObj[scrollSwiperName];//swiperオブジェクト
  //       scrollSwiper.autoplay.start();
  //       observer.unobserve(entries[i].target);
  //     }
  //   }
  // }
  // let optionsSwiper = {
  //   rootMargin: '0px 0px 0px 0px',
  //   threshold: [0.8],
  // };
  // let observerSwiperStart = new IntersectionObserver(callbackSwiper, optionsSwiper);
  // for(let i=0;i<swiperScrollStartItemsLen;i++){
  //   observerSwiperStart.observe(swiperScrollStartItems[i]);
  // }
  // //ウィンドウの途中でリロードした場合画面内に入っていればスライドを開始
  // window.addEventListener('load',function(){
  //   var viewTopY = window.pageYOffset;
  //   var viewBottomY = viewTopY + windowH;
  //   for(var i=0;i<swiperScrollStartItemsLen;i++){
  //     var itemOffset = swiperScrollStartItems[i].getBoundingClientRect().top + viewTopY;
  //     if(itemOffset < viewBottomY){
  //       let scrollSwiperClassList = swiperScrollStartItems[i].classList.value.split(' ');
  //       let scrollSwiperName = scrollSwiperClassList.find((value) => value.indexOf('swiper') != -1 && value != 'swiper');//動画のswiperオブジェクトクラス名
  //       let scrollSwiper = swiperObj[scrollSwiperName];//動画のswiperオブジェクト
  //       scrollSwiper.autoplay.start();
  //     }
  //   }
  // },false);
}).call(this);