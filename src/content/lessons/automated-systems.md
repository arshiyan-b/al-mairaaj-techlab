---
title: Sensors and automated systems
summary: How sensors, a microprocessor and actuators work together to monitor and control things.
---

An **automated system** does a job without a person controlling each step. It has three parts:

- **Sensors** measure something in the surroundings.
- A **microprocessor** decides what to do.
- **Actuators** make something move or change, such as a motor, a valve or a heater.

## Sensors
| Sensor | Example |
| Temperature | Central heating, a greenhouse |
| Moisture | Watering plants |
| Light | Street lights |
| Infra-red | A burglar alarm, automatic doors |
| Pressure | A burglar alarm, a weighbridge |
| pH | Checking soil or river water |
| Acoustic | Detecting breaking glass |
| Gas | Checking for a leak |

## Monitoring or control?
- **Monitoring** only records or warns. A weather station is an example.
- **Control** changes something as a result. An air conditioner is an example.

## Describing a control system
Exam questions often ask for this. The steps hardly change:

1. The sensor sends readings to the microprocessor all the time.
2. An analogue reading is changed to digital by an **analogue to digital converter** (ADC).
3. The microprocessor compares the reading with a stored value.
4. If it is outside the range, the microprocessor sends a signal to an actuator.
5. If it is inside the range, nothing happens.
6. The whole process repeats until the system is switched off.

```pseudocode inputs=18,21,26,23,0
// Keeps a greenhouse between 20 and 25 degrees. Enter 0 to stop.
DECLARE Temperature : REAL
INPUT Temperature
WHILE Temperature <> 0 DO
    IF Temperature < 20 THEN
        OUTPUT "Heater on"
    ELSE
        IF Temperature > 25 THEN
            OUTPUT "Window open"
        ELSE
            OUTPUT "No change"
        ENDIF
    ENDIF
    INPUT Temperature
ENDWHILE
```

## Feedback
In a control system, what the system does changes the next reading. Turning on the heater warms the greenhouse, so the next temperature is higher. This is **feedback**.

## Good and bad points
Automated systems work all day, react quickly, give consistent results and can go where it is dangerous for people. They cost a lot to set up, need maintenance, and can't deal with something nobody planned for.

# Terms
Sensor :: A device that measures something in its surroundings and sends the reading to a computer.
Actuator :: A device that turns a signal into movement or another physical change.
ADC :: Analogue to digital converter. It changes sensor readings into digital data.
Feedback :: The output of a system affecting its next input.
Microprocessor :: The part that compares readings with stored values and decides what to do.

# Quiz
? Which part of an automated system opens a valve?
+ Actuator
- Sensor
- Microprocessor
- ADC
! Sensors measure, the microprocessor decides and actuators act.
? Why is an ADC needed?
+ Sensor readings are analogue and the microprocessor works with digital data
- Sensors have no power of their own
- Actuators can't be switched off without one
- It stores the target temperature
! It sits between the sensor and the microprocessor.
? Which is a monitoring system, not a control system?
+ A river sensor that records the water level
- An automatic door
- A thermostat that switches on a heater
- A street light that turns on at dusk
! It records, but doesn't change anything.
? A greenhouse heater warms the air, so the next reading is higher. What is this called?
+ Feedback
- Encryption
- Interrupt
- Actuation
! The system's output has affected its own input.
