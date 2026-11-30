// week08-broken.js â€” a marks report for a class.
//
// This program is meant to print each student's average and grade, then say how
// many students there were. It does not. There are SEVEN bugs in here.
//
// Some of them crash. Some of them are worse than crashing: they give you a
// confident, wrong answer. Find all seven, fix them, and write up each one in
// your README â€” symptom, line, cause, fix, and how you would prevent it.
//
// Do not rewrite the file from scratch. The skill is finding what is wrong with
// code that already exists, because that is what the job is.
//
// How it is meant to behave â€” use these to decide what "fixed" means:
//   - A student with no scores yet has an average of 0.
//   - The report ends with the count and the word, like "5 students".
//   - addBonus receives bonuses typed into a form, so `bonus` may be text like
//     "5". Fix addBonus itself so it copes with text â€” converting only at the
//     line that calls it is not enough.
//   - Some students have no name on record. shout() must cope with that. Do not
//     edit the data â€” real data is like this.
//   - Keep the function names as they are; the checker calls them by name.

const PASS_MARK = 50;

// The bonus someone typed in. Run `node week08-broken.js 7` to try another one.
const typedBonus = process.argv[2] ?? "5";

//Each student is an object with a name and an array of scores. Yaw has an empty scores array and the last student has no name property.
const students = [
  { name: "Ama", scores: [72, 65, 80] },
  { name: "Kofi", scores: [45, 38, 52] },
  { name: "Esi", scores: [91, 88, 95] },
  { name: "Yaw", scores: [] },
  { scores: [60, 70] },
];

function average(scores) {
    // Bug 2: Yaw has no scores, scores.length is 0. Without this check, the loop would do nothing, total would stay 0, and the last line would divide 0 by 0. JavaScript gives NaN for that.
   // Returning 0 for an empty array so we don't divide 0 by 0.
   if (scores.length === 0) {
  return 0;
} 
  let total = 0;
  // Bug 1: With <=, the loop also ran at index 3. There was no score there, so it would cause an error. Used < instead of <= so the loop stops at the last valid index.
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}

function getGrade(score) {
  if (score >= 80) {
    // Bug 3: "A"; by itself does not send anything back, changing to: return "A"; sends the grade back to the code that called getGrade(), so the function doesn't give back undefined.
    return "A";
  } else if (score >= 65) {
    return "B";
  } else if (score >= PASS_MARK) {
    return "C";
  } else {
    return "F";
  }
}

function hasPassed(score) {
    // Bug 4: The debugger showed score change to 50.. A single = changes score to 50, so the function always returned true.
    // Changed to === to compare score to PASS_MARK without changing either one.
  if (score === PASS_MARK) {
    return true;
  }
  return score > PASS_MARK;
}
// Bug 7: The console showed 725 instead of 77. The bonus was a string, so it was concatenated to the score instead of adding.
// Used Number() to convert the string to a number so it adds correctly.
function addBonus(score, bonus) {
  return score + Number(bonus);
}

function shout(name) {
    // Bug 5: Return "Unknown" before calling toUpperCase() on a missing name.

    if (name === undefined) {
    return "Unknown";
  }
  return name.toUpperCase();
  
}

function report(list) {
  const lines = [];
  for (const student of list) {
    const avg = average(student.scores);
    lines.push(`${shout(student.name)}: ${avg} (${getGrade(avg)})`);
  }
  // Bug 6: changed const to let to allow reassignment.
  let count = lines.length;
  count = count + " students";
  return lines.join("\n") + "\n" + count;
}

// Temporary test for Bug 4. A score of 0 should not pass.
console.log("Did 0 pass?", hasPassed(0));
console.log(report(students));
console.log(`Ama with a ${typedBonus} mark bonus:`, addBonus(72, typedBonus));
console.log("Did 50 pass?", hasPassed(50));