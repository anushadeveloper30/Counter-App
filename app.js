// Loop
// 1.initialize variable
// 2.condition
// 3.increment/decrement

// // while loop:phehle condition check krta ha phr chahlta ha koi ristriction nhi hote 

// let password = '';
// while(password.length < 6){
//     password = prompt('Enter a password')
//     console.log('when condition is true:', password)
// }
// console.log('when condition is false:',password)

// //do while loop:ek br code ko run krleta ha condition kch bhi ho 

// let i = 0;
// do{
//     console.log(i);                                                                                                                                                                                                                                                                                                                                  
//     i++;
// }while(i<=5);

//for loop:ye loop zyada use hota ha jb hme pata ho k hmko kitni bar loop chalana ha

//chapter 45 : Events 

let count = 0 ;
let num = document.getElementById('num');
function plus(){
num.textContent = ++count;
}
function minus(){
num.textContent = --count;
}

function reset(){
    count = 0;
num.textContent = count;
}