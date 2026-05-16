const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.statusCode = 200;
    res.setHeader('Content-type', 'text/plain');
    res.end('Bem-vindo a nossa rede antisocial');
    } else if (req.url === '/amigos') {
       res.statusCode = 200;
    res.setHeader('Content-type', 'text/plain');
    res.end('aqui esta a lista de amigos'); 
    }
    res.statusCode = 200;
    res.setHeader('Content-type', 'text/plain');
    res.end('Hello, world');  
});

server.listen(4000, () => {console.log('servidor rodando porta 4000');});