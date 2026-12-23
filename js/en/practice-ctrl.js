/* otomatik uretildi: tools/build.py */
/* Ders 10, 11, 12, 14 antrenmanı. 11, 12 ve Simulink: kod yazdırma yok */
(function(){const X=(id,e)=>({...EE.old[id],...e});
EE.practice(10,{k:[
['Target 45, measured 40. What is the error?',['5','-5','85','0'],0,'Wanted − measured.','L10 p.6'],
['What do you call a system that measures its output and corrects it?',['Open loop','Closed loop','Watchdog','Buck'],1,'There is feedback.','L10 p.3–6'],
['Which term brings a small steady-state error to zero?',['P','I','D','None of them'],1,'It is the one that accumulates.','L10 p.7'],
['The D term looks at the sum of past errors.',false,'That is the I term. D looks at the **rate of change** of the error.','L10 p.7'],
['In the car example, which one is the “plant”?',['Driver','Car','Accelerator pedal','Speedometer'],1,'The thing that is controlled. The person driving is the controller.','L10 p.3'],
X('10.loop.4',{q:'Angle sensor with a potentiometer: 10 V at 300° (0.0333 V/°).'})
],o:[
'10.pid.6',
{t:'fill',q:'Kp = 0.5, Ki = 0, Kd = 0. Target 60, measured 50. Plant: T(k+1) = T + u − 3.',txt:'u = ⟦5⟧, T(1) = ⟦52⟧, next error = ⟦8⟧',bw:['0.5 × 10.','50 + 5 − 3.','60 − 52.'],ref:'L10 p.13–15'},
{t:'fill',q:'In this system (Ki = 0), where does the output **get stuck**? When it is stuck, u exactly covers the loss: u = 3.',txt:'0.5 · e = 3 → e = ⟦6⟧. The output stays at ⟦54⟧, it cannot reach 60.',bw:['When the error is 6, the command from P only just covers the loss.','60 − 6. This is the reason I exists.'],ref:'L10 p.16–21'},
'10.ornek.4',
['What do you expect if you increase Kp a lot?',['Oscillation','Slower response','Steady-state error increases','Noise decreases'],0,'','L10 p.7'],
['With a noisy sensor, which term do you make smaller?',['P','I','D','Set all to zero'],2,'The derivative amplifies noise.','L10 p.7'],
'10.simulink.10',
['In Simulink, why does the position of a steering wheel with constant torque keep increasing?',['The speed becomes constant but not zero','The torque keeps increasing','The integral term is wrong','J is zero'],0,'Constant speed = position that keeps moving forward.','L10 p.26–27']
],z:[
X('10.pid.5',{bw:['It must stay alive between calls.','Desired minus measured.','Add to it, do not erase it.','Its difference from the previous error.','The I term is multiplied by the sum.','The D term by the change.','Save it for the next round.']}),
{t:'bug',q:'The PID runs, but the steady-state error never closes and D has no effect at all.',code:`float pid(float ref, float y) {
  float sum = 0;
  static float prev = 0;
  float e = ref - y;
  prev = e;
  sum += e * DT;
  return KP * e + KI * sum + KD * (e - prev) / DT;
}`,bad:{2:'[[static]] is missing: the sum is reset in every call, so I does not work.',5:'prev is updated **before** the difference is taken. e − prev is always 0.'},hints:['Which variable should stay alive but dies?','What is e − prev equal to?'],ref:'L10 p.8'},
X('10.ornek.9',{walk:[['What happens in one round?','Write the real-life order: **measure, think, apply, save.**'],['Measure','The target is 45.','float e = 45.0f - T;'],['Add to memory','For the I term.','sum += e;'],['Think','Add the three terms. The step is 1 minute, so there is no need to multiply by DT.','float u = KP * e + KI * sum + KD * (e - prev);'],['Apply','Friction steals 3.','T = T + u - 3.0f;'],['Save','D will use this in the next round. It must be **at the very end**.','prev = e;']]}),
{t:'write',q:'Limit the PID output to 0.01–0.95 and **do not grow** the integral while at the limit (anti wind-up). [[integral]] and [[e]] are ready; the function should return the duty.',starter:`float integral = 0.0f;

float pi_step(float e) {
  float u = KP * e + KI * (integral + e);

}`,checks:[['Upper limit',/u>=?0?\.95/],['Lower limit',/u<=?0?\.01/],['Returns 0.95',/(return|u=|\?)0?\.95/],['Returns 0.01',/(return|u=|\?)0?\.01/],['The integral is updated',/integral\+=e|integral=integral\+e/],['The integral is updated only when not outside the limits',c=>/return0?\.95f?;[\s\S]*return0?\.01f?;[\s\S]*integral\+=e|return0?\.01f?;[\s\S]*return0?\.95f?;[\s\S]*integral\+=e|else\{?integral\+=e|if\([^)]*0?\.01f?&&[^)]*0?\.95f?\)\{?integral\+=e/.test(c)]],sol:`float integral = 0.0f;

float pi_step(float e) {
  float u = KP * e + KI * (integral + e);
  if (u > 0.95f) return 0.95f;
  if (u < 0.01f) return 0.01f;
  integral += e;
  return u;
}`,walk:[['What is the problem?','If you keep pushing while the door is locked, you fly inside when it opens. The same happens if the integral grows while the duty is stuck at 0.95.'],['Did it hit the upper limit?','If it did, return the limit and **leave**. The lines below are not reached.','if (u > 0.95f) return 0.95f;'],['Lower limit','','if (u < 0.01f) return 0.01f;'],['If we got here, we are free','We are not at the limit, so we can accumulate the error.','integral += e;'],['Result','','return u;']],ref:'L10 p.8, L12 p.19'}
]});
EE.practice(11,{k:[
['What does MBD stand for?',['Model-Based Design','Motor Brake Driver','Memory Bus Device','Main Board Design'],0,'','L11 p.2'],
['What is tested in a SIL test?',['Only the model','The generated C code','The real ECU','The real vehicle'],1,'MIL is the model, SIL is the code, HIL is the real ECU.','L11 p.2'],
['Which part of a BLDC motor stands still?',['Rotor','Stator','Magnet','Shaft'],1,'','L11 p.3'],
['In 6-step drive, through how many phases does current flow at any moment?',['1','2','3','6'],1,'The third one is idle.','L11 p.9'],
['The Hall sensor tells the position of the rotor.',true,'','L11 p.6'],
['Why can an MCU pin not drive the motor directly?',['It gives at most about 20 mA','It cannot produce PWM','Its voltage is too high','It is too slow'],0,'A gate driver and an inverter go in between.','L11 p.19']
],o:[
'11.mbd.4','11.pwm.5','11.bldc.14',
['The rotor is fully aligned with the stator field (θ = 0). Torque?',['Highest','Zero','Constant','Negative'],1,'Torque ∝ sin θ.','L11 p.8'],
{t:'match',q:'Match the voltage to what uses it.',p:[['5 V','GPIO'],['3.3 V','Memories'],['1.3 V','Processor core']],ref:'L11 p.16'},
['Why is the core supply not a linear regulator?',['It produces a lot of heat at high current','It cannot give 1.3 V','It needs PWM','It is expensive'],0,'Voltage difference × current = heat.','L11 p.16'],
'11.pwm.6'
],z:[
{t:'open',q:'**Story.** A vacuum cleaner motor turns a few rounds, then trembles and locks at one point and heats up. The supply is fine. Explain what happened with the words “load angle” and “commutation”.',ans:'The stator field is no longer being **moved forward**, so **commutation** has stopped. The rotor aligns with the field and the **load angle** goes to 0. The torque is proportional to sin θ, so it becomes zero; but the current keeps flowing and heats the coil. The first place to check is the Hall sensor and the commutation logic.',pts:['Commutation stopped','θ ≈ 0','Torque ∝ sin θ ≈ 0','Current continues, it heats up','Hall / commutation logic'],hints:['The carrot is no longer moving forward.'],ref:'L11 p.6–8'},
{t:'open',q:'**Story.** Your manager says “The code we write by hand has worked for years, why should we pay for Simulink?” Convince them with three reasons for the battery management project.',ans:'1. **Early simulation:** you can test before the hardware arrives and without burning a battery. 2. **Automatic code:** hand-writing errors decrease; overflow and dead logic are searched for automatically. 3. **ISO 26262:** traceability from requirement to code is ready, MIL/SIL/HIL tests are repeatable. Errors are found early, so the total cost goes down.',pts:['Early simulation','Automatic code','Traceability / ISO 26262','Early error = cheap error'],hints:['Is it cheaper to find the error in the car or on the computer?'],ref:'L11 p.2'},
{t:'open',q:'PWM is a square wave, so why is the motor current close to a sine? Also give a comparison in one sentence.',ans:'The **inductance** of the motor does not allow the current to change suddenly; it filters out the high-frequency switching (**low-pass filter**). It is like pushing a heavy flywheel with short pushes: the pushes are separate, the rotation is smooth.',pts:['Inductance','Low-pass filter'],ref:'L11 p.19'}
]});
EE.practice(12,{k:[
['Why does a 48 V vehicle still have a DC-DC converter?',['There are ECUs and sensors that use 12 V','48 V is forbidden','The motor needs 12 V','CAN carries 12 V'],0,'','L12 p.2–4'],
['V_out ≈ D · V_in. What is D to get 12 V from 48 V?',['%12','%25','%48','%75'],1,'12 / 48.','L12 p.7'],
['V_out dropped below the target. Duty?',['Increases','Decreases','Does not change','Becomes zero'],0,'More energy is taken from the input.','L12 p.10'],
['PWM1H and PWM1L must be on at the same time.',false,'48 V flows directly to ground: shoot-through.','L12 p.38'],
['Why is there a voltage divider?',['The ADC pin cannot handle 12 V','To increase the output','For the PWM','To make noise'],0,'The limit is 5 V or 3.3 V.','L12 p.10'],
'12.model.9'
],o:[
'12.v48.6','12.kontrol.6',
{t:'match',q:'The change before generating code, and its reason',p:[['Continuous PID → discrete PI','The MCU works step by step'],['The Simscape parts are removed','The circuit is outside the chip'],['A 0.01–0.95 limit is added','Integral wind-up and extreme duty values are prevented'],['Only the phase1 output stays','The hardware produces the complementary signal']],ref:'L12 p.13–19'},
'12.zincir.7','12.test.2',
{t:'order',q:'Describe one control round.',s:['The timer interrupt comes, SchM wakes up','The output voltage is measured (RTE → IoHwAb → ADC)','The measurement is given to the ASW through the RTE','The PI calculates the new duty','The duty is taken through the RTE and applied to the PWM'],ref:'L12 p.30–31'},
['What is the job of the SchM?',['Calling the periodic jobs on time','Reading the ADC','Calculating the PI','Sending CAN messages'],0,'','L12 p.29']
],z:[
{t:'open',q:'**Story.** In the lab a 48→12 V converter was started for the first time, the output jumped to 45 V and the bulb burst. The circuit was checked and it is fine. The output is measured with a 1/4 divider. What was forgotten, and why 45 V and not 48?',ans:'The software **did not compensate for the divider ratio**: it thinks 12 V is 3 V. The error always stays positive, so the PI increases the duty until it hits the **0.95 limit**. V_out ≈ 0.95 · 48 = **45.6 V**. Fix: divide the measured voltage by the divider ratio.',pts:['The divider ratio was forgotten','The error stays positive, the duty increases','Limit of 0.95 → 45.6 V','Fix: divide by the ratio'],hints:['What does the software think the 3 V at the ADC pin is?','What is the highest value of the duty?'],ref:'L12 p.10, 19, 33'},
{t:'open',q:'**Story.** To save time, the new engineer called the ADC driver directly from the ASW. The test passed. Why do you reject it in the code review? Give three reasons.',ans:'1. The ASW now **depends on that chip**; if the MCU changes, the application changes. 2. The ASW **cannot be tested** without the hardware (there is no ADC in SIL). 3. The **RTE is skipped**, so the unit conversion and the limits (IoHwAb) are not used, and the architecture and the division of work are broken.',pts:['Portability','Testability','A layer/the RTE is skipped'],hints:['What if the chip changes? Testing without hardware?'],ref:'L12 p.23–33, L8 p.21'},
{t:'open',q:'What is integral wind-up? Explain it with the converter example and write how it is prevented.',ans:'While the output is short-circuited, 12 V cannot be reached; the error continues and the duty hits 0.95, but the **integral keeps growing**. When the short circuit is gone, the duty stays high for a long time because of the swollen integral, and the output goes above 12 V. Prevention: limit the output with **saturation** and stop the integral while at the limit (anti wind-up).',pts:['The integral grows while the output is at the limit','Then a long overshoot','Saturation / anti wind-up'],hints:['Pushing against a locked door.'],ref:'L12 p.19'}
]});
EE.practice(14,{k:[
['In the iceberg example, what is the iceberg itself?',['Risk','Hazard','Mitigation','Safety'],1,'The source of the harm.','L14 p.3'],
['Which level is the most critical?',['ASIL A','ASIL B','ASIL D','QM'],2,'','L14 p.11'],
['Functional safety removes all faults.',false,'It makes the fault **safe**.','L14 p.18'],
['Which is the functional safety standard for cars?',['ISO 26262','ISO 9001','IEC 60601','ISO 11898'],0,'11898 is the CAN standard.','L14 p.7'],
['What is the safe state of a rear view camera?',['Last picture','Black screen','Fast picture','Green screen'],1,'A frozen picture is misleading.','L14 p.21'],
['What does a watchdog catch?',['A wrong formula','Frozen software','A broken cable','A low baud rate'],1,'','L14 p.35'],
'14.kavram.6','14.ariza.14'
],o:[
'14.iso.8',
['Which error can lock-step **not catch**?',['A bit flip in a register','A wrong formula that runs on both cores','A broken ALU in one core','Temporary electrical noise'],1,'Both make the same mistake.','L14 p.24'],
['FTTI is 100 ms, reaction is 30 ms. How long can detection take at most?',['100 ms','70 ms','130 ms','30 ms'],1,'Detection + reaction ≤ FTTI.','L14 p.20'],
'14.tasarim.8','14.dem.8','14.dem.10',
{t:'fill',q:'NTC at the bottom, Rs at the top (+5 V).',txt:'When the temperature rises, V_o ⟦decreases¦decrease¦drops¦falls¦goes down⟧. If the cable breaks, V_o = ⟦5¦5.0⟧ V.',bw:['The NTC resistance drops, and so does its share of the voltage.','No current, so no voltage drop on Rs; the pin sees 5 V.'],ref:'L14 p.32'},
['The fault counter threshold is 3, sampling is every 10 ms. When is the fault confirmed at the latest?',['10 ms','30 ms','3 ms','100 ms'],1,'3 samples × 10 ms. The FTTI must be longer than this.','Project: dem'],
['OBD-II or UDS? “Load new software onto the ECU.”',['OBD-II','UDS'],1,'Flashing and security access are in UDS.','L14 p.38']
],z:[
X('14.diag.6',{q:'Temperature protection; if the NTC breaks, the ADC reads the highest value. Find the two lines that are wrong for safety.'}),
X('14.diag.13',{bw:['3 × 7 + 5.','If it does not match, the program is corrupted.','Tolerance on both sides of 1.25 V.','Exactly what you sent must come back.','If all of them passed.']}),
X('14.dem.9',{bw:['The FID is the position number in the array.','If the event continues, ban it; if it is over, let the ban go away by itself.','Check if there is a ban.','If there is, leave without doing anything.']}),
X('14.tasarim.3',{q:'TSR: “If the difference between BPP1 and BPP2 is more than 10%, it must be detected within 10 ms.” The function is called **once every 1 ms**. If the difference continues, call [[enter_safe_state()]] after 10 ms at the latest; if it is fine again, reset the counter.',walk:[['How do we measure 10 ms?','The function is called once every 1 ms. **10 calls = 10 ms.** You need a counter, not a clock.'],['The counter must stay alive','A normal variable dies when the function ends and always starts from 0. A static one does not die.','static uint8_t faultMs = 0;'],['Is the difference big?','bpp1 − bpp2 can also be negative. Take its absolute value.','if (abs(bpp1 - bpp2) > 10) {\n}'],['Count and decide','','faultMs++;\nif (faultMs >= 10) {\n  enter_safe_state();\n}'],['If it is fine again, forget it','Otherwise scattered errors add up during the day and shut off the brake.','else {\n  faultMs = 0;\n}']]}),
X('14.iso.9',{walk:[['Rule','Add S, E and C. 10 → D, 9 → C, 8 → B, 7 → A, below that QM.'],['First the exception','S0 means “no injury”. QM without looking at the sum.','if (s == 0) return ‘Q’;'.replace(/[‘’]/g,"'")],['Choosing by a number','If there are many constant values, [[switch]] is easier to read than a chain of ifs.','switch (s + e + c) {\n}'],['The cases','return leaves immediately, so break is not needed.',"case 10: return 'D';\ncase 9:  return 'C';\ncase 8:  return 'B';\ncase 7:  return 'A';"],['Everything else','',"default: return 'Q';"]]}),
{t:'write',q:'The current sensor is read in two ways. If the two differ by more than 5 A, or if one of them goes above 100 A, turn off the PWM ([[pwm_off()]]) and return false. Otherwise true.',starter:`bool current_ok(int i1, int i2) {

}`,checks:[['Absolute difference',/abs\(i[12]-i[12]\)|i1-i2>5\|\|i2-i1>5/],['Threshold of 5',/>5|<=5|>=6/],['i1 limit',/i1>=?100|i1<=?100/],['i2 limit',/i2>=?100|i2<=?100/],['The PWM is turned off',/pwm_off\(\)/],['false',/returnfalse/],['true',/returntrue/]],sol:`bool current_ok(int i1, int i2) {
  if (abs(i1 - i2) > 5 || i1 > 100 || i2 > 100) {
    pwm_off();
    return false;
  }
  return true;
}`,walk:[['Why are there two sensors?','So that if one breaks, the other one reveals it (**redundancy**).'],['The bad cases','They do not agree, **or** one went over the limit. “Or” = [[||]].','abs(i1 - i2) > 5 || i1 > 100 || i2 > 100'],['Fall to the safe side','We do not know which one is right; turning it off is always safe.','pwm_off();\nreturn false;'],['If everything is fine','If we did not enter the if, we are here.','return true;']],ref:'L14 p.9, 22'}
]});
})();
