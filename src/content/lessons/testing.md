---
title: Testing and checking data
summary: Validation, verification, test data and trace tables.
tools: pseudocode
---

## Validation
**Validation** is done by the program. It checks that data is sensible, not that it is true. An age of 15 passes a range check even if the person is 16.

| Check | What it does | Example |
| Range | Between two limits | A mark from 0 to 100 |
| Length | The right number of characters | A password of 8 or more |
| Type | The right kind of data | A whole number, not letters |
| Presence | Something has been entered | A name isn't left blank |
| Format | Matches a pattern | A date as DD/MM/YYYY |
| Check digit | The last digit matches a calculation | A barcode |

::: others
```pseudocode inputs=150,-4,73
DECLARE Mark : INTEGER
OUTPUT "Enter a mark from 0 to 100"
INPUT Mark
WHILE Mark < 0 OR Mark > 100 DO
    OUTPUT "That isn't between 0 and 100. Try again"
    INPUT Mark
ENDWHILE
OUTPUT "Accepted: ", Mark
```
:::

::: pearson
```pearson inputs=150,-4,73
SEND 'Enter a mark from 0 to 100' TO DISPLAY
RECEIVE Mark FROM (INTEGER) KEYBOARD
WHILE Mark < 0 OR Mark > 100 DO
    SEND 'That is not between 0 and 100. Try again' TO DISPLAY
    RECEIVE Mark FROM (INTEGER) KEYBOARD
END WHILE
SEND 'Accepted: ' & Mark TO DISPLAY
```
:::

::: python
```python inputs=150,-4,73
mark = int(input("Enter a mark from 0 to 100: "))
while mark < 0 or mark > 100:
    print("That isn't between 0 and 100. Try again")
    mark = int(input())
print("Accepted:", mark)
```
:::

## Verification
**Verification** checks that data was copied correctly.

- **Double entry**: type it twice and the computer compares them, as with a new password.
- **Visual check**: the user looks at what is on the screen and confirms it.

## Test data
For a mark from 0 to 100:

| Type | Meaning | Examples |
| Normal | Sensible data that should be accepted | 45, 73 |
| Abnormal | Data that should be rejected | -20, 300, "ten" |
| Extreme | The largest and smallest values accepted | 0, 100 |
| Boundary | Each limit, and the value just outside it | 0 and -1, 100 and 101 |

## Errors
- A **syntax error** breaks the rules of the language, so the program won't run.
- A **logic error** lets the program run but gives the wrong answer.
- A **run-time error** stops the program while it runs, such as dividing by zero.

## Trace tables
A **trace table** records each variable as you follow an algorithm by hand. Give each variable a column, and one for the output. Write a value only when it changes, and don't skip lines because you think you know what they do. Then run the program to see if you were right.

# Terms
Validation :: The program checking that data is sensible.
Verification :: Checking that data was copied correctly.
Extreme data :: The largest and smallest values that should be accepted.
Syntax error :: A mistake in the rules of the language that stops the program running.
Logic error :: A mistake that lets the program run but gives the wrong result.
Trace table :: A record of how each variable changes as an algorithm runs.

# Quiz
? A form accepts ages from 11 to 18. Which is extreme data?
+ 18
- 19
- 14
- "twelve"
! Extreme data is at the limit and is still accepted.
? A user types a password twice. What is this?
+ Verification
- Validation
- A range check
- A trace table
! It checks the typing, not whether the password is sensible.
? A program adds when it should multiply. What kind of error is it?
+ Logic error
- Syntax error
- Run-time error
- Validation error
! It runs, but the answer is wrong.
? Which check makes sure a name hasn't been left blank?
+ Presence check
- Range check
- Type check
- Check digit
! It only asks whether something has been entered.
