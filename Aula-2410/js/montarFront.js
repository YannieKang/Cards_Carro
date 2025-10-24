import { carros } from "./carros.js";
import {formatarMoeda} from "./formatarMoeda.js"

//Criar a função que monta os cards, essa função irá consumir o array carros
function montarCards(lista) {

    //recuperar o objeto HTML que receberá os cards
    const gridCards = document.querySelector("#gridCards");
    let totalCarrosEncontrados = 0;

  //percorrer o array para a montagem dos cards - cada novo carro = 1 novo card
  lista.forEach(carro => {
    if(carro.cor.toLowerCase() === 'vermelho' ){

   
    //escrever coisas no html do gridprodutos
    gridCards.innerHTML += `
        <div class="col-md-6 col-lg-4 my-3">
                <div class="card">
                    <img src="${carro.foto}" class="card-img-top" alt="${carro.modelo} - ${carro.marca}">
                    <h5 class="p-3">${carro.modelo} - ${carro.marca}</h5>
                    <div class="d-flex justify-content-between px-3">
                        <p>${carro.cor}</p>
                        <p>${carro.ano}</p>
                    </div>
                    <div class="d-flex justify-content-between px-3">
                        <p>${carro.combustivel}</p>
                        <p>${carro.transmissao}</p>
                    </div>
                    <h3 class="text-center text-danger">${formatarMoeda(carro.preco)}</h3>
                </div>
        </div>
    `;
    totalCarrosEncontrados++;
     }
  });
  document.querySelector('#totalCarros').textContent = totalCarrosEncontrados;
}


//chamando a função
montarCards(carros);