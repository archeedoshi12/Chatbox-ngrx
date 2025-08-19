// function even(arr) {
//   return arr.filter(num => num % 2 === 0)
// }

// console.log(even([1,2,3,4,5]));

// function factorial(number) {
//     if (number === 0 || number === 1) {
//         return 1;
//     } else {
//         return number * factorial(number - 1);
//     }
// }
// console.log(factorial(4));

// function primenum(num){
//     if(num <= 1) return false;
//     for(let i=2;i<=Math.sqrt(num);i++){
//         if(num % i == 0) return false
//     }
//     return true;
// }
// console.log(primenum(23));

// function nestedArrLargest(arr) {
//     let largest = arr[0][0];
//     for(let ar of arr){
//         for(let a of ar){
//             if(a > largest){
//                 largest = a;
//             }
//         }
//     }
//     return largest;
// }
// console.log(nestedArrLargest([[1,3,6,8],[5,32,74,3],[4,3,2,544],[3423]]));

const btoa = (text) => {
    return Buffer.from(text, 'binary').toString('base64');
};

console.log(btoa('Hello'));

