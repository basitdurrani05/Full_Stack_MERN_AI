// Promises - Handling Error

// Syntax

// let a = new Promise((resolve,reject)=>{


// })


// Example

// number is variable
let number = new Promise((resolve,reject)=>{

    let a = 20

    if(a%2==0){

        resolve("Even Number")
    }

    else{

        reject("Ohh Damn : Its shown error")
    }
})

number.then((message)=> console.log(message))
.catch((error)=> console.log(error))

// message and error both are variables



