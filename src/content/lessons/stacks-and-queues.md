---
title: Stacks, queues and linked lists
summary: Three abstract data types, how their pointers move, and where they are used.
tools: python, pseudocode
---

An **abstract data type** (ADT) is a collection of data together with the operations you can do on it. It says what it does, not how it is built.

## Stack
A **stack** is last in, first out (**LIFO**), like a pile of plates.

- **Push** adds an item to the top.
- **Pop** removes the item at the top.

Check that the stack isn't full before a push, or empty before a pop. One pointer marks the top.

Stacks are used for undo, for the back button in a browser, and to remember where to return to when subprograms call each other.

::: others
```pseudocode
DECLARE Stack : ARRAY[1:5] OF STRING
DECLARE Top : INTEGER
Top <- 0

PROCEDURE Push(Item : STRING)
    IF Top = 5 THEN
        OUTPUT "The stack is full"
    ELSE
        Top <- Top + 1
        Stack[Top] <- Item
    ENDIF
ENDPROCEDURE

PROCEDURE Pop()
    IF Top = 0 THEN
        OUTPUT "The stack is empty"
    ELSE
        OUTPUT "Removed ", Stack[Top]
        Top <- Top - 1
    ENDIF
ENDPROCEDURE

CALL Push("Home")
CALL Push("Courses")
CALL Push("Physics")
CALL Pop()
CALL Pop()
```
:::

::: python
```python
SIZE = 5
stack = [None] * SIZE
top = -1

def push(item):
    global top
    if top == SIZE - 1:
        print("The stack is full")
    else:
        top = top + 1
        stack[top] = item

def pop():
    global top
    if top == -1:
        print("The stack is empty")
    else:
        print("Removed", stack[top])
        top = top - 1

push("Home")
push("Courses")
push("Physics")
pop()
pop()
```
:::

## Queue
A **queue** is first in, first out (**FIFO**), like a line at a shop.

- **Enqueue** adds an item at the rear.
- **Dequeue** removes the item at the front.

It needs two pointers, front and rear. A **circular queue** goes back to the start of the array when it reaches the end, so the empty spaces at the front are used again.

Queues are used for print jobs and for keys waiting to be processed.

```python
from collections import deque

jobs = deque()
jobs.append("Report")
jobs.append("Photo")
jobs.append("Poster")
print("Printing", jobs.popleft())
print("Waiting:", list(jobs))
```

## Linked list
A **linked list** is made of **nodes**. Each holds some data and a pointer to the next node. The last pointer is null.

To insert an item, change two pointers. Nothing has to be shuffled along, as it would in an array. To find an item, though, you have to follow the pointers from the start.

# Terms
Abstract data type :: A collection of data and the operations that can be done on it.
Stack :: Last in, first out. Items are added and removed at the top.
Queue :: First in, first out. Items join at the rear and leave from the front.
Push and pop :: Adding an item to a stack, and removing one.
Node :: One item in a linked list, with its data and a pointer to the next.
Circular queue :: A queue that reuses the start of its array when it reaches the end.

# Quiz
? A, B and C are pushed on a stack in that order. Which comes off first?
+ C
- A
- B
- All three together
! A stack is last in, first out.
? Which is best for print jobs that must be printed in the order they arrive?
+ Queue
- Stack
- Linked list with no pointers
- Binary search
! The first job in should be the first out.
? What must you check before popping an item?
+ The stack isn't empty
- The stack isn't full
- The items are in order
- The stack holds only numbers
! There would be nothing to remove.
? What is an advantage of a linked list over an array?
+ Items can be inserted without moving the others
- Any item can be reached directly by its index
- It needs no extra memory
- It is always in alphabetical order
! Only the pointers change.
