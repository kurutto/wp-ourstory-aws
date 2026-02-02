import { getViewport } from "/ourstory/module/js/viewport.js";
import { getScrollY, onScrollChange } from "/ourstory/module/js/scroll.js";

export class Parallax {
  constructor(parallaxBox, breakPoint) {
    this.parallaxBox = parallaxBox;
    this.parallaxItems = parallaxBox.querySelectorAll(".c-parallax--item");
    this.parallaxItemsPC = parallaxBox.querySelectorAll(".c-parallax--item-pc");
    this.parallaxItemsSP = parallaxBox.querySelectorAll(".c-parallax--item-sp");
    this.parallaxBoxH = this.parallaxBox.offsetHeight;
    this.parallaxBoxTop =
      this.parallaxBox.getBoundingClientRect().top + getScrollY();
    this.inWindowParallaxBoxH;
    this.breakPoint = breakPoint;
    this.scroll = this.scroll.bind(this);
    window.addEventListener("resize", () => this.remeasurement());
    onScrollChange((scrollY) => this.scroll(scrollY));
  }
  remeasurement() {
    this.parallaxBoxTop =
      this.parallaxBox.getBoundingClientRect().top + getScrollY();
    this.parallaxBoxH = this.parallaxBox.offsetHeight;
    this.reset(this.parallaxItems);
    this.reset(this.parallaxItemsPC);
    this.reset(this.parallaxItemsSP);
    this.scroll(getScrollY());
  }
  reset(arr) {
    if (arr) {
      arr.forEach((item) => {
        item.style.transform = "";
      });
    }
  }
  scroll(scrollY) {
    if (
      scrollY + getViewport().height > this.parallaxBoxTop &&
      scrollY < this.parallaxBoxTop + this.parallaxBoxH
    ) {
      this.inWindowParallaxBoxH =
        scrollY + getViewport().height - this.parallaxBoxTop;

      const applyTransform = (items) => {
        items.forEach((item) => {
          const amount = Number(item.dataset.amount);
          item.style.transform =
            "translateY(" + this.inWindowParallaxBoxH * amount * -1 + "px)";
        });
      };
      applyTransform(this.parallaxItems);

      if (getViewport().width >= this.breakPoint && this.parallaxItemsPC) {
        applyTransform(this.parallaxItemsPC);
      }
      if (getViewport().width < this.breakPoint && this.parallaxItemsSP) {
        applyTransform(this.parallaxItemsSP);
      }
    }
  }
}
