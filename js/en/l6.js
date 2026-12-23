/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:6,w:'w6',title:'How the chip touches the world',sub:'Functions, GPIO, ADC, timer, interrupt and watchdog. Most of the code in the final comes from here.',sec:[
{id:'fonksiyon',t:'Functions, a closer look',h:'What happens if a function calls itself? Or if it gets an array in its hands?',r:'L6 p.2–32',b:[
{img:'6-6',cap:'The structure of a function',x:'### Reminder\n\n**Header:** return type, name, parameters. **Body:** definitions, statements, [[return]].\n\nA function that returns nothing is [[void]]. If it takes no parameters, you also write [[(void)]].\n\nWhen the [[return]] line is reached, the function **ends immediately**; the lines below it do not run.'},
{sol:'Why do we write a prototype?',say:'The compiler reads the file from top to bottom.',code:`⟦int maximum(int x, int y);⟧     // prototype

int main(void) {
  int m = ⟦maximum(3, 8)⟧;       // 8
}

int maximum(int x, int y) {
  return ⟦(x >= y) ? x : y⟧;
}`,n:['The news that “a function like this will come below”. If you do not write it, the compiler does not know the call in main. There is a **semicolon** at the end.','The function is not written yet, but its type is known, so there is no problem.','x if x is greater or equal, otherwise y.']},
{fix:'On slide 17 the semicolon at the end of the prototype line was forgotten. On slide 5, 7² is printed as “72”; the result, 80 (= 2·7² − 3·7 + 3), is correct.'},
{w:'mem',opt:{title:'Recursion: factorial(4)',tip:'Each time the function calls itself, a new floor is added to the stack.',code:`long factorial(int n) {
  if (n <= 1)
    return 1;
  else
    return n * factorial(n - 1);
}`,cells:[['f(1)','top of stack'],['f(2)',''],['f(3)',''],['f(4)','first call']],s:[{l:1,v:['','','','n = 4'],h:[3],t:'factorial(4) was called.'},{l:5,v:['','','n = 3','4 × ?'],h:[2],t:'4 × factorial(3) is needed. f(4) **is waiting**, f(3) was opened.'},{l:5,v:['','n = 2','3 × ?','4 × ?'],h:[1],t:'Same thing: f(3) is waiting too.'},{l:5,v:['n = 1','2 × ?','3 × ?','4 × ?'],h:[0],t:'f(1) was opened. Four floors of the stack are full.'},{l:3,v:['1','2 × ?','3 × ?','4 × ?'],h:[0],t:'n ≤ 1: the **stop condition**. It returns 1.'},{l:5,v:['–','2','3 × ?','4 × ?'],h:[1],t:'2 × 1 = 2.'},{l:5,v:['–','–','6','4 × ?'],h:[2],t:'3 × 2 = 6.'},{l:5,v:['–','–','–','24'],h:[3],t:'4 × 6 = **24**. All floors are closed.'}]}},
{key:'Recursion without a stop condition overflows the stack',why:'Every call uses space on the stack. RAM is small in an embedded system; this is why recursion is avoided in safety software.',ex:'“What happens if the if line is deleted?” Endless calls, **stack overflow**, a crash or a reset.'},
{sol:'Limit a sensor array: limitSensorValues',code:`void limitSensorValues(⟦uint16_t *⟧values, uint8_t length) {
  for (uint8_t i = 0; i < ⟦length⟧; i++) {
    if (values[i] ⟦> 1000⟧) values[i] = 1000;
  }
}

uint16_t s[5] = {950, 1020, 800, 1100, 1000};
limitSensorValues(s, ⟦sizeof(s) / sizeof(s[0])⟧);
// 950 1000 800 1000 1000`,n:['The address of the array arrives, so the function changes **the original array**. No return is needed.','A pointer does not know the length, so we give it separately.','Pull a value that is over the limit back to the limit. This is called **saturation**; you will see it again in PID.','Total bytes / bytes of one element = 10 / 2 = **5** elements. It gives the right result only where the array is defined; not inside the function.']},
{mini:'[[int x = 10;]] is defined inside a function, and there is also [[int x = 5;]] outside. What is x inside the function?',o:[['10','The definition inside **shadows** the one outside. The x outside stays unchanged.'],['5','The nearest definition wins.'],['Compile error','The same name is allowed in different scopes.']],a:0}
]},
{id:'gpio',t:'GPIO: making a pin obey you',h:'You press the button, the code does not see it. A single register is to blame.',r:'L6 p.33–40',b:[
{hot:'6-34',cap:'dsPIC board',pts:[[59,50,'16-bit dsPIC33','The brain of the board. The code you write runs here.'],[52,35,'Pins','The chip’s only contact with the outside. **You** set the job of each one.'],[62,15,'ANA, PWM, DIGI','The board brings an analog input, a PWM output and a digital input to these three pins.'],[33,72,'CAN side','The CANH and CANL lines go to this small chip: it must be the transceiver that turns the MCU’s 0/1 into two wires (Lesson 7).'],[89,50,'Programming and SPI','MCLR, PGEC, PGED are for loading the code; CLK, MISO, MOSI are SPI.']]},
`**GPIO** = General Purpose Input/Output. Even in a small chip like the PIC10F320, one pin can have many jobs: digital input, digital output, analog input, PWM, interrupt. The registers decide which one it is.`,
{tbl:[['Register','Question','0','1'],['[[TRIS]]','Direction?','Output (0 = O)','Input (1 = I)'],['[[ANSEL]]','Is it analog?','Digital','Analog (**its state after reset!**)'],['[[LAT]]','What should I write to the output?','0 V','VDD'],['[[PORT]]','What is on the pin right now?','Low','High'],['[[WPU]]','Weak pull-up from inside?','Off','Light']]},
{w:'gpio'},
{sol:'Button on RA0, LED on RA1',code:`ANSELAbits.ANSA0 = ⟦0⟧;      // RA0 digital
TRISAbits.TRISA0 = ⟦1⟧;      // RA0 input
TRISAbits.TRISA1 = ⟦0⟧;      // RA1 output

while (1) {
  ⟦LATAbits.LATA1⟧ = ⟦PORTAbits.RA0⟧;
}`,n:['After a reset the pin is analog and the digital input is off. If you do not turn analog off, you always read 0.','1 = Input.','0 = Output.','**LAT when you write.** It writes to the output latch.','**PORT when you read.** It gives the real level on the pin.']},
{img:'6-37',cap:'The inside of a pin',x:'### Why two separate registers?\n\nTRIS turns the **tri-state buffer** on and off. When it is off, the pin is **high-Z**: the chip pulls the pin neither up nor down, it listens to the outside.\n\nLAT holds the last value you wrote. PORT looks at the pin itself. If the level rises late because of a large capacitance on the pin, a read-modify-write on PORT can write a wrong value; this is why LAT is safe.'},
{key:'A floating input is read randomly',why:'When the button is open, nothing is connected to the pin; noise moves it between 0 and 1. A **pull-up** fixes it to 1, a **pull-down** to 0. With the weak pull-up inside the chip you do not need an external resistor.',ex:'“The button is connected and TRIS is correct, but PORTA always reads 0.” → ANSEL was not cleared. “It changes randomly.” → there is no pull-up.'},
{sort:'Which register do you touch?',b:['TRIS','ANSEL','LAT','PORT'],i:[['Turn on the LED',2],['Read the button',3],['Make the pin an output',0],['Make the pin digital',1],['Turn the pin into an ADC input for a sensor',1]]}
]},
{id:'adc',t:'ADC: turning a voltage into a number',h:'The pedal gives 2.5 V. Which number do you see in the code?',r:'L6 p.41–45',b:[
{ana:'Think of a ruler. You divide the range from 0 to 5 V into equal lines. An 8-bit ADC has **256** lines; the ADC tells you the number of the nearest line below.'},
{w:'adc'},
{img:'6-42',cap:'ADC block diagram',x:'### What happens inside?\n\n1. The **mux** selects which channel is read (AN0, AN1, AN2).\n2. **Sample & hold** freezes the voltage in a small capacitor.\n3. **Successive approximation:** it starts from the biggest bit and asks “is it more than half?”. 8 questions for 8 bits.\n4. The result is written to **ADRES**.'},
{sol:'Read the ADC',code:`uint8_t ADC_Read(void) {
  ADCONbits.GO_nDONE = ⟦1⟧;
  while (⟦ADCONbits.GO_nDONE⟧);
  return ⟦ADRES⟧;
}
float volt = ADC_Read() * ⟦5.0f / 255⟧;`,n:['“Start.” The same bit both starts the conversion and shows its status. (Before this, ADON = 1 and the channel must be selected.)','When the conversion is finished, the **hardware** makes this 0. Wait until then.','The result is ready here.','From the code back to volts. If you wrote 5/255, the integer division would give 0.']},
{mini:'An 8-bit ADC with a 5 V reference gave the result FEh. What is the voltage, approximately?',o:[['4.98 V','FEh = 254. 254 × 5/255 ≈ 4.98 V.'],['2.5 V','2.5 V would be about 80h.'],['0.06 V','This is for 03h: 3 × 5/255.']],a:0},
{key:'Oversampling: measure the same thing many times and take the average',why:'Noise is random, so it gets smaller when you average. **For every extra bit you need 4 times as many samples**: 4 samples +1 bit, 16 samples +2 bits. Condition: the signal must have at least one step of noise, and it must not change much during this time.',ex:'Slide 45 has this as a discussion question: “Oversampling and resolution improvement?” To go from 10 bits to 12 bits, 4² = **16** samples.'},
{more:'The electrical model of the ADC',b:[{img:'6-43',cap:'ADRES and the input model'},'The sample capacitor needs time to fill. If the resistance of the sensor is high, the measurement is taken before the capacitor is completely full, and the value comes out **low**. Fix: a longer sampling time, or a buffer (op-amp) in between.']}
]},
{id:'timer',t:'Timer: the chip’s wristwatch',h:'We will switch an LED every 96 ms. How many overflows must we wait for?',r:'L6 p.46–57',b:[
{big:'A timer is a counter that counts **independently** of the CPU. While you do other work, it keeps counting.'},
{flow:[['Clock','The clock of the processor, for example 16 MHz.'],['Prescaler','Divides the clock by 1, 8, 64, 256 or 1024. The counter slows down and you can measure a longer time.'],['TCNT','The counter itself. It increases by 1 at every tick. If it has 8 bits, it goes back to 0 after 255.'],['TOV','Overflow flag: “I went back to the start”.'],['OCF','Compare flag: “TCNT reached the number in OCR”.']]},
{w:'timer'},
{sol:'The 96 ms calculation',say:'16 MHz, prescaler 1024, 8-bit timer.',txt:'Tick time = 1024 / 16 MHz = ⟦64 µs⟧\n\nOne overflow = 64 µs × 256 = ⟦16.4 ms⟧\n\nNumber of overflows = 96 / 16 ≈ ⟦6⟧',n:['The prescaler lowers the clock to 15 625 Hz. 1 / 15 625 = 64 µs.','From 0 to 255 and back to 0 there are 256 steps. The slide calculates with 255 and rounds to 16 ms.','6 × 16.4 = **98 ms**. If you want exactly 96 ms, you start the counter **from 6** instead of 0: 250 × 64 µs = 16.000 ms.']},
{sol:'Toggle the LED with a timer (slide 56)',code:`uint8_t count = 0;
TCNT0 = 0;
TCCR0 = ⟦(1<<CS02) | (1<<CS00)⟧;

while (1) {
  while (⟦(TIFR & 0x01) == 0⟧);
  TCNT0 = 0;
  TIFR = ⟦0x01⟧;
  count++;
  if (⟦count >= 6⟧) {
    PORTD ⟦^=⟧ (1 << LED);
    count = 0;
  }
}`,n:['From the table: CS02 CS01 CS00 = 1 0 1 → clk/1024. This write **starts** the timer.','Wait as long as the TOV0 bit is 0. When the timer overflows, it leaves the loop.','Clear the flag. On AVR a flag is cleared **by writing 1**; see the note below.','6 overflows ≈ 98 ms.','XOR: if it is on, turn it off; if it is off, turn it on.']},
{fix:'Slides 54–56: (1) They write [[TIFR = 0x00]]; the ATmega really clears the flag when you write **1**. If you write 0, the flag stays and the counter runs to 6 immediately. (2) The steps say “the OCR register starts the timer”, but in the code it is TCCR0 that starts it. (3) The LED is called “RA0”, but the code uses PORTD. If the exam gives it like on the slide, explain the logic and add this note too.'},
{img:'6-50',cap:'The OCR threshold sets the width of the PWM',x:'### PWM from a timer\n\nWhen the counter starts, the pin is **1**. When TCNT = OCR, the pin is **0**. When it overflows, it is 1 again.\n\nOCR = 127 → **50% duty**. When the duty changes, the average voltage and the torque of the motor change; we will use this in Lesson 11.'},
{key:'Four benefits of a timer',why:'1) It produces PWM without loading main. 2) It measures the time between two events. 3) It schedules tasks (scheduler, RTOS tick). 4) It produces interrupts.',ex:'The list on slide 57. The word-for-word answer to the question “What is the advantage of using a timer?”.'}
]},
{id:'pwm',t:'Why does PWM with delay break?',h:'You added the ADC line and the sound of the motor changed.',r:'L6 p.58–62',b:[
{imgs:[['6-59','Wrong: the ADC time is added to the period'],['6-60','Right: the timer produces the PWM']]},
{sol:'Why did it break?',txt:'Period without the ADC: x + x = ⟦2x⟧\n\nWith the ADC added: ⟦2x + y⟧\n\nFix: let the ⟦timer⟧ produce the PWM, and let main only read the ADC.',n:['x ms while it is 1, x ms while it is 0.','All lines run one after another. The time of the ADC (y) is added to the period too; the frequency drops and the duty shifts.','The timer is hardware, so the PWM is not disturbed whatever main does. Even better: trigger the ADC with an interrupt.']},
{fix:'On slides 58–59 there is no semicolon at the end of the line [[GPIO_x = 1]].'},
{key:'A software delay stops everything',why:'delay_ms keeps the CPU busy for nothing. During this time the button, the CAN message and feeding the watchdog all wait.',ex:'“After a function was added, the PWM frequency changed. Why, and what is the fix?” It is exactly this question.'},
`### Periodic timer and error counter

The timer gives a nudge every 100 ms: “check it”. To avoid stopping the motor because of one noisy measurement, the errors are **counted**.`,
{img:'6-62',cap:'Error counter flowchart',x:'Was the current or temperature limit exceeded?\n\n- Yes → the counter increases\n- If the counter **goes above 5** → PWM turns off, the motor stops\n\nThis is called **debouncing**: it prevents stopping for nothing because of noise. The price is a delay of 6 × 100 ms when the error is real. This time must be shorter than the FTTI (Lesson 14).'},
{sol:'Write the error counter',code:`uint8_t errorCounter = 0;

void Task_100ms(void) {
  if (⟦readTemperature() > T_MAX⟧) {
    ⟦errorCounter++;⟧
  } else {
    ⟦errorCounter = 0;⟧
  }
  if (⟦errorCounter > 5⟧) {
    ⟦PWM_Off();⟧
  }
}`,n:['Checked every 100 ms.','One more bad measurement.','If a good measurement came in between, it was noise, so count from the start again. This step is **missing** in the diagram on the slide; if you do not add it, noise that comes now and then adds up over months and stops the motor.','Threshold: at the sixth bad measurement.','**Safe state:** do not produce torque.']},
{fix:'On slide 62 the box says “overtemperature” and the text says “overcurrent”; the logic is the same for both.'}
]},
{id:'isr',t:'Interrupt: the doorbell',h:'Look at the door every minute, or install a bell?',r:'L6 p.63–78',b:[
{ana:'**Polling:** looking at the door all the time to see if a guest has come. **Interrupt:** installing a bell. You read your book; the bell rings, you put in the bookmark, open the door, and continue from the line where you stopped.'},
{w:'isr'},
{flow:[['Event','Button, timer overflow, a byte arriving at the UART…'],['Flag = 1','The hardware says “it happened”. For example [[INTF = 1]].'],['Context save','The registers of that moment are saved (the bookmark).'],['ISR','The short function you wrote runs.'],['Restore','The registers are loaded back, main continues from where it stopped.']]},
{tbl:[['Type','What triggers it?','Example'],['Hardware interrupt','External hardware, pin level','Button, CAN message'],['Software interrupt','The program itself, with a special instruction','Fuel routine when the engine speed suddenly rises'],['Exception','Internal hardware finds an error','Segmentation fault; the way out is a watchdog reset']]},
{sol:'LED with a button interrupt (PIC16, slides 76–78)',code:`void ⟦__interrupt()⟧ ISR(⟦void⟧) {
  if (⟦INTCONbits.INTF⟧) {
    ⟦INTCONbits.INTF = 0;⟧
    LED2 = ⟦~LED2⟧;
  }
}

int main(void) {
  ANSEL = 0x00;                  // pins digital
  TRISCbits.TRISC7 = 0;          // LED2 output
  OPTION_REGbits.INTEDG = ⟦1⟧;
  INTCONbits.INTE = ⟦1⟧;
  INTCONbits.GIE  = ⟦1⟧;
  while (1) { /* LED1 blinks */ }
}`,n:['Tells the compiler “this function is an interrupt handler”. Old way to write it: [[void interrupt isr()]].','An ISR **takes no parameters and returns no value**. You do not call it, the hardware does; who would give the parameters, and who would take the result?','This chip has only one ISR. Who rang the bell? You check the flags one by one.','**Clear the flag.** Otherwise the ISR is entered again as soon as it ends, and main can never move forward.','Invert it.','1 = rising edge, 0 = falling edge.','The permission of this source only.','**The main switch.** If it is off, no interrupt works. It is written last, so that no interrupt comes before the settings are finished.']},
{key:'Permission has two layers',why:'The main switch of the house (**GIE**) and the switch of the room (**INTE, TMR0IE…**) must both be on. For peripherals such as timer, ADC and UART you also need **PEIE**. The INT pin does not count as a peripheral, it does not need PEIE.',ex:'“The button is pressed, INTF becomes 1, but the ISR does not run.” → INTE or GIE was not enabled.'},
{key:'An ISR must be short',why:'While the ISR runs, main and the interrupts with the same or lower priority wait. No delay, printf or long loops inside it. Do this: clear the flag, grab the data, raise a **volatile** flag. Let main or a task do the rest.',ex:'“[[__delay_ms(500)]] was written inside the ISR, and UART bytes get lost. Why?”'},
{img:'6-68',cap:'One vector and two vectors',x:'### Vector: the address sign of the ISR\n\nWhen an interrupt comes, the processor jumps to **a fixed address** in memory; there is a jump there that goes to the ISR.\n\n- One vector (PIC16): all sources come to the same ISR, and inside it you tell them apart with the flags.\n- Two vectors (PIC18): **high** and **low** priority.\n- Big chips: a separate vector for each source. On AURIX, RH850 and MPC56xx even the first instructions of the ISR can be placed inside the vector; the delay gets shorter, which matters for things like an inverter fault.'},
{sol:'Two ISRs with priority (PIC18)',code:`⟦volatile⟧ uint16_t timer_counter = 0;
volatile uint8_t  received_byte = 0;

void __interrupt(⟦high_priority⟧) HighISR(void) {
  if (INTCONbits.TMR0IF) {
    INTCONbits.TMR0IF = 0;
    timer_counter++;
  }
}
void __interrupt(⟦low_priority⟧) LowISR(void) {
  if (PIR1bits.RCIF) {
    received_byte = ⟦RCREG⟧;
  }
}`,n:['The ISR writes, main reads. (The rule from Lesson 4.)','Time critical: timer overflow.','No hurry: UART byte.','Reading the byte **clears RCIF automatically**; that is why there is no separate line to clear it.']},
{fix:'On slide 70 the box next to the UART settings says “Timer1 Settings”; those lines are UART settings.'},
{sort:'Does it belong inside an ISR?',b:['Yes','No'],i:[['Clearing the flag',0],['[[delay_ms(200)]]',1],['Copying the received byte into a variable',0],['Calculating the CRC of the whole array',1],['[[data_ready = 1;]]',0],['Printing a long text to the UART',1]]}
]},
{id:'wdt',t:'Watchdog: the guard that wakes up the system',h:'If the program freezes, who will press the reset button?',r:'L6 p.79–91',b:[
{ana:'A night guard blows a whistle every hour. If the whistle does not come, the control center says “something happened to him” and sends help. The **MCU** is the guard, the whistle is **clrwdt()**, the control center is the **watchdog**, the help is the **reset**.'},
{img:'6-81',cap:'Internal and external watchdog',x:'- **Internal:** inside the MCU. Cheap, but it can be affected by a fault of the same chip.\n- **External:** a separate chip, for example an **SBC** (System Basis Chip). It has its own clock and supply, so it is **safer**.'},
{sol:'Feed the watchdog',code:`#pragma config WDTE = ⟦ON⟧

void main(void) {
  init();
  while (1) {
    read_sensors();
    control_motor();
    ⟦CLRWDT();⟧
  }
}`,n:['Configuration bit: watchdog on.','The counter is reset. At the **end** of the loop, after all the work is done. If one job gets stuck, this line is not reached and a reset happens.']},
{fix:'The example on slide 82 has [[__delay_ms(1000)]] in the loop, but the comment shows a time-out of 72 ms (0b00000010). With that setting the watchdog **causes a reset in every round**. The time-out must be longer than the longest time of the loop.'},
{sort:'Why does a program get stuck? (slide 83)',b:['Gets stuck','Does not get stuck'],i:[['[[while(1);]] in the wrong place',0],['Waiting for a sensor answer that will never come',0],['Two tasks waiting for each other (deadlock)',0],['[[for (i = 0; i < 10; i++)]]',1],['Writing to a NULL pointer',0],['A wait with a time-out',1]]},
{key:'Where do you write clrwdt?',why:'**Not inside an ISR.** Even if main freezes, the timer ISR keeps running and feeds the watchdog: the error is hidden. Not inside a condition either: on slide 83 it is inside [[if (data_ready)]], and if no data comes, a healthy program gets a reset for nothing.',ex:'“The program froze but the watchdog did not cause a reset. Why?” → the feeding was in a timer ISR.'},
{w:'wdtmode'},
{imgs:[['6-88','Time-out: reset if no signal comes'],['6-89','The blind spot of time-out: double signal'],['6-90','Window: exactly one signal, in the right time range'],['6-91','Functional: the right data is needed too']]},
{tbl:[['Mode','What does it expect?','What does it miss?'],['Time-out','**At least one** signal before the time runs out','Feeding that is too fast'],['Window','**Exactly one** signal in the time range; preferred in automotive','A program with the right timing but wrong content'],['Functional','**Correct data** known in advance, on time','The strictest mode; high safety']]},
{hot:'6-86',cap:'SBC and MCU on an ECU board',pts:[[43,59,'Microcontroller','The control software is here. It tells the SBC “I am alive” over SPI or through the WDI pin.'],[47,42,'System Basis Chip','It supplies the MCU, the sensors and CAN, **and** it is the external watchdog. Example: Infineon TLF35584. If it sees a problem, it resets the MCU over the RSTB line.'],[11,47,'Vehicle connector','Where the ECU connects to the wiring of the vehicle.']]},
{mini:'The MCU is stuck in a loop and runs CLRWDT all the time. Which mode catches it?',o:[['Time-out','It is happy as long as a signal comes; the blind spot on slide 89.'],['Window','More than one signal in the time range → reset.'],['None of them','Window and functional catch it.']],a:1}
]}
]});
