const url = 'https://dummyjson.com/products'

const lista = document.querySelector('#lista');

async function Products() {
    const resp = await fetch(url);

    if(resp.status === 200){
        const products = await resp.json();
        const produtos = products.products
        .filter(product => product.price <= 20)

        produtos.forEach(product => {
            const { title, price, thumbnail} = product

            lista.innerHTML += '<li><img src="' + thumbnail + '"width="100">' + title + ' - $' + price + '</li>'
        })
        console.log(products.products[0])
    }
}

Products()