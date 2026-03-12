import express from "express";
import Livros from "./livrosRoutes.js";
import autores from "./autoresRoutes.js"

const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send ("Curso de Node.js"));

    app.use(express.json(), Livros, autores);
}; // use - metodo utilizado para incluir midllewares do express

export default routes;