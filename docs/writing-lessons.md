# Writing lessons

A lesson is one text file in `src/content/lessons`. The file name is its slug: `cpu.md` is the lesson `cpu`.

One lesson can serve every board. You write it once, then link it from each syllabus that covers it.

## The file

```
---
title: Stacks and queues
summary: One sentence shown under the title.
tools: python, pseudocode
sims: packet-switching
---

Notes go here.

# Terms
Stack :: Last in, first out.

# Quiz
? The question
+ The right answer
- A wrong answer
- A wrong answer
- A wrong answer
! Why the right answer is right.
```

`tools` and `sims` are optional. Their names are the slugs in `src/data/tools.js`. Quiz answers are shuffled, so the right one can always go first.

## Notes

| Write | To get |
| --- | --- |
| `## Heading` | A heading |
| `- item` | A bulleted list |
| `1. item` | Numbered steps |
| `> text` | A highlighted box |
| `**word**` | Bold |
| `\| a \| b \|` | A table. The first row is the heading |

A code block names its language, and can list the inputs it needs:

    ```pseudocode inputs=5,12,0
    INPUT Number
    ```

The languages are `pseudocode` (Cambridge), `pearson`, `python`, `sql`, `html`, `javascript` and `logic`. Each gets a button that opens it in the matching tool.

## Different boards, different pseudocode

Pearson 4CP0 has its own pseudocode. Wrap anything that only some students should see:

    ::: pearson
    ```pearson
    SET Total TO 0
    ```
    :::

    ::: others
    ```pseudocode
    Total <- 0
    ```
    :::

Pearson's A Level and ICT subjects use `::: python` in the same way. Name several with spaces: `::: pearson python`.

A term or quiz question can start with `[pearson]` or `[others]` for the same reason. A subject chooses its side with `dialect` in `src/data/courses.js`.

## Adding a playground program

Add it to `src/data/pearsonExamples.js`. Write your own program: exam questions belong to Pearson. `npm test` runs every one.

## Linking it to a syllabus

In `src/data/courses.js`, add the slug after the syllabus point:

```
10.4 Introduction to abstract data types (ADT) > stacks-and-queues
```

Only link a lesson that really covers the point. Students see the link as "this is on your syllabus".

## Checking

`npm test` checks that every link has a lesson, each question has one right answer out of four, and every pseudocode and Python example runs.
