// // let age = 23;

// // if(age === "23"){


// //     console.log("vote eligible");

// // }
// // else{

// //     console.log("not eligible");

// // }


// let a = 10 ;

// let b = "10";

// console.log(a+b);


// const arr = ["BMW", "Audi", "Honda", "Jeep"];

// const newarr = [...arr, "Suzuhki"];

// console.log(arr);
// console.log(newarr);

// let details = {
//     name5: "Rishi",
//     age: 22,
//     carrer: "IT"
// }

// console.log(details?.name);


// let details2 = {
//     ...details,
//     role: "Full Stack Developer",
//     experiance: "5 years"
// }

// console.log(details);

// console.log(details2);


// let age = 18;

// let result = age>18 ? "Valid to vote" : "Not eligible to vote";

// console.log(result);

let num = [1,2,3,["one","two","three"],4,5,6];

// let one = num[0];
// let two = num[1];
// let three = num [2];


// console.log(num);
// console.log(one);
// console.log(two);
// console.log(three);


// let [a,b,c,d,f,g] = num;

// console.log(a,b,c,d);

// let [a,b, , number, d, f, g] = num ;

// console.log(a,b,number);

let [a,...remaining] = num;

console.log(a, remaining);
