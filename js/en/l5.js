/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:5,w:'w5',title:'Arrays, pointers, struct and union',sub:'The most feared topic of C, step by step on a memory table.',sec:[
{id:'dizi',t:'Array: numbered lockers',h:'Why do we start counting from 0?',r:'L5 p.2–8',b:[
{ana:'Like a row of lockers in a gym. All the same size, side by side and numbered. The number of the first locker is **0**, because the number means “how many steps away from the start”.'},
`- All elements have the **same type**.
- The size is given in the definition and is a **constant** integer.
- The index starts from 0: the last index of an array with 10 elements is **9**.
- **C does not check the limits.** If you write to a[10], nobody stops you.`,
{sol:'Define, clear, write',code:`int i, ⟦a[10]⟧;
for (i = 0; ⟦i < 10⟧; i++) {
  a[⟦i⟧] = 0;
}
⟦a[4]⟧ = 42;        // fifth element`,n:['Space for 10 ints. Here the square brackets mean **size**.','The last valid index is 9. If you write [[<= 10]], you go one too far.','Here the square brackets mean **which one**. i increases by one in every round.','0, 1, 2, 3, **4**: the fifth locker.']},
{img:'5-7',cap:'3×3 array: first the row, then the column',x:'### Two-dimensional array\n\n[[int a[3][3];]] is nine boxes. **a[row][column]**.\n\nIn memory they are still in one single line: first all of row 0, then row 1. You can add as many dimensions as you want, but in practice more than three are rarely used.'},
{mini:'What is [[a[1][2]]] in the array in the picture?',o:[['5','Row 1 is {3, 4, 5}, column 2: 5.'],['7','This is a[2][1]: you mixed up the row and the column.'],['2','This is a[0][2].']],a:0},
{code:`int a[10] = {0,1,2,3,4,5,6,7,8,9};
int i = 0;
while (i < 10) {
  a[i] = i * 10;
  printf("%d\\n", a[i]);     // 0, 10, 20 ... 90
  i++;
}`,cap:'Print from 0 to 90 in steps of ten'}
]},
{id:'pointer',t:'Pointer: a variable that holds an address',h:'At this stop you will learn the & and * signs so well that you never forget them again.',r:'L5 p.9–23',b:[
{big:'A normal variable holds a **value**. A pointer holds the **address** of another variable.'},
{img:'5-9',cap:'The value of x is 0x0123, its address is 0x0802',x:'Memory is made of numbered boxes. Every variable has two properties:\n\n- **Its value:** what is inside the box (0x0123)\n- **Its address:** the number of the box (0x0802)\n\nNormally we only work with the value. Sometimes we need to say **where** the box is.'},
{ana:'x is a house, and the things inside are its value. **p** is a piece of paper with the address of the house on it. [[&x]] = “what is the address of x?” [[*p]] = “go to the address on the paper and open the door.”'},
{tbl:[['Syntax','In plain English'],['[[int *p;]]','p will hold the address of an int (here the * only means “pointer”)'],['[[p = &x;]]','write the address of x into p: p now **points to** x'],['[[y = *p;]]','take the value at the place p points to'],['[[*p = 5;]]','write 5 to the place p points to: same as x = 5']]},
{w:'mem',opt:{title:'Run the example from the slide yourself',tip:'The values of both x and y will change without touching x and y again. How?',code:`int x, y;
int *p;
x = 0xDEAD;
y = 0xBEEF;
p = &x;
*p = 0x0100;
p = &y;
*p = 0x0200;`,cells:[['x','0x08BC'],['y','0x08BE'],['p','0x08C0']],s:[{l:[1,2],v:['0000','0000','0000'],t:'Three boxes are reserved. p is a variable too, so it also has an address.'},{l:3,v:['DEAD','0000','0000'],h:[0],t:'0xDEAD goes into x.'},{l:4,v:['DEAD','BEEF','0000'],h:[1],t:'0xBEEF goes into y.'},{l:5,v:['DEAD','BEEF','08BC'],h:[2],p:[[2,0]],t:'The **address** of x was written **into** p. x did not change at all.'},{l:6,v:['0100','BEEF','08BC'],h:[0],p:[[2,0]],t:'[[*p]]: go to the address in p (08BC) and write there. **x changed!**'},{l:7,v:['0100','BEEF','08BE'],h:[2],p:[[2,1]],t:'p now points to y. Only the address on the paper changed.'},{l:8,v:['0100','0200','08BE'],h:[1],p:[[2,1]],t:'The same [[*p]] changed **y** this time. x = 0100, y = 0200.'}]}},
{sort:'What does each expression give? (int x = 7; int *p = &x; the address of x is 0x0800, the address of p is 0x0802)',b:['7','0x0800','0x0802'],i:[['x',0],['&x',1],['p',1,'p contains the address of x.'],['*p',0,'Go to the address, take the value.'],['&p',2,'p has its own address too.'],['*&x',0,'Take its address, then go to that address: x again.']]},
{key:'The star has two meanings',why:'**In a definition** ([[int *p;]]) it only says “p is a pointer”. **When you use it** ([[*p = 5;]]) it says “go to the place it points to”. The type of the pointer must be the same as the type of the variable it points to: a [[float *]] does not point to an int.',ex:'They give you four lines of code and ask “what are the final values of x and y?”. Draw a small memory table and fill it in line by line.'},
{sol:'Where do you need pointers?',say:'The four uses on the slide.',txt:'1. ⟦Giving an address to a function⟧ (pass by reference)\n\n2. ⟦Getting more than one result⟧\n\n3. ⟦Moving through an array⟧\n\n4. ⟦Reserving memory at run time⟧ (malloc)',n:['So that the function can change your variable directly.','return gives a single value; the rest is carried through addresses.','You move forward from the start address, without copying the array.','It is not known in advance when and where the space will be reserved; you only have its address.']}
]},
{id:'gezinme',t:'Moving through an array with a pointer',h:'Why does p++ increase the address by 2 or 4 instead of 1?',r:'L5 p.24–45',b:[
`**The name of an array is the address of its first element.** So [[p = x;]] and [[p = &x[0];]] are the same thing. Then [[p++]] moves to the next element.`,
{fix:'Slide 25 says “with three methods” but only two are shown; the missing third one is [[p = x;]]. The [[p = &x;]] on the slide can give a compiler warning for arrays. Safe way to write it: [[p = x;]] or [[p = &x[0];]].'},
{img:'5-30',cap:'ptr++ moves forward one float: 4 bytes',x:'### p++ moves forward one **element**\n\nThe pointer knows from its type how many bytes to jump:\n\n- [[char *]] → 1 byte\n- [[int *]] → 2 bytes (PIC/dsPIC)\n- [[float *]], [[long *]] → 4 bytes\n\n**New address = old address + steps × sizeof(type)**'},
{mini:'[[int *p]] points to 0x0800, int is 2 bytes. What is p after [[p += 3;]]?',o:[['0x0803','This would be correct for a char pointer.'],['0x0806','3 elements × 2 bytes = 6.'],['0x080C','This is for a 4-byte type.']],a:1},
{w:'mem',opt:{title:'Forward and back in a long array',tip:'long is 4 bytes and the memory is 16 bits wide: each element takes two rows.',code:`long x[3] = {1,2,3};
long *p = x;
*p += 4;
p++;
*p = 0xDEADBEEF;
p++;
*p = 0xF1D0F00D;
p -= 2;
*p = 0xBADF00D1;`,cells:[['x[0]','0x0800'],['','0x0802'],['x[1]','0x0804'],['','0x0806'],['x[2]','0x0808'],['','0x080A'],['p','0x080C']],s:[{l:[1,2],v:['0001','0000','0002','0000','0003','0000','0800'],h:[6],p:[[6,0]],t:'p points to x[0]. The low 16 bits are at the bottom (at the low address).'},{l:3,v:['0005','0000','0002','0000','0003','0000','0800'],h:[0,1],p:[[6,0]],t:'[[*p += 4]]: **the value it points to** is 1 + 4 = 5. p stays where it is.'},{l:4,v:['0005','0000','0002','0000','0003','0000','0804'],h:[6],p:[[6,2]],t:'[[p++]]: **p** changed. 0800 → 0804, because long is 4 bytes.'},{l:5,v:['0005','0000','BEEF','DEAD','0003','0000','0804'],h:[2,3],p:[[6,2]],t:'x[1] = 0xDEADBEEF. Its low half BEEF comes first.'},{l:6,v:['0005','0000','BEEF','DEAD','0003','0000','0808'],h:[6],p:[[6,4]],t:'One more element forward.'},{l:7,v:['0005','0000','BEEF','DEAD','F00D','F1D0','0808'],h:[4,5],p:[[6,4]],t:'x[2] was written.'},{l:8,v:['0005','0000','BEEF','DEAD','F00D','F1D0','0800'],h:[6],p:[[6,0]],t:'Two elements back: 0808 − 2×4 = 0800.'},{l:9,v:['00D1','BADF','BEEF','DEAD','F00D','F1D0','0800'],h:[0,1],p:[[6,0]],t:'x[0] was overwritten. The 5 from before is gone.'}]}},
{img:'5-31',cap:'PIC12F1571 data memory',x:'### What does it look like in a real chip?\n\nIn the PIC12F1571 used in LAB 6, every row is **1 byte**. 0x20–0x6F is 80 bytes of general RAM, 0x70–0x7F is 16 bytes of common RAM.\n\nchar takes 1 row, int 2 rows, float 4 rows. In the **Watches** window of MPLAB you can see the addresses one by one.'},
{fix:'In the table on slide 33, c = 20, which is a float, is shown in memory as 0001 0100 (the integer 20). In reality a float is stored with **IEEE 754** (20.0 = 0x41A00000). The slide only wants to show that it takes 4 bytes of **space**.'},
{key:'Use sizeof for address calculations',why:'[[p + n]] always means n **elements**. If you add 6 to a [[float]] pointer, it moves forward 24 bytes (slide 37).',ex:'“An int array starts at 0x0800, what is the address of x[3]?” 0x0800 + 3·2 = **0x0806** (if int is 2 bytes). Always look in the question for how many bytes it is.'}
]},
{id:'oncelik',t:'The difference between *p++ and (*p)++',h:'Two parentheses, two completely different results.',r:'L5 p.48–59',b:[
{big:'**Which one increases?** The pointer, or the value it points to?'},
{tbl:[['Syntax','What increases','Value used'],['[[z = *p++;]] = [[*(p++)]]','**p** (after)','The value at the old place'],['[[z = (*p)++;]]','**The value** (after)','The old value'],['[[z = *++p;]] = [[*(++p)]]','**p** (before)','The value at the new place'],['[[z = ++(*p);]]','**The value** (before)','The new value']]},
`**Easy to remember:** if ++ is at the end, “use first, then increase”. If ++ is at the start, “increase first, then use”. Whatever is inside the parentheses is what increases.`,
{w:'mem',opt:{title:'++ at the end (post-increment)',code:`int x[3] = {1,2,3};
int y;
int *p = x;
y = 5 + *(p++);
y = 5 + (*p)++;`,cells:[['x[0]','0x0800'],['x[1]','0x0802'],['x[2]','0x0804'],['p','0x0806'],['y','0x0808']],s:[{l:[1,2,3],v:['1','2','3','0800','0'],h:[3],p:[[3,0]],t:'p points to x[0].'},{l:4,v:['1','2','3','0800','6'],h:[4],p:[[3,0]],t:'Use first: *p = 1, y = 5 + 1 = **6**.'},{l:4,v:['1','2','3','0802','6'],h:[3],p:[[3,1]],t:'Then increase: **p** moved forward one element. The array did not change.'},{l:5,v:['1','2','3','0802','7'],h:[4],p:[[3,1]],t:'Use first: *p = 2, y = 5 + 2 = **7**.'},{l:5,v:['1','3','3','0802','7'],h:[1],p:[[3,1]],t:'Then increase: this time **x[1]** increased, 2 → 3. p stays where it is.'}]}},
{w:'mem',opt:{title:'++ at the start (pre-increment)',code:`int x[3] = {1,2,3};
int y;
int *p = x;
y = 5 + *(++p);
y = 5 + ++(*p);`,cells:[['x[0]','0x0800'],['x[1]','0x0802'],['x[2]','0x0804'],['p','0x0806'],['y','0x0808']],s:[{l:[1,2,3],v:['1','2','3','0800','0'],h:[3],p:[[3,0]],t:'Same start.'},{l:4,v:['1','2','3','0802','0'],h:[3],p:[[3,1]],t:'Increase first: p moved forward.'},{l:4,v:['1','2','3','0802','7'],h:[4],p:[[3,1]],t:'Then use: y = 5 + 2 = **7**.'},{l:5,v:['1','3','3','0802','7'],h:[1],p:[[3,1]],t:'First increase **the value**: x[1] = 3.'},{l:5,v:['1','3','3','0802','8'],h:[4],p:[[3,1]],t:'Then use: y = 5 + 3 = **8**.'}]}},
{fix:'In the table on slide 54, [[++*p]] is in the “pre-increment pointer” row. In C, [[++*p]] = [[++(*p)]], so it increases **the value**. The one that increases the pointer is [[*++p]]; the “Remember” box at the bottom of the slides has this right.'},
{mini:'[[int x[3] = {4,8,9}; int *p = x; int y = (*p)++;]] Result?',o:[['y = 4, x[0] = 5','First give the old value, then increase the value.'],['y = 5, x[0] = 5','This would be ++(*p).'],['y = 4, p is now at x[1]','This would be *p++.']],a:0}
]},
{id:'fonkptr',t:'Functions and pointers',h:'Eco, Normal, Sport: changing the drive mode with a single line.',r:'L5 p.46–47, 60',b:[
{sol:'Giving an array to a function: count the tires with low pressure',code:`uint8_t CountLowPressure(⟦const uint16_t *⟧pressures, ⟦uint8_t count⟧) {
  uint8_t lowCount = 0;
  for (uint8_t i = 0; i < ⟦count⟧; i++) {
    if (⟦pressures[i]⟧ < 200) lowCount++;
  }
  return lowCount;
}

uint16_t tires[4] = {220, 180, 190, 225};
uint8_t warn = CountLowPressure(⟦tires⟧, 4);   // 2`,n:['The array is **not copied**, only the address of its first element arrives. [[const]]: the promise “I will read it, I will not change it”.','A pointer **does not know** the length of the array; that is why we give it separately.','The limit is the length you gave. If you give a wrong one, you read outside the array.','A pointer can be used like an array: [[pressures[i]]] = [[*(pressures + i)]].','The name of the array is already an address, no & needed.']},
{sol:'Returning an array from a function',code:`const uint16_t *GetTirePressures(void) {
  ⟦static⟧ const uint16_t pressures[4] = {220, 225, 215, 220};
  return ⟦pressures⟧;
}
const uint16_t *tires = GetTirePressures();
uint16_t rearLeft = ⟦tires[2]⟧;       // 215`,n:['**This word is critical.** Without it the array lives on the stack and disappears when the function ends; you are left with the address of an empty house.','Not the whole array is returned, only its start address.','0 front left, 1 front right, 2 rear left, 3 rear right.']},
{mini:'What happens if [[static]] is deleted above?',o:[['Nothing, it works the same','Sometimes it seems to work by luck, and that is the real danger.'],['The returned address now points to an invalid place','An automatic array is deleted together with the function. Reading that address is undefined behavior.']],a:1},
{sol:'Function pointer: choosing the drive mode',code:`int ecoMode(int pedal)    { return pedal * 60 / 100; }
int normalMode(int pedal) { return pedal * 80 / 100; }
int sportMode(int pedal)  { return pedal; }

int main(void) {
  int ⟦(*calculateTorque)(int)⟧;
  int pedalPosition = 50;
  calculateTorque = ⟦ecoMode⟧;
  int torqueRequest = ⟦calculateTorque(pedalPosition)⟧;  // 30
}`,n:['“A variable that holds the address of a function that takes an int and returns an int.” The parentheses are required; otherwise it becomes a function that returns a pointer.','The name without parentheses = the **address** of the function. If you wrote [[ecoMode()]], you would be calling it.','Whichever mode is selected, that one runs: 50 · 60 / 100 = 30. When the mode changes, only the line above changes.']},
{key:'Why is a function pointer useful?',why:'Instead of a long if/else chain, you keep the information “which function right now” in a variable. When you write [[xTaskCreate(vTask1, …)]] in FreeRTOS, you are also giving the address of a function.',ex:'“Select sportMode; what is the torque when the pedal is at 50%?” Change the assignment line to [[calculateTorque = sportMode;]], the result is 50.'}
]},
{id:'bellek',t:'Stack and heap',h:'Why is malloc not wanted in safety software?',r:'L5 p.61–63',b:[
{img:'5-61',cap:'Memory layout (can be set with the linker script)',x:'- **.text:** program code, in Flash\n- **Initialized data:** [[int a = 5;]] (global)\n- **.bss:** [[int a;]] (global without a value)\n- **Stack:** local variables, opened and closed automatically\n- **Heap:** space requested while running, with malloc\n\nThe stack and the heap grow towards each other.'},
{sort:'In which area does it live?',b:['Stack','Heap','Global area (.data/.bss)','Flash'],i:[['[[int temp;]] inside a function',0],['Space reserved with [[malloc(8)]]',1],['[[int counter = 5;]] outside',2],['The machine code of the program',3],['[[static int n;]] inside a function',2,'Because it is static, it is not on the stack.']]},
{sol:'Asking the heap for space',code:`void heapExample(void) {
  int *h = (int *)⟦malloc(sizeof(int))⟧;
  if (⟦h != NULL⟧) {
    ⟦*h⟧ = 20;
  }
  ⟦free(h);⟧
}`,n:['Asks for space for one int at run time and returns its address.','If there is no space, it returns **NULL**. If you use it without checking, you get a segmentation fault.','Write to the place at the address.','Give it back. In the example on the slide this is left out on purpose, so that it can be seen in Watches.']},
{key:'In automotive: a static array instead of the heap',why:'The time malloc takes is **not predictable**, it **can fail**, and over time it leaves the memory full of holes (**fragmentation**). [[static float wheelSpeed[4];]] reserves its space from the start: no surprises. The slide also warns: this alone does not make the software FuSa compliant, verification is still needed.',ex:'“malloc was used for the wheel speeds and the safety team rejected it. Write three reasons and fix the code.”'},
{fix:'On slide 62 the line [[while(1);]] comes after [[return 0;]]; it is **never reached**. To stop the program and look, it must be before the return.'}
]},
{id:'struct',t:'struct: many pieces of information in one box',h:'It turns out you were using a struct when you wrote GPIOA->ODR.',r:'L5 p.64–70',b:[
{ana:'Like an ID card: name, number and date of birth are different types of information, but on one card. A **struct** collects related variables under a single name.'},
{sol:'Define and use',code:`struct complex {
  float re;
  float im;
}⟦;⟧
struct complex ⟦x, y⟧;

x⟦.re⟧ = 1.25;
x.im = 2.50;
⟦y = x;⟧`,n:['A **semicolon** is required at the end of the definition. (It was forgotten on slides 65 and 67.)','The definition is a **mold**, the variable is the product made from it.','You reach a member with a **dot**.','All members are copied at once. You cannot do this with arrays.']},
{sol:'typedef and -> : this is how registers work',code:`⟦typedef⟧ struct {
  uint32_t ODR;
  uint32_t IDR;
} GPIO_TypeDef;

GPIO_TypeDef GPIOA_instance = {0xABCD, 0x1234};
GPIO_TypeDef *GPIOA = ⟦&GPIOA_instance⟧;

uint32_t in = ⟦GPIOA->IDR⟧;       // 0x1234
⟦GPIOA->ODR⟧ = 0xFFFF;`,n:['Creates a new type name; you no longer need to write [[struct]] everywhere.','GPIOA is a **pointer**: it holds the address of the struct.','From a pointer you go to a member with an **arrow**. Same as [[(*GPIOA).IDR]]. The second value, 0x1234, went to IDR.','You write in the same way. In a real chip this line changes the pins.']},
{key:'Dot or arrow?',why:'If you have the struct **itself**, a dot: [[s.x]]. If you have its **address**, an arrow: [[p->x]].',ex:'This is what people mix up most in fill-in-the-blank questions. Check if there is a [[*]] in the definition of the variable.'},
{sort:'Dot or arrow?',b:['.','->'],i:[['[[SensorData d;]] then d _ temp',0],['[[SensorData *p = &d;]] then p _ temp',1],['s _ temp inside [[void f(SensorData *s)]]',1],['[[SensorData arr[4];]] then arr[0] _ temp',0,'arr[0] is the struct itself.']]},
{more:'Text (string) inside a struct',b:[{code:`struct strings {
  char a[4];
  char *b;
} str;

str.a[0] = 'B'; str.a[1] = 'a'; str.a[2] = 'd'; str.a[3] = '\\0';
str.b = "Good";`,cap:'The difference between a char array and a char pointer'},'You can give text directly to the array [[char a[4]]] only **in its definition**; later you fill it letter by letter and put **\\0** at the end. [[char *b]] can take the address of a text at any time.']}
]},
{id:'hata',t:'Segmentation fault: three classic errors',h:'Why did the program crash for no visible reason?',r:'L5 p.71–74',b:[
{big:'All three are the same at the core: touching **an address that does not belong to you**.'},
{sol:'Three lines with errors',code:`int *p = NULL;
⟦*p = 10;⟧               // 1

int *q;
⟦*q = 42;⟧               // 2

int arr[3] = {1, 2, 3};
⟦arr[5] = 10;⟧           // 3`,n:['**NULL pointer.** p points to no place at all. The operating system blocks the write and the program crashes.','**Uninitialized pointer.** There is a random number in q; writing there means a crash or **damage to other data**.','**Out-of-bounds.** The valid indexes are 0, 1, 2. Sometimes it crashes, sometimes it silently damages the memory next to it.']},
{key:'Silent damage is more dangerous than a crash',why:'You see a crash immediately. But a write that damages a neighboring variable causes an error hours later in a completely different place, and the cause is hard to find.',ex:'“What is the problem in the line [[int *p; *p = 42;]] and how do you fix it?” First give the pointer a valid address: [[int x; int *p = &x;]]. Before you use it, [[if (p != NULL)]].'},
{sol:'The safe version',code:`int x;
int *p = ⟦&x⟧;
if (p ⟦!= NULL⟧) {
  *p = 10;
}

for (int i = 0; i < ⟦3⟧; i++) arr[i] = 0;`,n:['Let the pointer point to a real place from the moment it is created.','If the address comes from outside, check it every time.','The loop limit is the length of the array. Even better: write [[#define N 3]] and use N in both places.']},
{mini:'You have [[uint8_t buf[8];]]. Which one is safe?',o:[['[[buf[8] = 0;]]','The last valid index is 7.'],['[[for (i = 0; i <= 8; i++) buf[i] = 0;]]','It goes out of bounds in the round where i = 8.'],['[[buf[7] = 0;]]','The eighth and last element.']],a:2}
]},
{id:'union',t:'union: different glasses for the same place',h:'The shortest way to split a 16-bit number into two bytes.',r:'L5 p.75–80',b:[
`It is written the same way as a struct, with one difference: the members **share the same place in memory**. Its size is the size of **its biggest member**.`,
{w:'unionv'},
{sol:'See a CAN message both as a number and as bytes',code:`⟦union⟧ CANMessage {
  uint16_t messageID;
  uint8_t  ⟦data[2]⟧;
};
union CANMessage msg;
msg.messageID = 0x1234;
uint8_t low  = msg.⟦data[0]⟧;     // 0x34
uint8_t high = msg.data[1];     // 0x12`,n:['If you wrote struct, there would be two separate places.','To see the same 2 bytes one by one.','On **little-endian** chips the low byte comes first.']},
{key:'Writing to one member overwrites the other',why:'Slide 78: if you first write [[pressure = 20]] and then [[temperature = 75]], pressure is **no longer** 20. If you need to store both at the same time, use a struct.',ex:'“union { int pressure; long temperature; }: 20 was written to pressure, 75 was written to temperature, why does pressure read 75?” They share the same memory.'},
{mini:'[[union { char a; int b; float c; }]] int is 2 bytes, float is 4 bytes. sizeof?',o:[['7','This would be the total of a struct without padding.'],['4','The biggest member: float.'],['1','It does not depend on the smallest member.']],a:1},
{more:'With and without typedef',b:[{code:`union EE497 { int intValue; float floatValue; };
union EE497 Module1;            // the word 'union' is required

typedef union { int intValue; float floatValue; } EE497;
EE497 Module1;                  // no longer needed`,cap:'Two ways to write it'},{fix:'The [[send_can()]] on slide 80 is a made-up function, and the message does not match a real CAN frame; the slide says so too.'}]}
]},
{id:'enum',t:'enum and #define',h:'Why did SQR(1+2) give 5 and not 9?',r:'L5 p.81–90',b:[
`### enum: give names to numbers

If you choose from a fixed list, use names instead of numbers. The values start from 0 and **increase by one**. If you give a value to one of them, the following ones continue from there.`,
{sol:'Find the values',code:`enum people {t1, t2, t3 = 7, t4, t5};
// t1 = ⟦0⟧, t2 = ⟦1⟧, t3 = 7, t4 = ⟦8⟧, t5 = ⟦9⟧`,n:['The first label is always 0.','One more than the previous one.','Continues from 7.','One more again.']},
{sol:'enum in a state machine',code:`typedef enum { ⟦IDLE, CHARGING, FAULT⟧ } State;
State s = IDLE;

if (temp > 60) s = ⟦FAULT⟧;
if (s ⟦==⟧ FAULT) stop_charging();`,n:['Readable names instead of 0, 1, 2. In the background it is still an int.','[[s = 2;]] works too, but the reader does not understand it.','Comparison: double equals.']},
{fix:'On slide 84 [[t5]] is written twice (it does not compile). On slide 85 the variable is named temperature_cool, but the code says [[temperature = t2]].'},
`### #define: find and replace before compiling

The **preprocessor** puts the text in place **exactly as it is**, before the compiler. It does not calculate and it does not know types.`,
{sol:'The macro trap',code:`#define SQR(a)  a*a
int x = SQR(1+2);        // ⟦1+2*1+2⟧ = ⟦5⟧

#define SQR(a)  ⟦((a)*(a))⟧
int y = SQR(1+2);        // (1+2)*(1+2) = ⟦9⟧`,n:['Instead of a, 1+2 was put in as **text**.','Multiplication first: 1 + 2 + 2 = 5. 9 was expected.','Every parameter on its own in parentheses, and the whole thing in parentheses too.','Now it is correct.']},
{key:'Put everything in a macro in parentheses',why:'A macro is not a function, it only replaces text. Do not give it a value with side effects: [[SQR(i++)]] increases i twice.',ex:'“[[#define Tcy (4 * (1/Fosc))]] always gives 0.” 1/4000000 is an integer division = 0. The correct form is [[4.0/Fosc]]. This example is on slide 88 exactly like this.'},
{w:'mem',opt:{title:'#define twice: why is the output 5 5?',tip:'The trick question on slide 29 of lesson 6.',code:`#define x 2
void test(void) {
#define x 5
  printf("%d", x);
}
void main(void) {
  printf("%d", x);
  test();
}`,cells:[['x →','metin'],['output','UART']],s:[{l:1,v:['2',''],h:[0],t:'The preprocessor reads the file **from top to bottom**. x = 2.'},{l:3,v:['5',''],h:[0],t:'#define does not know about functions. From here on, x is 5 **everywhere** in the file.'},{l:4,v:['5',''],t:'This line became printf("%d", 5).'},{l:7,v:['5',''],h:[0],t:'main is further down in the file, so it became 5 too.'},{l:[7,8],v:['5','5 5'],h:[1],t:'The program ran: first main 5, then test 5. What matters is **the order in the file, not the order of execution**.'}]}},
{mini:'Why is [[#define Fosc 4000000]] good for moving the code to different chips?',o:[['The program runs faster','It has nothing to do with speed.'],['When the clock changes, only one line changes','The number is not spread over 20 places in the code. Slide: “Improves reuse between different platforms.”']],a:1}
]}
]});
