/* otomatik uretildi: tools/build.py */
/* Sınav soruları: her biri 20 puan. Kök İngilizce, ipucu ve çözüm Türkçe. */
EE.exam=(EE.exam||[]).concat([
{id:'mutex-uart',l:[9,7],c:1,t:'Garbled service log',s:'Two FreeRTOS tasks in an ECU send text to the **same UART**. `vTempTask` sends "TEMP=85", `vFaultTask` sends "FAULT=03". On the terminal the technician sometimes reads "TEFAUMP=LT=0853". The baud rate is correct on both sides.',tr:'Two tasks write to the same UART and their texts get mixed. The baud rate is correct.',p:[
 {t:'open',pt:4,q:'What is the cause of this problem, and which RTOS mechanism prevents it?',ans:'The UART is a **shared resource**. One task is **preempted** in the middle of its message and the other task starts writing, so the characters are interleaved (a **race condition**). A **mutex** gives mutual exclusion: a task takes the mutex before the first character and gives it back after the last one.',pts:['I said that the UART is a shared resource','I said preemption / race condition','I named a mutex as the solution'],hints:['If the baud rate is correct, the problem is not in the hardware. What happens to the task that is writing when the tick comes?','You want only one task at a time to use a resource: L9 p.9.'],ref:'L9 p.8–9'},
 {t:'fill',pt:12,q:'Complete the program.',code:`#include "FreeRTOS.h"
#include "task.h"
#include "semphr.h"

⟦SemaphoreHandle_t⟧ xUartMutex;

void uart_print(const char *s) {
  if (⟦xSemaphoreTake⟧(xUartMutex, pdMS_TO_TICKS(50)) == ⟦pdTRUE¦pdPASS⟧) {
    while (*s) {
      Uart_SendChar(⟦*s++⟧);
    }
    ⟦xSemaphoreGive(xUartMutex)⟧;
  } else {
    uartError = true;
  }
}

void vTempTask(void *pvParameters) {
  for (;;) {
    uart_print("TEMP=85\\r\\n");
    vTaskDelay(⟦pdMS_TO_TICKS(500)⟧);      // every 500 ms
  }
}

int main(void) {
  xUartMutex = ⟦xSemaphoreCreateMutex()⟧;
  if (xUartMutex != NULL) {
    xTaskCreate(vTempTask,  "Temp",  128, NULL, 1, NULL);
    xTaskCreate(vFaultTask, "Fault", 128, NULL, ⟦2¦3¦4⟧, NULL);  // fault messages are more important
    ⟦vTaskStartScheduler()⟧;
  }
  while (1);
}`,hints:['A mutex uses the type and the functions from semphr.h.','Send characters until the text ends: read first, then move the pointer forward.','Give must be done after the whole text is finished and without entering the else branch.','In FreeRTOS a larger number means a higher priority.'],ref:'L9 p.9–10'},
 {t:'mcq',pt:4,q:'Why is a timeout of 50 ms used here instead of `portMAX_DELAY`?',o:['So that the task is not blocked forever if the mutex is never released, and the fault can be reported','Because the mutex expires after 50 ms','To make the UART faster','Because portMAX_DELAY is only allowed for queues'],a:0,why:'Unlimited waiting is forbidden in safety-related code; the same idea is in Queue Example 2.',hints:['What would happen if a task forgot the Give?'],ref:'L9 p.14'}]},

{id:'queue-temp',l:[9,14],c:1,t:'Frozen battery temperature',s:'A battery ECU has a sensor task and a control task connected by a FreeRTOS queue. In the field the sensor task crashed. The dashboard kept showing **32 °C** for an hour while the battery was overheating. The receiver uses `xQueueReceive(xTempQueue, &t, portMAX_DELAY)`.',tr:'The sensor task crashed, the display was frozen at 32 °C for an hour, while the battery was getting hot.',p:[
 {t:'open',pt:5,q:'Explain why nobody noticed the failure. Name the missing safety measures.',ans:'With **portMAX_DELAY** the receiver waits **forever** in the Blocked state, so the last value stays in the variable. There is no **receive timeout detection**, no **fallback/safe state** and no **fault indication**. The return value is not checked and the data is not validated.',pts:['Endless waiting because of portMAX_DELAY','No timeout detection','No fallback / safe state','No error flag / message'],hints:['In which state does a task stay when it waits with portMAX_DELAY and the queue is empty?','Check the 7 conditions on L9 p.14 one by one.'],ref:'L9 p.14, 17'},
 {t:'write',pt:12,q:'Rewrite the receiver. Wait at most **300 ms**. Accept only values between **−40 and 125**. On a timeout or an invalid value set `tempError = true` and call `stop_charging()`.',starter:`void vTempReceiver(void *pvParameters) {
  int16_t t;
  for (;;) {
    xQueueReceive(xTempQueue, &t, portMAX_DELAY);
    batteryTemp = t;
  }
}`,checks:[['Limited waiting with [[pdMS_TO_TICKS(300)]]',/xQueueReceive\(xTempQueue,&t,pdMS_TO_TICKS\(300\)\)/],['Check of the return value',/[!=]=(pdPASS|pdTRUE)|(pdPASS|pdTRUE)[!=]=/],['Lower limit −40',/t>=?-4[01]|t<=?-4[01]/],['Upper limit 125',/t<=?12[56]|t>=?12[56]/],['The valid value is written',/batteryTemp=t/],['Error flag',/tempError=true/],['The charging is stopped',/stop_charging\(\)/],['Covers both the timeout and the invalid data',c=>(c.match(/stop_charging\(\)/g)||[]).length>=2||/(pdPASS|pdTRUE)\)?&&/.test(c)||/(pdPASS|pdTRUE)\)?\|\|/.test(c)||/bool\w+=/.test(c)]],sol:`void vTempReceiver(void *pvParameters) {
  int16_t t;
  for (;;) {
    if (xQueueReceive(xTempQueue, &t, pdMS_TO_TICKS(300)) == pdPASS) {
      if (t >= -40 && t <= 125) {
        batteryTemp = t;
      } else {                 // invalid data
        tempError = true;
        stop_charging();
      }
    } else {                   // timeout: sensor task is silent
      tempError = true;
      stop_charging();
    }
  }
}`,hints:['Skeleton: if (data arrived) { if (in range) … else error } else error.','Use && for the two limits.'],why:'Keeping the last valid value on the display would be dangerous here; stopping the charging is the safe state. The Safety Engineer decides which one is right.',ref:'L9 p.15'},
 {t:'mcq',pt:3,q:'Who decides whether the fallback is “0 °C”, “last valid value” or “stop charging”?',o:['Safety engineers define the safe state','The FreeRTOS scheduler','The compiler, according to MISRA','The sensor manufacturer'],a:0,hints:['The sentence next to the code on L9 p.15.'],ref:'L9 p.15'}]},

{id:'i2c-eeprom',l:[7],c:1,t:'Reading calibration data over I2C',s:'A 24FC256 EEPROM stores calibration data. Its pins are connected as **A2 = Vcc, A1 = GND, A0 = Vcc**. A driver has to read one byte. The bus runs at 100 kHz with Vcc = 3.3 V.',tr:'A calibration byte must be read from the 24FC256. A2=1, A1=0, A0=1, the bus runs at 3.3 V and 100 kHz.',p:[
 {t:'fill',pt:5,q:'Fill in the values.',txt:'7-bit client address: ⟦1010101⟧ (binary) = 0x⟦55⟧\n\nFirst byte for a **write**: 0x⟦AA⟧, for a **read**: 0x⟦AB⟧\n\nSuggested pull-up resistor: ⟦3.3¦3,3⟧ kΩ',hints:['1010 A2 A1 A0','Shift left by one, the last bit is R/W̄.','Pull-up table: L7 p.8.'],ref:'L7 p.8, 13–14'},
 {t:'fill',pt:9,q:'Complete the driver. `i2c_write()` returns 0 for ACK and 1 for NACK. `i2c_read(ack)` sends ACK if the argument is 1 and NACK if it is 0.',code:`#define EE_ADDR  0x55

int ee_read(uint16_t mem, uint8_t *out) {
  i2c_start();
  if (i2c_write((EE_ADDR << ⟦1⟧) | ⟦0⟧) != 0) {   // address + W
    ⟦i2c_stop()⟧;
    return -1;                             // nobody answered
  }
  i2c_write(mem >> ⟦8⟧);                       // word address, high byte
  i2c_write(mem & 0xFF);                   // word address, low byte
  i2c_start();                             // repeated start
  i2c_write((EE_ADDR << 1) | ⟦1⟧);             // address + R
  ⟦*out⟧ = i2c_read(⟦0⟧);                       // last byte
  i2c_stop();
  return 0;
}`,hints:['The address has 7 bits; the 8th bit is R/W̄.','You must release the bus in the error case too.','When reading, the receiver is the master. What does it send after the only (so the last) byte?'],why:'If you do not send a stop in the error branch, the bus stays busy and all the following devices are affected.',ref:'L7 p.14–18'},
 {t:'mcq',pt:3,q:'`ee_read()` always returns −1. The oscilloscope shows that SDA never rises above 0.4 V. Most likely cause?',o:['Pull-up resistor on SDA is missing or not connected to Vcc','The EEPROM address is wrong','The master sends NACK instead of ACK','The stop condition is too short'],a:0,why:'With a wrong address, SDA would rise to 1 thanks to the pull-up. If it never rises, nothing pulls the line up (or a device has a short circuit).',hints:['Can an open-drain output make the line 1?'],ref:'L7 p.8'},
 {t:'mcq',pt:3,q:'A second 24FC256 is added with exactly the same pin connections. What happens?',o:['Both chips answer to the same address and data on SDA gets corrupted','The bus automatically assigns a new address','Only the write operations fail','Nothing, I2C uses chip select'],a:0,hints:['The place where the slide asks “Why?”.'],ref:'L7 p.12'}]},

{id:'can-arb',l:[7],c:1,t:'Who gets the bus?',s:'Three ECUs start transmitting at the same time on a 500 kbit/s CAN bus: **Brake 0x0A5**, **Engine 0x0B3**, **Radio 0x4A0**.',tr:'Three ECUs start at the same time. Who wins, how is it decided, how do you write the filter?',p:[
 {t:'fill',pt:7,q:'Write the 11-bit identifiers and find the winner.',txt:'0x0A5 = ⟦00010100101⟧\n\n0x0B3 = ⟦00010110011⟧\n\n0x4A0 = ⟦10010100000⟧\n\nRadio stops at bit ⟦1⟧, Engine stops at bit ⟦7⟧ (count from the left, starting at 1). Winner: ⟦Brake¦0x0A5¦Fren⟧',hints:['The first hex digit is 3 bits, the next ones are 4 bits each.','If there is even a single 0 on the bus, the bus reads 0. Whoever sends 1 and reads 0 goes silent.'],ref:'L7 p.43–44'},
 {t:'open',pt:4,q:'Explain what the Engine ECU sees at the moment it loses, and what it does afterwards.',ans:'It transmits a **recessive** bit (1) but reads back a **dominant** bit (0) from the bus. It recognizes that a message with higher priority is being sent, **stops transmitting immediately** and continues as a receiver. It **tries again when the bus is free**. The Brake frame is not destroyed.',pts:['Sent recessive but read dominant','Stopped sending immediately','Tries again when the bus is free','The winning frame is not damaged'],hints:['Every node also reads the bus while it is sending.'],ref:'L7 p.44–45'},
 {t:'write',pt:9,q:'Node 2 accepts only IDs from **0x100 to 0x1FF** with a **correct CRC**. Write the function. `crc15()` calculates the CRC over ID, control bits, DLC and data. If the CRC is wrong, increase `crcErrorCount` and discard the frame.',starter:`typedef struct {
  uint16_t id;
  uint8_t  dlc;
  uint8_t  data[8];
  uint16_t crc;
} CanFrame;

bool can_accept(const CanFrame *f) {

}`,checks:[['The CRC is calculated again',/crc15\(/],['It is compared with the received CRC',/f->crc|\(\*f\)\.crc/],['The error counter goes up',/crcErrorCount(\+\+|\+=1)|\+\+crcErrorCount/],['Lower limit 0x100',/id>=0x100|id<0x100|id>0x0?FF/i],['Upper limit 0x1FF',/id<=0x1FF|id>0x1FF|id<0x200/i],['Returns true/false',/return/],['Accesses the pointer with [[->]]',/f->/]],sol:`bool can_accept(const CanFrame *f) {
  if (crc15(f) != f->crc) {
    crcErrorCount++;
    return false;              // frame is discarded
  }
  return (f->id >= 0x100) && (f->id <= 0x1FF);
}`,hints:['First integrity, then relevance: if the CRC is wrong, you cannot trust the ID either.','With a struct pointer you access the fields with ->.'],ref:'L7 p.42, 48–49'}]},

{id:'crc-hand',l:[7,14],c:1,t:'Protecting a one-byte message',s:'A sensor sends 8 data bits protected by a CRC with the polynomial **x³ + x + 1**.',tr:'8-bit data is protected by a CRC with the polynomial x³+x+1. Calculate it by hand, then complete it in C.',p:[
 {t:'fill',pt:8,q:'Data = **11010110**.',txt:'Divisor: ⟦1011⟧. Number of zeros appended: ⟦3⟧\n\nCRC: ⟦@CRC@⟧\n\nTransmitted frame: ⟦11010110@CRC@⟧',hints:['x³ + x + 1 → there is no x², so 1 0 1 1.','In every step of the division, align the polynomial under the leftmost 1 and XOR.'],ref:'L7 p.50–51'},
 {t:'fill',pt:8,q:'Complete the receiver. The 11-bit frame arrives in the lower bits of `frame`.',code:`#define POLY 0xB                       // 1011

bool frame_valid(uint16_t frame) {
  for (int i = ⟦10⟧; i >= ⟦3⟧; i--) {        // from the MSB down
    if (frame & (1u << i)) {
      frame ⟦^=⟧ (uint16_t)(POLY << (i - ⟦3⟧));
    }
  }
  return frame ⟦==⟧ 0;                     // no remainder -> valid
}`,hints:['The index of the top bit of an 11-bit number is 10.','The degree of the polynomial is 3; go back by this much when you align.','XOR assignment is written with a single operator.'],ref:'L7 p.51'},
 {t:'mcq',pt:4,q:'The remainder is not zero. What does the receiver know and do?',o:['The frame was corrupted; it discards the frame but cannot tell which bit is wrong','Exactly one bit flipped; it corrects that bit','The sender has the wrong ID','The baud rate must be changed'],a:0,why:'Finding and correcting is the job of ECC.',hints:['CRC: detects. ECC: corrects.'],ref:'L7 p.48, L14 p.6'}]},

{id:'dbc-batt',l:[7],c:1,t:'Battery message on CAN',s:'DBC excerpt:\n\n[[BO_ 768 BatteryStatus: 8 BMS]]\n\n[[SG_ Voltage : 0|16@1+ (0.1,0) [0|1000] "V" BMS]]\n\n[[SG_ Current : 16|16@1- (0.1,0) [-500|500] "A" BMS]]',tr:'Pack and unpack the voltage and the (signed) electric current values according to the DBC.',p:[
 {t:'fill',pt:8,q:'The BMS wants to send **Voltage = 400.0 V** and **Current = −12.5 A**.',txt:'CAN ID in hex: 0x⟦300⟧\n\nRaw voltage = ⟦4000⟧ = 0x⟦0FA0¦FA0⟧ → bytes 0 and 1: 0x⟦A0⟧, 0x⟦0F¦F⟧\n\nRaw current = ⟦-125¦−125⟧ = 0x⟦FF83⟧ (16-bit two’s complement) → bytes 2 and 3: 0x⟦83⟧, 0x⟦FF⟧',hints:['raw = physical / factor','−125: 125 = 0x007D, invert the bits (0xFF82), add 1.','@1 is little endian: low byte first.'],ref:'L7 p.53–55'},
 {t:'write',pt:12,q:'Write the encoder for this message.',starter:`void encode_battery(float volt, float amp, uint8_t d[8]) {
  // raw values

  // little endian bytes

}`,checks:[['Divides the voltage by the factor',/volt\/0?\.1f?|volt\*10/],['Divides the electric current by the factor',/amp\/0?\.1f?|amp\*10/],['The electric current has a signed type ([[int16_t]])',/(^|[^u])int16_t(?=\w*=|\))/],['Byte 0 is the low byte',c=>/d\[0\]=/.test(c)&&!/d\[0\]=[^;]*>>8/.test(c)],['Byte 1 is the high byte ([[>> 8]])',/d\[1\]=[^;]*>>8/],['Byte 2 is the low byte',c=>/d\[2\]=/.test(c)&&!/d\[2\]=[^;]*>>8/.test(c)],['Byte 3 is the high byte',/d\[3\]=[^;]*>>8/]],sol:`void encode_battery(float volt, float amp, uint8_t d[8]) {
  uint16_t v = (uint16_t)(volt / 0.1f + 0.5f);
  int16_t  i = (int16_t)(amp / 0.1f);
  uint16_t u = (uint16_t)i;
  d[0] = v & 0xFF;
  d[1] = v >> 8;
  d[2] = u & 0xFF;
  d[3] = u >> 8;
  d[4] = d[5] = d[6] = d[7] = 0;
}`,hints:['The minus sign in the DBC: signed → int16_t.','& 0xFF gives the low byte, >> 8 gives the high byte.'],why:'Rounding (+0.5f) is a good detail: 400.0/0.1f can give 3999.99 in floating point.',ref:'L7 p.53–55'}]},

{id:'dma-poll',l:[7],c:1,t:'Motor control misses its deadline',s:'A motor control ECU reads 100 ADC samples like this. During the reading the control loop does not run and the motor vibrates.\n\n[[while (ADC_ready_flag == 0) { ; }   buf[i] = ADCREG;]]',tr:'The control loop stops while 100 samples are being read. Why, what can you do, correct the DMA code.',p:[
 {t:'open',pt:5,q:'What is the problem with this code and which hardware solves it? Give two further advantages.',ans:'The CPU **polls** the flag (busy-wait) and copies every sample itself, so it cannot run the control loop. **DMA** moves the data from the ADC register to RAM **without the CPU** and informs it once with an interrupt. Further advantages: higher throughput and lower power consumption.',pts:['I said polling / busy-wait','I said DMA','Two advantages: throughput, power, low CPU load'],hints:['What does the CPU produce in this loop?'],ref:'L7 p.59–60'},
 {t:'bug',pt:9,q:'A student wrote the DMA version. Find the three faulty lines. (In one of them the line itself is fine, but a statement that must stand before it is missing.)',code:`#define N 100
bool dma_done = false;
uint16_t buf[N];

void DMA_IRQHandler(void) {
  dma_done = true;
}

void acquire(void) {
  dma_done = false;
  DMA_configure(buf, ADC_DATA_REGISTER, N);  // source, destination, count
  DMA_start();
  ADC_start_batch();
  while (dma_done == false) {
    control_loop_step();
  }
  process_samples(buf, N);
}`,bad:{2:'It changes in the interrupt: it must be [[volatile bool]]. Otherwise the compiler may read the value only once and stay in the loop forever.',6:'(Before this line) the interrupt flag is not cleared: [[DMA_clear_transfer_complete_interrupt();]] is missing, so the ISR is entered again and again.',11:'Source and destination are swapped. The source is ADC_DATA_REGISTER, the destination is buf.'},hints:['Look at the variable that the ISR and the main loop share.','What should be the first job of the ISR? That line is missing; mark the only line in the ISR body.','Peripheral → Memory: first from where, then to where.'],ref:'L7 p.61'},
 {t:'fill',pt:6,q:'Now let a FreeRTOS task sleep while the DMA works. The ISR gives a semaphore.',code:`SemaphoreHandle_t xDmaSem;               // created with ⟦xSemaphoreCreateBinary¦xSemaphoreCreateBinary()⟧

void vAdcTask(void *pvParameters) {
  for (;;) {
    DMA_start();
    ADC_start_batch();
    if (⟦xSemaphoreTake⟧(xDmaSem, pdMS_TO_TICKS(20)) == pdTRUE) {
      process_samples(buf, N);
    } else {
      adcError = ⟦true¦1⟧;                    // DMA did not finish in time
    }
  }
}`,hints:['A signal, not protection: mutex or binary semaphore?','The waiting side does the Take.'],why:'On the ISR side real FreeRTOS uses [[xSemaphoreGiveFromISR]]; it was not covered in the lecture, knowing it gives extra points.',ref:'L9 p.12'}]},

{id:'autosar-port',l:[8],c:1,t:'New microcontroller, broken software',s:'Because of the chip crisis a supplier replaced its NXP microcontroller with an Infineon device. The following application code no longer works:\n\n[[void WiperControl(void) { if (PORTBbits.RB7 == 1) LATBbits.LATB8 = 1; }]]',tr:'The application code crashed when the MCU changed. Why, and how would it be written in AUTOSAR?',p:[
 {t:'open',pt:5,q:'Why did the application break? Which AUTOSAR layers would have protected it?',ans:'The application accesses **microcontroller registers directly**, so it is **hardware dependent**. In AUTOSAR the ASW only talks to the **RTE**. The **ECU Abstraction Layer** offers hardware-independent signals and the **MCAL** contains the register access. With a new microcontroller only the **MCAL** has to be replaced; the ASW stays unchanged.',pts:['Register access / hardware-dependent','The ASW talks only to the RTE','The ECU-AL hides the hardware','Only the MCAL changes'],hints:['Which manufacturer uses the names PORTB and LATB?'],ref:'L8 p.2–3, 21'},
 {t:'write',pt:8,q:'Rewrite `WiperControl` as an AUTOSAR runnable. Read the switch with `Rte_Read_WiperSwitch()` and use the services `Rte_Call_WiperMotor_On()` and `Rte_Call_WiperMotor_Off()`.',starter:`void Runnable_WiperControl(void) {

}`,checks:[['Reads from the RTE',/Rte_Read_WiperSwitch\(\)/],['There is a condition',/if\(|\?/],['On service',/Rte_Call_WiperMotor_On\(\)/],['Off service',/Rte_Call_WiperMotor_Off\(\)/],['No register or MCAL access',c=>!/PORT|LAT|TRIS|Dio_/.test(c)&&/Rte_/.test(c)]],sol:`void Runnable_WiperControl(void) {
  if (Rte_Read_WiperSwitch()) {
    Rte_Call_WiperMotor_On();
  } else {
    Rte_Call_WiperMotor_Off();
  }
}`,hints:['In the original code the motor is never switched off; do not forget the else branch.'],ref:'L8 p.28'},
 {t:'match',pt:4,q:'Match the communication type.',p:[['`Rte_Read_WiperSwitch()`','Sender-Receiver'],['`Rte_Call_WiperMotor_On()`','Client-Server'],['`Dio_ReadChannel(PIN)`','MCAL service, not allowed in an SWC']],hints:['Read/Write is data, Call is a service.'],ref:'L8 p.28'},
 {t:'mcq',pt:3,q:'The wiper motor is moved to another ECU. What changes in `Runnable_WiperControl`?',o:['Nothing. RTE and BSW route the call over CAN or LIN','The function must send a CAN frame itself','The SWC must include the MCAL of the other ECU','The runnable must be written in Simulink'],a:0,hints:['Does an SWC know where its neighbor is?'],ref:'L8 p.8, 14'}]},

{id:'autosar-acc',l:[8,9],c:1,t:'Draw the AUTOSAR architecture of an ACC',s:'An Adaptive Cruise Control reads a radar distance, decides and brakes. The software runs on one ECU with AUTOSAR Classic.',tr:'Complete the architecture diagram of the ACC software and write the simple scheduler.',p:[
 {t:'label',pt:8,q:'Complete the architecture.',w:640,h:300,mw:540,box:[[20,10,180,46,'Sensor SWC',1],[230,10,180,46,'Control SWC',1],[440,10,180,46,'Actuator SWC',1],[20,84,600,38,'RTE',1],[20,150,290,46,'ECU Abstraction Layer',1],[20,206,290,42,'MCAL',1],[330,150,290,98,'Services Layer',1],[20,258,600,34,'Microcontroller',0]],ar:[['M110 58V82','',2],['M320 58V82','',2],['M530 58V82','',2]],extra:['Virtual Function Bus'],hints:['From the radar to the brake: measure, decide, apply.','The VFB exists only in the design/test phase, not in the running ECU.'],ref:'L8 p.6–8, 15'},
 {t:'fill',pt:8,q:'There is no OS in this simple project. A counter-based scheduler calls the runnables: sensor every 10 ms, control every 20 ms, actuator every 20 ms **right after** control.',code:`static uint32_t ms = 0;

void SchM_Run(void) {
  DelayMs(1);
  ms++;
  if (ms ⟦%⟧ 10 == 0) {
    ⟦Runnable_Sensor()⟧;
  }
  if (ms % ⟦20⟧ == 0) {
    ⟦Runnable_Control()⟧;
    ⟦Runnable_Actuator()⟧;
  }
}

int main(void) {
  SchM_Init();
  while (⟦1¦true⟧) {
    ⟦SchM_Run()⟧;
  }
  return 0;
}`,pre:`void Runnable_Sensor(void);
void Runnable_Control(void);
void Runnable_Actuator(void);`,precap:'Available runnables',hints:['“Every 10 ms” → modulo.','main only runs the scheduler forever.'],ref:'L8 p.28–29'},
 {t:'open',pt:4,q:'Why does commercial AUTOSAR software use an OS instead of this counter?',ans:'All runnables run **one after another**; a long runnable **delays** all others and the 1 ms tick drifts. An OS uses a **timer interrupt**, gives tasks **priorities** and can **preempt** a long task, so the timing is predictable. The OS also supports diagnostics and protection.',pts:['A long job delays the others / the timing shifts','Exact timing based on a timer/tick','Priority and preemption'],hints:['What happens to the sensor if Runnable_Control takes 15 ms?'],ref:'L8 p.29, L9 p.4'}]},

{id:'sched-draw',l:[9],c:0,t:'Draw the schedule',s:'Single core, preemptive FreeRTOS, tick = 1 ms, all tasks become ready at t = 0.\n\n<div class="tw"><table><thead><tr><th>Task</th><th>Priority</th><th>Execution</th><th>Period</th></tr></thead><tbody><tr><td>H</td><td>3</td><td>1 ms</td><td>4 ms</td></tr><tr><td>M</td><td>2</td><td>2 ms</td><td>8 ms</td></tr><tr><td>L</td><td>1</td><td>3 ms</td><td>8 ms</td></tr></tbody></table></div>',tr:'Find which task runs in every millisecond and calculate the processor load.',p:[
 {t:'fill',pt:8,q:'Which task runs in each millisecond? Write H, M, L or Idle.',txt:'0–1: ⟦H⟧ 1–2: ⟦M⟧ 2–3: ⟦M⟧ 3–4: ⟦L⟧\n\n4–5: ⟦H⟧ 5–6: ⟦L⟧ 6–7: ⟦L⟧ 7–8: ⟦Idle⟧',hints:['At any moment, the ready task with the highest priority runs.','At t = 4 H becomes ready again and interrupts L.'],ref:'L9 p.4–6'},
 {t:'fill',pt:4,q:'Calculate.',txt:'CPU load = ⟦87.5¦87,5¦0.875⟧ %\n\nTask L finishes at t = ⟦7⟧ ms.',hints:['1/4 + 2/8 + 3/8'],ref:'L9 p.4–6'},
 {t:'mcq',pt:4,q:'Preemption is switched off (`configUSE_PREEMPTION 0`) and the tasks do not yield while they are running. When does the second job of H (ready at t = 4) start?',o:['t = 6 ms, after L has finished','t = 4 ms, as before','t = 8 ms','Never'],a:0,why:'Order: H 0–1, M 1–3, L 3–6. H is ready at t=4 but waits until L is finished: it starts at 6 ms, 2 ms late.',hints:['L starts at 3 and takes 3 ms; nobody can interrupt it.'],ref:'L9 p.6'},
 {t:'open',pt:4,q:'A colleague says: “We use an RTOS now, therefore all deadlines are guaranteed.” Is this correct?',ans:'No. An RTOS makes the timing **predictable and analysable**, but meeting deadlines depends on the **complete system design**: execution times, priorities, CPU load, blocking times and interrupts. If the CPU load is above 100 %, no scheduler can meet the deadlines.',pts:['I said no','It depends on the design of the whole system','At least one concrete factor (load, priority, blocking)'],hints:['The last sentence of L9 p.3.'],ref:'L9 p.3'}]},

{id:'pvparam',l:[9],c:1,t:'One task function, two LEDs',s:'Two LEDs must blink with 250 ms and 1000 ms. The student wants to use **one** task function and pass the delay with `pvParameters`. A manager task pauses the fast LED.',tr:'Give a delay to one task function with pvParameters, stop the task with its handle, find the mistake.',p:[
 {t:'fill',pt:9,q:'Complete the code.',code:`TickType_t fastDelay = pdMS_TO_TICKS(250);
TickType_t slowDelay = pdMS_TO_TICKS(1000);
⟦TaskHandle_t⟧ fastHandle;

void vBlink(void *pvParameters) {
  TickType_t d = ⟦*(TickType_t *)pvParameters¦*((TickType_t *)pvParameters)⟧;
  for (;;) {
    toggle_led(d);
    vTaskDelay(⟦d⟧);
  }
}

void vManager(void *pvParameters) {
  for (;;) {
    vTaskDelay(pdMS_TO_TICKS(5000));
    ⟦vTaskSuspend(fastHandle)⟧;            // pause the fast LED
    vTaskDelay(pdMS_TO_TICKS(2000));
    ⟦vTaskResume(fastHandle)⟧;             // continue
  }
}

int main(void) {
  xTaskCreate(vBlink, "Fast", 128, ⟦&fastDelay⟧, 1, ⟦&fastHandle⟧);
  xTaskCreate(vBlink, "Slow", 128, &slowDelay, 1, ⟦NULL¦0⟧);
  xTaskCreate(vManager, "Mgr", 128, NULL, 2, NULL);
  vTaskStartScheduler();
}`,hints:['A void * is first converted to the correct type, then its content is read.','FreeRTOS will fill in the handle: pass its address.','You do not need the handle of the slow LED.'],ref:'L9 p.10–11'},
 {t:'mcq',pt:5,q:'Another student writes: `void start(void){ TickType_t d = 250; xTaskCreate(vBlink,"F",128,&d,1,NULL); }` and calls `start()` before the scheduler. The LED blinks with a random speed. Why?',o:['`d` is a local variable; its stack memory is no longer valid when the task reads it','250 is too small for vTaskDelay','The stack size of 128 is measured in bytes','The priority must be 0'],a:0,why:'When the task reads the address, start() has finished long ago. The variable must be global or static.',hints:['What happens to local variables when the function returns?'],ref:'L9 p.10'},
 {t:'mcq',pt:6,q:'The fast LED task is suspended **while it holds a mutex**. What happens to a task that calls `xSemaphoreTake(mutex, portMAX_DELAY)`?',o:['It stays Blocked until the suspended task is resumed and gives the mutex back','It gets the mutex immediately','The scheduler releases the mutex automatically','Both tasks are deleted'],a:0,why:'A suspended task cannot reach the Give line. Using a “stop” flag instead of suspend, or a limited timeout, is safer.',hints:['Who still has the key?'],ref:'L9 p.9, 11'}]},

{id:'pid-steady',l:[10],c:1,t:'The torque never reaches the target',s:'A torque controller should hold **60 Nm**. The measured torque settles at **55 Nm** and stays there. Parameters: Kp = 0.4, Ki = 0, Kd = 0.1. The plant is T(k+1) = T(k) + u(k) − d, Δt = 1.',tr:'The torque gets stuck at 55 instead of 60. Find the cause, calculate one step, correct the C code.',p:[
 {t:'open',pt:4,q:'What is this error called, what causes it, and which parameter do you change? Mention one side effect.',ans:'This is a **steady-state error**. The integral gain is zero, so a small constant error (disturbance or sensor offset) is never accumulated. **Increase Ki**. Side effect: a larger Ki increases the **overshoot**.',pts:['Steady-state (permanent) error','Ki = 0 / no integral','Increase Ki','Side effect: overshoot'],hints:['Which term looks at “a small error that has lasted for a long time”?'],ref:'L10 p.17–21'},
 {t:'fill',pt:6,q:'Now Ki = 0.1. T(0) = 20, T(1) = 34, d = 2. Include P, I and D at step k = 1.',txt:'e(0) = ⟦40⟧, e(1) = ⟦26⟧\n\nP = ⟦10.4⟧, I = ⟦6.6⟧, D = ⟦-1.4¦−1.4⟧\n\nu(1) = ⟦15.6⟧, T(2) = ⟦47.6⟧',hints:['I = Ki · (e(0) + e(1))','D = Kd · (e(1) − e(0))'],ref:'L10 p.15'},
 {t:'bug',pt:5,q:'The PID function below never removes the steady-state error although KI = 0.1. Find the two wrong lines.',code:`float pid_step(float ref, float meas) {
  float integral = 0.0f;
  static float prev = 0.0f;
  float e = ref - meas;
  integral += e * DT;
  float d = (e - prev) / DT;
  float u = KP * e + KI * integral + KD * d;
  return u;
  prev = e;
}`,bad:{2:'[[static]] is missing: the integral is reset to zero in every call, the past is never accumulated.',9:'It comes after [[return]], so it never runs; prev always stays 0 and the D term is wrong. It must be before return.'},hints:['Two variables have to live between the calls. Do both of them?','There is a line that never runs.'],ref:'L10 p.8'},
 {t:'write',pt:5,q:'The output goes to a PWM duty cycle. Write `float limit_duty(float u)` that limits the value to **0.01 … 0.95**.',starter:`float limit_duty(float u) {

}`,checks:[['Upper limit check',/u>=?0?\.95/],['Lower limit check',/u<=?0?\.01/],['0.95 is returned/assigned',/(return|=|\?)0?\.95/],['0.01 is returned/assigned',/(return|=|\?)0?\.01/],['The normal value is returned',/returnu;|:u;/]],sol:`float limit_duty(float u) {
  if (u > 0.95f) return 0.95f;
  if (u < 0.01f) return 0.01f;
  return u;
}`,hints:['The same if / else if / else structure that Simulink generates.'],ref:'L12 p.19, 34'}]},

{id:'bldc-stuck',l:[11],c:1,t:'The motor locks and gets hot',s:'A three-phase BLDC motor with Hall sensors turns a little, locks in one position and gets hot. The supply and the inverter transistors are fine.',tr:'A BLDC motor locks in one position and gets hot. Cause, table and C code.',p:[
 {t:'open',pt:4,q:'Explain the behaviour with the load angle and name the function that has failed.',ans:'The stator field is **no longer moved**, so the rotor aligns with it. The load angle becomes θ ≈ 0 and the torque is proportional to **sin θ**, so the torque is zero. The current still flows and heats the winding. The **commutation** has failed, e.g. the Hall sensor signal or the commutation logic.',pts:['The stator field does not move on / the rotor is aligned','θ ≈ 0, torque ∝ sin θ ≈ 0','Commutation / Hall sensor fault'],hints:['What is the torque proportional to?'],ref:'L11 p.6, 8'},
 {t:'fill',pt:6,q:'Complete the 6-step table (clockwise).',txt:'1 / A: U → W, switches AH + CL\n\n2 / B: ⟦V⟧ → W, switches BH + ⟦CL⟧\n\n3 / C: V → ⟦U⟧, switches ⟦BH⟧ + AL\n\n4 / D: W → U, switches ⟦CH⟧ + ⟦AL⟧\n\nIn step 1 phase ⟦V⟧ is floating.',hints:['Leg A is U, leg B is V, leg C is W.','The current enters through the H switch and leaves through the L switch.'],ref:'L11 p.9, 12'},
 {t:'bug',pt:5,q:'Find the dangerous line in this commutation code.',code:`void step(uint8_t s) {
  AH = AL = BH = BL = CH = CL = 0;
  __delay_us(1);                 // dead time
  switch (s) {
    case 1: AH = 1; CL = 1; break;
    case 2: BH = 1; CL = 1; break;
    case 3: BH = 1; AL = 1; break;
    case 4: CH = 1; AL = 1; break;
    case 5: CH = 1; CL = 1; break;
    case 6: AH = 1; BL = 1; break;
  }
}`,bad:{9:'CH and CL are in the same leg: **shoot-through**, the battery is short-circuited. For W → V it must be CH + **BL**.'},hints:['H and L of the same letter are never switched on together.'],ref:'L11 p.12'},
 {t:'mcq',pt:5,q:'Why does the microcontroller not drive the motor directly, and why is the phase current almost sinusoidal although the voltage is a PWM signal?',o:['An MCU pin supplies only about 20 mA; the motor inductance acts as a low-pass filter','The MCU pin has 48 V; the resistance filters the current','The MCU has no timer; the Hall sensor smooths the current','The gate driver generates a sine wave'],a:0,hints:['What does an inductance do to a sudden change of the current?'],ref:'L11 p.19'}]},

{id:'buck-over',l:[12],c:1,t:'12 V rail jumps to 45 V',s:'A 48 V → 12 V DC-DC converter is tested. The hardware is correct: the output is measured with a voltage divider (R_top = 30 kΩ, R_bot = 10 kΩ) at a 12-bit ADC with V_ref = 5 V. After software integration the output rises to about **45 V**.',tr:'The hardware is correct, but the output is 45 V instead of 12 V. What is missing in the software? Complete the chain and the ISR.',p:[
 {t:'bug',pt:6,q:'Find the wrong line in the BSW function.',code:`float IoHwAb_Read_Vout_V(void) {
  uint16_t counts = Adc_MCAL_ReadCounts(ADC_CH_VOUT);
  float vadc = ((float)counts) * (ADC_VREF_V / ADC_MAX_COUNTS);
  return vadc;
}`,bad:{4:'The divider ratio is not compensated: it must be [[return vadc / DIV_RATIO;]] (DIV_RATIO = 0.25). The software thinks 12 V is 3 V.'},hints:['Is the voltage at the ADC pin the real output voltage?'],ref:'L12 p.10, 33'},
 {t:'open',pt:4,q:'Explain why the output goes to about 45 V and not to 48 V.',ans:'The software sees only ¼ of the real voltage. The error 12 V − V_measured stays positive, so the PI controller **increases the duty cycle** until it reaches the **saturation limit 0.95**. V_out ≈ D · V_in = 0.95 · 48 V = **45.6 V**.',pts:['The measured value is too small, the error stays positive','The duty keeps increasing','Limit of 0.95 → 45.6 V'],hints:['Remember the limit [0.01, 0.95] in the Driver block.'],ref:'L12 p.7, 19'},
 {t:'fill',pt:7,q:'Complete the interrupt service routine that runs the control loop.',code:`void __attribute__((__interrupt__, auto_psv)) _T1Interrupt(void) {
  ⟦IFS0bits.T1IF = 0⟧;                     // clear the interrupt flag
  float vout = ⟦RTE_IoHwAb_Read_Vout_V()⟧;
  ⟦RTE_Write_Vin⟧(vout);
  ⟦RTE_Call_ASW_Step()⟧;
  float duty = ⟦RTE_Read_phase1()⟧;
  ⟦RTE_IoHwAb_SetBuckDuty⟧(duty);
}`,hints:['The 5 functions on L12 p.30: measure, write, run, read, apply.','Flag: T1IF in IFS0bits.'],ref:'L12 p.30'},
 {t:'mcq',pt:3,q:'What happens if the line that clears T1IF is forgotten?',o:['The ISR is entered again and again; main() gets no CPU time','The timer stops','The duty cycle becomes 0','The compiler reports an error'],a:0,hints:['What if the ISR ends while the flag is still 1?'],ref:'L12 p.30'}]},

{id:'simulink-int',l:[12,11],c:1,t:'From Simulink to the microcontroller',s:'Your team designed a fan controller in Simulink. The simulation with a **continuous PID** and Simscape parts is satisfactory. Now it must run on a dSPIC33EV128GM104 with a simplified AUTOSAR structure. The generated model is called `FanCtrl` with `FanCtrl_U.Temp`, `FanCtrl_Y.duty` and `FanCtrl_step()`.',tr:'Move the Simulink model to the MCU: which changes, which files, the wrapper code.',p:[
 {t:'mcq',pt:5,q:'Which steps are necessary before or after code generation? (Select all.)',o:['Replace the continuous PID by a discrete one','Remove the Simscape components and scopes','Copy the generated .c files to Source Files/ASW/SWCs','Import ert_main.c as the main file of the project'],a:[0,1,2],hints:['In which time domain does the MCU work?','How many main functions can a project have?'],ref:'L12 p.13–15, 22, 27'},
 {t:'write',pt:10,q:'Write the three wrapper functions so that the RTE does not need the generated names.',starter:`#include "FanCtrl.h"

void ASW_Fan_SetTemp(float t) {

}

void ASW_Fan_Step(void) {

}

float ASW_Fan_GetDuty(void) {

}`,checks:[['The input is written',/FanCtrl_U\.Temp=t;/],['The model step is called',/FanCtrl_step\(\);/],['The output is returned',/returnFanCtrl_Y\.duty;/]],sol:`void ASW_Fan_SetTemp(float t) {
  FanCtrl_U.Temp = t;
}
void ASW_Fan_Step(void) {
  FanCtrl_step();
}
float ASW_Fan_GetDuty(void) {
  return FanCtrl_Y.duty;
}`,hints:['_U = input (ExtU), _Y = output (ExtY).','The three functions on the slide: SetVin, Step, GetPhase1.'],ref:'L12 p.32'},
 {t:'order',pt:5,q:'Put the call chain of one control cycle in order.',s:['Timer interrupt starts in SchM','RTE proxy asks IoHwAb for the temperature','MCAL reads the ADC counts','RTE writes the input and the ASW step runs','IoHwAb limits the duty cycle','MCAL writes the PWM register'],hints:['The request goes down and the measurement comes up; the ASW runs; the output goes down again.'],ref:'L12 p.31'}]},

{id:'epb-asil',l:[14],c:1,t:'Electronic parking brake at 100 km/h',s:'A single actuator control ECU closes the switch of the electronic parking brake (EPB). Due to a stuck output the brake is activated at **100 km/h**.',tr:'The parking brake was applied by itself at 100 km/h. ASIL, redundancy and a check in C.',p:[
 {t:'fill',pt:5,q:'Determine the ASIL. Severity: life-threatening, survival uncertain. Exposure: driving above 20 km/h happens very often. Controllability: normally controllable by the driver.',txt:'S⟦3⟧, E⟦4⟧, C⟦2⟧ → ASIL ⟦C⟧',hints:['S3 “survival uncertain”, C2 “normally controllable”.','3 + 4 + 2 = 9'],ref:'L14 p.12, 23'},
 {t:'open',pt:5,q:'Which design change prevents this hazard? Explain why a single fault is then not dangerous.',ans:'Add a **redundant switch in series** with the actuator control ECU. The redundant switch checks the vehicle speed independently. **Neither switch can activate the brake alone**, so a stuck output of the ECU does not reach the actuator.',pts:['Redundant switch','Connected in series','Checks the speed independently / cannot apply the brake alone'],hints:['Two switches in series: how many must be closed for a current to flow?'],ref:'L14 p.25–26'},
 {t:'write',pt:10,q:'Write the software of the redundant switch. It gets the speed from **two** sources. Return true only if a brake request exists, **both** speeds are below 20 km/h and the two values differ by **not more than 5** km/h.',starter:`bool epb_release_ok(bool request, int v1, int v2) {

}`,checks:[['Checks the request',/[!(]request|request[&)=]/],['v1 < 20',/v1<20|v1>=20|v1>19/],['v2 < 20',/v2<20|v2>=20|v2>19/],['Absolute difference',/abs\(v[12]-v[12]\)|v1-v2.*v2-v1|v1>v2/],['Threshold 5',/<=5|>5|<6|>=6/],['The conditions are combined with AND / by rejecting',/&&|returnfalse/],['Returns a result',/return/]],sol:`bool epb_release_ok(bool request, int v1, int v2) {
  if (!request) return false;
  if (v1 >= 20 || v2 >= 20) return false;
  if (abs(v1 - v2) > 5) return false;   // implausible: safe side
  return true;
}`,hints:['It is easier to read if you write the rejecting conditions first.','When in doubt, take the safe side: the brake should not be applied.'],why:'The plausibility check is the same idea as comparing BPP1/BPP2.',ref:'L14 p.22, 26'}]},

{id:'wdt-freeze',l:[14,9],c:1,t:'The ECU freezes once a week',s:'A body control ECU freezes about once a week. After switching the ignition off and on it works again. The log shows that it stopped inside [[while (SPI_flag == 0) {}]].',tr:'The ECU freezes once a week and works again after switching the ignition off and on. A permanent solution and the code.',p:[
 {t:'open',pt:4,q:'What is the cause and which mechanism brings the ECU back automatically? Name two other causes this mechanism covers.',ans:'The hardware flag is never set, so the software **hangs in an endless loop**. A **watchdog timer** resets the MCU if it is not serviced in time. Other causes: clock problems, brown-out, memory corruption, segmentation fault. In addition the loop itself should get a **timeout**.',pts:['Endless loop / the flag is never set','The watchdog resets it','Two other causes'],hints:['What does automatically the same thing as switching the ignition off and on?'],ref:'L14 p.35–36'},
 {t:'fill',pt:8,q:'Complete the program for the internal watchdog of the dSPIC33EV.',code:`int main(void) {
  if (RCONbits.⟦WDTO⟧ == 1) {              // last reset caused by the watchdog?
    Dem_ReportEvent(EVENT_WDT_RESET, true);
  }
  RCONbits.WDTO = ⟦0⟧;                     // clear the sticky flag
  RCONbits.⟦SWDTEN⟧ = 1;                   // enable the watchdog in software

  while (1) {
    read_inputs();
    control_step();
    send_can();
    ⟦__builtin_clrwdt()¦ClrWdt()⟧;                 // feed the watchdog
  }
}`,hints:['WDT time-out flag, SW enable bit: L14 p.36.','Feed it at the end of the loop, when all the work is done.'],ref:'L14 p.36'},
 {t:'write',pt:8,q:'Replace the endless loop by a wait with a timeout. Return false if the flag is not set after **1000** checks.',starter:`bool spi_wait(void) {

}`,checks:[['There is a counter',/(u?int\d*(_t)?|unsigned)\w*=(0|1000)/],['Checks the flag',/SPI_flag/],['Limit of 1000',/1000|999/],['The counter changes',/\+\+|--|\+=1|-=1/],['false when the time is over',/returnfalse/],['true on success',/returntrue/]],sol:`bool spi_wait(void) {
  uint16_t n = 0;
  while (SPI_flag == 0) {
    if (++n >= 1000) {
      return false;            // report a fault instead of hanging
    }
  }
  return true;
}`,hints:['Keep the while loop, but put a counter inside it.'],why:'The watchdog is the last line of defense; limited waiting reports the error without needing a reset.',ref:'L14 p.35'}]},

{id:'led-cable',l:[14,7],c:1,t:'The invisible broken wire',s:'A rear brake light is driven by an LED driver ECU (microcontroller, LED driver IC with a current-sense pin CS and resistor R_SNS, CAN transceiver). The cable between the ECU and the LED breaks. The driver does not notice anything.',tr:'The cable of the brake light broke and nobody noticed. How is it detected and reported?',p:[
 {t:'fill',pt:4,q:'What happens electrically?',txt:'I_F = ⟦0⟧ A → V_RSNS = I_F × R_SNS = ⟦0⟧ V. The LED driver sets the FAULT pin to logic ⟦high¦HI¦1⟧.',hints:['Does current flow through a broken wire?'],ref:'L14 p.30'},
 {t:'label',pt:6,q:'Complete the information path from the broken cable to the driver.',w:640,h:170,mw:560,box:[[10,20,130,50,'LED Driver IC',1],[180,20,130,50,'Microcontroller',1],[350,20,130,50,'CAN Transceiver',1],[350,110,130,50,'Central ECU',1],[180,110,130,50,'Instrument cluster',1],[10,110,130,50,'Driver sees warning',0]],ar:[['M140 45H178'],['M310 45H348'],['M415 70V108','CAN bus',0,424,94,'start'],['M350 135H312'],['M180 135H142']],extra:['EEPROM'],hints:['What is the FAULT pin connected to?','The ECU talks to the outside over CAN; the Central ECU tells the driver on the instrument cluster.'],ref:'L14 p.29–30'},
 {t:'write',pt:10,q:'Write a FreeRTOS task that checks the FAULT pin every **50 ms**, but only while the light is on. If the fault is active in **3 consecutive** checks, call `Can_SendFault(LED_OPEN_LOAD)`.',starter:`void vLedDiagTask(void *pvParameters) {
  uint8_t cnt = 0;
  for (;;) {
    // use: brakeLightOn, FAULT_PIN

    
  }
}`,checks:[['Looks while the light is on',/brakeLightOn/],['Reads the FAULT pin',/FAULT_PIN/],['The counter goes up',/cnt\+\+|\+\+cnt|cnt\+=1/],['3 consecutive checks',/cnt[=>]=3|cnt>2|cnt==2|\+\+cnt>=3|cnt\)?>=3/],['The counter is reset if there is no fault',/(?<!uint8_t)cnt=0;/],['Reports over CAN',/Can_SendFault\(LED_OPEN_LOAD\)/],['Waits 50 ms',/vTaskDelay\(pdMS_TO_TICKS\(50\)\)/]],sol:`void vLedDiagTask(void *pvParameters) {
  uint8_t cnt = 0;
  for (;;) {
    if (brakeLightOn && FAULT_PIN == 1) {
      cnt++;
      if (cnt == 3) {
        Can_SendFault(LED_OPEN_LOAD);
      }
    } else {
      cnt = 0;
    }
    vTaskDelay(pdMS_TO_TICKS(50));
  }
}`,hints:['Two conditions with &&: the light is on AND there is a fault.','“Consecutive” → if there is no fault, the counter is zero.'],why:'When the light is off, the current is 0 anyway; looking at that moment gives a false alarm. Checking three times filters out short noise.',ref:'L14 p.29–30, L9 p.7'}]},

{id:'bist',l:[14,7],c:1,t:'Self-test at start-up',s:'Before an airbag ECU starts its application it must test itself.',tr:'The airbag ECU tests itself at start-up: which test finds what, CRC and code.',p:[
 {t:'match',pt:6,q:'Which test detects which fault?',p:[['Compare ADC result of the bandgap circuit with 1.25 V','ADC fault'],['Calculate the CRC of the program area','Corrupted flash content'],['Connect TX to RX internally','UART/CAN module fault'],['Calculate 3 × 7 + 5','CPU/ALU fault'],['Read the lock bit','PLL/clock fault']],hints:['In every test the expected value is known beforehand.'],ref:'L14 p.33–35'},
 {t:'fill',pt:5,q:'CRC of a small message: data **101100**, polynomial **101**.',txt:'Append ⟦2⟧ zeros. CRC = ⟦@CRC2@⟧. Stored message: ⟦101100@CRC2@⟧',hints:['The remainder is one bit shorter than the polynomial.'],ref:'L14 p.33'},
 {t:'fill',pt:9,q:'Complete the start-up code.',code:`#define APP_START    0x0000
#define APP_LENGTH   0x7FFE              // all program bytes except the CRC
#define CRC_ADDRESS  0x7FFE

int main(void) {
  bool ok = true;

  if (crc16(APP_START, ⟦APP_LENGTH⟧) ⟦!=⟧ flash_read16(⟦CRC_ADDRESS⟧)) ok = ⟦false¦0⟧;

  if (!OSCCONbits.LOCK) {                 // PLL not locked
    switch_to_internal_clock();           // go to a safe clock
    ok = false;
  }

  if (⟦ok¦ok==true⟧) {
    start_application();
  } else {
    airbag_disable();                     // safe state
    warning_lamp(⟦ON¦1¦true⟧);
  }
}`,hints:['The CRC field itself is not included in the calculation.','Safe state of the airbag: disabled + warning light.'],why:'An airbag that runs with corrupted software can fire without a reason; it is safer to have it disabled with the light on.',ref:'L14 p.21, 33–34'}]},

{id:'ftti-calc',l:[14,9],c:1,t:'Is 200 ms fast enough?',s:'A brake-by-wire ECU receives the pedal position through a queue. FTTI of the hazard “no braking” is **150 ms**. The receiver detects a missing sender with a timeout of **200 ms**. After detection the switch to the mechanical backup takes **30 ms**.',tr:'FTTI 150 ms, detection 200 ms, reaction 30 ms. Is it safe, and if not, what do you do?',p:[
 {t:'fill',pt:5,q:'Check the timing.',txt:'Total time to the safe state = ⟦230⟧ ms. Compared with the FTTI the design is ⟦unsafe¦not safe⟧ (safe / unsafe).\n\nMaximum allowed queue timeout = ⟦120⟧ ms',hints:['Detection + reaction ≤ FTTI'],ref:'L14 p.20'},
 {t:'open',pt:5,q:'Define FTTI in your own words and explain why “we detect every fault” is not a sufficient argument.',ans:'FTTI is the time from the **occurrence of a fault** until the system **must be in a safe state** to avoid injury. Detection alone is not enough: if detection plus reaction take longer than the FTTI, the **hazard happens before** the safe state is reached. Each hazard has its own FTTI.',pts:['From the moment of the fault to the safe state','The limit for preventing an injury','Late detection does not help'],hints:['L14 p.20, the airbag example.'],ref:'L14 p.20'},
 {t:'write',pt:10,q:'Write the receiver task: timeout **100 ms**. If a value arrives, copy it to `pedal` and set `mechBackup = false`. On a timeout set `mechBackup = true` and call `activate_mech_brake()`.',starter:`void vPedalReceiver(void *pvParameters) {
  uint16_t p;
  for (;;) {

  }
}`,checks:[['100 ms timeout',/xQueueReceive\(\w+,&p,pdMS_TO_TICKS\(100\)\)/],['Check of the return value',/[!=]=(pdPASS|pdTRUE)|(pdPASS|pdTRUE)[!=]=/],['Copies the value',/pedal=p;/],['mechBackup = false',/mechBackup=false/],['mechBackup = true on timeout',/mechBackup=true/],['Calls the mechanical brake',/activate_mech_brake\(\)/]],sol:`void vPedalReceiver(void *pvParameters) {
  uint16_t p;
  for (;;) {
    if (xQueueReceive(xPedalQueue, &p, pdMS_TO_TICKS(100)) == pdPASS) {
      pedal = p;
      mechBackup = false;
    } else {
      mechBackup = true;
      activate_mech_brake();
    }
  }
}`,hints:['if (xQueueReceive(xPedalQueue, …) == pdPASS) { } else { }'],why:'100 + 30 = 130 ms ≤ 150 ms.',ref:'L9 p.15, L14 p.20–21'}]},

{id:'diag-dtc',l:[14],c:1,t:'Fault that never appears in the workshop',s:'A customer reports that the engine warning lamp comes on only on the motorway. In the workshop everything looks normal. The ECU uses the AUTOSAR diagnostic stack.',tr:'The fault happens only on the highway. Which record helps, and how are the modules connected?',p:[
 {t:'open',pt:4,q:'Which stored data help the technician? Explain the difference between DTC, freeze frame and extended data.',ans:'The **DTC** tells **what** went wrong. The **freeze frame** is a snapshot of the conditions **at the moment** of the fault (vehicle speed, engine speed, temperature), so the technician sees that it happened at motorway speed. **Extended data** tell how often and when it occurred. They are stored in **NvM**, so they survive power-off.',pts:['DTC: what failed','Freeze frame: the conditions at that moment','Extended data: how many times / when','Stored in the NvM'],hints:['Which one answers the question “under which conditions did it happen”?'],ref:'L14 p.39–40'},
 {t:'label',pt:8,q:'Complete the diagnostic stack.',w:640,h:240,mw:540,box:[[10,20,150,54,'SWC Monitor',0],[10,150,150,54,'BSW Monitor',0],[240,85,140,54,'DEM',1],[470,20,150,54,'DCM',1],[470,150,150,54,'NvM',1],[240,180,140,46,'FIM',1]],ar:[['M160 47L238 98','event',0,212,66],['M160 177L238 128','event',0,190,140],['M380 100L468 54','DTC status',0,405,62],['M380 126L468 170','store',0,440,142],['M310 139V178','inhibit',0,336,164]],extra:['MCAL','VFB'],hints:['The “manager” that receives the events, the “communicator” that talks to the outside world, the “memory” that stores, the “inhibitor” that forbids.'],ref:'L14 p.37, 42'},
 {t:'fill',pt:8,q:'Complete the DCM handler for ReadDataByIdentifier.',code:`#define SID_READ_DID   0x⟦22⟧
#define NRC_OUT_OF_RANGE 0x31

void Dcm_HandleRequest(uint8_t sid, uint16_t did) {
  if (sid != SID_READ_DID) {
    Dcm_SendNegativeResponse(sid, 0x11);
    return;
  }
  ⟦switch⟧ (did) {
    case ⟦0xF190⟧:                             // VIN
      Dcm_SendPositive(did, ⟦NvM⟧_ReadVin());    // from non-volatile memory
      break;
    case 0xF187:                             // software version
      Dcm_SendPositive(did, Swc_GetSwVersion());
      ⟦break⟧;
    default:
      ⟦Dcm_SendNegativeResponse⟧(sid, NRC_OUT_OF_RANGE);
  }
}`,hints:['The service number is on L14 p.43.','The DID of the VIN is in the table on L14 p.44, and so is the module that stores it.','The answer to an unknown DID: NRC.'],ref:'L14 p.43–44'}]},

{id:'malloc-can',l:[14,7,9],c:1,t:'Crash after three hours',s:'An ECU works perfectly on the test bench, but after about three hours of driving it stops receiving CAN messages. The receive callback is:\n\n[[uint8_t *rx = malloc(8); if (rx != NULL) { memcpy(rx, frame, 8); process(rx); }]]',tr:'After three hours the ECU can no longer receive CAN messages. Make the code with malloc comply with MISRA.',p:[
 {t:'open',pt:6,q:'Explain why it fails only after hours, and give two more reasons why this code is not acceptable in automotive software.',ans:'The memory is never released with `free()`, so the **heap fills up** (memory leak); after some hours `malloc` returns **NULL** and messages are silently ignored. Further reasons: allocation time is **not deterministic**, allocation **may fail**, **heap fragmentation** occurs, and it violates **MISRA** (memory must be allocated before run-time).',pts:['No free / the heap fills up','malloc returns NULL, the message is silently skipped','Not deterministic','Fragmentation or MISRA'],hints:['How many bytes are allocated, how many are given back?','When does malloc work: at compile time or at run time?'],ref:'L14 p.16'},
 {t:'write',pt:9,q:'Rewrite the callback with a **static** 8-byte buffer. After copying, send the buffer to a task through `xCanQueue` **without waiting** and set `canOverflow = true` if the queue is full.',starter:`// buffer

void Can_RxCallback(const uint8_t *frame) {

}`,checks:[['static array of 8 bytes',/staticuint8_t\w+\[(8|\w+)\];/],['No malloc',c=>!/malloc/.test(c)&&/static/.test(c)],['Copies the data',/memcpy\(\w+,frame,(8|sizeof\(?\w+\)?)\)|\w+\[i\]=frame\[i\]/],['Sends to the queue without waiting',/xQueueSend(FromISR)?\(xCanQueue,&?\w+(\[0\])?,(0|NULL|pdMS_TO_TICKS\(0\))\)/],['Checks the result',/[!=]=(pdPASS|pdTRUE|errQUEUE_FULL)/],['Overflow flag',/canOverflow=true/]],sol:`static uint8_t canRxBuffer[8];

void Can_RxCallback(const uint8_t *frame) {
  memcpy(canRxBuffer, frame, 8);
  if (xQueueSend(xCanQueue, canRxBuffer, 0) != pdPASS) {
    canOverflow = true;
  }
}`,hints:['The static array is defined outside the function.','The third argument is the waiting time: 0 ticks.'],why:'One static buffer is enough, because the queue copies the data. In a real ISR you use [[xQueueSendFromISR]] (not covered in the lecture).',ref:'L14 p.16, L9 p.15'},
 {t:'fill',pt:5,q:'Create the queue: 10 elements, each element is 8 bytes. Handle the failure.',code:`QueueHandle_t xCanQueue;

xCanQueue = ⟦xQueueCreate⟧(⟦10⟧, ⟦8¦8*sizeof(uint8_t)¦sizeof(uint8_t)*8¦sizeof(canRxBuffer)¦sizeof(uint8_t[8])⟧);
if (xCanQueue ⟦==⟧ ⟦NULL⟧) {
  enter_safe_state();
}`,hints:['The first argument is the number of elements, the second is the size of one element in bytes.'],ref:'L9 p.13, 16'}]},

{id:'cooling-ecu',l:[8,9,10,14],c:1,t:'Design a cooling-fan ECU',s:'A cooling-fan ECU reads the coolant temperature, controls a fan with PWM and reports faults. Everything from the course comes together.',tr:'Cooling fan ECU: all topics together. Diagram, tasks, control and safety.',p:[
 {t:'label',pt:5,q:'Place the software parts.',w:640,h:230,mw:540,box:[[10,14,190,46,'Fan control SWC',1],[225,14,190,46,'Temperature SWC',0],[440,14,190,46,'Monitor SWC',0],[10,82,620,34,'RTE',1],[10,136,300,40,'I/O Hardware Abstraction',1],[330,136,300,40,'DEM + DCM',1],[10,186,620,36,'ADC / PWM / CAN driver (MCAL)',1]],hints:['The hardware drivers are at the bottom; diagnostics is in the services layer.'],ref:'L8 p.15, L14 p.41'},
 {t:'fill',pt:9,q:'Complete the control task (runs every 100 ms, PI controller, safe state on sensor fault).',code:`void vFanTask(void *pvParameters) {
  ⟦static float¦float⟧ integral = 0.0f;
  for (;;) {
    float temp = Rte_Read_CoolantTemp();
    float duty;

    if (temp < -40.0f ⟦||⟧ temp > 150.0f) {      // implausible value
      duty = ⟦1.0f¦1.0¦1⟧;                           // safe state: fan at 100 %
      Dem_ReportEvent(EVENT_COOLANT_SENSOR, ⟦true¦1⟧);
    } else {
      float e = temp - ⟦TARGET_TEMP⟧;               // hotter -> more fan
      integral ⟦+=⟧ e * 0.1f;                        // dt = 100 ms
      duty = KP * e + KI * ⟦integral⟧;
      duty = limit(duty, 0.0f, 1.0f);
    }
    Rte_Write_FanDuty(⟦duty⟧);
    vTaskDelay(⟦pdMS_TO_TICKS(100)⟧);
  }
}`,hints:['Out of range: below the lower limit OR above the upper limit.','This time the “error” is reversed: if the temperature is above the target, the fan must speed up.','A local variable defined outside for(;;) lives as long as the task; static is also fine.'],ref:'L9, L10 s.8, L14 s.21'},
 {t:'open',pt:6,q:'Why is “fan at 100 %” a good safe state here, and why is “fan off” not? Name the hazard and the residual risk.',ans:'The hazard is an **overheated engine** (fire, breakdown). If the temperature is unknown, full cooling keeps the engine safe; the only disadvantage is noise and energy consumption. “Fan off” could lead to overheating **without any warning**. **Residual risk:** the fan motor or its cable can also fail, so current sensing is needed.',pts:['Hazard: overheating','A fan at 100% protects the engine, the only harm is noise/energy','A fan that is off leads to overheating','An example of residual risk'],hints:['If you do not know the temperature, which mistake is cheaper?'],ref:'L14 p.19–21'}]},

{id:'spi-uart-pick',l:[7],c:1,t:'Choose and debug the interface',s:'An ECU contains a fast external flash, four slow temperature sensors and a GPS module. It is connected to the vehicle network.',tr:'Which part with which interface? Meaningless characters on the UART and 0xFF on the SPI.',p:[
 {t:'match',pt:4,q:'Choose the interface.',p:[['Fast external flash','SPI'],['Four slow temperature sensors, two free pins','I2C'],['GPS module','UART'],['Vehicle network','CAN']],hints:['Speed, number of devices, distance.'],ref:'L7'},
 {t:'open',pt:5,q:'The GPS sends 9600 baud, the ECU is configured to 11000 baud and reads nonsense. Explain the cause using the word “sampling”.',ans:'UART has **no clock line**. The receiver synchronizes on the falling edge of the **start bit** and then **samples** each bit with its own baud clock. The difference is about 15 %, more than the allowed **10 %**. The sampling point drifts from bit to bit until a **wrong bit** is read. Both sides need the same baud rate.',pts:['There is no clock line','After the start bit it samples with its own clock','The shift accumulates, a wrong bit is read','10% limit / same baud rate'],hints:['(11000 − 9600) / 9600 = ?'],ref:'L7 p.23–24'},
 {t:'bug',pt:5,q:'The flash driver always returns 0xFF. Find the wrong line.',code:`uint8_t flash_read(uint16_t addr) {
  uint8_t v;
  CS_FLASH = 0;
  spi_transfer(0x03);
  spi_transfer(addr >> 8);
  spi_transfer(addr & 0xFF);
  CS_FLASH = 1;
  v = spi_transfer(0x00);
  return v;
}`,bad:{7:'CS is set to 1 **before** the data is read. When the slave is released, MISO becomes high impedance and 0xFF is read. This line must come after spi_transfer(0x00).'},hints:['When does CS go high in the EEPROM timing diagram?'],ref:'L7 p.20'},
 {t:'fill',pt:6,q:'Read all four I2C sensors (addresses 0x48 to 0x4B) and skip a sensor that does not answer.',code:`#define N_SENSOR ⟦4⟧
float temps[N_SENSOR];

void read_all(void) {
  for (uint8_t i = 0; i ⟦<⟧ N_SENSOR; i++) {
    uint8_t addr = 0x48 ⟦+¦|⟧ i;
    i2c_start();
    if (i2c_write((addr << 1) | ⟦1⟧) == 0) {      // address + read, ACK?
      temps[i] = (int8_t)i2c_read(⟦0⟧);           // last byte -> NACK
    } else {
      sensorError |= (1u << ⟦i⟧);                 // remember which sensor
    }
    i2c_stop();
  }
}`,hints:['The read bit is 1.','i2c_read(0): NACK, because only one byte is read.','Reserve one bit for each sensor.'],ref:'L7 p.12–16'}]},

{id:'short-1',l:[7,8,9,14],c:0,t:'Short questions 1',s:'Answer briefly.',tr:'Short questions that can come directly from the lecture notes.',p:[
 {t:'mcq',pt:4,q:'Which statement about dominant and recessive bits is correct?',o:['Dominant = logic 0, CANH ≈ 3.5 V, CANL ≈ 1.5 V','Dominant = logic 1, both lines 2.5 V','Recessive = logic 0, CANH ≈ 5 V','Recessive wins over dominant'],a:0,ref:'L7 p.40'},
 {t:'open',pt:4,q:'What is the difference between the CAN controller and the CAN transceiver?',ans:'The **controller** belongs to the **data link layer**: it creates and parses CAN frames, calculates the CRC and works with logic TX/RX signals. The **transceiver** belongs to the **physical layer**: it drives and reads the differential voltages on CANH/CANL.',pts:['Controller: data link, frame','Transceiver: physical, voltage'],hints:['OSI layers 2 and 1.'],ref:'L7 p.35'},
 {t:'open',pt:4,q:'What is the Virtual Function Bus and when is it used?',ans:'The VFB is an abstract bus that connects all **SWCs independently of the hardware**. It is used in the **design and virtual test phase**, before the SWCs are distributed to ECUs. On the real ECU the RTE and BSW take over its role.',pts:['Connects the SWCs independently of the hardware','Design/test phase','RTE + BSW in reality'],hints:['When there is no ECU yet.'],ref:'L8 p.11'},
 {t:'open',pt:4,q:'Compare mutex and semaphore in two sentences.',ans:'A **mutex** protects a shared resource so that only one task can access it; it usually supports **ownership and priority inheritance**. A **semaphore** is used for **signalling** between tasks or for **counting** a limited number of resources.',pts:['Mutex: mutual exclusion, ownership','Semaphore: signal / counting'],ref:'L9 p.12'},
 {t:'order',pt:4,q:'Order the requirement levels from top to bottom.',s:['Hazard Analysis and Risk Assessment','Safety Goal','Functional Safety Requirement','Technical Safety Requirement','Hardware / Software Safety Requirement'],ref:'L14 p.22'}]},

{id:'short-2',l:[7,10,12,14],c:0,t:'Short questions 2',s:'Answer briefly.',tr:'Short questions that can come directly from the lecture notes.',p:[
 {t:'fill',pt:4,q:'Functional safety vocabulary.',txt:'A microcontroller memory is the ⟦hazard⟧. A bit flip due to EMI is the ⟦risk⟧. ECC is the ⟦mitigation⟧. Multi-bit errors are the ⟦residual risk⟧.',hints:['Source, probability × severity, measure, what remains.'],ref:'L14 p.3, 6'},
 {t:'open',pt:4,q:'What are the benefits of CAN FD compared with classical CAN? Which part of the frame is still slow, and why?',ans:'Higher bit rate in the data phase (**2–5 Mbit/s** instead of 500 kbit/s) and larger payload (**64** instead of 8 bytes): faster programming, more signals per frame. The **arbitration phase** stays at 500 kbit/s because all nodes must see each other’s bits.',pts:['Speed','64-byte payload','Arbitration stays slow'],ref:'L7 p.46'},
 {t:'open',pt:4,q:'Why is a voltage divider needed between the 12 V output and the ADC, and what must the software do?',ans:'An ADC input can withstand only **5 V (or 3.3 V)**. The divider scales the voltage down. The software must **consider the divide ratio** to calculate the real output voltage.',pts:['ADC limit of 5 V / 3.3 V','The software compensates the ratio'],ref:'L12 p.10'},
 {t:'mcq',pt:4,q:'Two CPU cores run the same code in lock-step. Which fault is **not** detected?',o:['A wrong formula in the software','A bit flip in a register of one core','A defective ALU in one core','A transient disturbance in the shadow core'],a:0,why:'Both cores run the same wrong formula, so the results are equal.',ref:'L14 p.24'},
 {t:'mcq',pt:4,q:'Increasing Ki in the torque example…',o:['removes the steady-state error but increases the overshoot','removes the overshoot','has the same effect as increasing the damping','makes the sensor more accurate'],a:0,ref:'L10 p.17–21'}]},

{id:'short-3',l:[7,8,11,14],c:0,t:'Short questions 3',s:'Answer briefly.',tr:'Short questions that can come directly from the lecture notes.',p:[
 {t:'open',pt:4,q:'A parked car loses its battery charge because one door switch wakes up all ECUs. What is the reason and the solution?',ans:'In a **conventional CAN network** every node wakes up as soon as one node transmits. **Partial networking**: special transceivers decode a predefined **wake-up frame** and power up only the required ECUs; the others stay in ultra low power mode.',pts:['In conventional CAN everybody wakes up','Partial networking transceiver','Wake-up frame'],ref:'L7 p.38–39'},
 {t:'match',pt:4,q:'Match the diagnostic protocol.',p:[['Flashing new software and security access','UDS'],['Emission-related DTCs and basic live data','OBD-II'],['Identifier of a data item in the ECU','DID'],['Identifier of a fault','DTC']],ref:'L14 p.38–43'},
 {t:'open',pt:4,q:'Give three reasons why model-based development supports ISO 26262.',ans:'Built-in **traceability**, **early verification** by simulation (MIL/SIL/HIL) before hardware exists, **automatic code generation** that reduces manual coding errors, formal checks (range, overflow, dead logic), repeatable automated tests.',pts:['I wrote three reasons: traceability, early verification, automatic code, formal checks, automatic tests'],ref:'L11 p.2'},
 {t:'mcq',pt:4,q:'Why is a buck converter used for the 1.3 V core supply?',o:['The core draws the highest current, so high efficiency is important','The core needs an AC voltage','The SBC cannot deliver 5 V','The buck converter is also the watchdog'],a:0,ref:'L11 p.16'},
 {t:'mcq',pt:4,q:'The rear-view camera ECU has a fault. Which reaction is the correct safe state?',o:['Black screen','Show the last good image','Repeat the last second of video','Show the image without any warning'],a:0,why:'A frozen image misleads the driver.',ref:'L14 p.21'}]}
]);
(function(){const a=EE.crcRem('11010110','1011'),b=EE.crcRem('101100','101');EE.exam.forEach(x=>x.p.forEach(p=>{if(p.txt)p.txt=p.txt.replace(/@CRC@/g,a).replace(/@CRC2@/g,b)}));
 const bt=s=>s&&s.replace(/`([^`\n]+)`/g,'[[$1]]');EE.exam.forEach(x=>{x.s=bt(x.s);x.p.forEach(p=>{p.q=bt(p.q);if(p.o)p.o=p.o.map(bt);if(p.ans)p.ans=bt(p.ans);if(p.p)p.p=p.p.map(r=>r.map(bt))})})})();
