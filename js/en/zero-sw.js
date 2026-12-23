/* otomatik uretildi: tools/build.py */
/* Ders 7–9: sıfırdan anlatım */
EE.zero({
'7.harita':{w:['ECU','protocol','I2C','SPI','UART','CAN'],a:[
`A chip cannot do the job alone. A separate sensor chip measures the temperature, a separate memory chip keeps the records, another ECU manages the brake. All of them need to **talk**.

To talk, you need two things: a **cable** and a **rule**. “Who talks first? How long does one letter last? Who am I talking to?” All of these rules together are called a **protocol**.`,
`Why is one protocol not enough? Because the needs are different:

- Two chips on the same board, 3 cm apart. The cable is short, the environment is quiet.
- The engine at the front of the car and the brake at the back, 5 meters apart. Electrical noise gets in between, and 50 ECUs are on the same bus.

The first pair can whisper, the second needs a strong loudspeaker system.`],
y:{1:'Every green box is an **ECU**, which is a closed computer box. The chips **inside** the box whisper over SPI or I2C. The boxes talk **to each other** over CAN. The inside and the outside use different languages.'},
o:['Inside the board: I2C (few wires) or SPI (speed).','Two devices: UART.','Many ECUs across the car: CAN.','When choosing, ask: how many devices, how far apart, how fast?']},
'7.i2c':{w:['I2C','master','slave','ACK','NACK','pull-up','open-drain'],a:[
`Imagine a teacher (MCU) and a class of students (sensors). Everyone is in the same room and hears the same voice. The teacher says “Number 53, what is the temperature?” Only number 53 answers.

**I2C** is exactly this. The teacher is called the **master** (or host), the students are called **slaves** (or clients). The number is the chip’s **address**.`,
`What we call the room is two wires:

- **SDA:** what is said (the data) goes through here.
- **SCL:** the tempo. One bit is read on every beat. The teacher always keeps the tempo.

One byte goes like this: put one bit on SDA, beat SCL once. Repeat eight times. On the ninth beat the other side says “**got it**” (ACK).`,
`There is one strange thing: I2C chips can only pull the wire **down (0)**, they cannot push it up (1). To bring it up, we connect the wire to 3.3 or 5 volts through a resistor; this resistor is called a **pull-up**.

It is like a window blind with a spring: if you pull it, it comes down; if you let go, the spring takes it up. Without the spring, the blind always stays down. Without the resistor, the line is always 0.`],
y:{4:'Let’s turn it into sentences. “Hey everyone! (Start) Number 53, (address) I will write to you. (0)” “I am here. (ACK)” “Save this: 25. (data)” “Got it. (ACK)” “OK, done. (Stop)”',10:'By connecting a pin to 0 or 1, you gave the chip a number. If you have two of the same chip, you connect one of them differently and their addresses do not get mixed up. Then we moved the address one place to the left and added “I will write (0)” or “I will read (1)” at the end.'},
o:['Two wires: SDA is data, SCL is tempo. The master keeps the tempo.','Start → address → direction → ACK → data → ACK → Stop.','The ACK is always given by **the one that receives the byte**. NACK on the last byte of a read is normal.','Without a pull-up the line is always 0; if the pull-up is too large, the line rises slowly.']},
'7.spi':{w:['SPI','master','slave'],a:[
`In I2C everyone was connected to the same wire, and saying the address took time. **SPI** chooses another way: it runs a separate **tap-on-the-shoulder wire** to each student. This is called **CS** (chip select). Whoever you tap listens, so there is no need to say an address.

It also has **separate wires** for each direction. Both sides can talk at the same time. That is why it is very fast; the price is more cable.`,
`There is something in SPI that looks strange but is asked often: **you have to send in order to read, too**.

Why? Because the tempo is beaten only while the master is talking. If the master is silent, the tempo stops and the slave cannot give its answer. So the master sends a “meaningless” byte ([[0x00]]). Its purpose is not to give information, but to keep the tempo going. This is called a **dummy byte**.`],
y:{4:'Say the order out loud: tap (CS = 0), say “read” (0x03), say where to read from in two parts, send an empty byte and get the answer, take your hand away (CS = 1). This skeleton is the same in all SPI code.'},
o:['4 wires: SCLK, MOSI, MISO, CS. A separate CS for each slave.','A slave is selected when CS is **0**.','To read, send a dummy byte.','It is fast because it actively pushes the line in both directions (push-pull).']},
'7.uart':{w:['UART','baud rate','clock'],a:[
`**UART** is the simplest conversation: two devices, two wires. The mouth of one (TX) is connected to the ear of the other (RX), so the wires are **crossed**.

But there is no tempo wire. So how does the receiver know “how long does one bit last?” The two **agree beforehand**: “9600 bits per second.” This is called the **baud rate**.`,
`When nobody is talking, the wire stays at **1**. The one that wants to start talking pulls the wire down to **0**. This fall means “get ready” (start bit). At that moment the receiver starts its stopwatch and looks at the wire in the **middle** of each bit.

If the stopwatches run at different speeds, the shift adds up, and after a few bits the receiver looks at the wrong bit. Garbage characters appear on the screen.`],
y:{2:'The parts: get ready (0), 8 bits of data, done (1). For one letter, 10 bits go over the wire. At 9600 baud, at most 960 letters go per second.'},
o:['There is no clock wire; both sides are set to the same baud rate.','Idle = 1, start = 0, 8 data, stop = 1.','If strange characters arrive, the first suspect is a **baud mismatch**.']},
'7.can':{w:['CAN','ECU','transceiver','termination','MCU'],a:[
`The engine ECU knows the speed. The display, the brake, the gearbox and the radio (to turn up the volume when the speed increases) need this information. In the past, a **separate cable** ran from the engine ECU **to each of them**. When you connect 20 ECUs to each other, that is kilometers and kilograms of cable.

The idea of **CAN**: connect all of them to **a single bus**. One talks, everyone hears, and those who are not interested ignore it.`,
`The bus is only two wires: **CANH** and **CANL**. Why two? Because the information is stored in the **difference** between the wires.

In a car, the motor, the coils and the spark plugs make electrical noise all the time. Because the two wires are twisted around each other, the noise lands on both of them in the **same** amount. When you take the difference, the noise disappears.

Two friends travel on the same train; even if the train shakes, the distance between them does not change.`],
y:{3:'Your program says “send the speed”. The **controller** turns this into a letter: it writes the ID and stamps the seal (CRC). The **transceiver** turns the letter into voltage on the cable. The **120 Ω** resistors at both ends of the bus stop the signal from hitting the wall and coming back.',9:'“Sleep” is real here: in a parked car, the ECUs switch off so that they do not drain the battery. In old CAN, when one of them sends a message, **everyone** wakes up. In partial networking, only the one whose name is called wakes up.',11:'On the left, the ECUs are grouped by **job**: the ones related to the engine are on one bus, the ones related to comfort are on another. On the right, they are grouped by **place**: the ones at the front left go to one center. The second one shortens the cables.'},
o:['CAN: two wires, everyone hears, 1 Mbit/s, 8 bytes (FD: 64).','The controller builds the frame, the transceiver turns it into voltage.','120 Ω at both ends. If one breaks off, you measure 120 instead of 60.','Partial networking wakes up only what is needed, so the battery does not run down.']},
'7.hat':{w:['dominant','recessive','arbitration','CAN FD'],a:[
`If two people talk at the same time, their words get mixed up. What happens in CAN if two ECUs start at the same time?

The secret of CAN is a rope game. If nobody pulls the rope, it stays **up** (1). If even one person pulls it, it comes **down** (0). The one who pulls down always wins.

That is why 0 is called **dominant** (the strong one) and 1 is called **recessive** (the one that gives way).`,
`Every message starts with a **number** (ID). The two ECUs start saying their numbers at the same time, bit by bit, and watch the rope while they do it.

Then a moment comes: A says “0” (pulls the rope), B says “1” (lets go). The rope is down. B looks at the rope: “I said 1 but I see 0. So **someone more important** is talking.” and goes silent. A continues without noticing anything.

Nobody’s message was corrupted, no time was lost. This is called **arbitration**.`,
{mini:'A message with ID 0x050 and a message with ID 0x300 started at the same time. Which one wins?',o:[['0x300, because it is larger','In binary, the 1s of a large number start earlier. But 0 wins the race: a small number has more 0s at the front.'],['0x050, because it is smaller','The first bits of a small number are 0. 0 is dominant.'],['Both are corrupted','If they were corrupted, CAN would not be so popular.']],a:1}],
y:{4:'Two people say the same word letter by letter. At the first different letter, one of them goes silent. In the exam, write the IDs in binary **one under the other**, find the first difference from the left, and the one with 0 there wins.',7:'The frame is like an envelope: first the ID number (priority), then how many bytes it carries, then the data, then the seal (CRC), and at the very end the “got it” box.'},
o:['0 = dominant = wins. **Small ID = high priority.**','The loser goes silent, the message is not corrupted, and the loser tries again later.','The ID describes the **message**, not the sender; the listener chooses with its filter.','CAN FD: the ID part is slow, the data part is fast.']},
'7.crc':{w:['CRC','bit','ECC'],a:[
`If a letter gets wet on the way, one character can be damaged. In CAN too, noise can flip a bit: 50 km/h becomes 250. How will the receiver know?

The sender adds a **check number** to the end of the message. The receiver does the same calculation; if the numbers do not match, it throws the message away.

The last digit of a credit card number works like this too: if you type one digit wrong, the site immediately says “invalid”.`,
`The calculation is actually the **division** you already know. Divide the message by a number that both sides know (the polynomial), and write the **remainder** at the end.

There is one difference: **XOR** is used instead of subtraction. The rule of XOR is very easy: **same gives 0, different gives 1**. No borrowing, no carrying.`],
y:{3:'Memorize the order: (1) add zeros, one fewer than the length of the polynomial, (2) put the polynomial under the first 1 from the left and XOR, (3) move to the new first 1 from the left and repeat, (4) the last bits that remain are the CRC.',5:'The same as what you did by hand. The loop walks from left to right. If the bit is 1, it puts the polynomial under it and XORs; if it is 0, it moves on.'},
o:['Add zeros → divide with XOR → write the remainder at the end.','The receiver divides; if the remainder is 0, the message is fine.','CRC **finds** the error, it does not correct it. ECC is what corrects.']},
'7.dbc':{w:['DBC','little endian','hex','byte'],a:[
`This arrived on the CAN bus: [[5A F4 01]]. What does it mean? Temperature, or speed? There is no explanation on the bus, only numbers flow.

The **DBC** file is the dictionary. It says “the first byte of message number 291 is the temperature, the next two bytes are the speed”. Without this file, the data on the bus is a meaningless pile of numbers.`,
`There is also a **scale**. The speed is 50.0 km/h, but bytes cannot hold a decimal point. The sender multiplies by 10 and sends **500**. The DBC says “multiply by 0.1”, and you get 50.0 back.

**physical value = raw number × factor + offset**

Every DBC question is three steps: find the bytes → combine them → multiply by the factor.`],
y:{1:'Let’s say the line in plain English: “The signal called VehicleSpeed starts **at bit 8**, is **16 bits** long, the small byte comes first, and it has no sign. Multiply the number you find by **0.1**.”',3:'The byte that arrives first was the small part: D0 came first but was written last → 0x07D0. Doing this the wrong way round is the most common mistake.'},
o:['In the dictionary the message ID is written in decimal: 0x123 = 291.','Little endian: the byte that comes first is written **on the right**.','raw × factor + offset.']},
'7.dma':{w:['DMA','interrupt','volatile','flag'],a:[
`You measure the motor current thousands of times per second. If the processor has to take each measurement from the ADC and put it into memory, it **carries boxes** all day and cannot do its real job (controlling the motor).

**DMA** is a carrier you hire. You tell it three things: **from where**, **to where**, **how many**. While it carries, you do your own job. When it is done, a bell rings (interrupt).`],
y:{3:'In order: explain the job to the carrier, start it, start the measurement. Do not sit idle while you wait, control the motor. When the bell rings (when the flag goes up), 100 measurements are ready.'},
o:['Three pieces of information for DMA: source, destination, count.','Meanwhile the CPU does other work.','Do not touch the data before the done flag goes up.']},
/* ---------- Ders 8 ---------- */
'8.neden':{w:['AUTOSAR','ECU','MCU','register'],a:[
`You built a brake ECU. Everywhere in your code there are lines specific to that chip: [[LATB = …]], [[ADCON0 = …]]. Then a chip crisis came and you cannot find that chip. You bought another brand.

On the new chip there is **no** such thing as [[LATB]]. You have to go through all of the code: both the logic of the brake and the reading of the button. It takes months.`,
`But the logic of the brake did not change! “If the pedal is pressed and the car is moving, brake.” This sentence has nothing to do with the chip.

The idea is this: separate the **logic** and the **part that touches the chip** from the start. When the chip changes, change only the second part.

**AUTOSAR** is the shared rule book in which car manufacturers agreed on how to make this separation.`],
y:{1:'“Proprietary” = specific to one company, one piece of hardware. The puzzle piece fits only its own box. AUTOSAR makes sure that all the pieces are made with the same shape at the edges.'},
o:['The purpose of AUTOSAR: **to separate the application from the hardware**.','The gain: portability, reuse, updatability.','“The chip changed and everything was rewritten from scratch” → cause: there is no abstraction layer.']},
'8.swc':{w:['SWC','ECU','RTE','BSW','middleware','VFB'],a:[
`If you write a large program as one piece, nobody can find their way in it. So it is divided into **parts**. Each part has only one job. AUTOSAR calls this part an **SWC** (Software Component).

The automatic braking example is made of three SWCs:

1. **Sensor SWC:** gets the information “there is a car ahead, 20 meters” from the radar.
2. **Control SWC:** makes the decision “at this speed we will crash, we need to brake”.
3. **Actuator SWC:** tells the brake to “press”.`,
`Now the question: **in which box** will these three parts run?

An **ECU** was the closed computer box inside the car. The radar is in the front bumper, the brake is next to the wheel. Maybe the Sensor SWC runs in the radar’s box and the Actuator SWC runs in the brake’s box. Maybe in the cheap model all three are in one box.

We want the code of the SWCs to stay **the same** in both cases.`,
`What makes this possible is the **mail carrier** in between. The SWC says “deliver this information to Control” and gives the letter to the mail carrier. It does not know whether the receiver is at the next desk or in another city.

The mail carrier checks: if the receiver is in the same box, it delivers by hand. If it is in another box, it sends it over the CAN bus.

The mail carrier is called the **RTE**. The team below, which provides the roads and the trucks, is the **BSW**. Together they are called **middleware** (the layer in the middle).`],
y:{1:'While the radar signal goes from one box to another, there is always a “mail carrier” in between. The SWCs are not connected to each other directly by a cable or a function.',3:'In the top picture the three parts are in one box, in the bottom picture they are in three separate boxes. Look: **the parts are the same**, only the place where they sit is different. In the bottom picture, the information between them goes over a bus such as CAN.',5:'The VFB is an imaginary table. Before any box is produced, you seat all the parts around this table and test “are they talking correctly?”',6:`Let’s explain the four steps in everyday language:

1. **Model the SWCs:** “Which parts are there, and what will they say to each other?” Draw this on the computer. There is no car yet.
2. **Test on the VFB:** let the parts talk at the imaginary table. “When the distance is 5 meters, does the brake request come?” If there is an error, you fix it for free.
3. **Distribute to the ECUs:** the real boxes are now known. **Choose a place**: “the Sensor SWC runs in the radar box, the Control SWC runs in the main computer”. This is what distributing means.
4. **RTE + BSW take over:** the real mail carrier replaces the imaginary table. Parts in the same box communicate by hand, parts in different boxes over CAN.

The code of the SWCs did not change in any step.`},
o:['**SWC** = a software part with one job. **ECU** = the box where the parts run.','SWCs talk only to the **RTE**, they do not know where their neighbor is.','**VFB** = the imaginary bus used while there are no boxes yet. In reality, **RTE + BSW** takes its place.','Moving = a change of settings (configuration), not of code.']},
'8.katman':{w:['ASW','RTE','BSW','MCAL','ECU Abstraction'],a:[
`The answer to “How many degrees is the engine water?” goes from bottom to top. Each floor adds something:

1. **MCAL:** “I read 696 on ADC channel 5.” It knows the chip, but it does not know what it measured.
2. **ECU Abstraction:** “Channel 5 is the water temperature; 696 means 85 °C.” It knows the board.
3. **RTE:** “The water temperature is 85.” It carries the information up.
4. **ASW:** “85 is too much, turn on the fan.” It decides. It does not know what a chip, a channel or a volt is.`,
`When something changes, who is affected?

- The **chip** changed → only MCAL.
- The sensor was connected **to another pin** → only ECU Abstraction.
- Someone said “turn it on at 90 degrees” → only ASW.

Each floor has only one concern. This is how you solve the exam question “which layer changes?”`],
y:{2:'Memorize the **job** of the box, not its name. Decisions at the top, the door in the middle (RTE), the services below it (Services), then “which pin?” (ECU Abstraction), and the chip’s buttons at the very bottom (MCAL). The tall box on the side (CDD) skips the floors for special jobs that are urgent.',6:'ASW and BSW are produced by separate teams with separate tools. Because they speak the same language (the RTE interface), they fit together in the end.'},
o:['ASW decides, RTE carries, ECU-AL knows the board, MCAL knows the chip.','Layer from the name: [[Adc_]], [[Dio_]] → MCAL; sensor name → ECU-AL; [[Rte_]] → a call made by an SWC.','CDD: for special and very fast jobs, written by hand.']},
'8.ornek':{w:['SWC','RTE','runnable','MCAL'],a:[
`A job that can be done in one line: “turn on the LED when the button is pressed.” Why do we split it into files?

Because this is an **exercise**. You will apply the same structure to brake software. In a small example it is easy to see who talks to whom:

- **Button_Reader SWC:** reads the button, leaves the result in the RTE.
- **LED_Control SWC:** reads from the RTE, requests “turn on the LED”.
- **UART_Logger SWC:** reads from the RTE, writes to the computer.`,
`SWCs talk in two ways:

- **Sender-Receiver:** putting a note on a board. “The button is pressed.” Whoever wants to can read it. What is carried is **information**.
- **Client-Server:** asking someone to do a job. “Can you turn on the LED?” What is requested is a **service**.

Are you saying a noun (speed, state) or a verb (turn on, send)? If it is a noun, it is the first one; if it is a verb, it is the second one.

There will be no code questions from this lesson; look at the code below only to see “who says what to whom?”`],
y:{2:'Nowhere in the code is there “pin 8” or [[LATB]]. LED_Control only says “turn on”. If the LED is connected to another pin tomorrow, this file is not touched.',6:'A counter goes up every millisecond. If it divides by 10, do the button jobs; if it divides by 100, do the writing job. Like a bus timetable.'},
o:['Read/Write = Sender-Receiver (information). Call = Client-Server (service).','If you see a pin, a register or [[Dio_]] inside an SWC, it is an **architecture error**.','SchM: organizes which job runs when.']},
/* ---------- Ders 9 ---------- */
'9.rtos':{w:['RTOS','task','scheduler','priority','tick','Blocked'],a:[
`You have one processor but many jobs to do: control the motor every 1 ms, refresh the screen every 100 ms, answer when a message arrives.

If you write all of them in one loop, the motor waits and shakes when refreshing the screen takes long. The urgent job waits in line behind the unimportant job.`,
`An **RTOS** organizes this. You write each job as a separate **task** and give it an **importance number** (priority).

The **scheduler** inside the RTOS keeps asking: “Which one is the most important among the ready ones?” It runs that one. If a more important one becomes ready, it **interrupts** the present one halfway and later lets it continue from where it stopped.`,
`So when do the unimportant jobs run? While the important tasks are **sleeping**.

The motor task runs for 0.2 ms and says “wake me up 1 ms later” ([[vTaskDelay]]). Meanwhile the processor is free and the screen task runs.

An important task that forgets to sleep never gives up the processor; the others **starve**.`],
y:{4:'Importance increases from bottom to top. When a higher line starts, the one below is interrupted halfway; when the higher one ends, it continues. At the very bottom, Idle runs when there is nobody else.',6:'Waiting with an empty loop locks the processor. [[vTaskDelay]] says “wake me up after this much time” and gives the turn to someone else.'},
o:['Real-time = not fast, but **on time**.','In FreeRTOS, the **larger number** has priority (the opposite of CAN).','[[vTaskDelay]] puts the task to sleep; an empty loop starves the others.','Using an RTOS does not guarantee the deadline.']},
'9.mutex':{w:['mutex','race condition','task','volatile'],a:[
`There are 100 lira in a shared account. You and your sibling each deposit 10 lira at the same time.

1. You look at the balance: 100
2. Your sibling looks too: 100
3. You write 110
4. Your sibling also writes 110

It should have been 120. 10 lira **disappeared**. Nobody made a mistake, only the timing was bad. This is called a **race condition**.`,
`[[sharedCounter++]] looks like one line, but the processor does three jobs: **read, add 1, write back**. The scheduler can switch to the other task right in the middle. That task then reads the old value too.

The solution: put a **door with a single key** in front of the account. Whoever has the key does the operation and gives the key back when done. The name of the key is **mutex**.

- [[xSemaphoreTake]] = take the key (wait if it is not there)
- [[xSemaphoreGive]] = give the key back`],
y:{3:'The flow in the code: include the libraries → **create** the key → start the tasks → inside the task **take, touch, give, sleep**. Notice that it gives the key back before it sleeps.',7:'Six pieces of information: which function, what is its name, how much memory, what do we give it, how important is it, do you need its remote control? Know the order; it comes up in fill-in-the-blank questions.',8:'We made two cooks work from the same recipe card, and told one “200 ms” and the other “1000 ms”. Because we gave the information as an address, inside we first said “this is the address of a TickType_t”, and then looked at that address.'},
o:['**Every** task that touches the shared data must use the same mutex.','Take → short job → Give → then sleep.','If you forget Give, everyone waits forever.','volatile does not replace a mutex.']},
'9.suspend':{w:['task','Blocked','parameter'],a:[
`The motor overheated. You want to stop the motor task **from outside**, and let it continue when the motor cools down.

For this you need the **remote control** of that task. In FreeRTOS the remote control is called **TaskHandle_t**. When you create the task, you say “put its remote control into this variable”. Then:

- [[vTaskSuspend(remote)]] = freeze
- [[vTaskResume(remote)]] = continue`],
y:{1:'The manager task waits 3 seconds, freezes Task1, waits 2 seconds, and unfreezes it. Its priority is higher, otherwise it might not get its turn.'},
o:['Handle = the remote control of the task; you get it with [[&handle]].','**Blocked** comes back by itself, **Suspended** only with Resume.','Do not freeze a task that holds a mutex, everyone gets stuck.']},
'9.sem':{w:['semaphore','mutex','queue','task'],a:[
`In the kitchen, when the cook finishes the food, the cook **rings the bell**, and the waiter hears it and comes. The waiter does not have to check the kitchen every minute and can sit and relax until the bell rings.

A **semaphore** is this bell. One task rings it ([[Give]]), another task waits for it ([[Take]]). Because the waiting task is asleep, it uses no processor time.`,
`The difference from a mutex in one question: **are you protecting, or are you notifying?**

- If you are protecting (shared data, shared UART) → **mutex**. The one who takes it gives it back.
- If you are notifying (“data arrived!”) → **semaphore**. One gives, the other takes.
- If the notification must also carry a **value** → **queue**.`],
y:{2:'Task1 rings the bell every second. Task2 waits for the bell, toggles the LED when it hears it, and goes back to waiting. There is no vTaskDelay in Task2, because it is already asleep while it waits for the bell.'},
o:['Semaphore = bell. Give is in one task, Take is in another task.','A binary semaphore is created **empty**, a mutex is created **full**.','Protect → mutex, notify → semaphore, value → queue.']},
'9.queue':{w:['queue','timeout','task','safe state'],a:[
`One task measures the speed, another task writes it to the display. If you put the speed in a shared variable, you get the “touching at the same time” problem again.

A **queue** is a conveyor belt. The sender puts the data on it, the receiver takes it in order. First in, first out. Because the data is copied, nobody can corrupt what someone else is holding.`,
`Now the question the professor likes. The receiver says “wait **forever** until data comes” ([[portMAX_DELAY]]). One day the task that measures the speed crashes.

What does the receiver do? It waits. And waits. The display still shows **90 km/h**. The car has stopped, but the person driving does not know. And nobody says “it is broken”.

The fix: put a **time limit** on the waiting. If nothing comes in 200 ms, say “something is wrong”, switch to a safe value, and raise a flag.`],
y:{2:'A queue does not know what the data is, it only wants to know **where** it is ([[&value]]) and **how many bytes** it is ([[sizeof]]).',5:'Do not memorize the seven requirements, build them with a story: the belt length is fixed (1), do not wait forever (2), notice if you could not put it on (3), notice if it did not come (4), do not believe a silly value (5), fall back to a safe value (6), report it (7).',6:'It asks two questions: **Did it arrive?** If it did, **is it reasonable?** If both answers are yes, use it; if not, write 0 and raise the flag.'},
o:['A queue copies the data and keeps the order.','[[portMAX_DELAY]] is dangerous in safety code.','Safe receiver: time limit → did it arrive → is it reasonable → backup value + flag.','The safety engineer decides what the backup value will be.']}
});
