/* otomatik uretildi: tools/build.py */
/* C ağırlıklı hikâyeler + Ders 2–3 soruları. s/q İngilizce, st/qt Türkçe. ot: seçeneklerin Türkçesi */
EE.exam=[
{id:'flasher',l:[6],c:1,k:'proje',t:'The indicator that blinks like a disco',tt:'',tr:'Timer1 preload calculation, completing the ISR, a forgotten flag.',
s:'You are an intern at a lighting supplier. The turn indicator must change its state every **500 ms**. The microcontroller is a PIC18 with **Fosc = 1 MHz**. Timer1 is 16 bits wide and uses a **1:8** prescaler. One instruction cycle is 4 oscillator periods. Timer1 shall create an interrupt every **100 ms**.',
st:'',p:[
{t:'fill',pt:6,q:'Calculate the preload value.',qt:'',txt:'One tick = 8 × 4 / 1 MHz = ⟦32⟧ µs\n\nTicks in 100 ms = ⟦3125⟧\n\nPreload = 65536 − ticks = ⟦62411⟧',bw:['Prescaler 8 × 4 clock pulses per instruction ÷ 1 000 000. That means 31 250 ticks per second.','100 ms = 100 000 µs. Each tick is 32 µs: 100 000 / 32.','The counter overflows at 65536. If you start it 3125 steps before that, the alarm rings after 3125 ticks.'],ref:'L6 p.49–53; project: PWM Timer'},
{t:'fill',pt:9,q:'Complete the program.',qt:'',code:`#define PRELOAD 62411u
⟦volatile⟧ uint8_t blink = 0;
uint8_t n = 0;

void ⟦__interrupt()⟧ ISR(void) {
  if (PIR1bits.TMR1IF) {
    TMR1 = ⟦PRELOAD⟧;
    PIR1bits.TMR1IF = ⟦0⟧;
    if (++n >= ⟦5⟧) {                // 5 x 100 ms
      n = 0;
      blink = !blink;
    }
  }
}

void main(void) {
  TRISDbits.TRISD0 = ⟦0⟧;            // output
  T1CONbits.T1CKPS = 0b11;         // 1:8
  T1CONbits.TMR1CS = 0;
  TMR1 = PRELOAD;
  T1CONbits.TMR1ON = 1;
  PIE1bits.TMR1IE = 1;
  INTCONbits.⟦PEIE⟧ = 1;             // peripheral interrupts
  INTCONbits.⟦GIE⟧ = 1;              // main switch
  while (1) {
    LATDbits.LATD0 = blink;
  }
}`,bw:['The ISR changes it, main reads it. volatile means “read it from memory every time”.','We tell the compiler “the hardware will call this”.','When the timer overflows, it starts from 0. If you do not load it again, the next interval is 2.1 seconds, not 100 ms.','Silence the alarm. The next question asks exactly about this.','We want 500 ms and we have steps of 100 ms: 5 of them.','TRIS: 0 = Output.','Timer1 is a peripheral; this is the second switch.','The main switch for all interrupts.'],ref:'L6 p.70–78; project: PWM Timer'},
{t:'open',pt:5,q:'In the first prototype the line that clears `TMR1IF` was missing. Explain why the main loop never ran.',qt:'',ans:'The flag stays at **1**. When the ISR returns, the hardware sees a pending interrupt and **enters the ISR again immediately**. The CPU spends all its time in the ISR, so `main()` never gets CPU time. The flag must be cleared in the ISR.',pts:['The flag stays 1','The ISR is entered again as soon as it ends','No CPU time is left for main'],hints:['The doorbell button is stuck. You open the door and sit down again: what happens?'],ref:'L6 p.74–77'}]},

{id:'headlight',l:[4,6],c:1,t:'The wiper switches off the headlights',tt:'',tr:'A plain assignment to a register clears the neighboring bits. Write a bit mask.',
s:'It is night and it starts to rain. The driver switches on the wiper and **the headlights go off**. The headlight relay is connected to **RB3** and the wiper relay to **RB4**. The wiper function contains only one line:\n\n[[LATB = 0x10;]]',
st:'',p:[
{t:'open',pt:4,q:'What is the cause of the problem?',qt:'',ans:'`LATB = 0x10` writes **all eight bits** of the register. Bit 4 (wiper) becomes 1, but **bit 3 (headlight) is overwritten with 0**. Only one bit should be changed: `LATB |= (1 << 4)`.',pts:['The assignment writes all 8 bits','Bit 3 is cleared','Only the relevant bit should change (|=)'],hints:['Write 0x10 in binary: 0001 0000. What is in bit 3?'],ref:'L4 p.17–18; L6 p.36–38'},
{t:'fill',pt:6,q:'LATB is 0b00001000 at the beginning. Follow the program.',qt:'',txt:'[[LATB |= (1 << 4);]] → 0x⟦18⟧\n\n[[LATB &= ~(1 << 3);]] → 0x⟦10⟧\n\n[[LATB ^= 0x11;]] → 0x⟦01¦1⟧',bw:['OR only adds: 0000 1000 | 0001 0000 = 0001 1000.','~(1<<3) = 1111 0111. With AND only bit 3 is cleared: 0001 0000.','XOR flips the marked bits. Bit 4: 1→0, bit 0: 0→1.'],ref:'L4 p.17–18; L3 p.7–8'},
{t:'write',pt:10,q:'Write a function that sets or clears **one** bit of a register and leaves the other bits unchanged.',qt:'',starter:`void write_bit(volatile uint8_t *reg, uint8_t bit, bool on) {

}`,checks:[['Checks the value of [[on]]',/if\(!?on|on\?|on==/],['Accesses the register with [[*reg]]',/\*reg/],['Mask: [[1 << bit]]',/1u?<<bit/],['Sets to 1 with OR',/\|=|\*reg=\*reg\|/],['Clears to 0 with AND + NOT',/&=~|&~|&\(~/],['No plain assignment',c=>!/\*reg=\(?1u?<<bit\)?;/.test(c)&&/\*reg/.test(c)]],sol:`void write_bit(volatile uint8_t *reg, uint8_t bit, bool on) {
  if (on) {
    *reg |= (1u << bit);
  } else {
    *reg &= ~(1u << bit);
  }
}`,walk:[['What do we have?','[[reg]] is an **address**: which register we will change. [[bit]]: the number of the bit. [[on]]: should we make it 1 or 0?'],['What is a mask?','Think of a stencil: there is a hole only at the place that will change. [[1 << 4]] = 0001 0000. The hole is at bit 4.','(1u << bit)'],['There are two ways','Switching on and switching off need different operations. So let us ask first.','if (on) {\n\n} else {\n\n}'],['Switch on: OR','“1 if either the old value or the mask is 1.” The bits that were 1 stay 1, and the one in the hole also becomes 1. To reach the value at the address, use [[*reg]].','*reg |= (1u << bit);'],['Switch off: AND + inverted mask','[[~]] inverts the mask: 1110 1111. With AND, a place with 1 stays as it was, a place with 0 is **cleared**.','*reg &= ~(1u << bit);'],['Why void?','We do not return a result, we change the register directly. This is also why we take an address.']],ref:'L4 p.17–18; L5 p.9–23'}]},

{id:'seat-swap',l:[5],c:1,t:'The seat that forgets its driver',tt:'',tr:'swap does not work: a copy of the value versus the address. Pointer tracing.',
s:'A seat module stores two positions. When the driver changes, a function shall exchange them. It compiles without a warning, but **nothing changes**:\n\n[[void swap(int a, int b) { int t = a; a = b; b = t; }]]\n\n[[swap(seat1, seat2);]]',
st:'',p:[
{t:'open',pt:4,q:'Why do `seat1` and `seat2` not change?',qt:'',ans:'C passes arguments **by value**. The function gets **copies** `a` and `b` on its own stack, exchanges the copies, and the copies disappear when the function returns. To change the originals the function needs their **addresses** (pointers).',pts:['Call by value: a copy arrives','The copies disappear when the function ends','An address / pointer is needed'],hints:['If you write on a photocopy of a document, does the original change?'],ref:'L4 p.45–47'},
{t:'write',pt:9,q:'Correct the function and write the call.',qt:'',starter:`void swap(int a, int b) {
  int t = a;
  a = b;
  b = t;
}

// call:
swap(seat1, seat2);`,checks:[['The parameters are pointers',/swap\(int\*\w+,int\*\w+\)/],['Saves the old value using the star',/=\*\w+;/],['Writes to the value at the address',/\*\w+=\*\w+;/],['Writes the saved value back',/\*\w+=t(e?mp)?;|\*\w+=[a-z]\w*;/],['Passes addresses in the call',/swap\(&seat[12],&seat[12]\);/]],sol:`void swap(int *a, int *b) {
  int t = *a;
  *a = *b;
  *b = t;
}

// call:
swap(&seat1, &seat2);`,walk:[['Idea','Let us give **the address of the house**, not a photocopy. The function goes to the house and swaps the things itself.'],['Parameters','[[int *a]] = “a is the address of an int”.','void swap(int *a, int *b) {\n}'],['Why a third box?','To swap what is in two glasses you need an empty glass. First pour the first one into it.','int t = *a;'],['Pour the second into the first glass','[[*a]] = “the value at address a”. If you forget the star, you swap the addresses, not the values.','*a = *b;'],['Pour the saved one into the second','','*b = t;'],['The call','To pass an address, use [[&]].','swap(&seat1, &seat2);']],ref:'L4 p.45–47'},
{t:'fill',pt:7,q:'What are the final values?',qt:'',pre:`int x = 5, y = 9;
int *p = &x;
*p = 7;
p = &y;
*p += x;`,precap:'C',txt:'x = ⟦7⟧, y = ⟦16⟧. p → ⟦y¦&y⟧',bw:['p first pointed to x, and 7 was written there.','p now points to y: 9 + 7.','The last assignment is [[p = &y]].'],ref:'L5 p.9–23'}]},

{id:'broken-ntc',l:[6,14],c:1,k:'proje',t:'Minus infinity degrees',tt:'',tr:'Division by zero when the NTC cable breaks. Calculation + safe function.',
s:'A motor temperature is measured with an **NTC to ground** and a 10 kΩ resistor to 5 V. The software uses\n\n[[Rntc = Vo * Rp / (VDD - Vo);]] and [[T = (35000 - Rntc) / 925;]]\n\nIn a test vehicle the sensor cable breaks. The display shows a huge negative temperature and **the fan stops**.',
st:'',p:[
{t:'fill',pt:5,q:'First the normal case: Vo = 2.5 V.',qt:'',txt:'Rntc = ⟦10000¦10k¦10⟧ Ω\n\nT = ⟦27¦27.03¦27.0⟧ °C',bw:['2.5 × 10000 / (5 − 2.5). The voltage is in the middle, so the two resistors are equal.','(35000 − 10000) / 925 ≈ 27.'],ref:'L14 p.32; project: ANA Read'},
{t:'open',pt:5,q:'What happens to `Vo` and to the calculation when the cable breaks?',qt:'',ans:'No current flows through the 10 kΩ resistor, so there is no voltage drop and **Vo = 5 V = VDD**. The denominator `VDD − Vo` becomes **zero** (division by zero), Rntc goes to infinity and T to a huge negative number. The software believes the motor is cold and stops the fan: an **undetected sensor fault**.',pts:['No current, Vo = 5 V','Denominator 0: division by zero','The fault is taken for “cold” and is not detected'],hints:['No current flows through a broken wire. Is there a voltage drop across a resistor without current?'],ref:'L14 p.31–32'},
{t:'write',pt:10,q:'Write `safe_temperature()`. A voltage below **0.2 V** or above **4.8 V** means a sensor fault: set `sensorFault = true` and return **150.0** (worst case, the fan runs). Otherwise set it to false and return `calc_Temperature(10000.0f, 5.0f, vo)`.',qt:'',starter:`bool sensorFault = false;

float safe_temperature(float vo) {

}`,checks:[['Lower limit 0.2',/vo<=?0?\.2|0?\.2f?>=?vo|vo>=?0?\.2/],['Upper limit 4.8',/vo>=?4\.8|4\.8f?<=?vo|vo<=?4\.8/],['OR / AND is correct',c=>/vo<=?0?\.2f?\)?\|\|\(?vo>=?4\.8|vo>=?4\.8f?\)?\|\|\(?vo<=?0?\.2|vo>=?0?\.2f?\)?&&\(?vo<=?4\.8|vo<=?4\.8f?\)?&&\(?vo>=?0?\.2/.test(c)||(c.match(/if\(/g)||[]).length>=2],['Fault flag',/sensorFault=true/],['Returns 150',/return150/],['In the normal case the flag is false',c=>(c.match(/sensorFault=false/g)||[]).length>=2],['Calls the calculation function',/calc_Temperature\(/]],sol:`bool sensorFault = false;

float safe_temperature(float vo) {
  if (vo < 0.2f || vo > 4.8f) {
    sensorFault = true;
    return 150.0f;
  }
  sensorFault = false;
  return calc_Temperature(10000.0f, 5.0f, vo);
}`,walk:[['Rule: ask first, then calculate','Check **before** you divide. If you check afterwards, it is too late.'],['Which voltages are impossible?','A healthy NTC gives neither exactly 0 V nor exactly 5 V. Close to 0 means a short circuit, close to 5 means a broken wire.'],['If one is enough, use “or”','Use [[||]]. With [[&&]] you would wait for the value to be smaller than 0.2 and larger than 4.8 at the same time: that never happens.','if (vo < 0.2f || vo > 4.8f) {\n}'],['What do we do on a fault?','Raise the flag and act **as if it were hot**. A fan that runs for nothing makes noise; a fan that does not run burns the engine.','sensorFault = true;\nreturn 150.0f;'],['return ends the function','So there is no need to write else. If we got down here, the value is fine.','sensorFault = false;\nreturn calc_Temperature(10000.0f, 5.0f, vo);']],ref:'L14 p.19–21, 31–32; project: ANA Read'}]},

{id:'window-pinch',l:[4,5,6],c:1,t:'The window that pinches fingers',tt:'',tr:'switch-case, a forgotten break, a state machine with enum.',
s:'An electric window has three states: STOP, UP and DOWN. A customer reports that a child’s finger was pinched and the window **did not open although the DOWN button was pressed**. The door control unit runs this code every 10 ms.',
st:'',p:[
{t:'bug',pt:6,q:'Find the line after which something is missing.',qt:'',code:`typedef enum { STOP, UP, DOWN } WinState;

void drive(WinState s) {
  switch (s) {
    case UP:
      motor_up();
      break;
    case DOWN:
      motor_down();
    case STOP:
    default:
      motor_off();
      break;
  }
}`,bad:{9:'[[break]] is missing. After DOWN the program **falls** into STOP below it (fall-through): the motor is switched off as soon as it is switched on, and the window does not go down.'},hints:['Where does each case end in a switch?','Without break the program falls into the next case.'],ref:'L4 p.34'},
{t:'write',pt:14,q:'Write the state logic. Rules in this order: (1) if the window goes UP and `pinch` is true, the next state is DOWN; (2) UP button → UP; (3) DOWN button → DOWN; (4) otherwise STOP.',qt:'',starter:`WinState next_state(WinState s, bool btnUp, bool btnDown, bool pinch) {

}`,checks:[['Pinching only in UP: [[s == UP && pinch]]',/s==UP&&\(?pinch|pinch(==true)?\)?&&\(?s==UP|if\(s==UP\)\{?if\(pinch|caseUP:if\(pinch/],['DOWN when something is pinched',/pinch[^;]*\{?(return|s=|\w+=)DOWN/],['Pinch check **before** the buttons',c=>c.indexOf('pinch',c.indexOf('{'))<c.indexOf('btnUp',c.indexOf('{'))&&c.indexOf('pinch',c.indexOf('{'))>0],['Up button',c=>/btnUp[^;]*(return|\w+=|\?)UP/.test(c.slice(c.indexOf('{')))],['Down button',c=>/btnDown[^;]*(return|\w+=|\?)DOWN/.test(c.slice(c.indexOf('{')))],['STOP by default',/(return|=)STOP;/],['Returns a state',/return/]],sol:`WinState next_state(WinState s, bool btnUp, bool btnDown, bool pinch) {
  if (s == UP && pinch) {
    return DOWN;
  }
  if (btnUp) {
    return UP;
  }
  if (btnDown) {
    return DOWN;
  }
  return STOP;
}`,walk:[['What does this function do?','It looks at the present state and the inputs and answers the question “what should happen in 10 ms?”. It does not drive the motor itself; drive() does that.'],['What was enum again?','STOP, UP, DOWN are really 0, 1, 2. We gave them names so that the reader understands.'],['Why does the order matter?','The driver may still be pressing the up button. If you check the button first, the finger is crushed. **Safety is always the first question.**'],['Rule 1','Two conditions together: it is moving up **and** something is pinched.','if (s == UP && pinch) {\n  return DOWN;\n}'],['Why does return help?','When return is reached, the function ends. The rules below are not checked at all: pinching wins.'],['Rules 2 and 3','','if (btnUp)   return UP;\nif (btnDown) return DOWN;'],['Rule 4','If we got this far, no button is pressed. When in doubt, stop.','return STOP;']],ref:'L4 p.27–34; L5 p.81–86'}]},

{id:'dimmer',l:[6,4],c:1,k:'proje',t:'Full power, dim light',tt:'',tr:'35% instead of 100% because of a 16-bit overflow. PWM counter.',
s:'A workshop lamp is dimmed with a potentiometer. The 10-bit ADC gives 0 to 1023. The lamp becomes brighter up to about 64 % of the way. Then it suddenly gets dark, and at the end position it is only at **35 %**. `unsigned int` has 16 bits.\n\n[[pwm_duty = (adc_val * 100) / 1023;]]',
st:'',p:[
{t:'fill',pt:6,q:'Show with numbers what happens at the end position (1023).',qt:'',txt:'1023 × 100 = ⟦102300⟧\n\nStored in 16 bits (the remainder): ⟦36764⟧\n\nDuty = (stored value) / 1023 = ⟦35⟧ %',bw:['Plain multiplication.','16 bits hold at most 65535; at 65536 they start again from zero. 102300 − 65536.','Integer division, everything after the decimal point is dropped.'],ref:'L4 p.10–12; project: duty cycle'},
{t:'write',pt:6,q:'Write the correct conversion. Limit the result to 100.',qt:'',starter:`uint8_t adc_to_duty(uint16_t adc) {

}`,checks:[['Converts to 32 bits before multiplying',/\((uint32_t|unsignedlong(int)?|long|int32_t|float)\)\(?adc|100(UL|L|\.0f?|ul)\*adc|adc\*100(UL|L|\.0f?|ul)|(uint32_t|unsignedlong)\w+=adc/],['Multiplies by 100',/100/],['Divides by 1023',/\/1023/],['Limit check',/>=?100|>1023|<=?100|<=?1023/],['Returns the result',/return/]],sol:`uint8_t adc_to_duty(uint16_t adc) {
  uint32_t d = ((uint32_t)adc * 100) / 1023;
  if (d > 100) {
    d = 100;
  }
  return (uint8_t)d;
}`,walk:[['Where is the problem?','The product must fit somewhere as an **intermediate result**. 102300 does not fit into the 16-bit glass, so it overflows.'],['A bigger glass','[[(uint32_t)adc]] puts the number into a 32-bit glass. This must be done **before** the multiplication; a bigger glass does not help after it has already overflowed.','((uint32_t)adc * 100)'],['Divide at the very end','If you divide first (adc / 1023), you almost always get 0 (1 only when adc = 1023), because integer division drops everything after the decimal point.','uint32_t d = ((uint32_t)adc * 100) / 1023;'],['Seat belt','','if (d > 100) d = 100;'],['Result','Between 0 and 100, it easily fits into 8 bits.','return (uint8_t)d;']],ref:'L4 p.10–16; project: duty cycle'},
{t:'fill',pt:8,q:'Complete the software PWM that is called from a timer interrupt.',qt:'',code:`#define STEPS 100
volatile uint8_t pwm_duty = 30;      // 30 %
static uint8_t cnt = 0;

void pwm_tick(void) {
  cnt⟦++⟧;
  if (cnt >= ⟦STEPS¦100⟧) {
    cnt = ⟦0⟧;
  }
  if (cnt ⟦<⟧ pwm_duty) {
    LATBbits.LATB0 = 1;
  } else {
    LATBbits.LATB0 = ⟦0⟧;
  }
}`,bw:['One step on every tick.','100 steps = one period.','Go back to the start, a new period.','On for 30 steps, from 0 to 29: exactly 30%. With [[<=]] it would be 31 steps.','Off for the rest of the period.'],ref:'L6 p.50, 58–60; project: duty cycle'}]},

{id:'three-jobs',l:[6],c:1,k:'proje',t:'One timer, three jobs',tt:'',tr:'Take the ADC out of the ISR and hand it to main with a flag. Why volatile?',
s:'A small ECU has no RTOS. Timer0 calls its ISR every **1 ms**. Task1 must run every 1 ms, Task2 every **4 ms**, and the ADC must be read every **6 ms**. A colleague wrote `digital = ADC_Read(0);` directly inside the ISR. Since then the 1 ms LED signal **jitters** and some UART bytes are lost.',
st:'',p:[
{t:'open',pt:5,q:'Explain the cause and state the general rule for an ISR.',qt:'',ans:'`ADC_Read` **waits** in a loop until the conversion is finished. While the ISR waits, other interrupts and the main program are **blocked**, so Task1 is delayed and UART bytes are overwritten. Rule: an ISR must be **short**: clear the flag, save the data or **set a flag**, and do the long work in `main()`.',pts:['ADC_Read waits (polling)','If the ISR gets long, other interrupts are delayed','Short ISR: raise a flag, let main do the work'],hints:['You went to open the door and chatted there for half an hour. What about the food on the stove?'],ref:'L6 p.63–78; project: Task Scheduling'},
{t:'fill',pt:11,q:'Complete the corrected program (Fosc = 8 MHz, prescaler 1:8 → 1 tick = 4 µs).',qt:'',code:`⟦volatile⟧ uint8_t adc_pending = 0;
uint8_t div2 = 0, divAdc = 0;
unsigned int digital;

void __interrupt() Timer0_ISR(void) {
  if (INTCONbits.TMR0IF) {
    INTCONbits.⟦TMR0IF⟧ = 0;
    TMR0H = 0x⟦FF⟧;                 // preload = 65536 - 250
    TMR0L = 0x⟦06¦6⟧;

    Task1();

    if (++div2 >= ⟦4⟧) {
      div2 = ⟦0⟧;
      Task2();
    }
    if (++divAdc >= ⟦6⟧) {
      divAdc = 0;
      ⟦adc_pending⟧ = 1;             // leave a note for main
    }
  }
}

void main(void) {
  init();
  while (1) {
    if (adc_pending) {
      adc_pending = ⟦0⟧;
      digital = ADC_Read(0);
    }
  }
}`,bw:['The ISR writes, main reads.','Clear the flag.','1 ms / 4 µs = 250 ticks. 65536 − 250 = 65286 = 0xFF06. The high byte is FF.','The low byte is 06.','4 × 1 ms.','If you do not reset it, it runs every ms after 4.','6 × 1 ms.','Do not do the long job here, leave a note.','You have read the note, now erase it. If you do not, the ADC is read in every loop.'],ref:'L6 p.70–78; project: Task Scheduling'},
{t:'mcq',pt:4,q:'`volatile` is removed from `adc_pending`. With optimization switched on the ADC is never read. Why?',qt:'',o:['The compiler sees no change in main and may keep the old value in a register','The variable is deleted from RAM','The interrupt is disabled','The ADC needs a volatile channel'],ot:['','','',''],a:0,why:'volatile means “this value can change while you are not looking, so read it from memory every time”.',hints:['Does the compiler know who calls the ISR?'],ref:'L4 p.25; L6 p.70'}]},

{id:'endian-speed',l:[3,5,7],c:1,k:'proje',t:'64 783 km/h',tt:'',tr:'Little and big endian, swapping bytes, union.',
s:'A gateway connects an engine ECU (**little-endian**) to a new display (**big-endian**). The engine ECU sends the 16-bit value **4093**, byte by byte, lowest address first. The display shows **64783**. The CAN bus works perfectly.',
st:'',p:[
{t:'fill',pt:7,q:'Show how the number is stored and why 64783 appears.',qt:'',txt:'4093 = 0x⟦0FFD¦FFD⟧\n\nLittle-endian: 1st address 0x⟦FD⟧, 2nd address 0x⟦0F¦F⟧\n\nBig-endian: 1st address 0x⟦0F¦F⟧, 2nd address 0x⟦FD⟧\n\nThe display reads FD 0F with the high byte first: 0x⟦FD0F⟧ = 64783',bw:['4096 − 3 = 0x1000 − 3 = 0x0FFD.','Little: the **less** significant byte first.','Then the high byte.','Big: the **more** significant byte first.','Then the low one.','The same two bytes, read in reverse order. 253·256 + 15.'],ref:'L3 p.17–19'},
{t:'write',pt:7,q:'Write a function that exchanges the two bytes of a 16-bit value.',qt:'',starter:`uint16_t swap16(uint16_t v) {

}`,checks:[['Shifts left by 8',/v(&0x0?0?FF\)?)?<<8|\*256/i],['Shifts right by 8',/v(&0xFF00\)?)?>>8|\/256/i],['Combines the two',/\||\+/],['Returns the result',/return/]],sol:`uint16_t swap16(uint16_t v) {
  return (uint16_t)((v << 8) | (v >> 8));
}`,walk:[['Draw the picture','v = [0F][FD]. What we want is [FD][0F].'],['Move the right one to the left','When you shift left by 8 bits, FD moves to the upper half and the lower half is filled with 0: [FD][00].','v << 8'],['Move the left one to the right','When you shift right by 8 bits, 0F moves down to the lower half: [00][0F].','v >> 8'],['Put one on top of the other','The full place of one is the empty place of the other. OR combines them: [FD][0F].','return (uint16_t)((v << 8) | (v >> 8));']],ref:'L3 p.8, 17–19; L4 p.17'},
{t:'fill',pt:6,q:'Another solution with a union: send the high byte first (little-endian microcontroller).',qt:'',code:`⟦union⟧ Word {
  uint16_t value;
  uint8_t  b[⟦2⟧];
};

void send_big_endian(uint16_t v) {
  union Word w;
  w.value = v;
  uart_write(w.b[⟦1⟧]);          // high byte
  uart_write(w.b[⟦0⟧]);          // low byte
}`,bw:['A box whose members all share **the same place**.','16 bits = 2 bytes.','In little-endian the high byte is at the second address.','The low byte is at the first address.'],ref:'L5 p.75–80; project: LAB_8_d'}]},

{id:'uart-baud',l:[7,6],c:1,k:'proje',t:'The terminal speaks Chinese',tt:'',tr:'SPBRG calculation, symptom and sending a string.',
s:'A diagnostic board sends "OK" over UART. The terminal is set to **9600 baud**, but only strange symbols appear. The PIC18 runs at **Fosc = 8 MHz** with BRG16 = 1 and BRGH = 1. The baud rate is Fosc / (4 · (n + 1)). The code contains\n\n[[SPBRG = 51;   // 9600 baud]]',
st:'',p:[
{t:'fill',pt:6,q:'Check the comment.',qt:'',txt:'Real baud rate with n = 51 ≈ ⟦38462¦38461¦38460¦38461.5¦38500⟧\n\nn for 9600 = ⟦207⟧\n\nReal baud rate with this new n ≈ ⟦9615¦9615.4⟧',bw:['8 000 000 / (4 × 52).','8 000 000 / (4 × 9600) = 208.3; subtract one and round.','8 000 000 / (4 × 208). The error is 0.2%: no problem.'],ref:'L7 p.23–26; project: UART'},
{t:'open',pt:4,q:'Why does a wrong baud rate produce strange characters instead of nothing?',qt:'',ans:'UART has **no clock line**. The receiver detects the start bit and then **samples** the line with its own baud rate. At a different speed it samples at the **wrong moments** and reads other bits, so it shows other characters. Both sides need the same baud rate (tolerance about 10 % in the notes).',pts:['There is no shared clock line','The receiver samples at its own speed','A sample at the wrong moment = a wrong bit'],hints:['Imagine someone speaks fast and you try to write it down while listening slowly.'],ref:'L7 p.23–24'},
{t:'write',pt:10,q:'Write `UART_WriteString()`. Wait until `PIR1bits.TXIF` is 1 before each character, then write it to `TXREG`.',qt:'',starter:`void UART_WriteString(const char *s) {

}`,checks:[['Loop until the text ends',/while\(\*s(!=('\\0'|0))?\)|for\([^)]*(\*s|s\[i\])|while\(s\[i\]/],['Waits for TXIF',/while\(!PIR1bits\.TXIF\)|while\(PIR1bits\.TXIF==0\)/],['Writes to TXREG',/TXREG=(\*s|s\[i\])/],['Moves on to the next character',/s\+\+|\+\+s|i\+\+|\+\+i|s\+=1/],['Wait first, then write',c=>c.indexOf('TXIF')<c.indexOf('TXREG')&&c.indexOf('TXIF')>0]],sol:`void UART_WriteString(const char *s) {
  while (*s != '\\0') {
    while (!PIR1bits.TXIF) { }
    TXREG = *s;
    s++;
  }
}`,walk:[['What is a text in C?','Characters side by side with an invisible **0** at the end: ‘O’, ‘K’, ‘\\0’. The function receives only the address of the first letter.'],['Where do we stop?','We do not know the length, but we can see the 0 at the end. [[*s]] = “the letter I am pointing to now”.',"while (*s != '\\0') {\n}"],['Is the mailbox empty?','The UART sends one letter in about 1 ms. The CPU is much faster. TXIF = 1 means “the box is empty”. If you do not wait, you overwrite the letters.','while (!PIR1bits.TXIF) { }'],['Drop the letter in','','TXREG = *s;'],['Next letter','Move the pointer one step forward. If you forget this, it writes ‘O’ forever.','s++;']],ref:'L7 p.25–27; L5 p.24–45; project: UART'}]},

{id:'reset-loop',l:[6,14],c:1,k:'proje',t:'The ECU that restarts all day',tt:'',tr:'The watchdog time is shorter than the loop; why is feeding it inside an ISR wrong?',
s:'A seat-heater ECU restarts again and again. The watchdog timeout is **72 ms**. The main loop contains `__delay_ms(1000);` and then `CLRWDT();`. An engineer “solves” the problem by moving `CLRWDT()` into a 10 ms timer ISR. Now it never resets. Two weeks later a heater **stays on** because the main loop hangs, and nobody resets the ECU.',
st:'',p:[
{t:'open',pt:7,q:'Explain (i) the first resets and (ii) why the “solution” is dangerous.',qt:'',ans:'(i) The loop needs more than **1000 ms**, but the watchdog expects a signal within **72 ms**, so it resets the healthy ECU in every loop. (ii) A timer ISR keeps running even if `main()` **hangs**. It feeds the watchdog although the application is dead, so the fault is **hidden**. The watchdog must be serviced at the end of the main loop, after all work is done.',pts:['1000 ms > 72 ms','The ISR runs even if main hangs','The fault is hidden','Feeding must be at the end of the main loop'],hints:['What happens if you connect the watchman’s whistle to a machine that blows it automatically?'],ref:'L6 p.80–85; L14 p.35'},
{t:'fill',pt:9,q:'Correct the program. The watchdog period is about 4 ms × WDTPS, and WDTPS is a power of two. Choose the smallest value that is longer than the loop (1000 ms) **with at least 50 % margin**.',qt:'',code:`#pragma config WDT = ON
#pragma config WDTPS = ⟦512⟧

void main(void) {
  init();
  if (RCONbits.TO == ⟦0⟧) {        // was it a watchdog reset?
    heater_off();
    log_fault(WDT_RESET);
  }
  while (1) {
    read_temperature();
    control_heater();
    __delay_ms(1000);
    ⟦CLRWDT()⟧;                    // feed it at the end
  }
}`,bw:['256 → about 1024 ms: at the limit, no margin. 512 → about 2 s.','The TO bit works the other way round: after a watchdog reset it reads **0**.','After all the work is done. If one job gets stuck, the program cannot get here.'],ref:'L6 p.82–85; project: Watchdog'},
{t:'mcq',pt:4,q:'The program hangs in a loop that calls `CLRWDT()` continuously. Which watchdog mode detects it?',qt:'',o:['Window watchdog: a signal that comes too early is also a fault','Time-out watchdog','Brown-out reset','None'],ot:['','','',''],a:0,ref:'L6 p.88–91'}]},

{id:'parking',l:[5,4],c:1,t:'The parking sensor sees a ghost',tt:'',tr:'Array limits, integer division and finding the smallest value.',
s:'A parking assistant has **8** ultrasonic sensors. The distances (cm) are stored in `uint16_t d[8]`. A value of **0** means “no echo”. Sometimes the car brakes for an obstacle that does not exist, and the average is always rounded down.',
st:'',p:[
{t:'bug',pt:7,q:'Find the two wrong lines.',qt:'',code:`float average(const uint16_t d[]) {
  uint32_t sum = 0;
  for (uint8_t i = 0; i <= 8; i++) {
    sum += d[i];
  }
  float avg = sum / 8;
  return avg;
}`,bad:{3:'The last index of 8 elements is 7. With [[<=]] the program reads **d[8]**: a garbage value outside the array, the ghost obstacle. It should be [[i < 8]].',6:'Dividing two integers gives an integer; the decimals are lost **before** the value is assigned to the float. It should be [[sum / 8.0f]].'},hints:['The last element of an array with 8 elements is d[which number]?','How much is 7 / 2 in C?'],ref:'L5 p.2–8, 88; L4 p.15–16'},
{t:'write',pt:13,q:'Write a function that returns the **smallest valid** distance. Ignore zeros. If no sensor has an echo, return 0xFFFF.',qt:'',starter:`uint16_t min_distance(const uint16_t *d, uint8_t n) {

}`,checks:[['Starts with 0xFFFF',/=(0xFFFF|65535|UINT16_MAX)/i],['All elements: [[i < n]]',/i<n;|i!=n;|n--|i<=n-1;/],['Skips zero',/d\[i\](!=0|>0|==0)|\*\(d\+i\)(!=0|>0|==0)|if\(d\[i\]&&/],['Updates if the value is smaller',/d\[i\]<=?\w+|\w+>=?d\[i\]|\*\(d\+i\)<\w+/],['Stores the new smallest value',/\w+=(d\[i\]|\*\(d\+i\));/],['Returns the result',/return[a-zA-Z]\w*;/]],sol:`uint16_t min_distance(const uint16_t *d, uint8_t n) {
  uint16_t best = 0xFFFF;
  for (uint8_t i = 0; i < n; i++) {
    if (d[i] != 0 && d[i] < best) {
      best = d[i];
    }
  }
  return best;
}`,walk:[['How does a person do this?','They look at the cards one by one and keep “the smallest so far” in their hand. We will do the same.'],['What should the first card in your hand be?','If you start with 0, nothing can be smaller and it stays 0 forever. Start with the **largest** value; the first real measurement beats it. Also, if there is no measurement at all, we already have the required 0xFFFF.','uint16_t best = 0xFFFF;'],['Look at all of them','The index goes from 0 to n − 1. That is why we use [[<]].','for (uint8_t i = 0; i < n; i++) {\n}'],['When do you change the card?','Two conditions together: there is an echo **and** it is smaller than the one in your hand. If you forget the zero check, “no echo” is taken for the closest obstacle.','if (d[i] != 0 && d[i] < best) {\n  best = d[i];\n}'],['When finished','return is **outside the loop**. If it is inside, you look only at the first card.','return best;']],ref:'L5 p.2–8, 47; L4 p.40–42'}]},

{id:'abs-struct',l:[5],c:1,t:'Which wheel is locked?',tt:'',tr:'Array of structs, dot and arrow, updating through a pointer.',
s:'An ABS control unit keeps the data of the four wheels in an array of structs. A wheel is **locked** if its speed is lower than **half** of the vehicle speed.',
st:'',p:[
{t:'fill',pt:7,q:'Complete the definition and the access.',qt:'',code:`⟦typedef⟧ struct {
  uint8_t  id;
  uint16_t speed;             // km/h
  bool     locked;
} Wheel;

Wheel w[4];
Wheel *p = ⟦w¦&w[0]⟧;            // first wheel

w[2]⟦.⟧speed = 80;              // third wheel
p⟦->⟧speed = 75;                // first wheel, through the pointer
p++;                          // now p points to w[⟦1⟧]`,bw:['A nickname, so that you can write just [[Wheel]] instead of “struct …”.','The name of the array is the address of its first element.','You have the box itself: dot.','You have its address: arrow. Same as [[(*p).speed]].','p moves forward by one **element**, not by one byte.'],ref:'L5 p.64–70'},
{t:'write',pt:13,q:'Write the function. It updates `locked` for every wheel and returns the number of locked wheels.',qt:'',starter:`uint8_t detect_lock(Wheel *w, uint8_t n, uint16_t vehicleSpeed) {

}`,checks:[['The counter starts from 0',/\w+=0/],['All wheels',/i<n;|i!=n;|i<=n-1;/],['Compares with half of the speed',/speed<\(?vehicleSpeed\/2|speed\*2<vehicleSpeed|2\*[^;]*speed<vehicleSpeed|vehicleSpeed\/2>|speed<\w+/],['Accesses the correct field',/w\[i\]\.speed|\(w\+i\)->speed|w->speed|p->speed/],['locked = true',/locked=(true|1|\()|locked=\w+(\[i\])?\.speed|locked=\(?w/],['locked = false (a wheel that is free again)',/locked=(false|0)|locked=\(?w\[i\]\.speed/],['Counts',c=>/\+\+|\+=|(\w+)=\1\+1/.test(c.replace(/for\([^)]*\)/g,''))],['Returns the result',/return\w+;/]],sol:`uint8_t detect_lock(Wheel *w, uint8_t n, uint16_t vehicleSpeed) {
  uint8_t count = 0;
  for (uint8_t i = 0; i < n; i++) {
    if (w[i].speed < vehicleSpeed / 2) {
      w[i].locked = true;
      count++;
    } else {
      w[i].locked = false;
    }
  }
  return count;
}`,walk:[['What is asked?','Two things: write “locked or not” on the card of every wheel, and count how many are locked.'],['Counter','','uint8_t count = 0;'],['Look at the four wheels one after another','We take the number as n; on a truck it can also be 6.','for (uint8_t i = 0; i < n; i++) {\n}'],['Dot or arrow?','[[w]] is an address, but [[w[i]]] is already the box **itself**. The square brackets do the job of the star. So use the dot.','w[i].speed'],['Decision','','if (w[i].speed < vehicleSpeed / 2) {\n  w[i].locked = true;\n  count++;\n}'],['Why is else necessary?','When the wheel is free again, someone has to write “no longer locked”. If you do not, a wheel that was locked once looks locked forever.','else {\n  w[i].locked = false;\n}'],['Result','','return count;']],ref:'L5 p.64–70'}]},

{id:'cruise-pid',l:[10,5],c:1,t:'Cruise control on the hill',tt:'',tr:'Writing a PID with a struct; why is the integral kept in a static variable or in the struct?',
s:'A cruise control is set to **100 km/h**. On a long hill the car stays at **96 km/h**. The controller has only a P term. You add I and D. Because the car has two controllers (speed and distance), the history must not be stored in `static` variables but in a **struct**.',
st:'',p:[
{t:'open',pt:4,q:'Why does a P controller stay below the target on the hill?',qt:'',ans:'The hill needs a **constant extra force**. A P controller only gives output if there is an **error**, so a remaining error (4 km/h) is needed to hold the car: the **steady-state error**. The **integral term** accumulates this small error until it disappears.',pts:['P needs an error to produce an output','Steady-state error','Integral accumulates the error and removes it'],hints:['If the error were 0, how much is Kp · 0? What happens on the hill?'],ref:'L10 p.7, 16–21'},
{t:'write',pt:12,q:'Write the PID step function.',qt:'',starter:`typedef struct {
  float kp, ki, kd;
  float integral;
  float prev;
} Pid;

float pid_step(Pid *c, float ref, float meas, float dt) {

}`,checks:[['Error: ref − meas',/=ref-meas/],['The integral accumulates: [[c->integral += e * dt]]',/c->integral\+=\w+\*dt|c->integral\+=dt\*\w+|c->integral=c->integral\+\w+\*dt/],['Derivative: difference / dt',/\(\w+-c->prev\)\/dt/],['P term',/c->kp\*\w+/],['I term',/c->ki\*c->integral/],['D term',/c->kd\*/],['Stores the error',/c->prev=\w+;/],['Stores it before return',c=>c.lastIndexOf('c->prev=')<c.lastIndexOf('return')&&c.includes('c->prev=')]],sol:`typedef struct {
  float kp, ki, kd;
  float integral;
  float prev;
} Pid;

float pid_step(Pid *c, float ref, float meas, float dt) {
  float e = ref - meas;
  c->integral += e * dt;
  float d = (e - c->prev) / dt;
  c->prev = e;
  return c->kp * e + c->ki * c->integral + c->kd * d;
}`,walk:[['What does the function take?','[[c]]: the **address** of the controller’s box. It holds the gains and the memory. Because it is an address, we open it with [[->]].'],['1. How far away are we?','Wanted minus actual. 100 − 96 = 4.','float e = ref - meas;'],['2. The past','Put the error into the piggy bank. Use [[+=]]; if you write [[=]], the piggy bank is emptied every time.','c->integral += e * dt;'],['3. The trend','How much did it change compared with the previous one? Divide by the time to get a rate.','float d = (e - c->prev) / dt;'],['4. Take a note','The next call will use this error as the “previous” one. **After** step 3, **before** return.','c->prev = e;'],['5. Add the three','','return c->kp * e + c->ki * c->integral + c->kd * d;'],['Why a struct?','static variables exist only once. If two controllers called the same function, the history of the speed and of the distance would be mixed. With a struct each one has its own piggy bank.']],ref:'L10 p.7–8; L5 p.70'},
{t:'mcq',pt:4,q:'After the hill the car goes up to 108 km/h for a while. Most likely cause?',qt:'',o:['The integral grew on the hill and needs time to decrease (overshoot)','Kd is negative','The speed sensor is unplugged','dt is zero'],ot:['','','',''],a:0,why:'If the integral has grown while the output is at its limit, this is called **wind-up**; it is prevented by limiting the integral.',ref:'L10 p.17–21; L12 p.19'}]},

{id:'silent-leds',l:[9],c:1,k:'proje',t:'Two LEDs, total silence',tt:'',tr:'A binary semaphore that starts empty, NULL check, changing to a mutex.',
s:'A student copies a FreeRTOS example with two tasks. Both tasks increment `sharedCounter`, protected by a **binary semaphore**. He thinks the line `xSemaphoreGive(xSemaphore);` in `main()` is useless and **deletes** it. Now each LED changes once, and then nothing happens any more.',
st:'',p:[
{t:'open',pt:5,q:'Explain the deadlock.',qt:'',ans:'A binary semaphore is created **empty**. Both tasks call `xSemaphoreTake(..., portMAX_DELAY)` and go to the **Blocked** state. Only a task that has passed Take can call Give, so **nobody ever gives** the semaphore. The first Give in `main()` made it available. A mutex is created in the available state and does not need it.',pts:['A binary semaphore is created empty','Both tasks are Blocked','There is nobody who can call Give','A mutex starts ready'],hints:['The door is locked and the key is inside.'],ref:'L9 p.12; project: OS Examples'},
{t:'fill',pt:10,q:'Rewrite the program with the right tool for protection.',qt:'',code:`SemaphoreHandle_t xLock;
volatile int sharedCounter = 0;

void vTask1(void *pvParameters) {
  for (;;) {
    LATBbits.LATB0 ^= 1;
    if (xSemaphoreTake(xLock, pdMS_TO_TICKS(⟦100⟧)) == ⟦pdTRUE¦pdPASS⟧) {   // wait at most 100 ms
      sharedCounter++;
      ⟦xSemaphoreGive(xLock)⟧;
    }
    vTaskDelay(pdMS_TO_TICKS(500));
  }
}

int main(void) {
  TRISBbits.TRISB0 = 0;
  xLock = ⟦xSemaphoreCreateMutex()⟧;
  if (xLock == ⟦NULL⟧) {
    fatal_error();                       // not enough heap
  }
  if (xTaskCreate(vTask1, "Task1", 128, NULL, 1, NULL) ⟦!=⟧ pdPASS) {
    fatal_error();
  }
  ⟦vTaskStartScheduler()⟧;
  while (1);
}`,bw:['Wait at most 100 ms, not forever.','Did you really get it?','Give it back only if you took it.','A mutex for protection: it starts ready and it has an owner.','If there is not enough memory, you get NULL instead of an address.','If it is not pdPASS, the task was not created.','Without this line no task runs.'],ref:'L9 p.7–12; project: OS Examples'},
{t:'mcq',pt:5,q:'When would a binary semaphore be the better choice?',qt:'',o:['When an event must wake up a task, e.g. “DMA finished”','When two tasks change the same variable','When data must be stored in order','When no RTOS is used'],ot:['','','',''],a:0,why:'A mutex is for **protection**, a semaphore for a **signal**, a queue for **moving data**.',ref:'L9 p.12–13'}]},

{id:'debounce',l:[14,5],c:1,k:'proje',t:'The warning lamp that will not go out',tt:'',tr:'The fault counter switches the lamp on in 3 ms but off in 255 ms. Fix it.',
s:'A diagnostic function is called every **1 ms**. A fault must be confirmed after **3** bad samples and healed after **3** good samples. In the test the lamp switches on after 3 ms. After a long fault it switches off only after **255 ms**.\n\n[[if (fault) { if (cnt < 255) cnt++; } else { if (cnt > 0) cnt--; }]]',
st:'',p:[
{t:'open',pt:5,q:'Explain the 255 ms.',qt:'',ans:'The fault is confirmed at 3, but while the fault lasts the counter **keeps counting up to 255**. When the sensor is healthy again the counter goes down by 1 per ms and needs **255 ms to reach zero**. The counter must be limited to the threshold **3**.',pts:['The counter does not stop at 3, it goes up to 255','Going down one by one to 0 takes 255 ms','Fix: limit it to 3'],hints:['If the fault lasts 1 second, what is the value of the counter?'],ref:'L14 p.42; project: DEM/FIM'},
{t:'write',pt:10,q:'Write the corrected function. Use `faultActive` for the confirmed state.',qt:'',starter:`#define TH 3
bool faultActive = false;

void debounce_1ms(bool fault) {

}`,checks:[['The counter lives between the calls',/static(u?int\d*(_t)?|unsigned(int|char)?)\w*(=0)?;/],['Stops at the threshold: [[cnt < TH]]',/\w+<(TH|3)\)|\w+>=?(TH|3)\)\{?\w+=(TH|3)/],['Increments',/\+\+|\+=1/],['Decrements',/--|-=1/],['Does not go below zero',/\w+>0\)|\w+!=0\)|if\(\w+\)\{?\w+--/],['Fault at 3',/(==|>=)(TH|3)\)\{?faultActive=true/],['Cleared at 0',/==0\)\{?faultActive=false/]],sol:`#define TH 3
bool faultActive = false;

void debounce_1ms(bool fault) {
  static uint8_t cnt = 0;
  if (fault) {
    if (cnt < TH) cnt++;
  } else {
    if (cnt > 0) cnt--;
  }
  if (cnt == TH) faultActive = true;
  if (cnt == 0)  faultActive = false;
}`,walk:[['Picture','Think of a staircase with three steps. A bad sample takes you one step up, a good sample one step down. At the top the lamp goes on, at the bottom it goes off.'],['Which step are we on?','The function starts again every ms; it must not forget our place. That is why we use [[static]].','static uint8_t cnt = 0;'],['Go up','At most up to step 3. The mistake in the old code is exactly here: the staircase had 255 steps.','if (fault) {\n  if (cnt < TH) cnt++;\n}'],['Go down','Do not go below 0. In a uint8_t 0 − 1 = 255, so it jumps to the very top!','else {\n  if (cnt > 0) cnt--;\n}'],['Decision','Change it only at the ends. In the middle (1, 2) the old decision stays; the lamp does not flicker.','if (cnt == TH) faultActive = true;\nif (cnt == 0)  faultActive = false;']],ref:'L14 p.42; L6 p.62; project: DEM/FIM'},
{t:'fill',pt:5,q:'Now the function is called every **5 ms**. The FTTI is **10 ms**.',qt:'',txt:'Detection = 3 × 5 = ⟦15⟧ ms\n\nAcceptable? ⟦no⟧\n\nSlowest call period (if the reaction time is taken as 0) ⟦3.3¦3.33¦3,3¦3⟧ ms',bw:['Three samples are needed.','15 > 10: the harm happens before the safe state.','10 / 3.'],ref:'L14 p.20'}]},

{id:'ota',l:[2,3],c:0,t:'The update that must not kill the car',tt:'',tr:'Why is there a bootloader, start-up order, an Intel HEX line.',
s:'A brake ECU is glued into a waterproof housing. After the start of sales a software bug is found. The manufacturer wants to update **200 000 cars** without opening the ECU. The memory contains a **bootloader** at address 0x0000 and the application at **0x2400**.',
st:'',p:[
{t:'open',pt:6,q:'What is a bootloader and why is it needed here?',qt:'',ans:'A bootloader is a **small, separate program** in a protected memory region that runs **after every reset**. It can receive new firmware over an interface such as **UART or CAN**, write it to the flash and then start the application. Here the programming pins (JTAG) **cannot be reached** in the sealed housing, so the update has to come over the vehicle network, without a physical programmer.',pts:['The small program that runs first after reset','Receives new software over CAN/UART and writes it to flash','The programming pins cannot be reached in a closed box'],hints:['Who will receive the software and put it in place without opening the box?'],ref:'L3 p.20–23, 29'},
{t:'order',pt:4,q:'Order the start-up sequence.',qt:'',s:['Reset (power-on)','Reset vector → bootloader','Bootloader waits a short time for an update command','No command: jump to the application at 0x2400','Application main() runs'],hints:['What does the reset vector point to now, instead of the application?'],ref:'L3 p.27–33'},
{t:'fill',pt:5,q:'Read the Intel HEX record [[:100130003F0156702B5E712B722B732146013421C7]].',qt:'',txt:'Number of bytes 0x⟦10⟧ = ⟦16⟧\n\nAddress 0x⟦0130¦130⟧, record type ⟦00¦0⟧ (data)\n\nChecksum 0x⟦C7⟧',bw:['The first two digits after the colon.','0x10 in decimal.','The next four digits.','The next two digits; 00 = data, 01 = end of file.','The last two digits; they show whether the line is corrupted.'],ref:'L3 p.34'},
{t:'open',pt:5,q:'The supply is interrupted during the update. Why is the car not lost?',qt:'',ans:'The bootloader is stored in a **separate, protected region** and is not overwritten. After the next reset it runs again, detects with a **CRC/checksum** that the application is incomplete, does **not** start it and waits for a new update.',pts:['The bootloader is in a separate, protected area','The CRC shows that the application is incomplete','The application is not started, the update is repeated'],hints:['Which one is incomplete: the bootloader or the application?'],ref:'L3 p.29–35'}]},

{id:'event-counter',l:[3,4],c:1,t:'The gate opens after four pulses',tt:'',tr:'Turn the flowchart into C; protection against a stuck input.',
s:'A car wash gate has one input and one output. An **event** is a change of the input from 0 to 1 and back to 0. The output is 0 at the beginning. After **four events** it becomes 1 and stays 1. The lecture shows the flowchart.',
st:'',p:[
{t:'fill',pt:4,q:'How many events are in the sequence 0, 1, 1, 0, 1, 0, 0, 1?',qt:'',txt:'Number of events: ⟦2⟧. The last 1 is not counted, because it has not become ⟦0⟧ yet.',bw:['0→1→1→0 is one event, 1→0 is the second event.','An event is complete when the signal **returns** to 0.'],ref:'L3 p.12'},
{t:'fill',pt:10,q:'Complete the C program for the flowchart.',qt:'',code:`int main(void) {
  uint8_t w = ⟦4⟧;                      // events that are still missing
  write_output(⟦0⟧);

  while (w ⟦>¦!=⟧ 0) {
    while (read_input() == ⟦0⟧) { }     // wait for the rising edge
    while (read_input() == ⟦1⟧) { }     // wait for the falling edge
    ⟦w--¦--w¦w-=1¦w=w-1⟧;
  }

  write_output(⟦1⟧);
  while (1) { }                       // stay here
}`,bw:['W = 4 in the flowchart.','The first box of the flowchart: write 0 to the output.','Repeat as long as events are missing.','Wait **as long as** the input is 0; when it becomes 1, you leave the loop.','Now wait as long as it is 1.','One event is complete, subtract one.','All four have arrived: open the gate.'],ref:'L3 p.11–12; L4 p.35–39'},
{t:'open',pt:6,q:'The sensor gets stuck at 1. What happens to this program and how would you improve it?',qt:'',ans:'The program stays **forever** in the second `while` loop, nothing else is executed. Improvements: a **timeout** in the waiting loops with a fault message, and a **watchdog** as the last protection. Better still: detect edges with an **interrupt**, so `main()` stays free.',pts:['Endless waiting in the second while','Timeout + fault message','Watchdog or interrupt'],hints:['Waiting at the door for someone who will never come.'],ref:'L3 p.15; L6 p.63–66, 83'}]},

{id:'zone',l:[2,7],c:0,t:'One kilometre of cable',tt:'',tr:'Domain and zone architecture, gateway, why a differential signal?',
s:'A luxury car has about 100 ECUs and more than 1 km of cable. The management asks you to explain in simple words how the next generation can use less cable, and why the CAN bus works reliably next to a noisy inverter.',
st:'',p:[
{t:'open',pt:7,q:'Compare domain and zone architecture.',qt:'',ans:'**Domain**: ECUs are grouped by **function** (powertrain, body, infotainment). Sensors of one function are spread over the whole car, so the cables are long. **Zone**: ECUs are grouped by their **location**. Each zone controller collects the signals near it and is connected to a **central vehicle computer** by a fast network. This saves cable and weight.',pts:['Domain: by function','Zone: by location','Central vehicle computer','Less cable/weight'],hints:['Are you grouping by neighborhood or by profession?'],ref:'L2 p.11–12'},
{t:'mcq',pt:4,q:'What does a gateway do?',qt:'',o:['It connects networks of different types and passes messages between them','It supplies the ECUs with 12 V','It stores the freeze frames','It replaces the CAN transceivers'],ot:['','','',''],a:0,ref:'L2 p.12'},
{t:'open',pt:9,q:'Why is a differential signal robust against noise? Use the words “common mode” and “twisted pair”.',qt:'',ans:'CAN sends the information as the **difference** between CANH and CANL. The wires are a **twisted pair**, so noise from outside couples into both wires **equally**. This **common mode** noise raises both voltages by the same amount, and the receiver calculates CANH − CANL, so it **cancels out**: (3.5 + 1) − (1.5 + 1) = 2 V, as before.',pts:['The information is in the difference between the two lines','Because the wires are twisted, the noise is equal on both','Common mode disappears when you take the difference','Numerical example (a plus)'],hints:['Two people are in the same elevator. Does their height difference change with the floor?'],ref:'L2 p.14–15; L7 p.34'}]},

{id:'keypad',l:[2,9],c:0,t:'The keypad must not disturb the motor',tt:'',tr:'Super-loop or RTOS, priority, timeline.',
s:'A controller has two jobs. The **control task** runs every 2 ms and needs 1 ms (hard deadline). The **key handler** needs 1.5 ms after a key press and must answer within 100 ms. In the present super-loop the motor vibrates whenever a key is pressed.',
st:'',p:[
{t:'open',pt:6,q:'Why does the motor vibrate with the super-loop, and how does an RTOS help?',qt:'',ans:'In a super-loop the functions run **one after another**. When a key is processed (1.5 ms) the control function has to **wait** and starts late. A preemptive RTOS gives the control task a **higher priority**: when its timer expires it **interrupts** the key handler (context switch), finishes on time, and the key handler continues later.',pts:['A super-loop is sequential, the control has to wait','High priority for the control','Preemption / context switch'],hints:['There is only one line at the checkout; the person in a hurry cannot go to the front.'],ref:'L2 p.17–25'},
{t:'fill',pt:9,q:'RTOS version: the control task starts at 0, 2, 4 … ms. A key is pressed at **t = 0.5 ms**.',qt:'',txt:'The key handler runs for the first time at t = ⟦1⟧ ms.\n\nIt is interrupted at t = ⟦2⟧ ms (preempted).\n\nIt continues at t = ⟦3⟧ ms and finishes at t = ⟦3.5¦3,5⟧ ms.\n\nResponse time to the key = ⟦3¦3.0⟧ ms, the limit is 100 ms.',bw:['From 0 to 1 control is running, and it has the higher priority.','A new control cycle has arrived.','Control ran from 2 to 3.','1 ms of the 1.5 ms job was done, 0.5 is left.','3.5 − 0.5. Far below 100: nobody notices.'],ref:'L2 p.22–25; L9 p.4–6'},
{t:'mcq',pt:5,q:'What is stored during a context switch?',qt:'',o:['The state (registers) of the outgoing task, so it can continue later','The complete flash memory','Only the task name','The CAN messages'],ot:['','','',''],a:0,ref:'L2 p.19'}]},

{id:'mbd-pitch',l:[11],c:0,t:'Three meetings, one motor',tt:'',tr:'Theory: MIL, SIL, HIL and the benefits of model-based design.',
s:'A start-up develops an e-scooter drive. In the last project the first real test destroyed three inverters. You propose **model-based design**. There are no coding tasks in this question.',
st:'',p:[
{t:'match',pt:6,q:'Match the test level.',qt:'',p:[['Model-in-the-Loop','Controller model and plant model, both simulated on the PC'],['Software-in-the-Loop','Generated C code, still running on the PC'],['Hardware-in-the-Loop','Real ECU connected to a simulated motor']],hints:['The first word in the name is the thing that is tested.'],ref:'L11 p.2'},
{t:'open',pt:8,q:'Explain with the three burnt inverters which test level would have found the fault, and what the general advantage is.',qt:'',ans:'A wrong switching pattern would already be visible in **MIL**, where motor and inverter exist only as models: nothing can burn. **SIL** would show errors of the generated code, **HIL** errors of the real ECU, still without a real inverter. General advantage: faults are found **early**, when they are **cheap** to correct; tests can be **repeated automatically**; the code is **generated** from the tested model.',pts:['It would have been seen in MIL, there is no part that can burn','SIL tests the code, HIL tests the real ECU','A mistake found early is cheap','Automatic tests / code generation'],hints:['Does a transistor burn in a simulation?'],ref:'L11 p.2'},
{t:'open',pt:6,q:'The scooter is safety-relevant (ISO 26262). Name three points where MBD helps.',qt:'',ans:'**Traceability** from the requirement to the model, code and test; **early verification** (MIL/SIL/HIL); **automatic code generation** reduces manual errors; static checks for overflow and dead logic; repeatable **test reports** as evidence.',pts:['Traceability','Early verification','Automatic code / automatic checks'],ref:'L11 p.2'}]},

{id:'shortcut',l:[12,8],c:0,t:'The shortcut in the code review',tt:'',tr:'Theory: layer violation, call chain, why RTE?',
s:'In a code review you see that the application component “Button Reader” calls the digital input driver of the MCAL **directly**. The author says: “It is faster and it works.” There are no coding tasks in this question.',
st:'',p:[
{t:'open',pt:8,q:'Give three reasons why you reject it.',qt:'',ans:'1. **Portability**: the ASW now depends on one microcontroller; a new MCU means changing the application. 2. **Testability**: the component cannot be tested on a PC without the hardware driver. 3. **Architecture**: the RTE and the I/O hardware abstraction are bypassed, so scaling, limits and fault handling are lost and the component cannot be moved to another ECU.',pts:['Portability','Cannot be tested without hardware','The RTE/layer is skipped, it cannot be moved to another ECU'],hints:['What if the chip changes? What if there is no hardware? What if the component moves to another ECU?'],ref:'L8 p.14, 21; L12 p.23'},
{t:'order',pt:6,q:'Order the correct path from the pin to the application.',qt:'',s:['Voltage at the pin','MCAL (DIO driver)','I/O Hardware Abstraction','RTE','Application SWC'],hints:['Who is farthest from the hardware?'],ref:'L12 p.31; L8 p.20–22'},
{t:'mcq',pt:6,q:'Which statement about sender-receiver and client-server is correct?',qt:'',o:['Sender-receiver transports data, client-server requests a service','Client-server is only used on the CAN bus','Sender-receiver can only be used inside the MCAL','Both access registers directly'],ot:['','','',''],a:0,ref:'L8 p.28'}]},

{id:'short-c',l:[2,3,4,5],c:1,t:'Short questions: numbers and C',tt:'',tr:'Two’s complement, short-circuit evaluation, reset types, sizeof.',
s:'Answer briefly. Assume a 16-bit `int`.',st:'',p:[
{t:'fill',pt:4,q:'Interpret the byte 0x87.',qt:'',txt:'As uint8_t ⟦135⟧, as int8_t ⟦-121¦−121⟧\n\n8-bit two’s complement representation of −35: 0x⟦DD⟧',bw:['8 × 16 + 7.','135 − 256.','35 = 0x23. Invert: 0xDC, add 1: 0xDD.'],ref:'L3 p.4–6'},
{t:'fill',pt:4,q:'What are the values afterwards?',qt:'',pre:`int a = 12, r1, r2;
r1 = (a == 11) && (a++);
r2 = (a == 11) || (a++);`,precap:'C',txt:'r1 = ⟦0⟧, r2 = ⟦1⟧, a = ⟦13⟧',bw:['The first condition is false. The result of [[&&]] is already known, so it **does not look** at the right side at all; a is not incremented.','With [[||]], if the first condition is false, it has to look at the right side. a++ gives 12, which means “true”.','It was incremented only in the second line.'],ref:'L3 p.10'},
{t:'match',pt:4,q:'Match the reset type.',qt:'',p:[['Power-on reset','The supply has just been switched on'],['Brown-out reset','The supply voltage drops too low'],['Watchdog reset','The software does not answer in time']],ref:'L3 p.14–16'},
{t:'mcq',pt:4,q:'`uint16_t s[5]; void f(uint16_t *p) { … sizeof(p) … }` Why is `sizeof(p) / 2` not 5?',qt:'',o:['p is only an address; the array length is lost when it is passed','sizeof does not work with uint16_t','The array is copied with a different length','p points to the last element'],ot:['','','',''],a:0,why:'That is why the length is passed to the function separately.',ref:'L6 p.22–32'},
{t:'open',pt:4,q:'What does `static` change for a local variable?',qt:'',ans:'The variable **keeps its value between calls**. It is initialized only once and is stored in static memory instead of the stack. Its scope is still limited to the function.',pts:['Keeps its value between calls','Initialized once / not on the stack'],ref:'L4 p.19–22'}]}
];
