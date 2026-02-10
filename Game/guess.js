let startbtn=document.querySelector(".startingbtn");
let endbutton=document.querySelector(".endingbtn");
let newtarget=document.querySelector(".targetbtn");
let comment=document.querySelector("#comment");
let enterno=document.querySelector(".enterbtn");
let guess=document.querySelector(".guessbtn");


let number;
let flag=false;
newtarget.addEventListener("click",()=>{
    flag=true;
    comment.innerText="Please guess a number, enter it, and press Guess:";
    let start=parseInt(startbtn.value);
    let end=parseInt(endbutton.value);
    number=getRandomNo(start,end);
});

const getRandomNo=(min,max)=>{
    return Math.floor(Math.random()*(max-min+1))+min;
}

guess.addEventListener("click",()=>{
    if(!flag){
        number=getRandomNo(0,100);
        flag=true;
    }
    if(enterno.value!=""){
        let userinput=parseInt(enterno.value);
        if(userinput===number){
            comment.innerText="Congratulations! you guess the Right Number";
        }
        else if(number>userinput){
            comment.innerText=`My number is greater than ${userinput}.\n Try Again`;
        }
        else{
            comment.innerText=`My number is less than ${userinput}.\nTry Again`;
        }
    }
    else{
        comment.innerText="Enter Valid Number";
    }
});






























