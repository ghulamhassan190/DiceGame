console.log('javascript runing');
let leaderBoardArr=JSON.parse(localStorage.getItem('leaderBoard') || [])
var playerName1=prompt('what is player NAme is One')
var playerName2=prompt('what is player NAme is two')
var playerturnOn=true;
let curruntScore=0;
let player1totalscore=0;
let player2totalscore=0;
let winnerScore=15;
document.querySelector('#playerNameOne').textContent=playerName1
document.querySelector('#playerNameTwo').textContent=playerName2
const player1=document.querySelector('#player1')
const player2=document.querySelector('#player2')
player1.classList.add('active')
var diceImage=document.querySelector('#img')
console.log(diceImage);

const player1curruntScoreTag=document.querySelector('#curruntScoreValue')
const player2curruntScoreTag=document.querySelector('#curruntScoreValue2')
const player1TotalUI=document.querySelector('#player1TotalUI')
const player2TotalUI=document.querySelector('#player2TotalUI')


function rollDiceHandler(){
  console.log('rollDiceHandler');
  const randomNumber=Math.ceil(Math.random()*6)
  console.log(randomNumber);
  
  const image33=diceImage.src=`./assest/${randomNumber}.png`
  console.log(image33);
  
  
 

  if (randomNumber==1) {

    if (playerturnOn) {
      curruntScore=0;
      player1curruntScoreTag.textContent=curruntScore
      playerturnOn=false
      
    } else {
      curruntScore=0;
      player2curruntScoreTag.textContent=curruntScore
      playerturnOn=true
      
    }
    player1.classList.toggle('active')
player2.classList.toggle('active')

return
  }
  curruntScore+=randomNumber;

  if (playerturnOn) {
      player1curruntScoreTag.textContent=curruntScore

  } else {
      player2curruntScoreTag.textContent=curruntScore
  }
  // player1curruntScoreTag.textContent=curruntScore
}

function holdDiceHandler(){
  console.log('ok');
  if (playerturnOn) {
    player1totalscore+=curruntScore;
    player1TotalUI.textContent=player1totalscore
    curruntScore=0;

    if (player1totalscore>=winnerScore) {
      alert('player1 is a winner')
      leaderBoardArr.push(`${playerName1} won from ${playerName2}`)
      localStorage.setItem('leaderBoard',JSON.stringify(leaderBoardArr))
      return
    }
    player1curruntScoreTag.textContent=0
    playerturnOn=!playerturnOn
  }else{
      player2totalscore+=curruntScore;
    player2TotalUI.textContent=player2totalscore
    curruntScore=0;

     if (player2totalscore>=winnerScore) {
      alert('player1 is a winner')
      leaderBoardArr.push(`${playerName1} won from ${playerName1}`)
      localStorage.setItem('leaderBoard',JSON.stringify(leaderBoardArr))
      return
    }
    player2curruntScoreTag.textContent=0
    playerturnOn=!playerturnOn
  }
  player1.classList.toggle('active')
  player2.classList.toggle('active')
}

function newGameHandler(){
 playerName1=prompt('what is player NAme is One')
 playerName2=prompt('what is player NAme is two')
document.querySelector('#playerNameOne').textContent=playerName1
document.querySelector('#playerNameTwo').textContent=playerName2
 playerturnOn=true;
 curruntScore=0;
 player1totalscore=0;
 player2totalscore=0;
     player1TotalUI.textContent=0
    player2TotalUI.textContent=0

}


const modelbtn=document.querySelector('#LeaderBoard')
const leaderBoard=document.querySelector('#leaderBoardModel')

modelbtn.addEventListener('click',function(){
console.log('ok');
leaderBoard.classList.toggle('modalOff')
const leaderBoardStaes=JSON.parse(localStorage.getItem('leaderBoard'))
console.log(leaderBoardStaes);

document.querySelector('ul').innerHTML=""

leaderBoardStaes.forEach(function(record)  {
  const li = document.createElement('li')
  li.innerHTML=record
  document.querySelector('ul').appendChild(li)
});

})

leaderBoard.addEventListener('click',function(e){
  if (e.target.id === "leaderBoardModel") {
    e.currentTarget.classList.toggle('modalOff')
    
  }
  
  // console.log(e.target);
  console.log(e.currentTarget);

})