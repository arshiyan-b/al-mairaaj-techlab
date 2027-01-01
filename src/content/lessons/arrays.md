---
title: Arrays and lists
summary: Store many values under one name, loop through them, and use rows and columns.
tools: pseudocode, python
---

An **array** holds many values of the same type under one name. An **index** picks out one of them. Without an array, 30 marks would need 30 variables.

## One dimension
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

`ARRAY[1:3]` says the first index is 1 and the last is 3. Asking for `Names[4]` is an error.

## Two dimensions
A 2D array is a table. Give the row first, then the column, and use one loop inside another to visit every place.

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
? How many values can DECLARE Marks : ARRAY[0:9] OF INTEGER hold?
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
- A CASE statement
- Two loops, one after the other
! For each row, the inner loop goes through every column.
? Why use an array for 30 marks instead of 30 variables?
+ A loop can go through them using the index
- An array can hold any type of data at once
- An array never runs out of space
- Variables can't store numbers
! The code stays the same length for 30 marks or 3000.
