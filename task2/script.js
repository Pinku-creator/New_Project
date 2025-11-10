let products = [];
let allCategories = [];
let selectedCategory = null;
let filteredProducts = [];
let discountPercentage = Math.floor(Math.random() * 21) + 10;

fetch("https://dummyjson.com/products?limit=15")
  .then((response) => response.json())
  .then((data) => {
    products = data.products;
    filteredProducts = products;
    displayProducts(filteredProducts);
  });

fetch("https://dummyjson.com/products/categories")
  .then((response) => response.json())
  .then((categories) => {
    allCategories = categories;
    console.log(categories);

    createCategoryRadioButtons(allCategories);
  })
  .catch((error) => console.error("Error fetching categories:", error));

document.getElementById("search-btn").addEventListener("click", searchProducts);
document.getElementById("clear-btn").addEventListener("click", clearSearch);

function displayProducts(products) {
  const productContainer = document.getElementById("product-container");
  productContainer.innerHTML = "";
  if (products.length === 0) {
    productContainer.innerHTML = "<p>No products found</p>";
  } else {
    products.forEach((product, index) => {
      console.log(product);
      let discountPrice = (
        product.price -
        (product.price * product.discountPercentage) / 100
      ).toFixed(2);
      let productCard = `
<div class="product-card">
    <img src="${
      product.thumbnail
    }" style="width: 200px; height: 150px; object-fit: fill; display: block; margin: auto;">
    <div style="display: flex; justify-content: space-around; margin-top: 10px;">
        ${
          product.images
            ? product.images
                .map(
                  (image) =>
                    `<img src="${image}" style="width: 50px; height: 50px; object-fit: contain;">`
                )
                .join("")
            : ""
        }
    </div>
    <h3>${product.title}</h3>
    <p>
      <strike style="color:#727171;">Rs. ${discountPrice}</strike><br>
      Rs. ${product.price}
    </p>
    <p style="background-color: red;margin-top:0; color: white;
     display: inline-block; padding: 6px 12px; border-radius: 8px;">
     save ${product.discountPercentage}%
    </p>

    <div class="star-rating">
      ${"★"
        .repeat(Math.floor(product.rating))
        .replace(/★/g, '<span class="filled">★</span>')}
      ${"★".repeat(5 - Math.floor(product.rating))}
    </div>
    <button onclick="showDescription(${index})" style="width: 100%; padding: 5px; margin-top: 5px; background-color: white; border: 1px solid #ccc; border-radius:7px;">Show Description</button>
    <div id="description-${index}" class="description" style="display: none;">
        ${product.description}
        <button onclick="hideDescription(${index})">Less Description</button>
    </div>
    <button style="width: 100%; padding: 10px; background-color: navy; color: white; border: none;border-radius:7px; margin-top: 5px;">Add to cart</button>
</div>`;
      productContainer.innerHTML += productCard;
    });
  }
}

function showDescription(index) {
  document.getElementById(`description-${index}`).style.display = "block";
}

function hideDescription(index) {
  document.getElementById(`description-${index}`).style.display = "none";
}

function sortProducts(type) {
  if (type === "lowToHigh") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (type === "highToLow") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (type === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }
  displayProducts(filteredProducts);
}

function searchProducts() {
  const query = document.getElementById("search-input").value;
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );
  displayProducts(filteredProducts);
}

function clearSearch() {
  document.getElementById("search-input").value = "";
  displayProducts(products);
}

function createCategoryRadioButtons(categories) {
  const container = document.getElementById("category-radio-buttons");
  categories.forEach((category) => {
    const radioButton = `
          <div>
            <input type="radio" name="category" value="${
              category.slug || category
            }" 
                   id="${category.slug || category}" 
                   onclick="filterByCategory('${category.slug || category}')">
            <label for="${category.slug || category}">${
      category.name || category
    }</label>
          </div>`;
    container.innerHTML += radioButton;
  });
}

function filterByCategory(category) {
  selectedCategory = category;
  fetch(`https://dummyjson.com/products/category/${category}`)
    .then((response) => response.json())
    .then((data) => {
      products = data.products;
      displayProducts(products);
    });
}

function clearCategories() {
  selectedCategory = null;
  document.getElementById("search-input").value = "";
  fetch("https://dummyjson.com/products?limit=15")
    .then((response) => response.json())
    .then((data) => {
      products = data.products;
      displayProducts(products);
    });
}
