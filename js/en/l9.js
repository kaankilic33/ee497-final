/* otomatik uretildi: tools/build.py */
EE.lessons.push({id:9,w:'w9',title:'RTOS and FreeRTOS',sub:'Task, tick, mutex, semaphore, queue. The most likely source of C questions.',sec:[
{id:'rtos',t:'What does real-time mean?',h:'It does not mean “fast”. So what does it mean?',r:'L9 p.2–7',b:[
{ana:'An emergency room. Patients are taken by **urgency**, not by order of arrival (priority). If a heart attack comes in, the doctor leaves the patient with a cold (preemption) and later continues from where they stopped. A bell that rings regularly (tick) says “check the order again”.'},
{big:'Real-time = **the time is known.** A correct result that comes late is a wrong result.'},
{w:'sched'},
{flow:[['Task','The application is divided into tasks, and each one gets a **priority**.'],['System tick','A periodic timer interrupt, for example every 1 ms. It interrupts the running task for a short time.'],['Scheduler','Selects the one with the **highest priority** among the ready tasks: priority-based preemptive scheduling.'],['Context switch','The state of the old task is saved, the new one is loaded.'],['Idle task','This runs when no task is ready.']]},
{img:'9-5',cap:'Single core, tick = 1 ms',x:'Priority from top to bottom:\n\n**ISR** > Task C (2) > Task B (1) > Task A (0) > Idle\n\nWhen a high-priority task becomes ready, the one below is interrupted halfway and later continues **from where it stopped**.'},
{key:'Using an RTOS does not guarantee deadlines',why:'Meeting deadlines depends on the whole design: task run times, priorities, processor load. If the load is over 100%, no scheduler can save you.',ex:'“We moved to an RTOS but we still miss deadlines, why?” → too much load, wrong priorities, a long ISR or waiting for a mutex.'},
{sol:'The right way to wait',code:`#define configTICK_RATE_HZ ((TickType_t) ⟦1000⟧)

for (;;) {
  readSensor();
  ⟦vTaskDelay⟧(⟦pdMS_TO_TICKS(250)⟧);
}`,n:['1000 ticks per second, so 1 tick = 1 ms.','Puts the task in the **Blocked** state; during this time the CPU runs another task. Waiting with an empty [[for]] loop wastes the CPU.','Converts ms to ticks. If the tick rate is 100 Hz, it becomes 25 ticks, and the time is still 250 ms. If you wrote [[vTaskDelay(500)]] directly, it would wait 5 seconds at 100 Hz.']},
{w:'states'},
{mini:'A high-priority task spins in an empty loop with [[delay_ms(100)]]. What happens to the low-priority task?',o:[['It runs during these 100 ms','This would be correct if it were vTaskDelay.'],['It starves, it cannot run','The spinning task is still Running; it does not give up the CPU.']],a:1},
{more:'MPU and commercial RTOSes',b:['If there is an **MPU (Memory Protection Unit)**, the RTOS limits which memory each task can access; one task cannot corrupt the memory of another. This is common in automotive.\n\nCommercial options: Vector MICROSAR OS, ETAS RTA-OS, Elektrobit EB tresos AutoCore OS and Safety OS, QNX OS, Green Hills INTEGRITY, SafeRTOS. Because they are expensive, this course uses **FreeRTOS**.',{code:`#define configUSE_PREEMPTION   1
#define configUSE_IDLE_HOOK    1
#define configUSE_TICK_HOOK    0
#define configTICK_RATE_HZ     ( ( TickType_t ) 1000 )`,cap:'FreeRTOSConfig.h'}]}
]},
{id:'mutex',t:'Race condition and mutex',h:'Two tasks increment the same counter, and the result is too low. How?',r:'L9 p.8–10',b:[
`[[sharedCounter++]] looks like one line, but for the processor it is **three steps**: read, increment, write. If another task gets in between, one update is lost.`,
{w:'race'},
{ana:'A cafe with one toilet: the key is at the counter. Whoever takes the key goes in and gives it back when they come out. If the key is not there, you wait. The **mutex** is that key, the **shared resource** is the toilet.'},
{sol:'The mutex example, line by line (slide 9)',say:'The code most similar to the one in the last exam. Read the reason for every blank.',code:`#include "FreeRTOS.h"
#include "task.h"
#include "⟦semphr.h⟧"

volatile int sharedCounter = 0;
⟦SemaphoreHandle_t⟧ xMutex;

void vTask1(void *pvParameters) {
  for (;;) {
    LATBbits.LATB0 ^= 1;
    ⟦xSemaphoreTake⟧(xMutex, ⟦portMAX_DELAY⟧);
    sharedCounter++;
    ⟦xSemaphoreGive⟧(xMutex);
    vTaskDelay(pdMS_TO_TICKS(500));
  }
}

int main(void) {
  TRISBbits.TRISB0 = 0;
  xMutex = ⟦xSemaphoreCreateMutex()⟧;
  xTaskCreate(vTask1, "Task1", 128, NULL, 1, NULL);
  ⟦vTaskStartScheduler();⟧
  while (1);
}`,n:['In FreeRTOS, a mutex is **a member of the semaphore family**; so it uses the semaphore header file too.','Its type is like this for the same reason. It holds the “identity” of the mutex.','**Take the key.** Right before you touch the shared variable.','Wait without a time limit until the key comes. (In safety code, a limited time is wanted.)','**Give the key back.** If you forget, the other task waits forever.','The mutex must exist before the tasks start.','Without this line no task runs.']},
{key:'volatile does not replace a mutex',why:'volatile only says “read from memory every time”. It does not make the three steps **indivisible**. A mutex makes sure that only one task can enter at a time. Keep the part between Take and Give **short**.',ex:'“The counter is sometimes too low. What is the cause and the fix?” → race condition / lost update; mutex. Then you may be asked to write the Take/Give lines.'},
{mini:'Task1 takes the mutex, but Task2 does [[sharedCounter++]] without taking it. Is it protected?',o:[['Yes, one side is enough','The person who does not use the key forces the door and goes in.'],['No','A mutex protects only if **all** tasks use it.']],a:1},
`### Passing a parameter to a task: pvParameters`,
{sol:'The six arguments of xTaskCreate',code:`xTaskCreate(⟦vTask1⟧, ⟦"Task1"⟧, ⟦128⟧, ⟦&task1Delay⟧, ⟦1⟧, ⟦NULL⟧);`,n:['The address of the function to run (function pointer, Lesson 5).','A readable name for debugging.','Stack size. **In words, not bytes**; how many bytes that is depends on the processor.','The **address** of the data to give to the task.','Priority. Larger number = higher priority.','I do not want a task handle. The task is still created.']},
{sol:'One function, two different speeds',code:`TickType_t fastDelay = pdMS_TO_TICKS(200);
TickType_t slowDelay = pdMS_TO_TICKS(1000);

void vBlink(⟦void *⟧pvParameters) {
  TickType_t d = ⟦*⟧⟦(TickType_t *)⟧pvParameters;
  for (;;) {
    LATBbits.LATB0 ^= 1;
    vTaskDelay(d);
  }
}

xTaskCreate(vBlink, "Fast", 128, ⟦&fastDelay⟧, 1, NULL);
xTaskCreate(vBlink, "Slow", 128, &slowDelay, 1, NULL);`,n:['FreeRTOS cannot know the type of the data, so it carries an **address without a type**.','The outer star: “read the **value** at that address.”','First the cast: “this is the address of a TickType_t.”','An address, not a value. The variable must exist as long as the task lives, so it should be **global or static**.']},
{fix:'The bottom line of slide 10 says [[xTaskCreate(…, *pvParameters, …)]]. The correct way is to pass an address, as in the code: [[&task1Delay]].'}
]},
{id:'suspend',t:'Suspend and resume a task',h:'The motor got hot. How do you stop a task from outside?',r:'L9 p.11',b:[
`To control a task from outside, you need its **identity**: **TaskHandle_t**.`,
{sol:'Let Task1 run for 3 seconds and stop for 2 seconds',code:`⟦TaskHandle_t⟧ task1Handle;

void TaskManager(void *pvParameters) {
  for (;;) {
    vTaskDelay(pdMS_TO_TICKS(3000));
    ⟦vTaskSuspend(task1Handle);⟧
    vTaskDelay(pdMS_TO_TICKS(2000));
    ⟦vTaskResume(task1Handle);⟧
  }
}
int main(void) {
  xTaskCreate(Task1, "Task1", 128, NULL, 1, ⟦&task1Handle⟧);
  xTaskCreate(TaskManager, "Manager", 128, NULL, ⟦2⟧, NULL);
  vTaskStartScheduler();
}`,n:['The identity card of the task.','Stop it. It **never** runs until Resume comes.','Continue from where it stopped.','xTaskCreate will fill in the handle, so we give its **address**.','The manager has a higher priority, so that it can interrupt Task1 when the time comes.']},
`<svg viewBox="0 0 640 96" role="img" aria-label="Task1 runs for 3 seconds and stays suspended for 2 seconds"><g font-size="14"><text x="0" y="42">Task1</text>${[0,1].map(k=>`<rect x="${60+k*270}" y="24" width="160" height="28" rx="4" fill="var(--okbg)" stroke="var(--ok)"/><text x="${140+k*270}" y="43" text-anchor="middle">running (3 s)</text><rect x="${222+k*270}" y="24" width="106" height="28" rx="4" fill="var(--badbg)" stroke="var(--bad)"/><text x="${275+k*270}" y="43" text-anchor="middle">Suspended</text>`).join('')}<text x="60" y="78" class="mu">0 s</text><text x="220" y="78" class="mu" text-anchor="middle">3 s</text><text x="330" y="78" class="mu" text-anchor="middle">5 s</text><text x="490" y="78" class="mu" text-anchor="middle">8 s</text><text x="600" y="78" class="mu" text-anchor="middle">10 s</text></g></svg>`,
{key:'Blocked and Suspended are not the same thing',why:'A **Blocked** task waits for a time or an event and comes back **by itself**. A **Suspended** task is brought back only by [[vTaskResume]]. If you suspend a task while it holds a mutex, everyone waiting for that mutex is stuck.',ex:'“What is the value of task1Count at a given second?” or “Why does the Manager have a high priority?”'},
{sort:'Blocked or Suspended?',b:['Blocked','Suspended'],i:[['Called [[vTaskDelay(500)]]',0],['Is waiting for a mutex',0],['[[vTaskSuspend(h)]] was applied',1],['Is waiting for data from an empty queue',0],['Does not wake up even when time passes, Resume is required',1]]}
]},
{id:'sem',t:'Semaphore: sending a signal',h:'Are you protecting, or are you notifying?',r:'L9 p.12',b:[
{ana:'A mutex is the toilet **key**, a semaphore is the **bell** in a restaurant. The cook rings the bell, the waiter hears it. The one who rings and the one who receives are different people.'},
{w:'sem'},
{sol:'Task1 rings the bell, Task2 toggles the LED',code:`void vTask1(void *pvParameters) {
  for (;;) {
    ⟦xSemaphoreGive⟧(xSemaphore);
    vTaskDelay(pdMS_TO_TICKS(1000));
  }
}
void vTask2(void *pvParameters) {
  for (;;) {
    ⟦xSemaphoreTake⟧(xSemaphore, portMAX_DELAY);
    LATBbits.LATB0 ⟦^=⟧ 1;
  }
}
xSemaphore = ⟦xSemaphoreCreateBinary()⟧;`,n:['Ring the bell. Unlike a mutex, you do not need a Take first.','Wait for the bell. Meanwhile the task is **Blocked** and uses no CPU; that is why there is no vTaskDelay in Task2.','Invert it with XOR.','A binary semaphore is created **empty**: Take waits until the first Give. A mutex is created full.']},
{tbl:[['','Mutex','Semaphore'],['Purpose','To **protect** a shared resource','Event **signal** or **counting**'],['Who gives it?','The task that took it (**ownership**)','One task gives, **another** takes'],['Priority inheritance','Usually yes','No'],['At the start','Full','Empty']]},
{key:'Priority inheritance',why:'If a high-priority task waits while a low-priority task holds the mutex, a medium-priority task can get in between and make the wait longer (priority inversion). The mutex **temporarily raises** the priority of the task that holds it, so that it finishes quickly.',ex:'This is the second sentence of your answer to “Why a mutex here instead of a semaphore?”'},
{sort:'Which tool?',b:['Mutex','Semaphore','Queue'],i:[['When two tasks write to the same UART, the letters get mixed up',0],['The processing task should wake up when a CAN message arrives',1],['The measured speed **values** should be passed to another task',2],['At most 3 tasks should use 3 identical DMA channels',1,'Counting semaphore.'],['A shared counter gets corrupted',0]]}
]},
{id:'queue',t:'Queue: safe data transfer',h:'The sender task died. The display still shows 90 km/h. Why?',r:'L9 p.13–20',b:[
`A **queue** carries data between tasks by **copying** it, in order (FIFO). Data transfer and synchronization in one tool.`,
{w:'queue'},
{sol:'Three basic calls',code:`xQueue = xQueueCreate(⟦5⟧, ⟦sizeof(int)⟧);
xQueueSend(xQueue, ⟦&value⟧, portMAX_DELAY);
xQueueReceive(xQueue, ⟦&data⟧, portMAX_DELAY);`,n:['At most 5 items.','How many bytes is each one? A queue does not know types, it wants a size.','“Copy from this address.”','“Write to this address.”']},
{key:'Why can’t Example 1 be used in a car?',why:'If the sender dies, the receiver waits **forever** because of [[portMAX_DELAY]]. Nobody is told, and the **old speed** stays on the display. There is also no return value check, data validation, fallback or fault indication.',ex:'It is very likely that the question gives Example 1 and says “make it suitable for automotive”.'},
`### 7 requirements for a safe queue`,
{tbl:[['Requirement','In Example 2'],['1. Fixed queue size','[[#define SPEED_QUEUE_LENGTH 5]]'],['2. Limited waiting time','Send 10 ms, receive 200 ms'],['3. Overflow detection','[[xQueueSend(...) != pdPASS]]'],['4. Receive timeout detection','if [[xQueueReceive(...) == pdPASS]] is not true'],['5. Data validation','[[speedData <= MAX_VALID_SPEED_KPH]] (250)'],['6. Basic fallback behavior','[[receivedSpeed = 0]] (or the last valid value)'],['7. Basic fault indication','[[queueError = true]]']]},
{sol:'Safe receiver',code:`void vSpeedReceiverTask(void *pvParameters) {
  uint16_t speedData;
  for (;;) {
    if (xQueueReceive(xSpeedQueue, &speedData,
                      ⟦pdMS_TO_TICKS(200)⟧) ⟦== pdPASS⟧) {
      if (⟦speedData <= MAX_VALID_SPEED_KPH⟧) {
        receivedSpeed = speedData;
      } else {
        queueError = true;
        ⟦receivedSpeed = 0;⟧
      }
    } else {
      ⟦queueError = true;⟧
      receivedSpeed = 0;
    }
  }
}`,n:['Requirement 2: wait at most 200 ms. The sender sends every 100 ms; if it missed twice, there is a problem.','Requirement 4: “did data really arrive?” If not, go to the else below.','Requirement 5: if 600 km/h arrives, do not believe it.','Requirement 6: fall back to the safe value.','Requirement 7: report the fault. Both for wrong data and for a timeout.']},
{sol:'Safe sender and main',code:`if (xQueueSend(xSpeedQueue, &vehicleSpeed,
               pdMS_TO_TICKS(10)) ⟦!= pdPASS⟧) {
  queueError = true;
}

int main(void) {
  xSpeedQueue = xQueueCreate(⟦SPEED_QUEUE_LENGTH⟧, sizeof(uint16_t));
  if (xSpeedQueue ⟦== NULL⟧) {
    queueError = true;
  }
  /* tasks */
  vTaskStartScheduler();
  ⟦queueError = true;⟧
}`,n:['Requirement 3: the queue is full, the data could not go in.','Requirement 1: the size is fixed and has a name.','If there is not enough memory, it returns NULL.','If the scheduler starts, the code **never gets here**. If it did, the scheduler could not start.']},
{mini:'Should the speed drop to 0 or stay at the last value? Who decides this?',o:[['The software developer','The slide says it clearly: no.'],['Safety Engineer','The safe state is a **system** decision.'],['Scheduler','The scheduler only selects tasks.']],a:1},
{fix:'On slide 16, the closing quotation mark is missing in [["SpeedReceiver,]]; the correct form is [["SpeedReceiver"]].'}
]}
]});
