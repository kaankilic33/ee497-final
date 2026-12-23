/* otomatik uretildi: tools/build.py */
/* Ders 4–6: sıfırdan anlatım. w: kelimeler, a: başlangıç kartları, y: bloğun altına "Yani?" açıklaması (blok sırası), o: özet */
EE.zero({
'4.derleme':{w:['compiler','linker','object file','Flash','debugger'],a:[
`If you write “add x and y” to a computer, it does not understand. The chip only knows **0 and 1**. What you write is text that people can read.

You need a translator in between. It is like sending an English letter to someone who only knows Japanese: first it is translated, then it is put in an envelope and sent.`,
`A project usually has more than one file: motor.c, can.c, main.c… The translator (**compiler**) translates each file **separately**.

But main.c may be calling a function in motor.c. During translation it is not yet known where that function is, so its place is left empty.

The second tool, which joins all the pieces and fills in the gaps, is the **linker**. It is like the person who binds the chapters of a book: where the text says “see page …”, the linker writes the page numbers.`],
y:{1:'Your text passes through two tools: the **compiler** translates, the **linker** joins. The resulting file is copied over a cable to the chip’s Flash memory. When you turn on the ignition, the chip starts reading from there.',3:'Even if you change a single letter, the old program in the chip does not change by itself. Translate again, join again, load again.'},
o:['The compiler **translates** a single file, the linker **joins** the files.','If a semicolon is missing, the error comes from the compiler; if a function could not be found, it comes from the linker.','A debugger lets you stop the program and look inside it.']},
'4.yapi':{w:['function','variable','register','mask'],a:[
`When you look at a C program for the first time, it seems confusing. But every line is of a known kind. Learn only four signs:

- [[;]] the place where a command ends. Like the full stop at the end of a sentence.
- [[{ }]] the start and end of a group.
- [[( )]] information given to a function.
- [[//]] a note for people. The chip does not see it.`,
`When the chip powers up, it starts from the section named **main**. Two things happen there:

1. **Preparation:** done once. Set up the pins, reset the counters to zero.
2. **Infinite loop:** [[while (1)]]. What is inside runs again and again.

Why infinite? Because the brake computer has no right to say “I am done, I am shutting down”.`],
y:{1:'Read from top to bottom: first the ingredients, then the shared box, then the recipe, and the chef last. Inside [[while (1)]] the chef keeps applying the same recipe without stopping: [[count]] becomes 4 on every pass.',4:'We did two things. First we put the pin in “listening” mode, then we looked at what it heard. Do not memorize the form [[&= ~(...)]]; we will build it step by step at the “Touching a single bit” stop of Lesson 4.'},
o:['Every embedded program: preparation + [[while (1)]].','When you write to a register, touch only your own bits.','Learn the **logic**, not the register names; the names are given in the question.']},
'4.tip':{w:['variable','byte','overflow','RAM'],a:[
`When a program wants to remember something, it opens a **variable**. A variable is a box in memory that has a name.

Take the line [[uint8_t speed = 90;]] apart:

- [[uint8_t]] the size of the box: 8 bits
- [[speed]] the label on it
- [[= 90]] the first value put in
- [[;]] end of the command`,
`Why do we have to say the size of the box? Because a chip has very little memory, sometimes only 256 bytes. If you open a huge box for a small number, you run out of space. If you open a small box for a large number, it **does not fit** and the number is corrupted.

The names are easy to read: [[uint16_t]] = **u** (no negatives) + **int** (integer) + **16** (bits).`],
y:{3:'Do not memorize the table. Ask two questions: **can it be negative?** (if yes, no u) and **what is the largest it can be?** (above 255 you need 16 bits, above 65 535 you need 32 bits).',7:'An array is boxes of the same size lined up side by side. You keep five temperature measurements not under five separate names, but with one name and a number: n[0], n[1]… The numbers start from 0.'},
o:['Type = the size of the box. u = no negatives.','A number that does not fit wraps around to the start: this is called **overflow**, and no error message appears.','The last number of an array with n elements is n − 1.']},
'4.islem':{w:['variable','tick','overflow'],a:[
`Addition and subtraction are as you know them. Two operations in C will surprise you:

**Division drops the decimals.** 7 / 2 is not 3.5 but **3**. If two integers are divided, the result is also an integer, and the rest is thrown away.

**% gives the remainder.** 7 % 2 = **1**. If you put 7 apples into bags of two, you have 1 left in your hand.`,
`**Shifting** ([[<<]] and [[>>]]) pushes the bits sideways. In decimal, adding a 0 to the end of a number multiplies it by 10: 5 → 50. In binary, adding a 0 to the end **multiplies it by 2**:

- [[0001]] = 1
- [[0010]] = 2
- [[0100]] = 4

So [[y << 2]] means adding two zeros to the end, that is, multiplying by 4.`],
y:{1:'On a sheet of paper, make columns for x, y, z and update them after every line. This is the only way to solve the “what is the final value?” questions in the exam. Do not do it in your head, write it down.'},
o:['Integer division drops everything after the decimal point.','[[tick % 10 == 0]] = “once every 10”.','Shifting left by 1 is × 2, shifting right by 1 is ÷ 2.']},
'4.bit':{w:['bit','mask','register','hex'],a:[
`In front of you is a panel with 8 buttons. Button number 4 runs the wiper, button number 3 runs the headlights. You only want to turn on the wiper.

In C there is no easy way to press a single button; you can only write to the **whole** panel at once. If you write [[LATB = 0x10]], the wiper turns on, but the other seven buttons turn off. The headlights go out too.

The solution is to say “except for this button, **leave everything as it is**”. For this we use a **mask**.`,
`Building the mask: [[1 << 3]]

Take 1 ([[0000 0001]]), shift it left by 3 steps → [[0000 1000]]. Only bit number 3 is 1.

Now we will combine the panel with the mask:

- **To turn on**, use OR: if either side is 1, the result is 1. Where the mask is 1, the bit surely becomes 1; where it is 0, the bit stays as it was.
- **To turn off**, use AND + the inverted mask: [[~]] makes the mask [[1111 0111]]. Where it is 0, the bit surely becomes 0; where it is 1, the bit stays as it was.`],
y:{3:'Get to the point where you can write the four lines from memory: turn on [[|=]], turn off [[&= ~]], flip [[^=]], check [[&]]. Almost every hardware code in the final has one of these.',6:'A single [[&]] puts the bits of two numbers under each other. A double [[&&]] connects two **statements**: “the speed is greater than 0 **and** the pedal is pressed”.',8:'First turn it on, then turn it off. The pin becomes 1 for a moment and goes back to 0; this is called a **pulse**. The other seven bits did not move at all.'},
o:['[[1 << n]] is a mask where only bit n is 1.','Turn on: [[|=]]. Turn off: [[&= ~]]. Flip: [[^=]].','A plain [[=]] overwrites all the bits. This is the answer to the question “I turned one thing on and another turned off”.']},
'4.omur':{w:['static','volatile','stack','ISR','linker'],a:[
`While a function runs, it opens temporary boxes; when it finishes, those boxes are **deleted**. On the next call the boxes are opened from scratch.

But what if you want to count “how many times did this function run?” Because the box is deleted every time, you always see 1. The box must not be deleted. This is what [[static]] says: **do not throw this box away**.`,
`The compiler takes shortcuts to gain speed. If it thinks a variable does not change, it reads it once and always uses the value it remembers.

But in an embedded system, someone you do not see can change the variable: an **interrupt**. The doorbell rings, the processor steps aside, sets the flag to 1, and comes back. The compiler does not know this and still looks at the old 0.

[[volatile]] means “do not trust your memory, **go and look every time**”.`],
y:{1:'count was born again on every call, but total stayed alive. The only difference between them is the word [[static]].',2:'Do not learn all of them at once. Four are enough: **static** (do not delete it), **volatile** (always read it again), **const** (must not change), **extern** (the original is in another file).',3:'main keeps going round asking “is the flag up?” The one that raises the flag is the ISR. Both look at the same box, so the box must be volatile.'},
o:['static: its value stays even when the function ends. For counters and the PID sum.','volatile: **required** if an ISR writes and main reads.','extern does not reserve space, it only says “the original is in another file”.']},
'4.karar':{w:['variable','mask'],a:[
`To make a decision, a program asks a question: “Is the speed greater than 0?” The answer is either **true** or **false**. C keeps this as a number: false = 0, true = everything that is not 0.

The sentence [[if (speed > 0) { … }]] means “**if** the speed is greater than zero, do these things”. If you add [[else]] next to it, you say “**otherwise** do these”.`,
`The most common trap:

- [[x = 5]] → **put** 5 into box x
- [[x == 5]] → **is x equal to** 5?

If you write [[if (x = 5)]], you have not asked a question, you have made x 5. C does not count this as an error. The car stops, and you search for hours.`],
y:{3:'With [[& 0x04]] we picked only bit number 2 out of the crowd. Then we asked “is this 0?” If you forget the parentheses, C does the [[==]] first and calculates something completely different.',6:'switch is like a telephone switchboard: it connects you to the extension given by [[gear]]. [[break]] hangs up the phone. If you do not hang up, you also fall into the next extension below.'},
o:['[[=]] puts, [[==]] asks.','“And” = [[&&]], “or” = [[||]].','In a switch: [[break]] at the end of every case, [[default]] at the bottom.']},
'4.dongu':{w:['sensor','watchdog'],a:[
`“Wait until the sensor answers.” “Check the four wheels one by one.” Both mean **repeating**. C has three forms of repeating, and a few short questions are enough to choose:

- Is the number of times **known**? → [[for]]
- Is it “until this happens”? → [[while]]
- Must it be done at least once **for sure**? → [[do-while]]`],
y:{2:'First read once, then check “was it valid?” If it is not valid, go back to the start. Careful: if the sensor is broken, this loop **never ends**. Real code adds a limit such as “try at most 3 times”.',4:'Notice that when the loop ends, i is **3**, not 2. It has to count one extra so that the condition breaks.',5:'The array has 100 boxes, and you write 200 times. The 101st box is really the place of another variable. Nobody tells you that you damaged it.'},
o:['for: the number of times is known. while: until something happens. do-while: at least once.','For an array with N elements the condition is [[i < N]].','Waiting with an empty loop wastes the processor’s time.']},
'4.fonk':{w:['function','parameter','pointer'],a:[
`If you will do the same job in five places, do not write it five times; write it once, **give it a name**, and let it run when you say its name. This is called a **function**.

Read the line [[int add(int a, int b)]]:

- [[int]] at the start: it will give you back an integer
- [[add]]: its name
- inside the parentheses: the information it wants from you`,
`When you give x to a function, C gives it a **photocopy** of x. Even if the function scribbles on the photocopy, the original in your hand stays clean.

Sometimes you want the original paper to change: “read the temperature and write it to **my** variable.” Then you give not a photocopy but **your home address**. The function comes and writes into the box inside by itself.

- [[&x]] = the address of x
- [[*p]] = go to the address in p, touch what is inside`],
y:{1:'3 was put in place of k, and 7 in place of n. The calculation was done inside, [[return]] gave the result to the outside, and 5 was written to the [[result]] box.',4:'What was put into y is not 5 but the **door number** of k. [[*y = …]] opened that door and wrote inside. That is why k in main changed.'},
o:['Normally a copy goes, and the original does not change.','If you want the original to change: [[&]] when calling, [[*]] inside.','[[return]] gives one value; if you need a second one, use an address.']},
/* ---------- Ders 5 ---------- */
'5.dizi':{w:['variable','RAM'],a:[
`You will store the pressure of four tires. You could open four separate variables: pressure1, pressure2… But then it becomes hard to say “check them all”.

An **array** is boxes lined up side by side under one name: [[pressure[4]]]. You reach the boxes by number. The number can also be a variable, so you can go through all of them with a loop.`],
y:{2:'Square brackets have two jobs. In a definition they say **how many** there are; in use they say **which one**. With [[a[10]]] you opened 10 boxes, but there is no box number 10; the last one is 9.'},
o:['Numbers start from 0; the last one of n elements is n − 1.','C does not check the limit; if you go past it, you overwrite the neighboring variable.','In a two-dimensional array, first the row, then the column.']},
'5.pointer':{w:['pointer','NULL','parameter'],a:[
`Memory is a long street. Every house (box) has a **door number** and an **item** inside (its value).

Until now we always spoke with the name of the house: “put 7 into x.” A pointer is **a piece of paper with a door number written on it**. The paper itself is also a box, but it holds an address, not an item.`,
`There are only two signs:

- [[&x]] → “what is the door number of x?”
- [[*p]] → “go to the number written in p, **enter that house**.”

An example. Let x = 7 and its door number be 0x0800.

1. [[int *p = &x;]] → we wrote 0x0800 on the paper.
2. [[*p]] → go to 0x0800, there is a 7 inside.
3. [[*p = 9;]] → go to 0x0800, put 9 there. **x is now 9.**

We changed x without ever saying its name. That is the whole pointer topic.`,
{mini:'x = 7, [[int *p = &x;]] Which one contains 7?',o:[['p','p contains an address: 0x0800.'],['*p','“Go to the address in p, look inside” = 7.'],['&x','This is the address of x.']],a:1}],
y:{4:'In the code, [[x =]] or [[y =]] appears only in the first two lines. After that we changed both **through the address on the paper**. Whoever’s address is written on the paper, [[*p]] changes that one.',7:'What all four have in common: instead of carrying something big, **you say where it is**.'},
o:['[[&]] gives the address, [[*]] goes to the address.','In the question, draw a small memory table: name, address, value.','[[*p = 5]] does not change p, it changes the box p points to.']},
'5.gezinme':{w:['pointer','byte'],a:[
`The boxes of an array are side by side, so it is enough to know the address of the first box; the rest follow in order.

If you say [[p = x;]], p points to the first box of the array. [[p++]] means “**move to the next box**”.`,
`So how much does the address increase? By the size of the box.

Memory addresses count **bytes**. If an int is 2 bytes, the neighboring box is 2 steps away. So [[p++]] increases the address by 2. For a 4-byte float it increases it by 4.

Think of the cars of a train: you say “move to the next car”; how many meters you walk depends on the length of the car.`],
y:{4:'Only two things happened. Lines with a star changed **the inside of a box**, lines without a star changed **where p points**. At every step ask “did the box change, or did p change?”'},
o:['The name of an array = the address of its first element.','p++ moves forward by one **element**; the address increases by sizeof.','New address = old + steps × sizeof(type).']},
'5.oncelik':{w:['pointer','variable'],a:[
`A piece of paper says “house number 12”. You are told “increase it by one”. Increase what?

- If you increase the **number** on the paper, you move to house number 13.
- If you increase the **money inside** the house, you stay at the same house and the money grows.

[[*p++]] is the first one, [[(*p)++]] is the second. The parentheses say “enter the house first”.`,
`The second difference: is ++ in front or at the end?

- [[p++]] → first **use the old one**, then increase.
- [[++p]] → first **increase**, then use the new one.

Read it and do exactly that: the increase happens at the point where the sign stands.`],
o:['Whatever is inside the parentheses is what increases.','++ at the end: use first. ++ at the front: increase first.','If you are not sure, split it into two separate lines and follow it in a table.']},
'5.fonkptr':{w:['function','pointer','stack','static'],a:[
`An array can be large. Copying all of it when you give it to a function is slow and uses space. Instead, C sends only the **address of the first box**.

This has a price: the function knows **where the array starts**, but it does not know **where it ends**. That is why you also tell it the number of elements separately.`,
`A **function pointer** sounds scary, but the idea is simple: functions also sit somewhere in memory, so they have an address too. You can keep that address in a variable.

Think of the driving mode button in a car. There are three separate calculation functions for Eco, Normal and Sport. You keep the information “which one is active now?” in a single variable and always call **that one**. When the button is pressed, only that variable changes.`],
y:{0:'The function went through the four tires one by one and counted those below 200: 180 and 190. The result is 2. The array was not copied, it was read in place.',3:'The line [[calculateTorque = ecoMode;]] does **not run** the function, it only says “from now on, this one”. The line that runs it is the next one: name + parentheses.'},
o:['When you give an array, its address goes; give its size separately.','Do not return the address of a local array; either make it static or take it as a parameter.','Name without parentheses = address, with parentheses = call.']},
'5.bellek':{w:['stack','heap','malloc','NULL','Flash'],a:[
`There are three places where variables can live:

- **Stack:** the temporary boxes of functions. Like a pile of plates: they are put on top when the function starts and taken away when it ends. It cleans itself.
- **Global area:** boxes that stay for the whole program. Global and static variables.
- **Heap:** the storage you ask for with “give me space now”. **Giving it back is your job.**`,
`What is the problem with the heap? Imagine looking for a free space every time you come to a car park. Sometimes you find one right away, sometimes you drive around for 20 minutes, and sometimes there is no space at all.

That is not a problem for the entertainment system. But brake software cannot say “I could not find space this time”. That is why, in safety software, the space is written down from the start: [[static uint8_t buf[8];]]`],
y:{2:'Four steps: ask, **check whether you got it**, use it, give it back. If you skip the second step, you may crash; if you skip the fourth, memory slowly fills up.'},
o:['Local → stack, malloc → heap, static/global → fixed area, code → Flash.','malloc: its time is not predictable, it can fail, and it fragments memory.','In safety code, use a **static array** of known size.']},
'5.struct':{w:['struct','pointer','register'],a:[
`A sensor has a temperature, a pressure and a status. If you keep three separate variables, you get thirty variables for ten sensors, and it is not clear which belongs to which.

A **struct** puts these in one package: [[sensor.temp]], [[sensor.pressure]]. You read it like “the sensor’s temperature”.`,
`There are two ways to take something out of the package:

- If the package is **in your hand**, a dot: [[s.temp]]
- If you only have the **address** of the package, an arrow: [[p->temp]]

The arrow is really a shortcut: “**go** to the address in p, take the temp of the package there.”`],
y:{2:'The chip’s registers are also boxes standing side by side in memory. The manufacturer has put a struct pattern over them. [[GPIOA->ODR]] means “go to the package of port A, take the output box”.'},
o:['struct = collecting related information under one name.','If it is a variable, [[.]]; if it is a pointer, [[->]].','There is a semicolon at the end of the definition.']},
'5.hata':{w:['segmentation fault','pointer','NULL'],a:[
`A pointer was a piece of paper with an address on it. But what if the paper is **blank**, or has a **random** number on it? If you go to that number and leave something, either the door is shut in your face (the program crashes), or you leave the item in a stranger’s house (other data is corrupted).

The second one is worse, because nobody notices.`],
y:{1:'All three errors have one cure: ask before you write. “Does this pointer really point to **a place**?” and “Is this number **inside** the array?”'},
o:['Three classics: writing to NULL, an uninitialized pointer, going outside the array.','Give a pointer a valid address first; if it comes from outside, check [[!= NULL]].','Silent corruption is more dangerous than a crash.']},
'5.union':{w:['union','struct','little endian','CAN'],a:[
`In a struct every member had its **own** box. In a **union** all members share **the same** box.

What is it for? For looking at the same bytes in two different ways. Data comes from the CAN line byte by byte, but you want to use it as a single number. You put the bytes in through the array side of the union and read them from the number side. They are joined without any calculation.`,
`0x1234 is two bytes: **12** and **34**. Which one is written to memory first?

On our chips, **the small one comes first**: 34 in the first box, 12 in the second. This is called **little endian**. It is like writing a date as day/month/year: the smallest unit comes first.`],
y:{2:'We did a single write ([[messageID]]), but we could read the two bytes separately. Because both are the same place.'},
o:['The members of a union share the same place; its size is that of its largest member.','When you write to one, the other changes too.','Little endian: the low byte is at the low address.']},
'5.enum':{w:['enum','preprocessor'],a:[
`If you see [[if (state == 2)]] in the code, you cannot know what 2 is. But [[if (state == FAULT)]] explains itself. **enum** gives names to numbers; nothing changes for the chip, but a lot changes for the reader.`,
`[[#define]] is something completely different: it is **Find and Replace** in Word. Before the compiler even starts its work, the text on the right is pasted **exactly as it is** everywhere the name appears.

Exactly as it is! Without any calculation. When you write [[SQR(1+2)]], you think you will get the square of 3. But as text it becomes [[1+2*1+2]]. Multiplication is done first, so the result is 5.`],
y:{5:'The first one has no parentheses, so the order of operations broke when the text was pasted. In the second one every piece is in parentheses, so the order is kept. Rule: put **everything** in a macro in parentheses.'},
o:['enum starts from 0 and goes up by one.','#define pastes text, it does not calculate.','Put the macro’s parameters and the whole macro in parentheses.']},
/* ---------- Ders 6 ---------- */
'6.fonksiyon':{w:['function','stack','overflow'],a:[
`You saw functions in Lesson 4: a piece of code with a name. There are three new things here:

1. **Prototype:** the announcement “a function like this will come below”. The compiler reads the file from the top, so it wants to know in advance.
2. **Recursion:** a function calling itself.
3. **A function that changes an array:** because the address is sent, the original array changes.`],
y:{3:'We climbed four floors, stopped at the top, and came down adding up the answers. Every floor took space on the stack. Without a stopping condition it would climb forever and run out of memory.',5:'In the array 950, 1020, 800, 1100, 1000, the values above 1000 were pulled down to 1000. The function returned nothing; it corrected the original array in place.'},
o:['There is a semicolon at the end of a prototype.','Recursion needs a **stopping condition**, otherwise the stack overflows.','If you give an array, the original array changes.']},
'6.gpio':{w:['GPIO','pin','register','pull-up','ADC'],a:[
`A chip’s pin is like an empty socket; you choose what it will be used for. You make the choice by writing to registers. There are four questions for every pin:

1. **What is the direction?** Will it listen or speak? → [[TRIS]]
2. **Digital or analog?** → [[ANSEL]]
3. If it speaks, **what will it say?** → [[LAT]]
4. If it listens, **what does it hear?** → [[PORT]]`,
`To remember the direction: the digit **0** looks like the letter **O** → **O**utput. The digit **1** looks like the letter **I** → **I**nput.

A trap: when the chip powers up, the pins start as **analog**. If you connected the button and set the direction but always read 0, you have forgotten to make ANSEL 0.`],
y:{4:'Three lines of setup, one line of work. Setup: the button pin is a digital input, the LED pin is an output. Work: “write whatever is on the button to the LED.”',5:'Use LAT for writing and PORT for reading. The rest is the electrical reason for this; for now the rule is enough.'},
o:['TRIS: 0 = Output, 1 = Input.','Write LAT, read PORT.','If it always reads 0, it is ANSEL; if it reads random values, the pull-up is missing.']},
'6.adc':{w:['ADC','voltage','sensor','register'],a:[
`The chip only knows numbers, but a temperature sensor gives volts. In between there is the **ADC**: it measures the voltage and turns it into a number.

How? It divides the range from 0 to 5 volts into equal steps. An 8-bit ADC has 256 steps (0–255). It tells you the number of the step the voltage falls on.`,
`Set up the proportion once, use it always:

The largest number (255) → 5 V. Then **1 step = 5 / 255 ≈ 0.0196 V**.

If the ADC read 128: 128 × 0.0196 ≈ **2.5 V**. Half of the number, half of the voltage.

For 10 bits write 1023 instead of 255, for 12 bits write 4095. The rest is the same.`],
y:{3:'A measurement takes time. You say “start”, wait for it to finish, and take the result. The same bit is both the start button and the “still measuring” light.',5:'Measuring the same thing many times and taking the average reduces the jitter of a single measurement.'},
o:['Volts = reading × Vref / largest number.','8 bits 255, 10 bits 1023, 12 bits 4095.','Start → wait → read. Write [[5.0f / 255]]; [[5/255]] is zero.']},
'6.timer':{w:['timer','prescaler','tick','flag','PWM','overflow'],a:[
`Making the processor count for nothing just to say “wait one second” is like staring at the clock while the food cooks and doing nothing else. A **timer** is a kitchen timer: you set it, it counts, and you do other work.

A timer is a counter that goes up by 1 on every tick of the clock. If it is 8-bit, it goes back to 0 after 255 and raises a flag that says “**I wrapped around**”.`,
`The clock ticks are very fast: 16 MHz is 16 million per second. Counting to 256 takes only 16 microseconds. To measure longer times, we **thin out** the ticks. This is called a **prescaler**: if it is 1024, the timer counts once every 1024 clock ticks.

The calculation always has two steps:

1. One step (tick) = prescaler / clock frequency = 1024 / 16 MHz = **64 µs**
2. One full round = 64 µs × 256 = **16.4 ms**`,
`What if you do not want to wait for a full round, but want exactly **10 ms**? Start the counter **from the middle** instead of from 0. Start it as many steps before the overflow as you need: this is called **preload**.

PIC18 has an extra rule: one instruction takes **4** oscillator ticks. So tick = prescaler × 4 / Fosc. Forgetting this 4 is the most common mistake.`],
y:{3:'The timer can measure at most 16.4 ms in one go. For 96 ms we waited for it to fill up 6 times. Long time = short time × how many times.',4:'The loop waits for the flag, lowers it when it goes up, and counts. When the count reaches 6, it flips the LED and resets the counter to zero.'},
o:['Tick = prescaler / frequency (× 4 on PIC).','Long time = count the overflows.','Preload = 65536 − number of steps needed (16-bit).','A timer does not load the processor; delay does.']},
'6.pwm':{w:['PWM','duty cycle','period','timer','debounce'],a:[
`You want to run the motor at half speed, but the pin can only give 0 or 5 volts. The way out: switch it on and off very fast. If it is on half of the time, the motor sees half power on average. This is called **PWM**, and the share of time it is on is called **duty**.

You can do this in two ways: in the program, by saying “turn on, wait, turn off, wait”, or by leaving it to the timer. The problem with the first one comes shortly.`],
y:{1:'Program lines run one after another. If you put a 3 ms job in between, every round becomes 3 ms longer. Both the ratio and the frequency are broken. The timer is separate hardware; it does not wait for you.',6:'We did not stop the motor because of one bad measurement; we stopped it when we saw it 6 times in a row. This is called **debounce**. If a good measurement comes in between, the counter is reset to zero.'},
o:['Let the hardware (timer) generate the PWM.','“PWM broke when I added code” → cause: software delay.','Error counter: do not decide from a single measurement; reset it when things are fine again.']},
'6.isr':{w:['interrupt','ISR','flag','polling','volatile'],a:[
`You are waiting for a parcel. You have two ways. You look at the door every minute (**polling**), or you install a doorbell and read your book (**interrupt**).

When the bell rings: you put a bookmark in the book, open the door, come back and continue from the line where you stopped. The processor does the same. The function that does the job of opening the door is called an **ISR**.`,
`Three things you must never forget when writing an ISR:

1. **Silence the bell.** Set the flag to 0. Otherwise it rings again as soon as you close the door.
2. **Keep it short.** Do not chat with the courier at the door; take the parcel and go back.
3. **Leave a note.** Raise a flag that says “a parcel came” and let main do the opening. This flag must be [[volatile]].`],
y:{2:'The hardware does most of this. The only thing you write is the inside of the ISR. The rest (placing the bookmark, coming back) happens by itself.',4:'It has two halves. Top: what to do when the bell rings. Bottom: installing the bell. [[INTE]] is the switch of the room, [[GIE]] is the main switch of the house; both must be on.'},
o:['If you do not clear the flag, main never runs.','An ISR is short, has no parameters and returns nothing.','If an ISR writes and main reads: volatile.','Permission has two levels: the source’s own enable + GIE.']},
'6.wdt':{w:['watchdog','reset','System Basis Chip'],a:[
`What happens if the program gets stuck somewhere? On your computer you switch it off and on again. Who will switch the brake computer of a car on the motorway off and on again?

The **watchdog** is the counter that does this. It counts down. If the program is healthy, it regularly says “I am here” and sets the counter back to the start. If the program gets stuck, the counter runs out and the chip restarts.`,
`It matters where you put the line that says “I am here” ([[CLRWDT()]]).

If you put it inside the timer interrupt, the interrupt keeps running even if main freezes, and it says “I am here”. It is like a machine blowing the whistle while the guard is asleep. Nobody notices the problem.

The right place: the **end** of the main loop, after all the work is done.`],
y:{7:'Three types of guard. The first says “if there is no sound at all”. The second says “if it comes too often or too late”. The third also wants the **correct password**.'},
o:['A watchdog restarts a frozen program; it does not prevent the error.','Feed it at the end of the main loop, not in an ISR.','Window mode also catches feeding that is too frequent; it is preferred in automotive.','An external watchdog is safer; it has its own clock.']}
});
