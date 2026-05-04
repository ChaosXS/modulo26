// Função de multiplicação
// Recebe dois números e retorna o produto deles
function multiplicar(a: number, b: number): number {
    return a * b;
}

// Função de saudação
// Recebe um nome (string) e retorna a saudação "Olá " + nome
function saudacao(nome: string): string {
    return "Olá " + nome;
}

// Exemplos de uso:
const resultadoMultiplicacao = multiplicar(5, 3);
const mensagemSaudacao = saudacao("Usuário");

console.log(resultadoMultiplicacao); // Saída: 15
console.log(mensagemSaudacao);       // Saída: Olá Usuário