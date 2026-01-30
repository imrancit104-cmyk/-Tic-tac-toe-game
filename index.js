let turn = 'X';
let wonMan;
let loserMan;
let gameOver=false;
let turnAudio = new Audio("ting.mp3");
let soundPlay = new Audio("sound.mp3");
const changeTurn = () => {
  return turn === 'X' ? 'O' : 'X';
};

let gameBox = document.querySelectorAll('.gameText');
Array.from(gameBox).forEach(element => {
    let boxText;
    boxText = element.querySelector('.boxtext');
    element.addEventListener('click', () => {
      if (boxText.innerHTML === '' && !gameOver) {
        boxText.innerHTML = turn;
         winCheck();
         if(!gameOver){
        turn = changeTurn();
        document.getElementById('turnInfo').innerText =turn;
          turnAudio.play();
         
      }
      }
    });
});

const winCheck=() => {
    let boxtexts=document.getElementsByClassName('boxtext');
    let win=[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];
    win.forEach(e => {
        if((boxtexts[e[0]].innerText===boxtexts[e[1]].innerText) && (boxtexts[e[2]].innerText===boxtexts[e[1]].innerText) && (boxtexts[e[0]].innerText!==''))
        {
            gameOver=true;
             wonMan=boxtexts[e[0]].innerText;
            banner();
        }
    });
    draw();
};
let reset=document.getElementById('reset');
   reset.addEventListener('click',()=>{
    let boxtexts=document.getElementsByClassName('boxtext');
    Array.from(boxtexts).forEach(element => {
        element.innerText = '';
    });
    turn = 'X';
    gameOver=false;
document.getElementById('turnInfo').innerText = 'X';

});

soundPlay.loop = true;
let playSound=document.getElementById('playSound');
playSound.addEventListener('click', () => {
  if(playSound.innerHTML==='Play Sound'){
  playSound.innerHTML="Stop Sound";
}
else if(playSound.innerHTML==='Stop Sound'){
  playSound.innerHTML="Play Sound";
}
  if (soundPlay.paused) {
    soundPlay.currentTime = 0;
    soundPlay.play();
  } else {
    soundPlay.pause();
  }
});


let banner=() => {
  overlayShow();
  let bannerText=document.createElement('div');
  bannerText.id='bannermsg';
  let heading=document.createElement('h2');
  heading.id='headingH2';
  if(wonMan==='X'){
    loserMan='O';
  }
  else if(wonMan==='O'){
    loserMan='X';
  }
  heading.innerText=`👑\n${wonMan} Congratulations! \n ${loserMan} Better Luck Next Time!`;
  let btn=document.createElement('button');
  btn.id='resetBtn';
  btn.innerText='Restart';
  bannerText.appendChild(heading);
  bannerText.appendChild(btn);
  document.body.appendChild(bannerText);
  btn.addEventListener('click',()=>{
    let boxtexts=document.getElementsByClassName('boxtext');
    Array.from(boxtexts).forEach(element => {
        element.innerText = '';
    });
    turn = 'X';
    gameOver=false;
    document.getElementById('turnInfo').innerText = 'X';
    bannerText.remove();
    document.getElementById('overlay').remove();
  })
}


const overlayShow=()=>{
let overlay=document.createElement('div');
overlay.id='overlay';
document.body.appendChild(overlay);
}


const draw=() => {
  let boxtexts=document.getElementsByClassName('boxtext');
   let allFilled=Array.from(boxtexts).every(element => {
      return element.innerText !== '';
   });
   if(allFilled && !gameOver){
      overlayShow();
      let bannerText=document.createElement('div');
      bannerText.id='bannermsg';
       let heading=document.createElement('h2');
      heading.id='headingH2';
      heading.innerText=`It's a Draw! 🤝`;
      let btn=document.createElement('button');
      btn.id='resetBtn';
       btn.innerText='Restart';
  bannerText.appendChild(heading);
  bannerText.appendChild(btn);
  document.body.appendChild(bannerText);
  
  btn.addEventListener('click',()=>{
    let boxtexts=document.getElementsByClassName('boxtext');
    Array.from(boxtexts).forEach(element => {
        element.innerText = '';
    });
    turn = 'X';
    gameOver=false;
    document.getElementById('turnInfo').innerText = 'X';
    bannerText.remove();
    document.getElementById('overlay').remove();
  });
   }
  }
 

  