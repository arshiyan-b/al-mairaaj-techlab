---
title: Normalisation
summary: Move a messy table through first, second and third normal form.
tools: sql
---

**Normalisation** organises tables so that each fact is stored once. Repeated data wastes space, and it can disagree with itself when one copy is changed and another isn't.

## The starting point
| OrderID | Customer | City | Items |
| 1 | Ali | Karachi | Pen × 2, Ruler × 1 |
| 2 | Sara | Lahore | Pen × 5 |

## First normal form (1NF)
Each field holds **one** value, there are no repeating groups, and there is a primary key. Give each item its own row. The key is now OrderID and Item together, which is a **composite key**.

| OrderID | Item | Quantity | Customer | City |
| 1 | Pen | 2 | Ali | Karachi |
| 1 | Ruler | 1 | Ali | Karachi |
| 2 | Pen | 5 | Sara | Lahore |

## Second normal form (2NF)
It is in 1NF, and every other field depends on the **whole** key. Customer depends only on OrderID, which is half of the key. Move it out:

- Order (**OrderID**, Customer, City)
- OrderItem (**OrderID, Item**, Quantity)

A table in 1NF whose key is a single field is already in 2NF.

## Third normal form (3NF)
It is in 2NF, and no field depends on another field that isn't the key. City depends on Customer, not on the order. Move it out too:

- Customer (**CustomerID**, Name, City)
- Order (**OrderID**, CustomerID)
- OrderItem (**OrderID, Item**, Quantity)

A way to remember it: every field depends on the key, the whole key, and nothing but the key.

## Is it worth it?
Each fact is now stored once, so a change is made in one place and the data can't disagree. The cost is more tables, and queries that have to join them.

# Terms
Normalisation :: Organising tables so that each fact is stored only once.
First normal form :: One value in each field, no repeating groups, and a primary key.
Second normal form :: In 1NF, and every non-key field depends on the whole key.
Third normal form :: In 2NF, and no non-key field depends on another non-key field.
Composite key :: A primary key made from more than one field.

# Quiz
? A field holds "Pen, Ruler, Eraser". Which form does this break?
+ First normal form
- Only second normal form
- Only third normal form
- None of them
! Each field must hold one value.
? A table's key is OrderID and Item. CustomerName depends only on OrderID. What is this?
+ A partial dependency, which breaks 2NF
- A repeating group, which breaks 1NF
- A foreign key
- Third normal form
! The field depends on only part of the key.
? A table has StudentID (key), ClassID and ClassTeacher. Why isn't it in 3NF?
+ ClassTeacher depends on ClassID, which isn't the key
- StudentID can't be a key
- It has too many fields
- ClassID should be encrypted
! Move ClassID and ClassTeacher to a Class table.
? What is the main benefit of normalisation?
+ Each fact is stored once, so the data stays consistent
- Every query becomes shorter
- Fewer tables are needed
- No primary keys are needed
! It usually means more tables, not fewer.
