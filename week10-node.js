import { readFile, writeFile } from "node:fs/promises";
    import chalk from "chalk";
    import { makeReport } from "./week10-summary.js";

    // Wait for Node to read the sample expenses as text.
    const text = await readFile("input.json", "utf8");

    // Turning the text into an array we can pass to makeReport.
    const expenses = JSON.parse(text);
    const report = makeReport(expenses);

    // Wait for the file to finish saving before printing the success message.
    await writeFile("report.txt", report, "utf8");
    console.log(chalk.green("Report saved to report.txt"));