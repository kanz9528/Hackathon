// wait until page loads
document.addEventListener("DOMContentLoaded", () => {

    // ---------- USER DATA (simulate login) ----------
    const userEmail = "student123@erp.com";

    // ---------- GET ELEMENTS ----------
    const emailField = document.getElementById("email");
    const nameField = document.querySelector("input[name='name']");
    const dateField = document.getElementById("date");
    const timeField = document.getElementById("time");

    // ---------- SET EMAIL ----------
    if (emailField) {
        emailField.value = userEmail;
    }

    // ---------- SET NAME FROM EMAIL ----------
    if (nameField) {
        const nameFromEmail = userEmail.split("@")[0];
        nameField.value = nameFromEmail;
    }

    // ---------- SET CURRENT DATE & TIME ----------
    const now = new Date();

    if (dateField) {
        dateField.value = now.toISOString().split("T")[0];
    }

    if (timeField) {
        timeField.value = now.toTimeString().slice(0, 5);
    }

});