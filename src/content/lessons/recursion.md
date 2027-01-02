---
title: Recursion
summary: Functions that call themselves, with a base case to stop them.
tools: python, pseudocode
---

A **recursive** function calls itself. It solves a problem by solving a smaller version of the same problem.

It needs two things:

- A **base case** that gives an answer without calling itself
- A **general case** that calls itself with something closer to the base case

## Factorial
5! means 5 × 4 × 3 × 2 × 1, which is the same as 5 × 4!. Each factorial uses a smaller one, and 0! is 1.

::: others
```pseudocode inputs=5
FUNCTION Factorial(Number : INTEGER) RETURNS INTEGER
    IF Number = 0 THEN
        RETURN 1
    ELSE
        RETURN Number * Factorial(Number - 1)
    ENDIF
ENDFUNCTION

DECLARE Value : INTEGER
INPUT Value
OUTPUT Factorial(Value)
```
:::

::: python
```python inputs=5
def factorial(number):
    if number == 0:
        return 1
    return number * factorial(number - 1)

value = int(input("Number: "))
print(factorial(value))
```
:::

## Winding and unwinding
| Winding | Unwinding |
| Factorial(3) needs Factorial(2) | 3 × 2 = 6 |
| Factorial(2) needs Factorial(1) | 2 × 1 = 2 |
| Factorial(1) needs Factorial(0) | 1 × 1 = 1 |
| Factorial(0) returns 1 | Read this column upwards |

Each call waits for the next. Its local variables and the place to return to are kept on the **call stack**. When the base case is reached the calls finish in reverse order.

If the base case is never reached, the stack fills up. That is a **stack overflow**.

## Recursion or a loop?
Anything recursive can also be written with a loop. Recursion can be shorter and closer to the way a problem is described, especially for trees and merge sort. A loop usually uses less memory and is easier to trace.

```python
def count_down(n):
    if n == 0:
        print("Lift off")
    else:
        print(n)
        count_down(n - 1)

count_down(3)
```

# Terms
Recursion :: A subprogram calling itself.
Base case :: The case that gives an answer without another call.
General case :: The case where the subprogram calls itself with a smaller problem.
Call stack :: Where a computer keeps the details of each call that hasn't finished.
Stack overflow :: The error when too many unfinished calls fill the stack.

# Quiz
? What is the base case for?
+ Stopping the calls
- Starting the program
- Making the function run faster
- Storing the result
! Without it, the function would keep calling itself.
? F(n) returns 1 if n = 1, otherwise n + F(n - 1). What is F(4)?
+ 10
- 4
- 24
- 7
! 4 + 3 + 2 + 1 = 10.
? Where are the details of unfinished calls kept?
+ On a stack
- In a queue
- In a database
- In ROM
! The last call made is the first to finish, which is how a stack works.
? What is a disadvantage of recursion?
+ Each call uses more memory
- It can't return a value
- It works only with numbers
- It can't be used in Python
! Every unfinished call has to be remembered.
