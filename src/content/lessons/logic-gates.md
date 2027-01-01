---
title: Logic gates
summary: Six gates, their truth tables, and turning a sentence into a circuit.
tools: logic
---

A **logic gate** takes binary inputs and gives one binary output.

| A | B | AND | OR | NAND | NOR | XOR |
| 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

- **NOT** has one input and reverses it.
- **AND** gives 1 only when both inputs are 1.
- **OR** gives 1 when at least one input is 1.
- **NAND** is AND followed by NOT.
- **NOR** is OR followed by NOT.
- **XOR** gives 1 when the inputs are different.

## Truth tables
List every combination of inputs by counting up in binary. Two inputs need 4 rows, three need 8, and n need 2ⁿ. For a longer expression, add a column for each gate on the way.

## From words to logic
> An alarm sounds (X = 1) if the system is on (A = 1) and either a door is open (B = 1) or a window is open (C = 1).

Find the joining words. The system must be on **and** something else, and that something is a door **or** a window:

```logic
X = A AND (B OR C)
```

Words such as "not", "is off" or "is closed" often mean a NOT gate. If a closed door is 0 and the sentence says "the door is not open", you need NOT B.

## Boolean algebra
At A Level, AND is written as a dot, OR as a plus, and NOT as a bar or an apostrophe. Useful rules:

- A + A.B = A
- A + A' = 1, and A.A' = 0
- De Morgan: (A.B)' = A' + B', and (A + B)' = A'.B'

Check any rule by making both truth tables. If they match, the expressions are equal.

# Terms
Logic gate :: A circuit that takes binary inputs and gives one binary output.
Truth table :: A table of the output for every combination of inputs.
NAND gate :: Gives 0 only when both inputs are 1.
NOR gate :: Gives 1 only when both inputs are 0.
XOR gate :: Gives 1 when the two inputs are different.

# Quiz
? Both inputs are 1. Which gate gives 1?
+ AND
- NAND
- NOR
- XOR
! XOR needs the inputs to be different.
? How many rows does a truth table with three inputs have?
+ 8
- 3
- 6
- 9
! 2 to the power of 3 is 8.
? A light is on when the switch is on and it is not daytime. S is the switch, D is daytime. Which is right?
+ S AND NOT D
- S OR NOT D
- NOT (S AND D)
- S XOR D
! Both things are needed, and the second is the opposite of D.
? By De Morgan, what is NOT (A OR B) equal to?
+ NOT A AND NOT B
- NOT A OR NOT B
- A AND B
- NOT A OR B
! The OR becomes AND, and each input is reversed.
