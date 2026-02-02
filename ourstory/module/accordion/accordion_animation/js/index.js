'use strict';

(function(){
  let accordionBtn = document.getElementById('accordion-btn');
  let accordionContents = document.getElementById('accordion-contents');
  let contentsH;
  let contentsHpx;
  accordionBtn.addEventListener('click',function(){
    contentsH = accordionContents.clientHeight;
    if(!accordionContents.classList.contains('active')){
      accordionContents.style.display = 'block';
      contentsHpx = accordionContents.clientHeight + 'px';
      accordionContents.animate([
      { height: 0 },
      { height: contentsHpx }
      ], {
        duration: 300, 
        easing :"ease-in-out",
      });
      accordionContents.classList.add('active');
      this.textContent = 'CLOSE';
    }else{
      contentsHpx = contentsH + 'px';
      let animation = accordionContents.animate([
        { height: contentsH + 'px'},
        { height: 0}
        ], {
          duration: 300, 
          easing :"ease-in-out",
      });
      animation.addEventListener('finish',function(){
        accordionContents.style.display = '';
        accordionContents.classList.remove('active');
        accordionBtn.textContent = 'OPEN';
      });
    }
  },false);
}).call(this);