(function(){
  'use strict';
  let mm = gsap.matchMedia();
  window.addEventListener('load',function(){
    gsap.to('.p-box1--bg',{y:-30,
      scrollTrigger:{
        trigger:'.p-box1',
        start:'top center',
        end:'bottom top',
        scrub: true,
      }
    });
    gsap.to('.p-box2--bg',{y:-70,
      scrollTrigger:{
        trigger:'.p-box2',
        start:'top bottom',
        end:'bottom top',
        scrub: true,
      }
    });
    mm.add("(min-width: 751px)", () => {
      gsap.to('.p-box1--txt',{y:-80,
        scrollTrigger:{
          trigger:'.p-box1',
          start:'top center',
          end:'bottom top',
          scrub: true,
        }
      });
      gsap.to('.p-box1--title',{y:-50,
        scrollTrigger:{
          trigger:'.p-box1',
          start:'top center',
          end:'bottom top',
          scrub: true,
        }
      });
    });
  });
}).call(this);