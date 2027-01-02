// Pearson's pseudocode command set for 4CP0, explained in our own words.
// Each entry: the form to write, what it does, and a program that shows it.

export const COMMAND_SET_URL = "https://qualifications.pearson.com/content/dam/pdf/International%20GCSE/computer-science/2017/formsandadministration/pseudocode-command-set-4cp0-02.pdf";

export const COMMANDS = [
  { id: "variables", title: "Variables, constants and types", items: [
    { form: "SET name TO value", note: "Stores a value. Use it to create a variable and to change it.", code: "SET Total TO 0\nSET Total TO Total + 5\nSEND Total TO DISPLAY" },
    { form: "CONST TYPE name", note: "Creates a constant. SET its value once, and it can't change after that.", code: "CONST REAL PI\nSET PI TO 3.142\nSEND PI * 10 TO DISPLAY" },
    { form: "INTEGER  REAL  BOOLEAN  CHARACTER", note: "The data types. Text longer than one character is a STRING. An INTEGER and a REAL together give a REAL.", code: "SET Age TO 15\nSET Price TO 4.5\nSET Paid TO TRUE\nSET Grade TO 'A'\nSEND Age * Price TO DISPLAY" },
    { form: "# comment", note: "The computer ignores everything after the # on that line.", code: "# Work out the area\nSET Area TO 4 * 5 # in metres\nSEND Area TO DISPLAY" },
  ] },
  { id: "io", title: "Input and output", items: [
    { form: "SEND value TO DISPLAY", note: "Shows a value on the screen. Join values with &.", code: "SET Score TO 18\nSEND 'Score: ' & Score TO DISPLAY" },
    { form: "RECEIVE name FROM (TYPE) KEYBOARD", note: "Reads a value of that type. Other devices work too, such as CARD_READER.", code: "RECEIVE Age FROM (INTEGER) KEYBOARD\nSEND Age + 1 TO DISPLAY", inputs: ["15"] },
  ] },
  { id: "selection", title: "Selection", items: [
    { form: "IF condition THEN\n    commands\nEND IF", note: "Runs the commands only when the condition is true.", code: "SET Mark TO 72\nIF Mark >= 50 THEN\n    SEND 'Pass' TO DISPLAY\nEND IF" },
    { form: "IF condition THEN\n    commands\nELSE\n    commands\nEND IF", note: "Runs one set of commands or the other.", code: "SET Number TO 7\nIF Number MOD 2 = 0 THEN\n    SEND 'Even' TO DISPLAY\nELSE\n    SEND 'Odd' TO DISPLAY\nEND IF" },
  ] },
  { id: "loops", title: "Loops", items: [
    { form: "FOR name FROM first TO last DO\n    commands\nEND FOR", note: "Count-controlled. It includes the last value.", code: "FOR Count FROM 1 TO 3 DO\n    SEND Count TO DISPLAY\nEND FOR" },
    { form: "FOR name FROM first TO last STEP n DO\n    commands\nEND FOR", note: "Counts in steps of n. Use a negative step to count down.", code: "FOR Count FROM 10 TO 0 STEP -5 DO\n    SEND Count TO DISPLAY\nEND FOR" },
    { form: "FOR EACH name FROM array DO\n    commands\nEND FOREACH", note: "Goes through an array or a string, one item at a time. Note the spelling of END FOREACH.", code: "FOR EACH Colour FROM ['red', 'green'] DO\n    SEND Colour TO DISPLAY\nEND FOREACH" },
    { form: "REPEAT n TIMES\n    commands\nEND REPEAT", note: "Count-controlled, when you don't need the counter.", code: "REPEAT 3 TIMES\n    SEND '*' TO DISPLAY\nEND REPEAT" },
    { form: "WHILE condition DO\n    commands\nEND WHILE", note: "Pre-conditioned. It tests first, so it may not run at all.", code: "SET Number TO 50\nWHILE Number > 10 DO\n    SET Number TO Number DIV 2\nEND WHILE\nSEND Number TO DISPLAY" },
    { form: "REPEAT\n    commands\nUNTIL condition", note: "Post-conditioned. It always runs once, and stops when the condition is true.", code: "SET Number TO 1\nREPEAT\n    SET Number TO Number * 3\nUNTIL Number > 50\nSEND Number TO DISPLAY" },
  ] },
  { id: "structures", title: "Arrays and strings", items: [
    { form: "SET name TO [value, value]", note: "Creates an array. The first item is at position 0.", code: "SET Marks TO [62, 85, 47]\nSEND Marks[0] TO DISPLAY" },
    { form: "SET name[index] TO value", note: "Changes one item. Use two indexes for a two-dimensional array.", code: "SET Marks TO [62, 85, 47]\nSET Marks[1] TO 90\nSET Grid[0, 2] TO 'X'\nSEND Marks TO DISPLAY\nSEND Grid[0, 2] TO DISPLAY" },
    { form: "&", note: "Joins text, and adds an item to the end of an array.", code: "SET Names TO ['Ali']\nSET Names TO Names & 'Sara'\nSEND Names TO DISPLAY\nSEND 'Hi ' & Names[1] TO DISPLAY" },
    { form: "LENGTH (name)", note: "The number of items in an array, or characters in a string.", code: "SEND LENGTH ('Karachi') TO DISPLAY\nSEND LENGTH ([4, 5, 6]) TO DISPLAY" },
    { form: "RANDOM (n)", note: "A random whole number from 0 to n. For 1 to 6, use RANDOM (5) + 1.", code: "SEND RANDOM (5) + 1 TO DISPLAY" },
  ] },
  { id: "subprograms", title: "Subprograms", items: [
    { form: "PROCEDURE name (parameters)\nBEGIN PROCEDURE\n    commands\nEND PROCEDURE", note: "Does a job. Run it by writing its name, with no CALL.", code: "PROCEDURE Greet (Name)\nBEGIN PROCEDURE\n    SEND 'Salaam, ' & Name TO DISPLAY\nEND PROCEDURE\n\nGreet ('Hira')" },
    { form: "FUNCTION name (parameters)\nBEGIN FUNCTION\n    commands\n    RETURN value\nEND FUNCTION", note: "Works out a value and gives it back with RETURN.", code: "FUNCTION Double (Number)\nBEGIN FUNCTION\n    RETURN Number * 2\nEND FUNCTION\n\nSEND Double (21) TO DISPLAY" },
  ] },
  { id: "files", title: "Files", items: [
    { form: "READ file record", note: "Reads the next record, which is one line, into a variable.", code: "READ names.txt First\nREAD names.txt Second\nSEND Second & ' follows ' & First TO DISPLAY", files: { "names.txt": "Ali\nSara" } },
    { form: "WRITE file value, value", note: "Writes one record. Here, records are added to the end of the file with commas between the values.", code: "WRITE scores.txt 'Ali', 18\nWRITE scores.txt 'Sara', 20\nREAD scores.txt Record\nSEND Record TO DISPLAY" },
  ] },
  { id: "operators", title: "Operators", items: [
    { form: "+  -  *  /  ^", note: "Add, subtract, multiply, divide, and to the power of.", code: "SEND 2 ^ 5 TO DISPLAY\nSEND 7 / 2 TO DISPLAY" },
    { form: "DIV  MOD", note: "Whole-number division, and the remainder.", code: "SEND 17 DIV 5 TO DISPLAY\nSEND 17 MOD 5 TO DISPLAY" },
    { form: "=  <>  >  >=  <  <=", note: "Compare two values. <> means not equal to.", code: "SEND 5 <> 3 TO DISPLAY\nSEND 'apple' < 'mango' TO DISPLAY" },
    { form: "AND  OR  NOT", note: "Combine conditions. Use brackets to show what goes together.", code: "SET Age TO 15\nSET Member TO TRUE\nSEND Age > 12 AND NOT (Member = FALSE) TO DISPLAY" },
  ] },
];

// Where the command set doesn't say, this is what the playground does.
export const CHOICES = [
  "A name that is set inside a subprogram is local, unless it already exists outside.",
  "Arrays passed to a subprogram are shared, so changing an item changes the original.",
  "READ gives a number when the whole record is a number.",
  "SEND ('Total: ', Total) TO DISPLAY also works, because exam papers use it.",
  "Capital and small letters count as the same in names, but you get a reminder.",
];
