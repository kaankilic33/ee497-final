/* otomatik uretildi: tools/build.py */
/* Eski soru bankasının Türkçe hikâyeleri, adım adım anlatımları ve duyuruya göre sözelleştirilen bölümleri */
(function(){
const P=(id,o,parts)=>{const x=EE.exam.find(e=>e.id===id);if(!x){console.error('no such question',id);return}Object.assign(x,o);(parts||[]).forEach((p,i)=>{if(!p)return;if(p.new){const n={...p};delete n.new;x.p[i]=n}else Object.assign(x.p[i],typeof p==='string'?{qt:p}:p)})};

P('mutex-uart',{tt:'',st:''},[
 '',
 {qt:'',bw:['The handle of a mutex has the type of the semaphore family.','Ask for the key before you write.','Did you really get it?','First send the present letter, then move one forward.','Give it back after the **whole** text is finished. If you give it back inside the loop, the texts get mixed again.','Convert 500 ms to ticks.','A mutex for protection.','In FreeRTOS a larger number is more important; the fault message should go first.','Without this no task runs.']},
 {qt:'',ot:['','','','']}]);

P('queue-temp',{tt:'',st:''},[
 '',
 {qt:'',walk:[['What did the old code do?','“Wait at the door until a letter arrives.” The mail carrier is dead, and the task is still at the door. [[batteryTemp]] also stayed at 32, the value in the last letter.'],['1. Put a limit on the waiting','If nothing arrives within 300 ms, leave the door.','xQueueReceive(xTempQueue, &t, pdMS_TO_TICKS(300))'],['2. Why did you leave?','Did a letter arrive, or did the time run out? The return value tells you: pdPASS = it arrived.','if (... == pdPASS) {\n  // arrived\n} else {\n  // did not arrive\n}'],['3. The letter may be nonsense','If the sensor says 900 °C, do not believe it. Both limits must hold **at the same time**: [[&&]].','if (t >= -40 && t <= 125) {\n  batteryTemp = t;\n}'],['4. Plan for bad news','There are two bad cases: a nonsense letter and no letter at all. In both cases report it and stop the charging. These lines go into **both else branches**.','tempError = true;\nstop_charging();'],['Check','Is there any endless waiting left? Is the return value used? Are both else branches filled in? Done.']]},
 {qt:'',ot:['','','','']}]);

P('i2c-eeprom',{tt:'',st:''},[
 {qt:'',bw:['The fixed part is 1010, then A2 A1 A0 = 1 0 1.','101 0101 → 0x55.','Shift 0x55 left by one and put 0 at the end.','The same, with 1 at the end.','The pull-up table on the slide.']},
 {qt:'',bw:['The address has 7 bits; free the 8th place for R/W.','First we will write **which address** we want to read: write = 0.','Nobody answered. Do not leave without releasing the bus, the other chips are waiting.','The upper half of the 16-bit memory address.','Now we will read: read = 1.','Write the result to the given address.','Last byte: saying “enough” means NACK, so 0.']},
 {qt:'',ot:['','','','']},
 {qt:'',ot:['','','','']}]);

P('can-arb',{tt:'',st:''},[
 {qt:'',bw:['0 | 1010 | 0101, the first part has 3 bits: 000 1010 0101.','000 1011 0011.','100 1010 0000.','The first bit of the radio is 1, the first bit of the others is 0.','The first six bits are the same (000101); in the 7th bit Brake has 0, Engine has 1.','The one that sends dominant 0 for the longest time.']},
 '',
 {qt:'',walk:[['The guard at the door','The guard will ask two questions: “Is the envelope torn?” (CRC) and “Is this for us?” (the ID).'],['Why the CRC first?','If the envelope is damaged, the address on it may be damaged too. You can trust the ID only when the CRC matches.'],['What is f?','The **address** of the frame. You look inside it with [[->]]: [[f->crc]] is the value written on the envelope.'],['Calculate the CRC again and compare','If it is different, count it, discard the frame and leave.','if (crc15(f) != f->crc) {\n  crcErrorCount++;\n  return false;\n}'],['Is the ID in the range?','Both limits must hold: [[&&]]. The result of the comparison is already true/false; return it directly.','return (f->id >= 0x100) && (f->id <= 0x1FF);']]}]);

P('crc-hand',{tt:'',st:''},[
 {qt:'',bw:['x³ is there, x² is not, x is there, 1 is there: 1 0 1 1.','As many as the degree of the polynomial: 3.','Align to the left, XOR, skip the leading 0s, repeat. At the end 3 bits remain.','Append the CRC after the data.']},
 {qt:'',bw:['11 bits: the number of the leftmost bit is 10.','The last place where the polynomial fits is bit 3.','In CRC, subtraction = XOR.','Align the top of the polynomial with bit i: the top is already at bit 3.','If the remainder is 0, the seal is intact.']},
 {qt:'',ot:['','','','']}]);

P('dbc-batt',{tt:'',st:''},[
 {qt:'',bw:['768 = 3 × 256.','400 / 0.1.','4000 = 15·256 + 160.','Little-endian: the small part first.','Then the big part.','−12.5 / 0.1.','125 = 0x007D → inverted 0xFF82 → +1.','Again the small part first.','The big part.']},
 {qt:'',walk:[['The job','The bus does not know decimal numbers, it only carries bytes. We will turn volts and amperes first into integers, then into bytes.'],['1. Divide by the factor','DBC: real = raw × 0.1. The other way round: raw = real / 0.1.','uint16_t v = (uint16_t)(volt / 0.1f + 0.5f);'],['Why +0.5?','On the computer 400.0 / 0.1 can give 3999.99, and after the decimals are cut off it becomes 3999. Adding 0.5 rounds to the nearest number.'],['2. The electric current is signed','The [[-]] sign in the DBC tells you this. If you use uint16_t, negative values become huge positive numbers; the 6541 A on the display is exactly this.','int16_t i = (int16_t)(amp / 0.1f);\nuint16_t u = (uint16_t)i;'],['3. The small part first','[[@1]] is little-endian. [[& 0xFF]] keeps the lower 8 bits and clears the upper ones.','d[0] = v & 0xFF;\nd[2] = u & 0xFF;'],['4. Then the big part','Shift right by 8 bits, the upper half comes down.','d[1] = v >> 8;\nd[3] = u >> 8;'],['5. Empty bytes','The message has 8 bytes; do not send garbage in the unused ones.','d[4] = d[5] = d[6] = d[7] = 0;']]}]);

P('dma-poll',{tt:'',st:''},[
 '',
 '',
 {qt:'',bw:['You need the **signal** of an event: binary semaphore.','Sleep until the bell rings, at most 20 ms.','The DMA did not finish in time, report it.']}]);

P('autosar-port',{c:0,tt:'',tr:'Theory: why did the application crash when the MCU changed, and how would AUTOSAR protect it?',st:''},[
 '',
 {new:1,t:'open',pt:8,q:'Describe **in words** how the wiper function would be built in AUTOSAR: which SWCs, which ports, and who touches the registers?',qt:'',ans:'A **Wiper Control SWC** contains only the logic (“switch on → motor on, otherwise off”). It **reads** the switch through a **sender-receiver** port and requests the motor through a **client-server** port. Both go to the **RTE**. Below it, the **I/O hardware abstraction** knows which signal belongs to the switch and the motor, and only the **MCAL** (DIO driver) accesses the registers. For the new microcontroller only the MCAL and its configuration are exchanged.',pts:['The SWC contains only the logic','Reading with sender-receiver','Service with client-server','Through the RTE','Registers only in the MCAL'],hints:['Does it want data or a service? There are two port types.','Count from top to bottom: SWC, RTE, ECU Abstraction, MCAL.'],ref:'L8 p.6–8, 20–22, 28'},
 {qt:''},
 {qt:'',q:'The wiper motor is moved to another ECU. What changes in the wiper application component?',ot:['','','','']}]);

P('autosar-acc',{c:0,tt:'',tr:'Theory: complete the ACC diagram, build the execution order, why is an OS needed?',st:''},[
 '',
 {new:1,t:'order',pt:8,q:'Order what happens from the radar echo to the brake (one 20 ms cycle).',qt:'',s:['The OS/scheduler activates the sensor runnable','The sensor SWC gets the distance through RTE and BSW','It writes the distance to its sender port','The control SWC reads the distance and decides','The actuator SWC receives the brake request','BSW and MCAL drive the brake output'],hints:['Measure, report, decide, apply.','Between two SWCs there is always the RTE.'],ref:'L8 p.6–15, 28–29'},
 {q:'A simple project calls the runnables one after another with a 1 ms counter. Why does commercial AUTOSAR software use an OS instead?',qt:''}]);

P('sched-draw',{tt:'',st:''},[
 {qt:'',bw:['All three are ready, the most important one is H.','H is finished; the next highest is M.','M takes 2 ms.','M is finished too, now it is the turn of L.','H is ready again: it **interrupts** L.','L continues where it stopped.','The last millisecond of L.','Nobody is ready.']},
 {qt:'',bw:['0.25 + 0.25 + 0.375 = 0.875.','3–4, 5–6, 6–7: its three milliseconds are complete at 7.']},
 {qt:'',ot:['','','','']},
 '']);

P('pvparam',{tt:'',st:''},[
 {qt:'',bw:['The identity card of the task.','First turn the address without a type into “the address of a TickType_t”, then look inside.','Sleep for its own delay.','Stop it from outside by using the card.','Let it continue where it stopped.','Pass the **address** of the setting.','FreeRTOS will fill in the card: pass its address.','Nobody will control the slow LED, so no card is needed.']},
 {qt:'',ot:['','','','']},
 {qt:'',ot:['','','','']}]);

P('pid-steady',{tt:'',st:''},[
 '',
 {qt:'',bw:['60 − 20.','60 − 34.','0.4 × 26.','0.1 × (40 + 26): **all** errors.','0.1 × (26 − 40): the error is getting smaller, D brakes.','10.4 + 6.6 − 1.4.','34 + 15.6 − 2.']},
 '',
 {qt:'',walk:[['What is asked?','A person at the door: anything larger than 0.95 becomes 0.95, anything smaller than 0.01 becomes 0.01, then it may pass. Values in between are not touched.'],['Upper limit','return leaves immediately, else is not needed.','if (u > 0.95f) return 0.95f;'],['Lower limit','','if (u < 0.01f) return 0.01f;'],['If it is in between','','return u;']]}]);

P('bldc-stuck',{c:0,tt:'',tr:'Theory: why does the BLDC lock and get hot, the 6-step table, shoot-through.',st:''},[
 '',
 {qt:'',bw:['Leg B is phase V; if BH is on, the current enters through V.','In step 2 the current leaves through W: the lower switch of leg C.','AL is on: the current leaves through U.','The current enters through V.','The current enters through W: the upper switch of leg C.','It leaves through U: the lower switch of leg A.','Step 1 uses U and W, this one is left over.']},
 {new:1,t:'open',pt:5,q:'In one step a new software version closes **CH and CL** at the same time. What happens, what is it called, and how is it prevented?',qt:'',ans:'CH and CL are in the **same leg**, so the supply is **short-circuited** through both transistors: **shoot-through**. A very high current destroys the inverter. It is prevented by never switching on both transistors of a leg, by **complementary PWM with dead time**, and by the interlock in the gate driver.',pts:['Same leg: the supply is short-circuited','Shoot-through','Dead time / interlock'],hints:['The H and L of the same letter sit one above the other. If both are closed (conducting), where does the current go?'],ref:'L11 p.9, 12; L12 p.38'},
 {qt:'',ot:['','','','']}]);

P('buck-over',{c:0,tt:'',tr:'Theory: the hardware is correct, the output is 45 V. What was forgotten in the software?',st:''},[
 {new:1,t:'fill',pt:6,q:'Follow the measurement when the output is really 12 V.',qt:'',txt:'Divider ratio = 10 / (30 + 10) = ⟦0.25¦0,25¦1/4⟧\n\nVoltage at the ADC pin = ⟦3⟧ V\n\nIf the software ignores the ratio, it thinks the output is ⟦3⟧ V and finds an error of 12 − 3 = ⟦9⟧ V.',bw:['Lower resistor / total.','12 × 0.25.','It takes the value at the pin for the real output.','A huge positive error: “open more!”'],ref:'L12 p.10, 33'},
 '',
 {new:1,t:'order',pt:6,q:'Order one cycle of the control chain.',qt:'',s:['Timer interrupt: clear the flag','Read the output voltage (RTE → IoHwAb → ADC)','Write the measured value to the ASW input','Run the controller step','Read the new duty cycle','Limit it and write it to the PWM'],hints:['Measure, hand over, calculate, take, apply.'],ref:'L12 p.30–31'},
 {pt:4,q:'What happens if the timer interrupt flag is never cleared?',qt:'',ot:['','','','']}]);

P('simulink-int',{c:0,tt:'',tr:'Theory: what changes on the way from the model to the microcontroller?',st:''},[
 {qt:'',ot:['','','','']},
 {new:1,t:'open',pt:10,q:'Explain why (i) the PID must be discrete, (ii) the output is limited to 0.01 … 0.95, and (iii) thin wrapper functions are written around the generated code.',qt:'',ans:'(i) The microcontroller calculates **step by step** at fixed times (interrupt), it cannot solve continuous equations. (ii) The duty cycle must stay in a physically useful range; the limit also avoids that the **integral grows without end (wind-up)** and that a transistor is on permanently. (iii) The names in the generated code change with the model. Wrappers give the RTE a **stable interface** (set input, step, get output), so only the wrapper is adapted.',pts:['The MCU calculates in fixed steps','Limit: prevents extreme duty values and wind-up','Wrapper: a fixed interface for the RTE, not affected when names change'],hints:['The MCU looks 48 000 times per second and leaves; it does not know what happens in between.','If the variable names change when a new model is generated, how many files should be affected?'],ref:'L12 p.13–19, 32'},
 {qt:''}]);

P('epb-asil',{tt:'',st:''},[
 {qt:'',bw:['The most serious injury class.','The most frequent situation.','“Normally controllable”.','3 + 4 + 2 = 9 → C.']},
 '',
 {qt:'',walk:[['What is this function?','A second guard. Even if the first guard goes crazy, the brake is applied only when both say “OK”.'],['Think like a doorman','Do not ask “may you come in?”, ask **“why may you not come in?”**. One line for each reason; whoever passes all of them comes in.'],['Reason 1: no request','[[!]] = not.','if (!request) return false;'],['Reason 2: the vehicle is fast','It is enough if only one of them is 20 or more: [[||]].','if (v1 >= 20 || v2 >= 20) return false;'],['Reason 3: the speeds do not agree','One of them is lying, but we do not know which one. The difference can be negative, [[abs]] takes the absolute value.','if (abs(v1 - v2) > 5) return false;'],['Nothing stands in the way any more','','return true;']]}]);

P('wdt-freeze',{tt:'',st:''},[
 '',
 {qt:'',bw:['The flag for “was the last reset caused by the watchdog?”.','The flag is not cleared by itself; clear it so that you can recognize the next one.','The bit that switches it on by software.','Feed it when all the work is done.']},
 {qt:'',walk:[['The problem','Saying “wait until it comes” and waiting for something that never comes. We will say “look 1000 times, then give up”.'],['Counter','It holds how many times we have looked. It has to count to 1000, so 8 bits are not enough, take 16 bits.','uint16_t n = 0;'],['Keep the waiting loop','Repeat as long as the flag has not come.','while (SPI_flag == 0) {\n}'],['Count every look','[[++n]] increments first, then compares. If it has reached 1000, give up and **report it**.','if (++n >= 1000) {\n  return false;\n}'],['If we have left the loop','It means the flag has come.','return true;'],['What should the caller do?','When it gets false, it stores a fault entry and sets up the SPI again. The ECU does not freeze.']]}]);

P('led-cable',{tt:'',st:''},[
 {qt:'',bw:['No current flows through a broken wire.','0 × R = 0.','The IC that sees there is no current raises its fault pin.']},
 '',
 {qt:'',walk:[['Task skeleton','Endless loop: look, decide, sleep for 50 ms. cnt is defined **outside** the loop, so it lives from one round to the next.'],['When should it look?','When the light is off, the current is 0 anyway; if you look at that moment, you call a good lamp “broken”. Two conditions together: [[&&]].','if (brakeLightOn && FAULT_PIN == 1) {\n}'],['Seeing it once is not enough','It can be noise. Count.','cnt++;'],['Report exactly when it reaches 3','Use [[==]]. If you write [[>=]], you send a CAN message every 50 ms as long as the fault lasts.','if (cnt == 3) {\n  Can_SendFault(LED_OPEN_LOAD);\n}'],['What does “consecutive” mean?','If a good measurement comes in between, the count starts again.','else {\n  cnt = 0;\n}'],['Sleep','If you do not sleep, you use up the whole CPU alone.','vTaskDelay(pdMS_TO_TICKS(50));']]}]);

P('bist',{tt:'',st:''},[
 '',
 {qt:'',bw:['101 → x² + 1, degree 2.','The 2 bits that remain when the division is finished.','Data + CRC.']},
 {qt:'',bw:['The place where the CRC is stored is not included in the calculation; otherwise the seal would seal itself.','If it is different, the program is corrupted.','The correct CRC is written here.','We are not healthy.','If all tests have passed.','If not, the driver should know.']}]);

P('ftti-calc',{tt:'',st:''},[
 {qt:'',bw:['200 + 30.','230 > 150: the harm comes before the safe state. (write unsafe)','150 − 30.']},
 '',
 {qt:'',walk:[['Where does the time come from?','100 ms detection + 30 ms transition = 130 ms. The FTTI is 150. It fits.'],['Wait, but with a limit','The received value is copied into p; that is why you pass the **address** of p.','xQueueReceive(xPedalQueue, &p, pdMS_TO_TICKS(100))'],['Did it arrive?','','if (... == pdPASS) {\n  pedal = p;\n  mechBackup = false;\n}'],['If it did not arrive','The sender is silent. Do not think twice, switch to the mechanical brake.','else {\n  mechBackup = true;\n  activate_mech_brake();\n}'],['Why is there no vTaskDelay?','xQueueReceive already sleeps while it waits. If you add a delay, the reaction time gets longer.']]}]);

P('diag-dtc',{tt:'',st:''},[
 '',
 '',
 {qt:'',bw:['The service number of ReadDataByIdentifier.','A choice with many branches, based on one number.','The identification number of the VIN.','The memory that is not erased when the power is cut.','Otherwise it falls into the case below.','If you do not know it, do not stay silent, send a “negative response”.']}]);

P('malloc-can',{tt:'',st:''},[
 '',
 {qt:'',walk:[['What is wrong with the old code','On every message it takes 8 bytes from the store and never gives them back. When the store is empty, malloc returns NULL and the message is silently thrown away.'],['The remedy: one fixed tray','It is reserved when the program starts and never runs out. Write it outside the function.','static uint8_t canRxBuffer[8];'],['Put the received data on the tray','memcpy(to where, from where, how many bytes).','memcpy(canRxBuffer, frame, 8);'],['Pass it to the task, but do not wait','This is the moment of receiving a message; if you wait, you miss the next message. The third value 0 = do not wait at all. The array name is already an address, & is not needed.','xQueueSend(xCanQueue, canRxBuffer, 0)'],['If it did not fit, say so','Losing it silently is the worst case.','if (... != pdPASS) {\n  canOverflow = true;\n}'],['Is one buffer enough?','Yes. The queue **copies the data into itself**, so the tray is empty again at once.']]},
 {qt:'',bw:['The function that creates a queue.','Number of elements.','Size of one element in bytes.','Check whether it was created.','You get this if there is not enough memory.']}]);

P('cooling-ecu',{tt:'',st:''},[
 '',
 {qt:'',bw:['It is defined outside the loop; the task never ends, so it stays alive.','Below the lower limit **or** above the upper limit.','If we do not know the temperature, the fan runs at full speed.','Tell the DEM “there is a fault”.','If it is hotter than the target, the error should be positive so that the fan speeds up.','Accumulate.','The I term uses the sum of the errors.','The calculated duty.','Sleep for 100 ms.']},
 '']);

P('spi-uart-pick',{tt:'',st:''},[
 '',
 '',
 '',
 {qt:'',bw:['Four sensors.','The indexes are 0, 1, 2, 3.','Add the sequence number to 0x48.','The read bit.','The only and last byte: NACK.','One bit for each sensor, so that you can see which one is silent.']}]);

P('short-1',{tt:'',st:''},[
 {qt:'',ot:['','','','']},'','','','']);
P('short-2',{tt:'',st:''},[
 {qt:'',bw:['The **source** of the harm.','How likely the bad thing is and how severe it is.','The measure that reduces the risk.','The part that **remains** after the measure.']},'','',{qt:'',ot:['','','','']},{qt:'',ot:['','','','']}]);
P('short-3',{tt:'',st:''},[
 '','','',{qt:'',ot:['','','','']},{qt:'',ot:['','','','']}]);

/* C konuları önde, sözel konular sonda */
const O=['flasher','three-jobs','headlight','seat-swap','mutex-uart','window-pinch','queue-temp','broken-ntc','can-arb','dimmer','silent-leds','parking','abs-struct','dbc-batt','reset-loop','uart-baud','cruise-pid','endian-speed','malloc-can','wdt-freeze','debounce','event-counter','i2c-eeprom','dma-poll','crc-hand','pid-steady','epb-asil','led-cable','ftti-calc','pvparam','bist','spi-uart-pick','diag-dtc','cooling-ecu','sched-draw','short-c','ota','keypad','zone','autosar-port','shortcut','autosar-acc','buck-over','simulink-int','bldc-stuck','mbd-pitch','short-1','short-2','short-3'];
EE.exam.sort((a,b)=>O.indexOf(a.id)-O.indexOf(b.id));
EE.exam.forEach(x=>{const s=x.p.reduce((a,p)=>a+p.pt,0);if(s!==20)console.error('puan',x.id,s);if(!O.includes(x.id))console.error('not in the order list',x.id)});
EE.mocks=[
 {t:'Mock exam 1: warm-up',d:'Bit mask, turn signal timer, mutex, CAN arbitration and one theory question about architecture.',q:['headlight','flasher','mutex-uart','can-arb','autosar-port']},
 {t:'Mock exam 2: realistic',d:'Pointer, state machine, safe queue, battery message and the 45 V story.',q:['seat-swap','window-pinch','queue-temp','dbc-batt','buck-over']},
 {t:'Mock exam 3: from the projects',d:'Five questions based on the professor’s MPLAB projects.',q:['three-jobs','dimmer','silent-leds','debounce','uart-baud']},
 {t:'Mock exam 4: hard',d:'PID with a struct, watchdog, malloc, parking brake and short questions.',q:['cruise-pid','reset-loop','malloc-can','epb-asil','short-2']},
 {t:'Mock exam 5: mostly theory',d:'Bootloader, keypad, shortcut, broken cable and short C questions.',q:['ota','keypad','shortcut','led-cable','short-c']}];
})();
