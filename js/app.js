
// Recebe o clique do botão
const botaoBuscar = document.getElementById("buscar")
botaoBuscar.addEventListener("click", buscarCEP);

document.getElementById("buscar").addEventListener("click", () => {
    buscarCEP("12345678");
});

// Buscar por CEP informado 

function buscarCEP(cep) {
// Recebe o CEP informado
const cepInformado = document.getElementById("cep").value;
const link = `https://viacep.com.br/ws/${cepInformado}/json/`;

fetch(link)
.then((response) => response.json())
.then((dados) => {
    // console.log(dados);
    document.getElementById("dados").innerHTML = `
    <p>CEP: ${dados.cep}</p>
    <P>Logradouro: ${dados.logradouro}</P>
    <p>Complemento: ${dados.complemento}</p>
    <p>bairro: ${dados.bairro}<p/>
    <p>Cidade: ${dados.localidade}</p>
    <p>Estado: ${dados.uf}</p>
    <p>Região: ${dados.regiao}</p>
    <p>DDD: ${dados.ddd}</p>
    `;
});
// // Se der erro
// .catch((error) => {
//     console.log(error);

// })
}

