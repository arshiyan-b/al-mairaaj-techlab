---
title: Text, sound and images
summary: How characters, sound waves and pictures become binary, and how to work out a file's size.
---

## Text
Every character has a number, set by a **character set**. ASCII uses 7 bits, which is enough for 128 characters. Unicode uses more bits per character, so it can include Urdu, Arabic, Chinese and emoji, but its files can be larger.

In ASCII, A is 65, B is 66 and so on, and the small letters start at a = 97. Because the codes are in order, a program can sort words by comparing them.

## Sound
A sound wave is **analogue**: it changes smoothly. To store it, the computer measures its height at regular moments. Each measurement is a **sample**.

- **Sample rate** is how many samples are taken each second, in hertz.
- **Sample resolution** is how many bits store each sample.

Raising either one makes the recording closer to the real sound, and the file larger.

## Images
A bitmap image is a grid of **pixels**, and each pixel's colour is a binary number.

- **Resolution** is the number of pixels, for example 1920 × 1080.
- **Colour depth** is the number of bits for each pixel. With n bits you can have 2ⁿ colours, so 8 bits give 256.

## Working out file size
- Image size in bits = width × height × colour depth
- Sound size in bits = sample rate × sample resolution × seconds (× 2 for stereo)

An image of 1000 × 800 pixels with a colour depth of 16 bits needs 1000 × 800 × 16 = 12 800 000 bits. Divide by 8 for 1 600 000 bytes, then by 1024 for **1562.5 KiB**.

# Terms
Character set :: All the characters a computer can use, each with its own binary code.
Sample rate :: The number of sound samples taken each second.
Sample resolution :: The number of bits used to store each sound sample.
Pixel :: The smallest dot of colour in an image.
Colour depth :: The number of bits used to store the colour of one pixel.

# Quiz
? An image uses 4 bits for each pixel. How many colours can it have?
+ 16
- 4
- 8
- 32
! 2 to the power of 4 is 16.
? What is the advantage of Unicode over ASCII?
+ It can represent characters from many more languages
- Its files are always smaller
- It needs only 7 bits for each character
- It stores text as an image
! ASCII has only 128 characters. Unicode has room for the world's scripts.
? What happens when the sample rate of a recording is doubled?
+ The sound is more accurate and the file is about twice as large
- The sound plays twice as fast
- The file is half the size
- The sound becomes louder
! Twice as many samples are stored for each second.
? How many bytes does a 100 × 100 image with a colour depth of 8 bits need?
+ 10 000
- 80 000
- 1 250
- 800
! 100 × 100 × 8 = 80 000 bits, and 80 000 ÷ 8 = 10 000 bytes.
