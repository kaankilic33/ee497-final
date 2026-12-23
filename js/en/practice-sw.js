/* otomatik uretildi: tools/build.py */
/* Ders 7, 8, 9 antrenmanı */
(function(){const X=(id,e)=>({...EE.old[id],...e});
EE.practice(7,{k:[
['How many lines does I2C use?',['1','2','3','4'],1,'SDA (data) and SCL (clock).','L7 p.6'],
['UART has a shared clock line.',false,'It does not. The two sides agree on the same **baud rate**.','L7 p.23'],
['Which one is the dominant bit in CAN?',['0','1','Both','The faster one'],0,'0 is dominant: if there is a single 0 on the line, the line shows 0.','L7 p.40'],
['What is at the two ends of a CAN line?',['120 Ω resistor','4.7 kΩ pull-up','20 pF capacitor','Diode'],0,'It prevents reflection. The two in parallel measure 60 Ω.','L7 p.29'],
['How is a slave selected in SPI?',['By sending an address','By setting the CS line to 0','With an ID','With the baud rate'],1,'Every slave has its own chip select.','L7 p.18'],
['How many bytes of data can one Classical CAN frame carry at most?',['4','8','16','64'],1,'64 bytes is CAN FD.','L7 p.46'],
['CRC corrects the error.',false,'It only **detects** it. The one that corrects is ECC.','L7 p.48'],
['What is DMA for?',['It moves data without keeping the CPU busy','It increases the memory size','It increases the CAN speed','It corrects errors'],0,'Meanwhile the CPU runs the control loop.','L7 p.59'],
'7.harita.5'
],o:[
'7.i2c.10',
'7.i2c.13',
'7.i2c.14',
'7.spi.6',
'7.uart.5',
['UART 9600 baud, 8N1. How many ms does it take to send one byte?',['0.83','1.04','9.6','0.104'],1,'10 bits / 9600 = 1.04 ms. Do not forget start and stop.','L7 p.23–25'],
'7.can.14',
['The IDs 0x120, 0x0F0, 0x300 start at the same time. Who wins?',['0x120','0x0F0','0x300','The first one connected'],1,'The smallest ID.','L7 p.43'],
'7.hat.10',
['DBC: [[SG_ Speed : 8|16@1+ (0.01,0)]]. In which bytes is Speed?',['0 and 1','1 and 2','8 and 9','2 and 3'],1,'It starts at bit 8: 8 / 8 = byte 1. 16 bits = 2 bytes.','L7 p.53'],
['Why are CAN-H and CAN-L twisted around each other (twisted pair)?',['Noise is added equally to both, the difference does not change','To make it faster','To increase the current','So that the colors are not mixed up'],0,'The receiver looks only at the **difference**.','L7 p.34; L2 p.14–15'],
'7.dma.6',
X('7.crc.4')
],z:[
'7.hat.7','7.hat.11','7.dbc.6',
X('7.spi.5',{bw:['CS is **active low**: when you set it to 0, that chip starts to listen.','The code that tells the EEPROM “I will read” (Read Instruction).','The address is 16 bits, but only 8 bits go at a time. Bring the upper half down.','Keep the lower half, clear the upper one.','Release it when you are done. If you do it too early, the data does not come.','The byte that came in while you were sending the dummy was our answer.']}),
X('7.crc.6',{bw:['CRC-4: as many zeros as the degree of the polynomial are added, so 4 zeros.','We look at the next highest bit.','In CRC division, subtraction is XOR.','If your own calculation is the same as the one received, the frame is fine.']}),
X('7.dma.5',{bw:['The ISR will change it, main will read it.','The “finished” flag.','Source: the ADC puts its result here.','Destination: the array in RAM. The name of the array is already its address.','Clear the flag before the new round starts; otherwise you see the old “finished”.','Process the array that has been filled.']}),
X('7.dbc.7',{walk:[['What does the DBC say?','On the line there are only 8 bytes, with no meaning. The DBC says “the temperature is in byte 0, the speed is in bytes 1 and 2, with a resolution of one tenth”.'],['Why [[*temp]]?','The function must give two results, but return gives back only one. That is why **addresses** are passed; we will write to those addresses.'],['Temperature','It is signed, so first convert it to [[int8_t]]. If you do not, −10 °C shows up as 246.','*temp = (float)(int8_t)d[0];'],['Join the speed','Little-endian: d[1] is the small part, d[2] is the big part. Push the big one 8 bits to the left and put the small one next to it.','uint16_t raw = ((uint16_t)d[2] << 8) | d[1];'],['Factor','Raw 905, in reality 90.5 km/h.','*speed = raw * 0.1f;']]}),
{t:'write',q:'Decode the two-byte temperature that comes over I2C: the high byte comes first, the unit is 0.01 °C, signed. If the slave does not answer, return −1000. [[i2c_write()]] returns 0 on ACK, [[i2c_read(1)]] reads with ACK, [[i2c_read(0)]] reads with NACK.',starter:`float read_temp(uint8_t addr) {

}`,checks:[['Start',/i2c_start\(\)/],['Address + read bit',/addr<<1\)\|1|addr<<1\|1|addr\*2\+1/],['ACK check',/[!=]=0|if\(i2c_write/],['Error value',/return-1000/],['First byte with ACK',/i2c_read\(1\)/],['Last byte with NACK',/i2c_read\(0\)/],['Stop',/i2c_stop\(\)/],['Shifts the high byte',/<<8/],['Multiplies by 0.01',/0\.01f?|\/100/]],sol:`float read_temp(uint8_t addr) {
  i2c_start();
  if (i2c_write((addr << 1) | 1) != 0) {
    i2c_stop();
    return -1000.0f;
  }
  uint8_t hi = i2c_read(1);
  uint8_t lo = i2c_read(0);
  i2c_stop();
  int16_t raw = (int16_t)(((uint16_t)hi << 8) | lo);
  return raw * 0.01f;
}`,walk:[['Make the call','An I2C conversation always begins with start.','i2c_start();'],['Who are you calling?','The address is 7 bits. We shift it one place to the left and put the R/W bit into the empty place. Read = 1.','i2c_write((addr << 1) | 1)'],['Did they pick up?','ACK is 0. If it is not 0, nobody is there: **release** the line and return an error. If you forget stop, the line stays busy.','if (... != 0) {\n  i2c_stop();\n  return -1000.0f;\n}'],['Read two bytes','After the first one “go on” (ACK), after the last one “enough” (NACK).','uint8_t hi = i2c_read(1);\nuint8_t lo = i2c_read(0);\ni2c_stop();'],['Combine','The high byte came first. It is signed, so int16_t.','int16_t raw = (int16_t)(((uint16_t)hi << 8) | lo);'],['Convert to the unit','','return raw * 0.01f;']],ref:'L7 p.12–18'},
['8 MHz, BRG16 = 1, BRGH = 1, formula Fosc / (4·(n+1)). What is n for 9600 baud?',['51','207','103','12'],1,'8 000 000 / (4 · 9600) − 1 ≈ 207. The professor’s project says 51; that gives 9600 only when BRG16 = 0.','Project: UART']
]});
EE.practice(8,{k:[
['What is the main goal of AUTOSAR?',['Making the application independent of the hardware','Making the code shorter','Bringing a new language instead of C','Removing the operating system'],0,'The same application should also run on another processor.','L8 p.2–3'],
['Which one is the only gate between ASW and BSW?',['MCAL','RTE','VFB','DCM'],1,'Runtime Environment.','L8 p.8'],
['Which layer touches the registers?',['ASW','RTE','MCAL','Services'],2,'Microcontroller Abstraction Layer.','L8 p.21'],
['The VFB is found inside a running ECU.',false,'The VFB is only a virtual line of the **design** phase. In reality the RTE and the BSW take its place.','L8 p.11'],
['What does Sender-Receiver carry?',['Data','Service request','Electricity','Code'],0,'Client-Server asks for a service: “turn on the LED”.','L8 p.28'],
'8.neden.4'
],o:[
{t:'match',q:'The restaurant comparison',p:[['ASW','Cook: focuses only on the food'],['RTE','Waiter: lets the two sides talk'],['MCAL','The gas and water pipes of the kitchen'],['VFB','The plan before the restaurant opens']],ref:'L8 p.6–15'},
'8.swc.8','8.katman.10','8.katman.11',
{t:'mcq',q:'An SWC was moved to another ECU. What changes in the code of the SWC?',o:['Nothing','CAN IDs','Register addresses','All Rte calls'],a:0,why:'Only the RTE/BSW configuration changes. That is the whole point.',ref:'L8 p.14'},
['“The ASW reads the ADC register directly, it works very fast.” What is the biggest drawback?',['When the processor changes, the application is rewritten','The code gets longer','The RTE breaks','CAN gets slower'],0,'Portability is lost.','L8 p.21'],
['In the professor’s 8_Autosar_Simple_Project, which thing is **against** real AUTOSAR?',['The SWC calling a Dio/Uart function directly','The LED Handler reading from the RTE','The SchM calling things in order','Having variables in the RTE'],0,'The comment in the code says it too: an SWC cannot access the MCAL directly.','Project: integrated']
],z:[
{t:'open',q:'**Story.** A wiper company switched from NXP to Infineon because of the chip crisis. The application code used the [[PORTB]] registers directly. There was a delay of six months. What would be different with AUTOSAR? Explain with the layer names.',ans:'The application (ASW) would never see the hardware; it would only ask “is the wiper switch on?” through the **RTE**. The **ECU Abstraction Layer** presents the signal independently of the hardware, and register access is only in the **MCAL**. When the chip changes, the MCAL of the new manufacturer is taken and configured again; the ASW stays exactly the same.',pts:['The ASW talks only to the RTE','The ECU-AL hides the hardware','Registers only in the MCAL','Only the MCAL changes, the ASW stays'],hints:['Which manufacturer’s name is PORTB?','Which layer changes, which ones stay?'],ref:'L8 p.2–3, 15, 21'},
{t:'open',q:'How many SWCs do you suggest for an ACC that reads the distance with a radar, decides and brakes? Write the data flow between them and the ports in two or three sentences.',ans:'Three SWCs: **Sensor SWC** (reads the distance, sender), **Control SWC** (receives the distance and decides; both receiver and sender), **Actuator SWC** (receives the brake request). Data goes with **sender-receiver**, services such as “apply the brake” go with **client-server**, both through the RTE. None of them knows in which ECU the others are.',pts:['Sensor / Control / Actuator split','Sender-receiver','Through the RTE','They do not know where the others are'],hints:['Measure, decide, apply.'],ref:'L8 p.6–14'},
{t:'order',q:'How does a temperature value go from the bottom to the top?',s:['Sensor voltage','MCAL: ADC count','ECU Abstraction: converted into a °C value','RTE: the value is offered at the port','Application SWC: decides'],ref:'L8 p.20–22'}
]});
EE.practice(9,{k:[
['What does a real-time system mean?',['A very fast system','A system that gives its result within the specified time','A system connected to the internet','A system with many cores'],1,'What matters is not the speed, it is the **deadline**.','L9 p.2'],
['Which state does a task that calls [[vTaskDelay()]] go into?',['Running','Blocked','Suspended','Deleted'],1,'When the time is over, it comes back by itself.','L9 p.7'],
['Who gives the mutex back?',['Any task','The task that took it','Scheduler','ISR'],1,'Ownership.','L9 p.9–12'],
['What runs if no task is ready?',['Idle task','main','Nothing, the CPU turns off','Watchdog'],0,'','L9 p.5'],
['In FreeRTOS, priority 3 runs before priority 1.',true,'Big number = high priority.','L9 p.4'],
{t:'order',q:'Safe access to a shared variable',s:['[[xSemaphoreTake(xMutex, …)]]','Change the variable','[[xSemaphoreGive(xMutex)]]','[[vTaskDelay(…)]]'],ref:'L9 p.9'},
'9.sem.4'
],o:[
'9.rtos.10',
['Two tasks do [[counter++]] at the same time; counter is 5. Why is the result sometimes 6?',['Both read 5, both wrote 6','Compiler error','int overflow','The tick is too fast'],0,'Lost update. Read-increment-write can be interrupted in the middle.','L9 p.8'],
X('9.mutex.4',{bw:['A mutex is from the semaphore family: the header file is semphr.h.','Its type is from the same family too.','Take the key before you touch it.','Wait until it comes.','The work is done, give the key.','Convert 500 ms to ticks.','0 = output.','Create the mutex and put the result into the handle.','Without this no task runs.']}),
X('9.sem.3',{bw:['The one that rings the bell does Give.','The one that waits for the bell does Take and sleeps.','Invert it.','A semaphore with two states (there/not there) is enough.']}),
X('9.suspend.4',{bw:['The type of the task’s identity card.','Stop it from outside.','Continue from where it stopped.','FreeRTOS will fill in the card, so give its **address**.','It must be higher than the motor so that it can step in.']}),
'9.mutex.13','9.queue.10',
['The queue is full and [[xQueueSend(q, &v, 0)]] is called. What happens?',['It returns an error immediately, the data is not added','It waits forever','The oldest data is deleted','The program crashes'],0,'The wait is 0 ticks. If you do not check the return value, you lose the data **silently**.','L9 p.15'],
['Right after a binary semaphore is created, what does the first Take do?',['It passes immediately','It waits, because it is born empty','It gives an error','It turns into a mutex'],1,'This is why there is a Give in main in the professor’s semaphore project.','Project: rtos'],
{t:'match',q:'Match the function to its job.',p:[['[[xTaskCreate]]','Registers the task'],['[[vTaskStartScheduler]]','Starts running the tasks'],['[[xQueueReceive]]','Waits until data arrives and copies it'],['[[vTaskSuspend]]','Stops it until Resume comes']],ref:'L9'}
],z:[
X('9.mutex.12',{bw:['First convert the typeless address into a TickType_t address, then read the value inside.','A delay specific to the task.','If it could not be created, you get NULL; check it.','The **address** of the fast task’s setting.','The slow one’s.']}),
X('9.queue.8',{bw:['A queue copies from an address.','If the queue is full, wait at most 10 ms.','If it was not successful…','…report the error.','The size is fixed.','The number of bytes of each item; the same as the type you send.','NULL if there is not enough memory.']}),
X('9.queue.7',{walk:[['What does the code do now?','It waits **forever** until data arrives. If the sender dies, the task keeps sleeping and [[receivedSpeed]] stays at the old value. The person driving sees 90 while the car is standing still.'],['1. Limit the wait','Write 200 ms instead of [[portMAX_DELAY]]. The sender sends every 100 ms; if it missed two, there is a problem.','xQueueReceive(xSpeedQueue, &speedData, pdMS_TO_TICKS(200))'],['2. Did it arrive?','The function returns for two reasons: data arrived **or** the time is over. The return value tells you which one.','if (xQueueReceive(...) == pdPASS) {\n  // data arrived\n} else {\n  // time is over\n}'],['3. Does it make sense?','Data that arrived is not always correct. Do not believe anything above 250 km/h.','if (speedData <= MAX_VALID_SPEED_KPH) {\n  receivedSpeed = speedData;\n}'],['4. What do we do in a bad case?','There are two bad cases: nonsense data and silence. Do the same in both: flag the error and fall back to a safe value.','queueError = true;\nreceivedSpeed = 0;'],['5. Put it together','Two nested ifs, two elses. The same two lines in each else.']]}),
{t:'write',q:'Two tasks write to the same UART. Protect the function [[uart_puts(const char *s)]] with a mutex: wait at most **50 ms**; if it cannot be taken, [[uartError = true]].',starter:`void safe_print(const char *s) {
  // xUartMutex is ready

}`,checks:[['Take with a 50 ms limit',/xSemaphoreTake\(xUartMutex,pdMS_TO_TICKS\(50\)\)/],['Check of the return value',/[!=]=(pdPASS|pdTRUE)|(pdPASS|pdTRUE)[!=]=/],['Prints',/uart_puts\(s\)/],['Give',/xSemaphoreGive\(xUartMutex\)/],['Give comes after writing',/uart_puts\(s\);xSemaphoreGive/],['Error flag',/uartError=true/]],sol:`void safe_print(const char *s) {
  if (xSemaphoreTake(xUartMutex, pdMS_TO_TICKS(50)) == pdTRUE) {
    uart_puts(s);
    xSemaphoreGive(xUartMutex);
  } else {
    uartError = true;
  }
}`,walk:[['The problem','Two people write on the same paper at the same time and the letters get mixed up. The paper should have a **key**.'],['Ask for the key','Wait at most 50 ms.','xSemaphoreTake(xUartMutex, pdMS_TO_TICKS(50))'],['Did you get it?','If the return value is pdTRUE, yes.','if (... == pdTRUE) {\n}'],['Write','Write the **whole** text. If you stop halfway, it gets mixed up again.','uart_puts(s);'],['Give the key back','Give it only if you **took** it. That is why it is inside the if.','xSemaphoreGive(xUartMutex);'],['If you could not get it','Do not pass silently, report it.','else {\n  uartError = true;\n}']],ref:'L9 p.9, 14'},
{t:'bug',q:'There are three errors in this code that uses a queue.',code:`QueueHandle_t q;
void vSend(void *p) {
  uint16_t v = 0;
  for (;;) {
    v++;
    xQueueSend(q, v, portMAX_DELAY);
  }
}
int main(void) {
  xTaskCreate(vSend, "S", 128, NULL, 1, NULL);
  vTaskStartScheduler();
  q = xQueueCreate(5, sizeof(uint16_t));
}`,bad:{6:'You pass the **address**, not the value: [[&v]]. An endless wait is not suitable for a vehicle either.',7:'(Before this line) [[vTaskDelay]] is missing; the task sends without ever resting.',12:'The queue is created **after** the scheduler starts. This line is never reached; q is always NULL.'},hints:['What does the queue want: the value or the address?','What is missing before the loop closes?','Does vTaskStartScheduler return?'],ref:'L9 p.13–16'}
]});
})();
