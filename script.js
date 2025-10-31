// Recuperar dados salvos no localStorage ao carregar a página
window.onload = () => {
  document.getElementById("cep").value = localStorage.getItem("cep") || "";
  document.getElementById("logradouro").value = localStorage.getItem("logradouro") || "";
  document.getElementById("bairro").value = localStorage.getItem("bairro") || "";
  document.getElementById("cidade").value = localStorage.getItem("cidade") || "";
  document.getElementById("estado").value = localStorage.getItem("estado") || "";
};


//Ouvir o evento de quando o usuário sair do campo CEP
document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;

//Validar CEP
    if(!(cepInformado.length === 8)){
        return;
    }

//fazer busca viaCEP
//Promessa que o fetch vai buscar o recurso
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data =>{
            //Processamento da página
            if(!data.error){
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;

                 //armazenar no localStorage
                localStorage.setItem("cep", document.getElementById("cep").value);
                localStorage.setItem("logradouro", document.getElementById("logradouro").value);
                localStorage.setItem("bairro", document.getElementById("bairro").value);
                localStorage.setItem("numero", document.getElementById("numero").value);
                localStorage.setItem("complemento", document.getElementById("complemento").value);
                localStorage.setItem("cidade", document.getElementById("cidade").value);
                localStorage.setItem("estado", document.getElementById("estado").value);
            }else{
                alert("CEP não encontrado")
            }

        })
        .catch(error => console.error("Erro ao buscar o CEP: ", error));

});
