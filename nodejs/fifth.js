// UPDATE FILE


var fs = require('fs')

fs.rename('vikas.txt','kirti.txt', function(err){


    if(err){

        throw err;
    }

    else{

        console.log("Updated File Successfully")
    }
})