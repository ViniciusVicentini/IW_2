
const formulario = document.getElementById("formulario");

const botaoValor = document.getElementById("colocarValor");

const resultado = document.getElementById("resultado");


formulario.addEventListener("submit", function(event) {

    event.preventDefault();


    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let destino = document.getElementById("destino").value;
    let dataIda = document.getElementById("dataIda").value;
    let dataVolta = document.getElementById("dataVolta").value;
    let viajantes = Number(document.getElementById("viajantes").value);
    let transporte = document.getElementById("transporte").value;
    let hospedagem = document.getElementById("hospedagem").value;
    let orcamento = Number(document.getElementById("orcamento").value);
    let observacoes = document.getElementById("observacoes").value;

  
    let viagem = {
        nome: nome,
        email: email,
        telefone: telefone,
        destino: destino,
        dataIda: dataIda,
        dataVolta: dataVolta,
        viajantes: viajantes,
        transporte: transporte,
        hospedagem: hospedagem,
        orcamento: orcamento,
        observacoes: observacoes
    };


    resultado.textContent = "Viagem cadastrada com sucesso!";

    console.log(viagem);

    alert("Sua viagem foi cadastrada!");

});


botaoValor.addEventListener("click", function() {

    document.getElementById("nome").value = "Vinicius";
    document.getElementById("email").value = "vinicius@email.com";
    document.getElementById("telefone").value = "11999999999";
    document.getElementById("destino").value = "Rio de Janeiro";
    document.getElementById("dataIda").value = "2027-01-10";
    document.getElementById("dataVolta").value = "2027-01-15";
    document.getElementById("viajantes").value = 2;
    document.getElementById("transporte").value = "Avião";
    document.getElementById("hospedagem").value = "Hotel";
    document.getElementById("orcamento").value = 2500;
    document.getElementById("observacoes").value = "Quero conhecer as praias";

});
