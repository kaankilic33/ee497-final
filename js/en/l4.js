/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:4,w:'w4',title:'Introduction to C',sub:'Compiling, variables, bit operations, decisions and loops. It is fine if you have never written code.',sec:[
{id:'derleme',t:'How does your code reach the chip?',h:'You cannot just copy a C file to the chip. What happens in between?',r:'L4 p.2–5',b:[
{big:'A microcontroller does not know C. It only knows **machine code, made of 0s and 1s**.',x:'C is a general-purpose language developed by Dennis Ritchie at AT&T Bell Labs between 1969 and 1973. You write C, and tools translate it into the chip’s language.'},
{flow:[['Source code: main.c','The text you write. For example [[z = x + y;]]'],['Compiler','Translates C into machine instructions for **a specific processor**. Its output is an **object file**: the code is ready, but the links to other files are still empty.'],['Linker','**Joins** the object files and libraries, and fills in the addresses. Its output is an executable program.'],['Firmware (hex)','The file that is loaded into the chip’s flash memory.'],['Debugger','Lets you stop the running program and look inside it.']]},
{mini:'You compile the same C code for STM32 instead of PIC. Is the machine code the same?',o:[['It is the same','Every processor has different instructions.'],['It is different','The compiler’s output depends on the processor, the compiler and the optimization setting.']],a:1},
`### When you change the code

The changed file is **compiled again**, and the program is **linked again**. In Keil uVision, [[Project → Build Target]] does both at once.`,
{img:'4-4',cap:'Lauterbach debugger and logic analyzer',x:`### What is a debugger for?

Debuggers are hardware and software tools used to prove that the system works correctly. A good debugger has two properties:

- **Control:** you can stop the program and run it step by step.
- **Observability:** you can see the variables and registers.

It connects to the chip with JTAG, SWD, DAP, ETK or Aurora. Another example: PE Micro.`},
{key:'Compiler error or linker error?',why:'The **compiler** looks at one file: a missing semicolon, a wrong type. The **linker** looks across files: “I could not find this function anywhere” or “there are two [[main]] functions”.',ex:'“Each file compiles without errors on its own, but no program is produced.” Answer: the linker stage. You will meet the same thing in Lesson 12 with [[ert_main.c]].'},
{fix:'On slide 3 the sentence “An assembler is” was left unfinished and got merged with the linker definition. An assembler is the tool that translates assembly language into machine code.'}
]},
{id:'yapi',t:'The skeleton of a C program',h:'Every embedded program is made of the same four parts. See it once, recognize it always.',r:'L4 p.7–9',b:[
{ana:'Think of a restaurant. **#include** is the ingredient list, the **global variables** are the shared cupboard, the **functions** are the recipes, and **main** is the chef. The chef first prepares the kitchen, then repeats the same work until the evening: [[while(1)]].'},
{sol:'Read the skeleton piece by piece',say:'The colored places are the four main parts of the program.',code:`⟦#include "STM32L1xx.h"⟧     // register names

⟦int count;⟧                  // global variable: in RAM

⟦int function1(char x) {⟧     // function definition
  int i;                    // local variable
  i = x + 1;
  return i;
}

int main(void) {
  ⟦count = 0;⟧                // initial settings
  ⟦while (1) {⟧               // infinite loop
    count = function1(3);
  }
}`,n:['This file contains the chip’s register addresses and names. Without it, the compiler does not know what [[GPIOA]] is.','It is defined **outside** the functions, so everyone can see it.','Its return type is [[int]] and its input is one [[char]]. You write its body once and call it as many times as you like.','**Initialization:** prepare the variables, pins and peripherals. It runs only once.','An embedded program does not end; a car’s brake control cannot say “the program is finished”. [[for(;;)]] does the same job.']},
{img:'4-7',cap:'The skeleton on the slide: three sections marked on the right',x:'On the slide, the inside of main is split into three sections:\n\n1. **Declare local variables**\n2. **Initialize variables/devices**\n3. **Body of the program** (infinite loop)\n\nIf the exam gives you an empty main, write these three headings and start filling in below them.'},
`### How do you access a register?

The settings of every pin on the chip are kept in a **register**, that is, in a special memory cell. The header file gives that address a name.`,
{sol:'Make pin PA0 an input and read it',code:`void main(void) {
  uint16_t PAval;
  GPIOA->MODER ⟦&=⟧ ⟦~(0x00000003)⟧;   // PA0 = input
  PAval = ⟦GPIOA->IDR⟧;              // read the pins
}`,n:['“Take the existing value, AND it, write it back.” This way the settings of the other pins are **not disturbed**.','0x3 = binary 11. [[~]] inverts it: the last two bits are 0, the rest are 1. After the AND, only the two bits of PA0 become 00, and 00 means **Input**.','IDR = **Input Data Register**. It gives the state of all 16 pins at that moment in one read.']},
{tbl:[['PA0 bits','Mode'],['00','Input'],['01','Output'],['10','Timer'],['11','Analog']]},
{key:'Do not memorize register names',why:'The professor wrote it clearly on the slide: the names and steps change from chip to chip. What matters is the **logic**: which bit you make 0 or 1, and why. The names are given in the question or are in the lecture notes.',ex:'You get a register table and are told “make RA2 an output”. Read the table, mask the right bit.'}
]},
{id:'tip',t:'Variables and types',h:'Why is int not enough? Why do we bother with uint8_t and int16_t?',r:'L4 p.10–12',b:[
{ana:'A variable is a **box**. The type tells you the **size** of the box. A fridge does not fit in a shoe box, and 300 does not fit in an 8-bit box.'},
`Every variable is defined before it is used: **type + name**. The definition sets how many bytes are reserved and how the bits are read.`,
{code:`int  x, y, z;      // three ints
char a, b;         // two chars`,cap:'Definition'},
{tbl:[['Type','Bit','Range'],['[[uint8_t]] / unsigned char','8','0 … 255'],['[[int8_t]] / signed char','8','−128 … +127'],['[[uint16_t]] / unsigned short','16','0 … 65 535'],['[[int16_t]] / short','16','−32 768 … +32 767'],['[[uint32_t]] / unsigned int*','32','0 … 4 294 967 295'],['[[int32_t]] / int*','32','−2 147 483 648 … +2 147 483 647']]},
{key:'[[int]] is not the same size on every chip',why:'It is 4 bytes on STM32 and **2 bytes** on PIC and dsPIC. That is why embedded code uses types with the size in the name: [[uint16_t]] is 16 bits everywhere. The **u** at the start means “unsigned”, so there are no negative values.',ex:'“The code worked on STM32, but after moving to dsPIC the counter went negative after 32 767.” Cause: int is 16 bits there. Fix: [[int32_t]].'},
{mini:'[[uint8_t t = 250; t = t + 10;]] was executed. What is t now?',o:[['260','260 does not fit in 8 bits; the largest value is 255.'],['255','C does not stop there, it wraps around to the start.'],['4','After 255 comes 0: 250 + 10 = 260, 260 − 256 = 4. This is called **overflow**.']],a:2},
{sort:'What is the smallest type that is large enough for this value?',b:['uint8_t','int16_t','uint32_t'],i:[['Pedal position, 0–100%',0,'0–100 is below 255.'],['Temperature, −40 … +150 °C',1,'There are negative values and it goes above 127: int8_t is not enough.'],['Odometer, 300 000 km',2,'It is above 65 535.'],['The state of 8 LEDs',0,'Each LED is one bit.'],['Motor torque, −400 … +400 Nm',1,'It must be signed.']]},
{img:'4-12',cap:'Array: boxes of the same type, one after another',x:`### Array

It holds many values of the same type **side by side**.

[[int n[5];]] reserves five boxes: [[n[0]]] … [[n[4]]]. **The first index is always 0**, so the fourth element is [[n[3]]].

If each int is 4 bytes, the addresses go n, n+4, n+8 and so on.`},
`**Where does a variable live?** In a register, in RAM, or in ROM/Flash if it is constant. In terms of lifetime it is **automatic** or **static**; we will see this two stops later.`
]},
{id:'islem',t:'Addition, remainder and shifting',h:'The % sign does not mean percent. And << does not mean “much less than”.',r:'L4 p.6, 15–16',b:[
{tbl:[['Syntax','Meaning','Example (y = 7)'],['[[+ - * /]]','The four operations. With integers, division **cuts off the fraction**','7 / 2 = 3'],['[[%]]','The **remainder** of the division','7 % 2 = 1'],['[[x++]] / [[x--]]','Increase by one / decrease by one','x = x + 1'],['[[y += 2]]','Add to itself: y = y + 2','9'],['[[y << 2]]','Shift left by 2 bits = **× 4**','28'],['[[y >> 2]]','Shift right by 2 bits = **÷ 4**','1'],['[[a ? b : c]]','b if a is true, otherwise c','Short if/else']]},
{sol:'Follow the values',say:'We start with x = 1, y = 2. What happens after each line?',code:`x = 1;  y = 2;
z = x + 4*y;     // z = ⟦9⟧
x++;             // x = ⟦2⟧
y--;             // y = ⟦1⟧
x = y << 2;      // x = ⟦4⟧
z = y >> 2;      // z = ⟦0⟧
y += 2;          // y = ⟦3⟧`,n:['Multiplication comes first: 4·2 = 8, then 1 + 8.','++ increases by one.','−− decreases by one.','y = 1. Shifting left by one bit multiplies by 2, by two bits multiplies by 4.','1 / 4 = 0.25, but an integer keeps only the 0.','1 + 2.']},
{fix:'The comment on slide 16 says “same as x=y/4” for [[z = y>>2]]; the correct version is **z = y/4**.'},
{mini:'You want a task to run once every 10 ticks. Which condition?',o:[['[[tick / 10 == 0]]','This is always true while tick is 0–9, and never after that.'],['[[tick % 10 == 0]]','If the remainder is 0, it divides exactly by 10: 0, 10, 20… The scheduler in Lesson 8 does exactly this.'],['[[tick % 10 = 0]]','A single = is assignment, not comparison.']],a:1},
{key:'Integer division silently gives zero',why:'The result of [[1/4]] is 0, because both are integers. If you write [[1.0f/4]], you get 0.25. When you calculate a percentage, **multiply** first, then divide: [[pedal * 60 / 100]].',ex:'“The torque request is always 0: [[torque = pedal * (60/100);]]” The cause is 60/100 = 0.'}
]},
{id:'bit',t:'Touching a single bit',h:'Turning on an LED means making a single bit inside a byte 1.',r:'L4 p.17–18, 30–31',b:[
{big:'Half of embedded C is these four moves: **set a bit to 1, clear it to 0, flip it, check it.**'},
{tbl:[['Operator','Rule','Remember'],['[[&]] AND','1 if both are 1','Where there is a 0, the bit is **cleared**'],['[[|]] OR','1 if at least one is 1','Where there is a 1, the bit is **set**'],['[[^]] XOR','1 if they are different','Where there is a 1, the bit is **flipped**'],['[[~]] NOT','Flips all of them','The inverse of the mask']]},
{w:'bitlab'},
{sol:'The pattern of the four moves',say:'For bit 3. For another bit you change only the 3.',code:`PORTA ⟦|=⟧ (1 << 3);       // set to 1
PORTA ⟦&= ~⟧(1 << 3);      // clear to 0
PORTA ⟦^=⟧ (1 << 3);       // flip
if (PORTA ⟦&⟧ (1 << 3))    // is it 1?`,n:['OR is like adding: 1 << 3 = 0000 1000, and only that bit turns on.','[[~]] makes the mask 1111 0111. After the AND, only that bit turns off.','XOR with 1 flips the bit. It is the shortest way to blink an LED.','It clears the other bits. If what is left is not zero, the bit is 1. There is no = here: PORTA does not change.']},
{img:'4-18',cap:'Clear, select, set and flip bits with a mask',x:'A **mask** is a pattern that shows which bits you will touch.\n\n- [[A & 0xFE]] → clear bit 0\n- [[A & 0x01]] → clear everything except bit 0\n- [[A | 0x01]] → set bit 0 to 1\n- [[A ^ 0x01]] → flip bit 0\n\n0xFE = 1111 1110, 0x01 = 0000 0001.'},
{fix:'In the second example on slide 18 the operation is [[A & 0x01]], but the mask name below it is written as 0xFE; its bits (0000 0001) are correct, the name should be 0x01.'},
{key:'& and && are not the same thing',why:'[[&]] compares **bits**, and the result is a number. [[&&]] joins **conditions**, and the result is only 0 or 1. Use & to test a bit, && to join conditions.',ex:'“What are the results of [[1 & 2]] and [[1 && 2]]?” 0001 & 0010 = **0**. Neither number is zero, so 1 && 2 = **1**. The same if, two different results.'},
{mini:'What is [[10 & 12]]?',o:[['1','That would be [[10 && 12]].'],['8','1010 & 1100 = 1000 = 8.'],['14','That would be [[10 | 12]]: 1110.']],a:1},
{sol:'Generate a pulse on bit 0 of PORTA',say:'Pulse: 1 for a short time, then 0 again. (The exercise on slide 31)',code:`PORTA = PORTA ⟦| 0x01⟧;
PORTA = PORTA ⟦& 0xFE⟧;`,n:['Force bit 0 to 1, leave the other seven bits as they are.','0xFE = 1111 1110: bring only bit 0 down to 0.']}
]},
{id:'omur',t:'static, volatile, const, extern',h:'What happens to a variable when the function ends? Four keywords change the answer.',r:'L4 p.13–14, 19–26',b:[
{ana:'An **automatic** variable is the notepaper in a hotel room: it is thrown away when you check out, and the next guest finds a blank sheet. A **static** variable is the safe in the lobby: even when you leave, what is inside stays.'},
{w:'mem',opt:{title:'The same function is called three times',tip:'count is a normal variable, total is static. Watch the difference.',code:`void counterFunc(void) {
  int count = 0;
  static int total = 0;
  count++;
  total++;
}`,cells:[['count','stack'],['total','RAM (fixed)']],s:[{l:1,v:['–','0'],t:'The program has started. **total** is ready in RAM and is 0, even before the function is called. **count** does not exist yet.'},{l:2,v:['0','0'],h:[0],t:'Call 1: space was opened on the stack for count and 0 was written to it.'},{l:[4,5],v:['1','1'],h:[0,1],t:'Both became 1.'},{l:6,v:['–','1'],h:[0],t:'The function ended: count **is gone**. total stays where it is.'},{l:2,v:['0','1'],h:[0],t:'Call 2: count started from 0 again. The [[= 0]] line of total **does not run again**.'},{l:[4,5],v:['1','2'],h:[0,1],t:'count is 1 again, total is 2.'},{l:[4,5],v:['1','3'],h:[0,1],t:'Call 3: count is still 1, total is 3. If you want to keep a counter, you need **static**.'}]}},
{tbl:[['Keyword','What does it do?','When do you use it?'],['(none), inside a function','**Local, automatic.** Created on entry, deleted on exit','Temporary calculation'],['(none), outside functions','**Global.** Visible from everywhere, always alive','Shared state'],['[[static]] inside','Local, but **keeps its value**','Counter, previous error (PID)'],['[[static]] outside','Visible only from **that .c file**','The module’s private data'],['[[extern]]','“This variable is defined **in another file**”','Sharing between files'],['[[const]]','Cannot be changed; if it is global/static, it usually lives in **Flash**','Tables, pi, limits'],['[[volatile]]','**Read it from memory** every time, do not optimize','A flag changed by an ISR, a register'],['[[register]]','“It would be good to keep this in a CPU register.” The compiler may ignore it, and you cannot take its address','Short loop counter']]},
{sol:'A program that waits for an ISR',code:`⟦volatile⟧ uint8_t flag = 0;

void ISR(void) { flag = 1; }

int main(void) {
  while (⟦flag == 0⟧);     // wait for the ISR
  // continue
}`,n:['When the compiler looks at main, it thinks “nobody changes flag in this loop”, so it reads the value once and keeps it. volatile says **read it from memory again on every pass**.','Keep looping while the flag is 0. The semicolon at the end means “the body is empty”.']},
{key:'If you forget volatile, the program waits forever',why:'It works in the debug setting and freezes when optimization is turned on. That is why this error is hard to notice. Every variable that an ISR writes and main reads must be volatile.',ex:'“The flag becomes 1 in the ISR, but main does not leave the loop.” Answer: volatile is missing. Careful: volatile does not do the job of a mutex (Lesson 9).'},
{sol:'Let two files use the same variable',code:`// globals.h
⟦extern⟧ int speed;

// main.c
#include "globals.h"
⟦int speed = 0;⟧
void loop(void) { speed++; }`,n:['It does **not** reserve space, it only announces: “there is an int named speed; the linker will find where it is.”','The real definition. It is written **exactly once** in the project; if it is written twice, the linker gives an error.']},
{sort:'Which keyword is needed?',b:['static','volatile','const','extern'],i:[['A counter that is increased in an ISR and read in main',1],['The previous error of a PID, inside a function',0,'It must stay alive between calls.'],['A temperature correction table that never changes',2],['Using the speed defined in motor.c from can.c',3],['A hardware register changed by the timer',1]]}
]},
{id:'karar',t:'Making decisions: if and switch',h:'One missing “=” sign can leave a brake released.',r:'L4 p.27–34',b:[
{img:'4-27',cap:'The flow of if',x:'**if** runs the code inside the curly braces if the condition in the parentheses is true.\n\nIn C, true/false is really a number: **0 = false, everything that is not 0 = true**. That is why [[if (m)]] means “if m is not zero”.'},
{tbl:[['Condition','When it is true'],['[[m == b]]','is equal to'],['[[m != b]]','is not equal to'],['[[m < b]], [[m <= b]], [[m > b]], [[m >= b]]','less than / less than or equal / greater than / greater than or equal'],['[[a && b]]','if both are true'],['[[a || b]]','if at least one is true'],['[[!a]]','if a is false']]},
{key:'= assigns, == compares',why:'[[if (x = 5)]] **writes** 5 to x, and the result is 5, so it is always true. The compiler does not give an error.',ex:'“The motor always stops, whatever the speed is: [[if (fault = 1) stop();]]” Cause: assignment. The correct version is [[fault == 1]].'},
{sol:'Set Port A according to PB2',say:'The example on the slide: if PB2 is zero, Port A = 0, otherwise 0x20.',code:`void CheckPB2(void) {
  if ((GPIO_PORTB_DATA_R ⟦& 0x04⟧) ⟦== 0⟧) {
    GPIO_PORTA_DATA_R = 0;
  } ⟦else⟧ {
    GPIO_PORTA_DATA_R = 0x20;
  }
}`,n:['0x04 = 0000 0100, so only **bit 2**. The other pins are cleared.','If the result is 0, PB2 is zero. The parentheses are required: [[==]] is done **before** [[&]].','If the condition does not hold, this part runs. Exactly one of the two runs.']},
{mini:'You want to check whether n is **between** 1 and 5. Which one?',o:[['[[(n > 1) || (n < 5)]]','Every number is either greater than 1 or less than 5: this condition is always true!'],['[[(n > 1) && (n < 5)]]','Both limits must hold at the same time: AND.'],['[[1 < n < 5]]','C does not read this as in mathematics: first 1<n (0 or 1), then <5, always true.']],a:1},
`### When there are many options: switch

If a single variable is compared with **constant values**, switch is tidier than a chain of else-ifs.`,
{sol:'Gear selector',code:`switch (⟦gear⟧) {
  case 0:  torque = 0;          ⟦break;⟧
  case 1:  torque = pedal * 3;  break;
  case 2:  torque = pedal * 2;  break;
  ⟦default:⟧ torque = 0;          break;
}`,n:['The variable being tested is written once.','“Leave here.” If you do not write it, the program **falls into the next case** (fall-through) and overwrites torque.','Unexpected values come here. The golden rule in safety: in a situation you do not recognize, choose the safe value.']},
{fix:'The switch example on slide 34 has no [[break]] lines. As it is, when n = 0, **all** four lines run. It also says “equivalent to the previous slide”, but that one tests 1, 2, 3 and this one tests 0, 1, 2.'}
]},
{id:'dongu',t:'Repeating: while, do-while, for',h:'What do you do if the tire pressure sensor does not answer the first time?',r:'L4 p.35–42',b:[
{tbl:[['Loop','Does it check before or after?','When?'],['[[while (condition)]]','Checks **first**; it may never run','“Wait until this happens”'],['[[do { } while (condition);]]','Checks **afterwards**; it runs at least once','“Try, and if it fails, try again”'],['[[for (start; condition; step)]]','Checks first, has the counter built in','“Do it N times”']]},
{img:'4-39',cap:'Wait until PA0 = 1, then read Port B',x:'The **wait loop** is a classic of embedded code. Its body is empty: it goes round in the same place until the condition breaks.\n\nSomething must break the condition. If PA0 never becomes 1, the program **stays here**. This is why the watchdog exists (Lesson 6).'},
{sol:'TPMS: read until valid data arrives',say:'If the tire pressure message is invalid, it tries again.',code:`⟦do {⟧
  valid = readTPMS(⟦&pressure_kPa⟧);
} while (⟦!valid⟧);`,n:['At least one read is needed anyway. If you had used while, you would have to write the first read one more time before the loop.','The function will **write** the pressure to this variable, so we give its address. (The topic of Lesson 5.)','“If it is **not** valid, repeat.”']},
{img:'4-42',cap:'The three parts of for',x:'[[for (m = 0; m < 200; m++)]]\n\n1. **Start:** m = 0, only once.\n2. **Condition:** checked **before** every pass.\n3. **Step:** runs at the **end** of every pass.\n\nIt makes 200 passes, from 0 to 199.'},
{w:'mem',opt:{title:'Watch the for loop in slow motion',code:`int i, sum = 0;
for (i = 0; i < 3; i++) {
  sum += i;
}
// after the loop`,cells:[['i',''],['sum','']],s:[{l:1,v:['?','0'],h:[1],t:'sum was set to zero. i still contains garbage.'},{l:2,v:['0','0'],h:[0],t:'Start: i = 0. The condition 0 < 3 is true, go in.'},{l:3,v:['0','0'],h:[1],t:'sum = 0 + 0.'},{l:2,v:['1','0'],h:[0],t:'Step: i = 1. The condition 1 < 3 is true.'},{l:3,v:['1','1'],h:[1],t:'sum = 0 + 1.'},{l:2,v:['2','1'],h:[0],t:'i = 2. The condition is still true.'},{l:3,v:['2','3'],h:[1],t:'sum = 1 + 2 = 3.'},{l:2,v:['3','3'],h:[0],t:'i = 3. The condition 3 < 3 is **false**, the loop ends.'},{l:5,v:['3','3'],t:'After the loop i = **3**, not 2. This is asked in the exam.'}]}},
{key:'Writing 200 times to an array of 100 elements',why:'Slide 41 has [[uint16_t c[100];]], but the loop says [[k < 200]]. c[100] and beyond **overwrite memory outside the array**. C does not check limits and gives no error.',ex:'Perfect for a “Find the bug” question. The correct version is [[k < 100]]. The same error comes back in Lesson 5 as a segmentation fault.'},
{mini:'What is [[for (i = 0; i < 100; i++) for (j = 0; j < 1000; j++) {}]] for?',o:[['It does nothing useful, it should be deleted','It lets time pass; it is the “time delay” example on the slide.'],['It makes a delay, and the CPU is busy during it','100 × 1000 empty passes. The CPU cannot do other work during this time; the timer and vTaskDelay exist for this reason.']],a:1}
]},
{id:'fonk',t:'Function: value or address?',h:'Why did the variable you gave to the function not change?',r:'L4 p.43–47',b:[
`A function splits a big job into small pieces: it becomes easier to design and debug, it is **reused**, and this is also how you call somebody else’s library.`,
{sol:'The anatomy of a function',code:`⟦int⟧ math_func(⟦int k, int n⟧) {
  int j;
  j = n + k - 5;
  ⟦return j;⟧
}

result = ⟦math_func(3, 7)⟧;     // 5`,n:['**Return type:** an int will be given to the caller. If nothing is returned, use [[void]].','**Parameters.** The type of each one is written separately, and they are separated by commas.','Sends the result to the caller and **ends** the function.','**Call:** k = 3, n = 7. The result is 7 + 3 − 5 = 5.']},
{fix:'On slide 44 the parameters are separated by a semicolon, as in [[(int k; int n)]]; in C it must be a **comma**, otherwise it does not compile.'},
{ana:'**Pass by value:** you give your friend a photocopy of your homework; even if they scribble on it, yours stays clean. **Pass by reference:** you give them your home address; they can come and paint the wall.'},
{w:'mem',opt:{title:'Pass by reference: square(n, &k)',code:`void square(int x, int *y) {
  *y = x * x;
}
int main(void) {
  int k, n;
  n = 5;
  square(n, &k);
}`,cells:[['k','0x0800'],['n','0x0802'],['x','0x0804'],['y','0x0806']],s:[{l:5,v:['?','?','–','–'],t:'main’s two variables were created, and they contain garbage.'},{l:6,v:['?','5','–','–'],h:[1],t:'n = 5.'},{l:7,v:['?','5','5','0x0800'],h:[2,3],p:[[3,0]],t:'Call: the **value** of n (5) was copied to x, and the **address** of k (0x0800) was copied to y.'},{l:2,v:['25','5','5','0x0800'],h:[0],p:[[3,0]],t:'[[*y]] = “the place y points to” = k. 25 was written directly to main’s variable.'},{l:8,v:['25','5','–','–'],t:'square ended, x and y were deleted. **25** stayed in k.'}]}},
{sort:'Should you give the value or the address?',b:['Value','Address (&)'],i:[['The function will look at the temperature and decide whether to give an alarm',0,'A copy is enough for reading.'],['The function will write the sensor value to your variable',1],['The function will give back two results at once',1,'return gives back one value; the second one goes through an address.'],['It will calculate the square of 5 and return it',0]]},
{key:'How can a function change your variable?',why:'Only if you give it the **address**. Use [[&]] when calling, and [[*]] inside the function. This is also why you see [[&]] in FreeRTOS, in [[xQueueReceive(q, &data, …)]].',ex:'“swap(a, b) was called, but a and b did not change.” The cause is pass by value. Fix: [[void swap(int *a, int *b)]] and [[swap(&a, &b)]].'}
]}
]});
