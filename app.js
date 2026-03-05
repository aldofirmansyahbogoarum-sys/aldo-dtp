const http = require("http");

const server = http.createServer((req,res)=>{
res.end("Hello DTP Cloud Engineer");
});

server.listen(3000);
