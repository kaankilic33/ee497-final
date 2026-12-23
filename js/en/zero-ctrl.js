/* otomatik uretildi: tools/build.py */
/* Ders 10, 11, 12, 14: sıfırdan anlatım */
EE.zero({
'10.loop':{w:['PID','setpoint','plant','sensor'],a:[
`You set the cruise control of the car to 90. How does the car stay at 90?

Somebody is doing this all the time: looking at the speed, comparing it with 90, giving gas if it is too low, and reducing gas if it is too high. Then looking **again**. That somebody is an ECU.

This loop is called **feedback**: measure the result, compare it with what you want, correct it.`,
`The words of the lesson are really everyday things:

- **Target** (setpoint): what you want. 90.
- **Measured:** what you have now. 80.
- **Error**: target − measured. 90 − 80 = **+10**.
- **Controller:** the one that decides. Our software.
- **Plant:** the thing being controlled. The car. (Here “plant” does not mean a green plant!)

If the error is positive, press more; if it is negative, press less.`],
y:{1:'Six steps make a circle. In the last step the sensor measures and we go back to the start. This circle is repeated hundreds of times per second.',5:'Transfer function is a scary name, but it is a single number: “1 at the input makes how much at the output?” Here 1 degree = 0.0333 volts. Going from degrees to volts, **multiply**; going back from volts to degrees, **divide**.'},
o:['Open loop: does not measure. Closed loop: measures and corrects.','**Error = target − measured.** Do not write it the other way round.','Transfer function = output / input.']},
'10.pid':{w:['PID','overshoot','setpoint','static'],a:[
`The error is +10. So **how much** should we press the accelerator?

The simplest idea: in proportion to the error. If the error is 10, press 10·Kp; if it is 2, press 2·Kp. It gets lighter as you get closer. This is the **P** (proportional) term. [[Kp]] is a number that we choose: “how strongly should I react?”`,
`Why is P not enough alone? You are driving up a hill. When the error falls to 2, P gives very little gas, and that gas only just balances the hill. The car **gets stuck at 88**. There is an error, but it does not close.

**I** (integral) steps in: “We have been 2 short for minutes.” It **adds up** the missing amounts, gives more gas as the sum grows, and finally brings the car to 90.`,
`One more problem: if you approach 90 too fast, you go past it and reach 95. This is called **overshoot**.

**D** (derivative) looks at how fast the error **changes**: “The error fell from 20 to 5 in one second, we are coming too fast, lift your foot.” So it acts like a brake.

P = **now**, I = **past**, D = **where it is going**.`],
y:{4:'The code of the three terms is three short sentences: “error × Kp”, “sum of the errors so far × Ki”, “this error minus the previous error × Kd”. Δt is the time between two measurements.',5:'Somebody calls the function every time. It must **remember** two things for the next call: the sum and the previous error. That is why both are [[static]].'},
o:['P is the error now, I is the sum, D is the speed of change.','If it gets stuck, think of I; if it oscillates, Kp is too high; if it shakes, think of D.','[[integral]] and [[prevError]] must be **static**; prevError is updated **last**.']},
'10.ornek':{w:['torque','plant','PID'],a:[
`This example can come in the exam with different numbers. It looks scary, but the same five lines are calculated in every step:

1. e = target − present value
2. P = Kp × e
3. I = Ki × (the sum of **all** e values **so far**)
4. D = Kd × (this e − previous e)
5. New value = old + (P + I + D) − loss

Then go back to the start. Draw a table with five columns on paper.`,
`**Torque** is a turning force: what you apply when you open the lid of a jar. Its unit is Nm. Here we want to turn a shaft with a force of 45 Nm, and right now we have 5 Nm.

The **disturbance** is friction: it takes away 3 Nm every minute. You are filling a bucket, but there is a small hole in the bottom.`],
y:{2:'k only means “which step”. At k = 0 the torque was 5, one step later 22, and one more step later 35.95. It is getting closer to the target 45, with a smaller step each time.',5:'A bucket with a hole: as the water level gets close to the target, the tap (P) is turned down. At some moment the water coming from the tap equals the water leaving through the hole. The level stops **below** the target. I makes the tap open a little more.'},
o:['The order in every step: e → P, I, D → u → new value.','I adds up all the errors, not only the last one.','If Ki = 0, it gets stuck below the target because of the loss.']},
'10.simulink':{w:['Simulink','PID','back-EMF','torque'],a:[
`**Simulink** is a program where you draw boxes and connect them with arrows instead of writing code. Each box does one job, and the arrows carry numbers. When you press “Run”, you see the result on a graph.

Why is it used? To see how a steering wheel behaves on the computer before you build it. **No code will be asked** from this section; it is enough to know what the boxes do.`,
`The only difficult box is the **Integrator**. It means “accumulate”. If 2 litres per second flow from the tap, the water in the bucket grows by 2 every second: the bucket is the integral of the flow.

- If you accumulate speed, you get **position**. (If you drive at 90 km per hour, the distance you travel accumulates.)
- If you accumulate acceleration, you get **speed**.`],
y:{3:'You always apply the same force to the steering wheel. First it speeds up, then the friction force becomes equal and it turns at a constant speed. The **position** of something that turns at a constant speed keeps increasing.',6:'A motor is both a consumer and a generator. While it turns, it also produces a voltage itself, and this voltage works **against** the voltage that feeds it. As it speeds up, this opposition grows, less current comes in, and the force drops.'},
o:['No code; explain the job of each block.','Integrator: acceleration → speed → position.','Speed rises → back-EMF rises → current falls → torque drops.','The Kd in the mechanical model is damping, not the Kd in PID.']},
'11.mbd':{w:['MBD','Simulink','MIL','SIL','HIL','ISO 26262'],a:[
`You wrote new brake software. Would you do the first test in a real car with a real person driving? No.

First you build a **fake car** on the computer. You test the software in that fake car. If it crashes, nobody gets hurt; you fix it and try again. This approach is called **Model-Based Design** (MBD).`,
`It has one more advantage: when you draw the control idea with boxes in Simulink, the tool **writes the C code itself**. Mistakes of hand-written code, such as a forgotten semicolon or an overflowing variable, become fewer.

**Traceability** in the lecture notes means this: when somebody asks “why is this line of code here?”, you can go backwards and show which requirement it fulfils.`],
y:{4:'In the three rehearsals, the **real part** grows. MIL: everything is on paper. SIL: the code is real, the rest is fake. HIL: the ECU box is real, the car is fake. In the theatre, first the text is read, then there is a rehearsal on stage without costumes, then one with costumes.'},
o:['MBD: draw, try, let the tool write the code, verify.','MIL = model, SIL = generated code, HIL = real ECU.','An error is cheap if it is found early.']},
'11.bldc':{w:['BLDC','rotor','stator','commutation','Hall sensor'],a:[
`When you bring two magnets close, they pull each other. If you have a magnet that can turn, and you keep **moving forward** the point that pulls it, the magnet keeps turning after it. This is the whole idea of an electric motor.

- The magnet that turns: **rotor**
- The coils standing around it: **stator**. When current flows through a coil, it acts like a magnet.`,
`To move the pulling point forward, we switch the current from one coil to another. This switching is called **commutation**.

In old motors, carbon brushes did this; they rubbed and wore out. In a **BLDC** (brushless) motor, the **software** does the switching. For this it must know where the rotor is, and the **Hall sensor** tells it.`],
y:{3:'When the rotor is exactly in line with the field, there is nowhere left to be pulled to, and the force becomes zero. If it stands sideways (90°), it is pulled the strongest. This is why the field must always be one step ahead.',4:'Give current to two of the three coils and let one rest. Which two? It depends on the position of the rotor. There are six different choices; go through all of them in order: one turn.',7:'This is the same feedback circle as in Lesson 10. The only difference: now the plant is the motor, and the measured thing is the speed.'},
o:['The field must always be ahead of the rotor. Torque ∝ sin θ.','If the commutation stops, the motor shakes, locks and heats up.','If the upper and lower switches are turned on together, there is a short circuit: **shoot-through**.','The PI must be **discrete**, because the processor works step by step.']},
'11.buck':{w:['buck converter','System Basis Chip','duty cycle','voltage'],a:[
`The battery gives 12 volts, but the processor core wants only 1.3 volts. More than that burns it. The voltage must be **stepped down**.

The easy way: turn the extra into heat in a resistor and throw it away. It works, but energy is wasted and the board heats up.

The smart way: turn a switch on and off very fast. If it is on for a quarter of the time, the output is a quarter on average. This circuit is called a **buck converter**.`,
`How long it stays on is the **duty** ratio:

**output ≈ duty × input**

1.3 volts from 5 volts: duty = 1.3 / 5 = 0.26, which is **26%**. That is the whole calculation.`],
y:{1:'The **System Basis Chip** is the power distributor on the board. A single chip prepares different voltages for different customers. (The external watchdog in Lesson 6 is usually inside it too.)'},
o:['V_out ≈ D × V_in.','The core draws a lot of current; a linear regulator gets hot, a buck does not.','5 V to the pins, 3.3 V to the memory, 1.3 V to the core.']},
'11.pwm':{w:['PWM','gate driver','inverter','electric current'],a:[
`One pin of the processor can give at most 20 mA; that is only just enough for a small LED. A motor wants hundreds of times more.

The solution is a chain of command: the processor **whispers** (“turn on”), the **gate driver** repeats it by shouting, and the strong switches called the **inverter** turn on the large current from the battery to the motor.

The processor does not carry the power; it only says **when** to turn on.`],
y:{4:'The way from the drawing in Simulink to the real pin on the chip: draw the boxes → convert to C code → compile in MPLAB → watch the signal on pin 4 of port B (RB4).'},
o:['MCU ≈ 20 mA; it cannot drive a motor.','MCU → gate driver → inverter → motor.','The coil of the motor smooths the current (low-pass filter).','When the chip changes, only the chip-specific blocks change.']},
'12.v48':{w:['DC-DC converter','buck converter','inverter','electric current','ASW','BSW'],a:[
`Power = voltage × current. There are two ways to carry the same power: low voltage and **high current**, or high voltage and **low current**.

High current needs a thick and heavy cable. If you connect powerful parts such as the air conditioning compressor to 48 V, the current falls to a quarter and the cable gets thinner. This is the reason for the 48 volts in new vehicles.`,
`But the radio, the lamps and the ECUs still want 12 volts. Instead of designing all of them again, we add a box that steps 48 down to 12: the **DC-DC converter**.

This whole lesson is about the **software** of that box. The layers in Lesson 8 (ASW, RTE, BSW) are used here in a real job.`],
y:{4:'When the upper switch is on, 48 V passes; when the lower one is on, 0 V. A quarter of the time the upper one, three quarters of the time the lower one: 12 V on average. The coil and the capacitor (LC) turn this on-off into a smooth voltage.'},
o:['Powerful loads 48 V, electronics 12 V.','The DC-DC converter steps 48 down to 12.','D = 12 / 48 = 25%. If the input falls, the duty rises.']},
'12.kontrol':{w:['ADC','duty cycle','voltage divider','setpoint'],a:[
`The output must always stay at 12 V. But when you turn on the headlights, the load grows and the voltage falls a little. Who will correct it?

The software. It is the same circle as in Lesson 10: **measure → compare with 12 → change the duty**. Too low? Keep the upper switch on a little longer. Too high? Make it shorter.`,
`There is one obstacle when measuring: an ADC pin cannot take more than 5 volts, and we want to measure 12.

With two resistors we first bring the voltage down to a quarter: 12 → 3 V. This circuit is called a **voltage divider**.

But be careful: the ADC now sees 3 V. If the software **forgets** to multiply this by 4, it thinks the output is 3 V.`],
y:{4:'Know the path in both directions. Real world → divider (÷4) → ADC number. Software: ADC number → volts → (×4) → real voltage.'},
o:['If it is too low, the duty rises; if it is too high, the duty falls.','12 V is not connected directly to the ADC; a divider is needed.','Compensate for the divider in software, or the output jumps to 45 V.']},
'12.model':{w:['Simulink','PID','wind-up','duty cycle'],a:[
`The model on the computer has two things: the **software** (the control that keeps 12 V) and a **fake circuit** (battery, coil, load). The fake circuit is only for testing.

The code we load into the chip is only the software part. A coil has no code; in real life the coil sits on the board.

This is why we clean up the model before we generate code.`],
y:{0:'The five steps in short: first try it in a fake world, then generate the code of only the part that **decides**, combine it with the layers that touch the hardware (RTE, BSW), and test again.',3:'Behind every row there is one question: “Will this run **inside** the chip?” If not, remove it. If yes, put it into a form that the processor understands.'},
o:['Code is generated only for the control part.','Continuous PID → **discrete PI**, because the chip works step by step.','The duty is limited to 0.01–0.95, which prevents integral wind-up.','A project has only one [[main()]].']},
'12.zincir':{w:['ASW','RTE','BSW','MCAL','interrupt'],a:[
`The bell rings every 10 microseconds. The same job at every ring: measure, calculate, apply. But **three separate teams** share this job:

- **ASW:** does the calculation. “Duty should be 27%.” It does not know the chip.
- **BSW:** touches the chip. It reads the ADC and sets the PWM. It does not know why.
- **RTE:** carries messages between the two.`,
`Why don’t they talk directly? If the code that calculates knows the name of the ADC, it gets **glued** to that chip. When the chip changes tomorrow, the calculation code has to change too.

Two new names: **SchM** listens to the bell and starts the sequence. **IoHwAb** converts the number to volts (ADC 2457 → 12 V).`],
y:{2:'Reduce the six steps to three words: **measure** (first two), **calculate** (middle two), **apply** (last two). Everything that passes between them goes through the RTE.'},
o:['Timer → SchM → measure → ASW calculates → apply.','The ASW knows only the RTE.','If you skip layers: it cannot be moved to another chip, and it cannot be tested without hardware.']},
'12.test':{w:['debugger','PWM','ADC'],a:[
`You do not have the board yet, but you want to test the software. The **simulator** of MPLAB runs a fake chip on the computer.

The fake chip has no real voltage to measure. So you tell it: “act as if there were 500 mV on the AN0 pin.” This is called a **stimulus**. Then you watch on a graph how the PWM outputs change.`],
y:{0:'Open the project → choose the fake voltage → apply it (Fire) → pause → look at the graph. Is it the same as the expected result?'},
o:['Stimulus = fake input, Logic Analyzer = watch the output.','PWM1H and PWM1L must be the opposite of each other.','0.5 V × 4 = 2 V < 12 V → the duty goes to the upper limit.']},
'14.kavram':{w:['hazard','risk','mitigation','functional safety','ECC'],a:[
`All electronics fail one day. When your phone fails, it is annoying. When the brakes of your car fail, it can kill.

Functional safety does not say “it must never fail”, because that is impossible. It asks: **what will happen when it fails?** How do we make sure that it fails without hurting anyone?`,
`Learn five words with a single story. There is a **dog** at home:

- **Hazard:** the dog itself (the source of the harm)
- **Risk:** the probability of a bite × how bad the bite is
- **Mitigation:** putting it on a leash (the measure)
- **Residual risk:** the chance that the leash breaks (what remains)
- **Safety:** the remaining risk is acceptable to everyone`],
y:{1:'The ship story with the same words: the iceberg is there (hazard), the ship may hit it (risk), we put a lookout (mitigation), at night the lookout may not see it (residual risk).',3:'A 0 in memory can turn into a 1 by itself. ECC is a relative of the CRC in Lesson 7: it stores a few extra bits. But it does not only notice the error, it **finds and corrects** the wrong bit.'},
o:['Hazard = source. Risk = probability × severity.','Mitigation = measure, residual = what remains.','Safety is not “zero risk”, it is **acceptable** risk.','Noticing that the protector has failed = functional safety.']},
'14.iso':{w:['ISO 26262','ASIL','QM','HIL'],a:[
`A radio failure and a brake failure are not equally serious. If you tested the radio as much as the brakes, the car would cost more than anyone could pay.

This is why every hazard gets a **grade**: **ASIL**. A is the lightest, **D is the most serious**. The grade tells you how many measures you must take. Something that has nothing to do with safety is called **QM** (normal quality is enough).`,
`Three questions decide the grade:

- **S**everity: if it happens, how badly does it injure? (0–3)
- **E**xposure: how often does that situation occur? (0–4)
- **C**ontrollability: can the driver save the situation? The larger the number, the **harder** it is (0–3)

The brakes do not work on the motorway: serious (S3), motorway driving is frequent (E4), cannot be controlled (C3) → D.`],
y:{1:'Going down the left arm of the V, you describe “what do we want?” in more and more detail. Going up the right arm, you test each level against the one opposite. So every requirement has a test.',3:'From top to bottom, the same requirement becomes more and more concrete. “It must not be dangerous” → “detect and shut down” → “this circuit shuts it down” → “this code shuts it down”.',7:'10-9-8-7 → D-C-B-A. This is all you have to memorize. If the question does not give S, E and C, you choose them; defend each number you choose with one sentence.'},
o:['S + E + C: 10 D, 9 C, 8 B, 7 A, below that QM.','D is the strictest.','Put the protection in both hardware and software; if one freezes, the other shuts it down.','V-model: every requirement has a test opposite it.']},
'14.ariza':{w:['fault','FTTI','safe state','malloc','debounce'],a:[
`Three words that are the same in everyday speech, but **different** in the exam. Think of an illness:

- **Fault:** the virus entered the body. Something is wrong, but there is no symptom.
- **Error:** you have a fever. Now the values are wrong.
- **Failure:** you cannot get out of bed. You cannot do your job.

The goal is to catch it at the first step and stop it from reaching the third.`,
`Two questions summarize the rest of the lesson:

1. **How much time do I have?** The time between the fault and the injury: **FTTI**. Detection + reaction must be shorter than this.
2. **Where do I escape to?** The harmless state to go to when something fails: **safe state**. It is different for the brakes, for the camera and for the radio.`],
y:{5:'Example: FTTI 100 ms. You detected the fault in 40 ms and shut down in 30 ms. 40 + 30 = 70 ≤ 100. Safe.',8:'Don’t memorize the table; in every row ask: “Which state is **least harmful** when it fails?” For the wiper it is not stopping, but continuing to wipe; for the radio it is not silence or shouting, but a medium sound level.',12:'The dangerous one asks the store for space at the moment the message arrives. The safe one reserved its space from the start. The message has at most 8 bytes anyway.'},
o:['Fault → error → failure. Catch it early.','Systematic = design error, all of them have it. Random = hardware that fails over time.','**Detection + reaction ≤ FTTI.**','A safe state does not lie: a black screen instead of a frozen image.','While running: no malloc, use a static array.']},
'14.tasarim':{w:['safe state','lock-step','redundancy','static'],a:[
`“The car must not brake by itself.” A good wish, but what will the programmer write with it? The wish is made **measurable** step by step:

1. **Safety goal:** it must not brake suddenly.
2. **FSR** (*what* must be done): an unreasonable brake request must be noticed.
3. **TSR** (*how*): two pedal sensors must be compared; if they differ by more than 10%, it must be caught within **10 ms**.

If there is a **number** in it, it is a TSR. If there is a number, you can test it.`,
`Why two sensors? If you have only one clock, you cannot tell that it is broken. If you have two clocks and they show different times, it is **certain** that one of them is broken. This is called **redundancy**.

The same idea in the processor is **lock-step**: two cores do the same calculation, and if the results are different, one of them has failed.`],
y:{2:'The code checks “is there a difference?” every millisecond. Seeing it once is not enough (it can be noise). If it sees it **10 times in a row**, it puts the brake into the safe state. If a good measurement comes in between, the counter is reset.',8:'The order at a mismatch: first stop the motion (torque 0), then cut the energy, and last tell everyone.'},
o:['FSR = what, TSR = how and **how many ms**.','Pattern: static counter → increase it if the difference is large → safe state at the threshold → reset when it is good again.','Lock-step catches a random hardware fault, it cannot catch a software error.']},
'14.diag':{w:['BIST','CRC','loopback','NTC','watchdog','volatile'],a:[
`Before you go to the doctor, you measure your blood pressure. The ECU also measures itself: at every start it does small tests. “Can I get 3 × 7 + 5 = 26? Is my program corrupted? Does my communication line work?” This is called **BIST** (built-in self-test).`,
`What happens if a sensor wire breaks? Most of the time there is no error message, only **a nonsense number**: 0 V or 5 V.

The remedy is easy: treat values that a healthy sensor would never give as a fault. If a healthy pedal is always between 0.5 and 4.5 V, then when you see 0.1 V you should not say “the pedal is not pressed”, but “**the wire is broken**”.`],
y:{3:'The danger is here: when the sensor that protects against overheating is disconnected, the software thinks “it is freezing cold” and never shuts down. So the protection is silent exactly when it is needed.',7:'The pattern of every test is the same: test something **known**, and if the expected result does not come, [[return false]]. If all of them pass, [[return true]].',9:'Four moves: check “was it the dog last time?”, clear the flag, wake the dog up, feed it forever.'},
o:['A measurement outside the limits = broken wire or short circuit.','BIST: test a known result, false if it does not match.','Flash → CRC, UART/CAN → loopback, ADC → bandgap.','A watchdog catches a freeze, it cannot catch a wrong calculation.']},
'14.dem':{w:['DTC','DEM','DCM','FIM','UDS','freeze frame','NVM'],a:[
`The engine lamp in your car came on. You went to the mechanic, who plugged in a small device and read “P0301”. Where did that code come from?

The ECU **recorded** the fault the moment it saw it. That code is called a **DTC**. The record stays in memory that is not erased when you turn off the ignition, so the mechanic can read it even months later.`,
`Four workers share this job:

- **DEM:** decides that there is a fault and records it. (E = Event)
- **DCM:** talks to the mechanic’s device. (C = Communication)
- **FIM:** forbids some functions while there is a fault. (I = Inhibition)
- **NvM:** keeps the record in permanent memory.

Look at the middle letter and remember the job.`],
y:{4:'It does not believe a fault after seeing it once; it adds one to the counter at every bad measurement and subtracts one at every good measurement. If the counter reaches the threshold, the DTC is written. Then FIM checks: if there is a DTC, forbid the fan and allow the backup pump.',6:'The mechanic asks, DCM meets the question at the door, gets the answer from inside and gives it back. If the mechanic asks for something wrong, DCM says “no” (NRC, negative response).'},
o:['DEM records, DCM talks, FIM forbids, NvM stores.','DTC = what failed. Freeze frame = what the situation was at that moment.','Do not decide from a single measurement: debounce counter.','OBD-II is for emissions and vehicles on the road; UDS is for everything, including loading software.']}
});
/* Kutulara ayırma oyunlarında her kutunun kuralı: yanlış da doğru da olsa sebep görünsün */
(()=>{const R={
'4.tip':['Between 0 and 255 and never negative: one byte is enough.','It can be negative, but it does not go beyond ±32 767.','It goes above 65 535, so 32 bits are needed.'],
'4.omur':['Its value must not be erased when the function ends.','Something like an interrupt changes it in the background; always read it again.','It must not change during the program.','The original is defined in another file.'],
'4.fonk':['The function will only read it, so a copy is enough.','The function needs to change the original variable.'],
'5.pointer':['The value inside x.','The address of x, which is what is written inside p.','p is a box too; this is its own address.'],
'5.bellek':['The temporary variables of a function; they are erased when the function ends.','Space requested with malloc; it is given back with free.','Those that live during the whole program: global and static.','Program code and data that does not change.'],
'5.struct':['You have the struct itself.','You only have its address (pointer).'],
'6.gpio':['Direction: input or output?','Analog or digital?','Writing a value to the output.','Reading the value at the input.'],
'6.isr':['Short and finishes at once.','Takes a long time or makes you wait; it is a job for main.'],
'6.wdt':['The program cannot move forward, the watchdog cannot be fed.','The program keeps running (even if the result is wrong).'],
'7.harita':['Many slow devices, only two wires.','Very fast data on the same board.','Two devices, a simple connection.','Many ECUs across the vehicle.'],
'8.katman':['It touches the registers of the chip.','It knows which sensor is on which pin.','The only door the SWC can talk to.'],
'9.suspend':['It is waiting for something; it wakes up by itself when the event comes or the time runs out.','Somebody suspended it; only vTaskResume can release it.'],
'9.sem':['It protects something shared: only one at a time.','It only gives a signal: “it happened!”','It carries a value.'],
'10.pid':['A strong reaction to the error right now.','The sum of past errors.','How fast the error changes.'],
'11.mbd':['Everything is a model: the control idea is tested.','The generated C code is tested.','The real ECU is tested.'],
'12.v48':['A load that draws a lot of power.','Low-power electronics.'],
'12.zincir':['It decides, it does not know the hardware.','It only carries.','It touches the hardware or converts a number to volts.'],
'14.kavram':['The thing that is the source of the harm.','Probability × how serious the result is.','The measure that is taken.','What remains after the measure.'],
'14.ariza':['A design or code error: every product has the same one.','Hardware that fails over time or at random.'],
'14.dem':['Decides that there is a fault and records it.','Talks to the device outside.','Forbids a function while there is a fault.','Keeps it even when the ignition is off.'],
'heap':['The reserved space was not given back.','Space that was already given back is still being used.','malloc failed, but it was not checked.'],
'uart':['The new byte must not be written before the previous one has gone.','Both sides must run at the same speed.','If the module is not enabled, nothing is sent.'],
'rtos':['The one that protects a shared resource.','The one that carries data.','The one that gives a signal.']};
for(const L of [...EE.lessons,...EE.labs])for(const s of L.sec||[L])for(const b of s.b||[])if(b.sort&&!b.r){const r=R[L.sec?L.id+'.'+s.id:L.id];if(r&&r.length===b.b.length)b.r=r;else console.error('no rule',L.id,s.id,b.sort)}})();
