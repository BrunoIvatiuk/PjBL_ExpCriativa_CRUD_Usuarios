const express = require('express');
const cors = require('cors');
const mysql = require('mysql');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "usuario",
    password: "senha",
    database: "banco"
});

db.connect(err => {
    if (err) throw err;
    console.log("Conectado ao MySQL");
});

app.get('/', (req, res) => {
    res.send("API rodando!");
})

app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001");
});

app.get("/usuarios", (req, res) => {
    db.query("SELECT * FROM usuarios", (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.get("/usuarios/:id", (req, res) => {
    const {id} = req.params;
    db.query("SELECT * FROM usuarios WHERE idusuarios = ?", [id], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results[0]);
    });
});

app.post("/usuarios", (req, res) => {
    const {nome, idade, email, telefone, cpf} = req.body;
    db.query("INSERT INTO usuarios (nome, idade, email, telefone, cpf) VALUES (?, ?, ?, ?, ?)", [nome, idade, email, telefone, cpf],
    (err, results) => {
        if (err) return res.status(500).send(err);
        res.json({id: results.insertID, nome, idade, email, telefone, cpf});
    });
});

app.put("/usuarios/:id", (req, res) => {
    const {id} = req.params;
    const {nome, idade, email, telefone, cpf} = req.body;
    db.query(
        "UPDATE usuarios SET nome = ?, idade = ?, email = ?, telefone = ?, cpf = ? WHERE idusuarios = ?",
        [nome, idade, email, telefone, cpf, id],
        (err, results) => {
            if (err) return res.status(500).send(err);
            res.json({message: "Usuário atualizado com sucesso"});
        }
    );
});

app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM usuarios WHERE idusuarios = ?', [id], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Usuário deletado com sucesso', affectedRows: results.affectedRows});
    });
});