function sendMessage() {
    const input = document.getElementById("input");
    const messages = document.getElementById("messages");

    if (input.value.trim() !== "") {
        const msg = document.createElement("div");
        msg.textContent = "Você: " + input.value;
        messages.appendChild(msg);

        input.value = "";
        messages.scrollTop = messages.scrollHeight;
    }
}
function sendInstagram() {
    const input = document.getElementById("input");
    
    if (input.value.trim() !== "") {
        let usuario = input.value.replace("@", "");
        window.open("https://instagram.com/brenogt1/" + usuario, "_blank");
        input.value = "";
    }
}