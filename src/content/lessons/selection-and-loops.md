---
title: Selection and loops
summary: Make decisions with IF and CASE, and repeat with FOR, WHILE and REPEAT.
tools: pseudocode, python
---

Programs are built from three constructs: **sequence** (steps in order), **selection** (choosing) and **iteration** (repeating).

## IF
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

Putting one IF inside another is **nesting**. Python has `elif` for this, and JavaScript has `else if`.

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

## Three kinds of loop
| Loop | Use it when | Runs at least once? |
| FOR ... NEXT | You know how many times to repeat | Not always |
| WHILE ... ENDWHILE | The test comes first | No |
| REPEAT ... UNTIL | The test comes last | Yes |

A WHILE loop carries on while its condition is **true**. A REPEAT loop stops when its condition becomes **true**.

```pseudocode inputs=3,4,0
DECLARE Number, Total : INTEGER
Total <- 0
REPEAT
    INPUT Number
    Total <- Total + Number
UNTIL Number = 0
OUTPUT "Total: ", Total
```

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
Selection :: Choosing which steps to carry out, with IF or CASE.
Iteration :: Repeating steps, with a loop.
Nesting :: Putting one construct inside another.
Count-controlled loop :: A loop that repeats a set number of times, such as FOR.
Condition-controlled loop :: A loop that repeats until a condition changes, such as WHILE or REPEAT.

# Quiz
? Which loop always runs at least once?
+ REPEAT ... UNTIL
- WHILE ... ENDWHILE
- FOR ... NEXT
- None of them
! Its test comes after the steps.
? How many times does FOR Count <- 3 TO 8 repeat?
+ 6
- 5
- 8
- 3
! It runs for 3, 4, 5, 6, 7 and 8.
? You need to print a class list of exactly 30 names. Which loop fits best?
+ FOR
- WHILE
- REPEAT
- CASE
! You know the number of repeats before you start.
? What does range(1, 6) give in Python?
+ 1, 2, 3, 4, 5
- 1, 2, 3, 4, 5, 6
- 0, 1, 2, 3, 4, 5
- 1 and 6
! It stops before the second number.
