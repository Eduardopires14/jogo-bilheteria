function comprar(){
    let tipoIngreso = document.getElementById('tipo-ingresso').value;
    let quantidadeComprada = parseInt(document.getElementById('qtd').value);

    if (tipoIngreso == 'pista'){
        comprarPista(quantidadeComprada);
    } else if (tipoIngreso == 'inferior'){
        comprarInferior(quantidadeComprada);
    } else {
        comprarSuperior(quantidadeComprada);
    }

}

function comprarPista(qtd){
     let quantidadePista = parseInt(document.getElementById('qtd-pista').textContent);
    
     if (qtd > quantidadePista){
            alert('Quantidade indisponível para tipo pista!');
        } else {
            quantidadePista = quantidadePista - qtd;
            document.getElementById('qtd-pista').textContent = quantidadePista;
            alert('Compra realizada com sucesso!');
        }
            
}

function comprarInferior(qtd) {
    let quantidadeInferior = parseInt(document.getElementById('qtd-inferior').textContent);

    if (qtd > quantidadeInferior){
        alert('Quantidade indisponível para tipo inferior!');
    } else {
        quantidadeInferior = quantidadeInferior - qtd;
        document.getElementById('qtd-inferior').textContent = quantidadeInferior;
        alert('Compra realizada com sucesso!');
    }
}
function comprarSuperior(qtd) {
    let quantidadeSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd > quantidadeSuperior){
        alert('Quantidade indisponível para tipo superior!');
    } else {
        quantidadeSuperior = quantidadeSuperior - qtd;
        document.getElementById('qtd-superior').textContent = quantidadeSuperior;
        alert('Compra realizada com sucesso!');
    }
}