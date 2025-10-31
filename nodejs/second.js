// Read File


var http = require('http')

var fs = require('fs')   // File Property Access


http.createServer(function(req,res){

    fs.readFile('index2.html', function(err,data){


        res.writeHead(200,{'Content-Type':'text/html'})
        res.write(data)
        res.end()
    })


}).listen(8000)