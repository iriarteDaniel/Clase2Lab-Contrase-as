const LETRAS_MAYUSCULAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LETRAS_MINUSCULAS = "abcdefghijklmnopqrstuvwxyz";
const NUMEROS = "1234567890";
const SIMBOLOS = "!@#$%^&*()-=_+`~,./;'[]<>?:{}|";

const ck_mayus = document.getElementById("ck-mayus");
const ck_minus = document.getElementById("ck-minus");
const ck_num = document.getElementById("ck-num");
const ck_simb = document.getElementById("ck-simb");

const btn_generar = document.getElementById("generar");
const txt_contrasenha = document.getElementById("contrasenha");
const inp_tamanho = document.getElementById("tamanho");

function generarIndiceRandom(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function generarCaracteresPosibles(){
	let simbolos_posibles = '';
	if (ck_mayus.checked) {
		simbolos_posibles+=LETRAS_MAYUSCULAS;
	}
  if(ck_minus.checked){
    simbolos_posibles+=LETRAS_MINUSCULAS; 
  }
  if (ck_num.checked) {
    simbolos_posibles+=NUMEROS; 
  }
  if (ck_simb.checked) {
    simbolos_posibles+=SIMBOLOS;
  }
  return simbolos_posibles;
}

function generarContrasenha(){
  var caracteres = generarCaracteresPosibles();
  var tamanho = inp_tamanho.value;
  var contrasenha = '';
  for (var i = 0; i < tamanho; i++) {
    var indice = generarIndiceRandom(0, caracteres.length-1);
    contrasenha+=caracteres[indice];
    //console.log(caracteres[indice]);
  }
  return contrasenha;
}

function mostrarContrasenha() {
  var contrasenha = generarContrasenha();
  txt_contrasenha.innerText = contrasenha;
}

btn_generar.addEventListener('click', () => {
	mostrarContrasenha();
});
