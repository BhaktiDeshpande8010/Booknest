function subscribe() {
    const email = document.getElementById("emailInput").value;
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email.match(emailPattern)) {
        alert("Thank you for subscribing!");
        document.getElementById("emailInput").value = "";
    } else {
        alert("Please enter a valid email address.");
    }
}