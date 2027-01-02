// What 4CP0 papers have asked about algorithms and programming.
// These are our own short descriptions. The papers belong to Pearson, so link to
// them rather than copying questions here.

export const PAST_PAPERS_URL = "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-GCSE&Qualification-Subject=Computer%20Science%20(2017)&Status=Pearson-UK:Status%2FLive&Specification-Code=Pearson-UK:Specification-Code%2Figcse17-comp-science";

export const PAPERS = [
  { id: "2025j-1", series: "June 2025", paper: 1, asked: [
    ["6(a)", 6, "Draw a flowchart that repeats until 0 is entered"],
    ["6(b)", 7, "Trace a prime number test for two inputs, give its purpose, and explain the choice of loop"],
  ] },
  { id: "2024j-1", series: "June 2024", paper: 1, asked: [
    ["6(a) to (c)", 7, "Correct the lines of a program that counts early and late arrivals in an array"],
    ["6(d)", 6, "Draw a flowchart from its parts, testing whether a number divides exactly"],
  ] },
  { id: "2024j-2", series: "June 2024", paper: 2, asked: [
    ["3(b)", 3, "Show every other name in an array"],
    ["4(a)", 2, "Say where global and local variables can be used"],
    ["4(b)", 2, "Explain why nested IFs are more efficient than separate ones"],
    ["4(c)", 6, "Complete a subprogram that joins parts of a string with a number"],
    ["5(b)", 4, "Complete a binary search trace table"],
    ["5(c)", 8, "Read a file, with a subtotal for each line and a grand total"],
    ["6", 20, "Process pairs of words in a two-dimensional array"],
  ] },
  { id: "2023j-1", series: "June 2023", paper: 1, asked: [
    ["6(b)", 1, "Explain why one IF in a nested selection isn't needed"],
    ["6(c)", 3, "Explain a FOR loop with STEP -1 that copies an array backwards"],
  ] },
  { id: "2022j-1", series: "June 2022", paper: 1, asked: [
    ["4(a)", 6, "Draw a flowchart for a guessing game"],
    ["4(c)", 6, "Trace a scoring game that stops at -1, then find and correct its mistake"],
  ] },
  { id: "2022j-2", series: "June 2022", paper: 2, asked: [
    ["2", 16, "Read a prime number function, then write the program"],
    ["3", 6, "Price an order, with a lower price for larger quantities"],
    ["5(a)", 9, "Check every password in a file"],
    ["5(b) and (c)", 8, "Complete a bubble sort, and describe a linear search"],
    ["6", 20, "Write a word guessing game with subprograms"],
  ] },
  { id: "2021n-1", series: "November 2021", paper: 1, asked: [
    ["1(b)", 3, "Compress an icon with run-length encoding"],
    ["4(b)", 6, "Trace a number sequence, and give a benefit of trace tables"],
    ["4(c)", 5, "Complete a program that counts the vowels in a word"],
  ] },
  { id: "2021j-1", series: "June 2021", paper: 1, asked: [
    ["5(a)", 8, "Trace a flowchart that reverses an array, and explain it"],
    ["5(b)", 4, "Find and correct the mistake in an average that stops at -1"],
  ] },
  { id: "2020n-2", series: "November 2020", paper: 2, asked: [
    ["2(a)", 10, "Turn pseudocode for a triangle's area into a program, with a range check"],
    ["2(b)", 7, "Work out the whole panels needed for a fence"],
    ["3(c)", 6, "Encrypt with a rail fence, and explain its weakness"],
    ["4(a)", 6, "Use AND and OR to choose a message from two scores"],
    ["5", 12, "Validate a stock code, compare searches, and compare functions with procedures"],
    ["6", 20, "Total each person's sales in a two-dimensional array and find the top two"],
  ] },
  { id: "2019j-1", series: "June 2019", paper: 1, asked: [
    ["5(a)", 4, "Work out a flowchart's output for given sizes, and give its purpose"],
    ["5(b)", 4, "Complete a FOR EACH loop that lists and counts items"],
    ["5(c)", 4, "Trace a search that gives the wrong answer, then correct the line"],
  ] },
];
export const findPaper = (id) => PAPERS.find((p) => p.id === id);
export const paperName = (p) => `${p.series}, Paper ${p.paper}`;
