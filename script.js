const start=document.querySelector('.start');
const welcome_page=document.querySelector('.welcome-page');
const image=document.querySelectorAll('.mood-container picture img');
const picture=document.querySelectorAll('.mood-container picture');
const continueBtn=document.getElementById('continue');
let rootval=document.querySelector(':root');
const gif=[
     "https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/512.gif",
     "https://fonts.gstatic.com/s/e/notoemoji/latest/1f611/512.gif" ,
     "https://fonts.gstatic.com/s/e/notoemoji/latest/1f621/512.gif",
     "https://fonts.gstatic.com/s/e/notoemoji/latest/1f61e/512.gif"
]
const img=[
     "https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/emoji.svg",
     "https://fonts.gstatic.com/s/e/notoemoji/latest/1f611/emoji.svg",
     "https://fonts.gstatic.com/s/e/notoemoji/latest/1f621/emoji.svg",
     "https://fonts.gstatic.com/s/e/notoemoji/latest/1f61e/emoji.svg" 
]
const theme_color=[
     {
          style:'#FFF8B5',
          quote: "🌞 Keep smiling! Write 3 things you are grateful for today.",
          gif:  "https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/512.gif",
          name:'happy',
          bgColor:'linear-gradient(135deg, #FFF8B5, #FFDCA9)',
          TextColor:'#4A4A4A',
          BtnColor:'#FFB347',
          boxShadow:' 0 4px 10px rgba(255, 179, 71, 0.4),0 8px 20px rgba(255, 217, 61, 0.25)',
          emoji:'https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/emoji.svg'
     },
     {
          style:'#F2F2F2',
           quote: "😐 Take a deep breath. Write one small goal you want to finish today.",
          gif:"https://fonts.gstatic.com/s/e/notoemoji/latest/1f611/512.gif",
          name:'neutral',
          bgColor:'linear-gradient(135deg, #F2F2F2, #E0E7EB)',
          TextColor:'#2F3A3F',
          BtnColor:'#A3B1BD',
          boxShadow:'0 4px 10px rgba(163, 177, 189, 0.35),0 8px 20px rgba(47, 58, 63, 0.15)',
          emoji:'https://fonts.gstatic.com/s/e/notoemoji/latest/1f611/emoji.svg'
     },
     {
           style:'#FFD1D1',
           quote: "🔥 Pause and relax. Try writing down what's bothering you to release it.",
          gif:"https://fonts.gstatic.com/s/e/notoemoji/latest/1f621/512.gif",
          name:'angry',
          bgColor:'linear-gradient(135deg, #FFD1D1, #FFB5A7)',
          TextColor:'#3A1C1C',
          BtnColor:'#FF6F61',
          boxShadow:'0 4px 10px rgba(247, 21, 0, 0.35), 0 8px 20px rgba(255, 181, 167, 0.25)',
          emoji:'https://fonts.gstatic.com/s/e/notoemoji/latest/1f621/emoji.svg'
     },
     {
          style:'#D6EAF8',
          quote: "💙 It’s okay to feel sad. Write one comforting thought or memory.",
          gif:"https://fonts.gstatic.com/s/e/notoemoji/latest/1f61e/512.gif",
          name:'sad',
          bgColor:'linear-gradient(135deg, #D6EAF8, #E3D9FF)',
          TextColor:'#2C2C54',
          BtnColor:'#7BAAF7',
          boxShadow:' 0 4px 10px rgba(123, 170, 247, 0.35), 0 8px 20px rgba(44, 44, 84, 0.2)',
          emoji:'https://fonts.gstatic.com/s/e/notoemoji/latest/1f61e/emoji.svg'
         
     }
     
]
image.forEach((pic,idx)=>{
     pic.addEventListener('mouseover',(e)=>{
          console.log(e);
          
          pic.src=gif[idx];
     })
      pic.addEventListener('mouseout',()=>{
          pic.src=img[idx];
     })
})

start.addEventListener('click',()=>{
     welcome_page.classList.add('slide-welcome');
})

picture.forEach((pic,idx)=>{
     pic.addEventListener('click',()=>{
          rootval.style.setProperty('--bg-color', theme_color[idx].bgColor);
          rootval.style.setProperty('--Text-color', theme_color[idx].TextColor);
          rootval.style.setProperty('--btn-color', theme_color[idx].BtnColor);
          rootval.style.setProperty('--box-shadow', theme_color[idx].boxShadow);
          rootval.style.setProperty('--color',theme_color[idx].style);
          continueBtn.style.display="block";
           continueBtn.addEventListener('click',()=> {
               const savedItem = localStorage.setItem('theme',JSON.stringify(theme_color[idx]));
               console.log(savedItem);
               
          })
          removeEffect();
          pic.classList.toggle('click-effect');
     })
})
function removeEffect(){
     picture.forEach(pic=>{
          pic.classList.remove('click-effect');
     })
}





