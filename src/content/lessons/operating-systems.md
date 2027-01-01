---
title: Operating systems and interrupts
summary: What system software does, and what happens when a device needs the processor's attention.
---

## Two kinds of software
- **System software** runs the computer. It includes the operating system and utility programs such as a virus checker or a backup tool.
- **Application software** does a job for the user, such as a word processor, a browser or a game.

The **operating system** runs on the **firmware**, which runs on the hardware. Applications run on the operating system.

## What an operating system does
- Gives the user an **interface**
- **Manages files**: saving, opening, renaming, deleting and moving them
- **Manages memory**: decides which program gets which part of RAM, and keeps them apart
- **Handles multitasking**: shares the processor's time between programs
- **Manages peripherals** using device drivers
- **Manages user accounts** and security
- **Handles interrupts**

## Interfaces
| Interface | Good points | Weak points |
| Graphical (GUI) | Easy to learn, with icons and menus | Uses more memory and processing |
| Command line (CLI) | Quick and powerful for experts, uses few resources | Commands must be learned and typed exactly |

## Interrupts
An **interrupt** is a signal to the processor that something needs its attention. It can come from hardware, such as a key press or a printer out of paper, or from software, such as a division by zero.

1. The processor finishes its current fetch-decode-execute cycle and checks for interrupts.
2. If one has a high enough priority, the contents of the registers are saved.
3. The right **interrupt service routine** runs and deals with it.
4. The registers are restored and the program carries on where it stopped.

## Buffers
A **buffer** is a part of memory that holds data while it moves between two devices that work at different speeds. The processor can fill a printer's buffer and carry on working. When the buffer is empty, the printer sends an interrupt to ask for more.

# Terms
Operating system :: The software that manages a computer's hardware and runs its applications.
Interrupt :: A signal telling the processor that something needs its attention.
Interrupt service routine :: The code that deals with one kind of interrupt.
Buffer :: Memory that holds data while it moves between devices of different speeds.
Utility software :: System software that does a maintenance job, such as backup or virus checking.
Firmware :: Software stored permanently in hardware, such as the instructions that start a computer.

# Quiz
? Which of these is application software?
+ A spreadsheet
- A device driver
- A virus checker
- An operating system
! The others help to run the computer, so they are system software.
? What does the processor save before it deals with an interrupt?
+ The contents of its registers
- The user's open documents
- The whole of RAM
- The interrupt service routine
! It needs them to carry on with the program afterwards.
? Why does a printer have a buffer?
+ It prints much more slowly than the computer sends data
- It needs to keep a copy of every page
- It can't be connected without one
- It makes the paper move faster
! The processor can then do other work while the printer catches up.
? Which task belongs to the operating system?
+ Sharing memory between programs
- Editing a photo
- Writing a letter
- Translating a program into machine code
! Translation is done by a compiler, interpreter or assembler.
