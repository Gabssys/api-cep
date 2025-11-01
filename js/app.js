
// Recebe o clique do botão
const botaoBuscar = document.getElementById("buscar")
botaoBuscar.addEventListener("click", buscarCEP);

// Buscar por CEP informado 

function buscarCEP(cep) {
// Recebe o CEP informado
const cepInformado = document.getElementById("cep");
const link = `https://viacep.com.br/ws/${cepInformado.value}/json/`;

// Sanitiza o CEP
cepInformado.value = cepInformado.value.replace (/[^0-9]/g,""); // RegEx (pesquisar sobre RegEx)

// Valida o CEP
if (cepInformado.value == "") {
    mostrarErro (cepInformado);

    return; /* Retorno Antecipado */
}

if (cepInformado.value.length != 8) {
    mostrarErro (cepInformado);
    alert("CEP inválido")

    return;
}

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
})
// // Se der erro
.catch((error) => {
    console.log(error);

});
}


// Mostrar erro
function mostrarErro(elemento) {
    elemento.focus();
    elemento.style.borderColor = "red" /* Muda a cor da borda */
    elemento.style.outline = "none"; /* Tira o outline */
}
