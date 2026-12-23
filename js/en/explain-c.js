/* otomatik uretildi: tools/build.py */
/* Cevap sonrası anlatımlar: Ders 4, 5, 6
   d: sıfırdan anlatım, w: yanlış şıkların sebebi (şık sırasıyla), m: her satırın sebebi, fix: düzeltilmiş kod, bw: boşlukların sebebi, k: aklında kalsın */
(function(){
'use strict';
EE.explain=M=>{const P={};Object.values(EE.pr).flat().forEach(q=>P[q.id.slice(2)]=q);EE.exam.forEach(x=>x.p.forEach((p,i)=>P[x.id+'.'+i]=p));
  for(const id in M){const q=P[id];if(!q){console.error('explanation: no question',id);continue}const{bw,...x}=M[id];q.x=x;if(bw&&!q.bw)q.bw=bw}};
EE.explain({
/* ---------- Ders 4 ---------- */
'4.0':{d:`The 8 at the end means “8 bits”. A bit can only be 0 or 1. Every extra bit **doubles** the number of options: 1 bit 2, 2 bits 4, 3 bits 8… 8 bits 256 different values.

Because we start counting from 0, the 256 values go 0, 1, 2 … **255**. The u at the start is “unsigned”, which means no negative numbers.`,w:{0:'127 is the limit of int8_t, which is **signed**. There, one of the bits is used for the minus sign.',2:'256 is how many **different values** there are. The first value is 0, so the last one is 255.',3:'65535 is the limit of the 16-bit uint16_t.'},k:'An unsigned type with n bits can hold at most 2ⁿ − 1.'},
'4.1':{d:`The [[%]] sign does not mean percent, it means **the remainder of a division**. You have 7 apples and you pack them in bags of 3: 2 bags are full and **1** apple is left in your hand. The answer is that leftover apple.`,w:{0:'2 is the number of bags. That is the result of [[7 / 3]].',1:'% never gives a result with decimals, it gives a whole-number remainder.',3:'You get 0 only when the division is exact, for example [[6 % 3]].'},k:'When you want to say “do it once every 5 rounds”, you write [[if (i % 5 == 0)]].'},
'4.2':{d:`In C a single [[=]] means “**put** the right side into the box on the left”. A double [[==]] is the question “are these **equal**?”.

If you write [[if (x = 5)]], first 5 is put into x, then this 5 is checked. In C everything that is not zero counts as “true”. So the condition always holds, and the old value of x is lost too.`,k:'If you are asking a question, use two equals signs. If you are storing a value, use one.'},
'4.3':{d:`[[<<]] pushes the bits to the left. Write the number in binary and look:

- [[0001]] = 1
- shift 1 time: [[0010]] = 2
- shift 2 times: [[0100]] = 4
- shift 3 times: [[1000]] = **8**

Every shift is a multiplication by 2. [[1 << 3]] is also the way to say “only **bit number 3** should be 1”. You will use this all the time with registers.`,w:{0:'3 is how many times you shift. It is not the result.',1:'4 is what you get after shifting twice.',3:'The numbers are not written side by side, the bits are shifted.'},k:'[[1 << n]] = 2ⁿ = the number where only bit n is 1.'},
'4.4':{d:`Pay attention to **when** the loop checks the condition. while and for are like a guard at the door: they look at the ticket first, and if it is not valid they do not let you in. do-while lets you in first and asks for the ticket **at the exit**. So even if the condition is false from the start, the inside runs once.`,w:{0:'while checks the condition first. If the condition is false from the start, it never runs.',2:'for also checks the condition first.',3:'if is not a loop. If the condition is false, the inside never runs.'},k:'If you see “at least once”, the answer is do-while.'},
'4.5':{d:`On its way to the chip, the C file you wrote goes through four gates. The first gate is the **preprocessor**. It does not know C, it only edits text: where it sees [[#include]] it pastes the contents of that file, and it replaces a name defined with [[#define]] by its value.

When the compiler starts to work, the # lines are already gone.`,w:{1:'The compiler takes the text with the # lines already expanded and turns it into assembly.',2:'The assembler turns assembly into machine code. There is no C text left at that point.',3:'The linker joins the finished pieces at the very end.'},k:'If the line starts with #: preprocessor.'},
'4.6':{d:`[[&&]] asks “are both of them **true**?” and gives only 0 or 1. [[&]] puts the bits of two numbers under each other and compares them **one by one**.

Example: 4 and 2.

- [[4 && 2]] → both are not zero → **1** (true)
- [[4 & 2]] → [[100]] and [[010]] → no column has two 1s → **0**

Same numbers, exactly opposite result. This is why using the wrong one inside [[if]] is dangerous.`,k:'[[&&]] for conditions, [[&]] for bits.'},
'4.7':{m:['An interrupt or the hardware can change this variable without you noticing. volatile tells the compiler: “do not trust the old value you remember, go and read it again”.','A normal local variable is deleted when the function ends. A static one is not deleted; in the next call it continues from where it was. This is why counters are made static.','“Nobody may change this.” If you try to write to it, the compiler gives an error.','“This variable exists, but not here, it is in another .c file.” The linker connects the two.'],k:'volatile is about **reading**, static is about **lifetime**, extern is about **location**.'},
'4.8':{d:`The limit of uint8_t is 255. Think of it like the odometer of a car: after 999 it goes back to 000. Here too, 0 comes after 255.

Count 10 steps from 250: 251, 252, 253, 254, 255 (5 steps), **0**, 1, 2, 3, **4** (5 more steps).

Short way: subtract 256 from the result that is over the limit. 260 − 256 = 4.`,w:{0:'260 does not fit in 8 bits. You need uint16_t for that number.',1:'The number does not stop and wait at 255, it goes back to the start.',3:'It passes 0 at step 6, but there are 4 more steps.'},k:'This is called **overflow**. The program gives no error, it silently produces a wrong number.'},
'4.9':{d:`In C, if you divide two integers, the result is also an **integer**. 7 / 2 is really 3.5, but everything after the decimal point is thrown away: **3**. There is no rounding, it is simply cut off.

If you want 3.5, make at least one of the numbers a decimal number: [[7.0f / 2]].`,w:{0:'Correct in mathematics, but in C int / int never gives a result with decimals.',2:'C does not round up, it drops everything after the decimal point.',3:'This is a valid operation. That there is no error is exactly what makes it dangerous.'},k:'Average, percent, ADC conversion… Everywhere you see a division, ask “are both of them int?”.'},
'4.10':{d:`[[(1 << 3)]] is a **pattern** where only bit 3 is 1: [[0000 1000]]. All three operations use this pattern:

- **OR** ([[|=]]): where the pattern has a 1, the bit becomes 1. The rest stays the same.
- **AND + inverse** ([[&= ~]]): [[~]] turns the pattern into [[1111 0111]]. AND with 1 leaves the bit as it is, AND with 0 makes it zero.
- **XOR** ([[^=]]): where the pattern has a 1, the bit is flipped.`,k:'Set: [[|=]], clear: [[&= ~]], flip: [[^=]]. These three are the most certain code pattern of the exam.'},
'4.11':{d:`Goal: see bit number 4 on its own. Count the bits from the right, starting **from 0**.

1. [[r >> 4]]: push the number 4 places to the right. [[10110100]] → [[1011]]. Now bit 4 is the rightmost one.
2. [[& 1]]: keep only the rightmost bit and clear the rest. [[1011 & 0001]] = **1**.`,w:{0:'The rightmost bit is 1; [[& 1]] leaves it as it is.',2:'4 is the **number** of the bit. We are asking for its value, and that is either 0 or 1.',3:'11 is what you have before [[& 1]] is done (binary 1011 = 11).'},k:'Pattern for reading a bit: [[(reg >> n) & 1]].'},
'4.12':{d:`The array has 100 elements, but their numbers start from 0: c[0], c[1] … c[**99**]. If you write [[k <= 100]], k = 100 is tried too and c[100] is read. That is **outside** the array: it is the place of another variable. The program may not crash, but the sum will be wrong.`,fix:`uint16_t sum(uint8_t c[100]) {
  uint16_t s = 0;
  for (int k = 0; k < 100; k++) {   // 0..99
    s += c[k];
  }
  return s;
}`,k:'For an array with N elements the loop is always [[k < N]]. If you see [[<=]], be suspicious.'},
'4.13':{d:`When switch finds the right case, it **jumps** there and starts to run downwards. The next [[case]] label is not a wall; the only thing that stops it is [[break]]. If there is no break, the code of the next case runs too. This is called **fall-through**.

Example: if break is forgotten in the “window down” case, the “stop the motor” case right below it also runs, and the window never goes down.`,w:{0:'It follows the language rules, so it compiles. That is why it is hard to notice.',2:'switch is not a loop, it does not go back to the start.',3:'default runs only if no case matches, or if execution falls through until it gets there.'},k:'Check that there is a break at the end of every case. This is a “find the error” question the professor likes.'},
'4.14':{d:`A static variable is not deleted when the function ends. The [[= 0]] part is applied only **once**, when the program starts. And [[++n]] means “increase first, then give the value”.

- Call 1: n goes from 0 to 1, returns 1
- Call 2: returns 2
- Call 3: returns **3**`,w:{0:'Because ++ is in front, even the very first call returns 1.',1:'This would be correct without static: n would become 0 again in every call.',3:'Both the start value and the lifetime of a static variable are well defined, there is nothing uncertain.'},k:'static = the notebook of the function. It is closed when you leave, but what is written in it is not erased.'},
'4.15':{d:`When you give x to a function, C sends a **photocopy** of x. add_one() writes 6 on the photocopy, then the photocopy goes into the bin. The original x in your hand is still 5.

If you want to change the original, you must give the address of the house: [[void add_one(int *a) { *a = *a + 1; }]] and [[add_one(&x);]].`,w:{1:'The one that became 6 was a, the copy. It disappeared when the function ended.',2:'x was never touched.',3:'x was never touched.'},k:'If the function has to change your variable, give its **address**.'},
'4.16':{d:`“Between 1 and 5” is really two sentences: n is greater than 1 **and** n is less than 5. Both must be true at the same time, so [[&&]] (and) goes between them.`,w:{0:'[[||]] means “or”. The number 100 is greater than 1, so it passes this condition. Every number passes.',2:'C does this from left to right: first [[1 < n]] is asked, and the result is 0 or 1. Then that 0/1 is compared with 5: always true.',3:'[[==]] is done first: [[(n == 1) & 5]]. It is true only when n is exactly 1.'},k:'Range check: [[(x > low) && (x < high)]]. For **outside** the range, use [[||]].'},
'4.17':{m:['First the text work: files are pasted in, #define names are expanded.','The clean C text is translated into a language close to the processor’s instructions (assembly).','Assembly is turned into 0s and 1s. But each file is still a separate piece.','The pieces are joined into one program. This is where it is decided which function is at which address.','The finished HEX file is written to the flash memory of the chip over a cable.'],k:'Pre → Compile → Assemble → Link → Flash. The “undefined reference” error comes from the **linker**.'},
'4.18':{k:'Pattern: a limited loop + [[return]] immediately on success + return an error after the loop.'},
'4.19':{d:`Three pieces of information are packed side by side in one byte. The recipe to take each one out is always the same: **shift**, then **mask**.

- Shifting brings the part you want to the far right.
- The mask clears everything outside that part. If the part has 3 bits, the mask is [[111]] = 0x07, if it has 4 bits it is [[1111]] = 0x0F.`,k:'For a part with n bits the mask is 2ⁿ − 1: 1 bit → 0x01, 3 bits → 0x07, 4 bits → 0x0F.'},
'4.20':{d:`There are two steps. First C does the addition in a wide space (int): 200 + 100 = 300, no problem. Then it tries to put this 300 into the 8-bit box s. The box can hold at most 255, and the part that does not fit is cut off: 300 − 256 = **44**.

So the error is not in the addition, it is in **the small size of the box**.`,w:{0:'You need at least 9 bits to hold 300. uint8_t has 8 bits.',2:'C does not stop at the limit, it throws away the bit that overflows.',3:'100 is only the value of b.'},k:'If you are going to add or multiply, choose the result variable one size bigger.'},
'4.21':{d:`The compiler is lazy but smart. It looks inside the loop and says: “nobody changes flag here, so reading it from memory in every round is a waste”. It reads it once (0) and always looks at that old value. It never sees that the interrupt made it 1.

[[volatile]] means “someone you cannot see may change this variable, **go and read it again in every round**”.`,w:{1:'for would look at the same old value too. The type of loop does not matter.',2:'The problem is not the speed of the ISR, it is that main does not read the variable again.',3:'static is about lifetime, it does not make the compiler read again.'},k:'The ISR writes, main reads → volatile. Learn this sentence by heart, it is almost certain to come up.'},
'4.22':{d:`Read the code like a computer, do not be fooled by the indentation.

1. [[if (pedal = 1)]]: this does not ask a question, it puts 1 into pedal. 1 is “true”, so the brake always turns on.
2. [[else;]]: the semicolon means “the else is finished”. The braces below no longer belong to the else, they run **every time**. The brake turns off as soon as it turns on.`,fix:`void brake(uint8_t pedal, uint8_t speed) {
  if (pedal == 1) {
    if (speed > 0) {
      BRAKE_ON();
      LIGHT_ON();
    }
  } else {
    BRAKE_OFF();
  }
}`,k:'When you look for errors, check three things first: a single [[=]], a [[;]] in the wrong place, missing [[{ }]].'},
'4.23':{k:'Pattern: look at the rightmost bit ([[x & 1]]), count, shift right ([[x >>= 1]]), repeat until done.'},
/* ---------- Ders 5 ---------- */
'5.0':{d:`The 5 you write when you define [[a[5]]] means “how many boxes I want”. The box numbers start **from 0**: a[0], a[1], a[2], a[3], a[4]. Count them: exactly 5 boxes. The last one is **a[4]**.`,w:{0:'a[5] would be the sixth box, and it does not exist. If you read it, you read the memory of another variable.',2:'a[1] is the second element.',3:'a[6] is even further outside the array.'},k:'Last element = size − 1.'},
'5.1':{d:`Think of memory as numbered lockers. x is a locker: **inside** it there is a value, and **on its door** there is a number (its address). [[x]] gives what is inside, [[&x]] gives the number on the door.`,w:{0:'For the value you just write [[x]].',2:'C has no sign for squaring, you write [[x * x]].',3:'The sign that inverts the bits is [[~]].'},k:'[[&]] = “address of”. This is also why there is an & in [[scanf("%d", &x)]].'},
'5.2':{d:`A locker **number** is written inside p. [[*p]] means “go to the locker with that number and look inside”. If x = 7 and p = &x, then *p is 7 too. And if you write [[*p = 9;]], x also becomes 9, because it is the same locker.`,w:{0:'You get p’s own address with [[&p]].',2:'Multiplication needs two numbers: [[a * b]]. A star alone in front means “go and look”.',3:'For the size you use [[sizeof]].'},k:'[[&]] gives the address, [[*]] goes to the address. They are the opposite of each other.'},
'5.3':{d:`An array is a row of boxes placed side by side. Knowing where the first box is is enough, because the others follow it in order. This is why C reads the name of an array as “the address of the first box”.

When you give [[a]] to a function, the whole array is not copied, only this address goes.`,k:'[[a]] and [[&a[0]]] are the same address.'},
'5.4':{d:`A struct puts several pieces of information into one package. If you **have the package itself**, you open it with a dot: [[d.speed]]. If you only have the **address** of the package, you must go there first. The arrow does both jobs at once: [[p->speed]] = [[(*p).speed]].`,w:{0:'The dot is for the package itself. p is not the package, it is an address.',2:'The dot works before the star: it means [[*(p.speed)]]. With parentheses, [[(*p).speed]], it would be correct.',3:'Here & would be a bit operation, it does not select a field.'},k:'If you have a pointer, use the arrow ([[->]]). If you have the variable, use the dot ([[.]]).'},
'5.5':{m:['The temporary area that is opened when a function starts and deleted when it ends. Like the plates on a dinner table: they are cleared when the meal is over.','The storage you ask for while running, “give me 10 bytes”. It is not given back unless you call [[free]].','Even if it is written inside a function, a static variable does not live on the stack. It stays in the same place for the whole program, and that is why its value is not lost.'],k:'Local → stack, malloc → heap, global and static → fixed area, program code → flash.'},
'5.6':{d:`enum is a way to give names to numbers. If you do not write a value, the first one is **0** and each following one is one more: OFF = 0, ON = 1, FAULT = **2**. When you write FAULT instead of 2 in the code, the reader understands what you mean.`,w:{0:'1 is the value of ON.',2:'To get 3, the first one would have to start from 1 ([[OFF = 1]]).',3:'The C rule is clear: start from 0 and add one each time.'},k:'enum starts from 0. You will see it again and again in state machine (switch) questions.'},
'5.7':{d:`With [[p = a]], p points to the first box (10). [[p++]] does not mean “add 1 to the address”, it means “move to **the next box**”. Now we are at the second box: 20.`,w:{0:'You would get 11 if you increased the **value**: [[(*p)++]].',2:'To reach 30 you have to move forward twice.',3:'10 is the element before moving forward.'},k:'On a pointer, ++ moves forward by one **element**.'},
'5.8':{d:`Each int16_t box takes 2 bytes. Memory addresses count bytes. Moving forward one box means moving forward 2 bytes: 0x100 + 2 = **0x102**.

C does this for you, because it knows which type p points to.`,w:{0:'+1 happens only with 1-byte types (uint8_t, char).',2:'+4 happens with 4-byte types (int32_t, float).',3:'p++ has run, so p is no longer at the start.'},k:'p++ increases the address by [[sizeof(type)]].'},
'5.9':{d:`To swap the water in two glasses you need an empty **third glass**. tmp is that glass. Without it, the old value of a is lost the moment you write [[*a = *b]].

The stars are required too: the function must change not the copies but the **original** variables at the addresses you gave.`,k:'swap has three parts: take addresses ([[*]]), use a temporary variable, put [[&]] when you call it.'},
'5.10':{d:`[[*p++]] does two jobs. Because ++ is at the end, it means “first give the value **p points to now**, then move forward”.

1. The value p points to at that moment goes into y: **5**
2. p moves forward one box
3. Now [[*p]] is the second box: **6**`,w:{1:'For y = 6 the ++ would have to be in front: [[*++p]].',2:'p has moved forward, it no longer points to 5.',3:'It does not move forward twice.'},k:'[[*p++]]: take, then move forward. The shortest way to go through an array from start to end.'},
'5.11':{d:`Like in mathematics: what is in the parentheses is done first. [[(*p)]] → go into the box. Then [[++]] → increase that value by one. p itself does not move at all.

If x = 7 and p = &x, then after [[(*p)++]] x = 8.`,w:{0:'The form that moves the pointer forward is [[*p++]], without parentheses.',2:'One ++ increases one thing.',3:'The value definitely changes.'},k:'With parentheses the **value** increases, without them the **pointer** does.'},
'5.12':{d:`#define is not smart, it does not calculate. It only says “where you see x, **paste** what was written”.

[[x*x]] → [[1+2*1+2]]. Now C calculates, and multiplication comes first: 1 + (2·1) + 2 = **5**.

If we had used parentheses: [[((1+2)*(1+2))]] = 9.`,w:{0:'9 was expected, but you get it only when you write the parentheses.',2:'To get 6 there would have to be a different operation.',3:'3 is only 1+2.'},k:'When you write a macro, put every parameter and the whole expression in parentheses.'},
'5.13':{d:`0x1234 is two bytes: **12** (the big part) and **34** (the small part). Little-endian means “**small end first**”: the small part is written to the first address.

- b[0] = **0x34**
- b[1] = 0x12

In a union, w and b share the same place in memory. So we are looking at the same two bytes with two different names.`,w:{0:'0x12 would be b[0] in big-endian. Here it is in b[1].',2:'There is data in both bytes, neither is zero.',3:'b[0] is a single byte, 4 hex digits do not fit in it.'},k:'Little-endian: the small byte is at the small address.'},
'5.14':{d:`The local variable v is a room that is **torn down** when the function ends. This function gives you the address of the room that was torn down. If you go and look, sometimes you see the old value, sometimes someone else’s things. This is called a **dangling pointer**.`,fix:`int make(void) {      // cleanest: return the value
  int v = 42;
  return v;
}

int *make2(void) {    // if you need an address: static is not deleted
  static int v = 42;
  return &v;
}`,k:'Never return the address of a local variable.'},
'5.15':{d:`A function pointer is a variable that holds “which function I will run”. Start reading from the inside:

- [[(*f)]] → f is a pointer
- [[(void)]] → it points to a function without parameters
- the [[void]] at the start → that function returns nothing

Without the parentheses, the * sticks to the void on the left and the meaning changes completely.`,w:{0:'This means “a **function** named f that returns a void pointer”. It is not a variable.',2:'The star is in the wrong place, it does not compile.',3:'There is no such syntax.'},k:'[[return_type (*name)(parameter)]]. The parentheses save the pointer.'},
'5.16':{k:'Finding the biggest: treat the first element as “the biggest so far”, then compare one by one. If you start from 0, the result is wrong with negative temperatures.'},
'5.17':{d:`We put the addresses of three functions into an array: modes[0] eco, modes[1] normal, modes[2] sport. There is no need for a long if-else any more; we give the number and call the function in that box.

The most important line is [[if (m < 3)]]: if m is 7 by mistake, the program jumps to a random address and crashes.`,k:'If you use a function table, first check that the number is within the limits.'},
'5.18':{d:`Two separate bytes come over the line, but we want one single 16-bit number. In a union, raw and b[2] share **the same two bytes**. When we put the bytes into b, raw is formed by itself.

Because it is little-endian, the small byte (lo) goes to b[0]. Finally we multiply by 0.01 to convert to km/h.`,k:'union = looking at the same memory through two different pairs of glasses.'},
'5.19':{d:`The text “MOTOR” in the quotes is stored together with the program in **read-only** memory. [[char *s]] only holds its address. C does not say what happens when you try to write there: it may crash, or nothing may happen. This is called “undefined behavior”.

[[char s[] = "MOTOR";]] on the other hand **copies** the letters into your own array. You can change that one.`,w:{0:'This would happen if it were defined as an array.',2:'Many compilers accept this. The error appears while running, which is worse.',3:'There is no guarantee, it may also crash.'},k:'If you will change it, [[char s[]]]. If you will only read it, [[const char *s]].'},
'5.20':{d:`Memory taken with malloc has three golden rules, and the code breaks all three:

1. After you take it, check **whether it is NULL**. If there is no space, you get NULL.
2. Use only as much as you took. If you took 8 bytes, 0…7.
3. After free, **do not touch it**. It is like entering a house after you gave back the key.`,fix:`void log_frame(void) {
  uint8_t *buf = malloc(8);
  if (buf == NULL) return;      // no space
  buf[7] = 0;                   // last element
  read_can(buf);
  if (buf[0] == 0x10) alarm();  // use it first
  free(buf);                    // then release it
  buf = NULL;
}`,k:'malloc → NULL check → use within the limits → free → set to NULL.'},
'5.21':{k:'If you received the address of a struct, you reach the fields with [[->]]. Where you see “A **or** B”, write [[||]].'},
/* ---------- Ders 6 ---------- */
'6.0':{d:`The TRIS register sets the direction of each pin. It is easy to remember: the digit 0 looks like the letter **O** → **O**utput. The digit 1 looks like the letter **I** → **I**nput.

The line here makes pin number 0 of port B an output. To turn on an LED you also need [[LATBbits.LATB0 = 1;]].`,w:{0:'For input you write 1.',2:'The voltage is set by **LAT**, not by TRIS. TRIS only chooses the direction.',3:'Interrupts are enabled in other registers, such as INTCON.'},k:'TRIS direction, LAT write, PORT read.'},
'6.1':{d:`10 bits = 2¹⁰ = 1024 different steps. Because counting starts from 0, the lowest step is 0 (0 V) and the highest step is **1023** (5 V).`,w:{1:'1024 is the **number** of steps, not the biggest value.',2:'512 is about half, so 2.5 V.',3:'255 is the upper limit of an 8-bit ADC.'},k:'Biggest reading = 2ⁿ − 1.'},
'6.2':{d:`You call a normal function yourself. An interrupt function is like a **doorbell**: when the bell rings (the timer is full, a byte has arrived), the hardware stops the processor, takes it to the ISR, and puts it back where it was when the ISR ends. You will not see an [[isr();]] line anywhere in the code.`,w:{0:'There is no line in main that calls the ISR.',2:'The linker finished its job on the computer, long before the program runs.',3:'The scheduler manages tasks. The interrupt is started by the hardware.'},k:'The hardware calls the ISR, so it takes no parameters and returns no value.'},
'6.3':{d:`PWM is turning something on and off very quickly. **Duty cycle** is the percentage of one round in which it stays on. 25% = on for 1 ms of a 4 ms round, off for 3 ms.

Your eye cannot see this speed, it sees the LED at a quarter of its brightness.`,w:{1:'Frequency is how many rounds there are per second. It is independent of duty.',2:'Duty is a ratio, not volts. At 5 V, 25% duty behaves like an average of 1.25 V.',3:'The speed does not change, the share of the on time changes.'},k:'Duty = on time / total period.'},
'6.4':{d:`The watchdog is like a bomb that always counts down. If the program is healthy, it regularly says “I am here” ([[CLRWDT()]]) and the counter goes back to the start. If the program gets stuck in a loop, nobody can reset the counter, the time runs out and the chip **is reset**.`,k:'The watchdog does not prevent errors, it restarts a system that is frozen.'},
'6.5':{m:['1 is input, 0 is output. This is the first setting to make before you touch a pin.','This is where you say “make this pin 1, make it 0”.','This is where you check if the button is pressed: the real state of the pin right now.','This is where you choose whether the pin measures a voltage (analog) or reads 0/1 (digital).'],k:'To read a button, TRIS = 1 and the pin must be **digital**. Forgetting to make it digital is a classic mistake.'},
'6.6':{d:`The ADC does not give you volts, it gives a **step number** between 0 and 1023. Converting to volts is a simple proportion: if 1023 steps are 5 V, how many volts are 614 steps?

614 × 5 / 1023 = 3070 / 1023 ≈ **3.0 V**

Do a rough check: 614 is about 60% of 1023. 60% of 5 V is 3 V.`,w:{1:'2.5 V is exactly half, so the reading would be about 512.',2:'The result cannot be higher than Vref (5 V).',3:'0.6 is the ratio itself. You forgot to multiply by 5.'},k:'V = reading × Vref / (2ⁿ − 1).'},
'6.7':{d:`How many seconds one step (tick) of the timer takes depends on two things:

1. On the PIC18 one instruction takes **4 oscillator pulses**: 8 MHz / 4 = 2 million instructions per second, so 0.5 µs.
2. A 1:8 prescaler means “count once every 8 instructions”: 0.5 × 8 = **4 µs**.

One formula: prescaler × 4 / Fosc = 8 × 4 / 8 000 000 = 4 µs.`,w:{0:'You get 1 µs if you forget to multiply by 4.',2:'For 8 µs the prescaler would have to be 16.',3:'0.125 µs is a single oscillator pulse.'},k:'Tick = prescaler × 4 / Fosc. Forgetting the 4 on a PIC is the most common calculation mistake.'},
'6.8':{d:`The timer counts up, overflows at 65536 and rings the bell. If we want “ring after 10 ms”, we start it from the middle of the road.

1. How many steps is 10 ms? 10 000 µs / 4 µs = **2500** steps.
2. Start 2500 steps before the overflow: 65536 − 2500 = **63036**.

This start value is called the **preload**.`,w:{0:'2500 is the number of steps to take. If you write this, 63 036 steps are left until the overflow, which takes about 252 ms.',2:'65286 starts 250 steps before the end: that gives 1 ms.',3:'60000 starts 5536 steps before the end: about 22 ms.'},k:'Preload = 65536 − (time / tick).'},
'6.9':{d:`The ISR has three jobs: clear the flag, set the counter again, tell main.

- If you do not set the flag to 0, the processor thinks the bell is still ringing and enters the ISR again and again.
- flag is read in main, so it must be [[volatile]].`,k:'ISR skeleton: check the flag → clear it → load the preload again → set your own flag to 1 → exit.'},
'6.10':{d:`The flag (such as TMR0IF) is the ringing bell. Even if the ISR looks at the door and goes back, the bell keeps ringing unless **you** silence it. The processor goes back to the ISR before it can take a single step in main. From the outside the program looks frozen.`,w:{0:'Exactly the opposite: it comes without stopping.',2:'The timer keeps counting, the flag does not stop it.',3:'The flag does not cause a reset. If the watchdog is on, a reset may come indirectly because the watchdog is not fed.'},k:'“main never runs, the LED flickers” → first suspect: a flag that is not cleared.'},
'6.11':{d:`When the button is pressed, the pin is connected to ground: 0. When it is not pressed, it is not connected to anything, it floats. Even moving your hand close can make it read 0/1.

A **pull-up** resistor gently pulls the pin to 5 V: a certain 1 when not pressed. When you press, the button pulls harder: a certain 0.`,w:{1:'A diode does not hold the pin at a defined level.',2:'Reading faster only reads the noise faster.',3:'volatile is a software topic, the problem here is electrical.'},k:'Floating pin = random value. The fix is a pull-up or a pull-down.'},
'6.12':{m:['If the pin stays digital, the ADC cannot see the real voltage.','There is one ADC but many channels. You must say which pin it will measure.','The “start measuring” button.','Measuring takes time. If you do not wait, you read the previous result.','10 bits do not fit in one byte, they come in two parts: [[(ADRESH << 8) | ADRESL]].'],k:'Prepare → select → GO → wait → read.'},
'6.13':{d:`PWM in software: “on, wait, off, wait”. The processor counts all the time itself. If a 3 ms job comes in between, that phase gets 3 ms **longer**.

Example: 5 ms on + 5 ms off = 50%. If 3 ms is added to the off part, 5 / 13 = 38%. Both the ratio and the frequency are now wrong.

Hardware PWM runs with its own counter, so whatever the processor does, it is not disturbed.`,w:{1:'The waiting is done by the processor, so every extra job is added to the time.',2:'When time is added, the period gets longer, so it slows down.',3:'The ADC works, it is the timing that is broken.'},k:'“PWM broke when I added another job” → hardware PWM or a timer interrupt.'},
'6.14':{d:`While the ISR runs, main waits, and most of the time the other interrupts wait too. printf can take milliseconds. A byte or a timer event that comes in this time is missed.

The right way: the ISR only says [[flag = 1;]]. When main sees this flag, it does the long job without a rush.`,k:'The ISR takes a note, main does the work.'},
'6.15':{bw:['8 × 4 / 8 000 000 = 4 µs. Prescaler 8, 4 pulses per instruction.','50 ms = 50 000 µs. 50 000 / 4 = 12 500 steps.','Start it 12 500 steps before the overflow: 65 536 − 12 500.','If it counts from the very start (from 0), 65 536 × 4 µs ≈ 262 ms. For a longer time you need an extra counter in the ISR.'],k:'First the tick, then the number of steps, then subtract from 65536.'},
'6.16':{k:'Making a long time from a short interrupt: increase the counter each time it comes, do the job when it reaches 500, and **reset** the counter.'},
'6.17':{d:`Line 4 is the hardest one to notice: clearing the flag means “write **0**”, not “write 1”. If you write 1, the bell does not stop.

In line 1, volatile is missing too. main reads flag = 0 once and then never looks again.`,fix:`volatile uint8_t flag = 0;
void __interrupt() isr(void) {
  if (PIR1bits.TMR1IF) {
    PIR1bits.TMR1IF = 0;    // silence the bell
    TMR1 = 53036;
    flag = 1;
  }
}`,k:'Checklist for finding ISR errors: is volatile there, is the flag set to 0, is the preload loaded again, is GIE on?'},
'6.18':{k:'First filter out the fault range, then calculate. If the multiplication is big, first widen it with [[(unsigned long)]], otherwise 16 bits overflow.'},
'6.19':{d:`The doorbell rings every 12 seconds, but talking to each visitor takes 20 seconds. Before you finish with one visitor, the next one is at the door. You do not have a single second to go back to your meal (main).

Rule: the ISR time must be **much shorter** than the time between interrupts.`,w:{0:'To only slow down, there would have to be some free time in between. 20 µs is more than 12 µs, there is no free time.',2:'An interrupt never makes main faster.',3:'Because main cannot run, the watchdog is not fed either, and the system is reset.'},k:'ISR time < time between interrupts. If not, main starves.'}
});
})();
