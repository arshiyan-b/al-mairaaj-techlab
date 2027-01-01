---
title: Compression
summary: Make files smaller with lossy and lossless methods, and choose the right one.
---

Compression makes a file smaller, so it takes up less storage, is quicker to send and uses less bandwidth.

## Lossy
**Lossy** compression removes data for good. It takes out detail that people are unlikely to notice, such as very high sounds or tiny differences in colour. JPEG images, MP3 sound and MP4 video are lossy. The files become much smaller, but the original can never be rebuilt.

## Lossless
**Lossless** compression rewrites the data more briefly, and the original can be rebuilt exactly. Use it for anything that would break if one bit changed: a program, a document or a spreadsheet.

## Run-length encoding
**Run-length encoding** (RLE) is a lossless method. It replaces a run of repeated values with one copy and a count.

| Original | Compressed |
| WWWWWWBBBWW | 6W 3B 2W |

RLE works well on images with large areas of one colour. On data with few repeats it can make the file larger, because every single value now needs a count as well.

```python
text = "WWWWWWBBBWW"
result = ""
count = 1
for i in range(1, len(text) + 1):
    if i < len(text) and text[i] == text[i - 1]:
        count += 1
    else:
        result += str(count) + text[i - 1]
        count = 1
print(result)
```

# Terms
Lossy compression :: Makes a file smaller by permanently removing data.
Lossless compression :: Makes a file smaller in a way that lets the original be rebuilt exactly.
Run-length encoding :: Stores a repeated value once, with the number of times it repeats.
Bandwidth :: The amount of data that can be sent over a connection in a given time.

# Quiz
? Which file must be compressed with a lossless method?
+ A program's source code
- A holiday photo for social media
- A song for streaming
- A video call
! Losing even one character could stop the program working.
? What does run-length encoding turn AAAABB into?
+ 4A 2B
- A4B
- 2A 4B
- AB
! There are four As in a row, then two Bs.
? When does run-length encoding work badly?
+ When the data has few repeated values in a row
- When the image is mostly one colour
- When the file is very large
- When the data is binary
! Each value then needs a count of 1, which makes the file longer.
? Why is an MP3 smaller than the original recording?
+ Sounds that people are unlikely to hear have been removed
- It is stored in hexadecimal
- It is played at a lower volume
- Every second sample is swapped for a zero
! MP3 is lossy. It discards sound that the human ear barely notices.
