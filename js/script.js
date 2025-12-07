// Mostra despesas e resumo quando a página abre
mostrarDespesas();
mostrarResumo();

// Quando o formulário for enviado
document.getElementById("formDespesas").addEventListener("submit", function(event) {
    event.preventDefault(); // evita recarregar a página

    // Pega os dados digitados
    let data = document.getElementById("data").value.split("-").reverse().join("/");
    let nome = document.getElementById("nome").value;
    let valor = document.getElementById("valor").value;

    // Cria uma despesa
    let despesa = { data, nome, valor };

    // Busca despesas salvas ou cria lista vazia
    let lista = JSON.parse(localStorage.getItem("listagem")) || [];

    // Adiciona nova despesa
    lista.push(despesa);

    // Salva novamente
    localStorage.setItem("listagem", JSON.stringify(lista));

    // Limpa formulário
    document.getElementById("formDespesas").reset();

    // Atualiza tela
    mostrarDespesas();
    mostrarResumo();
});

// Mostra todas as despesas na tela
function mostrarDespesas() {
    let lista = JSON.parse(localStorage.getItem("listagem")) || [];
    let output = document.getElementById("output");

    output.innerHTML = "";

    lista.forEach(function(item) {
        let li = document.createElement("li");
        li.textContent = `Data: ${item.data} | ${item.nome} | R$ ${parseFloat(item.valor).toFixed(2)}`;
        output.appendChild(li);
    });
}

// Mostra salário, total gasto e saldo
function mostrarResumo() {
    let resumo = document.getElementById("resumo");
    resumo.innerHTML = "";

    let salario = parseFloat(document.getElementById("salario").value) || 0;
    let lista = JSON.parse(localStorage.getItem("listagem")) || [];

    let total = 0;
    lista.forEach(item => total += parseFloat(item.valor));

    resumo.innerHTML += `<p>Salário: R$ ${salario.toFixed(2)}</p>`;
    resumo.innerHTML += `<p>Despesas: R$ ${total.toFixed(2)}</p>`;
    resumo.innerHTML += `<p>Saldo: R$ ${(salario - total).toFixed(2)}</p>`;
}

// Salva o salário
function salvarSalario() {
    mostrarResumo();
}

// Apaga todas as despesas
function apagarHistorico() {
    localStorage.removeItem("listagem");
    mostrarDespesas();
    mostrarResumo();
}