---
title: Memory and storage
summary: RAM and ROM, magnetic, optical and solid state storage, and the units that measure them.
sims: hard-disk, optical-storage
---

## Primary storage
The CPU can reach primary storage directly.

- **RAM** holds the programs and data in use now. It is **volatile**, so its contents are lost when the power goes off. It can be read and written.
- **ROM** holds the instructions that start the computer. It is **non-volatile**, and in normal use it can only be read.

## Secondary storage
Secondary storage keeps files when the computer is off. The CPU doesn't reach it directly: data is loaded into RAM first.

| Type | How it works | Good points | Weak points |
| Magnetic (hard disk) | Spinning platters, divided into tracks and sectors. An electromagnet on the read/write head changes and senses the magnetism | Large capacity, low cost for each gigabyte | Moving parts can be damaged if dropped |
| Optical (CD, DVD, Blu-ray) | A laser makes and reads pits and lands on the disc | Cheap to hand out | Small capacity, scratches easily |
| Solid state (SSD, USB drive) | Data is held by controlling the flow of electrons through transistors, in NAND or NOR flash | Fast, silent, no moving parts | Costs more, and wears out after many writes |

## Virtual memory
When RAM is full, the operating system moves pages of data that aren't needed right now to secondary storage, and brings them back when they are. This is **virtual memory**. It lets more programs stay open, but it is slow because secondary storage is slower than RAM.

## Cloud storage
Files are kept on servers in a data centre and reached over the internet. You can open them from any device and add space easily, but you need a connection and you are trusting someone else with your data.

## Units
| Unit | Size |
| 1 byte | 8 bits |
| 1 kibibyte (KiB) | 1024 bytes |
| 1 mebibyte (MiB) | 1024 KiB |
| 1 gibibyte (GiB) | 1024 MiB |
| 1 tebibyte (TiB) | 1024 GiB |

A kilobyte (KB) is 1000 bytes, although some books and older papers use it to mean 1024. Check which one your syllabus uses.

# Terms
RAM :: Volatile memory that holds the programs and data in use.
ROM :: Non-volatile memory that holds the instructions for starting the computer.
Volatile :: Loses its contents when the power is off.
Virtual memory :: Secondary storage used as extra RAM when RAM is full.
Secondary storage :: Storage that isn't directly accessed by the CPU and keeps data without power.

# Quiz
? Which store loses its contents when the computer is switched off?
+ RAM
- ROM
- Solid state drive
- Hard disk
! RAM is volatile. The others are not.
? Why is a solid state drive a good choice for a phone?
+ It has no moving parts, so it survives being dropped
- It is the cheapest storage for each gigabyte
- It is volatile
- It is read by a laser
! It is also small, light and quick, and uses little power.
? What does the laser in an optical drive read?
+ Pits and lands
- Tracks of magnetism
- Electrons in transistors
- Pages of RAM
! Pits and lands reflect the laser differently, and the drive turns that into 0s and 1s.
? When does a computer use virtual memory?
+ When RAM is full
- When the hard disk is full
- When the computer is first switched on
- When it connects to cloud storage
! Pages that aren't needed now are moved out of RAM to make space.
