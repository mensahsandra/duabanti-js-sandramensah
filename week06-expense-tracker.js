// Tracking my spending in Ghana cedis.

const budget = 200;

// Array of objects: each object holds one purchase.
// Each purchase has a category, description, amount and date.
const expenses = [
  {
    category: "Food",
    description: "Waakye",
    amount: 30,
    date: "2026-11-14",
  },
  {
    category: "Transport",
    description: "Asokwa to Kumasi (estimated)",
    amount: 40,
    date: "2026-11-14",
  },
  {
    category: "Clothes",
    description: "Jeans and T-shirt",
    amount: 100,
    date: "2026-11-14",
  },
  {category: "Food",
  description: "Water",
  amount: 5,
  date: "2026-11-14",
  },
];

// Function to copy the list, add a new expense and return the new array list.
function addExpense(expenses, expense) {
  const updated = expenses.slice();
  updated.push(expense);
  return updated;
}

// Function to calculate total expenses: Add all amounts, starting from zero, also, expense.amount reads the amount in each array object.
function calculateTotal(expenses) {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}

// Find and return the most expensive expense, or undefined if the list is empty.
function getMostExpensive(expenses) {
  if (expenses.length === 0) {
    return undefined;
  }

  // Start with the first expense's amount.
  let highestAmount = expenses[0].amount;

  for (const expense of expenses) {
    if (expense.amount > highestAmount) {
      highestAmount = expense.amount;
    }
  }

  // Return the object whose amount matches highestAmount.
  return expenses.find((expense) => {
    return expense.amount === highestAmount;
  });
}

// Read the details of each expense and return output using vertical bars to separate the text, formattting the amount to two decimal places.
function formatExpense(expense) {
  return `${expense.date} | ${expense.category} | ${expense.description} | GH₵${expense.amount.toFixed(2)}`;
}

// Calculate the total expenses for a specific category.
function getCategoryTotal(expenses, category) {
  const matchingExpenses = expenses.filter(
    (expense) => expense.category === category
  );

  return calculateTotal(matchingExpenses);
}

// Check if the total spending is within the budget and return a message about the budget.
function checkBudget(total, budget) {
  if (total > budget) {
    return "Warning: spending has passed your budget!";
  }

  return "After checking your spending, you are within your budget.";
}

// Add a new purchase without changing the original list.
const updatedExpenses = addExpense(expenses, {
  category: "Food",
  description: "Yogurt and Pie",
  amount: 15,
  date: "2026-11-14",
});

// Print the expense summary.
console.log("Week 6 Expense Tracker");

// Show every expense: If the list is empty, this loop doesn't run.
for (const expense of updatedExpenses) {
  console.log(formatExpense(expense));
}

// Calculate and print total spending.
const total = calculateTotal(updatedExpenses);
console.log("Total expenses: GH₵" + total.toFixed(2));

/// Array: the categories used in this tracker.
const categories = ["Food", "Transport", "Clothes"];

// Loop: calculate and print the total for each category.
console.log("Spending per category in cedis:");
for (const category of categories) {
  const categoryTotal = getCategoryTotal(updatedExpenses, category);
  console.log(category + ": GH₵" + categoryTotal.toFixed(2));
}

// Print the highest expense.
console.log("High expense:", getMostExpensive(updatedExpenses));

// Print the budget and check if it's within the budget.
console.log("Budget is: GH₵" + budget.toFixed(2));
console.log(checkBudget(total, budget));