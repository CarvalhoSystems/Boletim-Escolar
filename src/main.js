/* Adiciona um elemento para media pois as notas precisam estar fora */
const situacaoDiv = document.getElementById("situacao-aluno"); // Renomeei para evitar conflito

/* Adicionando a função */
function adicionar(){
    const nomeAluno = document.getElementById("nome-aluno");
    const nota1 = document.getElementById("nota1");
    const nota2 = document.getElementById("nota2");
    const nota3 = document.getElementById("nota3");
    const nota4 = document.getElementById("nota4");

    /* Verificar se todos os campos foram preenchidos */
    if (
        nomeAluno.value === "" ||
        nota1.value === "" ||
        nota2.value === "" ||
        nota3.value === "" ||
        nota4.value === ""
    ){
        // Exibe a mensagem diretamente no navegador e remove o alert()
        situacaoDiv.innerHTML = "Por favor, preencha todos os campos.";
        situacaoDiv.style.color = "red";
        return; /* Adicionado para parar a execução */
    }

    /* Vamos efetuar a conversão */
    const media = 
    (Number(nota1.value) +
    Number(nota2.value) +
    Number(nota3.value) +
    Number(nota4.value)) / 4;

    // Define a situação e o emoji
    let situacaoTexto; // Usei um nome de variável diferente para evitar conflito
    let emoji;
    let cor; // Adiciona uma variável para a cor 

    if (media >= 7.0) {
        situacaoTexto = 'APROVADO';
        // Remove o alert()
        cor = 'green';
        emoji = '✅';
    } else if (media >= 5.0) {
        situacaoTexto = 'RECUPERAÇÃO';
        cor = 'yellow';
        emoji = '⚠️';
    } else {
        situacaoTexto = 'REPROVADO'; // Adicionado
        emoji = '❌'; // O emoji para reprovado deve ser diferente
        cor = 'red';
    } 

    // Usando innerHTML para colocar parte do texto em negrito
    situacaoDiv.innerHTML = `O aluno <b>${nomeAluno.value}</b> foi ${situacaoTexto} com média ${media.toFixed(2)} ${emoji}`;
    situacaoDiv.style.color = cor;
}