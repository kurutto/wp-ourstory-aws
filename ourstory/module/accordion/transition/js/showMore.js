export class ShowMore{
  constructor(item,openText,closeText,scroll){//scrollは真偽値
    this.item = item;
    this.showMoreBtn = item.querySelector('.c-show-more--btn');
    this.showMoreBody = item.querySelector('.c-show-more--body');
    this.showMoreBodyH;
    this.openText = openText;
    this.closeText = closeText;
    this.scroll = scroll;
    this.init();

  }
  init(){
    this.showMoreBtn.addEventListener('click',()=>{
      if(this.item.classList.contains('is-open')){
        this.showMoreBodyH = this.showMoreBody.offsetHeight;
        this.item.classList.remove('is-open');
        this.showMoreBtn.textContent = this.openText;
        if(this.scroll){
          scrollBy(0,-this.showMoreBodyH);
        }
      }else{
        this.item.classList.add('is-open');
        this.showMoreBtn.textContent = this.closeText;
      }
    });
  }
}