$(document).ready(function () {

    $("form").on("submit", function (event) {

        let name = $("input[name='name']").val().trim();
        let email = $("input[name='email']").val().trim();
        let phone = $("input[name='phone']").val().trim();

        if (name === "" || email === "" || phone === "") {
            alert("Please fill in all required fields.");
            event.preventDefault();
            return;
        }

        if (!/^[0-9]{10,15}$/.test(phone)) {
            alert("Please enter a valid phone number (10-15 digits).");
            event.preventDefault();
            return;
        }

        alert("Form validated successfully! Submitting registration...");
    });

});