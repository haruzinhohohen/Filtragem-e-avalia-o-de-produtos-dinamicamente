document.addEventListener('DOMContentLoaded', function () {
    const cartList = document.getElementById('cart-list');
    const totalPriceElement = document.getElementById('total-price');

    // Carregar o carrinho do localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Função para exibir os produtos no carrinho
    function displayCart() {
        cartList.innerHTML = '';
        let totalPrice = 0;

        // Verificar se o carrinho está vazio
        if (cart.length === 0) {
            cartList.innerHTML = `
                <div class="empty-cart">
                    <p>🛒 O seu carrinho está vazio!</p>
                    <a href="index.html">Voltar para os produtos</a>
                </div>
            `;

            totalPriceElement.textContent = '0.00';
            return;
        }

        cart.forEach((product, index) => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';

            productDiv.innerHTML = `
                <img src="${product.imagem}" alt="${product.nome}">
                <h3>${product.nome}</h3>
                <p>${product.descricao}</p>
                <p><strong>R$${product.preco.toFixed(2)}</strong></p>

                <button class="remove-button" data-index="${index}">
                    🗑️ Remover
                </button>
            `;

            cartList.appendChild(productDiv);

            // Atualizar o preço total
            totalPrice += product.preco;
        });

        totalPriceElement.textContent = totalPrice.toFixed(2);

        // Adicionar evento aos botões de remover
        const removeButtons = document.querySelectorAll('.remove-button');

        removeButtons.forEach(button => {
            button.addEventListener('click', function () {
                const index = Number(this.dataset.index);

                // Remover o produto do carrinho
                cart.splice(index, 1);

                // Atualizar o localStorage
                localStorage.setItem('cart', JSON.stringify(cart));

                // Atualizar a tela
                displayCart();
            });
        });
    }

    displayCart();
});