/* otomatik uretildi: tools/build.py */
/* İlk sürümdeki ders içi alıştırmalar: artık ders sonu antrenmanında kullanılıyor */

EE.old['7.harita.5']={t:'match',q:'Match each application with the most suitable interface.',p:[['The MCU has 2 free pins; 5 slow sensors must be read','I2C'],['Megabytes per second must be read from an external flash on the board','SPI'],['A GPS module will be connected to a single MCU','UART'],['The engine, brake and dashboard ECUs will talk inside the vehicle','CAN']],why:'Look at three things: number of devices, distance and speed.',ref:'L7 p.2–24'};
EE.old['7.i2c.10']={t:'fill',q:'On a 24FC256, A2=0, A1=1, A0=1 are wired. Find the address and the first byte seen on the line.',txt:'7-bit address (binary): ⟦1010011⟧, so in hex 0x⟦53⟧\n\nIf the master **will write**, the first byte is: 0x⟦A6⟧, if it **will read**, the first byte is: 0x⟦A7⟧',hints:['The top four bits are fixed, 1010, then come A2 A1 A0.','First byte = (address << 1) | R/W̄. Write is 0, read is 1.'],why:'1010 011 = 0x53. Shift left by one: 1010 0110 = 0xA6; for a read the last bit is 1: 0xA7.',ref:'L7 p.12–14'};
EE.old['7.i2c.13']={t:'order',q:'Put the steps in order: the master **writes one byte** to a slave.',s:['Start: SDA falls while SCL is high','The 7-bit client address is sent','R/W̄ = 0 is sent','The slave pulls SDA to 0 (ACK)','The master sends the data byte','The slave sends ACK again','Stop: SDA rises while SCL is high'],ref:'L7 p.10–18'};
EE.old['7.i2c.14']={t:'mcq',q:'A master reads 2 bytes from a temperature sensor. After the second byte, SDA is **1** on the 9th pulse. What happened?',o:['The master said with a NACK that it wants no more data; a normal end','The sensor failed and did not answer','The pull-up resistor broke off','The sensor sent a NACK to say “my data is finished”'],a:0,why:'In a read **the receiver is the master**, so the master sends the ACK/NACK. If the pull-up had broken off, SDA could not be 1.',ref:'L7 p.16'};
EE.old['7.spi.5']={t:'fill',q:'Complete the half-finished SPI EEPROM read function. [[spi_transfer(x)]] sends one byte and returns the byte that **arrives at the same time**.',code:`uint8_t eeprom_read(uint16_t addr) {
  uint8_t data;
  CS = ⟦0⟧;                         // select the slave
  spi_transfer(⟦0x03¦3¦0b00000011¦0b011⟧);              // Read Instruction
  spi_transfer((addr >> ⟦8⟧) & 0xFF);   // address MSB
  spi_transfer(addr & ⟦0xFF¦255¦0x00FF⟧);        // address LSB
  data = spi_transfer(0x00);        // dummy byte: to generate the clock
  CS = ⟦1⟧;                         // release
  return ⟦data⟧;
}`,hints:['CS is active low: 0 to select.','The Read Instruction bits: 0000 0011.','The address is 16 bits; the upper 8 bits go first, so shift right by 8.'],why:'Even to read data, the master must send a byte, because the clock is generated only while sending. This is the reason for the dummy byte.',ref:'L7 p.20'};
EE.old['7.spi.6']={t:'mcq',q:'Why can I2C not run as fast as SPI?',o:['Because the line is open-drain, rising to 1 depends on the RC time of the pull-up resistor','I2C has no clock line','I2C encrypts the data','In SPI the address is 32 bits'],a:0,why:'A push-pull output actively pushes the line up; in open-drain the resistor has to charge the capacitance.',ref:'L7 p.21'};
EE.old['7.uart.5']={t:'fill',q:'Fill in the blanks about the UART frame.',txt:'UART has no shared ⟦clock¦clk⟧ line. The receiver synchronizes at the ⟦start⟧ bit, on its ⟦falling¦fall⟧ edge, and samples the bits in their ⟦middle¦center¦centre⟧. The ⟦stop⟧ bit confirms that the frame has ended.',ref:'L7 p.23'};
EE.old['7.can.14']={t:'match',q:'Match each job with the component.',p:[['Calculates the CRC and builds the frame','CAN Controller'],['Converts logic 0 to 3.5 V / 1.5 V','CAN Transceiver'],['Absorbs the reflection at the end of the line','120 Ω termination'],['Connects different CAN networks to each other','Gateway']],ref:'L7 p.31–36'};
EE.old['7.hat.7']={t:'fill',q:'Device A: 0x647 and Device B: 0x6FF start at the same time. (11-bit ID)',txt:'0x647 = ⟦11001000111⟧\n\n0x6FF = ⟦11011111111⟧\n\nThe first difference is at bit number ⟦4¦4.¦4th¦four¦fourth⟧ (from the left); the winner is Device ⟦A⟧.',hints:['6 = 110 (3 bits, because the ID has 11 bits), 4 = 0100, 7 = 0111.','Compare from left to right: 1-1, 1-1, 0-0, ?'],ref:'L7 p.43'};
EE.old['7.hat.10']={t:'mcq',q:'Why is the speed of the arbitration phase not increased in CAN FD?',o:['Several nodes drive the line at the same time and must see each other within the same bit time','The CRC works only at low speed','The transceiver supports only 500 kbit/s','Because the DLC field is 4 bits'],a:0,why:'The arbitration bit time must be long enough for the signal to travel from one end of the line to the other and back. In the data phase there is only one sender left, so this condition goes away. This reason is not written on the slide, but this is where the logic comes from.',ref:'L7 p.46'};
EE.old['7.hat.11']={t:'bug',q:'A team assigned the CAN IDs like this. Find the lines that are wrong from a design point of view.',code:`#define ID_AIRBAG_CRASH     0x7F0  // crash notification
#define ID_ENGINE_RPM       0x120  // engine speed
#define ID_RADIO_VOLUME     0x010  // radio volume
#define ID_BRAKE_PRESSURE   0x050  // brake pressure
#define ID_SEAT_POSITION    0x600  // seat position`,bad:{1:'The crash message got one of the largest IDs: **the lowest priority**. When the line is busy, it goes last.',3:'The radio volume, with 0x010, goes even before the brake.'},hints:['A small ID means high priority.','Put the list in priority order: which message is in a place it does not deserve?'],ref:'L7 p.43–44'};
EE.old['7.crc.4']={t:'fill',q:'Data **1101**, polynomial **1011**. Calculate the CRC by hand.',txt:'The polynomial has 4 bits, so ⟦3¦three⟧ zeros are added to the data: ⟦1101000⟧\n\nRemainder (CRC): ⟦001⟧\n\nTransmitted frame: ⟦1101001⟧\n\nWhen the receiver divides by the same polynomial, the remainder must be ⟦0¦000⟧.',hints:['1101 XOR 1011 = 0110 → continue from the next 1.','Steps: 1101000 → 0110000 → 0011100 → 0001010 → 0000001.'],why:'You can type 1101 and 1011 into the model above and compare your steps.',ref:'L7 p.50–51'};
EE.old['7.crc.6']={t:'fill',q:'We turned the CRC-4 algorithm on the slide into C. The polynomial is x⁴+x+1 = 10011 = 0x13. Fill in the blanks.',code:`uint8_t crc4(uint8_t data) {
  uint16_t reg = (uint16_t)data << ⟦4⟧;     // add 4 zeros at the end
  for (int i = 11; i >= 4; i--) {
    if (reg & (1u << ⟦i⟧)) {               // is the leading bit 1?
      reg ⟦^=⟧ 0x13u << (i - 4);           // align the polynomial, XOR
    }
  }
  return reg & 0x0F;                      // remainder = CRC
}

bool frame_ok(uint8_t data, uint8_t rxCrc) {
  return crc4(data) ⟦==⟧ rxCrc;
}`,hints:['CRC-4 → 4 zeros.','The subtraction in the division is XOR.'],why:'crc4(0b10110011) = 0b0100; the same as the result on the slide.',ref:'L7 p.50'};
EE.old['7.dbc.6']={t:'fill',q:'[[ID=0x200, Data=[0xD0, 0x07, 0x01, …]]] arrived from CAN. DBC: [[BO_ 512 BrakeData]], [[BrakePressure : 0|16@1+ (0.05,0)]], [[BrakeSwitch : 16|1@1+ (1,0)]].',txt:'0x200 in decimal is ⟦512⟧, so the message is BrakeData.\n\nRaw pressure = 0x⟦07D0¦7D0⟧ = ⟦2000⟧\n\nPhysical pressure = ⟦100⟧ bar, BrakeSwitch = ⟦1⟧',hints:['Little endian: the first byte is the low byte.','0x07D0 = 7·256 + 208.','2000 × 0.05'],ref:'L7 p.55'};
EE.old['7.dbc.7']={t:'write',q:'Write the function that decodes the [[EngineData]] message. The temperature is in byte 0 (factor 1, signed), the speed is in bytes 1 and 2, little endian (factor 0.1).',starter:`void decode_engine(const uint8_t d[8], float *temp, float *speed) {
  // 1) write the temperature
  // 2) build the raw speed from two bytes
  // 3) apply the factor
}`,checks:[['It takes the value of [[*temp]] from the byte [[d[0]]]',/\*temp=.*d\[0\]/],['It shifts the high byte by 8 bits: [[d[2] << 8]]',/d\[2\]\)?<<8|d\[2\]\*256/],['It adds the low byte: [[| d[1]]]',/[|+]\(?(\(uint16_t\))?d\[1\]|d\[1\]\)?[|+]/],['It applies the factor 0.1',/\*0?\.1f?|0?\.1f?\*|\/10(\.0?f?)?/],['It writes the result to the address [[*speed]]',/\*speed=/]],sol:`void decode_engine(const uint8_t d[8], float *temp, float *speed) {
  *temp = (float)(int8_t)d[0];
  uint16_t raw = ((uint16_t)d[2] << 8) | d[1];
  *speed = raw * 0.1f;
}`,hints:['Use the star when you write through a pointer: *temp = …','Little endian: the small index is the low byte.','raw = (d[2] << 8) | d[1]; then multiply by 0.1.'],ref:'L7 p.53–54'};
EE.old['7.dma.5']={t:'fill',q:'Complete the ADC reading with DMA.',code:`#define BUFFER_SIZE 100
⟦volatile⟧ bool dma_done_flag = false;
uint16_t adc_buffer[BUFFER_SIZE];

void DMA_IRQHandler(void) {
  DMA_clear_transfer_complete_interrupt();
  dma_done_flag = ⟦true¦1⟧;
}

int main(void) {
  ADC_configure_for_batch(BUFFER_SIZE);
  DMA_configure(⟦ADC_DATA_REGISTER⟧,  // source
                ⟦adc_buffer¦&adc_buffer[0]⟧,         // destination
                BUFFER_SIZE);
  DMA_enable_transfer_complete_interrupt();
  while (1) {
    dma_done_flag = ⟦false¦0⟧;
    DMA_start();
    ADC_start_batch();
    while (dma_done_flag == false) {
      control_loop_step();          // the CPU does other work
    }
    process_samples(⟦adc_buffer¦&adc_buffer[0]⟧, BUFFER_SIZE);
  }
}`,hints:['Which keyword does a variable need if it changes inside an interrupt?','Peripheral → Memory: the source is the ADC’s data register [[ADC_DATA_REGISTER]], the destination is the array in RAM.'],ref:'L7 p.61'};
EE.old['7.dma.6']={t:'order',q:'What is the order of one round with DMA?',s:['The software sets the flag to false','DMA_start() prepares the DMA','ADC_start_batch() starts the sampling','While the DMA moves the samples to the buffer, the CPU runs control_loop_step()','The DMA raises the transfer-complete interrupt, the flag becomes true','The CPU processes the 100 samples in the buffer'],why:'The DMA is started **before** the ADC; otherwise the first samples can be missed.',ref:'L7 p.61'};
EE.old['8.neden.4']={t:'mcq',q:'A company rewrites the application code from scratch for every new MCU. What is the main cause?',o:['The application code accesses the MCU registers directly, there is no abstraction layer','The CAN speed is not enough','No RTOS is used','The code was written in Simulink instead of C'],a:0,ref:'L8 p.2–3'};
EE.old['8.swc.8']={t:'order',q:'Put the AUTOSAR development flow in order.',s:['The application is modeled as SWCs connected to each other','The SWCs are tested over the VFB without hardware','The SWCs are grouped and distributed to the ECUs','On the real ECUs the RTE and BSW take over the communication'],ref:'L8 p.11–13'};
EE.old['8.katman.10']={t:'match',q:'Match each line of code with its layer.',p:[['[[Adc_ReadGroup(ADC_GROUP_1, &raw);]]','MCAL'],['[[EcuAb_GetSensorValue(SENSOR_OIL_TEMP);]]','ECU Abstraction Layer'],['[[Rte_Read_ButtonState();]]','The SWC’s RTE call'],['[[SchM_Run();]]','Scheduler (BSW)']],hints:['The prefix of the function name is the best hint.'],ref:'L8 p.21, 28'};
EE.old['8.katman.11']={t:'label',q:'Complete the AUTOSAR structure.',w:560,h:290,box:[[10,10,540,46,'Application Software',1],[10,64,540,36,'RTE',1],[10,108,150,122,'Services Layer',1],[168,108,220,57,'ECU Abstraction Layer',1],[168,173,220,57,'MCAL',1],[396,108,154,122,'Complex Device Drivers',1],[10,238,540,40,'Microcontroller',0]],hints:['The driver layer closest to the hardware is the MCAL; ECU Abstraction sits above it.','Services goes all the way down on the left side; CDD goes directly from the RTE to the hardware.'],ref:'L8 p.15'};
EE.old['8.katman.12']={t:'write',q:'Write a function at ECU-AL level: it reads the coolant ADC value from the MCAL and returns °C. The ADC is 12 bit (0–4095), the reference is 5 V, the sensor gives 10 mV/°C (that is, 0.01 V/°C).',starter:`float EcuAb_GetCoolantTemp_C(void) {
  uint16_t rawValue;
  // MCAL calls

  // counts -> volts -> degrees

}`,checks:[['It starts the conversion through the MCAL: [[Adc_StartGroupConversion]]',/Adc_StartGroupConversion\(ADC_GROUP_\w+\)/],['It reads the result **by address**: [[&rawValue]]',/Adc_ReadGroup\(ADC_GROUP_\w+,&rawValue\)/],['It divides by 4095 and multiplies by 5 V',c=>/4095/.test(c)&&/5(\.0?f?)?/.test(c.replace('4095',''))],['It divides by 0.01 or multiplies by 100',/\/0?\.01f?|\*100(\.0?f?)?/],['It returns a value',/return/]],sol:`float EcuAb_GetCoolantTemp_C(void) {
  uint16_t rawValue;
  Adc_StartGroupConversion(ADC_GROUP_1);
  Adc_ReadGroup(ADC_GROUP_1, &rawValue);
  float volt = (rawValue * 5.0f) / 4095.0f;
  return volt / 0.01f;
}`,hints:['The two MCAL calls are in the code box just above.','volt = raw × 5 / 4095','Degrees = volt / 0.01'],ref:'L8 p.21'};
EE.old['8.ornek.9']={t:'fill',q:'The inside of the dispatcher in Example 2 is not on the slide. Let’s build the logic ourselves: the button runs every 10 ms, the UART every 100 ms.',code:`static uint32_t tick = 0;

void TaskScheduler_Tick(void) {
  DelayMs(1);
  tick⟦++¦+=1⟧;
}

void TaskScheduler_Dispatch(void) {
  if (tick ⟦%⟧ 10 == 0) {
    Runnable_Button_Read();
    Runnable_LED_Control();
  }
  if (tick % ⟦100⟧ == 0) {
    Runnable_UART_Logger();
  }
}`,hints:['The counter goes up by one on every tick.','The operator for the question “is it exactly divisible by 10?”'],ref:'L8 p.29'};
EE.old['8.ornek.10']={t:'write',q:'Write the SWC runnable that controls the LED. Read the button state from the RTE; if it is pressed, switch the LED on through the RTE, otherwise switch it off. Do not touch the MCAL directly.',starter:`void Runnable_LED_Control(void) {

}`,checks:[['It reads the state with [[Rte_Read_ButtonState()]]',/Rte_Read_ButtonState\(\)/],['It uses a condition',/if\(|\?/],['It calls [[Rte_Call_LedDriver_On()]]',/Rte_Call_LedDriver_On\(\)/],['It calls [[Rte_Call_LedDriver_Off()]]',/Rte_Call_LedDriver_Off\(\)/],['There is no Dio/LAT access inside the SWC',c=>!/Dio_|LAT|PORT/.test(c)&&/Rte_/.test(c)]],sol:`void Runnable_LED_Control(void) {
  if (Rte_Read_ButtonState()) {
    Rte_Call_LedDriver_On();
  } else {
    Rte_Call_LedDriver_Off();
  }
}`,hints:['Reading is Sender-Receiver, switching on is Client-Server.','if (Rte_Read_…()) { Rte_Call_…On(); } else { … }'],ref:'L8 p.28'};
EE.old['9.rtos.10']={t:'fill',q:'Tick calculation. With [[configTICK_RATE_HZ]] = 1000:',txt:'1 tick = ⟦1⟧ ms. pdMS_TO_TICKS(250) = ⟦250⟧ ticks.\n\nIf configTICK_RATE_HZ is set to 100, then 1 tick = ⟦10⟧ ms and pdMS_TO_TICKS(250) = ⟦25⟧ ticks.\n\nThis is why writing vTaskDelay(500) is dangerous: at 100 Hz it waits ⟦5000¦5 000⟧ ms.',hints:['tick time = 1 / frequency'],ref:'L9 p.7'};
EE.old['9.mutex.4']={t:'fill',q:'Complete the mutex example. (Similar in type to the one in the last exam.)',code:`#include "FreeRTOS.h"
#include "task.h"
#include "⟦semphr.h⟧"
#include <xc.h>

volatile int sharedCounter = 0;
⟦SemaphoreHandle_t⟧ xMutex;

void vTask1(void *pvParameters) {
  for (;;) {
    LATBbits.LATB0 ^= 1;                  // RB0 LED toggle
    ⟦xSemaphoreTake⟧(xMutex, ⟦portMAX_DELAY⟧);
    sharedCounter++;
    ⟦xSemaphoreGive⟧(xMutex);
    vTaskDelay(⟦pdMS_TO_TICKS⟧(500));
  }
}

int main(void) {
  TRISBbits.TRISB0 = ⟦0⟧;                 // output
  xMutex = ⟦xSemaphoreCreateMutex()⟧;
  xTaskCreate(vTask1, "Task1", 128, NULL, 1, NULL);
  ⟦vTaskStartScheduler()⟧;
  while (1);
}`,hints:['In FreeRTOS a mutex belongs to the semaphore family: the header file and the type are named that way.','Take it → use it → give it back: Take, the operation, Give.','If the scheduler does not start, no task runs.'],why:'If you forget Give, the other task waits forever. Keep the part between Take and Give **short**: the LED toggle and [[vTaskDelay]] stay outside.',ref:'L9 p.9'};
EE.old['9.mutex.12']={t:'fill',q:'Blink two LEDs at different speeds with a single task function.',code:`TickType_t fastDelay = pdMS_TO_TICKS(200);
TickType_t slowDelay = pdMS_TO_TICKS(1000);

void vBlink(void *pvParameters) {
  TickType_t d = ⟦*(TickType_t *)pvParameters¦*((TickType_t *)pvParameters)¦*(TickType_t*)pvParameters⟧;
  for (;;) {
    xSemaphoreTake(xMutex, portMAX_DELAY);
    sharedCounter++;
    xSemaphoreGive(xMutex);
    vTaskDelay(⟦d⟧);
  }
}

int main(void) {
  xMutex = xSemaphoreCreateMutex();
  if (xMutex != ⟦NULL⟧) {
    xTaskCreate(vBlink, "Fast", 128, ⟦&fastDelay⟧, 1, NULL);
    xTaskCreate(vBlink, "Slow", 128, ⟦&slowDelay⟧, 1, NULL);
    vTaskStartScheduler();
  }
  for (;;) { }
}`,hints:['First convert to the type, then read the value.','Pass the address of the value, not the value itself.'],ref:'L9 p.10'};
EE.old['9.mutex.13']={t:'bug',q:'After a while this code locks up, and sometimes the counter is wrong. Find the faulty lines.',code:`void vTask1(void *pvParameters) {
  for (;;) {
    xSemaphoreTake(xMutex, portMAX_DELAY);
    sharedCounter++;
    if (sharedCounter > 100) continue;
    xSemaphoreGive(xMutex);
    vTaskDelay(pdMS_TO_TICKS(500));
  }
}
void vTask2(void *pvParameters) {
  for (;;) {
    sharedCounter++;
    vTaskDelay(pdMS_TO_TICKS(1000));
  }
}`,bad:{5:'[[continue]] skips the Give. Because the mutex is not given back, Task1 locks itself at the next Take.',12:'Task2 accesses it without taking the mutex. A mutex protects only if **all** tasks use it.'},hints:['After the Take, does every path reach the Give?','Does everyone who touches the shared variable take the key?'],ref:'L9 p.8–9'};
EE.old['9.suspend.4']={t:'fill',q:'Complete the supervisor that stops the motor task on overheating.',code:`⟦TaskHandle_t⟧ motorHandle;

void vSupervisor(void *pvParameters) {
  for (;;) {
    if (readTemperature() > 150) {
      ⟦vTaskSuspend⟧(motorHandle);
    } else if (readTemperature() < 100) {
      ⟦vTaskResume⟧(motorHandle);
    }
    vTaskDelay(pdMS_TO_TICKS(50));
  }
}

int main(void) {
  xTaskCreate(vMotorTask, "Motor", 128, NULL, 1, ⟦&motorHandle⟧);
  xTaskCreate(vSupervisor, "Super", 128, NULL, ⟦2¦3¦4⟧, NULL);  // higher than Motor
  vTaskStartScheduler();
}`,hints:['xTaskCreate will fill in the handle, so pass its **address**.','The supervisor must be able to interrupt the motor task.'],ref:'L9 p.11'};
EE.old['9.sem.3']={t:'fill',q:'Task1 gives a signal every second, Task2 toggles the LED on every signal.',code:`SemaphoreHandle_t xSemaphore;

void vTask1(void *pvParameters) {
  for (;;) {
    ⟦xSemaphoreGive⟧(xSemaphore);          // signal
    vTaskDelay(pdMS_TO_TICKS(1000));
  }
}
void vTask2(void *pvParameters) {
  for (;;) {
    ⟦xSemaphoreTake⟧(xSemaphore, portMAX_DELAY);
    LATBbits.LATB0 ⟦^=⟧ 1;                 // toggle
  }
}
int main(void) {
  TRISBbits.TRISB0 = 0;
  xSemaphore = ⟦xSemaphoreCreateBinary()⟧;
  xTaskCreate(vTask1, "Task1", 128, NULL, 1, NULL);
  xTaskCreate(vTask2, "Task2", 128, NULL, 1, NULL);
  vTaskStartScheduler();
  while (1);
}`,hints:['Give = ring the bell, Take = wait for the bell.','There is no vTaskDelay in Task2; Take already puts it in Blocked.'],ref:'L9 p.12'};
EE.old['9.sem.4']={t:'match',q:'Match each problem with the right tool.',p:[['When two tasks write to the same UART, the letters get mixed up','Mutex'],['The processing task should wake up when a CAN message arrives','Binary semaphore'],['The measured speed **values** must be passed to another task in order','Queue'],['At most 3 tasks should use 3 identical DMA channels','Counting semaphore']],hints:['Protect, signal, carry data, count.'],ref:'L9 p.8–13'};
EE.old['9.queue.7']={t:'write',q:'Make the receiver in Example 1 safe: 200 ms timeout, 250 km/h limit, and on an error [[receivedSpeed = 0]] and [[queueError = true]].',starter:`void vSpeedReceiverTask(void *pvParameters) {
  uint16_t speedData;
  for (;;) {
    xQueueReceive(xSpeedQueue, &speedData, portMAX_DELAY);
    receivedSpeed = speedData;
  }
}`,checks:[['Limited waiting: [[pdMS_TO_TICKS(200)]]',/xQueueReceive\(xSpeedQueue,&speedData,pdMS_TO_TICKS\(200\)\)/],['It checks the return value ([[pdPASS]]/[[pdTRUE]])',/[!=]=(pdPASS|pdTRUE)|(pdPASS|pdTRUE)[!=]=/],['No [[portMAX_DELAY]] is left',c=>!/portMAX_DELAY/.test(c)&&/xQueueReceive/.test(c)],['It does a range check',/speedData(<=|>|<)(MAX_VALID_SPEED_KPH|25[01])/],['It writes the valid value',/receivedSpeed=speedData/],['Fallback: [[receivedSpeed = 0]]',/receivedSpeed=0/],['It sets the flag both for invalid data and for a timeout',c=>(c.match(/queueError=true/g)||[]).length>=2||(/if\([^{]*&&speedData/.test(c)&&/queueError=true/.test(c))]],sol:`void vSpeedReceiverTask(void *pvParameters) {
  uint16_t speedData;
  for (;;) {
    if (xQueueReceive(xSpeedQueue, &speedData, pdMS_TO_TICKS(200)) == pdPASS) {
      if (speedData <= MAX_VALID_SPEED_KPH) {
        receivedSpeed = speedData;
      } else {                    // invalid data
        queueError = true;
        receivedSpeed = 0;
      }
    } else {                      // timeout
      queueError = true;
      receivedSpeed = 0;
    }
  }
}`,hints:['Two nested ifs: first “did data arrive?”, then “does the data make sense?”','Compare the result of xQueueReceive with pdPASS.','The same two lines in both else branches: queueError = true; receivedSpeed = 0;'],ref:'L9 p.15'};
EE.old['9.queue.8']={t:'fill',q:'The sender side and creating the queue.',code:`#define SPEED_QUEUE_LENGTH 5

void vSpeedSenderTask(void *pvParameters) {
  uint16_t vehicleSpeed = 0;
  for (;;) {
    vehicleSpeed += 10;
    if (vehicleSpeed > 120) vehicleSpeed = 0;
    if (xQueueSend(xSpeedQueue, ⟦&vehicleSpeed⟧, pdMS_TO_TICKS(⟦10⟧)) ⟦!=⟧ pdPASS) {
      queueError = ⟦true¦1⟧;            // queue is full
    }
    vTaskDelay(pdMS_TO_TICKS(100));
  }
}

int main(void) {
  xSpeedQueue = xQueueCreate(⟦SPEED_QUEUE_LENGTH¦5⟧, ⟦sizeof(uint16_t)⟧);
  if (xSpeedQueue == ⟦NULL⟧) {
    queueError = true;                 // safe-state code goes here
  }
  xTaskCreate(vSpeedSenderTask, "SpeedSender", 128, NULL, 1, NULL);
  xTaskCreate(vSpeedReceiverTask, "SpeedReceiver", 128, NULL, 1, NULL);
  vTaskStartScheduler();
  queueError = true;                   // reached only if the scheduler cannot start
}`,hints:['A queue copies from an address.','Send should wait at most 10 ms.','The element size must match the type of the variable that is sent.'],ref:'L9 p.15–16'};
EE.old['9.queue.10']={t:'mcq',q:'When does the code **after** the line [[vTaskStartScheduler()]] run?',o:['Only if the scheduler cannot be started (for example, not enough memory)','Once on every tick','When all tasks are Blocked','Immediately, in parallel with the tasks'],a:0,why:'When the scheduler starts, control passes to the tasks and does not return to main. That is why error/safe-state code is written below it.',ref:'L9 p.16'};
EE.old['10.loop.4']={t:'fill',q:'Continue with the same potentiometer.',txt:'When the shaft is at 120°, the output is ⟦4¦4.0¦3.996¦4,0⟧ V.\n\nIf the ADC reads 2.5 V, the angle is ⟦75¦75.0¦75.08⟧ degrees.',hints:['V = 0.0333 × angle','angle = V / 0.0333 = V × 30'],ref:'L10 p.4'};
EE.old['10.pid.5']={t:'fill',q:'Turn the discrete PID into C.',code:`float pid_step(float setpoint, float measured) {
  ⟦static⟧ float integral = 0.0f;
  static float prevError = 0.0f;

  float error = ⟦setpoint - measured⟧;
  integral ⟦+=⟧ error * DT;
  float derivative = (error - ⟦prevError⟧) / DT;

  float u = KP * error + KI * ⟦integral⟧ + KD * ⟦derivative⟧;

  ⟦prevError⟧ = error;          // save it for the next step
  return u;
}`,hints:['Which keyword does a variable need if it must live between calls?','e = desired − measured.','The D term uses the previous error; update it at the end of the function.'],ref:'L10 p.8'};
EE.old['10.pid.6']={t:'match',q:'Match each symptom with its cause.',p:[['The output gets stuck at 43 instead of 45','Ki = 0 (no integral)'],['It goes far past the target and then comes back','Ki is too large'],['It keeps oscillating around the target','Kp is too large'],['The output shakes with the sensor noise','Kd is too large']],ref:'L10 p.7, 16–21'};
EE.old['10.ornek.4']={t:'fill',q:'Go one step further in the same system: T(2) = 35.95.',txt:'e(2) = ⟦9.05⟧\n\nP = ⟦4.525¦4.53⟧\n\nI = 0.1·(40 + 23 + e(2)) = ⟦7.205¦7.21⟧\n\nD = 0.05·(e(2) − 23) = ⟦-0.6975¦-0.698¦-0.70¦-0.7¦−0.6975⟧\n\nu(2) = ⟦11.0325¦11.03¦11.033⟧, T(3) = 35.95 + u(2) − 3 = ⟦43.9825¦43.98¦43.983⟧',hints:['The integral is the sum of **all** past errors.','D comes out negative: the error is getting smaller, so push less.'],ref:'L10 p.15'};
EE.old['10.ornek.9']={t:'write',q:'Write the C loop that simulates the example on the slide for 60 minutes. T(0)=5, target 45, disturbance 3. (It is enough to calculate I and D in every step.)',starter:`#define KP 0.5f
#define KI 0.1f
#define KD 0.05f

void simulate(void) {
  float T = 5.0f, sum = 0.0f, prev = 0.0f;
  for (int k = 0; k < 60; k++) {
    // error, sum, u, new torque

  }
}`,checks:[['Error: 45 − T',/=45(\.0?f?)?-T/],['It adds up the errors',/sum\+=|sum=sum\+/],['P term',/KP\*|\*KP/],['The I term uses the sum',/KI\*sum|sum\*KI/],['The D term uses the difference',/KD\*\(\w+-prev\)|\(\w+-prev\)\*KD/],['It updates the torque: T + u − 3',/T=T\+u-3|T\+=u-3|T=T-3(\.0f)?\+u/],['It saves the previous error',/prev=(?!0)/]],sol:`#define KP 0.5f
#define KI 0.1f
#define KD 0.05f

void simulate(void) {
  float T = 5.0f, sum = 0.0f, prev = 0.0f;
  for (int k = 0; k < 60; k++) {
    float e = 45.0f - T;
    sum += e;
    float u = KP * e + KI * sum + KD * (e - prev);
    T = T + u - 3.0f;
    prev = e;
  }
}`,hints:['Order: measure (e) → accumulate → u → apply → save.'],ref:'L10 p.13–15'};
EE.old['10.simulink.10']={t:'mcq',q:'Why does the torque drop at the same voltage as the motor gets faster?',o:['Back-EMF grows with speed, works against the source and reduces the current','The resistance R gets smaller with speed','The integral term goes to zero','The inertia J increases'],a:0,why:'V − K·ω − R·i: when ω grows, less voltage is left for the current, T ∝ i.',ref:'L10 p.29'};
EE.old['11.mbd.4']={t:'mcq',q:'Why does MBD make ISO 26262 compliance easier? (Select all that apply)',o:['It provides built-in traceability','Verification starts before the hardware exists','Automatic code generation reduces hand-coding errors','Testing is no longer needed'],a:[0,1,2],ref:'L11 p.2'};
EE.old['11.bldc.13']={t:'fill',q:'Complete the 6-step commutation function with the help of the table. The macros turn on the switches, [[allOff()]] turns all of them off.',code:`void commutate(uint8_t sector) {
  allOff();                       // first turn everything off
  switch (⟦sector⟧) {
    case 1: AH = 1; CL = 1; break;   // U -> W
    case 2: BH = 1; ⟦CL⟧ = 1; break;   // V -> W
    case 3: ⟦BH⟧ = 1; AL = 1; break;   // V -> U
    case 4: ⟦CH⟧ = 1; ⟦AL⟧ = 1; break;   // W -> U
    case 5: CH = 1; ⟦BL⟧ = 1; ⟦break⟧;   // W -> V
    case 6: ⟦AH⟧ = 1; ⟦BL⟧ = 1; break;   // U -> V
    default: break;               // invalid sector: all stay off
  }
}`,hints:['U=A, V=B, W=C. High on the phase where the current enters, Low on the phase where it leaves.','V → W: BH and CL.'],why:'The [[default]] branch is for safety: if the Hall sensor gives an invalid value (such as 0 or 7), no switch is turned on.',ref:'L11 p.9, 12'};
EE.old['11.bldc.14']={t:'mcq',q:'What happens if AH and AL in the same leg stay on at the same time?',o:['The battery is short-circuited through this leg (shoot-through)','The motor runs twice as fast','The BEMF goes to zero','The phase becomes floating'],a:0,why:'That is why dead time is left between complementary signals.',ref:'L11 p.12, 19'};
EE.old['11.pwm.5']={t:'order',q:'Put the path from the model to the pin in order.',s:['The Microchip/MPLAB Simulink blocks are installed','The Simulink model is drawn and simulated','Build generates the C code','The generated project is opened in MPLAB','The RB4 pin is observed in the Logic Analyzer'],ref:'L11 p.15, 20–24'};
EE.old['11.pwm.6']={t:'fill',q:'Buck/PWM calculations.',txt:'For V_in = 5 V, V_out = 1.3 V, duty ≈ ⟦26¦0.26¦26%⟧ %\n\nWith a PWM period of 100 µs and a duty of 26%, the high time is ⟦26⟧ µs\n\nBecause an MCU pin gives at most ⟦20⟧ mA, a ⟦gate driver¦gatedriver⟧ is placed in between first.',hints:['V_out ≈ D · V_in'],ref:'L11 p.16, 19'};
EE.old['12.v48.6']={t:'fill',q:'Quick calculation.',txt:'V_in = 48 V, V_out = 12 V → D = ⟦25¦0.25⟧ %\n\nThe battery dropped to 40 V, the output must still be 12 V → D = ⟦30¦0.3¦0.30⟧ %\n\nDuty is limited to 0.95, V_in = 48 V → highest output ≈ ⟦45.6⟧ V',hints:['D = V_out / V_in'],ref:'L12 p.7, 19'};
EE.old['12.kontrol.5']={t:'fill',q:'Complete the read function in the IoHwAb layer. (The real code from the slide.)',code:`float IoHwAb_Read_Vout_V(void) {
  uint16_t counts = Adc_MCAL_ReadCounts(⟦ADC_CH_VOUT⟧);
  float vadc = ((float)⟦counts⟧) * (ADC_VREF_V / ⟦ADC_MAX_COUNTS⟧);
  return vadc ⟦/⟧ DIV_RATIO;   // Vout = Vadc / (Rbot/(Rtop+Rbot))
}`,hints:['Channel name: starts with ADC_CH_, the measured value is Vout.','count → volt: count × Vref / largest count.','The divider made it smaller, you make it larger again. DIV_RATIO is less than 1.'],why:'The [[_V]] in the function name tells you the unit: the upper layers see **volts**, not counts.',ref:'L12 p.33'};
EE.old['12.kontrol.6']={t:'fill',q:'Example with numbers: 12-bit ADC (0–4095), V_ref = 5 V, R_top = 30 kΩ, R_bot = 10 kΩ, count read = 2457.',txt:'DIV_RATIO = ⟦0.25¦1/4⟧\n\nV_adc = ⟦3¦3.0¦3.00⟧ V, V_out = ⟦12¦12.0¦12.00⟧ V',hints:['10 / (30 + 10)','2457 × 5 / 4095'],ref:'L12 p.10, 33'};
EE.old['12.model.9']={t:'mcq',q:'What happens if [[ert_main.c]] is also added to the project?',o:['There are two definitions of [[main()]], the linker gives an error','The PWM frequency doubles','The code runs faster','Nothing, it is treated as a comment'],a:0,why:'ert_main.c contains Simulink’s example main. The slide says “we will write our own main.c”.',ref:'L12 p.22'};
EE.old['12.model.12']={t:'match',q:'Connect each piece of the generated code to its job.',p:[['[[12.0 - U.Vin]]','Error: reference − measured'],['[[* 0.5]]','Proportional gain Kp'],['[[DW.Delay_DSTATE += …]]','Integrator: sum of past errors'],['[[0.95]] and [[0.01]]','Duty limit (saturation)'],['[[Y.phase1]]','PWM1H duty cycle output']],ref:'L12 p.34–35'};
EE.old['12.zincir.5']={t:'fill',q:'Complete the interrupt: write the 5 RTE calls in the right order.',code:`void __attribute__((__interrupt__, auto_psv)) _T1Interrupt(void) {
  IFS0bits.T1IF = ⟦0⟧;                       // clear the flag
  float vout = ⟦RTE_IoHwAb_Read_Vout_V()⟧;     // 1 measure
  RTE_Write_Vin(⟦vout⟧);                     // 2 write to the ASW input
  ⟦RTE_Call_ASW_Step()⟧;                     // 3 run the PI
  float duty = ⟦RTE_Read_phase1()⟧;          // 4 read the result
  RTE_IoHwAb_SetBuckDuty(⟦duty⟧);            // 5 apply it to the PWM
}`,hints:['Measure → write → run → read → apply.','The names of the two calls that go to the hardware start with RTE_IoHwAb_.'],ref:'L12 p.30'};
EE.old['12.zincir.6']={t:'write',q:'Write the function [[IoHwAb_SetBuckDuty]]: limit the duty to the range [[DUTY_MIN]]–[[DUTY_MAX]], then apply it with [[Pwm_MCAL_SetDuty_01]].',starter:`void IoHwAb_SetBuckDuty(float duty01) {

}`,checks:[['Lower limit check',/duty01<=?DUTY_MIN|DUTY_MIN>=?duty01/],['Upper limit check',/duty01>=?DUTY_MAX|DUTY_MAX<=?duty01/],['It sets the value to the lower limit',/=DUTY_MIN|\?DUTY_MIN/],['It sets the value to the upper limit',/=DUTY_MAX|\?DUTY_MAX/],['It calls the MCAL function',/Pwm_MCAL_SetDuty_01\(\w+\)/]],sol:`void IoHwAb_SetBuckDuty(float duty01) {
  if (duty01 < DUTY_MIN) duty01 = DUTY_MIN;
  if (duty01 > DUTY_MAX) duty01 = DUTY_MAX;
  Pwm_MCAL_SetDuty_01(duty01);
}`,hints:['Two ifs, one call.'],why:'The ASW already limits it to 0.01–0.95; limiting it once more here protects the hardware even if there is an error in the ASW.',ref:'L12 p.33'};
EE.old['12.zincir.7']={t:'label',q:'Place the layers in the call chain.',w:640,h:250,mw:560,box:[[10,20,110,50,'main.c',0],[160,20,130,50,'SchM.c',1],[335,20,130,50,'RTE.c',1],[510,20,120,50,'IoHwAb.c',1],[335,130,130,50,'ASW_Buck_Wrapper.c',1,13],[160,130,130,50,'Simulink SWC',1],[510,110,120,46,'Adc_MCAL.c',1],[510,176,120,46,'Pwm_MCAL.c',1]],ar:[['M120 45H158'],['M290 45H333','5 calls',0,312,14],['M465 45H508'],['M400 70V128'],['M335 155H292'],['M545 70V108'],['M618 70V90H636V199H632']],hints:['The timer interrupt is in the SchM.','The RTE goes two ways: down to the ASW wrapper, and right to the hardware abstraction.'],ref:'L12 p.31'};
EE.old['12.test.2']={t:'mcq',q:'You applied 500 mV to AN0 (divider ¼). What should the duty of PWM1H be?',o:['Close to the upper limit (0.95), because the measured output is far below 12 V','Close to the lower limit (0.01)','Exactly 25%','The PWM must stop'],a:0,why:'Vout = 0.5 / 0.25 = 2 V. The error is +10 V, 0.5 × 10 = 5 → limited to 0.95.',ref:'L12 p.36'};
EE.old['14.kavram.6']={t:'match',q:'Sort the e-bike battery scenario into the concepts.',p:[['The lithium battery pack','Hazard'],['The probability of catching fire when overcharged, and the severity of the result','Risk'],['Temperature sensor + circuit that cuts off charging','Mitigation'],['A short circuit inside the cell that develops faster than the sensor','Residual risk']],ref:'L14 p.3–6'};
EE.old['14.iso.8']={t:'fill',q:'Determine the ASIL.',txt:'S3, E4, C3 → ASIL ⟦D⟧\n\nS3, E3, C2 → ASIL ⟦B⟧\n\nS2, E4, C3 → ASIL ⟦C⟧\n\nS1, E4, C1 → ⟦QM⟧\n\nS3, E1, C3 → ASIL ⟦A⟧',hints:['Look it up in the table or add up: 10→D, 9→C, 8→B, 7→A, anything less→QM.'],ref:'L14 p.12'};
EE.old['14.iso.9']={t:'write',q:'Turn the ASIL table into C with the addition rule: 10→‘D’, 9→‘C’, 8→‘B’, 7→‘A’, all others ‘Q’ (QM). If S0, directly ‘Q’.',starter:`char asil(uint8_t s, uint8_t e, uint8_t c) {

}`,checks:[['It handles the S0 case',/s==0|!s|s<1/],['It adds the three parameters',/s\+e\+c|s\+c\+e|e\+s\+c|e\+c\+s|c\+s\+e|c\+e\+s/],['10 → D',/(10|>9|>=10)[^;]*'D'/],['9 → C',/9[^;]*'C'/],['8 → B',/8[^;]*'B'/],['7 → A',/7[^;]*'A'/],['Q for the rest',/'Q'/]],sol:`char asil(uint8_t s, uint8_t e, uint8_t c) {
  if (s == 0) return 'Q';
  switch (s + e + c) {
    case 10: return 'D';
    case 9:  return 'C';
    case 8:  return 'B';
    case 7:  return 'A';
    default: return 'Q';
  }
}`,hints:['You can use switch (s + e + c).'],ref:'L14 p.12'};
EE.old['14.ariza.13']={t:'mcq',q:'In the “not recommended” code above, which other error is there besides timing?',o:['[[free()]] is not called: every message leaks 8 bytes and in the end the heap is full','There is no NULL check','[[uint8_t]] is an invalid type for CAN','The function does not return a value'],a:0,why:'At 1000 messages per second this means a leak of 8 kB/s.',ref:'L14 p.16'};
EE.old['14.ariza.14']={t:'order',q:'Put the chain of the overheating battery in the order it happens.',s:['Fault: one bit gets stuck in the temperature measurement','Error: the measured temperature differs from the real one, the overheating is not detected','Failure: the battery explodes'],ref:'L14 p.14–17'};
EE.old['14.tasarim.3']={t:'write',q:'Code that TSR. The function is called **every 1 ms**. BPP1 and BPP2 come in as percentages (0–100). If the difference stays greater than 10, call [[enter_safe_state()]] within 10 ms at the latest; if the difference returns to normal, reset the counter.',starter:`void check_pedal_1ms(int bpp1, int bpp2) {

}`,checks:[['The counter lives between calls ([[static]])',/static(u?int\d*(_t)?|unsigned(int)?|volatileint)\w*(=0)?;/],['It takes the absolute value of the difference',/abs\(bpp[12]-bpp[12]\)|<0\)|<-10/],['The threshold is 10',/>10|>=11|<=10|<-10/],['It increases the counter',/\+\+|\+=1/],['It checks the time (≤ 10 calls)',c=>/(>=?|==)(10|9|8|7|6|5)\)/.test(c.replace(/(abs\(bpp\d-bpp\d\)|\b(d|diff|fark|delta))>=?\d+\)/g,''))],['It calls [[enter_safe_state()]]',/enter_safe_state\(\)/],['It resets the counter if the difference is normal',c=>/=0;/.test(c.replace(/static[^;]*;/g,''))]],sol:`void check_pedal_1ms(int bpp1, int bpp2) {
  static uint8_t faultMs = 0;
  if (abs(bpp1 - bpp2) > 10) {
    faultMs++;
    if (faultMs >= 10) {
      enter_safe_state();
    }
  } else {
    faultMs = 0;
  }
}`,hints:['In a function called every 1 ms, time = number of calls.','A static counter; increase it if the difference is large, otherwise reset it.','For the absolute difference: abs(bpp1 - bpp2).'],why:'The counter (debounce) stops a single noisy sample from disabling the brake, but it does not exceed the 10 ms limit.',ref:'L14 p.22'};
EE.old['14.tasarim.8']={t:'order',q:'What happens in an EV inverter after a lock-step mismatch?',s:['The comparator finds a mismatch between the cores, a fault is raised','The torque command of the traction motor is cut','The IGBT/MOSFET drivers are turned off (inverter safe mode)','The high-voltage contactors are opened','The error is sent to the other ECUs over CAN and the warning lamp turns on'],why:'The slide describes the CAN notification as happening “at the same time”. Result: no torque, the HV path is disconnected, the system is isolated.',ref:'L14 p.27'};
EE.old['14.diag.5']={t:'fill',q:'In the circuit on the slide, Rs is on the +5 V side and the NTC is on the ground side; the ADC reads the middle point (V_o). When the temperature **rises**, the NTC resistance decreases.',txt:'V_o = 5 · R_NTC / (Rs + R_NTC). When the temperature rises, V_o ⟦decreases¦falls¦drops¦decrease¦goes down⟧.\n\nIf the NTC cable breaks, V_o is read as ⟦5¦5.0¦5V⟧ V, and the software may wrongly think it is “very ⟦cold⟧”.',hints:['Broken cable = infinite resistance: no current flows, no voltage drops across Rs.'],why:'That is why a range check (out-of-range) is a must: a value very close to 5 V must be treated as a **fault**, not as a temperature. In the exam look at the circuit first: if the NTC were at the top, the direction would be the opposite.',ref:'L14 p.19, 32'};
EE.old['14.diag.6']={t:'bug',q:'Temperature protection. The NTC is connected as in the question above. Find the lines that are wrong from a safety point of view.',code:`void vTempMonitor(void *pvParameters) {
  for (;;) {
    uint16_t adc = Adc_Read(NTC_CH);
    float temp = ntc_to_celsius(adc);
    if (adc > ADC_OPEN_CIRCUIT_LIMIT) {
      temp = 25.0f;
    }
    if (temp > 150.0f) {
      disable_pwm();
    }
    vTaskSuspend(NULL);
  }
}`,bad:{6:'The disconnected sensor is hidden as “25 °C”. Correct: report the error and go to the safe state (turn off the PWM).',11:'The task suspends itself with no end; the measurement is done once and then stops. It must be [[vTaskDelay(pdMS_TO_TICKS(10))]].'},hints:['When the sensor fails, does the system fall to the safe side?','Health monitoring must be “continuous”.'],ref:'L14 p.19, 31–32'};
EE.old['14.diag.13']={t:'fill',q:'Complete the startup self-test.',code:`bool startup_bist(void) {
  volatile int a = 3, b = 7, c = 5;
  if (a * b + c != ⟦26⟧) return false;              // ALU

  uint16_t crc = crc_flash(APP_START, APP_LENGTH);
  if (crc ⟦!=⟧ *(const uint16_t *)CRC_ADDRESS) return false;

  float vbg = Adc_ReadVolt(BANDGAP_CH);
  if (vbg < 1.25f - 0.05f || vbg > ⟦1.25f + 0.05f¦1.30f¦1.3f¦1.25+0.05⟧) return false;

  uart_loopback_enable();
  uart_send(0x55);
  if (uart_receive() != ⟦0x55¦85⟧) return false;

  return ⟦true¦1⟧;
}`,hints:['3 × 7 + 5','Use a symmetric tolerance for the bandgap.','In loopback, what comes in must be the same as what went out.'],why:'Without [[volatile]] the compiler calculates 3*7+5 at compile time and the ALU is never tested.',ref:'L14 p.33–35'};
EE.old['14.dem.8']={t:'order',q:'The tester asks for the software version. Put the flow in order.',s:['The request arrives at the ECU’s communication interface','The DCM processes and validates the request','The DCM forwards the request to the SWC that holds the version information','The SWC returns the version data to the DCM','The DCM formats the response and sends it to the tester'],ref:'L14 p.37'};
EE.old['14.dem.9']={t:'fill',q:'Complete the simplified DEM/FIM logic.',code:`#define FID_FAN_CONTROL 10
static bool fidInhibited[32];

void Dem_ReportEvent(uint8_t eventId, bool failed) {
  if (failed) {
    NvM_WriteFreezeFrame(eventId, vehicleSpeed, engineRpm);
  }
  if (eventId == EVENT_ENGINE_OVERHEAT) {
    fidInhibited[⟦FID_FAN_CONTROL¦10⟧] = ⟦failed⟧;      // inhibit while the event is active
  }
}

void FanControl_Run(void) {
  if (⟦fidInhibited[FID_FAN_CONTROL]¦fidInhibited[FID_FAN_CONTROL]==true¦fidInhibited[10]¦fidInhibited[10]==true⟧) {
    ⟦return⟧;                                   // blocked by the FIM
  }
  update_fan_speed();
}`,hints:['The FID is used like the index of an array.','When the event becomes false, the inhibition must go away by itself: write the value of failed directly.'],ref:'L14 p.45'};
EE.old['14.dem.10']={t:'match',q:'Match each event with its module.',p:[['Validates the request from the tester, returns an NRC','DCM'],['Turns a pedal sensor error into a DTC','DEM'],['Keeps the freeze frame even when the ignition is off','NvM'],['Does not let cruise control run while there is a fault','FIM']],ref:'L14 p.37–45'};
