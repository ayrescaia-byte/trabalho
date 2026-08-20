function saudacao() {
    document.getElementById("mensagem").innerHTML = "Olá, usuário!";
}

function mudarCor(cor) {
    document.body.style.backgroundColor = cor;
}

function somar() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);

    let resultado = numero1 + numero2;

    document.getElementById("resultadoSoma").innerHTML =
        "Resultado: " + resultado;
}

function verificarIdade() {
    let idade = Number(document.getElementById("idade").value);

    if (idade >= 18) {
        document.getElementById("resultadoIdade").innerHTML =
            "Você é maior de idade.";
    } else {
        document.getElementById("resultadoIdade").innerHTML =
            "Você é menor de idade.";
    }
}

function calcularIMC() {
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let imc = peso / (altura * altura);

    let classificacao;

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    document.getElementById("resultadoIMC").innerHTML =
        "IMC: " + imc.toFixed(2) + "<br>" +
        "Classificação: " + classificacao;
}

function validarFormulario(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    if (nome == "" || email == "" || senha == "") {
        document.getElementById("resultadoFormulario").innerHTML =
            "Preencha todos os campos.";
    } else {
        document.getElementById("resultadoFormulario").innerHTML =
            "Formulário preenchido corretamente!";
    }
}

function mostrarImagem(imagem) {
    document.getElementById("imagemGrande").src = imagem;
}

function login() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senhaLogin").value;

    let usuarioCorreto = "xavier";
    let senhaCorreta = "jean";

    if (usuario == usuarioCorreto && senha == senhaCorreta) {
        document.getElementById("resultadoLogin").innerHTML =
            "Login realizado com sucesso!";
    } else {
        document.getElementById("resultadoLogin").innerHTML =
            "Usuário ou senha incorretos.";
    }
}