
//  PART 1 :
//  1:

// let num = prompt('please enter a number');
// console.log(num);

//  2:

// let num = Number(prompt('please enter a number'));
// if(num%3 ==0 || num%4 ==0){
//     console.log('yes');
// }
// else{
//     console.log('no');
// }

//  3:

// console.log('please enter 2 numbers');
// let num1 = Number(prompt()), num2 = Number(prompt()), max;
// if (num1>num2){
//     max = num1;
// }
// else{
//     max = num2;
// }
// console.log('Max is ' + max);

//  4:

// let num = Number(prompt('please enter a number'));
// if(num >0){
//     console.log('Positive')
// }
// else if(num <0){
//     console.log('Negative')
// }
// else{
//     console.log('Zero')
// }

//  5:

// console.log('please enter 3 numbers');
// let num = [];
// num[0] = Number(prompt()), num[1] = Number(prompt()),num[2] = Number(prompt()), max = num[0],min=num[0];

// for (let x of num){
//     if (x>max){
//         max = x;
//     }
//     if(x<min){
//         min =x;
//     }
// }
// console.log('Max is ' + max + ', Min is ' + min);


//  6:

// let num = Number(prompt('please enter a number'));
// if(num %2 ==0){
//     console.log('Even')
// }
// else{
//     console.log('Odd')
// }

//  7:

// let word = prompt('Enter a character');
// if (word == 'a' || word == 'A' || word == 'i' || word == 'I' || word == 'e' || word == 'E' || word == 'O' || word == 'U' || word == 'u' ){
//     console.log('Vowel');
// }
// else{
//     console.log('Constant');
// }

//  8:

// let num = Number(prompt('Enter a number'));

// for(let i =1; i<=num; i++){
//     console.log(i);
// }

//  9:

// let num = Number(prompt('Enter a number'));

// for(let i =1; i<=12; i++){
//     console.log(num*i);
// }


//  10:

// let num = Number(prompt('Enter a number'));

// for(let i =0; i<=num; i+=2){
//     console.log(i);
// }

//  11:

// console.log('Enter two numbers');
// let num1= prompt(),num2= prompt();
// console.log(num1**num2);

//  12:

// console.log('enter 5 grades');
// let grades=[5], total=0;
// for(let i= 0;i<5;i++){
//     grades[i]= Number(prompt());
// }
// for(let x of grades){
//     total +=x;
// }
// let average = total/5;
// console.log('total: '+ total +', average: '+ average+', percentage: '+ average+ '%');


//  13:

// let month = Number(prompt('Enter a number'));

// if(month ==4|| month ==6|| month ==9|| month ==11){
//     console.log('30 days');
// }else if(month ==2){
//     console.log('28 days');
// }
// else{
//     console.log('31 days');
// }

//  14:

// console.log('enter 5 grades');
// let grades=[5], total=0;
// for(let i= 0;i<5;i++){
//     grades[i]= Number(prompt());
// }

// for(let i= 0;i<5;i++){
//     if(grades[i] >= 90){
//         console.log('A ');
//     }
//     else if(grades[i]>=80){
//         console.log('B ');
//     }
//     else if(grades[i]>=70){
//         console.log('C ');
//     }
//     else if(grades[i]>=50){
//         console.log('D ');
//     }
//     else{
//         console.log('F ')
//     }
//     console.log(grades[i]+ '%')
// }

//////////////////////////////////////////////////////////////

//  PART 2:
//  15:

// let num = Number(prompt('Please enter a number'));
// switch(true){
//     case num>0: console.log('positive'); break;
//     case num<0: console.log('negative'); break;
//     case num == 0: console.log('zero');
// }

// 16:

// console.log('Enter two numbers');
// let num1= prompt(),num2= prompt();
// let op = prompt('Please enter an operator');
// switch(op){
//     case'+' : console.log(num1+num2); break;
//     case'-' : console.log(num1-num2); break;
//     case'*' : console.log(num1*num2); break;
//     case'/' : console.log(num1/num2); break;
// }

//  17:

// let num = Number(prompt('Please enter a number'));
// switch(num){
//     case 1: console.log('Sunday');break;
//     case 2: console.log('Monday');break;
//     case 3: console.log('Tuesday');break;
//     case 4: console.log('Wendesday');break;
//     case 5: console.log('Thursday');break;
//     case 6: console.log('Friday');break;
//     case 7: console.log('Saturday');break;
// }

// 18:

// let i=10;
// while(i>0){
//     console.log(i);
//     i--;
// }

// 19:

// let i=1,sum=0; num = Number(prompt('Please enter a number'));
// while(num>=i){
//     sum+=i;
//     i++;
// }
// console.log(sum);

//  20:

// let num;
// do{
//     num = Number(prompt('Please enter a positive number'));
  
// }while(num<=0){
// }
//   console.log(num);


// 21:

// let num,sum=0;
// do{
//     num = Number(prompt('Enter the desired numbers, zero to quit'));
//     sum+=num
// }while(num!=0){
// }
//   console.log(sum);


////////////////////////////////////////////////////////////////////

//  CODING QUESTIONS :
//  1:

// let word ='123';
// console.log(Number(word)+7);

// 2:

// let input = prompt('Enter a variable');

// switch(input){
//     case '0':
//     case 'false':
//     case '-0':
//     case '':
//     case 'null':
//     case 'undefined':
//     case 'NaN': console.log('Invalid'); break;
// }

//  3:


// for(let i = 1; i<=10;i++){
//     if(i%2 ==0) continue;
//     console.log(i);
// }

//  4:

// let arr =[1,2,3,4,5];
// let newarr = arr.filter((num)=>{return num%2==0} );
// console.log(newarr);

//  5:

// let arr= ["a", "ab", "abc"];
// let newarr =[];
// for(let item of arr){
//     newarr.push(item.length);
// }
// console.log(newarr);

//  6:

// function divisibility(num){
//     if(num % 3==0 && num%5==0){
//         console.log("Divisible by both")
//     }
//     else{
//         console.log("Not divisible by both")
//     }
// }
// divisibility(15);

// 7:

// let square = (num) =>{
//     return num*num;
// }

// console.log(square(5));


// 8:

// function sum(...nums){
//     let sum=0;
//     for (let num of nums){
//         sum+=num;
//     }
//     return sum;
// }

// console.log(sum(5,5,5));


//  9:

// function findLargest(arr){
//     return Math.max(...arr);
// }
// console.log(findLargest([1, 3, 7, 2, 4]));


//  10:

// function splitter(string){
//   let newarr = [];
//   let word='';
//     for(let x of string){
        
//         if(x==" "){

//             newarr.push(word);
//             word=''
//             continue;
//         }
//         word+=x;
//     }
//     newarr.push(word);
//     console.log(newarr);
// }

// splitter("The quick brown fox")


////////////////////////////////////////////////////////////////////

//  ESSAY QUESTIONS :

//  1: for each : you iterate thru each item and u can read its index, cannot break or continue 
//     for of : you iterate thru each item w/o the index, can break and continue
//     usage : use (for each) when u need the item index, (for of) for more control of the loop

//  2: hoisting : means that declarations are done first before any code execution
//     TDZ : its where u cant access a variable (aka before declaration)
//     example : let x; --> hoisted + TDZ end (TDZ is the place before the declaration)
//               var x; -->  hoisted + no TDZ


//  3: == : its for value equality (coverts types automatically)
//     ===: its for value and datatype equality (strict)

//  4: converstion : done by programmer
//     coercion : done by Javascript automatically