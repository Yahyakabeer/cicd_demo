const http= require('http');        
const server = http.createServer((req,res) =>
{
    req.writeHes(200,{'Constenr-type':'text/plain'});
    res.end('hello from CI/CD Pipeline! Updated tax /ln')

})

sever.listen(3000,() =>
{
    console.log('Server runing on port 3000')
})