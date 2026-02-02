'use strict';

(function(){
  let windowW = window.innerWidth;
  let windowH = window.innerHeight;
  let breakPoint = 768;

  window.addEventListener('resize',function(){
    windowW = window.innerWidth;
    windowH = window.innerHeight;
  })
  //kvアニメーション設置
  let lottieAnm = document.getElementById('lottie');
  var params = {
    container: lottieAnm,
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: 'data.json', // jsonのパスを指定
  };
  let anim = lottie.loadAnimation(params);
  anim.pause();
  //kvアニメーション実行
  window.addEventListener('load',function(){
    let tlkv = gsap.timeline();
    let mm = gsap.matchMedia();
    let circleCx;
    let circleCy;
    mm.add("(orientation: landscape) and (min-width: 960px)", () => {
      circleCx = (windowW * 0.33 - 153.6) + 'px';
      circleCy = '60%';
    });
    mm.add("(orientation: landscape) and (max-width: 959px)", () => {
      circleCx = (windowW * 0.23972603 - 59.8972603) + 'px';
      circleCy = '60%';
    });
    mm.add("(orientation: portrait) and (min-width: 600px)", () => {
      circleCx = (windowW * 0.32738095 - 46.4285714) + 'px';
      circleCy = '60%';
    });
    mm.add("(orientation: portrait) and (max-width: 599px)", () => {
      circleCx = (windowW * 0.19196429 + 25.0133929) + 'px';
      circleCy = '70%';
    });
    let lottieW = lottieAnm.clientWidth;
    let lottieHDiff = lottieW * 0.05497382;
    lottieAnm.style.marginTop = -lottieHDiff + 'px';
    tlkv.to('#kv-tit',0.7,{opacity: 1,transform: 'translateY(0)'},'+=1')
    .to('#kv-sent',0.7,{opacity: 1,transform: 'translateY(0)'})
    .to('.sgv-circle',1,{cx:circleCx,cy:circleCy,r:'0',ease: "power3.out",onComplete:()=>{anim.play();}},'timing1')
    .to('#lottie',1,{opacity:1},'timing1')
    .to('#stage',0.5,{backgroundColor: 'var(--bg-color)'},'timing1');
  });
  //スクロールダウン表示
  let kvSent = document.getElementById('kv-sent');
  let kvSentBottom;
  let scroll = document.getElementById('scroll');
  function scrollDownApear(timing){
    kvSentBottom = kvSent.offsetTop + kvSent.clientHeight;
    scroll.classList.remove('active');
    if(windowH - kvSentBottom > 200){
      setTimeout(function(){
        scroll.classList.add('active');
      },timing);
    }
  }
  window.addEventListener('load',function(){
    scrollDownApear(8500);
  });
  window.addEventListener('resize',function(){
    scrollDownApear(0);
  });

  //anm-boxアニメーション設定
  //h2タイトルにspan設置
  let title = document.querySelectorAll('.anm-title h2');
  for(let i=0;i<title.length;i++){
    let text = title[i].textContent;
    let sepalateText = [...text].map(function(char){return '<span>'+char+'</span>'}).join('');
    title[i].innerHTML = sepalateText;
  }
  //intersection observer でアニメーション発火
  let anmBox = document.getElementsByClassName('anm-box');
  let options = {
    rootMargin : "0% 0% -40% 0%",
    threshold: 0.1,
  }
  function calback(entries,observer){
    for(var i=0;i<entries.length;i++){
      if(entries[i].isIntersecting){
        let target = entries[i].target;
        target.classList.add('active');
        let chars = target.querySelectorAll('h2 span');
        let tl = gsap.timeline();
        tl.to(chars,0.8,{transform:'translateY(0)',opacity:1,delay:1.5,stagger:0.03},'timing1')
        .to(chars,0.5,{color:'var(--text-color)',delay:2.0,stagger:0.05},'timing1')
        .add(() => target.classList.add('list-appear'));
      }
    }
  }
  let observer = new IntersectionObserver(calback,options);
  for(let i=0;i<anmBox.length;i++){
    observer.observe(anmBox[i]);
  }

  //moreボタンクリック→事例表示
  //一覧表示ボタン表示・非表示ファンクション
  function moreBtnHide(){
    for(let i=0;i<anmBox.length;i++){
      let caseCount = anmBox[i].querySelectorAll('.case-list li').length;
      let thisMoreBtn = anmBox[i].querySelector('.more');
      thisMoreBtn.style.display = '';
      if(anmBox[i].id == 'web'){
          if(caseCount<5){
            thisMoreBtn.style.display = 'none';
          }
      }else if(anmBox[i].id == 'dtp'){
        if(caseCount<4){
          thisMoreBtn.style.display = 'none';
        }
      }
    }
  }
  //最初に表示される事例リストの高さを取得するファンクション
  let webListItemH;
  let dtpListItemH;
  function listItemHSet(){
    if(windowW>=breakPoint){
      webListItemH = document.querySelector('#web .case-list li').clientHeight * 2 + windowW * 0.039;
      dtpListItemH = document.querySelector('#dtp .case-list li').clientHeight;
    }else{
      webListItemH = document.querySelector('#web .case-list li').clientHeight * 4 + windowW * 0.039 * 3;
      dtpListItemH = document.querySelector('#dtp .case-list li').clientHeight * 3 + windowW * 0.039 * 2;
    }
  }
  //事例リストを囲むボックスの高さをリセットするファンクション
  let caseListBoxs = document.getElementsByClassName('case-list-box');
  function caseListBoxHReset(){
    for(let i=0;i<caseListBoxs.length;i++){
      caseListBoxs[i].style.height = '';
    }
  }
  moreBtnHide();
  listItemHSet();
  window.addEventListener('resize',function(){
    moreBtnHide();
    listItemHSet();
    caseListBoxHReset();
  });
  let moreBtn = document.getElementsByClassName('more');
  for(let i=0;i<moreBtn.length;i++){
    moreBtn[i].addEventListener('click',function(){
      let thisAnmBox =  this.parentElement;
      let caseList = thisAnmBox.querySelector('.case-list');
      let caseListBox = thisAnmBox.querySelector('.case-list-box');
      let caseListMore;
      let listItemH;
      if(thisAnmBox.id == 'web'){
        caseListMore = thisAnmBox.querySelectorAll('.case-list li:nth-child(n+5)');
        listItemH = webListItemH;
      }else if(thisAnmBox.id == 'dtp'){
        caseListMore = thisAnmBox.querySelectorAll('.case-list li:nth-child(n+4)');
        listItemH = dtpListItemH;
      }

      if(!thisAnmBox.classList.contains('more-open')){
        caseListBox.style.height = listItemH + 'px';
        caseListMore.forEach((elem) => elem.style.display = 'block');
        setTimeout(function(){
          thisAnmBox.classList.add('more-open');
        },10);
        caseListBox.style.height = caseList.clientHeight + 'px';
      }else{
        caseListBox.style.height = caseList.clientHeight + 'px';
        caseListBox.style.height = listItemH + 'px';
        thisAnmBox.classList.remove('more-open');
        setTimeout(function(){
          caseListMore.forEach((elem) => elem.style.display = 'none');
        },500);
        window.scrollTo({
          top:window.scrollY - (caseList.clientHeight - listItemH),
          behavior:'smooth'
        });
      }
    })
  }

  //画像クリック→詳細モーダル表示
  let caseLinks = document.getElementsByClassName('case-link');
  let modalBox = document.getElementById('modal-box');
  for(let i=0;i<caseLinks.length;i++){
    caseLinks[i].addEventListener('click',function(e){
      e.preventDefault();
      modalBox.classList.add('active');
      let type = this.dataset.caseType;
      let file = `./json/${type}.json`;
      let dataId = this.dataset.id;
      let layout = this.dataset.layout;
      fetch(file)
      .then(res => res.json())
      .then(data => {
        let caseBox = document.createElement('div');
        caseBox.setAttribute('id','case-box');
        let txtBox = document.createElement('div');
        txtBox.setAttribute('id','txt-box');
        let title = document.createElement('h3');
        title.textContent = data[dataId]['title'];
        let url = document.createElement('p');
        url.setAttribute('id','url');
        url.textContent = data[dataId]['url'];
        let description = document.createElement('p');
        description.setAttribute('id','description');
        description.textContent = data[dataId]['description'];
        txtBox.appendChild(title);
        txtBox.appendChild(url);
        txtBox.appendChild(description);
        caseBox.appendChild(txtBox);
        let imgBox = document.createElement('div');
        imgBox.setAttribute('id','img-box');
        imgBox.setAttribute('class',layout);
        let img = document.createElement('p');
        img.setAttribute('class','img');
        let imgItem = document.createElement('img');
        imgItem.setAttribute('src',data[dataId]['img']);
        img.appendChild(imgItem);
        imgBox.appendChild(img);
        caseBox.appendChild(imgBox);
        let modalClose = document.createElement('div');
        modalClose.setAttribute('id','modal-close');
        caseBox.appendChild(modalClose);
        modalBox.appendChild(caseBox);
      })
      .catch(e => window.alert(e.message));
    });
  }
  window.addEventListener('click',function(e){
    if(e.target.id == 'modal-box'){
      modalBox.textContent = null;
      modalBox.classList.remove('active');
    }
    if(e.target.id == 'modal-close'){
      modalBox.textContent = null;
      modalBox.classList.remove('active');

    }

  },false);
}).call(this);