const assert = require("node:assert/strict");
const fs = require("node:fs");
const series = require("./public/catalogo.js");

function conferir(arquivo) {
  assert.ok(fs.statSync("public/" + arquivo).size > 0, arquivo + " vazio");
}
for (const arquivo of ["index.html", "sora.css", "sora.js", "capas.webp"]) {
  conferir(arquivo);
}
assert.ok(series.length > 0);
const nomes = new Set();
let total = 0;
series.forEach(([titulo, genero, ano, resumo, episodios], i) => {
  assert.ok(titulo && genero && Number.isInteger(ano) && resumo, "Ficha incompleta");
  assert.ok(!nomes.has(titulo), "Título repetido");
  nomes.add(titulo);
  assert.ok(episodios.length > 0);
  episodios.forEach(([nome, ...texto], j) => {
    assert.ok(nome && texto.length && texto.every(Boolean), "Episódio incompleto");
    const arquivo = "videos/" + i + "-" + j + ".mp4";
    conferir(arquivo);
    total++;
  });
});
console.log(series.length, "séries e", total, "episódios verificados.");
