---
title: Finding errors in data
summary: Parity, checksums, check digits and ARQ, with a worked example of each.
---

Interference can flip a bit on its way down a cable or through the air. These methods let the receiver notice.

## Parity check
The devices agree on **even** or **odd** parity. The sender adds one **parity bit** to each byte so that the number of 1s is even (or odd). The receiver counts them.

With even parity, the 7 bits 1011001 have four 1s, which is already even, so the parity bit is 0. The byte sent is 01011001.

A parity check misses the error if two bits are flipped, because the count is even again.

## Parity block
Send several bytes with a **parity byte** at the end that checks each column. If one bit flips, its row and its column are both wrong. Where they cross is the faulty bit, so it can be corrected.

## Checksum
The sender does a calculation on a whole block of data and sends the answer, called the **checksum**, with it. The receiver does the same calculation. If the answers differ, the data has changed.

## Echo check
The receiver sends the data back and the sender compares it with the original. It uses twice as much transmission, and it can't tell which journey caused the error.

## Automatic repeat request
**ARQ** makes sure data gets there. The receiver sends an **acknowledgement** when a packet arrives safely. If the sender hears nothing before its **timeout**, it sends the packet again.

## Check digit
A **check digit** is the last digit of a number such as an ISBN or a barcode, worked out from the other digits. It catches mistakes made when someone types the number, such as swapping two digits.

# Terms
Parity bit :: An extra bit that makes the number of 1s in a byte even or odd.
Checksum :: A value calculated from a block of data and sent with it, to check that the data hasn't changed.
Check digit :: A final digit calculated from the others, used to catch typing mistakes.
ARQ :: Automatic repeat request. Data is sent again if no acknowledgement arrives in time.
Timeout :: How long the sender waits for an acknowledgement before sending again.

# Quiz
? Even parity is used. Which byte has an error?
+ 10110101
- 11000011
- 10011001
- 00000000
! It has five 1s, which is odd. The others have an even number of 1s.
? When does a parity check miss an error?
+ When two bits in the byte have flipped
- When one bit has flipped
- When the parity bit is 1
- When the byte is all zeros
! Two flips leave the count of 1s even or odd as it was before.
? What does the sender do in ARQ if no acknowledgement arrives in time?
+ Sends the data again
- Deletes the data
- Changes to odd parity
- Sends a check digit
! That is the "repeat request" in the name.
? Which method is meant for mistakes made when a person types a number?
+ Check digit
- Parity bit
- Echo check
- ARQ
! Barcodes, ISBNs and account numbers use one.
