// Programs for the Pearson playground. All of them are our own, written to
// practise the skills that 4CP0 papers ask for. tests/pearsonData.test.js runs each one.
//
//   points   syllabus points it practises
//   like     papers that tested the same skill (ids from pearsonPapers.js)
//   hunt     for "Find the mistake": { ask, line, fix }

export const GROUPS = [
  { id: "basics", title: "Input, output and sums", blurb: "SET, RECEIVE, SEND, DIV and MOD" },
  { id: "selection", title: "Selection", blurb: "IF, ELSE, and one IF inside another" },
  { id: "iteration", title: "Loops", blurb: "All six loops, totals and counters" },
  { id: "strings", title: "Text", blurb: "Going through text one character at a time" },
  { id: "arrays", title: "Arrays", blurb: "One and two dimensions, starting at 0" },
  { id: "subprograms", title: "Subprograms", blurb: "Procedures, functions and parameters" },
  { id: "validation", title: "Validation", blurb: "Range, length, presence and pattern checks" },
  { id: "search-sort", title: "Searching and sorting", blurb: "Linear and binary search, bubble and merge sort" },
  { id: "files", title: "Files", blurb: "READ and WRITE, one record at a time" },
  { id: "theory", title: "Theory in code", blurb: "Binary, compression and ciphers" },
  { id: "hunt", title: "Find the mistake", blurb: "Programs that run, but give the wrong answer" },
];

const X = (group, id, title, points, code, extra = {}) => ({ group, id, title, points, code: code.trim(), inputs: [], files: {}, like: [], ...extra });

export const EXAMPLES = [
  X("basics", "hello", "Hello, and next year's age", ["2.4", "2.5"], `
SEND 'What is your name?' TO DISPLAY
RECEIVE Name FROM (STRING) KEYBOARD
SEND 'How old are you?' TO DISPLAY
RECEIVE Age FROM (INTEGER) KEYBOARD
SEND 'Salaam, ' & Name TO DISPLAY
SEND 'Next year you will be ' & (Age + 1) TO DISPLAY`, { inputs: ["Sara", "15"] }),
  X("basics", "rickshaw", "A fare with a constant", ["2.3", "2.5"], `
# The fare is a fixed charge plus an amount for each kilometre
CONST INTEGER FixedCharge
SET FixedCharge TO 50
CONST INTEGER PerKm
SET PerKm TO 30

RECEIVE Distance FROM (REAL) KEYBOARD
SET Fare TO FixedCharge + Distance * PerKm
SEND 'The fare is Rs ' & Fare TO DISPLAY`, { inputs: ["4.5"] }),
  X("basics", "minutes", "Hours and minutes with DIV and MOD", ["2.5"], `
RECEIVE Minutes FROM (INTEGER) KEYBOARD
SET Hours TO Minutes DIV 60
SET Left TO Minutes MOD 60
SEND Hours & ' hours and ' & Left & ' minutes' TO DISPLAY`, { inputs: ["200"] }),
  X("basics", "fence", "Whole panels for a fence", ["2.2", "2.5"], `
# A garden needs fence panels on all sides, except for the gate.
# Part of a panel can't be bought.
CONST INTEGER PanelLength
SET PanelLength TO 2
CONST INTEGER Gate
SET Gate TO 3

RECEIVE Length FROM (INTEGER) KEYBOARD
RECEIVE Width FROM (INTEGER) KEYBOARD
SET Distance TO 2 * (Length + Width) - Gate
SET Panels TO Distance DIV PanelLength
IF Distance MOD PanelLength > 0 THEN
    SET Panels TO Panels + 1
END IF
SEND 'Panels needed: ' & Panels TO DISPLAY`, { inputs: ["12", "8"], like: ["2020n-2"] }),

  X("selection", "grade", "Pass or try again", ["2.2"], `
RECEIVE Mark FROM (INTEGER) KEYBOARD
IF Mark >= 50 THEN
    SEND 'Pass' TO DISPLAY
ELSE
    SEND 'Try again' TO DISPLAY
END IF`, { inputs: ["63"] }),
  X("selection", "nested", "An IF inside an ELSE", ["2.2"], `
# Each END IF finishes the nearest open IF
RECEIVE Temperature FROM (INTEGER) KEYBOARD
IF Temperature < 15 THEN
    SEND 'Cold' TO DISPLAY
ELSE
    IF Temperature < 30 THEN
        SEND 'Warm' TO DISPLAY
    ELSE
        SEND 'Hot' TO DISPLAY
    END IF
END IF`, { inputs: ["34"], like: ["2023j-1", "2024j-2"] }),
  X("selection", "tickets", "A lower price for bigger orders", ["2.2", "2.5"], `
# 1 to 4 tickets cost Rs 800 each, 5 to 9 cost Rs 700, and 10 or more cost Rs 600
RECEIVE Tickets FROM (INTEGER) KEYBOARD
IF Tickets >= 10 THEN
    SET Price TO 600
ELSE
    IF Tickets >= 5 THEN
        SET Price TO 700
    ELSE
        SET Price TO 800
    END IF
END IF
SEND 'Each ticket: Rs ' & Price TO DISPLAY
SEND 'Total: Rs ' & (Price * Tickets) TO DISPLAY`, { inputs: ["6"], like: ["2022j-2"] }),
  X("selection", "two-subjects", "Two conditions with AND and OR", ["2.2", "2.5"], `
RECEIVE Theory FROM (INTEGER) KEYBOARD
RECEIVE Practical FROM (INTEGER) KEYBOARD
IF Theory >= 80 AND Practical >= 80 THEN
    SEND 'Distinction' TO DISPLAY
ELSE
    IF Theory < 40 OR Practical < 40 THEN
        SEND 'Resit the weaker paper' TO DISPLAY
    ELSE
        SEND 'Pass' TO DISPLAY
    END IF
END IF`, { inputs: ["72", "35"], like: ["2020n-2"] }),

  X("iteration", "times-table", "FOR: a times table", ["2.2"], `
RECEIVE Number FROM (INTEGER) KEYBOARD
FOR Count FROM 1 TO 10 DO
    SEND Number & ' x ' & Count & ' = ' & (Number * Count) TO DISPLAY
END FOR`, { inputs: ["7"] }),
  X("iteration", "countdown", "FOR with STEP: counting down", ["2.2"], `
FOR Count FROM 10 TO 0 STEP -2 DO
    SEND Count TO DISPLAY
END FOR
SEND 'Lift off' TO DISPLAY`, { like: ["2023j-1"] }),
  X("iteration", "stars", "REPEAT ... TIMES", ["2.2"], `
RECEIVE Rows FROM (INTEGER) KEYBOARD
SET Line TO ''
REPEAT Rows TIMES
    SET Line TO Line & '*'
    SEND Line TO DISPLAY
END REPEAT`, { inputs: ["5"] }),
  X("iteration", "savings", "WHILE: how long to save", ["2.2"], `
# Counts the weeks until there is enough money
RECEIVE Target FROM (INTEGER) KEYBOARD
RECEIVE EachWeek FROM (INTEGER) KEYBOARD
SET Saved TO 0
SET Weeks TO 0
WHILE Saved < Target DO
    SET Saved TO Saved + EachWeek
    SET Weeks TO Weeks + 1
END WHILE
SEND 'Weeks needed: ' & Weeks TO DISPLAY`, { inputs: ["1000", "300"] }),
  X("iteration", "guess", "REPEAT ... UNTIL: guess the number", ["2.2", "2.5"], `
SET Secret TO RANDOM (9) + 1
SET Guesses TO 0
REPEAT
    RECEIVE Guess FROM (INTEGER) KEYBOARD
    SET Guesses TO Guesses + 1
    IF Guess < Secret THEN
        SEND Guess & ' is too low' TO DISPLAY
    END IF
    IF Guess > Secret THEN
        SEND Guess & ' is too high' TO DISPLAY
    END IF
UNTIL Guess = Secret
SEND 'Correct after ' & Guesses & ' guesses' TO DISPLAY`, { inputs: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], like: ["2022j-1"] }),
  X("iteration", "average", "Average until a stop value", ["1.1", "2.2"], `
# Enter marks one at a time, and -1 to finish
SET Total TO 0
SET Count TO 0
RECEIVE Mark FROM (INTEGER) KEYBOARD
WHILE Mark <> -1 DO
    SET Total TO Total + Mark
    SET Count TO Count + 1
    RECEIVE Mark FROM (INTEGER) KEYBOARD
END WHILE
IF Count > 0 THEN
    SEND 'Average: ' & (Total / Count) TO DISPLAY
ELSE
    SEND 'No marks were entered' TO DISPLAY
END IF`, { inputs: ["60", "75", "90", "-1"], like: ["2021j-1"] }),
  X("iteration", "doubling", "A pattern of numbers to trace", ["1.1", "2.2"], `
# Work through this by hand, then check your trace table
SET First TO 1
SET Second TO 2
SET Count TO 0
WHILE Count < 4 DO
    SET Third TO First * Second
    SEND Third TO DISPLAY
    SET First TO Second
    SET Second TO Third
    SET Count TO Count + 1
END WHILE`, { like: ["2021n-1"] }),
  X("iteration", "scores", "Points for each answer", ["1.1", "2.2"], `
# R earns 2 points, W loses 1, and X ends the game
SET Points TO 0
SET Right TO 0
RECEIVE Answer FROM (STRING) KEYBOARD
WHILE Answer <> 'X' DO
    IF Answer = 'R' THEN
        SET Points TO Points + 2
        SET Right TO Right + 1
    ELSE
        IF Answer = 'W' THEN
            SET Points TO Points - 1
        END IF
    END IF
    RECEIVE Answer FROM (STRING) KEYBOARD
END WHILE
SEND 'Points: ' & Points TO DISPLAY
SEND 'Right answers: ' & Right TO DISPLAY`, { inputs: ["R", "W", "R", "P", "X"], like: ["2022j-1"] }),

  X("strings", "vowels", "Count the vowels", ["2.2", "2.3"], `
RECEIVE Word FROM (STRING) KEYBOARD
SET Count TO 0
FOR EACH Letter FROM Word DO
    IF Letter = 'a' OR Letter = 'e' OR Letter = 'i' OR Letter = 'o' OR Letter = 'u' THEN
        SET Count TO Count + 1
    END IF
END FOREACH
SEND Word & ' has ' & Count & ' vowels' TO DISPLAY`, { inputs: ["computing"], like: ["2021n-1"] }),
  X("strings", "backwards", "A word backwards", ["2.2", "2.3"], `
RECEIVE Word FROM (STRING) KEYBOARD
SET Result TO ''
FOR Index FROM LENGTH (Word) - 1 TO 0 STEP -1 DO
    SET Result TO Result & Word[Index]
END FOR
SEND Result TO DISPLAY
IF Result = Word THEN
    SEND 'It reads the same both ways' TO DISPLAY
END IF`, { inputs: ["level"] }),
  X("strings", "initials", "Initials from a full name", ["2.2", "2.3"], `
RECEIVE FullName FROM (STRING) KEYBOARD
SET Initials TO FullName[0]
FOR Index FROM 1 TO LENGTH (FullName) - 1 DO
    IF FullName[Index - 1] = ' ' THEN
        SET Initials TO Initials & FullName[Index]
    END IF
END FOR
SEND Initials TO DISPLAY`, { inputs: ["Ayesha Noor Khan"] }),
  X("strings", "username", "Build a username", ["2.3", "2.6"], `
# Joins the first 3 letters of a name, a number, and the last letter
FUNCTION MakeUsername (Name, Number)
BEGIN FUNCTION
    SET Start TO Name[0] & Name[1] & Name[2]
    SET Last TO Name[LENGTH (Name) - 1]
    RETURN Start & Number & Last
END FUNCTION

SEND MakeUsername ('hamza', 27) TO DISPLAY
SEND MakeUsername ('fatima', 104) TO DISPLAY`, { like: ["2024j-2"] }),

  X("arrays", "total", "Total, highest and average", ["2.2", "2.3"], `
SET Marks TO [62, 85, 47, 91, 70]
SET Total TO 0
SET Highest TO Marks[0]
FOR EACH Mark FROM Marks DO
    SET Total TO Total + Mark
    IF Mark > Highest THEN
        SET Highest TO Mark
    END IF
END FOREACH
SEND 'Highest: ' & Highest TO DISPLAY
SEND 'Average: ' & (Total / LENGTH (Marks)) TO DISPLAY`),
  X("arrays", "cities", "List and count the items", ["2.2", "2.3"], `
SET Cities TO ['Karachi', 'Lahore', 'Quetta', 'Multan']
SET Count TO 0
FOR EACH City FROM Cities DO
    SEND City TO DISPLAY
    SET Count TO Count + 1
END FOREACH
SEND 'There are ' & Count & ' cities' TO DISPLAY`, { like: ["2019j-1"] }),
  X("arrays", "above-below", "Count above and below freezing", ["1.1", "2.3"], `
SET Temps TO [3, -2, 0, 7, -5, 4]
SET Warm TO 0
SET Frost TO 0
SET Index TO 0
WHILE Index < LENGTH (Temps) DO
    IF Temps[Index] < 0 THEN
        SET Frost TO Frost + 1
    ELSE
        SET Warm TO Warm + 1
    END IF
    SET Index TO Index + 1
END WHILE
SEND 'Frost: ' & Frost & ', no frost: ' & Warm TO DISPLAY`, { like: ["2024j-1"] }),
  X("arrays", "reverse-copy", "Copy an array backwards", ["1.1", "2.3"], `
SET Old TO ['a', 'b', 'c', 'd']
SET New TO []
FOR Index FROM LENGTH (Old) - 1 TO 0 STEP -1 DO
    SET New TO New & Old[Index]
END FOR
SEND New TO DISPLAY`, { like: ["2023j-1"] }),
  X("arrays", "reverse-swap", "Reverse an array by swapping", ["1.1", "2.3"], `
# Swaps the ends, then moves towards the middle
SET Items TO [4, 8, 15, 16, 23, 42]
SET Last TO LENGTH (Items) - 1
FOR Index FROM 0 TO LENGTH (Items) DIV 2 - 1 DO
    SET Temp TO Items[Index]
    SET Items[Index] TO Items[Last - Index]
    SET Items[Last - Index] TO Temp
END FOR
SEND Items TO DISPLAY`, { like: ["2021j-1"] }),
  X("arrays", "every-other", "Every other name", ["2.2", "2.3"], `
SET Planets TO ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn']
FOR Index FROM 0 TO LENGTH (Planets) - 1 STEP 2 DO
    SEND Planets[Index] TO DISPLAY
END FOR`, { like: ["2024j-2"] }),
  X("arrays", "sales", "Totals from a two-dimensional array", ["2.2", "2.3"], `
# Each row is one shop, and each column is one month
SET Shops TO ['Clifton', 'Saddar', 'Gulshan']
SET Sales TO [[120, 90, 150], [200, 180, 160], [75, 130, 110]]
SET Grand TO 0
FOR Row FROM 0 TO LENGTH (Shops) - 1 DO
    SET Total TO 0
    FOR Column FROM 0 TO LENGTH (Sales[Row]) - 1 DO
        SET Total TO Total + Sales[Row, Column]
    END FOR
    SEND Shops[Row] & ': ' & Total TO DISPLAY
    SET Grand TO Grand + Total
END FOR
SEND 'All shops: ' & Grand TO DISPLAY`, { like: ["2020n-2"] }),
  X("arrays", "pairs", "The longer word in each pair", ["2.2", "2.3"], `
SET Pairs TO [['sun', 'moon'], ['river', 'sea'], ['day', 'night']]
FOR Row FROM 0 TO LENGTH (Pairs) - 1 DO
    SET First TO Pairs[Row, 0]
    SET Second TO Pairs[Row, 1]
    IF LENGTH (First) > LENGTH (Second) THEN
        SEND First TO DISPLAY
    ELSE
        SEND Second TO DISPLAY
    END IF
END FOR`, { like: ["2024j-2"] }),

  X("subprograms", "procedure", "A procedure with a parameter", ["2.6"], `
PROCEDURE Line (Size)
BEGIN PROCEDURE
    SET Dashes TO ''
    REPEAT Size TIMES
        SET Dashes TO Dashes & '-'
    END REPEAT
    SEND Dashes TO DISPLAY
END PROCEDURE

Line (12)
SEND 'RESULTS' TO DISPLAY
Line (12)`),
  X("subprograms", "function", "A function that returns a value", ["2.6"], `
FUNCTION TriangleArea (Base, Height)
BEGIN FUNCTION
    RETURN 0.5 * Base * Height
END FUNCTION

RECEIVE Base FROM (REAL) KEYBOARD
RECEIVE Height FROM (REAL) KEYBOARD
SEND 'Area: ' & TriangleArea (Base, Height) TO DISPLAY`, { inputs: ["10", "7"], like: ["2020n-2"] }),
  X("subprograms", "prime", "Is it prime?", ["1.1", "2.6"], `
FUNCTION IsPrime (Number)
BEGIN FUNCTION
    SET Answer TO TRUE
    IF Number < 2 THEN
        SET Answer TO FALSE
    END IF
    SET Divisor TO 2
    WHILE Answer = TRUE AND Divisor * Divisor <= Number DO
        IF Number MOD Divisor = 0 THEN
            SET Answer TO FALSE
        END IF
        SET Divisor TO Divisor + 1
    END WHILE
    RETURN Answer
END FUNCTION

FOR Number FROM 1 TO 20 DO
    IF IsPrime (Number) THEN
        SEND Number TO DISPLAY
    END IF
END FOR`, { like: ["2022j-2", "2025j-1"] }),
  X("subprograms", "scope", "Local and global variables", ["2.6"], `
# Visits is global. Message exists only inside the procedure.
SET Visits TO 0

PROCEDURE Welcome (Name)
BEGIN PROCEDURE
    SET Visits TO Visits + 1
    SET Message TO 'Visitor ' & Visits & ': ' & Name
    SEND Message TO DISPLAY
END PROCEDURE

Welcome ('Bilal')
Welcome ('Hira')
SEND 'Total visits: ' & Visits TO DISPLAY`, { like: ["2024j-2"] }),

  X("validation", "range", "Range check", ["2.1", "2.2"], `
REPEAT
    SEND 'Enter a month from 1 to 12' TO DISPLAY
    RECEIVE Month FROM (INTEGER) KEYBOARD
UNTIL Month >= 1 AND Month <= 12
SEND 'Accepted: ' & Month TO DISPLAY`, { inputs: ["13", "0", "7"], like: ["2020n-2"] }),
  X("validation", "length", "Presence and length checks", ["2.1", "2.3"], `
SET Valid TO FALSE
WHILE NOT Valid DO
    RECEIVE Password FROM (STRING) KEYBOARD
    IF LENGTH (Password) = 0 THEN
        SEND 'Enter a password' TO DISPLAY
    ELSE
        IF LENGTH (Password) < 8 THEN
            SEND 'Use 8 characters or more' TO DISPLAY
        ELSE
            SET Valid TO TRUE
        END IF
    END IF
END WHILE
SEND 'Password accepted' TO DISPLAY`, { inputs: ["", "abc", "karachi2027"], like: ["2022j-2"] }),
  X("validation", "pattern", "Pattern check: letter, then three digits", ["2.1", "2.3"], `
FUNCTION IsDigit (Symbol)
BEGIN FUNCTION
    RETURN Symbol >= '0' AND Symbol <= '9'
END FUNCTION

RECEIVE Code FROM (STRING) KEYBOARD
SET Valid TO FALSE
IF LENGTH (Code) = 4 THEN
    SET Valid TO Code[0] >= 'A' AND Code[0] <= 'Z'
    FOR Index FROM 1 TO 3 DO
        IF NOT IsDigit (Code[Index]) THEN
            SET Valid TO FALSE
        END IF
    END FOR
END IF
SEND Code & ' is valid: ' & Valid TO DISPLAY`, { inputs: ["B204"], like: ["2020n-2", "2022j-2"] }),

  X("search-sort", "linear", "Linear search", ["1.1"], `
SET Names TO ['Omar', 'Hira', 'Zain', 'Noor', 'Saad']
RECEIVE Target FROM (STRING) KEYBOARD
SET Index TO 0
SET Found TO FALSE
WHILE Index < LENGTH (Names) AND NOT Found DO
    IF Names[Index] = Target THEN
        SET Found TO TRUE
    ELSE
        SET Index TO Index + 1
    END IF
END WHILE
IF Found THEN
    SEND Target & ' is at position ' & Index TO DISPLAY
ELSE
    SEND Target & ' is not in the list' TO DISPLAY
END IF`, { inputs: ["Noor"], like: ["2022j-2", "2019j-1"] }),
  X("search-sort", "binary", "Binary search", ["1.1"], `
# The list must be in order
SET Numbers TO [3, 8, 12, 19, 25, 31, 47, 52, 60]
RECEIVE Target FROM (INTEGER) KEYBOARD
SET Low TO 0
SET High TO LENGTH (Numbers) - 1
SET Found TO FALSE
WHILE Low <= High AND NOT Found DO
    SET Middle TO (Low + High) DIV 2
    IF Numbers[Middle] = Target THEN
        SET Found TO TRUE
    ELSE
        IF Numbers[Middle] < Target THEN
            SET Low TO Middle + 1
        ELSE
            SET High TO Middle - 1
        END IF
    END IF
END WHILE
IF Found THEN
    SEND 'Found at position ' & Middle TO DISPLAY
ELSE
    SEND 'Not in the list' TO DISPLAY
END IF`, { inputs: ["31"], like: ["2024j-2", "2020n-2"] }),
  X("search-sort", "bubble", "Bubble sort", ["1.1"], `
SET Numbers TO [29, 10, 14, 37, 13]
SET Passes TO 0
REPEAT
    SET Swapped TO FALSE
    FOR Index FROM 0 TO LENGTH (Numbers) - 2 DO
        IF Numbers[Index] > Numbers[Index + 1] THEN
            SET Temp TO Numbers[Index]
            SET Numbers[Index] TO Numbers[Index + 1]
            SET Numbers[Index + 1] TO Temp
            SET Swapped TO TRUE
        END IF
    END FOR
    SET Passes TO Passes + 1
    SEND 'After pass ' & Passes & ':' TO DISPLAY
    SEND Numbers TO DISPLAY
UNTIL NOT Swapped`, { like: ["2022j-2"] }),
  X("search-sort", "merge", "Merging two sorted lists", ["1.1"], `
# This is the step that merge sort repeats
SET Left TO [4, 11, 30]
SET Right TO [7, 9, 42, 50]
SET Merged TO []
SET L TO 0
SET R TO 0
WHILE L < LENGTH (Left) AND R < LENGTH (Right) DO
    IF Left[L] <= Right[R] THEN
        SET Merged TO Merged & Left[L]
        SET L TO L + 1
    ELSE
        SET Merged TO Merged & Right[R]
        SET R TO R + 1
    END IF
END WHILE
# One list has run out, so add what is left of the other
WHILE L < LENGTH (Left) DO
    SET Merged TO Merged & Left[L]
    SET L TO L + 1
END WHILE
WHILE R < LENGTH (Right) DO
    SET Merged TO Merged & Right[R]
    SET R TO R + 1
END WHILE
SEND Merged TO DISPLAY`),

  X("files", "read", "Read records and total them", ["2.4"], `
# marks.txt has five marks. Open the Files tab to change them.
SET Total TO 0
REPEAT 5 TIMES
    READ marks.txt Record
    SEND Record TO DISPLAY
    SET Total TO Total + Record
END REPEAT
SEND 'Total: ' & Total TO DISPLAY`, { files: { "marks.txt": "62\n85\n47\n91\n100" }, like: ["2024j-2"] }),
  X("files", "write", "Write records to a file", ["2.4"], `
# After running this, open the Files tab to see visitors.txt
REPEAT 3 TIMES
    RECEIVE Name FROM (STRING) KEYBOARD
    RECEIVE Age FROM (INTEGER) KEYBOARD
    WRITE visitors.txt Name, Age
END REPEAT
SEND 'Saved' TO DISPLAY`, { inputs: ["Ali", "15", "Maryam", "16", "Usman", "14"] }),
  X("files", "passwords", "Check every password in a file", ["2.1", "2.4"], `
# Counts the passwords that contain no digit
SET Failed TO 0
REPEAT 4 TIMES
    READ passwords.txt Password
    SET HasDigit TO FALSE
    FOR EACH Symbol FROM Password DO
        IF Symbol >= '0' AND Symbol <= '9' THEN
            SET HasDigit TO TRUE
        END IF
    END FOREACH
    IF NOT HasDigit THEN
        SEND Password & ' has no digit' TO DISPLAY
        SET Failed TO Failed + 1
    END IF
END REPEAT
SEND 'Passwords to change: ' & Failed TO DISPLAY`, { files: { "passwords.txt": "Mango42\nBlueSky\nlahore7\nCricket" }, like: ["2022j-2"] }),

  X("theory", "to-binary", "Denary to binary", ["3.1"], `
RECEIVE Denary FROM (INTEGER) KEYBOARD
SET Binary TO ''
SET Value TO Denary
REPEAT 8 TIMES
    SET Binary TO (Value MOD 2) & Binary
    SET Value TO Value DIV 2
END REPEAT
SEND Denary & ' is ' & Binary TO DISPLAY`, { inputs: ["156"] }),
  X("theory", "to-denary", "Binary to denary", ["3.1"], `
RECEIVE Binary FROM (STRING) KEYBOARD
SET Denary TO 0
FOR EACH Bit FROM Binary DO
    SET Denary TO Denary * 2
    IF Bit = '1' THEN
        SET Denary TO Denary + 1
    END IF
END FOREACH
SEND Denary TO DISPLAY`, { inputs: ["00101101"] }),
  X("theory", "rle", "Run-length encoding", ["3.3"], `
RECEIVE Row FROM (STRING) KEYBOARD
SET Result TO ''
SET Count TO 1
FOR Index FROM 1 TO LENGTH (Row) DO
    SET Same TO FALSE
    IF Index < LENGTH (Row) THEN
        SET Same TO Row[Index] = Row[Index - 1]
    END IF
    IF Same THEN
        SET Count TO Count + 1
    ELSE
        SET Result TO Result & Count & Row[Index - 1]
        SET Count TO 1
    END IF
END FOR
SEND Result TO DISPLAY`, { inputs: ["WWWBBWWW"], like: ["2021n-1"] }),
  X("theory", "caesar", "Caesar cipher", ["3.4"], `
SET Alphabet TO 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
RECEIVE Plaintext FROM (STRING) KEYBOARD
RECEIVE Shift FROM (INTEGER) KEYBOARD
SET Ciphertext TO ''
FOR EACH Letter FROM Plaintext DO
    SET NewLetter TO Letter
    FOR Index FROM 0 TO 25 DO
        IF Alphabet[Index] = Letter THEN
            SET NewLetter TO Alphabet[(Index + Shift) MOD 26]
        END IF
    END FOR
    SET Ciphertext TO Ciphertext & NewLetter
END FOREACH
SEND Ciphertext TO DISPLAY`, { inputs: ["MEET AT NOON", "3"] }),
  X("theory", "rail-fence", "Rail fence cipher", ["3.4"], `
# Writes the message down and up across the rails, then reads along each one
RECEIVE Message FROM (STRING) KEYBOARD
CONST INTEGER Rails
SET Rails TO 3
SET Rows TO ['', '', '']
SET Rail TO 0
SET Direction TO 1
FOR EACH Letter FROM Message DO
    SET Rows[Rail] TO Rows[Rail] & Letter
    IF Rail = Rails - 1 THEN
        SET Direction TO -1
    END IF
    IF Rail = 0 THEN
        SET Direction TO 1
    END IF
    SET Rail TO Rail + Direction
END FOREACH
SEND Rows[0] & Rows[1] & Rows[2] TO DISPLAY`, { inputs: ["NETWORKING"], like: ["2020n-2"] }),

  X("hunt", "hunt-average", "The average is wrong", ["1.1", "2.1"], `
# Enter marks, and -1 to finish
SET Total TO 0
SET Count TO 0
SET Mark TO 0
WHILE Mark <> -1 DO
    RECEIVE Mark FROM (INTEGER) KEYBOARD
    SET Total TO Total + Mark
    SET Count TO Count + 1
END WHILE
SEND 'Average: ' & (Total / Count) TO DISPLAY`, {
    inputs: ["50", "70", "-1"], like: ["2021j-1"],
    hunt: { ask: "The marks 50 and 70 should average 60.", line: 6, fix: "The -1 is added and counted before the loop checks it. RECEIVE the first mark before the loop, and RECEIVE the next one at the end of the loop." },
  }),
  X("hunt", "hunt-box", "The box is too small", ["1.1", "2.1"], `
# Finds the smallest box that holds the weight
SET Limits TO [5, 10, 20]
RECEIVE Weight FROM (INTEGER) KEYBOARD
SET Index TO 0
SET Found TO FALSE
WHILE NOT Found DO
    IF Weight > Limits[Index] THEN
        SET Found TO TRUE
    ELSE
        SET Index TO Index + 1
    END IF
END WHILE
SEND 'Use the ' & Limits[Index] & ' kg box' TO DISPLAY`, {
    inputs: ["8"], like: ["2019j-1"],
    hunt: { ask: "A weight of 8 kg should go in the 10 kg box.", line: 7, fix: "The comparison is the wrong way round. The box fits when the weight is less than or equal to its limit: IF Weight <= Limits[Index] THEN" },
  }),
  X("hunt", "hunt-count", "One colour isn't counted", ["1.1", "2.1"], `
SET Cars TO ['red', 'blue', 'red', 'white', 'red']
SET Red TO 0
FOR Index FROM 1 TO LENGTH (Cars) - 1 DO
    IF Cars[Index] = 'red' THEN
        SET Red TO Red + 1
    END IF
END FOR
SEND 'Red cars: ' & Red TO DISPLAY`, {
    like: ["2022j-1"],
    hunt: { ask: "There are 3 red cars in the array.", line: 3, fix: "Arrays start at 0, so this loop misses the first item: FOR Index FROM 0 TO LENGTH (Cars) - 1 DO" },
  }),
];

export const findExample = (id) => EXAMPLES.find((e) => e.id === id);
