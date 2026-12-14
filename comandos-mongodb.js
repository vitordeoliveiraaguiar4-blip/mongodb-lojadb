// Projeto acadêmico - Banco de dados não relacional (MongoDB Compass / Mongo Shell)
// Banco: lojadb | Collection: vendas

use lojadb;

db.createCollection("vendas");

// Inserção de clientes (telefone como array; nem todos têm os mesmos campos)
db.vendas.insertMany([
  { nome: "Maria", email: "maria@email.com", telefone: ["31999990001", "3133330001"], vip: 1 },
  { nome: "Marcos", telefone: ["31999990002"], vip: 0 }
]);

// Atualização: endereço como objeto
db.vendas.updateOne(
  { nome: "Maria" },
  { $set: { endereco: { rua: "Rua Exemplo", numero: 100, cidade: "Belo Horizonte", estado: "MG" } } }
);

// Atualização: compras como array de objetos
db.vendas.updateOne(
  { nome: "Marcos" },
  { $set: { compras: [ { produto: "Teclado", valor: 150.00 }, { produto: "Mouse", valor: 80.00 } ] } }
);

// Consultas
db.vendas.find().pretty();                              // todos os documentos
db.vendas.find({ nome: "Maria" }).pretty();             // cliente Maria
db.vendas.find({ vip: 1 }, { nome: 1 });                // clientes VIP (só o nome)
db.vendas.find({ nome: "Marcos" }, { compras: 1 }).pretty(); // compras do Marcos
db.vendas.distinct("compras.produto");                  // produtos comprados
