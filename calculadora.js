function calcularIMC() {

    let valorKilos = parseFloat(document.getElementById("quilogramas").value);
    let valorMetros = parseFloat(document.getElementById("altura").value);


    let valorFormula = valorKilos / (valorMetros * valorMetros);

    if (valorFormula < 0.00185) {
        classificacao = "Abaixo do peso";
    } else if (valorFormula < 0.00249) {
        classificacao = "Peso normal";
    } else {
        classificacao = "Sobrepeso";
    }

    document.getElementById("IMC").textContent = "Resultado do seu IMC é: " + valorFormula;

    document.getElementById("classificacao").textContent = "Você está: " + classificacao;
}
