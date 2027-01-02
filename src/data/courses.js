// Every board, class and subject in Tech Lab. This file decides what appears
// on the site, in this order.
//
// A syllabus is plain text:
//   # Paper | duration | marks | weight     starts a paper, unit or grade
//   1 Topic title                           a topic
//   1.1 Syllabus point > lesson, lesson     a point, and the lessons that teach it
//
// Lesson names are file names in src/content/lessons. Only link a lesson that
// really covers the point: students see the link as "this is on your syllabus".
//
// `dialect` picks the code a subject's lessons show: "pearson" (4CP0 pseudocode),
// "python", or Cambridge pseudocode if it is left out.
//
// Titles and numbers come from the boards' own documents, linked in `source`.

const CAMBRIDGE = "https://www.cambridgeinternational.org/Images/";
const PEARSON = "https://qualifications.pearson.com/content/dam/pdf/";
const AKU = "https://examinationboard.aku.edu/about-us/SyllabiList/";

const CAIE_CS = `
# Paper 1: Computer Systems | 1 hour 45 minutes | 75 marks | 50%
1 Data representation
1.1 Number systems > number-systems
1.2 Text, sound and images > text-sound-images
1.3 Data storage and compression > compression
2 Data transmission
2.1 Types and methods of data transmission > data-transmission
2.2 Methods of error detection > error-detection
2.3 Encryption > encryption
3 Hardware
3.1 Computer architecture > cpu
3.2 Input and output devices
3.3 Data storage > storage
3.4 Network hardware > networks
4 Software
4.1 Types of software and interrupts > operating-systems
4.2 Types of programming language, translators and IDEs > translators
5 The internet and its uses
5.1 The internet and the world wide web > internet
5.2 Digital currency
5.3 Cyber security > cyber-security
6 Automated and emerging technologies
6.1 Automated systems > automated-systems
6.2 Robotics
6.3 Artificial intelligence > ai
# Paper 2: Algorithms, Programming and Logic | 1 hour 45 minutes | 75 marks | 50%
7 Algorithm design and problem-solving > algorithms, searching-sorting, testing
8 Programming
8.1 Programming concepts > programming-basics, selection-and-loops, subprograms
8.2 Arrays > arrays
8.3 File handling
9 Databases > databases
10 Boolean logic > logic-gates
`;

export const BOARDS = [
  {
    id: "caie", label: "CAIE", name: "Cambridge",
    topicWord: "Chapter",
    courses: [
      {
        slug: "o-level-computer-science", class: "O Level", title: "Computer Science", codes: ["2210"],
        exams: "Exams in 2026, 2027 and 2028", source: CAMBRIDGE + "697287-2026-2028-syllabus.pdf",
        syllabus: CAIE_CS,
      },
      {
        slug: "igcse-computer-science", class: "IGCSE", title: "Computer Science", codes: ["0478"],
        exams: "Exams in 2026, 2027 and 2028", source: CAMBRIDGE + "697167-2026-2028-syllabus.pdf",
        syllabus: CAIE_CS,
      },
      {
        slug: "igcse-ict", class: "IGCSE", title: "Information and Communication Technology", short: "ICT", codes: ["0417"],
        exams: "Exams in 2026, 2027 and 2028", source: CAMBRIDGE + "697139-2026-2028-syllabus.pdf",
        syllabus: `
# Paper 1: Theory | 1 hour 30 minutes | 80 marks | 40% | This paper can also ask about chapters 11 to 21.
1 Types and components of computer systems
1.1 Hardware and software
1.2 The main components of computer systems
1.3 Operating systems > operating-systems
1.4 Types of computer
1.5 Emerging technologies > ai
2 Input and output devices
2.1 Input devices and their uses
2.2 Direct data entry and associated devices
2.3 Output devices and their uses
3 Storage devices and media > storage
4 Networks and the effects of using them
4.1 Networks > networks
4.2 Network issues and communication
5 The effects of using IT
5.1 Microprocessor-controlled devices
5.2 Potential health problems related to the prolonged use of IT equipment
6 ICT applications
6.1 Communication
6.2 Modelling applications
6.3 Computer controlled systems > automated-systems
6.4 School management systems
6.5 Booking systems
6.6 Banking applications
6.7 Computers in medicine
6.8 Expert systems > ai
6.9 Computers in the retail industry
6.10 Recognition systems
6.11 Satellite systems
7 The systems life cycle
7.1 Analysis > system-life-cycle
7.2 Design > system-life-cycle
7.3 Development and testing > system-life-cycle, testing
7.4 Implementation > system-life-cycle
7.5 Documentation > system-life-cycle
7.6 Evaluation > system-life-cycle
8 Safety and security
8.1 Physical safety
8.2 eSafety
8.3 Security of data > cyber-security
9 Audience
9.1 Audience appreciation
9.2 Copyright
10 Communication
10.1 Communication with other ICT users using email
10.2 Effective use of the internet > internet
# Paper 2: Document Production, Databases and Presentations | 2 hours 15 minutes | 70 marks | 30% | A practical test. The skills in chapters 11 to 16 are used in Paper 3 too.
11 File management
11.1 Manage files effectively
11.2 Reduce file sizes for storage or transmission > compression
12 Images
13 Layout
13.1 Create or edit a document
13.2 Tables
13.3 Headers and footers
14 Styles
15 Proofing
15.1 Software tools
15.2 Proofing techniques
16 Graphs and charts
17 Document production
18 Databases
18.1 Create a database structure > databases
18.2 Manipulate data
18.3 Present data
19 Presentations
# Paper 3: Spreadsheets and Website Authoring | 2 hours 15 minutes | 70 marks | 30% | A practical test.
20 Spreadsheets
20.1 Create a data model > spreadsheets
20.2 Manipulate data > spreadsheets
20.3 Present data
21 Website authoring
21.1 Web development layers > html-css
21.2 Create a web page > html-css
21.3 Use stylesheets > html-css
`,
      },
      {
        slug: "a-level-computer-science", class: "AS & A Level", title: "Computer Science", codes: ["9618"],
        exams: "Checked against the syllabus for exams in 2026. Cambridge has since published one for 2027 to 2029.", source: CAMBRIDGE + "697372-2026-syllabus.pdf",
        syllabus: `
# AS, Paper 1: Theory Fundamentals | 1 hour 30 minutes | 75 marks | 50% of AS, 25% of A Level
1 Information representation
1.1 Data representation > number-systems
1.2 Multimedia > text-sound-images
1.3 Compression > compression
2 Communication
2.1 Networks including the internet > networks, internet
3 Hardware
3.1 Computers and their components > storage
3.2 Logic gates and logic circuits > logic-gates
4 Processor fundamentals
4.1 CPU architecture > cpu
4.2 Assembly language
4.3 Bit manipulation
5 System software
5.1 Operating systems > operating-systems
5.2 Language translators > translators
6 Security, privacy and data integrity
6.1 Data security > cyber-security
6.2 Data integrity > error-detection
7 Ethics and ownership
7.1 Ethics and ownership
8 Databases
8.1 Database concepts > databases, normalisation
8.2 Database management systems (DBMS)
8.3 DDL and DML > databases
# AS, Paper 2: Fundamental Problem-solving and Programming Skills | 2 hours | 75 marks | 50% of AS, 25% of A Level
9 Algorithm design and problem-solving
9.1 Computational thinking skills > algorithms
9.2 Algorithms > algorithms
10 Data types and structures
10.1 Data types and records > programming-basics
10.2 Arrays > arrays, searching-sorting
10.3 Files
10.4 Introduction to abstract data types (ADT) > stacks-and-queues
11 Programming
11.1 Programming basics > programming-basics
11.2 Constructs > selection-and-loops
11.3 Structured programming > subprograms
12 Software development
12.1 Program development life cycle > system-life-cycle
12.2 Program design
12.3 Program testing and maintenance > testing
# A Level, Paper 3: Advanced Theory | 1 hour 30 minutes | 75 marks | 25% of A Level | This paper also covers chapters 19 and 20.
13 Data representation
13.1 User-defined data types
13.2 File organisation and access
13.3 Floating-point numbers, representation and manipulation
14 Communication and internet technologies
14.1 Protocols
14.2 Circuit switching, packet switching > data-transmission
15 Hardware and virtual machines
15.1 Processors, parallel processing and virtual machines
15.2 Boolean algebra and logic circuits > logic-gates
16 System software
16.1 Purposes of an operating system (OS) > operating-systems
16.2 Translation software > translators
17 Security
17.1 Encryption, encryption protocols and digital certificates > encryption
18 Artificial intelligence (AI)
18.1 Artificial intelligence > ai
# A Level, Paper 4: Practical | 2 hours 30 minutes | 75 marks | 25% of A Level | You write programs for chapters 19 and 20, but not low-level or declarative ones.
19 Computational thinking and problem-solving
19.1 Algorithms > searching-sorting, stacks-and-queues
19.2 Recursion > recursion
20 Further programming
20.1 Programming paradigms > oop
20.2 File processing and exception handling
`,
      },
      {
        slug: "a-level-information-technology", class: "AS & A Level", title: "Information Technology", codes: ["9626"],
        exams: "Exams in 2025, 2026 and 2027", source: CAMBRIDGE + "662482-2025-2027-syllabus.pdf",
        syllabus: `
# AS, Papers 1 and 2: Theory and Practical | 1 hour 45 minutes and 2 hours 30 minutes | 70 and 90 marks | 50% of AS each, 25% of A Level each | Paper 1 covers chapters 1 to 11. Paper 2 sets practical tasks from chapters 8 to 11.
1 Data processing and information
1.1 Data and information
1.2 Quality of information
1.3 Encryption > encryption
1.4 Checking the accuracy of data > testing
1.5 Data processing
2 Hardware and software
2.1 Mainframe computers and supercomputers
2.2 System software > operating-systems, translators
2.3 Utility software
2.4 Custom-written and off-the-shelf software
2.5 User interfaces
3 Monitoring and control
3.1 Monitoring and measurement technologies > automated-systems
3.2 Control technologies > automated-systems
4 Algorithms and flowcharts
4.1 Algorithms > algorithms, selection-and-loops
4.2 Flowcharts > algorithms
5 eSecurity
5.1 Personal data
5.2 Malware > cyber-security
6 The digital divide
6.1 The digital divide
7 Expert systems
7.1 Expert systems > ai
8 Spreadsheets
8.1 Creating a spreadsheet > spreadsheets
8.2 Testing a spreadsheet > testing
8.3 Using a spreadsheet
8.4 Graphs and charts
9 Modelling
9.1 Modelling and simulations
10 Database and file concepts
10.1 Creating a database > databases
10.2 Normalisation to third normal form (3NF) > normalisation
10.3 Data dictionary
10.4 File and data management
11 Video and audio editing
11.1 Video editing
11.2 Audio editing
# A Level, Papers 3 and 4: Advanced Theory and Advanced Practical | 1 hour 45 minutes and 2 hours 30 minutes | 70 and 90 marks | 25% of A Level each | Paper 3 covers chapters 12 to 21. Paper 4 sets practical tasks from chapters 17 to 21.
12 IT in society
12.1 Digital currencies
12.2 Data mining
12.3 Social networking services and platforms
12.4 The impact of IT
12.5 Technology enhanced learning
13 New and emerging technologies
13.1 New and emerging technologies
14 Communications technology
14.1 Networks > networks
14.2 Components in a network > networks
14.3 Network servers
14.4 Cloud computing
14.5 Data transmission across networks > data-transmission
14.6 Network protocols
14.7 Wireless technology
14.8 Mobile communication systems
14.9 Network security > cyber-security
14.10 Disaster recovery management
15 Project management
15.1 Stages of the project life cycle
15.2 Project management software
15.3 Tools and techniques for project management
16 System life cycle
16.1 Stages in the system life cycle > system-life-cycle
16.2 Analysis > system-life-cycle
16.3 Design > system-life-cycle
16.4 Development and testing > system-life-cycle, testing
16.5 Implementation > system-life-cycle
16.6 Documentation > system-life-cycle
16.7 Evaluation > system-life-cycle
16.8 Methods of software development
16.9 Prototyping
16.10 Maintenance > system-life-cycle
17 Data analysis and visualisation
17.1 Data analysis and visualisation
18 Mail merge
18.1 Mail merge
19 Graphics creation
19.1 Common graphics skills
19.2 Vector graphics
19.3 Bitmap images > text-sound-images
19.4 Compression > compression
19.5 Text
20 Animation
20.1 Animation
21 Programming for the web
21.1 Programming for the web
`,
      },
    ],
  },
  {
    id: "akueb", label: "AKUEB", name: "Aga Khan University Examination Board",
    topicWord: "Topic",
    note: "AKUEB doesn't give its subjects codes.",
    courses: [
      {
        slug: "ssc-computer-science", class: "SSC", classNote: "Grades IX and X", title: "Computer Science", codes: [],
        exams: "Grade IX exams from 2026, Grade X from 2027", source: AKU + "Computer%20Science%20SSC%20Syllabus%202025_.pdf",
        syllabus: `
# Grade IX | 3 hours | 75 marks | 65 theory, 10 practical
1 The computer system
1.1 Understanding of natural and artificial systems
1.2 Computational architecture > cpu, storage
1.3 Memory measurement units > storage
1.4 Software and hardware engineering
1.5 Computer software > operating-systems
1.6 Programming languages > translators
1.7 Data communication > data-transmission
1.8 Communication devices > networks
1.9 Computer networks > networks
1.10 Packet switching and circuit switching > data-transmission
1.11 Data communication standards
1.12 OSI model
1.13 The internet > internet
2 Computational thinking and algorithms
2.1 Understanding the problem > algorithms
2.2 Algorithm > algorithms
2.3 Flowchart > algorithms
3 Programming fundamentals (JavaScript, HTML and CSS)
3.1 Introduction to the world wide web > internet
3.2 Introduction to HTML > html-css
3.3 Designing webpage I: text formatting > html-css
3.4 Designing webpage II: creating lists > html-css
3.5 Designing webpage III: images and backgrounds > html-css
3.6 Designing webpage IV: hyperlinks > html-css
3.7 Designing webpage V: forms
3.8 Designing webpage VI: creating tables > html-css
3.9 Cascading Style Sheet (CSS) > html-css
3.10 Programming basics (JavaScript) > programming-basics
3.11 Operators in JavaScript > programming-basics
4 Data and analysis
4.1 Scope of data science
4.2 Data types, data collection and data storage
4.3 Big data and its applications in real-world business
5 Applications of computer science
5.1 Applications of artificial intelligence > ai
5.2 Applications of machine learning > ai
5.3 Application of cloud computing
6 Impact of computing
6.1 Impact of computing
6.2 Computer security > cyber-security
6.3 Cyber security > cyber-security
7 Entrepreneurship in the digital age
7.1 Exploring entrepreneurship in the digital age
7.2 The digital landscape
# Grade X | 3 hours | 75 marks | 65 theory, 10 practical
8 Number systems and encoding schemes
8.1 Number systems > number-systems
8.2 Binary arithmetic: addition, subtraction, multiplication and division > number-systems
8.3 Encoding data scheme representation > text-sound-images
8.4 Introduction to operating system > operating-systems
8.5 Classification and types of operating system
8.6 Interrupts and buffers > operating-systems
8.7 Integrated development environment (IDE) software > translators
9 Computational thinking and algorithm
9.1 Algorithm and flowchart > algorithms, searching-sorting
10 Programming in JavaScript
10.1 Introduction to programming languages > translators
10.2 Input and output functions in JavaScript > programming-basics
10.3 Operators in JavaScript > programming-basics
10.4 Conditional control structure > selection-and-loops
10.5 Loop structure > selection-and-loops
10.6 Introduction to arrays > arrays
11 Data and analysis
11.1 Scope of artificial intelligence > ai
11.2 Scope of machine learning > ai
11.3 Big data and its applications in real-world business
12 Security, privacy and data integrity
12.1 Safe and responsible use of information sources
12.2 Cyberbullying and harassment
12.3 The digital divide
13 Digital literacy
13.1 Digital literacy and tools of digital technology
13.2 Digital artefact design and development
14 Entrepreneurship in the digital age
14.1 Digital marketing fundamentals
14.2 Digital tools to conduct research, surveys and questionnaires
`,
      },
      {
        slug: "hssc-computer-science", class: "HSSC", classNote: "Grades XI and XII", title: "Computer Science", codes: [],
        exams: "Grade XI exams from 2026, Grade XII from 2027", source: AKU + "Computer%20Science%20HSSC%20Syllabus%202025.pdf",
        syllabus: `
# Grade XI | 3 hours | 100 marks | 85 theory, 15 practical
1 Computing systems
1.1 Data representation in a digital computer > number-systems
1.2 Logic gates > logic-gates
1.3 Karnaugh map (K-map)
1.4 Software development > system-life-cycle
1.5 Network topology > networks
1.6 Cloud computing
1.7 Understanding cybersecurity fundamentals > cyber-security
1.8 Common cybersecurity threats > cyber-security
1.9 Data encryption > encryption
2 Computational thinking and algorithm
2.1 Computational thinking and artefacts > algorithms
2.2 Algorithm > searching-sorting
3 Programming fundamentals (Python)
3.1 Programming basics > programming-basics
3.2 Turtle graphics
3.3 Libraries
3.4 Constants and variables in Python programming > programming-basics
3.5 Input output handling > programming-basics
3.6 Operators in Python programming > programming-basics
3.7 Selection statements in Python programming > selection-and-loops
3.8 Repetition (loop) in Python programming > selection-and-loops
3.9 Debugging in Python > testing
4 Data and analysis
4.1 Statistical modelling
4.2 Experimental design in data science
4.3 Statistics and data visuals
5 Applications of computer science
5.1 Introduction to Internet of Things (IoT)
5.2 Core technologies powering IoT
5.3 Blockchain and blockchain networks
5.4 Stakeholders in AI systems
6 Impacts of computing
6.1 Information sources
6.2 Information privacy and security
6.3 Ethical use of information
6.4 Connectivity in computing
6.5 Environmental impacts of connectivity in computing
6.6 Cultural impacts of connectivity
6.7 Human impact of connectivity
7 Digital literacy
7.1 Introduction to digital literacy
7.2 Introduction to advanced search techniques
7.3 Designing data-collection approaches
8 Entrepreneurship in the digital age
8.1 Designing and iterating user-centred prototypes
# Grade XII | 3 hours | 100 marks | 85 theory, 15 practical
9 Computing systems
9.1 Usability, security and accessibility of devices
9.2 Human interaction with computer systems in terms of usability
9.3 Design consideration
10 Computational thinking and algorithm
10.1 Complex data structure > stacks-and-queues
10.2 Operations on data structures > stacks-and-queues, searching-sorting
10.3 Applications of data structures > stacks-and-queues
11 Programming fundamentals (Python)
11.1 Introduction to function in Python programming > subprograms
11.2 Passing arguments and returning values > subprograms
11.3 Classes and objects in object-oriented programming (OOP) > oop
11.4 Access modifiers (public, private and protected) > oop
11.5 Pillars of OOP (inheritance, encapsulation, abstraction and polymorphism) > oop
11.6 Working with list > arrays
11.7 Working with dictionaries
11.8 File handling in Python programming
11.9 Introduction to database (MS SQL) > databases
11.10 Data normalisation > normalisation
11.11 Structured Query Language (SQL) > databases
11.12 Connecting database with Python
12 Data and analysis
12.1 Introduction to machine learning (ML) > ai
12.2 Hypothesis and hypothesis testing
12.3 Key model performance metrics
13 Applications of computer science
13.1 Applications of IoT, cloud computing and blockchain in Pakistan
13.2 Deep learning and its application
14 Impacts of computing
14.1 Introduction to privacy and security
14.2 Security protocols
14.3 Cryptography > encryption
15 Digital literacy
15.1 Advanced searches and digital tools in research
15.2 Plan, execute and communicate research
16 Entrepreneurship in the digital age
16.1 Understanding minimum viable product (MVP) and business ideas
`,
      },
      {
        slug: "hssc-computer-studies", class: "HSSC", classNote: "Grade XII, Commerce group", title: "Computer Studies", codes: [],
        exams: "Annual exams from 2023", source: AKU + "Computer%20Studies%20XI-XII%20Syllabus%202022.pdf",
        syllabus: `
# Grade XII | 3 hours | 75 marks | 60 theory, 15 practical
1 Basics of information technology
1.1 Basic concepts of IT
1.2 Hardware and software
1.3 Input and output devices
1.4 Operating system and computer programs > operating-systems
1.5 Basic units of data storage and memory > storage
1.6 Information systems development > system-life-cycle
2 Applications and uses of computers
2.1 Impacts of computers in our daily life
2.2 Types and uses of systems in everyday life, education, banks, home, business and industries
3 Computer hardware
3.1 Computer architecture > cpu
3.2 Computer operations > cpu
4 Security, copyright and the governing laws
4.1 Computer crimes > cyber-security
4.2 Virus and anti-virus issues > cyber-security
4.3 Data protection and legislation
5 Uses of software
5.1 Word processing (MS Word)
5.2 Spreadsheet (MS Excel) > spreadsheets
5.3 PowerPoint presentation
5.4 Presentations using Prezi
6 Basics of database (MS Access)
6.1 Basic concepts > databases
6.2 Using Access
6.3 Create new database
6.4 Modification
6.5 Relationships > databases
7 Advance database (MS Access)
7.1 Insertion and editing record
7.2 Searching and sorting records
7.3 Using queries > databases
7.4 Using forms
7.5 Using reports
8 Algorithm and flowchart
8.1 Understanding the problem > algorithms
8.2 Algorithm > algorithms
8.3 Flowchart > algorithms
9 Introduction to C language
9.1 High level programming language > translators
9.2 Basic structure of a C program
9.3 The environment of C
10 Creating a C program
10.1 Creating, editing and saving a source program
10.2 Compiling, linking and executing a program > translators
11 Fundamentals of C language
11.1 Data types
11.2 Input and output statements
11.3 Functions and subroutines
11.4 Operators
12 Control statements
12.1 Loops
12.2 Conditional statements
13 Functions
13.1 Uses of functions
13.2 Arguments
`,
      },
    ],
  },
  {
    id: "pearson", label: "Pearson", name: "Pearson Edexcel",
    topicWord: "Topic",
    courses: [
      {
        slug: "igcse-computer-science", class: "IGCSE", title: "Computer Science", codes: ["4CP0"], dialect: "pearson",
        exams: "Exams since 2019", source: PEARSON + "International%20GCSE/computer-science/2017/teaching-and-learning-materials/international-gcse-computer-science-getting-started-guide.pdf",
        syllabus: `
# Papers 1 and 2: Principles of Computer Science, and Application of Computational Thinking | 2 hours and 3 hours | 80 marks each | 50% each | Both papers cover every topic. Paper 2 is a practical exam on a computer.
1 Problem solving
1.1 Algorithms > algorithms, searching-sorting
1.2 Decomposition and abstraction > algorithms
2 Programming
2.1 Develop code > testing
2.2 Constructs > selection-and-loops
2.3 Data types and structures > programming-basics, arrays
2.4 Input and output > programming-basics
2.5 Operators > programming-basics
2.6 Subprograms > subprograms
3 Data
3.1 Binary > number-systems
3.2 Data representation > text-sound-images
3.3 Data storage and compression > compression
3.4 Encryption > encryption
4 Computers
4.1 Machines and computational models
4.2 Hardware > cpu, storage
4.3 Logic > logic-gates
4.4 Software > operating-systems
4.5 Programming languages > translators
5 Communication and the internet
5.1 Networks > networks, data-transmission
5.2 Network security > cyber-security
5.3 The internet and the world wide web > internet
6 The bigger picture
6.1 Emerging trends, issues and impact > ai
`,
      },
      {
        slug: "igcse-ict", class: "IGCSE", title: "Information and Communication Technology", short: "ICT", codes: ["4IT1"], dialect: "python",
        exams: "Exams since 2019", source: PEARSON + "International%20GCSE/General/Pearson-Edexcel-International-GCSE-9-1-ICT-Feb-2017.pdf",
        syllabus: `
# Paper 1: Written paper | 1 hour 30 minutes | | 50%
1 Digital devices > storage, operating-systems
2 Connectivity > networks
3 Operating online > internet, cyber-security
4 Online goods and services
# Paper 2: Practical paper | 3 hours | | 50%
5 Applying information and communication technology
6 Software skills > spreadsheets, databases, html-css
`,
      },
      {
        slug: "international-a-level-computer-science", class: "International A Level", title: "Computer Science", codes: ["XCP01", "YCP01"], dialect: "python",
        codeNote: "XCP01 is the AS, YCP01 the full A Level",
        exams: "New syllabus, for teaching from September 2026", source: PEARSON + "International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf",
        syllabus: `
# AS, Unit 1: Principles of Computer Science | 1 hour 30 minutes | 80 marks | 50% of AS, 25% of A Level
1 Computer systems
1.1 Computer architecture > cpu
1.2 The operating system (OS) > operating-systems
2 Data representation
2.1 Numbers > number-systems
2.2 Binary arithmetic > number-systems
2.3 Text > text-sound-images
3 Encryption and networks
3.1 Network fundamentals > networks
3.2 Encryption > encryption
4 Data structuring
4.1 Relational databases > databases
4.2 Data structures > arrays
4.3 Abstract data types (ADTs) > stacks-and-queues
5 Problem-solving
5.1 Techniques and tools > algorithms, recursion, testing
5.2 Algorithms for sorting and searching > searching-sorting
5.3 Boolean logic > logic-gates
5.4 Programming paradigms
6 Enabling technologies
6.1 Big data science
6.2 Artificial intelligence (AI) > ai
6.3 Tools > translators
# AS, Unit 2: Practical Programming and Problem-solving | 3 hours | 80 marks | 50% of AS, 25% of A Level | A practical exam on a computer.
7 Programming
7.1 Programming constructs > programming-basics, selection-and-loops, subprograms
8 Organising and handling data
8.1 Data types and structures > programming-basics, arrays
8.2 Data handling methods > stacks-and-queues
8.3 Relational databases > databases
9 Best practice
9.1 Program design
9.2 Clean code
9.3 Functionality > testing
10 Computational thinking and algorithms
10.1 Computational thinking > algorithms
10.2 Implementing algorithms
10.3 Algorithms for sorting and searching > searching-sorting
10.4 Recursion > recursion
# A Level, Unit 3: Advanced Principles of Computer Science | 1 hour 30 minutes | 80 marks | 25% of A Level
11 Computer systems and data representation
11.1 Computer architecture
11.2 The operating system
11.3 Data representation
12 Cybersecurity and networks
12.1 Networking > data-transmission, internet
12.2 The Internet of Things (IoT)
12.3 Cybersecurity > cyber-security, error-detection
12.4 Computing paradigms
13 Programming languages
13.1 Types of programming languages > oop
14 Data structuring
14.1 Abstract data types (ADTs) > stacks-and-queues
15 Problem-solving
15.1 Algorithm design techniques
15.2 Algorithms > searching-sorting
15.3 Algorithmic efficiency
15.4 Boolean logic > logic-gates
16 Emerging technologies and professional practice
16.1 Emerging technologies
16.2 Professionalism
# A Level, Unit 4: Advanced Practical Programming and Problem-solving | 3 hours | 80 marks | 25% of A Level | A practical exam on a computer.
17 Programming
17.1 Fundamental concepts
17.2 Creating solutions
18 Representing and handling data
18.1 Data handling methods
18.2 Methods for handling abstract data types (ADTs) > stacks-and-queues
19 Best practice
19.1 Program design
19.2 Clean code
19.3 Functionality > testing
20 Additional programming paradigms
20.1 Object-oriented and functional programming > oop
21 Algorithms
21.1 Sorting algorithms > searching-sorting
21.2 Shortest path and compression > compression
`,
      },
      {
        slug: "international-a-level-information-technology", class: "International A Level", title: "Information Technology", codes: ["XIT11", "YIT11"], dialect: "python",
        codeNote: "XIT11 is the AS, YIT11 the full A Level",
        exams: "Exams since 2019", source: PEARSON + "International%20Advanced%20Level/Information-Technology/2018/specification-and-sample-assessment/International-AL-Information-Technology-Spec.pdf",
        syllabus: `
# AS, Unit 1: Written exam | 2 hours | 80 marks | 50% of AS, 25% of A Level
1 Hardware and software
1.1 Hardware > storage
1.2 Software > operating-systems
2 Networks
2.1 Network models and protocols
2.2 Network design and implementation > networks
2.3 Network security > cyber-security
3 The online environment
3.1 The internet and the world wide web > internet
3.2 Operating online
3.3 Online communities
3.4 The cloud
4 IT systems
4.1 Systems design > system-life-cycle
4.2 Dataflow
4.3 Flowcharts > algorithms
4.4 Systems
5 Data and databases
5.1 Data and information
5.2 Structured data > databases
5.3 Structured query language (SQL) > databases
6 Wider issues
6.1 Environmental
6.2 Legal, moral and ethical
6.3 Society
# AS, Unit 2: Practical exam | 3 hours | 80 marks | 50% of AS, 25% of A Level
7 Understanding the functionality of HTML
7.1 Document structure > html-css
7.2 Structural markup > html-css
7.3 Page components > html-css
8 Understanding the functionality of CSS
8.1 Writing CSS > html-css
8.2 Styling web pages > html-css
8.3 Positioning content
8.4 CSS animations
9 Understanding the functions of JavaScript
9.1 Document Object Model
9.2 Regular expressions
9.3 Programmed functionality
10 Designing web pages
10.1 Principles of design
10.2 Principles of accessibility
10.3 Principles of usability
11 The semantic web
11.1 Writing semantic code
# A Level, Unit 3: Written exam | 2 hours | 80 marks | 25% of A Level
12 Manipulating data
12.1 Data integrity
12.2 Relational databases > databases, normalisation
12.3 Big Data
13 Enabling technologies
13.1 Virtualisation
13.2 Distributed systems
13.3 Human computer interaction
13.4 Storing and securing data
13.5 Encryption > encryption
14 Using IT systems in organisations
14.1 Role of IT systems
14.2 Operational issues
15 Systems development
15.1 Project management
15.2 Waterfall method > system-life-cycle
15.3 Agile approach
15.4 Diagrams used in system design and development
16 Emerging technologies
16.1 Machine learning > ai
16.2 Virtual and augmented reality
16.3 Internet of Things
# A Level, Unit 4: Practical exam | 3 hours | 80 marks | 25% of A Level
17 Use of features of database solutions
17.1 Database applications
17.2 User needs
17.3 User experience
18 Relational database concepts
18.1 Structuring data > databases, normalisation
18.2 Relational data structures > databases
18.3 Data entry and validation techniques > testing
19 Database solutions
19.1 Using database software
19.2 User interface
19.3 Testing the solution > testing
19.4 Evaluation and enhancement
`,
      },
    ],
  },
];
