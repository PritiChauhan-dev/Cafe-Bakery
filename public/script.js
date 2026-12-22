
// ==========================================
// MOM's Cafe & Bakery - Main JavaScript
// ==========================================


// 1. MENU ITEMS
const menuItems = [
    {
        name: "Chocolate Cake",
        description: "Rich chocolate cake with creamy frosting.",
        category: "Cakes",
        price: 450,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
    },
    {
        name: "Black Forest Cake",
        description: "Delicious chocolate and cherry cake.",
        category: "Cakes",
        price: 550,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
    },
    {
        name: "Pineapple Pastry",
        description: "Fresh pineapple pastry with cream.",
        category: "Pastries",
        price: 100,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800"
    },
    {
        name: "Cold Coffee",
        description: "Refreshing chilled coffee.",
        category: "Drinks",
        price: 150,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800"
    },
    {
        name: "Chocolate Milkshake",
        description: "Thick and creamy chocolate milkshake.",
        category: "Drinks",
        price: 180,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800"
    },
    {
        name: "Butter Cookies",
        description: "Crunchy and freshly baked cookies.",
        category: "Cookies",
        price: 80,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800"
    },
    {
        name: "Choco Chip Cookies",
        description: "Cookies loaded with chocolate chips.",
        category: "Cookies",
        price: 100,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800"
    }
];


// 2. DISPLAY MENU ITEMS
const menuContainer = document.getElementById("menu-container");

function displayMenu(items) {

    menuContainer.innerHTML = "";

    if (items.length === 0) {
        menuContainer.innerHTML =
            '<p class="no-results">No menu items found.</p>';
        return;
    }

    items.forEach(function (item) {

        const card = document.createElement("div");
        card.classList.add("menu-card");

        card.innerHTML = `
            <img
                src="${item.image}"
                alt="${item.name}"
                class="menu-image"
                onerror="this.style.display='none'"
            >

            <h3>${item.name}</h3>

            <p>${item.description}</p>

            <p><strong>Category:</strong> ${item.category}</p>

            <p><strong>Price:</strong> ₹${item.price}</p>
        `;

        menuContainer.appendChild(card);
    });
}


// 3. MENU SEARCH AND FILTER
let selectedCategory = "All";

function filterMenu() {

    const searchInput =
        document.getElementById("menu-search").value.toLowerCase();

    const maxPrice =
        document.getElementById("max-price").value;

    const filteredItems = menuItems.filter(function (item) {

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchInput);

        const matchesPrice =
            maxPrice === "" || item.price <= Number(maxPrice);

        return matchesCategory && matchesSearch && matchesPrice;
    });

    displayMenu(filteredItems);
}


// Search event
document.getElementById("menu-search")
    .addEventListener("input", filterMenu);


// Price filter event
document.getElementById("max-price")
    .addEventListener("input", filterMenu);


// Category filter buttons
const categoryButtons =
    document.querySelectorAll(".category-btn");

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        categoryButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterMenu();
    });
});


// Display all menu items when page loads
displayMenu(menuItems);


// 4. TESTIMONIAL SLIDER
const testimonials = [
    {
        name: "Rahul Sharma",
        message: "Amazing cakes and excellent service!"
    },
    {
        name: "Priya Patel",
        message: "The pastries are fresh and delicious."
    },
    {
        name: "Amit Verma",
        message: "A wonderful place for bakery lovers."
    },
    {
        name: "Neha Singh",
        message: "Loved the coffee and cookies!"
    }
];

let currentTestimonial = 0;

function displayTestimonial() {

    const testimonialName =
        document.getElementById("testimonial-name");

    const testimonialMessage =
        document.getElementById("testimonial-message");

    if (!testimonialName || !testimonialMessage) {
        return;
    }

    testimonialName.textContent =
        testimonials[currentTestimonial].name;

    testimonialMessage.textContent =
        testimonials[currentTestimonial].message;
}

const nextButton =
    document.getElementById("next-testimonial");

const previousButton =
    document.getElementById("prev-testimonial");

if (nextButton) {
    nextButton.addEventListener("click", function () {

        currentTestimonial++;

        if (currentTestimonial >= testimonials.length) {
            currentTestimonial = 0;
        }

        displayTestimonial();
    });
}

if (previousButton) {
    previousButton.addEventListener("click", function () {

        currentTestimonial--;

        if (currentTestimonial < 0) {
            currentTestimonial = testimonials.length - 1;
        }

        displayTestimonial();
    });
}

displayTestimonial();


// 5. INQUIRY FORM VALIDATION AND API SUBMISSION
const inquiryForm =
    document.getElementById("inquiry-form");

if (inquiryForm) {
    const submitButton = document.getElementById("submit-button");
    const buttonText = document.getElementById("button-text");
    const loadingSpinner = document.getElementById("loading-spinner");

    inquiryForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const message =
            document.getElementById("message").value.trim();

        const formMessage =
            document.getElementById("form-message");


        // Check empty fields
        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            message === ""
        ) {

            formMessage.style.color = "red";
            formMessage.textContent = "Please fill in all fields.";

            return;
        }


        // Validate phone number
        const phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(phone)) {

            formMessage.style.color = "red";
            formMessage.textContent =
                "Please enter a valid 10 digit phone number.";

            return;
        }


        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.style.color = "red";
            formMessage.textContent =
                "Please enter a valid email address.";

            return;
        }
        submitButton.disabled = true;
        buttonText.textContent = "Submitting...";
        loadingSpinner.hidden = false;

        // Send inquiry to backend
        try {

            formMessage.style.color = "blue";
            formMessage.textContent = "Submitting your inquiry...";

            const response = await fetch("/api/inquiries", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email,
                    phone: phone,
                    message: message
                })
            });

            const result = await response.json();

            if (response.ok) {

                formMessage.style.color = "green";
                formMessage.textContent = result.message;

                inquiryForm.reset();

            } else {

                formMessage.style.color = "red";
                formMessage.textContent = result.message;
            }

        } catch (error) {
            formMessage.style.color = "red";
            formMessage.textContent = "Unable to submit inquiry. Please try again.";
            console.error("Inquiry Error:", error);
        } finally {
            submitButton.disabled = false;
            buttonText.textContent = "Submit Inquiry";
            loadingSpinner.hidden = true;
        }

    });
}
