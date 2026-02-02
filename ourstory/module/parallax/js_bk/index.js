import { Parallax } from './parallax.js';

(function(){
  let windowH = window.innerHeight;
  let scrollTop = window.scrollY;
  window.addEventListener('resize',() =>{
    windowH = window.innerHeight;
  });
  window.addEventListener('scroll',() =>{
    scrollTop = window.scrollY;
  });
  let palallaxItems = document.querySelectorAll('.parallax-item');
  palallaxItems.forEach(palallaxItem => {
    let palallaxObj = new Parallax(palallaxItem,scrollTop,0.1);
    window.addEventListener('resize',() =>{
      palallaxObj.remeasurement(scrollTop);
    });
    window.addEventListener('scroll',() => {
      palallaxObj.init(windowH,scrollTop);
    });
  });
}).call(this);