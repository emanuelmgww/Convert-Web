const taxas = {
    USD: { simbolo: "US$", taxa: 4.98 },
    EUR: { simbolo: "€", taxa: 5.87 },
    GBP: { simbolo: "£", taxa: 6.74 }
}

const form = document.querySelector("form")
const input = document.getElementById("amount")
const select = document.getElementById("currency")

const result = document.getElementById("result")
const description = document.getElementById("description")
const footer = document.querySelector("footer")

form.addEventListener("submit", (event) => {
    event.preventDefault()

    if (!form.checkValidity()) {
        form.reportValidity()
        return
    }

    const valorReais = Number(input.value)
    const moeda = select.value

    const moedaInfo = taxas[moeda]

    const resultado = valorReais / moedaInfo.taxa

    result.textContent = `${resultado.toFixed(2)} ${moedaInfo.simbolo}`

    description.textContent = `${moedaInfo.simbolo} 1 = R$ ${moedaInfo.taxa.toFixed(2)}`

    footer.style.display = "block"
})