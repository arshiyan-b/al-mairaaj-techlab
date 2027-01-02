---
title: Arrays and lists
summary: Store many values under one name, loop through them, and use rows and columns.
tools: pseudocode, python
---

An **array** holds many values of the same type under one name. An **index** picks out one of them. Without an array, 30 marks would need 30 variables.

## One dimension
::: others
```pseudocode inputs=Ali,Sara,Hamza
DECLARE Names : ARRAY[1:3] OF STRING
DECLARE Index : INTEGER
FOR Index <- 1 TO 3
    INPUT Names[Index]
NEXT Index
FOR Index <- 3 TO 1 STEP -1
    OUTPUT Names[Index]
NEXT Index
```
:::

::: pearson
```pearson
SET Names TO ['Ali', 'Sara', 'Hamza']
FOR Index FROM LENGTH (Names) - 1 TO 0 STEP -1 DO
    SEND Names[Index] TO DISPLAY
END FOR
SET Names[1] TO 'Maryam'
SET Names TO Names & 'Bilal'
SEND Names TO DISPLAY
```
:::

::: python
```python
names = ["Ali", "Sara", "Hamza"]
for index in range(len(names) - 1, -1, -1):
    print(names[index])
names[1] = "Maryam"
print(names)
```
:::

::: others
`ARRAY[1:3]` says the first index is 1 and the last is 3. Asking for `Names[4]` is an error.
:::

::: pearson
The first index is 0, so three names are at positions 0, 1 and 2. Asking for `Names[3]` would be an error. `&` adds an item to the end.
:::

::: python
The first index is 0, so three names are at positions 0, 1 and 2. Asking for `names[3]` would be an error.
:::

## Two dimensions
A 2D array is a table. Give the row first, then the column, and use one loop inside another to visit every place.

::: others
```pseudocode
DECLARE Grid : ARRAY[1:3, 1:4] OF INTEGER
DECLARE Row, Column : INTEGER
FOR Row <- 1 TO 3
    FOR Column <- 1 TO 4
        Grid[Row, Column] <- Row * Column
    NEXT Column
NEXT Row
OUTPUT "Row 2, column 3 holds ", Grid[2, 3]
```
:::

::: pearson
```pearson
SET Grid TO [[1, 2, 3, 4], [2, 4, 6, 8], [3, 6, 9, 12]]
FOR Row FROM 0 TO 2 DO
    SET Total TO 0
    FOR Column FROM 0 TO 3 DO
        SET Total TO Total + Grid[Row, Column]
    END FOR
    SEND 'Row ' & Row & ' adds up to ' & Total TO DISPLAY
END FOR
```
:::

::: python
```python
grid = [[1, 2, 3, 4], [2, 4, 6, 8], [3, 6, 9, 12]]
for row in range(3):
    total = 0
    for column in range(4):
        total = total + grid[row][column]
    print("Row", row, "adds up to", total)
```
:::

## Lists in Python
Python uses **lists**. They start at index **0**, can grow and shrink, and can mix types.

```python
marks = [62, 85, 47]
marks.append(91)
marks[0] = 65
print(marks)
print("How many:", len(marks))
print("Highest:", max(marks))
for mark in marks:
    print(mark)
```

`append` adds to the end, `insert` adds at a position, `remove` takes out a value, and `pop` takes out an item by its position.

## Arrays in JavaScript
JavaScript arrays also start at 0.

```javascript
let cities = ["Karachi", "Lahore", "Quetta"];
cities.push("Peshawar");
for (let i = 0; i < cities.length; i++) {
  console.log(i + ": " + cities[i]);
}
```

# Terms
Array :: A set of values of the same type stored under one name.
Index :: The number that picks out one item in an array.
Element :: One item in an array.
Two-dimensional array :: An array with rows and columns, needing two indexes.
List :: Python's version of an array. It can change size and starts at index 0.

# Quiz
? An array has positions 0 to 9. How many values can it hold?
+ 10
- 9
- 0
- 11
! The indexes run from 0 to 9, which is ten of them.
? In Python, marks = [62, 85, 47]. What is marks[1]?
+ 85
- 62
- 47
- 3
! Python lists start at index 0.
? Which structure visits every place in a 2D array?
+ One loop inside another
- A single IF
- Two separate variables
- Two loops, one after the other
! For each row, the inner loop goes through every column.
? Why use an array for 30 marks instead of 30 variables?
+ A loop can go through them using the index
- An array can hold any type of data at once
- An array never runs out of space
- Variables can't store numbers
! The code stays the same length for 30 marks or 3000.
