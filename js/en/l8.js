/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:8,w:'w8',nc:1,title:'Introduction to AUTOSAR',sub:'No code questions. Same application, different hardware: explain the layers and the reasons for them.',sec:[
{id:'neden',t:'What was the problem?',h:'There is a chip crisis and the supplier changed. Do we have to write the code from scratch?',r:'L8 p.2–4',b:[
{ana:'In the past every phone had its own charging socket; when you changed your phone, you threw the charger away. **Proprietary software** was the same: the software was cut to fit one single piece of hardware. AUTOSAR is the USB-C of the automotive world.'},
{img:'8-2',cap:'Proprietary software: when the hardware changes, the piece does not fit',x:'**AUT**omotive **O**pen **S**ystem **AR**chitecture. The problems it solves:\n\n- There are many chip manufacturers, so **portability** is hard and expensive.\n- Different ECUs use different MCUs, and each one needs separate software.\n- Cars are now connected to the internet, so **updatability** became a must.'},
{key:'The purpose of AUTOSAR in one sentence',why:'**To separate the application software from the hardware.** The rest (RTE, MCAL, VFB) is how this is done. If you get stuck on a question, ask yourself “how does this part protect the ASW from the hardware?”',ex:'“The company moved from NXP to Infineon and rewrote all of the application code. What was wrong, and what should have been used?”'},
{mini:'A company rewrites the application from scratch for every new MCU. What is the root cause?',o:[['The CAN speed is not enough','It has nothing to do with portability.'],['The application touches the MCU registers directly','There is no abstraction layer in between; when the chip changes, every line changes.'],['The code was written in Simulink instead of C','On the contrary, Simulink makes it independent of the hardware.']],a:1}
]},
{id:'swc',t:'SWC, middleware and VFB',h:'The radar is in one ECU, the brake in another. Does the code have to know this?',r:'L8 p.5–14',b:[
`The application is divided into parts called **Software Components (SWC)**. SWCs are not connected to each other directly; the **middleware = RTE + BSW** between them carries the data.`,
{flow:[['Radar','Sees the car in front.'],['Sensor SWC','The signal comes here from the middleware.'],['Control SWC','Makes the decision “is braking needed?”'],['Actuator SWC','Sends a signal to the brake.']]},
{w:'vfb'},
{imgs:[['8-6','Three SWCs in one ECU'],['8-8','The same three SWCs, this time in separate ECUs']]},
{key:'An SWC does not know where its neighbor is',why:'It talks **only to the RTE**. That is why communication inside an ECU and communication over CAN are the same for the SWC. Moving an SWC is not a code change, it is a **configuration** change.',ex:'“We are moving the Control SWC to another ECU, what changes in its code?” → Nothing; the RTE/BSW settings change, and the data now goes over CAN/LIN/Ethernet.'},
{img:'8-11',cap:'VFB: there is no hardware yet',x:'### Virtual Function Bus\n\nWhile there is no ECU yet, all SWCs are connected to a virtual bus and **tested**.\n\nWhen the test is done, the SWCs are grouped as they are and distributed to the ECUs. In the real ECU, **RTE + BSW** does the job of the VFB.'},
{sol:'Development order',txt:'⟦Model the SWCs¦Model SWCs⟧ → ⟦Test on the VFB¦Test on VFB¦Test in the VFB⟧ → ⟦Distribute to the ECUs¦Distribute to ECUs¦Map to ECUs⟧ → ⟦RTE + BSW take over¦RTE + BSW takes over⟧',n:['The application becomes a set of connected parts.','No hardware needed; errors are found early.','Which SWC will run in which ECU?','The real layers take the place of the virtual bus.']},
{mini:'What is the counterpart of the VFB in the real ECU?',o:[['MCAL','MCAL is only the hardware driver.'],['RTE and BSW','In real life, these two make the connection.'],['Simulink','It is a modeling tool, it is not in the running ECU.']],a:1}
]},
{id:'katman',t:'Layers: who knows what?',h:'You will look at a single function name and say which layer it belongs to.',r:'L8 p.9, 15–21',b:[
{ana:'A restaurant: **ASW** is the customer who says “soup”. **RTE** is the waiter who carries the order. **BSW** is the kitchen that makes the soup. **MCAL** is the hand that touches the knob of the stove. The customer does not know whether the stove is gas or electric.'},
{w:'layers'},
{img:'8-15',cap:'The AUTOSAR structure from the slide',x:'**AUTOSAR Classic** is for deeply embedded systems that need predictability, safety and fast response.\n\nThree layers: **Application, RTE, BSW**.\n\nInside the BSW: **Services**, **ECU Abstraction**, **MCAL**, and **Complex Device Drivers** running down the side. Draw this diagram yourself once.'},
{sol:'Reading the same temperature from two layers',code:`// ⟦MCAL⟧
Adc_StartGroupConversion(⟦ADC_GROUP_1⟧);
Adc_ReadGroup(ADC_GROUP_1, ⟦&rawValue⟧);

// ⟦ECU Abstraction⟧
uint16 t = EcuAb_GetSensorValue(⟦SENSOR_COOLANT_TEMPERATURE⟧);`,n:['Talks directly to the MCU hardware. It changes if the chip changes.','It says **where** the value is read from: the ADC group.','Write the result to this address. It is the raw ADC number, not degrees.','Uses MCAL inside, gives a uniform interface to the layer above.','It says **what** is read: the coolant.']},
{key:'Recognize the layer from the name',why:'Pin, channel, group or register name → **MCAL**. Sensor or signal name → **ECU-AL**. [[Rte_]] → an RTE call made by an SWC. [[SchM_]] → BSW scheduler.',ex:'The question gives one line of C and asks “which layer, and why?”'},
{sort:'Which layer?',b:['MCAL','ECU-AL','RTE call'],i:[['[[Dio_WriteChannel(CH_8, 1);]]',0],['[[EcuAb_GetSensorValue(SENSOR_OIL_TEMP);]]',1],['[[Rte_Read_ButtonState();]]',2],['[[Adc_ReadGroup(ADC_GROUP_1, &raw);]]',0],['[[Rte_Call_LedDriver_On();]]',2]]},
{img:'8-18',cap:'ASW and BSW are combined and loaded into the MCU',x:'### Who is produced how?\n\n- **ASW:** Simulink model → Embedded Coder → C\n- **BSW:** configuration tools (Vector, EB tresos)\n- **CDD:** special and time-critical, usually written **by hand**\n\nIn fuel injection, the ASW **calculates** the amount; the BSW reads the sensor and drives the injector.'},
{hot:'8-20',cap:'Real example: traction inverter',pts:[[34,53,'Safe MCU','Takes the torque request and calculates the PWM for three phases (u, v, w).'],[51,47,'Isolated gate drivers','Carry the MCU’s 5 V signal to the high-voltage transistors.'],[65,47,'IGBT / SiC FETs','Switch 400–800 V to the motor.'],[90,47,'Traction motor','Position, speed, current and temperature sensors go back from here to the MCU: overcurrent protection and torque estimation.']]},
{sol:'Write an ECU-AL function: from sensor to degrees',say:'12-bit ADC, 5 V reference, sensor 10 mV/°C.',code:`float EcuAb_GetCoolantTemp_C(void) {
  uint16_t raw;
  ⟦Adc_StartGroupConversion(ADC_GROUP_1);⟧
  Adc_ReadGroup(ADC_GROUP_1, ⟦&raw⟧);
  float volt = ⟦raw * 5.0f / 4095.0f⟧;
  return ⟦volt / 0.01f⟧;
}`,n:['Let MCAL do the hardware part of the job.','The function will write the result into **our** variable.','12 bits → the largest code is 4095. The ratio raw/4095 tells you what fraction of 5 V it is.','If each degree is 0.01 V, how many degrees are there? Divide to find out.']},
{more:'Layer table (full version)',b:[{tbl:[['Layer','Depends on the hardware?','Contents','How is it produced?'],['ASW','No','Motor/actuator control, SWCs','Simulink → Embedded Coder'],['RTE','No (interface)','Communication between SWCs, ports','Generated by a tool'],['Services','Mostly no','System, Memory, Crypto, Communication, Off-board comm.','Vector, EB tresos'],['ECU Abstraction','Depends on the board, abstracted from the MCU','I/O HW Abstraction, on-board device, memory HW, crypto HW','Configuration tools'],['MCAL','**Yes, completely**','ADC, DIO, PWM, SPI, CAN drivers','MCU manufacturer + configuration'],['CDD','Yes','Special, time-critical drivers','Usually **by hand**']]}]}
]},
{id:'ornek',t:'Press the button, turn on the LED: the AUTOSAR way',h:'Why did we split a one-line job into five files?',r:'L8 p.22–29',b:[
`The MPLAB project has three folders: **MCAL, BSW, ASW**. RB7 is the button, RB8 is the LED. When you press the button, the LED turns on and a message goes out over UART.`,
{w:'asr1'},
{sol:'The SWC that controls the LED',code:`void Runnable_LED_Control(void) {
  if (⟦Rte_Read_ButtonState()⟧) {
    ⟦Rte_Call_LedDriver_On();⟧
  } else {
    Rte_Call_LedDriver_Off();
  }
}`,n:['**Sender-Receiver:** sharing data. Button_Reader writes, LED and UART read. We read from the RTE, not from the pin.','**Client-Server:** requesting a service. We say “turn on the LED”, we do not know which pin it is.']},
{key:'Write/Read = Sender-Receiver, Call = Client-Server',why:'You can read the communication type from the name. Seeing [[Dio_WriteChannel]] or [[LATB]] inside an SWC is an **architecture error**: it ties the SWC to the hardware.',ex:'The question gives code and says “find the architecture error in this SWC”.'},
{fix:'In this teaching project, Button_Reader calls [[Dio_ReadChannel]] directly. In commercial AUTOSAR, this read also goes through ECU Abstraction and the RTE.'},
{code:`#include "BSW/SchM.h"
int main(void) {
  SchM_Init();
  while (1) {
    SchM_Run();      // calls the runnables in order
  }
}`,cap:'main.c: its only job is to run the scheduler'},
{sol:'Example 2: a simple task scheduler',say:'No operating system, no timer; only a counter. The button every 10 ms, the UART every 100 ms.',code:`static uint32_t tick = 0;

void TaskScheduler_Tick(void) {
  DelayMs(1);
  ⟦tick++;⟧
}
void TaskScheduler_Dispatch(void) {
  if (⟦tick % 10 == 0⟧) {
    Runnable_Button_Read();
    Runnable_LED_Control();
  }
  if (⟦tick % 100 == 0⟧) {
    Runnable_UART_Logger();
  }
}`,n:['On each call, count that 1 ms has passed.','If it divides by 10 with no remainder, it is time for the 10 ms tasks.','Same logic, 100 ms. (The slide does not show the inside of the dispatcher; we built the logic ourselves.)']},
{mini:'An SWC contains [[LATBbits.LATB8 = 1;]]. It compiles and it works. What is the problem?',o:[['There is no problem','It works, but it breaks the architecture.'],['The SWC is now tied to the hardware','When you move to another chip, the SWC has to change; preventing exactly this was the purpose of AUTOSAR.'],['The LED turns on too fast','It has nothing to do with speed.']],a:1},
{more:'How do you try it in simulation?',b:['Debug → **Stimulus** → select RB7 → **Fire** (High). You will see RB8 go from Low to High; the value of [[U1TXREG]] changes depending on RB7.\n\nCommercial AUTOSAR software uses **an operating system (OS)** for timing and diagnostics; these two examples only show the basics.']}
]}
]});
