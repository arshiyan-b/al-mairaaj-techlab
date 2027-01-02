---
title: Databases and SQL
summary: Tables, keys and relationships, and asking questions with SELECT.
tools: sql
---

A **database** is an organised store of data. In a **relational** database, data is kept in tables.

- A **record** is one row: everything about one thing.
- A **field** is one column: one piece of information.
- A **primary key** is a field that is different for every record, so it picks out exactly one.
- A **foreign key** is a field that holds the primary key of another table. It links the two.

Names make poor primary keys, because two students can share one.

## Relationships
| Kind | Example |
| One-to-one | A student and their library card |
| One-to-many | One class has many students |
| Many-to-many | Students and subjects. It needs a third table in between |

## Asking questions with SQL
The practice database has two tables, `Student` and `Class`.

```sql
SELECT Name, City, Mark
FROM Student
WHERE Mark >= 70 AND City = 'Karachi'
ORDER BY Mark DESC;
```

| Part | Job |
| SELECT | The fields to show. `*` means all of them |
| FROM | The table |
| WHERE | Which records to include |
| ORDER BY | The order, ASC or DESC |

Put quotation marks round text, but not round numbers.

## Totals and counts
```sql
SELECT City, COUNT(*) AS Students, AVG(Mark) AS Average
FROM Student
GROUP BY City;
```

`SUM` adds up the values in a field and `COUNT` counts records.

## Joining tables
A join puts matching records from two tables together, using the foreign key.

```sql
SELECT Student.Name, Class.Teacher
FROM Student
INNER JOIN Class ON Student.ClassID = Class.ClassID
ORDER BY Student.Name;
```

::: others
CAIE O Level and IGCSE use one table, so you don't need joins for those.
:::

## Changing data
```sql
INSERT INTO Student (StudentID, Name, City, Mark, ClassID)
VALUES (21, 'Zoya', 'Multan', 88, 1);

UPDATE Student SET Mark = 90 WHERE StudentID = 21;

SELECT * FROM Student WHERE StudentID = 21;
```

Leaving WHERE out of an UPDATE or DELETE changes **every** record.

# Terms
Record :: One row in a table, holding the data about one thing.
Field :: One column in a table, holding one piece of information.
Primary key :: A field whose value is different for every record.
Foreign key :: A field that holds the primary key of another table, to link them.
Query :: A question asked of a database.
SQL :: Structured Query Language, used to work with databases.

# Quiz
? Which field makes the best primary key for a table of students?
+ StudentID
- FirstName
- DateOfBirth
- City
! It is different for every student. The others can repeat.
? Which SQL lists the names of students from Lahore?
+ SELECT Name FROM Student WHERE City = 'Lahore';
- SELECT Lahore FROM Student;
- FROM Student SELECT Name IF City = 'Lahore';
- SELECT Name WHERE Student = 'Lahore';
! SELECT the field, FROM the table, WHERE the condition is true.
? What is a foreign key?
+ A field that holds the primary key of another table
- A key that encrypts a table
- The second most important field in a table
- A field that is always empty
! It is how one table refers to a record in another.
? What does DELETE FROM Student; do?
+ Deletes every record in the table
- Deletes the first record
- Shows an error because WHERE is missing
- Deletes the newest record
! WHERE is optional, so without it every record matches.
