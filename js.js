// function calc(...numbers) {
//   let min = numbers[0];   

//   for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] < min) {
//       min = numbers[i]; 
//     }
//   }

//   return min;
// }

// console.log(calc(30, 45, 60, 7)); 

// function AlphabeticalOrder(welcome) {
//   return welcome.split("").sort().join("");
// }

// console.log(AlphabeticalOrder("hello"));

// function oddOrEven(Even){
// if(Even % 2==0){
//     console.log(`The number is even: ${Even}`);
// }else 
//     console.log(`The number is odd`);
// }
// oddOrEven(15);}



// function evenNum(...evens){

// for(let i=0;i<evens.length;i++){

//     if(evens[i] %2 === 0){
//         console.log(`The number is Even: ${evens[i]}`);
//     }
//     else{console.log(`The number is ODD : ${evens[i]}`);
// }
// }
// return `Done`;
// }
// console.log(evenNum(1,2,3,4,5,6,7,8,9));


// function calc(...number){
// let res=0;
//     for(let i=0;i<number.length;i++){
// res=res+number[i];
// }
// return `the result is ${res}`;
// }
// console.log(calc(-1,-3,-5,-4,-10));

// function onlyNumber(...arr){
//     for(let i=0;i<arr.length;i++){
//     if( typeof arr[i]=="string" ){
//         continue;

//     }else { console.log(` ${arr[i]}`);}
   
//     }

// }
// console.log(onlyNumber("Ayham",1,2,"Saeed","coding","Alaa",5,10));

// function AddUP(...arr){
//     let res=0;
// for(let i=0;i<arr.length;i++){

// res=res+arr[i];
// }
// return `the result is:${res}`;
// }
// console.log(AddUP(6,5,4,3,2,1));

// function minMaxLengthAverage(...arr){
//     let min=arr[0];
// let max=arr[0];
// let sum=arr[0];
// console.log(arr.length);
// for(let i=0;i<arr.length;i++){


// if(arr[i]<min) {
//     min=arr[i];

// }else{(arr[i]>max)
//      max=arr[i];}
// sum=sum+arr[i];
// avg=sum/arr.length;
// }
// return {min:min,max:max,length:arr.length,avg:sum/arr.length};
// }
// console.log(minMaxLengthAverage(2,4,56,6));




// function countWord(sentence) {
//   let words = sentence.split(" "); // split it by spacing
//   for (let i = 0; i < words.length; i++) {
//     console.log("write the word");
//   }
//   return words.length;
// }

// console.log(countWord("Hello From CodingAcademy"));



