'use strict';

(function(){
  let formCheck = document.getElementsByClassName('form-check');
  let alartSet = document.getElementsByClassName('alart-set');
  for(let elem of formCheck){
    let rule;
    let alart;
    if(elem.classList.contains('check-kana')){
      rule = /^[\u30A0-\u30FF]+$/;
      alart = '全角カタカナで入力してください。';
    }else if(elem.classList.contains('check-num')){
      rule = /^[\d]+$/;
      alart = '半角数字で入力してください。'
    }else if(elem.classList.contains('check-tel1')){
      rule = /^[\d]{2,4}/;
      alart = '半角数字で入力してください。'
    }else if(elem.classList.contains('check-tel2')){
      rule = /^[\d]{2,4}/;
      alart = '半角数字で入力してください。'
    }else if(elem.classList.contains('check-tel3')){
      rule = /^[\d]{4}/;
      alart = '半角数字で入力してください。'
    }else if(elem.classList.contains('check-mail')){
      rule = /([a-z\d+\-.]+)@([a-z\d\-]+(\.[a-z]+)*)/;
      alart = 'メールアドレスを入力してください。'
    }
    elem.addEventListener('change',function(){
      let input = elem.value;
      let parrentElem = elem.parentElement;
      let error = 0;
      if(!parrentElem.classList.contains('alart-set')){
        deletItems(elem.parentElement,'alart');
        if((!rule.test(input)) && (!input == '')){
          setAlart('alart',alart,elem.parentElement);
        }
      }
      
      if(parrentElem.classList.contains('alart-set')){
        if(!rule.test(input) && !(input=='')){
          elem.setAttribute('data-error','1');
        }else if(rule.test(input) || (input=='')){
          elem.setAttribute('data-error','0');
        }
        let elems = parrentElem.getElementsByClassName('form-check');
        for(let elem of elems){
          if(elem.getAttribute('data-error')!=null){
            error += parseInt(elem.getAttribute('data-error'));
          }
        }
        if(error == 0){
          deletItems(parrentElem,'alart');
        }else if(error >= 1){
          console.log(error);
          deletItems(parrentElem,'alart');
          setAlart('alart',alart,parrentElem);
        }
      }
    });
  }
  let confirm = document.getElementById('confirm');
  let required = document.getElementsByClassName('required');
  let requiredSet = document.getElementsByClassName('required-set');
  confirm.addEventListener('click',function(){
    for (let elem of required){
      deletItems(elem.parentElement,'alart-required');
      if(elem.value == ''){
        setAlart('alart-required','必須項目です。',elem.parentElement);
      }
    }
    for(let elemSet of requiredSet){
      deletItems(elemSet,'alart-required');
      let requiredItem = elemSet.getElementsByTagName('input');
      let elemValue = true;
      for(let elem of requiredItem){
        if(elem.value == ''){
          elemValue = false;
        }
      }
      if(!elemValue){
        setAlart('alart-required','必須項目です。',elemSet);
      }
    }
  });
  for (let elem of required){
    if(!elem.parentElement.classList.contains('required-set')){
    elem.addEventListener('change',function(){
      if(!elem.value == ''){
        deletItems(elem.parentElement,'alart-required');
      }
    });
  }
  }
  function deletItems(elem,alart){
    let deletItem = elem.getElementsByClassName(alart);
    if(deletItem[0]){
      deletItem[0].remove();
    }
  }
  function setAlart(className,text,elem){
    let alartText = document.createTextNode('');
    let alartItem = document.createElement('p');
    alartItem.classList.add(className);
    alartItem.appendChild(alartText);
    alartItem.textContent = text;
    elem.appendChild(alartItem);
  }
}).call(this);