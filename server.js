console.log("MY SERVER FILE IS RUNNING");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let expenses = [];

// Add Expense
app.post("/expenses", (req, res) => {

    const expense = {
        id: Date.now(),
        amount: Number(req.body.amount),
        category: req.body.category,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
    };

    expenses.push(expense);

    res.json({
        message: "Expense Added"
    });
});

// Get All Expenses
app.get("/expenses", (req, res) => {
    res.json(expenses);
});

// Delete Expense
app.delete("/expenses/:id", (req, res) => {

    const id = Number(req.params.id);

    expenses = expenses.filter(
        item => item.id !== id
    );

    res.json({
        message: "Expense Deleted"
    });
});

// Total Spending
app.get("/total", (req, res) => {

    let total = expenses.reduce(
        (sum, item) => sum + Number(item.amount),
        0
    );

    res.json({
        total: total
    });

});

// Category Summary
app.get("/category-summary", (req, res) => {

    let summary = {};

    expenses.forEach(item => {

        if (summary[item.category]) {
            summary[item.category] += item.amount;
        } else {
            summary[item.category] = item.amount;
        }

    });

    res.json(summary);
});

app.listen(5000, () => {
    console.log("Server Running On Port 5001");
});
