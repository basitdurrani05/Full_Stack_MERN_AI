// Async and Await

// Special type syntax to works with promises

// Syntax and Example :


// async function getdata(){

//     return new Promise((resolve,reject)=>{

//         setTimeout(()=>{

//             resolve("Wait....")
//         },3000)
//     })
// }


// async function otp(){

//     console.log("Wait for few minutes")

//     let a = await getdata()

//     console.log("OTP : 124156")
// }

// otp()


// Example : 2

async function amazon(){

    return new Promise((resolve,reject)=>{

        setTimeout(()=>{

            resolve("Wait....")
        },3000)
    })
}


async function product(){

    console.log("WAIT FOR FEW MINUTES... Your Order is Processing (Order_id : ODF123FC78)")

    let a = await amazon()
    console.log(a)

    console.log("TV : Your Order has been Successfully ordered || You Can Track Order below link")
}

product()