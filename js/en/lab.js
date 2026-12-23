/* otomatik uretildi: tools/build.py */
/* Proje laboratuvarı: LMS'e yüklenen MPLAB projeleri, simülatördeki gibi satır satır */
(function(){
'use strict';
const {el,inl,md,esc,hl}=EE,old=EE.block;
/* {run:'başlık',code,s:[[satır,açıklama,{izlenen:değer}]]}  MPLAB'daki Step Over + Watches benzetimi */
const run=(b,id)=>{
  const src=b.code.replace(/^\n+|\s+$/g,''),W=[...new Set(b.s.flatMap(s=>Object.keys(s[2]||{})))];
  const r=el(`<section class="run"><header><div><span class="tag">Simulator</span><h4>${inl(b.run)}</h4></div><span class="sn"></span></header><div class="rg"><pre tabindex="0" aria-label="Code">${EE.lines(src)}</pre><div class="rr"><div class="say" aria-live="polite"></div><table class="wt"><caption>Watches</caption><tbody>${W.map(w=>`<tr><th><code>${esc(w)}</code></th><td>?</td></tr>`).join('')}</tbody></table></div></div><div class="steps"><button type="button" class="btn" data-a="0">Restart</button><button type="button" class="btn" data-a="p">Back</button><button type="button" class="btn pri" data-a="n">Step Over</button></div></section>`);
  const L=[...r.querySelectorAll('.ln')],P=r.querySelector('pre'),T=[...r.querySelectorAll('.wt td')];let i=0;
  const st=k=>{const o={};for(let j=0;j<=k;j++)Object.assign(o,b.s[j][2]||{});return o};
  const draw=()=>{const s=b.s[i],now=st(i),pr=i?st(i-1):{};L.forEach((x,k)=>x.classList.toggle('on',k+1===s[0]));
    const a=L[s[0]-1];if(a)P.scrollTo({top:a.offsetTop-P.clientHeight/2,behavior:EE.anim()?'smooth':'instant'});
    r.querySelector('.say').innerHTML=inl(s[1]);T.forEach((t,k)=>{const v=now[W[k]];t.textContent=v==null?'?':v;t.classList.toggle('ch',v!==pr[W[k]]&&v!=null)});
    r.querySelector('.sn').textContent=`${i+1} / ${b.s.length}`;r.querySelector('[data-a=p]').disabled=!i;const n=r.querySelector('[data-a=n]');n.disabled=i===b.s.length-1;
    if(i===b.s.length-1&&id){EE.win('m.'+id,1,n);r.classList.add('done')}};
  r.querySelector('.steps').onclick=e=>{const a=e.target.dataset.a;if(!a)return;i=a==='0'?0:a==='p'?Math.max(0,i-1):Math.min(b.s.length-1,i+1);draw()};
  if(EE.getScore('m.'+id)>=1)r.classList.add('done');
  setTimeout(draw,0);return r};
EE.block=(b,id)=>b.run?run(b,id):old(b,id);

EE.labs=[
{id:'pointer',l:5,w:'w5',t:'Where does the pointer point?',h:'The pointer wrote twice. Why did x never change?',f:'PIC18F / 6_Pointers and 6_Pointer_Array',b:[
`The professor’s shortest project. The program prints nothing on the screen; you follow the variables in the **Watches** window. Below we do the same: press **Step Over** and look at the values.`,
{run:'6_Pointers',code:`int x;
int y;
int *p;
int main(void)
{
  x = 0xDEAD;
  y = 0xBEEF;
  p = &y;
  *p = 0x0100;
  p = &y;
  *p = 0x0200;
}`,s:[[3,'[[p]] will hold an address. It does not point anywhere yet.',{x:'0x0000',y:'0x0000',p:'0'}],[6,'We wrote directly to x.',{x:'0xDEAD'}],[7,'We wrote directly to y.',{y:'0xBEEF'}],[8,'[[&y]] = “the address of y”. Now p points to y. The value of y did not change.',{p:'&y'}],[9,'[[*p]] = “the place p points to”. So we wrote **to y**. The name y does not even appear in the code.',{y:'0x0100'}],[10,'y again. Nothing changed.',{}],[11,'Written to y again. **x was never touched**, because p never pointed to x.',{y:'0x0200'}]]},
{mini:'If line 10 were [[p = &x;]], what would the final state be?',o:[['x = 0x0200, y = 0x0100','Now p points to x, so the last write goes to x.'],['x = 0xDEAD, y = 0x0200','This is how the project is now.'],['Both are 0x0200','One line writes to one place.']],a:0},
{run:'6_Pointer_Array',code:`long x[3];

int main(void)
{
  x[0] = 1;  x[1] = 2;  x[2] = 3;
  long *p = x;
  *p += 4;
  p++;
  *p = 0xDEADBEEF;
  p++;
  *p = 0xF1D0F00D;
  p -= 2;
  *p = 0xBADF00D1;
}`,s:[[5,'The array was filled.',{'x[0]':'1','x[1]':'2','x[2]':'3',p:'?'}],[6,'The name of an array **is the address of its first element**. It is the same as writing [[&x[0]]].',{p:'&x[0]'}],[7,'Add 4 to the place it points to: 1 + 4.',{'x[0]':'5'}],[8,'p moves forward by one **element**. Because a long is 4 bytes, the address grows by 4.',{p:'&x[1]'}],[9,'Now we are writing to x[1].',{'x[1]':'0xDEADBEEF'}],[10,'One more element.',{p:'&x[2]'}],[11,'x[2].',{'x[2]':'0xF1D0F00D'}],[12,'Two elements back: we are at the start again.',{p:'&x[0]'}],[13,'The 5 in x[0] was overwritten.',{'x[0]':'0xBADF00D1'}]]},
{key:'[[*p += 4]] and [[p += 4]] are not the same',why:'The one with the star increases the **value** by 4. The one without the star moves the pointer forward by 4 elements; in an array of 3 elements this means writing **outside** the array.',ex:'It is very easy to give this program and ask “what are x[0], x[1], x[2] at the end?”'},
{fix:'The project has both a global [[long *p;]] and [[long *p = x;]] inside main. The inner one **shadows** the outer one: the global p is never used and stays 0.'}
]},
{id:'struct',l:5,w:'w5',t:'A dashboard with four warning lamps',h:'Temperature 95, speed 3500 rpm, fuel 8%, oil 180. Which LEDs are on?',f:'PIC18F / 6_Structures_Union / LAB_8_a, LAB_8_b',b:[
{run:'LAB_8_a: a struct is copied',code:`struct complex { float re; float im; } x, y;

int main(void)
{
  x.re = 1.25;
  x.im = 2.50;
  y = x;
  x.re = 1.5;
}`,s:[[1,'Two boxes: x and y. Each one has two drawers.',{'x.re':'0','x.im':'0','y.re':'0','y.im':'0'}],[5,'With the dot we choose the drawer.',{'x.re':'1.25'}],[6,'The other drawer.',{'x.im':'2.5'}],[7,'The **whole box was copied**.',{'y.re':'1.25','y.im':'2.5'}],[8,'x changed, y **did not change**. The copy is independent.',{'x.re':'1.5'}]]},
`### LAB_8_b: engine status

Four measurements in a single [[struct]]. For each measurement a check function returns 1 or 0, and main switches on the matching LED.`,
{sol:'One check function and the core of main',code:`struct MotorStatus {
  float engineTemperature;   // C
  int   engineRPM;
  float fuelLevel;           // %
  int   oilPressure;         // kPa
};

int checkEngineTemperature(⟦struct MotorStatus⟧ motor) {
  if (motor⟦.⟧engineTemperature > 90.0) return ⟦1⟧;
  return 0;
}

struct MotorStatus myCarMotor = {⟦95.0, 3500, 8.0, 180⟧};
int tempStatus = checkEngineTemperature(⟦myCarMotor⟧);
if (tempStatus) turnOnWarningLED(1);     // LATA0 = 1`,n:['The type of the parameter is the struct itself. The function gets a **copy**.','We have the box itself, so we use the dot. If we had its address, we would write [[->]].','1 = “yes, there is a problem”. The if counts this as true.','The order must be the same as in the definition.','We pass the whole box.']},
{tbl:[['Measurement','Value','Requirement','LED'],['Temperature','95','> 90','**LED1 is on** (LATA0)'],['Engine speed','3500','> 4000','LED2 is off'],['Fuel','8','< 10','**LED3 is on** (LATA2)'],['Oil pressure','180','< 200','**LED4 is on** (LATA3)']]},
{mini:'What are the lower 4 bits of LATA?',o:[['0b1101 (0x0D)','LATA3, LATA2 and LATA0 are one; LATA1 is zero.'],['0b1011 (0x0B)','You read the order backwards: LATA0 is the **rightmost** bit.'],['0b0111 (0x07)','That would be LEDs 1, 2 and 3.']],a:0},
{key:'The hidden weakness of this program',why:'The checks are done once, **before** [[while(1)]], and the loop is empty. If the engine heats up later, no LED turns on. The fix: read the sensor, check it, switch the LED on or **off**, all of it inside the loop.',ex:'“The engine got hot 10 minutes after the car was started, but the lamp did not turn on. What do you change in the code?”'},
{more:'What if we pass an address instead of a copy?',b:['The struct is 12 bytes (two floats, two ints). Every call copies 12 bytes. If you pass its address, only 2–3 bytes are moved.',{code:`int checkOil(const struct MotorStatus *m) {
  return m->oilPressure < 200;
}
checkOil(&myCarMotor);`,cap:'The same job, with a pointer'},'[[const]] is a promise: “I will only read, I will not change it”.']}
]},
{id:'union',l:5,w:'w5',t:'Splitting a CAN ID into two bytes',h:'You wrote 0x1234, so why is the first byte 0x34?',f:'PIC18F / 6_Structures_Union / LAB_8_d',b:[
{ana:'In a struct everyone has their own drawer. In a **union** there is one drawer with two labels on it: “read it as a whole” and “read it piece by piece”.'},
{run:'LAB_8_d',code:`union CANMessage {
  unsigned int  messageID;   // 16 bit
  unsigned char data[2];     // the same 2 bytes
};
void main() {
  union CANMessage msg;
  msg.messageID = 0x1234;
  msg.data[0] = 0x01;
  msg.data[1] = 0x02;
  while (1);
}`,s:[[6,'2 bytes of space were reserved in total, not 4.',{messageID:'?','data[0]':'?','data[1]':'?'}],[7,'We wrote the 16 bits. The PIC is **little-endian**: the least significant byte (0x34) comes first.',{messageID:'0x1234','data[0]':'0x34','data[1]':'0x12'}],[8,'We changed the first byte. Because it is the same place, **messageID changed too**.',{messageID:'0x1201','data[0]':'0x01'}],[9,'The second byte is the high byte.',{messageID:'0x0201','data[1]':'0x02'}]]},
{mini:'If the same code ran on a **big-endian** processor, what would [[data[0]]] be after line 7?',o:[['0x34','This is the little-endian answer.'],['0x12','In big-endian the most significant byte comes first.']],a:1},
{key:'This is why it comes together with endianness in the exam',why:'If one ECU is little-endian and the other is big-endian, they read the same two bytes as different numbers: 0x0201 = 513, 0x0102 = 258. The [[@1]] and [[@0]] marks in the DBC file tell you which one it is.',ex:'“Two ECUs read different speeds from the same CAN message. The line is healthy. What is the cause?”'}
]},
{id:'heap',l:5,w:'w5',t:'See the stack and the heap with your own eyes',h:'The function ended. Where did the variable go?',f:'PIC18F / 6_Heap_Stack',b:[
{ana:'The **stack** is a pile of trays: when you enter a function a tray is put on, when you leave it is taken off. The **heap** is a warehouse: you ask for space (malloc), and when you are done **you** give it back (free).'},
{run:'6_Heap_Stack',code:`void stackExample1() {
  int stackVariable1 = 10;
  stackVariable1 = 20;
}
void heapExample() {
  int *heapVariable = (int *)malloc(sizeof(int));
  if (heapVariable != NULL) {
    *heapVariable = 20;
  }
  free(heapVariable);
  heapVariable = NULL;
}
int main() {
  stackExample1();
  heapExample();
  return 0;
}`,s:[[14,'The first function was called.',{stackVariable1:'gone',heapVariable:'not there yet','space on heap':'empty'}],[2,'Space was opened on the stack.',{stackVariable1:'10'}],[3,'A new value in the same place.',{stackVariable1:'20'}],[4,'The function ended, the variable **is gone**. Nobody wrote free.',{stackVariable1:'gone'}],[6,'malloc asks for space on the heap and gives you its **address**. The pointer itself is on the stack.',{heapVariable:'an address','space on heap':'?'}],[7,'If no space is found, NULL comes back. You check this **before using it**.',{}],[8,'Write 20 to that address.',{'space on heap':'20'}],[10,'Give the space back. If you forget: **memory leak**.',{'space on heap':'empty'}],[11,'Forget the old address. If you do not: **dangling pointer**, it points to a place that is no longer yours.',{heapVariable:'NULL'}]]},
{sort:'Which one is which error?',b:['Memory leak','Dangling pointer','Use of NULL'],i:[['free was never called, the heap slowly filled up',0],['[[*p = 5;]] was written after free',1],['malloc failed, but the code wrote to it without checking',2],['The function returned the address of its local variable',1,'When the function ends, that place is no longer valid either.']]},
{key:'Why static in a vehicle?',why:'You cannot know how long malloc will take or whether it will succeed. The heap gets fragmented. In MISRA/safety software, memory is reserved from the start: [[static uint8_t buf[8];]].',ex:'“After 6 hours the ECU can no longer receive CAN.” The code is given; you are asked for the cause and the fix.'}
]},
{id:'timer',l:6,w:'w6',t:'LED with Timer1: why does the number in the comment not match?',h:'The comment says 17.15 ms. What does the code really do?',f:'PIC18F / 6_no_of_PWM',b:[
`We switch the LED on and off with a **timer interrupt**, not with [[__delay_ms]]. main stays empty and can do other work.`,
{sol:'The core of the program',code:`#define TIMER1_PERIOD 65300
⟦volatile⟧ unsigned char toggle_flag = 0;

void ⟦__interrupt()⟧ ISR() {
  TMR1 = ⟦TIMER1_PERIOD⟧;
  ⟦TMR1IF = 0;⟧
  toggle_flag = !toggle_flag;
}

void main() {
  OSCCON = 0x42;                 // internal 1 MHz
  TRISDbits.TRISD0 = ⟦0⟧;
  T1CONbits.T1CKPS = ⟦0b11⟧;
  T1CONbits.TMR1CS = 0;
  TMR1 = TIMER1_PERIOD;
  T1CONbits.TMR1ON = 1;
  ⟦PIE1bits.TMR1IE = 1;⟧
  INTCONbits.PEIE = 1;
  ⟦INTCONbits.GIE = 1;⟧
  while (1) {
    PORTDbits.RD0 = toggle_flag ? 1 : 0;
  }
}`,n:['The ISR changes it, main reads it. Without volatile the compiler may use the old value.','“You will not call this function, the hardware will call it.”','When the timer overflows it starts **from 0**. If you want the same time again, reload it every time.','Turn off the bell. Otherwise the ISR is entered again as soon as it ends, and main never runs.','0 = output. (Remember 0 as the **O** in Output.)','1:8 prescaler: count once every 8 instructions.','Switch 1: the Timer1 interrupt.','Switch 3: the main switch. (Switch 2 is PEIE, the peripherals.) All three must be on.']},
`### Calculate the time: always the same three steps`,
{sol:'The real time with 65300',txt:`1. Tick = prescaler × 4 / Fosc = 8 × 4 / 1 MHz = ⟦32 µs⟧

2. How many ticks? 65536 − 65300 = ⟦236⟧

3. Time = 236 × 32 µs = ⟦7.55 ms⟧

Full period of the LED = ⟦15.1 ms⟧, so about 66 Hz`,n:['On the PIC18 one instruction is 4 oscillator pulses; that is where the 4 comes from.','A 16-bit counter overflows at 65536. The amount you load at the start counts as already “passed”.','The time between two interrupts.','On in one interrupt, off in the next: **two** interrupts make one period.']},
{fix:'The comment at the top of the file calculates for 65000 (536 ticks, 17.15 ms). But the code says **65300**. Also, the comment on the line [[OSCCON = 0x42]] says “PLL enabled”, but the value selects the **internal 1 MHz**. In the exam always look at the **code**, not at the comment.'},
{mini:'You want the LED to blink more **slowly**. What do you do with TIMER1_PERIOD?',o:[['I make it larger','The start value gets closer to 65536 and the overflow comes sooner: it gets faster.'],['I make it smaller','More ticks are left to count, so the time gets longer.']],a:1},
{mini:'What if the line [[INTCONbits.PEIE = 1]] is deleted?',o:[['The LED never changes','One of the three switches is off: the interrupt cannot get through.'],['The LED blinks more slowly','The time is set by the prescaler and the loaded value.'],['There is a compile error','The code compiles perfectly; that is why this error is hard to find.']],a:0},
{key:'What is asked in the exam?',why:'“An LED every X ms” → choose the prescaler, calculate the preload, write the ISR. Checklist: **reload, clear the flag, three enable bits, volatile**.',ex:'The ISR and the preload in the code are left blank. Then the question is “what happens if the flag is not cleared?”'}
]},
{id:'gorev',l:6,w:'w6',t:'Running three jobs with a single timer',h:'Jobs every 1 ms, 4 ms and 6 ms. No RTOS.',f:'PIC18F / 6_Task_Scheduling',b:[
{ana:'In a kitchen, a single clock rings every minute. At every ring, stir the soup; every 4 rings, check the oven; every 6 rings, take out the trash. You do not need three clocks, **counting** is enough.'},
{sol:'Timer0 ISR',code:`void __interrupt() Timer0_ISR(void)
{
  if (⟦INTCONbits.TMR0IF⟧) {
    INTCONbits.TMR0IF = 0;
    ⟦TMR0H = 0xFF;⟧
    TMR0L = 0x06;

    Task1();                       // every 1 ms

    task2_divider++;
    if (task2_divider ⟦>= 4⟧) {
      ⟦task2_divider = 0;⟧
      Task2();                     // every 4 ms
    }
    adc_divider++;
    if (adc_divider >= 6) {
      adc_divider = 0;
      ⟦adc_pending = 1;⟧           // main will do the ADC
    }
  }
}`,n:['Was it really Timer0 that rang? If there is more than one interrupt, this check is a must.','The **high** byte first. When the low byte is written, both go into the timer together.','4 times 1 ms = 4 ms.','If you do not reset it, after 4 it is always “greater than or equal” and Task2 runs every ms.','The ISR must stay short. Do not do the long job there, just **leave a note**.']},
{sol:'Preload calculation',txt:`Fosc = 8 MHz, prescaler 1:8 → tick = 8 × 4 / 8 MHz = ⟦4 µs⟧

For 1 ms you need ⟦250⟧ ticks

Preload = 65536 − 250 = 65286 = ⟦0xFF06⟧`,n:['The same formula: prescaler × 4 / Fosc.','1000 / 4.','High byte FF, low byte 06. The two lines in the code are exactly this.']},
{run:'The first 6 milliseconds',code:`Task1();
task2_divider++;
if (task2_divider >= 4) { task2_divider = 0; Task2(); }
adc_divider++;
if (adc_divider >= 6)   { adc_divider = 0; adc_pending = 1; }
/* main: */
if (adc_pending) { adc_pending = 0; digital = ADC_Read(0); }`,s:[[1,'**ms 1.** Task1 toggles RB0.',{ms:'1',RB0:'1',RB1:'0',task2_divider:'1',adc_divider:'1',adc_pending:'0',digital:'0'}],[1,'**ms 2.**',{ms:'2',RB0:'0',task2_divider:'2',adc_divider:'2'}],[1,'**ms 3.**',{ms:'3',RB0:'1',task2_divider:'3',adc_divider:'3'}],[3,'**ms 4.** The divider reached 4: Task2 runs, the counter is reset.',{ms:'4',RB0:'0',RB1:'1',task2_divider:'0',adc_divider:'4'}],[1,'**ms 5.**',{ms:'5',RB0:'1',task2_divider:'1',adc_divider:'5'}],[5,'**ms 6.** The ISR only sets the flag and leaves.',{ms:'6',RB0:'0',task2_divider:'2',adc_divider:'0',adc_pending:'1'}],[7,'main sees the flag and reads the ADC. If AN0 has 2 V, then 2 / 5 × 1023 ≈ 409.',{adc_pending:'0',digital:'409'}]]},
{key:'Why is the ADC not inside the ISR?',why:'[[ADC_Read]] **waits** until the conversion is finished. If you wait inside the ISR, Task1 is delayed and the timing drifts. Rule: leave a mark in the ISR, let main do the work.',ex:'“A student moved ADC_Read into the ISR and the LED timing broke. Why, and how do you fix it?”'},
{mini:'RB0 **changes** every 1 ms. What is its frequency?',o:[['1000 Hz','One period is on + off, so 2 ms.'],['500 Hz','Period 2 ms → 500 Hz. And RB1 is 8 ms, 125 Hz.']],a:1}
]},
{id:'duty',l:6,w:'w6',t:'A potentiometer dims the LED: PWM in software',h:'The comment says 100 µs. The code makes it 12 µs.',f:'PIC18F / 6_Task_scheduling_duty_cycle',b:[
`There are two jobs in the project: the **fast** job generates PWM on RB0 (interrupt), the **slow** job reads the potentiometer and updates the duty (main).`,
{sol:'The heart of the PWM',code:`#define PWM_MAX_STEPS 100

/* inside the ISR */
pwm_counter++;
if (pwm_counter >= PWM_MAX_STEPS) pwm_counter = 0;

if (pwm_counter ⟦<⟧ pwm_duty) LATBbits.LATB0 = ⟦1⟧;
else                        LATBbits.LATB0 = 0;

/* inside main */
if (adc_task_flag) {
  ⟦adc_task_flag = 0;⟧
  unsigned int adc_val = ADC_Read(0);
  pwm_duty = (unsigned char)(((⟦unsigned long⟧)adc_val * PWM_MAX_STEPS) / ⟦1023⟧);
}`,n:['The counter goes from 0 to 99. If the duty is 30, that is 0–29, so 30 steps.','In those steps the pin is high, in the rest it is low.','The note was read, erase it. If you do not, the ADC is read in every loop pass.','1023 × 100 = 102300. 16 bits hold at most 65535: it **overflows**. You must make the type larger **before** multiplying.','The largest value of a 10-bit ADC. 1023 → 100%.']},
{run:'Duty = 3, a small example with 10 steps',code:`pwm_counter++;
if (pwm_counter >= 10) pwm_counter = 0;
if (pwm_counter < 3) RB0 = 1;
else                 RB0 = 0;`,s:[[3,'Counter 0: less than 3, the pin is **high**.',{pwm_counter:'0',pwm_duty:'3',RB0:'1'}],[3,'1 < 3',{pwm_counter:'1'}],[3,'2 < 3',{pwm_counter:'2'}],[4,'3 is no longer less than 3: the pin is **low**.',{pwm_counter:'3',RB0:'0'}],[4,'… it stays low until 9. 3 of 10 steps are high = **30%**.',{pwm_counter:'9'}],[2,'It reached 10, go back to the start. A new period.',{pwm_counter:'0',RB0:'1'}]]},
{fix:'The comments say “preload 231, 100 µs”; the code says **[[TMR0 = 253]]**. 256 − 253 = 3 ticks × 4 µs = **12 µs**. Then the PWM period is not 10 ms but 1.2 ms (≈ 833 Hz), and the ADC is read not every 5 ms but every 0.6 ms. Most likely it was changed to see the result quickly in the simulator.'},
{key:'Is 12 µs a problem on a real board?',why:'At 8 MHz one instruction takes 0.5 µs. Only **24 instructions** fit into 12 µs. If the ISR takes longer than this, it is entered again as soon as it exits and **main never runs**: the duty is not updated.',ex:'“After the interrupt period was made shorter, the potentiometer no longer affects the LED. Why?”'},
{mini:'AN0 has 2.5 V, the ADC read 512. What is the duty?',o:[['25','It is not half of 2.5 V; it is half of 5 V.'],['50','512 × 100 / 1023 = 50 (integer division).'],['512','This is the raw value, not scaled yet.']],a:1},
{mini:'If [[(unsigned long)]] is deleted, what happens with the potentiometer fully open (1023)?',o:[['The duty is still 100','102300 does not fit into 16 bits.'],['The duty comes out as a wrong, small number','102300 − 65536 = 36764; / 1023 = 35. The LED should be fully on, but it is on at only 35%.']],a:1}
]},
{id:'adc',l:6,w:'w6',t:'Taking the engine’s temperature',h:'From volts to resistance, from resistance to degrees.',f:'PIC18F / ANA_Read',b:[
{flow:[['ADC','0–5 V becomes a number between 0 and 1023.'],['Volt','number × 5 / 1023'],['Resistance','R_NTC = V_o · R_p / (V_DD − V_o)'],['Degrees','T = (35000 − R_NTC) / 925, only for **0–35 °C**']]},
{sol:'Reading and converting',code:`#define ADC_RES (5.0/1023.0)

float ADCResult(void) {
  ADCON0bits.GODONE = ⟦1⟧;
  while (⟦ADCON0bits.GODONE⟧);
  float raw = (⟦ADRESH << 8⟧) | (ADRESL);
  return raw * ADC_RES;
}

float calc_Temperature(float Rp, float VDD, float Vo) {
  Rntc = Vo * Rp / (⟦VDD - Vo⟧);
  return (35000 - Rntc) / 925;
}`,n:['“Start measuring.”','When the hardware is done, it sets this bit to 0 by itself. Wait until then.','The result is split over two registers. Shift the high byte left by 8 bits and join it with the low byte.','R_NTC was solved from the voltage divider formula: NTC at the bottom, R_p at the top.']},
{sol:'With numbers: V_o = 2.5 V',txt:`R_NTC = 2.5 × 10000 / (5 − 2.5) = ⟦10000 Ω⟧

T = (35000 − 10000) / 925 = ⟦27 °C⟧`,n:['The voltage is exactly in the middle: the two resistors are equal.','This matches “10 kΩ at 27 °C” on the slide.']},
{key:'What does the code do if the cable breaks?',why:'When the NTC is disconnected, V_o = 5 V. **VDD − Vo = 0**, a division by zero. The result makes no sense: minus infinity degrees. Check the range first: if V_o is greater than 4.8 V or less than 0.2 V, call it a **sensor fault**.',ex:'“Add the missing safety check to this function.” One if is enough, but write the reason.'},
{mini:'The author left a note next to it: “volatile would be more suitable.” In which case does it become a **must**?',o:[['If the value is updated inside an interrupt','Every variable that changes without main knowing must be volatile.'],['If the value is a float','It has nothing to do with the type.'],['Always, if it is global','If only main uses it, there is no need.']],a:0}
]},
{id:'wdt',l:6,w:'w6',t:'Freeze the program on purpose',h:'It gets stuck in the sixth pass. Who saves it?',f:'PIC18F / 6_Watchdog_Timer_PIC18F',b:[
{run:'watchdog_timer.c',code:`#pragma config WDT = ON
#pragma config WDTPS = 256
int count;

void main(void) {
  TRISDbits.RD0 = 0;
  OSCCON = 0x72;
  if (!RCONbits.TO)
    MSdelay(500);
  count = 0;
  while (1) {
    PORTDbits.RD0 ^= 1;
    MSdelay(500);
    CLRWDT();
    count++;
    if (count > 5)
      Dummy_Stuck();      // while(1);
  }
}`,s:[[1,'The dog is awake. Its time: 4 ms × 256 ≈ **1 s**.',{count:'?',RD0:'0','RCON.TO':'1','WDT time':'0 s'}],[8,'TO = 1: the last startup was not because of the dog. A normal start.',{}],[10,'The counter is zero.',{count:'0'}],[13,'The LED changed, about half a second passed. The dog is still waiting.',{RD0:'1','WDT time':'0.5 s'}],[14,'**The dog was fed**, the time starts over.',{'WDT time':'0 s'}],[15,'This pass repeats five more times. The dog is fed in time every time.',{count:'1'}],[16,'count is now 6: greater than 5.',{count:'6',RD0:'0'}],[17,'Infinite loop. The program **froze**. CLRWDT can no longer be reached.',{'WDT time':'1 s is up'}],[5,'**Reset.** The program starts from the beginning.',{count:'?','RCON.TO':'0','WDT time':'0 s'}],[8,'TO = 0: “the dog reset me.” The code sees this and waits an extra time.',{}]]},
{key:'The watchdog does not repair, it restarts',why:'This program gets stuck again after 6 passes and is reset again. In a real product, when you see the TO bit, store a **fault record** and fix the error itself.',ex:'“The system restarts every 4 seconds. What is happening, and how do you see it in the code?” → RCON.TO.'},
{mini:'What happens if the line [[CLRWDT()]] is commented out?',o:[['The program is never reset','Just the opposite: the dog stays hungry.'],['A reset about every 1 second','Even if the loop is healthy, nobody feeds the dog.']],a:1},
{mini:'Why is it a bad idea to put CLRWDT inside a timer ISR?',o:[['Even if main freezes, the ISR runs and feeds the dog','The protection is gone. The dog must be fed by the code whose health you are watching.'],['A macro cannot be called in an ISR','It can be called; the problem is in the logic.']],a:0},
{fix:'The project presentation says the reset comes after “256 cycles”. 256 is not a number of instructions, it is the **postscaler**: about 4 ms × 256 ≈ 1 second.'}
]},
{id:'uart',l:7,w:'w7',t:'One letter over UART: ‘A’',h:'One letter, ten bits. And one baud error.',f:'PIC18F / 7_UART_Communication',b:[
{sol:'Set up and send',code:`void UART_Init(void) {
  TXSTAbits.BRGH = 1;
  BAUDCTLbits.BRG16 = 1;
  SPBRG = 51;
  SPBRGH = 0;
  RCSTAbits.⟦SPEN⟧ = 1;
  TXSTAbits.⟦TXEN⟧ = 1;
}

void UART_Write(char data) {
  while (⟦!PIR1bits.TXIF⟧);
  ⟦TXREG = data;⟧
}

void main(void) {
  UART_Init();
  UART_Write(⟦'A'⟧);
  while (1) { }
}`,n:['Serial Port ENable: give the RC6 and RC7 pins to the UART.','Turn on the transmitter.','TXIF = 1 means “the box is empty”. If it is not empty, wait, otherwise you overwrite the previous letter.','Put the byte into the box. The hardware sends the rest, bit by bit.','Single quotes: the ASCII code **0x41**.']},
`### What do you see on the line?

8N1: 1 start + 8 data (**LSB first**) + 1 stop = **10 bits**. At 9600 baud one bit is 104 µs, one letter is 1.04 ms.`,
`<svg viewBox="0 0 640 120" role="img" aria-label="UART frame of the letter A: start 0, 1 0 0 0 0 0 1 0, stop 1"><g font-size="15" text-anchor="middle"><path d="M10 30H60V80H110V30H160V80H410V30H460V80H510V30H620" fill="none" stroke="var(--acc)" stroke-width="3"/>${['start','1','0','0','0','0','0','1','0','stop'].map((t,i)=>`<text x="${85+i*50}" y="104" class="${i&&i<9?'':'mu'}">${t}</text>`).join('')}</g></svg>`,
{mini:'The order you see on the line is 1,0,0,0,0,0,1,0. Which number is this?',o:[['0x82','You read it from the left. The first bit to arrive is the **smallest** bit.'],['0x41','Reverse it: 0100 0001 = 0x41 = ‘A’.']],a:1},
{fix:'The comment says “9600 baud” for [[SPBRG = 51]]. But with [[BRG16 = 1]] and [[BRGH = 1]] the formula is Fosc / (4 · (n + 1)): 8 MHz / (4 · 52) ≈ **38 460 baud**. For 9600, either n must be 207 or BRG16 must be 0 (then Fosc / (16 · 52) = 9615). You do not notice it in the simulator; on a real board the other side sees meaningless letters.'},
{key:'A perfect example of the “meaningless characters on the screen” question',why:'The two sides sample at different speeds. The code compiles, TXREG shows 0x41, but a different letter appears on the other side.',ex:'The professor can give the code and the formula and ask “the terminal is at 9600, why are there broken characters? Correct n”.'},
{sort:'What does this line prevent?',b:['Overwriting data','Wrong speed','Not sending at all'],i:[['[[while (!PIR1bits.TXIF);]]',0],['[[SPBRG = …]]',1],['[[TXEN = 1]]',2],['[[SPEN = 1]]',2]]}
]},
{id:'can',l:7,w:'w7',t:'CANLab: when five ECUs talk at the same time',h:'The professor’s CAN simulator that runs in the browser, and a DBC file.',f:'CANLabStudio and Simulink / 7_CAN_BUS_1',b:[
{flow:[['Database','Add a message: ID, length, signals. Export it as a DBC.'],['Network','Assign a message to each ECU; set the period and the start delay.'],['Send simultaneously','Let them all talk at the same time and watch the **arbitration**.'],['Trace','Which frame passed, and when?'],['Signals','The raw bytes, already converted to real values.']]},
{mini:'The IDs are 100, 200, 300, 400. They all start at the same time. Who wins?',o:[['400','The first 1 (recessive) of a large ID is overwritten earlier.'],['100','The smallest ID has the highest priority. It keeps sending the dominant 0 the longest.'],['There is a collision, all of them are lost','In CAN the loser **goes quiet and waits**, the data is not corrupted.']],a:1},
{code:`BO_ 100 Message_A: 4 Vector__XXX
 SG_ Signal_Step_Counter : 16|16@1+ (1,0) [0|65535] "N"
 SG_ Signal_PWM          :  0|16@1+ (1,0) [0|65535] "N"
BO_ 400 Message_D: 2 Vector__XXX
 SG_ Signal_Triangle : 8|8@1- (1,0) [-128|127] ""
 SG_ Signal_Random   : 0|8@1+ (1,0) [0|255] "degC"`,cap:'CANExplorerDatabase.dbc (shortened)'},
{sol:'Read the bytes',txt:`ID 100, bytes: F4 01 0A 00

PWM: 16 bits from bit 0, little-endian → 0x01F4 = ⟦500⟧

Step_Counter: 16 bits from bit 16 → 0x000A = ⟦10⟧

ID 400, bytes: 14 FE

Random = 0x14 = ⟦20 degC⟧, Triangle = 0xFE = ⟦−2⟧`,n:['[[@1]] is little-endian: the low byte comes first, swap the order when you join them.','Bytes 2 and 3.','[[@1+]] is unsigned.','[[@1-]] is **signed**: 0xFE is −2 in two’s complement.']},
{key:'Do not miss the sign character',why:'The same 0xFE is 254 with [[+]] and −2 with [[-]]. A single character changes the whole meaning.',ex:'“The dashboard shows 254 instead of −2.” → the signal was defined/read as unsigned.'}
]},
{id:'rtos',l:9,w:'w9',t:'Four FreeRTOS examples',h:'Demo, mutex, semaphore, queue: the difference in one line.',f:'dSPIC33 / OS_Examples / Demo',b:[
`The four projects have the same skeleton. Learn it first, then look only at the **difference**.`,
{sol:'The skeleton they all share',code:`void vTask1(void *pvParameters) {
  ⟦for (;;)⟧ {
    LATBbits.LATB0 ⟦^=⟧ 1;
    ⟦vTaskDelay(pdMS_TO_TICKS(500));⟧
  }
}
int main(void) {
  TRISBbits.TRISB0 = 0;
  TRISBbits.TRISB1 = 0;
  ⟦xTaskCreate⟧(vTask1, "Task1", 128, NULL, 1, NULL);
  xTaskCreate(vTask2, "Task2", 128, NULL, 1, NULL);
  ⟦vTaskStartScheduler();⟧
  while (1);
}`,n:['A task never ends. If it returns, the system crashes.','XOR 1: toggle it.','**Sleep** for 500 ms, leave the CPU to others.','Register the task; it does not run yet.','Hand control over to FreeRTOS. Normally the [[while(1)]] below it is never reached.']},
{tbl:[['Project','Added to the skeleton','What do you gain?'],['**demo**','Nothing','Two LEDs, 500 and 1000 ms, independent'],['**mutex**','[[Take → sharedCounter++ → Give]]','The counter is not corrupted'],['**semaphore**','The same, but with a binary semaphore','It works; for protection the right tool is the mutex'],['**queue**','[[xQueueSend / xQueueReceive]]','Data is carried safely, Task2 wakes up when data arrives'],['**queue_automotive**','The same code, rpm data','AUTOSAR equivalent: IOC queue mode, fixed in the ARXML']]},
{run:'semaphore project: the forgotten first Give',code:`xSemaphore = xSemaphoreCreateBinary();
// xSemaphoreGive(xSemaphore);   <-- deleted
vTaskStartScheduler();

/* Task1 */ xSemaphoreTake(xSemaphore, portMAX_DELAY);
            sharedCounter++;
            xSemaphoreGive(xSemaphore);
/* Task2 */ xSemaphoreTake(xSemaphore, portMAX_DELAY);`,s:[[1,'A binary semaphore is created **empty**.',{semaphore:'empty',Task1:'-',Task2:'-',sharedCounter:'0'}],[2,'In the project there is a Give here. We deleted it, let’s see what happens.',{}],[3,'The tasks started.',{Task1:'Ready',Task2:'Ready'}],[5,'There is nothing to take. Task1 waits.',{Task1:'Blocked'}],[8,'Task2 waits too.',{Task2:'Blocked'}],[7,'Only a task that gets past Take can call Give. Nobody could get past it. **Locked forever.** The counter stays at 0, the LEDs change once and stop.',{}]]},
{mini:'Do you need to write the same line in the **mutex** project?',o:[['Yes','A mutex is created full, it is ready to use.'],['No','[[xSemaphoreCreateMutex()]] creates it in a state where it can be taken.']],a:1},
{sort:'Put each piece of code into its project',b:['mutex','queue','semaphore'],i:[['[[xSemaphoreCreateMutex()]]',0],['[[xQueueCreate(5, sizeof(int))]]',1],['[[xSemaphoreCreateBinary()]]',2],['Passes the address with [[&msg]]',1],['One Give at the start is a must',2]]},
{key:'What is missing in the projects?',why:'None of them has a **NULL check** for [[xMutex]] or [[xQueue]], and all of them use [[portMAX_DELAY]]. Good for teaching, not for a vehicle. The “safe queue” example on the slide closes exactly these gaps.',ex:'It is very likely that the professor gives the queue project and says “list what is missing for automotive use and fix it”.'}
]},
{id:'dem',l:14,w:'w14',t:'Fault counter: DEM and FIM',h:'Why does a fault that is set in 3 ms not clear in 3 ms?',f:'dSPIC33 / DEM_FIM',b:[
`The program imitates a sensor that is healthy for 1 second and faulty for 1 second. **DEM** decides that there is a fault, **FIM** chooses which function may run.`,
{run:'The fault came, then went away',code:`if (fault) {
  if (debounce < 255) debounce++;
  if (!active && debounce >= DEM_UP_TH) {   // 3
    active = 1;  dtc = 1;
  }
} else {
  if (debounce > 0) debounce--;
  if (active && debounce == 0) {
    active = 0;  dtc = 0;
  }
}
allow_fan    = (dtc == 0);
allow_backup = (dtc == 1);`,s:[[7,'Everything is fine.',{ms:'999',fault:'0',debounce:'0',dtc:'0',allow_fan:'1',allow_backup:'0'}],[2,'The first faulty sample. Maybe it is noise, do not believe it yet.',{ms:'1000',fault:'1',debounce:'1'}],[2,'The second.',{ms:'1001',debounce:'2'}],[4,'The third: now it is a **fault**. The DTC was written.',{ms:'1002',debounce:'3',dtc:'1'}],[12,'FIM: the cooling fan is **forbidden**, the backup pump is **allowed**.',{allow_fan:'0',allow_backup:'1'}],[2,'The fault lasts 1 second. The counter keeps climbing and stops at 255.',{ms:'1999',debounce:'255'}],[7,'The sensor recovered. The counter goes back down, but **from 255**.',{ms:'2000',fault:'0',debounce:'254'}],[9,'It took 255 ms to reach zero. Only now was the DTC cleared.',{ms:'2254',debounce:'0',dtc:'0'}],[12,'The permissions are back to what they were.',{allow_fan:'1',allow_backup:'0'}]]},
{fix:'The comment says “clear after 3 healthy samples, symmetric” and [[DEM_DOWN_TH 3]] is defined, but this constant **is not used anywhere**. Because the counter climbs to 255, clearing takes 255 ms. To be really symmetric, the counter must be stopped at [[DEM_UP_TH]]: [[if (debounce < DEM_UP_TH) debounce++;]]'},
{mini:'What would happen without the check [[if (debounce < 255)]]?',o:[['The counter would become 256','A uint8_t holds at most 255.'],['After 255 it goes back to 0','Overflow. The counter goes to zero while the fault is still there, and the logic gets confused.']],a:1},
{key:'Why is there a debounce?',why:'There is a lot of noise in a vehicle. If you switch on the lamp after a single bad sample, the person driving stops believing the lamp. But if you wait too long, you exceed the **FTTI**. The threshold is chosen between the two.',ex:'This code is given with “FTTI 10 ms, sampling 5 ms. Is a threshold of 3 suitable?” → 3 × 5 = 15 ms, no.'}
]},
{id:'entegre',l:8,w:'w8',nc:1,t:'AUTOSAR-style projects and testing',h:'Button, LED, UART: who talks to whom?',f:'dSPIC33 / 8_Autosar…, 11_DCDC…, Unit_Testing…',b:[
`According to the announcement, you **will not be asked to write code** from these projects. It is enough to know what they explain.`,
{flow:[['SWC_Button_Reader','Reads the button, writes to the RTE: **sender**.'],['RTE','[[buttonState]] lives here. The post office of the software.'],['SWC_LED_Handler','Reads from the RTE (**receiver**), calls the LED driver (**client-server**).'],['SWC_UART_Logger','Reads the same value, reports it on the serial port.'],['SchM','Calls the three runnables one after the other.']]},
{key:'What the professor admits in the code',why:'Button_Reader and UART_Logger call the MCAL/BSW function **directly**. The comment says it openly: in real AUTOSAR an SWC cannot do this, everything must go through the RTE.',ex:'“Which arrows in this architecture break the rule? Why is that a problem?”'},
{more:'TaskScheduler: a nice use of function pointers',b:['This part strengthens the C lesson (function pointer + struct).',{code:`typedef struct {
  TaskFunction task;          // which function?
  unsigned int period_ms;     // every how many ms?
  unsigned int counter_ms;    // how many ms passed?
} TaskControlBlock;

if (taskList[i].counter_ms >= taskList[i].period_ms) {
  taskList[i].counter_ms = 0;
  taskList[i].task();         // call the function in the table
}`,cap:'TaskScheduler.c (shortened)'},'The button and the LED run every 10 ms, the UART every 100 ms. Adding a new task means adding one row to the table. In the project [[DelayMs]] is never called; so the “1 ms tick” really advances at the speed of the loop.']},
`### The unit test project`,
{img:'12-38',cap:'Under test: PWM duty',x:'[[Pwm_MCAL_SetDuty_01]] is given 0.25 / 0.0 / 1.0, and the result is checked with **assert**.\n\n0 and 1 must be **clamped** to the limits 0.01 and 0.95.'},
{mini:'Why are 0.0 and 1.0 tried in particular?',o:[['Round numbers are easy','We are looking for risk, not for what is easy.'],['Errors show up at the limits','Boundary test: if the clamp does not work, the high-side never turns off.']],a:1},
{fix:'main.c says 100 µs, SchM.c says 200 kHz, and Autosar_Cfg.h says [[PWM_FREQ_HZ = 100000]] (100 kHz, 10 µs). Only the last one is the value that is really used.'}
]}
];
EE.labIds=l=>l.b.map((x,i)=>x.run||x.mini||x.sort?`m.lab.${l.id}.${i}`:0).filter(Boolean);
})();
