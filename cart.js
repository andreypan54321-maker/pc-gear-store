const cartWrapper = document.querySelector('.cart-wrapper');
const freeDeliveryLimit = 3000;
let activePromo = null;
let currentModalCard = null;
let currentLang = localStorage.getItem('pc_gear_lang') || 'ua';
let currentFilter = 'all';
let currentSearch = '';
let wishlistIds = JSON.parse(localStorage.getItem('pc_gear_wishlist') || '[]');

function createCroppPlaceholder(type, accent = '#111111') {
    let shape = '';
    if (type === 'mouse') {
        shape = `<path d="M160 36 C124 36 108 68 108 118 C108 170 128 202 160 202 C192 202 212 170 212 118 C212 68 196 36 160 36 Z" fill="#1b1b1b"/><path d="M110 102 Q160 112 210 102" fill="none" stroke="${accent}" stroke-width="2.5"/><rect x="154" y="54" width="12" height="28" rx="6" fill="#2c2c2c" stroke="${accent}" stroke-width="2"/><circle cx="160" cy="148" r="7" fill="none" stroke="${accent}" stroke-width="2"/>`;
    } else if (type === 'keyboard') {
        shape = `<rect x="28" y="68" width="264" height="114" rx="4" fill="#181818"/><rect x="38" y="78" width="244" height="94" rx="2" fill="#242424"/><rect x="100" y="142" width="104" height="14" fill="${accent}"/>`;
    } else if (type === 'headset') {
        shape = `<path d="M84 126 C84 64 118 34 160 34 C202 34 236 64 236 126" fill="none" stroke="#1b1b1b" stroke-width="14" stroke-linecap="round"/><rect x="68" y="106" width="32" height="68" rx="14" fill="#1b1b1b"/><rect x="220" y="106" width="32" height="68" rx="14" fill="#1b1b1b"/><circle cx="84" cy="140" r="9" fill="none" stroke="${accent}" stroke-width="2.5"/><circle cx="236" cy="140" r="9" fill="none" stroke="${accent}" stroke-width="2.5"/>`;
    } else if (type === 'pad') {
        shape = `<rect x="28" y="64" width="264" height="118" rx="4" fill="#1b1b1b"/><path d="M52 158 L112 96 L154 134 L196 88 L266 158" fill="none" stroke="${accent}" stroke-width="3"/><circle cx="248" cy="96" r="9" fill="${accent}"/>`;
    } else if (type === 'mic') {
        shape = `<rect x="134" y="42" width="52" height="96" rx="26" fill="#1b1b1b"/><path d="M118 104 C118 148 202 148 202 104" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><line x1="160" y1="138" x2="160" y2="196" stroke="#1b1b1b" stroke-width="8"/><rect x="116" y="194" width="88" height="12" rx="4" fill="#1b1b1b"/>`;
    } else {
        shape = `<rect x="110" y="192" width="100" height="14" rx="4" fill="#1b1b1b"/><rect x="152" y="54" width="16" height="140" fill="#2b2b2b"/><path d="M122 54 L198 54 L188 70 L132 70 Z" fill="${accent}"/>`;
    }
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">${shape}</svg>`)}`;
}

const productsData = [
    { id: '01', category: 'mouse', badge: 'HIT', badgeClass: 'badge--hit', price: 1299, oldPrice: 1499, img: 'img/01.png', fallbackImg: createCroppPlaceholder('mouse', '#d91c1c'),
      ua: { title: 'Ігрова мишка HATOR Stellar Pro', desc: 'Ультралегкий корпус 52 г, сенсор PixArt 3389, 16000 DPI', specs: ['Сенсор: PixArt PMW3389 (16 000 DPI)', 'Вага: 52 г, перфорований корпус', 'Перемикачі: Kailh GM 8.0 (80 млн кліків)', 'Кабель: паракорд 1.8 м, 1000 Гц'] },
      en: { title: 'HATOR Stellar Pro Gaming Mouse', desc: 'Ultralight 52g shell, PixArt 3389 sensor, 16000 DPI', specs: ['Sensor: PixArt PMW3389 (16,000 DPI)', 'Weight: 52 g ultralight shell', 'Switches: Kailh GM 8.0 (80M clicks)', 'Cable: 1.8 m paracord, 1000 Hz'] },
      de: { title: 'HATOR Stellar Pro Gaming-Maus', desc: 'Ultraleichtes 52g-Gehäuse, PixArt 3389 Sensor', specs: ['Sensor: PixArt PMW3389 (16.000 DPI)', 'Gewicht: 52 g ultraleicht', 'Schalter: Kailh GM 8.0 (80 Mio. Klicks)', 'Kabel: 1,8 m Paracord, 1000 Hz'] } },
    { id: '02', category: 'mouse', badge: '-14%', badgeClass: 'badge--sale', price: 1899, oldPrice: 2199, img: 'img/02.png', fallbackImg: createCroppPlaceholder('mouse', '#0284c7'),
      ua: { title: 'Мишка HATOR Pulsar 2 Wireless', desc: 'Бездротовий зв’язок 2.4 ГГц + USB-C, сенсор PAW3370', specs: ['Підключення: 2.4 ГГц / USB Type-C', 'Сенсор: PixArt PAW3370 (19 000 DPI)', 'Автономність: до 70 годин', 'Вага: 64 г, глайди 100% PTFE'] },
      en: { title: 'HATOR Pulsar 2 Wireless Mouse', desc: 'Dual 2.4 GHz wireless + USB-C, PAW3370 sensor', specs: ['Connection: 2.4 GHz / USB-C', 'Sensor: PixArt PAW3370 (19,000 DPI)', 'Battery: up to 70 hours', 'Weight: 64 g, 100% PTFE skates'] },
      de: { title: 'HATOR Pulsar 2 Wireless Maus', desc: '2,4 GHz Funk + USB-C, PAW3370-Sensor', specs: ['Verbindung: 2,4 GHz / USB-C', 'Sensor: PixArt PAW3370 (19.000 DPI)', 'Akku: bis zu 70 Stunden', 'Gewicht: 64 g, 100% PTFE-Gleiter'] } },
    { id: '03', category: 'mouse', badge: 'NEW', badgeClass: 'badge--new', price: 2290, oldPrice: null, img: 'img/03.png', fallbackImg: createCroppPlaceholder('mouse', '#16a34a'),
      ua: { title: 'Мишка Apex Ultralight 49g', desc: 'Рекордно легка конструкція 49 г для швидких фліків', specs: ['Вага: 49 г без перфорації', 'Сенсор: PixArt PAW3395 (26 000 DPI)', 'Частота: 1000 / 2000 Гц', 'Оптичні мікроперемикачі'] },
      en: { title: 'Apex Ultralight 49g Mouse', desc: 'Featherweight 49g solid shell for rapid FPS flicks', specs: ['Weight: 49 g solid shell', 'Sensor: PixArt PAW3395 (26,000 DPI)', 'Polling rate: 1000 / 2000 Hz', 'Optical switches'] },
      de: { title: 'Apex Ultralight 49g Maus', desc: 'Federleichte 49g-Konstruktion für FPS', specs: ['Gewicht: 49 g', 'Sensor: PixArt PAW3395 (26.000 DPI)', 'Abfragerate: 1000 / 2000 Hz', 'Optische Schalter'] } },
    { id: '04', category: 'mouse', badge: '-13%', badgeClass: 'badge--sale', price: 2790, oldPrice: 3190, img: 'img/04.png', fallbackImg: createCroppPlaceholder('mouse', '#d91c1c'),
      ua: { title: 'Мишка ViperStrike Pro 8K', desc: 'Частота опитування 8000 Гц, мінімальна затримка 0.125 мс', specs: ['Частота: 8000 Гц HyperPolling', 'Сенсор: Focus Pro 30K Optical', 'Покриття: Soft-Touch', '5 профілів DPI у пам’яті'] },
      en: { title: 'ViperStrike Pro 8K Mouse', desc: 'True 8000 Hz polling rate with 0.125 ms latency', specs: ['Polling rate: 8000 Hz', 'Sensor: Focus Pro 30K Optical', 'Coating: matte anti-slip', 'Onboard memory for 5 profiles'] },
      de: { title: 'ViperStrike Pro 8K Maus', desc: '8000 Hz Abfragerate mit 0,125 ms Latenz', specs: ['Abfragerate: 8000 Hz', 'Sensor: Focus Pro 30K Optical', 'Beschichtung: Matt-Finish', '5 DPI-Profile'] } },
    { id: '05', category: 'mouse', badge: 'PRO', badgeClass: 'badge--pro', price: 3490, oldPrice: null, img: 'img/05.png', fallbackImg: createCroppPlaceholder('mouse', '#7c3aed'),
      ua: { title: 'Мишка Phantom Wireless Carbon', desc: 'Карбоновий композит 45 г, донгл 4K у комплекті', specs: ['Матеріал: вуглепластик (45 г)', '4K Wireless приймач у комплекті', 'Сенсор: PixArt PAW3395 Pro', 'Зарядка USB-C за 45 хв'] },
      en: { title: 'Phantom Wireless Carbon Mouse', desc: 'Carbon composite 45g body with 4K dongle', specs: ['Material: carbon composite (45 g)', '4K Wireless receiver included', 'Sensor: PixArt PAW3395 Pro', 'Fast USB-C charging'] },
      de: { title: 'Phantom Wireless Carbon Maus', desc: 'Carbon-Gehäuse 45g inkl. 4K-Dongle', specs: ['Material: Carbon (45 g)', '4K-Wireless-Empfänger', 'Sensor: PixArt PAW3395 Pro', 'Schnellladung per USB-C'] } },
    { id: '06', category: 'mouse', badge: '-17%', badgeClass: 'badge--sale', price: 999, oldPrice: 1199, img: 'img/06.png', fallbackImg: createCroppPlaceholder('mouse', '#d97706'),
      ua: { title: 'Мишка PulseCore Mini RGB', desc: 'Компактна симетрична форма з контурним RGB', specs: ['Сенсор: PixArt 3327 (12 400 DPI)', 'Підсвітка: 16.8 млн кольорів RGB', '6 програмованих кнопок', 'Вага: 69 г'] },
      en: { title: 'PulseCore Mini RGB Mouse', desc: 'Compact symmetrical shape with wrap-around RGB', specs: ['Sensor: PixArt 3327 (12,400 DPI)', 'Lighting: 16.8M colors RGB', '6 programmable buttons', 'Weight: 69 g'] },
      de: { title: 'PulseCore Mini RGB Maus', desc: 'Kompakte symmetrische Form mit RGB', specs: ['Sensor: PixArt 3327 (12.400 DPI)', 'Beleuchtung: 16,8 Mio. Farben', '6 programmierbare Tasten', 'Gewicht: 69 g'] } },
    { id: '07', category: 'mouse', badge: null, badgeClass: '', price: 1650, oldPrice: null, img: 'img/07.png', fallbackImg: createCroppPlaceholder('mouse', '#0d9488'),
      ua: { title: 'Мишка ErgoGrip MMO 12-Btn', desc: 'Ергономічний корпус з панеллю на 12 бічних кнопок', specs: ['12 механічних бічних клавіш', 'Сенсор: PixArt 3389 (16 000 DPI)', 'Опора під безіменний палець', 'Налаштування у фірмовому ПЗ'] },
      en: { title: 'ErgoGrip MMO 12-Btn Mouse', desc: 'Right-handed ergonomic shell with 12 thumb buttons', specs: ['12 mechanical side buttons', 'Sensor: PixArt 3389 (16,000 DPI)', 'Ergonomic ring-finger rest', 'Custom software profiles'] },
      de: { title: 'ErgoGrip MMO 12-Btn Maus', desc: 'Ergonomische Form mit 12 Daumentasten', specs: ['12 mechanische Seitentasten', 'Sensor: PixArt 3389 (16.000 DPI)', 'Ringfinger-Ablage', 'Software-Profile'] } },
    { id: '08', category: 'mouse', badge: 'NEW', badgeClass: 'badge--new', price: 2090, oldPrice: null, img: 'img/08.png', fallbackImg: createCroppPlaceholder('mouse', '#0284c7'),
      ua: { title: 'Мишка AeroGlide Grey Edition', desc: 'Лімітована серія у графітовому кольорі з гріпсами', specs: ['Сенсор: PixArt PAW3395 (26 000 DPI)', '2 комплекти PTFE ніжок + гріпси', 'Вага: 55 г', 'Перемикачі Huano Blue Shell'] },
      en: { title: 'AeroGlide Grey Edition Mouse', desc: 'Limited graphite edition with extra PTFE skates', specs: ['Sensor: PixArt PAW3395 (26,000 DPI)', '2 sets PTFE skates + grip tapes', 'Weight: 55 g', 'Huano Blue Shell switches'] },
      de: { title: 'AeroGlide Grey Edition Maus', desc: 'Limitierte Graphit-Edition inkl. Grip-Tape', specs: ['Sensor: PixArt PAW3395 (26.000 DPI)', '2 Sets PTFE-Skates + Grip-Tapes', 'Gewicht: 55 g', 'Huano Blue Shell Schalter'] } },

    { id: '09', category: 'keyboard', badge: '-15%', badgeClass: 'badge--sale', price: 2450, oldPrice: 2890, img: 'img/09.png', fallbackImg: createCroppPlaceholder('keyboard', '#d91c1c'),
      ua: { title: 'Клавіатура Mech Pro TKL', desc: 'Механічна TKL, лінійні свічі, індивідуальне RGB', specs: ['Форм-фактор: TKL (87 клавіш)', 'Перемикачі: Red Switch', 'Підсвітка: RGB (18 режимів)', 'Знімний кабель Type-C'] },
      en: { title: 'Mech Pro TKL Keyboard', desc: 'Mechanical TKL, linear switches, per-key RGB', specs: ['Form factor: TKL (87 keys)', 'Switches: linear Red Switches', 'Backlight: RGB (18 modes)', 'Detachable USB-C'] },
      de: { title: 'Mech Pro TKL Tastatur', desc: 'Mechanische TKL-Tastatur, lineare Switches, RGB', specs: ['Formfaktor: TKL (87 Tasten)', 'Schalter: lineare Red Switches', 'Beleuchtung: RGB (18 Modi)', 'Abnehmbares USB-C'] } },
    { id: '10', category: 'keyboard', badge: 'HIT', badgeClass: 'badge--hit', price: 2690, oldPrice: null, img: 'img/10.png', fallbackImg: createCroppPlaceholder('keyboard', '#0284c7'),
      ua: { title: 'Клавіатура HATOR Rockfall 2 Mecha', desc: 'Змащені перемикачі Aurum Orange, подвійна шумоізоляція', specs: ['Свічі: HATOR Aurum Orange', 'Кейкапи: PBT Double-Shot', 'Подвійна шумоізоляція корпусу', '100% Anti-Ghosting'] },
      en: { title: 'HATOR Rockfall 2 Mecha Keyboard', desc: 'Factory-lubed Aurum Orange switches with sound dampening', specs: ['Switches: HATOR Aurum Orange', 'Keycaps: PBT Double-Shot', 'Dual-layer acoustic foam', '100% Anti-Ghosting'] },
      de: { title: 'HATOR Rockfall 2 Mecha Tastatur', desc: 'Vorgeschmierte Aurum Orange Switches mit Dämmung', specs: ['Schalter: HATOR Aurum Orange', 'Tastenkappen: PBT Double-Shot', 'Doppellagige Gehäusedämmung', '100% Anti-Ghosting'] } },
    { id: '11', category: 'keyboard', badge: 'NEW', badgeClass: 'badge--new', price: 2990, oldPrice: null, img: 'img/11.png', fallbackImg: createCroppPlaceholder('keyboard', '#16a34a'),
      ua: { title: 'Клавіатура Compact 65% Wireless', desc: 'Формат 65%, Hot-Swap та робота по Bluetooth / 2.4G', specs: ['Формат: 65% (68 клавіш)', 'Hot-Swap: швидка заміна свічів', '3 режими: 2.4G / BT 5.1 / USB-C', 'Акумулятор: 4000 мАг'] },
      en: { title: 'Compact 65% Wireless Keyboard', desc: 'Ultra-compact 65% layout with Hot-Swap and tri-mode', specs: ['Layout: 65% (68 keys)', 'Hot-Swap: 3/5-pin sockets', 'Tri-mode: 2.4G / BT 5.1 / USB-C', 'Battery: 4000 mAh'] },
      de: { title: 'Compact 65% Wireless Tastatur', desc: '65%-Layout mit Hot-Swap und Tri-Mode-Funk', specs: ['Layout: 65% (68 Tasten)', 'Hot-Swap: 3/5-Pin Sockel', 'Tri-Mode: 2,4G / BT 5.1 / USB-C', 'Akku: 4000 mAh'] } },
    { id: '12', category: 'keyboard', badge: '-10%', badgeClass: 'badge--sale', price: 3590, oldPrice: 3990, img: 'img/12.png', fallbackImg: createCroppPlaceholder('keyboard', '#7c3aed'),
      ua: { title: 'Клавіатура CyberBoard 75% Gasket', desc: 'Gasket Mount, металевий ролер гучності, OLED-екран', specs: ['Gasket Mount з силіконом', 'Алюмінієвий ролер гучності', 'Вбудований OLED-дисплей', 'Змащені стабілізатори'] },
      en: { title: 'CyberBoard 75% Gasket Keyboard', desc: 'Gasket Mount build with rotary knob and OLED screen', specs: ['Silicone Gasket Mount', 'CNC rotary volume knob', 'Built-in status OLED display', 'Pre-lubed stabilizers'] },
      de: { title: 'CyberBoard 75% Gasket Tastatur', desc: 'Gasket-Mount mit Drehregler und OLED-Display', specs: ['Silikon-Gasket-Mount', 'Aluminium-Drehregler', 'OLED-Statusdisplay', 'Vorgeschmierte Stabilisatoren'] } },
    { id: '13', category: 'keyboard', badge: null, badgeClass: '', price: 2190, oldPrice: null, img: 'img/13.png', fallbackImg: createCroppPlaceholder('keyboard', '#d97706'),
      ua: { title: 'Клавіатура FullSize Titan RGB', desc: 'Повнорозмірна 104 клавіші з магнітною підставкою', specs: ['Формат: Full-Size (104 клавіші)', 'Магнітна підставка під зап’ястя', 'Захист від пролиття рідини', 'Ресурс: 70 млн натискань'] },
      en: { title: 'FullSize Titan RGB Keyboard', desc: 'Full 104-key layout with magnetic wrist rest', specs: ['Layout: Full-Size (104 keys)', 'Detachable magnetic wrist rest', 'Spill-resistant design', '70M keystroke lifespan'] },
      de: { title: 'FullSize Titan RGB Tastatur', desc: '104 Tasten mit magnetischer Handballenauflage', specs: ['Layout: Full-Size (104 Tasten)', 'Magnetische Handballenauflage', 'Spritzwassergeschützt', '70 Mio. Anschläge'] } },
    { id: '14', category: 'keyboard', badge: null, badgeClass: '', price: 2850, oldPrice: null, img: 'img/14.png', fallbackImg: createCroppPlaceholder('keyboard', '#0284c7'),
      ua: { title: 'Клавіатура LowProfile Slim Air', desc: 'Тонкий алюмінієвий корпус 18 мм і низькопрофільні свічі', specs: ['Товщина корпусу: 18 мм', 'Низькопрофільні свічі Choc Red', 'Кейкапи з олеофобним покриттям', 'Режими Windows та macOS'] },
      en: { title: 'LowProfile Slim Air Keyboard', desc: 'Ultra-thin 18mm aluminum chassis with low-profile switches', specs: ['Chassis height: 18 mm', 'Low-profile Choc Red switches', 'Oil-resistant keycaps', 'Windows & macOS toggle'] },
      de: { title: 'LowProfile Slim Air Tastatur', desc: '18mm-Aluminiumgehäuse mit flachen Switches', specs: ['Gehäusehöhe: 18 mm', 'Flache Choc Red Switches', 'Ölabweisende Tastenkappen', 'Windows & macOS'] } },
    { id: '15', category: 'keyboard', badge: 'PRO', badgeClass: 'badge--pro', price: 4190, oldPrice: null, img: 'img/15.png', fallbackImg: createCroppPlaceholder('keyboard', '#d91c1c'),
      ua: { title: 'Клавіатура HallEffect Magnetic 60%', desc: 'Магнітні перемикачі з Rapid Trigger (0.1–4.0 мм)', specs: ['Rapid Trigger без затримки', 'Регулювання ходу від 0.1 мм', 'Частота опитування: 8000 Гц', 'Литий алюмінієвий корпус CNC'] },
      en: { title: 'HallEffect Magnetic 60% Keyboard', desc: 'Hall-Effect switches with Rapid Trigger (0.1–4.0mm)', specs: ['Instant Rapid Trigger reset', 'Actuation from 0.1 mm', 'True 8000 Hz polling rate', 'CNC aluminum case'] },
      de: { title: 'HallEffect Magnetic 60% Tastatur', desc: 'Magnetische Switches mit Rapid Trigger (0,1–4,0mm)', specs: ['Rapid-Trigger-Auslösung', 'Auslösepunkt ab 0,1 mm', '8000 Hz Abfragerate', 'CNC-Aluminiumgehäuse'] } },
    { id: '16', category: 'keyboard', badge: 'NEW', badgeClass: 'badge--new', price: 1150, oldPrice: null, img: 'img/16.png', fallbackImg: createCroppPlaceholder('keyboard', '#0d9488'),
      ua: { title: 'Макропад NumPad Macro Deck', desc: 'Програмований блок на 21 клавішу для стримінгу та біндів', specs: ['21 механічна клавіша Hot-Swap', '3 програмовані енкодери', 'Вбудована пам’ять макросів', 'Знімний кабель USB-C'] },
      en: { title: 'NumPad Macro Deck Keypad', desc: '21-key programmable macropad for streaming and binds', specs: ['21 Hot-Swap mechanical keys', '3 programmable rotary encoders', 'Onboard macro storage', 'Detachable USB-C cable'] },
      de: { title: 'NumPad Macro Deck Tastenfeld', desc: 'Programmierbares 21-Tasten-Macropad', specs: ['21 Hot-Swap Tasten', '3 programmierbare Drehregler', 'Interner Makrospeicher', 'Abnehmbares USB-C-Kabel'] } },

    { id: '17', category: 'headset', badge: 'NEW', badgeClass: 'badge--new', price: 1890, oldPrice: null, img: 'img/17.png', fallbackImg: createCroppPlaceholder('headset', '#d91c1c'),
      ua: { title: 'Гарнітура HyperSound 7.1', desc: 'Об’ємний звук 7.1, динаміки 50 мм, знімний мікрофон', specs: ['Звук: віртуальний 7.1 Surround', 'Динаміки: 50 мм неодимові', 'Мікрофон із шумозаглушенням', 'Амбушюри з ефектом пам’яті'] },
      en: { title: 'HyperSound 7.1 Headset', desc: '7.1 surround sound, 50mm drivers, detachable mic', specs: ['Audio: virtual 7.1 Surround', 'Drivers: 50 mm neodymium', 'Detachable noise-cancelling mic', 'Memory foam ear cushions'] },
      de: { title: 'HyperSound 7.1 Headset', desc: '7.1 Surround-Sound, 50mm-Treiber, abnehmbares Mikrofon', specs: ['Klang: virtueller 7.1 Surround', 'Treiber: 50 mm Neodym', 'Mikrofon mit Geräuschunterdrückung', 'Memory-Schaum-Ohrpolster'] } },
    { id: '18', category: 'headset', badge: '-13%', badgeClass: 'badge--sale', price: 2790, oldPrice: 3190, img: 'img/18.png', fallbackImg: createCroppPlaceholder('headset', '#0284c7'),
      ua: { title: 'Гарнітура HATOR Hypergang 2 Wireless', desc: 'Бездротова 2.4 ГГц із мінімальною затримкою', specs: ['2.4 ГГц + Bluetooth 5.3 + кабель', 'Динаміки: 53 мм Hi-Fi рівня', 'Автономність: до 45 годин', '2 пари амбушюр у комплекті'] },
      en: { title: 'HATOR Hypergang 2 Wireless Headset', desc: 'Low-latency 2.4 GHz wireless with fabric earpads', specs: ['2.4 GHz + Bluetooth 5.3 + wired', 'Drivers: 53 mm Hi-Fi tuned', 'Battery: up to 45 hours', '2 pairs of earpads included'] },
      de: { title: 'HATOR Hypergang 2 Wireless Headset', desc: '2,4 GHz Wireless-Headset mit Stoff-Ohrpolstern', specs: ['2,4 GHz + Bluetooth 5.3 + Kabel', 'Treiber: 53 mm Hi-Fi', 'Akkulaufzeit: bis 45 Stunden', '2 Paar Ohrpolster inkl.'] } },
    { id: '19', category: 'headset', badge: null, badgeClass: '', price: 2350, oldPrice: null, img: 'img/19.png', fallbackImg: createCroppPlaceholder('headset', '#16a34a'),
      ua: { title: 'Гарнітура AcousticPro Studio 53mm', desc: 'Точне позиціонування кроків, металеве оголів’я', specs: ['Динаміки: 53 мм композитні', 'Міцна алюмінієва рама чашок', 'Пульт на плетеному кабелі', 'Сумісність: PC, PS5, Xbox'] },
      en: { title: 'AcousticPro Studio 53mm Headset', desc: 'Pinpoint footstep audio with reinforced metal frame', specs: ['Drivers: 53 mm composite', 'Reinforced aluminum frame', 'In-line volume controller', 'PC, PS5, Xbox compatible'] },
      de: { title: 'AcousticPro Studio 53mm Headset', desc: 'Präzise Schrittortung mit Metallbügel', specs: ['Treiber: 53 mm Verbundmembran', 'Aluminium-Bügelrahmen', 'Kabelfernbedienung', 'PC, PS5, Xbox'] } },
    { id: '20', category: 'headset', badge: '-15%', badgeClass: 'badge--sale', price: 1490, oldPrice: 1750, img: 'img/20.png', fallbackImg: createCroppPlaceholder('headset', '#d97706'),
      ua: { title: 'Гарнітура AirLite 240g Gaming', desc: 'Надлегка вага 240 г для багатогодинних ігор', specs: ['Вага: всього 240 г', 'Дихаючі амбушюри AirMesh', 'Поворотний мікрофон Flip-to-Mute', '3.5 мм + перехідник для ПК'] },
      en: { title: 'AirLite 240g Gaming Headset', desc: 'Ultralight 240g frame with breathable mesh cushions', specs: ['Weight: only 240 g', 'Breathable AirMesh cushions', 'Flip-to-mute boom mic', '3.5 mm + PC splitter'] },
      de: { title: 'AirLite 240g Gaming-Headset', desc: 'Ultraleichtes 240g-Gestell mit Netz-Ohrpolstern', specs: ['Gewicht: 240 g', 'Atmungsaktive AirMesh-Polster', 'Flip-to-Mute Mikrofon', '3,5-mm-Klinke + Splitter'] } },
    { id: '21', category: 'headset', badge: 'PRO', badgeClass: 'badge--pro', price: 3190, oldPrice: null, img: 'img/21.png', fallbackImg: createCroppPlaceholder('headset', '#7c3aed'),
      ua: { title: 'Гарнітура DualMode BT + 2.4GHz', desc: 'Одночасне підключення до ПК та смартфона з ANC', specs: ['Мікс звуку 2.4 ГГц + Bluetooth', 'Активне шумозаглушення ANC', 'Знімний конденсаторний мікрофон', '15 хв зарядки = 6 год гри'] },
      en: { title: 'DualMode BT + 2.4GHz Headset', desc: 'Simultaneous PC + phone audio mixing with ANC', specs: ['2.4 GHz + Bluetooth audio mix', 'Active Noise Cancellation (ANC)', 'Detachable condenser mic', '15 mins charge = 6 hrs play'] },
      de: { title: 'DualMode BT + 2.4GHz Headset', desc: 'Gleichzeitiges PC- & Smartphone-Audio mit ANC', specs: ['2,4 GHz + Bluetooth Audio-Mix', 'Aktive Geräuschunterdrückung', 'Abnehmbares Kondensatormikrofon', '15 Min. = 6 Std. Spielzeit'] } },
    { id: '22', category: 'headset', badge: null, badgeClass: '', price: 1190, oldPrice: null, img: 'img/22.png', fallbackImg: createCroppPlaceholder('headset', '#0d9488'),
      ua: { title: 'Навушники In-Ear Pro Esports', desc: 'Внутрішньоканальні турнірні з подвійним драйвером', specs: ['Динамічний + арматурний драйвер', 'Знімний мікрофон на штанзі', '3 розміри амбушюр у наборі', 'Жорсткий кейс у комплекті'] },
      en: { title: 'In-Ear Pro Esports Earphones', desc: 'Tournament dual-driver gaming IEMs with boom mic', specs: ['Dynamic + balanced armature', 'Detachable boom microphone', '3 sizes of ear tips', 'Hard travel carrying case'] },
      de: { title: 'In-Ear Pro Esports Kopfhörer', desc: 'Turnier-In-Ear-Kopfhörer mit Dual-Treiber', specs: ['Hybrid-Dual-Treiber', 'Abnehmbares Galgenmikrofon', '3 Größen Ohrstöpsel', 'Transport-Etui inklusive'] } },
    { id: '23', category: 'headset', badge: null, badgeClass: '', price: 1690, oldPrice: null, img: 'img/23.png', fallbackImg: createCroppPlaceholder('headset', '#d91c1c'),
      ua: { title: 'Гарнітура BassCore RGB Surround', desc: 'Потужні баси 50 мм, динамічне RGB чашок, USB', specs: ['Вбудована USB звукова карта 7.1', 'Динамічне RGB-підсвічування', 'Саморегульоване оголів’я', 'Плетений кабель 2.2 м'] },
      en: { title: 'BassCore RGB Surround Headset', desc: 'Punchy 50mm bass with dynamic RGB earcups', specs: ['Built-in 7.1 USB sound card', 'Dynamic RGB illumination', 'Self-adjusting headband', '2.2 m braided cable'] },
      de: { title: 'BassCore RGB Surround Headset', desc: '50mm-Bässe mit dynamischer RGB-Beleuchtung', specs: ['Integrierte 7.1 USB-Soundkarte', 'Dynamische RGB-Beleuchtung', 'Selbstanpassendes Kopfband', '2,2 m geflochtenes Kabel'] } },

    { id: '24', category: 'pad', badge: null, badgeClass: '', price: 499, oldPrice: null, img: 'img/24.png', fallbackImg: createCroppPlaceholder('pad', '#111111'),
      ua: { title: 'Килимок Control XL', desc: 'Формат XL 900×400 мм, прошиті краї, нековзна база', specs: ['Розмір: 900 × 400 × 4 мм', 'Поверхня: текстурована Control', 'Натуральний каучук знизу', 'Посилений оверлок країв'] },
      en: { title: 'Control XL Mousepad', desc: 'XL 900×400mm deskmat, non-slip base, stitched edges', specs: ['Size: 900 × 400 × 4 mm', 'Textured Control weave', 'Non-slip natural rubber', 'Reinforced stitched edges'] },
      de: { title: 'Control XL Mauspad', desc: 'XL-Format 900×400mm, rutschfest, vernähte Ränder', specs: ['Maße: 900 × 400 × 4 mm', 'Texturiertes Control-Gewebe', 'Naturkautschuk-Unterseite', 'Verstärkte Ziernaht'] } },
    { id: '25', category: 'pad', badge: '-18%', badgeClass: 'badge--sale', price: 699, oldPrice: 849, img: 'img/25.png', fallbackImg: createCroppPlaceholder('pad', '#d91c1c'),
      ua: { title: 'Килимок Speed XXL Deskmat 900x400', desc: 'Гладке покриття Speed із водовідштовхуванням', specs: ['Водовідштовхувальна тканина Speed', 'Товщина: 4 мм', 'Прошивка врівень з поверхнею', 'Розмір: 900 × 400 × 4 мм'] },
      en: { title: 'Speed XXL Deskmat 900x400', desc: 'Ultra-smooth water-repellent Speed glide surface', specs: ['Water-repellent Speed weave', 'Thickness: 4 mm', 'Flush stitched borders', 'Size: 900 × 400 × 4 mm'] },
      de: { title: 'Speed XXL Deskmat 900x400', desc: 'Wasserabweisende Speed-Oberfläche', specs: ['Wasserabweisendes Speed-Gewebe', 'Stärke: 4 mm', 'Flach vernähte Ränder', 'Maße: 900 × 400 × 4 mm'] } },
    { id: '26', category: 'pad', badge: 'NEW', badgeClass: 'badge--new', price: 1990, oldPrice: null, img: 'img/26.png', fallbackImg: createCroppPlaceholder('pad', '#0284c7'),
      ua: { title: 'Скляний килимок GlassPad Pro', desc: 'Загартоване мікротравлене скло 450×400 мм', specs: ['Загартоване алюмосилікатне скло', 'Розмір: 450 × 400 × 3.2 мм', 'Силіконова основа по всій площі', 'Не зношується з часом'] },
      en: { title: 'GlassPad Pro Tempered Mat', desc: 'Micro-etched tempered glass 450×400mm pad', specs: ['Tempered aluminosilicate glass', 'Size: 450 × 400 × 3.2 mm', 'Full-coverage silicone base', 'Zero surface wear'] },
      de: { title: 'GlassPad Pro Glas-Mauspad', desc: 'Mikrogeätztes Hartglas-Pad 450×400mm', specs: ['Gehärtetes Alumosilikatglas', 'Maße: 450 × 400 × 3,2 mm', 'Vollflächige Silikon-Basis', 'Kein Oberflächenverschleiß'] } },
    { id: '27', category: 'pad', badge: '-12%', badgeClass: 'badge--sale', price: 2190, oldPrice: 2490, img: 'img/27.png', fallbackImg: createCroppPlaceholder('mic', '#d91c1c'),
      ua: { title: 'Мікрофон StreamCast USB Studio', desc: 'Кардіоїдний конденсаторний мікрофон для стримінгу', specs: ['Спрямованість: кардіоїда', 'Сенсорна кнопка Mute зверху', 'Регулятор Gain + вихід 3.5 мм', 'Металева підставка + поп-фільтр'] },
      en: { title: 'StreamCast USB Studio Microphone', desc: 'Cardioid condenser microphone for streaming & Discord', specs: ['Cardioid polar pattern', 'Top tap-to-mute sensor', 'Gain dial + headphone jack', 'Metal desk stand + pop filter'] },
      de: { title: 'StreamCast USB Studio-Mikrofon', desc: 'Nieren-Kondensatormikrofon für Streaming', specs: ['Richtcharakteristik: Niere', 'Tap-to-Mute-Taste oben', 'Gain-Regler + Kopfhörerausgang', 'Metallständer + Popfilter'] } },
    { id: '28', category: 'pad', badge: null, badgeClass: '', price: 450, oldPrice: null, img: 'img/28.png', fallbackImg: createCroppPlaceholder('stand', '#16a34a'),
      ua: { title: 'Тримач кабелю FlexArm Mouse Bungee', desc: 'Пружинний тримач кабелю миші без опору', specs: ['Гнучка сталева пружина', 'Важка основа 380 г з присосками', 'Для будь-яких паракорд-кабелів', 'Компактний дизайн'] },
      en: { title: 'FlexArm Mouse Bungee Holder', desc: 'Spring-loaded cable arm for drag-free mouse movement', specs: ['Flexible steel spring arm', 'Weighted 380 g base', 'Fits all paracord cables', 'Compact footprint'] },
      de: { title: 'FlexArm Mouse Bungee Halter', desc: 'Gefederter Kabelhalter für kabelloses Gefühl', specs: ['Flexible Stahlfeder', 'Beschwerter 380 g Standfuß', 'Für alle Paracord-Kabel', 'Kompaktes Design'] } },
    { id: '29', category: 'pad', badge: null, badgeClass: '', price: 790, oldPrice: null, img: 'img/29.png', fallbackImg: createCroppPlaceholder('keyboard', '#7c3aed'),
      ua: { title: 'Набір кейкапів PBT Double-Shot', desc: '135 PBT-ковпачків з українською та англійською розкладкою', specs: ['Товстий PBT пластик 1.5 мм', 'Профіль: Cherry Profile', 'Для 60% / 65% / TKL / Full-Size', 'Пулер у комплекті'] },
      en: { title: 'PBT Double-Shot Keycaps Set', desc: '135 thick durable PBT keycaps with UA/EN legends', specs: ['1.5 mm thick PBT plastic', 'Ergonomic Cherry Profile', 'Fits 60% / 65% / TKL / Full-Size', 'Keycap puller included'] },
      de: { title: 'PBT Double-Shot Keycaps Set', desc: '135 langlebige PBT-Tastenkappen inkl. Puller', specs: ['1,5 mm starker PBT-Kunststoff', 'Cherry-Profil', 'Für 60% / 65% / TKL / Full-Size', 'Keycap-Puller enthalten'] } },
    { id: '30', category: 'pad', badge: 'NEW', badgeClass: 'badge--new', price: 890, oldPrice: null, img: 'img/30.png', fallbackImg: createCroppPlaceholder('stand', '#d91c1c'),
      ua: { title: 'Підставка RGB Headset Stand Hub', desc: 'Алюмінієва підставка з 2 портами USB 3.0 та RGB', specs: ['2 порти USB 3.0', '9 режимів RGB-підсвічування', 'М’яка гумова накладка зверху', 'Обважнена стійка платформа'] },
      en: { title: 'RGB Headset Stand Hub', desc: 'Aluminum headphone stand with 2× USB 3.0 hub ports', specs: ['2× USB 3.0 hub ports', '9 RGB lighting modes', 'Soft rubberized cradle', 'Weighted non-slip base'] },
      de: { title: 'RGB Headset Stand Hub', desc: 'Aluminium-Kopfhörerständer mit 2× USB 3.0 Hub', specs: ['2× USB 3.0 Anschlüsse', '9 RGB-Beleuchtungsmodi', 'Weiche gummierte Auflage', 'Beschwerte Standbasis'] } }
];

const translations = {
    ua: {
        currency: 'UAH',
        search_placeholder: 'Шукати',
        header_account: 'Акаунт',
        header_wishlist: 'Обране',
        header_cart: 'Кошик',
        nav_catalog: 'КАТАЛОГ',
        nav_mice: 'МИШКИ',
        nav_keyboards: 'КЛАВІАТУРИ',
        nav_headsets: 'ГАРНІТУРИ',
        nav_accessories: 'АКСЕСУАРИ',
        nav_about: 'ПРО НАС',
        nav_support: 'ПІДТРИМКА',
        nav_software: 'СОФТ',
        side_peripherals: 'ПЕРИФЕРІЯ',
        side_all: 'Побачити все',
        side_mice: 'Мишки',
        side_keyboards: 'Клавіатури',
        side_headsets: 'Гарнітури',
        side_sale: 'Розпродаж',
        side_acc: 'АКСЕСУАРИ',
        side_inspired: 'GET INSPIRED',
        sale_label: 'Розпродаж',
        sort_default: 'Сортувати: за замовчуванням',
        sort_asc: 'Ціна: від нижчої до вищої',
        sort_desc: 'Ціна: від вищої до нижчої',
        add_to_cart: '+ У КОШИК',
        cart_title: 'КОШИК',
        cart_clear: 'Очистити',
        delivery_left: 'До безкоштовної доставки:',
        delivery_free: 'Вітаємо! <strong>Доставка безкоштовна</strong>',
        cart_empty: 'Кошик порожній',
        wishlist_empty: 'Список обраного порожній',
        promo_placeholder: 'Промокод (GEAR10)',
        discount_label: 'Знижка за промокодом:',
        total_label: 'ДО СПЛАТИ:',
        name_placeholder: 'Ваше ім\'я',
        order_btn: 'ОФОРМИТИ ЗАМОВЛЕННЯ',
        acc_desc: 'Увійдіть у профіль PC GEAR Club, щоб зберігати обрані товари та відстежувати замовлення.',
        acc_pass: 'Пароль',
        acc_login: 'УВІЙТИ',
        acc_done: 'Вітаємо, <strong>{email}</strong>! Ви успішно увійшли в PC GEAR Club.',
        about_heading: 'ПРО МАГАЗИН PC GEAR',
        about_lead: 'PC Gear Store — спеціалізований магазин ігрової периферії та аксесуарів для кіберспорту, стримінгу та щоденної роботи за ПК.',
        about_c1_title: 'Офіційна гарантія',
        about_c1_text: 'На всю продукцію діє повна гарантійна підтримка 24 місяці з швидкою заміною у разі заводського дефекту.',
        about_c2_title: 'Перевірена якість',
        about_c2_text: 'Сенсори PixArt, механічні свічі з ресурсом 80 млн натискань та акустичні системи формату 7.1.',
        about_c3_title: 'Швидка доставка',
        about_c3_text: 'Відправка замовлень по всій Україні в день оформлення. Безкоштовна доставка при сумі від 3 000 UAH.',
        support_heading: 'ПІДТРИМКА ТА ГАРАНТІЯ',
        support_c1_title: 'Сервісний центр',
        support_c1_hours: 'Графік роботи: Пн–Пт з 09:00 до 19:00',
        support_c1_hotline: 'Гаряча лінія:',
        support_c1_note: 'Для звернення за гарантією достатньо номера замовлення або чеку покупки.',
        support_c2_title: 'Задати питання',
        support_contact_ph: 'Телефон або Telegram',
        support_msg_ph: 'Опишіть ваше питання...',
        support_send: 'НАДІСЛАТИ ЗАПИТ',
        soft_heading: 'ФІРМОВИЙ СОФТ ТА ДРАЙВЕРИ',
        soft_lead: 'Завантажуйте утиліти для налаштування DPI, макросів, еквалайзера та RGB-підсвічування.',
        soft_c1_text: 'Налаштування частоти опитування 1000 Гц, профілів DPI та перепризначення кнопок миші.',
        soft_c2_text: 'Редактор RGB-ефектів, запис макросів та оновлення прошивки клавіатури.',
        soft_c3_text: '10-смуговий еквалайзер, віртуальний об\'ємний звук 7.1 та шумозаглушення мікрофона.',
        soft_dl1: 'ЗАВАНТАЖИТИ (18 МБ)',
        soft_dl2: 'ЗАВАНТАЖИТИ (24 МБ)',
        soft_dl3: 'ЗАВАНТАЖИТИ (31 МБ)',
        footer_text: 'PC Gear Store // Виконав: Царенко Андрій, група 35',
        toast_added: 'Додано в кошик:',
        toast_wish_add: 'Додано в обране',
        toast_wish_rem: 'Видалено з обраного',
        toast_cleared: 'Кошик очищено',
        toast_promo_ok: 'Промокод застосовано!',
        toast_phone_err: 'Введіть номер телефону!',
        toast_support_err: 'Заповніть контакт та повідомлення',
        toast_download: 'Завантаження:',
        promo_10: 'Знижка 10% за промокодом GEAR10',
        promo_200: 'Знижка 200 UAH за промокодом SALE200',
        promo_invalid: 'Невірний промокод (спробуйте GEAR10 або SALE200)',
        default_buyer: 'Покупець',
        order_done: '<strong>Замовлення оформлено!</strong><br>Дякуємо, {name}. Сума: {total}. Очікуйте дзвінок на {phone}.',
        support_done: '<strong>Запит прийнято!</strong><br>{name}, ми зв\'яжемося з вами за контактом {contact}.'
    },
    en: {
        currency: 'UAH',
        search_placeholder: 'Search',
        header_account: 'Account',
        header_wishlist: 'Wishlist',
        header_cart: 'Cart',
        nav_catalog: 'CATALOG',
        nav_mice: 'MICE',
        nav_keyboards: 'KEYBOARDS',
        nav_headsets: 'HEADSETS',
        nav_accessories: 'ACCESSORIES',
        nav_about: 'ABOUT US',
        nav_support: 'SUPPORT',
        nav_software: 'SOFTWARE',
        side_peripherals: 'PERIPHERALS',
        side_all: 'View all',
        side_mice: 'Mice',
        side_keyboards: 'Keyboards',
        side_headsets: 'Headsets',
        side_sale: 'Sale',
        side_acc: 'ACCESSORIES',
        side_inspired: 'GET INSPIRED',
        sale_label: 'Sale',
        sort_default: 'Sort by: Default',
        sort_asc: 'Price: Low to High',
        sort_desc: 'Price: High to Low',
        add_to_cart: '+ ADD TO CART',
        cart_title: 'CART',
        cart_clear: 'Clear',
        delivery_left: 'Until free shipping:',
        delivery_free: 'Congrats! <strong>Free shipping unlocked</strong>',
        cart_empty: 'Your cart is empty',
        wishlist_empty: 'Your wishlist is empty',
        promo_placeholder: 'Promo code (GEAR10)',
        discount_label: 'Promo discount:',
        total_label: 'TOTAL:',
        name_placeholder: 'Your name',
        order_btn: 'PLACE ORDER',
        acc_desc: 'Sign in to PC GEAR Club to save favorite gear and track your orders.',
        acc_pass: 'Password',
        acc_login: 'SIGN IN',
        acc_done: 'Welcome back, <strong>{email}</strong>!',
        about_heading: 'ABOUT PC GEAR',
        about_lead: 'PC Gear Store is a dedicated gaming peripherals shop built for esports, streaming, and everyday PC performance.',
        about_c1_title: 'Official Warranty',
        about_c1_text: 'All devices include a full 24-month warranty with fast replacement in case of defects.',
        about_c2_title: 'Proven Hardware',
        about_c2_text: 'PixArt optical sensors, 80M-click mechanical switches, and immersive 7.1 drivers.',
        about_c3_title: 'Fast Delivery',
        about_c3_text: 'Same-day dispatch. Free shipping on orders over 3 000 UAH.',
        support_heading: 'SUPPORT & WARRANTY',
        support_c1_title: 'Service Center',
        support_c1_hours: 'Working hours: Mon–Fri, 09:00 – 19:00',
        support_c1_hotline: 'Hotline:',
        support_c1_note: 'Only your order number or receipt is required for warranty service.',
        support_c2_title: 'Ask a Question',
        support_contact_ph: 'Phone or Telegram',
        support_msg_ph: 'Describe your question...',
        support_send: 'SEND REQUEST',
        soft_heading: 'SOFTWARE & DRIVERS',
        soft_lead: 'Download utilities to customize DPI stages, macros, EQ profiles, and RGB lighting.',
        soft_c1_text: 'Configure 1000 Hz polling rate, DPI profiles, and mouse button remapping.',
        soft_c2_text: 'RGB lighting editor, macro recorder, and firmware updates for your keyboard.',
        soft_c3_text: '10-band equalizer, virtual 7.1 surround sound, and microphone noise cancellation.',
        soft_dl1: 'DOWNLOAD (18 MB)',
        soft_dl2: 'DOWNLOAD (24 MB)',
        soft_dl3: 'DOWNLOAD (31 MB)',
        footer_text: 'PC Gear Store // Created by: Andrii Tsarenko, Group 35',
        toast_added: 'Added to cart:',
        toast_wish_add: 'Added to wishlist',
        toast_wish_rem: 'Removed from wishlist',
        toast_cleared: 'Cart cleared',
        toast_promo_ok: 'Promo code applied!',
        toast_phone_err: 'Please enter your phone number!',
        toast_support_err: 'Fill in your contact and message',
        toast_download: 'Downloading:',
        promo_10: '10% discount with code GEAR10',
        promo_200: '200 UAH discount with code SALE200',
        promo_invalid: 'Invalid promo code (try GEAR10 or SALE200)',
        default_buyer: 'Customer',
        order_done: '<strong>Order placed!</strong><br>Thank you, {name}. Total: {total}. We will call {phone}.',
        support_done: '<strong>Request received!</strong><br>{name}, we will contact you via {contact}.'
    },
    de: {
        currency: 'UAH',
        search_placeholder: 'Suchen',
        header_account: 'Konto',
        header_wishlist: 'Wunschliste',
        header_cart: 'Warenkorb',
        nav_catalog: 'KATALOG',
        nav_mice: 'MÄUSE',
        nav_keyboards: 'TASTATUREN',
        nav_headsets: 'HEADSETS',
        nav_accessories: 'ZUBEHÖR',
        nav_about: 'ÜBER UNS',
        nav_support: 'SUPPORT',
        nav_software: 'SOFTWARE',
        side_peripherals: 'PERIPHERIE',
        side_all: 'Alle ansehen',
        side_mice: 'Mäuse',
        side_keyboards: 'Tastaturen',
        side_headsets: 'Headsets',
        side_sale: 'Sale',
        side_acc: 'ZUBEHÖR',
        side_inspired: 'GET INSPIRED',
        sale_label: 'Sale',
        sort_default: 'Sortieren: Standard',
        sort_asc: 'Preis: aufsteigend',
        sort_desc: 'Preis: absteigend',
        add_to_cart: '+ IN DEN WARENKORB',
        cart_title: 'WARENKORB',
        cart_clear: 'Leeren',
        delivery_left: 'Bis zum kostenlosen Versand:',
        delivery_free: 'Glückwunsch! <strong>Kostenloser Versand</strong>',
        cart_empty: 'Warenkorb ist leer',
        wishlist_empty: 'Wunschliste ist leer',
        promo_placeholder: 'Gutscheincode (GEAR10)',
        discount_label: 'Gutscheincoderabatt:',
        total_label: 'GESAMT:',
        name_placeholder: 'Ihr Name',
        order_btn: 'BESTELLUNG ABSCHLIESSEN',
        acc_desc: 'Melden Sie sich beim PC GEAR Club an, um Favoriten zu speichern.',
        acc_pass: 'Passwort',
        acc_login: 'ANMELDEN',
        acc_done: 'Willkommen zurück, <strong>{email}</strong>!',
        about_heading: 'ÜBER PC GEAR',
        about_lead: 'PC Gear Store ist ein Fachgeschäft für Gaming-Peripherie und Zubehör.',
        about_c1_title: 'Offizielle Garantie',
        about_c1_text: '24 Monate Garantie mit schnellem Austausch bei Herstellungsfehlern.',
        about_c2_title: 'Geprüfte Qualität',
        about_c2_text: 'PixArt-Sensoren, mechanische Switches und 7.1-Audiosysteme.',
        about_c3_title: 'Schnelle Lieferung',
        about_c3_text: 'Versand am selben Tag. Kostenlos ab 3 000 UAH.',
        support_heading: 'SUPPORT & GARANTIE',
        support_c1_title: 'Servicezentrum',
        support_c1_hours: 'Öffnungszeiten: Mo–Fr 09:00 – 19:00 Uhr',
        support_c1_hotline: 'Hotline:',
        support_c1_note: 'Für Garantieansprüche genügt Ihre Bestellnummer.',
        support_c2_title: 'Frage stellen',
        support_contact_ph: 'Telefon oder Telegram',
        support_msg_ph: 'Beschreiben Sie Ihr Anliegen...',
        support_send: 'ANFRAGE SENDEN',
        soft_heading: 'SOFTWARE & TREIBER',
        soft_lead: 'Dienstprogramme für DPI, Makros, Equalizer und RGB-Beleuchtung.',
        soft_c1_text: 'Konfiguration von 1000 Hz Polling-Rate und DPI-Profilen.',
        soft_c2_text: 'RGB-Lichteditor, Makro-Rekorder und Firmware-Updates.',
        soft_c3_text: '10-Band-Equalizer und virtueller 7.1-Surround-Sound.',
        soft_dl1: 'HERUNTERLADEN (18 MB)',
        soft_dl2: 'HERUNTERLADEN (24 MB)',
        soft_dl3: 'HERUNTERLADEN (31 MB)',
        footer_text: 'PC Gear Store // Erstellt von: Andrii Tsarenko, Gruppe 35',
        toast_added: 'Hinzugefügt:',
        toast_wish_add: 'Zur Wunschliste hinzugefügt',
        toast_wish_rem: 'Von Wunschliste entfernt',
        toast_cleared: 'Warenkorb geleert',
        toast_promo_ok: 'Gutscheincode angewendet!',
        toast_phone_err: 'Bitte Telefonnummer eingeben!',
        toast_support_err: 'Bitte Kontakt und Nachricht ausfüllen',
        toast_download: 'Herunterladen:',
        promo_10: '10% Rabatt mit Code GEAR10',
        promo_200: '200 UAH Rabatt mit Code SALE200',
        promo_invalid: 'Ungültiger Code (testen Sie GEAR10 oder SALE200)',
        default_buyer: 'Kunde',
        order_done: '<strong>Bestellung aufgegeben!</strong><br>Danke, {name}. Gesamt: {total}. Wir rufen {phone} an.',
        support_done: '<strong>Anfrage erhalten!</strong><br>{name}, wir melden uns über {contact}.'
    }
};

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations.ua[key] || key;
}

function formatPrice(value) {
    return `${value.toLocaleString('uk-UA')} ${t('currency')}`;
}

function getProductById(id) {
    return productsData.find(p => p.id === id);
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const sortMode = document.getElementById('sort-select').value;
    const sorted = [...productsData].sort((a, b) => {
        if (sortMode === 'asc') return a.price - b.price;
        if (sortMode === 'desc') return b.price - a.price;
        return parseInt(a.id) - parseInt(b.id);
    });

    grid.innerHTML = sorted.map((prod, idx) => {
        const loc = prod[currentLang] || prod.ua;
        const isSale = Boolean(prod.oldPrice);
        const isWished = wishlistIds.includes(prod.id);
        const badgeHtml = prod.badge ? `<span class="badge ${prod.badgeClass}">${prod.badge}</span>` : '';
        const oldPriceHtml = isSale ? `<span class="old-price">${formatPrice(prod.oldPrice)}</span>` : '';
        const saleSubHtml = isSale ? `<span class="sale-tag-text">${t('sale_label')}</span>` : '';
        const fallbackAttr = prod.fallbackImg ? `data-fallback="${prod.fallbackImg}" onerror="this.onerror=null;this.src=this.dataset.fallback;"` : '';
        const delay = Math.min(idx * 22, 300);

        return `
            <article class="card" data-id="${prod.id}" data-category="${prod.category}" data-sale="${isSale}" data-badge="${prod.badge || ''}" style="animation-delay: ${delay}ms">
                <div class="card__media" data-modal-open>
                    ${badgeHtml}
                    <button type="button" class="wishlist-btn ${isWished ? 'active' : ''}" data-wish-toggle="${prod.id}" title="Обране">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                    <img src="${prod.img}" ${fallbackAttr} alt="${loc.title}">
                </div>

                <div class="card__footer">
                    <div class="card__meta">
                        <h3 class="card__title" data-modal-open>${loc.title}</h3>
                        <div class="card__price-row">
                            <span class="price ${isSale ? 'price--sale' : ''}">${formatPrice(prod.price)}</span>
                            ${oldPriceHtml}
                        </div>
                        ${saleSubHtml}
                    </div>

                    <button type="button" class="card__bag-btn" data-quick-add="${prod.id}" title="${t('add_to_cart')}">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                            <path d="M6 7h12l1 13H5L6 7z"></path>
                            <path d="M9 7V5a3 3 0 0 1 6 0v2"></path>
                            <line x1="12" y1="11" x2="12" y2="16"></line>
                            <line x1="9.5" y1="13.5" x2="14.5" y2="13.5"></line>
                        </svg>
                    </button>
                </div>
            </article>
        `;
    }).join('');

    filterCards();
}

function setActiveFilter(filterValue) {
    currentFilter = filterValue;

    document.querySelectorAll('.sidebar-link, .sidebar-heading-btn').forEach(el => {
        el.classList.toggle('active', el.dataset.filter === filterValue);
    });

    document.querySelectorAll('.cropp-nav .nav-link[data-cat]').forEach(el => {
        el.classList.toggle('active', el.dataset.cat === filterValue);
    });

    const labelMap = {
        all: 'side_all',
        mouse: 'side_mice',
        keyboard: 'side_keyboards',
        headset: 'side_headsets',
        pad: 'side_acc',
        sale: 'side_sale',
        hit: 'side_inspired'
    };
    const labelEl = document.getElementById('active-category-label');
    if (labelEl) labelEl.innerText = t(labelMap[filterValue] || 'side_all');

    filterCards();
}

function filterCards() {
    let visibleCount = 0;
    document.querySelectorAll('.card').forEach(card => {
        const prod = getProductById(card.dataset.id);
        const loc = prod ? (prod[currentLang] || prod.ua) : { title: '', desc: '' };

        let matchCat = true;
        if (currentFilter === 'sale') matchCat = card.dataset.sale === 'true';
        else if (currentFilter === 'hit') matchCat = card.dataset.badge === 'HIT' || card.dataset.badge === 'PRO';
        else if (currentFilter !== 'all') matchCat = card.dataset.category === currentFilter;

        const matchSearch = !currentSearch ||
            loc.title.toLowerCase().includes(currentSearch) ||
            loc.desc.toLowerCase().includes(currentSearch);

        const isVisible = matchCat && matchSearch;
        card.classList.toggle('hidden', !isVisible);

        if (isVisible) {
            card.style.animation = 'none';
            void card.offsetWidth;
            card.style.animation = '';
            card.style.animationDelay = `${Math.min(visibleCount * 24, 300)}ms`;
            visibleCount++;
        }
    });

    const countBadge = document.getElementById('catalog-count');
    if (countBadge) countBadge.innerText = visibleCount;
}

function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'ua';
    localStorage.setItem('pc_gear_lang', currentLang);
    document.documentElement.lang = currentLang === 'ua' ? 'uk' : currentLang;

    const flagEl = document.getElementById('flag-badge');
    if (flagEl) flagEl.dataset.code = currentLang;

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[currentLang][key]) {
            el.innerText = translations[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (translations[currentLang][key]) {
            el.placeholder = translations[currentLang][key];
        }
    });

    renderProducts();
    setActiveFilter(currentFilter);
    renderWishlist();

    document.querySelectorAll('.cart-item').forEach(item => {
        const prod = getProductById(item.dataset.id);
        if (prod) {
            const loc = prod[currentLang] || prod.ua;
            item.querySelector('.cart-item__title').innerText = loc.title;
            item.querySelector('.cart-item__price').innerText = formatPrice(prod.price);
        }
    });

    calcCartPrice();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

function switchMainTab(tabName) {
    document.querySelectorAll('.tab-section').forEach(sec => sec.classList.add('hidden'));
    const activeSection = document.getElementById(`tab-${tabName}`);
    if (activeSection) activeSection.classList.remove('hidden');

    document.querySelectorAll('.cropp-nav .nav-link').forEach(link => {
        if (tabName === 'catalog') {
            link.classList.toggle('active', link.dataset.cat === currentFilter);
        } else {
            link.classList.toggle('active', link.dataset.navTab === tabName);
        }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-nav-tab]').forEach(el => {
    el.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = el.dataset.navTab;
        if (tab === 'catalog' && el.dataset.cat) {
            setActiveFilter(el.dataset.cat);
        }
        switchMainTab(tab);
    });
});

document.querySelectorAll('.sidebar-link, .sidebar-heading-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        switchMainTab('catalog');
        setActiveFilter(btn.dataset.filter);
    });
});

/* ===== DRAWERS (CART, WISHLIST, ACCOUNT) ===== */
const backdrop = document.getElementById('drawer-backdrop');

function openDrawer(drawerId) {
    closeAllDrawers();
    const drawer = document.getElementById(drawerId);
    if (drawer) {
        drawer.classList.add('open');
        backdrop.classList.remove('hidden');
    }
}

function closeAllDrawers() {
    document.querySelectorAll('.cropp-drawer').forEach(d => d.classList.remove('open'));
    backdrop.classList.add('hidden');
}

backdrop.addEventListener('click', closeAllDrawers);
document.querySelectorAll('[data-close-drawer]').forEach(btn => btn.addEventListener('click', closeAllDrawers));
document.getElementById('header-cart-btn').addEventListener('click', () => openDrawer('cart-drawer'));
document.getElementById('header-wishlist-btn').addEventListener('click', () => openDrawer('wishlist-drawer'));
document.getElementById('header-account-btn').addEventListener('click', () => openDrawer('account-drawer'));

/* ===== WISHLIST ===== */
function toggleWishlist(id) {
    const idx = wishlistIds.indexOf(id);
    if (idx === -1) {
        wishlistIds.push(id);
        showToast(t('toast_wish_add'));
    } else {
        wishlistIds.splice(idx, 1);
        showToast(t('toast_wish_rem'));
    }
    localStorage.setItem('pc_gear_wishlist', JSON.stringify(wishlistIds));

    document.querySelectorAll(`[data-wish-toggle="${id}"]`).forEach(btn => {
        btn.classList.toggle('active', wishlistIds.includes(id));
    });
    renderWishlist();
}

function renderWishlist() {
    const wrapper = document.getElementById('wishlist-wrapper');
    const emptyEl = document.getElementById('wishlist-empty');
    const badge = document.getElementById('wishlist-count');

    if (badge) {
        badge.innerText = wishlistIds.length;
        badge.classList.toggle('hidden', wishlistIds.length === 0);
    }
    if (!wrapper || !emptyEl) return;

    if (wishlistIds.length === 0) {
        emptyEl.classList.remove('hidden');
        wrapper.innerHTML = '';
        return;
    }

    emptyEl.classList.add('hidden');
    wrapper.innerHTML = wishlistIds.map(id => {
        const prod = getProductById(id);
        if (!prod) return '';
        const loc = prod[currentLang] || prod.ua;
        const fallbackAttr = prod.fallbackImg ? `data-fallback="${prod.fallbackImg}" onerror="this.onerror=null;this.src=this.dataset.fallback;"` : '';
        return `
            <div class="cart-item">
                <div class="cart-item__img">
                    <img src="${prod.img}" ${fallbackAttr} alt="${loc.title}">
                </div>
                <div class="cart-item__desc">
                    <div class="cart-item__head">
                        <div class="cart-item__title">${loc.title}</div>
                        <button type="button" class="cart-item__remove" data-wish-toggle="${prod.id}">&times;</button>
                    </div>
                    <div class="cart-item__details">
                        <div class="cart-item__price">${formatPrice(prod.price)}</div>
                        <button type="button" class="btn-cropp-primary" style="padding: 7px 12px; font-size: 10px;" data-wish-to-cart="${prod.id}">${t('add_to_cart')}</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* ===== CART & PROMO ===== */
const promoCodes = {
    'GEAR10': { type: 'percent', value: 10, labelKey: 'promo_10' },
    'SALE200': { type: 'fixed', value: 200, labelKey: 'promo_200' }
};

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
}

function saveCartToStorage() {
    const items = [];
    document.querySelectorAll('.cart-item[data-id]').forEach(item => {
        items.push({
            id: item.dataset.id,
            imgSrc: item.querySelector('img').getAttribute('src'),
            title: item.querySelector('.cart-item__title').innerText,
            price: item.querySelector('.cart-item__price').innerText,
            counter: item.querySelector('[data-counter]').innerText
        });
    });
    localStorage.setItem('pc_gear_cart', JSON.stringify(items));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('pc_gear_cart');
    if (!saved) return;
    JSON.parse(saved).forEach(item => renderCartItem(item));
    toggleCartStatus();
    calcCartPrice();
}

function renderCartItem(productInfo) {
    const prod = getProductById(productInfo.id);
    const fallbackAttr = prod && prod.fallbackImg ? `data-fallback="${prod.fallbackImg}" onerror="this.onerror=null;this.src=this.dataset.fallback;"` : '';
    const cartItemHTML = `
        <div class="cart-item" data-id="${productInfo.id}">
            <div class="cart-item__img">
                <img src="${productInfo.imgSrc}" ${fallbackAttr} alt="${productInfo.title}">
            </div>
            <div class="cart-item__desc">
                <div class="cart-item__head">
                    <div class="cart-item__title">${productInfo.title}</div>
                    <button type="button" class="cart-item__remove" data-remove>&times;</button>
                </div>
                <div class="cart-item__details">
                    <div class="items items--small counter-wrapper">
                        <div class="items__control" data-action="minus">-</div>
                        <div class="items__current" data-counter>${productInfo.counter}</div>
                        <div class="items__control" data-action="plus">+</div>
                    </div>
                    <div class="cart-item__price">${productInfo.price}</div>
                </div>
            </div>
        </div>
    `;
    cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
}

function toggleCartStatus() {
    const cartEmptyBadge = document.querySelector('[data-cart-empty]');
    const checkoutBlock = document.getElementById('checkout-block');
    const promoBox = document.getElementById('promo-box');
    const clearBtn = document.getElementById('clear-cart-btn');
    const hasItems = cartWrapper.children.length > 0;

    if (cartEmptyBadge) cartEmptyBadge.classList.toggle('hidden', hasItems);
    if (checkoutBlock) checkoutBlock.classList.toggle('hidden', !hasItems);
    if (promoBox) promoBox.classList.toggle('hidden', !hasItems);
    if (clearBtn) clearBtn.classList.toggle('hidden', !hasItems);

    if (!hasItems) {
        activePromo = null;
        const promoStatus = document.getElementById('promo-status');
        if (promoStatus) promoStatus.classList.add('hidden');
    }
}

function calcCartPrice() {
    const cartItems = document.querySelectorAll('.cart-item[data-id]');
    const totalPriceEl = document.querySelector('.total-price');
    const headerCountEl = document.getElementById('header-count');
    const deliveryText = document.getElementById('delivery-text');
    const deliveryBar = document.getElementById('delivery-bar');
    const discountRow = document.getElementById('discount-row');
    const discountAmountEl = document.getElementById('discount-amount');
    const promoStatus = document.getElementById('promo-status');

    let subtotal = 0;
    let totalCount = 0;

    cartItems.forEach(item => {
        const amount = parseInt(item.querySelector('[data-counter]').innerText);
        const prod = getProductById(item.dataset.id);
        const currentPrice = prod ? prod.price : 0;
        totalCount += amount;
        subtotal += amount * currentPrice;
    });

    let discount = 0;
    if (activePromo && subtotal > 0) {
        discount = activePromo.type === 'percent'
            ? Math.round(subtotal * (activePromo.value / 100))
            : Math.min(activePromo.value, subtotal);
        discountRow.classList.remove('hidden');
        discountAmountEl.innerText = `-${formatPrice(discount)}`;
        if (promoStatus && !promoStatus.classList.contains('hidden')) {
            promoStatus.innerText = t(activePromo.labelKey);
        }
    } else if (discountRow) {
        discountRow.classList.add('hidden');
    }

    const finalPrice = Math.max(subtotal - discount, 0);
    if (totalPriceEl) totalPriceEl.innerText = formatPrice(finalPrice);
    if (headerCountEl) headerCountEl.innerText = totalCount;

    if (deliveryText && deliveryBar) {
        if (finalPrice >= freeDeliveryLimit) {
            deliveryText.innerHTML = t('delivery_free');
            deliveryBar.style.width = '100%';
        } else {
            const left = freeDeliveryLimit - finalPrice;
            const percent = Math.min((finalPrice / freeDeliveryLimit) * 100, 100);
            deliveryText.innerHTML = `${t('delivery_left')} <strong>${formatPrice(left)}</strong>`;
            deliveryBar.style.width = percent + '%';
        }
    }

    saveCartToStorage();
}

function addProductToCartById(id, qtyToAdd = 1) {
    const prod = getProductById(id);
    if (!prod) return;

    const orderSuccess = document.getElementById('order-success');
    if (orderSuccess) orderSuccess.classList.add('hidden');

    const loc = prod[currentLang] || prod.ua;
    const itemInCart = cartWrapper.querySelector(`[data-id="${prod.id}"]`);

    if (itemInCart) {
        const counterElement = itemInCart.querySelector('[data-counter]');
        counterElement.innerText = parseInt(counterElement.innerText) + qtyToAdd;
    } else {
        renderCartItem({
            id: prod.id,
            imgSrc: prod.img,
            title: loc.title,
            price: formatPrice(prod.price),
            counter: qtyToAdd
        });
    }

    toggleCartStatus();
    calcCartPrice();
    showToast(`${t('toast_added')} ${loc.title}`);
}

function openProductModalById(id) {
    const prod = getProductById(id);
    if (!prod) return;

    currentModalCard = prod.id;
    const loc = prod[currentLang] || prod.ua;
    const modalImg = document.getElementById('modal-img-src');

    modalImg.onerror = prod.fallbackImg ? () => { modalImg.onerror = null; modalImg.src = prod.fallbackImg; } : null;
    modalImg.src = prod.img;
    document.getElementById('modal-title').innerText = loc.title;
    document.getElementById('modal-desc').innerText = loc.desc;
    document.getElementById('modal-price').innerText = formatPrice(prod.price);

    const oldPriceEl = document.getElementById('modal-old-price');
    if (prod.oldPrice) {
        oldPriceEl.innerText = formatPrice(prod.oldPrice);
        oldPriceEl.classList.remove('hidden');
    } else {
        oldPriceEl.classList.add('hidden');
    }

    const modalCounter = document.querySelector('#product-modal [data-counter]');
    if (modalCounter) modalCounter.innerText = '1';

    const specsList = document.getElementById('modal-specs');
    specsList.innerHTML = '';
    (loc.specs || []).forEach(spec => {
        const li = document.createElement('li');
        li.innerText = spec;
        specsList.appendChild(li);
    });

    document.getElementById('product-modal').classList.remove('hidden');
}

window.addEventListener('click', function (event) {
    const wishBtn = event.target.closest('[data-wish-toggle]');
    if (wishBtn) {
        event.stopPropagation();
        toggleWishlist(wishBtn.dataset.wishToggle);
        return;
    }

    const wishToCart = event.target.closest('[data-wish-to-cart]');
    if (wishToCart) {
        addProductToCartById(wishToCart.dataset.wishToCart, 1);
        openDrawer('cart-drawer');
        return;
    }

    const quickAddBtn = event.target.closest('[data-quick-add]');
    if (quickAddBtn) {
        quickAddBtn.classList.remove('added');
        void quickAddBtn.offsetWidth;
        quickAddBtn.classList.add('added');
        addProductToCartById(quickAddBtn.dataset.quickAdd, 1);
        return;
    }

    if (event.target.hasAttribute('data-remove')) {
        event.target.closest('.cart-item').remove();
        toggleCartStatus();
        calcCartPrice();
        return;
    }

    if (event.target.closest('[data-modal-open]')) {
        const card = event.target.closest('.card');
        if (card) openProductModalById(card.dataset.id);
        return;
    }

    if (event.target.hasAttribute('data-soft')) {
        showToast(`${t('toast_download')} ${event.target.dataset.soft}`);
    }
});

const modalOverlay = document.getElementById('product-modal');
document.getElementById('modal-close').addEventListener('click', () => modalOverlay.classList.add('hidden'));
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
});
document.getElementById('modal-add-btn').addEventListener('click', () => {
    if (currentModalCard) {
        const qty = parseInt(document.querySelector('#product-modal [data-counter]').innerText) || 1;
        addProductToCartById(currentModalCard, qty);
        modalOverlay.classList.add('hidden');
    }
});

document.getElementById('clear-cart-btn').addEventListener('click', () => {
    cartWrapper.innerHTML = '';
    toggleCartStatus();
    calcCartPrice();
    showToast(t('toast_cleared'));
});

document.getElementById('promo-btn').addEventListener('click', () => {
    const input = document.getElementById('promo-input');
    const status = document.getElementById('promo-status');
    const code = input.value.trim().toUpperCase();

    status.classList.remove('hidden');
    if (promoCodes[code]) {
        activePromo = promoCodes[code];
        status.style.color = '#16a34a';
        status.innerText = t(activePromo.labelKey);
        calcCartPrice();
        showToast(t('toast_promo_ok'));
    } else {
        activePromo = null;
        status.style.color = '#d91c1c';
        status.innerText = t('promo_invalid');
        calcCartPrice();
    }
});

document.getElementById('search-input').addEventListener('input', function (e) {
    currentSearch = e.target.value.toLowerCase().trim();
    switchMainTab('catalog');
    filterCards();
});

document.getElementById('sort-select').addEventListener('change', renderProducts);

document.getElementById('order-btn').addEventListener('click', function () {
    const nameInput = document.getElementById('client-name');
    const phoneInput = document.getElementById('client-phone');
    const successBox = document.getElementById('order-success');

    const name = nameInput.value.trim() || t('default_buyer');
    const phone = phoneInput.value.trim();

    if (!phone) {
        phoneInput.focus();
        showToast(t('toast_phone_err'));
        return;
    }

    const totalSum = document.querySelector('.total-price').innerText;
    successBox.innerHTML = t('order_done')
        .replace('{name}', name)
        .replace('{total}', totalSum)
        .replace('{phone}', phone);
    successBox.classList.remove('hidden');

    cartWrapper.innerHTML = '';
    nameInput.value = '';
    phoneInput.value = '';
    document.getElementById('promo-input').value = '';
    toggleCartStatus();
    calcCartPrice();
});

document.getElementById('acc-login-btn').addEventListener('click', () => {
    const email = document.getElementById('acc-email').value.trim() || 'user@pcgear.ua';
    const status = document.getElementById('acc-status');
    status.innerHTML = t('acc_done').replace('{email}', email);
    status.classList.remove('hidden');
});

document.getElementById('support-send-btn').addEventListener('click', function () {
    const name = document.getElementById('support-name').value.trim() || t('default_buyer');
    const contact = document.getElementById('support-contact').value.trim();
    const msg = document.getElementById('support-msg').value.trim();
    const box = document.getElementById('support-success');

    if (!contact || !msg) {
        showToast(t('toast_support_err'));
        return;
    }

    box.innerHTML = t('support_done')
        .replace('{name}', name)
        .replace('{contact}', contact);
    box.classList.remove('hidden');
    document.getElementById('support-name').value = '';
    document.getElementById('support-contact').value = '';
    document.getElementById('support-msg').value = '';
});

/* ===== SCROLL TO TOP BUTTON ===== */
const scrollTopBtn = document.getElementById('scroll-top-btn');
window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
});
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

loadCartFromStorage();
applyLanguage(currentLang);