//Esse bloco vai alterar o nome do título e subtítulo
var pacientes = document.querySelector(".titulo-segundario");
var titulo = document.querySelector(".titulo");
pacientes.textcontent = "Meus pacientes";
pacientes.textcontent = "Braço nutri";

//Esse vai criar variavel buscar id do primero paciente e acessa o peso do primeiro paciente
var paciente = document.querySelector("#primeiro-paciente");
var tdPeso = paciente.querySelector(".info-peso");
var peso = tdPeso.textContent;

//Buscar o elemento da altura e altera seu conteudo
var tdAltura = paciente.querySelector(".info-altura");
var altura = tdAltura.textContent;

//Calcule o IMC e altere no elemento
var IMC = peso / (altura * altura);

//Valores booleanos
var pesoValido = true;
var alturaValida = true;

//Alerta caso peso e altura sejam inválidos
if(peso <= 0 || peso >= 1000){
    var pesoValido = false;
    alert("Peso Inválido!");
}
if(altura <= 0 || altura >= 3.00){
    var alturaValida = false;
    alert("Altura Inválida!");
}

if(pesoValido && alturaValida){
    var tdIMC = paciente.querySelector(".info-imc");
    tdIMC.textContent = IMC;
}