# duabanti-js-yourname

Your work for the DuabaNti JavaScript programme. This repo is called
`duabanti-js-` followed by your own name, all lowercase — `duabanti-js-ama`. You
chose that name when you clicked **Use this template**; if it is different,
change it under **Settings → Repository name**.

## Where your files go

One file per week, in the **top folder** of this repo, named exactly as the
assignment says:

```
week02-converter.js
week03-grade-calculator.js
week04-functions.js
week05-arrays.js
week06-expense-tracker.js      (read by a person — no automatic check)
week07-classes.js
week08-broken.js
week09-async.js
week10-node.js                 (plus a second file of yours next to it, e.g. week10-summary.js,
                                input.json, and PROPOSAL.md)
NOTES.md
```

The name has to match exactly — a capital letter or a space in the wrong place
and the checker will not find it.

**Weekly files 02–09 must not use `import`, `export` or `require`** — the checker
runs them as plain scripts. Week 10 is the week you learn modules, and only the
Week 10 files use them.

Weeks 11 and 12 are projects, and each gets a **new public repo of its own** —
`duabanti-cli-yourname` for Week 11, and one named after your final project for
Week 12. Their lessons show you how to make it. Nothing for those weeks goes in
this repo.

## Checking your own work

Every time you push, GitHub runs the checks for the weeks you have submitted and
puts a ✅ or a ❌ next to your commit. Click the ❌ to read what failed.

**Weeks 6, 11 and 12 are read by a person only** — there is no automatic check
for them, so no tick appears for that work.

You do not need to do anything else — the ✅/❌ on GitHub is enough. If you want
to run one week's checks on your own machine before you push (from Week 4, once
you are comfortable with the VSCode terminal), open the terminal in this folder
and run that week's file:

```bash
node --test tests/week02.test.mjs
```

Change `02` to the week you are checking. You need Node 22 or newer — the LTS
from nodejs.org is fine. There is
nothing to install.

## What the tick actually means

✅ means the automatic checks pass. It is **not** your mark — a mentor reads your
code as well, and marks are for whether it works, whether it is clear, and
whether you can explain it. A green tick with code you cannot explain is worth
nothing when your mentor asks you to explain it.

❌ before the deadline is not a problem. It is the point. Fix it and push again.

## The function names matter

From Week 2 the assignments name the functions the checker looks for — for
example `celsiusToFahrenheit`. Use those exact names, spelled the same way, or
the checker cannot find your work. You can add as many other functions as you
like.

You do **not** need `module.exports`. Just write the functions normally.

## package.json

This repo's `package.json` says `"type": "commonjs"`. Leave it until Week 10,
when the lessons ask you to change it to `"module"` yourself. Do not run
`npm init` in this repo — it already has a `package.json`.



## Week 06 Expense Tracker

### What it does
Tracks expenses in Ghana cedis. It shows all purchases, total spending, spending per category, the most expensive purchase and a budget warning. It also adds an expense without changing the original list.

### How to run
Open a terminal in the assignment folder and run:

node week06-expense-tracker.js

### What I found hard
I found naming functions and variables, structuring the code and placing closing brackets challenging. I also needed help understanding some methods from previous lessons.

## Week 8 bugs
### Bug 1: The loop ran one extra time
In finding a bug, start by checking every line using debugger.
**Symptom:** 
Put a red dot next to 'for (let i = 0; i < scores.length; i++)' and start debugging with F5.
The average showed 'NaN'. I first paused on the 'return' line and saw that 'total' was already 'NaN' before the division happened.

**How I found it:** 
Started with checking the scores, I clicked to the left of line 39, next to 'total += scores[i];', to set a breakpoint. Checking the loop and i, 'scores[i]', and 'total'.
For Kofi, 'total' started at '0' and went up to '45', '83', and '135'. Those three turns worked. The problem was the next turn, when 'i' reached '3'.

**Cause:** 
Kofi had three scores, but their indexes were '0', '1', and '2'. The condition 'i <= scores.length' still let the loop run at i = 3 because '3 <= 3' is true. 'scores[3]' was 'undefined', so adding it to '135' made 'total' become 'NaN'.

**Fix:** 
I changed i <= scores.length to i < scores.length, so the loop stops before index [3].

**How I’d prevent it:** 
I’d check that the loop stops at the last valid index, which is one less than the array’s length.

### Bug 2: Yaw’s average was NaN
I put a breakpoint on the 'return total / scores.length;' line under average() and checked Yaw’s values. His scores array was empty, so the loop didn’t run. That left total at 0 and scores.length at 0. The function tried to divide 0 by 0, which gives NaN.

**Fix:**
I added an if statement at the start of average():
if (scores.length === 0) {
  return 0;
}
This makes the function return 0 for Yaw before it tries to divide by 0. I saved the file and ran it again to check that Yaw’s average was 0 instead of NaN.

### Bug 3: getGrade returned undefined for grade A
Checking getGrade, I put a red dot next to if (score >= 80) { and started debugging with F5.
When the score reached 91.33333, the return value was undefined. F10. The debugger skipped the B, C, and F grades. But the return value was undefined because the A branch had "A"; without a return statement.

Fixed it by changing "A"; to return "A"; and leaving the other branches alone. Checked the fix, and saved the file, run the debugger again, and use F10 to see if the same score now returns "A" and it did.

### Bug 4: hasPassed changed the score instead of comparing it
I put a red dot next to if (score = PASS_MARK) { and pressed F5. I was checking the code line by line and one function at a time, but the program crashed and showed TypEerror at debug console, the debugger didn’t show anything and I didn’t know what to do next.

i shared my confusion with a collegue, and a suggestion of adding console.log("Did 0 pass?", hasPassed(0)); above the call to report(students) so I could test hasPassed() before the crash.
I did and I ran the debugger again,this time it paused with score = 0. I pressed F10 and saw the score change to 50. The yellow highlight moved to return true;, even though a score of 0 should not pass.

At 'if (score === PASS_MARK)', I changed = to === so the condition compares the score with PASS_MARK instead of changing it. Saved it and ran the test again. The console printed “Did 0 pass? false”, which confirmed the fix.

### Bug 5: shout() crashed when a name was missing
I put a red dot next to return name.toUpperCase(); and pressed F5. checked names in Variables and each time the debugger paused, it showed Ama, Kofi, Esi, and Yaw, then undefined.
 I pressed F10 when it showed undefined, and the Debug Console showed a TypeError because toUpperCase() can’t run on undefined.
Just like bug 4, added if (name === undefined) { return "Unknown"; } inside shout(), right above return name.toUpperCase();. Saved the file, moved the red dot to the new if line" if (name === undefined) { ", and run the debugger again.
When name showed undefined, I pressed F10. The yellow highlight moved to return "Unknown";
The name was still undefined in Variables, but I could see that the function now handled it without trying to call toUpperCase().

### Bug 6: report() tried to change a const variable
I put a red dot next to const count = lines.length; and pressed F5 the F10 to go through the code. When the debugger ran count = count + " students";, the Debug Console showed “TypeError: Assignment to constant variable.”

A const variable remains unchanged and a new value would not be allowed to be assigned to it. 
But using "let" will new value after it’s been declared.. I changed 'const' to 'let', changing "const count = lines.length;" to " let count = lines.length;"

Saved the file and run it again. The report printed “5 students” on the last line without the error.

### Bug 7:  Ama with a 5 mark bonus: 77 instead of 725 in cnsole
The console showed 725 instead of 77 because JavaScript joined 72 and "5" as text.
I added Number(bonus) inside addBonus() to turn "5" into a number before adding it, I run again, and the console showed 77.

