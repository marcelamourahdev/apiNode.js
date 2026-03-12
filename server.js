//import http, { Server } from "http"; // Biblioteca nativa do node, já puxa no automático

import "dotenv/config"
import app from "./src/app.js";

const PORT = 3000; // Informa a porta

// const rotas =  {
//     "/": "Curso Express API",
//     "/livros": "Entrei na rota Livros",
//     "/autores": "Entrei na rota autores"

// }

// Informa que na requisição terá uma qrequisião e uma resposta
// const server = http.createServer((req, res) => {
//     res.writeHead(200, {"Content-Type": "text/plain"}); // writeHead: declara os herders
//     res.end(rotas[req.url]); // resposta

// })

// Informa em qual porta o servidor está escutando.
app.listen(PORT, () => { 
    console.log("Servidor escutando!") 
})