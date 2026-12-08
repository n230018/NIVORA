// NIVORA landing page — JavaScript for the Web Technologies lab

// 1. Show a greeting based on the current time.
const greeting = document.getElementById("greeting");
const currentHour = new Date().getHours();

if (currentHour < 12) {
  greeting.textContent = "Good morning! Welcome to NIVORA.";
} else if (currentHour < 17) {
  greeting.textContent = "Good afternoon! Welcome to NIVORA.";
} else {
  greeting.textContent = "Good evening! Welcome to NIVORA.";
}

// 2. Insert the current year automatically in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// 3. Show a small welcome alert once when the page loads.
window.addEventListener("load", function () {
  alert("Welcome to NIVORA — Wrapped in Warmth!");
});

// Product data stored as an array of objects.
const products = [
  {
    name: "Winter Sweater",
    category: "Wear",
    price: 899,
    description: "A soft everyday layer for chilly days.",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80",
    alt: "Folded knitted winter sweater"
  },
  {
    name: "Cozy Hoodie",
    category: "Wear",
    price: 1099,
    description: "Relaxed comfort for everyday wear.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
    alt: "Cozy hooded sweatshirt"
  },
  {
    name: "Fleece Blanket",
    category: "Home",
    price: 1299,
    description: "A soft layer for slow, cosy evenings.",
    image: "https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?auto=format&fit=crop&w=700&q=80",
    alt: "Soft neutral blanket"
  },
  {
    name: "Scarf & Gloves",
    category: "Accessories",
    price: 499,
    description: "Simple essentials to keep you snug.",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=700&q=80",
    alt: "Winter scarf and gloves"
  },
  {
    name: "Winter Cap",
    category: "Accessories",
    price: 349,
    description: "A classic knit cap for colder weather.",
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=700&q=80",
    alt: "Knitted winter beanie"
  },
  {
    name: "Woollen Socks",
    category: "Accessories",
    price: 249,
    description: "A little extra warmth for your feet.",
    image: "https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=700&q=80",
    alt: "Warm winter socks"
  }
];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");
let cartTotal = 0;

// 4. Generate product cards using a loop and DOM elements.
function displayProducts(category = "All") {
  productGrid.innerHTML = "";

  const filteredProducts = products.filter(function (product) {
    return category === "All" || product.category === category;
  });

  filteredProducts.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.alt;
    image.loading = "lazy";

    const details = document.createElement("div");
    details.className = "product-details";

    const categoryText = document.createElement("span");
    categoryText.className = "product-category";
    categoryText.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = "₹" + product.price.toLocaleString("en-IN");

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.textContent = "Add to Cart";
    addButton.addEventListener("click", function () {
      cartTotal++;
      cartCount.textContent = "Cart (" + cartTotal + ")";
      cartMessage.textContent = product.name + " added to your demo cart.";
    });

    bottom.append(price, addButton);
    details.append(categoryText, title, description, bottom);
    card.append(image, details);
    productGrid.appendChild(card);
  });
}

displayProducts();

// 5. Category filter buttons.
document.querySelectorAll(".filter-button").forEach(function (button) {
  button.addEventListener("click", function () {
    document.querySelectorAll(".filter-button").forEach(function (item) {
      item.classList.remove("active");
    });
    button.classList.add("active");
    displayProducts(button.dataset.category);
  });
});

// 6. Light/dark theme toggle.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

// 7. Validate the enquiry form.
const enquiryForm = document.getElementById("enquiryForm");
enquiryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("formStatus").textContent = "";

  let isValid = true;

  if (name.length < 3) {
    document.getElementById("nameError").textContent = "Name must contain at least 3 characters.";
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Message must contain at least 10 characters.";
    isValid = false;
  }

  if (isValid) {
    document.getElementById("formStatus").textContent =
      "Thank you, " + name + "! Your demo enquiry has been validated.";
    alert("Thank you for contacting NIVORA, " + name + "!");
    enquiryForm.reset();
  }
});

// 8. Confirm before opening external social links.
document.querySelectorAll(".external-link").forEach(function (link) {
  link.addEventListener("click", function (event) {
    const shouldOpen = confirm("You are leaving the NIVORA demo website. Continue?");
    if (!shouldOpen) {
      event.preventDefault();
    }
  });
});

// 9. Show the Back to Top button only after scrolling 300 pixels.
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
});

backTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 10. Mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
