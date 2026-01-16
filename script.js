const menu = document.getElementById("menu")
const cartBtn = document.getElementById("cart-btn")
const spamData = document.getElementById("date-span")
const cartTotal = document.getElementById("cart-total")
const cartModal = document.getElementById("cart-modal")
const checkoutBtn = document.getElementById("checkout-btn")
const cartCounter = document.getElementById("cart-count")
const addressWarn = document.getElementById("address-warn")
const addressInput = document.getElementById("address")
const closeModalBtn = document.getElementById("close-modal-btn")
const cartItemsContainer = document.getElementById("cart-items")

let cart = []

//Abrir o Modal do carrinho
cartBtn.addEventListener("click", function(){
    updateCartModal()
    cartModal.style.display = "flex"
})

//Fechar Modal quando clicar fora
cartModal.addEventListener("click", function(event){
    if(event.target === cartModal){
        cartModal.style.display = "none"
    }        
})

//Fechar modal pelo botão
closeModalBtn.addEventListener("click", function(){
    cartModal.style.display = "none"
})

//Botão adicionar itens ao carrinho
menu.addEventListener("click", function(event){
    let parentButton = event.target.closest(".add-to-cart-btn")

    if(parentButton){
        let name = parentButton.getAttribute("data-name")
        let price = parseFloat(parentButton.getAttribute("data-price"))
        addToCart(name, price)
    }
})

//Função adicionar itens ao carrinho
function addToCart(name, price){
    const existingItem = cart.find(item => item.name === name)
    if(existingItem){
        existingItem.quantity += 1
    } else{
        cart.push({
            name,
            price,
            quantity: 1
        })
    }
    updateCartModal()
}

//Atualizar o carrinho
function updateCartModal(){
    cartItemsContainer.innerHTML = ""
    let total = 0

    cart.forEach(item => {
        const cartItemElement = document.createElement("div")

        cartItemElement.innerHTML = `
            <div class="flex items-center justify-between">
                <div class="py-2">
                    <p class="font-medium">${item.name}</p>
                    <p>Qtd: ${item.quantity}</p>
                    <p class="font-medium pt-2">R$${item.price.toFixed(2)}</p>
                </div>
                <div>
                    <button class="remove-from-cart-btn hover:scale-105 duration-200" data-name="${item.name}">
                        Remover
                    </button>
                </div>
            </div>
        `
        total += item.price * item.quantity

        cartItemsContainer.appendChild(cartItemElement)

        
    })

    //Total de itens no carrinho
    cartCounter.innerText = cart.reduce((acc, item) => acc + item.quantity, 0)

    //Atualizar o total do carrinho (com formatação de moeda - BRL)
    cartTotal.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
    
}

//Evento de click para remover item do carrinho
cartItemsContainer.addEventListener("click", function(event){
    if (event.target.classList.contains("remove-from-cart-btn")){
        const name = event.target.getAttribute("data-name")

        removeItemCart(name)
    }
})

//Função para remover item do carrinho
function removeItemCart(name){
    const index = cart.findIndex(item => item.name === name)

    console.log(index)
    
    if(index !== -1){
        const item = cart[index]

        //Lógica para excluir caso a quantidade de itens seja maior que 1
        if(item.quantity > 1){
            item.quantity -= 1
        } else{
            cart.splice(index, 1)
        }
        
        updateCartModal()
    }
}

addressInput.addEventListener("input", function(event){
    let inputValue = event.target.value

    if(inputValue !== ""){
        addressInput.classList.remove("border-red-500")
        addressWarn.classList.add("hidden")
    }
    
})

//Botão finalizar compra
checkoutBtn.addEventListener("click", function(){

    const aberto = checkRestaurantOpen()

    if(!aberto){
        
        Toastify({
            text: "Restaurante fechado no momento!",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            stopOnFocus: true,
            style: {
                background: "#ef4444",
            },
        }).showToast();
        return
    }

    if(cart.length === 0){

        Toastify({
            text: "Seu carrinho está vazio!",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            stopOnFocus: true,
            style: {
                background: "#76820e",
            },
        }).showToast();
        return
    }
    

    if(addressInput.value === ""){
        addressWarn.classList.remove("hidden")
        addressInput.classList.add("border-red-500")
        return
    }

    //API Whatsapp - Enviar pedido para o Whatsapp
    const cartItems = cart.map((item) => {
        return (
            `${item.name} Qtd: ${item.quantity} Preço: R$${item.price.toFixed(2)} | n/`
        )
    }).join("")
    
    const message = encodeURIComponent(cartItems)
    const phone = "18996727815"
    window.open(`https://wa.me/${phone}?text=${message} Endereço: ${addressInput.value}`, "_blank")

    cart = []
    updateCartModal()
    cart

})


function checkRestaurantOpen(){
    const data = new Date()
    const horas = data.getHours()
    const diaDaSemana = data.getDay()
    return horas >= 18 && horas < 22 && (diaDaSemana == 0 || diaDaSemana >= 2)
}

const aberto = checkRestaurantOpen()

if(aberto){
    spamData.classList.remove("bg-red-500")    
    spamData.classList.add("bg-green-700")
}
else{
    spamData.classList.remove("bg-green-700")
    spamData.classList.add("bg-red-500")
}
