const input = document.getElementById("input");
const add = document.getElementById("add");
const list = document.getElementById("list");

add.addEventListener("click", function() {
    const li = document.createElement("li");
    li.textContent = input.value;

    const btn = document.createElement("button");
    btn.textContent = "❌";

    btn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(btn);
    list.appendChild(li);

    input.value = "";
});