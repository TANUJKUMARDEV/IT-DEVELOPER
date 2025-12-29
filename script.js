const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const list = document.getElementById("expense-list");
const totalEl = document.getElementById("total");

let total = 0;

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = titleInput.value;
    const amount = Number(amountInput.value);

    const li = document.createElement("li");
    li.innerHTML = `${title} - ₹${amount} 
    <button onclick="removeExpense(this, ${amount})">X</button>`;

    list.appendChild(li);

    total += amount;
    totalEl.innerText = total;

    titleInput.value = "";
    amountInput.value = "";
});

function removeExpense(button, amount) {
    button.parentElement.remove();
    total -= amount;
    totalEl.innerText = total;
}