---
title: Networks and network hardware
summary: LANs and WANs, topologies, and what each box on the network does.
sims: network-topologies
---

A **network** is two or more devices connected so they can share data and hardware.

## Size
- A **LAN** (local area network) covers a small area such as a school. The organisation usually owns its cables and equipment.
- A **WAN** (wide area network) covers a large area and often joins LANs together, using lines that belong to telecom companies. The internet is the largest WAN.

## Client-server and peer-to-peer
- In a **client-server** network, a central server stores files, manages accounts and makes backups. It is easier to keep secure, but everyone is affected if the server fails.
- In a **peer-to-peer** network, every computer is equal and shares its own files. It is cheap and simple, but harder to manage as it grows.

## Topologies
| Topology | Layout | Good points | Weak points |
| Bus | Every device on one main cable | Uses little cable | The network fails if the main cable breaks, and data can collide |
| Star | Every device has its own cable to a central switch | One broken cable affects one device | The network fails if the switch fails |
| Ring | Each device joins the next, in a loop | No collisions, as data goes one way round | One break can stop a simple ring |
| Mesh | Devices have several links to each other | Very reliable, with many routes | Uses a lot of cable and hardware |

## Hardware
- A **network interface card** (NIC) connects a device to a network. It is made with a **MAC address**.
- A **switch** joins the devices in a LAN and sends data only to the device it is meant for.
- A **router** joins networks together, sends packets towards their destination and can assign IP addresses.
- A **wireless access point** lets devices join by Wi-Fi.

## Addresses
| | MAC address | IP address |
| Given by | The maker of the network card | The network, often by the router |
| Can it change? | Usually stays the same | Yes. It can be static or dynamic |
| Looks like | 00-1A-C2-7B-00-47 | 192.168.1.14 (IPv4) |

IPv4 addresses have 32 bits. There aren't enough of them for every device, so **IPv6** uses 128 bits, written in hexadecimal.

# Terms
LAN :: A network covering a small area, such as one building.
WAN :: A network covering a large area, often joining LANs together.
Topology :: The layout of the connections in a network.
MAC address :: An address given to a network card by its maker.
IP address :: An address given to a device on a network, used to send packets to it.
Switch :: Joins devices in a LAN and sends data only to the right one.

# Quiz
? In a star network, one computer's cable breaks. What happens?
+ Only that computer loses its connection
- The whole network stops
- Data travels round the other way
- The switch gives it a new MAC address
! Each device has its own cable to the switch.
? Which device joins two networks together?
+ Router
- Switch
- Network interface card
- Access point
! A switch joins devices inside one network.
? Which address is given to a device's network card by its maker?
+ MAC address
- IPv4 address
- IPv6 address
- Web address
! IP addresses come from the network, so they can change.
? Why was IPv6 introduced?
+ There aren't enough IPv4 addresses
- IPv4 can't be used on a LAN
- MAC addresses ran out
- IPv6 addresses are shorter
! IPv6 has 128 bits instead of 32, so there are vastly more addresses.
