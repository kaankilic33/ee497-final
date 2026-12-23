/* otomatik uretildi: tools/build.py */
/* Ders 0: hiç bilmeyene hazırlık. Notlarda yok; sonraki derslerde geçen temel kelimeleri kurar. */
EE.lessons.push({id:0,w:'w0',title:'Start from zero',sub:'ECU, pin, bit, register, C… The language of the whole course is built here.',sec:[
{id:'ecu',t:'The small computers inside a car',h:'You pressed the window button and the window went down. Who did what in between?',r:'',b:[
`In the past, the cable of the window button went straight to the window motor. Today there is a small **computer** between the button and the motor.

This computer is called an **ECU** (Electronic Control Unit). It is a closed box that fits in your palm. It has no screen and no keyboard. It has one job, and it does that job for years without stopping.

A computer “embedded inside a device” like this is called an **embedded system**. That is also the name of the course.`,
{flow:[['Button (sensor)','When you press it, the electrical signal changes. A **sensor** turns something in the world into electricity.'],['The ECU thinks','The chip inside reads the signal and asks: “Should the window go down? Could a finger be trapped?”'],['The motor turns (actuator)','The ECU gives electricity to the motor. An **actuator** turns electricity into movement.']]},
{big:'Every ECU does the same three things: **read, decide, act.**',x:'The brake ECU reads the wheel speed, decides whether the wheel is locking, and releases the brake. The climate ECU reads the temperature and adjusts the fan. Keep these three steps in mind: every example in the course fits inside them.'},
{sort:'Sensor or actuator?',b:['Sensor (reads)','Actuator (acts)'],r:['It measures something in the world and reports it to the ECU.','It turns the ECU’s command into movement, light or heat.'],i:[['The part that measures oil temperature',0],['Wiper motor',1],['The part that measures the brake pedal position',0],['The injector that sprays fuel',1],['Headlight lamp',1],['Wheel speed meter',0]]},
`### What is inside the box?

If you open the box, you see a circuit board. In the middle of the board there is a black **chip**: the **microcontroller**, or **MCU** for short. The program you write runs inside it.

So the **ECU is the whole box**, and the **MCU is the brain inside it**.`,
{mini:'Someone asks: “Where does the C code of this course run?” What do you say?',o:[['In the tablet on the car’s screen','The screen is a separate computer. Our code is in the small chip.'],['In the MCU inside the ECU','The code is loaded there and runs whenever the ignition is on.'],['Inside the sensor','The sensor only measures and reports.']],a:1},
`### How many are there in one car?

Dozens. Engine, brakes, airbags, doors… Each has its own ECU, and they need to talk to each other: the brake ECU must tell the speed to the engine ECU.

For this, all ECUs are connected to two shared wires. This line is called **CAN**. One speaks, everyone hears. We will see the details in Lesson 7.`
]},
{id:'sinyal',t:'Pin, voltage, 0 and 1',h:'How does the chip know that you pressed the button?',r:'',b:[
`There are thin metal legs along the edge of the chip. Each one is called a **pin**. The chip sees the outside world only through these pins.

So what does it see? **Voltage.** Voltage is the force that pushes electricity; its unit is the **volt**. Think of it as the pressure in a water pipe.`,
{big:'If there are **0 volts** on the pin, the chip sees **0**. If there are **5 volts** (or 3.3), it sees **1**.',x:'That is all there is to the digital world: off or on. Pressing a button means changing the voltage on a pin.'},
{tbl:[['','Input','Output'],['Who decides?','The outside world. The chip only looks','The chip. It makes the pin 0 or 1'],['Example','Button, sensor','LED, relay, motor driver'],['In code','“What is on this pin?”','“Make this pin 1”']]},
{mini:'You want to turn on an LED. Should the pin be an input or an output?',o:[['Input','On an input the chip only listens; it cannot give electricity.'],['Output','The chip supplies the voltage, so it is an output.']],a:1},
`### And what about “how much”?

Temperature is not 0 or 1; it goes 21, 22, 23 and so on. A signal with in-between values like this is called **analog**.

The chip works with numbers, so this voltage must be turned into a number. The **ADC** inside the chip does this: it says 0 for 0 volts and 1023 for 5 volts, and gives the numbers in between to the voltages in between.`,
{sort:'Digital or analog?',b:['Digital (0 or 1)','Analog (in-between values)'],r:['It has only two states.','It can take endless values in between; it is measured with the ADC.'],i:[['Is the door open?',0],['Engine temperature',1],['How far is the accelerator pedal pressed?',1],['Is the seat belt fastened?',0],['Battery voltage',1]]}
]},
{id:'sayi',t:'Bits, bytes and numbers written as 0x…',h:'Do not be afraid when you see 0x1F. You will be able to read it in a minute.',r:'',b:[
`A single 0 or 1 is called a **bit**. With one bit you can say two things: on or off.

Put bits side by side and you can say more. 2 bits have four states: 00, 01, 10, 11. Each new bit **doubles** the number of options.

**8 bits side by side = 1 byte.** 2·2·2·2·2·2·2·2 = 256 different states, that is, the numbers from 0 to 255.`,
{sol:'Read the binary number',say:'Every digit has a value. From right to left: 1, 2, 4, 8, 16… Add up the values where there is a 1.',txt:'Number: 0000 1101\n\nDigit values (from the right): 1, 2, 4, 8\n\nThe ones that are 1: ⟦8⟧ + ⟦4⟧ + ⟦1⟧ = ⟦13⟧',n:['The fourth digit from the right is 1; its value is 8.','The third digit is 1; its value is 4. The second digit is 0, so skip it (the 2).','The rightmost digit always has the value 1.','8 + 4 + 1.']},
{mini:'What is 0000 0110?',o:[['6','4 + 2 = 6.'],['110','You do not read a binary number like a decimal one.'],['3','2 is the **count** of digits that are 1; you need to add up their values.']],a:0},
`### Let’s number the bits

The rightmost bit is **number 0**, and the numbers grow to the left: bit 7, 6, 5, 4, 3, 2, 1, **0**.

Counting from 0 is everywhere in this course. “Bit number 3” is the **fourth** digit from the right.`,
`### What does 0x mean?

Writing eight 0s and 1s is long and easy to get wrong. Engineers split the bits into **groups of four** and give each group a single symbol. This is called **hex** (hexadecimal), and **0x** is written in front of it.

Four bits go from 0 to 15. After 9 there are no digits left, so letters are used: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.`,
{tbl:[['Four bits','Hex','Decimal'],['0000','0','0'],['0101','5','5'],['1001','9','9'],['1010','A','10'],['1111','F','15']]},
{sol:'Decode 0x1F',txt:'0x1F → 1 and F\n\n1 = ⟦0001⟧, F = ⟦1111⟧\n\nSide by side: 0001 1111 = 16 + 8 + 4 + 2 + 1 = ⟦31⟧',n:['Every hex digit opens into exactly four bits.','F = 15 = 8+4+2+1, so all four are 1.','We added the values of the digits that are 1.']},
{mini:'Which one is 0xA0 in binary?',o:[['1010 0000','A = 1010, 0 = 0000. Put them side by side, done.'],['0000 1010','This is 0x0A: the digits have swapped places.'],['1111 0000','This is 0xF0.']],a:0}
]},
{id:'cip',t:'A tour inside the chip',h:'Where is the program, where are the variables, where are the knobs?',r:'',b:[
{ana:'Think of a kitchen. The **CPU** is the cook. **Flash** is the recipe book on the shelf. **RAM** is the worktop. The **registers** are the knobs of the stove and the oven. The **clock** is what sets the pace for the cook.'},
{flow:[['Flash','Your program is written here. It is not erased even if the power goes out.'],['CPU','It reads the recipe line by line and carries it out.'],['RAM','Variables live here. It is emptied when the power goes out.'],['Register','The control knobs of the hardware. If you write a 1 here, a pin turns on.'],['Clock','Millions of ticks per second. Each tick moves things one step forward.']]},
{sort:'Where does it live?',b:['Flash','RAM','Register'],r:['Permanent memory: the program and tables that do not change.','Values that change while running are here.','The knobs that operate the hardware.'],i:[['The program you wrote',0],['The variable holding the speed right now',1],['The setting that makes a pin an “output”',2],['A counter that is erased when the ignition is turned off',1],['The bit that starts the timer',2]]},
`### Register: the heart of this course

A **register** is a special cell of 8 (or 16, or 32) bits inside the chip. Here is how it differs from ordinary memory: every bit in it is **connected to something real**.

For example, the register named [[LATB]] has 8 bits. Each one controls one pin of port B. If you make bit number 3 a 1, there will be 5 volts on pin number 3, and the LED connected there turns on.

So “turn on the LED” means making a single bit of a number 1 in C.`,
{mini:'Why is it important to change only one of the 8 bits in LATB?',o:[['To gain speed','It has nothing to do with speed.'],['The other bits belong to other devices','You do not want to turn off the headlights while turning on the LED. In Lesson 4 you will learn to touch only one bit.']],a:1},
`### The helpers inside the chip

Besides the CPU, the chip also has small specialists. They are called **peripherals**:

- **Timer:** counts, and tells you when the time is up.
- **ADC:** turns voltage into a number.
- **UART, SPI, I2C, CAN:** talk to other chips.
- **Watchdog:** restarts the chip if the program freezes.

The CPU gives commands to all of them through registers.`
]},
{id:'kod',t:'Code, layer, SWC: who is who?',h:'The lecture notes mention ASW, BSW, RTE and SWC. First see what they are for.',r:'',b:[
`A **program** is a list of commands given to the chip. We write the commands in the **C** language; a translator program (the compiler) turns it into 0s and 1s.

An embedded program never ends. As long as the ignition is on, it goes round the same loop: **read, decide, act**, then from the start again.`,
{sol:'The skeleton of every embedded program',code:`int main(void) {
  ⟦setup();⟧          // once
  while (1) {          // forever
    ⟦read_sensor();⟧
    ⟦decide();⟧
    ⟦set_output();⟧
  }
}`,n:['Set up the pins, prepare the counters. It runs only once, at startup.','What is happening in the world?','What do I have to do?','Do it. Then [[while (1)]] takes you back to the start.']},
`### What happens when the program grows?

There can be 100 million lines of code in a car. You cannot write it all in one file. And you do not want to rewrite everything when the chip changes.

The solution: split the code into **layers**. The upper layer decides, the lower layer touches the hardware.`,
{tbl:[['Abbreviation','Stands for','In one sentence'],['**ASW**','Application Software','The upper layer that decides: “should we brake?”'],['**SWC**','Software Component','One piece of the ASW that does a single job'],['**RTE**','Runtime Environment','The only door between the upper layer and the lower layer'],['**BSW**','Basic Software','The lower layers that deal with the hardware'],['**MCAL**','Microcontroller Abstraction Layer','The lowest layer: the code that touches the registers']]},
{ana:'A restaurant. You (**ASW**) ask for soup. The waiter (**RTE**) carries the order. The kitchen (**BSW**) makes the soup. The hand that turns the stove knob (**MCAL**) is at the very bottom. If the stove changes, your order does not change.'},
{mini:'The chip changed. Which layer’s code do you need to change?',o:[['The upper layer that decides (ASW)','It does not know the chip at all. That it stays the same is the whole idea.'],['The lower layer that touches the registers (MCAL)','The new chip has different knobs, and this is the only place that touches the knobs.']],a:1},
`### What does “distributing SWCs to ECUs” mean?

Say you have three software components (SWCs): *read the radar*, *decide whether braking is needed*, *apply the brake*.

You can put them all in one box, or in three separate boxes. Answering the question “Which component will run in which box?” is called **distributing**. The code of the components does not change; only the box they sit in changes. In Lesson 8 you will do this by hand.`
]},
{id:'cevap',t:'How do you get points in this exam?',h:'The professor always asks in the same form. Your answer should always have the same form too.',r:'',b:[
`The exam is open book. So you are not expected to memorize definitions. What is expected is this: you are given a story where **something goes wrong**, and you find the cause and solve it.

“An application has this problem. What is the cause? How can it be prevented?”`,
{flow:[['Symptom','What do we see? “The gauge is frozen at 90 km/h.”'],['Cause','With its technical name: “The receiver task waits for data forever.”'],['Prevention','The name of the mechanism: “Put a limit (timeout) on the waiting time.”'],['Why does it work?','One sentence: “If no data arrives, we know it within 200 ms.”']]},
{sort:'Which part is this sentence?',b:['Symptom','Cause','Prevention'],r:['The result you can see.','The technical reason.','The solution that is applied.'],i:[['The headlights go out when the wiper turns on',0],['All eight bits of the register were written at once',1],['Change only the relevant bit with |=',2],['The motor keeps shaking',0],['The flag was not cleared, so the ISR is entered again and again',1],['Put a time limit on the loop',2]]},
`### English answer patterns

The exam is in English. Learn these four sentences and fill in the gaps:

1. **The problem is that** … (*names the problem*)
2. **This happens because** … (*gives the cause*)
3. **To prevent this, we should use** … (*names the prevention*)
4. **This works because** … (*explains why it works*)`,
{sol:'Example: the frozen speed gauge',txt:'The problem is that ⟦the display still shows the old speed⟧.\n\nThis happens because ⟦the receiver task waits forever (portMAX_DELAY)⟧.\n\nTo prevent this, we should use ⟦a timeout and a fallback value⟧.\n\nThis works because ⟦the fault is detected after 200 ms⟧.',n:['Symptom: the old speed is still on the screen.','Cause, with its technical name: the receiver task waits without a limit.','Prevention: a time limit and a safe fallback value.','Why it works: the fault is noticed within 200 ms at the latest.']},
{key:'Do not leave code questions half done',why:'Empty code is zero points. Even if you are not sure, define the variables, build the [[if]] skeleton and write comments next to it. Every correct line can bring points.',ex:'Where code can be asked: C and peripherals (4–6), communication (7), FreeRTOS (9), PID (10), functional safety (14). Where code will not be asked: AUTOSAR (8), introduction to Simulink, MBD (11), ASW–BSW (12).'}
]}
]});
EE.zero({
'0.ecu':{w:['ECU','MCU','sensor','actuator'],o:['The **ECU** is the box, the **MCU** is the chip inside it.','Every ECU reads, decides, acts.','A **sensor** measures, an **actuator** moves things.','ECUs talk to each other over the **CAN** line.']},
'0.sinyal':{w:['pin','voltage','ADC','GPIO'],o:['A pin is the chip’s leg that connects it to the world.','0 volts = 0, 5 volts (or 3.3) = 1.','The outside world decides an input, the chip decides an output.','The **ADC** turns a signal with in-between values (analog) into a number.']},
'0.sayi':{w:['bit','byte','hex'],o:['8 bits = 1 byte = 0…255.','Bit numbers start **from the right** and **from 0**.','One hex digit = 4 bits.','0x only means “this number is hex”.']},
'0.cip':{w:['CPU','Flash','RAM','register','clock'],o:['The program lives in Flash, the variables live in RAM.','Every bit of a register is connected to something real.','Turning on an LED = making the right bit of the right register 1.','Helpers such as the timer, ADC and UART take load off the CPU.']},
'0.kod':{w:['SWC','ASW','RTE','BSW','MCAL'],o:['An embedded program never ends: [[while (1)]].','The upper layer decides, the lower layer touches the hardware.','An SWC is a piece of the application that does a single job.','Distributing = choosing which component runs in which box.']},
'0.cevap':{o:['Symptom → cause → prevention → why it works.','Write the cause and the prevention **with their technical names**.','Do not leave a code question empty; build the skeleton.']}
});
EE.practice(0,{k:[
{t:'mcq',q:'What is the difference between an ECU and an MCU?',o:['The ECU is the whole box, the MCU is the chip inside it','They are the same thing','The MCU is the box, the ECU is the chip inside it','The ECU is a sensor, the MCU is a motor'],a:0,x:{d:'The closed box you take out of the car is the **ECU**. When you open the box, the black chip on the board is the **MCU**. The program runs inside the chip; the other parts in the box give it power and connect it to the cables.',w:{1:'People mix them up in daily speech, but one is a box and the other is a chip.',2:'It is exactly the other way round.',3:'The sensor and the motor are outside the box, connected by cables.'},k:'Unit = the box. Microcontroller = the small controller chip.'}},
{t:'mcq',q:'What is the largest number 1 byte can hold (without negatives)?',o:['255','256','8','127'],a:0,x:{d:'There are 8 bits, each 0 or 1. In total 2⁸ = 256 different states. The first state is 0, so the last one is 255.',w:{1:'256 is how many different states there are. The largest value is one less.',2:'8 is the number of bits.',3:'127 is the upper limit if negative numbers must be held too.'},k:'n bits → 0 … 2ⁿ − 1.'}},
{t:'mcq',q:'What is 0000 1001 in decimal?',o:['9','1001','2','5'],a:0,x:{d:'Digit values from the right are 1, 2, 4, 8. The ones that are 1: the rightmost (1) and the fourth (8). 8 + 1 = **9**.',w:{1:'You do not read a binary number like a decimal one.',2:'2 is the count of 1s in it.',3:'5 would be 0000 0101.'}}}
],o:[
{t:'match',q:'Find where each thing lives.',p:[['Program','Flash'],['A variable that changes while running','RAM'],['The direction setting of a pin','Register'],['The unit that turns voltage into a number','ADC']],x:{m:['In permanent memory, so that it is not erased when you switch off.','It is fast to write, and it is emptied when the power goes out.','Hardware settings are in special cells.','Analog → digital converter.']}},
{t:'mcq',q:'Which one is 0x2C in binary?',o:['0010 1100','0010 1010','1100 0010','0000 0010'],a:0,x:{d:'Open the two digits separately: 2 = 0010, C = 12 = 8 + 4 = 1100. Side by side: **0010 1100**.',w:{1:'1010 = A. This would be 0x2A.',2:'The digits have swapped places: 0xC2.',3:'You opened only the 2; the C got lost.'},k:'Hex → binary: open each digit into four bits.'}},
{t:'order',q:'You pressed the window button. Put the events in order.',s:['The button changes the voltage on the pin','The MCU reads the pin','The program decides','The MCU makes the output pin 1','The motor turns, the window goes down'],x:{m:['The sensor did its job.','The chip sees the world through a pin.','“Go down, nothing is in the way.”','The command also leaves through a pin.','The actuator did its job.'],k:'Read → decide → act.'}}
],z:[
{t:'fill',q:'Answer the problem in the story with the pattern. (The headlights go out when the wiper turns on, because [[LATB = 0x10;]] writes all eight bits at once.)',txt:'Symptom: when the wiper turns on, the ⟦headlights¦headlights go out¦headlight¦lights⟧ go out.\n\nCause: the assignment writes all ⟦8¦eight⟧ bits of the register at once.\n\nPrevention: change only ⟦one¦a single¦single¦1¦the relevant¦relevant⟧ bit.',bw:['What is the visible result in the story?','LATB is one byte. How many bits is that?','How many bits should you touch so that you do not affect the neighboring devices?'],x:{d:'0x10 = 0001 0000. So this line does not only say “make bit 4 a 1”, it also **makes the other seven bits 0**. The headlight bit is one of those seven.',k:'The correct way: [[LATB |= (1 << 4);]]. You will learn this sign in Lesson 4.'}},
{t:'mcq',q:'Why is application code kept separate from the code that touches the registers?',o:['So that you do not rewrite the application when the chip changes','To make the program shorter','Because C requires it','To save electricity'],a:0,x:{d:'Register names are different on every chip. If register names appear inside the application, you have to go through the whole application when the chip changes. If you separate them, you change only the lower layer.',w:{1:'Adding layers usually makes the code longer.',2:'C does not force you; you can also write everything in one file.',3:'It has nothing to do with power consumption.'},k:'The whole purpose of Lesson 8 (AUTOSAR) is this one sentence.'}}
]});
