var product_container = document.getElementById("product_container");
var search = document.getElementById("searchbox");
var productlist = product_container.querySelectorAll(".product");

search.addEventListener("keyup", function (e) {
    var filter = e.target.value.toUpperCase();
    for (let count = 0; count < productlist.length; count++) {
        var name = productlist[count].querySelector("p").textContent;
        if (name.toUpperCase().indexOf(filter) > -1) {
            productlist[count].style.display = "block"; // show match
        } else {
            productlist[count].style.display = "none"; // hide non-match
        }
    }
});