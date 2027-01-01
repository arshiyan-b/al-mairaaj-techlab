---
title: Programming languages and translators
summary: High-level and low-level languages, and how compilers, interpreters and assemblers turn them into machine code.
---

## Levels of language
A processor only understands **machine code**, which is binary.

- A **low-level language** is close to the hardware. Assembly language uses short words such as LDA and ADD, and each one usually matches one machine code instruction. It is hard to write and works on one kind of processor, but it can control the hardware exactly and use very little memory.
- A **high-level language** such as Python, JavaScript or C is closer to English. It is easier to write, read and fix, and the same program can run on different computers. It has to be translated first.

## Translators
| Translator | What it does |
| Compiler | Translates a whole high-level program into machine code before it runs, and makes an executable file |
| Interpreter | Translates and runs a high-level program one line at a time |
| Assembler | Translates assembly language into machine code |

## Compiler or interpreter?
- An **interpreter** stops at the first error, so it is handy while you are writing and testing. The program can't run without the interpreter, and users can see the source code.
- A **compiler** lists the errors after checking the whole program. The finished file runs quickly, doesn't need the compiler and doesn't show the source code, so it suits a program you are giving to other people. Each change means compiling again.

## Integrated development environment
An **IDE** is a program for writing programs. It usually has:

- A code editor with colours, auto-completion and auto-correction
- A translator to run the program
- Error diagnostics that show where a mistake is
- Debugging tools such as breakpoints, stepping through a line at a time, and a window showing the variables

# Terms
Machine code :: Binary instructions that a processor can run directly.
Assembly language :: A low-level language that uses short words for machine code instructions.
Compiler :: Translates a whole high-level program into an executable file.
Interpreter :: Translates and runs a high-level program one line at a time.
Assembler :: Translates assembly language into machine code.
IDE :: Software with an editor, translator and debugging tools for writing programs.

# Quiz
? Which translator stops at the first error it meets while running the program?
+ Interpreter
- Compiler
- Assembler
- Code editor
! It translates line by line, so it only finds an error when it gets there.
? A company wants to sell a program without showing its source code. What should it use?
+ A compiler
- An interpreter
- An assembler for each customer
- A debugger
! A compiler makes an executable file that runs without the source code.
? Why might a programmer choose assembly language?
+ To control the hardware directly with very little memory
- To write the program more quickly
- To run it on any kind of processor
- To avoid needing a translator
! Assembly language is hard to write and tied to one processor, but it is precise.
? Which is a feature of an IDE?
+ Breakpoints
- An accumulator
- A parity bit
- A payload
! A breakpoint pauses the program at a chosen line so you can check its variables.
