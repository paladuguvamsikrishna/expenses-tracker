async function addExpense() {

    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;

    if (!amount || amount <= 0) {
        alert("Enter Valid Amount");
        return;
    }

    if (category.trim() === "") {
        alert("Enter Category");
        return;
    }

    await fetch("http://localhost:5000/expenses", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            amount: amount,
            category: category
        })

    });

    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";

    loadExpenses();
    loadTotal();
    loadCategory();
}

// Load Expense History
async function loadExpenses() {

    let response = await fetch(
        "http://localhost:5000/expenses"
    );

    let expenses = await response.json();

    let list = document.getElementById("expenseList");

    list.innerHTML = "";

    document.getElementById("count").innerHTML =
        expenses.length;

    expenses.forEach(item => {

        let li = document.createElement("li");

        li.innerHTML = `
        
        💵 Amount : ₹${item.amount}<br>
        📂 Category : ${item.category}<br>
        📅 Date : ${item.date}<br>
        ⏰ Time : ${item.time}<br><br>

        <button onclick="deleteExpense(${item.id})">
        Delete
        </button>

        `;

        list.appendChild(li);

    });

}

// Delete Expense
async function deleteExpense(id) {

    await fetch(
        `http://localhost:5000/expenses/${id}`,
        {
            method: "DELETE"
        }
    );

    loadExpenses();
    loadTotal();
    loadCategory();
}

// Total Spending
async function loadTotal() {

    let response = await fetch(
        "http://localhost:5000/total"
    );

    let data = await response.json();

    document.getElementById("total").innerHTML =
        data.total;
}

// Category Summary
async function loadCategory() {

    let response = await fetch(
        "http://localhost:5000/category-summary"
    );

    let data = await response.json();

    let box =
        document.getElementById("categoryList");

    box.innerHTML = "";

    for (let category in data) {

        box.innerHTML += `

        <div class="summary-item">

            📂 ${category}
            <span>
                ₹${data[category]}
            </span>

        </div>

        `;
    }
}

window.onload = function () {

    loadExpenses();
    loadTotal();
    loadCategory();

};