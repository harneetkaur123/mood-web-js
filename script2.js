const image=document.querySelector('.gif-image');
const theme=JSON.parse(localStorage.getItem('theme'));
const exercises=document.querySelector('.exercises');
const AddNoteBtn=document.querySelector('.Add-notes');
const AddNotesContainer=document.querySelector('.notes');
const quote=document.getElementById('quote');

window.addEventListener('load',()=>{
let rootval=document.querySelector(':root');
     rootval.style.setProperty('--bg-color', theme.bgColor);
          rootval.style.setProperty('--Text-color', theme.TextColor);
          rootval.style.setProperty('--btn-color', theme.BtnColor);
          rootval.style.setProperty('--box-shadow', theme.boxShadow);
          rootval.style.setProperty('--color',theme.style);
    console.log(theme);
    
})

const happy_lines=[ 
  "🌸 A smile is the prettiest thing you can wear.",
  "🌈 Happiness is homemade — make a little every day.",
  "☀️ One small positive thought can change your whole day.",
  "💖 Smiles are free, but they are worth so much.",
  "✨ Every day may not be good, but there is something good in every day.",
  "🌼 Happiness looks good on you."
];

image.innerHTML=` <img src=${theme.gif} alt="emojie">`


AddNoteBtn.addEventListener('click',()=>{
    AddNotesContainer.classList.add('visible')
})

quote.innerText=theme.quote;

function checkingEmojie(){
    if(theme.name == 'happy'){
        happy();
    }
    if(theme.name=="neutral"){
      neutral();
    }
    if(theme.name=="angry"){
      angry();
    }
    if(theme.name=="sad"){
      sad();
    }
}
checkingEmojie();



function happy(){
   exercises.innerHTML=`<h1>There is something for you 	&#128516; </h1>
      <button class='btn'>Click Here ! </button>
   `
  const button=document.querySelector('.btn');
   button.addEventListener('click',()=>{
      exercises.innerHTML +=`
        <h2 class="h2">${happy_lines[Math.floor(Math.random()*6+1)]}</h2>
      `
   })
}

function neutral(){
     exercises.innerHTML=`<h1>To relax your mind do this exercise </h1>
      <button class='btn'>Start</button>
      <div class=brething-exercise-container>
           <div class="gradient-div">
             <div class='solid-div'>
              <h3></h3>
              </div>
           </div>
           </div>
   `
   const button=document.querySelector('.btn');
      button.addEventListener('click',()=>{
      Breath(button);
   })
  
}

function Breath(button){
      const text=document.querySelector('.solid-div h3');
      const GradientDiv=document.querySelector('.gradient-div');
          text.innerText='Breath In';
           GradientDiv.style.animation=' grow 3s ease 0.2s';

           setTimeout(()=>{
               text.innerText='Hold';
               GradientDiv.classList.add('animations');
              
           },3000)
            setTimeout(()=>{
                 GradientDiv.classList.remove('animations')
                  text.innerText='Breath Out';
                 GradientDiv.style.animation=' shrink 3s ease ';
            },4200)
          button.innerText="Start Again";
}

function angry(){
    exercises.innerHTML=`<h1>To release anger play bubble pop game</h1>
      <button class='btn' id="start">Start</button>
    
   `
   const button=document.querySelector('.btn');
      button.addEventListener('click',()=>{
      exercises.innerHTML+=`
         <div class="bubble-container">
         <h2>Score : <span id="score">0</span></h2>
         <button class="btn">Stop</button>
         <h3>Pop! anger released</h3>
      </div>
      `
      createBubble();
   })

}
let interval;
let bubble;
let scoreCount=0;

function strat(){
   const  score=document.querySelector('#score');
    const message=document.querySelector('.bubble-container h3');
    const bubbleContainer=document.querySelector('.bubble-container');

     interval=setInterval(()=>{
         const circle=document.createElement('div');
         circle.classList.add('circle');
         circle.innerText='😡';
         circle.style.left=`${Math.floor(Math.random()*90+1)}%`;
         bubbleContainer.appendChild(circle);

         circle.addEventListener('click',()=>{
          scoreCount++;
         console.log( scoreCount , bubble);
         score.innerText=scoreCount;
         circle.remove();
         message.style.opacity=1;
         setInterval(()=>{message.style.opacity=0;},1000);
      })
      setTimeout(()=> circle.remove(),4200)
    },1600)
    
}


function createBubble() {
    const  score=document.querySelector('#score');
    const start=document.querySelector('#start');
    const stop=document.querySelector('.bubble-container .btn');
    const bubble=document.querySelectorAll('.circle');
     strat();
    stop.addEventListener('click',()=>{
      clearInterval(interval);
      scoreCount=0;
      score.innerHTML="0";
      bubble.forEach(bubble => {
         bubble.remove();
      });
    })
    start.addEventListener('click',()=>{
      strat();
    })
}


function sad(){
    exercises.innerHTML=`<h1>Flip the card to divert your mind</h1>
      <button class='btn'>Start</button>
    <div class="bubble-container card-container">
         <div class="card-box">
           
         </div>
      </div>
   `
   cards();
}

function cards(){
   const button=document.querySelector('.btn');
   button.addEventListener('click',()=>{
      createcards();
      button.innerText="Start Again";
   })
}
const emojis = ["😊", "🌸", "🌞", "🍀", "🌈", "🎶"];
const allEmojies=[...emojis,...emojis];
function createcards(){
   let arr=[];
   shuffle(allEmojies);
   const card_box=document.querySelector('.card-box');
    card_box.innerHTML='';
   allEmojies.forEach((emoji,idx)=>{
      card_box.innerHTML+=`
      <div class="card">
           <div class="front">${emoji}</div>
           <div class="back">❓</div>
     </div>
   `
   })
   const cards=document.querySelectorAll('.card');
   const front=document.querySelectorAll('.front')
    cards.forEach((card,idx)=>{
      card.addEventListener('click',()=>{
         card.classList.add('flip');
       const FlipedCard=document.querySelectorAll('.flip');
       console.log(front[idx].innerText);
          arr.push(front[idx].innerText);
         
         if(arr.length == 2){
           
          if(arr[0]!=arr[1]){
            setTimeout(()=>{
               FlipedCard.forEach(card=>{
                  card.classList.remove('flip');
               })
            },1000);
            arr=[];
          }else{
             arr.pop();
             arr.pop();
          }
         }
          
       
       
      })
    })
  
}

function shuffle(arr){
   let currentIdx=arr.length;

   while(currentIdx!=0){
      let randomIdx=Math.floor(Math.random()*currentIdx);
      currentIdx--;
       [allEmojies[currentIdx], allEmojies[randomIdx]] = [
      allEmojies[randomIdx], allEmojies[currentIdx]];
   }
}

// History Page
const HistoryPage=document.querySelector('.history-page');
const HistoryBtn=document.querySelector('#History');
const cross=document.getElementById('cross');
const addBtn=document.querySelector('.Add-btn');

const localArr=JSON.parse(localStorage.getItem('Data'));
console.log(localArr);

localArr.forEach(arr=>{
   createLi(arr.value,arr.date,arr.emoji,arr.style);
})

HistoryBtn.addEventListener('click',()=>{
      HistoryPage.classList.add('margine');
})
cross.addEventListener('click',()=>{
   HistoryPage.classList.remove('margine');
})
let arr=JSON.parse(localStorage.getItem('Data')) || [];

addBtn.addEventListener('click',()=>{
   
   let date=new Date();
   const textarea=document.getElementById('texetarea');
    createLi(textarea.value,date.toLocaleDateString(),theme.emoji);
    arr.push({
      value:`${textarea.value}`,
      date:`${date.toLocaleDateString()}`,
      emoji:`${theme.emoji}`,
      style:`${theme.style}`
    })
    console.log(arr);
    
    localStorage.setItem('Data',JSON.stringify(arr));
   textarea.value='';
})


function createLi(value,date,emoji,style){
   const ul=document.getElementById('ul');
   const li=document.createElement('li');
   li.style.backgroundColor=`${style}`;
      li.innerHTML=`
       <img src=${emoji} alt="😄">
       <p>${value}</p>
      <h2>${date}</h2>
      <button class="delete"><i class="fa-solid fa-trash"></i></button>
     `
   ul.appendChild(li);
   const del=li.querySelector('.delete');
    
      del.addEventListener('click',()=>{
      updateLs(value);
      li.remove();
    })
   
}

function updateLs(val){
   console.log(val);
   
   const localArr=JSON.parse(localStorage.getItem('Data'));
   let newarr=localArr.filter(data=> data.value!=val);
   localStorage.setItem('Data',JSON.stringify(newarr));
   console.log(newarr);
   
    
}