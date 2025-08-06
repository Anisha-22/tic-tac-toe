let box= document.querySelectorAll(".tic");
let reset=document.querySelector("#reset");
let messageContainer=document.querySelector(".msg-container");
let message=document.querySelector("#message");
let newbtn=document.querySelector("#newbtn");

let player0=true;
let winPattern=[
 [0,1,2]
,[2,5,8]
,[1,4,7]
,[0,3,6]
,[0,4,8]
,[2,4,6]
,[6,7,8]
,[3,4,5]
];


let count=0;


const resetbtn=()=>
{player0=true;
    enableBoxes();
messageContainer.classList.add("hide");
}

box.forEach((tic)=> 
{tic.addEventListener("click",()=>{console.log("button was clicked");
if(player0){tic.innerText="X";
    tic.style.color="#b23a48";
    player0=false;
}
else{
    tic.innerText="O";
    tic.style.color="#0f4c5c";

player0=true;}

checkWinner();
tic.disabled=true; }); 
});

const messages=(winner)=>{
    message.innerText=`✨congratulations the winner is ${winner}✨`;
 messageContainer.classList.remove("hide");};

const disableBoxes=()=>{
     for(let tic of box){
        tic.disabled=true;
     }
};

const enableBoxes=()=>{
     for(let tic of box){
     tic.disabled=false;
tic.innerText="";
     }
};

const checkWinner=()=>{
    for(let patterns of winPattern){
     
   let posval1= box[patterns[0]].innerText;
   let posval2= box[patterns[1]].innerText;
   let posval3= box[patterns[2]].innerText;
   
if(posval1 !="" && posval2 !="" && posval3 !=""){
if(posval1===posval2 && posval2===posval3){
    console.log("winner",posval1);
    disableBoxes();
 messages(posval1);


}}
}};

newbtn.addEventListener("click",resetbtn);
reset.addEventListener("click",resetbtn);