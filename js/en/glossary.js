/* otomatik uretildi: tools/build.py */
/* Sözlük: metinde geçen terimler dokununca açılır.
   Satır: Terim | başka yazılışları (sonunda * varsa Türkçe ek alabilir) | sade tanım | benzetme ya da örnek */
(function(){
'use strict';
EE.G=`
ECU|ECUs,Electronic Control Unit|Electronic Control Unit. A small closed computer box inside the car. It manages one job: the engine, the brakes, a window.|Like the staff of a building: one looks after the door, one after the lift. A car has dozens of ECUs.
MCU|microcontroller*,microprocessor*|Microcontroller. The chip inside the ECU box. Processor, memory and the legs to the outside world in one piece.|If the ECU is an office, the MCU is the worker inside it.
CPU|processor core*|The part of the chip that runs the instructions one by one. It adds, compares and moves data.|The cook in the kitchen: follows the recipe line by line.
sensor|sensor*|A part that turns something in the real world (temperature, speed, pressure) into electricity.|The eyes and ears of the car.
actuator|actuator*|A part that turns an electrical command into movement: motor, relay, injector, valve.|The hands and arms of the car.
pin|pin*,GPIO pin|A metal leg of the chip that reaches outside. The voltage on it is either low (0) or high (1).|The chip’s version of a hole in a wall socket: this is where the wire goes.
GPIO|General Purpose Input/Output|A general purpose pin whose job you choose. It can be an input or an output.|An empty junction box: you connect a doorbell or a lamp, as you like.
register|register*|A special memory cell in the chip that sets up the hardware. Each bit in it works like a button.|A fuse box with 8 switches. Flip a switch and something turns on.
bit|bit*|A single 0 or 1. The smallest piece of information in a computer.|A light switch: either on or off.
byte|byte*|8 bits side by side. Holds a number from 0 to 255.|A panel with 8 switches.
hex|hexadecimal|Writing a number in base 16. It starts with 0x. One hex digit is exactly 4 bits.|0x1F = binary 0001 1111 = decimal 31.
RAM|RAM*|The memory that holds the variables while the program runs. It is erased when the power goes off.|The top of your desk: it is cleared every evening.
Flash|flash memory,Flash*|The permanent memory where the program itself is stored. It stays when the power goes off.|A cookbook on the shelf.
NVM|non-volatile memory,NvM,EEPROM|A small storage area that is not erased when the power goes off. Fault records and settings live here.|The diary of the car.
firmware|firmware*|The software loaded into the chip.|The program inside a washing machine.
compiler|compiler*|The program that turns your C text into the 0s and 1s the chip understands.|A translator who turns an English letter into Japanese.
linker|linker*|The tool that joins separately translated pieces into one program.|The person who binds separately written chapters into one book.
preprocessor|preprocessor*|A simple “find and replace” tool that runs before the compiler and handles the lines starting with #.|Find and Replace in Word.
object file|object file*|A single C file translated to machine code but not yet joined with the others.|A finished puzzle piece that has not been placed yet.
debugger|debugger*|A tool that lets you stop a running program at any line and look at the variables.|Pausing a film and looking at the picture.
function|function*|A named piece of code. When you write its name, the code inside runs.|A recipe card: you say “make a cake” and the steps on the card are carried out.
parameter|parameter*,argument*|Information you give to a function from outside.|The 4 in “make a cake **for 4 people**”.
variable|variable*|A named box in memory that holds a value.|A box labelled “speed” with 90 inside.
overflow|overflow*|When a number does not fit in its box and starts again from the beginning.|An odometer that shows 000,000 after 999,999.
mask|mask*|A pattern of 0s and 1s that shows which bits you will touch.|The tape you stick on before painting: only the open area gets paint.
pointer|pointer*|A variable that holds the **address** of another variable instead of a value.|Not the house itself, but a piece of paper with its address.
struct|struct*|A structure that puts related variables into one package.|An ID card: name, number and date together.
union|union*|A structure whose members share the same place in memory. You look at the same bits in different ways.|A single room: sometimes a living room, sometimes a bedroom.
enum|enum*|A way to give names to numbers. OFF, ON, FAULT instead of 0, 1, 2.|A player’s name instead of the shirt number.
stack|stack*|The memory for the temporary variables of functions. It is emptied when the function ends.|A pile of plates: the last one placed is the first one taken.
heap|heap*|The memory from which malloc takes the space you ask for while the program runs.|A car park where you wait and look for a free place.
malloc|malloc*|A function that says “give me this many bytes” while the program runs. If there is no space it returns NULL.|Going to a restaurant without a reservation.
NULL|NULL*|A pointer value that means “points to nothing”.|An envelope with no address on it.
segmentation fault|segfault|The program is stopped because it touched memory that does not belong to it.|Trying to enter someone else’s house.
volatile|volatile*|Tells the compiler “someone else may change this variable, read it from memory again every time”.|Looking at the note on the door every time you pass, not only once in the morning.
static|static*|A variable inside a function that keeps its value even after the function ends.|Not a note in your hotel room, but the safe in the lobby.
timer|timer*|A counter in the chip that counts by itself. It measures time and tells you when the time is up.|A kitchen timer: you set it and it counts while you do something else.
prescaler|prescaler*|A divider that thins out the pulses going to the timer. With 1:8 it counts once every 8 pulses.|Making a mark every 8 seconds instead of every second.
preload|preload*|The number from which the timer starts counting instead of 0. It is written to shorten the time.|Turning a 10-minute hourglass that is already half full.
tick|tick*|A single step of the counter. In an RTOS usually 1 ms.|One “tick” of the second hand.
clock|clock*,oscillator*|The heartbeat of the chip. With every beat the processor moves one step.|The drum that keeps rowers in time.
interrupt|interrupt*|When something happens, the hardware stops the processor and sends it to a special function.|The doorbell ringing while you read a book.
ISR|Interrupt Service Routine,ISR*|The short function that runs when an interrupt comes. You do not call it, the hardware does.|Going to open the door when the bell rings.
flag|flag*|A single 0/1 that holds the news “it happened”. The hardware or an ISR sets it to 1, you read it and clear it to 0.|The raised red arm of a mailbox.
polling|polling*|Looking again and again to see whether something has happened.|Going to the door every minute to see if the food has arrived.
ADC|ADC*,Analog-to-Digital Converter|A circuit that turns a voltage into a number. With 10 bits, 0 V → 0 and the highest voltage → 1023.|Measuring your height with a ruler and saying a number.
PWM|PWM*,Pulse Width Modulation|A way to set the average power by switching a pin on and off very quickly.|Opening and closing a tap quickly to get a gentle flow.
duty cycle|duty*|The percentage of one PWM period in which the pin is on.|On for 15 seconds of every minute: 25%.
period|period*|The time of one full round. It is the inverse of the frequency.|The time a pendulum needs to swing there and back.
frequency|frequency*,frequencies|How many rounds there are per second. The unit is hertz (Hz).|100 Hz = 100 times per second.
watchdog|watchdog*|A counter that restarts the chip if the program does not regularly say “I am alive”.|A night guard who is expected to blow a whistle every hour.
reset|reset*|The chip starts the program again from the very beginning.|Turning it off and on again.
pull-up|pull-up*|A resistor that pulls an unused line to 1, so that the line does not read random values.|A spring that keeps a door closed: if you do not push, it is always in the same place.
open-drain|open-drain*|The chip can only pull the line to 0, it cannot drive it to 1. The pull-up resistor makes the 1.|A blind you can only pull down; a spring brings it up again.
protocol|protocol*|The rules two devices use to talk: who starts and in which order the information goes.|Saying “hello” on the phone and then speaking in turns.
I2C|I2C*,I²C|A bus that connects many chips with two wires. Everyone has an address. Used on a circuit board.|Rooms on the same corridor: you say the room number and that room answers.
SPI|SPI*|Very fast communication on a circuit board with four wires. The chip to talk to is selected with the CS wire.|The person you tap on the shoulder listens.
UART|UART*|Two devices talk without a clock wire, at a speed they agreed on beforehand.|Two people who agreed to speak at the same pace.
CAN|CAN bus,CAN-bus,Controller Area Network|The two-wire line on which the ECUs in a car talk together. Everyone hears every message.|The loudspeaker system of a building, or a radio channel.
CAN FD|CAN FD*|The newer form of CAN: 64 bytes instead of 8 in one message, and a faster data part.|The same road, a bigger truck.
baud rate|baud*|The number of bits per second on a UART.|Speaking speed.
master|master*,host|The side that starts the communication and produces the clock. Usually the MCU.|The teacher who lets people speak in class.
slave|slave*,client*|The side that answers when asked. Usually a sensor or a memory chip.|The student who speaks when called.
ACK|ACK*|Means “received”. The receiver pulls the line to 0.|Saying “okay” on the phone.
NACK|NACK*|Means “not received” or “I do not want any more”.|No sound from the other side of the phone.
CRC|CRC*|A check number added at the end of a message. The receiver does the same calculation; if it does not match, the message is damaged.|The wax seal on an envelope.
arbitration|arbitration*|The race on CAN that decides who continues when two ECUs speak at the same time. The smaller ID wins.|The ambulance going first at a crossing.
dominant|dominant*|The 0 bit on CAN. It always wins a collision.|The person who pulls the rope down.
recessive|recessive*|The 1 bit on CAN. It is seen when nobody writes 0.|The rope that stays up when nobody pulls it.
transceiver|transceiver*|The chip that turns the 0/1 of the MCU into voltages on the cable, and back again.|A radio that turns speech into radio waves.
termination|termination*|The 120 Ω resistors at both ends of the line. They stop the signal from being reflected.|The wave breaker at the edge of a pool.
DBC|DBC*|A dictionary file that says what the bytes in a CAN message mean.|The legend in the corner of a map.
little endian|little-endian*,Little-endian,Little endian|In a number with several bytes, the small byte comes first. 0x1234 → 34 12.|Writing a date as day/month/year: the small unit first.
DMA|DMA*|Hardware that moves data from one place to another without going through the processor.|A helper who carries the boxes while you work.
AUTOSAR|AUTOSAR*|The common rules for car software. It separates the application from the hardware, so the code is not thrown away when the chip changes.|Like USB-C: the plug is the same, the brand of the device does not matter.
SWC|SWC*,Software Component|Software Component. A piece of the application with a single job. For example, only the code that decides “do we need to brake?”.|A Lego brick: it stands on its own and connects to others.
ASW|ASW*,Application Software,Application Layer|Application Software. The upper layer that decides what the vehicle does; it is made of SWCs.|The customer who orders in a restaurant.
RTE|RTE*,Runtime Environment|Runtime Environment. The only door between the SWCs and the software below. All information passes through here.|The waiter: the customer does not enter the kitchen.
BSW|BSW*,Basic Software|Basic Software. All the lower layers that deal with the hardware: communication, memory, operating system, drivers.|The kitchen of the restaurant.
MCAL|MCAL*,Microcontroller Abstraction Layer|The lowest software layer, the one that touches the registers of the chip. When the chip changes, only this part changes.|The hand that touches the knob of the stove.
ECU Abstraction|ECU-AL*,ECU Abstraction Layer|The layer that hides facts such as “which pin is the oil temperature on?”. It shows only the name of the sensor to the layers above.|Looking up a name in your contacts: you do not need to know the number.
VFB|VFB*,Virtual Functional Bus,Virtual Function Bus|An imaginary line that connects the SWCs before any ECU exists. Used to test the logic during design.|The plan of a building before it is built.
middleware|middleware*|Software in the middle, between the application and the hardware. In AUTOSAR: RTE + BSW.|The interpreter between two sides.
runnable|runnable*|A function inside an SWC that is run at certain intervals.|A job described as “check this every 10 ms”.
port|port*|In AUTOSAR, the door through which an SWC gives and takes data. In hardware, a group of 8 pins (PORTB).|The studs on a Lego brick.
driver|software driver*,device driver*|A small piece of software that operates a certain piece of hardware. In electronics, a “gate driver” is a chip that provides power.|The program a printer installs on your computer.
RTOS|RTOS*,FreeRTOS*,Real-Time Operating System|A small operating system that runs tasks on time and in order of importance.|The nurse in the emergency room who decides who goes first.
task|task*|A job in an RTOS that runs on its own. It has its own endless loop.|A person in the kitchen who only makes salads.
scheduler|scheduler*|The part that chooses which task runs right now.|The person who calls the next patient.
priority|priority*,priorities|The importance number of a task. In FreeRTOS the larger number runs first.|A heart attack is treated before a cold.
Blocked|Blocked*|The task is waiting for a time or an event and does not use the processor.|A patient waiting for the time of the appointment.
mutex|mutex*|A key that lets only one task at a time touch something shared. Whoever takes it gives it back.|The key to the only toilet in a café.
semaphore|semaphore*|A signal “it happened” between tasks, or a counter. The giver and the taker can be different.|The bell the cook rings and the waiter hears.
queue|queue*|A box that carries data between tasks in order. First in, first out.|Parcels moving in line on a conveyor belt.
race condition|race condition*|When two tasks change the same data at the same time and the result depends on luck.|Two people writing on the same sheet of paper at once.
deadlock|deadlock*|Tasks waiting for each other forever.|Two people at a narrow door, both saying “after you”.
timeout|timeout*|An upper limit for waiting. When it is over you give up and do something else.|“I will wait 10 minutes; if it does not come, I leave.”
deadline|deadline*|The latest moment at which the job must be finished.|The time an assignment is due.
PID|PID*|A controller that looks at the present (P), the past (I) and the change (D) of the error and produces a command.|A person who feels the shower water with a hand and adjusts it.
plant|plant*|The thing you are trying to control: motor, car, heater.|For the person at the steering wheel: the car.
setpoint|setpoint*,reference value*|The target value you want.|The 22 °C you set on the air conditioner.
overshoot|overshoot*|Going past the target and coming back.|Braking too late and crossing the line.
wind-up|integral wind-up,wind-up*|The I term keeps growing for nothing while the output is at its limit.|Leaning on a locked door and flying inside when it opens.
Simulink|Simulink*|A program in which you draw and test a system by connecting boxes with arrows instead of writing code.|Designing a machine with Lego.
MBD|MBD*,Model-Based Design,model-based design,model-based development|Drawing and testing a model on the computer first, then letting the tool generate the code.|Testing a scale model of a building in an earthquake before building it.
MIL|MIL*,Model-in-the-Loop|Model-in-the-Loop. Testing only the model on the computer.|Flying the plane in a simulator.
SIL|SIL*,Software-in-the-Loop|Software-in-the-Loop. Testing the generated C code on the computer.|Trying the recipe once before entering the real kitchen.
HIL|HIL*,Hardware-in-the-Loop|Hardware-in-the-Loop. Testing the real ECU with simulated sensors and a simulated motor.|Putting the real pilot in the simulator.
BLDC|BLDC*,brushless motor*|An electric motor without brushes. Electronics decide which coil gets the current.|A donkey whose carrot is moved forward by electronics.
rotor|rotor*|The turning part of the motor.|The turning platform of a carousel.
stator|stator*|The part of the motor that does not move. The coils are here.|The fixed base of the carousel.
commutation|commutation*|Switching the current to the next coil. This keeps the rotor turning.|Moving the carrot one step forward.
Hall sensor|Hall sensor*|A sensor that detects where the magnet is and so tells the position of the rotor.|The alarm magnet that knows the door is open.
back-EMF|back-EMF*|The voltage a turning motor produces in the opposite direction. As speed rises it reduces the current.|Running against the wind: the faster you go, the harder it gets.
inverter|inverter*|The power circuit that turns the direct current of the battery into the changing current the motor needs.|Valves that send water from one direction to the left and right.
gate driver|gate driver*|The chip that makes the weak signal of the MCU strong enough to open the big switches.|A megaphone that makes a whisper louder.
MOSFET|MOSFET*,IGBT*|A strong switch that is turned on and off by electricity.|A switch pressed by a voltage instead of a finger.
buck converter|buck converter*,Buck converter,buck*|A circuit that lowers a voltage by switching on and off quickly. 48 V → 12 V.|Getting a small flow by opening the main valve for short moments.
DC-DC converter|DC-DC converter*,converter*|A circuit that turns one DC voltage into another DC voltage.|The job a phone charger does.
shoot-through|shoot-through*|The upper and lower switch are on at the same time and short-circuit the battery.|Connecting the tap directly to the drain.
voltage divider|voltage divider*,Voltage divider,divider*|Two resistors that reduce a voltage to a level the ADC can handle.|Drawing a map at 1/4 scale: later you multiply by 4.
low-pass filter|low-pass filter*|A filter that removes fast changes and keeps the slow ones.|A shock absorber that smooths a bumpy road.
functional safety|Functional safety|Making sure nobody gets hurt when the electronics fail.|The brake that catches a lift when its rope breaks.
ISO 26262|ISO 26262*|The functional safety standard for cars.|The safety book for vehicle electronics.
hazard|hazard*|The source of harm.|The iceberg in the sea.
risk|risk*|The combination of how likely the harm is and how bad it would be.|The chance that the ship hits the iceberg × the result.
mitigation|mitigation*|A measure taken to reduce the risk.|Posting a lookout, slowing down.
ASIL|ASIL*|A grade that shows how serious a danger is. A is the lightest, D the heaviest.|The green, yellow and red codes in an emergency room.
QM|QM*|Quality Management. Work done with normal quality that needs no safety grade.|The volume knob of the radio.
fault|fault*|Something abnormal in the system. The first link of the chain.|A crack in the thermometer.
FTTI|FTTI*|The time from the start of a fault until harm occurs. The system must be safe before that.|The time you have to reach the stove after the pot boils over.
safe state|safe state*|The state the system enters after a fault, in which nobody is harmed.|A gas valve that closes when the power goes off.
lock-step|Lock-step*,lock-step*|Two cores run the same code and the results are compared at every step.|Giving the same calculation to two people and comparing.
redundancy|redundancy*,redundant*|A second part or path that does the same job.|The spare wheel in the boot.
BIST|BIST*|Built-In Self Test. The ECU tests itself at start-up.|Looking in the mirror in the morning to see if you are fine.
ECC|ECC*|Extra bits that find and correct a wrong bit in memory.|Autocorrect that fixes a spelling mistake.
NTC|NTC*,thermistor*|A temperature sensor whose resistance falls as it gets hotter.|Rubber that becomes loose in the heat.
DTC|DTC*|Diagnostic Trouble Code. The stored code of a fault.|The doctor’s diagnosis code.
DEM|DEM*|The module that decides about faults and stores the DTC.|The doctor who writes the diagnosis.
DCM|DCM*|The module that answers the questions of the service computer.|The information desk of a hospital.
FIM|FIM*|The module that decides which functions are forbidden while there is a fault.|The note “this patient must not run”.
UDS|UDS*|The advanced diagnostic language between the service computer and the ECU. Software updates use it too.|The language spoken by the authorised garage.
OBD-II|OBD-II*|The standard fault reading system found in every car. It focuses on emission faults.|The socket under the steering wheel.
freeze frame|freeze frame*,Freeze frame|A snapshot taken at the moment of the fault: what were the speed, rpm and temperature?|A photo of the moment of an accident.
debounce|debounce*,debouncing|Not believing a single short change, but accepting it only after seeing it several times in a row.|Not opening the door just because of one click.
bootloader|bootloader*|A small program that runs at start-up and can load new software.|The caretaker who holds the keys of the building.
loopback|loopback*|Sending something back to yourself to test the line.|Speaking into a microphone and hearing your own voice.
System Basis Chip|SBC*|A helper chip that supplies and watches the MCU. It contains the external watchdog.|A nurse who brings the worker food and also checks the pulse.
resistor|resistor*,resistance|A part that makes it harder for current to flow. The unit of resistance is the ohm (Ω).|A narrow place in a pipe.
voltage|voltage*|The force that pushes electricity. The unit is the volt (V).|The pressure in a water pipe.
electric current|amperes|The amount of electricity that flows. The unit is the ampere (A).|The amount of water flowing through the pipe.
torque|torque*|Turning force. The unit is Nm.|The force of your wrist when you turn a spanner.
`.trim().split('\n').map(l=>{const[t,a,d,e]=l.split('|');return{t,a:a.split(',').filter(Boolean),d,e}});
const {el,esc,inl}=EE,X=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const map=new Map,alt=[];
EE.G.forEach((g,i)=>[...(g.t==='driver'?[]:[g.t]),...g.a].flatMap(a=>/^[a-z]/.test(a)?[a,a[0].toUpperCase()+a.slice(1)]:[a]).forEach(a=>{const s=a.endsWith('*'),k=s?a.slice(0,-1):a;alt.push([k,s,i])}));
alt.sort((a,b)=>b[0].length-a[0].length);
/* kısa Türkçe kökler yanlış yere yapışmasın: "bit", "pin", "risk" yalnızca bilinen eklerle */
const SF='(?:’s|\'s|s|es)?';
const RX=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+alt.map((a,i)=>`(${X(a[0])}${a[1]?SF:''})`).join('|')+')(?![\\p{L}\\p{N}_])','gu');
EE.gi=t=>EE.G.findIndex(g=>g.t===t);
const NO='button,a,code,pre,svg,h1,h2,h3,h4,h5,textarea,input,summary,label,th,.gt,.nog,.gp,dialog,.tag';
const SC='.kart,.tell,.qt,.stem,.mr,.say,.hint,.walk li,.talk,.res,article,section';
const link=root=>{
  if(!root.isConnected||(root.nodeType===1&&root.closest(NO)))return;
  const w=document.createTreeWalker(root,4,{acceptNode:n=>n.data.trim().length<2||n.parentElement.closest(NO)?2:1}),L=[];if(root.nodeType===3)L.push(root);while(w.nextNode())L.push(w.currentNode);
  L.forEach(n=>{const sc=n.parentElement&&n.parentElement.closest(SC)||n.parentElement;if(!sc)return;let m,p=0;const f=document.createDocumentFragment(),seen=new Set;RX.lastIndex=0;
    while((m=RX.exec(n.data))){let k=1;while(m[k]===undefined)k++;const g=alt[k-1][2];if(seen.has(g)||sc.querySelector(`.gt[data-g="${g}"]`))continue;seen.add(g);f.append(n.data.slice(p,m.index));const b=document.createElement('button');b.type='button';b.className='gt';b.dataset.g=g;b.textContent=m[0];f.append(b);p=m.index+m[0].length}
    if(p){f.append(n.data.slice(p));n.replaceWith(f)}})};
const M=document.getElementById('main');let Q=new Set,raf=0;
const ob=new MutationObserver(r=>{r.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)Q.add(n)}));if(Q.size&&!raf)raf=setTimeout(flush,0)});
const flush=()=>{raf=0;const a=[...Q].filter(n=>n.isConnected&&n.parentElement);Q.clear();ob.disconnect();a.forEach(n=>{try{link(n)}catch(e){console.error(e)}});ob.observe(M,{childList:true,subtree:true})};
ob.observe(M,{childList:true,subtree:true});
/* açılan tanım kutusu */
let box=null,by=null;const close=()=>{if(box){box.remove();box=null;if(by&&by.isConnected)by.focus({preventScroll:true});by=null}};
const open=b=>{close();const g=EE.G[b.dataset.g];by=b;box=el(`<div class="gp" role="dialog" aria-label="${esc(g.t)}" tabindex="-1"><div><strong>${esc(g.t)}</strong><button type="button" class="btn">Close</button></div><p>${inl(g.d)}</p><p class="be"><b>Think of it like this:</b> ${inl(g.e)}</p></div>`);document.body.append(box);
  const r=b.getBoundingClientRect(),w=box.offsetWidth,h=box.offsetHeight;if(innerWidth>640){box.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';box.style.top=(r.bottom+h+14<innerHeight?r.bottom+8:Math.max(66,r.top-h-8))+'px'}box.querySelector('button').onclick=close;box.focus({preventScroll:true})};
document.addEventListener('click',e=>{const b=e.target.closest('.gt');if(b){e.preventDefault();e.stopPropagation();return b===by?close():open(b)}if(box&&!e.target.closest('.gp')){by=null;close()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('hashchange',()=>{by=null;close()});addEventListener('scroll',()=>{if(box&&innerWidth>640){by=null;close()}},{passive:true});
/* kelime kartları: durak başında */
EE.words=t=>{const L=t.map(x=>{const i=EE.gi(x);if(i<0)console.error('not in the glossary:',x);return EE.G[i]}).filter(Boolean);
  return el(`<section class="wrd nog"><p class="wh">Words you will meet at this stop. Do not memorise them, just read them once; when you see one in the text you can tap it to check again.</p><dl>${L.map(g=>`<div><dt>${esc(g.t)}</dt><dd>${inl(g.d)}<span>${inl(g.e)}</span></dd></div>`).join('')}</dl></section>`)};
/* kelime turu: tanımı oku, kelimeyi bul */
EE.wordGame=(t,id)=>{const L=t.map(x=>EE.G[EE.gi(x)]).filter(Boolean),P=L.slice().sort((a,b)=>(a.d.length*7)%11-(b.d.length*7)%11).slice(0,4);let k=0,good=0;
  const r=el('<section class="mini wg nog"><header><span class="tag">Word game</span><span class="ct"></span></header><div class="mq"></div><div class="mo"></div><div class="mr" aria-live="polite"></div></section>'),q=r.querySelector('.mq'),o=r.querySelector('.mo'),m=r.querySelector('.mr'),ct=r.querySelector('.ct');
  const show=()=>{ct.textContent=`${Math.min(k+1,P.length)} / ${P.length}`;m.innerHTML='';o.innerHTML='';if(k>=P.length){q.innerHTML=`<p>${good===P.length?'You got them all!':`${good} / ${P.length} correct. The words are no longer strangers.`}</p>`;r.classList.add('done');EE.win(id,1,q);return}
    const g=P[k],W=L.filter(x=>x!==g),pick=[g,W[(k*3+1)%W.length],W[(k*3+2)%W.length]].filter((x,i,a)=>x&&a.indexOf(x)===i).sort((a,b)=>a.t.localeCompare(b.t));
    q.innerHTML=`<p>${inl(g.e)}</p><p class="hm">Which word does this comparison describe?</p>`;
    pick.forEach(x=>{const b=el(`<button type="button" class="mb">${esc(x.t)}</button>`);b.onclick=()=>{if(o.dataset.l)return;o.dataset.l=1;const ok=x===g;good+=ok;b.classList.add(ok?'r':'w');[...o.children].find(c=>c.textContent===g.t).classList.add('r');if(ok)EE.spark(b,8);m.innerHTML=`<p class="${ok?'g':'x'}"><strong>${ok?'Yes':'No'}, ${esc(g.t)}.</strong> ${inl(g.d)}</p>`;k++;const n=EE.btn(k<P.length?'Next':'Finish',()=>{delete o.dataset.l;show()},'pri');m.append(n);n.focus({preventScroll:true})};o.append(b)})};
  show();return r};
})();
