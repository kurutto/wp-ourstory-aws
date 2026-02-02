"use strict";

(function () {
  //kv area

  //スマートフォン、タブレット、パソコン判定
  let agent = window.navigator.userAgent.toLowerCase();
  let smartphone =
    agent.indexOf("iphone") != -1 ||
    agent.indexOf("ipod") != -1 ||
    (agent.indexOf("android") != -1 && agent.indexOf("mobile") != -1);
  let tablet =
    agent.indexOf("ipad") != -1 ||
    (agent.indexOf("android") != -1 && agent.indexOf("mobile") === -1);
  let ios =
    agent.indexOf("ipad") != -1 ||
    agent.indexOf("iphone") != -1 ||
    agent.indexOf("ipad") != -1;
  let device;
  if (smartphone) {
    device = "sp";
  } else if (tablet) {
    device = "tablet";
  } else {
    device = "pc";
  }

  //変数
  let kvVideoBox = document.querySelector(".p-kv-video-box");
  let windowW = window.innerWidth;
  let windowH = window.innerHeight;
  let wRatio = windowH / windowW;
  let lastWindowW = window.innerWidth;
  let src;
  let imgSrc;
  let replaceSrc;
  let imgReplaceSrc;
  let kvImg;

  //動画タグ入力
  if (device == "sp" || device == "tablet") {
    if (wRatio >= 1) {
      kvVideoBox.insertAdjacentHTML(
        "beforeend",
        '<video muted playsinline loop preload="auto" src="home/mp4/summer_sp.mp4" class="p-kv-video-box__video"></video>',
      );
    } else {
      kvVideoBox.insertAdjacentHTML(
        "beforeend",
        '<video muted playsinline loop preload="auto" src="home/mp4/summer_ls.mp4" class="p-kv-video-box__video"></video>',
      );
    }
  } else {
    kvVideoBox.insertAdjacentHTML(
      "beforeend",
      '<video muted playsinline loop preload="auto" src="home/mp4/summer_pc.mp4" class="p-kv-video-box__video"></video>',
    );
  }
  let kvVideo = document.querySelector(".p-kv-video-box__video");
  kvSizeSet(kvVideo);
  kvVideo.play();

  //モバイルデバイス省電力モード時静止画像表示
  if (kvVideo.paused) {
    if (wRatio >= 1) {
      kvVideoBox.insertAdjacentHTML(
        "beforeend",
        '<img src="home/img/summer_sp.jpg" class="p-kv-video-box__img" alt="">',
      );
    } else {
      kvVideoBox.insertAdjacentHTML(
        "beforeend",
        '<img src="home/img/summer_ls.jpg" class="p-kv-video-box__img" alt="">',
      );
    }
    kvImg = document.querySelector(".p-kv-video-box__img");
    kvSizeSet(kvImg);
  }

  //モバイルデバイス回転時、動画・画像回転
  if (device == "sp" || device == "tablet") {
    //iphone safari等resizeイベントが正常に発火しないブラウザに対応
    if (window.ResizeObserver) {
      let resizeObserver = new ResizeObserver(function (entries) {
        if (entries[0].contentRect) {
          if (lastWindowW != entries[0].contentRect.width) {
            //アドレスバーの出現によるresizeを省く
            lastWindowW = entries[0].contentRect.width;
            windowW = entries[0].contentRect.width;
            windowH = entries[0].contentRect.height;
            wRatio = windowH / windowW;
            kvChange();
          }
        }
      });
      let windowBox = document.querySelector(".p-home-window-box");
      resizeObserver.observe(windowBox);
    } else {
      window.addEventListener(
        "resize",
        function () {
          if (lastWindowW != window.innerWidth) {
            //アドレスバーの出現によるresizeを省く
            lastWindowW = window.innerWidth;
            windowW = window.innerWidth;
            windowH = window.innerHeight;
            wRatio = windowH / windowW;
            kvChange();
          }
        },
        false,
      );
    }
    //パソコンサイズ変更時縦横サイズ調整
  } else {
    window.addEventListener(
      "resize",
      function () {
        windowW = window.innerWidth;
        windowH = window.innerHeight;
        wRatio = windowH / windowW;
        kvSizeSet(kvVideo);
      },
      false,
    );
  }

  kvTxt();

  //縦横サイズ調整ファンクション
  function kvSizeSet(kvItem) {
    kvVideoBox.style.height = windowH + "px";
    if (wRatio >= 9 / 16) {
      kvItem.style.height = "100%";
      kvItem.style.width = "auto";
    } else {
      kvItem.style.height = "auto";
      kvItem.style.width = "100%";
    }
  }
  //動画・画像切り替えファンクション
  function kvChange() {
    if (!kvVideo.paused) {
      let videoCurrentTime = kvVideo.currentTime;
      src = kvVideo.getAttribute("src");
      if (wRatio < 1) {
        replaceSrc = src.replace("_sp", "_ls");
      } else {
        replaceSrc = src.replace("_ls", "_sp");
      }
      kvVideo.setAttribute("src", replaceSrc);
      kvSizeSet(kvVideo);
      kvVideo.currentTime = videoCurrentTime;
      kvVideo.play();
    } else {
      imgSrc = kvImg.getAttribute("src");
      if (wRatio >= 1) {
        imgReplaceSrc = imgSrc.replace("_ls", "_sp");
      } else {
        imgReplaceSrc = imgSrc.replace("_sp", "_ls");
      }
      kvImg.setAttribute("src", imgReplaceSrc);
      kvSizeSet(kvImg);
    }
  }
  //メインビジュアルテキストアニメーション
  function kvTxt() {
    let kvTextItem = document.querySelectorAll(".p-kv-text-box__item");
    kvTextItem.forEach((item) => {
      let totalLength = item.getTotalLength() + "px";
      item.style.setProperty("--kvtxt-stroke-dasharray", totalLength);
      item.style.setProperty("--kvtxt-stroke-dashoffset", totalLength);
      item.classList.add("is-loaded");
    });
  }

  // site update area, module area, practice area, pickup articles area common
  function indexList(pagerItems, pagerItem, dataName, generateList, listName) {
    let linkList = document.getElementById(listName);
    let linklistH = linkList.clientHeight;
    linkList.style.minHeight = linklistH + "px";
    pagerItems.forEach((item) => {
      item.classList.remove("is-active");
    });
    pagerItem.classList.add("is-active");
    let elemNo = pagerItem.textContent;
    let changeMin = (elemNo - 1) * 5;
    let changeMax = changeMin + 5;
    while (linkList.firstChild) {
      linkList.removeChild(linkList.firstChild);
    }
    let frag = document.createDocumentFragment();
    for (let i = changeMin; i < changeMax; i++) {
      if (window.homeData[dataName][i] !== undefined) {
        generateList(window.homeData[dataName], i, frag);
      }
    }
    linkList.appendChild(frag);
  }

  function basicLinkList(datas, i, frag) {
    let li = document.createElement("li");
    let anchor = document.createElement("a");
    anchor.href = datas[i].link;
    let text = document.createTextNode(datas[i].title);
    anchor.appendChild(text);
    li.appendChild(anchor);
    frag.appendChild(li);
  }

  //site update area
  let siteUpdateArea = document.querySelector(".p-ud-area");
  let updatePagerItems = siteUpdateArea.querySelectorAll(".c-home-pager__item");
  updatePagerItems[0].classList.add("is-active");
  function updateLinkList(datas, i, frag) {
    let li = document.createElement("li");
    let anchor = document.createElement("a");
    let spanDate = document.createElement("span");
    spanDate.classList.add("c-home-date-list__date");
    let spanTitle = document.createElement("span");
    spanTitle.classList.add("c-home-date-list__title");
    anchor.href = datas[i].link;
    let date = document.createTextNode(datas[i].date);
    spanDate.appendChild(date);
    anchor.appendChild(spanDate);
    let title = document.createTextNode(datas[i].title);
    spanTitle.appendChild(title);
    anchor.appendChild(spanTitle);
    li.appendChild(anchor);
    frag.appendChild(li);
  }
  updatePagerItems.forEach((updatePagerItem) => {
    updatePagerItem.addEventListener("click", () => {
      indexList(
        updatePagerItems,
        updatePagerItem,
        "updates",
        updateLinkList,
        "p-ud-area__list",
      );
    });
  });

  //module area
  let moduleArea = document.querySelector(".p-module-area");
  let modulePagerItems = moduleArea.querySelectorAll(".c-home-pager__item");
  modulePagerItems[0].classList.add("is-active");
  modulePagerItems.forEach((modulePagerItem) => {
    modulePagerItem.addEventListener("click", () => {
      indexList(
        modulePagerItems,
        modulePagerItem,
        "modules",
        basicLinkList,
        "p-module-area__list",
      );
    });
  });

  //practice area
  let practiceArea = document.querySelector(".p-practice-area");
  let practicePagerItems = practiceArea.querySelectorAll(".c-home-pager__item");
  practicePagerItems[0].classList.add("is-active");
  practicePagerItems.forEach((practicePagerItem) => {
    practicePagerItem.addEventListener("click", () => {
      indexList(
        practicePagerItems,
        practicePagerItem,
        "practices",
        basicLinkList,
        "p-practice-area__list",
      );
    });
  });

  //plugin area
  let pluginArea = document.querySelector(".p-plugin-area");
  let pluginPagerItems = pluginArea.querySelectorAll(".c-home-pager__item");
  if (pluginPagerItems[0]) {
    pluginPagerItems[0].classList.add("is-active");
  }
  pluginPagerItems.forEach((pluginPagerItem) => {
    pluginPagerItem.addEventListener("click", () => {
      indexList(
        pluginPagerItems,
        pluginPagerItem,
        "plugins",
        basicLinkList,
        "plugin-area__list",
      );
    });
  });
}).call(this);
