let moedas = 10;
let plantado = false;
let pronto = false;
let inventario = 0;
const texto = document.getElementById("moedas");

const terra = document.getElementById("terra");

const btnplant = document.getElementById("plantar");
const btncolher = document.getElementById("colher");

const btnInv = document.getElementById("inv");
const btnVender = document.getElementById("vender");


texto.innerText = "Moedas " + moedas;

btnplant.addEventListener("click", () => {

if (plantado) return;

    if (moedas < 10) {
        
        alert("voce ta pobre precisa de 10 conto!")
        return;
    }
        alert("Plantando")
        moedas -= 10;
        plantado = true;

        terra.style.background = "green";
        terra.innerText =  "Plantando!"
        texto.innerText = "Moedas: " + moedas;
        setTimeout(() => {

            pronto = true;
            terra.innerText = "Pronto!"
            terra.style.background = "lime";

}, 10000);

});


btncolher.addEventListener("click", () => {
    if(!pronto) {
         btncolher.innerText = "Ainda Não!"; btncolher.innerText = "Colher";
          return;
    }
    inventario += 1;
    
    plantado = false;
    pronto = false;

    terra.style.background = "brown";
    terra.innerText = ("");

    
    btncolher.innerText = "Colher";
});

btnInv.addEventListener("click", () => {

    alert("Você tem " + inventario + " plantas");
console.log(btnInv);

});
btnVender.addEventListener("click", () => {

if (inventario <= 0) {
    alert("Nao tem nada pra vender!:(")
    return;
}

inventario -= 1;
moedas += 15;
texto.innerText = "Moedas: " + moedas;


});