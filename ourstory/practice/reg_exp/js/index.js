'use strict';

(function(){
  let formCheck = document.getElementsByClassName('form-check');
  let formCheckLen = formCheck.length;
  let alartSet = document.getElementsByClassName('alart-set');
  for(var i=0;i<formCheckLen;i++){
    let rule;
    let alart;
    if(formCheck[i].classList.contains('check-kana')){
      rule = /^[\u30A0-\u30FF]+$/;
      alart = '全角カタカナで入力してください。';
    }else if(formCheck[i].classList.contains('check-num')){
      rule = /^[\d]+$/;
      alart = '半角数字で入力してください。'
    }else if(formCheck[i].classList.contains('check-tel1')){
      rule = /^[\d]{2,4}/;
      alart = '半角数字で入力してください。'
    }else if(formCheck[i].classList.contains('check-tel2')){
      rule = /^[\d]{2,4}/;
      alart = '半角数字で入力してください。'
    }else if(formCheck[i].classList.contains('check-tel3')){
      rule = /^[\d]{4}/;
      alart = '半角数字で入力してください。'
    }else if(formCheck[i].classList.contains('check-mail')){
      rule = /([a-z\d+\-.]+)@([a-z\d\-]+(\.[a-z]+)*)/;
      alart = 'メールアドレスを入力してください。'
    }
    formCheck[i].addEventListener('change',function(){
      let input = this.value;
      let parrentElem = this.parentElement;
      let error = 0;
      if(!parrentElem.classList.contains('alart-set')){
        deletItems(this.parentElement,'alart');
        if((!rule.test(input)) && (!input == '')){
          setAlart('alart',alart,this.parentElement);
        }
      }
      
      if(parrentElem.classList.contains('alart-set')){
        if(!rule.test(input) && !(input=='')){
          this.setAttribute('data-error','1');
        }else if(rule.test(input) || (input=='')){
          this.setAttribute('data-error','0');
        }
        let elems = parrentElem.getElementsByClassName('form-check');
        let elemsLen = elems.length;
        for(var i=0;i<elemsLen;i++){
          if(elems[i].getAttribute('data-error')!=null){
            error += parseInt(elems[i].getAttribute('data-error'));
          }
        }
        if(error == 0){
          deletItems(parrentElem,'alart');
        }else if(error >= 1){
          deletItems(parrentElem,'alart');
          setAlart('alart',alart,parrentElem);
        }
      }
    });
  }
  let confirm = document.getElementById('confirm');
  let required = document.getElementsByClassName('required');
  let requiredLen = required.length;
  let requiredSet = document.getElementsByClassName('required-set');
  let requiredSetLen = requiredSet.length;
  confirm.addEventListener('click',function(){
    for (var j=0;j<requiredLen;j++){
      deletItems(required[j].parentElement,'alart-required');
      if(required[j].value == ''){
        setAlart('alart-required','必須項目です。',required[j].parentElement);
      }
    }
    
    for(var k=0;k<requiredSetLen;k++){
      deletItems(requiredSet[k],'alart-required');
      let requiredItem = requiredSet[k].getElementsByTagName('input');
      let requiredItemLen = requiredItem.length;
      let elemValue = true;
      for(var k2=0;k2<requiredItemLen;k2++){
        if(requiredItem[k2].value == ''){
          elemValue = false;
        }
      }
      if(!elemValue){
        setAlart('alart-required','必須項目です。',requiredSet[k]);
      }
    }
  });
  for (var l=0;l<requiredLen;l++){
    if(!required[l].parentElement.classList.contains('required-set')){
      required[l].addEventListener('change',function(){
      if(!this.value == ''){
        deletItems(this.parentElement,'alart-required');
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