/* otomatik uretildi: tools/build.py */
/* Cevap sonrası anlatımlar: Ders 7, 8, 9 */
EE.explain({
/* ---------- Ders 7 ---------- */
'7.0':{d:`The goal of I2C is to use few wires. Two lines are enough:

- **SDA**: the data goes back and forth here
- **SCL**: the clock, the “read now” rhythm

All devices are connected to the same two wires. The **address** decides who is being talked to.`,w:{0:'One wire cannot carry both the data and the clock.',2:'In UART, if you count TX, RX and ground, you get 3, but that is not I2C.',3:'4 lines belong to SPI: SCK, MOSI, MISO, CS.'},k:'I2C 2 lines, SPI 4 lines, UART 2 lines (TX/RX), CAN 2 lines (CANH/CANL).'},
'7.1':{d:`If there were a clock line, the receiver would know from it when to look. UART has no such wire. Instead, the two sides **agree** at the start: “we will talk at 9600 bits per second”. This is called the baud rate. If one is set to 9600 and the other to 19200, you see meaningless characters on the screen.`,k:'The A in UART means “asynchronous”, so there is no shared clock.'},
'7.2':{d:`In CAN, if two devices write different bits at the same time, **0 wins**. Think of a rope: if nobody pulls, the rope stays up (1, recessive). If even one person pulls it down, the rope goes down (0, dominant). Those who want it to stay up cannot prevent this.`,w:{1:'1 is recessive, which means shy. When someone writes 0, it steps back.',2:'If both were dominant, there would be no clear winner in a collision.',3:'It has nothing to do with speed, all nodes talk at the same speed.'},k:'0 = dominant = the winner. This is also why a small ID has priority.'},
'7.3':{d:`When a fast signal reaches the end of the wire, it **reflects back** like a wave that hits a wall, and it corrupts the bits. The 120 Ω resistor at each end absorbs the wave.

There is one at each of the two ends. If you measure with a multimeter, you see the two in parallel, so you read 60 Ω. If you read 120, one of them is disconnected.`,w:{1:'The pull-up resistor belongs to I2C.',2:'Small capacitors are next to the crystal.',3:'A diode does not absorb the reflection.'},k:'60 Ω is healthy, 120 Ω means one termination is missing.'},
'7.4':{d:`SPI has no addresses. A separate **CS** (chip select) wire goes from the master to each slave. It is like a teacher touching a student’s shoulder: only the one whose CS is set to 0 listens and answers. When the job is done, CS is set back to 1.`,w:{0:'Selecting by address is the I2C method.',2:'IDs are found in CAN messages.',3:'Baud is the speed setting of UART.'},k:'SPI: fast, but every new slave needs one more pin.'},
'7.5':{d:`A Classical CAN frame is a small envelope: at most **8 bytes** fit inside. A short message keeps the line busy for less time, so an urgent brake message does not wait long.`,w:{0:'You can also send 4 bytes, but the upper limit is 8.',2:'You need two messages for 16 bytes.',3:'64 bytes is the limit of the newer CAN FD.'},k:'Classical 8, CAN FD 64 bytes.'},
'7.6':{d:`A CRC is like a **checksum** written on a package. The receiver does the same calculation. If the result does not match, it knows that the package is corrupted, but it cannot know **which bit** is corrupted. So it does not correct it, it throws it away and asks for it to be sent again.

The method that can find and correct the error is ECC.`,k:'CRC says “it is corrupted”. ECC says “this bit is corrupted, I corrected it”.'},
'7.7':{d:`Normally the processor carries every sample from the ADC to memory by itself. DMA is a **worker who carries things**: you say “move 100 items from here to there, and tell me when you finish”. Meanwhile the processor does its real job, such as motor control.`,w:{1:'The memory stays the same, only someone else does the filling.',2:'The CAN speed is set with the bit timing.',3:'DMA moves data, it does not look at the content.'},k:'DMA = Direct Memory Access: moving data without the processor.'},
'7.8':{d:`For every row ask three questions: **how many devices, how fast, how far?**`,m:['Few pins, many devices, slow data. In I2C all 5 sensors are connected to the same two wires.','Speed is the only priority. SPI drives the line actively and its clock is fast.','Only two devices talk, so even a clock wire is not needed.','Long distance, noisy environment, many ECUs. Only CAN has the differential signal and the priority system.']},
'7.9':{bw:['The top 4 bits of the 24FC256 are fixed in the factory: 1010. The lower 3 bits come from the pins: A2 A1 A0 = 0 1 1. Write them side by side: 1010 011.','To turn 7 bits into hex, split them into groups of four from the right: 101 | 0011 → 5 | 3.','The address moves one place to the left, and the direction bit goes to the far right. Write = 0: 1010 0110 = A6.','Read = 1: 1010 0111 = A7.'],k:'First byte = (address << 1) | direction. Write 0, read 1.'},
'7.10':{m:['“Attention, I am starting to talk.” All devices listen carefully.','“I am talking to you, 0x53.” Only the device whose address matches continues.','0 = I will write to you, 1 = I will read from you.','The slave says “I am here”. If the line stayed at 1, it would mean nobody is there.','The real information goes now.','“Got it.” An acknowledgement comes after every byte.','“Finished, the line is free.”'],k:'Start → address → direction → ACK → data → ACK → Stop. Like a phone call.'},
'7.11':{d:`The ACK is always given by the side that **receives the byte**. In a read, the master receives the data, so the master is also the one that says “got it”.

When the master receives the last byte, it does not give an ACK, to say “fine, I do not want more”. It leaves the line at 1 (**NACK**). This is not an error, it is the normal ending.`,w:{1:'The sensor sent both bytes, so it is working.',2:'If the pull-up were disconnected, the line could not go up to 1. Here we see 1.',3:'In a read, the master writes this bit, not the sensor.'},k:'In a write the slave acknowledges, in a read the master acknowledges. NACK for the last byte is normal.'},
'7.12':{d:`On an I2C line the devices can only pull the wire **down**. Bringing it up is left to the pull-up resistor, and the resistor does this slowly: it fills the cable like a bucket (RC time).

In SPI the output pushes the wire both down and up with its own power. Instead of a bucket, there is a tap and a pump.`,w:{1:'I2C does have a clock: SCL.',2:'I2C does not do encryption.',3:'There is no such thing as an address in SPI.'},k:'Open-drain = slow rise. A smaller pull-up resistor makes it faster, but the current goes up.'},
'7.13':{bw:['UART has only TX and RX, there is no shared clock wire.','The line is 1 when it is idle. The first 0 means “a message is starting”.','The moment of the **fall** from 1 to 0 starts the stopwatch of the receiver.','At the edges the signal may still be changing. The safest place is the middle of the bit.','At the end the line must be 1 again. If it is not, you get a “framing error”, and usually the baud rates do not match.'],k:'Idle = 1, start = 0, 8 data bits, stop = 1.'},
'7.14':{d:`8N1 means: 8 data bits, no parity, 1 stop bit. There is also a **start** bit at the beginning. So for 1 byte, 1 + 8 + 1 = **10 bits** go over the line.

If 9600 bits go per second, 10 bits = 10 / 9600 s = 0.00104 s = **1.04 ms**.`,w:{0:'You get 0.83 if you count only the 8 data bits.',2:'You cannot turn the number 9600 directly into a time.',3:'0.104 ms is the time of a single bit.'},k:'In 8N1 one byte = 10 bits.'},
'7.15':{m:['It prepares the **content** of the message: ID, length, data, CRC. This is logic work.','It turns 0 and 1 into the **voltages** that the wire understands. This is electrical work.','The resistors at the two ends of the line stop the wave from coming back.','It carries messages between fast and slow networks, like a translator.'],k:'The controller writes the letter, the transceiver mails it.'},
'7.16':{d:`IDs are sent in binary, starting from the very first bit, and 0 wins because it is dominant. This means “the one with the **smallest number** wins”.

0x0F0 = 240, 0x120 = 288, 0x300 = 768. The smallest is **0x0F0**. The losers go silent without corrupting anything, and wait for their turn.`,w:{0:'288 is bigger than 240.',2:'768 is the biggest, so it has the lowest priority.',3:'The order of connection does not matter, only the ID counts.'},k:'Small ID = high priority.'},
'7.17':{d:`During arbitration everybody talks at the same time and listens to the line: “I wrote 1 but the line is 0, so I lost.” For this, the signal must **travel to the other end of the line and come back**, so a bit must last long enough.

Once the winner is known, only one node talks. There is no need to wait for anyone, so the speed can be increased in the data part.`,w:{1:'CRC is a calculation that does not depend on speed.',2:'CAN FD transceivers work much faster in the data phase.',3:'DLC is the length information, it does not limit the speed.'}},
'7.18':{d:`Take the DBC line apart: [[8|16@1+]]

- **8**: the data starts at bit 8. One byte is 8 bits, so byte 0 is over and **we are in byte 1**.
- **16**: it is 16 bits long = 2 bytes. So it is **bytes 1 and 2**.
- @1: little-endian, +: unsigned.`,w:{0:'If it started at 0, it would say [[0|16]].',2:'8 is a bit number, not a byte number.',3:'If it started at byte 2, it would say [[16|16]].'},k:'Byte number = start bit / 8.'},
'7.19':{d:`CAN carries information in the **difference** between two wires. When the wires are twisted, both always pass through the same place, and noise from outside is added to both by the same amount.

Example: 3.5 V and 1.5 V, difference 2 V. Add 1 V of noise to both: 4.5 and 2.5. The difference is still **2 V**. The receiver never sees the noise.`,w:{1:'Twisting does not increase the speed, it increases the reliability.',2:'It has nothing to do with current.',3:'The colors are only there to make assembly easier.'},k:'Difference (differential) signal + twisted pair = resistance to noise.'},
'7.20':{m:['The “finished” flag of the old round is cleared, otherwise this round looks finished already.','The worker goes to the door and waits.','Now the samples start to come, and the worker is ready.','This is the real benefit: the processor does not wait idle.','The news “100 items moved” comes with an interrupt.','The data is complete, so it can be processed safely.']},
'7.21':{d:`CRC means doing a binary **division** and finding the remainder. XOR is used instead of subtraction (same gives 0, different gives 1). Each time, align the polynomial under the leading 1:

- [[1101000]] XOR [[1011000]] = [[0110000]]
- [[0110000]] XOR [[0101100]] = [[0011100]]
- [[0011100]] XOR [[0010110]] = [[0001010]]
- [[0001010]] XOR [[0001011]] = [[0000001]]

The last 3 digits are the remainder: **001**.`,bw:['How many zeros? Length of the polynomial − 1 = 4 − 1.','3 zeros are added to the end of the data: this makes room for the remainder.','The last 3 bits left over from the division.','Write the remainder in place of the zeros you added.','If nothing is corrupted, the division has no remainder.'],k:'Add zeros → divide with XOR → write the remainder at the end → at the receiver the remainder must be 0.'},
'7.22':{bw:['Each hex digit is 4 bits: 6 = 110, 4 = 0100, 7 = 0111. (There are 11 bits, so the 0 at the very beginning is not written.)','6 = 110, F = 1111, F = 1111.','Compare from the left: 1=1, 1=1, 0=0, then A has 0 and B has 1. The first difference is at the 4th bit.','Where they differ, the one that writes 0 wins. A wrote 0.'],k:'Write them one under the other, find the first difference from the left, the one that writes 0 wins.'},
'7.23':{d:`In CAN the ID is not only a name, it is a **priority order**: the small ID goes first. The team gave out the IDs without thinking about this. The ambulance is at the end of the queue and the music truck is at the front.

The right way is to give the smallest IDs to the safety messages.`,fix:`#define ID_AIRBAG_CRASH     0x010  // smallest: goes first
#define ID_BRAKE_PRESSURE   0x050
#define ID_ENGINE_RPM       0x120
#define ID_SEAT_POSITION    0x600
#define ID_RADIO_VOLUME     0x7F0  // let it wait at the end`,k:'When you give out IDs, ask: “When the line is busy, which one must go first?”'},
'7.24':{d:`The order is always the same: find the message → join the bytes → multiply by the factor.`,bw:['2 × 16² = 2 × 256. In a DBC the messages are written with decimal numbers.','Little-endian: the byte that comes first (D0) is the small part. That is why 07 is written first and D0 after it.','7 × 256 + 208 = 1792 + 208.','2000 × 0.05 (the factor in the DBC) + 0.','Bit 16 = the first bit of byte 2. That byte is 0x01, so the bit is 1: the brake is pressed.'],k:'Physical value = raw × factor + offset.'},
'7.25':{k:'CS = 0 → command → address → send a dummy and get the data → CS = 1.'},
'7.26':{d:`It is the same as the division you did by hand: if the leading bit is 1, bring the polynomial under it and XOR, then move to the next bit on the right. The loop goes down from 11 to 4, because 8 data bits + 4 zeros = 12 bits, and the last 4 bits are reserved for the remainder.`,k:'“Is the leading bit 1? XOR it. If not, move on.” That is all there is to CRC.'},
'7.27':{d:`The code describes a division of work: DMA carries, the processor does the control with [[control_loop_step()]], and the interrupt says “finished”. The flag is written in the ISR and read in main, so [[volatile]] is required here too.`,k:'DMA wants three pieces of information: from where, to where, how many.'},
'7.28':{k:'Join the two bytes: [[(high << 8) | low]]. Then multiply by the factor. If the value can be negative, convert to a signed type.'},
'7.29':{k:'In a read, give NACK for the last byte, then Stop. Do not forget to send Stop in the error path too, otherwise the line stays locked.'},
'7.30':{d:`Solve the formula for n: baud = Fosc / (4 · (n + 1)) → n = Fosc / (4 · baud) − 1.

8 000 000 / 38 400 = 208.3 → subtract 1: **207**.`,w:{0:'51 is right when the divisor is 16 (BRG16 = 0). With this setting it gives about 38 400 baud.',2:'103 gives about 19 200 baud.',3:'12 gives about 154 000 baud.'},k:'First look at BRG16 and BRGH: is the divisor 4 or 16? n changes with it.'},
/* ---------- Ders 8 ---------- */
'8.0':{d:`In the past, the software of every car was written for one specific chip. When the chip changed, everything was written again from the beginning. AUTOSAR puts **standard layers** in between. The application asks “what is the temperature?” and does not know which chip it is read from.

It is like USB-C for charging phones: once the plug is standard, the brand no longer matters.`,w:{1:'The opposite is true, layers can increase the amount of code. The benefit is portability.',2:'AUTOSAR is not a language, it is an architecture. The code is still mostly C.',3:'The operating system is inside AUTOSAR, it is part of the BSW.'},k:'In one sentence: “The application does not know the hardware, so it can be moved to another chip.”'},
'8.1':{d:`There are three big parts: the application at the top (**ASW**), the hardware work at the bottom (**BSW**), and the **RTE** in between. To talk to the lower side, the application always goes through the RTE. It is like a waiter: the customer does not enter the kitchen, the customer gives the order to the waiter.`,w:{0:'The MCAL is at the very bottom, it only deals with registers.',2:'The VFB is an imaginary line of the design phase, it does not exist in a running vehicle.',3:'The DCM is the module that answers diagnostic requests.'},k:'ASW ↔ **RTE** ↔ BSW.'},
'8.2':{d:`Registers change from chip to chip. That is why the code that touches them is collected in **one single place**: the MCAL. When the chip changes, only this layer changes.

The name says it too: Microcontroller Abstraction Layer, the layer that hides the microcontroller.`,w:{0:'The ASW is not allowed to touch registers. That is the whole idea.',1:'The RTE carries messages, it does not touch the hardware.',3:'Services provides services such as memory, communication and the operating system.'},k:'Register = MCAL.'},
'8.3':{d:`The VFB (Virtual Functional Bus) is the designer’s map on paper: “which part will talk to which?”. At that stage it is not even known in which ECU they will be. When the vehicle is built, the **RTE and the BSW** make these imaginary connections real.`,k:'V = Virtual. A virtual thing is not found inside the ECU.'},
'8.4':{d:`There are two ways of talking:

- **Sender-Receiver**: one writes on the board, anyone who wants can read it. “Speed = 80.” → **data**
- **Client-Server**: one asks another to do a job. “Turn on the LED!” → **service**`,w:{1:'The one that asks for a service is Client-Server.',2:'Ports are a software concept, they do not carry electricity.',3:'Code is not carried, only values are carried.'},k:'If it carries a noun (speed, temperature), it is sender-receiver; if it is a verb (turn on, lock), it is client-server.'},
'8.5':{d:`Register names are specific to the chip. If the application contains lines like [[PORTB = 1]], none of these lines mean anything on a chip of another brand. If an **abstraction layer** had been placed in between, only that layer would change.`,w:{1:'Communication speed does not explain why the code depends on the chip.',2:'An RTOS shares out the tasks, it does not solve the register dependency.',3:'Using or not using Simulink is not the cause by itself.'},k:'“The MCU changes and everything starts again” → cause: no abstraction. Fix: MCAL + RTE.'},
'8.6':{m:['The application only knows **what to do**: it decides.','The cook and the kitchen pipes do not see each other, the waiter carries things between them.','At the very bottom: the real hardware work that nobody sees but everything stands on.','The plan drawn before there is a building. When the restaurant opens, the plan does not hang on the wall.']},
'8.7':{m:['First you draw “which parts exist and what they talk about”.','The logic is tested before there is an ECU, and errors are found while they are cheap.','Now the question “in which box will this part run?” is answered.','The arrows on paper become real function calls and CAN messages.'],k:'Model → test virtually → distribute to ECUs → real communication.'},
'8.8':{d:`Look at the **prefix** of the function, it gives the layer away.`,m:['[[Adc_]] is the driver that touches the ADC of the chip directly.','It says “oil temperature” and hides which ADC channel it is. It knows the board, it does not know the application.','Every call that starts with [[Rte_]] is the application passing through the gate.','It manages which job runs when.'],k:'Adc_/Dio_/Pwm_ → MCAL, EcuAb_ → ECU Abstraction, Rte_ → RTE.'},
'8.9':{d:`From top to bottom, you go down from “decision” to “hardware”.`,m:['At the very top: the code that decides what the vehicle will do.','The only gate that separates the application from the lower floor.','Operating system, memory, communication and diagnostic services.','It hides the information “which pin is it connected to?”.','At the very bottom, the drivers that touch the registers.','It stands vertically at the side: very fast or special hardware jobs skip the layers and go straight down.'],k:'ASW → RTE → Services → ECU Abstraction → MCAL → hardware. The CDD goes down at the side.'},
'8.10':{d:`The SWC only says “give me the speed”. It **does not know** if the speed comes from the same ECU or over CAN. When it is moved, the RTE is configured again and the application line stays the same.`,w:{1:'CAN IDs are in the BSW configuration, not in the SWC code.',2:'There is no register address in the SWC anyway.',3:'The calls stay the same, the path behind them changes.'},k:'“The SWC was moved, what changes?” → Application code: nothing. RTE/BSW configuration: yes.'},
'8.11':{d:`It may work fast today. But that register name exists only **on this chip**. When the chip changes tomorrow, you write the application again from the beginning. Also, a computer has no ADC, so you cannot test the code without the hardware.`,w:{1:'Direct access usually makes the code shorter. Length is not the problem.',2:'The RTE does not break, it is skipped.',3:'CAN has nothing to do with this.'},k:'The price of the shortcut: portability and testability.'},
'8.12':{d:`An SWC is an application, it should know only the RTE. But in the project [[Dio_…]] and [[Uart_…]] are called from inside the SWC. These are MCAL functions. It is like skipping the waiter and walking into the kitchen.`,w:{1:'Reading from the RTE is exactly the right way.',2:'Calling things in order is the job of the SchM anyway.',3:'The RTE holds values, this is normal.'},k:'If you see Dio_, Adc_, Uart_ inside an SWC: layer violation.'},
'8.13':{d:`Use a skeleton of three sentences:

1. **Cause:** the application was tied directly to the registers.
2. **In AUTOSAR:** the ASW sees only the RTE, registers are only in the MCAL.
3. **Result:** when the chip changes, the MCAL changes and the ASW stays the same.

Writing the **names** of the layers is the part that earns the points.`},
'8.14':{d:`First count the verbs: **read**, **decide**, **apply**. Each verb becomes one SWC. Then draw arrows between them: distance → decision → brake request. If data flows, say sender-receiver; if it says “do this”, say client-server.`},
'8.15':{m:['The real world: a voltage of a few volts.','The voltage is turned into a number, for example 612. It has no meaning yet.','612 → 85 °C. The number gets a meaning.','The value is placed at the gate, and the application takes it from there.','“85 °C is too much, turn on the fan.”'],k:'Volts → number → physical value → port → decision.'},
/* ---------- Ders 9 ---------- */
'9.0':{d:`Real-time does not mean “very fast”, it means “**keeps its promise**”. An airbag must open within 30 ms. It is also fine if it opens in 5 ms, but if it is sometimes 5 and sometimes 200 ms, the system is useless.

The latest allowed time is called the **deadline**.`,w:{0:'A fast computer can also freeze sometimes. If there is no guarantee, it is not real-time.',2:'It has nothing to do with the internet.',3:'A PIC with a single core can also be real-time.'},k:'Real-time = on time and predictable.'},
'9.1':{d:`vTaskDelay means “wake me up after 500 ms”. The task goes to sleep (**Blocked**) and leaves the processor to others. When the time is over, it becomes Ready by itself.

This is the difference from waiting with an empty loop: a waiting task does not keep the processor busy.`,w:{0:'Running is the task that is executing at that moment. A waiting task does not run.',2:'You leave Suspended only if someone calls [[vTaskResume]], not when a time is over.',3:'It is not deleted, it will come back.'},k:'If it **is waiting** for something, it is Blocked; if someone **stopped** it, it is Suspended.'},
'9.2':{d:`A mutex is like a toilet with one key. Whoever took the key gives it back, and only **that one**. Nobody else can open the door for you. This rule is called ownership.`,w:{0:'If everyone could give it, it could not protect the one inside. A semaphore has this freedom.',2:'The scheduler does not touch the keys.',3:'A mutex is not used in an ISR, because an ISR is not a task and cannot wait.'},k:'A mutex has an owner, a semaphore does not.'},
'9.3':{d:`A processor can never do “nothing”, it always executes some instruction. If all tasks are asleep, FreeRTOS runs the **Idle task**, which it creates itself with the lowest priority (0). This task cleans up the memory of deleted tasks, and it can switch to power saving if you want.`,w:{1:'After the scheduler starts, the program does not return to main.',2:'The CPU does not turn itself off.',3:'The watchdog is a hardware counter, not a task.'},k:'Free time = Idle task.'},
'9.4':{d:`In FreeRTOS a bigger number means more important. As soon as priority 3 is ready, it takes the processor away from 1. This is called **preemption**.

Careful: in CAN it is the opposite, the small ID has priority. It is easy to mix them up in the exam.`,k:'FreeRTOS: big number first. CAN: small number first.'},
'9.5':{m:['Take the key. If someone else has it, wait.','Now you are alone inside, change it safely.','Leave the key as soon as your work is done.','Go to sleep **without the key**. If you sleep with the key in your hand, everyone waits at the door.'],k:'Take → work → Give → then wait.'},
'9.6':{d:`Ask yourself: is it **protection**, **a signal**, **data** or **a count**?`,m:['Protecting something shared: only one at a time.','“It happened, wake up!” It is only a signal, there is no data in it.','The value itself will be carried, and its order will be kept.','A car park with 3 spaces: the counter goes down from 3, and at 0 it makes you wait.'],k:'Protect → mutex, signal → binary semaphore, carry data → queue, count → counting semaphore.'},
'9.7':{bw:['If there are 1000 ticks per second, each tick is 1000 ms / 1000 = 1 ms.','250 ms / 1 ms = 250 ticks.','If there are 100 ticks per second, each tick is 1000 / 100 = 10 ms.','250 ms / 10 ms = 25 ticks.','A plain 500 means “500 ticks”: 500 × 10 ms.'],k:'vTaskDelay wants ticks, not ms. Always write [[pdMS_TO_TICKS()]].'},
'9.8':{d:`[[counter++]] is one line, but it is **three steps** for the processor: read, add 1, write back. If the other task gets in between:

1. Task1 reads: 5
2. Task2 also reads: 5
3. Task1 writes: 6
4. Task2 writes: 6 (it should have been 7)

One increment is lost. This is called a **race condition**.`,w:{1:'The compiler produces correct code, the problem is the timing.',2:'A number as small as 5 does not overflow.',3:'The tick speed can make the problem more frequent, but it is not the cause.'},k:'If two tasks change the same variable, add a mutex.'},
'9.9':{k:'Type → Create → Take → work → Give → Delay → Start. You should be able to write this order on paper from memory.'},
'9.10':{d:`Notice the difference from a mutex: here one task **gives** and the other **takes**. It is like a doorbell: Task1 presses the bell (Give), Task2 waits for the bell (Take) and toggles the LED when it hears it. While Task2 waits, it uses no processor time at all.`,k:'Semaphore: Give in one task, Take in another task. Mutex: both in the same task.'},
'9.11':{d:`To stop a task from outside, you need its **remote control**. The remote control is TaskHandle_t, and you get it with the last parameter of xTaskCreate. Something will be written into the remote control, so you give its address: [[&motorHandle]].

The supervisor must have a high priority, otherwise the motor task may not give it a turn.`,k:'Stop at 150, start at 100: leaving a gap in between prevents constant on-off switching (hysteresis).'},
'9.12':{d:`Line 5: [[continue]] jumps to the start of the loop and **never reaches** the Give below. The key stayed in its pocket. In the next round it waits for the key that it is holding itself, and it locks forever.

Line 12: A lock works only if everyone uses it. Task2 is coming in through the window.`,fix:`void vTask1(void *pvParameters) {
  for (;;) {
    xSemaphoreTake(xMutex, portMAX_DELAY);
    if (sharedCounter < 100) sharedCounter++;
    xSemaphoreGive(xMutex);             // given on every path
    vTaskDelay(pdMS_TO_TICKS(500));
  }
}
void vTask2(void *pvParameters) {
  for (;;) {
    xSemaphoreTake(xMutex, portMAX_DELAY);
    sharedCounter++;
    xSemaphoreGive(xMutex);
    vTaskDelay(pdMS_TO_TICKS(1000));
  }
}`,k:'If you see [[continue]], [[return]] or [[break]] between Take and Give, an alarm should ring in your head.'},
'9.13':{d:`[[vTaskStartScheduler()]] hands control over to the tasks and **does not return**. If the program reached the line below it, something went wrong: usually there was no memory left for the Idle task.

That is why you put safe stop code there, such as “turn off the motor, turn on the fault lamp”.`,w:{1:'The thing that runs on every tick is the scheduler itself, not this line.',2:'If all tasks are asleep, the Idle task runs.',3:'main does not run any more, there is no parallel execution.'},k:'Below this line = the “I could not start” corner.'},
'9.14':{d:`The last parameter means “how long should I wait if there is no space?”. **0** = do not wait at all. If the queue is full, the function says “it failed” immediately (it does not return [[pdPASS]]) and your data does not enter the queue.

Your code continues without showing an error. If you do not check the return value, you never notice the data loss.`,w:{1:'For an endless wait you would have to write [[portMAX_DELAY]].',2:'xQueueSend does not delete the old one. The one that overwrites is [[xQueueOverwrite]].',3:'It does not crash, it loses data silently.'},k:'Always check the result of xQueueSend: [[if (… != pdPASS)]].'},
'9.15':{d:`[[xSemaphoreCreateBinary()]] gives you an **empty** box, there is no token in it. Take waits for a token, so it sleeps until someone does a Give.

A mutex is the opposite: it is born **full** (ready to be taken). If you use a binary semaphore as a lock and forget the first Give, all tasks wait forever.`,w:{0:'The one that passes immediately is the first Take of a mutex.',2:'It does not give an error, it waits. If you set a timeout, it returns [[pdFALSE]] when the time is over.',3:'Its type does not change.'},k:'A binary semaphore is born empty, a mutex is born full.'},
'9.16':{m:['It writes the task into the list. It does not run it yet.','It presses the button, and the tasks in the list start to run in turn.','If there is no data in the queue, it sleeps; when data comes, it copies it into the variable you gave.','It stops the task without a time limit. Only vTaskResume brings it back.']},
'9.17':{d:`We use the same task code twice, only the speeds are different. We send the speed **by address**. pvParameters is “an address of unknown type” (void *), so you must first say its type and then look inside: [[*(TickType_t *)pvParameters]].

fastDelay and slowDelay are global. If they were local, they might no longer be in their place when the task reads them.`,k:'Parameter to a task: when sending [[&value]], when receiving [[*(Type *)pvParameters]].'},
'9.18':{k:'You give the queue the **address** of the data, and it makes a copy. Two questions when you create it: how many items, and how many bytes each?'},
'9.19':{k:'Safe receiver: wait with a limit → did it arrive? → is it reasonable? → if not, write a safe value and set the error flag.'},
'9.20':{k:'Give is done only if Take was **successful**. That is why Give is inside the if.'},
'9.21':{d:`Play the events in order: the task was registered → the scheduler started → the task tried to write to q → but q **was not created yet**. The line that creates it will never be reached.

Also, the queue does not want the value itself, it wants **where it is stored** ([[&v]]).`,fix:`QueueHandle_t q;
void vSend(void *p) {
  uint16_t v = 0;
  for (;;) {
    v++;
    if (xQueueSend(q, &v, pdMS_TO_TICKS(10)) != pdPASS) {
      queueError = true;
    }
    vTaskDelay(pdMS_TO_TICKS(100));
  }
}
int main(void) {
  q = xQueueCreate(5, sizeof(uint16_t));   // queue first
  xTaskCreate(vSend, "S", 128, NULL, 1, NULL);
  vTaskStartScheduler();                   // last
}`,k:'Order in main: create queue/mutex → create the tasks → start the scheduler.'}
});
