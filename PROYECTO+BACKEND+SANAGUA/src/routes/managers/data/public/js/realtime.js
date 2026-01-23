const socket = io();

const form = document.getElementById("form");
const list = document.getElementById("products");

form.addEventListener("submit", e => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const price = document.getElementById("price").value;

    socket.emit("newProduct", { title, price });

    list.innerHTML += `<li>${title} - $${price}</li>`;
});
