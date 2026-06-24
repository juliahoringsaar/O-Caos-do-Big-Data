/* 
=========================================================
RELATÓRIO DE AUDITORIA DE BIG DATA (Paradigma Funcional)
Auditores: Júlia e João

1. Defina com suas palavras a diferença entre '.filter()' e '.map()'. O que o Array de saída tem de diferente do Array de entrada em cada caso?
R: O método filter() serve para selecionar elementos de um Array com base em uma condição. O tamanho do Array pode diminuir, pois apenas os elementos que atendem ao critério permanecem.
Já o método map() transforma os elementos do Array em novos valores, mantendo normalmente a mesma quantidade de elementos.

2. O que o método '.reduce()' faz? Por que ele precisa de um parâmetro extra (o "acumulador") que o map e filter não precisam?
R: O reduce() percorre todo o Array e reduz seus valores para produzir um único resultado final, como uma soma ou média. Ele precisa do acumulador porque esse valor guarda o resultado parcial de cada etapa até gerar o resultado final.

3. Por que o código usando "filter/map/reduce" (Declarativo) é considerado melhor no mercado de trabalho do que um monte de laços "for" (Imperativo)?
R: Porque o código declarativo fica mais limpo, legível e fácil de manter. Em vez de explicar passo a passo como percorrer o Array, ele descreve diretamente o objetivo da operação, facilitando leitura, manutenção e colaboração entre desenvolvedores.
=========================================================
*/


class Voo {
    constructor(codigo, companhia, status, passageiros) {
        this.codigo = codigo;
        this.companhia = companhia;
        this.status = status;
        this.passageiros = passageiros;
    }
}

// Array de objetos
const frotaAtiva = [
    new Voo("G3-111", "Gol", "Confirmado", 150),
    new Voo("LA-222", "Latam", "Atrasado", 200),
    new Voo("AD-333", "Azul", "Atrasado", 120),
    new Voo("AF-444", "AirFrance", "No Solo", 300)
];

console.log("=== RELATÓRIO PROFISSIONAL ===");

// filter → pega apenas atrasados
// map → extrai somente o código
const codigosAtrasados = frotaAtiva
    .filter(voo => voo.status === "Atrasado")
    .map(voo => voo.codigo);

console.log("Voos Atrasados:", codigosAtrasados);


// reduce → soma todos passageiros
const totalPassageiros = frotaAtiva
    .reduce((acumulador, voo) => acumulador + voo.passageiros, 0);

console.log("Total de Passageiros voando:", totalPassageiros);