import express from "express";

import pool from "./database.js"

import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors())


// const array_obj = ["teste"];



app.get("/clientes", async (req, res) => {
  //  console.log(req);
  const [rows] = await pool.execute("select * from clientes;");
  // console.log(rows);

  if (rows.length === 0) {
    return res.json({ messange: "nenhum dado encontrado" });
  }

  return res.json(rows);
});


app.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  // console.log(req);


  const getUserById = users.find((user) => user.id === id);

  return console.log(getUserById);
});


app.post("/clientes", async (req, res) => {
  const { nome, email, telefone, cidade, estado } = req.body;

  // verificação campos obrigatorios
  if (nome === "" || !email || !telefone || !cidade || !estado) {
    return res.json({ message: "todos os campos são obrigatórios" });
  }

  // chama o email do banco
  const [[verifyEmail]] = await pool.execute(
    "select email from clientes where email = ?",
    [email]
  );

  // verifica se o email ja existe
  if (verifyEmail?.email === email) {
    return res.json({ message: "email ja cadastrado" })
  }

  // 
  const [row] = await pool.execute(
    "insert into clientes (nome, email, telefone, cidade, estado) values (?,?,?,?,?);",
    [nome, email, telefone, cidade, estado]
  )

  if (row.affectedRows === 0) {
    return res.json({ message: "não foi possivel realizar o cadastro" })
  }


  return res.json(
    {
      message: "Cadastro reagflizxado"
    }
  )

});


app.put("/clientes/:id", async (req, res) => {
  const id = Number(req.params.id);

  const { nome, email, telefone, cidade, estado } = req.body;
  if (nome === "" || !email || !telefone || !cidade || !estado) {
    return res.json({ message: "todos os campos são obrigatórios" });
  }

  const [[verifyEmail]] = await pool.execute(
    "select email from clientes where email = ?",
    [email]
  );
  if (verifyEmail?.email === email) {
    return res.json({ message: "email ja cadastrado com outro clientes" })
  }

  const [getCliente] = await pool.execute(
    "select * from clientes where id_cliente = ?;",
    [id]
  );
  if (getCliente.length === 0) {
    return res.json({ message: "cliente nao encontrado" })
  }


  const [row] = await pool.execute(
    `update clientes set nome = ?, email = ?, telefone = ?, cidade = ?, estado = ? where id_cliente = ?;`,
    [nome, email, telefone, cidade, estado, id]
  );

  console.log(row);


  return res.json({ message: "cliente alterado com ssussesso" });

});


app.delete("/clientes/:id", async (req, res) => {

  const id = Number(req.params.id)


  const [row] = await pool.execute(
    "delete from clientes where id_cliente = ?;",
    [id]
  );

  return res.json({
    message: "cliente deletador"
  })

});


app.listen(4000, () => {
  console.log("servidor executando em http://localhost:4000");
});