---
title: Object-oriented programming
summary: Classes and objects, encapsulation, inheritance and polymorphism, in Python.
tools: python
---

In **object-oriented programming** (OOP), a program is built from objects that hold both data and the code that works on it.

- A **class** is the plan, such as Student.
- An **object** is one thing made from the plan, such as Sara. It is also called an **instance**.
- **Attributes** are its data, such as a name.
- **Methods** are what it can do, such as adding a mark.

```python
class Student:
    def __init__(self, name):
        self.name = name
        self.__marks = []

    def add_mark(self, mark):
        if 0 <= mark <= 100:
            self.__marks.append(mark)
        else:
            print("A mark is from 0 to 100")

    def average(self):
        return sum(self.__marks) / len(self.__marks)

sara = Student("Sara")
sara.add_mark(90)
sara.add_mark(84)
sara.add_mark(900)
print(sara.name, "has an average of", sara.average())
```

`__init__` is the **constructor**. It runs when an object is made. `self` means "this object".

## Encapsulation
**Encapsulation** keeps an object's data and methods together and protects the data. `__marks` is **private**, so other code has to use `add_mark`, which checks the value first.

| Access | In Python | Meant to be used by |
| Public | name | Any code |
| Protected | _name | The class and its subclasses |
| Private | __name | The class only |

Python doesn't strictly enforce these. One underscore is a convention, and two make the name harder to reach by accident.

## Inheritance and polymorphism
With **inheritance**, a new class takes on everything in an existing one, then adds or changes things. With **polymorphism**, different classes have a method of the same name and each does it in its own way.

```python
class Shape:
    def area(self):
        return 0

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    def area(self):
        return self.width * self.height

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    def area(self):
        return 3.142 * self.radius ** 2

for shape in [Rectangle(4, 5), Circle(3)]:
    print(type(shape).__name__, shape.area())
```

The loop doesn't need to know which shape it has. It calls `area()` and each object knows what to do.

## Abstraction
**Abstraction** means showing what an object does and hiding how. You call `average()` without knowing that the marks are kept in a list.

# Terms
Class :: A plan for making objects, with their attributes and methods.
Object :: One instance of a class.
Encapsulation :: Keeping data and methods together and protecting the data.
Inheritance :: A class taking on the attributes and methods of another.
Polymorphism :: Different classes having the same method name, each with its own version.
Constructor :: The method that runs when an object is made.

# Quiz
? What is the difference between a class and an object?
+ A class is the plan and an object is made from it
- An object is the plan and a class is made from it
- A class holds data and an object holds code
- There is no difference
! One Student class can make any number of students.
? Why make an attribute private?
+ So it can only be changed through methods that check the value
- So it takes up less memory
- So the program runs faster
- So it can be printed
! This is encapsulation.
? Class Dog is written as class Dog(Animal). What is this?
+ Inheritance
- Polymorphism
- Encapsulation
- Recursion
! Dog gets everything in Animal.
? Rectangle and Circle each have their own area() method. What is this?
+ Polymorphism
- A constructor
- A private attribute
- A syntax error
! The same call does the right thing for each class.
