'use strict';

(function(){
  let loginArea = document.getElementById('login-area');
  let loginContents = document.getElementById('login-contents');
  let allCookies = document.cookie;
  let allCookiesArr = allCookies.split(';');
  let checkCookie = false;
  for(let i = 0,len = allCookiesArr.length;i<len;i++){
    let key = allCookiesArr[i].substring(0,(allCookiesArr[i].indexOf('=')));
    if(key == 'pwData'){
      checkCookie = true;
    }
  }

  if (!checkCookie){
    loginContents.classList.remove('appear');
    let inputPW = document.getElementById('inputPW');
    let confirm = document.getElementById('confirm');
    let error = document.getElementById('error');
    let pw = 382947;
    let time = 30;
    confirm.addEventListener('click',function(){
      if(inputPW.value == pw){
        document.cookie = 'pwData=382947;max-age=' + time;
        loginArea.classList.add('hide');
        loginContents.classList.add('appear');
      }else if(inputPW.value != pw){
        error.textContent='パスワードが違います';
      }
    },false);
  }else{
    loginArea.classList.add('hide');
    loginContents.classList.add('appear');
  }
}).call(this);