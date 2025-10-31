// Searching the DOM / Javascipt Selector  - IMP


// 2). document.getElementsByClassName()  - Priority

// document.getElementsByClassName("vikas")[0].style.backgroundColor="green"

// document.getElementsByClassName("second")[0].style.backgroundColor="yellow"


// Second Method

// let a = document.getElementsByClassName("first")

// for(let i=0; i<a.length; i++){

//     a[i].style.backgroundColor="yellow"
// }


// 3). document.querySelector()  IMP 

// . - class || # - id


// document.querySelector("#first").style.backgroundColor="red"

// document.querySelector(".first").style.backgroundColor="red"

// document.querySelector(".kabir").innerhtml="Hello My name is Kabir"


// 4). document.querySelectorAll

// let a = document.querySelectorAll(".first")

// for(let i=0; i<a.length; i++){

//     a[i].style.backgroundColor="yellow"
// }