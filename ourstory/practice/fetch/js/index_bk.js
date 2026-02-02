'use strict';

(function(){
  let postcode = document.getElementById('postcode');
  let submit = document.getElementById('submit');
  let result = document.getElementById('result');
  submit.addEventListener('click',function(){
    console.log('a');
    let params = new URLSearchParams;
    params.set('postcode',postcode.value);
    fetch(`php/fetch_query.php?${params.toString()}`)
    .then(res => res.text())
    .then(text => result.textContent = text);
  },false);

}).call(this);