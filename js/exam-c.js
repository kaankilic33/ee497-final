/* C ağırlıklı hikâyeler + Ders 2–3 soruları. s/q İngilizce, st/qt Türkçe. ot: seçeneklerin Türkçesi */
EE.exam=[
{id:'flasher',l:[6],c:1,k:'proje',t:'The indicator that blinks like a disco',tt:'Diskoya dönen sinyal lambası',tr:'Timer1 preload hesabı, ISR’ı tamamlama, unutulan bayrak.',
s:'You are an intern at a lighting supplier. The turn indicator must change its state every **500 ms**. The microcontroller is a PIC18 with **Fosc = 1 MHz**. Timer1 is 16 bits wide and uses a **1:8** prescaler. One instruction cycle is 4 oscillator periods. Timer1 shall create an interrupt every **100 ms**.',
st:'Bir aydınlatma firmasında stajyersin. Sinyal lambası **500 ms**’de bir durum değiştirmeli. Prototipte ise lamba disko ışığı gibi titriyor ve ana döngü hiç çalışmıyor.\n\nİşlemci PIC18, **Fosc = 1 MHz**. Timer1 16 bit, prescaler **1:8**. Bir komut 4 osilatör vuruşu sürüyor. Timer1 her **100 ms**’de bir interrupt üretecek.',p:[
{t:'fill',pt:6,q:'Calculate the preload value.',qt:'Preload değerini hesapla.',txt:'One tick = 8 × 4 / 1 MHz = ⟦32⟧ µs\n\nTicks in 100 ms = ⟦3125⟧\n\nPreload = 65536 − ticks = ⟦62411⟧',bw:['Prescaler 8 × komut başına 4 vuruş ÷ 1 000 000. Saniyede 31 250 tick demek.','100 ms = 100 000 µs. Her tick 32 µs: 100 000 / 32.','Sayaç 65536’da taşar. 3125 adım kala başlatırsan 3125 tick sonra zil çalar.'],ref:'L6 s.49–53; proje: PWM Timer'},
{t:'fill',pt:9,q:'Complete the program.',qt:'Programı tamamla.',code:`#define PRELOAD 62411u
⟦volatile⟧ uint8_t blink = 0;
uint8_t n = 0;

void ⟦__interrupt()⟧ ISR(void) {
  if (PIR1bits.TMR1IF) {
    TMR1 = ⟦PRELOAD⟧;
    PIR1bits.TMR1IF = ⟦0⟧;
    if (++n >= ⟦5⟧) {                // 5 x 100 ms
      n = 0;
      blink = !blink;
    }
  }
}

void main(void) {
  TRISDbits.TRISD0 = ⟦0⟧;            // output
  T1CONbits.T1CKPS = 0b11;         // 1:8
  T1CONbits.TMR1CS = 0;
  TMR1 = PRELOAD;
  T1CONbits.TMR1ON = 1;
  PIE1bits.TMR1IE = 1;
  INTCONbits.⟦PEIE⟧ = 1;             // peripheral interrupts
  INTCONbits.⟦GIE⟧ = 1;              // main switch
  while (1) {
    LATDbits.LATD0 = blink;
  }
}`,bw:['ISR değiştiriyor, main okuyor. volatile “her seferinde bellekten oku” demektir.','Derleyiciye “bunu donanım çağıracak” diyoruz.','Timer taşınca 0’dan başlar. Yeniden yüklemezsen bir sonraki süre 100 ms değil 2,1 saniye olur.','Zili sustur. Bir sonraki soru tam bunu soruyor.','500 ms istiyoruz, elimizde 100 ms’lik adım var: 5 tane.','TRIS: 0 = Output.','Timer1 bir çevre birimidir; ikinci anahtar budur.','Bütün interrupt’ların ana şalteri.'],ref:'L6 s.70–78; proje: PWM Timer'},
{t:'open',pt:5,q:'In the first prototype the line that clears `TMR1IF` was missing. Explain why the main loop never ran.',qt:'İlk prototipte [[TMR1IF]]’i temizleyen satır yoktu. Ana döngü neden hiç çalışmadı?',ans:'The flag stays at **1**. When the ISR returns, the hardware sees a pending interrupt and **enters the ISR again immediately**. The CPU spends all its time in the ISR, so `main()` never gets CPU time. The flag must be cleared in the ISR.',pts:['Bayrak 1 kalır','ISR biter bitmez tekrar girilir','main’e CPU zamanı kalmaz'],hints:['Kapı zilinin düğmesi basılı kalmış. Kapıyı açıp oturunca ne olur?'],ref:'L6 s.74–77'}]},

{id:'headlight',l:[4,6],c:1,t:'The wiper switches off the headlights',tt:'Sileceği açınca farlar sönüyor',tr:'Register’a düz atama komşu bitleri siler. Bit maskesi yaz.',
s:'It is night and it starts to rain. The driver switches on the wiper and **the headlights go off**. The headlight relay is connected to **RB3** and the wiper relay to **RB4**. The wiper function contains only one line:\n\n[[LATB = 0x10;]]',
st:'Gece, otoyol, yağmur başlıyor. Sürücü sileceği açıyor ve **farlar sönüyor**. Araç geri çağrılıyor, dosya senin masanda.\n\nFar rölesi **RB3**, silecek rölesi **RB4**. Silecek fonksiyonunda tek satır var:\n\n[[LATB = 0x10;]]',p:[
{t:'open',pt:4,q:'What is the cause of the problem?',qt:'Sorunun sebebi ne?',ans:'`LATB = 0x10` writes **all eight bits** of the register. Bit 4 (wiper) becomes 1, but **bit 3 (headlight) is overwritten with 0**. Only one bit should be changed: `LATB |= (1 << 4)`.',pts:['Atama 8 bitin hepsini yazar','Bit 3 sıfırlanıyor','Yalnızca ilgili bit değişmeli (|=)'],hints:['0x10’u ikilik yaz: 0001 0000. Bit 3’te ne var?'],ref:'L4 s.17–18; L6 s.36–38'},
{t:'fill',pt:6,q:'LATB is 0b00001000 at the beginning. Follow the program.',qt:'Başta LATB = 0b00001000. Programı takip et; her satır bir öncekinin sonucundan devam eder.',txt:'[[LATB |= (1 << 4);]] → 0x⟦18⟧\n\n[[LATB &= ~(1 << 3);]] → 0x⟦10⟧\n\n[[LATB ^= 0x11;]] → 0x⟦01¦1⟧',bw:['OR yalnızca ekler: 0000 1000 | 0001 0000 = 0001 1000.','~(1<<3) = 1111 0111. AND ile yalnızca bit 3 silinir: 0001 0000.','XOR işaretli bitleri ters çevirir. Bit 4: 1→0, bit 0: 0→1.'],ref:'L4 s.17–18; L3 s.7–8'},
{t:'write',pt:10,q:'Write a function that sets or clears **one** bit of a register and leaves the other bits unchanged.',qt:'Bir register’ın **tek bir bitini** 1 ya da 0 yapan, diğer bitlere dokunmayan fonksiyonu yaz.',starter:`void write_bit(volatile uint8_t *reg, uint8_t bit, bool on) {

}`,checks:[['[[on]] değerine bakıyor',/if\(!?on|on\?|on==/],['Register’a [[*reg]] ile erişiyor',/\*reg/],['Maske: [[1 << bit]]',/1u?<<bit/],['OR ile 1 yapıyor',/\|=|\*reg=\*reg\|/],['AND + NOT ile 0 yapıyor',/&=~|&~|&\(~/],['Düz atama yok',c=>!/\*reg=\(?1u?<<bit\)?;/.test(c)&&/\*reg/.test(c)]],sol:`void write_bit(volatile uint8_t *reg, uint8_t bit, bool on) {
  if (on) {
    *reg |= (1u << bit);
  } else {
    *reg &= ~(1u << bit);
  }
}`,walk:[['Elimizde ne var?','[[reg]] bir **adres**: hangi register’ı değiştireceğiz. [[bit]]: kaçıncı bit. [[on]]: 1 mi yapalım, 0 mı?'],['Maske nedir?','Bir şablon düşün: yalnızca değişecek yerde delik var. [[1 << 4]] = 0001 0000. Delik 4. bitte.','(1u << bit)'],['İki yol var','Açmak ve kapatmak farklı işlemler ister. Bu yüzden önce soralım.','if (on) {\n\n} else {\n\n}'],['Açmak: OR','“Ya eski değer ya maske 1 ise 1.” Eskiden 1 olanlar 1 kalır, delikteki de 1 olur. Adresin içindeki değere ulaşmak için [[*reg]].','*reg |= (1u << bit);'],['Kapatmak: AND + ters maske','[[~]] maskeyi ters çevirir: 1110 1111. AND’de 1 olan yer eskisi gibi kalır, 0 olan yer **silinir**.','*reg &= ~(1u << bit);'],['Neden void?','Sonucu döndürmüyoruz, doğrudan register’ı değiştiriyoruz. Adres almamızın sebebi de bu.']],ref:'L4 s.17–18; L5 s.9–23'}]},

{id:'seat-swap',l:[5],c:1,t:'The seat that forgets its driver',tt:'Sürücüsünü unutan koltuk',tr:'swap çalışmıyor: değer kopyası ile adres farkı. Pointer takibi.',
s:'A seat module stores two positions. When the driver changes, a function shall exchange them. It compiles without a warning, but **nothing changes**:\n\n[[void swap(int a, int b) { int t = a; a = b; b = t; }]]\n\n[[swap(seat1, seat2);]]',
st:'Bir koltuk modülü iki sürücünün konumunu saklıyor. Sürücü değişince ikisi yer değiştirmeli. Kod uyarısız derleniyor ama koltuk **kıpırdamıyor**. Usta “kod çalışıyor, donanım bozuk” diyor. Sen koda bakıyorsun:\n\n[[void swap(int a, int b) { int t = a; a = b; b = t; }]]\n\n[[swap(seat1, seat2);]]',p:[
{t:'open',pt:4,q:'Why do `seat1` and `seat2` not change?',qt:'[[seat1]] ve [[seat2]] neden değişmiyor?',ans:'C passes arguments **by value**. The function gets **copies** `a` and `b` on its own stack, exchanges the copies, and the copies disappear when the function returns. To change the originals the function needs their **addresses** (pointers).',pts:['Call by value: kopya gelir','Kopyalar fonksiyon bitince yok olur','Adres / pointer gerekir'],hints:['Bir belgenin fotokopisine yazınca aslı değişir mi?'],ref:'L4 s.45–47'},
{t:'write',pt:9,q:'Correct the function and write the call.',qt:'Fonksiyonu düzelt ve altına çağrıyı da yaz.',starter:`void swap(int a, int b) {
  int t = a;
  a = b;
  b = t;
}

// call:
swap(seat1, seat2);`,checks:[['Parametreler pointer',/swap\(int\*\w+,int\*\w+\)/],['Eski değeri yıldızla saklıyor',/=\*\w+;/],['Adresteki değere yazıyor',/\*\w+=\*\w+;/],['Saklanan değeri geri yazıyor',/\*\w+=t(e?mp)?;|\*\w+=[a-z]\w*;/],['Çağrıda adres veriyor',/swap\(&seat[12],&seat[12]\);/]],sol:`void swap(int *a, int *b) {
  int t = *a;
  *a = *b;
  *b = t;
}

// call:
swap(&seat1, &seat2);`,walk:[['Fikir','Fotokopi değil **evin adresini** verelim. Fonksiyon eve gidip eşyayı kendisi değiştirsin.'],['Parametreler','[[int *a]] = “a, bir int’in adresidir”.','void swap(int *a, int *b) {\n}'],['Neden üçüncü bir kutu?','İki bardağın içindekini değiştirmek için boş bir bardak gerekir. Önce birinciyi oraya dök.','int t = *a;'],['Birinci bardağa ikinciyi dök','[[*a]] = “a adresindeki değer”. Yıldızı unutursan adresleri değiştirirsin, değerleri değil.','*a = *b;'],['İkinciye saklananı dök','','*b = t;'],['Çağrı','Adres vermek için [[&]].','swap(&seat1, &seat2);']],ref:'L4 s.45–47'},
{t:'fill',pt:7,q:'What are the final values?',qt:'Bir de şunu takip et. Son değerler kaç?',pre:`int x = 5, y = 9;
int *p = &x;
*p = 7;
p = &y;
*p += x;`,precap:'C',txt:'x = ⟦7⟧, y = ⟦16⟧. p → ⟦y¦&y⟧',bw:['p önce x’i gösteriyordu, 7 oraya yazıldı.','p artık y’yi gösteriyor: 9 + 7.','Son atama [[p = &y]].'],ref:'L5 s.9–23'}]},

{id:'broken-ntc',l:[6,14],c:1,k:'proje',t:'Minus infinity degrees',tt:'Eksi sonsuz derece',tr:'NTC kablosu kopunca sıfıra bölme. Hesap + güvenli fonksiyon.',
s:'A motor temperature is measured with an **NTC to ground** and a 10 kΩ resistor to 5 V. The software uses\n\n[[Rntc = Vo * Rp / (VDD - Vo);]] and [[T = (35000 - Rntc) / 925;]]\n\nIn a test vehicle the sensor cable breaks. The display shows a huge negative temperature and **the fan stops**.',
st:'Test aracında motor sıcaklığı **toprağa bağlı bir NTC** ve 5 V’a giden 10 kΩ ile ölçülüyor. Kod:\n\n[[Rntc = Vo * Rp / (VDD - Vo);]] ve [[T = (35000 - Rntc) / 925;]]\n\nRampada sensörün kablosu kopuyor. Ekranda dev bir eksi sayı beliriyor, yazılım “çok soğuk” deyip **fanı durduruyor**. Motor kaynıyor.',p:[
{t:'fill',pt:5,q:'First the normal case: Vo = 2.5 V.',qt:'Önce sağlam hâli: Vo = 2,5 V.',txt:'Rntc = ⟦10000¦10k¦10⟧ Ω\n\nT = ⟦27¦27.03¦27.0⟧ °C',bw:['2.5 × 10000 / (5 − 2.5). Gerilim ortada, iki direnç eşit.','(35000 − 10000) / 925 ≈ 27.'],ref:'L14 s.32; proje: ANA Read'},
{t:'open',pt:5,q:'What happens to `Vo` and to the calculation when the cable breaks?',qt:'Kablo kopunca [[Vo]]’ya ve hesaba ne olur?',ans:'No current flows through the 10 kΩ resistor, so there is no voltage drop and **Vo = 5 V = VDD**. The denominator `VDD − Vo` becomes **zero** (division by zero), Rntc goes to infinity and T to a huge negative number. The software believes the motor is cold and stops the fan: an **undetected sensor fault**.',pts:['Akım yok, Vo = 5 V','Payda 0: sıfıra bölme','Arıza “soğuk” sanılıyor, algılanmıyor'],hints:['Kopuk telden akım geçmez. Akımsız dirençte gerilim düşer mi?'],ref:'L14 s.31–32'},
{t:'write',pt:10,q:'Write `safe_temperature()`. A voltage below **0.2 V** or above **4.8 V** means a sensor fault: set `sensorFault = true` and return **150.0** (worst case, the fan runs). Otherwise set it to false and return `calc_Temperature(10000.0f, 5.0f, vo)`.',qt:'[[safe_temperature()]] yaz. **0,2 V altı** ya da **4,8 V üstü** sensör arızasıdır: [[sensorFault = true]] yap ve **150.0** döndür (en kötü hâl; fan çalışsın). Değilse false yap ve [[calc_Temperature(10000.0f, 5.0f, vo)]] sonucunu döndür.',starter:`bool sensorFault = false;

float safe_temperature(float vo) {

}`,checks:[['Alt sınır 0.2',/vo<=?0?\.2|0?\.2f?>=?vo|vo>=?0?\.2/],['Üst sınır 4.8',/vo>=?4\.8|4\.8f?<=?vo|vo<=?4\.8/],['VEYA / VE doğru',c=>/vo<=?0?\.2f?\)?\|\|\(?vo>=?4\.8|vo>=?4\.8f?\)?\|\|\(?vo<=?0?\.2|vo>=?0?\.2f?\)?&&\(?vo<=?4\.8|vo<=?4\.8f?\)?&&\(?vo>=?0?\.2/.test(c)||(c.match(/if\(/g)||[]).length>=2],['Arıza bayrağı',/sensorFault=true/],['150 döndürüyor',/return150/],['Normalde bayrak false',c=>(c.match(/sensorFault=false/g)||[]).length>=2],['Hesap fonksiyonunu çağırıyor',/calc_Temperature\(/]],sol:`bool sensorFault = false;

float safe_temperature(float vo) {
  if (vo < 0.2f || vo > 4.8f) {
    sensorFault = true;
    return 150.0f;
  }
  sensorFault = false;
  return calc_Temperature(10000.0f, 5.0f, vo);
}`,walk:[['Kural: önce sor, sonra hesapla','Bölmeden **önce** kontrol et. Sonra kontrol edersen iş işten geçmiştir.'],['Hangi gerilimler imkânsız?','Sağlam NTC ne tam 0 ne tam 5 V verir. 0’a yakınsa kısa devre, 5’e yakınsa kopuk.'],['Biri yeterse “veya”','[[||]] kullan. [[&&]] yazsaydın aynı anda hem 0,2’den küçük hem 4,8’den büyük olmasını beklerdin: hiç olmaz.','if (vo < 0.2f || vo > 4.8f) {\n}'],['Arızada ne yapalım?','Bayrağı kaldır ve **sıcakmış gibi** davran. Boşuna çalışan fan gürültü yapar; çalışmayan fan motor yakar.','sensorFault = true;\nreturn 150.0f;'],['return fonksiyonu bitirir','Bu yüzden else yazmaya gerek yok. Aşağıya geldiysek değer sağlam.','sensorFault = false;\nreturn calc_Temperature(10000.0f, 5.0f, vo);']],ref:'L14 s.19–21, 31–32; proje: ANA Read'}]},

{id:'window-pinch',l:[4,5,6],c:1,t:'The window that pinches fingers',tt:'Parmağı sıkıştıran cam',tr:'switch-case, unutulan break, enum ile durum makinesi.',
s:'An electric window has three states: STOP, UP and DOWN. A customer reports that a child’s finger was pinched and the window **did not open although the DOWN button was pressed**. The door control unit runs this code every 10 ms.',
st:'Elektrikli camın üç hâli var: STOP, UP, DOWN. Bir müşteri **aşağı** düğmesine bastığı hâlde cam durup hiç açılmadığını, çocuğunun parmağının sıkıştığını anlatıyor. Kapı kontrol ünitesi (DCU) bu kodu 10 ms’de bir çalıştırıyor.',p:[
{t:'bug',pt:6,q:'Find the line after which something is missing.',qt:'Hangi satırdan sonra bir şey eksik? O satırı işaretle.',code:`typedef enum { STOP, UP, DOWN } WinState;

void drive(WinState s) {
  switch (s) {
    case UP:
      motor_up();
      break;
    case DOWN:
      motor_down();
    case STOP:
    default:
      motor_off();
      break;
  }
}`,bad:{9:'[[break]] yok. DOWN’dan sonra alttaki STOP’a **düşer** (fall-through): motor açılır açılmaz kapanır, cam inmez.'},hints:['switch’te her case nerede bitiyor?','break yoksa program bir sonraki case’e düşer.'],ref:'L4 s.34'},
{t:'write',pt:14,q:'Write the state logic. Rules in this order: (1) if the window goes UP and `pinch` is true, the next state is DOWN; (2) UP button → UP; (3) DOWN button → DOWN; (4) otherwise STOP.',qt:'Durum mantığını yaz. Kurallar **bu sırayla**: (1) Cam yukarı giderken [[pinch]] true olursa sonraki durum DOWN. (2) Yukarı düğmesi → UP. (3) Aşağı düğmesi → DOWN. (4) Hiçbiri → STOP.',starter:`WinState next_state(WinState s, bool btnUp, bool btnDown, bool pinch) {

}`,checks:[['Sıkışma yalnızca UP’ta: [[s == UP && pinch]]',/s==UP&&\(?pinch|pinch(==true)?\)?&&\(?s==UP|if\(s==UP\)\{?if\(pinch|caseUP:if\(pinch/],['Sıkışmada DOWN',/pinch[^;]*\{?(return|s=|\w+=)DOWN/],['Sıkışma kontrolü düğmeden **önce**',c=>c.indexOf('pinch',c.indexOf('{'))<c.indexOf('btnUp',c.indexOf('{'))&&c.indexOf('pinch',c.indexOf('{'))>0],['Yukarı düğmesi',c=>/btnUp[^;]*(return|\w+=|\?)UP/.test(c.slice(c.indexOf('{')))],['Aşağı düğmesi',c=>/btnDown[^;]*(return|\w+=|\?)DOWN/.test(c.slice(c.indexOf('{')))],['Varsayılan STOP',/(return|=)STOP;/],['Durum döndürüyor',/return/]],sol:`WinState next_state(WinState s, bool btnUp, bool btnDown, bool pinch) {
  if (s == UP && pinch) {
    return DOWN;
  }
  if (btnUp) {
    return UP;
  }
  if (btnDown) {
    return DOWN;
  }
  return STOP;
}`,walk:[['Bu fonksiyon ne iş yapar?','Şu anki duruma ve girişlere bakıp “10 ms sonra ne olmalı?” sorusunu cevaplar. Motoru kendisi sürmez; onu drive() yapıyor.'],['enum neydi?','STOP, UP, DOWN aslında 0, 1, 2. İsim verdik ki okuyan anlasın.'],['Neden sıra önemli?','Sürücü hâlâ yukarı düğmesine basıyor olabilir. Önce düğmeye bakarsan parmak ezilir. **Güvenlik her zaman ilk soru.**'],['Kural 1','İki şart birden: yukarı gidiyor **ve** sıkışma var.','if (s == UP && pinch) {\n  return DOWN;\n}'],['return neden işe yarıyor?','return görülünce fonksiyon biter. Alttaki kurallara hiç bakılmaz: sıkışma kazanır.'],['Kural 2 ve 3','','if (btnUp)   return UP;\nif (btnDown) return DOWN;'],['Kural 4','Buraya kadar geldiysek hiçbir düğme basılı değil. Şüphede dur.','return STOP;']],ref:'L4 s.27–34; L5 s.81–86'}]},

{id:'dimmer',l:[6,4],c:1,k:'proje',t:'Full power, dim light',tt:'Sonuna kadar aç, ışık kısılsın',tr:'16 bit taşması yüzünden %100 yerine %35. PWM sayacı.',
s:'A workshop lamp is dimmed with a potentiometer. The 10-bit ADC gives 0 to 1023. The lamp becomes brighter up to about 64 % of the way. Then it suddenly gets dark, and at the end position it is only at **35 %**. `unsigned int` has 16 bits.\n\n[[pwm_duty = (adc_val * 100) / 1023;]]',
st:'Atölye lambası potansiyometreyle kısılıyor. 10 bit ADC 0–1023 veriyor. Düğmeyi çevirdikçe lamba parlıyor; yolun yaklaşık %64’ünde birden **kararıyor**, sonuna kadar açınca yalnızca **%35** yanıyor. Bu çipte [[unsigned int]] 16 bit.\n\n[[pwm_duty = (adc_val * 100) / 1023;]]',p:[
{t:'fill',pt:6,q:'Show with numbers what happens at the end position (1023).',qt:'Düğme sondayken (1023) ne olduğunu sayılarla göster.',txt:'1023 × 100 = ⟦102300⟧\n\n16 bitte kalan / stored in 16 bits: ⟦36764⟧\n\nDuty = (kalan / stored value) / 1023 = ⟦35⟧ %',bw:['Düz çarpma.','16 bit en çok 65535 tutar; 65536’da sıfırdan başlar. 102300 − 65536.','Tam sayı bölmesi, virgülden sonrası atılır.'],ref:'L4 s.10–12; proje: duty cycle'},
{t:'write',pt:6,q:'Write the correct conversion. Limit the result to 100.',qt:'Doğru çeviriyi yaz. Sonuç 100’ü geçmesin.',starter:`uint8_t adc_to_duty(uint16_t adc) {

}`,checks:[['Çarpmadan önce 32 bite çeviriyor',/\((uint32_t|unsignedlong(int)?|long|int32_t|float)\)\(?adc|100(UL|L|\.0f?|ul)\*adc|adc\*100(UL|L|\.0f?|ul)|(uint32_t|unsignedlong)\w+=adc/],['100 ile çarpıyor',/100/],['1023’e bölüyor',/\/1023/],['Sınır kontrolü',/>=?100|>1023|<=?100|<=?1023/],['Döndürüyor',/return/]],sol:`uint8_t adc_to_duty(uint16_t adc) {
  uint32_t d = ((uint32_t)adc * 100) / 1023;
  if (d > 100) {
    d = 100;
  }
  return (uint8_t)d;
}`,walk:[['Sorun nerede?','Çarpım **ara sonuç** olarak bir yere sığmalı. 102300, 16 bitlik bardağa sığmıyor ve taşıyor.'],['Daha büyük bardak','[[(uint32_t)adc]] sayıyı 32 bitlik bardağa koyar. Çarpmadan **önce** yapılmalı; taştıktan sonra bardak büyütmek işe yaramaz.','((uint32_t)adc * 100)'],['Bölme en sonda','Önce bölersen (adc / 1023) neredeyse hep 0 çıkar (yalnızca adc = 1023 iken 1), çünkü tam sayı bölmesi virgülü atar.','uint32_t d = ((uint32_t)adc * 100) / 1023;'],['Emniyet kemeri','','if (d > 100) d = 100;'],['Sonuç','0–100 arası, 8 bite rahat sığar.','return (uint8_t)d;']],ref:'L4 s.10–16; proje: duty cycle'},
{t:'fill',pt:8,q:'Complete the software PWM that is called from a timer interrupt.',qt:'Timer interrupt’ından çağrılan yazılım PWM’ini tamamla.',code:`#define STEPS 100
volatile uint8_t pwm_duty = 30;      // 30 %
static uint8_t cnt = 0;

void pwm_tick(void) {
  cnt⟦++⟧;
  if (cnt >= ⟦STEPS¦100⟧) {
    cnt = ⟦0⟧;
  }
  if (cnt ⟦<⟧ pwm_duty) {
    LATBbits.LATB0 = 1;
  } else {
    LATBbits.LATB0 = ⟦0⟧;
  }
}`,bw:['Her tick’te bir adım.','100 adım = bir periyot.','Başa dön, yeni periyot.','0’dan 29’a kadar 30 adım açık: tam %30. [[<=]] yazsan 31 adım olurdu.','Periyodun kalanında kapalı.'],ref:'L6 s.50, 58–60; proje: duty cycle'}]},

{id:'three-jobs',l:[6],c:1,k:'proje',t:'One timer, three jobs',tt:'Tek timer, üç iş',tr:'ADC’yi ISR’dan çıkar, bayrakla main’e devret. volatile neden?',
s:'A small ECU has no RTOS. Timer0 calls its ISR every **1 ms**. Task1 must run every 1 ms, Task2 every **4 ms**, and the ADC must be read every **6 ms**. A colleague wrote `digital = ADC_Read(0);` directly inside the ISR. Since then the 1 ms LED signal **jitters** and some UART bytes are lost.',
st:'Küçük bir ECU’da RTOS yok. Timer0, ISR’ı **1 ms**’de bir çağırıyor. Task1 her 1 ms, Task2 her **4 ms**, ADC ise her **6 ms**’de bir çalışmalı.\n\nBir arkadaşın kısa yoldan gidip [[digital = ADC_Read(0);]] satırını doğrudan ISR’ın içine yazmış. O günden beri 1 ms’lik LED sinyali **titriyor** ve UART’tan bazı baytlar kayboluyor.',p:[
{t:'open',pt:5,q:'Explain the cause and state the general rule for an ISR.',qt:'Sebebi açıkla ve ISR için genel kuralı yaz.',ans:'`ADC_Read` **waits** in a loop until the conversion is finished. While the ISR waits, other interrupts and the main program are **blocked**, so Task1 is delayed and UART bytes are overwritten. Rule: an ISR must be **short**: clear the flag, save the data or **set a flag**, and do the long work in `main()`.',pts:['ADC_Read bekler (polling)','ISR uzarsa diğer interrupt’lar gecikir','ISR kısa: bayrak kaldır, işi main yapsın'],hints:['Kapıyı açmaya gittin, orada yarım saat sohbet ettin. Ocaktaki yemek?'],ref:'L6 s.63–78; proje: Task Scheduling'},
{t:'fill',pt:11,q:'Complete the corrected program (Fosc = 8 MHz, prescaler 1:8 → 1 tick = 4 µs).',qt:'Düzeltilmiş programı tamamla (Fosc = 8 MHz, prescaler 1:8 → 1 tick = 4 µs).',code:`⟦volatile⟧ uint8_t adc_pending = 0;
uint8_t div2 = 0, divAdc = 0;
unsigned int digital;

void __interrupt() Timer0_ISR(void) {
  if (INTCONbits.TMR0IF) {
    INTCONbits.⟦TMR0IF⟧ = 0;
    TMR0H = 0x⟦FF⟧;                 // preload = 65536 - 250
    TMR0L = 0x⟦06¦6⟧;

    Task1();

    if (++div2 >= ⟦4⟧) {
      div2 = ⟦0⟧;
      Task2();
    }
    if (++divAdc >= ⟦6⟧) {
      divAdc = 0;
      ⟦adc_pending⟧ = 1;             // leave a note for main
    }
  }
}

void main(void) {
  init();
  while (1) {
    if (adc_pending) {
      adc_pending = ⟦0⟧;
      digital = ADC_Read(0);
    }
  }
}`,bw:['ISR yazar, main okur.','Bayrağı temizle.','1 ms / 4 µs = 250 tick. 65536 − 250 = 65286 = 0xFF06. Üst bayt FF.','Alt bayt 06.','4 × 1 ms.','Sıfırlamazsan 4’ten sonra her ms çalışır.','6 × 1 ms.','Uzun işi yapma, not bırak.','Notu okudun, sil. Silmezsen ADC her turda okunur.'],ref:'L6 s.70–78; proje: Task Scheduling'},
{t:'mcq',pt:4,q:'`volatile` is removed from `adc_pending`. With optimization switched on the ADC is never read. Why?',qt:'[[adc_pending]]’den [[volatile]] silindi. Optimizasyon açılınca ADC hiç okunmuyor. Neden?',o:['The compiler sees no change in main and may keep the old value in a register','The variable is deleted from RAM','The interrupt is disabled','The ADC needs a volatile channel'],ot:['Derleyici main’de değişiklik görmez, eski değeri register’da tutabilir','Değişken RAM’den silinir','Interrupt kapanır','ADC kanalı volatile olmalıdır'],a:0,why:'volatile, “bu değer sen bakmıyorken değişebilir, her seferinde bellekten oku” demektir.',hints:['Derleyici ISR’ı kimin çağırdığını bilir mi?'],ref:'L4 s.25; L6 s.70'}]},

{id:'endian-speed',l:[3,5,7],c:1,k:'proje',t:'64 783 km/h',tt:'Saatte 64 783 kilometre',tr:'Little ve big endian, bayt çevirme, union.',
s:'A gateway connects an engine ECU (**little-endian**) to a new display (**big-endian**). The engine ECU sends the 16-bit value **4093**, byte by byte, lowest address first. The display shows **64783**. The CAN bus works perfectly.',
st:'Motor ECU’su **little-endian**, yeni gösterge paneli **big-endian**. Motor ECU’su 16 bitlik **4093** değerini en küçük adresten başlayarak bayt bayt gönderiyor. Ekranda **64783** yazıyor. Müşteri “araba roket olmuş” diye fotoğraf paylaşıyor. CAN hattı sapasağlam.',p:[
{t:'fill',pt:7,q:'Show how the number is stored and why 64783 appears.',qt:'Sayının bellekte nasıl durduğunu ve 64783’ün nereden çıktığını göster.',txt:'4093 = 0x⟦0FFD¦FFD⟧\n\nLittle-endian: 1. adres 0x⟦FD⟧, 2. adres 0x⟦0F¦F⟧\n\nBig-endian: 1. adres 0x⟦0F¦F⟧, 2. adres 0x⟦FD⟧\n\nEkran FD 0F’yi büyük bayt önce okur: 0x⟦FD0F⟧ = 64783',bw:['4096 − 3 = 0x1000 − 3 = 0x0FFD.','Little: **küçük** anlamlı bayt önce.','Sonra büyük bayt.','Big: **büyük** anlamlı bayt önce.','Sonra küçük.','Aynı iki bayt, ters okunuyor. 253·256 + 15.'],ref:'L3 s.17–19'},
{t:'write',pt:7,q:'Write a function that exchanges the two bytes of a 16-bit value.',qt:'16 bitlik değerin iki baytını yer değiştiren fonksiyonu yaz.',starter:`uint16_t swap16(uint16_t v) {

}`,checks:[['Sola 8 kaydırıyor',/v(&0x0?0?FF\)?)?<<8|\*256/i],['Sağa 8 kaydırıyor',/v(&0xFF00\)?)?>>8|\/256/i],['İkisini birleştiriyor',/\||\+/],['Döndürüyor',/return/]],sol:`uint16_t swap16(uint16_t v) {
  return (uint16_t)((v << 8) | (v >> 8));
}`,walk:[['Resmi çiz','v = [0F][FD]. İstediğimiz [FD][0F].'],['Sağdakini sola taşı','8 bit sola itince FD üst yarıya geçer, alt yarı 0 dolar: [FD][00].','v << 8'],['Soldakini sağa taşı','8 bit sağa itince 0F alt yarıya iner: [00][0F].','v >> 8'],['Üst üste koy','Birinin dolu yeri ötekinin boş yeri. OR ikisini birleştirir: [FD][0F].','return (uint16_t)((v << 8) | (v >> 8));']],ref:'L3 s.8, 17–19; L4 s.17'},
{t:'fill',pt:6,q:'Another solution with a union: send the high byte first (little-endian microcontroller).',qt:'Aynı işi union ile yap: önce **yüksek** baytı gönder (işlemci little-endian).',code:`⟦union⟧ Word {
  uint16_t value;
  uint8_t  b[⟦2⟧];
};

void send_big_endian(uint16_t v) {
  union Word w;
  w.value = v;
  uart_write(w.b[⟦1⟧]);          // high byte
  uart_write(w.b[⟦0⟧]);          // low byte
}`,bw:['Bütün üyeleri **aynı yeri** paylaşan kutu.','16 bit = 2 bayt.','Little-endian’da yüksek bayt ikinci adrestedir.','Düşük bayt birinci adreste.'],ref:'L5 s.75–80; proje: LAB_8_d'}]},

{id:'uart-baud',l:[7,6],c:1,k:'proje',t:'The terminal speaks Chinese',tt:'Terminalde anlamsız işaretler',tr:'SPBRG hesabı, belirti ve string gönderme.',
s:'A diagnostic board sends "OK" over UART. The terminal is set to **9600 baud**, but only strange symbols appear. The PIC18 runs at **Fosc = 8 MHz** with BRG16 = 1 and BRGH = 1. The baud rate is Fosc / (4 · (n + 1)). The code contains\n\n[[SPBRG = 51;   // 9600 baud]]',
st:'Bir test kartı UART’tan “OK” göndermeli. Terminal **9600 baud**’da ama ekranda yalnızca garip işaretler var. İki mühendis bir gündür kablo değiştiriyor.\n\nPIC18, **Fosc = 8 MHz**, BRG16 = 1, BRGH = 1. Formül: baud = Fosc / (4 · (n + 1)). Kodda şu satır var:\n\n[[SPBRG = 51;   // 9600 baud]]',p:[
{t:'fill',pt:6,q:'Check the comment.',qt:'Yoruma güvenme, hesapla.',txt:'n = 51 ile gerçek baud ≈ ⟦38462¦38461¦38460¦38461.5¦38500⟧\n\n9600 için n = ⟦207⟧\n\nBu yeni n ile gerçek baud ≈ ⟦9615¦9615.4⟧',bw:['8 000 000 / (4 × 52).','8 000 000 / (4 × 9600) = 208,3; bir eksiği alınır ve yuvarlanır.','8 000 000 / (4 × 208). Hata %0,2: sorun değil.'],ref:'L7 s.23–26; proje: UART'},
{t:'open',pt:4,q:'Why does a wrong baud rate produce strange characters instead of nothing?',qt:'Yanlış baud’da neden “hiçbir şey” değil de garip karakterler çıkar?',ans:'UART has **no clock line**. The receiver detects the start bit and then **samples** the line with its own baud rate. At a different speed it samples at the **wrong moments** and reads other bits, so it shows other characters. Both sides need the same baud rate (tolerance about 10 % in the notes).',pts:['Ortak saat hattı yok','Alıcı kendi hızında örnekler','Yanlış anda örnek = yanlış bit'],hints:['Hızlı konuşan birini yavaş dinleyerek yazmaya çalış.'],ref:'L7 s.23–24'},
{t:'write',pt:10,q:'Write `UART_WriteString()`. Wait until `PIR1bits.TXIF` is 1 before each character, then write it to `TXREG`.',qt:'[[UART_WriteString()]] yaz. Her karakterden önce [[PIR1bits.TXIF]] 1 olana kadar bekle, sonra [[TXREG]]’e yaz.',starter:`void UART_WriteString(const char *s) {

}`,checks:[['Metin bitene kadar döngü',/while\(\*s(!=('\\0'|0))?\)|for\([^)]*(\*s|s\[i\])|while\(s\[i\]/],['TXIF bekleniyor',/while\(!PIR1bits\.TXIF\)|while\(PIR1bits\.TXIF==0\)/],['TXREG’e yazılıyor',/TXREG=(\*s|s\[i\])/],['Sonraki karaktere geçiyor',/s\+\+|\+\+s|i\+\+|\+\+i|s\+=1/],['Önce bekle, sonra yaz',c=>c.indexOf('TXIF')<c.indexOf('TXREG')&&c.indexOf('TXIF')>0]],sol:`void UART_WriteString(const char *s) {
  while (*s != '\\0') {
    while (!PIR1bits.TXIF) { }
    TXREG = *s;
    s++;
  }
}`,walk:[['C’de yazı nedir?','Yan yana karakterler ve sonunda görünmez bir **0**: ‘O’, ‘K’, ‘\\0’. Fonksiyona yalnızca ilk harfin adresi gelir.'],['Nerede duracağız?','Uzunluğu bilmiyoruz ama sondaki 0’ı görebiliriz. [[*s]] = “şu an gösterdiğim harf”.',"while (*s != '\\0') {\n}"],['Posta kutusu boş mu?','UART bir harfi yaklaşık 1 ms’de yollar. CPU çok daha hızlı. TXIF = 1 “kutu boş” demektir. Beklemezsen harfleri ezersin.','while (!PIR1bits.TXIF) { }'],['Harfi bırak','','TXREG = *s;'],['Sonraki harf','Pointer’ı bir ileri. Bunu unutursan sonsuza dek ‘O’ yazar.','s++;']],ref:'L7 s.25–27; L5 s.24–45; proje: UART'}]},

{id:'reset-loop',l:[6,14],c:1,k:'proje',t:'The ECU that restarts all day',tt:'Bütün gün yeniden başlayan ECU',tr:'Watchdog süresi döngüden kısa; ISR içinde besleme neden yanlış?',
s:'A seat-heater ECU restarts again and again. The watchdog timeout is **72 ms**. The main loop contains `__delay_ms(1000);` and then `CLRWDT();`. An engineer “solves” the problem by moving `CLRWDT()` into a 10 ms timer ISR. Now it never resets. Two weeks later a heater **stays on** because the main loop hangs, and nobody resets the ECU.',
st:'Koltuk ısıtıcı ECU’su durmadan yeniden başlıyor. Watchdog süresi **72 ms**. Ana döngüde önce [[__delay_ms(1000);]], sonra [[CLRWDT();]] var.\n\nBir mühendis [[CLRWDT()]]’yi 10 ms’lik timer ISR’ının içine taşıyıp “çözdüm” diyor. Resetler gerçekten bitiyor. İki hafta sonra ana döngü donuyor, ısıtıcı **açık kalıyor** ve ECU’yu kimse resetlemiyor. Koltuk kokmaya başlıyor.',p:[
{t:'open',pt:7,q:'Explain (i) the first resets and (ii) why the “solution” is dangerous.',qt:'(i) İlk resetlerin sebebini, (ii) “çözümün” neden tehlikeli olduğunu açıkla.',ans:'(i) The loop needs more than **1000 ms**, but the watchdog expects a signal within **72 ms**, so it resets the healthy ECU in every loop. (ii) A timer ISR keeps running even if `main()` **hangs**. It feeds the watchdog although the application is dead, so the fault is **hidden**. The watchdog must be serviced at the end of the main loop, after all work is done.',pts:['1000 ms > 72 ms','ISR, main donsa da çalışır','Arıza gizlenir','Besleme ana döngünün sonunda olmalı'],hints:['Bekçinin düdüğünü otomatik çalan bir makineye bağlarsan ne olur?'],ref:'L6 s.80–85; L14 s.35'},
{t:'fill',pt:9,q:'Correct the program. The watchdog period is about 4 ms × WDTPS, and WDTPS is a power of two. Choose the smallest value that is longer than the loop (1000 ms) **with at least 50 % margin**.',qt:'Programı düzelt. Watchdog süresi yaklaşık 4 ms × WDTPS ve WDTPS ikinin kuvveti. Döngüden (1000 ms) **en az %50 uzun** olan en küçük değeri seç.',code:`#pragma config WDT = ON
#pragma config WDTPS = ⟦512⟧

void main(void) {
  init();
  if (RCONbits.TO == ⟦0⟧) {        // was it a watchdog reset?
    heater_off();
    log_fault(WDT_RESET);
  }
  while (1) {
    read_temperature();
    control_heater();
    __delay_ms(1000);
    ⟦CLRWDT()⟧;                    // feed it at the end
  }
}`,bw:['256 → yaklaşık 1024 ms: sınırda, pay yok. 512 → yaklaşık 2 s.','TO biti ters çalışır: watchdog resetinden sonra **0** okunur.','Bütün işler bittikten sonra. Biri takılırsa buraya gelinemez.'],ref:'L6 s.82–85; proje: Watchdog'},
{t:'mcq',pt:4,q:'The program hangs in a loop that calls `CLRWDT()` continuously. Which watchdog mode detects it?',qt:'Program, içinde sürekli [[CLRWDT()]] çağrılan bir döngüde takılı kaldı. Hangi watchdog modu bunu yakalar?',o:['Window watchdog: a signal that comes too early is also a fault','Time-out watchdog','Brown-out reset','None'],ot:['Window watchdog: çok erken gelen sinyal de hatadır','Time-out watchdog','Brown-out reset','Hiçbiri'],a:0,ref:'L6 s.88–91'}]},

{id:'parking',l:[5,4],c:1,t:'The parking sensor sees a ghost',tt:'Park sensörü hayalet görüyor',tr:'Dizi sınırı, tam sayı bölmesi ve en küçüğü bulma.',
s:'A parking assistant has **8** ultrasonic sensors. The distances (cm) are stored in `uint16_t d[8]`. A value of **0** means “no echo”. Sometimes the car brakes for an obstacle that does not exist, and the average is always rounded down.',
st:'Park asistanında **8** ultrasonik sensör var. Mesafeler (cm) [[uint16_t d[8]]] dizisinde. **0** “yankı yok” demek. Araç bazen **olmayan bir engele** fren yapıyor, ortalama da hep aşağı yuvarlanıyor. Test sürücüsü arabaya “perili” diyor.',p:[
{t:'bug',pt:7,q:'Find the two wrong lines.',qt:'Hatalı iki satırı bul.',code:`float average(const uint16_t d[]) {
  uint32_t sum = 0;
  for (uint8_t i = 0; i <= 8; i++) {
    sum += d[i];
  }
  float avg = sum / 8;
  return avg;
}`,bad:{3:'8 elemanın son indeksi 7. [[<=]] ile **d[8]** okunur: dizinin dışındaki çöp değer, yani hayalet engel. [[i < 8]] olmalı.',6:'İki tam sayının bölümü tam sayıdır; virgül float’a atanmadan **önce** kaybolur. [[sum / 8.0f]] olmalı.'},hints:['8 elemanlı dizinin son elemanı d[kaç]?','7 / 2, C’de kaç eder?'],ref:'L5 s.2–8, 88; L4 s.15–16'},
{t:'write',pt:13,q:'Write a function that returns the **smallest valid** distance. Ignore zeros. If no sensor has an echo, return 0xFFFF.',qt:'**Geçerli en küçük** mesafeyi döndüren fonksiyonu yaz. Sıfırları atla. Hiçbir sensörde yankı yoksa 0xFFFF döndür.',starter:`uint16_t min_distance(const uint16_t *d, uint8_t n) {

}`,checks:[['Başlangıç 0xFFFF',/=(0xFFFF|65535|UINT16_MAX)/i],['Bütün elemanlar: [[i < n]]',/i<n;|i!=n;|n--|i<=n-1;/],['Sıfırı atlıyor',/d\[i\](!=0|>0|==0)|\*\(d\+i\)(!=0|>0|==0)|if\(d\[i\]&&/],['Daha küçükse güncelliyor',/d\[i\]<=?\w+|\w+>=?d\[i\]|\*\(d\+i\)<\w+/],['Yeni en küçüğü saklıyor',/\w+=(d\[i\]|\*\(d\+i\));/],['Sonucu döndürüyor',/return[a-zA-Z]\w*;/]],sol:`uint16_t min_distance(const uint16_t *d, uint8_t n) {
  uint16_t best = 0xFFFF;
  for (uint8_t i = 0; i < n; i++) {
    if (d[i] != 0 && d[i] < best) {
      best = d[i];
    }
  }
  return best;
}`,walk:[['İnsan bunu nasıl yapar?','Kartlara tek tek bakar, elinde “şimdiye kadarki en küçüğü” tutar. Biz de aynısını yapacağız.'],['Elindeki ilk kart ne olsun?','0 ile başlarsan hiçbir şey ondan küçük olamaz ve hep 0 kalır. **En büyük** değerle başla; ilk gerçek ölçüm onu yener. Üstelik hiç ölçüm yoksa istenen 0xFFFF zaten elimizde.','uint16_t best = 0xFFFF;'],['Hepsine bak','İndeks 0’dan n − 1’e. Bu yüzden [[<]].','for (uint8_t i = 0; i < n; i++) {\n}'],['Kartı ne zaman değiştir?','İki şart birden: yankı var **ve** elindekinden küçük. Sıfır kontrolünü unutursan “yankı yok”, en yakın engel sanılır.','if (d[i] != 0 && d[i] < best) {\n  best = d[i];\n}'],['Bitince','return **döngünün dışında**. İçeride olursa yalnızca ilk karta bakarsın.','return best;']],ref:'L5 s.2–8, 47; L4 s.40–42'}]},

{id:'abs-struct',l:[5],c:1,t:'Which wheel is locked?',tt:'Hangi teker kilitlendi?',tr:'Struct dizisi, nokta ve ok, pointer ile güncelleme.',
s:'An ABS control unit keeps the data of the four wheels in an array of structs. A wheel is **locked** if its speed is lower than **half** of the vehicle speed.',
st:'Buzlu yolda ABS ışığı yanıyor. ABS ünitesi dört tekerin bilgisini struct dizisinde tutuyor. Bir teker, araç hızının **yarısından yavaş** dönüyorsa **kilitlenmiş** sayılır. Kodun yarısı yazılmış, yazan kişi izne çıkmış. Sıra sende.',p:[
{t:'fill',pt:7,q:'Complete the definition and the access.',qt:'Tanımı ve erişimleri tamamla.',code:`⟦typedef⟧ struct {
  uint8_t  id;
  uint16_t speed;             // km/h
  bool     locked;
} Wheel;

Wheel w[4];
Wheel *p = ⟦w¦&w[0]⟧;            // first wheel

w[2]⟦.⟧speed = 80;              // third wheel
p⟦->⟧speed = 75;                // first wheel, through the pointer
p++;                          // now p points to w[⟦1⟧]`,bw:['“struct …” yerine kısaca [[Wheel]] yazabilmek için takma ad.','Dizinin adı ilk elemanın adresidir.','Elinde kutunun kendisi var: nokta.','Elinde adresi var: ok. [[(*p).speed]] ile aynı.','p bir **eleman** ilerler, bir bayt değil.'],ref:'L5 s.64–70'},
{t:'write',pt:13,q:'Write the function. It updates `locked` for every wheel and returns the number of locked wheels.',qt:'Fonksiyonu yaz. Her teker için [[locked]] alanını günceller ve kilitli teker sayısını döndürür.',starter:`uint8_t detect_lock(Wheel *w, uint8_t n, uint16_t vehicleSpeed) {

}`,checks:[['Sayaç 0’dan başlıyor',/\w+=0/],['Bütün tekerler',/i<n;|i!=n;|i<=n-1;/],['Yarısıyla karşılaştırıyor',/speed<\(?vehicleSpeed\/2|speed\*2<vehicleSpeed|2\*[^;]*speed<vehicleSpeed|vehicleSpeed\/2>|speed<\w+/],['Doğru alana erişiyor',/w\[i\]\.speed|\(w\+i\)->speed|w->speed|p->speed/],['locked = true',/locked=(true|1|\()|locked=\w+(\[i\])?\.speed|locked=\(?w/],['locked = false (çözülen teker)',/locked=(false|0)|locked=\(?w\[i\]\.speed/],['Sayıyor',c=>/\+\+|\+=|(\w+)=\1\+1/.test(c.replace(/for\([^)]*\)/g,''))],['Döndürüyor',/return\w+;/]],sol:`uint8_t detect_lock(Wheel *w, uint8_t n, uint16_t vehicleSpeed) {
  uint8_t count = 0;
  for (uint8_t i = 0; i < n; i++) {
    if (w[i].speed < vehicleSpeed / 2) {
      w[i].locked = true;
      count++;
    } else {
      w[i].locked = false;
    }
  }
  return count;
}`,walk:[['Ne isteniyor?','İki şey: her tekerin kartına “kilitli mi” yaz, bir de kaç tane olduğunu say.'],['Sayaç','','uint8_t count = 0;'],['Dört tekere sırayla bak','Sayıyı n olarak aldık; kamyonda 6 da olabilir.','for (uint8_t i = 0; i < n; i++) {\n}'],['Nokta mı ok mu?','[[w]] bir adres ama [[w[i]]] artık kutunun **kendisi**. Köşeli parantez yıldızın işini yapar. O yüzden nokta.','w[i].speed'],['Karar','','if (w[i].speed < vehicleSpeed / 2) {\n  w[i].locked = true;\n  count++;\n}'],['else neden şart?','Teker kurtulunca birinin “artık kilitli değil” yazması gerekir. Yazmazsan bir kez kilitlenen teker sonsuza dek kilitli görünür.','else {\n  w[i].locked = false;\n}'],['Sonuç','','return count;']],ref:'L5 s.64–70'}]},

{id:'cruise-pid',l:[10,5],c:1,t:'Cruise control on the hill',tt:'Yokuşta yavaşlayan hız sabitleyici',tr:'PID’i struct ile yazma; integral neden static ya da struct’ta durur?',
s:'A cruise control is set to **100 km/h**. On a long hill the car stays at **96 km/h**. The controller has only a P term. You add I and D. Because the car has two controllers (speed and distance), the history must not be stored in `static` variables but in a **struct**.',
st:'Hız sabitleyici **100 km/h**’ye ayarlı. Uzun yokuşta araç **96**’da takılıp kalıyor, arkadaki kamyon selektör yapıyor. Denetleyicide yalnızca P terimi var; I ve D’yi sen ekleyeceksin.\n\nAraçta iki denetleyici var (hız ve mesafe). Bu yüzden geçmiş, [[static]] değişkende değil bir **struct**’ta tutulacak.',p:[
{t:'open',pt:4,q:'Why does a P controller stay below the target on the hill?',qt:'P denetleyici yokuşta neden hedefin altında kalır?',ans:'The hill needs a **constant extra force**. A P controller only gives output if there is an **error**, so a remaining error (4 km/h) is needed to hold the car: the **steady-state error**. The **integral term** accumulates this small error until it disappears.',pts:['P’nin çıkışı için hata gerekir','Steady-state error','Integral biriktirip kapatır'],hints:['Hata 0 olsa Kp · 0 kaç eder? Yokuş ne olur?'],ref:'L10 s.7, 16–21'},
{t:'write',pt:12,q:'Write the PID step function.',qt:'Bir PID adımını yazan fonksiyonu tamamla.',starter:`typedef struct {
  float kp, ki, kd;
  float integral;
  float prev;
} Pid;

float pid_step(Pid *c, float ref, float meas, float dt) {

}`,checks:[['Hata: ref − meas',/=ref-meas/],['Integral birikiyor: [[c->integral += e * dt]]',/c->integral\+=\w+\*dt|c->integral\+=dt\*\w+|c->integral=c->integral\+\w+\*dt/],['Türev: fark / dt',/\(\w+-c->prev\)\/dt/],['P terimi',/c->kp\*\w+/],['I terimi',/c->ki\*c->integral/],['D terimi',/c->kd\*/],['Hatayı saklıyor',/c->prev=\w+;/],['Saklama, return’den önce',c=>c.lastIndexOf('c->prev=')<c.lastIndexOf('return')&&c.includes('c->prev=')]],sol:`typedef struct {
  float kp, ki, kd;
  float integral;
  float prev;
} Pid;

float pid_step(Pid *c, float ref, float meas, float dt) {
  float e = ref - meas;
  c->integral += e * dt;
  float d = (e - c->prev) / dt;
  c->prev = e;
  return c->kp * e + c->ki * c->integral + c->kd * d;
}`,walk:[['Fonksiyon ne alıyor?','[[c]]: denetleyicinin kutusunun **adresi**. İçinde kazançlar ve hafıza var. Adres olduğu için [[->]] ile açacağız.'],['1. Ne kadar uzaktayız?','İstenen eksi olan. 100 − 96 = 4.','float e = ref - meas;'],['2. Geçmiş','Hatayı kumbaraya at. [[+=]] kullan; [[=]] yazarsan kumbara her seferinde boşalır.','c->integral += e * dt;'],['3. Gidiş','Bir öncekine göre ne kadar değişti? Süreye böl ki hız olsun.','float d = (e - c->prev) / dt;'],['4. Not al','Bir sonraki çağrı bu hatayı “önceki” olarak kullanacak. 3. adımdan **sonra**, return’den **önce**.','c->prev = e;'],['5. Üçünü topla','','return c->kp * e + c->ki * c->integral + c->kd * d;'],['Neden struct?','static değişkenler tek takımdır. İki denetleyici aynı fonksiyonu çağırsa hız ile mesafenin geçmişi karışırdı. Struct’ta herkesin kendi kumbarası var.']],ref:'L10 s.7–8; L5 s.70'},
{t:'mcq',pt:4,q:'After the hill the car goes up to 108 km/h for a while. Most likely cause?',qt:'Yokuş bitince araç bir süre 108’e çıkıyor. En olası sebep?',o:['The integral grew on the hill and needs time to decrease (overshoot)','Kd is negative','The speed sensor is unplugged','dt is zero'],ot:['Integral yokuşta büyüdü, boşalması zaman alıyor (overshoot)','Kd eksi','Hız sensörü sökük','dt sıfır'],a:0,why:'Çıkış sınırdayken integral büyüdüyse buna **wind-up** denir; integral sınırlanarak önlenir.',ref:'L10 s.17–21; L12 s.19'}]},

{id:'silent-leds',l:[9],c:1,k:'proje',t:'Two LEDs, total silence',tt:'İki LED, tam sessizlik',tr:'Boş doğan binary semaphore, NULL kontrolü, mutex’e geçiş.',
s:'A student copies a FreeRTOS example with two tasks. Both tasks increment `sharedCounter`, protected by a **binary semaphore**. He thinks the line `xSemaphoreGive(xSemaphore);` in `main()` is useless and **deletes** it. Now each LED changes once, and then nothing happens any more.',
st:'Bir öğrenci iki görevli FreeRTOS örneğini kopyalıyor. İki görev de [[sharedCounter]]’ı artırıyor, koruma için **binary semaphore** var. [[main()]] içindeki [[xSemaphoreGive(xSemaphore);]] satırını “boş yere duruyor” diye **siliyor**. LED’ler bir kez değişiyor ve sonra ölüm sessizliği. Teslime bir saat var.',p:[
{t:'open',pt:5,q:'Explain the deadlock.',qt:'Kilitlenmenin sebebini açıkla.',ans:'A binary semaphore is created **empty**. Both tasks call `xSemaphoreTake(..., portMAX_DELAY)` and go to the **Blocked** state. Only a task that has passed Take can call Give, so **nobody ever gives** the semaphore. The first Give in `main()` made it available. A mutex is created in the available state and does not need it.',pts:['Binary semaphore boş doğar','İki görev de Blocked','Give’i çağırabilecek kimse yok','Mutex hazır doğar'],hints:['Kapı kilitli, anahtar içeride.'],ref:'L9 s.12; proje: OS Examples'},
{t:'fill',pt:10,q:'Rewrite the program with the right tool for protection.',qt:'Programı, koruma için **doğru** araçla yeniden yaz.',code:`SemaphoreHandle_t xLock;
volatile int sharedCounter = 0;

void vTask1(void *pvParameters) {
  for (;;) {
    LATBbits.LATB0 ^= 1;
    if (xSemaphoreTake(xLock, pdMS_TO_TICKS(⟦100⟧)) == ⟦pdTRUE¦pdPASS⟧) {   // wait at most 100 ms
      sharedCounter++;
      ⟦xSemaphoreGive(xLock)⟧;
    }
    vTaskDelay(pdMS_TO_TICKS(500));
  }
}

int main(void) {
  TRISBbits.TRISB0 = 0;
  xLock = ⟦xSemaphoreCreateMutex()⟧;
  if (xLock == ⟦NULL⟧) {
    fatal_error();                       // not enough heap
  }
  if (xTaskCreate(vTask1, "Task1", 128, NULL, 1, NULL) ⟦!=⟧ pdPASS) {
    fatal_error();
  }
  ⟦vTaskStartScheduler()⟧;
  while (1);
}`,bw:['En çok 100 ms bekle; sonsuza dek değil.','Gerçekten aldın mı?','Yalnızca aldıysan geri ver.','Koruma için mutex: hazır doğar, sahibi vardır.','Bellek yetmezse adres yerine NULL gelir.','pdPASS değilse görev oluşmamıştır.','Bu satır olmadan hiçbir görev çalışmaz.'],ref:'L9 s.7–12; proje: OS Examples'},
{t:'mcq',pt:5,q:'When would a binary semaphore be the better choice?',qt:'Binary semaphore ne zaman daha doğru olur?',o:['When an event must wake up a task, e.g. “DMA finished”','When two tasks change the same variable','When data must be stored in order','When no RTOS is used'],ot:['Bir olay görevi uyandıracaksa, örneğin “DMA bitti”','İki görev aynı değişkeni değiştiriyorsa','Veri sırayla saklanacaksa','RTOS yoksa'],a:0,why:'Mutex **koruma**, semaphore **sinyal**, queue **veri taşıma** içindir.',ref:'L9 s.12–13'}]},

{id:'debounce',l:[14,5],c:1,k:'proje',t:'The warning lamp that will not go out',tt:'Sönmek bilmeyen arıza lambası',tr:'Arıza sayacı 3 ms’de açıyor, 255 ms’de kapatıyor. Düzelt.',
s:'A diagnostic function is called every **1 ms**. A fault must be confirmed after **3** bad samples and healed after **3** good samples. In the test the lamp switches on after 3 ms. After a long fault it switches off only after **255 ms**.\n\n[[if (fault) { if (cnt < 255) cnt++; } else { if (cnt > 0) cnt--; }]]',
st:'Teşhis fonksiyonu **1 ms**’de bir çağrılıyor. Kural: **3** kötü örnekte arıza kesinleşsin, **3** iyi örnekte silinsin. Testte lamba 3 ms’de yanıyor ama uzun bir arızadan sonra ancak **255 ms**’de sönüyor. Müşteri raporu: “simetrik değil, kabul etmiyoruz.”\n\n[[if (fault) { if (cnt < 255) cnt++; } else { if (cnt > 0) cnt--; }]]',p:[
{t:'open',pt:5,q:'Explain the 255 ms.',qt:'255 ms nereden geliyor?',ans:'The fault is confirmed at 3, but while the fault lasts the counter **keeps counting up to 255**. When the sensor is healthy again the counter goes down by 1 per ms and needs **255 ms to reach zero**. The counter must be limited to the threshold **3**.',pts:['Sayaç 3’te durmuyor, 255’e çıkıyor','Birer birer 0’a inmesi 255 ms','Çözüm: 3’te sınırla'],hints:['Arıza 1 saniye sürerse sayaç kaç olur?'],ref:'L14 s.42; proje: DEM/FIM'},
{t:'write',pt:10,q:'Write the corrected function. Use `faultActive` for the confirmed state.',qt:'Düzeltilmiş fonksiyonu yaz. Kesinleşen durum [[faultActive]]’te dursun.',starter:`#define TH 3
bool faultActive = false;

void debounce_1ms(bool fault) {

}`,checks:[['Sayaç çağrılar arasında yaşıyor',/static(u?int\d*(_t)?|unsigned(int|char)?)\w*(=0)?;/],['Eşikte duruyor: [[cnt < TH]]',/\w+<(TH|3)\)|\w+>=?(TH|3)\)\{?\w+=(TH|3)/],['Artırıyor',/\+\+|\+=1/],['Azaltıyor',/--|-=1/],['Sıfırın altına inmiyor',/\w+>0\)|\w+!=0\)|if\(\w+\)\{?\w+--/],['3’te arıza',/(==|>=)(TH|3)\)\{?faultActive=true/],['0’da silme',/==0\)\{?faultActive=false/]],sol:`#define TH 3
bool faultActive = false;

void debounce_1ms(bool fault) {
  static uint8_t cnt = 0;
  if (fault) {
    if (cnt < TH) cnt++;
  } else {
    if (cnt > 0) cnt--;
  }
  if (cnt == TH) faultActive = true;
  if (cnt == 0)  faultActive = false;
}`,walk:[['Resim','Üç basamaklı bir merdiven düşün. Kötü örnek bir basamak çıkarır, iyi örnek indirir. En üstte lamba yanar, en altta söner.'],['Hangi basamaktayız?','Fonksiyon her ms yeniden başlıyor; yerimizi unutmamalı. [[static]] bu yüzden.','static uint8_t cnt = 0;'],['Çık','En fazla 3. basamağa kadar. Eski koddaki hata tam burada: merdiven 255 basamaklıydı.','if (fault) {\n  if (cnt < TH) cnt++;\n}'],['İn','0’ın altına inme. uint8_t’de 0 − 1 = 255 olur, yani en tepeye zıplar!','else {\n  if (cnt > 0) cnt--;\n}'],['Karar','Yalnızca uçlarda değiştir. Ortadayken (1, 2) eski karar kalır; lamba titremez.','if (cnt == TH) faultActive = true;\nif (cnt == 0)  faultActive = false;']],ref:'L14 s.42; L6 s.62; proje: DEM/FIM'},
{t:'fill',pt:5,q:'Now the function is called every **5 ms**. The FTTI is **10 ms**.',qt:'Fonksiyon artık **5 ms**’de bir çağrılıyor. FTTI **10 ms**.',txt:'Algılama / detection = 3 × 5 = ⟦15⟧ ms\n\nUygun mu / acceptable? ⟦hayır¦hayir¦no⟧\n\nEn yavaş çağrı periyodu (tepki süresi 0 sayılırsa) ⟦3.3¦3.33¦3,3¦3⟧ ms',bw:['Üç örnek gerekiyor.','15 > 10: zarar, safe state’ten önce olur.','10 / 3.'],ref:'L14 s.20'}]},

{id:'ota',l:[2,3],c:0,t:'The update that must not kill the car',tt:'Arabayı öldürmemesi gereken güncelleme',tr:'Bootloader neden var, açılış sırası, Intel HEX satırı.',
s:'A brake ECU is glued into a waterproof housing. After the start of sales a software bug is found. The manufacturer wants to update **200 000 cars** without opening the ECU. The memory contains a **bootloader** at address 0x0000 and the application at **0x2400**.',
st:'Fren ECU’su su geçirmez bir kutuya yapıştırılmış. Satıştan sonra yazılımda bir hata bulunuyor. Üretici **200 000 aracı** kutuyu açmadan güncellemek istiyor. Bellekte 0x0000 adresinde **bootloader**, **0x2400** adresinde uygulama var.\n\nBirinin güncellemesi yarısındayken akü kablosu çıkıyor.',p:[
{t:'open',pt:6,q:'What is a bootloader and why is it needed here?',qt:'Bootloader nedir ve burada neden gerekli?',ans:'A bootloader is a **small, separate program** in a protected memory region that runs **after every reset**. It can receive new firmware over an interface such as **UART or CAN**, write it to the flash and then start the application. Here the programming pins (JTAG) **cannot be reached** in the sealed housing, so the update has to come over the vehicle network, without a physical programmer.',pts:['Reset’ten sonra ilk çalışan küçük program','CAN/UART’tan yeni yazılım alıp flash’a yazar','Kapalı kutuda programlama pinlerine erişilemez'],hints:['Kutuyu açmadan yazılımı kim alıp yerine koyacak?'],ref:'L3 s.20–23, 29'},
{t:'order',pt:4,q:'Order the start-up sequence.',qt:'Açılış sırasını kur.',s:['Reset (power-on)','Reset vector → bootloader','Bootloader waits a short time for an update command','No command: jump to the application at 0x2400','Application main() runs'],hints:['Reset vector artık uygulamayı değil kimi gösteriyor?'],ref:'L3 s.27–33'},
{t:'fill',pt:5,q:'Read the Intel HEX record [[:100130003F0156702B5E712B722B732146013421C7]].',qt:'Yeni yazılım Intel HEX satırlarıyla geliyor. Şu satırı oku: [[:100130003F0156702B5E712B722B732146013421C7]]',txt:'Bayt sayısı 0x⟦10⟧ = ⟦16⟧\n\nAdres 0x⟦0130¦130⟧, kayıt tipi ⟦00¦0⟧ (veri)\n\nChecksum 0x⟦C7⟧',bw:['İki noktadan sonraki ilk iki hane.','0x10 ondalık.','Sonraki dört hane.','Sonraki iki hane; 00 = data, 01 = dosya sonu.','En sondaki iki hane; satırın bozulup bozulmadığını gösterir.'],ref:'L3 s.34'},
{t:'open',pt:5,q:'The supply is interrupted during the update. Why is the car not lost?',qt:'Güncellemenin yarısında elektrik kesildi. Araç neden “tuğla” olmaz?',ans:'The bootloader is stored in a **separate, protected region** and is not overwritten. After the next reset it runs again, detects with a **CRC/checksum** that the application is incomplete, does **not** start it and waits for a new update.',pts:['Bootloader ayrı ve korunan bölgede','CRC ile uygulamanın eksik olduğu anlaşılır','Uygulama başlatılmaz, güncelleme tekrarlanır'],hints:['Yarım kalan hangisi: bootloader mı, uygulama mı?'],ref:'L3 s.29–35'}]},

{id:'event-counter',l:[3,4],c:1,t:'The gate opens after four pulses',tt:'Dört darbede açılan bariyer',tr:'Akış şemasını C’ye çevir; takılan girişe karşı önlem.',
s:'A car wash gate has one input and one output. An **event** is a change of the input from 0 to 1 and back to 0. The output is 0 at the beginning. After **four events** it becomes 1 and stays 1. The lecture shows the flowchart.',
st:'Oto yıkamanın bariyerinde bir giriş, bir çıkış var. Giriş 0’dan 1’e çıkıp yeniden 0’a inince bir **olay** sayılıyor (jeton atıldı). Çıkış başta 0; **dört olaydan** sonra 1 oluyor ve öyle kalıyor. Derste akış şemasını çizmiştik, şimdi kodunu istiyorlar.',p:[
{t:'fill',pt:4,q:'How many events are in the sequence 0, 1, 1, 0, 1, 0, 0, 1?',qt:'0, 1, 1, 0, 1, 0, 0, 1 dizisinde kaç olay var?',txt:'Olay sayısı / events: ⟦2⟧. Son 1 sayılmaz, çünkü henüz ⟦0⟧ olmadı.',bw:['0→1→1→0 bir olay, 1→0 ikinci olay.','Olay, 0’a **dönünce** tamamlanır.'],ref:'L3 s.12'},
{t:'fill',pt:10,q:'Complete the C program for the flowchart.',qt:'Akış şemasının C hâlini tamamla.',code:`int main(void) {
  uint8_t w = ⟦4⟧;                      // events that are still missing
  write_output(⟦0⟧);

  while (w ⟦>¦!=⟧ 0) {
    while (read_input() == ⟦0⟧) { }     // wait for the rising edge
    while (read_input() == ⟦1⟧) { }     // wait for the falling edge
    ⟦w--¦--w¦w-=1¦w=w-1⟧;
  }

  write_output(⟦1⟧);
  while (1) { }                       // stay here
}`,bw:['Şemadaki W = 4.','Şemanın ilk kutusu: çıkışa 0 yaz.','Eksik olay kaldığı sürece dön.','Giriş 0 **olduğu sürece** bekle; 1 olunca döngüden çıkarsın.','Şimdi 1 olduğu sürece bekle.','Bir olay tamam, bir eksilt.','Dördü de geldi: bariyeri aç.'],ref:'L3 s.11–12; L4 s.35–39'},
{t:'open',pt:6,q:'The sensor gets stuck at 1. What happens to this program and how would you improve it?',qt:'Sensör 1’de takılı kaldı. Program ne yapar, nasıl iyileştirirsin?',ans:'The program stays **forever** in the second `while` loop, nothing else is executed. Improvements: a **timeout** in the waiting loops with a fault message, and a **watchdog** as the last protection. Better still: detect edges with an **interrupt**, so `main()` stays free.',pts:['İkinci while’da sonsuz bekleme','Timeout + hata bildirimi','Watchdog ya da interrupt'],hints:['Hiç gelmeyecek birini kapıda beklemek.'],ref:'L3 s.15; L6 s.63–66, 83'}]},

{id:'zone',l:[2,7],c:0,t:'One kilometre of cable',tt:'Bir kilometre kablo',tr:'Domain ve zone mimarisi, gateway, neden diferansiyel sinyal?',
s:'A luxury car has about 100 ECUs and more than 1 km of cable. The management asks you to explain in simple words how the next generation can use less cable, and why the CAN bus works reliably next to a noisy inverter.',
st:'Lüks bir araçta yaklaşık 100 ECU ve 1 km’den fazla kablo var. Yönetim toplantısındasın. Mühendis olmayan müdür iki şey soruyor: “Yeni modelde bu kabloyu nasıl azaltırız?” ve “CAN hattı gürültülü invertörün yanından geçiyor, neden bozulmuyor?”',p:[
{t:'open',pt:7,q:'Compare domain and zone architecture.',qt:'Domain ve zone mimarisini karşılaştır.',ans:'**Domain**: ECUs are grouped by **function** (powertrain, body, infotainment). Sensors of one function are spread over the whole car, so the cables are long. **Zone**: ECUs are grouped by their **location**. Each zone controller collects the signals near it and is connected to a **central vehicle computer** by a fast network. This saves cable and weight.',pts:['Domain: işleve göre','Zone: konuma göre','Merkezi araç bilgisayarı','Daha az kablo/ağırlık'],hints:['Mahalleye göre mi, mesleğe göre mi grupluyorsun?'],ref:'L2 s.11–12'},
{t:'mcq',pt:4,q:'What does a gateway do?',qt:'Gateway ne yapar?',o:['It connects networks of different types and passes messages between them','It supplies the ECUs with 12 V','It stores the freeze frames','It replaces the CAN transceivers'],ot:['Farklı türdeki ağları birbirine bağlar, mesajları aktarır','ECU’ları 12 V ile besler','Freeze frame saklar','CAN transceiver’ların yerine geçer'],a:0,ref:'L2 s.12'},
{t:'open',pt:9,q:'Why is a differential signal robust against noise? Use the words “common mode” and “twisted pair”.',qt:'Diferansiyel sinyal gürültüye neden dayanıklıdır? “Common mode” ve “twisted pair” sözcüklerini kullan.',ans:'CAN sends the information as the **difference** between CANH and CANL. The wires are a **twisted pair**, so noise from outside couples into both wires **equally**. This **common mode** noise raises both voltages by the same amount, and the receiver calculates CANH − CANL, so it **cancels out**: (3.5 + 1) − (1.5 + 1) = 2 V, as before.',pts:['Bilgi iki hattın farkında','Bükülü olduğu için gürültü ikisine eşit','Common mode fark alınınca yok olur','Sayısal örnek (artı)'],hints:['İki kişi aynı asansörde. Boy farkları kata göre değişir mi?'],ref:'L2 s.14–15; L7 s.34'}]},

{id:'keypad',l:[2,9],c:0,t:'The keypad must not disturb the motor',tt:'Tuş takımı motoru rahatsız etmesin',tr:'Super-loop mu RTOS mu, öncelik, zaman çizelgesi.',
s:'A controller has two jobs. The **control task** runs every 2 ms and needs 1 ms (hard deadline). The **key handler** needs 1.5 ms after a key press and must answer within 100 ms. In the present super-loop the motor vibrates whenever a key is pressed.',
st:'Bir cihazda iki iş var. **Control task** her 2 ms’de bir çalışır, 1 ms sürer; gecikirse motor titrer. **Key handler** tuşa basılınca 1,5 ms çalışır ve 100 ms içinde cevap vermesi yeter. Bugünkü super-loop’ta her tuşa basışta motor titriyor.',p:[
{t:'open',pt:6,q:'Why does the motor vibrate with the super-loop, and how does an RTOS help?',qt:'Super-loop’ta motor neden titriyor, RTOS nasıl yardımcı olur?',ans:'In a super-loop the functions run **one after another**. When a key is processed (1.5 ms) the control function has to **wait** and starts late. A preemptive RTOS gives the control task a **higher priority**: when its timer expires it **interrupts** the key handler (context switch), finishes on time, and the key handler continues later.',pts:['Super-loop sıralıdır, kontrol bekler','Kontrole yüksek öncelik','Preemption / context switch'],hints:['Kasada tek sıra var; acelesi olan öne geçemiyor.'],ref:'L2 s.17–25'},
{t:'fill',pt:9,q:'RTOS version: the control task starts at 0, 2, 4 … ms. A key is pressed at **t = 0.5 ms**.',qt:'RTOS’lu hâl: control task 0, 2, 4 … ms’de başlıyor. Tuşa **t = 0,5 ms**’de basılıyor.',txt:'Key handler ilk kez t = ⟦1⟧ ms’de çalışır.\n\nt = ⟦2⟧ ms’de kesilir (preempted).\n\nt = ⟦3⟧ ms’de devam eder, t = ⟦3.5¦3,5⟧ ms’de biter.\n\nTuşa cevap süresi = ⟦3¦3.0⟧ ms, sınır 100 ms.',bw:['0–1 arası control çalışıyor ve önceliği yüksek.','Yeni kontrol çevrimi geldi.','Control 2–3 arası çalıştı.','1,5 ms’lik işin 1 ms’si yapılmıştı, 0,5 kaldı.','3,5 − 0,5. 100’ün çok altında: kimse fark etmez.'],ref:'L2 s.22–25; L9 s.4–6'},
{t:'mcq',pt:5,q:'What is stored during a context switch?',qt:'Context switch sırasında ne saklanır?',o:['The state (registers) of the outgoing task, so it can continue later','The complete flash memory','Only the task name','The CAN messages'],ot:['Çıkan görevin durumu (registerlar), sonra kaldığı yerden sürsün diye','Bütün flash bellek','Yalnızca görevin adı','CAN mesajları'],a:0,ref:'L2 s.19'}]},

{id:'mbd-pitch',l:[11],c:0,t:'Three meetings, one motor',tt:'Üç toplantı, bir motor',tr:'Sözel: MIL, SIL, HIL ve model tabanlı tasarımın faydaları.',
s:'A start-up develops an e-scooter drive. In the last project the first real test destroyed three inverters. You propose **model-based design**. There are no coding tasks in this question.',
st:'Bir girişim elektrikli scooter sürücüsü geliştiriyor. Geçen projede ilk gerçek testte **üç invertör yandı**, üç ay kaybedildi. Sen **model-based design** öneriyorsun. Yatırımcı “bu bize ne kazandıracak?” diye soruyor. Kod yazmak yok, ikna etmek var.',p:[
{t:'match',pt:6,q:'Match the test level.',qt:'Test seviyesini bağla.',p:[['Model-in-the-Loop','Controller model and plant model, both simulated on the PC'],['Software-in-the-Loop','Generated C code, still running on the PC'],['Hardware-in-the-Loop','Real ECU connected to a simulated motor']],hints:['Adındaki ilk kelime, sınanan şeydir.'],ref:'L11 s.2'},
{t:'open',pt:8,q:'Explain with the three burnt inverters which test level would have found the fault, and what the general advantage is.',qt:'Üç yanan invertör örneğiyle anlat: hata hangi seviyede yakalanırdı? Genel kazanç ne?',ans:'A wrong switching pattern would already be visible in **MIL**, where motor and inverter exist only as models: nothing can burn. **SIL** would show errors of the generated code, **HIL** errors of the real ECU, still without a real inverter. General advantage: faults are found **early**, when they are **cheap** to correct; tests can be **repeated automatically**; the code is **generated** from the tested model.',pts:['MIL’de görülürdü, yanacak parça yok','SIL kodu, HIL gerçek ECU’yu sınar','Erken bulunan hata ucuzdur','Otomatik test / kod üretimi'],hints:['Simülasyonda transistör yanar mı?'],ref:'L11 s.2'},
{t:'open',pt:6,q:'The scooter is safety-relevant (ISO 26262). Name three points where MBD helps.',qt:'Scooter güvenlikle ilgili (ISO 26262). MBD’nin yardım ettiği üç nokta yaz.',ans:'**Traceability** from the requirement to the model, code and test; **early verification** (MIL/SIL/HIL); **automatic code generation** reduces manual errors; static checks for overflow and dead logic; repeatable **test reports** as evidence.',pts:['Traceability','Erken doğrulama','Otomatik kod / otomatik kontroller'],ref:'L11 s.2'}]},

{id:'shortcut',l:[12,8],c:0,t:'The shortcut in the code review',tt:'Kod incelemesindeki kestirme',tr:'Sözel: katman ihlali, çağrı zinciri, neden RTE?',
s:'In a code review you see that the application component “Button Reader” calls the digital input driver of the MCAL **directly**. The author says: “It is faster and it works.” There are no coding tasks in this question.',
st:'Kod incelemesindesin. “Button Reader” adlı uygulama bileşeni, MCAL’daki dijital giriş sürücüsünü **doğrudan** çağırıyor. Yazan kişi kollarını kavuşturmuş: “Hem hızlı hem çalışıyor, ne var bunda?” Bütün ekip sana bakıyor.',p:[
{t:'open',pt:8,q:'Give three reasons why you reject it.',qt:'Reddetmen için üç gerekçe yaz.',ans:'1. **Portability**: the ASW now depends on one microcontroller; a new MCU means changing the application. 2. **Testability**: the component cannot be tested on a PC without the hardware driver. 3. **Architecture**: the RTE and the I/O hardware abstraction are bypassed, so scaling, limits and fault handling are lost and the component cannot be moved to another ECU.',pts:['Taşınabilirlik','Donanımsız test edilemez','RTE/katman atlanıyor, başka ECU’ya taşınamaz'],hints:['Çip değişirse? Donanım yoksa? Bileşen başka ECU’ya giderse?'],ref:'L8 s.14, 21; L12 s.23'},
{t:'order',pt:6,q:'Order the correct path from the pin to the application.',qt:'Pinden uygulamaya doğru yolu sırala.',s:['Voltage at the pin','MCAL (DIO driver)','I/O Hardware Abstraction','RTE','Application SWC'],hints:['Donanımdan en uzak olan kim?'],ref:'L12 s.31; L8 s.20–22'},
{t:'mcq',pt:6,q:'Which statement about sender-receiver and client-server is correct?',qt:'Hangisi doğru?',o:['Sender-receiver transports data, client-server requests a service','Client-server is only used on the CAN bus','Sender-receiver can only be used inside the MCAL','Both access registers directly'],ot:['Sender-receiver veri taşır, client-server hizmet ister','Client-server yalnızca CAN’de kullanılır','Sender-receiver yalnızca MCAL’da kullanılır','İkisi de register’lara doğrudan erişir'],a:0,ref:'L8 s.28'}]},

{id:'short-c',l:[2,3,4,5],c:1,t:'Short questions: numbers and C',tt:'Kısa kısa: sayılar ve C',tr:'Two’s complement, kısa devre, reset türleri, sizeof.',
s:'Answer briefly. Assume a 16-bit `int`.',st:'Beş kısa soru. [[int]] 16 bit kabul et.',p:[
{t:'fill',pt:4,q:'Interpret the byte 0x87.',qt:'0x87 baytını oku.',txt:'uint8_t olarak ⟦135⟧, int8_t olarak ⟦-121¦−121⟧\n\n−35’in 8 bit two’s complement gösterimi 0x⟦DD⟧',bw:['8 × 16 + 7.','135 − 256.','35 = 0x23. Ters çevir: 0xDC, 1 ekle: 0xDD.'],ref:'L3 s.4–6'},
{t:'fill',pt:4,q:'What are the values afterwards?',qt:'Sonunda değerler kaç?',pre:`int a = 12, r1, r2;
r1 = (a == 11) && (a++);
r2 = (a == 11) || (a++);`,precap:'C',txt:'r1 = ⟦0⟧, r2 = ⟦1⟧, a = ⟦13⟧',bw:['İlk şart yanlış. [[&&]] sonucu belli olduğu için sağa **hiç bakmaz**; a artmaz.','[[||]]’de ilk şart yanlışsa sağa bakmak zorunda. a++ 12 verir, yani “doğru”.','Yalnızca ikinci satırda arttı.'],ref:'L3 s.10'},
{t:'match',pt:4,q:'Match the reset type.',qt:'Reset türünü bağla.',p:[['Power-on reset','The supply has just been switched on'],['Brown-out reset','The supply voltage drops too low'],['Watchdog reset','The software does not answer in time']],ref:'L3 s.14–16'},
{t:'mcq',pt:4,q:'`uint16_t s[5]; void f(uint16_t *p) { … sizeof(p) … }` Why is `sizeof(p) / 2` not 5?',qt:'[[uint16_t s[5]; void f(uint16_t *p) { … sizeof(p) … }]] Fonksiyonun içinde [[sizeof(p) / 2]] neden 5 değil?',o:['p is only an address; the array length is lost when it is passed','sizeof does not work with uint16_t','The array is copied with a different length','p points to the last element'],ot:['p yalnızca bir adres; dizi geçirilirken uzunluk bilgisi kaybolur','sizeof, uint16_t ile çalışmaz','Dizi başka uzunlukta kopyalanır','p son elemanı gösterir'],a:0,why:'Bu yüzden fonksiyona uzunluk ayrıca verilir.',ref:'L6 s.22–32'},
{t:'open',pt:4,q:'What does `static` change for a local variable?',qt:'[[static]], yerel bir değişkende neyi değiştirir?',ans:'The variable **keeps its value between calls**. It is initialized only once and is stored in static memory instead of the stack. Its scope is still limited to the function.',pts:['Değerini çağrılar arasında korur','Bir kez ilklenir / stack’te değil'],ref:'L4 s.19–22'}]}
];
