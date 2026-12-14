// Exporting this function so week10-node.js can use it.
export function makeReport(expenses) {
// Starting at 0 and add the amount from each expense.
const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Return the report text for the main file to save.
  return "Lunch expense report\nTotal: GH₵" + total.toFixed(2) + "\n";
}