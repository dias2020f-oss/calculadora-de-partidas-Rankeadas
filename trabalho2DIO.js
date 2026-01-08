// Função que calcula saldo e nível
function calcularRank(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    return { saldoVitorias, nivel };
}

// Lista de heróis
let herois = [
    { nome: "Sabri", vitorias: 29, derrotas: 10 },
    { nome: "Ronaldo", vitorias: 30, derrotas: 5 },
    { nome: "Felipe", vitorias: 95, derrotas: 2 },
    { nome: "Patricia", vitorias: 75, derrotas: 8 },
    { nome: "Rodrigo", vitorias: 101, derrotas: 1 }
];

// Laço de repetição
for (let i = 0; i < herois.length; i++) {
    let resultado = calcularRank(herois[i].vitorias, herois[i].derrotas);

    console.log(
        `O Herói ${herois[i].nome} tem de saldo de ${resultado.saldoVitorias} está no nível de ${resultado.nivel}`
    );
}
