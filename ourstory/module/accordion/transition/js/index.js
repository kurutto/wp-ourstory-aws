import { ShowMore } from './showMore.js';
(function(){
  'use strict';
  let showMoreItems = document.querySelectorAll('.c-show-more');
  showMoreItems.forEach(showMoreItem => {
    new ShowMore(showMoreItem,'OPEN','CLOSE',false);
  });
}).call(this);