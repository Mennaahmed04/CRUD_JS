var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");
var productSearchInput = document.getElementById("productSearch");

var productList = [];

if (localStorage.getItem("productList") != null) {
  productList = JSON.parse(localStorage.getItem("productList"));
  displayProducts();
  console.log(productList);
}

//CREATE PRODUCT FUNCTION
function addProduct() {
  if (
    validateName() &&
    validatePrice() &&
    validateCategory() &&
    validateDescription()
  ) {
    var imgName = productImageInput.files[0]
      ? productImageInput.files[0].name
      : "portfolio-3.jpg";

    var product = {
      name: productNameInput.value,
      price: productPriceInput.value,
      category: productCategoryInput.value,
      description: productDescriptionInput.value,
      image: `images/${imgName}`,
    };
    productList.push(product);

    localStorage.setItem("productList", JSON.stringify(productList));

    displayProducts();
    clearForm();
    console.log(productList);
  }
}
//CLEAR FORM FUNCTION AFTER ADDING A PRODUCT
function clearForm() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "";
  productDescriptionInput.value = "";
  productImageInput.value = "";
}
//DISPLAY PRODUCT FUNCTION TO DISPLAY FUNCTION IN HTML
function displayProducts() {
  var box = "";

  for (var i = 0; i < productList.length; i++) {
    box += `
        <div class="my-card col-md-6 col-lg-4 col-xl-3">
                    <div class="inner shadow-lg rounded-3 overflow-hidden">
                        <img class="w-100" src="${productList[i].image}" alt="${productList[i].name}">
                        <div class="p-2">
                            <span class="badge text-bg-info text-white">Index :${i}  </span>
                            <h5>Product Name :${productList[i].name} </h5>
                            <p>Price :${productList[i].price} </p>
                            <p>Category :${productList[i].category}  </p>
                            <p>Description : ${productList[i].description} </p>
                        </div>
                        <div class="border-top bg-body-tertiary p-2 d-flex justify-content-center gap-2">
                            <button class="btn btn-outline-warning">Update <i
                                    class="fa-solid fa-pen-to-square"></i></button>
                            <button  onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete <i
                                    class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
        `;
  }
  document.getElementById("rowData").innerHTML = box;
}

function deleteProduct(index) {
  productList.splice(index, 1);
  localStorage.setItem("productList", JSON.stringify(productList));
  displayProducts();
}

function searchProducts() {
  var searchValue = productSearchInput.value;

  var box = "";

  for (var i = 0; i < productList.length; i++) {
    if (productList[i].name.toLowerCase().includes(searchValue.toLowerCase())) {
      box += `
        <div class="my-card col-md-6 col-lg-4 col-xl-3">
                    <div class="inner shadow-lg rounded-3 overflow-hidden">
                        <img class="w-100" src="${productList[i].image}" alt="${productList[i].name}">
                        <div class="p-2">
                            <span class="badge text-bg-info text-white">Index :${i}  </span>
                            <h5>Product Name :${productList[i].name} </h5>
                            <p>Price :${productList[i].price} </p>
                            <p>Category :${productList[i].category}  </p>
                            <p>Description : ${productList[i].description} </p>
                        </div>
                        <div class="border-top bg-body-tertiary p-2 d-flex justify-content-center gap-2">
                            <button class="btn btn-outline-warning">Update <i
                                    class="fa-solid fa-pen-to-square"></i></button>
                            <button  onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete <i
                                    class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
        `;
    }
  }
  document.getElementById("rowData").innerHTML = box;
}

function validateName() {
  var regex = /^[A-Z][a-z]{3,20}$/;
  var nameAlertmsg = document.getElementById("name-alertmsg");

  if (regex.test(productNameInput.value)) {
    productNameInput.classList.remove("is-invalid");
    productNameInput.classList.add("is-valid");
    nameAlertmsg.classList.add("d-none");
    return true;
  } else {
    productNameInput.classList.add("is-invalid");
    productNameInput.classList.remove("is-valid");
    nameAlertmsg.classList.remove("d-none");
    return false;
  }
}

function validatePrice() {
  var regex = /^[0-9]+$/;
  var priceAlertmsg = document.getElementById("price-alertmsg");

  if (regex.test(productPriceInput.value)) {
    productPriceInput.classList.remove("is-invalid");
    productPriceInput.classList.add("is-valid");
    priceAlertmsg.classList.add("d-none");
    return true;
  } else {
    productPriceInput.classList.add("is-invalid");
    productPriceInput.classList.remove("is-valid");
    priceAlertmsg.classList.remove("d-none");
    return false;
  }
}

function validateCategory() {
  var regex = /^[A-Z][a-z]{3,20}$/;
  var categoryAlertmsg = document.getElementById("category-alertmsg");

  if (regex.test(productCategoryInput.value)) {
    productCategoryInput.classList.remove("is-invalid");
    productCategoryInput.classList.add("is-valid");
    categoryAlertmsg.classList.add("d-none");
    return true;
  } else {
    productCategoryInput.classList.add("is-invalid");
    productCategoryInput.classList.remove("is-valid");
    categoryAlertmsg.classList.remove("d-none");
    return false;
  }
}

function validateDescription() {
  var regex = /^.{5,200}$/;
  var descriptionAlertmsg = document.getElementById("description-alertmsg");

  if (regex.test(productDescriptionInput.value)) {
    productDescriptionInput.classList.remove("is-invalid");
    productDescriptionInput.classList.add("is-valid");
    descriptionAlertmsg.classList.add("d-none");
    return true;
  } else {
    productDescriptionInput.classList.add("is-invalid");
    productDescriptionInput.classList.remove("is-valid");
    descriptionAlertmsg.classList.remove("d-none");
    return false;
  }
}
