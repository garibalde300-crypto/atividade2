function calcular(operador) {

    const valor1 = document.getElementById("numero1").value;
    const valor2 = document.getElementById("numero2").value;
    const resultado = document.getElementById("resultado");

    // Verifica se os campos estão vazios
    if (valor1 === "" || valor2 === "") {
        resultado.innerHTML = "⚠️ Preencha os dois campos.";
        return;
    }

    const a = Number(valor1);
    const b = Number(valor2);

    // Verifica se são números válidos
    if (isNaN(a) || isNaN(b)) {
        resultado.innerHTML = "⚠️ Digite apenas números válidos.";
        return;
    }

    let resposta;

    switch (operador) {

        case "+":
            resposta = a + b;
            break;

        case "-":
            resposta = a - b;
            break;

        case "*":
            resposta = a * b;
            break;

        case "/":

            if (b === 0) {
                resultado.innerHTML = "❌ Não é possível dividir por zero.";
                return;
            }

            resposta = a / b;
            break;
    }

    // Template Literal
    resultado.innerHTML = `O resultado de ${a} ${operador} ${b} é <strong>${resposta}</strong>`;
}