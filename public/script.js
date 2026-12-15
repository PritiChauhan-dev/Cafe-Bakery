
// Today's Fresh Bakes
const specials = [
    {
        name: "Chocolate Cake",
        description: "Rich and delicious chocolate cake.",
        price: 450
    },
    {
        name: "Butter Croissant",
        description: "Freshly baked, crispy and buttery.",
        price: 120
    },
    {
        name: "Blueberry Muffin",
        description: "Soft muffin filled with blueberries.",
        price: 100
    },
    {
        name: "Red Velvet Cupcake",
        description: "Delicious cupcake with cream frosting.",
        price: 150
    }
];

// Get the specials container
const specialsContainer = document.getElementById("specials-container");

// Display bakery cards
specials.forEach(function(item) {
    const card = document.createElement("div");

    card.classList.add("bake-card");

    card.innerHTML = `
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p><strong>Price: ₹${item.price}</strong></p>
    `;

    specialsContainer.appendChild(card);
});
// Customer Testimonials
const testimonials = [
    {
        name: "Rahul Sharma",
        review: "Amazing cakes and excellent service. I loved the chocolate cake!"
    },
    {
        name: "Priya Patel",
        review: "The pastries are always fresh and delicious. Highly recommended!"
    },
    {
        name: "Amit Verma",
        review: "A wonderful cafe with tasty food and a lovely atmosphere."
    },
    {
        name: "Neha Singh",
        review: "Their cupcakes are my favourite. I will definitely visit again!"
    }
];

// Menu Items
const menuItems = [
    {
        name: "Chocolate Cake",
        description: "Rich chocolate cake with creamy frosting.",
        category: "Cakes",
        price: 450
    },
    {
        name: "Black Forest Cake",
        description: "Delicious chocolate and cherry cake.",
        category: "Cakes",
        price: 550
    },
    {
        name: "Chocolate Pastry",
        description: "Soft pastry filled with chocolate cream.",
        category: "Pastries",
        price: 120
    },
    {
        name: "Pineapple Pastry",
        description: "Fresh pineapple pastry with cream.",
        category: "Pastries",
        price: 100
    },
    {
        name: "Cold Coffee",
        description: "Refreshing chilled coffee.",
        category: "Drinks",
        price: 150
    },
    {
        name: "Chocolate Milkshake",
        description: "Thick and creamy chocolate milkshake.",
        category: "Drinks",
        price: 180
    },
    {
        name: "Butter Cookies",
        description: "Crunchy and freshly baked cookies.",
        category: "Cookies",
        price: 80
    },
    {
        name: "Choco Chip Cookies",
        description: "Cookies loaded with chocolate chips.",
        category: "Cookies",
        price: 100
    }
];

// Get HTML elements
const menuContainer = document.getElementById("menu-container");
const searchInput = document.getElementById("menu-search");
const maxPriceInput = document.getElementById("max-price");
const categoryButtons = document.querySelectorAll(".category-btn");

// Selected category
let selectedCategory = "All";

// Display menu items
function displayMenu(items) {
    menuContainer.innerHTML = "";

    if (items.length === 0) {
        menuContainer.innerHTML =
            '<p class="no-results">No menu items found.</p>';
        return;
    }

    items.forEach(function(item) {
        const card = document.createElement("div");

        card.classList.add("menu-card");

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <p>Category: ${item.category}</p>
            <p><strong>Price: ₹${item.price}</strong></p>
        `;

        menuContainer.appendChild(card);
    });
}

// Filter menu items
function filterMenu() {
    const searchText = searchInput.value.toLowerCase();
    const maxPrice = maxPriceInput.value;

    const filteredItems = menuItems.filter(function(item) {
        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchText);

        const matchesPrice =
            maxPrice === "" || item.price <= Number(maxPrice);

        return matchesCategory && matchesSearch && matchesPrice;
    });

    displayMenu(filteredItems);
}

// Category button clicks
categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedCategory = button.dataset.category;

        categoryButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterMenu();
    });
});

// Search input
searchInput.addEventListener("input", filterMenu);

// Maximum price input
maxPriceInput.addEventListener("input", filterMenu);

// Display all menu items initially
displayMenu(menuItems);

// Current testimonial number
let currentTestimonial = 0;

// Get HTML elements
const customerName = document.getElementById("customer-name");
const customerReview = document.getElementById("customer-review");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");

// Display testimonial
function showTestimonial() {
    customerName.textContent = testimonials[currentTestimonial].name;
    customerReview.textContent = testimonials[currentTestimonial].review;
}

// Next button
nextButton.addEventListener("click", function() {
    currentTestimonial++;

    if (currentTestimonial >= testimonials.length) {
        currentTestimonial = 0;
    }

    showTestimonial();
});

// Previous button
prevButton.addEventListener("click", function() {
    currentTestimonial--;

    if (currentTestimonial < 0) {
        currentTestimonial = testimonials.length - 1;
    }

    showTestimonial();
});

// Show first testimonial when page loads
showTestimonial();