---
title: Designing algorithms
summary: Break a problem down, then write the solution as a flowchart or pseudocode.
tools: pseudocode
---

An **algorithm** is a set of steps, in order, that solves a problem. A good one is correct, finishes, and is clear enough for someone else to follow.

## Thinking about the problem
- **Abstraction** means keeping only the details that matter. A map of bus routes leaves out the trees.
- **Decomposition** means splitting a big problem into smaller ones until each is easy to solve. A **structure diagram** shows the parts.
- **Pattern recognition** means noticing that part of a problem is like one you have solved before.

For each part, ask what goes **in**, what **process** is needed, what must be **stored**, and what comes **out**.

## Flowcharts
| Shape | Meaning |
| Rounded box | Start or stop |
| Parallelogram | Input or output |
| Rectangle | A process, such as a calculation |
| Diamond | A decision, with a Yes route and a No route |
| Arrow | The order of the steps |

## Pseudocode
**Pseudocode** looks like a program but isn't tied to one language. This algorithm finds the average of five marks and the highest one. Run it and read the trace table.

::: others
```pseudocode inputs=62,85,47,91,70
DECLARE Mark, Total, Highest, Count : INTEGER
Total <- 0
Highest <- 0
FOR Count <- 1 TO 5
    INPUT Mark
    Total <- Total + Mark
    IF Mark > Highest THEN
        Highest <- Mark
    ENDIF
NEXT Count
OUTPUT "Average: ", Total / 5
OUTPUT "Highest: ", Highest
```
:::

::: pearson
```pearson inputs=62,85,47,91,70
SET Total TO 0
SET Highest TO 0
FOR Count FROM 1 TO 5 DO
    RECEIVE Mark FROM (INTEGER) KEYBOARD
    SET Total TO Total + Mark
    IF Mark > Highest THEN
        SET Highest TO Mark
    END IF
END FOR
SEND 'Average: ' & (Total / 5) TO DISPLAY
SEND 'Highest: ' & Highest TO DISPLAY
```
:::

::: python
```python inputs=62,85,47,91,70
total = 0
highest = 0
for count in range(5):
    mark = int(input())
    total = total + mark
    if mark > highest:
        highest = mark
print("Average:", total / 5)
print("Highest:", highest)
```
:::

## Patterns to know
::: others
- **Totalling**: start at 0, then `Total <- Total + Number`
- **Counting**: start at 0, then `Count <- Count + 1`
:::

::: pearson
- **Totalling**: start at 0, then `SET Total TO Total + Number`
- **Counting**: start at 0, then `SET Count TO Count + 1`
:::

::: python
- **Totalling**: start at 0, then `total = total + number`
- **Counting**: start at 0, then `count = count + 1`
:::
- **Maximum**: start with the first value, or one lower than any value could be, then replace it whenever you find a larger one
- **Minimum**: the same, with smaller values
- **Average**: total divided by count

Starting Highest at 0 works for marks. It would give the wrong answer for a list of negative temperatures.

# Terms
Algorithm :: A set of steps, in order, that solves a problem.
Abstraction :: Keeping only the details that matter to the problem.
Decomposition :: Splitting a problem into smaller parts.
Pseudocode :: A way to write an algorithm that looks like code but isn't a real language.
Flowchart :: A diagram of an algorithm, with a shape for each kind of step.

# Quiz
? Which flowchart shape shows a decision?
+ Diamond
- Rectangle
- Parallelogram
- Rounded box
! It has two ways out, usually Yes and No.
? A bus map leaves out the trees and buildings. What is this an example of?
+ Abstraction
- Decomposition
- Iteration
- Validation
! Details that don't matter have been removed.
? What should a running total be set to before the loop?
+ 0
- 1
- The first number in the list, then add it again
- Nothing. It starts itself
! If it starts anywhere else, the answer is wrong by that amount.
? Highest starts at 0 and the inputs are -5, -2 and -9. What is output as the highest?
+ 0
- -2
- -9
- -5
! No input is greater than 0, so Highest never changes. Start with the first value instead.
