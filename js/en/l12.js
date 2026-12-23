/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:12,w:'w12',nc:1,title:'ASW–BSW integration',sub:'No code question. It is enough to explain the chain from 48 V to 12 V.',sec:[
{id:'v48',t:'Why both 48 V and 12 V?',h:'Why does a new vehicle have two different voltages?',r:'L12 p.2–7',b:[
{big:'Even in a 48 V vehicle there are ECUs and sensors that work with 12 V.',x:'This is why a **DC-DC converter** is needed in between.'},
{hot:'12-3',cap:'The three main parts of a mild hybrid system',pts:[[42,51,'48 V Li-ion battery','Supplies the energy for the big loads.'],[56,51,'DC-DC converter','Steps 48 V down to 12 V. The hero of this lesson.'],[65,80,'Starter-belt generator','Starts the engine, and recovers energy during braking.']]},
{sort:'Which supply line is it connected to?',b:['48 V','12 V'],i:[['Air conditioning compressor (HVAC)',0,'A powerful load: high voltage, low current, thin cable.'],['Radio and display',1],['Electric turbo',0],['Lighting',1],['Active suspension',0],['Microcontroller and networks',1]]},
{hot:'12-6',cap:'48 V inverter ECU architecture',pts:[[10,59,'System Basis Chip','Makes the processor supply from 12 V.'],[36,69,'MCU','The control software runs here.'],[57,30,'DC-DC converter','Passes power from the 48 V side to the 12 V side.'],[78,68,'Inverter','Drives the three phases of the motor.'],[93,64,'BLDC motor','The load.'],[87,33,'48 V battery','The source.']]},
{img:'12-7',cap:'Buck converter',x:'The upper switch (**high-side**) connects to 48 V, the lower one (**low-side**) connects to ground.\n\nThe LC filter smooths the ripple. **V_out ≈ D · V_in** → 12 / 48 = 25%.'},
{mini:'The battery dropped to 40 V and the output must still be 12 V. What should the duty be?',o:[['It should stay at 25%','Then the output drops to 10 V.'],['%30','12 / 40. When the input falls, the duty rises; the software does this.']],a:1}
]},
{id:'kontrol',t:'Keeping 12 V constant',h:'How does the software see the output?',r:'L12 p.10–12',b:[
{flow:[['Measure','The output voltage is read with the ADC.'],['Compare','The difference from the 12 V reference is calculated. The comparator is **in the software**.'],['Too low?','V_out < 12 V → duty **increases**, more current comes from 48 V.'],['Too high?','V_out > 12 V → duty **decreases**.'],['Repeat','From the start again in every timer interrupt.']]},
{w:'buck'},
{ana:'An ADC pin cannot take more than 5 V, and some only 3.3 V. Connecting 12 V directly is like filling a child’s cup with a fire hose. A **voltage divider** makes it smaller first.'},
{key:'If you made it smaller, make it bigger again in software',why:'If the divider is 1/4, the ADC sees 3 V. If the software forgets to multiply this by 4, it thinks the output is 3 V and **raises the duty all the way** to bring it up to 12.',ex:'“The hardware is correct, but the output jumped to 45 V. What was forgotten in the software?” → compensation for the divide ratio.'},
{sol:'Let’s see it with numbers',txt:`12-bit ADC, Vref = 5 V, resistors 30 kΩ and 10 kΩ, count read is 2457.

Divider ratio = 10 / (30 + 10) = ⟦0.25⟧

Voltage at the ADC pin = 2457 · 5 / 4095 = ⟦3 V⟧

Real output = 3 / 0.25 = ⟦12 V⟧`,n:['Lower resistor divided by the total.','Count → volts: count × Vref / largest count.','The divider made it smaller, and you made it bigger again by **dividing** by the same ratio.']},
{fix:'On slide 10, in the sentence “duty cycle is decreased to **increase** the current”, the second word should be **decrease**: when the duty decreases, the current decreases.'}
]},
{id:'model',t:'From simulation to processor',h:'Which part of the model goes into the chip?',r:'L12 p.8–22',b:[
{flow:[['Simulate','The circuit is tested in Simscape: the load is increased and the voltage is watched (**load regulation**).'],['Generate code','ASW C code is generated only from the control part.'],['BSW and RTE','The layers that access the hardware are prepared.'],['Combine','ASW + RTE + BSW.'],['Test','It is tried in the MPLAB simulator.']]},
{img:'12-11',cap:'Simulation setup',x:'Only the **green part** will go into the processor.\n\nThe rest imitates the circuit in the real world.'},
`### What changes in the model before code is generated?`,
{tbl:[['Change','Why?'],['Continuous PID → **discrete PI**','The processor works with a clock, step by step.'],['Circuit elements and scopes are removed','They are **outside** the chip; they have no code.'],['PWM1H/L is removed, only **phase1** stays','The ASW says “what should the duty be?”. The hardware generates the signal.'],['A **0.01–0.95** limit on the output','So that the duty does not get stuck at the ends and the integral does not grow too large.']]},
{ana:'**Integral wind-up:** you are pushing against a door, but it is locked. Every second you push harder. When the lock opens, you fly inside. **Anti wind-up** says “if the door is locked, stop pushing harder”.'},
{key:'Anti wind-up and the duty limit',why:'If the integral keeps growing while the output is already at its limit, the system cannot recover for a long time, even after the problem is gone.',ex:'“The short circuit is gone, but the output stayed above 12 V for a long time.” → integral wind-up; saturation / anti wind-up.'},
{img:'12-19',cap:'Saturation block',x:'The limit runs **in the processor**.\n\nThe circuit part just to its right is not included in code generation.'},
{mini:'Simulink also generates the file [[ert_main.c]]. Why is it not added to the project?',o:[['Because it is too slow','It has nothing to do with speed.'],['There would be two [[main()]] functions','The project has our own main.c. A program can have only one main; the linker gives an error.']],a:1},
{fix:'You are **not responsible** for the z-transform; slide 17 says so. If you see the word “Tustin”: it is a method for converting a continuous controller to a discrete one.'}
]},
{id:'zincir',t:'The journey of an interrupt',h:'The timer rang. Who calls whom?',r:'L12 p.23–35',b:[
{ana:'A restaurant: without the waiter (RTE), the cook (ASW) does not talk to the customer, and the customer (hardware) does not talk to the kitchen. Even if the customer changes, the recipe stays the same.'},
{w:'chain'},
{flow:[['Timer1 rings','**SchM** (scheduler) wakes up in every period.'],['Measure','RTE → IoHwAb → ADC: how many volts is the output?'],['Give it to the ASW','The measurement is written to the input of the ASW through the RTE.'],['Run','The PI step generated by Simulink calculates the duty.'],['Get the result','The RTE reads the duty from the output of the ASW.'],['Apply','RTE → IoHwAb → PWM: the new duty goes to the pin.']]},
{sort:'Which layer?',b:['ASW','RTE','BSW / MCAL'],i:[['The PI calculation',0],['Conversion between volts and count (IoHwAb)',2],['The only door between the ASW and the hardware',1],['Reading the ADC register',2],['The decision “the output should be 12 V”',0]]},
{key:'Why doesn’t SchM read the ADC directly?',why:'If you skip layers, the application gets glued to that chip. When the processor changes, you have to go through all the code. Thanks to the RTE and IoHwAb, only the **MCAL** changes.',ex:'“The ASW calls Adc_MCAL_ReadCounts directly, and it works. So what is the problem?” → portability, testability, sharing the work between suppliers.'},
{more:'If you are curious: this journey in real code',b:['No code from this lesson is asked in the exam. Still, reading it once makes the chain clear.',{code:`void __attribute__((__interrupt__, auto_psv)) _T1Interrupt(void) {
  IFS0bits.T1IF = 0;                    // silence the bell
  float vout = RTE_IoHwAb_Read_Vout_V(); // measure
  RTE_Write_Vin(vout);                   // write to the ASW input
  RTE_Call_ASW_Step();                   // run the PI
  float duty = RTE_Read_phase1();        // get the result
  RTE_IoHwAb_SetBuckDuty(duty);          // apply to the PWM
}`,cap:'SchM.c (L12 p.30)'},'The ASW input is named “Vin”, but the value it carries is the **output** measurement of the converter. The comment in main.c says 100 µs, and SchM.c says 200 kHz (5 µs). The file Autosar_Cfg.h in the project has [[PWM_FREQ_HZ = 100000]], which is **100 kHz (10 µs)**; this is the value that is really used.']}
]},
{id:'test',t:'Testing without hardware',h:'Give a fake voltage, watch the PWM.',r:'L12 p.36–38',b:[
{flow:[['Debug Project','The project opens in the simulator.'],['Stimulus','A fake voltage is chosen for AN0, for example 500 mV.'],['Fire','The voltage is applied.'],['Pause','The program is paused.'],['Logic Analyzer','PWM1H and PWM1L are watched.']]},
{img:'12-38',cap:'PWM1H and PWM1L',x:'When one is on, the other is off: **complementary**.\n\nIf both were on together, 48 V would flow directly to ground.'},
{mini:'You gave 500 mV to AN0, and the divider is 1/4. What does the software do with the duty?',o:[['Raises it to the upper limit (0.95)','The software thinks the output is 2 V, far below 12, so it raises the duty all the way.'],['Keeps it at 25%','25% is right only when the output is already 12 V.'],['Lowers it to 0.01','That would happen if the output were too high.']],a:0}
]}
]});
