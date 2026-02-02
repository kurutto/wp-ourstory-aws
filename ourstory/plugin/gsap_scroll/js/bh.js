// import { gsap } from './gsap.min.js';
// import { ScrollTrigger } from './ScrollTrigger.min.js';

{
//
// gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.create({
  trigger:'main',
  start:'top top',
  end:'bottom top',
  toggleClass: {
    targets:'html',
    className: 'has-scrolled',
  },
  markers: true,
});
ScrollTrigger.create({
  trigger:'.main-video',
  start:'top top+=65px',
  end:'bottom top+=65px',
  toggleClass: {
    targets:'html',
    className: 'button-color-white',
  },
  markers: true,
});
ScrollTrigger.create({
  trigger:'.c-button_color',
  start:'center bottom',
  toggleClass: {
    targets:'.c-button_color',
    className: 'is-active',
  },
  once: true,
  markers: true,
});
gsap.to('.pr1',{y:100,
  scrollTrigger:{
    trigger:'.trigger1',
    start:'center bottom',
    end:'bottom bottom',
    scrub: true,
    markers: true,
  }
});
gsap.to('.trigger1-cover',{opacity:1,y:-100,
  scrollTrigger:{
    trigger:'.trigger2',
    start:'top bottom',
    end:'top top',
    scrub: true,
    markers: true,
  }
});
let domHtml = document.querySelector('html');
window.addEventListener('load',function(){
  domHtml.classList.add('is-loaded');
  let headingText1 = document.querySelector('.c-heading_1').textContent;
  let headingText1New = [...headingText1].map((text) => '<span>'+text+'</span>').join('');
  document.querySelector('.c-heading_1').innerHTML = headingText1New;
  let headingText2 = document.querySelector('.c-heading_2').textContent;
  let headingText2New = [...headingText2].map((text) => '<span>'+text+'</span>').join('');
  document.querySelector('.c-heading_2').innerHTML = headingText2New;
  gsap.to('.c-heading_1 span',{
    y:0,
    stagger:0.05,
    delay:1.7,
  });
  gsap.to('.c-heading_2 span',{
    y:0,
    stagger:0.05,
    stagger:{
      from:'end',
      each:0.05,
    },
    delay:1.7,
  });
});

//ナビゲーション
let navButton = document.querySelector('.c-nav_button');
let cNav = document.querySelector('.c-nav');

navButton.addEventListener('click',function(){
  if(cNav.classList.contains('active')){
    cNav.classList.remove('active');
  }else{
    cNav.classList.add('active');
  }
});
}
