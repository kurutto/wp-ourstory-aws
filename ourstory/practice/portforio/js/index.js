'use strict';

(function(){
  var params = {
    container: document.getElementById('lottie'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: 'data.json', // jsonのパスを指定
  };

  var anim = lottie.loadAnimation(params);
  anim.pause();
  window.addEventListener('load',function(){
    console.log('a');
    let tl = new TimelineMax();
    tl.to('#kv-tit',0.7,{opacity: 1,transform: 'translateY(0)'},'+=1')
    .to('#kv-sent',0.7,{opacity: 1,transform: 'translateY(0)'})
    .to('.sgv-circle',1,{cx:'25.5%',cy:'49%',r:'7%',ease: "power3.out"},'+=1')
    .to('.sgv-circle',1,{cx:'25.5%',cy:'49%',r:'0',ease: "power3.out",onStart:()=>{anim.play();}},'+=0.7')
    .to('#arrow',1,{opacity:1},'+=1.7');

  });

}).call(this);