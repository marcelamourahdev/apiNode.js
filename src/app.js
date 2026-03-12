import express from "express";
import conectaNaDataBase from "./config/dbConnect.js";
import routes from "./routes/index.js";

const conexao = await conectaNaDataBase();

conexao.on("error", (erro) => {
    console.error("erro de conexão", erro);
});

conexao.once("open", () => {
    console.log("Conexão com o banco feita com sucesso");
})

const app = express();
routes(app);

app.delete("/livros/:id", (req, res) => {
    const index = buscaLivro(req.params.id);
    livros.splice(index, 1); //splice - metodo js para arreys tbm. 1 somente um dado
    res.status(200).send("Livro deletado com sucesso");// aqui passa o send pq ñ está redornando nada.
}); // para deletar usamos 204 e não retornamos nada

export default app;

