---
title: Encryption
summary: Keep data unreadable to anyone without the key, with symmetric and asymmetric methods.
---

**Encryption** scrambles data so that it means nothing to someone who intercepts it. It doesn't stop the data being stolen. It stops the thief from understanding it.

- **Plaintext** is the original message.
- **Ciphertext** is the scrambled version.
- A **key** is the value the encryption algorithm uses to scramble or unscramble it.

## Symmetric encryption
The same key encrypts and decrypts. It is fast, but both people need the key, so it has to be shared safely. Anyone who gets the key can read everything.

A Caesar cipher is a very simple example. Here the key is how many places each letter moves.

```python inputs=MEET AT NOON
message = input("Message: ")
key = 3
secret = ""
for letter in message:
    if letter.isalpha():
        secret += chr((ord(letter.upper()) - 65 + key) % 26 + 65)
    else:
        secret += letter
print(secret)
```

There are only 25 useful keys, so a computer can try them all at once. Real encryption uses keys so long that this would take far too much time.

## Asymmetric encryption
Each person has two keys that work as a pair.

- The **public key** can be given to anyone. It encrypts.
- The **private key** is never shared. It decrypts.

To send Sara a message, encrypt it with Sara's public key. Only Sara's private key can open it, so no secret key ever has to be sent.

Asymmetric encryption is slower. Secure websites use it at the start, to agree on a symmetric key, then use that key for the rest of the visit.

## Making a key stronger
A longer key has more possible values. Each extra bit doubles the number of keys an attacker would have to try.

# Terms
Plaintext :: Data before it is encrypted.
Ciphertext :: Data after it is encrypted.
Symmetric encryption :: The same key encrypts and decrypts.
Asymmetric encryption :: A public key encrypts and a matching private key decrypts.
Public key :: The key that can be shared with anyone.
Private key :: The key that its owner keeps secret.

# Quiz
? Ali wants to send Sara a secret message with asymmetric encryption. Which key does he use?
+ Sara's public key
- Sara's private key
- Ali's private key
- Ali's public key
! Only Sara's private key can undo her public key.
? What is the main weakness of symmetric encryption?
+ The key has to be shared, so it could be intercepted
- It is too slow for large files
- It needs two different keys
- The ciphertext can't be decrypted
! Anyone who gets hold of the one key can read the messages.
? Does encryption stop data being intercepted?
+ No, but the data is meaningless without the key
- Yes, it hides the data from the network
- Yes, it makes the data impossible to copy
- No, and it has no effect on the data
! Examiners look for this point: the data can still be taken, but not understood.
? A key gets one bit longer. What happens to the number of possible keys?
+ It doubles
- It goes up by one
- It halves
- It stays the same
! Every existing key can now end in a 0 or a 1.
