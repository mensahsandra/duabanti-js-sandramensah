# Assignment Notes: Week 2 Unit Converter

### What I Built
Assignment: Week 2 — Unit converter  people in Ghana actually use:
1. **Currency:** Cedis to Dollars.
2. **Distance:** Kilometres to Miles.
3. **Temperature:** Celsius to Fahrenheit.

### What Got Me Stuck
* I initially struggled with where to place the rounding calculation.
* **String Interpolation:** Formatting the template literals correctly alongside currency symbols (`GH₵` and `$`) took an extra second to structure visually.

### Whether I Used AI
Yes, I used AI to help me understand how to correctly use a function for conversions. Since this been my first function, I needed help understanding the syntax and how to make it work. I also learned how to use backticks and string interpolation (`${}`) to display a sentence in `console.log()`. In the end, I was able to get my code working and better understand how these concepts fit together.



# Assignment Notes: Week 3 Grade Calculator

### What I Built
A grade calculator that:
1. Finds the average of a list of scores.
2. Gives each valid score a letter grade.
3. Skips scores below 0 or above 100 and prints a message.
4. Returns 0 when the list for the average is empty.

### What Got Me Stuck
* I initially confused parameters with arguments. I learned that the parameter is the input placeholder, while the argument is the actual value passed into the function.
* I thought `return` displayed the result. I learned that it gives the result back and ends the function call, while `console.log()` displays it.
* I needed help understanding how a loop uses array positions, starting from 0, to go through each score.

### Whether I Used AI
Yes, I used AI to help me understand functions and loops and to help with parts of the code. The explanations helped me understand how to check scores, return grades, and calculate the average.



# Assignment Notes: Week 4 Function Workout

### What I Built
Five functions that:
1. Calculate the average of a list of numbers.
2. Give a score a letter grade.
3. Format an amount in cedis with two decimal places.
4. Check whether a score is between 0 and 100.
5. Return a greeting using my own function

I rewrote my Week 3 grade calculator using these functions and kept the Week 3 file unchanged.

### What Got Me Stuck
* I understood what functions do, but their structure was still confusing.
* I needed more practice telling parameters and arguments apart.
* I needed help understanding how a returned value gets used outside the function.

### Whether I Used AI
Yes, I used AI to help explain the structure of functions using simple examples. I practised identifying the function name, parameter, argument and return statement. I understand them better now.



# Assignment Notes: Week 5 Array Workout
## What I Built
I worked with an array of eight student objects. I wrote functions to get their names, find passing students, total their scores, find the top scorer and rank them by score. I also printed a summary.

## What Got Me Stuck
I struggled with the braces and brackets when using map(). When I did not understand examples from the lesson, I copied it into VS Code, saved it and ran it to see what happened.

## Whether I Used AI
Yes, I used AI to unpack and explain parts I did not understand. Analogies and practice questions helped me understand better.


# Assignment Notes: Week 6 Expense Tracker

## What I Built
I built an expense tracker using an array of expense objects. I wrote functions to add an expense, total the spending, total each category, find the most expensive purchase, format the details and check the budget.

## What Got Me Stuck
This was a bit challenging for me as a mini project in JavaScript. I had to think through the different parts of the expense tracker, naming variables and functions, and using loops and other methods from previous lessons. I also struggled with structuring the code and placing the closing brackets correctly.

## Whether I Used AI
Yes, AI helped me fix errors and understand the methods.


# Assignment Notes: Week 7 Class Design

## What I Built
I built a simple tracker for my DuabaNti assignments. I created three assignment objects and printed their summaries. I also made a coding assignment class that with assignment details and shows whether a repo link is needed.

## What Got Me Stuck
This week felt a bit difficult. At first, I thought an object with a method was a class. I also got confused about what `this` refers to and why `super()` has to come before it in the child class. I’d say I’m at about 7/10 with my understanding now. I can follow the code, but I still need more practice writing a class on my own.

## Whether I Used AI
Yes, I used AI to explain classes with analogies and helped me fix errors and understand the class (template) design.


# Assignment Notes: Week 8 Bug Hunt

## What I Built
I fixed seven bugs in an existing JavaScript program that prints student averages and grades. I used the VS Code debugger to check what the code was doing line by line and ran the program again after making changes.

## What Got Me Stuck
I got stuck at Bug 4 for awhile. I didn’t know why the debugger wasn’t showing anything after i run, but rather seeing the TypeError at debug Console. I kept running the debugger but the program kept crashing before it ever called hasPassed().

## Whether I Used AI
No, when I got stuck and didnt know what next to do, I shared my challenge with a collegue, suggested a separate test for hasPassed() and helped me understand what I saw in both the debugger and debug console.


# Assignment Notes: Week 9 Fetch and wait
## What I Built
A program that shows how much Ghana cedis, a US dollar is worth.
If it can't get the rate, it shows a message instead.

## What Got Me Stuck
I didn’t get why I needed two awaits at first, then got that the first waits for the server to reply, and the second waits for the data in the reply

## Whether I Used AI
Yes. I used AI to help me adapt the lesson example and go through the code. Everyday examples, like ordering food and waiting for a reply, helped me understand why there are two awaits. I can follow some of it now, but I still need to go through the lessons again and practise more.


Assignment Notes: Week 10 First Node Script
What I Built
A Node program that reads my lunch expenses from a JSON file, adds up the prices, and saves the total in a text file. I checked that the total was GH₵20.00. I also wrote a proposal for an opportunity tracker.

What Got Me Stuck
When I ran npm start, Node couldn’t find week10-node.js. Once I saved it in the same folder as package.json, the program ran and created the report.

Whether I Used AI
Yes, I used AI  