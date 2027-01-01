---
title: Spreadsheet formulas
summary: Cell references, the functions exams ask for, and why some need a dollar sign.
---

A spreadsheet is a grid of **cells**. Each is named by its column letter and row number, such as B4. A **range** is a block of cells, such as B2:B10.

A **formula** starts with = and calculates a result. A **function** is a ready-made formula, such as SUM.

## Useful functions
| Function | What it gives |
| `=SUM(B2:B10)` | The total |
| `=AVERAGE(B2:B10)` | The mean |
| `=MAX(B2:B10)` and `=MIN(B2:B10)` | The largest and smallest |
| `=COUNT(B2:B10)` | How many cells hold numbers |
| `=COUNTA(A2:A10)` | How many cells aren't empty |
| `=COUNTIF(C2:C10,"Pass")` | How many match a condition |
| `=SUMIF(A2:A10,"Lahore",B2:B10)` | The total of B where A is Lahore |
| `=ROUND(B2,1)` | The number to 1 decimal place |
| `=INT(B2)` | The number rounded down to a whole number |
| `=IF(B2>=50,"Pass","Fail")` | One of two results |
| `=VLOOKUP(A2,F2:G6,2,FALSE)` | Finds A2 in the first column of F2:G6 and gives the value from column 2 |

FALSE at the end of VLOOKUP means an exact match.

## Relative and absolute references
When you copy a formula down, a **relative** reference such as B2 changes to B3, B4 and so on. An **absolute** reference such as $F$1 stays the same.

Say the tax rate is in F1. In C2, `=B2*$F$1` can be copied down: B2 changes for each row, and F1 doesn't. Without the dollar signs the second row would use F2, which is empty.

## Nested functions
You can put one function inside another:

`=IF(B2>=80,"A",IF(B2>=60,"B","C"))`

The spreadsheet tests the first condition, and only moves to the second if the first is false.

## Named ranges
Give a cell or range a name, such as Tax_Rate, and use it in formulas: `=B2*Tax_Rate`. It is easier to read, and it stays fixed when copied.

# Terms
Cell reference :: The column letter and row number that name a cell.
Range :: A block of cells, such as B2:B10.
Function :: A ready-made formula, such as SUM.
Relative reference :: A reference that changes when the formula is copied.
Absolute reference :: A reference that stays the same when copied, written with dollar signs.
Nested function :: A function used inside another function.

# Quiz
? =B2*$E$1 is in C2 and is copied to C3. What does C3 hold?
+ =B3*$E$1
- =B2*$E$1
- =B3*$E$2
- =C3*$E$1
! B2 is relative, so it moves down. $E$1 stays.
? Which counts the cells in D2:D20 that say Yes?
+ =COUNTIF(D2:D20,"Yes")
- =COUNT(D2:D20)
- =SUMIF(D2:D20,"Yes")
- =IF(D2:D20,"Yes")
! COUNT only counts numbers.
? B2 holds 55. What does =IF(B2>=60,"B","C") show?
+ C
- B
- 55
- FALSE
! 55 isn't 60 or more, so the second result is used.
? In =VLOOKUP(A2,F2:G6,2,FALSE), what does the 2 mean?
+ Give the value from the second column of F2:G6
- Look in row 2
- Find two matches
- Round to 2 decimal places
! Columns are counted from the left of the range.
