document.addEventListener('DOMContentLoaded', () => {
    const productForm = document.getElementById('product-form');
    const productsList = document.getElementById('products');
    let products = [];

    // Esta é apenas uma simulação, os dados NÃO são salvos de verdade.
    // Para persistir os dados, é necessário um back-end e um banco de dados.

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('product-name').value;
        const price = document.getElementById('product-price').value;
        const imageFile = document.getElementById('product-image').files[0];
        const productId = document.getElementById('product-id').value;

        if (imageFile) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const imageUrl = event.target.result;

                if (productId) {
                    // Lógica para editar um produto existente (simulado)
                    const productIndex = products.findIndex(p => p.id == productId);
                    if (productIndex !== -1) {
                        products[productIndex] = {
                            id: productId,
                            name,
                            price,
                            image: imageUrl
                        };
                    }
                } else {
                    // Lógica para adicionar um novo produto (simulado)
                    const newProduct = {
                        id: Date.now(),
                        name,
                        price,
                        image: imageUrl
                    };
                    products.push(newProduct);
                }

                renderProducts();
                productForm.reset();
                document.getElementById('product-id').value = '';
            };
            reader.readAsDataURL(imageFile);
        }
    });

    function renderProducts() {
        productsList.innerHTML = '';
        products.forEach(product => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="product-info">
                    <img src="${product.image}" alt="${product.name}">
                    <span>${product.name} - R$ ${parseFloat(product.price).toFixed(2)}</span>
                </div>
                <div class="product-actions">
                    <button class="edit" data-id="${product.id}">Editar</button>
                    <button class="delete" data-id="${product.id}">Excluir</button>
                </div>
            `;
            productsList.appendChild(li);
        });
    }

    productsList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete')) {
            const productId = e.target.getAttribute('data-id');
            products = products.filter(p => p.id != productId);
            renderProducts();
        }

        if (e.target.classList.contains('edit')) {
            const productId = e.target.getAttribute('data-id');
            const productToEdit = products.find(p => p.id == productId);
            if (productToEdit) {
                document.getElementById('product-id').value = productToEdit.id;
                document.getElementById('product-name').value = productToEdit.name;
                document.getElementById('product-price').value = productToEdit.price;
            }
        }
    });
});
