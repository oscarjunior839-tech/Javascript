let num=document.getElementById('numero')
let lista=document.getElementById('lista')
let res=document.getElementById('res')
let valores=[]

function isNumero(n){
    if(Number(n)>=1 && Number(n)<=1000){
        return true
    } else {
        return false
    }
}
function inLista(n,l){
    if(l.indexOf(Number(n))!=-1){
        return true
    } else {
        return false
    }
}

function adicionar(){
    if(num.value.length==0 || !isNumero(num.value)){
        alert('Digite um número válido')
    } else {
        valores.push(parseInt(num.value))
        let option=document.createElement('option')
        option.text=num.value
        lista.appendChild(option)
        num.value=''
        num.focus()
    }
}

    function somar() {
    if (valores.length === 0) {
        alert('Adicione valores antes de finalizar')
        return
    }

    const total = valores.length
    const maior = Math.max(...valores)
    const menor = Math.min(...valores)
    const soma = valores.reduce((acumulado, valor) => acumulado + valor, 0)
    const media = soma / total

    res.innerHTML = `
        <p>Ao todo, temos ${total} números cadastrados.</p>
        <p>O maior valor é ${maior}.</p>
        <p>O menor valor é ${menor}.</p>
        <p>A soma dos valores é ${soma}.</p>
        <p>A média dos valores é ${media}.</p>
    `
}