// Node Js : Javascipt on the Server

// First Program

// First Server Create With the help of Node Js
var http = require('http')

http.createServer(function(req,res){

    res.writeHead(200,{'Content-Type':'text/html'})
    res.end('Hello World')



}).listen(3000)


// Explain

// var - Datatype

// http - variable

// require('http') - import server library

// createServer - require http properties

// function (req,res) - req - request res - response


//  res.writeHead(200,{'Content-Type':'text/html'})

// listen(5000) - Javascipt on the Server


// Chrome : localhost:5000
// localhost:3000
// localhost:9000
// localhost:8000

// Task : 1 

// Create a Server and show the output your full name



// Imp Note : 

// CRUD Operation

// 1). CREATE   - Successfully Completed
// 2). READ  -  Successfully Completed
// 3). UPDATE -
// 4). DELETE - 

