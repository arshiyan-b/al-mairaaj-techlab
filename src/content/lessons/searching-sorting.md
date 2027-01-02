---
title: Searching and sorting
summary: How to find an item in a list, how to put a list in order, and which method to use.
tools: pseudocode
sims: sorting-and-searching
---

::: others
Syllabuses differ here. CAIE O Level and IGCSE need linear search and bubble sort only.
:::

::: pearson
You need linear search, binary search, bubble sort and merge sort.
:::

::: python
Each method has its own strengths. Learn how they work, and when you would choose each one.
:::

## Linear search
Check each item in turn until you find the one you want or reach the end. It works on any list, in any order, but it is slow for a long one.

::: others
```pseudocode inputs=42
DECLARE Numbers : ARRAY[1:5] OF INTEGER
DECLARE Target, Index : INTEGER
DECLARE Found : BOOLEAN
Numbers[1] <- 17
Numbers[2] <- 8
Numbers[3] <- 42
Numbers[4] <- 23
Numbers[5] <- 4
INPUT Target
Found <- FALSE
Index <- 1
REPEAT
    IF Numbers[Index] = Target THEN
        Found <- TRUE
    ELSE
        Index <- Index + 1
    ENDIF
UNTIL Found OR Index > 5
IF Found THEN
    OUTPUT "Found at position ", Index
ELSE
    OUTPUT "Not in the list"
ENDIF
```
:::

::: pearson
```pearson inputs=42
SET Numbers TO [17, 8, 42, 23, 4]
RECEIVE Target FROM (INTEGER) KEYBOARD
SET Index TO 0
SET Found TO FALSE
WHILE Index < LENGTH (Numbers) AND NOT Found DO
    IF Numbers[Index] = Target THEN
        SET Found TO TRUE
    ELSE
        SET Index TO Index + 1
    END IF
END WHILE
IF Found THEN
    SEND 'Found at position ' & Index TO DISPLAY
ELSE
    SEND 'Not in the list' TO DISPLAY
END IF
```
:::

::: python
```python inputs=42
numbers = [17, 8, 42, 23, 4]
target = int(input("Find: "))
index = 0
found = False
while index < len(numbers) and not found:
    if numbers[index] == target:
        found = True
    else:
        index = index + 1
if found:
    print("Found at position", index)
else:
    print("Not in the list")
```
:::

## Binary search
The list must be **in order**. Look at the middle item. If it is too big, throw away the top half. If it is too small, throw away the bottom half. Repeat with what is left.

Each look halves the list, so 1000 items need at most 10 looks. A linear search might need 1000.

## Bubble sort
Compare each pair of neighbours and swap them if they are in the wrong order. After one pass the largest item is at the end. Repeat until a pass makes no swaps.

::: others
```pseudocode
DECLARE Numbers : ARRAY[1:5] OF INTEGER
DECLARE Index, Last, Temp : INTEGER
DECLARE Swapped : BOOLEAN
Numbers[1] <- 17
Numbers[2] <- 8
Numbers[3] <- 42
Numbers[4] <- 23
Numbers[5] <- 4
Last <- 4
REPEAT
    Swapped <- FALSE
    FOR Index <- 1 TO Last
        IF Numbers[Index] > Numbers[Index + 1] THEN
            Temp <- Numbers[Index]
            Numbers[Index] <- Numbers[Index + 1]
            Numbers[Index + 1] <- Temp
            Swapped <- TRUE
        ENDIF
    NEXT Index
    Last <- Last - 1
UNTIL NOT Swapped OR Last = 0
FOR Index <- 1 TO 5
    OUTPUT Numbers[Index]
NEXT Index
```
:::

::: pearson
```pearson
SET Numbers TO [17, 8, 42, 23, 4]
REPEAT
    SET Swapped TO FALSE
    FOR Index FROM 0 TO LENGTH (Numbers) - 2 DO
        IF Numbers[Index] > Numbers[Index + 1] THEN
            SET Temp TO Numbers[Index]
            SET Numbers[Index] TO Numbers[Index + 1]
            SET Numbers[Index + 1] TO Temp
            SET Swapped TO TRUE
        END IF
    END FOR
UNTIL NOT Swapped
SEND Numbers TO DISPLAY
```
:::

::: python
```python
numbers = [17, 8, 42, 23, 4]
swapped = True
while swapped:
    swapped = False
    for index in range(len(numbers) - 1):
        if numbers[index] > numbers[index + 1]:
            numbers[index], numbers[index + 1] = numbers[index + 1], numbers[index]
            swapped = True
print(numbers)
```
:::

::: others python
## Insertion sort
Take the items one at a time and slide each into its place among those already sorted, like arranging cards in your hand. It is quick when the list is nearly in order.


:::

::: pearson

:::## Merge sort
Split the list in half again and again until each part has one item. Then merge the parts in pairs, always taking the smaller front item. It is much faster than bubble sort on a long list, but needs extra memory for the merged copies.

# Terms
Linear search :: Checks each item in turn until the target is found or the list ends.
Binary search :: Repeatedly halves an ordered list by checking its middle item.
Bubble sort :: Compares neighbours and swaps them until a pass makes no swaps.
[others python] Insertion sort :: Puts each item into its correct place among those already sorted.
Merge sort :: Splits a list into single items, then merges them back in order.

# Quiz
? What must be true before you can use a binary search?
+ The list is in order
- The list has an even number of items
- The list contains only numbers
- The target is in the list
! Otherwise you can't tell which half to throw away.
? A bubble sort makes its first pass on 5, 1, 4, 2. What is the list afterwards?
+ 1, 4, 2, 5
- 1, 2, 4, 5
- 1, 5, 4, 2
- 5, 4, 2, 1
! The 5 swaps with 1, then 4, then 2.
? Why does a bubble sort use a temporary variable?
+ So that a value isn't lost during a swap
- To count the passes
- To store the sorted list
- To hold the length of the list
! Writing over one item without a copy would lose it.
? At most how many looks does a binary search need for 1000 items?
+ 10
- 500
- 1000
- 32
! Halving 1000 ten times leaves less than one item, because 2 to the power of 10 is 1024.
