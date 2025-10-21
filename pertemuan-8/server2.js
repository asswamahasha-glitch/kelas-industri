const http = require('http');

const server = http.createServer((req, res) => {
    //cek reques yang di dapatc
    console.log('Request  Baru Client');
    console.log('host:', req.headers.host);
    console.log('path:', req.url);
    console.log('method:', req.method);

    //response
fstat.readFile('view/index.html', (err, data) => {
    if (err) {
        console.log(err);
    } else {
        res.setHeader('Content-Type', 'text/html');
        res.write(data);
    }
})
   // res.setHeader('Content-Type', 'text/html');
   // res.write('<h1>Test Teman koding</h1>');
   // res.write('<h2>Hello Teman koding</h2>');

});

server.listen(3000);