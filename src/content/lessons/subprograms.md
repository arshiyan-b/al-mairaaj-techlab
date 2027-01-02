---
title: Procedures and functions
summary: Write a block of code once, give it a name, and pass it the values it needs.
tools: pseudocode, python
---

A **subprogram** is a named block of code that you can run whenever you need it. It saves repeating code, each part can be tested on its own, and different people can write different parts.

- A **procedure** does a job.
- A **function** works out a value and **returns** it.

::: others
```pseudocode
PROCEDURE Line(Length : INTEGER)
    DECLARE Count : INTEGER
    DECLARE Stars : STRING
    Stars <- ""
    FOR Count <- 1 TO Length
        Stars <- Stars & "*"
    NEXT Count
    OUTPUT Stars
ENDPROCEDURE

FUNCTION Area(Width : REAL, Height : REAL) RETURNS REAL
    RETURN Width * Height
ENDFUNCTION

CALL Line(10)
OUTPUT "Area: ", Area(4, 2.5)
CALL Line(10)
```
:::

::: pearson
```pearson
PROCEDURE Line (Size)
BEGIN PROCEDURE
    SET Stars TO ''
    REPEAT Size TIMES
        SET Stars TO Stars & '*'
    END REPEAT
    SEND Stars TO DISPLAY
END PROCEDURE

FUNCTION Area (Width, Height)
BEGIN FUNCTION
    RETURN Width * Height
END FUNCTION

Line (10)
SEND 'Area: ' & Area (4, 2.5) TO DISPLAY
Line (10)
```
:::

::: python
```python
def line(size):
    print("*" * size)

def area(width, height):
    return width * height

line(10)
print("Area:", area(4, 2.5))
line(10)
```
:::

::: others
A procedure is run with `CALL`. A function is used inside another statement, because it stands for a value.
:::

::: pearson python
A procedure is run by writing its name. A function is used inside another command, because it stands for a value.
:::

## Parameters and arguments
A **parameter** is the name in the subprogram's first line, such as `Width`. An **argument** is the value you give it, such as 4.

::: others
CAIE A Level also uses two ways of passing them. **By value** gives the subprogram a copy. **By reference** (BYREF) gives it the variable itself, so a change lasts after the subprogram ends.
:::

::: pearson python
The arguments must be in the same order as the parameters.
:::

## Local and global
A **local** variable exists only inside its subprogram. A **global** variable can be used anywhere. Prefer local ones: nothing else can change them by accident.

## In Python
Python writes both kinds with `def`. A function gives back a value with `return`.

```python
def area(width, height=1):
    return width * height

def greet(name):
    print("Salaam,", name)

greet("Sara")
print(area(4, 2.5))
print(area(6))
```

`height=1` is a **default value**, used when that argument is left out.

# Terms
Procedure :: A named block of code that does a job.
Function :: A named block of code that returns a value.
Parameter :: A name in a subprogram's heading that receives a value.
Argument :: The value passed to a subprogram when it is called.
Local variable :: A variable that exists only inside one subprogram.
Global variable :: A variable that can be used anywhere in the program.

# Quiz
? What can a function do that a procedure doesn't?
+ Return a value
- Use parameters
- Contain a loop
- Be called more than once
! That is why a function is used inside an expression.
? In Area (4, 2.5), what are 4 and 2.5?
+ Arguments
- Parameters
- Local variables
- Return types
! Parameters are the names in the function's own heading.
? Why are local variables safer than global ones?
+ Other parts of the program can't change them by accident
- They hold larger numbers
- They don't need a data type
- They are saved when the program ends
! Each subprogram keeps its own.
? [others] Which statement runs a procedure called Menu in Cambridge pseudocode?
+ CALL Menu
- RETURN Menu
- OUTPUT Menu
- DECLARE Menu
! Only procedures are run with CALL.
? [pearson] How do you run a procedure called Menu in Pearson pseudocode?
+ Menu ()
- CALL Menu
- SEND Menu TO DISPLAY
- RETURN Menu
! The command set has no CALL. Write the name and brackets.
? [python] Which line runs a Python function called menu?
+ menu()
- def menu():
- run menu
- return menu
! The def line only creates the function. Its name with brackets runs it.
