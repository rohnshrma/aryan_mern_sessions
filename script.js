// ===================================================================
// script.js  —  JavaScript Session 01 : Output, Input & Variables
// -------------------------------------------------------------------
// JavaScript is the programming language of the web. HTML gives
// structure, CSS gives styling, and JavaScript gives BEHAVIOUR.
// Every browser has a built-in JS engine (Chrome uses V8) which
// reads this file line by line, from TOP to BOTTOM, and executes it.
// ===================================================================

// ===================================================================
// 1. OUTPUT  —  how do we show something to the user?
// ===================================================================

// -------------------------------------------------------------------
// 1.1  console.log()  — the developer's best friend
// -------------------------------------------------------------------
// "console" is an object given to us by the browser, and "log" is a
// method (a function sitting inside an object) which prints whatever
// we pass to it inside the browser's Console.
// To see it: Right click on page -> Inspect -> Console tab.
// Shortcut: F12 (Windows) or Cmd + Option + I (Mac).
//
// NOTE: console.log is only for US, the developers. A normal user
// never opens the console. It is used mainly for DEBUGGING, that is
// to check whether our values are correct or not.

// console.log(23 ** 23);
//   ** is the EXPONENT operator, it means "power of".
//   So 23 ** 23 is 23 raised to the power 23.
//   JavaScript will calculate this and print a very big number.

// console.log("hello world");
//   Here we are passing a STRING. Any text wrapped inside quotes
//   ("double") or ('single') or (`backticks`) is called a string.

// -------------------------------------------------------------------
// 1.2  alert()  —  the pop-up box
// -------------------------------------------------------------------
// window.alert() shows a small pop-up dialog box on the screen with
// an OK button. Unlike console.log, the USER can actually see this.
//
// Important concept: "window" is the GLOBAL OBJECT of the browser.
// It represents the browser window itself. Every built-in browser
// feature is a property of window — alert, prompt, document, etc.

// window.alert("im window alert");
// alert("im also window alert");
//   Both the lines above do exactly the SAME work.
//   Reason: since "window" is the global object, JavaScript lets us
//   skip writing it. So alert() is just a shortcut for window.alert().
//
//   One drawback: alert() is BLOCKING in nature. Till the user clicks
//   OK, the whole page freezes. That is why in real projects we use
//   custom modals / toast messages instead of alert.

// ===================================================================
// 2. INPUT  —  how do we take something FROM the user?
// ===================================================================

// prompt("Enter your name : ", "john doe");
//   prompt() also shows a pop-up, but with a TEXT BOX inside it.
//   It accepts two arguments (inputs):
//     1st argument -> "Enter your name : "  = the message/label shown
//     2nd argument -> "john doe"            = the DEFAULT value which
//                                             appears pre-filled
//
//   Whatever the user types, prompt RETURNS it back to us.
//   VERY IMPORTANT: prompt ALWAYS returns a STRING — even if the user
//   types 25, we get "25" (text), not the number 25.
//   And if the user presses Cancel, we get null (meaning "nothing").

// ===================================================================
// 3. VARIABLES  —  the heart of programming
// ===================================================================

// A variable is an empty container used to store data, having a label
// on it which is known as a "variable name" / "identifier".
//
// Simple analogy: think of a variable as a labelled box in a godown.
// The BOX is the memory space, the LABEL is the variable name, and
// the things kept inside the box are the VALUE. Later on, instead of
// remembering the exact memory location, we just say the label name
// and JavaScript brings out the value for us.

// -------------------------------------------------------------------
// 3.1  How to create a variable?
// -------------------------------------------------------------------
// The three keywords below are used to create a variable:
//
//   var    -> the oldest way (from 1995). Function-scoped. It allows
//             re-declaration, which can cause bugs. Mostly avoided
//             in modern code, but you must know it for interviews.
//   let    -> modern way (ES6, 2015). Block-scoped. Value CAN be
//             changed later. This is our default choice.
//   const  -> modern way (ES6, 2015). Block-scoped. Value CANNOT be
//             re-assigned once set. Use it when the value is fixed.

var age; // declaration
// Breaking this single line into parts:
//   var  : the keyword which does variable DECLARATION, that is, it
//          tells JS "please reserve some memory space for me"
//   age  : the variable name (the label on our box)
//
// Right now the box is EMPTY. JavaScript automatically puts a special
// value inside it called "undefined", which means "declared, but no
// value has been given yet".

age = 34; // initialization
// Breaking this line into parts:
//   age  : variable name — the box we created above
//    =   : assignment operator. Note carefully — in programming, "="
//          does NOT mean "is equal to". It means "put the value from
//          the RIGHT side into the container on the LEFT side".
//          (For comparison we use == and === , which comes later.)
//   34   : the value being stored
//    ;   : end of statement, like a full stop in English. It tells
//          JS "this instruction is finished".

var yourname = "john doe"; // declaration and initialization
// Here we have done BOTH the steps in a single line, which is the
// most common style used in real code. Declare and give value at once.

console.log(yourname);
// This prints "john doe" in the console.
// Observe: we are NOT writing quotes around yourname here. If we had
// written console.log("yourname") then the literal text "yourname"
// would print. Without quotes, JS treats it as a variable name and
// fetches the value stored inside it. Quotes = text, no quotes = variable.

var yourAge = prompt("Enter your age : ");
// Two things are happening in one line, from RIGHT to LEFT:
//   Step 1: prompt() runs, the pop-up opens, user types the age.
//   Step 2: whatever the user typed is returned and then stored
//           inside our variable "yourAge".
// Remember the catch — this value is a STRING. So if the user types
// 20, then yourAge + 5 will give "205" (joining), not 25 (addition).
// To fix that we convert it using Number(yourAge) or parseInt(yourAge).

console.log(yourAge);
// Prints whatever the user entered in the pop-up.

// ===================================================================
// 4. VARIABLE NAMING CONVENTIONS  —  the rules (compulsory)
// ===================================================================
// These are RULES, not suggestions. If we break them, JavaScript will
// throw a SyntaxError and our whole file will stop running.

// -------------------------------------------------------------------
// Rule 1 : No space is allowed in a variable name
// -------------------------------------------------------------------
// var my name;                     // wrong
//   JS reads "my" as the variable name, then sees "name" and gets
//   confused because it was not expecting a second word there.
//   Correct way -> var myName;  or  var my_name;

// -------------------------------------------------------------------
// Rule 2 : A variable name cannot START with a number, but it can
//          include or end with a number
// -------------------------------------------------------------------
// var 1name;                       // wrong
//   Reason: the moment JS sees a digit at the start, it assumes a
//   number is coming, so "1name" breaks the parsing.

var name1; // correct  -> number at the end is perfectly fine
var na1me; // correct  -> number in the middle is also fine

// -------------------------------------------------------------------
// Rule 3 : A variable name cannot start, include or end with a
//          special symbol, EXCEPT underscore "_" and dollar "$"
// -------------------------------------------------------------------
// var #name;                       //  wrong
// var %hello;                      // wrong
//   Reason: symbols like # % & * - + / already have their own meaning
//   in JavaScript (they are operators), so they cannot be part of a name.

var $$$$name; // correct -> $ is allowed (jQuery became famous using $)
var ____name___; // correct -> _ is allowed (commonly used for private
//                              or temporary values, example _id)

// -------------------------------------------------------------------
// Rule 4 : Do not use RESERVED KEYWORDS as a variable name
// -------------------------------------------------------------------
// var for = 23;                    // wrong
//   "for", "if", "else", "while", "function", "return", "class",
//   "new", "this" etc. are reserved words — JavaScript has already
//   booked them for its own built-in work. So we cannot reuse them.

var forever = 45; // correct
//   "forever" merely CONTAINS the word "for", it is not the exact
//   keyword, so there is no problem at all.

// ===================================================================
// 5. SUGGESTIONS  —  good practices (not rules, but follow them)
// ===================================================================
// These will not give any error if broken, but every professional
// developer follows them so that the code stays readable in a team.

// Suggestion 1 : Start a variable name with a lowercase letter.
//   Reason: an Uppercase start is reserved by convention for Classes
//   and Constructors, example -> class Student, new Date().
//
//   Also keep names MEANINGFUL. "a", "x", "data1" tell us nothing,
//   whereas "studentAge" explains itself. Code is read far more
//   times than it is written.

// Suggestion 2 : In case of a multiword variable name, use a casing
//                style and stay consistent with it:

var helloWorldMyNameIs; // camelCase
//   First word small, then every next word's first letter capital.
//   It looks like the humps of a camel — hence the name.
//   This is the OFFICIAL standard for JavaScript. Always prefer this.

var hello_world_my_name_is; // snake_casing
//   All words small, joined using underscores, crawling like a snake.
//   Popular in Python, SQL and database column names.
//
//   Two more styles you will meet later:
//     PascalCase  -> HelloWorldMyName   (used for Classes & React components)
//     kebab-case  -> hello-world-my-name (used in CSS and HTML, NOT in JS,
//                    because in JS the "-" would be read as minus)
