// Tracking my DuabaNti assignments.

// Class: each assignment has a title, week and status.
class Assignment {
  // Save the details on the new assignment object.
  constructor(title, week, status) {
    this.title = title;
    this.week = week;
    this.status = status;
  }

  // Return the assignment details using vertical bars to separate the text.
  summary() {
    return `Week ${this.week} | ${this.title} | Status: ${this.status}`;
  }

  // Change the status of this assignment to Submitted.
  markSubmitted() {
    this.status = "Submitted";
  }

  // Return true if this assignment has been submitted.
  isSubmitted() {
    return this.status === "Submitted";
  }
}

// A coding assignment can also require a repo link.
class CodingAssignment extends Assignment {
  constructor(title, week, status, requiresRepoLink) {
    // Use the parent constructor to save the shared details first.
    super(title, week, status);
    this.requiresRepoLink = requiresRepoLink;
  }

  // Use the regular summary and add a message if a repo link is required.
  summary() {
    const basicSummary = super.summary();

    // Condition: only add the message when a repo link is needed, using vertical line to separate the text.
    if (this.requiresRepoLink) {
      return `${basicSummary} | Repo link required`;
    }

    return basicSummary;
  }
}

// Create three separate assignment objects with example statuses.
const gradeCalculator = new Assignment("Grade Calculator", 3, "Submitted");
const arrayWorkout = new CodingAssignment("Array Workout", 5, "Submitted", true);
const expenseTracker = new CodingAssignment("Expense Tracker", 6, "In Progress", true);

// Print the assignment summaries.
console.log("DuabaNti Assignment Tracker");
console.log(gradeCalculator.summary());
console.log(arrayWorkout.summary());
console.log(expenseTracker.summary());

// Update only the Expense Tracker and print its new status.
expenseTracker.markSubmitted();
console.log("Expense Tracker submitted:", expenseTracker.isSubmitted());
console.log(expenseTracker.summary());