const matrizGastos = [
    ["alimentação", 0]
    ["transporte", 0]
    ["Lazer", 0]
    ["outros", 0]
    ["total", 0]

]

const obterElemento = (id) => document.getElementById(id)
const obterValorInformado = () => obterElemento("valor");
const obterCategoriaInformada = () => obterElemento("catogoria").value;
const obterCategoria = (matriz, nomeCategoria) => matriz.find((item) => item[0] === nomeCategoria);
const valorNegativo = (valor) => valor < 0;
const somaValor = (total, valor) = total + valor;


function adicionarGasto(){
   
}