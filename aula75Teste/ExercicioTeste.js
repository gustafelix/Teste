//Validador de cpf

const formulario = document.querySelector("#input")
const botao = document.querySelector("#enviar")
const resultado = document.querySelector("#resultado")
function Validador (cpf) {
    if(typeof cpf !== "string"){
    cpf = String(cpf);
    this.cpf = cpf.replace(/\D+/g,"");;
    return;
    }
    this.cpf = cpf.replace(/\D+/g,"");

}

Validador.prototype.validaCpf = function () {
    
    const cpfClienteSemDigitos = this.cpfParaArray(this.cpf);
    cpfClienteSemDigitos.splice(-2,2);
    const primeiroDigito = this.coletaDigitos(cpfClienteSemDigitos);
    const cpfComUmDigito = this.concatenaDigitos(cpfClienteSemDigitos,primeiroDigito);
    const segundoDigito = this.coletaDigitos(cpfComUmDigito)
    const cpfComDoisDigitos = this.concatenaDigitos(this.cpfParaArray(cpfComUmDigito),segundoDigito)
    console.log(cpfComDoisDigitos)

    if(cpfComDoisDigitos === this.cpf) {
        const p = document.createElement("p");
        resultado.innerHTML = " ";
        p.innerText = "Cpf válido";
        p.classList.add("valido");
        resultado.appendChild(p);
        
    }else{
    const p = document.createElement("p");
    resultado.innerHTML = " ";
    p.innerText = "Cpf inválido";
    p.classList.add("invalido");
    resultado.appendChild(p);
    }
    
}

Validador.prototype.cpfParaArray = function (cpfRecebido) { 
     //Essa expressão regular significa "tudo o que não for número" 
    return Array.from(cpfRecebido);//Transforma em uma array pra podermos usar o reduce
    
}
Validador.prototype.coletaDigitos = function (cpfArray) {
    let cpfMultiplicados = []
    let i = cpfArray.length + 1; 
    for(digit of cpfArray) {
        cpfMultiplicados.push(digit * i); 
        i--;    
    }
    let somaDigitos = cpfMultiplicados.reduce((ac,val) => ac + Number(val), 0)
    let restoDigitos =  11 - (somaDigitos % 11) > 9 ? 0 : 11 - (somaDigitos % 11);
    return restoDigitos;
}

Validador.prototype.concatenaDigitos = function (cpfArray,cpfParaConcatenar) {
    return cpfArray.join("") + cpfParaConcatenar; 
    

}
botao.addEventListener("click",function (e){
e.preventDefault();
const validador = new Validador (formulario.value);
validador.validaCpf();
})
