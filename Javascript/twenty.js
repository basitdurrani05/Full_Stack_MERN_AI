// Try Catch Handling

// Handle the error

  let a = 20

try{

  
    if(a%2==0){

        console.log("Even")
    }

    else{

        console.log("Odd")
    }


}

catch(err){

    console.log("Yae toh error hai..."+err)


}

finally{

    console.log("Finally : Yae toh run hoga hi hoga")
}