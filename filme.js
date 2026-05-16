const express = require('express'); // Importa o Express
const app = express(); // Cria uma aplicação Express
app.use(express.json()); // Permite trabalhar com dados JSON

// Inicia o servidor na porta 3000
app.listen(3000, () => console.log('Servidor rodando na porta 3000'));




let movies = [
    { id: 1, title: "O Senhor dos Anéis", genre: "Fantasia", year: 2001 },
    { id: 2, title: "Matrix", genre: "Ficção Científica", year: 1999 },
    { id: 3, title: "Superman (2025)", genre: "Fantasia", year: 2001 },
    { id: 4, title: "Matrix", genre: "Ficção Científica", year: 1999 }
];

// Rota GET para listar todos os filmes
app.get('/read', (req, res) => {
    res.status(200).json(movies); // Retorna o array de filmes como resposta
});