function requestBooking() {
    let name = document.getElementById("name").value;
    let contact = document.getElementById("contact").value;
    let selectClass = document.getElementById("select-class").value;
    let date = document.getElementById("date").value;

    if(name === "" || contact === "") {
        alert("Please fill in your name and email/phone first!");
    } else {
        let message = "Name: " + name + "\nContact: " + contact + "\nClass: " + selectClass + "\nDate: " + date;
        window.location.href = "mailto:zamangangamsomi@gmail.com?subject=Class%20booking&body=" + encodeURIComponent(message);

        document.getElementById("name").value = "";
        document.getElementById("contact").value = "";
        document.getElementById("select-class").value = "";
        document.getElementById("date").value = "";
    }
    
}

let cartCount = 0;

    function addToCart() {
        cartCount = cartCount + 1;
        document.getElementById("cart-count").textContent = cartCount;
    }