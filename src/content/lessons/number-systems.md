---
title: Binary, denary and hexadecimal
summary: Convert between number bases, add binary numbers, and store negative ones.
tools: numbers
sims: binary-and-hexadecimal
---

A computer is built from switches that are either on or off, so everything it stores has to be written with two digits, 0 and 1. That is **binary**, or base 2. Everyday numbers are **denary**, or base 10.

## Binary to denary
Write the place values above the digits, then add up the ones that have a 1 under them.

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 | 0 |

128 + 16 + 8 + 4 = **156**.

## Denary to binary
Work from the left. Put a 1 under the largest place value that fits, subtract it, and carry on with what is left. For 156: 128 fits and leaves 28, 16 fits and leaves 12, 8 leaves 4, and 4 leaves 0.

## Hexadecimal
Base 16 uses 0 to 9, then A to F for 10 to 15. One hexadecimal digit stands for exactly four bits, so split the binary into fours:

| 1001 | 1100 |
| 9 | C |

So 10011100 is **9C**. People use hexadecimal for colour codes, MAC addresses and error codes because it is shorter than binary and easier to copy without a mistake.

## Adding binary numbers
Add from the right, as in denary. There are only four cases:

- 0 + 0 = 0
- 0 + 1 = 1
- 1 + 1 = 0, carry 1
- 1 + 1 + 1 = 1, carry 1

If two 8-bit numbers add up to more than 255, the answer needs a ninth bit that isn't there. That is an **overflow** error.

## Logical shifts
Moving every bit one place left multiplies by 2. Moving one place right divides by 2. Bits that fall off the end are lost, and zeros fill the gaps, so a shift can lose information.

## Multiplying and dividing
Binary long multiplication works as in denary, but each row is either 0 or a copy of the top number. For division, subtract the divisor wherever it fits and write 1, or write 0 where it doesn't.

## Negative numbers
In **two's complement**, the leftmost place value is negative. With 8 bits it is -128, so the range is -128 to 127. To make a number negative, flip every bit and add 1.

- 00000101 is 5
- Flip the bits: 11111010
- Add 1: 11111011, which is -128 + 64 + 32 + 16 + 8 + 2 + 1 = **-5**

# Terms
Bit :: One binary digit, 0 or 1.
Byte :: Eight bits.
Hexadecimal :: Base 16, using 0 to 9 and A to F.
Overflow :: The result is too large for the number of bits available.
Two's complement :: A way to store negative numbers by making the leftmost place value negative.

# Quiz
? What is 00101101 in denary?
+ 45
- 43
- 37
- 90
! 32 + 8 + 4 + 1 = 45.
? What is the denary number 200 in hexadecimal?
+ C8
- 8C
- B8
- D0
! 200 in binary is 1100 1000. 1100 is C and 1000 is 8.
? Two 8-bit numbers are added and the answer is 260. What happens?
+ Overflow, because 8 bits only reach 255
- The answer is stored correctly as 260
- The computer changes to hexadecimal
- The answer becomes negative two times 130
! The largest 8-bit number is 255, so 260 needs a ninth bit.
? What is -3 in 8-bit two's complement?
+ 11111101
- 10000011
- 11111100
- 00000011
! 3 is 00000011. Flip the bits to get 11111100, then add 1.
? Why do programmers write binary values in hexadecimal?
+ It is shorter and easier to read
- It takes up less memory inside the computer
- The processor works in hexadecimal
- It is more accurate than binary
! The computer still stores binary. Hexadecimal only helps people.
