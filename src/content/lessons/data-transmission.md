---
title: Sending data
summary: Packets, packet switching, and the different ways of sending bits between devices.
sims: packet-switching
---

## Packets
Data is broken into small **packets** before it is sent. Each packet has three parts:

- A **header** with the address it came from, the address it is going to, and its packet number
- A **payload**, which is the data itself
- A **trailer** with error-checking data and a marker for the end of the packet

## Packet switching
In **packet switching**, each packet is sent on its own. Routers choose a route for each one, so packets can take different routes and arrive in the wrong order. The receiver uses the packet numbers to put them back in order, and asks again for any that are missing.

If one route is busy or broken, packets go another way. The cost is that they have to be put back in order, and a poor connection causes delays.

In **circuit switching**, a path is set up between the two devices first and kept for the whole conversation. The data arrives in order, but nobody else can use that path, and if it breaks the connection is lost.

## Serial and parallel
- **Serial** sends one bit at a time down one wire. It is reliable over long distances.
- **Parallel** sends several bits at once down several wires. It is fast over short distances, but over longer ones the bits can arrive at slightly different times. This is called skew.

## Direction
- **Simplex**: one direction only, like a computer to a printer over an old cable.
- **Half-duplex**: both directions, but only one at a time, like a walkie-talkie.
- **Full-duplex**: both directions at once, like a phone call.

## USB
USB is a serial connection. It fits only one way or works either way round, the device is recognised automatically, and it can carry power. Its cables have a limited length.

# Terms
Packet :: A small unit of data sent over a network, with a header, payload and trailer.
Router :: A device that chooses the route for each packet and sends it on.
Packet switching :: Sending packets separately, each by its own route.
Circuit switching :: Setting up one path and keeping it for the whole transmission.
Full-duplex :: Data travels in both directions at the same time.
Skew :: Bits sent together arriving at slightly different times.

# Quiz
? Which part of a packet holds the packet number?
+ The header
- The payload
- The trailer
- The router
! The header has the addresses and the packet number.
? Why can packets arrive in the wrong order?
+ They can take different routes
- They are sent in a random order
- They are encrypted
- The payload changes size on the way
! In packet switching each packet finds its own way, and some routes are slower.
? Which is best for sending data over a long distance?
+ Serial, because there is no skew between wires
- Parallel, because it uses more wires
- Parallel, because it is always faster
- Simplex, because it needs no address
! With only one wire, the bits can't get out of step with each other.
? A walkie-talkie lets either person talk, but not both at once. What is this?
+ Half-duplex
- Simplex
- Full-duplex
- Parallel
! Both directions are possible, one at a time.
