'use strict';
document.addEventListener('DOMContentLoaded',function(){
  //let windowH = document.documentElement.clientHeight;
  let fadeIn = document.getElementsByClassName('fade-in');
  let fadeInLen = fadeIn.length;
  function callback1(entries){//それぞれのエントリーは、観測された 1 つの対象要素の交差状態の変化を示している。
    for(var i=0,len=entries.length;i<len;i++){
      if(entries[i].isIntersecting){
        entries[i].target.classList.add('active');
      }
    }
  }
  var options1 = {
    threshold:0.9,
    rootMargin: '0px 0px -50px 0px',
  };
  var observer1 = new IntersectionObserver(callback1,options1);
  for(var i=0;i<fadeInLen;i++){
    observer1.observe(fadeIn.item(i));//監視対象
  }
  window.addEventListener('load',function(){
    var viewTopY = (window.scrollY ? window.scrollY : window.pageYOffset);
    var viewBottomY = viewTopY + windowH;
    for(var i=0;i<fadeInLen;i++){
      var item = fadeIn.item(i);
      var itemOffset = item.getBoundingClientRect().top + viewTopY;
      if(itemOffset < viewBottomY){
        item.classList.add('active');
      }
    }
  },false);
  
  let animation1 = document.getElementById('animation1');
  function callback2(entries){
      if(entries[0].isIntersecting){
        let tl = new TimelineMax();
        tl.to('.alph_m1',0,{display:'block'})
        .to('.alph_m1',0.25,{display:'none'})
        .to('.alph_g',0,{display:'block'})
        .to('.alph_g',0.25,{display:'none'})
        .to('.alph_s2',0,{display:'block'})
        .to('.alph_s2',0.23,{display:'none'})
        .to('.alph_n1',0,{display:'block'})
        .to('.alph_n1',0.17,{display:'none'})
        .to('.alph_r',0,{display:'block'})
        .to('.alph_r',0.12,{display:'none'})
        .to('.alph_o3',0,{display:'block'})
        .to('.alph_o3',0.12,{display:'none'})
        .to('.alph_n1',0,{display:'block'})
        .to('.alph_n1',0.1,{display:'none'})
        .to('.alph_u',0,{display:'block'})
        .to('.alph_u',0.1,{display:'none'})
        .to('.alph_s1',0.07,{display:'block'},'+=1.5')
        .to('.alph_u',0.07,{display:'block'})
        .to('.alph_m1',0.07,{display:'block'})
        .to('.alph_m2',0.07,{display:'block'})
        .to('.alph_e',0.07,{display:'block'})
        .to('.alph_r',0.07,{display:'block'})
        .to('.alph_i1',0.07,{display:'block'})
        .to('.alph_s2',0.07,{display:'block'})
        .to('.alph_c',0.07,{display:'block'},'+=0.7')
        .to('.alph_o1',0.07,{display:'block'})
        .to('.alph_m3',0.07,{display:'block'})
        .to('.alph_i2',0.07,{display:'block'})
        .to('.alph_n1',0.07,{display:'block'})
        .to('.alph_g',0.07,{display:'block'})
        .to('.alph_s3',0.07,{display:'block'})
        .to('.alph_o2',0.07,{display:'block'})
        .to('.alph_o3',0.07,{display:'block'})
        .to('.alph_n2',0.07,{display:'block'})
        .to('.sgv-circle',1,{x:'50%',r:'120%',ease: "power3.out"},'+=1.7');
        observer2.unobserve(animation1.target);
    }
  }
  var options2 = {
    threshold:0.8,
    rootMargin: '0px 0px 0px 0px',
  };
  var observer2 = new IntersectionObserver(callback2,options2);
  observer2.observe(animation1);//監視対象

  let animation2 = document.getElementById('animation2');
  function callback3(entries){
    for(var j=0,len=entries.length;j<len;j++){
      if(entries[j].isIntersecting){
        let tl = new TimelineMax();
        tl.staggerFromTo('.letter1',0.4,{opacity:0,transform:'scale(0,0)'},{opacity:0.6,transform:'scale(1,1)'},0.05)
        .staggerFromTo('.letter2',0.4,{opacity:0,transform:'scale(0,0)'},{opacity:0.6,transform:'scale(1,1)'},0.05,'+=0.2');
        observer3.unobserve(entries[j].target);
      }
    }
  }
  var options3 = {
    threshold:0.5,
    rootMargin: '0px 0px -20% 0px',
  };
  var observer3 = new IntersectionObserver(callback3,options3);
  observer3.observe(animation2);//監視対象
},false);