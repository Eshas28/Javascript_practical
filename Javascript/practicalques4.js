const prompt = require("prompt-sync")();
let n= Number(prompt("Enter a number: "));
// console.log("Increasing Pattern");
// for(let i=1 ; i<=n; i++){
//     let pattern = "";
//     for(let j=1;j<=i;j++){
//         pattern = pattern + j;
//     }
//     console.log(pattern)
// }

console.log("Reverse Pattern");
for(let i=n ; i>=1; i--){
    let pattern = "";
    for(let j=1;j<=i;j++){
        pattern = pattern + j;
    }
    console.log(pattern)
}