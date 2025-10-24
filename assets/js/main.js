// BEM naming

const products = [
    {
        title: "Ben 10 fiqur dəsti",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error a doloremque, explicabo iure quaerat facilis.",
        price: 45.00,
        img: "https://m.media-amazon.com/images/I/717ImBH5+TL.jpg"
    },
    {
        title: "Ben 10 figures",
        description: " ipsum dolor, sit amet consectetur adipisicing elit. Error a doloremque, explicabo iure quaerat facilis.",
        price: 23.40,
        img: "https://m.media-amazon.com/images/I/81VuLKvuZOL._AC_SX466_.jpg"
    },
    {
        title: "Grey matter action",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, nobis.",
        price: 33.25,
        img: "https://m.media-amazon.com/images/I/81p7wuasPVS._AC_CR0%2C0%2C0%2C0_SX410_SY308_.jpg"
    },
    {
        title: "Stickers",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Non!",
        price: 45.50,
        img: "https://m.media-amazon.com/images/I/81LE00KbstL._AC_SY450_.jpg"
    },
    {
        title: "Jaket",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi voluptatem commodi quibusdam minima modi nulla velit.",
        price: 20.00,
        img: "https://m.media-amazon.com/images/I/61v5xQnz4AL._AC_SY445_.jpg"
    },
    {
        title: "Saat ",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing.",
        price: 12.50,
        img: "https://m.media-amazon.com/images/I/61xKc8cy6yL._AC_SX425_.jpg"
    },
    {
        title: "Heartblast fiquru",
        description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit.",
        price: 17.99,
        img: "https://m.media-amazon.com/images/I/71t-k3HN8KL._AC_SY450_.jpg"
    },
    
    {
        title: "Ben10 fiquru",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellat, ipsam.",
        price: 34.00,
        img: "https://m.media-amazon.com/images/I/61oJhf92oAL._AC_SY450_.jpg"
    },
    // {
    //     title: "Qeribe fiqur",
    //     description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum!",
    //     price: 99.99,
    //     img: "https://m.media-amazon.com/images/I/617MSrS7BtL._AC_SY606_.jpg"
    // },

]

const container = document.querySelector('.product-container');
const cartBtn = document.querySelector('.navbar-cart');
const cartPanel = document.getElementById('cartPanel');
const closeBtn = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');

let cart = [];


function loadCartFromCookie() {
    const cartCookie = getCookie("cart");
    if (cartCookie) {
        cart = JSON.parse(cartCookie);
    }
}

function saveCartToCookie() {
    document.cookie = `cart=${JSON.stringify(cart)}; path=/; max-age=${60 * 60 * 24 * 7}`;// san deq saat gun
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}



products.forEach((p, index) => {
    const card = `
    <div class="card m-3" style="width: 15rem;"> 
        <img src="${p.img}" class="card-img-top" alt="${p.title}">
        <div class="card-body absolute-card">
            <h5 class="card-title">${p.title}</h5>
            <p class="card-text">${p.description}</p>
            <div class="add-to-card"> 
                <a href="#" class="btn btn-primary add-btn" data-index="${index}">₼${p.price.toFixed(2)}</a>
                <span class="add-btn" data-index="${index}">Səbətə at</span>
            </div>
        </div>
    </div>
    `;
    container.innerHTML += card;
});

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = e.currentTarget.dataset.index;
        const product = products[idx];

        const existing = cart.find(item => item.product.title === product.title);
        if(existing) {
            existing.qty += 1;
        } else {
            cart.push({ product: product, qty: 1 });
        }

        saveCartToCookie();
        renderCart();
    });
});

cartBtn.addEventListener('click', () => {
    cartPanel.classList.toggle('active');
});
closeBtn.addEventListener('click', () => {
    cartPanel.classList.remove('active');
});

function renderCart() {
    cartItems.innerHTML = '';
    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <li style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                <div style="display:flex; align-items:center;">
                    <img src="${item.product.img}" alt="${item.product.title}" style="width:50px; height:50px; object-fit:cover; margin-right:10px; border-radius:5px;">
                    <span>${item.product.title} - ₼${item.product.price.toFixed(2)} x ${item.qty}</span>
                </div>
                <button class="remove-btn" data-index="${index}" style="background:red; color:white; border:none; padding:4px 8px; border-radius:5px; cursor:pointer;">X</button>
            </li>
        `;
    });

    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.currentTarget.dataset.index;
            cart.splice(idx, 1);

            saveCartToCookie();
            renderCart();
        });
    });
}


loadCartFromCookie();
renderCart();

// console.log(t.split("; cart="));