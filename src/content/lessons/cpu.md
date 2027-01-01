---
title: Inside the processor
summary: Registers, buses and the fetch-decode-execute cycle, one step at a time.
---

The **central processing unit** (CPU) carries out instructions. In the **Von Neumann** design, programs and data are held together in the same memory, and instructions are fetched one at a time.

## The parts
- **Arithmetic logic unit (ALU)**: does calculations and comparisons.
- **Control unit (CU)**: decodes instructions and sends the control signals that run everything else.
- **Registers**: tiny, very fast stores inside the CPU, each with one job.

| Register | What it holds |
| Program counter (PC) | The address of the next instruction |
| Memory address register (MAR) | The address being read from or written to |
| Memory data register (MDR) | The data or instruction just read, or about to be written |
| Current instruction register (CIR) | The instruction being decoded and executed |
| Accumulator (ACC) | The result of a calculation |

## The buses
- **Address bus**: carries addresses from the CPU to memory, in one direction.
- **Data bus**: carries data and instructions in both directions.
- **Control bus**: carries control signals in both directions.

## The fetch-decode-execute cycle
1. The address in the PC is copied to the MAR.
2. The PC goes up by 1, ready for the next instruction.
3. The instruction at the address in the MAR is copied from memory into the MDR.
4. It is copied from the MDR to the CIR.
5. The control unit decodes it.
6. It is executed. A calculation uses the ALU, and the result goes to the accumulator.

## What makes a CPU faster
- **Clock speed**: more cycles each second. 3 GHz is 3 billion cycles a second.
- **Cores**: each core can run its own instructions. Doubling the cores doesn't always double the speed, because the cores have to communicate and not every program can be split up.
- **Cache**: very fast memory that keeps instructions and data the CPU uses often, so it goes to the slower main memory less.

# Terms
ALU :: The part of the CPU that does arithmetic and logic.
Control unit :: The part of the CPU that decodes instructions and sends control signals.
Register :: A small, very fast store inside the CPU.
Program counter :: The register that holds the address of the next instruction.
Bus :: A set of wires that carries data, addresses or control signals.
Cache :: Fast memory that holds the instructions and data used most often.

# Quiz
? Which register holds the address of the next instruction?
+ Program counter
- Memory data register
- Accumulator
- Current instruction register
! Its address is copied to the MAR at the start of each fetch.
? Which bus carries signals in only one direction?
+ Address bus
- Data bus
- Control bus
- Cache bus
! Addresses only ever go from the CPU to memory.
? Where is an instruction held while it is being decoded?
+ Current instruction register
- Memory address register
- Arithmetic logic unit
- Program counter
! It is copied there from the MDR at the end of the fetch.
? Why might a quad-core CPU not run a program four times as fast as a single core?
+ The cores must communicate, and some tasks can't be split up
- Only one core can be switched on at a time
- Each core has a quarter of the clock speed
- The cache works with one core only
! Work that has to be done in order can't be shared between cores.
