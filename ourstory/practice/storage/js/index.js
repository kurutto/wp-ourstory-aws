'use strict';

(function(){
  let loginContents = document.getElementById('login-contents');
  let loginArea = document.getElementById('login-area');
  let error = document.getElementById('error');
  let inputPW = document.getElementById('inputPW');
  let confirm = document.getElementById('confirm');
  let pw = 382947;
  let time = 30000;
  let storage = localStorage;
  let storageCheck = false;
  for(let i = 0;i<storage.length;i++){
    let key = storage.key(i);
    if(key == 'pwData'){
      storageCheck = true;
    }
  }
  if (storageCheck){
    let data = JSON.parse(storage.getItem('pwData'));
    let nowTime = new Date;
    let nowTimeStamp = nowTime.getTime();
    let setTimeStamp = data.time;
    let timeInterval = nowTimeStamp - setTimeStamp;
    if(timeInterval > time){
      delete storage.pwData;
    }else{
      loginArea.classList.add('hide');
      loginContents.classList.add('appear');
    }
  }
  confirm.addEventListener('click',function(){
    if(inputPW.value == pw){
      let setTime = new Date;
      let setTimeStamp = setTime.getTime();
      let pwData = { pw : inputPW.value , time : setTimeStamp};
      storage.setItem('pwData',JSON.stringify(pwData));
      loginArea.classList.add('hide');
      loginContents.classList.add('appear');
    }else if(inputPW.value != pw){
      error.textContent='パスワードが違います';
    }
  },false);
}).call(this);