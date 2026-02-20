const message = document.getElementById("message");
const btn = document.getElementById("btn");
const styleBtn= document.getElementById("styleBtn");

btn.addEventListener("click",()=> {
    message.textContent = "Hello! You clicked the button✅";
});
styleBtn.addEventListener("click",() =>{
    message.style.color ="white";
    message.style.backgroundColor="grey";
    message.style.padding ="10px";
});

message.style.fontSize="32px";
message.style.border="2px solid red";


const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
    if (message.style.display === "none") {
        message.style.display = "block";    
    } else {
        message.style.display = "none";
    }
} );



const text1 = document.getElementById("text1");
const sizeBtns = document.getElementById("sizeBtns");
sizeBtns,addEventListener("click", ()=>{
text1.classList.toggle("big");
});


const statusText = document.querySelector('#statusText');
const btn1 = document.querySelector('#btn1');

btn1.addEventListener('click', () => {
    statusText.classList.toggle('status-on');
    statusText.classList.toggle('status-off');
    
    statusText.textContent = statusText.textContent === 'Status: OFF' 
        ? 'Status: ON' 
        : 'Status: OFF';
});

const warning = document.querySelector('#warning');
const btn2 = document.querySelector('#btn2');

btn2.addEventListener('click', () => {
    warning.classList.toggle('hidden');
});


