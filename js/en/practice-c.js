/* otomatik uretildi: tools/build.py */
/* Ders 4, 5, 6 antrenmanı. k: kolay, o: orta, z: zor */
EE.practice(4,{k:[
['What is the biggest number [[uint8_t]] can hold?',['127','255','256','65535'],1,'8 bits, 2⁸ = 256 different values: from 0 to 255.','L4 p.10–12'],
['What is [[7 % 3]]?',['2','2.33','1','0'],2,'% gives the remainder: 7 = 2·3 + **1**.','L4 p.15'],
['[[if (x = 5)]] and [[if (x == 5)]] are the same thing.',false,'A single [[=]] is an assignment: x becomes 5 and the condition **always counts as true**.','L4 p.27'],
['What is [[1 << 3]]?',['3','4','8','13'],2,'Shift 1 to the left three times: 1 → 2 → 4 → 8.','L4 p.17'],
['Which one **always** runs at least once?',['while','do-while','for','if'],1,'do-while checks the condition **at the end**.','L4 p.38'],
['Which stage of the build handles the line [[#include <xc.h>]]?',['Preprocessor','Compiler','Assembler','Linker'],0,'Every line that starts with # belongs to the preprocessor.','L4 p.2–5'],
['[[&&]] and [[&]] do the same job.',false,'[[&&]] is a true/false question, [[&]] works on the bits one by one.','L4 p.17, 27'],
{t:'match',q:'Match each word with its job.',p:[['[[volatile]]','Read from memory every time'],['[[static]] (inside a function)','Keep its value between calls'],['[[const]]','Cannot be changed'],['[[extern]]','Defined in another file']],ref:'L4 p.21–26'}
],o:[
['What is x after [[uint8_t x = 250; x += 10;]]?',['260','255','4','0'],2,'260 − 256 = 4. When it overflows, it starts from the beginning.','L4 p.10–12'],
['What is [[7 / 2]] in C? (both are int)',['3.5','3','4','Error'],1,'In integer division the fraction is **thrown away**. For 3.5 write [[7.0f / 2]].','L4 p.15'],
{t:'fill',q:'Work on bit 3 of PORTB. The other bits must not change.',code:`PORTB ⟦|=⟧ (1 << 3);      // set to 1
PORTB ⟦&=⟧ ⟦~⟧(1 << 3);     // set to 0
PORTB ⟦^=⟧ (1 << 3);      // flip`,bw:['OR: a bit ORed with 1 always becomes 1, bits ORed with 0 stay the same.','AND: a bit ANDed with 0 always becomes 0.','Inverts the mask: 0000 1000 → 1111 0111. This way only bit 3 becomes 0.','XOR 1 flips, XOR 0 changes nothing.'],ref:'L4 p.30–33'},
['With [[uint8_t r = 0b10110100;]], what is [[(r >> 4) & 1]]?',['0','1','4','11'],1,'After shifting by 4, 0b1011 is left, and its last bit is 1.','L4 p.17'],
{t:'bug',q:'It should add up 100 samples. Find the line with the error.',code:`uint16_t sum(uint8_t c[100]) {
  uint16_t s = 0;
  for (int k = 0; k <= 100; k++) {
    s += c[k];
  }
  return s;
}`,bad:{3:'With [[k <= 100]], c[100] is read too. The last element is c[**99**]. It must be [[k < 100]].'},hints:['What is the last index of an array with 100 elements?'],ref:'L4 p.41'},
['What if [[break]] is forgotten at the end of a [[case]] in a switch?',['There is a compile error','The next case runs too','The switch starts again from the beginning','default runs'],1,'**Fall-through:** it falls to the next line. This is also missing in the example on page 34 of the slides.','L4 p.34'],
['What does this function return on its third call?\n\n[[int f(void) { static int n = 0; return ++n; }]]',['0','1','3','Undefined'],2,'A static variable is set to 0 once and then keeps living.','L4 p.21'],
['There is a function [[void add_one(int a) { a = a + 1; }]]. What is x after [[int x = 5; add_one(x);]]?',['5','6','0','1'],0,'The **copy** changed, not x. To change x, you must give its address.','L4 p.43–47'],
['Which one checks that n is **between** 1 and 5?',['[[(n > 1) || (n < 5)]]','[[(n > 1) && (n < 5)]]','[[1 < n < 5]]','[[n == 1 & 5]]'],1,'With [[||]] every number passes. [[1 < n < 5]] first produces 0/1, then compares it with 5: always true.','L4 p.29'],
{t:'order',q:'Put the path from source code to chip in order.',s:['Preprocessor: #include and #define are expanded','Compiler: C is translated into assembly','Assembler: the object file is created','Linker: the pieces are joined, addresses are assigned','The programmer tool writes the HEX to flash'],ref:'L4 p.2–5'}
],z:[
{t:'write',q:'A tire pressure sensor sometimes does not answer. [[int read_sensor(void)]] returns −1 if there is an error. Try **at most 3 times**; return the successful value, and if none works, return −1.',starter:`int read_with_retry(void) {

}`,checks:[['Has a loop',/for\(|while\(|do\{/],['Limit of 3 tries',/<3|<=3|>=3|==3|<=2|=3/],['Reads the sensor',/read_sensor\(\)/],['Checks for −1',/[!=]=-1|>=0|>-1|<0/],['Returns the value',/return[a-z]\w*;/],['−1 if it fails',/return-1;/]],sol:`int read_with_retry(void) {
  for (int i = 0; i < 3; i++) {
    int v = read_sensor();
    if (v != -1) {
      return v;
    }
  }
  return -1;
}`,walk:[['What is asked?','We will do a job **several times**. If something repeats, you need a **loop**. The number of times is known (3), so use [[for]].'],['Build the loop','i starts from 0; with 0, 1, 2 it makes exactly 3 rounds.','for (int i = 0; i < 3; i++) {\n\n}'],['Read inside it','Store the result in a variable, because we will use it twice: to check it and to return it.','int v = read_sensor();'],['Was it successful?','If it is not −1, the job is done. [[return]] both gives the value and **leaves the function**; the remaining tries are not needed.','if (v != -1) {\n  return v;\n}'],['If none of them works','If we came out of the loop, all three tries failed. That is why this line is **outside** the loop.','return -1;']],ref:'L4 p.35–42'},
{t:'fill',q:'Take three pieces of information out of the status register: bit 7 error, bits 4–6 mode, bits 0–3 channel.',code:`uint8_t err  = (reg >> ⟦7⟧) & ⟦1¦0x01⟧;
uint8_t mode = (reg >> ⟦4⟧) & ⟦0x07¦7¦0b111⟧;
uint8_t ch   = reg & ⟦0x0F¦15¦0xF¦0b1111⟧;`,bw:['Bring bit 7 to the far right.','Keep only that bit.','Bring the rightmost bit of the field to position 0.','3 bits wide: 0b111.','4 bits wide: 0b1111. It is already at the far right, no shift needed.'],ref:'L4 p.30–33'},
['With [[uint8_t a = 200, b = 100;]], what is [[uint8_t s = a + b;]]?',['300','44','255','100'],1,'The addition is done in int (300), but when it is written into 8 bits, 300 − 256 = 44 is left. Fix: [[uint16_t s]].','L4 p.10–12'],
['An interrupt sets a flag to 1. The loop [[while (flag == 0) { }]] never ends when optimization is turned on. Why?',['The flag is not volatile','You need for instead of while','The ISR is too fast','flag must be static'],0,'The compiler sees no code in the loop that changes flag, so it reads it once and keeps it. volatile says “look every time”.','L4 p.22'],
{t:'bug',q:'Brake pedal logic. Two lines have errors.',code:`void brake(uint8_t pedal, uint8_t speed) {
  if (pedal = 1) {
    if (speed > 0)
      BRAKE_ON();
      LIGHT_ON();
  }
  else;
  {
    BRAKE_OFF();
  }
}`,bad:{2:'[[=]] is an assignment. The brake turns on even if the pedal is not pressed. It must be [[==]].',7:'[[else;]] ended with a semicolon: the block below runs **every time** and the brake turns off immediately.'},hints:['Is it a comparison or an assignment?','What is at the end of the else?'],why:'Line 5 also tricks the eye: there is indentation but no braces; LIGHT_ON runs whatever the speed is. Maybe this is what was wanted, maybe not. Use braces.',ref:'L4 p.27–28'},
{t:'write',q:'Write a function that counts how many 1s there are in a byte.',starter:`uint8_t count_ones(uint8_t v) {

}`,checks:[['There is a counter',/=0[;,]/],['Loop',/for\(|while\(/],['Looks at the rightmost bit',/&1|&0x01|%2|&\(1<</],['Shifts',/>>=?1|>>\w|<<\w|\/=?2/],['It increases the counter',c=>/\+\+|\+=|(\w+)=\1\+1/.test(c.replace(/for\([^)]*\)/g,''))],['Returns the result',/return\w+;/]],sol:`uint8_t count_ones(uint8_t v) {
  uint8_t n = 0;
  for (uint8_t i = 0; i < 8; i++) {
    if (v & 1) n++;
    v >>= 1;
  }
  return n;
}`,walk:[['How would you count by hand?','You look at the bits one by one and raise a finger each time you see a 1. The code will do the same: **look, count, shift**.'],['Finger: the counter','0 at the start.','uint8_t n = 0;'],['8 bits, 8 rounds','The number of times is known, so for.','for (uint8_t i = 0; i < 8; i++) {\n}'],['Look at the rightmost one','[[v & 1]] keeps only the last bit. If it is 1, the if is true.','if (v & 1) n++;'],['Bring the next one','When you shift right, the next bit comes to the far right.','v >>= 1;'],['Give the result','When the loop ends.','return n;']],ref:'L4 p.17–18'}
]});
EE.practice(5,{k:[
['Which one is the last element of the array [[int a[5];]]?',['a[5]','a[4]','a[1]','a[6]'],1,'Counting starts from 0: 0, 1, 2, 3, 4.','L5 p.2'],
['What does [[&x]] mean?',['The value of x','The address of x','The square of x','The inverse of x'],1,'“Where is x?”','L5 p.9'],
['What does [[*p]] mean?',['The address of p','The value at the place p points to','p times','The size of p'],1,'“Go to that address and take what is there.”','L5 p.9'],
['The name of an array is the address of its first element.',true,'[[p = a;]] and [[p = &a[0];]] are the same.','L5 p.24'],
['If you have a **pointer** to a struct, how do you reach a field?',['[[p.speed]]','[[p->speed]]','[[*p.speed]]','[[p&speed]]'],1,'If you have the box itself, a dot; if you have its address, an arrow.','L5 p.64–70'],
{t:'match',q:'Where does it live?',p:[['[[int x]] inside a function','Stack'],['[[malloc(10)]]','Heap'],['[[static int n]]','The fixed area that stays for the whole program']],ref:'L5 p.61–63'},
['What is FAULT in [[enum {OFF, ON, FAULT};]]?',['1','2','3','Undefined'],1,'It starts from 0: OFF 0, ON 1, FAULT 2.','L5 p.81']
],o:[
['[[int16_t a[3] = {10, 20, 30}; int16_t *p = a; p++;]] What is [[*p]]?',['11','20','30','10'],1,'p moves forward one **element**.','L5 p.24–45'],
['In the previous question, if the address of a is 0x100, which address is p at now?',['0x101','0x102','0x104','0x100'],1,'int16_t is 2 bytes; p++ increases the address by 2.','L5 p.24'],
{t:'fill',q:'Swap two variables.',code:`void swap(int ⟦*⟧a, int *b) {
  int tmp = ⟦*a⟧;
  *a = ⟦*b⟧;
  *b = ⟦tmp⟧;
}
swap(⟦&x⟧, &y);`,bw:['It will receive addresses, so pointers.','Save the **value** a points to. If you do not save it, it is lost when you write over it.','Put the value of b in the place of a.','The value a had at the start.','Give addresses, not values; otherwise the copies are swapped and the originals stay the same.'],ref:'L5 p.46–47'},
['What are y and [[*p]] after [[int a[3] = {5, 6, 7}; int *p = a; int y = *p++;]]?',['y = 5, *p = 6','y = 6, *p = 6','y = 5, *p = 5','y = 6, *p = 7'],0,'First give the value, **then** move the pointer forward.','L5 p.48–59'],
['What does [[(*p)++]] increase?',['The pointer','The value it points to','Both','Neither'],1,'The parentheses say “go to the value” first.','L5 p.48–59'],
['With [[#define SQR(x) x*x]], what is [[SQR(1+2)]]?',['9','5','6','3'],1,'It is expanded as text: 1+2*1+2 = 5. The correct form is [[((x)*(x))]].','L5 p.85'],
['[[union { uint16_t w; uint8_t b[2]; } u; u.w = 0x1234;]] What is [[u.b[0]]] in little-endian?',['0x12','0x34','0x00','0x1234'],1,'The least significant byte comes first.','L5 p.75–80'],
{t:'bug',q:'There is a memory error here.',code:`int *make(void) {
  int v = 42;
  return &v;
}`,bad:{3:'v disappears when the function ends. The returned address is invalid (**dangling pointer**). Return the value or make it static.'},hints:['What happens to v when the function ends?'],ref:'L5 p.71–74'},
['Which one is a function pointer declaration?',['[[void *f(void);]]','[[void (*f)(void);]]','[[void f*(void);]]','[[*void f(void);]]'],1,'Without the parentheses it becomes “a function that returns a pointer”.','L5 p.60']
],z:[
{t:'write',q:'Write a function that finds the highest temperature in an array.',starter:`int16_t max_temp(const int16_t *t, uint8_t n) {

}`,checks:[['Starts with the first element',/=t\[0\]|=\*t/],['Loop up to n',/<n|<=n-1|n--/],['Compares',/>/],['Stores the bigger one',/if\([^;]*\)\{?\w+=(t\[\w+\]|\*)|=[^;]*\?/],['Returns the result',/return\w+;/]],sol:`int16_t max_temp(const int16_t *t, uint8_t n) {
  int16_t m = t[0];
  for (uint8_t i = 1; i < n; i++) {
    if (t[i] > m) m = t[i];
  }
  return m;
}`,walk:[['How would you do it by hand?','You take the first number as “the biggest so far”. Then you look at the others in order, and when you see a bigger one you change your mind.'],['Start','Why t[0] and not 0? Because all temperatures can be **negative**; if you write 0, the result is wrongly 0.','int16_t m = t[0];'],['Go through the others','We looked at element 0, so start from 1. The last index is n − 1, so [[i < n]].','for (uint8_t i = 1; i < n; i++) {\n}'],['Change your mind','When you see a bigger one, store it.','if (t[i] > m) m = t[i];'],['Say it','After looking at all of them.','return m;']],why:'When an array is given to a function, its **address** goes, not its size. This is why n is given separately.',ref:'L5 p.46'},
{t:'fill',q:'Drive mode table: choose functions with an array.',code:`void eco(void);  void normal(void);  void sport(void);

void (⟦*⟧modes[3])(void) = { eco, normal, ⟦sport⟧ };

void run_mode(uint8_t m) {
  if (m ⟦<⟧ 3) {
    modes[⟦m⟧]⟦()⟧;
  }
}`,bw:['The elements of the array are function **addresses**.','The order matters: index 2 = sport.','Do not go outside the array! If m = 7 comes, it jumps to a random address and crashes.','The selected position.','The parentheses make the call. Without them you only look at the address.'],ref:'L5 p.60'},
{t:'fill',q:'Convert two bytes received over CAN into a speed with a union (little-endian).',code:`typedef ⟦union⟧ {
  uint16_t raw;
  uint8_t  b[⟦2⟧];
} Speed_t;

float decode(uint8_t lo, uint8_t hi) {
  Speed_t s;
  s.b[0] = ⟦lo⟧;
  s.b[1] = ⟦hi⟧;
  return s.⟦raw⟧ * 0.01f;
}`,bw:['We will look at the same place in two ways. With a struct they would be separate places.','16 bits = 2 bytes.','Little-endian: the small byte first.','Then the big byte.','We wrote the bytes, now we read them as 16 bits.'],ref:'L5 p.75–80'},
['What happens with [[char *s = "MOTOR"; s[0] = ‘R’;]]?',['It becomes "ROTOR"','Undefined behavior, it may crash','Always a compile error','Nothing'],1,'A string literal is in read-only memory. If you write [[char s[] = "MOTOR";]], you get a copy that can be changed.','L5 p.71–74'],
{t:'bug',q:'Three lines have a memory error.',code:`void log_frame(void) {
  uint8_t *buf = malloc(8);
  buf[8] = 0;
  read_can(buf);
  free(buf);
  if (buf[0] == 0x10) alarm();
}`,bad:{2:'malloc can return NULL, and there is **no check**. (In vehicle software a static array is wanted instead of malloc.)',3:'The last index of 8 elements is 7. [[buf[8]]] writes to a place that belongs to something else.',6:'It is read **after** free: dangling pointer.'},hints:['What if no space is found?','What is the last index?','Who owns this space after free?'],ref:'L5 p.61–63, 71–74'},
{t:'write',q:'A struct with motor data comes in as a pointer. If the temperature goes above 90 or the speed goes above 4000, set the [[warn]] field to 1, otherwise to 0.',starter:`typedef struct {
  float   temp;
  int     rpm;
  uint8_t warn;
} Motor_t;

void check(Motor_t *m) {

}`,checks:[['Uses the arrow operator',/m->temp/],['Limit of 90',/>90/],['Limit of 4000',/m->rpm>4000/],['OR',/\|\|/],['warn = 1',/m->warn=1|m->warn=\(/],['0 otherwise',/m->warn=0|:0|m->warn=\(/]],sol:`void check(Motor_t *m) {
  if (m->temp > 90.0f || m->rpm > 4000) {
    m->warn = 1;
  } else {
    m->warn = 0;
  }
}`,walk:[['What is m?','Not the box itself but its **address**. So use an arrow, not a dot: [[m->temp]].'],['Requirement','It says “or”, so [[||]]. It is enough if one of them is over the limit.','if (m->temp > 90.0f || m->rpm > 4000)'],['Turn on the warning','Because we write through the address, the **real** motor changes, not a copy.','m->warn = 1;'],['Do not forget to turn it off','Without the else, a warning that was turned on once stays on even if the motor cools down.','else {\n  m->warn = 0;\n}']],ref:'L5 p.64–70'}
]});
EE.practice(6,{k:[
['What does [[TRISBbits.TRISB0 = 0;]] do on the PIC18?',['Makes the pin an input','Makes the pin an output','Sets the pin to 0 V','Enables an interrupt'],1,'0 = **O**utput, 1 = **I**nput. The output value is set by LATB.','L6 p.33–40'],
['10-bit ADC, Vref 5 V. What do you see when 5 V is read?',['1023','1024','512','255'],0,'From 0 to 1023, 1024 steps.','L6 p.41'],
['Who calls the interrupt function?',['main','The hardware','Linker','Always the scheduler'],1,'The hardware, when the event happens. There is no line in the code that calls it.','L6 p.63'],
['What does a duty cycle of 25% mean?',['The signal is high for a quarter of the period','The frequency is 25 Hz','The voltage is 25 V','The signal runs at a quarter of the speed'],0,'On time / period.','L6 p.58'],
['If you do not feed the watchdog regularly, the system is reset.',true,'That is its purpose: software that is frozen cannot feed it.','L6 p.79'],
{t:'match',q:'Match each PIC18 register with its job.',p:[['TRISx','Direction: input or output'],['LATx','The value written to the output'],['PORTx','The real level on the pin'],['ADCON1','Is the pin analog or digital']],ref:'L6 p.33–45'}
],o:[
['10-bit ADC, Vref 5 V, reading 614. The voltage is approximately?',['3.0 V','2.5 V','6.1 V','0.6 V'],0,'614 · 5 / 1023 = 3.0 V.','L6 p.41–45'],
['Fosc = 8 MHz, prescaler 1:8. How long is one timer tick on the PIC18?',['1 µs','4 µs','8 µs','0.125 µs'],1,'8 · 4 / 8 MHz = 4 µs. One instruction is 4 oscillator pulses.','L6 p.46–57'],
['16-bit timer, tick 4 µs. What is the preload for 10 ms?',['2500','63036','65286','60000'],1,'10 ms / 4 µs = 2500 ticks. 65536 − 2500 = 63036.','L6 p.46–57'],
{t:'fill',q:'Complete the ISR.',code:`⟦volatile⟧ uint8_t flag = 0;

void __interrupt() isr(void) {
  if (INTCONbits.TMR0IF) {
    INTCONbits.TMR0IF = ⟦0⟧;
    TMR0 = PRELOAD;
    ⟦flag⟧ = 1;
  }
}`,bw:['The ISR writes, main reads.','Clear the flag, otherwise you never get out of the ISR.','Do not do long work, leave a sign.'],ref:'L6 p.63–78'},
['What happens if the flag is not cleared in the ISR?',['The interrupt never comes again','The ISR is entered again and again, main does not run','The timer stops','It causes a reset'],1,'The processor thinks the bell is still ringing.','L6 p.70'],
['The pin connected to a button is floating. What do you add?',['A pull-up/pull-down resistor','A diode without a capacitor','A faster clock','volatile'],0,'The pin must stay at a defined level when the button is not pressed.','L6 p.35'],
{t:'order',q:'Order of reading the ADC',s:['Make the pin input and analog','Turn on the ADC, select the channel','Set the GO bit to 1','Wait until GO is 0','Combine ADRESH and ADRESL'],ref:'L6 p.43–45'},
['A software PWM uses [[__delay_ms]]. An ADC reading that takes 3 ms was added to the loop. What happens?',['The duty and the frequency shift','Nothing','The PWM gets faster','The ADC does not work'],0,'The extra time is added to the low or the high time. Fix: hardware PWM or a timer interrupt.','L6 p.58–62'],
['Doing [[printf]] or a long calculation in an interrupt is a good idea.',false,'An ISR must be **short**. Set a flag and let main do the work.','L6 p.72']
],z:[
{t:'fill',q:'An interrupt every 50 ms with Timer1. Fosc = 8 MHz, prescaler 1:8, 16 bits.',txt:'Tick = ⟦4⟧ µs\n\nTicks needed = ⟦12500⟧\n\nPreload = 65536 − ticks = ⟦53036⟧\n\nLongest single overflow = 65536 × 4 µs ≈ ⟦262¦262.1¦262,1¦262.144⟧ ms',bw:['prescaler × 4 / Fosc = 32 / 8 MHz.','50 000 µs / 4 µs.','If you start the timer from this number, it overflows after 12500 steps.','When the preload is 0. For a longer time you have to **count** the overflows.'],ref:'L6 p.46–57'},
{t:'write',q:'Write the function [[tick_1ms()]], which is called every 1 ms: the LED (LATB0) must change every **500 ms**.',starter:`void tick_1ms(void) {

}`,checks:[['Counter that keeps its value',/static(volatile)?(u?int\d+_t|unsignedint|int|unsigned)\w+/],['It increases the counter',/\+\+|\+=1/],['Checks for 500',/>=500|==500|>499/],['Resets the counter',/=0;[\s\S]*=0;|=0;.*LATB|if\([^)]*\)\{[^}]*=0;/],['Toggles the LED',/LATB0\^=1|LATB0=!|LATB0=~|LATB\^=/]],sol:`void tick_1ms(void) {
  static uint16_t ms = 0;
  ms++;
  if (ms >= 500) {
    ms = 0;
    LATBbits.LATB0 ^= 1;
  }
}`,walk:[['How will we measure the time?','This function is called every 1 ms. So **if we count the calls**, we have counted the milliseconds.'],['Counter','It must not disappear when the function ends: **static**. It must be able to hold 500: uint8_t holds at most 255, not enough; **uint16_t**.','static uint16_t ms = 0;'],['Increase by one in every call','','ms++;'],['Is it 500 yet?','','if (ms >= 500) {\n}'],['Start again','If you do not reset it, the LED changes every ms from now on.','ms = 0;'],['Toggle the LED','XOR 1: 0 becomes 1, 1 becomes 0.','LATBbits.LATB0 ^= 1;']],ref:'L6 p.46–57'},
{t:'bug',q:'Timer interrupt setup. The LED never blinks. Two lines have a problem.',code:`uint8_t flag = 0;
void __interrupt() isr(void) {
  if (PIR1bits.TMR1IF) {
    PIR1bits.TMR1IF = 1;
    TMR1 = 53036;
    flag = 1;
  }
}`,bad:{1:'[[volatile]] is missing: main may keep using the old value.',4:'The flag is cleared by setting it to **0**. If you write 1, the interrupt never ends.'},hints:['What about a variable shared between the ISR and main?','Which value silences the bell?'],ref:'L6 p.63–78'},
{t:'write',q:'The ADC value of the pedal (0–1023) comes in. If it is less than 50 or greater than 970, it is a sensor fault: return −1. Otherwise convert it to a percentage (0–100).',starter:`int pedal_percent(uint16_t adc) {

}`,checks:[['Lower limit',/adc<50|adc<=49/],['Upper limit',/adc>970|adc>=971/],['Fault value',/return-1;/],['Scales the value',/\*100/],['Divides by 1023',/\/1023/],['Prevents overflow',/\(uint32_t\)|\(unsignedlong\)|\(long\)|100UL|100L|\(float\)|100\.0/]],sol:`int pedal_percent(uint16_t adc) {
  if (adc < 50 || adc > 970) {
    return -1;
  }
  return (int)(((uint32_t)adc * 100) / 1023);
}`,walk:[['Why are there limits?','A healthy pedal never gives exactly 0 V or 5 V. If it does, **the wire is broken or there is a short circuit**.'],['Filter out the fault first','If even one of them is true, it is a fault: [[||]].','if (adc < 50 || adc > 970) {\n  return -1;\n}'],['Convert to a percentage','We want 1023 → 100. Proportion: adc × 100 / 1023.'],['Watch out for overflow','970 × 100 = 97 000. 16 bits hold at most 65 535. Widen to 32 bits **before** you multiply.','return (int)(((uint32_t)adc * 100) / 1023);'],['Why does the order matter?','If you divided first, adc / 1023 would be **0** in integer division.']],why:'The professor’s duty project uses the same [[(unsigned long)]] trick.',ref:'L6 p.41–45'},
['An interrupt comes every 12 µs, the ISR takes 20 µs. What happens to main?',['It slows down but works','It never gets a turn','It gets faster','It feeds the watchdog'],1,'As soon as the ISR ends, the next one is already waiting. The professor’s duty project has exactly this risk with preload 253.','Project: duty']
]});
