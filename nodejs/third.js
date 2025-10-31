// Create File

var fs = require('fs')

fs.appendFile('vikas.txt','Hii, How are you ? ', function(err){


    if(err){

        throw err;
    }

    else{

        console.log("Saved....")
    }
})