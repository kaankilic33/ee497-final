/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:10,w:'w10',title:'PID and Simulink',sub:'Feedback, three terms, calculation by hand. PID code can be asked; there will be no code question from Simulink.',sec:[
{id:'loop',t:'Without measuring, or with measuring?',h:'Can you set the shower water with your eyes closed?',r:'L10 p.3–6',b:[
{ana:'Turning the tap to the place that is “usually fine” and stepping under it is **open loop**. Holding your hand in the water and adjusting is **closed loop**: you measure the result and correct the difference.'},
{flow:[['Target (y_d)','The value you want. In the car, 90 km/h.'],['Error (e)','**e = target − measured.** If you are going at 80, the error is +10.'],['Controller','Looks at the error and decides what to do. In the car, the person driving.'],['Control input (u)','The command that is applied. The force on the accelerator pedal.'],['Plant','The thing being controlled. The car itself.'],['Output (y)','The real result. The sensor measures it and we go back to the start.']]},
{img:'10-6',cap:'Closed loop',x:'Look at the arrow that goes from the output back to the start: that is the **feedback**.\n\nIn open loop that arrow does not exist. Even if a hill comes, the accelerator is pressed the same amount and the car slows down.'},
{mini:'A washing machine washes for 30 minutes and stops. It does not check whether the clothes are still dirty. Which one is it?',o:[['Open loop','The result is never measured.'],['Closed loop','For that, it would have to measure the dirt and change the time.']],a:0},
`### Transfer function: output divided by input`,
{sol:'Angle sensor with a potentiometer',txt:`It gives 10 V when turned 300°. So TF = 10 / 300 = ⟦0.0333⟧ V/°.

If the shaft is at 120°, the output is ⟦4⟧ V.

If the ADC read 2.5 V, the angle is ⟦75⟧ degrees.`,n:['How many volts for each 1 degree? Divide the output by the input.','You know the input: 120 × 0.0333.','This time you know the output, so go backwards: 2.5 / 0.0333, which is 2.5 × 30.']},
{more:'How does feedback keep the gain constant?',b:['V_out = A(V_in − H·V_out) → **V_out / V_in = A / (1 + HA)**. If A is very large, the result becomes **1/H**.',{w:'loopgain'},'A drifts with temperature, but the gain depends only on H. PID uses the same idea: even if the car changes, the speed is kept at the target.']}
]},
{id:'pid',t:'What do P, I and D do?',h:'Look at the target in three different ways: now, past, future.',r:'L10 p.7–10',b:[
{ana:'You are speeding up to 90 in a car.\n\n**P** looks at the speed: “10 missing, press that much.”\n\n**I** is the memory: “It has been 2 short for 5 minutes, press a little more.”\n\n**D** looks ahead: “You are getting close to 90 very fast, lift your foot.”'},
{tbl:[['Term','What does it look at?','What it gives you','Too much of it'],['**P**','The error right now','Fast reaction','Oscillation'],['**I**','The sum of past errors','Brings the steady-state error to zero','Overshoot (going past the target)'],['**D**','How fast the error changes','Acts as a brake, overshoot gets smaller','Amplifies noise']]},
{w:'pid'},
{sort:'Which term causes the symptom?',b:['P','I','D'],i:[['The output is stuck at 43 instead of 45 and the gap does not close',1,'I is missing or too small: it is the term that closes the accumulated error.'],['It keeps oscillating around the target',0,'Kp is too high: it reacts too hard to a small error.'],['The output shakes when the sensor is noisy',2,'D thinks the fast changes of the noise are a “big movement”.'],['It goes far past the target and comes back slowly',1,'The accumulated sum has grown too large.']]},
`### From formula to code

The **integral** in continuous time is “add them all up” in code. The **derivative** is “this one minus the previous one”.

u(k) = Kp·e(k) + Ki·Σe·Δt + Kd·(e(k) − e(k−1)) / Δt`,
{sol:'The PID function, line by line',say:'One of the most likely pieces of code to be given half finished in the exam. The reason for each blank is next to it.',code:`float pid_step(float setpoint, float measured) {
  ⟦static⟧ float integral = 0.0f;
  static float prevError = 0.0f;

  float error = ⟦setpoint - measured⟧;
  integral ⟦+=⟧ error * DT;
  float derivative = (error - ⟦prevError⟧) / DT;

  float u = KP * error + KI * integral + KD * derivative;

  ⟦prevError = error;⟧
  return u;
}`,n:['When a function ends, a normal variable **dies**. The sum must still be there in the next call, and [[static]] makes that happen.','The error is always **desired − measured**. If you write it the other way round, the car brakes when it is too slow.','The I term is a sum: **add to** the old value. If you write [[=]], the past is erased.','D asks “how much did it change?”. For that it must know the previous error.','This is written at the very end. If you write it at the start, the difference is always 0 and D never works.']},
{key:'What happens if static is forgotten?',why:'In every call [[integral]] starts from zero. I never accumulates, and the steady-state error does not close. The code compiles and there is no error message; that is why it makes a good exam question.',ex:'“The PID code compiles, but the output always stays 2 units below the target. What is missing in the code?”'}
]},
{id:'ornek',t:'Solve the torque example by hand',h:'From 5 Nm to 45 Nm, step by step.',r:'L10 p.11–21',b:[
`We want to keep the torque of a shaft at **45 Nm**. It starts at **5 Nm**. Friction takes away **3 Nm** every minute (disturbance).

Kp = 0.5, Ki = 0.1, Kd = 0.05, step 1 minute. Model: **new torque = old torque + u − 3**.`,
{img:'10-12',cap:'Which part is where?',x:'The **controller** is the software inside the microcontroller.\n\nThe **plant** is the motor and the inverter, in other words the real world outside.'},
{sol:'k = 0 and k = 1',txt:`e(0) = 45 − 5 = ⟦40⟧, u(0) = 0.5 · 40 = ⟦20⟧

T(1) = 5 + 20 − 3 = ⟦22⟧

e(1) = 45 − 22 = ⟦23⟧

P = 11.5, I = 0.1 · (40 + 23) = ⟦6.3⟧, D = 0.05 · (23 − 40) = ⟦−0.85⟧

T(2) = 22 + 16.95 − 3 = ⟦35.95⟧`,n:['Desired minus measured.','In the first step the slide uses only P.','Old + command − loss.','The error got smaller, we are on the right track.','I adds up **all** the errors so far, not only the last one.','The error is falling, so D is negative and reduces the command a little.','u(1) = 11.5 + 6.3 − 0.85 = 16.95.']},
{fix:'At k = 0 the slide does not add the I term (0.1·40 = 4), but in the next step it includes e(0) in the sum. In a similar question, follow the method of the slide and write your assumption in one sentence.'},
{mini:'Now go to k = 2. T(2) = 35.95. What is the I term?',o:[['0.905','This is only one tenth of the last error. I adds up all of them.'],['7.205','0.1 · (40 + 23 + 9.05). The past is never forgotten.'],['9.05','This is the error itself.']],a:1},
{big:'With Ki = 0 there is no overshoot either. So why do we have Ki?',x:'The slide asks exactly this question. Answer: in real life there are **constant errors** (sensor offset, friction). As the error gets smaller, P gets smaller too, and at some point it only just covers the loss and gets **stuck** there. I accumulates even a small error and pushes towards the target.'},
{imgs:[['10-20','Ki = 0: stuck below the target'],['10-21','Ki = 0.1: reaches 45']]},
{fix:'The text of slide 21 says “Ki = −0.2”, but the title says **Ki = 0.1**. −0.2 looks like a typing mistake.'}
]},
{id:'simulink',t:'Simulink models',h:'No code. Look at what the blocks tell you.',r:'L10 p.22–38',nc:1,b:[
`In Simulink you **draw blocks** instead of writing code, then connect them and run. From this section you will not get code, but questions like “what does this model do, and why does it behave like this?”.`,
{flow:[['Source','Sine Wave or Step: the input given to the system.'],['Gain','Multiplies the signal by a constant number. If the amplitude is 2 and the Gain is 4, the output is 8.'],['PID Controller','Takes the error and produces the command. The **Tune** button helps you find the gains.'],['Integrator','Turns speed into position, and acceleration into speed.'],['Scope','Like an oscilloscope: it draws the signal.']]},
{img:'10-23',cap:'feedback.slx',x:'Step, PID and Scope. The output goes back to the start, so it is **closed loop**.\n\nP = 0, I = 1, D = 0: only the integral is working.'},
`### Electric Power Steering

If you apply a constant torque to the steering wheel, the speed becomes **constant** at some point, because the friction torque balances it. The position keeps increasing.`,
{img:'10-26',cap:'Equation of motion of the steering wheel',x:'There are two integrators: acceleration → speed → position.\n\n**J** is the inertia, and **Kd** here is the mechanical damping (friction).'},
{key:'The Kd here is not the Kd in PID',why:'The slide gives a special warning about this. This one is the **damping coefficient** of the material. The one in PID is the derivative gain that we choose.',ex:'Perfect material for a true/false question.'},
{img:'10-29',cap:'Motor equation',x:'As the motor turns, it produces a voltage in the opposite direction: **back-EMF**.\n\nSpeed rises → back-EMF rises → current falls → torque drops.'},
{mini:'The motor sped up and the voltage is the same. Why did the torque drop?',o:[['The resistance decreased','R does not change with speed.'],['Back-EMF reduced the current','V − K·ω − R·i: as the speed grows, less voltage is left for the current.'],['The integral was reset to zero','There is no controller here, only physics.']],a:1},
{img:'10-33',cap:'Controlled shaft',x:'Position control with PI. The shaft makes an **overshoot** to about 1.2, then settles at 1.'}
]}
]});
