'use strict';

(function(){
  const progressCover = document.getElementById('progress-cover');
  let animationContainer = document.getElementById('animation-container');
  const canvas = document.querySelector('canvas');
  const loadAnm = canvas.getContext('2d');
  let anmWidth = animationContainer.clientWidth;
  let anmHeight = animationContainer.clientHeight;
  canvas.width = anmWidth;
  canvas.height = anmHeight;
  let angle = 12;

  loadAnm.translate(anmWidth/2,anmHeight/2);
  
  function rotate(){
    loadAnm.rotate(Math.PI/180*angle);
  }
  function setRect(){
    loadAnm.rect(-anmWidth/2,-anmHeight/2,anmWidth,anmHeight);
    loadAnm.fillStyle = 'rgba(255, 255, 255, 0.3)';
    loadAnm.fill();
  }
  function draw(){
    loadAnm.beginPath();
    loadAnm.moveTo(0,-anmHeight/2);
    loadAnm.lineTo(0,-anmHeight/2+anmHeight*0.07);
    loadAnm.strokeStyle = '#ccc';
    loadAnm.lineWidth = anmHeight*0.05;
    loadAnm.stroke();
  }
  let update = setInterval(function() {
    rotate();
    setRect()
    draw();
  }, 50);

  if(canvas.getContext === 'undefined'){
    return;
  }
  window.addEventListener('load',function(){
    this.setTimeout(function(){
      progressCover.classList.add('loaded');
      clearInterval(update);
    },3000);
  });
}).call(this);