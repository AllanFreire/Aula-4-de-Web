// if (true){
//     console.log("Resultado verdadeiro");
// } else{

// }





// var umNumero=5
// if (umNumero==5){
//     console.log("Verá esta mensagem");
// }

// if (umNumero==6){
//     console.log("não verá esta mensagem");
// }






// var umaCor="Verelho"

// if(umaCor=="Vermelho"){
//     console.log("a cor é Vermelho");

// } else{
//     console.log("a cor Não é Vermelho")
// }






// var nomeUsuario=prompt("Inserir nome de usuario");
// if(nomeUsuario==""){
//     alert("O nome de usuario nao foi inserido");
// }
// else{
//     alert("Nome de usuario inserido:" + nomeUsuario);
// }

// let nomeUsuario=prompt("Insira seu nome: ");

// if (nomeUsuario==''){
//     alert('Nome não fornecido');
//     let nomeUsuario=prompt('Por favor insira seu nome: ');

// } else{
//     alert('Nome inserido: ${nomeUsuario}')
// }







// let combustivel=prompt('Diga qual o tipo de combustivel');
// if(combusivel=='GNV') {
//     alert('O carro é movido a gás');
// }
// else if (combustivel=='Gasolina'){
//     alert('O carro é movido a gasolina');
// }
// else if (combustivel == 'Álcool'){
//     alert('O carro é movido a álcool');
// } else{
//     alert('O carro só pode ser elétrico');
// }




// condições com &&

var nome = prompt('inserir nome');
var sobrenome=prompt("Inserir sobrenome");

if((nome!="") && (sobrenome !="")){
    alert("nome: " + nome + "/nSobrenome:" + sobrenome);

} else{ 
    alert("Erro ao inserir sobrenome ")
}