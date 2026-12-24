
// SIGNUP FUNCTIONALITY

let signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let fullname = document.getElementById("fullname").value.trim();
        let email = document.getElementById("email").value.trim().toLowerCase();
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        let message = document.getElementById("signupMessage");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        if (password.length < 6) {
            message.textContent = "Password must be at least 6 characters.";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        let existingUser = users.find(function(user) {
            return user.email === email;
        });

        if (existingUser) {
            message.textContent = "Email already registered.";
            return;
        }

        let newUser = {
            fullname: fullname,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");

        window.location.href = "login.html";

    });

}


// LOGIN FUNCTIONALITY

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("email").value.trim().toLowerCase();
        let password = document.getElementById("password").value;

        let message = document.getElementById("loginMessage");

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let loggedInUser = users.find(function(user) {
            return user.email === email && user.password === password;
        });

        if (loggedInUser) {

            localStorage.setItem("currentUser", JSON.stringify(loggedInUser));

            alert("Login successful!");

            window.location.href = "index.html";

        } else {

            message.textContent = "Invalid email or password.";

        }

    });

}
// PAGE PROTECTION

let currentUser = localStorage.getItem("currentUser");

if (window.location.pathname.includes("index.html")) {

    if (!currentUser) {
        window.location.href = "login.html";
    }

}
let logoutBtn = document.getElementById("logoutBtn");
 if (logoutBtn)
    logoutBtn.addEventListener("click", function() {
localStorage.removeItem("currentUser");

window.location.href = "login.html";
});

let products = [
    {
    id: 1,
    name: "Wireless Headphones",
    category: "Headphones",
    brand: "Sony",
    price: 45000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
    id: 2,
    name: "Premium Smartphone",
    category: "Smartphones",
    brand: "Samsung",
    price: 350000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
    id: 3,
    name: "Modern Laptop",
    category: "Laptops",
    brand: "HP",
    price: 850000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
    id: 4,
    name: "Classic Smartwatch",
    category: "Smartwatches",
    brand: "Apple",
    price: 75000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
   },
   {
    id: 5,
    name: "iPhone 12",
    category: "Smartphones",
    brand: "Apple",
    price: 350000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Ui6N7YfKdkNaI6OiC1J1oUJiPDF8fQ0AedVzPVNAng&s=10"
},
{
    id: 6,
    name: "iPhone 13",
    category: "Smartphones",
    brand: "Apple",
    price: 450000,
    image: "https://www.apple.com/newsroom/images/product/iphone/geo/Apple_iphone13_colors_geo_09142021_big.jpg.large_2x.jpg"
},
{
    id: 7,
    name: "iPhone 14",
    category: "Smartphones",
    brand: "Apple",
    price: 550000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrPrddvV-h5WF0gOkYpNaIj6Kjo8iPgxLAtyHdFdR-UQ&s=10"
},
{
    id: 8,
    name: "iPhone 15",
    category: "Smartphones",
    brand: "Apple",
    price: 700000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQikcU4PksGvOvswPWHvKYuPkyAbBzxXg2598ueck6Dgw&s=10"
},
{
    id: 9,
    name: "iPhone 16",
    category: "Smartphones",
    brand: "Apple",
    price: 850000,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
},
{
    id: 10,
    name: "Samsung Galaxy S23",
    category: "Smartphones",
    brand: "Samsung",
    price: 650000,
    image: "https://api.samsungmobilepress.com/api/v1/file/2564BC1794572CD626CE26E5DDA1E0D76A8870D7C5A95DF6D9764C574F1F118B976C17C3441F9082E252D8F42F5B57DA42BFDD4A1003483E3270CCA6F33B6FA92A62B5647FAE9249DEF2D5F5945D0BC9905CD098BBEE716D1170C0EAC3FA2D9D10C2B825AEC2B8065333E9A7AE380D3EB1445098FB06B47884147736CB6E334E"
},
{
    id: 11,
    name: "Samsung Galaxy S24",
    category: "Smartphones",
    brand: "Samsung",
    price: 800000,
    image: "https://api.samsungmobilepress.com/api/v1/file/22C389B1BC85985D0057BACA1FDB03BF607C7AC2D0F2FC60F0946E39C684A8A0A360B6FE61BD3253DB6D839878C29CDF6BDC25E8570147DD5BFFF842650EDA63BBCC1D80D1170055BA8C1A3206379C9C156EF6EA715BB71745C5605B01D895E74667E13BB7A22FA202AF3E66C0D4602F6B48B4CE8BACE7322A653E4E4E791412"
},
{
    id: 12,
    name: "Samsung Galaxy S25",
    category: "Smartphones",
    brand: "Samsung",
    price: 1000000,
    image: "https://api.samsungmobilepress.com/api/v1/file/7C9F7E22A1B734A51C90DF916818E4A1E872BEB8B59186A545E2FF920FD67973FF2D1A4575EB8B3577FC217687684A523571EBCFA56653D775AF62445F87FF135DB7B108A02781383303CD1532BE0318F5A5370F3B6C0288CECAC8FD1838DC371E97F0045B1715DC188BD5CF52C6A3E11AE47188F06D40C1C1B6D20AA737CA2FEADF67C8C263FAF5CEB403B4BA1E5DEE"
},
{
    id: 13,
    name: "Samsung Galaxy A55",
    category: "Smartphones",
    brand: "Samsung",
    price: 450000,
    image: "https://api.samsungmobilepress.com/api/v1/file/FBE41F600B7917C199C01E3D15C17AFB3F1FD1C32B128A7A5EA9F2899425A7083AD1FBD7973313C9381AC2B68AEF04CB0898EBFEFA9E3B0E2ACC07FFD66B49CC05E613A5C397A05D30A0437BF30C314AE486D6C6C58B7F543331E18A09F97BA2D6E7B60474D759A8FB2711094C6D38714969BE4822A2642309065E24FB31E338"
},
{
    id: 14,
    name: "Samsung Galaxy A56",
    category: "Smartphones",
    brand: "Samsung",
    price: 550000,
    image: "https://api.samsungmobilepress.com/api/v1/file/40C8A8320E66A4CAC1D4C645A46F70A08A6D3C1507FC8C4E8B5824624F49D488520B61EDFFEB06BFCA15F1EBBCAE7E12A54C4F5DEA14FB8E988573124D9F9D5CE6FEA7132429C5C5BA97F28D0AD1D02ACF46167294946C7BFF3383555E03789FB445E76A0C97032FAB04199698385B4326A14D6D82F1172D6DE91F72028D4AFC6022AF43EBD8CBAC88561FE5A8DEC663"
}
];
let addButtons = document.getElementsByClassName("add-btn");

console.log(addButtons);
let cart = JSON.parse(localStorage.getItem("cart")) || [];
localStorage.setItem("cart", JSON.stringify(cart));
for (let i = 0; i < addButtons.length; i++) {
    let product = products[i];

    addButtons[i].addEventListener("click", function() {

        let existingProduct = cart.find(function(item) {
            return item.id === product.id;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
});
        
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        console.log("Cart saved:", localStorage.getItem("cart"));
        console.log(cart);
    });
}// CART PAGE FUNCTIONALITY

let cartContainer = document.getElementById("cartContainer");

if (cartContainer) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartTotal = document.getElementById("cartTotal");

    // DISPLAY CART PRODUCTS

    if (cart.length === 0) {

        cartContainer.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        let total = 0;

        cartContainer.innerHTML = "";

        for (let i = 0; i < cart.length; i++) {

            let product = cart[i];

            let subtotal = product.price * product.quantity;

            total += subtotal;

            cartContainer.innerHTML += `
                <div class="cart-item">

                    <img src="${product.image}" alt="${product.name}">

                    <div class="cart-item-details">

                        <h3>${product.name}</h3>

                        <p>Price: ₦${product.price.toLocaleString()}</p>

                        <p>Quantity: ${product.quantity}</p>

                        <p>Subtotal: ₦${subtotal.toLocaleString()}</p>

                        <button class="remove-btn" data-id="${product.id}">
                            Remove
                        </button>

                    </div>

                </div>
            `;

        }

        cartTotal.textContent = "₦" + total.toLocaleString();

        // REMOVE PRODUCTS FROM CART

        let removeButtons = document.getElementsByClassName("remove-btn");

        for (let i = 0; i < removeButtons.length; i++) {

            removeButtons[i].addEventListener("click", function() {

                let productId = Number(this.getAttribute("data-id"));

                for (let j = 0; j < cart.length; j++) {

                    if (cart[j].id === productId) {

                        cart.splice(j, 1);

                        break;

                    }

                }

                localStorage.setItem("cart", JSON.stringify(cart));

                location.reload();

            });

        }

    }

    // ORDER CONFIRMATION POPUP

    let checkoutBtn = document.getElementById("checkoutBtn");

    let orderPopup = document.getElementById("orderPopup");

    let closePopupBtn = document.getElementById("closePopupBtn");

    checkoutBtn.addEventListener("click", function() {

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }

        orderPopup.style.display = "flex";

    });

    closePopupBtn.addEventListener("click", function() {

    window.location.href = "index.html";

});
}

  
//product.js
let categories = [
    "Smartphones",
    "Laptops",
    "Headphones",
    "Smartwatches",
    "Gaming",
    "Accessories"
];
let categoryContainer = document.getElementById("categoryContainer");
let brandContainer = document.getElementById("brandContainer");

if (categoryContainer && brandContainer) {

    for (let i = 0; i < categories.length; i++) {

        categoryContainer.innerHTML += `
            <button class="category-btn">${categories[i]}</button>
        `;

    }

    let categoryButtons = document.getElementsByClassName("category-btn");

    for (let i = 0; i < categoryButtons.length; i++) {

        categoryButtons[i].addEventListener("click", function() {

            let selectedCategory = categories[i];

            brandContainer.innerHTML = "";

            for (let j = 0; j < brands[selectedCategory].length; j++) {

               brandContainer.innerHTML += `
    <button class="brand-btn">${brands[selectedCategory][j]}</button>
`;
            }
        let brandButtons = document.getElementsByClassName("brand-btn");
        for (let k = 0; k < brandButtons.length; k++) {

    brandButtons[k].addEventListener("click", function() {

        let selectedBrand = brands[selectedCategory][k];

        let productContainer = document.getElementById("productContainer");

        productContainer.innerHTML = "";
        for (let m = 0; m < products.length; m++) {

    if (products[m].brand === selectedBrand) {

       productContainer.innerHTML += `
    <div class="product-card">
        <img src="${products[m].image}" alt="${products[m].name}">
        <h3>${products[m].name}</h3>
        <p>₦${products[m].price.toLocaleString()}</p>
    </div>
`;

    }

   }

    });

}
        });

    }

}


let brands = {
    Smartphones: ["Apple", "Samsung", "Google Pixel", "Xiaomi", "Tecno", "Infinix"],
    Laptops: ["Apple", "HP", "Dell", "Lenovo", "ASUS", "Acer"],
    Headphones: ["Sony", "JBL", "Bose", "Beats", "Anker"],
    Smartwatches: ["Apple", "Samsung", "Garmin", "Huawei", "Amazfit"],
    Gaming: ["PlayStation", "Xbox", "Nintendo"],
    Accessories: ["Anker", "Logitech", "Apple", "Samsung"]
};
// SEARCH FUNCTIONALITY

let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");

if (searchBtn && searchInput) {

    searchBtn.addEventListener("click", function() {

        let searchTerm = searchInput.value.trim().toLowerCase();

        if (searchTerm === "") {
            alert("Please enter a product to search.");
            return;
        }

        localStorage.setItem("searchTerm", searchTerm);

        window.location.href = "product.html";

    });

}


// DISPLAY SEARCH RESULTS

let catalogueContainer = document.getElementById("productContainer");

if (catalogueContainer) {

    let savedSearch = localStorage.getItem("searchTerm");

    if (savedSearch) {

        catalogueContainer.innerHTML = "";

        let foundProducts = 0;

        for (let i = 0; i < products.length; i++) {

            let productName = products[i].name.toLowerCase();
            let productBrand = products[i].brand.toLowerCase();
            let productCategory = products[i].category.toLowerCase();

            if (
                productName.includes(savedSearch) ||
                productBrand.includes(savedSearch) ||
                productCategory.includes(savedSearch)
            ) {

                foundProducts++;

                catalogueContainer.innerHTML += `
    <div class="product-card search-product-card">
        <img src="${products[i].image}" alt="${products[i].name}">
        <h3>${products[i].name}</h3>
        <p>₦${products[i].price.toLocaleString()}</p>
        <button class="search-add-btn" data-id="${products[i].id}">
            Add to Cart
        </button>
    </div>
`;

            }

        }

        if (foundProducts === 0) {
            catalogueContainer.innerHTML = "<p>No products found.</p>";
        }

        localStorage.removeItem("searchTerm");
                let searchAddButtons = document.getElementsByClassName("search-add-btn");

        for (let j = 0; j < searchAddButtons.length; j++) {

            searchAddButtons[j].addEventListener("click", function() {

                let productId = Number(this.getAttribute("data-id"));

                let selectedProduct = products.find(function(item) {
                    return item.id === productId;
                });

                let existingProduct = cart.find(function(item) {
                    return item.id === selectedProduct.id;
                });

                if (existingProduct) {
                    existingProduct.quantity++;
                } else {
                    cart.push({
                        id: selectedProduct.id,
                        name: selectedProduct.name,
                        price: selectedProduct.price,
                        image: selectedProduct.image,
                        quantity: 1
                    });
                }

                localStorage.setItem("cart", JSON.stringify(cart));
                let totalItems = 0;

for (let i = 0; i < cart.length; i++) {
    totalItems += cart[i].quantity;
}

if (cartCount) {
    cartCount.textContent = totalItems;
}

                alert("Product added to cart!");

            });

        }

    }

}
// CART COUNTER

let cartCount = document.getElementById("cartCount");

if (cartCount) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    for (let i = 0; i < cart.length; i++) {

        totalItems += cart[i].quantity;

    }

    cartCount.textContent = totalItems;

}