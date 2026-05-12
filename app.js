//js en local
// console.log('Bonjour there!!!')

// let x =5;
// console.log(x)
// console.log(x*2)
//programmation modulaire : import/export 
//local module: calcul
// const calcul = require("./calcul")
// let y=10;
// let z =4;
// console.log(calcul.add(y,z))
// console.log(calcul.minus(y,z))


//core module
const fs = require('fs') //file system

// console.log(fs)

//en mode async
// console.log("......Begin 👌......")
// fs.readFile("./text.txt", "utf-8", (err, data)=>{
    //     err? console.log(err): console.log(data)
    // })
    // console.log("......End 👍.......")
    
    // en mode sync
    // console.log("......Begin 👌......")
    // const response = fs.readFileSync("./text.txt", "Utf8" )
    // console.log(response)
    // console.log("......End 👍.......")
    
    //création d'un serveur 
    const http = require("http")

    http.createServer((request, response)=>{
        response.end("Hello world NodeJS!!!!")
    }).listen(4500)
