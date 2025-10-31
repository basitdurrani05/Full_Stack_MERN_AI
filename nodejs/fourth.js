// DELETE


var fs = require('fs')

fs.unlink('vikas.txt' , function(err){


    if(err){

        throw err;
    }

    else{

        console.log("File Remove Successfully")
    }
})