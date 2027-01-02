---
title: Selection and loops
summary: Make decisions with IF, and repeat steps with the right kind of loop.
tools: pseudocode, python
---

Programs are built from three constructs: **sequence** (steps in order), **selection** (choosing) and **iteration** (repeating).

## IF
::: others
```pseudocode inputs=67
DECLARE Mark : INTEGER
INPUT Mark
IF Mark >= 80 THEN
    OUTPUT "Distinction"
ELSE
    IF Mark >= 50 THEN
        OUTPUT "Pass"
    ELSE
        OUTPUT "Try again"
    ENDIF
ENDIF
```
:::

::: pearson
```pearson inputs=67
RECEIVE Mark FROM (INTEGER) KEYBOARD
IF Mark >= 80 THEN
    SEND 'Distinction' TO DISPLAY
ELSE
    IF Mark >= 50 THEN
        SEND 'Pass' TO DISPLAY
    ELSE
        SEND 'Try again' TO DISPLAY
    END IF
END IF
```
:::

::: python
```python inputs=67
mark = int(input("Mark: "))
if mark >= 80:
    print("Distinction")
elif mark >= 50:
    print("Pass")
else:
    print("Try again")
```
:::

Putting one IF inside another is **nesting**. Python has `elif` for this, and JavaScript has `else if`.

::: others
## CASE
Use CASE to compare one variable with several values.

```pseudocode inputs=2
DECLARE Choice : INTEGER
INPUT Choice
CASE OF Choice
    1 : OUTPUT "Start a new game"
    2 : OUTPUT "Load a game"
    3 : OUTPUT "Quit"
    OTHERWISE OUTPUT "Choose 1, 2 or 3"
ENDCASE
```
:::

::: pearson python
## Why nest?
With separate IFs, every condition is tested even after the answer is known. With an IF inside an ELSE, the program stops testing as soon as one condition is true.
:::

## Kinds of loop
::: others
| Loop | Use it when | Runs at least once? |
| FOR ... NEXT | You know how many times to repeat | Not always |
| WHILE ... ENDWHILE | The test comes first | No |
| REPEAT ... UNTIL | The test comes last | Yes |
:::

::: pearson
| Loop | Use it when | Runs at least once? |
| FOR ... END FOR | You know how many times to repeat, and need the counter | Not always |
| REPEAT n TIMES ... END REPEAT | You know how many times, and don't need a counter | Not always |
| FOR EACH ... END FOREACH | You want every item in an array or string | Not always |
| WHILE ... END WHILE | The test comes first (pre-conditioned) | No |
| REPEAT ... UNTIL | The test comes last (post-conditioned) | Yes |
:::

::: python
| Loop | Use it when | Runs at least once? |
| for | You know how many times to repeat, or want every item in a list | Not always |
| while | You repeat until something changes | No |

Some languages and flowcharts also have a loop that tests at the end, often called REPEAT ... UNTIL. It always runs at least once.
:::

A WHILE loop carries on while its condition is **true**. A REPEAT loop stops when its condition becomes **true**.

::: others
```pseudocode inputs=3,4,0
DECLARE Number, Total : INTEGER
Total <- 0
REPEAT
    INPUT Number
    Total <- Total + Number
UNTIL Number = 0
OUTPUT "Total: ", Total
```
:::

::: pearson
```pearson inputs=3,4,0
SET Total TO 0
REPEAT
    RECEIVE Number FROM (INTEGER) KEYBOARD
    SET Total TO Total + Number
UNTIL Number = 0
SEND 'Total: ' & Total TO DISPLAY
```
:::

::: python
```python inputs=3,4,0
total = 0
number = int(input())
while number != 0:
    total = total + number
    number = int(input())
print("Total:", total)
```
:::

## The same loops in Python
Python has `for` and `while`, but no REPEAT. `range(1, 6)` counts from 1 to 5, because it stops before the last number.

```python
for count in range(1, 6):
    print(count, "squared is", count * count)

number = 100
while number > 10:
    number = number // 2
print("Finished with", number)
```

## And in JavaScript
```javascript
for (let count = 1; count <= 5; count++) {
  console.log(count + " squared is " + count * count);
}
```

## Common mistakes
- Nothing inside a WHILE loop changes its condition, so it never ends.
- The loop runs once too many or once too few. Check the first and last values with a trace table.

# Terms
Selection :: Choosing which steps to carry out, such as with IF.
Iteration :: Repeating steps, with a loop.
Nesting :: Putting one construct inside another.
Count-controlled loop :: A loop that repeats a set number of times, such as FOR.
Condition-controlled loop :: A loop that repeats until a condition changes, such as WHILE or REPEAT.

# Quiz
? Which loop always runs at least once?
+ REPEAT ... UNTIL
- WHILE
- FOR
- None of them
! Its test comes after the steps.
? A FOR loop counts from 3 to 8. How many times does it repeat?
+ 6
- 5
- 8
- 3
! It runs for 3, 4, 5, 6, 7 and 8.
? You need to print a class list of exactly 30 names. Which loop fits best?
+ FOR
- WHILE
- REPEAT
- IF
! You know the number of repeats before you start.
? What does range(1, 6) give in Python?
+ 1, 2, 3, 4, 5
- 1, 2, 3, 4, 5, 6
- 0, 1, 2, 3, 4, 5
- 1 and 6
! It stops before the second number.
