export class Parallax{
  constructor(item,scrollTop,amount){
    this.item = item;
    this.itemWrap = item.parentElement;
    this.itemWrapH = this.itemWrap.offsetHeight;
    this.itemWrapTop = this.itemWrap.getBoundingClientRect().top + scrollTop;
    this.parallaxAmount = amount;
    this.inWindowItemWrapH;
    this.parallaxTop;
  }
  //window.addEventListener('resize')時
  remeasurement(scrollTop){
    this.itemWrapTop = this.itemWrap.getBoundingClientRect().top +scrollTop;
    this.itemWrapH = this.itemWrap.offsetHeight;
  }
  //window.addEventListener('scroll')時
  init(windowH,scrollTop){
    if(((scrollTop + windowH) > this.itemWrapTop) && (scrollTop < (this.itemWrapTop + this.itemWrapH))){
      this.inWindowItemWrapH = scrollTop + windowH - this.itemWrapTop;
      this.parallaxTop = this.inWindowItemWrapH * this.parallaxAmount * (-1);
      this.item.style.transform = 'translateY(' + this.parallaxTop + 'px)';
    }
  }
}