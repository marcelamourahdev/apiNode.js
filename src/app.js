import express from "express";
import conectaNaDataBase from "./config/dbConnect.js";
import livro from "./models/Livro.js";

const conexao = await conectaNaDataBase();

conexao.on("error", (erro) => {
    console.error("erro de conexão", erro);
});

conexao.once("open", () => {
    console.log("Conexão com o banco feita com sucesso");
})

const app = express();
app.use(express.json()); //Uma função executando uma outras função **middleware**
//No Express, esses middlewares são utilizados para ter acesso às requisições e as respostas
// no momento em que elas estão sendo feitas, e para fazer alteraçõe.
// Vem em string e são convertidos/ parseados para json

app.get("/", (req, res) => {
    res.status(200).send("Curso de Node.js")
});

app.get("/livros", async (req, res) => {
    const listaLivros = await livro.find({});
    res.status(200).json(listaLivros);
});

app.get("/livros/:id", (req, res) => {
    const index = buscaLivro(req.params.id);
    res.status(200).json(livros[index]);

});

app.post("/livros", (req, res) => {
    livros.push(req.body);
    res.status(201).send("Livros cadastrados com sucesso");
});

app.put("/livros/:id", (req, res) => { // passa : pois o id é variável
    const index = buscaLivro(req.params.id);
    livros[index].titulo = req.body.titulo;
    res.status(200).json(livros);
});

app.delete("/livros/:id", (req, res) => {
    const index = buscaLivro(req.params.id);
    livros.splice(index, 1); //splice - metodo js para arreys tbm. 1 somente um dado
    res.status(200).send("Livro deletado com sucesso");// aqui passa o send pq ñ está redornando nada.
}); // para deletar usamos 204 e não retornamos nada

export default app;

