/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:11,w:'w11',nc:1,title:'Model-Based Development',sub:'No code question. Why use a model, how does the motor turn, where does the power come from?',sec:[
{id:'mbd',t:'Drawing a model instead of writing code',h:'Knock the building down on the computer first.',r:'L11 p.2',b:[
{ana:'An architect tests an earthquake on the model in the computer, not on the real building. **Model-Based Design** does the same for control software.'},
{flow:[['Draw','The system is drawn with blocks in Simulink/Stateflow.'],['Try','It is simulated before any hardware exists.'],['Generate code','The tool writes the C code, so there are fewer hand-writing mistakes.'],['Verify','You can trace from the requirement to the model, and from the model to the code (**traceability**).']]},
{big:'The earlier an error is found, the cheaper it is.',x:'All of MBD is built on this. It is also why MBD makes it easier to follow ISO 26262: traceability is ready, verification starts early, and overflow and dead logic are searched for automatically.'},
`### Three rehearsals: MIL, SIL, HIL`,
{tbl:[['Test','What is real?','Which error does it catch?'],['**MIL** Model','Nothing, everything is a model','Wrong control idea'],['**SIL** Software','The generated **C code**','Data type, overflow'],['**HIL** Hardware','**The ECU itself**','Timing, pin, hardware']]},
{sort:'In which rehearsal would it be caught?',b:['MIL','SIL','HIL'],i:[['The PI gains are bad, even the model oscillates',0],['The model is correct, but a 16-bit variable overflows in the generated code',1],['The code is correct, but the real ECU cannot finish within 1 ms',2],['You want to test overcurrent without damaging the vehicle',2,'Real ECU, fake (simulated) motor.']]},
{key:'Where it is used',why:'Powertrain control, ADAS, battery management system. What they have in common: they are control systems that are expensive or dangerous to test.',ex:'“You will develop a BMS. Defend MBD against hand-written code.” Write three reasons: early simulation, automatic code, traceability.'}
]},
{id:'bldc',t:'How does a brushless motor turn?',h:'Always keep the carrot one step ahead.',r:'L11 p.3–14',b:[
{ana:'You hold a carrot on a stick in front of a donkey. Just as it is about to reach the carrot, you move the carrot one step forward. If you don’t, the donkey stops. The carrot is the **stator field**, the donkey is the **rotor**.'},
{hot:'11-3',cap:'Inside a BLDC motor',pts:[[13,77,'Rotor','The part that turns. It carries permanent magnets.'],[19,71,'Stator','The part that stands still. The three coils (U, V, W), 120° apart, are here.'],[26,65,'Hall sensor','Tells you where the rotor is. It answers the question “when should I move to the next step?”.']]},
{w:'bldc'},
{key:'Torque ∝ sin(θ)',why:'θ is the angle between the rotor and the stator field. At 90° the torque is largest, at 0° it is zero. So the moment the rotor reaches the carrot, the pull ends. The field must be moved forward **all the time**.',ex:'“The motor shakes in one place and locks.” → the commutation is not moving forward. A fault in the Hall sensor or in the commutation logic.'},
`### 6-step driving: in three sentences

1. At any moment the current flows through **two phases**, and the third one is idle.
2. By changing these two phases, the field is placed in **6 different directions**.
3. The rotor position decides when to change: a **Hall sensor** or a **back-EMF** measurement (sensorless).`,
{img:'11-10',cap:'Currents in the six steps',x:'In each phase the current is positive, zero and negative in turn.\n\nAt no moment of the turn are all three in use together.'},
{mini:'What if the upper (AH) and lower (AL) switches of the same leg are turned on at the same time?',o:[['The motor runs twice as fast','The current never reaches the motor.'],['The battery is short-circuited','The current flows directly to ground: **shoot-through**. This is why a dead time is left in between.']],a:1},
{img:'11-11',cap:'Speed control',x:'Desired speed → **PI** → inverter → motor → sensor → back to the start.\n\nThe PI and the commutation logic are inside the microcontroller.'},
{key:'Why a discrete PI?',why:'A microcontroller does not measure and calculate continuously, but **at fixed intervals**. A continuous-time C(s) cannot exist in code. It is converted to discrete before code is generated.',ex:'“It worked in Simulink with a continuous PID, but there was a problem after converting it to code. Why?”'}
]},
{id:'buck',t:'Who feeds the core?',h:'From 5 volts to 1.3 volts, without heating up.',r:'L11 p.16–18',b:[
{ana:'There are two ways to lower water pressure. You can close the valve partly and turn the energy into heat (**linear regulator**), or you can open and close the tap very fast (**buck converter**). The second one does not waste energy.'},
{img:'11-16',cap:'System Basis Chip and buck converter',x:'**5 V** → pins (GPIO)\n\n**3.3 V** → memories\n\n**1.3 V** → processor core, from the buck converter'},
{key:'Why a buck for the core?',why:'The core draws **the most current**. In a linear regulator, a power of (5 − 1.3) V × current becomes heat. A buck works by switching, so it is efficient.',ex:'“The board is getting hot; 1.3 V is made from 5 V with a linear regulator. What do you suggest?”'},
{img:'11-17',cap:'BuckConverter.slx',x:'The core is represented by a **resistor** whose value changes.\n\nGoal: to see whether the output voltage is disturbed when the load suddenly increases.'},
{mini:'Roughly what is the duty for 1.3 V from 5 V?',o:[['%26','V_out ≈ D · V_in, 1.3 / 5 = 0.26.'],['%74','That is the time it stays off.'],['%130','Duty cannot go above 100%; a buck can only step down.']],a:0}
]},
{id:'pwm',t:'PWM from the model to the pin',h:'Why can’t the pin drive the motor?',r:'L11 p.19–24',b:[
{w:'pwm'},
{flow:[['MCU pin','The PWM signal. At most about **20 mA**, in other words a whisper.'],['Gate driver','Gives the whisper a megaphone: it provides the power needed to turn on the switches.'],['Inverter','Switches the large current from the battery to the motor on and off.'],['Motor','Its coils smooth the current (**low-pass filter**), so the square wave looks like a sine.']]},
{img:'11-19',cap:'From a weak signal to a strong current',x:'The MCU only **decides**. The inverter does the work.'},
`### From the model to the pin`,
{flow:[['Install the blocks','The Microchip MPLAB blocks are added to Simulink.'],['Draw the model','[[pwm_gen.slx]]: generates a PWM and sends it to **RB4**.'],['Build','The C code is generated.'],['Open it in MPLAB','The [[pwm_gen.X]] project is compiled.'],['Watch','RB4 is visible in the Logic Analyzer.']]},
{img:'11-20',cap:'The ones in the green frame are specific to the MCU',x:'These three blocks are **not ASW**. They are processor-specific drivers: which chip, which compiler, which pin.'},
{mini:'You will move this model to a processor from another brand. What changes?',o:[['The whole model','The control idea does not depend on the processor.'],['Only the MCU-specific blocks','The driver blocks change, the algorithm stays the same. It is the same idea as the layers in AUTOSAR.']],a:1}
]}
]});
