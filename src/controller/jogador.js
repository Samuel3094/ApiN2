import { openDb } from "../configDb.js";

export default async function createTable() {
    openDb().then(db => {
        db.exec('CREATE TABLE IF NOT EXISTS Jogador (id INTEGER PRIMARY KEY,nome_jogador TEXT, habilidade_principal TEXT)')
    })
}

export default async function insert(jogador) {
    openDb().then(db => {
        db.run('INSERT INTO Jogador (nome_jogador, habilidade_principal) VALUES (?, ?), [jogador.nome_jogador, jogador.habilidade_jogador] ');
    })
}