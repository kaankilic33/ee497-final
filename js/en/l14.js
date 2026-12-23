/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:14,w:'w14',title:'Functional safety',sub:'“All electronics will fail.” When it fails, it must not hurt anyone.',sec:[
{id:'kavram',t:'Hazard, risk, mitigation',h:'Seeing the iceberg is not enough.',r:'L14 p.2–7',b:[
{big:'All electronics can fail. All electronics **will** fail.',x:'The first sentence of the lesson. The only question is when, and with what probability.'},
{flow:[['Hazard','The **source** of the harm. The iceberg.'],['Risk','Probability × severity. The ship hitting it.'],['Mitigation','The measure you take. A red flag, a lookout.'],['Residual risk','What remains after the measure. At night the flag cannot be seen.'],['Tolerable risk','The amount that society accepts.'],['Safety','Being free from **unacceptable** risk. Not “zero risk”.']]},
{sort:'An e-bike battery. Which one is what?',b:['Hazard','Risk','Mitigation','Residual risk'],i:[['The lithium battery pack',0],['The probability of catching fire while charging, and how serious the result is',1],['The temperature sensor that stops charging when it gets hot',2],['An internal short circuit that develops faster than the sensor can react',3]]},
`### The same idea in memory: ECC

Electromagnetic noise can flip one bit in RAM (**bit flip**). ECC stores a few extra bits and uses them to find which bit was corrupted.`,
{w:'ecc'},
{fix:'According to slide 6, ECC corrects single and **double** bit errors, and cannot correct three. Common ECCs only detect a double bit error; in the exam, use the statement on the slide.'},
{key:'The difference between a safety feature and functional safety',why:'The temperature sensor is a **safety feature**. **Noticing that this sensor has failed** is functional safety. In other words, making sure that the protector really works.',ex:'It gives you a story and asks you to separate hazard, risk, mitigation and residual risk. The order: source → probability × severity → measure → what remains.'}
]},
{id:'iso',t:'V-model and ASIL',h:'How “bad” is a fault? There is a grade for that.',r:'L14 p.7–12',b:[
`**IEC 61508** is the main standard. **ISO 26262** is its child, written for cars. (Others: 62061 machinery, 60335 home appliances, 61511 process, 61513 nuclear, 60601 medical, 62279 railway, ISO 25119 agriculture.)`,
{w:'vmodel'},
`### Overcurrent example: the two arms of the V`,
{flow:[['Safety goal','In an overcurrent, the converter **must not keep running without control**.'],['System','Detect, react, shut down the output.'],['Hardware','Shunt + comparator: shutdown that is **independent of the MCU**.'],['Software','Monitor with the ADC, cut the PWM, report the error.'],['Verification','Unit test → integration test → **HIL**.']]},
{key:'Why both hardware and software?',why:'If the software freezes, the comparator still shuts it down. With two **independent** paths, a single fault cannot leave the system unprotected.',ex:'“The protection is only in software. What happens if the MCU locks up, and how do you fix it?”'},
`### ASIL: three questions

**Severity:** if it happens, how serious is it? **Exposure:** how often does that situation occur? **Controllability:** can the driver save the situation?`,
{w:'asil'},
{sol:'Don’t memorize the table, add',txt:`S3 + E4 + C3 = 10 → ASIL ⟦D⟧

S2 + E4 + C3 = 9 → ASIL ⟦C⟧

S3 + E3 + C2 = 8 → ASIL ⟦B⟧

S3 + E1 + C3 = 7 → ASIL ⟦A⟧

S1 + E4 + C1 = 6 → ⟦QM⟧`,n:['The most critical. You reach 10 only when all three are at the top.','One level less, one letter down.','Two less.','Three less.','Below 7: normal quality management is enough. If it is S0, it is QM directly, without adding.']},
{img:'14-12',cap:'The ASIL table on the slide',x:'The adding rule is not written on the slide, but it gives exactly the same result as the table.\n\nIn the exam look at the table too; the two must agree.'},
{mini:'Which is stricter, ASIL A or ASIL D?',o:[['A','It is not like school grades, it is the opposite.'],['D','D is the most critical one. Airbag, brakes, steering.']],a:1}
]},
{id:'ariza',t:'Fault, error, failure',h:'One bit got stuck. The battery exploded. What happened in between?',r:'L14 p.13–21',b:[
{flow:[['Fault','An abnormal condition. One bit is stuck in the temperature measurement.'],['Error','The measured value and the real value are now different. The overheating is not noticed.'],['Failure','The function cannot be performed. The battery explodes.']]},
{sort:'Systematic or random?',b:['Systematic','Random hardware'],i:[['Code that goes past the end of an array',0,'A design error: every vehicle produced has the same one.'],['Solder that cracks years later',1],['A bit flipped by radiation',1],['A requirement that was written wrong',0]]},
{key:'Functional safety does not eliminate the fault',why:'At a level crossing, if you **know** that the barrier is broken, you cross carefully. The goal is to **turn a dangerous fault into a safe fault**.',ex:'“Does functional safety eliminate faults?” → No.'},
{img:'14-18',cap:'Broken barrier',x:'The barrier is still broken. But now everybody knows.\n\nThe risk went down, the fault is still there.'},
{w:'ftti'},
{key:'FTTI: the time before an injury',why:'**Fault Tolerant Time Interval**: the time from the fault until the last moment for going to the safe state. Rule: **detection + reaction ≤ FTTI**.',ex:'It gives you the times and asks “is it safe?”. Add, compare, write one sentence.'},
{mini:'FTTI 100 ms. Detection 60 ms, PWM shutdown 50 ms. Is it safe?',o:[['Yes, both are smaller than 100','Not each one alone; the **total** matters.'],['No, 110 ms','The total is longer than the FTTI. Detect faster, or shut down with hardware.']],a:1},
`### Safe state: where should it go when it fails?`,
{tbl:[['System','Safe state'],['Rear view camera','Not a frozen image, but a **black screen**'],['Wiper','Switch to wiping all the time'],['ABS','Go back to mechanical braking, warning light'],['Airbag','Disabled, and a warning light'],['HVAC','Stay in defrost mode'],['Blind spot','Off, light always on'],['Parking brake','Prevent it from operating above 25 mph'],['Radio','Fixed sound at a medium level']]},
{key:'Why is a frozen image worse than a black screen?',why:'The driver thinks the frozen image is live and does not see the child behind the car. A good safe state **does not lie**.',ex:'“Suggest a safe state for this system and give your reasons.”'},
`### Why is malloc forbidden?`,
{ana:'Looking for a free place every time you come to the car park (**malloc**), or parking in a place reserved in your name (**static**). The first one sometimes takes 1 minute, sometimes 20; and sometimes there is no place at all.'},
{sol:'CAN receive function: from dangerous to safe',code:`/* dangerous */
void Can_RxCallback(void) {
  uint8_t *rx = malloc(8);
  if (rx != NULL) { /* copy */ }
}

/* safe */
⟦static⟧ uint8_t canRxBuffer⟦[8]⟧;
void Can_RxCallback(void) { /* copy into canRxBuffer */ }`,n:['The space is reserved before the program starts and is always there. The time it takes is known: **deterministic**.','A classic CAN message has at most 8 bytes. The size is known from the start, so there is no need for malloc.']},
{mini:'The dangerous code above has one more error besides timing. Which one?',o:[['There is no [[free()]]','Every message leaks 8 bytes, and in the end the heap is full.'],['There is no NULL check','There is one: [[if (rx != NULL)]].'],['uint8_t does not fit CAN','It fits exactly; the data is made of bytes.']],a:0}
]},
{id:'tasarim',t:'Safe design',h:'How does the sentence “do not brake suddenly” turn into code?',r:'L14 p.22–27',b:[
{flow:[['HARA','The hazards are found and their risks are graded.'],['Safety goal','The vehicle must not brake suddenly at 80 km/h.'],['FSR: **what**','An unreasonable brake request must be detected and the system must go to the safe state.'],['TSR: **how**','BPP1 and BPP2 must be compared all the time; **a deviation larger than 10% must be detected within 10 ms**.'],['HSR / SSR','It is split into hardware and software requirements.']]},
{mini:'“If the difference between the sensors goes above 5%, it must be detected within 20 ms.” FSR or TSR?',o:[['FSR','An FSR contains no numbers; it only says **what** must be done.'],['TSR','It has a threshold and a time, so it is **testable**.']],a:1},
{sol:'Turn the TSR into C',say:'The function is called once every 1 ms. To measure time we do not look at a clock, we **count the calls**.',code:`void check_pedal_1ms(int bpp1, int bpp2) {
  ⟦static⟧ uint8_t faultMs = 0;
  if (⟦abs(bpp1 - bpp2)⟧ > 10) {
    ⟦faultMs++;⟧
    if (faultMs ⟦>= 10⟧) {
      enter_safe_state();
    }
  } else {
    ⟦faultMs = 0;⟧
  }
}`,n:['The counter must still be alive in the next call. Without [[static]] it always starts from 0 and never reaches 10.','We don’t know which one is larger. A difference of −30 is also a problem, so drop the sign.','One more millisecond passed with the fault.','10 calls = 10 ms. A single noisy sample does not shut down the brake.','If the problem is gone, reset the counter. Otherwise 10 errors scattered over the day add up and shut down the system.']},
`### Example: electronic parking brake`,
{w:'epb'},
`The system is designed for the **highest risk**: being applied while moving above 20 km/h is **ASIL C**.`,
{w:'lock'},
{key:'What does lock-step catch?',why:'Two cores run **the same code**, and the hardware compares them at every step. It catches a **random hardware fault**. It **does not catch a software error**: both cores make the same mistake.',ex:'“There is lock-step, but the torque was still wrong. Why?” → systematic fault.'},
{flow:[['Mismatch','The comparator sees that the two cores are different.'],['Cut the torque','The motor command is set to zero.'],['Turn off the switches','The IGBT/MOSFET drivers are turned off.'],['Disconnect the high voltage','The contactors open.'],['Tell the others','CAN message and warning lamp.']]}
]},
{id:'diag',t:'Finding the fault',h:'How does a broken wire give itself away?',r:'L14 p.28–36',b:[
`Four jobs: **fault detection**, **health monitoring**, **self-diagnosis**, **logging**.`,
{w:'cable'},
{hot:'14-32',cap:'Taking the temperature of the MOSFET',pts:[[21,46,'MCU','Reads the middle point with the ADC.'],[37,46,'MOSFET','The part that heats up. The limit on the slide is **150 °C**.'],[72,46,'NTC','When the temperature rises, its resistance **decreases**. It is placed right next to the part to be protected.']]},
{sol:'What is read if the thermometer is disconnected?',txt:`Rs is on the +5 V side, the NTC is on the ground side. V_o = 5 · R_NTC / (Rs + R_NTC).

Temperature rises → NTC decreases → V_o ⟦decreases¦falls¦drops¦goes down⟧.

Wire breaks → resistance is infinite → V_o = ⟦5 V⟧.

The software wrongly thinks this is ⟦very cold¦too cold¦cold⟧.`,n:['The numerator and the denominator get smaller together, but the numerator shrinks faster.','No current flows, so there is no voltage drop across Rs.','High V_o meant cold. So the protection goes silent exactly when it fails. Fix: treat a value very close to 5 V as a **fault**.']},
{fix:'Look at the circuit first: if the NTC were on top, the direction would be reversed. In the exam, do not answer before checking where the resistor is.'},
`When it heats up there are two options: **thermal shutdown** (turn off completely) or **derating** (reduce the power).

### BIST: the ECU checks itself in the morning`,
{tbl:[['Test','How?'],['CPU','Calculate 3 × 7 + 5, is it **26**?'],['Flash','Calculate the **CRC**, compare it with the stored one'],['Clock','PLL lock bit; if it is not locked, switch to the internal clock'],['UART/CAN','**Loopback**: did what you sent come back?'],['ADC','Measure the **1.25 V bandgap**, a known value'],['Watchdog','Reset if it is not fed']]},
{sol:'Power-on test',code:`bool startup_bist(void) {
  ⟦volatile⟧ int a = 3, b = 7, c = 5;
  if (a * b + c != ⟦26⟧) return false;

  uint16_t crc = crc_flash(APP_START, APP_LENGTH);
  if (crc ⟦!=⟧ *(const uint16_t *)CRC_ADDRESS) return false;

  uart_loopback_enable();
  uart_send(0x55);
  if (uart_receive() != ⟦0x55⟧) return false;

  return true;
}`,n:['Without it, the compiler calculates 26 itself and writes it in, and the processor is never tested.','3 × 7 + 5.','If even one bit has changed, the CRC does not match.','In loopback, what comes in must be the same as what went out.']},
{w:'wdt'},
{sol:'Watchdog code (slide 36)',code:`int main(void) {
  volatile unsigned wdto_last = ⟦RCONbits.WDTO⟧;
  RCONbits.WDTO = ⟦0⟧;
  RCONbits.⟦SWDTEN⟧ = 1;
  while (1) {
    delay_ms(10);
    ⟦__builtin_clrwdt();⟧
  }
}`,n:['Was the dog the cause of the last reset? Read this **first of all**.','The flag is sticky; if you do not clear it yourself, it misleads you at the next start.','It is off in the config, we turn it on from software.','Feed the dog. If the program gets stuck somewhere, it cannot reach this line and a reset happens.']},
{key:'What does a watchdog catch?',why:'**A lock-up.** For example [[while(flag == 0){}]], which waits for a flag that never comes. It cannot catch software that runs regularly but **calculates wrongly**.',ex:'“The ECU freezes from time to time, and it is fine again after turning the ignition off and on.” Cause, fix and three lines of code.'}
]},
{id:'dem',t:'Recording the fault',h:'How does the service computer know about the fault?',r:'L14 p.37–46',b:[
{ana:'A hospital: the **monitor** is the nurse and reports the symptom. **DEM** is the doctor and writes the diagnosis (DTC). **NvM** is the archive. **DCM** is the information desk and answers people from outside. **FIM** is the ban “this patient must not run”.'},
{w:'diag'},
{sort:'Whose job is it?',b:['DEM','DCM','FIM','NvM'],i:[['Turns the pedal error into a DTC',0],['Checks the tester’s request, and returns an NRC if needed',1],['Forbids cruise control while there is a fault',2],['Keeps the record even when the ignition is off',3],['Sends the software version to the tester',1]]},
{key:'DTC, freeze frame, extended data, DID',why:'**DTC:** what failed. **Freeze frame:** what the speed, rpm and temperature were at that moment. **Extended data:** how many times it happened. **DID:** the address of a piece of data in the ECU, not a fault (0xF190 = VIN, 0xF187 = software version).',ex:'“The fault happens only on the motorway and does not appear at the service. Which record is useful?” → freeze frame.'},
{sol:'The core idea of DEM and FIM',say:'The idea in the professor’s DEM_FIM project: decide with a counter, then set the permissions.',code:`static void DEM_Update(bool fault) {
  if (fault) {
    if (g_dem_debounce < 255) ⟦g_dem_debounce++;⟧
    if (!g_dem_active && g_dem_debounce >= ⟦DEM_UP_TH⟧) {
      g_dem_active = 1;
      ⟦g_dtc_active = 1;⟧
    }
  } else {
    if (g_dem_debounce > 0) ⟦g_dem_debounce--;⟧
    if (g_dem_active && g_dem_debounce == 0) {
      g_dem_active = 0;
      g_dtc_active = 0;
    }
  }
}
static void FIM_Evaluate(void) {
  g_allow_fan    = ⟦(g_dtc_active == 0)⟧ ? 1 : 0;
  g_allow_backup = (g_dtc_active == 1) ? 1 : 0;
}`,n:['Add one for every faulty sample. It stops at 255 so that it does not overflow back to 0.','Do not decide from a single disturbance: believe it when you see it 3 times in a row.','The fault is confirmed, the DTC is written.','Count back down on a healthy sample.','If there is a DTC, the fan is forbidden; the backup pump is the opposite: it is allowed **only** when there is a DTC.']},
{tbl:[['','OBD-II','UDS (ISO 14229)'],['Where?','A vehicle on the road','Vehicle **and** test bench'],['What for?','Emission faults, RPM, speed','Software update, security access, advanced diagnostics']]},
{flow:[['A request arrives','The tester says “what is your software version?” (0x22, 0xF187).'],['DCM checks it','Is it valid? If not, NRC.'],['DCM passes it on','It asks the SWC that knows the version.'],['The SWC answers','It gives the data to DCM.'],['DCM sends it','It goes back to the tester as a positive response.']]}
]}
]});
