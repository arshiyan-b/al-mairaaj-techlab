---
title: Variables, types and operators
summary: Store data, choose its type, read input, and calculate with DIV, MOD and the rest.
tools: pseudocode, python
---

## Variables and constants
A **variable** is a named place in memory whose value can change. A **constant** keeps the same value while the program runs. Using one makes a program easier to read, and if the value ever changes you edit one line.

::: others
```pseudocode inputs=12
CONSTANT Price <- 150
DECLARE Tickets : INTEGER
DECLARE Cost : REAL
OUTPUT "How many tickets?"
INPUT Tickets
Cost <- Tickets * Price
OUTPUT "Total: Rs ", Cost
```
:::

::: pearson
```pearson inputs=12
CONST INTEGER Price
SET Price TO 150
SEND 'How many tickets?' TO DISPLAY
RECEIVE Tickets FROM (INTEGER) KEYBOARD
SET Cost TO Tickets * Price
SEND 'Total: Rs ' & Cost TO DISPLAY
```
:::

In Python:

```python inputs=12
PRICE = 150
tickets = int(input("How many tickets? "))
cost = tickets * PRICE
print("Total: Rs", cost)
```

And in JavaScript:

```javascript
const PRICE = 150;
let tickets = Number(prompt("How many tickets?"));
let cost = tickets * PRICE;
console.log("Total: Rs " + cost);
```

Input from a keyboard arrives as text. Python needs `int()` and JavaScript needs `Number()` to turn it into a number you can calculate with.

## Data types
::: others python
| Type | Holds | Example | In Python |
| INTEGER | Whole numbers | 42 | int |
| REAL | Numbers with a decimal part | 3.5 | float |
| CHAR | One character | 'A' | str |
| STRING | Any number of characters | "Karachi" | str |
| BOOLEAN | TRUE or FALSE | TRUE | bool |
:::

::: pearson
| Type | Holds | Example | In Python |
| INTEGER | Whole numbers | 42 | int |
| REAL | Numbers with a decimal part | 3.5 | float |
| CHARACTER | One character | 'A' | str |
| STRING | Any number of characters | "Karachi" | str |
| BOOLEAN | TRUE or FALSE | TRUE | bool |
:::

Store a phone number as a STRING. It can start with 0, and you never do arithmetic with it.

## Operators
| Job | Pseudocode | Python | JavaScript |
| Add, subtract, multiply | + - * | + - * | + - * |
| Divide | / | / | / |
| Whole-number division | DIV | // | Math.floor(a / b) |
| Remainder | MOD | % | % |
| Equal, not equal | = <> | == != | === !== |
| Logical | AND OR NOT | and or not | && \|\| ! |

MOD is worth knowing well. `Number MOD 2 = 0` tells you a number is even, and `Number MOD 10` gives its last digit.

## Working with text
::: others
Cambridge pseudocode has `LENGTH`, `UCASE`, `LCASE` and `SUBSTRING`. The first character is at position 1, but in Python and JavaScript it is at position 0.
:::

::: pearson
Join text with `&`, and count its characters with `LENGTH (Name)`. Pick out one character with an index: `Name[0]` is the first, as in Python and JavaScript.
:::

::: python
Join text with `+`, and count its characters with `len(name)`. Pick out one character with an index: `name[0]` is the first.
:::

# Terms
Variable :: A named place in memory whose value can change.
Constant :: A named value that stays the same while the program runs.
INTEGER :: The data type for whole numbers.
BOOLEAN :: The data type for TRUE or FALSE.
MOD :: Gives the remainder after a division.
DIV :: Gives the whole-number part of a division.

# Quiz
? What is 17 MOD 5?
+ 2
- 3
- 3.4
- 12
! 5 goes into 17 three times, with 2 left over.
? Which data type suits a phone number?
+ STRING
- INTEGER
- REAL
- BOOLEAN
! As a number, it would lose its first 0.
? In Python, why write int(input()) to read an age?
+ input() gives text, which has to become a number
- int() shows the prompt
- input() only accepts decimals
- int() checks that the age is sensible
! Without it, adding 1 to the age would be an error.
? Why use a constant for a tax rate?
+ If the rate changes, you edit it in one place
- It runs faster than any variable
- The user can change it while the program runs
- It takes no memory
! It also gives the number a meaningful name.
