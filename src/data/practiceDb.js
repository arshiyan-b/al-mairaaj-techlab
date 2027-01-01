// The database the SQL tool starts with. All names are made up.
const STUDENTS = [
  ["Ali", "Karachi", 62, 1], ["Sara", "Lahore", 91, 1], ["Hamza", "Karachi", 78, 2], ["Ayesha", "Islamabad", 85, 2], ["Bilal", "Quetta", 47, 3],
  ["Fatima", "Karachi", 94, 3], ["Usman", "Peshawar", 55, 1], ["Maryam", "Lahore", 73, 2], ["Omar", "Multan", 38, 3], ["Hira", "Karachi", 81, 1],
  ["Zain", "Lahore", 66, 2], ["Noor", "Hyderabad", 88, 3], ["Ibrahim", "Karachi", 52, 1], ["Khadija", "Islamabad", 97, 2], ["Saad", "Quetta", 70, 3],
  ["Amna", "Peshawar", 59, 1], ["Daniyal", "Karachi", 83, 2], ["Iqra", "Multan", 76, 3], ["Hassan", "Lahore", 44, 1], ["Laiba", "Hyderabad", 90, 2],
];
export const SETUP = `
CREATE TABLE Class (ClassID INTEGER PRIMARY KEY, ClassName TEXT, Teacher TEXT, Room INTEGER);
INSERT INTO Class VALUES (1, '10 Blue', 'Ms Rehman', 12), (2, '10 Green', 'Mr Siddiqui', 14), (3, '11 Blue', 'Ms Khan', 21);
CREATE TABLE Student (StudentID INTEGER PRIMARY KEY, Name TEXT, City TEXT, Mark INTEGER, ClassID INTEGER REFERENCES Class(ClassID));
INSERT INTO Student VALUES ${STUDENTS.map((s, i) => `(${i + 1}, '${s[0]}', '${s[1]}', ${s[2]}, ${s[3]})`).join(", ")};
`;
