export const youtubeModal = () => {
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName("script")[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
  const youtubeModals = document.querySelectorAll(".youtube-modal");
  const youtubeArea = document.getElementById("c-youtube__area");
  const modalBox = document.querySelector(".c-modal__box");
  const youtubeBox = document.querySelector(".c-youtube__box");
  let player;
  const onYouTubeIframeAPIReady = (videoId, area) => {
    player = new YT.Player(area, {
      height: "390",
      width: "640",
      videoId: videoId,
      playerVars: {
        autoplay: 0,
        playsinline: 1,
        rel: 0,
      },
      events: {
        onStateChange: onPlayerStateChange,
      },
    });
  };
  const onPlayerStateChange = (event) => {
    if (event.data == YT.PlayerState.ENDED) {
      event.target.stopVideo();
    }
  };
  youtubeModals.forEach((youtubeModal) => {
    youtubeModal.addEventListener("click", (e) => {
      e.preventDefault();
      const youtubeId = youtubeModal.dataset.youtubeId;
      const poster = youtubeModal.dataset.poster;
      if (poster) {
        const posterElm = document.createElement("p");
        const img = document.createElement("img");
        posterElm.classList.add("c-youtube__box__poster");
        img.src = poster;
        img.alt = "";
        posterElm.appendChild(img);
        youtubeBox.appendChild(posterElm);
        posterElm.addEventListener("click", () => {
          posterElm.remove();
          player.playVideo();
        });
      }
      if (player) {
        player.cueVideoById(youtubeId);
      } else {
        onYouTubeIframeAPIReady(youtubeId, youtubeArea);
      }
    });
  });
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.attributeName === "class") {
        if (!modalBox.classList.contains("modal-open")) {
          player.stopVideo();
          const posterElm = modalBox.querySelector(".c-youtube__box__poster");
          if (posterElm) posterElm.remove();
        }
      }
    });
  });
  observer.observe(modalBox, { attributes: true });
};
