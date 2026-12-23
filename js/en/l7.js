/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:7,w:'w7',title:'I2C, SPI, UART and CAN',sub:'How do chips and ECUs talk to each other? With CRC, DBC and DMA included.',sec:[
{id:'harita',t:'The big picture first',h:'There are four protocols. Which one goes where, and why?',r:'L7 p.2, 6, 19, 22',b:[
{ana:'Think of a car as an apartment building. **I2C and SPI** are conversations inside the same apartment (on the board, centimeters). **UART** is the phone line between two apartments. **CAN** is the loudspeaker system that the whole building hears: meters of cable, noise, dozens of ECUs.'},
{img:'7-2',cap:'Three ECUs: SPI/I2C inside, a shared CAN BUS outside',x:'Every green box in this picture is an ECU.\n\n- **Inside**, the microcontroller, the power supply chip and the sensor talk over SPI or I2C.\n- **To the outside**, it talks through the CAN transceiver, over the CAN_H and CAN_L wires.'},
{key:'Three questions for choosing the right bus',why:'**How many devices? How far apart? How fast?**\n\n- Few wires, low speed → I2C\n- High speed on the board → SPI\n- Only two devices → UART\n- Many ECUs in a noisy environment → CAN',ex:'“A board has 5 slow sensors and the MCU has few free pins. Which interface, and why?” Answer: **I2C**, 2 wires are enough, and every sensor has its own address.'},
{sort:'Which bus fits?',b:['I2C','SPI','UART','CAN'],i:[['5 slow sensors, only 2 free pins',0],['Megabytes per second from an external flash',1],['One GPS module, one MCU',2],['Engine and brake ECUs across the whole car',3],['Fast LCD screen, on the board',1]]},
{more:'Full comparison table of the four protocols',b:[{tbl:[['','I2C','SPI','UART','CAN'],['Full name','Inter-Integrated Circuit (Philips/NXP, 1982)','Serial Peripheral Interface','Universal Asynchronous Receiver Transmitter','Controller Area Network (Bosch, 1983)'],['Wires','2: SDA, SCL','4: SCLK, MOSI, MISO, CS (a separate CS for each slave)','2: TX, RX (crossed)','2: CANH, CANL (twisted pair)'],['Clock line','Yes (host)','Yes (master)','**No**, asynchronous','**No**, asynchronous'],['Direction','Half duplex','**Full duplex**','Full / half duplex, RX only, TX only','Half duplex, everyone listens'],['Speed','100k, 400k, 1M, 3.4 Mbps','Up to 60 Mbps','9600 … 1 500 000 bit/s','2.0: 1 Mbit/s, FD: 2–5 Mbit/s'],['Location','On-board','On-board','Off-board, peer-to-peer','Across the whole car'],['Selection','7/10-bit address','CS pin','Not needed','Message ID'],['Example','Temperature sensor, EEPROM, RTC','Fast memory, LCD, ADC','GPS, modem, terminal','Engine, brake and body ECUs']]}]}
]},
{id:'i2c',t:'I2C: many devices on two wires',h:'If everyone is connected to the same wire, how does the MCU say who it is talking to?',r:'L7 p.3–18',b:[
`There is one **host** (master, usually the MCU) and one or more **clients** (slave: sensor, memory). The two wires are shared:

- **SDA** carries the data.
- **SCL** carries the clock. The host always generates the clock.

It is **cheap** because it needs few wires and few logic gates.`,
{img:'7-8',cap:'Open-drain line and pull-up resistors',x:'### Why is the pull-up a must?\n\nDevices can only **pull the line to 0** (open-drain). Who makes the 1? **The pull-up resistor.**\n\nThis way, even if one device wants to say 0 and another wants to say 1, there is no short circuit.\n\nFor 100 kHz: **3.3 V → 3.3 kΩ, 5.0 V → 4.7 kΩ**.'},
{key:'If the edges are slow, blame RC',why:'The resistor brings the line up to 1 by charging the line capacitance. **R × C** sets the time: if the resistor is too large, the signal rises slowly; if there is no resistor at all, the line always stays 0.',ex:'“The rising edge on SDA is very slow, why?” → the pull-up is too large or the line capacitance is too high.'},
{w:'i2c'},
{sol:'The story of writing one byte',say:'The master sends one byte to a slave.',txt:'⟦Start⟧ → ⟦7-bit address¦7 bit address⟧ → ⟦R/W̄ = 0⟧ → ⟦ACK (slave)⟧ → data → ACK → ⟦Stop⟧',n:['SDA **falls** while SCL is high: “everyone be quiet, I am going to talk.”','“I am talking to you.” Everyone listens, only the one with the matching address answers.','0 = I will write, 1 = I will read.','On the 9th clock pulse, the slave pulls SDA to 0: “I am here.” If nobody pulls it, SDA stays 1: **NACK**.','SDA **rises** while SCL is high: “the line is free.”']},
{img:'7-10',cap:'A complete I2C frame',x:'### Who sends the ACK?\n\n**Always the receiver.**\n\n- If the master is writing, the receiver is the slave, so the ACK comes from the slave.\n- If the master is reading, the receiver is the master. It sends ACK if it wants more, and **NACK after the last byte**.'},
{key:'NACK is not always an error',why:'At the end of a read, the master’s NACK means “thank you, that is enough”. A NACK after the address means “there is nobody at this address”. Same bit, different place, different meaning.',ex:'The question may show a waveform and ask “what does this NACK mean?” Look at which byte it comes after and at the R/W̄ bit.'},
{mini:'The master read 2 bytes from the sensor. After the second byte, SDA = 1. What happened?',o:[['The sensor failed','In a read, the master sends the ACK/NACK, not the sensor.'],['The master said “enough”, a normal ending','The receiver is the master; it sent NACK because it does not want more data.'],['The pull-up came loose','If it had come loose, SDA could not be 1 in the first place.']],a:1},
`### Where does the address come from?

The address is **7 or 10 bits** long and is written in the **data sheet**. In the 24FC256 EEPROM the top four bits are fixed (**1010**), and you choose the lower three bits with the A2 A1 A0 pins. So you can have 8 of the same chip on one bus.`,
{w:'i2caddr'},
{sol:'If A2 = 0, A1 = 1, A0 = 1, what is the address?',txt:'7-bit address: ⟦1010 011⟧ = ⟦0x53⟧\n\nFirst byte when writing: ⟦0xA6⟧. First byte when reading: ⟦0xA7⟧',n:['The fixed 1010, followed by the pins 0 1 1.','101 0011 → 5 and 3.','The address shifts left by one, and R/W̄ = 0 goes at the end: 1010 0110.','The last bit is 1: 1010 0111.']},
{img:'7-9',cap:'RTC → System Basis Chip → MCU',x:'### Real example: waking up a sleeping ECU\n\nWhile the MCU is in **stand-by**, the external **Real Time Clock** (32 kHz crystal, I2C/SPI) wakes up the System Basis Chip at the set time, and the System Basis Chip wakes up the MCU.\n\n- **Fault logging:** record the fault with date and time.\n- **Scheduled wake-up:** wake up at the set time.'}
]},
{id:'spi',t:'SPI: fast and two-way',h:'Why do you need to send an empty byte in order to read?',r:'L7 p.19–21',b:[
`Four wires:

- **SCLK:** clock
- **MOSI / SDO:** from master to slave
- **MISO / SDI:** from slave to master
- **CS / SS:** a separate select wire for each slave. That slave is selected **when it is 0**.

Because there are two data wires, it can send and receive at the same time: **full duplex**.`,
{w:'spi'},
{key:'Why is SPI faster than I2C?',why:'SPI lines are driven **push-pull**: transistors actively push the line both up and down. In I2C, to go up you have to wait for the pull-up to charge the capacitance.',ex:'“Why can’t I2C reach 60 Mbps?” → open-drain + pull-up, RC time.'},
{img:'7-20',cap:'EEPROM read timing',x:'### One read in 32 clock pulses\n\n- **0–7:** Read instruction, 0000 0011\n- **8–15:** upper byte of the address\n- **16–23:** lower byte of the address\n- **24–31:** data coming from the EEPROM\n\nUntil the data arrives, the SDI line is in high impedance.'},
{sol:'Read one byte from the EEPROM',say:'[[spi_transfer(x)]] sends one byte and returns the byte that arrives at the same time.',code:`uint8_t eeprom_read(uint16_t addr) {
  uint8_t data;
  CS = ⟦0⟧;
  spi_transfer(⟦0x03⟧);
  spi_transfer(⟦(addr >> 8) & 0xFF⟧);
  spi_transfer(addr & 0xFF);
  data = spi_transfer(⟦0x00⟧);
  CS = ⟦1⟧;
  return data;
}`,n:['CS is **active low**: when you set it to 0, you are saying “I am talking to you”.','Read Instruction, 0000 0011.','The address is 16 bits, but SPI sends byte by byte. Shift the upper 8 bits to the right and send them first.','**Dummy byte.** The clock is generated only while the master is sending. Even to receive data, you must generate 8 pulses; what you send does not matter.','You are done, release the slave.']},
{mini:'There are 3 slaves on the SPI bus. What is the minimum number of wires the master needs?',o:[['4','Each slave needs its own CS.'],['6','SCLK, MOSI, MISO are shared: 3. Plus 3 CS.'],['12','The data and clock wires are shared.']],a:1},
{more:'I2C and SPI side by side (slide 21)',b:[{tbl:[['','I2C','SPI'],['Data rate','100 kbps, 400 kbps, 1 Mbps, 3.4 Mbps','Up to 60 Mbps'],['Rise/fall time','Depends on line capacitance and pull-up (RC)','Specified for a given load'],['Addressing','Address pins on each chip','CS pins on the controller (can be GPIO)'],['Direction','Half duplex','Full duplex'],['Line drive','Open-drain','Data and clock push-pull, CS open-drain']]}]}
]},
{id:'uart',t:'UART: agreeing without a clock',h:'If there is no clock wire, how does the receiver count the bits?',r:'L7 p.22–24',b:[
{ana:'Two people communicate in the dark with a flashlight. They have no shared clock, but they agreed beforehand that “each signal lasts 1 second”. That agreement is the **baud rate**.'},
{w:'uart'},
{flow:[['Line idle: 1','When nobody is talking, the line is high.'],['Start bit: 0','The falling edge says “I am starting”. The receiver **starts its clock here**.'],['Data bits','The receiver reads each bit **in the middle**; at the edges the value may not have settled yet.'],['Stop bit: 1','Confirms that the frame has ended. The next start bit synchronizes the receiver again.']]},
{key:'If the baud rates do not match, you get garbage characters',why:'There is a small shift at every bit, and it **adds up**. When the shift is more than half a bit, the receiver reads the neighboring bit. According to the slide, the allowed difference is **at most 10%**.',ex:'“The terminal shows garbage characters, the cable is fine.” → baud rate mismatch; set both sides to the same value and check the clock setting (PLL/FCY).'},
{fix:'The 10% value is from the slide, use it in the exam. In the model above, the end of a 10-bit frame goes wrong after about 5%; in practice you aim for a smaller difference.'},
{mini:'How long does one bit last at 9600 baud?',o:[['About 104 µs','1 / 9600 s = 104 µs.'],['9.6 ms','Time = 1 / speed.'],['It depends on the receiver','Both sides are set to the same time.']],a:0},
`UART has at most **1 master, 1 slave** (peer-to-peer). Typical speeds: 9600, 19200, 38400, 57600, 115200, 230400, 460800, 921600, 1 000 000, 1 500 000 bit/s.`
]},
{id:'can',t:'CAN: why does it exist, who does what?',h:'How did Bosch get rid of kilograms of cable in 1983?',r:'L7 p.25–39',b:[
{ana:'Before CAN, every ECU ran a **separate cable** to every other ECU it needed. CAN turned this into a meeting room: one talks, everyone listens, and those who are not interested ignore it.'},
{w:'wires'},
{img:'7-26',cap:'The CAN bus in a car',x:'**CAN** is an asynchronous, serial protocol with a **bus** topology. It was made for distributed control systems.\n\n- **CAN 2.0:** up to 1 Mbit/s, 8 bytes of data\n- **CAN FD:** 2–5 Mbit/s, 64 bytes of data'},
{sol:'Who does what inside a node?',txt:'MCU → ⟦CAN Controller⟧ → TX/RX → ⟦CAN Transceiver⟧ → CANH / CANL → at both ends of the bus ⟦120 Ω⟧',n:['**Builds and decodes** the frame, calculates the CRC. Data Link Layer (2). Example: MCP2515, or the controller inside the MCU.','Converts logic 0/1 into **voltage**. Physical Layer (1). Example: MCP2551, TJA1050, SN65HVD230, TJA1043.','So that the signal does **not reflect back** from the end of the cable. It is equal to the impedance of the cable.']},
{w:'cantx'},
{hot:'7-37',cap:'CAN on a real board',pts:[[26,57,'CAN transceiver','Right next to the connector: it drives and reads the CANH/CANL voltages.'],[41,62,'MCU, with the CAN controller inside','Builds the frame. A separate controller chip is no longer needed.'],[68,55,'Switching circuit','The power stage that the MCU drives with PWM. This is also the source of the EMI, and that is why CRC is needed.']]},
{key:'Termination: 120 Ω at both ends of the bus',why:'A reflected signal corrupts the bits. Instead of a single 120 Ω, you can also use **60 Ω + 60 Ω + a capacitor at the middle point** (split termination). The **twisted pair** makes the noise land equally on both wires.',ex:'“The bus got longer, CAN errors increased, and there is ringing on the oscilloscope.” → termination is missing or wrong.'},
{fix:'Slide 34 says “UART or SPI between the MCU and the transceiver”. In the flow on slide 35, the data path is the TX/RX logic signal; SPI is for configuring an external controller or a smart transceiver.'},
`### Why does the battery run down while the car is parked?`,
{w:'pn'},
{key:'Partial networking protects battery life',why:'In conventional CAN, when one node talks, **everyone wakes up, even if the message is not for them**. A partial CAN transceiver decodes a predefined **wake-up frame** in hardware and turns on the power supply of only the ECU that is needed.',ex:'“The door button wakes up all the ECUs and the battery runs down. What is the cause and the fix?”'},
{imgs:[['7-31','Domain architecture: groups by function, with a Gateway in the middle'],['7-32','Zone architecture: groups by location in the car']]},
{mini:'Which architecture shortens the cables and groups the ECUs by **location**?',o:[['Domain','Domain groups by function: Drivetrain-, Comfort-, Infotainment-CAN…'],['Zone','Zone ECUs connect to central computers over Ethernet.']],a:1},
{more:'Generations of CAN',b:[{tbl:[['Year','Generation','Speed and payload'],['1983–2003','CAN 2.0 (Classical), ISO 11898-1/-2','1 Mbit/s, 8 bytes'],['2012–2016','CAN FD (Flexible Data rate)','Up to 8 Mbit/s, 64 bytes'],['2019','CAN SIC (Signal Improvement, CiA 601-4)','Transceiver improvement: reduces reflections'],['2020','CAN SIC XL','Up to 20 Mbit/s, 2048 bytes']]}]}
]},
{id:'hat',t:'What if they talk at the same time?',h:'Two ECUs start at the same time. There is no collision, and the loser does not corrupt the message. How?',r:'L7 p.40–47',b:[
{big:'All of CAN is built on one sentence: **dominant (0) always beats recessive (1).**'},
{w:'canv'},
`A dominant bit **actively drives** the bus, a recessive bit lets the bus go. If even one node sends 0, everyone reads 0.`,
{w:'arb'},
{sol:'0x647 competes with 0x6FF',say:'The smaller ID wins. See why, bit by bit.',txt:'Device A, 0x647 = ⟦110 0100 0111⟧\n\nDevice B, 0x6FF = ⟦110 1111 1111⟧\n\nThe first difference is at ⟦the 4th bit¦4th bit¦bit 4⟧. The winner is ⟦Device A⟧.',n:['6 → 110 (the ID is 11 bits, so the first digit is 3 bits), 4 → 0100, 7 → 0111.','6 → 110, F → 1111, F → 1111.','1-1, 1-1, 0-0 are the same. At the fourth bit, A sends 0 and B sends 1.','B says “I sent 1 but I read 0” and **goes silent**. A continues without noticing anything.']},
{img:'7-45',cap:'Arbitration on the oscilloscope',x:'### Lossless (non-destructive)\n\nThe winner’s message is **not corrupted** and no time is lost. The loser tries again later.\n\nThis is why safety messages get a **small ID**. Example: if engine oil pressure is 0x196 and brake is 0x19E, 0x196 goes first.'},
{mini:'Which ID assignment is wrong?',o:[['Brake pressure 0x050','Small ID, high priority: correct.'],['Airbag crash message 0x7F0','One of the largest IDs: when the bus is busy, it goes last.'],['Seat position 0x600','It is not urgent, so low priority is fine.']],a:1},
{w:'canframe'},
{key:'CAN has no addresses, it has message IDs',why:'Node 1 sends its speed with 0x121. Node 2’s filter is 0x100–0x1FF: it **accepts** it. Node 3’s filter is 0x320–0x352: it **ignores** it. To add a new listener, you do not need to change the sender.',ex:'“We added a new instrument cluster ECU. Does the engine ECU’s software have to change?” → No, only the filter of the new node.'},
{img:'7-46',cap:'Classical CAN and CAN FD',x:'### Two speeds in CAN FD\n\n**Arbitration** stays at 500 kbit/s: everyone must hear each other at the same time.\n\n**In the data phase** only one talker is left, so the speed goes up to 2–5 Mbit/s. The payload is **64 bytes** instead of 8. Loading software (programming) becomes much shorter.'}
]},
{id:'crc',t:'CRC: the seal on the message',h:'If a single bit flips, 50 km/h becomes 250 km/h. Who will notice?',r:'L7 p.48–52',b:[
{ana:'It is like the wax seal on an envelope. The sender stamps the seal, the receiver checks it. If the seal does not match, the envelope was opened: **throw it away**.'},
`The sender calculates a number from the data and adds it to the end. The receiver does the same calculation. **If the remainder is 0, accept; if not, CRC Error.** The division is done with XOR: same gives 0, different gives 1.`,
{w:'crc'},
{sol:'CRC by hand: data 1101, polynomial 1011',txt:'Zeros to add: ⟦3⟧ → ⟦1101000⟧\n\nRemainder (CRC): ⟦001⟧\n\nSent: ⟦1101001⟧, remainder at the receiver ⟦0⟧',n:['If the polynomial is 4 bits, 4 − 1 = 3 zeros.','Data + 000. This is the number you divide.','1101000 → 0110000 → 0011100 → 0001010 → 0000001. At each step, line up the polynomial **under the first 1 from the left** and XOR.','Data + CRC.','If the result is not zero, the frame is thrown away.']},
{key:'CRC finds the error, it does not correct it',why:'Correcting is the job of **ECC** (Lesson 14). In CAN, the calculation includes the **ID, the control bits (RTR, IDE, r0), the DLC and the data**; the CRC field itself is not included.',ex:'A question that gives you data and a polynomial and asks for the CRC is very likely. Type your own numbers into the model above and compare the steps.'},
{sol:'The same calculation in C: CRC-4',say:'Polynomial x⁴ + x + 1 = 10011 = 0x13.',code:`uint8_t crc4(uint8_t data) {
  uint16_t reg = (uint16_t)data ⟦<< 4⟧;
  for (int i = 11; i >= 4; i--) {
    if (⟦reg & (1u << i)⟧) {
      reg ⟦^=⟧ 0x13u << (i - 4);
    }
  }
  return ⟦reg & 0x0F⟧;
}`,n:['Add 4 zeros to the end. Shifting left by 4 does exactly this.','Go from start to end: is this bit 1? If it is 1, line up the polynomial here.','The “subtraction” in CRC is XOR. The shift brings the polynomial under the bit.','The last 4 bits that remain are the CRC. [[crc4(0b10110011)]] = 0b0100, the same as on the slide.']},
{mini:'The CRC does not match. What does the receiver do?',o:[['Corrects the wrong bit','CRC does not tell you which bit was corrupted.'],['Throws the frame away','CRC Error. In CAN, the sender sends the frame again.'],['Uses it anyway','You do not drive a motor with corrupted data.']],a:1},
{fix:'The CRC-15 polynomial on slide 48 is correct: x¹⁵+x¹⁴+x¹⁰+x⁸+x⁷+x⁴+x³+1 = **1100 0101 1001 1001**. The bit string below it (1100 0101 1011 0001) does not match the polynomial; trust the polynomial.'},
`CRC is not only used in CAN: the **firmware image**, **calibration data** and **NVM** are also checked with CRC at startup or while running.`
]},
{id:'dbc',t:'DBC: the dictionary of the bytes',h:'0x5A arrived on the bus. Is it temperature, speed or a door?',r:'L7 p.53–58',b:[
`On the bus there is only an **ID + raw bytes**. The **DBC** file tells you which signal sits in which bits of which ID. **The message ID is the key of this dictionary.**`,
{sol:'Read a DBC line',code:`BO_ ⟦291⟧ EngineData: 8 ECM
 SG_ VehicleSpeed : ⟦8|16⟧⟦@1+⟧ ⟦(0.1,0)⟧ [0|250] "km/h" ECM`,n:['The message ID is **decimal**. 291 = 0x123. 8 bytes, the sender is ECM.','Start at bit 8 (the first bit of the 2nd byte), take 16 bits.','1 = little endian (Intel), + = unsigned. − would mean signed.','factor and offset: **physical = raw × factor + offset**.']},
{w:'dbc'},
{sol:'Decode the message: ID 0x200, Data D0 07 01',say:'[[BO_ 512 BrakeData]], [[BrakePressure : 0|16@1+ (0.05,0)]], [[BrakeSwitch : 16|1@1+ (1,0)]]',txt:'0x200 = ⟦512⟧ → BrakeData\n\nRaw pressure = ⟦0x07D0⟧ = 2000\n\nPhysical = ⟦100 bar⟧, BrakeSwitch = ⟦1⟧',n:['2 × 256. Look for 512 in the dictionary.','Little endian: **the byte that arrives first is the low byte**. 07 goes to the top, D0 to the bottom.','2000 × 0.05 + 0.','Bit 16, which is the first bit of the third byte: 0x01 → 1.']},
{sol:'The same thing in C',code:`void decode_engine(const uint8_t d[8], float *temp, float *speed) {
  *temp = ⟦(int8_t)⟧d[0];
  uint16_t raw = ((uint16_t)⟦d[2] << 8⟧) ⟦| d[1]⟧;
  ⟦*speed⟧ = raw ⟦* 0.1f⟧;
}`,n:['The temperature can be negative, so interpret the byte as signed.','The high byte shifts left by 8.','The low byte is added at the bottom. Here OR means “combine”.','Write the result into the caller’s variable: pointer (Lesson 5).','The factor from the DBC.']},
{mini:'2 bytes arrived: [[E8 03]], little endian, factor 0.1. What is the value?',o:[['100.0','0x03E8 = 1000, × 0.1 = 100.'],['5939.5','You combined the bytes in the wrong order: 0xE803.'],['1000','You forgot the factor.']],a:0},
{fix:'Slide 53 says “signed: true” for EngineTemp, but the line contains [[@1+]] (unsigned). To be able to carry −40 °C, it must be [[@1-]].'}
]},
{id:'dma',t:'DMA: free the CPU from carrying loads',h:'Do we have to disturb the processor 100 times to move 100 samples?',r:'L7 p.59–61',b:[
{ana:'A customer who waits for food and asks the kitchen “is it ready?” every minute is **polling**. **DMA** is the waiter: it carries the food to the table and tells you once when it is done.'},
{w:'dma'},
{img:'7-60',cap:'The DMA controller has its own path',x:'**Direct Memory Access** is hardware that moves data without going through the CPU. Three directions:\n\n- **Peripheral → Memory:** ADC, CAN, LIN, sensor\n- **Memory → Peripheral:** UART, SPI, I2C, DAC\n- **Memory → Memory:** copying a large buffer\n\nThe gain: low CPU load, high throughput, less power.'},
{sol:'100 ADC samples with DMA (slide 61)',code:`⟦volatile⟧ bool dma_done_flag = false;
uint16_t adc_buffer[BUFFER_SIZE];

void DMA_IRQHandler(void) {
  ⟦DMA_clear_transfer_complete_interrupt();⟧
  dma_done_flag = ⟦true⟧;
}

int main(void) {
  ADC_configure_for_batch(BUFFER_SIZE);
  DMA_configure(⟦ADC_DATA_REGISTER⟧, ⟦adc_buffer⟧, BUFFER_SIZE);
  DMA_enable_transfer_complete_interrupt();
  while (1) {
    dma_done_flag = ⟦false⟧;
    ⟦DMA_start();⟧
    ADC_start_batch();
    while (dma_done_flag == false) {
      ⟦control_loop_step();⟧
    }
    process_samples(adc_buffer, BUFFER_SIZE);
  }
}`,n:['The ISR changes the flag. Without volatile, the loop may run forever.','Otherwise the interrupt fires again as soon as it ends.','“100 samples are ready.”','**Source:** the result register of the ADC.','**Destination:** the array in RAM. The name of the array is its address.','New round: lower the flag first.','DMA starts **before** the ADC; otherwise the first samples may be missed.','This is the best part: while the samples are collected, the CPU controls the motor.']},
{key:'Do not touch the buffer before the flag',why:'If you read while DMA is still writing, half of the data is new and half is old.',ex:'You may be asked to complete a missing line in DMA code: source, destination, count, clearing the flag, setting the flag to true.'},
{mini:'What does the CPU do while DMA is running?',o:[['It waits','Then DMA would have no point.'],['It does its other work','It gets just one interrupt, when the transfer is finished.'],['It approves every byte','Just the opposite, it does not take part in the transfers.']],a:1}
]}
]});
