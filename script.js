//console.log(`i like pizza`);
//console.log(`hello`);
//window.alert(`hello`);



//document.getElementById("myh1").textContent="Hello world";
//document.getElementById("myp").textContent="javascript";
//window.alert(`this an aleert!`);

//let age=21;
//console.log( typeof age);
let price=1099;
console.log(`your price $${price} usdt`);


let firstName="yassine";

console.log(typeof firstName);
console.log(`your name is ${firstName}`);
let email="annouryassine755@gmail.com";
console.log(`your email is ${email}`);


// strings can have a number and a word never mind

//boolens
 //let online= false;
 //console.log(`is my account onlin: ${online}`);
 //let forsale= true;
 //console.log(`are you good:${forsale}`);



 //let fullname= "annour yassine";
 //let age = 21;
 // let student= true;
 //document.getElementById("P1").textContent =`your name is ${fullname}`;


//let student= 30;

//student= student -4;
//student= student %=2;

//student--;
//console.log(student);

//let fakename;
//fakename = window.prompt("what's your username");
//console.log(fakename);

//let username= window.prompt("what's your username");
//console.log(username);  







//let age= window.prompt("what's your age");
//age= Number(age);
//age+=1;
//console.log(age, typeof age);

//let pi=3.14;
//let radius;
//let circumference;
//radius= window.prompt("enter the radius of the circle");
//radius= Number(raduis);
//circumference= 2 * pi * radius;
//console.log(`the circumference is: ${circumference}`);



const decreseBtn = document.getElementById("decreseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");
let count = 0;

increaseBtn.onclick = function(){
    count++;
    countLabel.textContent= count;
} 
decreseBtn.onclick = function(){
    count--;
    countLabel.textContent=count;
}   
resetBtn.onclick= function(){
    count= 0;
    countLabel.textContent=count;
}



