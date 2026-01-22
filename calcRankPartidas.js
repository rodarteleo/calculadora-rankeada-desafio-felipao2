// # 2️⃣ Calculadora de partidas Rankeadas
// **O Que deve ser utilizado**
// 
//- Variáveis
//- Operadores
//- Laços de repetição
//- Estruturas de decisões
//- Funções

// ## Objetivo:

// Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador,
// depois disso retorne o resultado para uma variável, o saldo de Rankeadas deve ser feito através do calculo (vitórias - derrotas)

// Se vitórias for menor do que 10 = Ferro
// Se vitórias for entre 11 e 20 = Bronze
// Se vitórias for entre 21 e 50 = Prata
// Se vitórias for entre 51 e 80 = Ouro
// Se vitórias for entre 81 e 90 = Diamante
// Se vitórias for entre 91 e 100= Lendário
// Se vitórias for maior ou igual a 101 = Imortal
// ## Saída

// Ao final deve se exibir uma mensagem:
// "O Herói tem de saldo de **{saldoVitorias}** está no nível de **{nivel}**"
   
//Bons estudos 😉
console.log("Desafio Felipão - Calculadora de partidas Rankeadas");
/**
 * Calcula o nível rankeado e saldo de um herói
 * @param {number} vitorias - Quantidade de vitórias
 * @param {number} derrotas - Quantidade de derrotas
 * @returns {string} Mensagem com saldo e nível
 */
function calcularNivelRankeado(vitorias, derrotas) {
    // 1. Calcula o saldo
    const saldoVitorias = vitorias - derrotas;
    
    // 2. Determina o nível com base nas vitórias
    let nivel = "";
    
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }
    
    // 3. Monta a mensagem final
    const mensagem = `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
    
    return mensagem;
}

// Exemplos de uso (pode remover antes de enviar)
console.log(calcularNivelRankeado(25, 8));
console.log(calcularNivelRankeado(95, 12));
console.log(calcularNivelRankeado(5, 3));     
console.log(calcularNivelRankeado(23, 10));   
console.log(calcularNivelRankeado(85, 2));    
console.log(calcularNivelRankeado(102, 15));  
console.log(calcularNivelRankeado(0, 50));    