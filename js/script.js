/* ============================================
   PLANT PARADISE - JAVASCRIPT
============================================ */

// ===============================
// MOBILE NAVIGATION
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector("#navbar");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navbar.classList.toggle("active");

    });

}

// ===============================
// ADD TO CART
// ===============================

let cartCount = 0;

function addToCart(product){

    cartCount++;

    alert(product + " has been added to your cart!");

    const cartIcon = document.querySelector(".fa-shopping-cart");

    if(cartIcon){

        cartIcon.innerHTML = `<sup>${cartCount}</sup>`;

    }

}

// ===============================
// CONTACT FORM
// ===============================

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(e){

    e.preventDefault();

    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value.trim();
    let phone=document.getElementById("phone").value.trim();
    let subject=document.getElementById("subject").value.trim();
    let message=document.getElementById("message").value.trim();

    if(name==""){

        alert("Please enter your name.");
        return;

    }

    if(email==""){

        alert("Please enter your email.");
        return;

    }

    let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){

        alert("Please enter a valid email address.");
        return;

    }

    if(phone.length!=10 || isNaN(phone)){

        alert("Enter a valid 10-digit phone number.");
        return;

    }

    if(subject==""){

        alert("Please enter a subject.");
        return;

    }

    if(message==""){

        alert("Please enter your message.");
        return;

    }

    alert("Thank you! Your message has been sent.");

    form.reset();

});

}

// ===============================
// NEWSLETTER
// ===============================

const newsletter=document.querySelector(".newsletter form");

if(newsletter){

newsletter.addEventListener("submit",function(e){

e.preventDefault();

const email=this.querySelector("input").value;

if(email==""){

alert("Please enter your email.");

}

else{

alert("Thank you for subscribing!");

this.reset();

}

});

}

// ===============================
// SEARCH
// ===============================

const searchInput=document.querySelector(".search-box input");

if(searchInput){

searchInput.addEventListener("keyup",function(){

let filter=this.value.toLowerCase();

let cards=document.querySelectorAll(".product-card");

cards.forEach(card=>{

let title=card.querySelector("h3").innerText.toLowerCase();

if(title.includes(filter)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

}

// ===============================
// BUY NOW BUTTON
// ===============================

const buyButton=document.querySelector(".buy-btn");

if(buyButton){

buyButton.addEventListener("click",()=>{

alert("Redirecting to checkout...");

});

}

// ===============================
// SCROLL TO TOP
// ===============================

window.addEventListener("scroll",()=>{

let header=document.querySelector("header");

if(window.scrollY>50){

header.style.boxShadow="0 5px 20px rgba(0,0,0,.15)";

}

else{

header.style.boxShadow="0 2px 15px rgba(0,0,0,.08)";

}

});

// ===============================
// ACTIVE NAV LINK
// ===============================

const currentPage=location.pathname.split("/").pop();

const links=document.querySelectorAll("nav ul li a");

links.forEach(link=>{

if(link.getAttribute("href")==currentPage){

link.classList.add("active");

}

});

// ===============================
// IMAGE HOVER EFFECT
// ===============================

const images=document.querySelectorAll(".product-card img");

images.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.05)";
img.style.transition=".4s";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});

// ===============================
// LOADING MESSAGE
// ===============================

window.onload=function(){

console.log("Plant Paradise Loaded Successfully!");

// Initialize modal logic on load
initProductModal();

};

// ===============================
// PRODUCT MODAL
// ===============================

const productDetailsData = {
    "Snake Plant": {
        description: "The Snake Plant is one of the easiest indoor plants to grow. It improves indoor air quality, requires very little water, and thrives in both sunlight and shade.",
        benefits: ["Air Purifier", "Low Maintenance", "Pet Friendly*", "Ideal for Homes & Offices"]
    },
    "Peace Lily": {
        description: "The Peace Lily is a popular indoor houseplant that features elegant white flowers. It is excellent at cleaning the air of the room it is in.",
        benefits: ["Beautiful Blooms", "Excellent Air Purifier", "Thrives in Low Light", "Increases Humidity"]
    },
    "Aloe Vera": {
        description: "Aloe Vera is a succulent plant species known for its medicinal properties. It is widely used in cosmetics, skin lotions, and as a natural remedy for burns.",
        benefits: ["Medicinal Properties", "Soothes Skin & Burns", "Extremely Low Maintenance", "Needs Very Little Water"]
    },
    "Money Plant": {
        description: "The Money Plant is a classic indoor climber. According to Feng Shui, it brings wealth, health, prosperity and happiness to the house.",
        benefits: ["Brings Good Luck", "Air Purifying", "Easy to Propagate", "Fast Growing"]
    },
    "Spider Plant": {
        description: "The Spider Plant is considered one of the most adaptable of houseplants and the easiest to grow. It can grow in a wide range of conditions and suffers from few problems.",
        benefits: ["Highly Adaptable", "Safe for Pets", "Removes Toxins", "Produces 'Babies' easily"]
    },
    "ZZ Plant": {
        description: "The ZZ Plant is characterized by its shiny, wide, oval-shaped leaves that shoot upward. It is notorious for being almost impossible to kill.",
        benefits: ["Tolerates Neglect", "Low Light Friendly", "Drought Tolerant", "Shiny Decorative Leaves"]
    },
    "Areca Palm": {
        description: "The Areca Palm is a beautiful, feathery indoor palm that adds a tropical feel to any room. It is also an excellent humidifier.",
        benefits: ["Tropical Aesthetic", "Natural Humidifier", "Non-Toxic to Pets", "Filters Formaldehyde"]
    },
    "Rubber Plant": {
        description: "The Rubber Plant features large, tough, glossy leaves. It can grow quite large and makes a striking statement in any room.",
        benefits: ["Striking Appearance", "Improves Indoor Air", "Easy to Care For", "Long Lifespan"]
    }
};

function initProductModal() {
    // Create modal HTML if it doesn't exist
    if (!document.getElementById("productModal")) {
        const modalHtml = `
            <div class="modal-overlay" id="productModal">
                <div class="modal-content">
                    <span class="close-modal">&times;</span>
                    <div class="modal-image">
                        <img id="modalImg" src="" alt="Product Image">
                    </div>
                    <div class="modal-info">
                        <h2 id="modalTitle">Product Name</h2>
                        <div class="price" id="modalPrice">₹0</div>
                        <p id="modalDesc">Description goes here.</p>
                        <h4>Benefits</h4>
                        <ul id="modalBenefits">
                        </ul>
                        <div class="modal-actions">
                            <button class="modal-add-to-cart" id="modalAddToCart">Add to Cart</button>
                            <button class="modal-buy-now" id="modalBuyNow">Buy Now</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML("beforeend", modalHtml);

        const modal = document.getElementById("productModal");
        const closeBtn = document.querySelector(".close-modal");

        closeBtn.addEventListener("click", () => {
            modal.classList.remove("active");
        });

        // Close on outside click
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("active");
            }
        });

        // Modal Buy Now button
        document.getElementById("modalBuyNow").addEventListener("click", () => {
            alert("Redirecting to checkout...");
        });
    }

    // Attach click events to all product cards
    const productCards = document.querySelectorAll(".product-card");
    productCards.forEach(card => {
        card.style.cursor = "pointer"; // Make the whole card look clickable
        card.addEventListener("click", (e) => {
            // Don't open modal if they clicked the add to cart button directly
            if (e.target.tagName.toLowerCase() === 'button') {
                return;
            }

            const title = card.querySelector("h3").innerText;
            // Get price from h4 or p
            let priceElement = card.querySelector(".price") || card.querySelector("h4") || card.querySelectorAll("p")[card.querySelectorAll("p").length - 1];
            let priceText = "₹0";
            if (priceElement && priceElement.innerText.includes("₹")) {
                priceText = priceElement.innerText;
            } else {
                const allElements = card.querySelectorAll("p, h4");
                allElements.forEach(el => {
                    if (el.innerText.includes("₹")) priceText = el.innerText;
                });
            }
            
            const imgSrc = card.querySelector("img").src;

            openProductModal(title, priceText, imgSrc);
        });
    });
}

function openProductModal(title, price, imgSrc) {
    const modal = document.getElementById("productModal");
    if (!modal) return;

    const data = productDetailsData[title] || {
        description: "A beautiful plant for your home.",
        benefits: ["Air Purifying", "Easy Care"]
    };

    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalPrice").innerText = price;
    document.getElementById("modalImg").src = imgSrc;
    document.getElementById("modalDesc").innerText = data.description;
    
    const benefitsList = document.getElementById("modalBenefits");
    benefitsList.innerHTML = "";
    data.benefits.forEach(benefit => {
        const li = document.createElement("li");
        li.innerText = "✔ " + benefit;
        benefitsList.appendChild(li);
    });

    // Update Add to Cart button logic
    const addBtn = document.getElementById("modalAddToCart");
    // Remove old event listeners by cloning
    const newAddBtn = addBtn.cloneNode(true);
    addBtn.parentNode.replaceChild(newAddBtn, addBtn);
    
    newAddBtn.addEventListener("click", () => {
        addToCart(title);
    });

    modal.classList.add("active");
}