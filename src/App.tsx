// @ts-nocheck

// ../../mnt/data/work2/entry.tsx
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Home,
  LayoutGrid,
  MessageSquarePlus,
  ShoppingCart,
  User,
  Car,
  Phone,
  Star,
  MapPin,
  ChevronRight,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  Cog,
  CircleDot,
  MoveVertical,
  Lightbulb,
  CarFront,
  Zap,
  Truck,
  Store,
  Crown,
  BarChart3,
  ArrowLeft,
  Clock,
  PackageCheck,
  BadgeCheck,
  QrCode,
  Wrench,
  ShieldCheck,
  Banknote,
  KeyRound,
  ZoomIn,
  MessageCircle,
  Send,
  Heart,
  Pencil,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronDown,
  Ban,
  Bell,
  Flame,
  Hammer,
  Timer,
  RotateCcw,
  RefreshCw,
  Wifi,
  WifiOff,
  Globe
} from "lucide-react";
import { jsxDEV, Fragment } from "./jsx-dev-runtime-shim";
import { supabase } from "./lib/supabase";
var engineImg = "/images/engineImg.webp";
var discImg = "/images/discImg.webp";
var radiatorImg = "/images/radiatorImg.webp";
var starterImg = "/images/starterImg.webp";
var batteryImg = "/images/batteryImg.webp";
var bumperImg = "/images/bumperImg.webp";
var wheelImg = "/images/wheelImg.webp";
var steeringImg = "/images/steeringImg.webp";
var headlightImg = "/images/headlightImg.webp";
var brakeImg = "/images/brakeImg.webp";
var shockImg = "/images/shockImg.webp";
var filterImg = "/images/filterImg.webp";
var generatorImg = "/images/generatorImg.webp";
var mirrorImg = "/images/mirrorImg.webp";
var REGIONS = ["Чүй", "Ош", "Жалал-Абад", "Баткен", "Талас", "Нарын", "Ысык-Көл"];
var CITIES = [
  { name: "Бишкек", region: "Чүй" },
  { name: "Ош", region: "Ош" },
  { name: "Жалал-Абад", region: "Жалал-Абад" },
  { name: "Баткен", region: "Баткен" },
  { name: "Талас", region: "Талас" },
  { name: "Нарын", region: "Нарын" },
  { name: "Каракол", region: "Ысык-Көл" },
  { name: "Чолпон-Ата", region: "Ысык-Көл" },
  { name: "Токмок", region: "Чүй" },
  { name: "Кара-Балта", region: "Чүй" },
  { name: "Өзгөн", region: "Ош" },
  { name: "Кызыл-Кыя", region: "Баткен" },
  { name: "Башка шаар", region: "" }
];
var cityRegion = (city) => CITIES.find((c) => c.name === city)?.region || "";
var SHIP_METHODS = [
  { id: "taxi", ru: "Такси / маршрутка", kg: "Такси / маршрутка" },
  { id: "courier", ru: "Курьер", kg: "Курьер" },
  { id: "post", ru: "Почта", kg: "Почта" }
];
var SELLERS = [];
var MASTER_SPECS = [
  { id: "engine", ru: "Двигатель", kg: "Кыймылдаткыч", photo: "engine" },
  { id: "susp", ru: "Ходовка", kg: "Ходовка", photo: "susp" },
  { id: "elec", ru: "Электрика", kg: "Электр", photo: "battery" },
  { id: "body", ru: "Кузов", kg: "Кузов", photo: "bumper" },
  { id: "brake", ru: "Тормоз", kg: "Тормоз", photo: "brake" },
  { id: "diag", ru: "Диагностика", kg: "Диагностика", photo: "steering" }
];
var OSH_DISTRICTS = ["Центр", "Араванская", "Масалиева", "Курманжан Датка", "Ленина / авторынок", "Кара-Суйская", "Монуева", "Юго-Восток", "Ак-Тилек", "Туран"];
var CATS = [
  { id: "engine", ru: "Двигатель", kg: "Кыймылдаткыч", Icon: Cog, photo: "engine" },
  { id: "brake", ru: "Тормоз", kg: "Тормоз системасы", Icon: CircleDot, photo: "brake" },
  { id: "susp", ru: "Подвеска и руль", kg: "Асма жана руль", Icon: MoveVertical, photo: "susp" },
  { id: "optics", ru: "Оптика", kg: "Жарык", Icon: Lightbulb, photo: "optics" },
  { id: "body", ru: "Кузов", kg: "Кузов", Icon: CarFront, photo: "bumper" },
  { id: "elec", ru: "Электрика", kg: "Электр", Icon: Zap, photo: "battery" },
  { id: "wheels", ru: "Колёса", kg: "Дөңгөлөк", Icon: CircleDot, photo: "wheel" }
];
var SUBCATS = [
  { id: "engine-assy", cat: "engine", ru: "Двигатель в сборе", kg: "Кыймылдаткыч жыйындысы", photo: "engine" },
  { id: "generator-e", cat: "engine", ru: "Генератор", kg: "Генератор", photo: "generator" },
  { id: "starter-e", cat: "engine", ru: "Стартер", kg: "Стартер", photo: "starter" },
  { id: "radiator", cat: "engine", ru: "Радиатор охлаждения", kg: "Муздатуу радиатору", photo: "radiator" },
  { id: "filters-e", cat: "engine", ru: "Фильтры (масляный/воздушный)", kg: "Фильтрлер (май/аба)", photo: "filters" },
  { id: "belts", cat: "engine", ru: "Ремни и ролики", kg: "Ремендер жана роликтер", photo: "engine" },
  { id: "pads", cat: "brake", ru: "Тормозные колодки", kg: "Тормоз колодкалары", photo: "brake" },
  { id: "discs", cat: "brake", ru: "Тормозные диски", kg: "Тормоз дисктери", photo: "disc" },
  { id: "calipers", cat: "brake", ru: "Суппорты", kg: "Суппорттор", photo: "disc" },
  { id: "shocks", cat: "susp", ru: "Амортизаторы", kg: "Амортизаторлор", photo: "susp" },
  { id: "arms", cat: "susp", ru: "Рычаги и шаровые", kg: "Рычагдар жана шаровойлор", photo: "susp" },
  { id: "steering", cat: "susp", ru: "Рулевая рейка", kg: "Руль рейкасы", photo: "steering" },
  { id: "headlights", cat: "optics", ru: "Фары передние", kg: "Алдыңкы фаралар", photo: "optics" },
  { id: "taillights", cat: "optics", ru: "Фонари задние", kg: "Арткы фонарлар", photo: "optics" },
  { id: "fog", cat: "optics", ru: "Противотуманки", kg: "Туманга каршы фаралар", photo: "optics" },
  { id: "bumpers", cat: "body", ru: "Бамперы", kg: "Бамперлер", photo: "bumper" },
  { id: "mirrors", cat: "body", ru: "Зеркала", kg: "Күзгүлөр", photo: "body" },
  { id: "doors", cat: "body", ru: "Двери и крылья", kg: "Эшиктер жана канаттар", photo: "bumper" },
  { id: "batteries", cat: "elec", ru: "Аккумуляторы", kg: "Аккумуляторлор", photo: "battery" },
  { id: "generators", cat: "elec", ru: "Генераторы", kg: "Генераторлор", photo: "generator" },
  { id: "starters", cat: "elec", ru: "Стартеры", kg: "Стартерлер", photo: "starter" },
  { id: "tires", cat: "wheels", ru: "Шины", kg: "Шиналар", photo: "wheel" },
  { id: "rims", cat: "wheels", ru: "Диски", kg: "Дисктер", photo: "wheel" }
];
var subById = (id) => SUBCATS.find((s) => s.id === id);
var subsOfCat = (catId) => SUBCATS.filter((s) => s.cat === catId);
var PHOTOS = {
  engine: engineImg,
  disc: discImg,
  radiator: radiatorImg,
  starter: starterImg,
  battery: batteryImg,
  bumper: bumperImg,
  wheel: wheelImg,
  steering: steeringImg,
  optics: headlightImg,
  brake: brakeImg,
  susp: shockImg,
  filters: filterImg,
  generator: generatorImg,
  body: mirrorImg
};
var CAT_PHOTO = {
  engine: "engine",
  brake: "brake",
  susp: "susp",
  optics: "optics",
  body: "bumper",
  elec: "battery",
  wheels: "wheel",
  filters: "filters",
  oils: "filters"
};
function inferPhotoId(name, cat) {
  const n = (name || "").toLowerCase();
  if (/противотум|туман|фара|оптик|фонарь/.test(n))
    return "optics";
  if (/зеркал|күзгү/.test(n))
    return "body";
  if (/бампер|крыл|двер|капот|эшик|канат/.test(n))
    return "bumper";
  if (/колод/.test(n))
    return "brake";
  if (/тормоз.*диск|суппорт/.test(n))
    return "disc";
  if (/рулев|рейка|руль/.test(n))
    return "steering";
  if (/амортизатор|рычаг|стойк|пружин|шаров|асма/.test(n))
    return "susp";
  if (/шина|колес|дөңгөлөк|диск r|диск кол/.test(n))
    return "wheel";
  if (/фильтр|масл|май/.test(n))
    return "filters";
  if (/генератор/.test(n))
    return "generator";
  if (/стартер/.test(n))
    return "starter";
  if (/аккумулятор/.test(n))
    return "battery";
  if (/радиатор/.test(n))
    return "radiator";
  if (/двигател|кыймылдаткыч|свеч|катушк|ремень|ролик/.test(n))
    return "engine";
  return cat && CAT_PHOTO[cat] || "engine";
}
function subIdForPart(p) {
  if (p.sub && subById(p.sub))
    return p.sub;
  const n = (p.nameRu + " " + p.nameKg).toLowerCase();
  if (/противотум|туман/.test(n))
    return "fog";
  if (/фонарь|арткы фонар/.test(n))
    return "taillights";
  if (/фара/.test(n))
    return "headlights";
  if (/зеркал|күзгү/.test(n))
    return "mirrors";
  if (/бампер/.test(n))
    return "bumpers";
  if (/двер|крыл|эшик|канат/.test(n))
    return "doors";
  if (/колод/.test(n))
    return "pads";
  if (/тормоз.*диск/.test(n))
    return "discs";
  if (/суппорт/.test(n))
    return "calipers";
  if (/рулев|рейка/.test(n))
    return "steering";
  if (/амортизатор/.test(n))
    return "shocks";
  if (/рычаг|шаров/.test(n))
    return "arms";
  if (/шина/.test(n))
    return "tires";
  if (/диск/.test(n))
    return "rims";
  if (/фильтр|масл|май/.test(n))
    return "filters-e";
  if (/генератор/.test(n))
    return p.cat === "elec" ? "generators" : "generator-e";
  if (/стартер/.test(n))
    return p.cat === "elec" ? "starters" : "starter-e";
  if (/аккумулятор/.test(n))
    return "batteries";
  if (/радиатор/.test(n))
    return "radiator";
  if (/ремень|ролик/.test(n))
    return "belts";
  return "engine-assy";
}
var catIdForPart = (p) => subById(subIdForPart(p))?.cat || p.cat;
var photoIdForPart = (p) => p.photoId && PHOTOS[p.photoId] ? p.photoId : inferPhotoId(p.nameRu + " " + p.nameKg, catIdForPart(p));
var photoForPart = (p) => p.photoUrl || PHOTOS[photoIdForPart(p)];
var P = (id, cat, nameRu, nameKg, article, brand, price, cars, used = false) => ({ id, cat, nameRu, nameKg, article, brand, price, cars, used, years: "2007–2024" });
var PARTS = [];
var ANALOG_BRANDS = {
  filters: ["Mann", "Bosch", "Sakura"],
  brake: ["CTR", "Hi-Q", "Febi"],
  susp: ["KYB", "CTR", "Febest"],
  optics: ["Depo", "TYC", "Sat"],
  engine: ["Denso", "NGK", "Gates"],
  elec: ["Bosch", "Denso", "Valeo"],
  body: ["Sat", "Api", "Tyg"],
  oils: ["Shell", "Castrol", "ZIC"],
  wheels: ["Triangle", "Sailun", "Kapsen"]
};
var CAR_CATALOG = {
  Toyota: ["Camry", "Corolla", "RAV4", "Land Cruiser", "Land Cruiser Prado", "Highlander", "Prius", "Avensis", "Yaris", "Auris", "Hilux", "4Runner", "Sequoia", "Avalon", "Mark II", "Chaser", "Cresta", "Ipsum", "Wish", "Estima", "Alphard", "Vitz", "Passo", "IST", "Raum", "Noah", "Voxy", "Sienta", "Harrier", "Kluger", "Vanguard", "Fortuner", "Tacoma", "Tundra", "Matrix", "Venza", "C-HR", "Rush", "Raize"],
  Honda: ["Fit", "Civic", "Accord", "CR-V", "Stepwgn", "Odyssey", "Stream", "Airwave", "Mobilio", "Freed", "Vezel", "Pilot", "Ridgeline", "Element", "Jazz", "Insight", "Shuttle", "Elysion", "Spike"],
  Nissan: ["Tiida", "Note", "March", "Sunny", "Almera", "Primera", "Teana", "X-Trail", "Qashqai", "Juke", "Patrol", "Pathfinder", "Murano", "Serena", "Elgrand", "Wingroad", "AD", "Cube", "Micra", "Navara", "Terrano", "Cefiro", "Laurel", "Skyline", "Presage", "Liberty", "Bassara", "R'nessa", "Avenir", "Bluebird"],
  Hyundai: ["Solaris", "Accent", "Elantra", "Sonata", "Tucson", "Santa Fe", "Getz", "Matrix", "Porter", "Starex", "Grand Starex", "Avante", "i30", "i20", "Creta", "Palisade", "Kona", "Veloster", "Grandeur", "Equus", "Terracan", "Galloper", "H-1", "County"],
  Kia: ["Rio", "Cerato", "K5", "Optima", "Sportage", "Sorento", "Picanto", "Morning", "Soul", "Ceed", "Carnival", "Bongo", "K7", "Cadenza", "Mohave", "Seltos", "Stonic", "Pride", "Spectra", "Shuma", "Carens", "Pregio"],
  Daewoo: ["Nexia", "Matiz", "Lanos", "Leganza", "Nubira", "Espero", "Tico", "Damas", "Labo", "Gentra", "Magnus", "Prince"],
  Chevrolet: ["Cobalt", "Spark", "Aveo", "Lacetti", "Cruze", "Captiva", "Tracker", "Malibu", "Epica", "Niva", "Lanos", "Rezzo", "Tacuma", "Orlando", "Equinox", "Tahoe", "Suburban", "Silverado", "Camaro", "Corvette", "Nexia", "Gentra", "Damas", "Labo"],
  "Mercedes-Benz": ["C-Class", "E-Class", "S-Class", "A-Class", "B-Class", "GLC", "GLE", "GLS", "GL", "ML", "G-Class", "Sprinter", "Vito", "Viano", "CLA", "CLS", "SLK", "CLK", "190", "124", "210", "211", "212", "220", "221", "Actros", "Atego"],
  BMW: ["3 Series", "5 Series", "7 Series", "X1", "X3", "X5", "X6", "X7", "1 Series", "2 Series", "4 Series", "6 Series", "Z4", "M3", "M5", "i3", "i8"],
  Audi: ["A3", "A4", "A5", "A6", "A7", "A8", "Q3", "Q5", "Q7", "Q8", "80", "100", "TT", "Allroad"],
  Volkswagen: ["Polo", "Golf", "Passat", "Jetta", "Tiguan", "Touareg", "Transporter", "Caddy", "Sharan", "Touran", "Bora", "Vento", "Passat CC", "Amarok", "ID.4"],
  Lexus: ["RX", "LX", "GX", "NX", "ES", "IS", "GS", "LS", "CT", "UX", "LM"],
  Mitsubishi: ["Pajero", "Pajero Sport", "Outlander", "ASX", "Lancer", "Galant", "Colt", "Delica", "L200", "Montero", "Eclipse", "Grandis", "Dion", "RVR", "Airtrek", "Challenger", "Legnum"],
  Mazda: ["3", "6", "CX-5", "CX-7", "CX-9", "Demio", "Premacy", "MPV", "Bongo", "Familia", "Capella", "Atenza", "Axela", "Tribute", "BT-50", "RX-8", "Verisa", "Carol", "Flair"],
  Subaru: ["Forester", "Outback", "Legacy", "Impreza", "XV", "Tribeca", "Exiga", "Levorg", "BRZ", "Pleo", "Stella", "Sambar"],
  Suzuki: ["Swift", "Grand Vitara", "Vitara", "Jimny", "Wagon R", "Every", "Carry", "SX4", "Baleno", "Alto", "Splash", "Ignis", "Solio", "Landy"],
  Ford: ["Focus", "Fiesta", "Mondeo", "Kuga", "Escape", "Explorer", "Transit", "Ranger", "F-150", "Fusion", "Galaxy", "S-Max", "C-Max", "Maverick", "Edge"],
  Opel: ["Astra", "Vectra", "Zafira", "Corsa", "Insignia", "Mokka", "Omega", "Frontera", "Meriva", "Signum", "Antara"],
  Renault: ["Logan", "Sandero", "Duster", "Megane", "Fluence", "Koleos", "Kaptur", "Arkana", "Symbol", "Scenic", "Kangoo", "Master", "Latitude", "Talisman"],
  Peugeot: ["206", "207", "208", "301", "307", "308", "406", "407", "408", "508", "2008", "3008", "5008", "Partner", "Boxer", "Expert"],
  Skoda: ["Octavia", "Fabia", "Superb", "Rapid", "Yeti", "Kodiaq", "Karoq", "Roomster", "Felicia"],
  Lada: ["2107", "2106", "2109", "2110", "2114", "2115", "Niva", "Niva Travel", "Granta", "Kalina", "Priora", "Vesta", "XRAY", "Largus", "Samara", "Oka"],
  UAZ: ["Patriot", "Hunter", "Bukhanka", "Pickup", "Profi", "469", "452"],
  GAZ: ["Gazelle", "Gazelle Next", "Sobol", "Volga", "Valdai", "Gazon"],
  SsangYong: ["Actyon", "Kyron", "Rexton", "Korando", "Musso", "Istana", "Rodius", "Tivoli"],
  Isuzu: ["D-Max", "MU-X", "Trooper", "Rodeo", "Elf", "N-Series", "Forward"],
  Changan: ["CS35", "CS55", "CS75", "CS95", "Alsvin", "Eado", "Uni-K", "Uni-T", "Hunter", "Chana"],
  BYD: ["Song", "Song Plus", "Yuan", "Han", "Tang", "Qin", "Dolphin", "Seagull", "E2", "F3"],
  Geely: ["Coolray", "Atlas", "Tugella", "Emgrand", "MK", "Monjaro", "Okavango", "Geometry"],
  Haval: ["H2", "H6", "H9", "Jolion", "Dargo", "F7", "M6"],
  Chery: ["Tiggo 4", "Tiggo 7", "Tiggo 8", "Arrizo", "Amulet", "QQ", "Bonus", "Kimo", "Indis", "Very"],
  JAC: ["J7", "JS4", "JS6", "S3", "S5", "T6", "T8", "Sunray"],
  "Great Wall": ["Hover", "Hover H3", "Hover H5", "Wingle", "Poer", "Sailor", "Deer"],
  Lifan: ["X50", "X60", "Solano", "Celliya", "Breez", "Smily", "Myway"],
  Zotye: ["T300", "T500", "T600", "SR7", "SR9", "Coupa"],
  FAW: ["Bestune T77", "Bestune T99", "Vita", "V5", "Oley", "Hongqi H5", "J6"],
  Dongfeng: ["AX7", "Glory 580", "Glory 330", "H30 Cross", "S30", "Rich", "Captain"],
  "Iran Khodro": ["Samand", "Soren", "Dena", "Tara", "Runna", "Arisun"],
  Ravon: ["R2", "R3", "R4", "Nexia R3", "Gentra", "Matiz"],
  ZAZ: ["Chance", "Sens", "Forza", "Vida", "Lanos", "Tavria", "Slavuta"],
  Moskvich: ["3", "3e", "6", "412", "2141", "2140"],
  Tesla: ["Model 3", "Model Y", "Model S", "Model X", "Cybertruck"],
  "Land Rover": ["Range Rover", "Range Rover Sport", "Evoque", "Velar", "Discovery", "Discovery Sport", "Defender", "Freelander"],
  Jeep: ["Grand Cherokee", "Cherokee", "Wrangler", "Compass", "Renegade", "Patriot", "Liberty", "Commander"],
  Volvo: ["XC90", "XC60", "XC40", "S60", "S80", "S90", "V40", "V60", "V70", "V90", "C30", "850", "940"],
  Porsche: ["Cayenne", "Macan", "Panamera", "911", "Taycan", "Boxster", "Cayman"],
  Infiniti: ["FX35", "FX37", "FX50", "QX50", "QX56", "QX60", "QX70", "QX80", "G25", "G35", "G37", "M37", "EX35", "JX35"],
  Acura: ["MDX", "RDX", "TL", "TSX", "ILX", "RL", "RSX", "Integra"],
  Daihatsu: ["Terios", "Sirion", "Charade", "Move", "Mira", "Hijet", "Rocky", "YRV", "Cuore", "Gran Move"],
  Proton: ["Persona", "Saga", "Preve", "Exora", "Wira", "Gen-2", "Iriz", "X50", "X70"]
};
var CAR_YEARS = Array.from({ length: 2026 - 1985 + 1 }, (_, i) => String(2026 - i));
var BODY_TYPES = [
  { id: "sedan", ru: "Седан", kg: "Седан" },
  { id: "hatch", ru: "Хэтчбек", kg: "Хэтчбек" },
  { id: "wagon", ru: "Универсал", kg: "Универсал" },
  { id: "crossover", ru: "Кроссовер", kg: "Жол тандабас" },
  { id: "minivan", ru: "Минивэн", kg: "Минивен" },
  { id: "pickup", ru: "Пикап", kg: "Пикап" },
  { id: "coupe", ru: "Купе", kg: "Купе" },
  { id: "convertible", ru: "Кабриолет", kg: "Кабриолет" },
  { id: "cargo", ru: "Фургон", kg: "Фургон" },
  { id: "microbus", ru: "Микроавтобус", kg: "Микроавтобус" }
];
var ENGINE_VOLUMES = ["0.8", "1.0", "1.2", "1.3", "1.4", "1.5", "1.6", "1.8", "2.0", "2.2", "2.4", "2.5", "2.7", "3.0", "3.2", "3.5", "4.0", "4.5", "4.7", "5.0", "5.7"];
var ENGINE_FUELS = [
  { id: "бензин", ru: "Бензин", kg: "Бензин" },
  { id: "дизель", ru: "Дизель", kg: "Дизель" },
  { id: "гибрид", ru: "Гибрид", kg: "Гибрид" },
  { id: "электр", ru: "Электр", kg: "Электр" },
  { id: "газ", ru: "Газ", kg: "Газ" }
];
var normSearch = (s) => s.toLowerCase().replace(/[\s\-'.]/g, "");
function searchSort(list, q) {
  const nq = normSearch(q.trim());
  if (!nq)
    return list;
  const starts = list.filter((x) => normSearch(x).startsWith(nq));
  const inside = list.filter((x) => !normSearch(x).startsWith(nq) && normSearch(x).includes(nq));
  return [...starts, ...inside];
}
function offersFor(part) {
  const seed = part.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const brands = ANALOG_BRANDS[part.cat] || ["Febi", "Bosch", "CTR"];
  const mk = (i, brand, kind, factor) => ({
    id: `${part.id}-${i}`,
    brand,
    kind,
    article: kind === "orig" ? part.article : `${part.article.replace(/[^A-Z0-9]/gi, "").slice(0, 5)}-${100 + seed * (i + 3) % 800}`,
    price: Math.round(part.price * factor / 10) * 10,
    stock: (seed + i) % 5 !== 4,
    qty: (seed + i) % 5 !== 4 ? (seed + i * 3) % 8 + 1 : 0,
    days: [0, 0, 1, 3][(seed + i) % 4],
    seller: SELLERS[(seed + i * 2) % SELLERS.length]
  });
  const list = [mk(0, part.brand, "orig", 1), mk(1, brands[0], "analog", 0.62), mk(2, brands[1], "analog", 0.48), mk(3, brands[2], "analog", 0.74)];
  if (part.used)
    list.push(mk(4, part.brand, "used", 0.34));
  return list;
}
var minPrice = (p) => Math.min(...offersFor(p).map((o) => o.price));
var fmt = (n) => n.toLocaleString("ru-RU") + " сом";
var WMI = [
  ["JTJ", "Lexus"],
  ["JTH", "Lexus"],
  ["JT", "Toyota"],
  ["KMH", "Hyundai"],
  ["KM", "Hyundai"],
  ["KNA", "Kia"],
  ["KND", "Kia"],
  ["KN", "Kia"],
  ["JHM", "Honda"],
  ["JH", "Honda"],
  ["JN", "Nissan"],
  ["WDB", "Mercedes-Benz"],
  ["WDD", "Mercedes-Benz"],
  ["WBA", "BMW"],
  ["WBS", "BMW"],
  ["KL", "Daewoo"]
];
var YEAR_CH = { A: 2010, B: 2011, C: 2012, D: 2013, E: 2014, F: 2015, G: 2016, H: 2017, J: 2018, K: 2019, L: 2020, M: 2021, N: 2022, P: 2023, R: 2024, S: 2025, T: 2026, "1": 2001, "2": 2002, "3": 2003, "4": 2004, "5": 2005, "6": 2006, "7": 2007, "8": 2008, "9": 2009 };
function decodeVin(vin) {
  const v = vin.trim().toUpperCase();
  if (v.length !== 17)
    return null;
  const hit = WMI.find(([p]) => v.startsWith(p));
  return { brand: hit ? hit[1] : "—", year: YEAR_CH[v[9]] ? String(YEAR_CH[v[9]]) : "—" };
}
async function ensureTetikAuth() {
  if (!supabase) throw new Error("Supabase VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY жөндөөлөрү жок.");
  const { data: current } = await supabase.auth.getUser();
  if (current.user) return current.user;
  const initData = window.Telegram?.WebApp?.initData;
  if (!initData) throw new Error("TETIK.CAR Mini App тиркемесин Telegram ичинен ачыңыз.");
  const { data, error } = await supabase.functions.invoke("telegram-auth", { body: { initData } });
  if (error) throw error;
  if (!data?.success || !data?.token_hash) throw new Error(data?.error || "Telegram авторизациясы ишке ашкан жок.");
  const { error: otpError } = await supabase.auth.verifyOtp({ token_hash: data.token_hash, type: data.type || "magiclink" });
  if (otpError) throw otpError;
  const { data: signed } = await supabase.auth.getUser();
  if (!signed.user) throw new Error("Supabase сессиясы түзүлгөн жок.");
  return signed.user;
}
async function api(action, args) {
  if (!supabase) throw new Error("Supabase конфигурациясы табылган жок.");
  const user = await ensureTetikAuth();
  if (action === "records.list") {
    let q = supabase.from("app_records").select("id,value,created_at").eq("collection", args.collection).order("created_at", { ascending: true }).limit(args.limit || 100);
    const { data, error } = await q;
    if (error) throw error;
    return { records: (data || []).map((r) => ({ id: r.id, value: r.value || {} })), next_cursor: null };
  }
  if (action === "records.create") {
    const { data, error } = await supabase.from("app_records").insert({ collection: args.collection, value: args.value || {}, owner_id: user.id }).select("id").single();
    if (error) throw error;
    return { id: data.id };
  }
  if (action === "records.replace") {
    const { error } = await supabase.from("app_records").update({ value: args.value || {}, updated_at: new Date().toISOString() }).eq("id", args.id);
    if (error) throw error;
    return { id: args.id };
  }
  if (action === "records.delete") {
    const { error } = await supabase.from("app_records").delete().eq("id", args.id);
    if (error) throw error;
    return { id: args.id };
  }
  throw new Error(`Белгисиз операция: ${action}`);
}
var uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
function App() {
  const [lang, setLang] = useState("ru");
  const L = (ru, kg) => lang === "ru" ? ru : kg;
  const [view, setView] = useState("home");
  const [sub, setSub] = useState(null);
  const [toast, setToast] = useState("");
  const [offline, setOffline] = useState(false);
  const [netOnline, setNetOnline] = useState(() => typeof navigator === "undefined" || navigator.onLine);
  const [refreshing, setRefreshing] = useState(false);
  const [lastSync, setLastSync] = useState("");
  const [car, setCar] = useState(null);
  const [cars, setCars] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [profile, setProfile] = useState(null);
  const [profName, setProfName] = useState("");
  const [profPhone, setProfPhone] = useState("");
  const [editCarId, setEditCarId] = useState("");
  const [page, setPage] = useState(1);
  const [catSort, setCatSort] = useState("cheap");
  const [checkoutSeller, setCheckoutSeller] = useState("");
  const [reasonDraft, setReasonDraft] = useState({});
  const [complaintDraft, setComplaintDraft] = useState({});
  const [reviewDraft, setReviewDraft] = useState({});
  const [sellerViewKey, setSellerViewKey] = useState("");
  const [payBank, setPayBank] = useState("MBank");
  const [payNumber, setPayNumber] = useState("");
  const [payName, setPayName] = useState("");
  const [formErr, setFormErr] = useState("");
  const [busy, setBusy] = useState("");
  const busyRef = useRef(new Set);
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [selReqId, setSelReqId] = useState("");
  const [editPartId, setEditPartId] = useState("");
  const [shopEditOpen, setShopEditOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [requests, setRequests] = useState([]);
  const [replies, setReplies] = useState([]);
  const [shops, setShops] = useState([]);
  const [sellerParts, setSellerParts] = useState([]);
  const [stockMoves, setStockMoves] = useState([]);
  const [stockWatches, setStockWatches] = useState([]);
  const [pQty, setPQty] = useState("");
  const [pAddQty, setPAddQty] = useState("");
  const [sfQty, setSfQty] = useState("1");
  const [sfPartId, setSfPartId] = useState("");
  const [rQty, setRQty] = useState("1");
  const [oQty, setOQty] = useState("1");
  const [qQty, setQQty] = useState({});
  const [stockFilter, setStockFilter] = useState("all");
  const [restockDraft, setRestockDraft] = useState({});
  const [shopSettings, setShopSettings] = useState([]);
  const [myShopId, setMyShopId] = useState("");
  const [query, setQuery] = useState("");
  const [searchMode, setSearchMode] = useState("name");
  const [vinInput, setVinInput] = useState("");
  const [catLevel, setCatLevel] = useState("cats");
  const [selCat, setSelCat] = useState("");
  const [selSub, setSelSub] = useState("");
  const [onlyMine, setOnlyMine] = useState(true);
  const [priceF, setPriceF] = useState("all");
  const [kindF, setKindF] = useState("all");
  const [visible, setVisible] = useState(15);
  const [openPart, setOpenPart] = useState(null);
  const [offerSort, setOfferSort] = useState("cheap");
  const [gTab, setGTab] = useState("manual");
  const [gVin, setGVin] = useState("");
  const [gBrand, setGBrand] = useState("");
  const [gModel, setGModel] = useState("");
  const [gYear, setGYear] = useState("");
  const [gBody, setGBody] = useState("");
  const [gVolume, setGVolume] = useState("");
  const [gFuel, setGFuel] = useState("");
  const [gSteering, setGSteering] = useState("");
  const [gStep, setGStep] = useState(1);
  const [gStepQ, setGStepQ] = useState("");
  const [gCustomBrand, setGCustomBrand] = useState("");
  const [gCustomModel, setGCustomModel] = useState("");
  const [gOtherBrandOpen, setGOtherBrandOpen] = useState(false);
  const [gOtherModelOpen, setGOtherModelOpen] = useState(false);
  const [fBrand, setFBrand] = useState("");
  const [fModel, setFModel] = useState("");
  const [fBrandQ, setFBrandQ] = useState("");
  const [fModelQ, setFModelQ] = useState("");
  const [fPickerOpen, setFPickerOpen] = useState(false);
  const [fitBrandQ, setFitBrandQ] = useState("");
  const [fitModelQ, setFitModelQ] = useState("");
  const [fitPickerOpen, setFitPickerOpen] = useState(false);
  const [rqPart, setRqPart] = useState("");
  const [rqComment, setRqComment] = useState("");
  const [rqPhone, setRqPhone] = useState("");
  const [sendReqId, setSendReqId] = useState("");
  const [offerFor, setOfferFor] = useState("");
  const [oShop, setOShop] = useState("");
  const [oPrice, setOPrice] = useState("");
  const [oKind, setOKind] = useState("analog");
  const [oDays, setODays] = useState("0");
  const [oComment, setOComment] = useState("");
  const [replyFor, setReplyFor] = useState("");
  const [rShop, setRShop] = useState(SELLERS[0]?.name || "");
  const [rPrice, setRPrice] = useState("");
  const [rDays, setRDays] = useState("0");
  const [rKind, setRKind] = useState("analog");
  const [coDelivery, setCoDelivery] = useState("pickup");
  const [coPayment, setCoPayment] = useState("MBank");
  const [coName, setCoName] = useState("");
  const [coPhone, setCoPhone] = useState("");
  const [coAddress, setCoAddress] = useState("");
  const [sName, setSName] = useState("");
  const [sAddress, setSAddress] = useState("");
  const [sPhone, setSPhone] = useState("");
  const [sWhats, setSWhats] = useState("");
  const [waEdit, setWaEdit] = useState("");
  const [adminWa, setAdminWa] = useState({});
  const [pName, setPName] = useState("");
  const [pArt, setPArt] = useState("");
  const [pBrand, setPBrand] = useState("");
  const [pCar, setPCar] = useState("Toyota Camry");
  const [pPrice, setPPrice] = useState("");
  const [pPhotoFile, setPPhotoFile] = useState(null);
  const [pStock, setPStock] = useState(true);
  const [showQr, setShowQr] = useState(false);
  const [qPrice, setQPrice] = useState({});
  const [lightbox, setLightbox] = useState(null);
  const [rqPhoto, setRqPhoto] = useState("");
  const [pCat, setPCat] = useState("optics");
  const [pSub, setPSub] = useState("headlights");
  const [showPopular, setShowPopular] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [watches, setWatches] = useState([]);
  const [masters, setMasters] = useState([]);
  const [appSettings, setAppSettings] = useState([]);
  const [botUrlDraft, setBotUrlDraft] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [urgentToggle, setUrgentToggle] = useState(false);
  const [urgentPayId, setUrgentPayId] = useState("");
  const [tgUser, setTgUser] = useState("");
  const [openT, setOpenT] = useState("09:00");
  const [closeT, setCloseT] = useState("18:00");
  const [closedDaysSel, setClosedDaysSel] = useState([0]);
  const [retPolicy, setRetPolicy] = useState("7");
  const [pFitBrand, setPFitBrand] = useState("Toyota");
  const [pFitModel, setPFitModel] = useState("Camry");
  const [pFitFrom, setPFitFrom] = useState("2012");
  const [pFitTo, setPFitTo] = useState("2024");
  const [pFitExtra, setPFitExtra] = useState([]);
  const [mName, setMName] = useState("");
  const [mSpec, setMSpec] = useState("engine");
  const [mDistrict, setMDistrict] = useState(OSH_DISTRICTS[0]);
  const [mPrice, setMPrice] = useState("");
  const [mWhats, setMWhats] = useState("");
  const [mExp, setMExp] = useState("");
  const [masterFilter, setMasterFilter] = useState("all");
  const [masterQuery, setMasterQuery] = useState("");
  const [masterFormOpen, setMasterFormOpen] = useState(false);
  const [reviewMasterId, setReviewMasterId] = useState("");
  const [mRating, setMRating] = useState(5);
  const [mReviewText, setMReviewText] = useState("");
  const [proMasterId, setProMasterId] = useState("");
  const [myCity, setMyCity] = useState("");
  const [dataLoaded, setDataLoaded] = useState(false);
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [cityQuery, setCityQuery] = useState("");
  const [geoFilter, setGeoFilter] = useState("all");
  const [geoSel, setGeoSel] = useState("");
  const [rqScope, setRqScope] = useState("all");
  const [coShip, setCoShip] = useState("taxi");
  const [sCity, setSCity] = useState("Бишкек");
  const [sRegion, setSRegion] = useState("Чүй");
  const [mCity, setMCity] = useState("Бишкек");
  const [shipOtherSel, setShipOtherSel] = useState(true);
  const [shipMethodsSel, setShipMethodsSel] = useState(["taxi", "courier", "post"]);
  const [shipPriceSel, setShipPriceSel] = useState("300");
  const [shipDaysSel, setShipDaysSel] = useState("1-2 күн");
  const [adminCity, setAdminCity] = useState("");
  const [botUserDraft, setBotUserDraft] = useState("");
  const [botTokenDraft, setBotTokenDraft] = useState("");
  const [sellerReqId, setSellerReqId] = useState("");
  const [sfShopKey, setSfShopKey] = useState("");
  const [sfPrice, setSfPrice] = useState("");
  const [sfKind, setSfKind] = useState("analog");
  const [sfDays, setSfDays] = useState("0");
  const [sfDelivery, setSfDelivery] = useState("pickup");
  const [sfComment, setSfComment] = useState("");
  const [sfPhotoIds, setSfPhotoIds] = useState([]);
  const deepLinkRef = useRef(false);
  const sellerSyncRef = useRef("");
  const toastRef = useRef(0);
  const showToast = (m) => {
    setToast(m);
    window.clearTimeout(toastRef.current);
    toastRef.current = window.setTimeout(() => setToast(""), 2600);
  };
  const refreshingRef = useRef(false);
  async function loadAll() {
    if (refreshingRef.current)
      return false;
    refreshingRef.current = true;
    setRefreshing(true);
    const cols = ["cars", "cart_items", "orders", "requests", "replies", "shops", "seller_parts", "shop_settings", "favorites", "profile", "notifications", "price_watches", "masters", "app_settings", "stock_moves", "stock_watches"];
    const out = {};
    const okCols = new Set;
    for (const c of cols) {
      try {
        const rows = [];
        let cursor;
        do {
          const d = await api("records.list", cursor ? { collection: c, limit: 100, cursor } : { collection: c, limit: 100 });
          rows.push(...(d.records || []).map((r) => ({ id: r.id, ...r.value })));
          cursor = d.next_cursor || undefined;
        } while (cursor);
        out[c] = rows;
        okCols.add(c);
      } catch {}
    }
    refreshingRef.current = false;
    setRefreshing(false);
    if (okCols.size === 0) {
      setOffline(true);
      setDataLoaded(true);
      return false;
    }
    setOffline(okCols.size < cols.length);
    if (okCols.has("cars")) {
      setCars(out.cars);
      setCar(out.cars.length ? out.cars.find((c) => c.active) || out.cars[out.cars.length - 1] : null);
    }
    if (okCols.has("cart_items"))
      setCart(out.cart_items);
    if (okCols.has("orders"))
      setOrders(out.orders);
    if (okCols.has("requests"))
      setRequests(out.requests);
    if (okCols.has("replies"))
      setReplies(out.replies);
    if (okCols.has("shops"))
      setShops(out.shops);
    if (okCols.has("seller_parts"))
      setSellerParts(out.seller_parts);
    if (okCols.has("stock_moves"))
      setStockMoves([...out.stock_moves].reverse());
    if (okCols.has("stock_watches"))
      setStockWatches(out.stock_watches);
    if (okCols.has("shop_settings"))
      setShopSettings(out.shop_settings);
    if (okCols.has("favorites"))
      setFavorites(out.favorites);
    if (okCols.has("notifications"))
      setNotifications([...out.notifications].reverse());
    if (okCols.has("price_watches"))
      setWatches(out.price_watches);
    if (okCols.has("masters"))
      setMasters(out.masters);
    if (okCols.has("app_settings")) {
      setAppSettings(out.app_settings);
      const bot = out.app_settings.find((x) => x.key === "bot");
      if (bot)
        setBotUrlDraft(bot.url);
    }
    if (okCols.has("profile") && out.profile.length) {
      const pr = out.profile[out.profile.length - 1];
      setProfile(pr);
      setProfName(pr.name || "");
      setProfPhone(pr.phone || "");
      setCoName(pr.name || "");
      setCoPhone(pr.phone || "");
      setRqPhone(pr.phone || "");
      if (pr.city) {
        setMyCity(pr.city);
        setSCity(pr.city);
        setSRegion(cityRegion(pr.city));
        setMCity(pr.city);
      }
    }
    setLastSync(new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    setDataLoaded(true);
    return okCols.size === cols.length;
  }
  const loadAllRef = useRef(loadAll);
  loadAllRef.current = loadAll;
  async function refreshData() {
    const ok = await loadAll();
    showToast(ok ? L("Данные обновлены из базы ✓", "Маалымат базадан жаңырды ✓") : L("Не удалось обновить — показаны сохранённые данные", "Жаңыртуу болгон жок — сакталган маалымат көрсөтүлүүдө"));
  }
  useEffect(() => {
    loadAllRef.current();
    const onOnline = () => {
      setNetOnline(true);
      loadAllRef.current().then((ok) => {
        if (ok)
          showToast("Онлайн ✓ Маалымат жаңырды");
      });
    };
    const onOffline = () => setNetOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);
  function refreshBar() { return null; }
  async function createRec(collection, value) {
    try {
      const rec = await api("records.create", { collection, value, idempotency_key: uid() });
      return rec.id;
    } catch {
      setOffline(true);
      return "local-" + uid();
    }
  }
  async function replaceRec(collection, id, value) {
    if (id.startsWith("local-"))
      return;
    try {
      await api("records.replace", { collection, id, value });
    } catch {
      setOffline(true);
    }
  }
  async function deleteRec(collection, id) {
    if (id.startsWith("local-"))
      return;
    try {
      await api("records.delete", { collection, id });
    } catch {
      setOffline(true);
    }
  }
  async function guard(key, fn) {
    if (busyRef.current.has(key))
      return;
    busyRef.current.add(key);
    setBusy(key);
    try {
      await fn();
    } finally {
      busyRef.current.delete(key);
      setBusy("");
    }
  }
  const isFav = (partId) => favorites.some((f) => f.partId === partId);
  async function toggleFav(partId) {
    const ex = favorites.find((f) => f.partId === partId);
    if (ex) {
      setFavorites(favorites.filter((f) => f.id !== ex.id));
      await deleteRec("favorites", ex.id);
      showToast(L("Удалено из избранного", "Тандалгандардан өчүрүлдү"));
    } else {
      const id = await createRec("favorites", { partId });
      setFavorites((prev) => [...prev, { id, partId }]);
      showToast(L("Добавлено в избранное ♥", "Тандалгандарга кошулду ♥"));
    }
  }
  function openLightbox(src, alt, gallery) {
    const items = gallery && gallery.length ? gallery : [{ src, alt }];
    const idx = Math.max(0, items.findIndex((i) => i.src === src && i.alt === alt));
    setLightbox({ items, idx });
  }
  useEffect(() => {
    if (pendingCheckout && cart.length) {
      setPendingCheckout(false);
      setSub("checkout");
      window.scrollTo({ top: 0 });
    }
  }, [pendingCheckout, cart]);
  const allShops = [
    ...SELLERS.map((s) => {
      const st = shopSettings.find((x) => x.shopKey === s.id);
      return { key: s.id, name: s.name, address: s.address, phone: s.phone, whatsapp: (st?.whatsapp || s.whatsapp).replace(/\D/g, ""), rating: s.rating, pro: s.pro, enabled: st ? st.enabled : true, isStatic: true, telegram: st?.telegram || "", tgConnected: !!st?.tgConnected, tgChat: st?.tgChat || "", openTime: st?.openTime || "09:00", closeTime: st?.closeTime || "18:00", closedDays: st?.closedDays || [0], returnPolicy: st?.returnPolicy || "7", subs: s.subs, city: st?.city || s.city, region: st?.region || s.region, shipOther: st?.shipOther !== false, shipMethods: st?.shipMethods?.length ? st.shipMethods : ["taxi", "courier", "post"], shipPrice: st?.shipPrice ?? 300, shipDays: st?.shipDays || "1-2 күн" };
    }),
    ...shops.map((s) => ({ key: s.id, name: s.name, address: s.address, phone: s.phone, whatsapp: (s.whatsapp || s.phone || "").replace(/\D/g, ""), pro: s.pro, enabled: s.enabled !== false, isStatic: false, telegram: s.telegram || "", tgConnected: !!s.tgConnected, tgChat: s.tgChat || "", openTime: s.openTime || "09:00", closeTime: s.closeTime || "18:00", closedDays: s.closedDays || [0], returnPolicy: s.returnPolicy || "7", subs: sellerParts.filter((sp) => sp.shop === s.name).map((sp) => sp.sub || ""), city: s.city || "Ош", region: s.region || cityRegion(s.city || "Ош"), shipOther: s.shipOther !== false, shipMethods: s.shipMethods?.length ? s.shipMethods : ["taxi", "courier", "post"], shipPrice: s.shipPrice ?? 300, shipDays: s.shipDays || "1-2 күн" }))
  ];
  const botUrl = appSettings.find((x) => x.key === "bot")?.url || "https://t.me/tetik_car_bot";
  const shipMethodLabel = (id) => {
    const m = SHIP_METHODS.find((x) => x.id === id);
    return m ? L(m.ru, m.kg) : id || "";
  };
  function geoMatchCity(city) {
    const c = city || "";
    if (geoSel.startsWith("city:"))
      return c === geoSel.slice(5);
    if (geoSel.startsWith("region:"))
      return cityRegion(c) === geoSel.slice(7);
    if (geoFilter === "mine" && myCity)
      return c === myCity;
    return true;
  }
  const ownFirst = (list, cityOf) => [...list].sort((a, b) => Number(cityOf(b) === myCity) - Number(cityOf(a) === myCity));
  function partCities(p) {
    const sp = sellerParts.find((x) => x.id === p.id);
    if (sp)
      return [sp.city || allShops.find((s) => s.name === sp.shop)?.city || "Ош"];
    return Array.from(new Set(offersFor(p).map((o) => allShops.find((s) => s.key === o.seller.id)?.city || o.seller.city)));
  }
  function cityBadgeFor(city, shipDays, shipPrice) {
    if (!city)
      return null;
    if (myCity && city === myCity)
      return /* @__PURE__ */ jsxDEV("span", {
        className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[#e2f5ec] text-[var(--green)] px-2 py-0.5 rounded-full",
        children: [
          /* @__PURE__ */ jsxDEV(MapPin, {
            size: 11
          }, undefined, false, undefined, this),
          L("В вашем городе", "Өз шаарыңызда"),
          " · ",
          city
        ]
      }, undefined, true, undefined, this);
    return /* @__PURE__ */ jsxDEV("span", {
      className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[#fff1e6] text-[#d9480f] px-2 py-0.5 rounded-full",
      children: [
        /* @__PURE__ */ jsxDEV(Truck, {
          size: 11
        }, undefined, false, undefined, this),
        city,
        L(" — отправит", "дан жөнөтөт"),
        shipDays ? `, ${shipDays}` : "",
        shipPrice ? ` · ${L("доставка", "жеткирүү")} ${fmt(shipPrice)}` : ""
      ]
    }, undefined, true, undefined, this);
  }
  async function chooseCity(city) {
    setMyCity(city);
    setCityPickerOpen(false);
    setSCity(city);
    setSRegion(cityRegion(city));
    setMCity(city);
    const val = { name: profName.trim(), phone: profPhone.trim(), city };
    if (profile) {
      setProfile({ ...profile, ...val });
      await replaceRec("profile", profile.id, val);
    } else {
      const id = await createRec("profile", val);
      setProfile({ id, ...val });
    }
    showToast(`${L("Ваш город", "Сиздин шаарыңыз")}: ${city}`);
  }
  function geoBar() {
    return /* @__PURE__ */ jsxDEV("div", {
      className: "flex flex-wrap gap-2 items-center",
      children: [
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => {
            setGeoFilter("mine");
            setGeoSel("");
          },
          className: `px-3.5 py-2 rounded-full text-xs font-extrabold whitespace-nowrap ${geoFilter === "mine" && !geoSel ? "bg-[var(--green)] text-white" : "bg-[var(--surface)] text-[var(--muted)] shadow-sm"}`,
          children: [
            L("Мой город", "Менин шаарым"),
            myCity ? `: ${myCity}` : ""
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => {
            setGeoFilter("all");
            setGeoSel("");
          },
          className: `px-3.5 py-2 rounded-full text-xs font-extrabold whitespace-nowrap ${geoFilter === "all" && !geoSel ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] text-[var(--muted)] shadow-sm"}`,
          children: L("Весь Кыргызстан", "Бүт Кыргызстан")
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  const returnLabel = (p) => p === "3" ? L("Возврат: 3 күндө кайтаруу", "3 күндө кайтаруу") : p === "none" ? L("Возврат: Кайтарылбайт", "Кайтарылбайт") : p === "defect" ? L("Возврат: только брак", "Брак болсо гана кайтаруу") : L("Возврат: 7 күндө кайтаруу", "7 күндө кайтаруу");
  const DAY_NAMES = [L("Вс", "Жекшемби"), L("Пн", "Дүйшөмбү"), L("Вт", "Шейшемби"), L("Ср", "Шаршемби"), L("Чт", "Бейшемби"), L("Пт", "Жума"), L("Сб", "Ишемби")];
  function shopOpenNow(s, now = new Date) {
    if (s.closedDays.includes(now.getDay()))
      return false;
    const cur = now.getHours() * 60 + now.getMinutes();
    const [oh, om] = s.openTime.split(":").map(Number);
    const [ch, cm] = s.closeTime.split(":").map(Number);
    return cur >= oh * 60 + (om || 0) && cur < ch * 60 + (cm || 0);
  }
  function hoursBadge(s) {
    if (!s)
      return null;
    const now = new Date;
    if (shopOpenNow(s, now))
      return /* @__PURE__ */ jsxDEV("span", {
        className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[#e2f5ec] text-[var(--green)] px-2 py-0.5 rounded-full",
        children: [
          /* @__PURE__ */ jsxDEV(Clock, {
            size: 11
          }, undefined, false, undefined, this),
          L(`Сейчас открыто, до ${s.closeTime}`, `Азыр ачык, ${s.closeTime}го чейин`)
        ]
      }, undefined, true, undefined, this);
    let when = "";
    const cur = now.getHours() * 60 + now.getMinutes();
    const [oh, om] = s.openTime.split(":").map(Number);
    if (!s.closedDays.includes(now.getDay()) && cur < oh * 60 + (om || 0))
      when = L(`сегодня в ${s.openTime}`, `бүгүн ${s.openTime}до`);
    else {
      for (let d = 1;d <= 7; d++) {
        const day = (now.getDay() + d) % 7;
        if (!s.closedDays.includes(day)) {
          when = d === 1 ? L(`завтра в ${s.openTime}`, `эртең ${s.openTime}до ачылат`) : `${DAY_NAMES[day]} ${s.openTime}`;
          break;
        }
      }
    }
    return /* @__PURE__ */ jsxDEV("span", {
      className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[var(--surface2)] text-[var(--muted)] px-2 py-0.5 rounded-full",
      children: [
        /* @__PURE__ */ jsxDEV(Clock, {
          size: 11
        }, undefined, false, undefined, this),
        L(`Закрыто, откроется ${when}`, `Жабык, ${when}`)
      ]
    }, undefined, true, undefined, this);
  }
  const urgentActive = (r) => !!(r.urgentPaid && r.urgentUntil && Date.parse(r.urgentUntil) > Date.now());
  const urgentLeft = (r) => {
    const ms = Date.parse(r.urgentUntil || "") - Date.now();
    if (ms <= 0)
      return "";
    const h = Math.floor(ms / 3600000);
    const m = Math.floor(ms % 3600000 / 60000);
    return `${h} ${L("ч", "саат")} ${m} ${L("мин", "мүнөт")}`;
  };
  const sortedRequests = [...requests].sort((a, b) => Number(urgentActive(b)) - Number(urgentActive(a)));
  const unreadCount = notifications.filter((n) => !n.read).length;
  async function notify(audience, title, body, kind, refId, shop, extra) {
    const val = { audience, title, body, kind, refId: refId || "", shop: shop || "", read: false, createdAt: new Date().toISOString(), channel: extra?.channel || "app", shopKey: extra?.shopKey || "" };
    const id = await createRec("notifications", val);
    setNotifications((prev) => [{ id, ...val }, ...prev]);
  }
  const orderStockClass = (o) => {
    const st = o.stage || (o.status === 4 ? "cancelled" : o.status === 3 ? "done" : "sent");
    if (st === "cancelled" || o.returnStatus === "accepted")
      return "none";
    if (st === "done" || o.paidConfirmed)
      return "sold";
    return "reserved";
  };
  function stockCountsForKey(key) {
    let reserved = 0;
    let sold = 0;
    for (const o of orders) {
      const cls = orderStockClass(o);
      if (cls === "none")
        continue;
      for (const i of o.items)
        if ((i.stockKey || i.partId || i.replyId) === key) {
          if (cls === "sold")
            sold += i.qty;
          else
            reserved += i.qty;
        }
    }
    return { reserved, sold };
  }
  function sellerStock(sp) {
    const total = sp.stockTotal ?? (sp.stock ? 1 : 0);
    const { reserved, sold } = stockCountsForKey(sp.id);
    return { total, reserved, sold, avail: Math.max(0, total - reserved - sold) };
  }
  function replyStock(x) {
    if (x.partId) {
      const sp = sellerParts.find((s) => s.id === x.partId);
      if (sp)
        return sellerStock(sp);
    }
    const total = x.qty ?? 1;
    const { reserved, sold } = stockCountsForKey(x.id);
    return { total, reserved, sold, avail: Math.max(0, total - reserved - sold) };
  }
  const offerStockKey = (p, o) => sellerParts.some((s) => s.id === p.id) ? p.id : `${p.id}|${o.seller.name}|${o.article}`;
  function offerStock(p, o) {
    const sp = sellerParts.find((s) => s.id === p.id);
    if (sp)
      return sellerStock(sp);
    const total = o.qty ?? (o.stock ? 1 : 0);
    const { reserved, sold } = stockCountsForKey(offerStockKey(p, o));
    return { total, reserved, sold, avail: Math.max(0, total - reserved - sold) };
  }
  function partStockAvail(p) {
    const sp = sellerParts.find((s) => s.id === p.id);
    if (sp)
      return sellerStock(sp).avail;
    return offersFor(p).reduce((a, o) => a + offerStock(p, o).avail, 0);
  }
  function cartAvail(i) {
    if (i.partId) {
      const sp = sellerParts.find((s) => s.id === i.partId);
      if (sp)
        return sellerStock(sp).avail;
    }
    if (i.replyId && !i.partId) {
      const x = replies.find((r) => r.id === i.replyId);
      if (x)
        return replyStock(x).avail;
    }
    if (i.stockKey && i.stockTotal !== undefined) {
      const { reserved, sold } = stockCountsForKey(i.stockKey);
      return Math.max(0, i.stockTotal - reserved - sold);
    }
    return Number.POSITIVE_INFINITY;
  }
  function stockBadge(avail) {
    if (avail <= 0)
      return /* @__PURE__ */ jsxDEV("span", {
        className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[#fde8e8] text-[var(--red)] px-2 py-0.5 rounded-full",
        children: L("Нет, закончилось", "Жок, түгөндү")
      }, undefined, false, undefined, this);
    if (avail <= 2)
      return /* @__PURE__ */ jsxDEV("span", {
        className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[#fff3bf] text-[#8a6d1f] px-2 py-0.5 rounded-full",
        children: L(`Мало осталось: ${avail} шт`, `Аз калды: ${avail} шт`)
      }, undefined, false, undefined, this);
    return /* @__PURE__ */ jsxDEV("span", {
      className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[#e2f5ec] text-[var(--green)] px-2 py-0.5 rounded-full",
      children: L(`В наличии: ${avail} шт`, `Бар: ${avail} шт`)
    }, undefined, false, undefined, this);
  }
  const isStockWatched = (key) => stockWatches.some((w) => w.stockKey === key);
  async function toggleStockWatch(key, title, shop) {
    const ex = stockWatches.find((w) => w.stockKey === key);
    if (ex) {
      setStockWatches((prev) => prev.filter((w) => w.id !== ex.id));
      await deleteRec("stock_watches", ex.id);
      showToast(L("Подписка на поступление отменена", "Келсе кабар берүү өчүрүлдү"));
      return;
    }
    const val = { stockKey: key, title, shop: shop || "" };
    const id = await createRec("stock_watches", val);
    setStockWatches((prev) => [...prev, { id, ...val }]);
    showToast(L("Хорошо: келсе кабар беребиз ✓", "Келсе кабар беребиз ✓"));
  }
  function stockWatchBtn(key, title, shop) {
    return /* @__PURE__ */ jsxDEV("button", {
      type: "button",
      onClick: () => toggleStockWatch(key, title, shop),
      className: `w-full py-2.5 rounded-xl font-extrabold text-sm inline-flex items-center justify-center gap-1.5 ${isStockWatched(key) ? "bg-[var(--accent)] text-[var(--ink)]" : "bg-[var(--surface2)] text-[var(--primary)]"}`,
      children: [
        /* @__PURE__ */ jsxDEV(Bell, {
          size: 15
        }, undefined, false, undefined, this),
        isStockWatched(key) ? L("Келсе кабар беребиз ✓", "Келсе кабар беребиз ✓") : L("Келсе кабар бер", "Келсе кабар бер")
      ]
    }, undefined, true, undefined, this);
  }
  async function addStockMove(stockKey, shop, title, delta, kind, orderNo) {
    if (!stockKey || !delta)
      return;
    const val = { stockKey, shop, title, delta, kind, orderNo: orderNo || "", createdAt: new Date().toISOString() };
    const id = await createRec("stock_moves", val);
    setStockMoves((prev) => [{ id, ...val }, ...prev]);
  }
  async function notifyStockSubscribers(key, title) {
    const subs = stockWatches.filter((w) => w.stockKey === key);
    for (const w of subs) {
      await notify("buyer", `Келди: ${title}`, L("Товар снова в наличии на складе продавца", "Товар сатуучунун кампасына кайра келди"), "stock", key, w.shop);
      await deleteRec("stock_watches", w.id);
    }
    if (subs.length)
      setStockWatches((prev) => prev.filter((w) => w.stockKey !== key));
  }
  async function adjustSellerStock(sp, delta) {
    const cur = sellerStock(sp);
    const total = cur.total + delta;
    if (total < cur.reserved + cur.sold) {
      showToast(L(`Нельзя: в броне и продано уже ${cur.reserved + cur.sold} шт`, `Болбойт: брондо жана сатылганы ${cur.reserved + cur.sold} шт`));
      return;
    }
    const upd = { ...sp, stockTotal: total, stock: total - cur.reserved - cur.sold > 0 };
    setSellerParts((prev) => prev.map((x) => x.id === sp.id ? upd : x));
    const { id, ...val } = upd;
    await replaceRec("seller_parts", id, val);
    await addStockMove(sp.id, sp.shop, sp.name, delta, delta > 0 ? "келди" : "азайды");
    if (cur.avail <= 0 && total - cur.reserved - cur.sold > 0)
      await notifyStockSubscribers(sp.id, sp.name);
    showToast(`${sp.name}: ${L("Калды", "Калды")} ${Math.max(0, total - cur.reserved - cur.sold)} шт`);
  }
  async function checkPriceDrop(subId, newPrice, title, partId) {
    for (const w of watches) {
      if ((w.partId === partId || w.sub === subId) && newPrice < w.lastPrice) {
        const upd = { ...w, droppedFrom: w.lastPrice, droppedTo: newPrice, lastPrice: newPrice };
        setWatches((prev) => prev.map((x) => x.id === w.id ? upd : x));
        const { id, ...val } = upd;
        await replaceRec("price_watches", id, val);
        await notify("buyer", `Баа түштү: ${title}`, `${w.lastPrice.toLocaleString("ru-RU")} -> ${newPrice.toLocaleString("ru-RU")} сом`, "price", w.partId);
      }
    }
  }
  useEffect(() => {
    if (sub !== "seller")
      return;
    const s = allShops.find((x) => x.key === sellerViewKey) || allShops.find((x) => x.key === myShopId) || allShops[0];
    if (!s || sellerSyncRef.current === s.key + ":" + s.openTime + s.closeTime + s.returnPolicy + (s.telegram || ""))
      return;
    sellerSyncRef.current = s.key + ":" + s.openTime + s.closeTime + s.returnPolicy + (s.telegram || "");
    setTgUser(s.telegram || "");
    setOpenT(s.openTime);
    setCloseT(s.closeTime);
    setClosedDaysSel(s.closedDays);
    setRetPolicy(s.returnPolicy);
    setShipOtherSel(s.shipOther);
    setShipMethodsSel(s.shipMethods);
    setShipPriceSel(String(s.shipPrice));
    setShipDaysSel(s.shipDays);
  }, [sub, sellerViewKey, myShopId, shops, shopSettings]);
  const broadcastShops = allShops.filter((s) => s.enabled && s.whatsapp.length >= 12);
  const botUsername = botUrl.match(/t\.me\/([A-Za-z0-9_]+)/)?.[1] || "tetik_car_bot";
  const tgConnectedShops = allShops.filter((s) => s.enabled && s.tgConnected);
  const tgRecipientsFor = (scope, city) => tgConnectedShops.filter((s) => scope === "all" || s.city === city);
  const botMsgFor = (r) => `\uD83D\uDD14 Tetik.Car: Жаңы запрос!
Машина: ${r.carLabel}.
Керек: ${r.partName}.
Шаар: ${r.city || "Кыргызстан"}.${r.urgentPaid || r.urgentPending ? `
\uD83D\uDD25 СРОЧНО` : ""}`;
  function reqStatusFor(r, shop) {
    if (replies.some((x) => x.requestId === r.id && (x.shopKey === shop.key || x.shop === shop.name)))
      return "offered";
    if ((r.tgSeenBy || []).includes(shop.key))
      return "seen";
    return "sent";
  }
  const reqStatusLabel = (st) => st === "offered" ? L("Сунуш берди", "Сунуш берди") : st === "seen" ? L("Көрдү", "Көрдү") : L("Жөнөтүлдү", "Жөнөтүлдү");
  const newBotCount = notifications.filter((n) => !n.read && n.channel === "telegram-bot").length;
  async function markReqSeen(r, shopKey) {
    if (!shopKey || (r.tgSeenBy || []).includes(shopKey))
      return;
    const upd = { ...r, tgSeenBy: [...r.tgSeenBy || [], shopKey] };
    setRequests((prev) => prev.map((x) => x.id === r.id ? upd : x));
    const { id, ...val } = upd;
    await replaceRec("requests", id, val);
    for (const n of notifications.filter((x) => x.channel === "telegram-bot" && x.refId === r.id && x.shopKey === shopKey && !x.read)) {
      setNotifications((prev) => prev.map((x) => x.id === n.id ? { ...x, read: true } : x));
      const { id: nid, ...nval } = { ...n, read: true };
      await replaceRec("notifications", nid, nval);
    }
  }
  function openSellerReq(r, shopKey) {
    const key = shopKey || sellerViewKey || myShopId || (r.tgSentTo || [])[0] || allShops[0]?.key || "";
    const shop = allShops.find((s) => s.key === key);
    setSellerReqId(r.id);
    setSfShopKey(key);
    setSellerViewKey(key);
    setSfPrice("");
    setSfComment("");
    setSfPhotoIds([]);
    setSfQty("1");
    setSfPartId("");
    setSfDelivery(shop && (r.city || myCity) !== shop.city ? "ship" : "pickup");
    setSub("sellerReq");
    window.scrollTo({ top: 0 });
    markReqSeen(r, key);
  }
  useEffect(() => {
    if (!dataLoaded || deepLinkRef.current)
      return;
    let param = "";
    try {
      const sp = new URLSearchParams(window.location.search);
      const hp = new URLSearchParams(window.location.hash.replace(/^#\??/, ""));
      param = sp.get("tgWebAppStartParam") || sp.get("startapp") || sp.get("start_param") || sp.get("start") || hp.get("tgWebAppStartParam") || hp.get("startapp") || hp.get("start_param") || hp.get("start") || "";
      const tg = window.Telegram;
      if (!param && tg?.WebApp?.initDataUnsafe?.start_param)
        param = tg.WebApp.initDataUnsafe.start_param;
    } catch {
      param = "";
    }
    if (!param) {
      deepLinkRef.current = true;
      return;
    }
    if (param.startsWith("seller_")) {
      deepLinkRef.current = true;
      setSellerViewKey(param.slice(7));
      setSub("seller");
      return;
    }
    if (param.startsWith("request_")) {
      const r = requests.find((x) => x.id === param.slice(8));
      if (r) {
        deepLinkRef.current = true;
        openSellerReq(r, (r.tgSentTo || [])[0]);
      }
    }
  }, [dataLoaded, requests]);
  const sellerKeyForName = (name) => allShops.find((s) => s.name === name)?.key || "";
  const shopByKeyOrName = (key, name) => allShops.find((s) => s.key === key) || allShops.find((s) => s.name === name);
  const stageOf = (o) => o.stage || (o.status === 4 ? "cancelled" : o.status === 3 ? "done" : o.status === 2 ? "ready" : o.status === 1 ? "preparing" : "sent");
  const stageLabel = (o) => {
    const st = stageOf(o);
    if (st === "sent")
      return L("Отправлено продавцу", "Жөнөтүлдү");
    if (st === "accepted")
      return L("Продавец принял", "Сатуучу кабыл алды");
    if (st === "preparing")
      return L("Готовится", "Даярдалууда");
    if (st === "ready")
      return o.sellerCity && o.buyerCity && o.sellerCity !== o.buyerCity ? `${L("В пути", "Жолдо")} → ${o.buyerCity}` : o.delivery === "courier" ? L("В доставке", "Жеткирүүдө") : L("Готово, можно забирать", "Даяр, алып кетсе болот");
    if (st === "done")
      return L("Получено", "Алынды");
    return L("Отменено", "Жокко чыгарылган");
  };
  const orderSeller = (o) => o.seller || o.items[0]?.seller || "";
  const orderNoOf = (o) => o.orderNo || "№" + o.id.slice(-5).toUpperCase();
  function payInfoFor(key, name) {
    const shop = shopByKeyOrName(key, name);
    if (!shop)
      return { bank: "MBank", number: "", holder: name || "" };
    if (shop.isStatic) {
      const st = shopSettings.find((x) => x.shopKey === shop.key);
      return { bank: st?.payBank || "MBank", number: st?.payNumber || "", holder: st?.payName || shop.name };
    }
    const rec = shops.find((s) => s.id === shop.key);
    return { bank: rec?.payBank || "MBank", number: rec?.payNumber || "", holder: rec?.payName || shop.name };
  }
  function ratingFor(name, base) {
    const rs = orders.filter((o) => orderSeller(o) === name && o.rating).map((o) => o.rating);
    if (!rs.length)
      return base;
    const all = base ? [base, ...rs] : rs;
    return Math.round(all.reduce((a, b) => a + b, 0) / all.length * 10) / 10;
  }
  async function patchOrder(o, patch, msg) {
    const upd = { ...o, ...patch };
    const prevCls = orderStockClass(o);
    const nextCls = orderStockClass(upd);
    setOrders((prev) => prev.map((x) => x.id === o.id ? upd : x));
    const { id, ...val } = upd;
    await replaceRec("orders", id, val);
    if (prevCls !== nextCls) {
      for (const i of o.items) {
        const key = i.stockKey || i.partId || i.replyId || "";
        if (!key)
          continue;
        if (prevCls === "reserved" && nextCls === "sold")
          await addStockMove(key, orderSeller(o), i.title, -i.qty, "сатылды", orderNoOf(o));
        else if (prevCls === "reserved" && nextCls === "none")
          await addStockMove(key, orderSeller(o), i.title, i.qty, "брон кайтарылды", orderNoOf(o));
        else if (prevCls === "sold" && nextCls === "none")
          await addStockMove(key, orderSeller(o), i.title, i.qty, "кайтарылды", orderNoOf(o));
      }
      if (nextCls === "none" && prevCls !== "none")
        showToast(L("Брон возвращён на склад", "Брон кампага кайтарылды"));
    }
    if (patch.stage === "accepted")
      await notify("buyer", L("Заказ принят продавцом", "Заказ кабыл алынды"), `${orderNoOf(o)} · ${orderSeller(o)} · ${fmt(o.total)}`, "order", o.id, orderSeller(o));
    if (patch.stage === "cancelled")
      await notify("buyer", L("Заказ отменён", "Заказ жокко чыгарылды"), `${orderNoOf(o)} · ${patch.cancelReason || ""}`, "order", o.id, orderSeller(o));
    if (patch.paidConfirmed)
      await notify("buyer", L("Оплата подтверждена", "Төлөм келди"), `${orderNoOf(o)} · ${fmt(o.total)}`, "order", o.id, orderSeller(o));
    if (patch.rating)
      await notify("seller", L("Новый отзыв", "Жаңы пикир"), `${orderNoOf(o)} · ★${patch.rating} ${patch.reviewText || ""}`, "order", o.id, orderSeller(o));
    if (patch.returnStatus === "requested")
      await notify("seller", L("Запрос возврата", "Кайтаруу суроо"), `${orderNoOf(o)} · ${o.name}`, "order", o.id, orderSeller(o));
    if (patch.returnStatus === "accepted" || patch.returnStatus === "rejected")
      await notify("buyer", patch.returnStatus === "accepted" ? L("Возврат принят", "Кайтаруу кабыл алынды") : L("Возврат отклонён", "Кайтаруу четке кагылды"), orderNoOf(o), "order", o.id, orderSeller(o));
    if (msg)
      showToast(msg);
  }
  const isPlaceholderWa = (n) => /^99670000000\d$/.test((n || "").replace(/\D/g, ""));
  const waHref = (number, text) => `https://wa.me/${(number || "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  function waTextFor(r) {
    return [
      "Салам! Tetik.Carтан запрос.",
      `Машина: ${r.carLabel}${r.carDetails ? ", " + r.carDetails : ""}.`,
      `Керек тетик: ${r.partName}.`,
      ...r.comment ? [`Комментарий: ${r.comment}.`] : [],
      `Шаар: ${r.city || myCity || "Кыргызстан"}.`,
      `Менин номерим: ${r.phone || "—"}.`,
      "Бааңыз канча, барбы? Сунушуңузду ушул жерге же мини-аппка жазыңыз."
    ].join(`
`);
  }
  async function markSent(r, shopKey) {
    if ((r.sentTo || []).includes(shopKey))
      return;
    const upd = { ...r, sentTo: [...r.sentTo || [], shopKey] };
    setRequests((prev) => prev.map((x) => x.id === r.id ? upd : x));
    const { id, ...val } = upd;
    await replaceRec("requests", id, val);
  }
  async function saveShopPatch(shop, patch) {
    if (patch.whatsapp !== undefined && patch.whatsapp.replace(/\D/g, "").length < 12) {
      showToast(L("WhatsApp номер: 996 менен, 12 цифра", "WhatsApp номер: 996 менен, 12 цифра"));
      return;
    }
    const whatsapp = patch.whatsapp !== undefined ? patch.whatsapp.replace(/\D/g, "") : shop.whatsapp;
    const enabled = patch.enabled !== undefined ? patch.enabled : shop.enabled;
    const curPay = payInfoFor(shop.key, shop.name);
    const payBankV = patch.payBank ?? curPay.bank;
    const payNumberV = patch.payNumber !== undefined ? patch.payNumber.replace(/[^\d+]/g, "") : curPay.number;
    const payNameV = patch.payName ?? curPay.holder;
    const extra = { telegram: patch.telegram ?? shop.telegram ?? "", tgConnected: patch.tgConnected ?? shop.tgConnected, tgChat: patch.tgChat ?? shop.tgChat, openTime: patch.openTime ?? shop.openTime, closeTime: patch.closeTime ?? shop.closeTime, closedDays: patch.closedDays ?? shop.closedDays, returnPolicy: patch.returnPolicy ?? shop.returnPolicy, city: patch.city ?? shop.city, region: patch.region ?? shop.region, shipOther: patch.shipOther ?? shop.shipOther, shipMethods: patch.shipMethods ?? shop.shipMethods, shipPrice: patch.shipPrice ?? shop.shipPrice, shipDays: patch.shipDays ?? shop.shipDays };
    if (shop.isStatic) {
      const ex = shopSettings.find((x) => x.shopKey === shop.key);
      if (ex) {
        const upd = { ...ex, whatsapp, enabled, payBank: payBankV, payNumber: payNumberV, payName: payNameV, ...extra };
        setShopSettings((prev) => prev.map((x) => x.id === ex.id ? upd : x));
        const { id, ...val } = upd;
        await replaceRec("shop_settings", id, val);
      } else {
        const val = { shopKey: shop.key, whatsapp, enabled, payBank: payBankV, payNumber: payNumberV, payName: payNameV, ...extra };
        const id = await createRec("shop_settings", val);
        setShopSettings((prev) => [...prev, { id, ...val }]);
      }
    } else {
      const target = shops.find((s) => s.id === shop.key);
      if (target) {
        const upd = { ...target, whatsapp, enabled, payBank: payBankV, payNumber: payNumberV, payName: payNameV, ...extra };
        setShops((prev) => prev.map((s) => s.id === target.id ? upd : s));
        const { id, ...val } = upd;
        await replaceRec("shops", id, val);
      }
    }
    showToast(patch.tgConnected !== undefined ? patch.tgConnected ? L("Telegram бот туташты ✓ Запросы будут приходить ботом", "Telegram бот туташты ✓ Суроолор бот менен келет") : L("Telegram бот отключён", "Telegram бот өчүрүлдү") : patch.shipOther !== undefined || patch.shipPrice !== undefined ? L("Доставка в другие города сохранена ✓", "Башка шаарга жөнөтүү сакталды ✓") : patch.openTime !== undefined || patch.returnPolicy !== undefined || patch.telegram !== undefined ? L("Настройки магазина сохранены ✓", "Дүкөн жөндөөлөрү сакталды ✓") : patch.payNumber !== undefined || patch.payBank !== undefined ? L("Реквизиты оплаты продавца сохранены ✓", "Сатуучунун төлөм реквизиттери сакталды ✓") : patch.enabled !== undefined ? `${shop.name}: ${enabled ? L("магазин виден покупателям", "дүкөн кардарларга көрүнөт") : L("магазин скрыт", "дүкөн жашырылды")}` : `WhatsApp ${L("сохранён", "сакталды")}: +${whatsapp}`);
  }
  const carLabel = car ? `${car.brand} ${car.model} ${car.year}` : "";
  const carKey = car ? `${car.brand} ${car.model}` : "";
  const bodyLabel = (b) => {
    if (b === "suv")
      b = "crossover";
    if (b === "van")
      b = "minivan";
    const t = BODY_TYPES.find((x) => x.id === b);
    return t ? L(t.ru, t.kg) : b || "";
  };
  const steerLabel = (s) => s === "left" ? L("Левый руль", "Сол руль") : s === "right" ? L("Правый руль", "Оң руль") : s || "";
  const allParts = useMemo(() => [
    ...PARTS,
    ...sellerParts.filter((sp) => !sp.hidden).map((sp) => ({ ...P(sp.id, sp.cat || subById(sp.sub)?.cat || "engine", sp.name, sp.name, sp.article, sp.brand, sp.price, sp.compatCars?.length ? sp.compatCars : [sp.carLabel]), sub: sp.sub, years: sp.compatYears || "", photoId: sp.photoId || subById(sp.sub)?.photo || inferPhotoId(sp.name, sp.cat), photoUrl: sp.photoUrl || "" }))
  ], [sellerParts]);
  const filtered = useMemo(() => {
    let list = allParts;
    if (view === "catalog" && catLevel === "parts" && selSub)
      list = list.filter((p) => subIdForPart(p) === selSub);
    if (view === "catalog" && catLevel === "subs" && selCat)
      list = list.filter((p) => catIdForPart(p) === selCat);
    if (onlyMine && car)
      list = list.filter((p) => p.cars.includes(carKey));
    if (fBrand)
      list = list.filter((p) => p.cars.some((c) => fModel ? c === `${fBrand} ${fModel}` : c.startsWith(fBrand + " ")));
    const q = query.trim().toLowerCase();
    if (q && searchMode === "name")
      list = list.filter((p) => (p.nameRu + " " + p.nameKg + " " + p.brand).toLowerCase().includes(q));
    if (q && searchMode === "article")
      list = list.filter((p) => p.article.replace(/[^a-z0-9]/gi, "").toLowerCase().includes(q.replace(/[^a-z0-9]/gi, "")));
    if (priceF === "lt1000")
      list = list.filter((p) => minPrice(p) < 1000);
    if (priceF === "mid")
      list = list.filter((p) => minPrice(p) >= 1000 && minPrice(p) <= 5000);
    if (priceF === "gt5000")
      list = list.filter((p) => minPrice(p) > 5000);
    if (kindF === "used")
      list = list.filter((p) => p.used);
    list = list.filter((p) => partCities(p).some((c) => geoMatchCity(c)));
    const sorted = [...list].sort((a, b) => Number(partStockAvail(a) <= 0) - Number(partStockAvail(b) <= 0) || Number(partCities(b).includes(myCity)) - Number(partCities(a).includes(myCity)) || (catSort === "cheap" ? minPrice(a) - minPrice(b) : catSort === "expensive" ? minPrice(b) - minPrice(a) : L(a.nameRu, a.nameKg).localeCompare(L(b.nameRu, b.nameKg))));
    return sorted;
  }, [allParts, view, catLevel, selSub, selCat, onlyMine, car, carKey, fBrand, fModel, query, searchMode, priceF, kindF, catSort, lang, myCity, geoFilter, geoSel, sellerParts, shops, shopSettings, orders]);
  useEffect(() => {
    setVisible(15);
    setPage(1);
  }, [selCat, selSub, catLevel, query, onlyMine, priceF, kindF, view, catSort]);
  const cartTotal = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const cartCount = cart.reduce((a, i) => a + i.qty, 0);
  async function addToCart(title, brand, article, price, seller, photoId, deliveryPrice, stock) {
    const ex = cart.find((i) => i.article === article && i.seller === seller && i.brand === brand && (i.stockKey || "") === (stock?.stockKey || ""));
    const avail = stock?.avail ?? (ex ? cartAvail(ex) : Number.POSITIVE_INFINITY);
    if ((ex?.qty || 0) + 1 > avail) {
      showToast(`Кампада болгону ${Math.max(0, avail)} шт калды`);
      return false;
    }
    if (ex) {
      const upd = { ...ex, qty: ex.qty + 1, deliveryPrice: deliveryPrice ?? ex.deliveryPrice, partId: stock?.partId ?? ex.partId, replyId: stock?.replyId ?? ex.replyId, stockKey: stock?.stockKey ?? ex.stockKey, stockTotal: stock?.stockTotal ?? ex.stockTotal };
      setCart(cart.map((i) => i.id === ex.id ? upd : i));
      const { id, ...val } = upd;
      await replaceRec("cart_items", id, val);
    } else {
      const item = { id: "tmp", title, brand, article, price, seller, qty: 1, photoId: photoId || inferPhotoId(title), deliveryPrice, partId: stock?.partId, replyId: stock?.replyId, stockKey: stock?.stockKey, stockTotal: stock?.stockTotal };
      const { id: _t, ...val } = item;
      item.id = await createRec("cart_items", val);
      setCart((prev) => [...prev, item]);
    }
    showToast(L("Добавлено в корзину", "Себетке кошулду"));
    return true;
  }
  const go = (v) => {
    setView(v);
    setSub(null);
    if (v === "catalog") {
      setCatLevel("cats");
      setSelCat("");
      setSelSub("");
    }
    window.scrollTo({ top: 0 });
  };
  const openCategory = (catId) => {
    setSelCat(catId);
    setSelSub("");
    setCatLevel("subs");
    setView("catalog");
    setSub(null);
    window.scrollTo({ top: 0 });
  };
  const openSub = (subId) => {
    const s = subById(subId);
    if (s)
      setSelCat(s.cat);
    setSelSub(subId);
    setCatLevel("parts");
    setView("catalog");
    setSub(null);
    window.scrollTo({ top: 0 });
  };
  const catName = (id) => {
    const c = CATS.find((x) => x.id === id);
    return c ? L(c.ru, c.kg) : id;
  };
  const subName = (id) => {
    const s = subById(id);
    return s ? L(s.ru, s.kg) : "";
  };
  const partsOfSub = (subId) => allParts.filter((p) => subIdForPart(p) === subId && (!onlyMine || !car || p.cars.includes(carKey)));
  const offersOfSub = (subId) => partsOfSub(subId).reduce((a, p) => a + offersFor(p).length, 0);
  const catIcon = (id, size = 26) => {
    const c = CATS.find((x) => x.id === id);
    const Icon = c ? c.Icon : Wrench;
    return /* @__PURE__ */ jsxDEV(Icon, {
      size,
      strokeWidth: 1.8
    }, undefined, false, undefined, this);
  };
  const kindLabel = (k) => k === "orig" ? L("Оригинал", "Оригинал") : k === "analog" ? L("Аналог", "Аналог") : L("Б/у", "Колдонулган");
  const daysLabel = (d) => d === 0 ? L("сегодня", "бүгүн") : d === 1 ? L("1 день", "1 күн") : L("3 дня", "3 күн");
  const inp = "w-full border border-[var(--line)] rounded-xl px-3 py-3 outline-none focus:border-[var(--primary)] bg-white";
  function photoTop(src, alt, gallery) {
    return /* @__PURE__ */ jsxDEV("button", {
      type: "button",
      "aria-label": alt,
      onClick: () => openLightbox(src, alt, gallery),
      className: "relative block w-full aspect-[4/3] bg-white overflow-hidden rounded-xl border border-[var(--line)]",
      children: [
        /* @__PURE__ */ jsxDEV("img", {
          src,
          alt,
          loading: "lazy",
          className: "w-full h-full object-contain"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("span", {
          className: "absolute bottom-2 right-2 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center",
          children: /* @__PURE__ */ jsxDEV(ZoomIn, {
            size: 16
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function fitBadge(p) {
    if (!car || !p.cars.length)
      return /* @__PURE__ */ jsxDEV("span", {
        className: "inline-flex text-[11px] font-extrabold bg-[var(--surface2)] text-[var(--muted)] px-2 py-0.5 rounded-full",
        children: L("Уточните, подходит ли", "Туура келеби тактаңыз")
      }, undefined, false, undefined, this);
    const yearOk = !p.years || !car.year || (() => {
      const m = p.years.match(/(\d{4})\D+(\d{4})/);
      return !m || Number(car.year) >= Number(m[1]) && Number(car.year) <= Number(m[2]);
    })();
    if (p.cars.includes(carKey) && yearOk)
      return /* @__PURE__ */ jsxDEV("span", {
        className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[#e2f5ec] text-[var(--green)] px-2 py-0.5 rounded-full",
        children: [
          /* @__PURE__ */ jsxDEV(BadgeCheck, {
            size: 12
          }, undefined, false, undefined, this),
          L(`Подходит к вашей ${carLabel} ✓`, `Сиздин ${carLabel}га туура келет ✓`)
        ]
      }, undefined, true, undefined, this);
    return /* @__PURE__ */ jsxDEV("span", {
      className: "inline-flex text-[11px] font-extrabold bg-[#fde8e8] text-[var(--red)] px-2 py-0.5 rounded-full",
      children: L(`Не подходит к ${carLabel} ✗`, `${carLabel}га туура келбейт ✗`)
    }, undefined, false, undefined, this);
  }
  const isWatching = (partId) => watches.some((w) => w.partId === partId);
  async function toggleWatch(p) {
    const ex = watches.find((w) => w.partId === p.id);
    if (ex) {
      setWatches((prev) => prev.filter((w) => w.id !== ex.id));
      await deleteRec("price_watches", ex.id);
      showToast(L("Слежение за ценой отключено", "Бааны көзөмөлдөө өчүрүлдү"));
      return;
    }
    const val = { partId: p.id, title: L(p.nameRu, p.nameKg), sub: subIdForPart(p), basePrice: minPrice(p), lastPrice: minPrice(p) };
    const id = await createRec("price_watches", val);
    setWatches((prev) => [...prev, { id, ...val }]);
    showToast(L("Следим за ценой: сообщим, если подешевеет", "Бааны көзөмөлдөйбүз: арзандаса кабарлайбыз"));
  }
  const specName = (id) => {
    const s = MASTER_SPECS.find((x) => x.id === id);
    return s ? L(s.ru, s.kg) : id;
  };
  const masterRating = (m) => m.reviews?.length ? Math.round(m.reviews.reduce((a, r) => a + r.rating, 0) / m.reviews.length * 10) / 10 : null;
  function mastersBlock(specId) {
    const list = masters.filter((m) => !m.hidden && (!specId || m.spec === specId) && geoMatchCity(m.city || "Ош")).sort((a, b) => Number((b.city || "Ош") === myCity) - Number((a.city || "Ош") === myCity) || Number(!!b.pro) - Number(!!a.pro)).slice(0, 3);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm mt-3",
      children: [
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsxDEV(Hammer, {
              size: 18,
              className: "text-[var(--primary)]"
            }, undefined, false, undefined, this),
            "Ким коюп берет? ",
            L("Мастера", "Усталар"),
            specId ? ` · ${specName(specId)}` : ""
          ]
        }, undefined, true, undefined, this),
        list.length === 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm text-[var(--muted)] mt-2",
          children: L("Мастеров этой специализации пока нет", "Бул адистикте уста азырынча жок")
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "space-y-2 mt-2",
          children: list.map((m) => /* @__PURE__ */ jsxDEV("div", {
            className: "flex items-center gap-2 bg-[var(--surface2)] rounded-xl p-2.5",
            children: [
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex-1 min-w-0",
                children: [
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "font-bold text-sm [overflow-wrap:anywhere]",
                    children: [
                      m.name,
                      " ",
                      m.pro && /* @__PURE__ */ jsxDEV("span", {
                        className: "text-[10px] font-extrabold bg-[var(--ink)] text-[var(--accent)] px-1.5 py-0.5 rounded",
                        children: "PRO"
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "text-xs text-[var(--muted)] [overflow-wrap:anywhere]",
                    children: [
                      specName(m.spec),
                      " · ",
                      m.city || "Ош",
                      ", ",
                      m.district,
                      " · ",
                      L("от", "баштап"),
                      " ",
                      fmt(m.priceFrom),
                      masterRating(m) ? ` · ★ ${masterRating(m)}` : ""
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "mt-1",
                    children: cityBadgeFor(m.city || "Ош")
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("a", {
                href: waHref(m.whatsapp, `Салам! Tetik.Carтан: тетик коюп берүү керек. ${specName(m.spec)}.`),
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "WhatsApp",
                className: "w-10 h-10 rounded-xl bg-[#128c4a] text-white flex items-center justify-center shrink-0",
                children: /* @__PURE__ */ jsxDEV(MessageCircle, {
                  size: 18
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("a", {
                href: `tel:+${m.whatsapp}`,
                "aria-label": L("Позвонить", "Чалуу"),
                className: "w-10 h-10 rounded-xl bg-[var(--green)] text-white flex items-center justify-center shrink-0",
                children: /* @__PURE__ */ jsxDEV(Phone, {
                  size: 18
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this)
            ]
          }, m.id, true, undefined, this))
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => {
            setSub("masters");
            window.scrollTo({ top: 0 });
          },
          className: "mt-3 w-full py-2.5 rounded-xl bg-[var(--surface2)] font-extrabold text-[var(--primary)]",
          children: L("Все мастера / стать мастером", "Бардык усталар / уста болуу")
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function replyPhotos(x) {
    const ids = (x.photoIds || []).filter((id) => PHOTOS[id]);
    if (!ids.length)
      return null;
    const gallery = ids.map((id) => ({ src: PHOTOS[id], alt: `${x.shop} — ${L("фото предложения", "сунуштун сүрөтү")}` }));
    return /* @__PURE__ */ jsxDEV("div", {
      className: "mt-2",
      children: [
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2 overflow-x-auto no-scrollbar",
          children: gallery.map((g, i) => /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            "aria-label": g.alt,
            onClick: () => openLightbox(g.src, g.alt, gallery),
            className: "shrink-0 w-24 aspect-[4/3] bg-white rounded-xl border border-[var(--line)] overflow-hidden",
            children: /* @__PURE__ */ jsxDEV("img", {
              src: g.src,
              alt: g.alt,
              loading: "lazy",
              className: "w-full h-full object-contain"
            }, undefined, false, undefined, this)
          }, i, false, undefined, this))
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-[10px] font-extrabold text-[var(--muted)] mt-1",
          children: [
            "3D сүрөт, үлгү · ",
            ids.length,
            "/5"
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  const noUploadNote = /* @__PURE__ */ jsxDEV("p", {
    className: "text-xs font-bold text-[var(--muted)] bg-[var(--surface2)] rounded-xl px-3 py-2.5",
    children: L("Для этого раздела пока доступен только пример фото категории.", "Бул бөлүмдө азырынча категориянын үлгү сүрөтү гана көрсөтүлөт.")
  }, undefined, false, undefined, this);
  function partCard(p) {
    const fits = car && p.cars.includes(carKey);
    const fav = isFav(p.id);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "relative w-full h-full bg-[var(--surface)] rounded-2xl overflow-hidden flex flex-col shadow-sm",
      children: [
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          "aria-label": L("Избранное", "Тандалгандар"),
          onClick: () => toggleFav(p.id),
          className: `absolute top-2 right-2 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow ${fav ? "bg-[var(--red)] text-white" : "bg-white text-[var(--muted)]"}`,
          children: /* @__PURE__ */ jsxDEV(Heart, {
            size: 18,
            fill: fav ? "currentColor" : "none"
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => {
            setOpenPart(p);
            setSub("part");
            setOfferSort("cheap");
            window.scrollTo({ top: 0 });
          },
          className: "w-full flex-1 text-left flex flex-col active:scale-[0.99] transition",
          children: [
            /* @__PURE__ */ jsxDEV("span", {
              className: "relative block w-full aspect-[4/3] bg-white shrink-0",
              children: [
                /* @__PURE__ */ jsxDEV("img", {
                  src: photoForPart(p),
                  alt: L(p.nameRu, p.nameKg),
                  loading: "lazy",
                  className: "w-full h-full object-contain"
                }, undefined, false, undefined, this),
                fits && /* @__PURE__ */ jsxDEV("span", {
                  className: "absolute top-2 left-2 inline-flex items-center gap-1 text-[11px] font-extrabold bg-[var(--green)] text-white px-2 py-0.5 rounded-full",
                  children: [
                    /* @__PURE__ */ jsxDEV(BadgeCheck, {
                      size: 12
                    }, undefined, false, undefined, this),
                    L("Подходит", "Туура келет"),
                    " ✓"
                  ]
                }, undefined, true, undefined, this),
                p.used && /* @__PURE__ */ jsxDEV("span", {
                  className: "absolute bottom-2 left-2 text-[11px] font-extrabold bg-[#efe6d8] text-[#8a6d1f] px-2 py-0.5 rounded-full",
                  children: L("Б/у есть", "Колдонулганы бар")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "flex-1 w-full min-w-0 p-3 flex flex-col",
              children: [
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block text-[10px] font-extrabold text-[var(--muted)]",
                  children: "3D сүрөт, үлгү"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block font-bold leading-tight mt-0.5 [overflow-wrap:anywhere]",
                  children: L(p.nameRu, p.nameKg)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block text-[11px] text-[var(--muted)] mt-1 [overflow-wrap:anywhere]",
                  children: [
                    p.brand,
                    " · ",
                    p.article,
                    " · ",
                    subName(subIdForPart(p))
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block mt-1.5",
                  children: fitBadge(p)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block mt-1",
                  children: cityBadgeFor(partCities(p).includes(myCity) ? myCity : partCities(p)[0])
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block mt-1",
                  children: stockBadge(partStockAvail(p))
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block text-[11px] text-[var(--muted)] mt-1 [overflow-wrap:anywhere]",
                  children: [
                    L("Подходит", "Туура келет"),
                    ": ",
                    p.cars.slice(0, 3).join(", "),
                    p.years ? ` · ${p.years}` : ""
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "mt-auto pt-2 flex items-end justify-between gap-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "min-w-0",
                      children: [
                        /* @__PURE__ */ jsxDEV("span", {
                          className: "block text-[11px] text-[var(--muted)]",
                          children: L("от", "баштап")
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV("span", {
                          className: "block font-extrabold text-[var(--primary)] leading-tight",
                          children: fmt(minPrice(p))
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "text-[11px] font-bold text-[var(--muted)] shrink-0",
                      children: [
                        offersFor(p).length,
                        " ",
                        L("предл.", "сунуш")
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        partStockAvail(p) <= 0 ? /* @__PURE__ */ jsxDEV("span", {
          className: "mx-3 mb-3 block",
          children: stockWatchBtn(p.id, L(p.nameRu, p.nameKg), sellerParts.find((s) => s.id === p.id)?.shop)
        }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => toggleWatch(p),
          className: `mx-3 mb-3 py-2 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 ${isWatching(p.id) ? "bg-[var(--accent)] text-[var(--ink)]" : "bg-[var(--surface2)] text-[var(--primary)]"}`,
          children: [
            /* @__PURE__ */ jsxDEV(Bell, {
              size: 14
            }, undefined, false, undefined, this),
            isWatching(p.id) ? L("Цена отслеживается ✓", "Баа көзөмөлдөнүүдө ✓") : L("Следить за ценой", "Бааны көзөмөлдөө")
          ]
        }, undefined, true, undefined, this)
      ]
    }, p.id, true, undefined, this);
  }
  function searchBox() {
    const vin = decodeVin(vinInput);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm",
      children: [
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-1 bg-[var(--surface2)] rounded-xl p-1",
          children: [["name", L("По названию", "Аталышы")], ["article", L("По артикулу", "Артикул")], ["vin", "VIN"]].map(([m, label]) => /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            onClick: () => setSearchMode(m),
            className: `flex-1 py-2 rounded-lg text-sm font-bold ${searchMode === m ? "bg-[var(--primary)] text-white" : "text-[var(--muted)]"}`,
            children: label
          }, m, false, undefined, this))
        }, undefined, false, undefined, this),
        searchMode === "vin" ? /* @__PURE__ */ jsxDEV("div", {
          className: "mt-3",
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: vinInput,
                  onChange: (e) => setVinInput(e.target.value.toUpperCase().slice(0, 17)),
                  placeholder: "JTDBR32E862012345",
                  className: "flex-1 min-w-0 border border-[var(--line)] rounded-xl px-3 py-3 font-mono text-sm uppercase outline-none focus:border-[var(--primary)]"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: `self-center text-xs font-bold ${vinInput.length === 17 ? "text-[var(--green)]" : "text-[var(--muted)]"}`,
                  children: [
                    vinInput.length,
                    "/17"
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            vinInput.length > 0 && vinInput.length < 17 && /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs text-[var(--red)] mt-2",
              children: L("VIN должен быть из 17 символов", "VIN 17 белгиден турушу керек")
            }, undefined, false, undefined, this),
            vin && /* @__PURE__ */ jsxDEV("div", {
              className: "mt-3 bg-[var(--surface2)] rounded-xl p-3",
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-bold",
                  children: [
                    L("Марка", "Марка"),
                    ": ",
                    vin.brand,
                    " · ",
                    L("Год", "Жылы"),
                    ": ",
                    vin.year
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => {
                    setGVin(vinInput);
                    setGTab("vin");
                    setSub("garage");
                  },
                  className: "mt-2 w-full py-2.5 rounded-xl bg-[var(--accent)] font-extrabold text-[var(--ink)]",
                  children: L("Добавить в гараж и подобрать детали", "Гаражга кошуп, тетик тандоо")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("div", {
          className: "mt-3 flex gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("label", {
              className: "flex-1 min-w-0 flex items-center gap-2 border border-[var(--line)] rounded-xl px-3 focus-within:border-[var(--primary)]",
              children: [
                /* @__PURE__ */ jsxDEV(Search, {
                  size: 18,
                  className: "text-[var(--muted)] shrink-0"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: query,
                  onChange: (e) => setQuery(e.target.value),
                  placeholder: searchMode === "article" ? "90915-10003" : L("Тетик, артикул же VIN издөө", "Тетик, артикул же VIN издөө"),
                  className: "flex-1 min-w-0 py-3 outline-none bg-transparent"
                }, undefined, false, undefined, this),
                query && /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  "aria-label": "x",
                  onClick: () => setQuery(""),
                  children: /* @__PURE__ */ jsxDEV(X, {
                    size: 16
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => go("catalog"),
              className: "px-4 rounded-xl bg-[var(--primary)] text-white font-bold",
              children: L("Найти", "Табуу")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function garageBanner() {
    const details = car ? [bodyLabel(car.body), car.engine, steerLabel(car.steering)].filter(Boolean).join(" · ") : "";
    return /* @__PURE__ */ jsxDEV("div", {
      className: "w-full flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-white shadow-sm",
      style: { background: "linear-gradient(120deg,var(--primary-dark),var(--primary))" },
      children: [
        /* @__PURE__ */ jsxDEV("span", {
          className: "w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0",
          children: /* @__PURE__ */ jsxDEV(Car, {
            size: 20
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => setSub("garage"),
          className: "flex-1 min-w-0 text-left leading-tight",
          children: [
            /* @__PURE__ */ jsxDEV("span", {
              className: "block font-extrabold text-sm leading-tight [overflow-wrap:anywhere]",
              children: car ? carLabel : L("Добавьте машину — подберём детали под неё", "Машина кошуңуз — тетик ага тандалат")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "block text-[11px] text-white/85 leading-tight",
              children: car ? details : L("Гараж: марка и модель из каталога или по VIN", "Гараж: каталогдон марка/модель же VIN боюнча")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => setSub("garage"),
          className: "shrink-0 px-3 py-2 rounded-xl bg-[var(--accent)] text-[var(--ink)] text-xs font-extrabold leading-tight",
          children: car ? L("Изменить", "Өзгөртүү") : L("Добавить машину", "Машина кошуу")
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function backBtn(title) {
    return /* @__PURE__ */ jsxDEV("div", {
      className: "flex items-center gap-2 mb-3",
      children: [
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          "aria-label": "back",
          onClick: () => setSub(null),
          className: "w-10 h-10 rounded-xl bg-[var(--surface)] shadow-sm flex items-center justify-center shrink-0",
          children: /* @__PURE__ */ jsxDEV(ArrowLeft, {
            size: 20
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("h2", {
          className: "font-display text-base sm:text-lg font-bold [overflow-wrap:anywhere]",
          children: title
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function carPicker(o) {
    const brands = searchSort(Object.keys(CAR_CATALOG), o.brandQ);
    const models = o.brand ? searchSort(CAR_CATALOG[o.brand] || [], o.modelQ) : [];
    const chip = (active) => `px-2 py-2.5 rounded-xl text-sm font-extrabold leading-tight [overflow-wrap:anywhere] ${active ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)] text-[var(--ink)]"}`;
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-2",
      children: [
        /* @__PURE__ */ jsxDEV("label", {
          className: "flex items-center gap-2 border border-[var(--line)] rounded-xl px-3 bg-white focus-within:border-[var(--primary)]",
          children: [
            /* @__PURE__ */ jsxDEV(Search, {
              size: 17,
              className: "text-[var(--muted)] shrink-0"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: o.brandQ,
              onChange: (e) => o.setBrandQ(e.target.value),
              placeholder: L("Поиск марки: Toyota, Honda…", "Марка издөө: Toyota, Honda…"),
              className: "flex-1 min-w-0 py-2.5 outline-none bg-transparent"
            }, undefined, false, undefined, this),
            o.brandQ && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              "aria-label": "x",
              onClick: () => o.setBrandQ(""),
              children: /* @__PURE__ */ jsxDEV(X, {
                size: 15
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-52 overflow-y-auto pr-0.5",
          children: [
            brands.map((b) => /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              "aria-pressed": o.brand === b,
              onClick: () => o.onBrand(b),
              className: chip(o.brand === b),
              children: b
            }, b, false, undefined, this)),
            brands.length === 0 && /* @__PURE__ */ jsxDEV("p", {
              className: "col-span-full text-sm text-[var(--muted)] text-center py-2",
              children: L("Марка не нашлась", "Марка табылбады")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        o.brand && /* @__PURE__ */ jsxDEV(Fragment, {
          children: [
            /* @__PURE__ */ jsxDEV("label", {
              className: "flex items-center gap-2 border border-[var(--line)] rounded-xl px-3 bg-white focus-within:border-[var(--primary)]",
              children: [
                /* @__PURE__ */ jsxDEV(Search, {
                  size: 17,
                  className: "text-[var(--muted)] shrink-0"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: o.modelQ,
                  onChange: (e) => o.setModelQ(e.target.value),
                  placeholder: `${L("Модель", "Модель")} ${o.brand}…`,
                  className: "flex-1 min-w-0 py-2.5 outline-none bg-transparent"
                }, undefined, false, undefined, this),
                o.modelQ && /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  "aria-label": "x",
                  onClick: () => o.setModelQ(""),
                  children: /* @__PURE__ */ jsxDEV(X, {
                    size: 15
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-52 overflow-y-auto pr-0.5",
              children: [
                models.map((m) => /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  "aria-pressed": o.model === m,
                  onClick: () => o.onModel(m),
                  className: chip(o.model === m),
                  children: m
                }, m, false, undefined, this)),
                models.length === 0 && /* @__PURE__ */ jsxDEV("p", {
                  className: "col-span-full text-sm text-[var(--muted)] text-center py-2",
                  children: L("Модель не нашлась", "Модель табылбады")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function garagePage() {
    const decoded = decodeVin(gVin);
    const lab = "block text-xs font-bold text-[var(--muted)] uppercase tracking-wide mb-1 mt-3";
    const stepTitles = [L("Марка", "Марка"), L("Модель", "Модель"), L("Год", "Жылы"), L("Кузов", "Кузов"), L("Двигатель", "Кыймылдаткыч"), L("Руль", "Руль")];
    const engineLabel = gVolume && gFuel ? `${gVolume} ${gFuel}` : "";
    const selectedVals = [gBrand, gModel, gYear, gBody ? bodyLabel(gBody) : "", engineLabel, gSteering ? steerLabel(gSteering) : ""];
    const canSave = selectedVals.every(Boolean);
    const goStep = (n) => {
      setGStep(n);
      setGStepQ("");
    };
    const stepReachable = (n) => n === 1 || selectedVals.slice(0, n - 1).every(Boolean);
    const pickBrand = (b) => {
      if (b !== gBrand) {
        setGBrand(b);
        setGModel("");
        setGCustomModel("");
        setGOtherModelOpen(false);
      }
      setGOtherBrandOpen(false);
      goStep(2);
    };
    const pickModel = (m) => {
      setGModel(m);
      setGOtherModelOpen(false);
      goStep(3);
    };
    const pickVolume = (v) => {
      setGVolume(v);
      if (gFuel)
        goStep(6);
    };
    const pickFuel = (f) => {
      setGFuel(f);
      if (gVolume)
        goStep(6);
    };
    const resetWizard = () => {
      setGBrand("");
      setGModel("");
      setGYear("");
      setGBody("");
      setGVolume("");
      setGFuel("");
      setGSteering("");
      setGCustomBrand("");
      setGCustomModel("");
      setGOtherBrandOpen(false);
      setGOtherModelOpen(false);
      goStep(1);
    };
    async function save(c) {
      await guard("car", async () => {
        if (editCarId) {
          const upd = { ...c, id: editCarId, active: car?.id === editCarId };
          setCars((prev) => prev.map((x) => x.id === editCarId ? upd : x));
          if (upd.active)
            setCar(upd);
          const { id: id2, ...val } = upd;
          await replaceRec("cars", id2, val);
          setEditCarId("");
          showToast(L("Машина обновлена ✓", "Машина жаңыртылды ✓"));
          return;
        }
        const id = await createRec("cars", { ...c, active: true });
        for (const old of cars)
          if (old.id && old.active) {
            const { id: oid, ...ov } = old;
            await replaceRec("cars", oid, { ...ov, active: false });
          }
        const saved = { ...c, id, active: true };
        setCars((prev) => [...prev.map((x) => ({ ...x, active: false })), saved]);
        setCar(saved);
        setOnlyMine(true);
        resetWizard();
        go("catalog");
        showToast(`${L("Машина сохранена", "Машина сакталды")}: ${c.brand} ${c.model} ${c.year}`);
      });
    }
    async function selectCar(c) {
      setCar({ ...c, active: true });
      setOnlyMine(true);
      setCars((prev) => prev.map((x) => ({ ...x, active: x.id === c.id })));
      for (const x of cars)
        if (x.id) {
          const { id, ...val } = x;
          await replaceRec("cars", id, { ...val, active: x.id === c.id });
        }
      showToast(`${L("Активная машина", "Активдүү машина")}: ${c.brand} ${c.model} ${c.year}`);
    }
    async function removeCar(c) {
      if (!c.id)
        return;
      const rest = cars.filter((x) => x.id !== c.id);
      setCars(rest);
      await deleteRec("cars", c.id);
      if (car?.id === c.id) {
        const nxt = rest[rest.length - 1] || null;
        setCar(nxt);
        if (nxt?.id) {
          const { id, ...val } = nxt;
          await replaceRec("cars", id, { ...val, active: true });
          setCars(rest.map((x) => ({ ...x, active: x.id === nxt.id })));
        }
      }
      showToast(L("Машина удалена", "Машина өчүрүлдү"));
    }
    function editCar(c) {
      setEditCarId(c.id || "");
      setGTab("manual");
      const brand = c.brand === "Mercedes" ? "Mercedes-Benz" : c.brand;
      setGBrand(brand);
      setGCustomBrand(CAR_CATALOG[brand] ? "" : brand);
      setGOtherBrandOpen(!CAR_CATALOG[brand]);
      setGModel(c.model || "");
      setGCustomModel(CAR_CATALOG[brand]?.includes(c.model) ? "" : c.model || "");
      setGOtherModelOpen(!!c.model && !CAR_CATALOG[brand]?.includes(c.model));
      setGYear(c.year || "");
      setGBody(c.body === "suv" ? "crossover" : c.body === "van" ? "minivan" : c.body || "");
      const em = (c.engine || "").trim().match(/^([\d.]+)\s+(.+)$/);
      if (em && ENGINE_VOLUMES.includes(em[1])) {
        setGVolume(em[1]);
        setGFuel(em[2].toLowerCase());
      } else {
        setGVolume("");
        setGFuel(ENGINE_FUELS.some((f) => f.id === (c.engine || "").toLowerCase()) ? (c.engine || "").toLowerCase() : "");
      }
      setGSteering(c.steering || "");
      goStep(1);
      window.scrollTo({ top: 0 });
    }
    return /* @__PURE__ */ jsxDEV("div", {
      children: [
        backBtn(L("Гараж", "Гараж")),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-1 bg-[var(--surface)] rounded-xl p-1 shadow-sm",
          children: [["manual", L("Из каталога марок", "Маркалар каталогунан")], ["vin", L("По VIN", "VIN боюнча")]].map(([m, label]) => /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            onClick: () => setGTab(m),
            className: `flex-1 py-2.5 rounded-lg font-bold ${gTab === m ? "bg-[var(--primary)] text-white" : "text-[var(--muted)]"}`,
            children: label
          }, m, false, undefined, this))
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 mt-3 shadow-sm",
          children: [
            gTab === "vin" ? /* @__PURE__ */ jsxDEV(Fragment, {
              children: [
                /* @__PURE__ */ jsxDEV("label", {
                  className: lab,
                  children: [
                    "VIN (17 ",
                    L("символов", "белги"),
                    ")"
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: gVin,
                  onChange: (e) => setGVin(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 17)),
                  placeholder: "JTDBR32E862012345",
                  className: `w-full border-2 rounded-xl px-3 py-3 font-mono uppercase outline-none ${gVin.length > 0 && gVin.length < 17 ? "border-[var(--red)]" : "border-[var(--line)] focus:border-[var(--primary)]"}`
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("p", {
                  className: `text-xs mt-1 font-bold ${gVin.length === 17 ? "text-[var(--green)]" : gVin.length ? "text-[var(--red)]" : "text-[var(--muted)]"}`,
                  children: [
                    gVin.length,
                    "/17",
                    gVin.length > 0 && gVin.length < 17 ? ` — ${L("нужно ещё", "дагы керек")} ${17 - gVin.length}` : gVin.length === 17 ? " ✓" : ""
                  ]
                }, undefined, true, undefined, this),
                decoded && /* @__PURE__ */ jsxDEV("p", {
                  className: "mt-2 font-bold bg-[var(--surface2)] rounded-xl p-3",
                  children: [
                    L("Определено", "Аныкталды"),
                    ": ",
                    decoded.brand,
                    ", ",
                    decoded.year,
                    " ",
                    L("год", "жыл")
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  disabled: !decoded,
                  onClick: () => {
                    if (!decoded)
                      return;
                    if (decoded.brand !== gBrand) {
                      setGModel("");
                      setGCustomModel("");
                    }
                    setGBrand(decoded.brand === "—" ? "" : decoded.brand);
                    setGCustomBrand(CAR_CATALOG[decoded.brand] ? "" : decoded.brand === "—" ? "" : decoded.brand);
                    if (/^\d{4}$/.test(decoded.year))
                      setGYear(decoded.year);
                    setGTab("manual");
                    goStep(decoded.brand === "—" ? 1 : 2);
                  },
                  className: "mt-4 w-full py-3.5 rounded-xl bg-[var(--primary)] text-white font-extrabold disabled:opacity-40",
                  children: L("Продолжить: выбрать модель из каталога", "Улантуу: каталогдон модель тандоо")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("div", {
              children: [
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex gap-1",
                  role: "list",
                  "aria-label": L("Шаги выбора машины", "Машина тандоо кадамдары"),
                  children: stepTitles.map((t, i) => /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    disabled: !stepReachable(i + 1),
                    onClick: () => goStep(i + 1),
                    className: "flex-1 min-w-0 disabled:opacity-40",
                    children: [
                      /* @__PURE__ */ jsxDEV("span", {
                        className: `block h-1.5 rounded-full ${i + 1 < gStep || selectedVals[i] ? "bg-[var(--green)]" : i + 1 === gStep ? "bg-[var(--primary)]" : "bg-[var(--line)]"}`
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("span", {
                        className: `block text-[10px] font-extrabold leading-tight mt-1 truncate ${i + 1 === gStep ? "text-[var(--primary)]" : "text-[var(--muted)]"}`,
                        children: t
                      }, undefined, false, undefined, this)
                    ]
                  }, t, true, undefined, this))
                }, undefined, false, undefined, this),
                selectedVals.some(Boolean) && /* @__PURE__ */ jsxDEV("p", {
                  className: "flex flex-wrap items-center gap-1 mt-2.5",
                  children: selectedVals.map((v, i) => v ? /* @__PURE__ */ jsxDEV("span", {
                    className: "inline-flex items-center gap-1",
                    children: [
                      i > 0 && selectedVals.slice(0, i).some(Boolean) && /* @__PURE__ */ jsxDEV(ChevronRight, {
                        size: 13,
                        className: "text-[var(--muted)]"
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => goStep(i + 1),
                        className: `px-2.5 py-1 rounded-full text-xs font-extrabold [overflow-wrap:anywhere] ${gStep === i + 1 ? "bg-[var(--primary)] text-white" : "bg-[#e2f5ec] text-[var(--green)]"}`,
                        children: v
                      }, undefined, false, undefined, this)
                    ]
                  }, i, true, undefined, this) : null)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex items-center gap-2 mt-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      "aria-label": L("Назад", "Артка"),
                      disabled: gStep === 1,
                      onClick: () => goStep(gStep - 1),
                      className: "w-10 h-10 rounded-xl bg-[var(--surface2)] flex items-center justify-center shrink-0 disabled:opacity-30",
                      children: /* @__PURE__ */ jsxDEV(ArrowLeft, {
                        size: 19
                      }, undefined, false, undefined, this)
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("h3", {
                      className: "font-display font-bold text-base [overflow-wrap:anywhere]",
                      children: [
                        L(`Шаг ${gStep} из 6`, `${gStep}-кадам / 6`),
                        " · ",
                        stepTitles[gStep - 1],
                        gStep === 2 && gBrand ? ` ${gBrand}` : ""
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("label", {
                  className: "mt-2.5 flex items-center gap-2 border border-[var(--line)] rounded-xl px-3 bg-white focus-within:border-[var(--primary)]",
                  children: [
                    /* @__PURE__ */ jsxDEV(Search, {
                      size: 18,
                      className: "text-[var(--muted)] shrink-0"
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("input", {
                      value: gStepQ,
                      onChange: (e) => setGStepQ(e.target.value),
                      placeholder: gStep === 1 ? L("Поиск марки: Toyota, Honda…", "Марка издөө: Toyota, Honda…") : gStep === 2 ? `${L("Поиск модели", "Модель издөө")} ${gBrand}…` : `${L("Поиск", "Издөө")}: ${stepTitles[gStep - 1].toLowerCase()}…`,
                      className: "flex-1 min-w-0 py-3 outline-none bg-transparent"
                    }, undefined, false, undefined, this),
                    gStepQ && /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      "aria-label": "x",
                      onClick: () => setGStepQ(""),
                      children: /* @__PURE__ */ jsxDEV(X, {
                        size: 16
                      }, undefined, false, undefined, this)
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                gStep === 1 && /* @__PURE__ */ jsxDEV("div", {
                  className: "mt-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("div", {
                      className: "grid grid-cols-2 sm:grid-cols-3 gap-1.5",
                      children: searchSort(Object.keys(CAR_CATALOG), gStepQ).map((b) => /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        "aria-pressed": gBrand === b,
                        onClick: () => pickBrand(b),
                        className: `px-2 py-3 rounded-xl text-sm font-extrabold leading-tight [overflow-wrap:anywhere] ${gBrand === b ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)]"}`,
                        children: b
                      }, b, false, undefined, this))
                    }, undefined, false, undefined, this),
                    searchSort(Object.keys(CAR_CATALOG), gStepQ).length === 0 && /* @__PURE__ */ jsxDEV("p", {
                      className: "text-sm text-[var(--muted)] text-center py-3",
                      children: L("Марка не нашлась — выберите «Башка марка» ниже", "Марка табылбады — төмөндөн «Башка марка» тандаңыз")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setGOtherBrandOpen(!gOtherBrandOpen),
                      className: "mt-2 w-full py-3 rounded-xl border-2 border-dashed border-[var(--line)] font-extrabold text-[var(--primary)]",
                      children: L("Башка марка", "Башка марка")
                    }, undefined, false, undefined, this),
                    gOtherBrandOpen && /* @__PURE__ */ jsxDEV("div", {
                      className: "flex gap-2 mt-2",
                      children: [
                        /* @__PURE__ */ jsxDEV("input", {
                          value: gCustomBrand,
                          onChange: (e) => setGCustomBrand(e.target.value),
                          placeholder: L("Название марки", "Марканын аты"),
                          className: `${inp} flex-1 min-w-0`
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV("button", {
                          type: "button",
                          disabled: !gCustomBrand.trim(),
                          onClick: () => pickBrand(gCustomBrand.trim()),
                          className: "px-4 rounded-xl bg-[var(--primary)] text-white font-extrabold shrink-0 disabled:opacity-40",
                          children: L("Выбрать", "Тандоо")
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                gStep === 2 && /* @__PURE__ */ jsxDEV("div", {
                  className: "mt-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("div", {
                      className: "grid grid-cols-2 sm:grid-cols-3 gap-1.5",
                      children: searchSort(CAR_CATALOG[gBrand] || [], gStepQ).map((m) => /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        "aria-pressed": gModel === m,
                        onClick: () => pickModel(m),
                        className: `px-2 py-3 rounded-xl text-sm font-extrabold leading-tight [overflow-wrap:anywhere] ${gModel === m ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)]"}`,
                        children: m
                      }, m, false, undefined, this))
                    }, undefined, false, undefined, this),
                    searchSort(CAR_CATALOG[gBrand] || [], gStepQ).length === 0 && /* @__PURE__ */ jsxDEV("p", {
                      className: "text-sm text-[var(--muted)] text-center py-3",
                      children: L("Модель не нашлась — выберите «Башка модель» ниже", "Модель табылбады — төмөндөн «Башка модель» тандаңыз")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setGOtherModelOpen(!gOtherModelOpen),
                      className: "mt-2 w-full py-3 rounded-xl border-2 border-dashed border-[var(--line)] font-extrabold text-[var(--primary)]",
                      children: L("Башка модель", "Башка модель")
                    }, undefined, false, undefined, this),
                    gOtherModelOpen && /* @__PURE__ */ jsxDEV("div", {
                      className: "flex gap-2 mt-2",
                      children: [
                        /* @__PURE__ */ jsxDEV("input", {
                          value: gCustomModel,
                          onChange: (e) => setGCustomModel(e.target.value),
                          placeholder: L("Название модели", "Моделдин аты"),
                          className: `${inp} flex-1 min-w-0`
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV("button", {
                          type: "button",
                          disabled: !gCustomModel.trim(),
                          onClick: () => pickModel(gCustomModel.trim()),
                          className: "px-4 rounded-xl bg-[var(--primary)] text-white font-extrabold shrink-0 disabled:opacity-40",
                          children: L("Выбрать", "Тандоо")
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                gStep === 3 && /* @__PURE__ */ jsxDEV("div", {
                  className: "mt-3 grid grid-cols-4 sm:grid-cols-6 gap-1.5",
                  children: [
                    searchSort(CAR_YEARS, gStepQ).map((y) => /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      "aria-pressed": gYear === y,
                      onClick: () => {
                        setGYear(y);
                        goStep(4);
                      },
                      className: `py-3 rounded-xl font-extrabold ${gYear === y ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)]"}`,
                      children: y
                    }, y, false, undefined, this)),
                    searchSort(CAR_YEARS, gStepQ).length === 0 && /* @__PURE__ */ jsxDEV("p", {
                      className: "col-span-full text-sm text-[var(--muted)] text-center py-3",
                      children: L("Год не нашёлся (2026–1985)", "Жыл табылбады (2026–1985)")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                gStep === 4 && /* @__PURE__ */ jsxDEV("div", {
                  className: "mt-3 grid grid-cols-2 sm:grid-cols-3 gap-1.5",
                  children: BODY_TYPES.filter((t) => !gStepQ.trim() || normSearch(L(t.ru, t.kg)).includes(normSearch(gStepQ)) || normSearch(t.ru).includes(normSearch(gStepQ)) || normSearch(t.kg).includes(normSearch(gStepQ))).map((t) => /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    "aria-pressed": gBody === t.id,
                    onClick: () => {
                      setGBody(t.id);
                      goStep(5);
                    },
                    className: `px-2 py-3.5 rounded-xl font-extrabold leading-tight [overflow-wrap:anywhere] ${gBody === t.id ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)]"}`,
                    children: L(t.ru, t.kg)
                  }, t.id, false, undefined, this))
                }, undefined, false, undefined, this),
                gStep === 5 && /* @__PURE__ */ jsxDEV("div", {
                  className: "mt-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
                      children: L("Объём", "Көлөмү")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("div", {
                      className: "grid grid-cols-4 sm:grid-cols-7 gap-1.5 mt-1.5",
                      children: searchSort(ENGINE_VOLUMES, gStepQ).map((v) => /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        "aria-pressed": gVolume === v,
                        onClick: () => pickVolume(v),
                        className: `py-3 rounded-xl font-extrabold ${gVolume === v ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)]"}`,
                        children: v
                      }, v, false, undefined, this))
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-xs font-bold text-[var(--muted)] uppercase tracking-wide mt-3",
                      children: L("Топливо", "Отун")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("div", {
                      className: "flex flex-wrap gap-1.5 mt-1.5",
                      children: ENGINE_FUELS.filter((f) => !gStepQ.trim() || normSearch(L(f.ru, f.kg)).includes(normSearch(gStepQ))).map((f) => /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        "aria-pressed": gFuel === f.id,
                        onClick: () => pickFuel(f.id),
                        className: `flex-1 min-w-[30%] px-2 py-3 rounded-xl font-extrabold ${gFuel === f.id ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)]"}`,
                        children: L(f.ru, f.kg)
                      }, f.id, false, undefined, this))
                    }, undefined, false, undefined, this),
                    engineLabel && /* @__PURE__ */ jsxDEV("p", {
                      className: "mt-3 bg-[#e2f5ec] text-[var(--green)] font-extrabold rounded-xl px-3 py-2.5 text-center",
                      children: [
                        engineLabel,
                        " ✓"
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                gStep === 6 && /* @__PURE__ */ jsxDEV("div", {
                  className: "mt-3 flex gap-2",
                  children: [["left", L("Сол руль", "Сол руль")], ["right", L("Оң руль", "Оң руль")]].filter(([, label]) => !gStepQ.trim() || normSearch(label).includes(normSearch(gStepQ))).map(([code, label]) => /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    "aria-pressed": gSteering === code,
                    onClick: () => setGSteering(code),
                    className: `flex-1 py-6 rounded-2xl font-display font-bold text-base border-2 ${gSteering === code ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "bg-[var(--surface2)] border-transparent"}`,
                    children: [
                      label,
                      gSteering === code ? " ✓" : ""
                    ]
                  }, code, true, undefined, this))
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  disabled: !canSave || busy === "car",
                  onClick: () => save({ brand: gBrand, model: gModel, year: gYear, body: gBody, engine: engineLabel, steering: gSteering, vin: gVin.length === 17 ? gVin.toUpperCase() : undefined }),
                  className: "mt-4 w-full py-4 rounded-xl bg-[var(--green)] text-white font-extrabold text-base disabled:opacity-40",
                  children: busy === "car" ? L("Сохраняется…", "Сакталууда…") : L("Машинаны сактоо", "Машинаны сактоо")
                }, undefined, false, undefined, this),
                !canSave && /* @__PURE__ */ jsxDEV("p", {
                  className: "text-xs font-bold text-[var(--muted)] text-center mt-1.5",
                  children: [
                    L("Осталось выбрать", "Тандоо калды"),
                    ": ",
                    stepTitles.filter((_, i) => !selectedVals[i]).join(" · ")
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            editCarId && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setEditCarId("");
                resetWizard();
              },
              className: "mt-2 w-full py-2.5 rounded-xl bg-[var(--surface2)] font-bold",
              children: L("Отменить редактирование", "Оңдоону жокко чыгаруу")
            }, undefined, false, undefined, this),
            car && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] mt-3",
              children: [
                L("Активная машина", "Активдүү машина"),
                ": ",
                /* @__PURE__ */ jsxDEV("b", {
                  className: "text-[var(--ink)]",
                  children: carLabel
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        cars.length > 0 && /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold mt-4 mb-2",
          children: [
            L("Мои машины", "Менин машиналарым"),
            " (",
            cars.length,
            ")"
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "space-y-2",
          children: cars.map((c) => /* @__PURE__ */ jsxDEV("div", {
            className: `bg-[var(--surface)] rounded-2xl p-3 shadow-sm border-2 ${car?.id === c.id ? "border-[var(--green)]" : "border-transparent"}`,
            children: [
              /* @__PURE__ */ jsxDEV("p", {
                className: "font-extrabold [overflow-wrap:anywhere]",
                children: [
                  c.brand,
                  " ",
                  c.model,
                  " ",
                  c.year,
                  " ",
                  car?.id === c.id && /* @__PURE__ */ jsxDEV("span", {
                    className: "text-[11px] bg-[#e2f5ec] text-[var(--green)] px-2 py-0.5 rounded-full",
                    children: [
                      L("активная", "активдүү"),
                      " ✓"
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-xs text-[var(--muted)]",
                children: [bodyLabel(c.body), c.engine, steerLabel(c.steering), c.vin].filter(Boolean).join(" · ")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex gap-2 mt-2",
                children: [
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    onClick: () => selectCar(c),
                    className: "flex-1 py-2.5 rounded-xl bg-[var(--primary)] text-white font-extrabold text-sm",
                    children: L("Выбрать активной", "Активдүү кылуу")
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    onClick: () => editCar(c),
                    className: "px-3.5 rounded-xl bg-[var(--surface2)] font-extrabold inline-flex items-center gap-1 text-sm",
                    children: [
                      /* @__PURE__ */ jsxDEV(Pencil, {
                        size: 15
                      }, undefined, false, undefined, this),
                      L("Изменить", "Оңдоо")
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    "aria-label": L("Удалить", "Өчүрүү"),
                    onClick: () => removeCar(c),
                    className: "px-3 rounded-xl bg-[#fde8e8] text-[var(--red)]",
                    children: /* @__PURE__ */ jsxDEV(Trash2, {
                      size: 17
                    }, undefined, false, undefined, this)
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, c.id, true, undefined, this))
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function partPage(p) {
    const spListing = sellerParts.find((s) => s.id === p.id);
    let offers = spListing ? (() => {
      const shop = allShops.find((s) => s.name === spListing.shop);
      const st = sellerStock(spListing);
      return [{ id: spListing.id + "-offer", brand: spListing.brand, article: spListing.article, kind: "analog", price: spListing.price, stock: st.avail > 0, qty: st.total, days: 0, seller: { id: shop?.key || spListing.shop, name: spListing.shop, address: shop?.address || "", phone: shop?.phone || "", whatsapp: shop?.whatsapp || "", rating: shop?.rating || 5, pro: shop?.pro, city: spListing.city || shop?.city || "Ош", region: spListing.region || shop?.region || "" } }];
    })() : offersFor(p);
    if (kindF !== "all")
      offers = offers.filter((o) => o.kind === kindF);
    const sorted = [...offers].sort((a, b) => Number((allShops.find((s) => s.key === b.seller.id)?.city || b.seller.city) === myCity) - Number((allShops.find((s) => s.key === a.seller.id)?.city || a.seller.city) === myCity) || (offerSort === "cheap" ? a.price - b.price : offerSort === "fast" ? a.days - b.days || a.price - b.price : (a.kind === "orig" ? 0 : 1) - (b.kind === "orig" ? 0 : 1) || a.price - b.price));
    const bestId = [...offers].sort((a, b) => a.price - b.price)[0]?.id;
    const orig = sorted.filter((o) => o.kind === "orig");
    const rest = sorted.filter((o) => o.kind !== "orig");
    const fits = car && p.cars.includes(carKey);
    const offerCard = (o) => /* @__PURE__ */ jsxDEV("div", {
      className: `bg-[var(--surface)] rounded-2xl p-3 shadow-sm border-2 ${o.id === bestId ? "border-[var(--accent)]" : "border-transparent"}`,
      children: [
        /* @__PURE__ */ jsxDEV("div", {
          className: "mb-3",
          children: photoTop(photoForPart(p), `${L(p.nameRu, p.nameKg)} — ${o.brand} ${o.article}`)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex items-start justify-between gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "min-w-0",
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-extrabold [overflow-wrap:anywhere]",
                  children: [
                    o.brand,
                    " ",
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "font-semibold text-[var(--muted)] text-sm",
                      children: o.article
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "flex flex-wrap gap-1 mt-1",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {
                      className: `text-[11px] font-bold px-2 py-0.5 rounded-full ${o.kind === "orig" ? "bg-[var(--primary)] text-white" : o.kind === "used" ? "bg-[#efe6d8] text-[#8a6d1f]" : "bg-[var(--surface2)] text-[var(--primary)]"}`,
                      children: kindLabel(o.kind)
                    }, undefined, false, undefined, this),
                    stockBadge(offerStock(p, o).avail),
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface2)] inline-flex items-center gap-1",
                      children: [
                        /* @__PURE__ */ jsxDEV(Clock, {
                          size: 11
                        }, undefined, false, undefined, this),
                        daysLabel(o.days)
                      ]
                    }, undefined, true, undefined, this),
                    o.id === bestId && /* @__PURE__ */ jsxDEV("span", {
                      className: "text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[var(--accent)]",
                      children: L("Лучшая цена", "Эң жакшы баа")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-display font-bold text-[var(--primary)] whitespace-nowrap",
              children: fmt(o.price)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex items-center gap-2 mt-2 text-sm",
          children: [
            /* @__PURE__ */ jsxDEV(Store, {
              size: 15,
              className: "text-[var(--muted)] shrink-0"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "font-semibold truncate",
              children: o.seller.name
            }, undefined, false, undefined, this),
            o.seller.pro && /* @__PURE__ */ jsxDEV("span", {
              className: "text-[10px] font-extrabold bg-[var(--ink)] text-[var(--accent)] px-1.5 py-0.5 rounded",
              children: "PRO"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "inline-flex items-center gap-0.5 text-sm font-bold",
              children: [
                /* @__PURE__ */ jsxDEV(Star, {
                  size: 14,
                  className: "text-[var(--accent)]",
                  fill: "var(--accent)"
                }, undefined, false, undefined, this),
                o.seller.rating
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-xs text-[var(--muted)] flex items-center gap-1 mt-0.5",
          children: [
            /* @__PURE__ */ jsxDEV(MapPin, {
              size: 12
            }, undefined, false, undefined, this),
            allShops.find((s) => s.key === o.seller.id)?.city || o.seller.city,
            ", ",
            o.seller.address
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "flex flex-wrap gap-1.5 mt-2",
          children: [
            cityBadgeFor(allShops.find((s) => s.key === o.seller.id)?.city || o.seller.city, allShops.find((s) => s.key === o.seller.id)?.shipDays, allShops.find((s) => s.key === o.seller.id)?.shipPrice),
            fitBadge(p),
            hoursBadge(allShops.find((s) => s.key === o.seller.id)),
            /* @__PURE__ */ jsxDEV("span", {
              className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[var(--surface2)] text-[var(--muted)] px-2 py-0.5 rounded-full",
              children: [
                /* @__PURE__ */ jsxDEV(RotateCcw, {
                  size: 11
                }, undefined, false, undefined, this),
                returnLabel(allShops.find((s) => s.key === o.seller.id)?.returnPolicy)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2 mt-3",
          children: [
            /* @__PURE__ */ jsxDEV("a", {
              href: `tel:${o.seller.phone}`,
              className: "flex-1 py-2.5 rounded-xl border-2 border-[var(--primary)] text-[var(--primary)] font-extrabold text-center inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(Phone, {
                  size: 16
                }, undefined, false, undefined, this),
                L("Позвонить", "Чалуу")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("a", {
              href: waHref(allShops.find((s) => s.key === o.seller.id)?.whatsapp || o.seller.whatsapp, `Салам! Tetik.Carтан: «${L(p.nameRu, p.nameKg)}» ${o.brand} ${o.article}, ${fmt(o.price)}.${car ? ` Машина: ${carLabel}.` : ""} Шаарым: ${myCity}. Барбы?`),
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 py-2.5 rounded-xl bg-[#128c4a] text-white font-extrabold text-center inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(MessageCircle, {
                  size: 16
                }, undefined, false, undefined, this),
                "WhatsApp"
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2 mt-2",
          children: [
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: offerStock(p, o).avail <= 0,
              onClick: () => addToCart(L(p.nameRu, p.nameKg), o.brand, o.article, o.price, o.seller.name, photoIdForPart(p), undefined, { partId: spListing ? p.id : undefined, stockKey: offerStockKey(p, o), stockTotal: offerStock(p, o).total, avail: offerStock(p, o).avail }),
              className: "flex-1 py-2.5 rounded-xl border-2 border-[var(--primary)] text-[var(--primary)] font-extrabold disabled:opacity-40 inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(ShoppingCart, {
                  size: 16
                }, undefined, false, undefined, this),
                L("В корзину", "Себетке")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: offerStock(p, o).avail <= 0,
              onClick: async () => {
                const ok = await addToCart(L(p.nameRu, p.nameKg), o.brand, o.article, o.price, o.seller.name, photoIdForPart(p), undefined, { partId: spListing ? p.id : undefined, stockKey: offerStockKey(p, o), stockTotal: offerStock(p, o).total, avail: offerStock(p, o).avail });
                if (ok) {
                  setCheckoutSeller(o.seller.name);
                  setPendingCheckout(true);
                }
              },
              className: "flex-1 py-2.5 rounded-xl bg-[var(--green)] text-white font-extrabold disabled:opacity-40",
              children: offerStock(p, o).avail <= 0 ? L("Жок, түгөндү", "Жок, түгөндү") : L("Купить у продавца", "Сатып алуу")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        offerStock(p, o).avail <= 0 && /* @__PURE__ */ jsxDEV("div", {
          className: "mt-2",
          children: stockWatchBtn(offerStockKey(p, o), L(p.nameRu, p.nameKg), o.seller.name)
        }, undefined, false, undefined, this),
        spListing && /* @__PURE__ */ jsxDEV("p", {
          className: "text-xs font-bold text-[var(--muted)] mt-2",
          children: [
            L("Бардыгы", "Бардыгы"),
            ": ",
            sellerStock(spListing).total,
            " · ",
            L("Брондо", "Брондо"),
            ": ",
            sellerStock(spListing).reserved,
            " · ",
            L("Сатылды", "Сатылды"),
            ": ",
            sellerStock(spListing).sold,
            " · ",
            L("Калды", "Калды"),
            ": ",
            sellerStock(spListing).avail,
            " шт"
          ]
        }, undefined, true, undefined, this)
      ]
    }, o.id, true, undefined, this);
    return /* @__PURE__ */ jsxDEV("div", {
      children: [
        backBtn(L(p.nameRu, p.nameKg)),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          "aria-label": L(p.nameRu, p.nameKg),
          onClick: () => openLightbox(photoForPart(p), L(p.nameRu, p.nameKg), partsOfSub(subIdForPart(p)).map((x) => ({ src: photoForPart(x), alt: L(x.nameRu, x.nameKg) }))),
          className: "relative block w-full aspect-[4/3] bg-white rounded-2xl overflow-hidden shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("img", {
              src: photoForPart(p),
              alt: L(p.nameRu, p.nameKg),
              className: "w-full h-full object-contain"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-black/60 text-white text-xs font-extrabold px-3 py-2 rounded-full",
              children: [
                /* @__PURE__ */ jsxDEV(ZoomIn, {
                  size: 15
                }, undefined, false, undefined, this),
                L("Фото на весь экран", "Сүрөт толук экранга")
              ]
            }, undefined, true, undefined, this),
            fits && /* @__PURE__ */ jsxDEV("span", {
              className: "absolute top-3 left-3 inline-flex items-center gap-1 text-xs font-extrabold bg-[var(--green)] text-white px-2.5 py-1 rounded-full",
              children: [
                /* @__PURE__ */ jsxDEV(BadgeCheck, {
                  size: 14
                }, undefined, false, undefined, this),
                L("Подходит", "Туура келет"),
                " ✓"
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm mt-2",
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold [overflow-wrap:anywhere]",
              children: L(p.nameRu, p.nameKg)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-[11px] font-extrabold text-[var(--muted)]",
              children: "3D сүрөт, үлгү"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)]",
              children: [
                catName(catIdForPart(p)),
                " / ",
                subName(subIdForPart(p))
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)]",
              children: [
                L("Оригинал", "Оригинал"),
                ": ",
                p.brand,
                " · ",
                p.article
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "mt-2 flex flex-wrap gap-1.5",
              children: [
                fitBadge(p),
                stockBadge(partStockAvail(p))
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold mt-2",
              children: [
                L("Подходящие машины (марка/модель/годы)", "Туура келген машиналар (марка/модель/жылдар)"),
                ":"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("ul", {
              className: "text-sm text-[var(--muted)] mt-1 space-y-0.5",
              children: p.cars.map((c) => /* @__PURE__ */ jsxDEV("li", {
                className: "[overflow-wrap:anywhere]",
                children: [
                  "• ",
                  c,
                  p.years ? ` · ${p.years}` : ` · ${L("годы уточняйте у продавца", "жылдарды сатуучудан тактаңыз")}`
                ]
              }, c, true, undefined, this))
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 mt-3",
              children: [
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => toggleFav(p.id),
                  className: `flex-1 py-2.5 rounded-xl font-extrabold inline-flex items-center justify-center gap-2 ${isFav(p.id) ? "bg-[var(--red)] text-white" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV(Heart, {
                      size: 17,
                      fill: isFav(p.id) ? "currentColor" : "none"
                    }, undefined, false, undefined, this),
                    isFav(p.id) ? L("В избранном", "Тандалгандарда") : L("В избранное", "Тандалгандарга")
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => toggleWatch(p),
                  className: `flex-1 py-2.5 rounded-xl font-extrabold inline-flex items-center justify-center gap-2 ${isWatching(p.id) ? "bg-[var(--accent)] text-[var(--ink)]" : "bg-[var(--surface2)] text-[var(--primary)]"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV(Bell, {
                      size: 17
                    }, undefined, false, undefined, this),
                    isWatching(p.id) ? L("Цена отслеживается ✓", "Баа көзөмөлдөнүүдө ✓") : L("Следить за ценой", "Бааны көзөмөлдөө")
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        mastersBlock({ engine: "engine", susp: "susp", elec: "elec", body: "body", brake: "brake", optics: "elec", wheels: "susp", filters: "engine", oils: "engine" }[catIdForPart(p)] || "diag"),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2 mt-3",
          children: [["cheap", L("Дешевле", "Арзан")], ["fast", L("Быстрее", "Тез")], ["orig", L("Оригинал", "Оригинал")]].map(([m, label]) => /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            onClick: () => setOfferSort(m),
            className: `flex-1 py-2.5 rounded-xl font-extrabold text-sm ${offerSort === m ? "bg-[var(--ink)] text-white" : "bg-[var(--surface)] text-[var(--muted)]"}`,
            children: label
          }, m, false, undefined, this))
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex flex-wrap gap-2 mt-2",
          children: [["all", L("Все", "Баары")], ["orig", L("Оригинал", "Оригинал")], ["analog", L("Аналоги", "Аналогдор")], ["used", L("Б/у", "Колдонулган")]].map(([m, label]) => /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            onClick: () => setKindF(m),
            className: `px-3 py-1.5 rounded-full text-xs font-bold ${kindF === m ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] text-[var(--muted)]"}`,
            children: label
          }, m, false, undefined, this))
        }, undefined, false, undefined, this),
        orig.length > 0 && /* @__PURE__ */ jsxDEV(Fragment, {
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold mt-4 mb-2",
              children: L("Оригинал", "Оригинал")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "space-y-2",
              children: orig.map(offerCard)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        rest.length > 0 && /* @__PURE__ */ jsxDEV(Fragment, {
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold mt-4 mb-2",
              children: L("Аналоги / кросс-номера", "Аналогдор / кросс-номерлер")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "space-y-2",
              children: rest.map(offerCard)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        sorted.length === 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "bg-[var(--surface)] rounded-2xl p-4 mt-3 text-center text-[var(--muted)]",
          children: L("Предложений этого типа нет", "Бул түрдө сунуш жок")
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => go("request"),
          className: "mt-4 w-full py-3.5 rounded-xl bg-[var(--accent)] font-extrabold inline-flex items-center justify-center gap-2",
          children: [
            /* @__PURE__ */ jsxDEV(MessageSquarePlus, {
              size: 18
            }, undefined, false, undefined, this),
            L("Не нашли? Оставить запрос продавцам", "Табылбадыбы? Суроо таштоо")
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function filterBar() {
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-2",
      children: [
        geoBar(),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setFPickerOpen(!fPickerOpen),
              "aria-expanded": fPickerOpen,
              className: `flex-1 min-w-0 py-2.5 px-3 rounded-xl font-extrabold text-sm inline-flex items-center justify-center gap-1.5 [overflow-wrap:anywhere] ${fBrand ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] text-[var(--primary)] shadow-sm"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Car, {
                  size: 16,
                  className: "shrink-0"
                }, undefined, false, undefined, this),
                fBrand ? `${fBrand}${fModel ? " " + fModel : ""}` : L("Марка / модель машины", "Машинанын маркасы / модели"),
                /* @__PURE__ */ jsxDEV(ChevronDown, {
                  size: 15,
                  className: "shrink-0"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            fBrand && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setFBrand("");
                setFModel("");
                setFBrandQ("");
                setFModelQ("");
              },
              className: "px-3.5 rounded-xl bg-[#fde8e8] text-[var(--red)] font-extrabold text-sm shrink-0",
              children: L("Сбросить", "Тазалоо")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        fPickerOpen && /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm",
          children: carPicker({
            brand: fBrand,
            model: fModel,
            brandQ: fBrandQ,
            setBrandQ: setFBrandQ,
            modelQ: fModelQ,
            setModelQ: setFModelQ,
            onBrand: (b) => {
              setFBrand(b);
              setFModel("");
              setFModelQ("");
              setOnlyMine(false);
            },
            onModel: (m) => {
              setFModel(m);
              setOnlyMine(false);
              setFPickerOpen(false);
            }
          })
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex flex-wrap gap-2 items-center",
          children: [
            car && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setOnlyMine(!onlyMine),
              className: `px-3 py-1.5 rounded-full text-xs font-extrabold inline-flex items-center gap-1 ${onlyMine ? "bg-[var(--green)] text-white" : "bg-[var(--surface)] text-[var(--muted)]"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Car, {
                  size: 13
                }, undefined, false, undefined, this),
                L("Только подходящие моей машине", "Менин машинамга туура келгендер гана"),
                " ",
                onlyMine ? "✓" : ""
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: priceF,
              onChange: (e) => setPriceF(e.target.value),
              className: "px-3 py-1.5 rounded-full text-xs font-bold bg-[var(--surface)] outline-none",
              children: [
                /* @__PURE__ */ jsxDEV("option", {
                  value: "all",
                  children: L("Любая цена", "Каалаган баа")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("option", {
                  value: "lt1000",
                  children: L("до 1 000 сом", "1 000 сомго чейин")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("option", {
                  value: "mid",
                  children: "1 000 – 5 000 сом"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("option", {
                  value: "gt5000",
                  children: L("от 5 000 сом", "5 000 сомдон")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: kindF,
              onChange: (e) => setKindF(e.target.value),
              className: "px-3 py-1.5 rounded-full text-xs font-bold bg-[var(--surface)] outline-none",
              children: [
                /* @__PURE__ */ jsxDEV("option", {
                  value: "all",
                  children: L("Оригинал + аналоги", "Оригинал + аналог")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("option", {
                  value: "orig",
                  children: L("Только оригинал", "Оригинал гана")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("option", {
                  value: "analog",
                  children: L("Только аналоги", "Аналог гана")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("option", {
                  value: "used",
                  children: L("Есть б/у", "Колдонулганы бар")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: catSort,
              onChange: (e) => setCatSort(e.target.value),
              className: "px-3 py-1.5 rounded-full text-xs font-bold bg-[var(--surface)] outline-none",
              "aria-label": L("Сортировка", "Иреттөө"),
              children: [
                /* @__PURE__ */ jsxDEV("option", {
                  value: "cheap",
                  children: L("Сначала дешевле", "Алгач арзан")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("option", {
                  value: "expensive",
                  children: L("Сначала дороже", "Алгач кымбат")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("option", {
                  value: "name",
                  children: L("По названию", "Аталышы боюнча")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function partsList(list) {
    if (list.length === 0)
      return /* @__PURE__ */ jsxDEV("div", {
        className: "bg-[var(--surface)] rounded-2xl p-5 text-center shadow-sm",
        children: [
          /* @__PURE__ */ jsxDEV("p", {
            className: "font-bold",
            children: [
              L("Ничего не нашлось", "Эч нерсе табылбады"),
              query.trim() ? `: «${query.trim()}»` : ""
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            onClick: () => {
              if (query.trim())
                setRqPart(query.trim());
              go("request");
            },
            className: "mt-3 px-5 py-3 rounded-xl bg-[var(--accent)] font-extrabold",
            children: L("Оставить запрос продавцам", "Суроо таштоо")
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this);
    const pages = Math.max(1, Math.ceil(list.length / 15));
    const cur = Math.min(page, pages);
    return /* @__PURE__ */ jsxDEV("div", {
      children: [
        /* @__PURE__ */ jsxDEV("div", {
          className: "grid grid-cols-2 gap-2 items-stretch",
          children: list.slice((cur - 1) * 15, cur * 15).map(partCard)
        }, undefined, false, undefined, this),
        pages > 1 && /* @__PURE__ */ jsxDEV("div", {
          className: "flex items-center gap-2 mt-3",
          children: [
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: cur <= 1,
              onClick: () => {
                setPage(cur - 1);
                window.scrollTo({ top: 0 });
              },
              className: "flex-1 py-3 rounded-xl bg-[var(--surface)] font-extrabold text-[var(--primary)] shadow-sm disabled:opacity-40 inline-flex items-center justify-center gap-1",
              children: [
                /* @__PURE__ */ jsxDEV(ChevronLeft, {
                  size: 17
                }, undefined, false, undefined, this),
                L("Назад", "Артка")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("b", {
              className: "whitespace-nowrap",
              children: [
                cur,
                " / ",
                pages
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: cur >= pages,
              onClick: () => {
                setPage(cur + 1);
                window.scrollTo({ top: 0 });
              },
              className: "flex-1 py-3 rounded-xl bg-[var(--surface)] font-extrabold text-[var(--primary)] shadow-sm disabled:opacity-40 inline-flex items-center justify-center gap-1",
              children: [
                L("Вперёд", "Алдыга"),
                /* @__PURE__ */ jsxDEV(ChevronRight, {
                  size: 17
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function catalogPage() {
    const crumbs = /* @__PURE__ */ jsxDEV("nav", {
      className: "flex flex-wrap items-center gap-1 text-sm font-bold",
      children: [
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => {
            setCatLevel("cats");
            setSelCat("");
            setSelSub("");
          },
          className: catLevel === "cats" ? "text-[var(--ink)]" : "text-[var(--primary)] underline",
          children: L("Каталог", "Каталог")
        }, undefined, false, undefined, this),
        selCat && /* @__PURE__ */ jsxDEV(Fragment, {
          children: [
            /* @__PURE__ */ jsxDEV(ChevronRight, {
              size: 14,
              className: "text-[var(--muted)]"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setCatLevel("subs");
                setSelSub("");
              },
              className: catLevel === "subs" ? "text-[var(--ink)]" : "text-[var(--primary)] underline",
              children: catName(selCat)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        catLevel === "parts" && selSub && /* @__PURE__ */ jsxDEV(Fragment, {
          children: [
            /* @__PURE__ */ jsxDEV(ChevronRight, {
              size: 14,
              className: "text-[var(--muted)]"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              children: subName(selSub)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
    const backRow = (onBack, title) => /* @__PURE__ */ jsxDEV("div", {
      className: "flex items-center gap-2",
      children: [
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          "aria-label": "back",
          onClick: onBack,
          className: "w-10 h-10 rounded-xl bg-[var(--surface)] shadow-sm flex items-center justify-center shrink-0",
          children: /* @__PURE__ */ jsxDEV(ArrowLeft, {
            size: 20
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("h2", {
          className: "font-display text-base sm:text-lg font-bold [overflow-wrap:anywhere]",
          children: title
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
    const stripCls = "-mx-3 px-3 flex gap-2 overflow-x-auto no-scrollbar snap-x py-0.5 touch-pan-x";
    const catStrip = /* @__PURE__ */ jsxDEV("div", {
      className: stripCls,
      style: { overscrollBehaviorX: "contain" },
      "aria-label": L("Категории", "Категориялар"),
      children: CATS.map((c) => {
        const active = selCat === c.id;
        return /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => {
            setSelCat(c.id);
            setSelSub("");
            setCatLevel("subs");
          },
          "aria-pressed": active,
          className: `shrink-0 w-[88px] snap-start rounded-2xl overflow-hidden flex flex-col shadow-sm active:scale-95 transition border-2 ${active ? "border-[var(--primary)] bg-[var(--surface2)]" : "border-transparent bg-[var(--surface)]"}`,
          children: [
            /* @__PURE__ */ jsxDEV("img", {
              src: PHOTOS[c.photo],
              alt: L(c.ru, c.kg),
              loading: "lazy",
              className: "w-full aspect-[4/3] object-contain bg-white"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "flex-1 flex items-center justify-center text-[11px] font-extrabold leading-tight text-center px-1 py-1.5 min-h-[32px] line-clamp-2 [overflow-wrap:anywhere]",
              children: L(c.ru, c.kg)
            }, undefined, false, undefined, this)
          ]
        }, c.id, true, undefined, this);
      })
    }, undefined, false, undefined, this);
    const subStrip = selCat ? /* @__PURE__ */ jsxDEV("div", {
      className: stripCls,
      style: { overscrollBehaviorX: "contain" },
      "aria-label": catName(selCat),
      children: subsOfCat(selCat).map((s) => {
        const active = selSub === s.id;
        return /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => openSub(s.id),
          "aria-pressed": active,
          className: `shrink-0 w-[88px] snap-start rounded-2xl overflow-hidden flex flex-col shadow-sm active:scale-95 transition border-2 ${active ? "border-[var(--primary)] bg-[var(--surface2)]" : "border-transparent bg-[var(--surface)]"}`,
          children: [
            /* @__PURE__ */ jsxDEV("img", {
              src: PHOTOS[s.photo],
              alt: L(s.ru, s.kg),
              loading: "lazy",
              className: "w-full aspect-[4/3] object-contain bg-white"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "flex-1 flex items-center justify-center text-[11px] font-extrabold leading-tight text-center px-1 py-1.5 min-h-[32px] line-clamp-2 [overflow-wrap:anywhere]",
              children: L(s.ru, s.kg)
            }, undefined, false, undefined, this)
          ]
        }, s.id, true, undefined, this);
      })
    }, undefined, false, undefined, this) : null;
    if (query.trim() && searchMode !== "vin" && catLevel !== "parts")
      return /* @__PURE__ */ jsxDEV("div", {
        className: "space-y-3",
        children: [
          refreshBar(),
          garageBanner(),
          searchBox(),
          crumbs,
          /* @__PURE__ */ jsxDEV("h2", {
            className: "font-extrabold",
            children: [
              L("Результаты поиска", "Издөө жыйынтыгы"),
              " (",
              filtered.length,
              ")"
            ]
          }, undefined, true, undefined, this),
          partsList(filtered)
        ]
      }, undefined, true, undefined, this);
    if (catLevel === "subs" && selCat)
      return /* @__PURE__ */ jsxDEV("div", {
        className: "space-y-3",
        children: [
          refreshBar(),
          garageBanner(),
          crumbs,
          backRow(() => {
            setCatLevel("cats");
            setSelCat("");
          }, catName(selCat)),
          catStrip,
          subStrip,
          searchBox(),
          filterBar(),
          /* @__PURE__ */ jsxDEV("p", {
            className: "text-sm font-bold text-[var(--muted)]",
            children: [
              filtered.length,
              " ",
              L("деталей", "тетик"),
              car && onlyMine ? ` · ${carLabel}` : ""
            ]
          }, undefined, true, undefined, this),
          partsList(filtered)
        ]
      }, undefined, true, undefined, this);
    if (catLevel === "parts" && selSub)
      return /* @__PURE__ */ jsxDEV("div", {
        className: "space-y-3",
        children: [
          refreshBar(),
          garageBanner(),
          crumbs,
          backRow(() => {
            setCatLevel("subs");
            setSelSub("");
          }, subName(selSub)),
          catStrip,
          subStrip,
          searchBox(),
          filterBar(),
          /* @__PURE__ */ jsxDEV("p", {
            className: "text-sm font-bold text-[var(--muted)]",
            children: [
              filtered.length,
              " ",
              L("деталей", "тетик"),
              car && onlyMine ? ` · ${carLabel}` : ""
            ]
          }, undefined, true, undefined, this),
          partsList(filtered)
        ]
      }, undefined, true, undefined, this);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        refreshBar(),
        garageBanner(),
        searchBox(),
        crumbs,
        catStrip,
        filterBar(),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm font-bold text-[var(--muted)]",
          children: [
            filtered.length,
            " ",
            L("деталей", "тетик"),
            car && onlyMine ? ` · ${carLabel}` : ""
          ]
        }, undefined, true, undefined, this),
        partsList(filtered)
      ]
    }, undefined, true, undefined, this);
  }
  function requestPage() {
    async function submit() {
      if (!rqPart.trim()) {
        setFormErr(L("Напишите название детали", "Тетиктин атын жазыңыз"));
        return;
      }
      if (rqPhone.replace(/\D/g, "").length < 9) {
        setFormErr(L("Укажите ваш телефон / WhatsApp (минимум 9 цифр)", "Телефон / WhatsApp номериңизди жазыңыз (кеминде 9 цифра)"));
        return;
      }
      setFormErr("");
      await guard("request", async () => {
        const carDetails = car ? [car.engine, car.steering === "left" ? "сол руль" : car.steering === "right" ? "оң руль" : ""].filter(Boolean).join(", ") : "";
        const city = myCity || "Бишкек";
        const recipients = tgRecipientsFor(rqScope, city);
        const val = { carLabel: carLabel || L("Машина не указана", "Машина көрсөтүлгөн жок"), carDetails, partName: rqPart.trim(), comment: rqComment.trim(), created: new Date().toLocaleDateString("ru-RU"), photoId: rqPhoto || inferPhotoId(rqPart), phone: rqPhone.trim(), sentTo: [], urgentPending: urgentToggle, urgentPaid: false, urgentUntil: "", city, scope: rqScope, tgSentTo: recipients.map((s) => s.key), tgSeenBy: [] };
        const id = await createRec("requests", val);
        setRequests((prev) => [{ id, ...val }, ...prev]);
        for (const s of recipients) {
          await notify("seller", "\uD83D\uDD14 Tetik.Car: Жаңы запрос!", botMsgFor(val), "request", id, s.name, { channel: "telegram-bot", shopKey: s.key });
        }
        setRqPart("");
        setRqComment("");
        setRqPhoto("");
        if (urgentToggle) {
          setUrgentToggle(false);
          setUrgentPayId(id);
          setSub("urgentPay");
        } else {
          setSendReqId(id);
          setSub("reqSent");
        }
        window.scrollTo({ top: 0 });
        showToast(L("Запрос сохранён ✓", "Суроо сакталды ✓"));
      });
    }
    async function removeRequest(r) {
      setRequests((prev) => prev.filter((x) => x.id !== r.id));
      setReplies((prev) => prev.filter((x) => x.requestId !== r.id));
      await deleteRec("requests", r.id);
      if (sub === "reqDetail")
        setSub(null);
      showToast(L("Запрос удалён", "Суроо өчүрүлдү"));
    }
    async function sendReply(r) {
      const price = parseInt(rPrice, 10);
      if (!price || price <= 0) {
        showToast(L("Укажите цену", "Баасын көрсөтүңүз"));
        return;
      }
      const qty = parseInt(rQty, 10);
      if (!qty || qty < 1) {
        showToast(L("Кампада канча бар — укажите количество штук", "Кампада канча бар — санын жазыңыз"));
        return;
      }
      const shop = allShops.find((s) => s.name === rShop);
      const sameCity = shop && (r.city || myCity) === shop.city;
      const val = { requestId: r.id, shop: rShop, price, qty, days: parseInt(rDays, 10), kind: rKind, source: "app", shopCity: shop?.city || "", deliveryPrice: sameCity ? 0 : shop?.shipPrice ?? 300, deliveryDays: sameCity ? "" : shop?.shipDays || "1-2 күн" };
      const id = await createRec("replies", val);
      setReplies((prev) => [...prev, { id, ...val }]);
      setRPrice("");
      setReplyFor("");
      showToast(L("Ответ с ценой отправлен", "Баасы менен жооп жөнөтүлдү"));
    }
    async function submitOffer(r) {
      const price = parseInt(oPrice, 10);
      if (!price || price <= 0) {
        showToast(L("Укажите цену предложения", "Сунуштун баасын көрсөтүңүз"));
        return;
      }
      const qty = parseInt(oQty, 10);
      if (!qty || qty < 1) {
        showToast(L("Кампада канча бар — укажите количество штук", "Кампада канча бар — санын жазыңыз"));
        return;
      }
      const shopName = oShop || allShops[0]?.name || "";
      const shop = allShops.find((s) => s.name === shopName);
      const sameCity = shop && (r.city || myCity) === shop.city;
      const val = { requestId: r.id, shop: shopName, price, qty, days: parseInt(oDays, 10), kind: oKind, comment: oComment.trim(), source: "whatsapp", shopCity: shop?.city || "", deliveryPrice: sameCity ? 0 : shop?.shipPrice ?? 300, deliveryDays: sameCity ? "" : shop?.shipDays || "1-2 күн" };
      const id = await createRec("replies", val);
      setReplies((prev) => [...prev, { id, ...val }]);
      setOPrice("");
      setOComment("");
      setOfferFor("");
      showToast(L("Предложение добавлено", "Сунуш кошулду"));
    }
    const shopNames = allShops.map((s) => s.name);
    const rqPhotoId = rqPhoto || inferPhotoId(rqPart);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("h2", {
              className: "font-display font-bold text-base",
              children: L("Запрос продавцам", "Суроо таштоо")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] mt-1",
              children: L("Детали нет в каталоге? Продавцы Кыргызстана ответят ценой.", "Тетик каталогдо жокпу? Кыргызстандын сатуучулары баа менен жооп беришет.")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold mt-2 flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(MapPin, {
                  size: 15,
                  className: "text-[var(--primary)]"
                }, undefined, false, undefined, this),
                L("Ваш город", "Сиздин шаарыңыз"),
                ": ",
                myCity || "—",
                " ",
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => setCityPickerOpen(true),
                  className: "text-[var(--primary)] underline",
                  children: L("изменить", "өзгөртүү")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 mt-2",
              children: [
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => setRqScope("mine"),
                  className: `flex-1 py-3 rounded-xl font-extrabold text-sm border-2 ${rqScope === "mine" ? "border-[var(--green)] text-[var(--green)] bg-[#e2f5ec]" : "border-[var(--line)] text-[var(--muted)]"}`,
                  children: [
                    L("Магазинам моего города", "Өз шаарымдагы дүкөндөргө"),
                    " (",
                    tgRecipientsFor("mine", myCity).length,
                    " ",
                    L("ботто", "ботто"),
                    ")"
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => setRqScope("all"),
                  className: `flex-1 py-3 rounded-xl font-extrabold text-sm border-2 ${rqScope === "all" ? "border-[var(--primary)] text-[var(--primary)] bg-[var(--surface2)]" : "border-[var(--line)] text-[var(--muted)]"}`,
                  children: [
                    L("Магазинам всего Кыргызстана", "Бүт Кыргызстандагы дүкөндөргө"),
                    " (",
                    tgConnectedShops.length,
                    " ",
                    L("ботто", "ботто"),
                    ")"
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "mt-3 flex items-center gap-2 bg-[var(--surface2)] rounded-xl px-3 py-2.5 font-bold text-sm",
              children: [
                /* @__PURE__ */ jsxDEV(Car, {
                  size: 17,
                  className: "text-[var(--primary)] shrink-0"
                }, undefined, false, undefined, this),
                car ? carLabel : /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  className: "text-[var(--primary)] underline text-left",
                  onClick: () => setSub("garage"),
                  children: L("Сначала добавьте машину в гараж", "Адегенде гаражга машина кошуңуз")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: rqPart,
              onChange: (e) => setRqPart(e.target.value),
              placeholder: L("Название детали: напр. фара левая *", "Тетиктин аты: мис. сол фара *"),
              className: `${inp} mt-3 ${formErr && !rqPart.trim() ? "!border-[var(--red)] border-2" : ""}`
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: rqPhone,
              onChange: (e) => setRqPhone(e.target.value),
              placeholder: L("Ваш телефон / WhatsApp: +996… *", "Сиздин телефон / WhatsApp: +996… *"),
              inputMode: "tel",
              className: `${inp} mt-2 ${formErr && rqPhone.replace(/\D/g, "").length < 9 ? "!border-[var(--red)] border-2" : ""}`
            }, undefined, false, undefined, this),
            formErr && view === "request" && !sub && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold text-[var(--red)] bg-[#fde8e8] rounded-xl px-3 py-2 mt-2",
              children: formErr
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("textarea", {
              value: rqComment,
              onChange: (e) => setRqComment(e.target.value),
              rows: 2,
              placeholder: L("Комментарий: год, сторона, оригинал или аналог…", "Комментарий: жылы, тарабы, оригинал же аналог…"),
              className: `${inp} mt-2`
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "mt-3 space-y-2",
              children: [
                photoTop(PHOTOS[rqPhotoId], rqPart.trim() || L("Фото детали", "Тетиктин сүрөтү")),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "text-[11px] font-extrabold text-[var(--muted)]",
                  children: "3D сүрөт, үлгү"
                }, undefined, false, undefined, this),
                noUploadNote
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setUrgentToggle(!urgentToggle),
              className: `mt-3 w-full py-3.5 rounded-xl font-extrabold inline-flex items-center justify-center gap-2 border-2 ${urgentToggle ? "bg-[#fff1e6] border-[#f76707] text-[#d9480f]" : "border-[var(--line)] text-[var(--muted)]"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Flame, {
                  size: 19
                }, undefined, false, undefined, this),
                L("Срочно нужно, поднять наверх 50 сом", "Срочно керек, үстүнө чыгаруу 50 сом"),
                " ",
                urgentToggle ? "✓" : ""
              ]
            }, undefined, true, undefined, this),
            urgentToggle && /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-bold text-[var(--muted)] mt-1.5",
              children: L("После сохранения откроется оплата QR админа 50 сом. Без оплаты срочность не включается. Срок — 24 часа первым в ленте.", "Сакталгандан кийин админдин QR төлөмү 50 сом ачылат. Төлөмсүз срочно күйбөйт. Мөөнөт — 24 саат лентада биринчи.")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: busy === "request",
              onClick: submit,
              className: "mt-3 w-full py-3.5 rounded-xl bg-[#229ed9] text-white font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Send, {
                  size: 19
                }, undefined, false, undefined, this),
                busy === "request" ? L("Отправляется…", "Жөнөтүлүүдө…") : `${L("Отправить всем продавцам через Telegram-бота", "Баардык сатуучуларга Telegram бот менен жөнөтүү")} (${tgRecipientsFor(rqScope, myCity || "Бишкек").length})`
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-bold text-[var(--muted)] mt-1.5",
              children: L("Запрос получат все продавцы, подключённые к боту. WhatsApp останется запасным вариантом на следующем экране.", "Суроону ботко туташкан баардык сатуучулар алат. WhatsApp кийинки экранда запас вариант болуп калат.")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold pt-1",
          children: [
            L("Лента запросов", "Суроолор лентасы"),
            " (",
            sortedRequests.filter((r) => geoMatchCity(r.city || "Ош")).length,
            ")"
          ]
        }, undefined, true, undefined, this),
        geoBar(),
        sortedRequests.filter((r) => geoMatchCity(r.city || "Ош")).length === 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
          children: L("Запросов пока нет — ваш будет первым", "Азырынча суроо жок — сиздики биринчи болот")
        }, undefined, false, undefined, this),
        sortedRequests.filter((r) => geoMatchCity(r.city || "Ош")).map((r) => {
          const rs = replies.filter((x) => x.requestId === r.id).sort((a, b) => a.price - b.price);
          return /* @__PURE__ */ jsxDEV("div", {
            className: `bg-[var(--surface)] rounded-2xl p-4 shadow-sm ${urgentActive(r) ? "border-2 border-[#f76707]" : ""}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", {
                className: "mb-3",
                children: photoTop(PHOTOS[r.photoId && PHOTOS[r.photoId] ? r.photoId : inferPhotoId(r.partName)], r.partName)
              }, undefined, false, undefined, this),
              urgentActive(r) && /* @__PURE__ */ jsxDEV("p", {
                className: "mb-1.5",
                children: /* @__PURE__ */ jsxDEV("span", {
                  className: "inline-flex items-center gap-1 text-xs font-black bg-[#f76707] text-white px-2.5 py-1 rounded-full",
                  children: [
                    /* @__PURE__ */ jsxDEV(Flame, {
                      size: 13
                    }, undefined, false, undefined, this),
                    "СРОЧНО · ",
                    /* @__PURE__ */ jsxDEV(Timer, {
                      size: 12
                    }, undefined, false, undefined, this),
                    urgentLeft(r)
                  ]
                }, undefined, true, undefined, this)
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "font-extrabold [overflow-wrap:anywhere]",
                children: r.partName
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-sm text-[var(--muted)] [overflow-wrap:anywhere]",
                children: [
                  r.carLabel,
                  " · ",
                  r.created
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "mt-1",
                children: cityBadgeFor(r.city || "Ош")
              }, undefined, false, undefined, this),
              r.comment && /* @__PURE__ */ jsxDEV("p", {
                className: "text-sm mt-1 [overflow-wrap:anywhere]",
                children: r.comment
              }, undefined, false, undefined, this),
              r.phone && /* @__PURE__ */ jsxDEV("p", {
                className: "text-xs text-[var(--muted)] mt-0.5",
                children: [
                  L("Телефон", "Телефон"),
                  ": ",
                  r.phone,
                  " · ",
                  r.city || "Ош"
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex gap-2 mt-2",
                children: [
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    onClick: () => {
                      setSelReqId(r.id);
                      setSub("reqDetail");
                      window.scrollTo({ top: 0 });
                    },
                    className: "flex-1 py-2.5 rounded-xl bg-[var(--surface2)] font-extrabold text-[var(--primary)] text-sm",
                    children: L("Открыть запрос", "Суроону ачуу")
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    onClick: () => removeRequest(r),
                    className: "px-3.5 py-2.5 rounded-xl bg-[#fde8e8] text-[var(--red)] font-extrabold text-sm inline-flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxDEV(Trash2, {
                        size: 15
                      }, undefined, false, undefined, this),
                      L("Удалить", "Өчүрүү")
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => {
                  setSendReqId(r.id);
                  setSub("send");
                  window.scrollTo({ top: 0 });
                },
                className: "mt-3 w-full py-3 rounded-xl bg-[#128c4a] text-white font-extrabold inline-flex items-center justify-center gap-2",
                children: [
                  /* @__PURE__ */ jsxDEV(Send, {
                    size: 17
                  }, undefined, false, undefined, this),
                  L("Отправить магазинам в WhatsApp", "Дүкөндөргө WhatsAppка жөнөтүү"),
                  " · ",
                  (r.sentTo || []).filter((k) => broadcastShops.some((s) => s.key === k)).length,
                  "/",
                  broadcastShops.length,
                  " ",
                  L("отправлено", "жөнөтүлдү")
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("h4", {
                className: "font-extrabold mt-4",
                children: [
                  L("Предложения магазинов", "Дүкөндөрдүн сунуштары"),
                  rs.length ? ` (${rs.length})` : ""
                ]
              }, undefined, true, undefined, this),
              rs.length === 0 && /* @__PURE__ */ jsxDEV("p", {
                className: "text-sm text-[var(--muted)] mt-1",
                children: L("Пока нет предложений — отправьте запрос магазинам выше", "Азырынча сунуш жок — жогорудан дүкөндөргө жөнөтүңүз")
              }, undefined, false, undefined, this),
              rs.length > 0 && /* @__PURE__ */ jsxDEV("div", {
                className: "mt-3 space-y-2",
                children: rs.map((x, i) => /* @__PURE__ */ jsxDEV("div", {
                  className: `rounded-xl p-2.5 ${i === 0 ? "bg-[#fff6dd] border border-[var(--accent)]" : "bg-[var(--surface2)]"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", {
                      className: "flex items-center gap-2",
                      children: [
                        /* @__PURE__ */ jsxDEV("div", {
                          className: "flex-1 min-w-0",
                          children: [
                            /* @__PURE__ */ jsxDEV("p", {
                              className: "font-bold text-sm [overflow-wrap:anywhere]",
                              children: [
                                x.shop,
                                " ",
                                i === 0 && /* @__PURE__ */ jsxDEV("span", {
                                  className: "text-[10px] font-extrabold bg-[var(--accent)] px-1.5 py-0.5 rounded",
                                  children: L("Самая дешёвая", "Эң арзан")
                                }, undefined, false, undefined, this)
                              ]
                            }, undefined, true, undefined, this),
                            /* @__PURE__ */ jsxDEV("p", {
                              className: "text-xs text-[var(--muted)]",
                              children: [
                                x.kind ? kindLabel(x.kind) + " · " : "",
                                daysLabel(x.days),
                                " · ",
                                x.source === "whatsapp" ? "WhatsApp" : L("в приложении", "мини-аппта")
                              ]
                            }, undefined, true, undefined, this),
                            /* @__PURE__ */ jsxDEV("p", {
                              className: "mt-1 flex flex-wrap gap-1.5",
                              children: [
                                cityBadgeFor(x.shopCity || allShops.find((s) => s.name === x.shop)?.city, x.deliveryDays, x.deliveryPrice),
                                stockBadge(replyStock(x).avail)
                              ]
                            }, undefined, true, undefined, this),
                            x.comment && /* @__PURE__ */ jsxDEV("p", {
                              className: "text-xs mt-0.5 [overflow-wrap:anywhere]",
                              children: x.comment
                            }, undefined, false, undefined, this),
                            replyPhotos(x)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV("p", {
                          className: "font-extrabold text-[var(--primary)] whitespace-nowrap",
                          children: [
                            fmt(x.price + (x.deliveryPrice || 0)),
                            (x.deliveryPrice || 0) > 0 && /* @__PURE__ */ jsxDEV("span", {
                              className: "block text-[10px] text-[var(--muted)] font-bold",
                              children: [
                                fmt(x.price),
                                " + ",
                                L("дост.", "жетк."),
                                " ",
                                fmt(x.deliveryPrice || 0)
                              ]
                            }, undefined, true, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV("button", {
                          type: "button",
                          disabled: replyStock(x).avail <= 0,
                          onClick: async () => {
                            const ok = await addToCart(r.partName, x.shop, "REQ-" + r.id.slice(-4), x.price, x.shop, r.photoId || inferPhotoId(r.partName), x.deliveryPrice || 0, { partId: x.partId, replyId: x.id, stockKey: x.partId || x.id, stockTotal: replyStock(x).total, avail: replyStock(x).avail });
                            if (ok) {
                              setCheckoutSeller(x.shop);
                              setPendingCheckout(true);
                            }
                          },
                          className: "px-3 py-2 rounded-lg bg-[var(--green)] text-white text-sm font-extrabold shrink-0 disabled:opacity-40",
                          children: replyStock(x).avail <= 0 ? L("Жок, түгөндү", "Жок, түгөндү") : L("Выбрать → заказ продавцу", "Тандоо → сатуучуга заказ")
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("div", {
                      className: "flex gap-2 mt-2",
                      children: [
                        allShops.find((s) => s.name === x.shop)?.whatsapp && /* @__PURE__ */ jsxDEV("a", {
                          href: waHref(allShops.find((s) => s.name === x.shop).whatsapp, `Салам! «${r.partName}» боюнча сунушуңузду көрдүм: ${fmt(x.price)}. Машина: ${r.carLabel}. Барбы, качан алып кетсем болот?`),
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "flex-1 py-2 rounded-lg bg-[#128c4a] text-white text-sm font-extrabold text-center inline-flex items-center justify-center gap-1.5",
                          children: [
                            /* @__PURE__ */ jsxDEV(MessageCircle, {
                              size: 15
                            }, undefined, false, undefined, this),
                            "WhatsApp"
                          ]
                        }, undefined, true, undefined, this),
                        allShops.find((s) => s.name === x.shop)?.phone && /* @__PURE__ */ jsxDEV("a", {
                          href: `tel:${allShops.find((s) => s.name === x.shop).phone}`,
                          className: "flex-1 py-2 rounded-lg border-2 border-[var(--primary)] text-[var(--primary)] text-sm font-extrabold text-center inline-flex items-center justify-center gap-1.5",
                          children: [
                            /* @__PURE__ */ jsxDEV(Phone, {
                              size: 15
                            }, undefined, false, undefined, this),
                            L("Позвонить", "Чалуу")
                          ]
                        }, undefined, true, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, x.id, true, undefined, this))
              }, undefined, false, undefined, this),
              replyFor === r.id ? /* @__PURE__ */ jsxDEV("div", {
                className: "mt-3 bg-[var(--surface2)] rounded-xl p-3 space-y-2",
                children: [
                  /* @__PURE__ */ jsxDEV("select", {
                    value: rShop,
                    onChange: (e) => setRShop(e.target.value),
                    className: inp,
                    children: shopNames.map((n) => /* @__PURE__ */ jsxDEV("option", {
                      children: n
                    }, n, false, undefined, this))
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV("input", {
                        value: rPrice,
                        onChange: (e) => setRPrice(e.target.value.replace(/\D/g, "")),
                        inputMode: "numeric",
                        placeholder: L("Цена, сом", "Баасы, сом"),
                        className: `${inp} flex-1 min-w-0`
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("input", {
                        value: rQty,
                        onChange: (e) => setRQty(e.target.value.replace(/\D/g, "")),
                        inputMode: "numeric",
                        placeholder: L("Кампада канча бар, шт *", "Кампада канча бар, шт *"),
                        "aria-label": L("Кампада канча бар", "Кампада канча бар"),
                        className: `${inp} flex-1 min-w-0`
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("select", {
                        value: rDays,
                        onChange: (e) => setRDays(e.target.value),
                        className: "border border-[var(--line)] rounded-xl px-2 bg-white font-semibold",
                        children: [
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "0",
                            children: L("сегодня", "бүгүн")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "1",
                            children: L("1 день", "1 күн")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "3",
                            children: L("3 дня", "3 күн")
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("select", {
                    value: rKind,
                    onChange: (e) => setRKind(e.target.value),
                    className: inp,
                    "aria-label": L("Тип детали", "Тетиктин түрү"),
                    children: [
                      /* @__PURE__ */ jsxDEV("option", {
                        value: "orig",
                        children: L("Оригинал", "Оригинал")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("option", {
                        value: "analog",
                        children: L("Аналог", "Аналог")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("option", {
                        value: "used",
                        children: L("Б/у", "Колдонулган")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  noUploadNote,
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => sendReply(r),
                        className: "flex-1 py-2.5 rounded-xl bg-[var(--green)] text-white font-extrabold",
                        children: L("Ответить ценой", "Баа менен жооп берүү")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => setReplyFor(""),
                        className: "px-4 rounded-xl bg-white font-bold",
                        children: L("Отмена", "Жокко чыгаруу")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => setReplyFor(r.id),
                className: "mt-3 w-full py-2.5 rounded-xl border-2 border-[var(--green)] text-[var(--green)] font-extrabold",
                children: L("Я продавец — ответить ценой", "Мен сатуучумун — баа менен жооп берүү")
              }, undefined, false, undefined, this),
              offerFor === r.id ? /* @__PURE__ */ jsxDEV("div", {
                className: "mt-2 bg-[#e9f7ef] rounded-xl p-3 space-y-2",
                children: [
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "font-extrabold text-sm",
                    children: L("Предложение, пришедшее в WhatsApp", "WhatsAppтан келген сунуш")
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("select", {
                    value: oShop || shopNames[0] || "",
                    onChange: (e) => setOShop(e.target.value),
                    className: inp,
                    "aria-label": L("Магазин", "Дүкөн"),
                    children: shopNames.map((n) => /* @__PURE__ */ jsxDEV("option", {
                      children: n
                    }, n, false, undefined, this))
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV("input", {
                        value: oPrice,
                        onChange: (e) => setOPrice(e.target.value.replace(/\D/g, "")),
                        inputMode: "numeric",
                        placeholder: L("Цена, сом", "Баасы, сом"),
                        className: `${inp} flex-1 min-w-0`
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("input", {
                        value: oQty,
                        onChange: (e) => setOQty(e.target.value.replace(/\D/g, "")),
                        inputMode: "numeric",
                        placeholder: L("Кампада канча бар, шт *", "Кампада канча бар, шт *"),
                        "aria-label": L("Кампада канча бар", "Кампада канча бар"),
                        className: `${inp} flex-1 min-w-0`
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("select", {
                        value: oKind,
                        onChange: (e) => setOKind(e.target.value),
                        className: "border border-[var(--line)] rounded-xl px-2 bg-white font-semibold",
                        "aria-label": L("Тип детали", "Тетиктин түрү"),
                        children: [
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "orig",
                            children: L("Оригинал", "Оригинал")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "analog",
                            children: L("Аналог", "Аналог")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "used",
                            children: L("Б/у", "Колдонулган")
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this),
                      /* @__PURE__ */ jsxDEV("select", {
                        value: oDays,
                        onChange: (e) => setODays(e.target.value),
                        className: "border border-[var(--line)] rounded-xl px-2 bg-white font-semibold",
                        "aria-label": L("Срок", "Мөөнөт"),
                        children: [
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "0",
                            children: L("сегодня", "бүгүн")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "1",
                            children: L("1 день", "1 күн")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("option", {
                            value: "3",
                            children: L("3 дня", "3 күн")
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("input", {
                    value: oComment,
                    onChange: (e) => setOComment(e.target.value),
                    placeholder: L("Комментарий магазина (необязательно)", "Дүкөндүн комментарийи (милдеттүү эмес)"),
                    className: inp
                  }, undefined, false, undefined, this),
                  noUploadNote,
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => submitOffer(r),
                        className: "flex-1 py-2.5 rounded-xl bg-[#128c4a] text-white font-extrabold",
                        children: L("Добавить предложение", "Сунушту кошуу")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => setOfferFor(""),
                        className: "px-4 rounded-xl bg-white font-bold",
                        children: L("Отмена", "Жокко чыгаруу")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => {
                  setOfferFor(r.id);
                  setOShop(shopNames[0] || "");
                },
                className: "mt-2 w-full py-2.5 rounded-xl border-2 border-[#128c4a] text-[#128c4a] font-extrabold inline-flex items-center justify-center gap-1.5",
                children: [
                  /* @__PURE__ */ jsxDEV(Plus, {
                    size: 16
                  }, undefined, false, undefined, this),
                  L("Добавить предложение из WhatsApp", "WhatsAppтан келген сунушту кошуу")
                ]
              }, undefined, true, undefined, this)
            ]
          }, r.id, true, undefined, this);
        })
      ]
    }, undefined, true, undefined, this);
  }
  function reqDetailPage() {
    const r = requests.find((x) => x.id === selReqId);
    if (!r)
      return /* @__PURE__ */ jsxDEV("div", {
        children: [
          backBtn(L("Запрос", "Суроо")),
          /* @__PURE__ */ jsxDEV("p", {
            className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
            children: L("Запрос не найден", "Суроо табылбады")
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this);
    const rs = replies.filter((x) => x.requestId === r.id).sort((a, b) => a.price - b.price);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(r.partName),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm",
          children: [
            photoTop(PHOTOS[r.photoId && PHOTOS[r.photoId] ? r.photoId : inferPhotoId(r.partName)], r.partName),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold mt-3 [overflow-wrap:anywhere]",
              children: r.partName
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] [overflow-wrap:anywhere]",
              children: [
                r.carLabel,
                r.carDetails ? ", " + r.carDetails : "",
                " · ",
                r.created,
                " · ",
                r.city || "Ош"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "mt-1",
              children: cityBadgeFor(r.city || "Ош")
            }, undefined, false, undefined, this),
            r.comment && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm mt-1 [overflow-wrap:anywhere]",
              children: r.comment
            }, undefined, false, undefined, this),
            r.phone && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm mt-1",
              children: [
                L("Телефон", "Телефон"),
                ": ",
                /* @__PURE__ */ jsxDEV("a", {
                  className: "font-bold text-[var(--primary)]",
                  href: `tel:${r.phone}`,
                  children: r.phone
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold mt-2",
              children: [
                L("Отправлено магазинам", "Дүкөндөргө жөнөтүлдү"),
                ": ",
                (r.sentTo || []).length,
                "/",
                broadcastShops.length
              ]
            }, undefined, true, undefined, this),
            (r.tgSentTo || []).length > 0 && /* @__PURE__ */ jsxDEV("div", {
              className: "mt-2 space-y-1.5",
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "text-sm font-extrabold flex items-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxDEV(Send, {
                      size: 15,
                      className: "text-[#229ed9]"
                    }, undefined, false, undefined, this),
                    "Telegram бот: ",
                    (r.tgSentTo || []).length,
                    " ",
                    L("сатуучуга жөнөтүлдү", "сатуучуга жөнөтүлдү")
                  ]
                }, undefined, true, undefined, this),
                (r.tgSentTo || []).map((k) => allShops.find((s) => s.key === k)).filter(Boolean).map((s) => /* @__PURE__ */ jsxDEV("p", {
                  className: "flex items-center gap-2 text-sm bg-[var(--surface2)] rounded-xl px-3 py-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "flex-1 min-w-0 font-bold [overflow-wrap:anywhere]",
                      children: [
                        s.name,
                        " · ",
                        s.city
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("span", {
                      className: `shrink-0 text-[11px] font-black px-2 py-1 rounded-full ${reqStatusFor(r, s) === "offered" ? "bg-[#e2f5ec] text-[var(--green)]" : reqStatusFor(r, s) === "seen" ? "bg-[#e3f2fb] text-[#1478a8]" : "bg-white text-[var(--muted)]"}`,
                      children: reqStatusLabel(reqStatusFor(r, s))
                    }, undefined, false, undefined, this)
                  ]
                }, s.key, true, undefined, this))
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setSendReqId(r.id);
                setSub("send");
                window.scrollTo({ top: 0 });
              },
              className: "mt-3 w-full py-3.5 rounded-xl bg-[#128c4a] text-white font-extrabold inline-flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Send, {
                  size: 17
                }, undefined, false, undefined, this),
                L("Отправить магазинам в WhatsApp", "Дүкөндөргө WhatsAppка жөнөтүү")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: async () => {
                setRequests((prev) => prev.filter((x) => x.id !== r.id));
                await deleteRec("requests", r.id);
                setSub(null);
                showToast(L("Запрос удалён", "Суроо өчүрүлдү"));
              },
              className: "mt-2 w-full py-3 rounded-xl bg-[#fde8e8] text-[var(--red)] font-extrabold inline-flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Trash2, {
                  size: 16
                }, undefined, false, undefined, this),
                L("Удалить запрос", "Суроону өчүрүү")
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Предложения магазинов", "Дүкөндөрдүн сунуштары"),
            " (",
            rs.length,
            ")"
          ]
        }, undefined, true, undefined, this),
        rs.length === 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
          children: L("Пока нет предложений", "Азырынча сунуш жок")
        }, undefined, false, undefined, this),
        rs.map((x, i) => /* @__PURE__ */ jsxDEV("div", {
          className: `rounded-2xl p-3 shadow-sm ${i === 0 ? "bg-[#fff6dd] border border-[var(--accent)]" : "bg-[var(--surface)]"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex-1 min-w-0",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "font-bold [overflow-wrap:anywhere]",
                      children: [
                        x.shop,
                        " ",
                        i === 0 && /* @__PURE__ */ jsxDEV("span", {
                          className: "text-[10px] font-extrabold bg-[var(--accent)] px-1.5 py-0.5 rounded",
                          children: L("Эң арзан", "Эң арзан")
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-xs text-[var(--muted)]",
                      children: [
                        x.kind ? kindLabel(x.kind) + " · " : "",
                        daysLabel(x.days)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "mt-1 flex flex-wrap gap-1.5",
                      children: [
                        cityBadgeFor(x.shopCity || allShops.find((s) => s.name === x.shop)?.city, x.deliveryDays, x.deliveryPrice),
                        stockBadge(replyStock(x).avail)
                      ]
                    }, undefined, true, undefined, this),
                    x.comment && /* @__PURE__ */ jsxDEV("p", {
                      className: "text-xs [overflow-wrap:anywhere]",
                      children: x.comment
                    }, undefined, false, undefined, this),
                    replyPhotos(x)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("b", {
                  className: "text-[var(--primary)] whitespace-nowrap",
                  children: fmt(x.price + (x.deliveryPrice || 0))
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: replyStock(x).avail <= 0,
              onClick: async () => {
                const ok = await addToCart(r.partName, x.shop, "REQ-" + r.id.slice(-4), x.price, x.shop, r.photoId || inferPhotoId(r.partName), x.deliveryPrice || 0, { partId: x.partId, replyId: x.id, stockKey: x.partId || x.id, stockTotal: replyStock(x).total, avail: replyStock(x).avail });
                if (ok) {
                  setCheckoutSeller(x.shop);
                  setPendingCheckout(true);
                }
              },
              className: "mt-2 w-full py-2.5 rounded-xl bg-[var(--green)] text-white font-extrabold disabled:opacity-40",
              children: replyStock(x).avail <= 0 ? L("Жок, түгөндү", "Жок, түгөндү") : L("Выбрать → заказ этому продавцу", "Тандоо → ушул сатуучуга заказ")
            }, undefined, false, undefined, this),
            replyStock(x).avail <= 0 && /* @__PURE__ */ jsxDEV("div", {
              className: "mt-2",
              children: stockWatchBtn(x.partId || x.id, r.partName, x.shop)
            }, undefined, false, undefined, this)
          ]
        }, x.id, true, undefined, this))
      ]
    }, undefined, true, undefined, this);
  }
  function reqSentPage() {
    const r = requests.find((x) => x.id === sendReqId) || requests[0];
    if (!r)
      return /* @__PURE__ */ jsxDEV("div", {
        children: [
          backBtn(L("Запрос отправлен", "Запрос жөнөтүлдү")),
          /* @__PURE__ */ jsxDEV("p", {
            className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
            children: L("Сначала создайте запрос", "Адегенде суроо түзүңүз")
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this);
    const recipients = (r.tgSentTo || []).map((k) => allShops.find((s) => s.key === k)).filter(Boolean);
    const notConnected = allShops.filter((s) => s.enabled && !s.tgConnected && ((r.scope || "all") === "all" || s.city === (r.city || myCity)));
    const offers = replies.filter((x) => x.requestId === r.id).length;
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Запрос отправлен", "Запрос жөнөтүлдү")),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm text-center",
          children: [
            /* @__PURE__ */ jsxDEV("span", {
              className: "mx-auto w-14 h-14 rounded-full bg-[#e3f2fb] text-[#229ed9] flex items-center justify-center",
              children: /* @__PURE__ */ jsxDEV(Send, {
                size: 28
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-display font-bold text-base mt-3 [overflow-wrap:anywhere]",
              children: [
                "Запрос ",
                recipients.length,
                " сатуучуга Telegram бот менен жөнөтүлдү"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] mt-1 [overflow-wrap:anywhere]",
              children: [
                r.partName,
                " · ",
                r.carLabel,
                " · ",
                r.city || myCity,
                " · ",
                (r.scope || "all") === "mine" ? L("только мой город", "өз шаарым гана") : L("весь Кыргызстан", "бүт Кыргызстан")
              ]
            }, undefined, true, undefined, this),
            urgentActive(r) && /* @__PURE__ */ jsxDEV("p", {
              className: "mt-2",
              children: /* @__PURE__ */ jsxDEV("span", {
                className: "inline-flex items-center gap-1 text-xs font-black bg-[#f76707] text-white px-2.5 py-1 rounded-full",
                children: [
                  /* @__PURE__ */ jsxDEV(Flame, {
                    size: 13
                  }, undefined, false, undefined, this),
                  "СРОЧНО · ",
                  urgentLeft(r)
                ]
              }, undefined, true, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "mt-3 text-left",
              children: photoTop(PHOTOS[r.photoId && PHOTOS[r.photoId] ? r.photoId : inferPhotoId(r.partName)], r.partName)
            }, undefined, false, undefined, this),
            recipients.length === 0 && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold bg-[#fff6dd] rounded-xl px-3 py-2.5 mt-3 text-left",
              children: L("Пока ни один продавец в этом охвате не подключён к боту — запрос сохранён в ленте. Ниже можно отправить магазинам в WhatsApp.", "Бул аймакта азырынча бир да сатуучу ботко туташа элек — суроо лентада сакталды. Төмөндөн дүкөндөргө WhatsAppка жөнөтсө болот.")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Магазины-получатели", "Алуучу дүкөндөр"),
            " (",
            recipients.length,
            ") · ",
            L("предложений", "сунуш"),
            ": ",
            offers
          ]
        }, undefined, true, undefined, this),
        recipients.map((s) => {
          const st = reqStatusFor(r, s);
          return /* @__PURE__ */ jsxDEV("div", {
            className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxDEV("span", {
                className: "w-10 h-10 rounded-xl bg-[#e3f2fb] text-[#229ed9] flex items-center justify-center shrink-0",
                children: /* @__PURE__ */ jsxDEV(Send, {
                  size: 18
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("span", {
                className: "flex-1 min-w-0",
                children: [
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "block font-extrabold [overflow-wrap:anywhere]",
                    children: s.name
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "block text-xs text-[var(--muted)] [overflow-wrap:anywhere]",
                    children: [
                      s.city,
                      ", ",
                      s.address,
                      s.telegram ? ` · ${s.telegram}` : ""
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("span", {
                className: `shrink-0 text-xs font-black px-2.5 py-1.5 rounded-full ${st === "offered" ? "bg-[#e2f5ec] text-[var(--green)]" : st === "seen" ? "bg-[#e3f2fb] text-[#1478a8]" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                children: [
                  reqStatusLabel(st),
                  st === "offered" ? " ✓" : ""
                ]
              }, undefined, true, undefined, this)
            ]
          }, s.key, true, undefined, this);
        }),
        notConnected.length > 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "text-xs font-bold text-[var(--muted)] bg-[var(--surface)] rounded-xl px-3 py-2.5 shadow-sm",
          children: [
            L("Ещё не подключены к боту (запрос ботом не получили)", "Ботко туташа элек (бот менен суроо алган жок)"),
            ": ",
            notConnected.map((s) => s.name).join(", ")
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => {
            setSelReqId(r.id);
            setSub("reqDetail");
            window.scrollTo({ top: 0 });
          },
          className: "w-full py-3.5 rounded-xl bg-[var(--primary)] text-white font-extrabold",
          children: [
            L("Смотреть предложения", "Сунуштарды көрүү"),
            " (",
            offers,
            ")"
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => {
            setSub("send");
            window.scrollTo({ top: 0 });
          },
          className: "w-full py-3.5 rounded-xl bg-[#128c4a] text-white font-extrabold inline-flex items-center justify-center gap-2",
          children: [
            /* @__PURE__ */ jsxDEV(MessageCircle, {
              size: 18
            }, undefined, false, undefined, this),
            L("Запасной вариант: отправить магазинам в WhatsApp", "Запас вариант: дүкөндөргө WhatsAppка жөнөтүү")
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => go("request"),
          className: "w-full py-3 rounded-xl bg-[var(--surface)] font-bold shadow-sm",
          children: L("К ленте запросов", "Суроолор лентасына")
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function sellerReqPage() {
    const r = requests.find((x) => x.id === sellerReqId);
    if (!r)
      return /* @__PURE__ */ jsxDEV("div", {
        children: [
          backBtn(L("Запрос из бота", "Боттон келген запрос")),
          /* @__PURE__ */ jsxDEV("p", {
            className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
            children: L("Запрос не найден", "Запрос табылбады")
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this);
    const shop = allShops.find((s) => s.key === sfShopKey) || allShops[0];
    const offersCount = replies.filter((x) => x.requestId === r.id).length;
    const myOffer = shop ? replies.find((x) => x.requestId === r.id && (x.shopKey === shop.key || x.shop === shop.name)) : undefined;
    const reqPhotoId = r.photoId && PHOTOS[r.photoId] ? r.photoId : inferPhotoId(r.partName);
    const photoChoices = Array.from(new Set([reqPhotoId, inferPhotoId(r.partName), "optics", "brake", "susp", "engine", "bumper", "battery", "wheel", "filters", "disc", "steering", "generator", "starter", "radiator", "body"]));
    async function submitOffer() {
      if (!shop)
        return;
      const price = parseInt(sfPrice, 10);
      if (!price || price <= 0) {
        setFormErr(L("Укажите цену предложения", "Сунуштун баасын көрсөтүңүз"));
        return;
      }
      const listing = sfPartId ? sellerParts.find((s) => s.id === sfPartId) : undefined;
      const qty = listing ? sellerStock(listing).avail : parseInt(sfQty, 10);
      if (!qty || qty < 1) {
        setFormErr(listing ? L("В этом объявлении на складе 0 шт", "Бул жарнамада кампада 0 шт") : L("Кампада канча бар — укажите количество штук", "Кампада канча бар — санын жазыңыз"));
        return;
      }
      setFormErr("");
      await guard("bot-offer", async () => {
        const sameCity = (r.city || myCity) === shop.city;
        const deliveryPrice = sfDelivery === "ship" && !sameCity ? shop.shipPrice : 0;
        const val = { requestId: r.id, shop: shop.name, shopKey: shop.key, price, qty, partId: listing?.id, days: parseInt(sfDays, 10), kind: sfKind, comment: sfComment.trim(), source: "app", shopCity: shop.city, deliveryPrice, deliveryDays: deliveryPrice ? shop.shipDays : "", photoIds: sfPhotoIds };
        const id = await createRec("replies", val);
        setReplies((prev) => [...prev, { id, ...val }]);
        if (!(r.tgSeenBy || []).includes(shop.key))
          await markReqSeen(r, shop.key);
        await notify("buyer", L("Новое предложение по вашему запросу", "Сурооңузга жаңы сунуш келди"), `${shop.name} · ${r.partName} · ${fmt(price + deliveryPrice)}`, "request", r.id, shop.name);
        setSfPrice("");
        setSfComment("");
        showToast(L("Сунуш жөнөтүлдү ✓ Покупатель увидит его в предложениях", "Сунуш жөнөтүлдү ✓"));
      });
    }
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Запрос из бота", "Боттон келген запрос")),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[#0e1621] rounded-2xl p-3 shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-[#7db3d9] text-xs font-extrabold flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(Send, {
                  size: 13
                }, undefined, false, undefined, this),
                "@",
                botUsername,
                " · Telegram бот"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "bg-[#182533] text-white rounded-2xl rounded-tl-md p-3.5 mt-2",
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "whitespace-pre-wrap text-sm [overflow-wrap:anywhere]",
                  children: botMsgFor(r)
                }, undefined, false, undefined, this),
                r.comment && /* @__PURE__ */ jsxDEV("p", {
                  className: "text-sm text-white/80 mt-1 [overflow-wrap:anywhere]",
                  children: r.comment
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
          children: [
            photoTop(PHOTOS[reqPhotoId], r.partName),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-[11px] font-extrabold text-[var(--muted)]",
              children: [
                "3D сүрөт, үлгү · ",
                L("фото детали от покупателя", "кардардан тетиктин сүрөтү")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold text-lg [overflow-wrap:anywhere]",
              children: r.partName
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] [overflow-wrap:anywhere]",
              children: [
                /* @__PURE__ */ jsxDEV(Car, {
                  size: 14,
                  className: "inline mr-1"
                }, undefined, false, undefined, this),
                r.carLabel,
                r.carDetails ? ", " + r.carDetails : "",
                " · ",
                r.created
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "flex flex-wrap gap-1.5",
              children: [
                cityBadgeFor(r.city || "Ош", shop?.shipDays, shop && (r.city || myCity) !== shop.city ? shop.shipPrice : 0),
                urgentActive(r) && /* @__PURE__ */ jsxDEV("span", {
                  className: "inline-flex items-center gap-1 text-[11px] font-black bg-[#f76707] text-white px-2 py-0.5 rounded-full",
                  children: [
                    /* @__PURE__ */ jsxDEV(Flame, {
                      size: 11
                    }, undefined, false, undefined, this),
                    "СРОЧНО · ",
                    urgentLeft(r)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            r.comment && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm bg-[var(--surface2)] rounded-xl px-3 py-2.5 [overflow-wrap:anywhere]",
              children: r.comment
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-extrabold bg-[#fff6dd] rounded-xl px-3 py-2.5",
              children: [
                L("Уже дали предложение", "Сунуш берген сатуучулар"),
                ": ",
                offersCount,
                " ",
                L("продавцов (цены конкурентов не показываются)", "сатуучу (атаандаштардын баасы көрсөтүлбөйт)")
              ]
            }, undefined, true, undefined, this),
            myOffer && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-extrabold bg-[#e2f5ec] text-[var(--green)] rounded-xl px-3 py-2.5",
              children: [
                L("Ваше предложение отправлено", "Сиздин сунушуңуз жөнөтүлдү"),
                ": ",
                fmt(myOffer.price + (myOffer.deliveryPrice || 0)),
                " · ",
                myOffer.kind ? kindLabel(myOffer.kind) : "",
                " · ",
                daysLabel(myOffer.days),
                replyPhotos(myOffer)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold",
              children: L("Ваше предложение", "Сиздин сунушуңуз")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("label", {
              className: "block text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
              children: L("Мой магазин", "Менин дүкөнүм")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: shop?.key || "",
              onChange: (e) => {
                setSfShopKey(e.target.value);
                setSellerViewKey(e.target.value);
              },
              className: inp,
              "aria-label": L("Магазин", "Дүкөн"),
              children: allShops.map((s) => /* @__PURE__ */ jsxDEV("option", {
                value: s.key,
                children: [
                  s.name,
                  " · ",
                  s.city,
                  s.tgConnected ? " · бот ✓" : ""
                ]
              }, s.key, true, undefined, this))
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: sfPrice,
              onChange: (e) => setSfPrice(e.target.value.replace(/\D/g, "")),
              inputMode: "numeric",
              placeholder: L("Цена, сом *", "Баасы, сом *"),
              className: `${inp} ${formErr && !sfPrice ? "!border-[var(--red)] border-2" : ""}`
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("label", {
              className: "block text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
              children: L("Из моего объявления (остаток из склада)", "Менин жарнамамдан (калдык кампадан)")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: sfPartId,
              onChange: (e) => setSfPartId(e.target.value),
              className: inp,
              "aria-label": L("Моё объявление", "Менин жарнамам"),
              children: [
                /* @__PURE__ */ jsxDEV("option", {
                  value: "",
                  children: L("Не из объявления — укажу количество сам", "Жарнамадан эмес — санын өзүм жазам")
                }, undefined, false, undefined, this),
                sellerParts.filter((s) => s.shop === shop?.name).map((s) => /* @__PURE__ */ jsxDEV("option", {
                  value: s.id,
                  children: [
                    s.name,
                    " · ",
                    L("Калды", "Калды"),
                    ": ",
                    sellerStock(s).avail,
                    " шт"
                  ]
                }, s.id, true, undefined, this))
              ]
            }, undefined, true, undefined, this),
            sfPartId ? /* @__PURE__ */ jsxDEV("p", {
              children: stockBadge(sellerStock(sellerParts.find((s) => s.id === sfPartId) || { id: sfPartId, stock: false }).avail)
            }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV("input", {
              value: sfQty,
              onChange: (e) => setSfQty(e.target.value.replace(/\D/g, "")),
              inputMode: "numeric",
              placeholder: L("Кампада канча бар, шт *", "Кампада канча бар, шт *"),
              "aria-label": L("Кампада канча бар", "Кампада канча бар"),
              className: inp
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [["orig", L("Оригинал", "Оригинал")], ["analog", L("Аналог", "Аналог")], ["used", L("Б/у", "Колдонулган")]].map(([k, label]) => /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => setSfKind(k),
                className: `flex-1 py-2.5 rounded-xl font-extrabold text-sm ${sfKind === k ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                children: label
              }, k, false, undefined, this))
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("select", {
                  value: sfDays,
                  onChange: (e) => setSfDays(e.target.value),
                  className: `${inp} flex-1 min-w-0`,
                  "aria-label": L("Срок", "Мөөнөт"),
                  children: [
                    /* @__PURE__ */ jsxDEV("option", {
                      value: "0",
                      children: L("сегодня", "бүгүн")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("option", {
                      value: "1",
                      children: L("1 день", "1 күн")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("option", {
                      value: "3",
                      children: L("3 дня", "3 күн")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("select", {
                  value: sfDelivery,
                  onChange: (e) => setSfDelivery(e.target.value),
                  className: `${inp} flex-1 min-w-0`,
                  "aria-label": L("Доставка", "Жеткирүү"),
                  children: [
                    /* @__PURE__ */ jsxDEV("option", {
                      value: "pickup",
                      children: L("Самовывоз", "Өзү алып кетүү")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("option", {
                      value: "ship",
                      children: [
                        L("Отправлю", "Жөнөтөм"),
                        shop && (r.city || myCity) !== shop.city ? ` · ${fmt(shop.shipPrice)}, ${shop.shipDays}` : ""
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: sfComment,
              onChange: (e) => setSfComment(e.target.value),
              placeholder: L("Комментарий: состояние, гарантия…", "Комментарий: абалы, кепилдик…"),
              className: inp
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
              children: [
                L("Фото предложения — до 5", "Сунуштун сүрөтү — 5ке чейин"),
                " (",
                sfPhotoIds.length,
                "/5)"
              ]
            }, undefined, true, undefined, this),
            noUploadNote,
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 overflow-x-auto no-scrollbar py-0.5",
              children: photoChoices.map((id) => {
                const sel = sfPhotoIds.includes(id);
                return /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  "aria-label": id,
                  "aria-pressed": sel,
                  onClick: () => {
                    if (sel)
                      setSfPhotoIds(sfPhotoIds.filter((x) => x !== id));
                    else if (sfPhotoIds.length >= 5)
                      showToast(L("Максимум 5 фото", "Эң көп 5 сүрөт"));
                    else
                      setSfPhotoIds([...sfPhotoIds, id]);
                  },
                  className: `relative shrink-0 w-20 aspect-[4/3] bg-white rounded-xl overflow-hidden border-2 ${sel ? "border-[#229ed9]" : "border-[var(--line)]"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("img", {
                      src: PHOTOS[id],
                      alt: r.partName,
                      loading: "lazy",
                      className: "w-full h-full object-contain"
                    }, undefined, false, undefined, this),
                    sel && /* @__PURE__ */ jsxDEV("span", {
                      className: "absolute top-1 right-1 w-5 h-5 rounded-full bg-[#229ed9] text-white text-[11px] font-black flex items-center justify-center",
                      children: sfPhotoIds.indexOf(id) + 1
                    }, undefined, false, undefined, this)
                  ]
                }, id, true, undefined, this);
              })
            }, undefined, false, undefined, this),
            sfPhotoIds.length > 0 && /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 overflow-x-auto no-scrollbar",
              children: sfPhotoIds.map((id) => /* @__PURE__ */ jsxDEV("img", {
                src: PHOTOS[id],
                alt: r.partName,
                className: "shrink-0 w-24 aspect-[4/3] object-contain bg-white rounded-xl border border-[var(--line)]"
              }, id, false, undefined, this))
            }, undefined, false, undefined, this),
            formErr && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold text-[var(--red)] bg-[#fde8e8] rounded-xl px-3 py-2",
              children: formErr
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: busy === "bot-offer",
              onClick: submitOffer,
              className: "w-full py-4 rounded-xl bg-[#229ed9] text-white font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Send, {
                  size: 18
                }, undefined, false, undefined, this),
                busy === "bot-offer" ? L("Отправляется…", "Жөнөтүлүүдө…") : L("Сунуш жөнөтүү", "Сунуш жөнөтүү")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setSub("seller"),
              className: "w-full py-3 rounded-xl bg-[var(--surface2)] font-bold",
              children: L("К кабинету продавца", "Сатуучу кабинетине")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function sendPage() {
    const r = requests.find((x) => x.id === sendReqId) || requests[0];
    if (!r)
      return /* @__PURE__ */ jsxDEV("div", {
        children: [
          backBtn(L("Отправить магазинам", "Дүкөндөргө жөнөтүү")),
          /* @__PURE__ */ jsxDEV("p", {
            className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
            children: L("Сначала создайте запрос", "Адегенде суроо түзүңүз")
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this);
    const sent = r.sentTo || [];
    const scope = r.scope || "all";
    const reqCity = r.city || myCity;
    const scoped = broadcastShops.filter((s) => scope === "all" || s.city === reqCity);
    const list = ownFirst([...scoped].sort((a, b) => Number(shopOpenNow(b)) - Number(shopOpenNow(a))), (s) => s.city).filter((s) => !onlyOpen || shopOpenNow(s));
    async function setScope(nextScope) {
      const upd = { ...r, scope: nextScope };
      setRequests((prev) => prev.map((x) => x.id === r.id ? upd : x));
      const { id, ...val } = upd;
      await replaceRec("requests", id, val);
      showToast(nextScope === "mine" ? L("Только магазины вашего города", "Өз шаарымдагы дүкөндөргө") : L("Магазины всего Кыргызстана", "Бүт Кыргызстандагы дүкөндөргө"));
    }
    const done = list.filter((s) => sent.includes(s.key)).length;
    const next = list.find((s) => !sent.includes(s.key));
    const text = waTextFor(r);
    const photo = PHOTOS[r.photoId && PHOTOS[r.photoId] ? r.photoId : inferPhotoId(r.partName)];
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Отправить магазинам", "Дүкөндөргө жөнөтүү")),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "mb-3",
              children: photoTop(photo, r.partName)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold [overflow-wrap:anywhere]",
              children: r.partName
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] [overflow-wrap:anywhere]",
              children: [
                r.carLabel,
                r.carDetails ? ", " + r.carDetails : "",
                " · ",
                reqCity,
                r.phone ? " · " + r.phone : ""
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 mt-3",
              children: [
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => setScope("mine"),
                  className: `flex-1 py-3 rounded-xl font-extrabold text-sm border-2 ${scope === "mine" ? "border-[var(--green)] text-[var(--green)] bg-[#e2f5ec]" : "border-[var(--line)] text-[var(--muted)]"}`,
                  children: [
                    L("Магазинам моего города", "Өз шаарымдагы дүкөндөргө"),
                    " (",
                    broadcastShops.filter((s) => s.city === reqCity).length,
                    ")"
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => setScope("all"),
                  className: `flex-1 py-3 rounded-xl font-extrabold text-sm border-2 ${scope === "all" ? "border-[var(--primary)] text-[var(--primary)] bg-[var(--surface2)]" : "border-[var(--line)] text-[var(--muted)]"}`,
                  children: [
                    L("Магазинам всего Кыргызстана", "Бүт Кыргызстандагы дүкөндөргө"),
                    " (",
                    broadcastShops.length,
                    ")"
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            r.comment && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm mt-1 [overflow-wrap:anywhere]",
              children: r.comment
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "mt-3 bg-[#e9f7ef] rounded-xl p-3 text-sm whitespace-pre-wrap [overflow-wrap:anywhere]",
              children: text
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold mt-3",
              children: "Ар бир дүкөндү басып WhatsAppтан ырастайсыз, текст даяр турат"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex items-center gap-2 mt-3",
              children: [
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex-1 h-3 rounded-full bg-[var(--surface2)] overflow-hidden",
                  children: /* @__PURE__ */ jsxDEV("div", {
                    className: "h-full rounded-full bg-[#128c4a] transition-all",
                    style: { width: `${list.length ? Math.round(done / list.length * 100) : 0}%` }
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("b", {
                  className: "whitespace-nowrap",
                  children: [
                    done,
                    "/",
                    list.length,
                    " ",
                    L("магазинам отправлено", "дүкөнгө жөнөтүлдү")
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            next ? /* @__PURE__ */ jsxDEV("a", {
              href: waHref(next.whatsapp, text),
              target: "_blank",
              rel: "noopener noreferrer",
              onClick: () => markSent(r, next.key),
              className: "mt-3 w-full py-4 rounded-xl bg-[#128c4a] text-white font-extrabold text-center flex items-center justify-center gap-2 px-3 [overflow-wrap:anywhere]",
              children: [
                /* @__PURE__ */ jsxDEV(Send, {
                  size: 19,
                  className: "shrink-0"
                }, undefined, false, undefined, this),
                L("Отправить всем по очереди", "Баарын катары менен жөнөтүү"),
                ": ",
                next.name
              ]
            }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("p", {
              className: "mt-3 w-full py-3.5 rounded-xl bg-[#e2f5ec] text-[var(--green)] font-extrabold text-center inline-flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Check, {
                  size: 19
                }, undefined, false, undefined, this),
                L("Отправлено всем магазинам", "Бардык дүкөнгө жөнөтүлдү"),
                " ✓"
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => setOnlyOpen(!onlyOpen),
          className: `px-3.5 py-2 rounded-full text-xs font-extrabold ${onlyOpen ? "bg-[var(--green)] text-white" : "bg-[var(--surface)] text-[var(--muted)] shadow-sm"}`,
          children: [
            L("Только открытые", "Ачыктар гана"),
            " ",
            onlyOpen ? "✓" : ""
          ]
        }, undefined, true, undefined, this),
        list.map((s) => {
          const isSent = sent.includes(s.key);
          const isNext = next?.key === s.key;
          return /* @__PURE__ */ jsxDEV("div", {
            className: `bg-[var(--surface)] rounded-2xl p-3 shadow-sm border-2 ${isNext ? "border-[#128c4a]" : "border-transparent"} ${isSent ? "opacity-75" : ""}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex items-center gap-3",
                children: [
                  /* @__PURE__ */ jsxDEV("img", {
                    src: photo,
                    alt: r.partName,
                    loading: "lazy",
                    className: "w-20 aspect-[4/3] object-contain bg-white rounded-xl border border-[var(--line)] shrink-0"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex-1 min-w-0",
                    children: [
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "font-extrabold flex flex-wrap items-center gap-1.5 [overflow-wrap:anywhere]",
                        children: [
                          s.name,
                          s.pro && /* @__PURE__ */ jsxDEV("span", {
                            className: "text-[10px] font-extrabold bg-[var(--ink)] text-[var(--accent)] px-1.5 py-0.5 rounded",
                            children: "PRO"
                          }, undefined, false, undefined, this),
                          isSent && /* @__PURE__ */ jsxDEV("span", {
                            className: "text-[11px] font-extrabold bg-[#e2f5ec] text-[var(--green)] px-2 py-0.5 rounded-full",
                            children: [
                              L("Отправлено", "Жөнөтүлдү"),
                              " ✓"
                            ]
                          }, undefined, true, undefined, this),
                          isNext && /* @__PURE__ */ jsxDEV("span", {
                            className: "text-[11px] font-extrabold bg-[#128c4a] text-white px-2 py-0.5 rounded-full",
                            children: L("Следующий магазин", "Кийинки дүкөн")
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this),
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "text-xs text-[var(--muted)] [overflow-wrap:anywhere]",
                        children: [
                          s.city,
                          ", ",
                          s.address
                        ]
                      }, undefined, true, undefined, this),
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "mt-1 flex flex-wrap gap-1.5",
                        children: [
                          cityBadgeFor(s.city, s.shipDays, s.shipPrice),
                          hoursBadge(s)
                        ]
                      }, undefined, true, undefined, this),
                      !shopOpenNow(s) && /* @__PURE__ */ jsxDEV("p", {
                        className: "text-[11px] font-bold text-[var(--muted)] mt-1",
                        children: L("Закрыто, ответ может быть завтра — отправить всё равно можно", "Жабык, жооп эртең болушу мүмкүн")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "text-xs font-bold flex flex-wrap items-center gap-2 mt-0.5",
                        children: [
                          s.rating ? /* @__PURE__ */ jsxDEV("span", {
                            className: "inline-flex items-center gap-0.5",
                            children: [
                              /* @__PURE__ */ jsxDEV(Star, {
                                size: 13,
                                className: "text-[var(--accent)]",
                                fill: "var(--accent)"
                              }, undefined, false, undefined, this),
                              s.rating
                            ]
                          }, undefined, true, undefined, this) : null,
                          /* @__PURE__ */ jsxDEV("span", {
                            className: "text-[var(--muted)]",
                            children: [
                              "+",
                              s.whatsapp
                            ]
                          }, undefined, true, undefined, this),
                          isPlaceholderWa(s.whatsapp) && /* @__PURE__ */ jsxDEV("span", {
                            className: "text-[10px] font-extrabold bg-[#fde8e8] text-[var(--red)] px-1.5 py-0.5 rounded",
                            children: "номерди алмаштыр"
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("a", {
                href: waHref(s.whatsapp, text),
                target: "_blank",
                rel: "noopener noreferrer",
                onClick: () => markSent(r, s.key),
                className: `mt-3 w-full py-3 rounded-xl font-extrabold text-center flex items-center justify-center gap-2 ${isSent ? "bg-[var(--surface2)] text-[#128c4a]" : "bg-[#128c4a] text-white"}`,
                children: [
                  /* @__PURE__ */ jsxDEV(MessageCircle, {
                    size: 18
                  }, undefined, false, undefined, this),
                  isSent ? L("WhatsApp — отправить ещё раз", "WhatsApp — кайра жөнөтүү") : "WhatsApp"
                ]
              }, undefined, true, undefined, this)
            ]
          }, s.key, true, undefined, this);
        }),
        list.length === 0 && /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              children: scope === "mine" ? L("В вашем городе магазинов пока нет", "Сиздин шаарыңызда дүкөн азырынча жок") : L("Нет включённых магазинов — проверьте админку", "Кошулган дүкөн жок — админди текшериңиз")
            }, undefined, false, undefined, this),
            scope === "mine" && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setScope("all"),
              className: "mt-3 px-5 py-3 rounded-xl bg-[var(--accent)] text-[var(--ink)] font-extrabold",
              children: L("Отправить по всему Кыргызстану", "Бүт Кыргызстанга жөнөтүү")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => go("request"),
          className: "w-full py-3.5 rounded-xl bg-[var(--accent)] font-extrabold",
          children: L("Смотреть предложения магазинов", "Дүкөндөрдүн сунуштарын көрүү")
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  async function changeQty(item, d) {
    if (d > 0 && item.qty + d > cartAvail(item)) {
      showToast(`Кампада болгону ${Math.max(0, cartAvail(item))} шт калды`);
      return;
    }
    const qty = item.qty + d;
    if (qty <= 0) {
      setCart(cart.filter((i) => i.id !== item.id));
      await deleteRec("cart_items", item.id);
      return;
    }
    const upd = { ...item, qty };
    setCart(cart.map((i) => i.id === item.id ? upd : i));
    const { id, ...val } = upd;
    await replaceRec("cart_items", id, val);
  }
  function qrPlaceholder(amount, bank) {
    const cells = Array.from({ length: 144 }, (_, i) => (i * 37 + amount + bank.length * 13) % 7 < 3);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "bg-white border-2 border-[var(--line)] rounded-2xl p-4 text-center",
      children: [
        /* @__PURE__ */ jsxDEV("p", {
          className: "font-extrabold flex items-center justify-center gap-2",
          children: [
            /* @__PURE__ */ jsxDEV(QrCode, {
              size: 18
            }, undefined, false, undefined, this),
            bank,
            " QR"
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "mx-auto mt-3 w-40 h-40 grid grid-cols-12 gap-[2px] relative",
          children: [
            cells.map((on, i) => /* @__PURE__ */ jsxDEV("span", {
              className: `rounded-[1px] ${on ? "bg-[var(--ink)]" : "bg-white"}`
            }, i, false, undefined, this)),
            /* @__PURE__ */ jsxDEV("span", {
              className: "absolute inset-0 m-auto w-10 h-10 bg-[var(--accent)] rounded-lg flex items-center justify-center font-display font-black text-sm",
              children: "T."
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "font-display font-bold mt-3",
          children: fmt(amount)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-xs text-[var(--muted)]",
          children: L("Отсканируйте в приложении банка (демо-QR)", "Банк тиркемесинде сканерлеңиз (демо-QR)")
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  const directPayNote = /* @__PURE__ */ jsxDEV("p", {
    className: "text-sm font-extrabold bg-[#e9f7ef] text-[#0b6b3a] rounded-xl px-3 py-2.5",
    children: [
      "Акча түз сатуучуга барат, Tetik.Car акча албайт",
      /* @__PURE__ */ jsxDEV("span", {
        className: "block text-xs font-bold",
        children: L("Деньги идут напрямую продавцу, платформа деньги не принимает и не держит. Комиссия с продажи 0%.", "Комиссия 0%, акча толугу менен сатуучуга.")
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
  function sellerPayBox(sellerName, amount) {
    const info = payInfoFor(sellerKeyForName(sellerName), sellerName);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "bg-white border-2 border-[#128c4a] rounded-2xl p-4",
      children: [
        /* @__PURE__ */ jsxDEV("p", {
          className: "font-extrabold flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsxDEV(QrCode, {
              size: 18
            }, undefined, false, undefined, this),
            L("Оплата напрямую продавцу", "Сатуучунун QRы менен"),
            " · ",
            sellerName
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "font-display font-bold text-xl text-[var(--primary)] mt-2",
          children: fmt(amount)
        }, undefined, false, undefined, this),
        info.number ? /* @__PURE__ */ jsxDEV(Fragment, {
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm mt-1",
              children: [
                info.bank,
                ": ",
                /* @__PURE__ */ jsxDEV("b", {
                  className: "[overflow-wrap:anywhere]",
                  children: info.number
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)]",
              children: [
                L("Получатель", "Алуучу"),
                ": ",
                info.holder
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs text-[var(--muted)] mt-1",
              children: L("Переведите эту сумму в приложении банка на номер продавца (его QR/номер), затем продавец подтвердит кнопкой «Төлөм келди».", "Бул сумманы банк тиркемесинде сатуучунун номерине которуңуз, анан сатуучу «Төлөм келди» деп ырастайт.")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm font-bold text-[var(--red)] mt-1",
          children: L("Продавец ещё не указал номер для QR-оплаты — оплатите наличными или уточните номер у продавца после принятия заказа.", "Сатуучу QR номерин көрсөтө элек — накталай төлөңүз же заказ кабыл алынгандан кийин сураңыз.")
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-[11px] text-[var(--muted)] mt-2",
          children: L("Фото QR с телефона загрузить пока нельзя, поэтому продавец указывает номер банка текстом.", "Телефондон QR сүрөт жүктөө азыр мүмкүн эмес, ошондуктан сатуучу банк номерин текст менен көрсөтөт.")
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function checkoutPage() {
    const sellerName = checkoutSeller && cart.some((i) => i.seller === checkoutSeller) ? checkoutSeller : cart[0]?.seller || "";
    const items = cart.filter((i) => i.seller === sellerName);
    const shop = shopByKeyOrName(sellerKeyForName(sellerName), sellerName);
    const goodsTotal = items.reduce((a, i) => a + i.price * i.qty, 0);
    const intercity = !!(shop && myCity && shop.city !== myCity);
    const shipMethods = shop?.shipMethods?.length ? shop.shipMethods : ["taxi", "courier", "post"];
    const effShip = shipMethods.includes(coShip) ? coShip : shipMethods[0];
    const deliveryPrice = intercity ? items.find((i) => i.deliveryPrice !== undefined)?.deliveryPrice ?? shop?.shipPrice ?? 300 : 0;
    const total = goodsTotal + deliveryPrice;
    const effDelivery = intercity ? "courier" : coDelivery;
    async function confirm() {
      if (!coName.trim() || coPhone.replace(/\D/g, "").length < 9) {
        setFormErr(L("Укажите имя и телефон (минимум 9 цифр)", "Атыңызды жана телефонуңузду жазыңыз (кеминде 9 цифра)"));
        return;
      }
      if (intercity && shop && !shop.shipOther) {
        setFormErr(L("Продавец не отправляет в другие города", "Сатуучу башка шаарга жөнөтпөйт"));
        return;
      }
      if (effDelivery === "courier" && !coAddress.trim()) {
        setFormErr(L("Укажите адрес доставки", "Жеткирүү дарегин жазыңыз"));
        return;
      }
      if (!items.length) {
        setFormErr(L("У этого продавца корзина пуста", "Бул сатуучудан себет бош"));
        return;
      }
      const over = items.find((i) => i.qty > cartAvail(i));
      if (over) {
        setFormErr(`Кампада болгону ${Math.max(0, cartAvail(over))} шт калды: ${over.title}`);
        return;
      }
      setFormErr("");
      await guard("order", async () => {
        const val = { items, total, goodsTotal, deliveryPrice, shipMethod: intercity ? effShip : "", buyerCity: myCity, sellerCity: shop?.city || "", delivery: effDelivery, payment: coPayment === "cash" ? "cash" : "seller-qr", status: 0, stage: "sent", seller: sellerName, sellerKey: shop?.key || "", orderNo: "№" + Date.now().toString(36).slice(-5).toUpperCase(), createdAt: new Date().toISOString(), name: coName.trim(), phone: coPhone.trim(), address: effDelivery === "courier" ? coAddress.trim() : shop?.address || "" };
        const availBefore = items.map((i) => cartAvail(i));
        const id = await createRec("orders", val);
        setOrders((prev) => [{ id, ...val }, ...prev]);
        await notify("seller", L("Новый заказ", "Жаңы заказ"), `${val.orderNo} · ${items.map((i) => i.title).join(", ")} · ${fmt(total)} · ${val.name}`, "order", id, sellerName);
        for (let n = 0;n < items.length; n++) {
          const i = items[n];
          const key = i.stockKey || i.partId || i.replyId || "";
          if (!key)
            continue;
          await addStockMove(key, sellerName, i.title, -i.qty, "брон", val.orderNo);
          if (availBefore[n] - i.qty <= 0)
            await notify("seller", `${i.title} түгөндү, кампага кошуңуз`, `${val.orderNo} · ${L("Калды", "Калды")}: 0 шт`, "stock", key, sellerName);
        }
        for (const i of items)
          await deleteRec("cart_items", i.id);
        setCart((prev) => prev.filter((i) => i.seller !== sellerName));
        setSub("success");
        showToast(L("Заказ отправлен продавцу ✓", "Заказ сатуучуга жөнөтүлдү ✓"));
      });
    }
    return /* @__PURE__ */ jsxDEV("div", {
      children: [
        backBtn(`${L("Заказ продавцу", "Сатуучуга заказ")}: ${sellerName}`),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-3",
          children: [
            directPayNote,
            /* @__PURE__ */ jsxDEV("p", {
              className: "flex flex-wrap gap-1.5",
              children: [
                cityBadgeFor(shop?.city, shop?.shipDays, shop?.shipPrice),
                hoursBadge(shop),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[var(--surface2)] text-[var(--muted)] px-2 py-0.5 rounded-full",
                  children: [
                    /* @__PURE__ */ jsxDEV(RotateCcw, {
                      size: 11
                    }, undefined, false, undefined, this),
                    returnLabel(shop?.returnPolicy)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            items.map((i) => /* @__PURE__ */ jsxDEV("div", {
              children: [
                photoTop(PHOTOS[i.photoId && PHOTOS[i.photoId] ? i.photoId : inferPhotoId(i.title)], i.title),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-bold mt-2 [overflow-wrap:anywhere]",
                  children: [
                    i.title,
                    " ×",
                    i.qty
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "text-sm text-[var(--muted)]",
                  children: [
                    i.brand,
                    " · ",
                    i.article,
                    " · ",
                    /* @__PURE__ */ jsxDEV("b", {
                      className: "text-[var(--primary)]",
                      children: fmt(i.price * i.qty)
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, i.id, true, undefined, this)),
            /* @__PURE__ */ jsxDEV("div", {
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-extrabold mb-2",
                  children: L("Получение", "Алуу жолу")
                }, undefined, false, undefined, this),
                intercity ? /* @__PURE__ */ jsxDEV("div", {
                  className: "space-y-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-sm font-extrabold bg-[#fff1e6] text-[#d9480f] rounded-xl px-3 py-2.5",
                      children: [
                        shop?.city,
                        " → ",
                        myCity,
                        ": ",
                        L("продавец отправит в ваш город", "сатуучу шаарыңызга жөнөтөт"),
                        ", ",
                        shop?.shipDays,
                        ". ",
                        L("Самовывоз недоступен — другой город.", "Өзү алып кетүү жок — башка шаар.")
                      ]
                    }, undefined, true, undefined, this),
                    !shop?.shipOther && /* @__PURE__ */ jsxDEV("p", {
                      className: "text-sm font-extrabold bg-[#fde8e8] text-[var(--red)] rounded-xl px-3 py-2.5",
                      children: L("Продавец не отправляет в другие города — выберите продавца в своём городе", "Сатуучу башка шаарга жөнөтпөйт — өз шаарыңыздан тандаңыз")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("div", {
                      className: "flex flex-wrap gap-2",
                      children: shipMethods.map((m) => /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => setCoShip(m),
                        className: `flex-1 min-w-[30%] py-3 rounded-xl font-extrabold text-sm border-2 ${effShip === m ? "border-[var(--primary)] text-[var(--primary)] bg-[var(--surface2)]" : "border-[var(--line)] text-[var(--muted)]"}`,
                        children: shipMethodLabel(m)
                      }, m, false, undefined, this))
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-sm font-bold",
                      children: [
                        L("Доставка", "Жеткирүү"),
                        ": ",
                        fmt(deliveryPrice),
                        " · ",
                        L("срок", "мөөнөт"),
                        ": ",
                        shop?.shipDays
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("div", {
                  className: "flex gap-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setCoDelivery("pickup"),
                      className: `flex-1 py-3 rounded-xl font-bold border-2 ${coDelivery === "pickup" ? "border-[var(--primary)] text-[var(--primary)] bg-[var(--surface2)]" : "border-[var(--line)]"}`,
                      children: [
                        L("Самовывоз из магазина", "Өзү алып кетүү"),
                        /* @__PURE__ */ jsxDEV("span", {
                          className: "block text-xs font-semibold text-[var(--muted)] [overflow-wrap:anywhere]",
                          children: shop ? `${shop.city}, ${shop.address}` : ""
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setCoDelivery("courier"),
                      className: `flex-1 py-3 rounded-xl font-bold border-2 ${coDelivery === "courier" ? "border-[var(--primary)] text-[var(--primary)] bg-[var(--surface2)]" : "border-[var(--line)]"}`,
                      children: [
                        /* @__PURE__ */ jsxDEV(Truck, {
                          size: 16,
                          className: "inline mr-1"
                        }, undefined, false, undefined, this),
                        L("Доставка", "Жеткирүү"),
                        /* @__PURE__ */ jsxDEV("span", {
                          className: "block text-xs font-semibold text-[var(--muted)]",
                          children: L("доставку организует продавец", "жеткирүүнү сатуучу уюштурат")
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: coName,
              onChange: (e) => setCoName(e.target.value),
              placeholder: L("Ваше имя *", "Атыңыз *"),
              className: `${inp} ${formErr && !coName.trim() ? "!border-[var(--red)] border-2" : ""}`
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: coPhone,
              onChange: (e) => setCoPhone(e.target.value),
              placeholder: "+996 ___ __ __ __ *",
              inputMode: "tel",
              className: `${inp} ${formErr && coPhone.replace(/\D/g, "").length < 9 ? "!border-[var(--red)] border-2" : ""}`
            }, undefined, false, undefined, this),
            effDelivery === "courier" && /* @__PURE__ */ jsxDEV("input", {
              value: coAddress,
              onChange: (e) => setCoAddress(e.target.value),
              placeholder: `${L("Адрес доставки", "Жеткирүү дареги")}: ${myCity}, ${L("улица, дом *", "көчө, үй *")}`,
              className: `${inp} ${formErr && !coAddress.trim() ? "!border-[var(--red)] border-2" : ""}`
            }, undefined, false, undefined, this),
            formErr && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold text-[var(--red)] bg-[#fde8e8] rounded-xl px-3 py-2",
              children: formErr
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-extrabold mb-2",
                  children: L("Оплата напрямую продавцу", "Төлөм түз сатуучуга")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex gap-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setCoPayment("cash"),
                      className: `flex-1 py-3 rounded-xl font-extrabold border-2 text-sm ${coPayment === "cash" ? "border-[var(--primary)] text-[var(--primary)] bg-[var(--surface2)]" : "border-[var(--line)]"}`,
                      children: L("Наличные при получении", "Накталай алып кеткенде")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setCoPayment("MBank"),
                      className: `flex-1 py-3 rounded-xl font-extrabold border-2 text-sm ${coPayment !== "cash" ? "border-[var(--primary)] text-[var(--primary)] bg-[var(--surface2)]" : "border-[var(--line)]"}`,
                      children: L("QR продавца", "Сатуучунун QRы менен")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            coPayment !== "cash" && sellerPayBox(sellerName, total),
            /* @__PURE__ */ jsxDEV("div", {
              className: "text-sm space-y-1 border-t border-[var(--line)] pt-3",
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "flex justify-between",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {
                      children: L("Товары этого продавца", "Ушул сатуучунун товары")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("b", {
                      children: fmt(goodsTotal)
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                intercity && /* @__PURE__ */ jsxDEV("p", {
                  className: "flex justify-between",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {
                      children: [
                        L("Доставка", "Жеткирүү"),
                        " (",
                        shipMethodLabel(effShip),
                        ", ",
                        shop?.city,
                        " → ",
                        myCity,
                        ")"
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("b", {
                      children: fmt(deliveryPrice)
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "flex justify-between text-base",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "font-bold",
                      children: L("Итого продавцу", "Сатуучуга жалпы")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "font-display font-bold text-[var(--primary)]",
                      children: fmt(total)
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: busy === "order",
              onClick: confirm,
              className: "w-full py-4 rounded-xl bg-[var(--green)] text-white font-extrabold text-base inline-flex items-center justify-center gap-2 disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Banknote, {
                  size: 19
                }, undefined, false, undefined, this),
                busy === "order" ? L("Отправляется…", "Жөнөтүлүүдө…") : L("Отправить заказ этому продавцу", "Ушул сатуучудан заказ берүү")
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  const STAGES = ["sent", "accepted", "preparing", "ready", "done"];
  const stageShort = (s, o) => s === "sent" ? L("Отправлен", "Жөнөтүлдү") : s === "accepted" ? L("Принят", "Кабыл алды") : s === "preparing" ? L("Готовится", "Даярдалууда") : s === "ready" ? o.sellerCity && o.buyerCity && o.sellerCity !== o.buyerCity ? `${L("В пути", "Жолдо")} → ${o.buyerCity}` : o.delivery === "courier" ? L("В доставке", "Жеткирүүдө") : L("Готово", "Даяр") : L("Получено", "Алынды");
  function orderCard(o, mode) {
    const st = stageOf(o);
    const sellerName = orderSeller(o);
    const shop = shopByKeyOrName(o.sellerKey, sellerName);
    const accepted = st !== "sent" && st !== "cancelled";
    const idx = STAGES.indexOf(st);
    const first = o.items[0];
    const waText = `Салам! Заказ ${orderNoOf(o)}: ${o.items.map((i) => `${i.title} ×${i.qty}`).join(", ")}. Сумма: ${fmt(o.total)}. ${stageLabel(o)}.`;
    const rd = reviewDraft[o.id] || { rating: 5, text: "" };
    return /* @__PURE__ */ jsxDEV("div", {
      className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
      children: [
        first && photoTop(PHOTOS[first.photoId && PHOTOS[first.photoId] ? first.photoId : inferPhotoId(first.title)], first.title),
        /* @__PURE__ */ jsxDEV("p", {
          className: "flex justify-between gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("b", {
              className: "[overflow-wrap:anywhere]",
              children: [
                orderNoOf(o),
                " · ",
                sellerName
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "font-extrabold text-[var(--primary)] whitespace-nowrap",
              children: fmt(o.total)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm [overflow-wrap:anywhere]",
          children: o.items.map((i) => `${i.title} ×${i.qty}`).join(", ")
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm text-[var(--muted)] [overflow-wrap:anywhere]",
          children: [
            L("Покупатель", "Кардар"),
            ": ",
            o.name,
            " · ",
            o.phone
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-xs text-[var(--muted)] [overflow-wrap:anywhere]",
          children: [
            o.sellerCity && o.buyerCity && o.sellerCity !== o.buyerCity ? `${o.sellerCity} → ${o.buyerCity} · ${shipMethodLabel(o.shipMethod)} · ${L("товар", "товар")} ${fmt(o.goodsTotal ?? o.total - (o.deliveryPrice || 0))} + ${L("доставка", "жеткирүү")} ${fmt(o.deliveryPrice || 0)} · ${o.address || o.buyerCity}` : o.delivery === "courier" ? `${L("Жеткирүү (доставку организует продавец)", "Жеткирүү")}: ${o.buyerCity || shop?.city || ""}, ${o.address || ""}` : `${L("Өзү алып кетүү", "Өзү алып кетүү")}: ${shop?.city || o.sellerCity || ""}, ${o.address || shop?.address || ""}`,
            " · ",
            o.payment === "cash" ? L("Накталай алып кеткенде", "Накталай алып кеткенде") : L("Сатуучунун QRы менен", "Сатуучунун QRы менен"),
            o.paidConfirmed ? ` · ${L("оплата подтверждена продавцом ✓", "төлөм келди ✓")}` : ""
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "flex flex-wrap gap-1.5",
          children: cityBadgeFor(o.sellerCity || shop?.city)
        }, undefined, false, undefined, this),
        st === "cancelled" ? /* @__PURE__ */ jsxDEV("p", {
          className: "w-full py-2.5 rounded-xl bg-[#fde8e8] text-[var(--red)] font-extrabold text-center",
          children: [
            /* @__PURE__ */ jsxDEV(Ban, {
              size: 15,
              className: "inline mr-1"
            }, undefined, false, undefined, this),
            L("Отменено", "Жокко чыгарылган"),
            o.cancelReason ? `: ${o.cancelReason}` : ""
          ]
        }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV(Fragment, {
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold text-[var(--green)]",
              children: stageLabel(o)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex items-start",
              children: STAGES.map((s, i) => /* @__PURE__ */ jsxDEV("div", {
                className: "flex items-start flex-1 last:flex-none min-w-0",
                children: [
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex flex-col items-center min-w-0",
                    children: [
                      /* @__PURE__ */ jsxDEV("span", {
                        className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${i <= idx ? "bg-[var(--green)] text-white" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                        children: i < idx ? /* @__PURE__ */ jsxDEV(Check, {
                          size: 14
                        }, undefined, false, undefined, this) : i + 1
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("span", {
                        className: `text-[9px] leading-tight text-center font-bold mt-1 [overflow-wrap:anywhere] ${i <= idx ? "text-[var(--green)]" : "text-[var(--muted)]"}`,
                        children: stageShort(s, o)
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  i < STAGES.length - 1 && /* @__PURE__ */ jsxDEV("span", {
                    className: `flex-1 h-1 rounded mx-0.5 mt-3 ${i < idx ? "bg-[var(--green)]" : "bg-[var(--line)]"}`
                  }, undefined, false, undefined, this)
                ]
              }, s, true, undefined, this))
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        directPayNote,
        mode === "buyer" && o.payment !== "cash" && st !== "cancelled" && sellerPayBox(sellerName, o.total),
        accepted && mode === "buyer" && shop && /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("a", {
              href: waHref(shop.whatsapp, waText),
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 py-2.5 rounded-xl bg-[#128c4a] text-white font-extrabold text-center inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(MessageCircle, {
                  size: 16
                }, undefined, false, undefined, this),
                "WhatsApp ",
                L("продавцу", "сатуучуга")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("a", {
              href: `tel:${shop.phone}`,
              className: "flex-1 py-2.5 rounded-xl border-2 border-[var(--primary)] text-[var(--primary)] font-extrabold text-center inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(Phone, {
                  size: 16
                }, undefined, false, undefined, this),
                L("Позвонить продавцу", "Сатуучуга чалуу")
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        accepted && mode === "seller" && /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("a", {
              href: waHref(o.phone, waText),
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-1 py-2.5 rounded-xl bg-[#128c4a] text-white font-extrabold text-center inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(MessageCircle, {
                  size: 16
                }, undefined, false, undefined, this),
                "WhatsApp ",
                L("покупателю", "кардарга")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("a", {
              href: `tel:${o.phone}`,
              className: "flex-1 py-2.5 rounded-xl border-2 border-[var(--primary)] text-[var(--primary)] font-extrabold text-center inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(Phone, {
                  size: 16
                }, undefined, false, undefined, this),
                L("Позвонить покупателю", "Кардарга чалуу")
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        mode === "buyer" && st === "sent" && /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => patchOrder(o, { stage: "cancelled", cancelReason: L("Отменил покупатель до принятия", "Кардар кабыл алынганга чейин жокко чыгарды") }, L("Заказ отменён", "Заказ жокко чыгарылды")),
          className: "w-full py-2.5 rounded-xl bg-[#fde8e8] text-[var(--red)] font-extrabold",
          children: L("Отменить заказ (пока продавец не принял)", "Заказды жокко чыгаруу")
        }, undefined, false, undefined, this),
        mode === "buyer" && (st === "ready" || st === "preparing" || st === "accepted") && /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => patchOrder(o, { stage: "done" }, L("Сделка завершена ✓", "Алып алдым ✓")),
          className: "w-full py-3 rounded-xl bg-[var(--green)] text-white font-extrabold",
          children: L("Алып алдым — товар получен", "Алып алдым")
        }, undefined, false, undefined, this),
        mode === "seller" && st !== "cancelled" && st !== "done" && /* @__PURE__ */ jsxDEV("div", {
          className: "space-y-2",
          children: [
            st === "sent" && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => patchOrder(o, { stage: "accepted" }, L("Заказ принят ✓", "Кабыл алуу ✓")),
              className: "w-full py-3 rounded-xl bg-[var(--green)] text-white font-extrabold",
              children: L("Кабыл алуу — принять заказ", "Кабыл алуу")
            }, undefined, false, undefined, this),
            st === "accepted" && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => patchOrder(o, { stage: "preparing" }, stageLabel({ ...o, stage: "preparing" })),
              className: "w-full py-3 rounded-xl bg-[var(--primary)] text-white font-extrabold",
              children: L("Даярдалууда — готовлю", "Даярдалууда")
            }, undefined, false, undefined, this),
            st === "preparing" && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => patchOrder(o, { stage: "ready" }, stageLabel({ ...o, stage: "ready" })),
              className: "w-full py-3 rounded-xl bg-[var(--primary)] text-white font-extrabold",
              children: o.sellerCity && o.buyerCity && o.sellerCity !== o.buyerCity ? `${L("Жолдо — отправил", "Жолдо")} → ${o.buyerCity} (${shipMethodLabel(o.shipMethod)})` : o.delivery === "courier" ? L("Жеткирүүдө — отправил в доставку", "Жеткирүүдө") : L("Даяр — готово к выдаче", "Даяр, алып кетсе болот")
            }, undefined, false, undefined, this),
            !o.paidConfirmed && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => patchOrder(o, { paidConfirmed: true }, L("Оплата получена ✓", "Төлөм келди ✓")),
              className: "w-full py-2.5 rounded-xl bg-[#e9f7ef] text-[#0b6b3a] font-extrabold",
              children: L("Төлөм келди — оплата пришла мне", "Төлөм келди")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: reasonDraft[o.id] || "",
              onChange: (e) => setReasonDraft({ ...reasonDraft, [o.id]: e.target.value }),
              placeholder: L("Причина отказа/отмены", "Баш тартуу себеби"),
              className: inp
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                const reason = (reasonDraft[o.id] || "").trim();
                if (!reason) {
                  showToast(L("Укажите причину", "Себебин жазыңыз"));
                  return;
                }
                patchOrder(o, { stage: "cancelled", cancelReason: reason }, L("Заказ отклонён", "Баш тартылды"));
              },
              className: "w-full py-2.5 rounded-xl bg-[#fde8e8] text-[var(--red)] font-extrabold",
              children: st === "sent" ? L("Баш тартуу — отклонить с причиной", "Баш тартуу") : L("Отменить с причиной", "Себеби менен жокко чыгаруу")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        mode === "buyer" && st === "done" && (o.rating ? /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm font-bold bg-[#fff6dd] rounded-xl px-3 py-2",
          children: [
            L("Ваша оценка", "Сиздин бааңыз"),
            ": ",
            "★".repeat(o.rating),
            "☆".repeat(5 - o.rating),
            o.reviewText ? ` — ${o.reviewText}` : ""
          ]
        }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface2)] rounded-xl p-3 space-y-2",
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold text-sm",
              children: L("Оцените продавца", "Сатуучуга баа бериңиз")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-1",
              children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                "aria-label": `${n}`,
                onClick: () => setReviewDraft({ ...reviewDraft, [o.id]: { ...rd, rating: n } }),
                className: "p-1",
                children: /* @__PURE__ */ jsxDEV(Star, {
                  size: 28,
                  className: n <= rd.rating ? "text-[var(--accent)]" : "text-[var(--line)]",
                  fill: n <= rd.rating ? "var(--accent)" : "none"
                }, undefined, false, undefined, this)
              }, n, false, undefined, this))
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: rd.text,
              onChange: (e) => setReviewDraft({ ...reviewDraft, [o.id]: { ...rd, text: e.target.value } }),
              placeholder: L("Короткий отзыв", "Кыска пикир"),
              className: inp
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => patchOrder(o, { rating: rd.rating, reviewText: rd.text.trim() }, L("Спасибо за оценку ✓", "Баа үчүн рахмат ✓")),
              className: "w-full py-2.5 rounded-xl bg-[var(--accent)] font-extrabold",
              children: L("Отправить оценку", "Бааны жөнөтүү")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)),
        /* @__PURE__ */ jsxDEV("p", {
          className: "flex flex-wrap gap-1.5",
          children: [
            hoursBadge(shop),
            /* @__PURE__ */ jsxDEV("span", {
              className: "inline-flex items-center gap-1 text-[11px] font-extrabold bg-[var(--surface2)] text-[var(--muted)] px-2 py-0.5 rounded-full",
              children: [
                /* @__PURE__ */ jsxDEV(RotateCcw, {
                  size: 11
                }, undefined, false, undefined, this),
                returnLabel(shop?.returnPolicy)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        o.returnStatus && /* @__PURE__ */ jsxDEV("p", {
          className: `text-sm font-extrabold rounded-xl px-3 py-2 ${o.returnStatus === "accepted" ? "bg-[#e2f5ec] text-[var(--green)]" : o.returnStatus === "rejected" ? "bg-[#fde8e8] text-[var(--red)]" : "bg-[#fff6dd]"}`,
          children: [
            L("Возврат", "Кайтаруу"),
            ": ",
            o.returnStatus === "requested" ? L("запрошен, ждёт продавца", "суралды, сатуучуну күтүүдө") : o.returnStatus === "accepted" ? L("принят продавцом ✓", "сатуучу кабыл алды ✓") : L("отклонён продавцом", "сатуучу четке какты"),
            o.returnReason ? ` · ${o.returnReason}` : ""
          ]
        }, undefined, true, undefined, this),
        mode === "buyer" && st === "done" && !o.returnStatus && shop?.returnPolicy !== "none" && (() => {
          const days = shop?.returnPolicy === "3" ? 3 : 7;
          const within = !o.createdAt || Date.now() - Date.parse(o.createdAt) <= days * 86400000;
          return within ? /* @__PURE__ */ jsxDEV("button", {
            type: "button",
            onClick: () => patchOrder(o, { returnStatus: "requested" }, L("Запрос возврата отправлен продавцу", "Кайтаруу суроо жөнөтүлдү")),
            className: "w-full py-2.5 rounded-xl border-2 border-[var(--accent)] font-extrabold inline-flex items-center justify-center gap-2",
            children: [
              /* @__PURE__ */ jsxDEV(RotateCcw, {
                size: 16
              }, undefined, false, undefined, this),
              L("Запросить возврат", "Кайтаруу суроо"),
              " (",
              days,
              " ",
              L("дн.", "күн"),
              ")"
            ]
          }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("p", {
            className: "text-xs font-bold text-[var(--muted)]",
            children: L("Срок возврата истёк", "Кайтаруу мөөнөтү бүттү")
          }, undefined, false, undefined, this);
        })(),
        mode === "seller" && o.returnStatus === "requested" && /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => patchOrder(o, { returnStatus: "accepted" }, L("Возврат принят ✓", "Кайтаруу кабыл алынды ✓")),
              className: "flex-1 py-2.5 rounded-xl bg-[var(--green)] text-white font-extrabold",
              children: L("Принять возврат", "Кайтарууну кабыл алуу")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => patchOrder(o, { returnStatus: "rejected" }, L("Возврат отклонён", "Кайтаруу четке кагылды")),
              className: "flex-1 py-2.5 rounded-xl bg-[#fde8e8] text-[var(--red)] font-extrabold",
              children: L("Отклонить возврат", "Четке кагуу")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        o.complaint && /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm font-bold bg-[#fde8e8] text-[var(--red)] rounded-xl px-3 py-2 [overflow-wrap:anywhere]",
          children: [
            L("Арыз/Жалоба", "Арыз/Жалоба"),
            ": ",
            o.complaint
          ]
        }, undefined, true, undefined, this),
        mode === "buyer" && !o.complaint && /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("input", {
              value: complaintDraft[o.id] || "",
              onChange: (e) => setComplaintDraft({ ...complaintDraft, [o.id]: e.target.value }),
              placeholder: L("Что случилось?", "Эмне болду?"),
              className: `${inp} flex-1 min-w-0`
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                const text = (complaintDraft[o.id] || "").trim();
                if (!text) {
                  showToast(L("Напишите жалобу", "Арызды жазыңыз"));
                  return;
                }
                patchOrder(o, { complaint: text }, L("Жалоба отправлена админу", "Арыз админге жөнөтүлдү"));
              },
              className: "px-3.5 rounded-xl bg-[#fde8e8] text-[var(--red)] font-extrabold text-sm shrink-0",
              children: L("Арыз/Жалоба", "Арыз/Жалоба")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        mode === "admin" && /* @__PURE__ */ jsxDEV("p", {
          className: "text-xs font-bold text-[var(--muted)]",
          children: L("Админ только смотрит: статус меняет продавец", "Админ карайт гана: статусту сатуучу өзгөртөт")
        }, undefined, false, undefined, this)
      ]
    }, o.id, true, undefined, this);
  }
  function ordersList(mode = "buyer", list = orders) {
    if (list.length === 0)
      return /* @__PURE__ */ jsxDEV("p", {
        className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
        children: L("Заказов пока нет", "Азырынча заказ жок")
      }, undefined, false, undefined, this);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: list.map((o) => orderCard(o, mode))
    }, undefined, false, undefined, this);
  }
  function sellerPage() {
    const myShop = shops.find((s) => s.id === myShopId) || shops[shops.length - 1];
    async function register() {
      const wa = (sWhats || sPhone).replace(/\D/g, "");
      if (!sName.trim() || !sAddress.trim() || sPhone.replace(/\D/g, "").length < 9) {
        setFormErr(L("Заполните название, адрес и телефон", "Атын, дарегин жана телефонун толтуруңуз"));
        return;
      }
      if (!/^996\d{9}$/.test(wa)) {
        setFormErr(L("WhatsApp должен быть 996 + 9 цифр, напр. 996700123456", "WhatsApp 996 + 9 цифра болушу керек, мис. 996700123456"));
        return;
      }
      setFormErr("");
      await guard("shop", async () => {
        const val = { name: sName.trim(), address: sAddress.trim(), phone: sPhone.trim(), whatsapp: wa, enabled: true, pro: false, city: sCity, region: sRegion || cityRegion(sCity), shipOther: true, shipMethods: ["taxi", "courier", "post"], shipPrice: 300, shipDays: "1-2 күн" };
        const id = await createRec("shops", val);
        setShops((prev) => [...prev, { id, ...val }]);
        setMyShopId(id);
        showToast(L("Магазин зарегистрирован ✓", "Дүкөн катталды ✓"));
      });
    }
    async function setPro(shop, pro) {
      const upd = { ...shop, pro, proUntil: pro ? new Date(Date.now() + 30 * 86400000).toLocaleDateString("ru-RU") : undefined };
      setShops(shops.map((s) => s.id === shop.id ? upd : s));
      const { id, ...val } = upd;
      await replaceRec("shops", id, val);
      setShowQr(false);
      showToast(pro ? "PRO " + L("активирован", "иштетилди") : L("Тариф: Бесплатный", "Тариф: Бекер"));
    }
    async function addPart() {
      if (!myShop)
        return;
      const price = parseInt(pPrice, 10);
      if (!pName.trim() || !pArt.trim() || !price) {
        setFormErr(L("Укажите название, артикул и цену", "Атын, артикулун жана баасын көрсөтүңүз"));
        return;
      }
      if (pQty.trim() === "" || Number.isNaN(parseInt(pQty, 10)) || parseInt(pQty, 10) < 0) {
        setFormErr(L("Кампада канча бар — обязательно укажите количество штук, напр. 6", "Кампада канча бар — санын милдеттүү жазыңыз, мис. 6"));
        return;
      }
      const stockTotal = parseInt(pQty, 10);
      const prevPart = sellerParts.find((x) => x.id === editPartId);
      if (prevPart && stockTotal < sellerStock(prevPart).reserved + sellerStock(prevPart).sold) {
        setFormErr(L(`Нельзя меньше, чем в броне и продано: ${sellerStock(prevPart).reserved + sellerStock(prevPart).sold} шт`, `Брондо жана сатылганынан аз болбойт: ${sellerStock(prevPart).reserved + sellerStock(prevPart).sold} шт`));
        return;
      }
      setFormErr("");
      await guard("listing", async () => {
        const prev = prevPart;
        const compatCars = Array.from(new Set([`${pFitBrand} ${pFitModel}`, ...pFitExtra]));
        const reservedSold = prev ? sellerStock(prev).reserved + sellerStock(prev).sold : 0;
        let photoUrl = prev?.photoUrl || "";
        if (pPhotoFile) {
          if (!supabase) throw new Error("Supabase жөндөөлөрү жок. Сүрөт жүктөлгөн жок.");
          const safeName = pPhotoFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
          const path = `listings/${myShop.id || myShop.key || "shop"}/${Date.now()}-${safeName}`;
          const { error: uploadError } = await supabase.storage.from("part-images").upload(path, pPhotoFile, { upsert: true, contentType: pPhotoFile.type });
          if (uploadError) throw uploadError;
          photoUrl = supabase.storage.from("part-images").getPublicUrl(path).data.publicUrl;
        }
        const val = { name: pName.trim(), article: pArt.trim(), brand: pBrand.trim() || myShop.name, carLabel: compatCars[0], price, stock: stockTotal - reservedSold > 0, stockTotal, shop: myShop.name, cat: pCat, sub: pSub, photoId: subById(pSub)?.photo || inferPhotoId(pName, pCat), photoUrl, hidden: prev?.hidden || false, compatCars, compatYears: `${pFitFrom}–${pFitTo}`, city: myShop.city || "Ош", region: myShop.region || cityRegion(myShop.city || "Ош") };
        if (editPartId) {
          const beforeAvail = prev ? sellerStock(prev).avail : 0;
          const delta = stockTotal - (prev ? sellerStock(prev).total : 0);
          setSellerParts((ps) => ps.map((x) => x.id === editPartId ? { id: editPartId, ...val } : x));
          await replaceRec("seller_parts", editPartId, val);
          if (delta)
            await addStockMove(editPartId, myShop.name, val.name, delta, delta > 0 ? "келди" : "азайды");
          if (beforeAvail <= 0 && stockTotal - reservedSold > 0)
            await notifyStockSubscribers(editPartId, val.name);
          if (prev && price < prev.price)
            await checkPriceDrop(pSub, price, val.name, editPartId);
          setEditPartId("");
          showToast(L("Объявление обновлено ✓", "Жарнама жаңыртылды ✓"));
        } else {
          const id = await createRec("seller_parts", val);
          setSellerParts((ps) => [...ps, { id, ...val }]);
          if (stockTotal)
            await addStockMove(id, myShop.name, val.name, stockTotal, "келди");
          await checkPriceDrop(pSub, price, val.name, id);
          showToast(L("Деталь добавлена в каталог ✓", "Тетик каталогго кошулду ✓"));
        }
        setPName("");
        setPArt("");
        setPPrice("");
        setPQty("");
        setPAddQty("");
        setPPhotoFile(null);
      });
    }
    async function quickReply(r) {
      if (!myShop)
        return;
      const price = parseInt(qPrice[r.id] || "", 10);
      if (!price) {
        showToast(L("Введите цену", "Баасын киргизиңиз"));
        return;
      }
      const qty = parseInt(qQty[r.id] || "1", 10);
      if (!qty || qty < 1) {
        showToast(L("Кампада канча бар — укажите количество штук", "Кампада канча бар — санын жазыңыз"));
        return;
      }
      const shopCity = myShop.city || "Ош";
      const sameCity = (r.city || myCity) === shopCity;
      const val = { requestId: r.id, shop: myShop.name, price, qty, days: 0, kind: "analog", source: "app", shopCity, deliveryPrice: sameCity ? 0 : myShop.shipPrice ?? 300, deliveryDays: sameCity ? "" : myShop.shipDays || "1-2 күн" };
      const id = await createRec("replies", val);
      setReplies((prev) => [...prev, { id, ...val }]);
      showToast(L("Ответ отправлен покупателю", "Жооп кардарга жөнөтүлдү"));
    }
    const viewShop = allShops.find((s) => s.key === sellerViewKey) || (myShop ? allShops.find((s) => s.key === myShop.id) : allShops[0]);
    function sellerOrdersSection() {
      if (!viewShop)
        return null;
      const mine = orders.filter((o) => orderSeller(o) === viewShop.name || o.sellerKey === viewShop.key);
      const active = mine.filter((o) => !["done", "cancelled"].includes(stageOf(o)));
      const done = mine.filter((o) => stageOf(o) === "done");
      const cancelled = mine.filter((o) => stageOf(o) === "cancelled");
      const now = new Date;
      const monthSum = done.filter((o) => {
        const d = o.createdAt ? new Date(o.createdAt) : null;
        return d && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      }).reduce((a, o) => a + o.total, 0);
      const info = payInfoFor(viewShop.key, viewShop.name);
      return /* @__PURE__ */ jsxDEV("div", {
        className: "space-y-3",
        children: [
          /* @__PURE__ */ jsxDEV("div", {
            className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
            children: [
              /* @__PURE__ */ jsxDEV("label", {
                className: "block text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
                children: L("Мой магазин", "Менин дүкөнүм")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("select", {
                value: viewShop.key,
                onChange: (e) => {
                  setSellerViewKey(e.target.value);
                  const s = allShops.find((x) => x.key === e.target.value);
                  if (s) {
                    const p = payInfoFor(s.key, s.name);
                    setPayBank(p.bank);
                    setPayNumber(p.number);
                    setPayName(p.holder);
                  }
                },
                className: inp,
                "aria-label": L("Магазин", "Дүкөн"),
                children: allShops.map((s) => /* @__PURE__ */ jsxDEV("option", {
                  value: s.key,
                  children: s.name
                }, s.key, false, undefined, this))
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-sm font-extrabold bg-[#e9f7ef] text-[#0b6b3a] rounded-xl px-3 py-2.5",
                children: [
                  "Комиссия 0%, акча толугу менен сизге",
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "block text-xs",
                    children: L("Платформа зарабатывает только на подписке PRO, с продажи комиссии нет.", "Платформа PRO жазылуудан гана табат.")
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-sm",
                children: [
                  L("Рейтинг магазина", "Дүкөндүн рейтинги"),
                  ": ",
                  /* @__PURE__ */ jsxDEV("b", {
                    children: [
                      "★ ",
                      ratingFor(viewShop.name, viewShop.rating) ?? "—"
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => setSub("notifications"),
                className: "w-full py-3 rounded-xl bg-[var(--ink)] text-white font-extrabold inline-flex items-center justify-center gap-2",
                children: [
                  /* @__PURE__ */ jsxDEV(Bell, {
                    size: 17
                  }, undefined, false, undefined, this),
                  L("Уведомления", "Билдирүүлөр"),
                  unreadCount ? ` (${unreadCount})` : "",
                  newBotCount ? ` · ${L("боттон жаңы", "боттон жаңы")}: ${newBotCount}` : ""
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "bg-[#0e1621] rounded-2xl p-3.5 space-y-2",
                children: [
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "font-extrabold text-white flex flex-wrap items-center gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV(Send, {
                        size: 17,
                        className: "text-[#37aee2]"
                      }, undefined, false, undefined, this),
                      "Telegram ботко туташуу",
                      /* @__PURE__ */ jsxDEV("span", {
                        className: `text-[11px] font-black px-2.5 py-1 rounded-full ${viewShop.tgConnected ? "bg-[#e2f5ec] text-[var(--green)]" : "bg-[#fde8e8] text-[var(--red)]"}`,
                        children: viewShop.tgConnected ? "Туташкан ✓" : "Туташкан эмес"
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "text-xs text-white/75",
                    children: L("Только подключённые продавцы получают запросы покупателей через бота и могут сразу открыть запрос и отправить предложение.", "Ботко туташкан сатуучулар гана кардарлардын суроосун бот менен алып, дароо ачып сунуш жөнөтө алат.")
                  }, undefined, false, undefined, this),
                  viewShop.tgConnected && /* @__PURE__ */ jsxDEV("p", {
                    className: "text-xs font-bold text-[#7db3d9] [overflow-wrap:anywhere]",
                    children: [
                      L("Привязанный чат", "Байланган чат"),
                      ": ",
                      viewShop.tgChat || viewShop.telegram || `seller_${viewShop.key}`
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("input", {
                    value: tgUser,
                    onChange: (e) => setTgUser(e.target.value),
                    placeholder: "Telegram username: @username",
                    className: "w-full rounded-xl px-3 py-3 outline-none",
                    "aria-label": "Telegram username"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV("a", {
                        href: `https://t.me/${botUsername}?start=seller_${viewShop.key}`,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "flex-1 py-3 rounded-xl bg-[#229ed9] text-white font-extrabold text-center inline-flex items-center justify-center gap-1.5",
                        children: [
                          /* @__PURE__ */ jsxDEV(Send, {
                            size: 16
                          }, undefined, false, undefined, this),
                          "Ботту ачуу"
                        ]
                      }, undefined, true, undefined, this),
                      !viewShop.tgConnected ? /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => {
                          const u = tgUser.trim();
                          if (u && !/^@?[A-Za-z0-9_]{4,}$/.test(u)) {
                            showToast(L("Telegram username: @ и минимум 4 символа", "Telegram username: @ жана кеминде 4 белги"));
                            return;
                          }
                          saveShopPatch(viewShop, { telegram: u, tgConnected: true, tgChat: u || `seller_${viewShop.key}` });
                        },
                        className: "flex-1 py-3 rounded-xl bg-[var(--green)] text-white font-extrabold",
                        children: "Туташтым"
                      }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => saveShopPatch(viewShop, { tgConnected: false, tgChat: "" }),
                        className: "flex-1 py-3 rounded-xl bg-white/15 text-white font-extrabold",
                        children: L("Отключить бота", "Ботту өчүрүү")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "text-[11px] text-white/60 [overflow-wrap:anywhere]",
                    children: [
                      "https://t.me/",
                      botUsername,
                      "?start=seller_",
                      viewShop.key
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "font-extrabold pt-1",
                children: L("Часы работы, возврат и Telegram", "Иш сааттары, кайтаруу жана Telegram")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                children: [
                  hoursBadge(viewShop),
                  " ",
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "text-xs font-bold text-[var(--muted)]",
                    children: returnLabel(viewShop.returnPolicy)
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex gap-2 items-center",
                children: [
                  /* @__PURE__ */ jsxDEV("input", {
                    type: "time",
                    value: openT,
                    onChange: (e) => setOpenT(e.target.value),
                    className: `${inp} flex-1 min-w-0`,
                    "aria-label": L("Открытие", "Ачылуу")
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "font-bold",
                    children: "—"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("input", {
                    type: "time",
                    value: closeT,
                    onChange: (e) => setCloseT(e.target.value),
                    className: `${inp} flex-1 min-w-0`,
                    "aria-label": L("Закрытие", "Жабылуу")
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-xs font-bold text-[var(--muted)]",
                children: [
                  L("Выходные дни", "Эс алуу күндөрү"),
                  ":"
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex flex-wrap gap-1.5",
                children: DAY_NAMES.map((d, i) => /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => setClosedDaysSel(closedDaysSel.includes(i) ? closedDaysSel.filter((x) => x !== i) : [...closedDaysSel, i]),
                  className: `px-2.5 py-1.5 rounded-full text-xs font-extrabold ${closedDaysSel.includes(i) ? "bg-[var(--red)] text-white" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                  children: d
                }, i, false, undefined, this))
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("select", {
                value: retPolicy,
                onChange: (e) => setRetPolicy(e.target.value),
                className: inp,
                "aria-label": L("Правила возврата", "Кайтаруу эрежеси"),
                children: [
                  /* @__PURE__ */ jsxDEV("option", {
                    value: "7",
                    children: "7 күндө кайтаруу"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("option", {
                    value: "3",
                    children: "3 күндө кайтаруу"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("option", {
                    value: "none",
                    children: "Кайтарылбайт"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("option", {
                    value: "defect",
                    children: L("Только брак", "Брак болсо гана")
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("input", {
                value: tgUser,
                onChange: (e) => setTgUser(e.target.value),
                placeholder: "Telegram username: @username",
                className: inp
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-xs font-bold text-[var(--muted)]",
                children: L("Уведомления внутри приложения работают сейчас. В Telegram они придут после подключения бота.", "Билдирүүлөр азыр тиркеменин ичинде иштейт. Telegramга бот туташкандан кийин келет.")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex gap-2",
                children: [
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    onClick: () => {
                      if (!openT || !closeT || closeT <= openT) {
                        showToast(L("Закрытие должно быть позже открытия", "Жабылуу ачылуудан кийин болушу керек"));
                        return;
                      }
                      if (tgUser.trim() && !/^@?[A-Za-z0-9_]{4,}$/.test(tgUser.trim())) {
                        showToast(L("Telegram username: @ и минимум 4 символа", "Telegram username: @ жана кеминде 4 белги"));
                        return;
                      }
                      saveShopPatch(viewShop, { openTime: openT, closeTime: closeT, closedDays: closedDaysSel, returnPolicy: retPolicy, telegram: tgUser.trim() });
                    },
                    className: "flex-1 py-3 rounded-xl bg-[var(--primary)] text-white font-extrabold",
                    children: L("Сохранить настройки магазина", "Дүкөн жөндөөлөрүн сактоо")
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("a", {
                    href: botUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex-1 py-3 rounded-xl bg-[#229ed9] text-white font-extrabold text-center inline-flex items-center justify-center gap-1.5",
                    children: [
                      /* @__PURE__ */ jsxDEV(Send, {
                        size: 16
                      }, undefined, false, undefined, this),
                      "Ботко туташуу"
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "font-extrabold pt-1",
                children: L("Город магазина и доставка в другие города", "Дүкөндүн шаары жана башка шаарга жөнөтүү")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "flex flex-wrap gap-1.5",
                children: [
                  cityBadgeFor(viewShop.city),
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "text-xs font-bold text-[var(--muted)]",
                    children: [
                      viewShop.region,
                      " ",
                      L("область", "областы"),
                      ", ",
                      viewShop.address
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => setShipOtherSel(!shipOtherSel),
                className: `w-full py-3 rounded-xl font-extrabold border-2 ${shipOtherSel ? "border-[var(--green)] text-[var(--green)] bg-[#e2f5ec]" : "border-[var(--line)] text-[var(--muted)]"}`,
                children: [
                  L("Отправляю в другие города", "Башка шаарга жөнөтөм"),
                  " ",
                  shipOtherSel ? "✓" : ""
                ]
              }, undefined, true, undefined, this),
              shipOtherSel && /* @__PURE__ */ jsxDEV(Fragment, {
                children: [
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex flex-wrap gap-2",
                    children: SHIP_METHODS.map((m) => /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setShipMethodsSel(shipMethodsSel.includes(m.id) ? shipMethodsSel.filter((x) => x !== m.id) : [...shipMethodsSel, m.id]),
                      className: `flex-1 min-w-[30%] py-2.5 rounded-xl font-extrabold text-sm ${shipMethodsSel.includes(m.id) ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                      children: [
                        L(m.ru, m.kg),
                        " ",
                        shipMethodsSel.includes(m.id) ? "✓" : ""
                      ]
                    }, m.id, true, undefined, this))
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV("input", {
                        value: shipPriceSel,
                        onChange: (e) => setShipPriceSel(e.target.value.replace(/\D/g, "")),
                        inputMode: "numeric",
                        placeholder: L("Стоимость доставки, сом", "Жеткирүү баасы, сом"),
                        className: `${inp} flex-1 min-w-0`,
                        "aria-label": L("Стоимость доставки", "Жеткирүү баасы")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("input", {
                        value: shipDaysSel,
                        onChange: (e) => setShipDaysSel(e.target.value),
                        placeholder: "1-2 күн",
                        className: `${inp} flex-1 min-w-0`,
                        "aria-label": L("Срок доставки", "Жеткирүү мөөнөтү")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => {
                  if (shipOtherSel && !shipMethodsSel.length) {
                    showToast(L("Выберите хотя бы один способ доставки", "Жеткирүү жолун тандаңыз"));
                    return;
                  }
                  saveShopPatch(viewShop, { shipOther: shipOtherSel, shipMethods: shipMethodsSel, shipPrice: parseInt(shipPriceSel, 10) || 0, shipDays: shipDaysSel.trim() || "1-2 күн" });
                },
                className: "w-full py-3 rounded-xl bg-[var(--ink)] text-white font-extrabold",
                children: L("Сохранить доставку в другие города", "Башка шаарга жөнөтүүнү сактоо")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "font-extrabold",
                children: L("Мои реквизиты для прямой оплаты (QR/номер)", "Түз төлөм үчүн реквизиттерим")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex gap-2",
                children: [
                  /* @__PURE__ */ jsxDEV("select", {
                    value: payBank,
                    onChange: (e) => setPayBank(e.target.value),
                    className: "border border-[var(--line)] rounded-xl px-2 bg-white font-semibold",
                    "aria-label": L("Банк", "Банк"),
                    children: [
                      /* @__PURE__ */ jsxDEV("option", {
                        children: "MBank"
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("option", {
                        children: "O!Bank"
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("input", {
                    value: payNumber,
                    onChange: (e) => setPayNumber(e.target.value),
                    inputMode: "tel",
                    placeholder: info.number || "+996700123456",
                    className: `${inp} flex-1 min-w-0`
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("input", {
                value: payName,
                onChange: (e) => setPayName(e.target.value),
                placeholder: info.holder || L("Имя получателя", "Алуучунун аты"),
                className: inp
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-[11px] text-[var(--muted)]",
                children: L("Фото QR с телефона загрузить пока нельзя — покупатель увидит банк, номер и сумму и переведёт напрямую вам.", "Телефондон QR сүрөт жүктөө азыр мүмкүн эмес — кардар банкты, номерди жана сумманы көрүп түз сизге которот.")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => {
                  if (payNumber.replace(/\D/g, "").length < 9) {
                    showToast(L("Укажите номер банка (минимум 9 цифр)", "Банк номерин жазыңыз"));
                    return;
                  }
                  saveShopPatch(viewShop, { payBank, payNumber, payName: payName.trim() || viewShop.name });
                },
                className: "w-full py-3 rounded-xl bg-[#128c4a] text-white font-extrabold",
                children: L("Сохранить реквизиты оплаты", "Төлөм реквизиттерин сактоо")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "grid grid-cols-2 gap-2 text-center",
                children: [
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "bg-[var(--surface2)] rounded-xl p-3",
                    children: [
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "font-display font-bold text-[var(--primary)]",
                        children: fmt(done.reduce((a, o) => a + o.total, 0))
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "text-xs font-bold text-[var(--muted)]",
                        children: L("продаж за всё время", "бардык сатуу")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "bg-[var(--surface2)] rounded-xl p-3",
                    children: [
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "font-display font-bold text-[var(--primary)]",
                        children: fmt(monthSum)
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "text-xs font-bold text-[var(--muted)]",
                        children: L("продаж за месяц", "айлык сатуу")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this),
          (() => {
            const botReqs = sortedRequests.filter((r) => (r.tgSentTo || []).includes(viewShop.key));
            const fresh = botReqs.filter((r) => reqStatusFor(r, viewShop) === "sent").length;
            return /* @__PURE__ */ jsxDEV("div", {
              className: "space-y-2",
              children: [
                /* @__PURE__ */ jsxDEV("h3", {
                  className: "font-extrabold flex flex-wrap items-center gap-2",
                  children: [
                    "Боттон келген запростор (",
                    botReqs.length,
                    ")",
                    fresh > 0 && /* @__PURE__ */ jsxDEV("span", {
                      className: "text-[11px] font-black bg-[var(--red)] text-white px-2.5 py-1 rounded-full",
                      children: [
                        L("Жаңы", "Жаңы"),
                        ": ",
                        fresh
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                !viewShop.tgConnected && /* @__PURE__ */ jsxDEV("p", {
                  className: "bg-[#fff6dd] rounded-2xl p-3.5 text-sm font-bold",
                  children: L("Бот не подключён — запросы ботом не приходят. Подключите выше: «Ботту ачуу» → «Туташтым».", "Бот туташа элек — суроолор бот менен келбейт. Жогорудан туташыңыз: «Ботту ачуу» → «Туташтым».")
                }, undefined, false, undefined, this),
                viewShop.tgConnected && botReqs.length === 0 && /* @__PURE__ */ jsxDEV("p", {
                  className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
                  children: L("Запросов из бота пока нет", "Боттон запрос азырынча жок")
                }, undefined, false, undefined, this),
                botReqs.map((r) => {
                  const st = reqStatusFor(r, viewShop);
                  return /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    onClick: () => openSellerReq(r, viewShop.key),
                    className: `w-full text-left bg-[var(--surface)] rounded-2xl p-3 shadow-sm border-2 ${st === "sent" ? "border-[#229ed9]" : "border-transparent"}`,
                    children: /* @__PURE__ */ jsxDEV("span", {
                      className: "flex items-center gap-3",
                      children: [
                        /* @__PURE__ */ jsxDEV("img", {
                          src: PHOTOS[r.photoId && PHOTOS[r.photoId] ? r.photoId : inferPhotoId(r.partName)],
                          alt: r.partName,
                          loading: "lazy",
                          className: "w-20 aspect-[4/3] object-contain bg-white rounded-xl border border-[var(--line)] shrink-0"
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV("span", {
                          className: "flex-1 min-w-0",
                          children: [
                            /* @__PURE__ */ jsxDEV("span", {
                              className: "flex flex-wrap items-center gap-1.5 font-extrabold [overflow-wrap:anywhere]",
                              children: [
                                st === "sent" && /* @__PURE__ */ jsxDEV("span", {
                                  className: "w-2.5 h-2.5 rounded-full bg-[var(--red)] shrink-0"
                                }, undefined, false, undefined, this),
                                r.partName,
                                st === "sent" && /* @__PURE__ */ jsxDEV("span", {
                                  className: "text-[10px] font-black bg-[var(--red)] text-white px-2 py-0.5 rounded-full",
                                  children: "Жаңы"
                                }, undefined, false, undefined, this),
                                urgentActive(r) && /* @__PURE__ */ jsxDEV("span", {
                                  className: "text-[10px] font-black bg-[#f76707] text-white px-2 py-0.5 rounded-full",
                                  children: "\uD83D\uDD25 СРОЧНО"
                                }, undefined, false, undefined, this)
                              ]
                            }, undefined, true, undefined, this),
                            /* @__PURE__ */ jsxDEV("span", {
                              className: "block text-xs text-[var(--muted)] [overflow-wrap:anywhere]",
                              children: [
                                r.carLabel,
                                " · ",
                                r.city || "Ош",
                                " · ",
                                r.created
                              ]
                            }, undefined, true, undefined, this),
                            /* @__PURE__ */ jsxDEV("span", {
                              className: "block text-xs font-bold mt-0.5",
                              children: [
                                reqStatusLabel(st),
                                " · ",
                                L("предложений", "сунуш"),
                                ": ",
                                replies.filter((x) => x.requestId === r.id).length
                              ]
                            }, undefined, true, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV("span", {
                          className: "shrink-0 px-3 py-2.5 rounded-xl bg-[#229ed9] text-white text-sm font-extrabold",
                          children: "Запросту ачуу"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  }, r.id, false, undefined, this);
                })
              ]
            }, undefined, true, undefined, this);
          })(),
          /* @__PURE__ */ jsxDEV("h3", {
            className: "font-extrabold",
            children: [
              L("Кирген заказдар — входящие заказы", "Кирген заказдар"),
              " (",
              active.length,
              ")"
            ]
          }, undefined, true, undefined, this),
          ordersList("seller", active),
          /* @__PURE__ */ jsxDEV("h3", {
            className: "font-extrabold",
            children: [
              L("История: завершённые", "Тарых: аяктагандар"),
              " (",
              done.length,
              ")"
            ]
          }, undefined, true, undefined, this),
          ordersList("seller", done),
          /* @__PURE__ */ jsxDEV("h3", {
            className: "font-extrabold",
            children: [
              L("История: отменённые", "Тарых: жокко чыгарылгандар"),
              " (",
              cancelled.length,
              ")"
            ]
          }, undefined, true, undefined, this),
          ordersList("seller", cancelled)
        ]
      }, undefined, true, undefined, this);
    }
    if (!myShop)
      return /* @__PURE__ */ jsxDEV("div", {
        className: "space-y-3",
        children: [
          backBtn(L("Стать продавцом", "Сатуучу болуу")),
          sellerOrdersSection(),
          /* @__PURE__ */ jsxDEV("div", {
            className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-3",
            children: [
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-sm text-[var(--muted)]",
                children: L("Магазин в Кыргызстане: получайте запросы покупателей и отвечайте ценой в один клик.", "Кыргызстандагы дүкөн: кардарлардын суроолорун алып, бир басуу менен баа жооп бериңиз.")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("input", {
                value: sName,
                onChange: (e) => setSName(e.target.value),
                placeholder: L("Название магазина", "Дүкөндүн аты"),
                className: inp
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex gap-2",
                children: [
                  /* @__PURE__ */ jsxDEV("select", {
                    value: sCity,
                    onChange: (e) => {
                      setSCity(e.target.value);
                      setSRegion(cityRegion(e.target.value));
                    },
                    className: `${inp} flex-1 min-w-0`,
                    "aria-label": L("Город магазина", "Дүкөндүн шаары"),
                    children: CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", {
                      value: c.name,
                      children: c.name
                    }, c.name, false, undefined, this))
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("select", {
                    value: sRegion,
                    onChange: (e) => setSRegion(e.target.value),
                    className: `${inp} flex-1 min-w-0`,
                    "aria-label": L("Область", "Область"),
                    children: [
                      /* @__PURE__ */ jsxDEV("option", {
                        value: "",
                        children: L("Область…", "Область…")
                      }, undefined, false, undefined, this),
                      REGIONS.map((r) => /* @__PURE__ */ jsxDEV("option", {
                        value: r,
                        children: r
                      }, r, false, undefined, this))
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("input", {
                value: sAddress,
                onChange: (e) => setSAddress(e.target.value),
                placeholder: L("Адрес магазина", "Дүкөндүн дареги"),
                className: inp
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("input", {
                value: sPhone,
                onChange: (e) => setSPhone(e.target.value),
                placeholder: L("Телефон", "Телефон"),
                inputMode: "tel",
                className: inp
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("input", {
                value: sWhats,
                onChange: (e) => setSWhats(e.target.value),
                placeholder: "WhatsApp: 996700123456",
                inputMode: "tel",
                className: inp
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-xs text-[var(--muted)]",
                children: L("На этот WhatsApp покупатели будут отправлять запросы", "Бул WhatsAppка кардарлар суроо жөнөтүшөт")
              }, undefined, false, undefined, this),
              formErr && /* @__PURE__ */ jsxDEV("p", {
                className: "text-sm font-bold text-[var(--red)] bg-[#fde8e8] rounded-xl px-3 py-2",
                children: formErr
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                disabled: busy === "shop",
                onClick: register,
                className: "w-full py-3.5 rounded-xl bg-[var(--primary)] text-white font-extrabold disabled:opacity-50",
                children: L("Зарегистрировать магазин", "Дүкөндү каттоо")
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this);
    const myView = allShops.find((s) => s.key === myShop.id) || { key: myShop.id, name: myShop.name, address: myShop.address, phone: myShop.phone, whatsapp: (myShop.whatsapp || myShop.phone || "").replace(/\D/g, ""), pro: myShop.pro, enabled: myShop.enabled !== false, isStatic: false, tgConnected: !!myShop.tgConnected, tgChat: myShop.tgChat || "", openTime: "09:00", closeTime: "18:00", closedDays: [0], returnPolicy: "7", city: myShop.city || "Ош", region: myShop.region || "", shipOther: true, shipMethods: ["taxi", "courier", "post"], shipPrice: 300, shipDays: "1-2 күн" };
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Кабинет продавца", "Сатуучу кабинети")),
        sellerOrdersSection(),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--ink)] text-white rounded-2xl p-4 shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "flex flex-wrap items-center gap-2 font-extrabold text-lg [overflow-wrap:anywhere]",
              children: [
                /* @__PURE__ */ jsxDEV(Store, {
                  size: 20
                }, undefined, false, undefined, this),
                myShop.name,
                myShop.pro && /* @__PURE__ */ jsxDEV("span", {
                  className: "text-[11px] font-extrabold bg-[var(--accent)] text-[var(--ink)] px-2 py-0.5 rounded-full inline-flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ jsxDEV(Crown, {
                      size: 12
                    }, undefined, false, undefined, this),
                    "PRO"
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-white/80 flex items-center gap-1 mt-1 [overflow-wrap:anywhere]",
              children: [
                /* @__PURE__ */ jsxDEV(MapPin, {
                  size: 13,
                  className: "shrink-0"
                }, undefined, false, undefined, this),
                myShop.city || "Ош",
                myShop.region ? `, ${myShop.region}` : "",
                ", ",
                myShop.address,
                " · ",
                myShop.phone
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm mt-2",
              children: [
                L("Тариф", "Тариф"),
                ": ",
                /* @__PURE__ */ jsxDEV("b", {
                  children: myShop.pro ? "PRO — " + L("запросы сразу, выше в выдаче", "суроолор дароо, жогору чыгасыз") : L("Бесплатный — запросы через 1 час", "Бекер — суроолор 1 сааттан кийин")
                }, undefined, false, undefined, this),
                myShop.pro && myShop.proUntil ? /* @__PURE__ */ jsxDEV("span", {
                  className: "block text-white/85",
                  children: [
                    L("PRO действует до", "PRO мөөнөтү"),
                    ": ",
                    myShop.proUntil
                  ]
                }, undefined, true, undefined, this) : null
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setSName(myShop.name);
                setSAddress(myShop.address);
                setSPhone(myShop.phone);
                setSWhats(myShop.whatsapp || "");
                setSCity(myShop.city || "Ош");
                setSRegion(myShop.region || cityRegion(myShop.city || "Ош"));
                setShopEditOpen(!shopEditOpen);
              },
              className: "mt-2 w-full py-2.5 rounded-xl bg-white/15 font-extrabold text-sm inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(Pencil, {
                  size: 15
                }, undefined, false, undefined, this),
                L("Редактировать магазин", "Дүкөндү оңдоо")
              ]
            }, undefined, true, undefined, this),
            shopEditOpen && /* @__PURE__ */ jsxDEV("div", {
              className: "mt-2 space-y-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: sName,
                  onChange: (e) => setSName(e.target.value),
                  placeholder: L("Название магазина *", "Дүкөндүн аты *"),
                  className: "w-full rounded-xl px-3 py-3 text-[var(--ink)] outline-none"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex gap-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("select", {
                      value: sCity,
                      onChange: (e) => {
                        setSCity(e.target.value);
                        setSRegion(cityRegion(e.target.value));
                      },
                      className: "flex-1 min-w-0 rounded-xl px-3 py-3 text-[var(--ink)] outline-none bg-white",
                      "aria-label": L("Город магазина", "Дүкөндүн шаары"),
                      children: CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", {
                        value: c.name,
                        children: c.name
                      }, c.name, false, undefined, this))
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("select", {
                      value: sRegion,
                      onChange: (e) => setSRegion(e.target.value),
                      className: "flex-1 min-w-0 rounded-xl px-3 py-3 text-[var(--ink)] outline-none bg-white",
                      "aria-label": L("Область", "Область"),
                      children: [
                        /* @__PURE__ */ jsxDEV("option", {
                          value: "",
                          children: L("Область…", "Область…")
                        }, undefined, false, undefined, this),
                        REGIONS.map((r) => /* @__PURE__ */ jsxDEV("option", {
                          value: r,
                          children: r
                        }, r, false, undefined, this))
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: sAddress,
                  onChange: (e) => setSAddress(e.target.value),
                  placeholder: L("Адрес магазина *", "Дүкөндүн дареги *"),
                  className: "w-full rounded-xl px-3 py-3 text-[var(--ink)] outline-none"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: sPhone,
                  onChange: (e) => setSPhone(e.target.value),
                  placeholder: L("Телефон *", "Телефон *"),
                  inputMode: "tel",
                  className: "w-full rounded-xl px-3 py-3 text-[var(--ink)] outline-none"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: sWhats,
                  onChange: (e) => setSWhats(e.target.value),
                  placeholder: "WhatsApp: 996700123456",
                  inputMode: "tel",
                  className: "w-full rounded-xl px-3 py-3 text-[var(--ink)] outline-none"
                }, undefined, false, undefined, this),
                formErr && /* @__PURE__ */ jsxDEV("p", {
                  className: "text-sm font-bold text-[#ffb3b3]",
                  children: formErr
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: async () => {
                    const wa = sWhats.replace(/\D/g, "");
                    if (!sName.trim() || !sAddress.trim() || sPhone.replace(/\D/g, "").length < 9) {
                      setFormErr(L("Заполните название, адрес и телефон", "Атын, дарегин жана телефонун толтуруңуз"));
                      return;
                    }
                    if (wa && !/^996\d{9}$/.test(wa)) {
                      setFormErr(L("WhatsApp: 996 + 9 цифр", "WhatsApp: 996 + 9 цифра"));
                      return;
                    }
                    setFormErr("");
                    const upd = { ...myShop, name: sName.trim(), address: sAddress.trim(), phone: sPhone.trim(), whatsapp: wa || myShop.whatsapp, city: sCity, region: sRegion || cityRegion(sCity) };
                    setShops((prev) => prev.map((s) => s.id === myShop.id ? upd : s));
                    const { id, ...val } = upd;
                    await replaceRec("shops", id, val);
                    setShopEditOpen(false);
                    showToast(L("Магазин обновлён ✓", "Дүкөн жаңыртылды ✓"));
                  },
                  className: "w-full py-3 rounded-xl bg-[var(--accent)] text-[var(--ink)] font-extrabold",
                  children: L("Сохранить магазин", "Дүкөндү сактоо")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm mt-3 font-bold inline-flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(MessageCircle, {
                  size: 16
                }, undefined, false, undefined, this),
                "WhatsApp: +",
                myView.whatsapp || "—"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 mt-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: waEdit,
                  onChange: (e) => setWaEdit(e.target.value),
                  placeholder: "996700123456",
                  inputMode: "tel",
                  className: "flex-1 min-w-0 rounded-xl px-3 py-3 text-[var(--ink)] outline-none",
                  "aria-label": "WhatsApp"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => saveShopPatch(myView, { whatsapp: waEdit || myView.whatsapp }),
                  className: "px-4 rounded-xl bg-[#128c4a] text-white font-extrabold shrink-0",
                  children: L("Сохранить", "Сактоо")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => saveShopPatch(myView, { enabled: !myView.enabled }),
              className: `mt-2 w-full py-2.5 rounded-xl font-extrabold text-sm ${myView.enabled ? "bg-[#e2f5ec] text-[var(--green)]" : "bg-[#fde8e8] text-[var(--red)]"}`,
              children: myView.enabled ? L("Запросы в WhatsApp: включены ✓", "WhatsApp суроолор: кошулган ✓") : L("Запросы в WhatsApp: выключены", "WhatsApp суроолор: өчүрүлгөн")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "grid grid-cols-2 gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setPro(myShop, false),
              className: `rounded-2xl p-3 text-left shadow-sm border-2 bg-[var(--surface)] ${!myShop.pro ? "border-[var(--primary)]" : "border-transparent"}`,
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-extrabold",
                  children: L("Бесплатный", "Бекер")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "text-xs text-[var(--muted)]",
                  children: L("запросы через 1 час", "суроолор 1 сааттан кийин")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-display font-bold mt-1",
                  children: "0 сом"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setShowQr(!showQr),
              className: `rounded-2xl p-3 text-left shadow-sm border-2 ${myShop.pro ? "border-[var(--accent)] bg-[#fff9e8]" : "border-transparent bg-[var(--surface)]"}`,
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-extrabold inline-flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ jsxDEV(Crown, {
                      size: 15,
                      className: "text-[#c78f00]"
                    }, undefined, false, undefined, this),
                    "PRO"
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "text-xs text-[var(--muted)]",
                  children: L("сразу + выше в выдаче", "дароо + жогору чыгуу")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("p", {
                  className: "font-display font-bold mt-1",
                  children: [
                    "1 000 сом/",
                    L("мес", "ай")
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        showQr && !myShop.pro && /* @__PURE__ */ jsxDEV("div", {
          className: "space-y-2",
          children: [
            qrPlaceholder(1000, "MBank"),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setPro(myShop, true),
              className: "w-full py-3.5 rounded-xl bg-[var(--green)] text-white font-extrabold",
              children: L("Я оплатил PRO — активировать", "PRO төлөдүм — иштетүү")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold",
              children: L("Добавить деталь", "Тетик кошуу")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: pName,
              onChange: (e) => setPName(e.target.value),
              placeholder: L("Название: напр. Фара левая", "Аты: мис. Сол фара"),
              className: inp
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: pArt,
                  onChange: (e) => setPArt(e.target.value),
                  placeholder: L("Артикул", "Артикул"),
                  className: `${inp} flex-1 min-w-0`
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: pBrand,
                  onChange: (e) => setPBrand(e.target.value),
                  placeholder: L("Бренд", "Бренд"),
                  className: `${inp} flex-1 min-w-0`
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
              children: L("Подходящие машины: марка / модель / годы", "Туура келген машиналар: марка / модель / жылдар")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setFitPickerOpen(!fitPickerOpen),
              "aria-expanded": fitPickerOpen,
              className: "w-full py-3 px-3 rounded-xl bg-[var(--surface2)] font-extrabold inline-flex items-center justify-center gap-1.5 [overflow-wrap:anywhere]",
              children: [
                /* @__PURE__ */ jsxDEV(Car, {
                  size: 17,
                  className: "text-[var(--primary)] shrink-0"
                }, undefined, false, undefined, this),
                pFitBrand,
                " ",
                pFitModel,
                /* @__PURE__ */ jsxDEV(ChevronDown, {
                  size: 16,
                  className: "shrink-0"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            fitPickerOpen && carPicker({
              brand: pFitBrand,
              model: pFitModel,
              brandQ: fitBrandQ,
              setBrandQ: setFitBrandQ,
              modelQ: fitModelQ,
              setModelQ: setFitModelQ,
              onBrand: (b) => {
                setPFitBrand(b);
                setPFitModel(CAR_CATALOG[b][0]);
                setFitModelQ("");
              },
              onModel: (m) => {
                setPFitModel(m);
                setFitPickerOpen(false);
              }
            }),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 items-center",
              children: [
                /* @__PURE__ */ jsxDEV("select", {
                  value: pFitFrom,
                  onChange: (e) => setPFitFrom(e.target.value),
                  className: `${inp} flex-1 min-w-0`,
                  "aria-label": L("Год от", "Жылдан"),
                  children: CAR_YEARS.map((y) => /* @__PURE__ */ jsxDEV("option", {
                    children: y
                  }, y, false, undefined, this))
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "font-bold",
                  children: "—"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("select", {
                  value: pFitTo,
                  onChange: (e) => setPFitTo(e.target.value),
                  className: `${inp} flex-1 min-w-0`,
                  "aria-label": L("Год до", "Жылга чейин"),
                  children: CAR_YEARS.map((y) => /* @__PURE__ */ jsxDEV("option", {
                    children: y
                  }, y, false, undefined, this))
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => {
                    const c = `${pFitBrand} ${pFitModel}`;
                    if (!pFitExtra.includes(c))
                      setPFitExtra([...pFitExtra, c]);
                    showToast(`${L("Добавлено", "Кошулду")}: ${c}`);
                  },
                  className: "px-3 py-3 rounded-xl bg-[var(--surface2)] font-extrabold text-sm shrink-0",
                  children: [
                    "+ ",
                    L("ещё машина", "дагы машина")
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            pFitExtra.length > 0 && /* @__PURE__ */ jsxDEV("p", {
              className: "flex flex-wrap gap-1.5",
              children: pFitExtra.map((c) => /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => setPFitExtra(pFitExtra.filter((x) => x !== c)),
                className: "text-xs font-extrabold bg-[#e2f5ec] text-[var(--green)] px-2.5 py-1 rounded-full",
                children: [
                  c,
                  " ✕"
                ]
              }, c, true, undefined, this))
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 items-center",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: pPrice,
                  onChange: (e) => setPPrice(e.target.value.replace(/\D/g, "")),
                  inputMode: "numeric",
                  placeholder: L("Цена, сом", "Баасы, сом"),
                  className: `${inp} flex-1 min-w-0`
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => setPStock(!pStock),
                  className: `px-3 py-3 rounded-xl font-extrabold text-sm shrink-0 ${pStock ? "bg-[#e2f5ec] text-[var(--green)]" : "bg-[#fde8e8] text-[var(--red)]"}`,
                  children: pStock ? L("бар · в наличии", "бар") : L("жок · нет", "жок")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("label", {
              className: "block text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
              children: L("Категория", "Категория")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: pCat,
              onChange: (e) => {
                setPCat(e.target.value);
                setPSub(subsOfCat(e.target.value)[0]?.id || "");
              },
              className: inp,
              "aria-label": L("Категория", "Категория"),
              children: CATS.map((c) => /* @__PURE__ */ jsxDEV("option", {
                value: c.id,
                children: L(c.ru, c.kg)
              }, c.id, false, undefined, this))
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("label", {
              className: "block text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
              children: L("Подкатегория", "Подкатегория")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: pSub,
              onChange: (e) => setPSub(e.target.value),
              className: inp,
              "aria-label": L("Подкатегория", "Подкатегория"),
              children: subsOfCat(pCat).map((s) => /* @__PURE__ */ jsxDEV("option", {
                value: s.id,
                children: L(s.ru, s.kg)
              }, s.id, false, undefined, this))
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "space-y-2",
              children: [
                /* @__PURE__ */ jsxDEV("label", { className: "block text-sm font-extrabold", children: L("Фото детали с телефона", "Тетиктин сүрөтүн телефондон жүктөө") }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", { type: "file", accept: "image/*", capture: "environment", onChange: (e) => { const f = e.target.files?.[0]; if (f && f.size > 8 * 1024 * 1024) { setFormErr(L("Фото максимум 8 МБ", "Сүрөт 8 МБдан ашпасын")); e.target.value = ""; return; } setPPhotoFile(f || null); }, className: "block w-full text-sm", "aria-label": L("Фото детали", "Тетиктин сүрөтү") }, undefined, false, undefined, this),
                pPhotoFile && /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-[var(--green)] font-bold", children: pPhotoFile.name }, undefined, false, undefined, this),
                photoTop(PHOTOS[subById(pSub)?.photo || "engine"], pName.trim() || subName(pSub))
              ]
            }, undefined, true, undefined, this),
            formErr && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold text-[var(--red)] bg-[#fde8e8] rounded-xl px-3 py-2",
              children: formErr
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: busy === "listing",
              onClick: addPart,
              className: "w-full py-3.5 rounded-xl bg-[var(--primary)] text-white font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50",
              children: [
                /* @__PURE__ */ jsxDEV(Plus, {
                  size: 18
                }, undefined, false, undefined, this),
                editPartId ? L("Сохранить объявление", "Жарнаманы сактоо") : L("Добавить в каталог", "Каталогго кошуу")
              ]
            }, undefined, true, undefined, this),
            editPartId && /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setEditPartId("");
                setPName("");
                setPArt("");
                setPPrice("");
              },
              className: "w-full py-2.5 rounded-xl bg-[var(--surface2)] font-bold",
              children: L("Отменить редактирование", "Оңдоону жокко чыгаруу")
            }, undefined, false, undefined, this),
            sellerParts.filter((sp) => sp.shop === myShop.name).map((sp) => /* @__PURE__ */ jsxDEV("div", {
              className: "bg-[var(--surface2)] rounded-xl p-2.5",
              children: [
                photoTop(PHOTOS[sp.photoId && PHOTOS[sp.photoId] ? sp.photoId : inferPhotoId(sp.name, sp.cat)], sp.name),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex items-center gap-2 mt-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "flex-1 min-w-0 text-sm font-semibold [overflow-wrap:anywhere]",
                      children: [
                        sp.name,
                        " · ",
                        sp.article,
                        " · ",
                        sp.carLabel,
                        sp.hidden ? ` · ${L("скрыто", "жашырылган")}` : ""
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("b", {
                      className: "whitespace-nowrap",
                      children: fmt(sp.price)
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex gap-2 mt-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => {
                        setEditPartId(sp.id);
                        setPName(sp.name);
                        setPArt(sp.article);
                        setPBrand(sp.brand);
                        setPCar(sp.carLabel);
                        setPPrice(String(sp.price));
                        setPStock(sp.stock);
                        if (sp.cat)
                          setPCat(sp.cat);
                        if (sp.sub)
                          setPSub(sp.sub);
                        const compat = sp.compatCars?.length ? sp.compatCars : [sp.carLabel];
                        const first = compat[0] || "";
                        const brand = Object.keys(CAR_CATALOG).find((b) => first === b || first.startsWith(b + " "));
                        if (brand) {
                          setPFitBrand(brand);
                          const model = first.slice(brand.length).trim();
                          if (CAR_CATALOG[brand].includes(model))
                            setPFitModel(model);
                        }
                        setPFitExtra(compat.slice(1));
                        const ym = (sp.compatYears || "").match(/(\d{4})\D+(\d{4})/);
                        if (ym) {
                          setPFitFrom(ym[1]);
                          setPFitTo(ym[2]);
                        }
                        window.scrollTo({ top: 0 });
                      },
                      className: "flex-1 py-2 rounded-lg bg-white font-extrabold text-sm inline-flex items-center justify-center gap-1",
                      children: [
                        /* @__PURE__ */ jsxDEV(Pencil, {
                          size: 14
                        }, undefined, false, undefined, this),
                        L("Изменить", "Оңдоо")
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: async () => {
                        const upd = { ...sp, hidden: !sp.hidden };
                        setSellerParts((prev) => prev.map((x) => x.id === sp.id ? upd : x));
                        const { id, ...val } = upd;
                        await replaceRec("seller_parts", id, val);
                        showToast(upd.hidden ? L("Объявление скрыто", "Жарнама жашырылды") : L("Объявление показано в каталоге", "Жарнама каталогдо көрсөтүлдү"));
                      },
                      className: "flex-1 py-2 rounded-lg bg-white font-extrabold text-sm inline-flex items-center justify-center gap-1",
                      children: [
                        sp.hidden ? /* @__PURE__ */ jsxDEV(Eye, {
                          size: 14
                        }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV(EyeOff, {
                          size: 14
                        }, undefined, false, undefined, this),
                        sp.hidden ? L("Показать", "Көрсөтүү") : L("Скрыть", "Жашыруу")
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      "aria-label": L("Удалить", "Өчүрүү"),
                      onClick: async () => {
                        setSellerParts(sellerParts.filter((x) => x.id !== sp.id));
                        await deleteRec("seller_parts", sp.id);
                        showToast(L("Объявление удалено", "Жарнама өчүрүлдү"));
                      },
                      className: "px-3 rounded-lg bg-[#fde8e8] text-[var(--red)]",
                      children: /* @__PURE__ */ jsxDEV(Trash2, {
                        size: 16
                      }, undefined, false, undefined, this)
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, sp.id, true, undefined, this))
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Входящие запросы", "Келген суроолор"),
            " (",
            sortedRequests.filter((r) => geoMatchCity(r.city || "Ош")).length,
            ")",
            !myShop.pro && /* @__PURE__ */ jsxDEV("span", {
              className: "text-xs font-bold text-[var(--muted)]",
              children: [
                " · ",
                L("на бесплатном тарифе — с задержкой 1 час", "бекер тарифте — 1 саат кечигүү менен")
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        geoBar(),
        sortedRequests.filter((r) => geoMatchCity(r.city || "Ош")).length === 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
          children: L("Запросов пока нет", "Азырынча суроо жок")
        }, undefined, false, undefined, this),
        sortedRequests.filter((r) => geoMatchCity(r.city || "Ош")).map((r) => /* @__PURE__ */ jsxDEV("div", {
          className: `bg-[var(--surface)] rounded-2xl p-3 shadow-sm ${urgentActive(r) ? "border-2 border-[#f76707]" : ""}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "mb-2",
              children: photoTop(PHOTOS[r.photoId && PHOTOS[r.photoId] ? r.photoId : inferPhotoId(r.partName)], r.partName)
            }, undefined, false, undefined, this),
            urgentActive(r) && /* @__PURE__ */ jsxDEV("p", {
              className: "mb-1",
              children: /* @__PURE__ */ jsxDEV("span", {
                className: "inline-flex items-center gap-1 text-xs font-black bg-[#f76707] text-white px-2.5 py-1 rounded-full",
                children: [
                  /* @__PURE__ */ jsxDEV(Flame, {
                    size: 13
                  }, undefined, false, undefined, this),
                  "СРОЧНО · ",
                  urgentLeft(r)
                ]
              }, undefined, true, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-bold [overflow-wrap:anywhere]",
              children: r.partName
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] [overflow-wrap:anywhere]",
              children: [
                r.carLabel,
                r.comment ? " · " + r.comment : ""
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "mt-1",
              children: cityBadgeFor(r.city || "Ош", myShop.shipDays, (r.city || "Ош") === (myShop.city || "Ош") ? 0 : myShop.shipPrice ?? 300)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 mt-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: qPrice[r.id] || "",
                  onChange: (e) => setQPrice({ ...qPrice, [r.id]: e.target.value.replace(/\D/g, "") }),
                  inputMode: "numeric",
                  placeholder: L("Ваша цена, сом", "Сиздин бааңыз, сом"),
                  className: `${inp} flex-1 min-w-0`
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => quickReply(r),
                  className: "px-4 rounded-xl bg-[var(--green)] text-white font-extrabold shrink-0",
                  children: L("Ответить", "Жооп берүү")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, r.id, true, undefined, this))
      ]
    }, undefined, true, undefined, this);
  }
  function notificationsPage() {
    async function markRead(n) {
      if (n.read)
        return;
      setNotifications((prev) => prev.map((x) => x.id === n.id ? { ...x, read: true } : x));
      const { id, ...val } = { ...n, read: true };
      await replaceRec("notifications", id, val);
    }
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Уведомления", "Билдирүүлөр")),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          disabled: !unreadCount,
          onClick: async () => {
            for (const n of notifications.filter((x) => !x.read))
              await markRead(n);
            showToast(L("Все прочитаны ✓", "Баары окулду ✓"));
          },
          className: "w-full py-3 rounded-xl bg-[var(--primary)] text-white font-extrabold disabled:opacity-40",
          children: [
            L("Все прочитать", "Баарын окуу"),
            " (",
            unreadCount,
            ")"
          ]
        }, undefined, true, undefined, this),
        notifications.length === 0 && /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-5 text-center shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV(Bell, {
              size: 36,
              className: "mx-auto text-[var(--muted)]"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-bold mt-2",
              children: L("Уведомлений пока нет", "Билдирүү азырынча жок")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => go("catalog"),
              className: "mt-3 px-5 py-3 rounded-xl bg-[var(--accent)] font-extrabold",
              children: L("В каталог", "Каталогго")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        notifications.map((n) => n.channel === "telegram-bot" ? /* @__PURE__ */ jsxDEV("div", {
          className: `rounded-2xl p-3 shadow-sm border-2 bg-[#0e1621] ${n.read ? "border-transparent opacity-80" : "border-[#229ed9]"}`,
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-[#7db3d9] text-xs font-extrabold flex flex-wrap items-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Send, {
                  size: 13
                }, undefined, false, undefined, this),
                "@",
                botUsername,
                " · Telegram бот",
                n.shop ? ` · ${n.shop}` : "",
                !n.read && /* @__PURE__ */ jsxDEV("span", {
                  className: "text-[10px] bg-[var(--red)] text-white px-2 py-0.5 rounded-full",
                  children: "Жаңы"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "bg-[#182533] text-white rounded-2xl rounded-tl-md p-3.5 mt-2",
              children: [
                /* @__PURE__ */ jsxDEV("p", {
                  className: "whitespace-pre-wrap text-sm [overflow-wrap:anywhere]",
                  children: n.body
                }, undefined, false, undefined, this),
                n.createdAt && /* @__PURE__ */ jsxDEV("p", {
                  className: "text-[11px] text-white/50 mt-1.5",
                  children: new Date(n.createdAt).toLocaleString("ru-RU")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: async () => {
                await markRead(n);
                const r = requests.find((x) => x.id === n.refId);
                if (r)
                  openSellerReq(r, n.shopKey || undefined);
                else
                  showToast(L("Запрос не найден", "Запрос табылбады"));
              },
              className: "mt-2 w-full py-3 rounded-xl bg-[#229ed9] text-white font-extrabold",
              children: "Запросту ачуу"
            }, undefined, false, undefined, this)
          ]
        }, n.id, true, undefined, this) : /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: async () => {
            await markRead(n);
            if (n.kind === "request" && n.refId) {
              setSelReqId(n.refId);
              setSub("reqDetail");
            } else if (n.kind === "order")
              setSub(n.audience === "seller" ? "seller" : "orders");
            else if (n.kind === "price")
              go("profile");
            window.scrollTo({ top: 0 });
          },
          className: `w-full text-left rounded-2xl p-4 shadow-sm border-2 ${n.read ? "bg-[var(--surface)] border-transparent opacity-75" : "bg-[#fff9e8] border-[var(--accent)]"}`,
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold flex flex-wrap gap-2 [overflow-wrap:anywhere]",
              children: [
                n.title,
                !n.read && /* @__PURE__ */ jsxDEV("span", {
                  className: "text-[10px] bg-[var(--red)] text-white px-2 py-0.5 rounded-full",
                  children: L("новое", "жаңы")
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "text-[10px] bg-[var(--surface2)] px-2 py-0.5 rounded-full",
                  children: [
                    n.audience === "seller" ? L("продавцу", "сатуучуга") : n.audience === "admin" ? L("админу", "админге") : L("покупателю", "кардарга"),
                    n.shop ? ` · ${n.shop}` : ""
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] mt-1 [overflow-wrap:anywhere]",
              children: n.body
            }, undefined, false, undefined, this),
            n.createdAt && /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs text-[var(--muted)] mt-1",
              children: new Date(n.createdAt).toLocaleString("ru-RU")
            }, undefined, false, undefined, this)
          ]
        }, n.id, true, undefined, this))
      ]
    }, undefined, true, undefined, this);
  }
  function urgentPayPage() {
    const r = requests.find((x) => x.id === urgentPayId);
    if (!r)
      return /* @__PURE__ */ jsxDEV("div", {
        children: [
          backBtn(L("Срочный запрос", "Срочно суроо")),
          /* @__PURE__ */ jsxDEV("p", {
            className: "bg-[var(--surface)] rounded-2xl p-4 text-center text-[var(--muted)] shadow-sm",
            children: L("Запрос не найден", "Суроо табылбады")
          }, undefined, false, undefined, this)
        ]
      }, undefined, true, undefined, this);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Срочный запрос — 50 сом", "Срочно суроо — 50 сом")),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-3",
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Flame, {
                  className: "text-[#f76707]"
                }, undefined, false, undefined, this),
                r.partName
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] [overflow-wrap:anywhere]",
              children: [
                r.carLabel,
                " · ",
                r.city || myCity
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold bg-[#fff1e6] rounded-xl px-3 py-2.5",
              children: L("Оплатите 50 сом по QR админа. После «Төлөдүм» запрос 24 часа будет первым с бейджем СРОЧНО. Без оплаты срочность не включается.", "Админдин QRы менен 50 сом төлөңүз. «Төлөдүм» баскандан кийин суроо 24 саат СРОЧНО бейджи менен биринчи болот. Төлөмсүз күйбөйт.")
            }, undefined, false, undefined, this),
            qrPlaceholder(50, "MBank · админ"),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: busy === "urgent",
              onClick: () => guard("urgent", async () => {
                const upd = { ...r, urgentPending: false, urgentPaid: true, urgentUntil: new Date(Date.now() + 24 * 3600000).toISOString() };
                setRequests((prev) => prev.map((x) => x.id === r.id ? upd : x));
                const { id, ...val } = upd;
                await replaceRec("requests", id, val);
                await notify("admin", L("Доход: срочный запрос 50 сом", "Киреше: срочно суроо 50 сом"), `${r.partName} · ${r.carLabel}`, "request", r.id);
                setSendReqId(r.id);
                setSub("reqSent");
                showToast(L("СРОЧНО активировано на 24 часа \uD83D\uDD25", "СРОЧНО 24 саатка күйдү \uD83D\uDD25"));
              }),
              className: "w-full py-4 rounded-xl bg-[#f76707] text-white font-extrabold disabled:opacity-50",
              children: L("Төлөдүм — активировать СРОЧНО", "Төлөдүм")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setSendReqId(r.id);
                setSub("reqSent");
              },
              className: "w-full py-3 rounded-xl bg-[var(--surface2)] font-bold",
              children: L("Без срочности — к статусам отправки ботом", "Срочносуз — бот жөнөтүү статустарына")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function mastersPage() {
    const list = masters.filter((m) => !m.hidden && geoMatchCity(m.city || "Ош") && (masterFilter === "all" || m.spec === masterFilter) && (!masterQuery.trim() || (m.name + " " + (m.city || "") + " " + m.district + " " + specName(m.spec)).toLowerCase().includes(masterQuery.trim().toLowerCase()))).sort((a, b) => Number((b.city || "Ош") === myCity) - Number((a.city || "Ош") === myCity) || Number(!!b.pro) - Number(!!a.pro) || (masterRating(b) || 0) - (masterRating(a) || 0));
    async function publish() {
      const wa = mWhats.replace(/\D/g, "");
      if (!mName.trim() || !mExp.trim() || !parseInt(mPrice, 10)) {
        setFormErr(L("Укажите имя, опыт и цену от", "Атын, тажрыйбасын жана баасын жазыңыз"));
        return;
      }
      if (!/^996\d{9}$/.test(wa)) {
        setFormErr(L("WhatsApp: 996 + 9 цифр", "WhatsApp: 996 + 9 цифра"));
        return;
      }
      setFormErr("");
      await guard("master", async () => {
        const val = { name: mName.trim(), spec: mSpec, district: mDistrict, priceFrom: parseInt(mPrice, 10), whatsapp: wa, experience: mExp.trim(), pro: false, hidden: false, reviews: [], city: mCity, region: cityRegion(mCity) };
        const id = await createRec("masters", val);
        setMasters((prev) => [...prev, { id, ...val }]);
        setMName("");
        setMPrice("");
        setMWhats("");
        setMExp("");
        setMasterFormOpen(false);
        showToast(L("Услуга мастера опубликована ✓", "Устанын кызматы жарыяланды ✓"));
      });
    }
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Усталар / Мастера", "Усталар")),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("label", {
              className: "flex-1 min-w-0 flex items-center gap-2 bg-[var(--surface)] rounded-xl px-3 shadow-sm",
              children: [
                /* @__PURE__ */ jsxDEV(Search, {
                  size: 17,
                  className: "text-[var(--muted)] shrink-0"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: masterQuery,
                  onChange: (e) => setMasterQuery(e.target.value),
                  placeholder: L("Поиск мастера или района…", "Уста же район издөө…"),
                  className: "flex-1 min-w-0 py-3 outline-none bg-transparent"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setMasterFormOpen(!masterFormOpen),
              className: "px-4 rounded-xl bg-[var(--accent)] font-extrabold shrink-0",
              children: L("Я мастер", "Мен устамын")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        geoBar(),
        /* @__PURE__ */ jsxDEV("div", {
          className: "flex flex-wrap gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setMasterFilter("all"),
              className: `px-3 py-1.5 rounded-full text-xs font-extrabold ${masterFilter === "all" ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] text-[var(--muted)]"}`,
              children: L("Все", "Баары")
            }, undefined, false, undefined, this),
            MASTER_SPECS.map((s) => /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setMasterFilter(s.id),
              className: `px-3 py-1.5 rounded-full text-xs font-extrabold ${masterFilter === s.id ? "bg-[var(--primary)] text-white" : "bg-[var(--surface)] text-[var(--muted)]"}`,
              children: L(s.ru, s.kg)
            }, s.id, false, undefined, this))
          ]
        }, undefined, true, undefined, this),
        masterFormOpen && /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold",
              children: L("Опубликовать услугу", "Кызматты жарыялоо")
            }, undefined, false, undefined, this),
            photoTop(PHOTOS[MASTER_SPECS.find((s) => s.id === mSpec)?.photo || "engine"], mName.trim() || specName(mSpec)),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-[11px] font-extrabold text-[var(--muted)]",
              children: "3D сүрөт, үлгү"
            }, undefined, false, undefined, this),
            noUploadNote,
            /* @__PURE__ */ jsxDEV("input", {
              value: mName,
              onChange: (e) => setMName(e.target.value),
              placeholder: L("Имя мастера *", "Устанын аты *"),
              className: inp
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: mSpec,
              onChange: (e) => setMSpec(e.target.value),
              className: inp,
              "aria-label": L("Специализация", "Адистик"),
              children: MASTER_SPECS.map((s) => /* @__PURE__ */ jsxDEV("option", {
                value: s.id,
                children: L(s.ru, s.kg)
              }, s.id, false, undefined, this))
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("select", {
                  value: mCity,
                  onChange: (e) => setMCity(e.target.value),
                  className: `${inp} flex-1 min-w-0`,
                  "aria-label": L("Город мастера", "Устанын шаары"),
                  children: CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", {
                    value: c.name,
                    children: c.name
                  }, c.name, false, undefined, this))
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("select", {
                  value: mDistrict,
                  onChange: (e) => setMDistrict(e.target.value),
                  className: `${inp} flex-1 min-w-0`,
                  "aria-label": L("Район / адрес", "Район / дарек"),
                  children: OSH_DISTRICTS.map((d) => /* @__PURE__ */ jsxDEV("option", {
                    children: d
                  }, d, false, undefined, this))
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: mPrice,
                  onChange: (e) => setMPrice(e.target.value.replace(/\D/g, "")),
                  inputMode: "numeric",
                  placeholder: L("Цена от, сом *", "Баасы, сомдон *"),
                  className: `${inp} flex-1 min-w-0`
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: mExp,
                  onChange: (e) => setMExp(e.target.value),
                  placeholder: L("Опыт: напр. 8 жыл *", "Тажрыйба: мис. 8 жыл *"),
                  className: `${inp} flex-1 min-w-0`
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              value: mWhats,
              onChange: (e) => setMWhats(e.target.value),
              inputMode: "tel",
              placeholder: "WhatsApp: 996700123456 *",
              className: inp
            }, undefined, false, undefined, this),
            formErr && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm font-bold text-[var(--red)] bg-[#fde8e8] rounded-xl px-3 py-2",
              children: formErr
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: busy === "master",
              onClick: publish,
              className: "w-full py-3.5 rounded-xl bg-[var(--primary)] text-white font-extrabold disabled:opacity-50",
              children: L("Опубликовать услугу", "Кызматты жарыялоо")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        list.length === 0 && /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-5 text-center shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV(Hammer, {
              size: 36,
              className: "mx-auto text-[var(--muted)]"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-bold mt-2",
              children: L("Мастеров пока нет", "Усталар азырынча жок")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setMasterFormOpen(true),
              className: "mt-3 px-5 py-3 rounded-xl bg-[var(--accent)] font-extrabold",
              children: L("Стать первым мастером", "Биринчи уста болуу")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        list.map((m) => /* @__PURE__ */ jsxDEV("div", {
          className: `bg-[var(--surface)] rounded-2xl p-4 shadow-sm ${m.pro ? "border-2 border-[var(--accent)]" : ""}`,
          children: [
            photoTop(PHOTOS[MASTER_SPECS.find((s) => s.id === m.spec)?.photo || "engine"], `${m.name} — ${specName(m.spec)}`),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold mt-3 flex flex-wrap items-center gap-1.5 [overflow-wrap:anywhere]",
              children: [
                m.name,
                m.pro && /* @__PURE__ */ jsxDEV("span", {
                  className: "text-[10px] font-extrabold bg-[var(--ink)] text-[var(--accent)] px-1.5 py-0.5 rounded inline-flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ jsxDEV(Crown, {
                      size: 11
                    }, undefined, false, undefined, this),
                    "PRO"
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "inline-flex items-center gap-0.5 text-sm",
                  children: [
                    /* @__PURE__ */ jsxDEV(Star, {
                      size: 14,
                      className: "text-[var(--accent)]",
                      fill: "var(--accent)"
                    }, undefined, false, undefined, this),
                    masterRating(m) ?? L("нет оценок", "баа жок"),
                    m.reviews?.length ? ` (${m.reviews.length})` : ""
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)] [overflow-wrap:anywhere]",
              children: [
                specName(m.spec),
                " · ",
                m.city || "Ош",
                m.region ? `, ${m.region}` : "",
                ", ",
                m.district,
                " · ",
                L("опыт", "тажрыйба"),
                ": ",
                m.experience
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "mt-1",
              children: cityBadgeFor(m.city || "Ош")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-extrabold text-[var(--primary)] mt-1",
              children: [
                L("от", "баштап"),
                " ",
                fmt(m.priceFrom)
              ]
            }, undefined, true, undefined, this),
            (m.reviews || []).slice(-2).map((r, i) => /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs bg-[var(--surface2)] rounded-lg px-2.5 py-1.5 mt-1.5 [overflow-wrap:anywhere]",
              children: [
                "★",
                r.rating,
                " ",
                r.text
              ]
            }, i, true, undefined, this)),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 mt-3",
              children: [
                /* @__PURE__ */ jsxDEV("a", {
                  href: waHref(m.whatsapp, `Салам! Tetik.Carтан: ${specName(m.spec)} боюнча уста керек. Шаарым: ${myCity}.`),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex-1 py-2.5 rounded-xl bg-[#128c4a] text-white font-extrabold text-center inline-flex items-center justify-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxDEV(MessageCircle, {
                      size: 16
                    }, undefined, false, undefined, this),
                    "WhatsApp"
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("a", {
                  href: `tel:+${m.whatsapp}`,
                  className: "flex-1 py-2.5 rounded-xl border-2 border-[var(--primary)] text-[var(--primary)] font-extrabold text-center inline-flex items-center justify-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxDEV(Phone, {
                      size: 16
                    }, undefined, false, undefined, this),
                    L("Чалуу", "Чалуу")
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            reviewMasterId === m.id ? /* @__PURE__ */ jsxDEV("div", {
              className: "mt-2 bg-[var(--surface2)] rounded-xl p-3 space-y-2",
              children: [
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex gap-1",
                  children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    "aria-label": `${n}`,
                    onClick: () => setMRating(n),
                    className: "p-1",
                    children: /* @__PURE__ */ jsxDEV(Star, {
                      size: 26,
                      className: n <= mRating ? "text-[var(--accent)]" : "text-[var(--line)]",
                      fill: n <= mRating ? "var(--accent)" : "none"
                    }, undefined, false, undefined, this)
                  }, n, false, undefined, this))
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("input", {
                  value: mReviewText,
                  onChange: (e) => setMReviewText(e.target.value),
                  placeholder: L("Отзыв после обращения", "Кайрылгандан кийин пикир"),
                  className: inp
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex gap-2",
                  children: [
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: async () => {
                        const upd = { ...m, reviews: [...m.reviews || [], { rating: mRating, text: mReviewText.trim(), created: new Date().toLocaleDateString("ru-RU") }] };
                        setMasters((prev) => prev.map((x) => x.id === m.id ? upd : x));
                        const { id, ...val } = upd;
                        await replaceRec("masters", id, val);
                        setReviewMasterId("");
                        setMReviewText("");
                        showToast(L("Спасибо за оценку ✓", "Баа үчүн рахмат ✓"));
                      },
                      className: "flex-1 py-2.5 rounded-xl bg-[var(--accent)] font-extrabold",
                      children: L("Отправить оценку", "Бааны жөнөтүү")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setReviewMasterId(""),
                      className: "px-4 rounded-xl bg-white font-bold",
                      children: L("Отмена", "Жокко чыгаруу")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setReviewMasterId(m.id),
              className: "mt-2 w-full py-2.5 rounded-xl bg-[var(--surface2)] font-extrabold text-[var(--primary)]",
              children: L("Оценить после обращения", "Кайрылгандан кийин баалоо")
            }, undefined, false, undefined, this),
            !m.pro && (proMasterId === m.id ? /* @__PURE__ */ jsxDEV("div", {
              className: "mt-2 space-y-2",
              children: [
                qrPlaceholder(1000, "MBank"),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: async () => {
                    const upd = { ...m, pro: true, proUntil: new Date(Date.now() + 30 * 86400000).toLocaleDateString("ru-RU") };
                    setMasters((prev) => prev.map((x) => x.id === m.id ? upd : x));
                    const { id, ...val } = upd;
                    await replaceRec("masters", id, val);
                    setProMasterId("");
                    showToast("PRO " + L("активирован", "иштетилди"));
                  },
                  className: "w-full py-3 rounded-xl bg-[var(--green)] text-white font-extrabold",
                  children: L("Я оплатил PRO — активировать", "PRO төлөдүм — иштетүү")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => setProMasterId(m.id),
              className: "mt-2 w-full py-2.5 rounded-xl bg-[var(--ink)] text-[var(--accent)] font-extrabold inline-flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxDEV(Crown, {
                  size: 15
                }, undefined, false, undefined, this),
                "PRO — 1 000 сом/",
                L("мес, выше в списке", "ай, тизмеде жогору")
              ]
            }, undefined, true, undefined, this)),
            m.pro && m.proUntil && /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-bold text-[var(--muted)] mt-2",
              children: [
                "PRO ",
                L("до", "мөөнөтү"),
                ": ",
                m.proUntil
              ]
            }, undefined, true, undefined, this)
          ]
        }, m.id, true, undefined, this))
      ]
    }, undefined, true, undefined, this);
  }
  function adminPage() {
    const stat = (n, label) => /* @__PURE__ */ jsxDEV("div", {
      className: "bg-[var(--surface)] rounded-2xl p-3 text-center shadow-sm",
      children: [
        /* @__PURE__ */ jsxDEV("p", {
          className: "font-display font-black text-2xl text-[var(--primary)]",
          children: n
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV("p", {
          className: "text-xs font-bold text-[var(--muted)]",
          children: label
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
    const totalRecords = cars.length + cart.length + orders.length + requests.length + replies.length + shops.length + sellerParts.length + shopSettings.length + favorites.length + notifications.length + watches.length + masters.length + appSettings.length + (profile ? 1 : 0);
    const photoRefs = sellerParts.filter((sp) => sp.photoId).length + requests.filter((r) => r.photoId).length + replies.reduce((a, x) => a + (x.photoIds?.length || 0), 0);
    async function saveBotUsername() {
      const u = (botUserDraft || botUsername).trim().replace(/^@/, "");
      if (!/^[A-Za-z0-9_]{4,}$/.test(u)) {
        showToast(L("Username бота: буквы, цифры, _ (минимум 4)", "Бот username: тамга, цифра, _ (кеминде 4)"));
        return;
      }
      const url = `https://t.me/${u}`;
      const ex = appSettings.find((x) => x.key === "bot");
      if (ex) {
        setAppSettings((prev) => prev.map((x) => x.id === ex.id ? { ...x, url } : x));
        await replaceRec("app_settings", ex.id, { key: "bot", url });
      } else {
        const id = await createRec("app_settings", { key: "bot", url });
        setAppSettings((prev) => [...prev, { id, key: "bot", url }]);
      }
      setBotUrlDraft(url);
      showToast(L("Username бота сохранён в базе ✓", "Бот username базага сакталды ✓"));
    }
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Админ", "Админ")),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--ink)] text-white rounded-2xl p-4 shadow-sm space-y-2.5",
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-display font-bold flex flex-wrap items-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Globe, {
                  size: 19,
                  className: "text-[var(--accent)]"
                }, undefined, false, undefined, this),
                "Интернетке чыгаруу"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "flex flex-wrap items-center gap-2 text-sm font-extrabold",
              children: /* @__PURE__ */ jsxDEV("span", {
                className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${netOnline && !offline ? "bg-[#e2f5ec] text-[var(--green)]" : "bg-[#fde8e8] text-[var(--red)]"}`,
                children: [
                  /* @__PURE__ */ jsxDEV("span", {
                    className: `w-2.5 h-2.5 rounded-full ${netOnline && !offline ? "bg-[var(--green)]" : "bg-[var(--red)]"}`
                  }, undefined, false, undefined, this),
                  netOnline && !offline ? L("База онлайн ✓ данные сохраняются и видны с другого устройства по той же ссылке", "База онлайн ✓ маалымат сакталат жана башка түзмөктөн ошол эле шилтеме менен көрүнөт") : !netOnline ? "Интернет жок, сакталган маалымат көрсөтүлүүдө" : L("База недоступна — проверьте сеть и нажмите обновление", "База жеткиликсиз — тармакты текшерип, жаңыртууну басыңыз")
                ]
              }, undefined, true, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "grid grid-cols-3 gap-2 text-center",
              children: [
                /* @__PURE__ */ jsxDEV("div", {
                  className: "bg-white/10 rounded-xl p-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "font-display font-bold text-[var(--accent)]",
                      children: totalRecords
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-[11px] font-bold text-white/70",
                      children: L("записей в базе", "базадагы жазуу")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "bg-white/10 rounded-xl p-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "font-display font-bold text-[var(--accent)]",
                      children: photoRefs
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-[11px] font-bold text-white/70",
                      children: L("фото-ссылок (3D үлгү)", "сүрөт шилтемеси (3D үлгү)")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "bg-white/10 rounded-xl p-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "font-display font-bold text-[var(--accent)]",
                      children: lastSync || "—"
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-[11px] font-bold text-white/70",
                      children: L("последняя загрузка", "акыркы жүктөө")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs text-white/75 [overflow-wrap:anywhere]",
              children: [
                L("Гараж", "Гараж"),
                ": ",
                cars.length,
                " · ",
                L("объявления", "жарнама"),
                ": ",
                sellerParts.length,
                " · ",
                L("запросы", "суроо"),
                ": ",
                requests.length,
                " · ",
                L("предложения", "сунуш"),
                ": ",
                replies.length,
                " · ",
                L("заказы", "заказ"),
                ": ",
                orders.length,
                " · ",
                L("магазины", "дүкөн"),
                ": ",
                shops.length,
                " · ",
                L("мастера", "уста"),
                ": ",
                masters.length,
                " · ",
                L("уведомления", "билдирүү"),
                ": ",
                notifications.length
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-bold text-[#ffd8a8] bg-white/10 rounded-xl px-3 py-2.5",
              children: L("Загрузка фото с телефона пока недоступна: база приложения хранит только записи, не файлы. Поэтому в объявлениях, запросах и предложениях показывается 3D сүрөт, үлгү по подкатегории.", "Телефондон сүрөт жүктөө азыр жеткиликсиз: тиркеменин базасы файлдарды эмес, жазууларды гана сактайт. Ошондуктан жарнама, суроо жана сунуштарда подкатегория боюнча 3D сүрөт, үлгү көрсөтүлөт.")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("label", {
              className: "block text-xs font-bold text-white/70 uppercase tracking-wide",
              children: "Telegram бот username"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: botUserDraft || botUsername,
                  onChange: (e) => setBotUserDraft(e.target.value.replace(/^@/, "")),
                  placeholder: "tetik_car_bot",
                  className: "flex-1 min-w-0 rounded-xl px-3 py-3 text-[var(--ink)] outline-none",
                  "aria-label": "Telegram бот username"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: saveBotUsername,
                  className: "px-4 rounded-xl bg-[#229ed9] text-white font-extrabold shrink-0",
                  children: L("Сохранить", "Сактоо")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("ol", {
              className: "text-sm text-white/85 space-y-1 list-decimal list-inside",
              children: [
                /* @__PURE__ */ jsxDEV("li", {
                  children: [
                    "Бот атын жаз — жогоруга username киргизип «Сактоо» басыңыз (азыр: @",
                    botUsername,
                    ")."
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("li", {
                  children: [
                    "Мини-аппты ботко туташтыр: BotFather → /mybots → @",
                    botUsername,
                    " → Bot Settings → Menu Button → ушул тиркеменин шилтемесин коюңуз."
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("li", {
                  children: L("Ту же ссылку отправьте продавцам и покупателям — данные у всех общие из базы.", "Ошол эле шилтемени сатуучуларга жана кардарларга жөнөтүңүз — маалымат баарына базадан жалпы.")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              disabled: refreshing,
              onClick: refreshData,
              className: "w-full py-3 rounded-xl bg-[var(--accent)] text-[var(--ink)] font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-60",
              children: [
                /* @__PURE__ */ jsxDEV(RefreshCw, {
                  size: 17,
                  className: refreshing ? "animate-spin" : ""
                }, undefined, false, undefined, this),
                refreshing ? "Жүктөлүүдө…" : L("Проверить базу: перезагрузить все данные", "Базаны текшерүү: бардык маалыматты кайра жүктөө")
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "grid grid-cols-2 gap-2",
          children: [
            stat(requests.length, L("запросов", "суроо")),
            stat(requests.reduce((a, r) => a + (r.sentTo || []).length, 0), L("отправок в WhatsApp", "WhatsAppка жөнөтүү")),
            stat(replies.length, L("предложений", "сунуш")),
            stat(broadcastShops.length + " / " + allShops.length, L("магазинов в рассылке", "жөнөтүүдөгү дүкөн")),
            stat(orders.length, L("заказов", "заказ")),
            stat(allShops.length, L("продавцов", "сатуучу")),
            stat(fmt(requests.filter((r) => r.urgentPaid).length * 50), L("доход от срочных запросов", "срочно суроолордон киреше")),
            stat(requests.filter((r) => urgentActive(r)).length, L("активных СРОЧНО", "активдүү СРОЧНО"))
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold",
              children: L("Tetik.Car по областям и городам", "Tetik.Car областтар жана шаарлар боюнча")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("select", {
              value: adminCity,
              onChange: (e) => setAdminCity(e.target.value),
              className: inp,
              "aria-label": L("Фильтр по городу", "Шаар боюнча фильтр"),
              children: [
                /* @__PURE__ */ jsxDEV("option", {
                  value: "",
                  children: L("Все города Кыргызстана", "Кыргызстандын бардык шаарлары")
                }, undefined, false, undefined, this),
                CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", {
                  value: c.name,
                  children: [
                    c.name,
                    c.region ? ` · ${c.region}` : ""
                  ]
                }, c.name, true, undefined, this))
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "space-y-1.5",
              children: REGIONS.map((region) => {
                const rShops = allShops.filter((s) => s.region === region && (!adminCity || s.city === adminCity));
                const rOrders = orders.filter((o) => cityRegion(o.sellerCity || shopByKeyOrName(o.sellerKey, orderSeller(o))?.city) === region && (!adminCity || (o.sellerCity || shopByKeyOrName(o.sellerKey, orderSeller(o))?.city) === adminCity));
                const rReqs = requests.filter((r) => cityRegion(r.city || "Ош") === region && (!adminCity || (r.city || "Ош") === adminCity));
                const rPro = rShops.filter((s) => s.pro).length + masters.filter((m) => m.pro && (m.region || cityRegion(m.city || "Ош")) === region && (!adminCity || (m.city || "Ош") === adminCity)).length;
                const rIncome = rReqs.filter((r) => r.urgentPaid).length * 50 + rPro * 1000;
                return /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => {
                    setGeoSel(`region:${region}`);
                    setSub("shops");
                    window.scrollTo({ top: 0 });
                  },
                  className: "w-full text-left bg-[var(--surface2)] rounded-xl px-3 py-2.5",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "font-extrabold",
                      children: region
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "block text-xs font-bold text-[var(--muted)] mt-0.5",
                      children: [
                        L("магазинов", "дүкөн"),
                        ": ",
                        rShops.length,
                        " · ",
                        L("заказов", "заказ"),
                        ": ",
                        rOrders.length,
                        " · ",
                        L("запросов", "суроо"),
                        ": ",
                        rReqs.length,
                        " · PRO: ",
                        rPro,
                        " · ",
                        L("доход", "киреше"),
                        ": ",
                        fmt(rIncome)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "block text-[11px] text-[var(--muted)]",
                      children: CITIES.filter((c) => c.region === region).map((c) => `${c.name}: ${allShops.filter((s) => s.city === c.name).length}`).join(" · ")
                    }, undefined, false, undefined, this)
                  ]
                }, region, true, undefined, this);
              })
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[#0e1621] rounded-2xl p-4 shadow-sm space-y-2",
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold text-white flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV(Send, {
                  size: 17,
                  className: "text-[#37aee2]"
                }, undefined, false, undefined, this),
                "Telegram бот ",
                L("настройки", "жөндөөлөрү")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-bold text-[#ffd8a8] bg-white/10 rounded-xl px-3 py-2.5",
              children: "Чыныгы жөнөтүү үчүн BotFatherдан бот ачып токенди серверге коюу керек, бул экранда агым толук даяр."
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("label", {
              className: "block text-xs font-bold text-white/70 uppercase tracking-wide",
              children: "Bot username"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: botUserDraft || botUsername,
                  onChange: (e) => setBotUserDraft(e.target.value.replace(/^@/, "")),
                  placeholder: "tetik_car_bot",
                  className: "flex-1 min-w-0 rounded-xl px-3 py-3 outline-none",
                  "aria-label": "Bot username"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: async () => {
                    const u = (botUserDraft || botUsername).trim().replace(/^@/, "");
                    if (!/^[A-Za-z0-9_]{4,}$/.test(u)) {
                      showToast(L("Username бота: буквы, цифры, _ (минимум 4)", "Бот username: тамга, цифра, _ (кеминде 4)"));
                      return;
                    }
                    const url = `https://t.me/${u}`;
                    const ex = appSettings.find((x) => x.key === "bot");
                    if (ex) {
                      setAppSettings((prev) => prev.map((x) => x.id === ex.id ? { ...x, url } : x));
                      await replaceRec("app_settings", ex.id, { key: "bot", url });
                    } else {
                      const id = await createRec("app_settings", { key: "bot", url });
                      setAppSettings((prev) => [...prev, { id, key: "bot", url }]);
                    }
                    setBotUrlDraft(url);
                    showToast(L("Username бота сохранён ✓", "Бот username сакталды ✓"));
                  },
                  className: "px-4 rounded-xl bg-[#229ed9] text-white font-extrabold shrink-0",
                  children: L("Сохранить", "Сактоо")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("label", {
              className: "block text-xs font-bold text-white/70 uppercase tracking-wide",
              children: "Bot token"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("input", {
              type: "password",
              value: botTokenDraft,
              onChange: (e) => setBotTokenDraft(e.target.value),
              placeholder: "••••••••••••••••••••",
              autoComplete: "off",
              className: "w-full rounded-xl px-3 py-3 outline-none",
              "aria-label": "Bot token"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-[11px] text-white/60",
              children: L("Токен хранится только на сервере и здесь не сохраняется — вставьте его в серверную настройку бота. Поле выше только показывает маску.", "Токен серверде гана сакталат жана бул жерде сакталбайт — аны боттун сервер жөндөөсүнө коюңуз.")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setBotTokenDraft("");
                showToast(L("Токен не сохранён в приложении — он нужен только на сервере", "Токен тиркемеде сакталган жок — ал серверде гана керек"));
              },
              className: "w-full py-2.5 rounded-xl bg-white/15 text-white font-extrabold text-sm",
              children: L("Проверить поле токена (не сохраняется)", "Токен талаасын текшерүү (сакталбайт)")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs text-white/70 [overflow-wrap:anywhere]",
              children: [
                L("Сейчас", "Азыр"),
                ": @",
                botUsername,
                " · ",
                botUrl,
                " · deep link: startapp=request_<id>"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "grid grid-cols-2 gap-2 text-center",
              children: [
                /* @__PURE__ */ jsxDEV("div", {
                  className: "bg-white/10 rounded-xl p-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "font-display font-bold text-[#37aee2]",
                      children: tgConnectedShops.length
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-[11px] font-bold text-white/70",
                      children: [
                        "Туташкан ",
                        L("продавцов", "сатуучу")
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("div", {
                  className: "bg-white/10 rounded-xl p-3",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "font-display font-bold text-[#ff8787]",
                      children: allShops.filter((s) => s.enabled && !s.tgConnected).length
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-[11px] font-bold text-white/70",
                      children: "Туташкан эмес"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-extrabold text-[#8ce8b0]",
              children: "Туташкан:"
            }, undefined, false, undefined, this),
            tgConnectedShops.length === 0 && /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs text-white/60",
              children: L("Пока никто не подключён", "Азырынча эч ким туташа элек")
            }, undefined, false, undefined, this),
            tgConnectedShops.map((s) => /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setSellerViewKey(s.key);
                setSub("seller");
                window.scrollTo({ top: 0 });
              },
              className: "w-full text-left bg-white/10 rounded-xl px-3 py-2.5 text-white",
              children: [
                /* @__PURE__ */ jsxDEV("span", {
                  className: "font-bold text-sm [overflow-wrap:anywhere]",
                  children: [
                    "✓ ",
                    s.name
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block text-[11px] text-white/60 [overflow-wrap:anywhere]",
                  children: [
                    s.city,
                    " · ",
                    s.tgChat || s.telegram || `seller_${s.key}`
                  ]
                }, undefined, true, undefined, this)
              ]
            }, s.key, true, undefined, this)),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs font-extrabold text-[#ff8787]",
              children: [
                "Туташкан эмес (",
                L("запросы ботом не получают", "бот менен суроо албайт"),
                "):"
              ]
            }, undefined, true, undefined, this),
            allShops.filter((s) => s.enabled && !s.tgConnected).map((s) => /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setSellerViewKey(s.key);
                setSub("seller");
                window.scrollTo({ top: 0 });
              },
              className: "w-full text-left bg-white/10 rounded-xl px-3 py-2.5 text-white",
              children: [
                /* @__PURE__ */ jsxDEV("span", {
                  className: "font-bold text-sm [overflow-wrap:anywhere]",
                  children: s.name
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block text-[11px] text-white/60 [overflow-wrap:anywhere]",
                  children: [
                    s.city,
                    ", ",
                    s.address,
                    " · ",
                    L("открыть кабинет продавца", "сатуучу кабинетин ачуу")
                  ]
                }, undefined, true, undefined, this)
              ]
            }, s.key, true, undefined, this))
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold",
              children: [
                L("Журнал отправок запросов ботом", "Бот менен жөнөтүү журналы"),
                " (",
                requests.length,
                ")"
              ]
            }, undefined, true, undefined, this),
            requests.length === 0 && /* @__PURE__ */ jsxDEV("p", {
              className: "text-sm text-[var(--muted)]",
              children: L("Запросов пока нет", "Азырынча суроо жок")
            }, undefined, false, undefined, this),
            requests.map((r) => /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setSelReqId(r.id);
                setSub("reqDetail");
                window.scrollTo({ top: 0 });
              },
              className: "w-full text-left bg-[var(--surface2)] rounded-xl px-3 py-2.5",
              children: [
                /* @__PURE__ */ jsxDEV("span", {
                  className: "font-extrabold text-sm [overflow-wrap:anywhere]",
                  children: [
                    r.partName,
                    urgentActive(r) ? " \uD83D\uDD25" : ""
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block text-xs font-bold text-[var(--muted)] [overflow-wrap:anywhere]",
                  children: [
                    r.carLabel,
                    " · ",
                    r.city || "Ош",
                    " · ",
                    r.created
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "block text-xs font-extrabold mt-0.5",
                  children: [
                    L("продавцов", "сатуучу"),
                    ": ",
                    (r.tgSentTo || []).length,
                    " · ",
                    L("открыли (Көрдү)", "ачты (Көрдү)"),
                    ": ",
                    (r.tgSeenBy || []).length,
                    " · ",
                    L("дали предложение (Сунуш берди)", "сунуш берди"),
                    ": ",
                    replies.filter((x) => x.requestId === r.id).length
                  ]
                }, undefined, true, undefined, this)
              ]
            }, r.id, true, undefined, this))
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
          children: [
            /* @__PURE__ */ jsxDEV("h3", {
              className: "font-extrabold",
              children: [
                "Telegram ",
                L("бот — ссылка", "бот — шилтеме")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: botUrlDraft,
                  onChange: (e) => setBotUrlDraft(e.target.value),
                  placeholder: "https://t.me/tetik_tap_bot",
                  className: `${inp} flex-1 min-w-0`
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: async () => {
                    const url = botUrlDraft.trim();
                    if (!/^https:\/\/t\.me\/[A-Za-z0-9_]+$/.test(url)) {
                      showToast(L("Ссылка вида https://t.me/имя_бота", "Шилтеме: https://t.me/бот_аты"));
                      return;
                    }
                    const ex = appSettings.find((x) => x.key === "bot");
                    if (ex) {
                      setAppSettings((prev) => prev.map((x) => x.id === ex.id ? { ...x, url } : x));
                      await replaceRec("app_settings", ex.id, { key: "bot", url });
                    } else {
                      const id = await createRec("app_settings", { key: "bot", url });
                      setAppSettings((prev) => [...prev, { id, key: "bot", url }]);
                    }
                    showToast(L("Ссылка бота сохранена ✓", "Бот шилтемеси сакталды ✓"));
                  },
                  className: "px-4 rounded-xl bg-[#229ed9] text-white font-extrabold shrink-0",
                  children: L("Сохранить", "Сактоо")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs text-[var(--muted)]",
              children: [
                L("Сейчас", "Азыр"),
                ": ",
                botUrl
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Усталар / Мастера", "Усталар"),
            " (",
            masters.length,
            ")"
          ]
        }, undefined, true, undefined, this),
        masters.length === 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm text-[var(--muted)]",
          children: L("Мастеров пока нет", "Усталар азырынча жок")
        }, undefined, false, undefined, this),
        masters.filter((m) => !adminCity || (m.city || "Ош") === adminCity).map((m) => /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-bold [overflow-wrap:anywhere]",
              children: [
                m.name,
                " ",
                m.pro && /* @__PURE__ */ jsxDEV("span", {
                  className: "text-[10px] font-extrabold bg-[var(--ink)] text-[var(--accent)] px-1.5 py-0.5 rounded",
                  children: "PRO"
                }, undefined, false, undefined, this),
                m.hidden && /* @__PURE__ */ jsxDEV("span", {
                  className: "text-[10px] font-extrabold bg-[#fde8e8] text-[var(--red)] px-1.5 py-0.5 rounded ml-1",
                  children: L("скрыт", "жашырылган")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-xs text-[var(--muted)] [overflow-wrap:anywhere]",
              children: [
                specName(m.spec),
                " · ",
                m.city || "Ош",
                ", ",
                m.district,
                " · ",
                fmt(m.priceFrom),
                " · +",
                m.whatsapp
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 mt-2",
              children: [
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: async () => {
                    const upd = { ...m, hidden: !m.hidden };
                    setMasters((prev) => prev.map((x) => x.id === m.id ? upd : x));
                    const { id, ...val } = upd;
                    await replaceRec("masters", id, val);
                    showToast(upd.hidden ? L("Мастер скрыт", "Уста жашырылды") : L("Мастер показан", "Уста көрсөтүлдү"));
                  },
                  className: "flex-1 py-2 rounded-lg bg-[var(--surface2)] font-extrabold text-sm inline-flex items-center justify-center gap-1",
                  children: [
                    m.hidden ? /* @__PURE__ */ jsxDEV(Eye, {
                      size: 14
                    }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV(EyeOff, {
                      size: 14
                    }, undefined, false, undefined, this),
                    m.hidden ? L("Показать", "Көрсөтүү") : L("Скрыть", "Жашыруу")
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: async () => {
                    const upd = { ...m, pro: !m.pro };
                    setMasters((prev) => prev.map((x) => x.id === m.id ? upd : x));
                    const { id, ...val } = upd;
                    await replaceRec("masters", id, val);
                    showToast(`${m.name}: PRO ${upd.pro ? "✓" : "—"}`);
                  },
                  className: `flex-1 py-2 rounded-lg font-extrabold text-sm ${m.pro ? "bg-[var(--accent)]" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                  children: [
                    "PRO ",
                    m.pro ? "✓" : "—"
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  "aria-label": L("Удалить", "Өчүрүү"),
                  onClick: async () => {
                    setMasters((prev) => prev.filter((x) => x.id !== m.id));
                    await deleteRec("masters", m.id);
                    showToast(L("Мастер удалён", "Уста өчүрүлдү"));
                  },
                  className: "px-3 rounded-lg bg-[#fde8e8] text-[var(--red)]",
                  children: /* @__PURE__ */ jsxDEV(Trash2, {
                    size: 16
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, m.id, true, undefined, this)),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Магазины и WhatsApp", "Дүкөндөр жана WhatsApp"),
            adminCity ? ` · ${adminCity}` : ""
          ]
        }, undefined, true, undefined, this),
        allShops.filter((s) => !adminCity || s.city === adminCity).map((s) => /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxDEV("div", {
                  className: "flex-1 min-w-0",
                  children: [
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "font-bold flex flex-wrap items-center gap-1.5 [overflow-wrap:anywhere]",
                      children: [
                        s.name,
                        s.pro && /* @__PURE__ */ jsxDEV("span", {
                          className: "text-[10px] font-extrabold bg-[var(--ink)] text-[var(--accent)] px-1.5 py-0.5 rounded",
                          children: "PRO"
                        }, undefined, false, undefined, this),
                        isPlaceholderWa(s.whatsapp) && /* @__PURE__ */ jsxDEV("span", {
                          className: "text-[10px] font-extrabold bg-[#fde8e8] text-[var(--red)] px-1.5 py-0.5 rounded",
                          children: "номерди алмаштыр"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV("p", {
                      className: "text-xs text-[var(--muted)] [overflow-wrap:anywhere]",
                      children: [
                        s.city,
                        ", ",
                        s.region,
                        " · ",
                        s.address,
                        s.rating ? " · ★ " + s.rating : "",
                        " · ",
                        s.phone
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                !s.isStatic && /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: async () => {
                    const target = shops.find((x) => x.id === s.key);
                    if (!target)
                      return;
                    const upd = { ...target, pro: !target.pro };
                    setShops(shops.map((x) => x.id === target.id ? upd : x));
                    const { id, ...val } = upd;
                    await replaceRec("shops", id, val);
                    showToast(`${s.name}: PRO ${upd.pro ? L("включён", "күйгүзүлдү") : L("выключен", "өчүрүлдү")}`);
                  },
                  className: `px-3 py-2 rounded-xl text-sm font-extrabold shrink-0 ${s.pro ? "bg-[var(--accent)]" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                  children: [
                    "PRO ",
                    s.pro ? "✓" : "—"
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex gap-2 mt-2",
              children: [
                /* @__PURE__ */ jsxDEV("input", {
                  value: adminWa[s.key] ?? s.whatsapp,
                  onChange: (e) => setAdminWa({ ...adminWa, [s.key]: e.target.value }),
                  inputMode: "tel",
                  "aria-label": `WhatsApp ${s.name}`,
                  className: "flex-1 min-w-0 border border-[var(--line)] rounded-xl px-3 py-2.5 outline-none focus:border-[#128c4a] font-semibold"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => saveShopPatch(s, { whatsapp: adminWa[s.key] ?? s.whatsapp }),
                  className: "px-3.5 rounded-xl bg-[#128c4a] text-white font-extrabold text-sm shrink-0",
                  children: L("Сохранить", "Сактоо")
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => saveShopPatch(s, { enabled: !s.enabled }),
              className: `mt-2 w-full py-2.5 rounded-xl font-extrabold text-sm ${s.enabled ? "bg-[#e2f5ec] text-[var(--green)]" : "bg-[#fde8e8] text-[var(--red)]"}`,
              children: s.enabled ? L("Магазин виден ✓ — скрыть магазин (при жалобе)", "Дүкөн көрүнөт ✓ — жашыруу") : L("Магазин скрыт — показать", "Дүкөн жашырылган — көрсөтүү")
            }, undefined, false, undefined, this)
          ]
        }, s.key, true, undefined, this)),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Объявления продавцов", "Сатуучулардын жарнамалары"),
            " (",
            sellerParts.length,
            ")"
          ]
        }, undefined, true, undefined, this),
        sellerParts.length === 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm text-[var(--muted)]",
          children: L("Нет объявлений", "Жарнама жок")
        }, undefined, false, undefined, this),
        sellerParts.map((sp) => /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("img", {
              src: PHOTOS[sp.photoId && PHOTOS[sp.photoId] ? sp.photoId : inferPhotoId(sp.name, sp.cat)],
              alt: sp.name,
              loading: "lazy",
              className: "w-16 aspect-[4/3] object-contain bg-white rounded-lg border border-[var(--line)] shrink-0"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "flex-1 min-w-0 text-sm font-semibold [overflow-wrap:anywhere]",
              children: [
                sp.name,
                " · ",
                sp.shop,
                " · ",
                fmt(sp.price)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              "aria-label": "del",
              onClick: async () => {
                setSellerParts(sellerParts.filter((x) => x.id !== sp.id));
                await deleteRec("seller_parts", sp.id);
                showToast(L("Объявление удалено", "Жарнама өчүрүлдү"));
              },
              className: "text-[var(--red)]",
              children: /* @__PURE__ */ jsxDEV(Trash2, {
                size: 18
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this)
          ]
        }, sp.id, true, undefined, this)),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Все запросы", "Бардык суроолор"),
            " (",
            requests.length,
            ")"
          ]
        }, undefined, true, undefined, this),
        requests.filter((r) => !adminCity || (r.city || "Ош") === adminCity).map((r) => /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsxDEV("span", {
              className: "flex-1 min-w-0 text-sm [overflow-wrap:anywhere]",
              children: [
                /* @__PURE__ */ jsxDEV("b", {
                  children: r.partName
                }, undefined, false, undefined, this),
                " · ",
                r.city || "Ош",
                " · ",
                r.carLabel,
                " · ",
                replies.filter((x) => x.requestId === r.id).length,
                " ",
                L("ответов", "жооп")
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              "aria-label": "del",
              onClick: async () => {
                setRequests(requests.filter((x) => x.id !== r.id));
                await deleteRec("requests", r.id);
              },
              className: "text-[var(--red)]",
              children: /* @__PURE__ */ jsxDEV(Trash2, {
                size: 18
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this)
          ]
        }, r.id, true, undefined, this)),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Жалобы покупателей", "Кардарлардын арыздары"),
            " (",
            orders.filter((o) => o.complaint).length,
            ")"
          ]
        }, undefined, true, undefined, this),
        orders.filter((o) => o.complaint).length === 0 && /* @__PURE__ */ jsxDEV("p", {
          className: "text-sm text-[var(--muted)]",
          children: L("Жалоб нет", "Арыз жок")
        }, undefined, false, undefined, this),
        orders.filter((o) => o.complaint).map((o) => /* @__PURE__ */ jsxDEV("p", {
          className: "bg-[#fde8e8] text-[var(--red)] rounded-2xl p-3 font-bold text-sm [overflow-wrap:anywhere]",
          children: [
            orderNoOf(o),
            " · ",
            orderSeller(o),
            " · ",
            o.name,
            ": ",
            o.complaint
          ]
        }, o.id, true, undefined, this)),
        /* @__PURE__ */ jsxDEV("h3", {
          className: "font-extrabold",
          children: [
            L("Все заказы (только просмотр и споры)", "Бардык заказдар (кароо гана)"),
            " (",
            orders.filter((o) => !adminCity || (o.sellerCity || shopByKeyOrName(o.sellerKey, orderSeller(o))?.city) === adminCity).length,
            ")"
          ]
        }, undefined, true, undefined, this),
        ordersList("admin", orders.filter((o) => !adminCity || (o.sellerCity || shopByKeyOrName(o.sellerKey, orderSeller(o))?.city) === adminCity))
      ]
    }, undefined, true, undefined, this);
  }
  function shopsPage() {
    const list = ownFirst(allShops.filter((s) => s.enabled && geoMatchCity(s.city) && (!onlyOpen || shopOpenNow(s))), (s) => s.city);
    return /* @__PURE__ */ jsxDEV("div", {
      className: "space-y-3",
      children: [
        backBtn(L("Магазины Кыргызстана", "Кыргызстандын дүкөндөрү")),
        geoBar(),
        /* @__PURE__ */ jsxDEV("button", {
          type: "button",
          onClick: () => setOnlyOpen(!onlyOpen),
          className: `px-3 py-1.5 rounded-full text-xs font-extrabold ${onlyOpen ? "bg-[var(--green)] text-white" : "bg-[var(--surface)] text-[var(--muted)] shadow-sm"}`,
          children: [
            L("Только открытые", "Ачыктар гана"),
            " ",
            onlyOpen ? "✓" : ""
          ]
        }, undefined, true, undefined, this),
        list.length === 0 && /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-5 text-center shadow-sm",
          children: [
            /* @__PURE__ */ jsxDEV("p", {
              className: "font-bold",
              children: L("Магазинов здесь пока нет", "Бул жерде дүкөн азырынча жок")
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => {
                setGeoFilter("all");
                setGeoSel("");
              },
              className: "mt-3 px-5 py-3 rounded-xl bg-[var(--accent)] font-extrabold",
              children: L("Весь Кыргызстан", "Бүт Кыргызстан")
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        list.map((s) => /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxDEV("span", {
              className: "w-11 h-11 rounded-xl bg-[var(--surface2)] text-[var(--primary)] flex items-center justify-center shrink-0",
              children: /* @__PURE__ */ jsxDEV(Store, {
                size: 21
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("span", {
              className: "flex-1 min-w-0",
              children: [
                /* @__PURE__ */ jsxDEV("span", {
                  className: "font-bold flex flex-wrap items-center gap-1.5 leading-tight [overflow-wrap:anywhere]",
                  children: [
                    s.name,
                    s.pro && /* @__PURE__ */ jsxDEV("span", {
                      className: "text-[10px] font-extrabold bg-[var(--ink)] text-[var(--accent)] px-1.5 py-0.5 rounded shrink-0",
                      children: "PRO"
                    }, undefined, false, undefined, this),
                    s.rating ? /* @__PURE__ */ jsxDEV("span", {
                      className: "inline-flex items-center gap-0.5 text-sm",
                      children: [
                        /* @__PURE__ */ jsxDEV(Star, {
                          size: 13,
                          className: "text-[var(--accent)]",
                          fill: "var(--accent)"
                        }, undefined, false, undefined, this),
                        ratingFor(s.name, s.rating)
                      ]
                    }, undefined, true, undefined, this) : null
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "text-xs text-[var(--muted)] block [overflow-wrap:anywhere]",
                  children: [
                    s.city,
                    ", ",
                    s.region,
                    " · ",
                    s.address
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "flex flex-wrap gap-1 mt-1",
                  children: [
                    cityBadgeFor(s.city, s.shipDays, s.shipPrice),
                    hoursBadge(s),
                    /* @__PURE__ */ jsxDEV("span", {
                      className: "text-[11px] font-bold text-[var(--muted)]",
                      children: returnLabel(s.returnPolicy)
                    }, undefined, false, undefined, this),
                    s.shipOther && /* @__PURE__ */ jsxDEV("span", {
                      className: "text-[11px] font-extrabold bg-[var(--surface2)] text-[var(--primary)] px-2 py-0.5 rounded-full",
                      children: L("Отправляет в другие города", "Башка шаарга жөнөтөт")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV("a", {
              href: waHref(s.whatsapp, `Салам! Tetik.Carтан жазып жатам. Тетик керек эле. Шаарым: ${myCity}.`),
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "WhatsApp",
              className: "w-10 h-10 rounded-xl bg-[#128c4a] text-white flex items-center justify-center shrink-0",
              children: /* @__PURE__ */ jsxDEV(MessageCircle, {
                size: 18
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("a", {
              href: `tel:${s.phone}`,
              "aria-label": L("Позвонить", "Чалуу"),
              className: "w-10 h-10 rounded-xl bg-[var(--green)] text-white flex items-center justify-center shrink-0",
              children: /* @__PURE__ */ jsxDEV(Phone, {
                size: 18
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this)
          ]
        }, s.key, true, undefined, this))
      ]
    }, undefined, true, undefined, this);
  }
  const popular = (() => {
    const pool = car && onlyMine ? PARTS.filter((p) => p.cars.includes(carKey)) : PARTS;
    const seen = new Set;
    const picked = [];
    for (const p of pool) {
      const ph = photoIdForPart(p);
      if (!seen.has(ph)) {
        seen.add(ph);
        picked.push(p);
      }
      if (picked.length >= 6)
        break;
    }
    for (const p of pool) {
      if (picked.length >= 6)
        break;
      if (!picked.includes(p))
        picked.push(p);
    }
    return picked;
  })();
  const nav = [
    ["home", L("Главная", "Башкы"), Home],
    ["catalog", L("Каталог", "Каталог"), LayoutGrid],
    ["request", L("Запрос", "Суроо"), MessageSquarePlus],
    ["cart", L("Корзина", "Себет"), ShoppingCart],
    ["profile", L("Профиль", "Профиль"), User]
  ];
  return /* @__PURE__ */ jsxDEV("div", {
    "data-safe-area-inset-root": "true",
    className: "min-h-screen overflow-x-clip",
    style: { boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", background: "var(--bg)" },
    children: [
      /* @__PURE__ */ jsxDEV("div", {
        className: "mx-auto w-full max-w-[520px] px-3 pb-32",
        children: [
          /* @__PURE__ */ jsxDEV("header", {
            "data-safe-area-sticky-top": "true",
            className: "sticky z-30 -mx-3 px-3 pt-2 pb-2.5 flex flex-col gap-1.5",
            style: { top: "var(--safe-area-inset-top)", background: "var(--bg)" },
            children: [
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "w-9 h-9 rounded-xl bg-[var(--accent)] flex items-center justify-center shrink-0",
                    children: /* @__PURE__ */ jsxDEV(Wrench, {
                      size: 19,
                      strokeWidth: 2.4
                    }, undefined, false, undefined, this)
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "font-display font-black text-[17px] leading-none flex-1 min-w-0 truncate",
                    children: [
                      "Tetik",
                      /* @__PURE__ */ jsxDEV("span", {
                        className: "text-[var(--accent)]",
                        children: "."
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("span", {
                        className: "text-[var(--primary)]",
                        children: "Car"
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    "aria-label": L("Уведомления", "Билдирүүлөр"),
                    onClick: () => {
                      setSub("notifications");
                      window.scrollTo({ top: 0 });
                    },
                    className: "relative w-10 h-10 rounded-full bg-[var(--surface)] shadow-sm flex items-center justify-center shrink-0",
                    children: [
                      /* @__PURE__ */ jsxDEV(Bell, {
                        size: 20
                      }, undefined, false, undefined, this),
                      unreadCount > 0 && /* @__PURE__ */ jsxDEV("span", {
                        className: "absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[var(--red)] text-white text-[11px] font-black flex items-center justify-center",
                        children: unreadCount
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "flex bg-[var(--surface)] rounded-full p-1 shadow-sm shrink-0",
                    children: ["ru", "kg"].map((l) => /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => setLang(l),
                      className: `px-3.5 py-1.5 rounded-full text-sm font-extrabold ${lang === l ? "bg-[var(--primary)] text-white" : "text-[var(--muted)]"}`,
                      children: l === "ru" ? "RU" : "KG"
                    }, l, false, undefined, this))
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    onClick: () => setCityPickerOpen(true),
                    className: "shrink-0 inline-flex items-center gap-1 bg-[var(--surface)] shadow-sm rounded-full px-3 py-1.5 text-xs font-extrabold text-[var(--primary)]",
                    children: [
                      /* @__PURE__ */ jsxDEV(MapPin, {
                        size: 13,
                        className: "shrink-0"
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("span", {
                        className: "max-w-[110px] truncate",
                        children: myCity || L("Город", "Шаар")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(ChevronDown, {
                        size: 13,
                        className: "shrink-0"
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "flex-1 min-w-0 text-[11px] font-bold text-[var(--muted)] whitespace-nowrap overflow-hidden text-ellipsis",
                    children: L("Автозапчасти по всему Кыргызстану", "Кыргызстан боюнча авто тетиктер")
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV("h1", {
            className: "sr-only",
            children: sub === "part" && openPart ? L(openPart.nameRu, openPart.nameKg) : nav.find((n) => n[0] === view)?.[1]
          }, undefined, false, undefined, this),
          sub === "shops" ? shopsPage() : sub === "notifications" ? notificationsPage() : sub === "masters" ? mastersPage() : sub === "urgentPay" ? urgentPayPage() : sub === "reqDetail" ? reqDetailPage() : sub === "favorites" ? /* @__PURE__ */ jsxDEV("div", {
            className: "space-y-3",
            children: [
              backBtn(L("Избранное", "Тандалгандар")),
              allParts.filter((p) => isFav(p.id)).length ? /* @__PURE__ */ jsxDEV("div", {
                className: "grid grid-cols-2 gap-2 items-stretch",
                children: allParts.filter((p) => isFav(p.id)).map(partCard)
              }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV("p", {
                className: "bg-[var(--surface)] rounded-2xl p-5 text-center text-[var(--muted)] shadow-sm",
                children: L("Пока пусто — нажмите ♥ на карточке детали", "Азырынча бош — тетик карточкасындагы ♥ басыңыз")
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this) : sub === "reqSent" ? reqSentPage() : sub === "sellerReq" ? sellerReqPage() : sub === "send" ? sendPage() : sub === "garage" ? garagePage() : sub === "part" && openPart ? partPage(openPart) : sub === "checkout" ? checkoutPage() : sub === "seller" ? sellerPage() : sub === "admin" ? adminPage() : sub === "orders" ? /* @__PURE__ */ jsxDEV("div", {
            className: "space-y-3",
            children: [
              backBtn(L("Мои заказы", "Менин заказдарым")),
              /* @__PURE__ */ jsxDEV("h3", {
                className: "font-extrabold",
                children: [
                  L("Активные", "Активдүү"),
                  " (",
                  orders.filter((o) => !["done", "cancelled"].includes(stageOf(o))).length,
                  ")"
                ]
              }, undefined, true, undefined, this),
              ordersList("buyer", orders.filter((o) => !["done", "cancelled"].includes(stageOf(o)))),
              /* @__PURE__ */ jsxDEV("h3", {
                className: "font-extrabold",
                children: [
                  L("История: завершённые", "Тарых: аяктагандар"),
                  " (",
                  orders.filter((o) => stageOf(o) === "done").length,
                  ")"
                ]
              }, undefined, true, undefined, this),
              ordersList("buyer", orders.filter((o) => stageOf(o) === "done")),
              /* @__PURE__ */ jsxDEV("h3", {
                className: "font-extrabold",
                children: [
                  L("История: отменённые", "Тарых: жокко чыгарылгандар"),
                  " (",
                  orders.filter((o) => stageOf(o) === "cancelled").length,
                  ")"
                ]
              }, undefined, true, undefined, this),
              ordersList("buyer", orders.filter((o) => stageOf(o) === "cancelled"))
            ]
          }, undefined, true, undefined, this) : sub === "success" ? /* @__PURE__ */ jsxDEV("div", {
            className: "bg-[var(--surface)] rounded-3xl p-6 text-center shadow-sm mt-4",
            children: [
              /* @__PURE__ */ jsxDEV("span", {
                className: "mx-auto w-16 h-16 rounded-full bg-[#e2f5ec] text-[var(--green)] flex items-center justify-center",
                children: /* @__PURE__ */ jsxDEV(PackageCheck, {
                  size: 34
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "font-display font-bold text-lg mt-3",
                children: L("Заказ отправлен продавцу!", "Заказ сатуучуга жөнөтүлдү!")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("p", {
                className: "text-sm text-[var(--muted)] mt-1",
                children: "Жөнөтүлдү → Сатуучу кабыл алды → Даярдалууда → Даяр / Жеткирүүдө → Алынды"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "mt-3 text-left",
                children: directPayNote
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "text-left",
                children: mastersBlock()
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => setSub("orders"),
                className: "mt-4 w-full py-3.5 rounded-xl bg-[var(--primary)] text-white font-extrabold",
                children: L("Следить за заказом", "Заказды көзөмөлдөө")
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: () => go("home"),
                className: "mt-2 w-full py-3 rounded-xl bg-[var(--surface2)] font-bold",
                children: L("На главную", "Башкы бетке")
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this) : view === "home" ? /* @__PURE__ */ jsxDEV("div", {
            className: "space-y-3",
            children: [
              refreshBar(),
              searchBox(),
              garageBanner(),
              geoBar(),
              query.trim() && searchMode !== "vin" ? /* @__PURE__ */ jsxDEV(Fragment, {
                children: [
                  /* @__PURE__ */ jsxDEV("h2", {
                    className: "font-extrabold pt-1",
                    children: [
                      L("Результаты поиска", "Издөө жыйынтыгы"),
                      " (",
                      filtered.length,
                      ")"
                    ]
                  }, undefined, true, undefined, this),
                  partsList(filtered)
                ]
              }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV(Fragment, {
                children: [
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex items-center justify-between pt-1",
                    children: [
                      /* @__PURE__ */ jsxDEV("h2", {
                        className: "font-extrabold",
                        children: L("Категории", "Категориялар")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => go("catalog"),
                        className: "text-xs font-extrabold text-[var(--primary)] shrink-0",
                        children: [
                          L("Все", "Баары"),
                          " →"
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "-mx-3 px-3 flex gap-2 overflow-x-auto no-scrollbar snap-x py-0.5 touch-pan-x",
                    style: { overscrollBehaviorX: "contain" },
                    "aria-label": L("Категории", "Категориялар"),
                    children: [
                      CATS.map((c) => /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => openCategory(c.id),
                        className: "shrink-0 w-[104px] snap-start bg-[var(--surface)] rounded-2xl overflow-hidden flex flex-col shadow-sm active:scale-95 transition",
                        children: [
                          /* @__PURE__ */ jsxDEV("img", {
                            src: PHOTOS[c.photo],
                            alt: L(c.ru, c.kg),
                            loading: "lazy",
                            className: "w-full aspect-[4/3] object-contain bg-white"
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("span", {
                            className: "flex-1 flex items-center justify-center text-[11px] font-extrabold leading-tight text-center px-1.5 py-1.5 min-h-[32px] line-clamp-2 [overflow-wrap:anywhere]",
                            children: L(c.ru, c.kg)
                          }, undefined, false, undefined, this)
                        ]
                      }, c.id, true, undefined, this)),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => go("catalog"),
                        className: "shrink-0 w-[104px] snap-start bg-[var(--primary)] text-white rounded-2xl overflow-hidden flex flex-col items-center justify-center shadow-sm active:scale-95 transition",
                        children: [
                          /* @__PURE__ */ jsxDEV(LayoutGrid, {
                            size: 26
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("span", {
                            className: "text-[11px] font-extrabold leading-tight text-center px-1.5 py-1.5 min-h-[32px] flex items-center",
                            children: L("Все", "Баары")
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex items-center gap-2 pt-1",
                    children: [
                      /* @__PURE__ */ jsxDEV("h2", {
                        className: "font-extrabold flex-1 min-w-0 [overflow-wrap:anywhere]",
                        children: car ? `${L("Подходит для", "Туура келет")}: ${carLabel}` : L("Популярные детали", "Популярдуу тетиктер")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => setShowPopular(!showPopular),
                        className: "shrink-0 px-3.5 py-2 rounded-full bg-[var(--surface)] shadow-sm text-sm font-extrabold text-[var(--primary)]",
                        children: showPopular ? L("Скрыть", "Жашыруу") : L("Показать с фото", "Сүрөтү менен көрсөтүү")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  showPopular && (popular.length ? /* @__PURE__ */ jsxDEV("div", {
                    className: "grid grid-cols-2 gap-2 items-stretch",
                    children: popular.map(partCard)
                  }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV("div", {
                    className: "bg-[var(--surface)] rounded-2xl p-5 text-center shadow-sm",
                    children: [
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "font-bold",
                        children: L("Для этой машины деталей пока нет", "Бул машинага азырынча тетик жок")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => go("request"),
                        className: "mt-3 px-5 py-3 rounded-xl bg-[var(--accent)] font-extrabold",
                        children: L("Оставить запрос", "Суроо таштоо")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)),
                  mastersBlock(),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex items-center gap-2 pt-1",
                    children: [
                      /* @__PURE__ */ jsxDEV("h2", {
                        className: "font-extrabold flex-1",
                        children: [
                          L("Продавцы", "Сатуучулар"),
                          geoSel.startsWith("city:") ? `: ${geoSel.slice(5)}` : geoFilter === "mine" && myCity ? `: ${myCity}` : L(" по Кыргызстану", " Кыргызстан боюнча")
                        ]
                      }, undefined, true, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => {
                          setSub("shops");
                          window.scrollTo({ top: 0 });
                        },
                        className: "shrink-0 px-3 py-1.5 rounded-full bg-[var(--surface)] shadow-sm text-xs font-extrabold text-[var(--primary)]",
                        children: L("Все магазины", "Бардык дүкөндөр")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => setOnlyOpen(!onlyOpen),
                        className: `px-3 py-1.5 rounded-full text-xs font-extrabold ${onlyOpen ? "bg-[var(--green)] text-white" : "bg-[var(--surface)] text-[var(--muted)] shadow-sm"}`,
                        children: [
                          L("Только открытые", "Ачыктар гана"),
                          " ",
                          onlyOpen ? "✓" : ""
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "space-y-2",
                    children: [
                      ownFirst(allShops.filter((s) => s.enabled && geoMatchCity(s.city) && (!onlyOpen || shopOpenNow(s))), (s) => s.city).map((s) => /* @__PURE__ */ jsxDEV("div", {
                        className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm flex items-center gap-3",
                        children: [
                          /* @__PURE__ */ jsxDEV("span", {
                            className: "w-11 h-11 rounded-xl bg-[var(--surface2)] text-[var(--primary)] flex items-center justify-center shrink-0",
                            children: /* @__PURE__ */ jsxDEV(Store, {
                              size: 21
                            }, undefined, false, undefined, this)
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("span", {
                            className: "flex-1 min-w-0",
                            children: [
                              /* @__PURE__ */ jsxDEV("span", {
                                className: "font-bold flex flex-wrap items-center gap-1.5 leading-tight [overflow-wrap:anywhere]",
                                children: [
                                  s.name,
                                  s.pro && /* @__PURE__ */ jsxDEV("span", {
                                    className: "text-[10px] font-extrabold bg-[var(--ink)] text-[var(--accent)] px-1.5 py-0.5 rounded shrink-0",
                                    children: "PRO"
                                  }, undefined, false, undefined, this)
                                ]
                              }, undefined, true, undefined, this),
                              /* @__PURE__ */ jsxDEV("span", {
                                className: "text-xs text-[var(--muted)] block [overflow-wrap:anywhere]",
                                children: [
                                  s.city,
                                  ", ",
                                  s.address
                                ]
                              }, undefined, true, undefined, this),
                              /* @__PURE__ */ jsxDEV("span", {
                                className: "flex flex-wrap gap-1 mt-1",
                                children: [
                                  cityBadgeFor(s.city, s.shipDays, s.shipPrice),
                                  hoursBadge(s),
                                  /* @__PURE__ */ jsxDEV("span", {
                                    className: "text-[11px] font-bold text-[var(--muted)]",
                                    children: returnLabel(s.returnPolicy)
                                  }, undefined, false, undefined, this)
                                ]
                              }, undefined, true, undefined, this)
                            ]
                          }, undefined, true, undefined, this),
                          s.rating ? /* @__PURE__ */ jsxDEV("span", {
                            className: "inline-flex items-center gap-0.5 font-bold text-sm shrink-0",
                            children: [
                              /* @__PURE__ */ jsxDEV(Star, {
                                size: 14,
                                className: "text-[var(--accent)]",
                                fill: "var(--accent)"
                              }, undefined, false, undefined, this),
                              ratingFor(s.name, s.rating)
                            ]
                          }, undefined, true, undefined, this) : null,
                          /* @__PURE__ */ jsxDEV("a", {
                            href: waHref(s.whatsapp, `Салам! Tetik.Carтан жазып жатам. Тетик керек эле. Шаарым: ${myCity}.`),
                            target: "_blank",
                            rel: "noopener noreferrer",
                            "aria-label": "WhatsApp",
                            className: "w-10 h-10 rounded-xl bg-[#128c4a] text-white flex items-center justify-center shrink-0",
                            children: /* @__PURE__ */ jsxDEV(MessageCircle, {
                              size: 18
                            }, undefined, false, undefined, this)
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("a", {
                            href: `tel:${s.phone}`,
                            "aria-label": L("Позвонить", "Чалуу"),
                            className: "w-10 h-10 rounded-xl bg-[var(--green)] text-white flex items-center justify-center shrink-0",
                            children: /* @__PURE__ */ jsxDEV(Phone, {
                              size: 18
                            }, undefined, false, undefined, this)
                          }, undefined, false, undefined, this)
                        ]
                      }, s.key, true, undefined, this)),
                      allShops.filter((s) => s.enabled && geoMatchCity(s.city)).length === 0 && /* @__PURE__ */ jsxDEV("div", {
                        className: "bg-[var(--surface)] rounded-2xl p-4 text-center shadow-sm",
                        children: [
                          /* @__PURE__ */ jsxDEV("p", {
                            className: "font-bold",
                            children: L("Здесь магазинов пока нет", "Бул жерде дүкөн азырынча жок")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("button", {
                            type: "button",
                            onClick: () => {
                              setGeoFilter("all");
                              setGeoSel("");
                            },
                            className: "mt-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] font-extrabold text-sm",
                            children: L("Весь Кыргызстан", "Бүт Кыргызстан")
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this) : view === "catalog" ? catalogPage() : view === "request" ? requestPage() : view === "cart" ? /* @__PURE__ */ jsxDEV("div", {
            className: "space-y-3",
            children: [
              /* @__PURE__ */ jsxDEV("h2", {
                className: "font-display font-bold text-lg",
                children: [
                  L("Корзина", "Себет"),
                  cartCount ? ` (${cartCount})` : ""
                ]
              }, undefined, true, undefined, this),
              cart.length === 0 ? /* @__PURE__ */ jsxDEV("div", {
                className: "bg-[var(--surface)] rounded-2xl p-6 text-center shadow-sm",
                children: [
                  /* @__PURE__ */ jsxDEV(ShoppingCart, {
                    size: 40,
                    className: "mx-auto text-[var(--muted)]"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "font-bold mt-2",
                    children: L("Корзина пуста", "Себет бош")
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    onClick: () => go("catalog"),
                    className: "mt-3 px-5 py-3 rounded-xl bg-[var(--primary)] text-white font-extrabold",
                    children: L("В каталог", "Каталогго")
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV(Fragment, {
                children: [
                  directPayNote,
                  Array.from(new Set(cart.map((i) => i.seller))).map((sellerName) => {
                    const group = cart.filter((i) => i.seller === sellerName);
                    const sum = group.reduce((a, i) => a + i.price * i.qty, 0);
                    const shop = shopByKeyOrName(sellerKeyForName(sellerName), sellerName);
                    return /* @__PURE__ */ jsxDEV("div", {
                      className: "space-y-2",
                      children: [
                        /* @__PURE__ */ jsxDEV("h3", {
                          className: "font-extrabold flex flex-wrap items-center gap-2 [overflow-wrap:anywhere]",
                          children: [
                            /* @__PURE__ */ jsxDEV(Store, {
                              size: 17,
                              className: "text-[var(--primary)]"
                            }, undefined, false, undefined, this),
                            sellerName,
                            shop ? /* @__PURE__ */ jsxDEV("span", {
                              className: "text-xs font-bold text-[var(--muted)]",
                              children: [
                                shop.city,
                                ", ",
                                shop.address
                              ]
                            }, undefined, true, undefined, this) : null,
                            cityBadgeFor(shop?.city, shop?.shipDays, shop?.shipPrice)
                          ]
                        }, undefined, true, undefined, this),
                        group.map((i) => /* @__PURE__ */ jsxDEV("div", {
                          className: "bg-[var(--surface)] rounded-2xl p-3 shadow-sm",
                          children: [
                            /* @__PURE__ */ jsxDEV("div", {
                              className: "mb-3",
                              children: photoTop(PHOTOS[i.photoId && PHOTOS[i.photoId] ? i.photoId : inferPhotoId(i.title)], i.title)
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV("p", {
                              className: "font-bold [overflow-wrap:anywhere]",
                              children: i.title
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV("p", {
                              className: "text-xs text-[var(--muted)] [overflow-wrap:anywhere]",
                              children: [
                                i.brand,
                                " · ",
                                i.article,
                                " · ",
                                i.seller
                              ]
                            }, undefined, true, undefined, this),
                            Number.isFinite(cartAvail(i)) && /* @__PURE__ */ jsxDEV("p", {
                              className: "mt-1",
                              children: stockBadge(cartAvail(i))
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV("div", {
                              className: "flex items-center gap-2 mt-2",
                              children: [
                                /* @__PURE__ */ jsxDEV("span", {
                                  className: "flex items-center gap-1 bg-[var(--surface2)] rounded-full p-1",
                                  children: [
                                    /* @__PURE__ */ jsxDEV("button", {
                                      type: "button",
                                      "aria-label": "-",
                                      onClick: () => changeQty(i, -1),
                                      className: "w-8 h-8 rounded-full bg-white flex items-center justify-center font-extrabold",
                                      children: /* @__PURE__ */ jsxDEV(Minus, {
                                        size: 15
                                      }, undefined, false, undefined, this)
                                    }, undefined, false, undefined, this),
                                    /* @__PURE__ */ jsxDEV("b", {
                                      className: "w-6 text-center",
                                      children: i.qty
                                    }, undefined, false, undefined, this),
                                    /* @__PURE__ */ jsxDEV("button", {
                                      type: "button",
                                      "aria-label": "+",
                                      onClick: () => changeQty(i, 1),
                                      className: "w-8 h-8 rounded-full bg-white flex items-center justify-center font-extrabold",
                                      children: /* @__PURE__ */ jsxDEV(Plus, {
                                        size: 15
                                      }, undefined, false, undefined, this)
                                    }, undefined, false, undefined, this)
                                  ]
                                }, undefined, true, undefined, this),
                                /* @__PURE__ */ jsxDEV("span", {
                                  className: "flex-1"
                                }, undefined, false, undefined, this),
                                /* @__PURE__ */ jsxDEV("b", {
                                  className: "text-[var(--primary)]",
                                  children: fmt(i.price * i.qty)
                                }, undefined, false, undefined, this),
                                /* @__PURE__ */ jsxDEV("button", {
                                  type: "button",
                                  "aria-label": "del",
                                  onClick: () => changeQty(i, -i.qty),
                                  className: "text-[var(--red)] p-1",
                                  children: /* @__PURE__ */ jsxDEV(Trash2, {
                                    size: 18
                                  }, undefined, false, undefined, this)
                                }, undefined, false, undefined, this)
                              ]
                            }, undefined, true, undefined, this)
                          ]
                        }, i.id, true, undefined, this)),
                        /* @__PURE__ */ jsxDEV("div", {
                          className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
                          children: [
                            /* @__PURE__ */ jsxDEV("p", {
                              className: "flex justify-between text-base",
                              children: [
                                /* @__PURE__ */ jsxDEV("span", {
                                  className: "font-bold",
                                  children: L("Итого этому продавцу", "Ушул сатуучуга жалпы")
                                }, undefined, false, undefined, this),
                                /* @__PURE__ */ jsxDEV("span", {
                                  className: "font-display font-bold text-[var(--primary)]",
                                  children: fmt(sum)
                                }, undefined, false, undefined, this)
                              ]
                            }, undefined, true, undefined, this),
                            /* @__PURE__ */ jsxDEV("button", {
                              type: "button",
                              onClick: () => {
                                setFormErr("");
                                setCheckoutSeller(sellerName);
                                setSub("checkout");
                                window.scrollTo({ top: 0 });
                              },
                              className: "w-full py-4 rounded-xl bg-[var(--green)] text-white font-extrabold",
                              children: L("Заказать у этого продавца", "Ушул сатуучудан заказ берүү")
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this)
                      ]
                    }, sellerName, true, undefined, this);
                  })
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV("div", {
            className: "space-y-3",
            children: [
              garageBanner(),
              /* @__PURE__ */ jsxDEV("div", {
                className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm space-y-2",
                children: [
                  /* @__PURE__ */ jsxDEV("h2", {
                    className: "font-extrabold",
                    children: [
                      "Tetik.Car · ",
                      L("Мой профиль", "Менин профилим")
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("label", {
                    className: "block text-xs font-bold text-[var(--muted)] uppercase tracking-wide",
                    children: L("Мой город", "Менин шаарым")
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("select", {
                    value: myCity,
                    onChange: (e) => chooseCity(e.target.value),
                    className: inp,
                    "aria-label": L("Мой город", "Менин шаарым"),
                    children: [
                      /* @__PURE__ */ jsxDEV("option", {
                        value: "",
                        children: L("Выберите город…", "Шаар тандаңыз…")
                      }, undefined, false, undefined, this),
                      CITIES.map((c) => /* @__PURE__ */ jsxDEV("option", {
                        value: c.name,
                        children: [
                          c.name,
                          c.region ? ` · ${c.region}` : ""
                        ]
                      }, c.name, true, undefined, this))
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("input", {
                    value: profName,
                    onChange: (e) => setProfName(e.target.value),
                    placeholder: L("Имя *", "Атыңыз *"),
                    className: `${inp} ${formErr && !profName.trim() ? "!border-[var(--red)] border-2" : ""}`
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("input", {
                    value: profPhone,
                    onChange: (e) => setProfPhone(e.target.value),
                    placeholder: L("Телефон / WhatsApp: +996… *", "Телефон / WhatsApp: +996… *"),
                    inputMode: "tel",
                    className: `${inp} ${formErr && profPhone.replace(/\D/g, "").length < 9 ? "!border-[var(--red)] border-2" : ""}`
                  }, undefined, false, undefined, this),
                  formErr && view === "profile" && !sub && /* @__PURE__ */ jsxDEV("p", {
                    className: "text-sm font-bold text-[var(--red)] bg-[#fde8e8] rounded-xl px-3 py-2",
                    children: formErr
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("button", {
                    type: "button",
                    disabled: busy === "profile",
                    onClick: async () => {
                      if (!profName.trim() || profPhone.replace(/\D/g, "").length < 9) {
                        setFormErr(L("Укажите имя и телефон (минимум 9 цифр)", "Атыңызды жана телефонуңузду жазыңыз (кеминде 9 цифра)"));
                        return;
                      }
                      setFormErr("");
                      await guard("profile", async () => {
                        const val = { name: profName.trim(), phone: profPhone.trim(), city: myCity };
                        if (profile) {
                          setProfile({ ...profile, ...val });
                          await replaceRec("profile", profile.id, val);
                        } else {
                          const id = await createRec("profile", val);
                          setProfile({ id, ...val });
                        }
                        setCoName(val.name);
                        setCoPhone(val.phone);
                        setRqPhone(val.phone);
                        showToast(L("Профиль сохранён ✓", "Профиль сакталды ✓"));
                      });
                    },
                    className: "w-full py-3.5 rounded-xl bg-[var(--primary)] text-white font-extrabold disabled:opacity-50",
                    children: L("Сохранить профиль", "Профилди сактоо")
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex items-center gap-2 pt-1",
                    children: [
                      /* @__PURE__ */ jsxDEV("span", {
                        className: "flex-1 font-bold text-sm",
                        children: L("Язык", "Тил")
                      }, undefined, false, undefined, this),
                      ["ru", "kg"].map((l) => /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => setLang(l),
                        className: `px-4 py-2 rounded-full font-extrabold text-sm ${lang === l ? "bg-[var(--primary)] text-white" : "bg-[var(--surface2)] text-[var(--muted)]"}`,
                        children: l === "ru" ? "Русский" : "Кыргызча"
                      }, l, false, undefined, this))
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              [
                { icon: Bell, label: L("Уведомления", "Билдирүүлөр"), hint: unreadCount ? `${unreadCount}` : "", act: () => setSub("notifications") },
                { icon: Hammer, label: L("Усталар / Мастера", "Усталар"), hint: `${masters.filter((m) => !m.hidden).length}`, act: () => setSub("masters") },
                { icon: Heart, label: L("Избранное", "Тандалгандар"), hint: `${favorites.length}`, act: () => setSub("favorites") },
                { icon: PackageCheck, label: L("Мои заказы", "Менин заказдарым"), hint: `${orders.length}`, act: () => setSub("orders") },
                { icon: MessageSquarePlus, label: L("Мои запросы", "Менин суроолорум"), hint: `${requests.length}`, act: () => go("request") },
                { icon: Store, label: shops.length ? L("Кабинет продавца", "Сатуучу кабинети") : L("Стать продавцом", "Сатуучу болуу"), hint: newBotCount ? `${L("Жаңы", "Жаңы")}: ${newBotCount}` : shops.length && shops[shops.length - 1].pro ? "PRO" : "", act: () => setSub("seller") },
                { icon: BarChart3, label: L("Админ", "Админ"), hint: "", act: () => setSub("admin") }
              ].map((row) => /* @__PURE__ */ jsxDEV("button", {
                type: "button",
                onClick: row.act,
                className: "w-full bg-[var(--surface)] rounded-2xl p-4 shadow-sm flex items-center gap-3 text-left active:scale-[0.99] transition",
                children: [
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "w-11 h-11 rounded-xl bg-[var(--surface2)] text-[var(--primary)] flex items-center justify-center shrink-0",
                    children: /* @__PURE__ */ jsxDEV(row.icon, {
                      size: 21
                    }, undefined, false, undefined, this)
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV("span", {
                    className: "flex-1 font-extrabold",
                    children: row.label
                  }, undefined, false, undefined, this),
                  row.hint && /* @__PURE__ */ jsxDEV("span", {
                    className: "text-sm font-bold text-[var(--muted)]",
                    children: row.hint
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV(ChevronRight, {
                    className: "text-[var(--muted)]"
                  }, undefined, false, undefined, this)
                ]
              }, row.label, true, undefined, this)),
              /* @__PURE__ */ jsxDEV("div", {
                className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm",
                children: [
                  /* @__PURE__ */ jsxDEV("h3", {
                    className: "font-extrabold flex items-center gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV(Bell, {
                        size: 18,
                        className: "text-[var(--primary)]"
                      }, undefined, false, undefined, this),
                      L("Отслеживание цены", "Бааны көзөмөлдөө"),
                      " (",
                      watches.length,
                      ")"
                    ]
                  }, undefined, true, undefined, this),
                  watches.length === 0 && /* @__PURE__ */ jsxDEV("div", {
                    className: "text-center py-2",
                    children: [
                      /* @__PURE__ */ jsxDEV("p", {
                        className: "text-sm text-[var(--muted)]",
                        children: L("Пока ничего не отслеживается", "Азырынча эч нерсе көзөмөлдөнбөйт")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        onClick: () => go("catalog"),
                        className: "mt-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] font-extrabold text-sm",
                        children: L("Выбрать деталь в каталоге", "Каталогдон тетик тандоо")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "space-y-2 mt-2",
                    children: watches.map((w) => {
                      const part = allParts.find((p) => p.id === w.partId);
                      const cur = part ? minPrice(part) : w.lastPrice;
                      return /* @__PURE__ */ jsxDEV("div", {
                        className: "bg-[var(--surface2)] rounded-xl p-3",
                        children: [
                          /* @__PURE__ */ jsxDEV("p", {
                            className: "font-bold text-sm [overflow-wrap:anywhere]",
                            children: w.title
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("p", {
                            className: "text-sm mt-0.5",
                            children: [
                              L("Сейчас", "Азыр"),
                              ": ",
                              /* @__PURE__ */ jsxDEV("b", {
                                className: "text-[var(--primary)]",
                                children: fmt(cur)
                              }, undefined, false, undefined, this),
                              " ",
                              /* @__PURE__ */ jsxDEV("span", {
                                className: "text-[var(--muted)]",
                                children: [
                                  "· ",
                                  L("было при слежении", "көзөмөл башында"),
                                  " ",
                                  fmt(w.basePrice)
                                ]
                              }, undefined, true, undefined, this)
                            ]
                          }, undefined, true, undefined, this),
                          w.droppedTo && /* @__PURE__ */ jsxDEV("p", {
                            className: "mt-1.5",
                            children: /* @__PURE__ */ jsxDEV("span", {
                              className: "inline-flex text-xs font-black bg-[#e2f5ec] text-[var(--green)] px-2.5 py-1 rounded-full",
                              children: [
                                "Баа түштү: ",
                                w.droppedFrom?.toLocaleString("ru-RU"),
                                " -> ",
                                w.droppedTo.toLocaleString("ru-RU"),
                                " сом"
                              ]
                            }, undefined, true, undefined, this)
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV("div", {
                            className: "flex gap-2 mt-2",
                            children: [
                              part && /* @__PURE__ */ jsxDEV("button", {
                                type: "button",
                                onClick: () => {
                                  setOpenPart(part);
                                  setSub("part");
                                  window.scrollTo({ top: 0 });
                                },
                                className: "flex-1 py-2 rounded-lg bg-white font-extrabold text-sm text-[var(--primary)]",
                                children: L("Открыть деталь", "Тетикти ачуу")
                              }, undefined, false, undefined, this),
                              /* @__PURE__ */ jsxDEV("button", {
                                type: "button",
                                onClick: async () => {
                                  setWatches((prev) => prev.filter((x) => x.id !== w.id));
                                  await deleteRec("price_watches", w.id);
                                  showToast(L("Слежение отключено", "Көзөмөл өчүрүлдү"));
                                },
                                className: "flex-1 py-2 rounded-lg bg-[#fde8e8] text-[var(--red)] font-extrabold text-sm",
                                children: L("Отключить слежение", "Көзөмөлдү өчүрүү")
                              }, undefined, false, undefined, this)
                            ]
                          }, undefined, true, undefined, this)
                        ]
                      }, w.id, true, undefined, this);
                    })
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "bg-[var(--surface)] rounded-2xl p-4 shadow-sm",
                children: [
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "font-extrabold flex items-center gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV(ShieldCheck, {
                        size: 18,
                        className: "text-[var(--green)]"
                      }, undefined, false, undefined, this),
                      L("Как это работает", "Бул кантип иштейт")
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("ol", {
                    className: "text-sm text-[var(--muted)] mt-2 space-y-1 list-decimal list-inside",
                    children: [
                      /* @__PURE__ */ jsxDEV("li", {
                        children: L("Добавьте машину в гараж по VIN или вручную", "Машинаны VIN же кол менен гаражга кошуңуз")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("li", {
                        children: L("Сравните оригинал и аналоги у продавцов всего Кыргызстана", "Оригинал менен аналогдорду бүт Кыргызстандын сатуучуларынан салыштырыңыз")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("li", {
                        children: L("Нет детали — оставьте запрос, продавцы ответят ценой", "Тетик жок болсо — суроо таштаңыз, сатуучулар баа менен жооп беришет")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("p", {
                    className: "text-xs text-[var(--muted)] mt-3 flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxDEV(KeyRound, {
                        size: 13
                      }, undefined, false, undefined, this),
                      "Tetik.Car · ",
                      L("Кыргызстан боюнча авто тетиктер", "Кыргызстан боюнча авто тетиктер"),
                      myCity ? ` · ${myCity}` : ""
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this),
      (cityPickerOpen || dataLoaded && !myCity) && /* @__PURE__ */ jsxDEV("div", {
        className: "fixed inset-0 z-[70] overflow-y-auto bg-black/60 pt-[max(1rem,var(--safe-area-inset-top))] pb-0 px-0",
        onClick: () => {
          if (myCity)
            setCityPickerOpen(false);
        },
        children: /* @__PURE__ */ jsxDEV("div", {
          className: "min-h-full flex items-end justify-center",
          children: /* @__PURE__ */ jsxDEV("div", {
            className: "w-full max-w-[520px] bg-[var(--surface)] rounded-t-3xl shadow-xl max-h-[86dvh] flex flex-col",
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxDEV("div", {
                className: "p-4 pb-2 shrink-0",
                children: [
                  /* @__PURE__ */ jsxDEV("div", {
                    className: "flex items-center gap-2",
                    children: [
                      /* @__PURE__ */ jsxDEV("h2", {
                        className: "font-extrabold text-lg flex-1 min-w-0 flex items-center gap-2",
                        children: [
                          /* @__PURE__ */ jsxDEV(MapPin, {
                            className: "text-[var(--primary)] shrink-0"
                          }, undefined, false, undefined, this),
                          L("Ваш город", "Сиздин шаарыңыз")
                        ]
                      }, undefined, true, undefined, this),
                      myCity && /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        "aria-label": L("Закрыть", "Жабуу"),
                        onClick: () => setCityPickerOpen(false),
                        className: "w-9 h-9 rounded-full bg-[var(--surface2)] flex items-center justify-center shrink-0",
                        children: /* @__PURE__ */ jsxDEV(X, {
                          size: 18
                        }, undefined, false, undefined, this)
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV("label", {
                    className: "mt-3 flex items-center gap-2 border border-[var(--line)] rounded-xl px-3 focus-within:border-[var(--primary)]",
                    children: [
                      /* @__PURE__ */ jsxDEV(Search, {
                        size: 17,
                        className: "text-[var(--muted)] shrink-0"
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV("input", {
                        value: cityQuery,
                        onChange: (e) => setCityQuery(e.target.value),
                        placeholder: L("Шаар издөө…", "Шаар издөө…"),
                        className: "flex-1 min-w-0 py-3 outline-none bg-transparent"
                      }, undefined, false, undefined, this),
                      cityQuery && /* @__PURE__ */ jsxDEV("button", {
                        type: "button",
                        "aria-label": "x",
                        onClick: () => setCityQuery(""),
                        children: /* @__PURE__ */ jsxDEV(X, {
                          size: 16
                        }, undefined, false, undefined, this)
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this),
              /* @__PURE__ */ jsxDEV("div", {
                className: "overflow-y-auto px-2 pb-[max(1rem,env(safe-area-inset-bottom))]",
                children: [
                  CITIES.filter((c) => !cityQuery.trim() || (c.name + " " + c.region).toLowerCase().includes(cityQuery.trim().toLowerCase())).map((c) => {
                    const n = allShops.filter((s) => s.enabled && s.city === c.name).length;
                    const sel = myCity === c.name;
                    return /* @__PURE__ */ jsxDEV("button", {
                      type: "button",
                      onClick: () => {
                        setGeoFilter("mine");
                        setGeoSel("");
                        chooseCity(c.name);
                      },
                      className: `w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-left ${sel ? "bg-[#e2f5ec]" : "active:bg-[var(--surface2)]"}`,
                      children: [
                        /* @__PURE__ */ jsxDEV("span", {
                          className: "flex-1 min-w-0",
                          children: [
                            /* @__PURE__ */ jsxDEV("span", {
                              className: "block font-extrabold [overflow-wrap:anywhere]",
                              children: c.name
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV("span", {
                              className: "block text-[11px] font-bold text-[var(--muted)]",
                              children: [
                                c.region ? `${c.region} · ` : "",
                                n,
                                " ",
                                L("магазинов", "дүкөн")
                              ]
                            }, undefined, true, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        sel && /* @__PURE__ */ jsxDEV(Check, {
                          size: 20,
                          className: "text-[var(--green)] shrink-0"
                        }, undefined, false, undefined, this)
                      ]
                    }, c.name, true, undefined, this);
                  }),
                  CITIES.filter((c) => !cityQuery.trim() || (c.name + " " + c.region).toLowerCase().includes(cityQuery.trim().toLowerCase())).length === 0 && /* @__PURE__ */ jsxDEV("p", {
                    className: "text-center text-sm text-[var(--muted)] py-6",
                    children: L("Шаар табылбады", "Шаар табылбады")
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this)
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this),
      lightbox && /* @__PURE__ */ jsxDEV("div", {
        className: "fixed inset-0 z-[60] overflow-y-auto bg-black/92 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4",
        onClick: () => setLightbox(null),
        children: /* @__PURE__ */ jsxDEV("div", {
          className: "min-h-full flex flex-col items-center justify-center gap-3",
          children: [
            /* @__PURE__ */ jsxDEV("img", {
              src: lightbox.items[lightbox.idx].src,
              alt: lightbox.items[lightbox.idx].alt,
              onClick: (e) => e.stopPropagation(),
              className: "max-h-[calc(100dvh-var(--safe-area-inset-top)-9rem)] w-auto max-w-full object-contain bg-white rounded-2xl"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("p", {
              className: "text-white font-bold text-center [overflow-wrap:anywhere]",
              children: lightbox.items[lightbox.idx].alt
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV("div", {
              className: "flex items-center gap-2",
              onClick: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  "aria-label": L("Назад", "Артка"),
                  disabled: lightbox.items.length < 2,
                  onClick: () => setLightbox({ ...lightbox, idx: (lightbox.idx - 1 + lightbox.items.length) % lightbox.items.length }),
                  className: "w-11 h-11 rounded-xl bg-white font-extrabold flex items-center justify-center disabled:opacity-40",
                  children: /* @__PURE__ */ jsxDEV(ChevronLeft, {
                    size: 20
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("b", {
                  className: "text-white whitespace-nowrap",
                  children: [
                    lightbox.idx + 1,
                    " / ",
                    lightbox.items.length
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  "aria-label": L("Вперёд", "Алдыга"),
                  disabled: lightbox.items.length < 2,
                  onClick: () => setLightbox({ ...lightbox, idx: (lightbox.idx + 1) % lightbox.items.length }),
                  className: "w-11 h-11 rounded-xl bg-white font-extrabold flex items-center justify-center disabled:opacity-40",
                  children: /* @__PURE__ */ jsxDEV(ChevronRight, {
                    size: 20
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("button", {
                  type: "button",
                  onClick: () => setLightbox(null),
                  className: "inline-flex items-center gap-1.5 bg-white font-extrabold px-5 py-3 rounded-xl",
                  children: [
                    /* @__PURE__ */ jsxDEV(X, {
                      size: 17
                    }, undefined, false, undefined, this),
                    L("Закрыть", "Жабуу")
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      }, undefined, false, undefined, this),
      toast && /* @__PURE__ */ jsxDEV("div", {
        className: "fixed left-1/2 -translate-x-1/2 bottom-24 z-50 max-w-[92vw] bg-[var(--ink)] text-white font-bold text-sm px-4 py-3 rounded-2xl shadow-lg text-center [overflow-wrap:anywhere]",
        children: toast
      }, undefined, false, undefined, this),
      /* @__PURE__ */ jsxDEV("nav", {
        className: "fixed bottom-0 left-1/2 -translate-x-1/2 z-40 w-full max-w-[520px] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]",
        children: /* @__PURE__ */ jsxDEV("div", {
          className: "bg-[var(--surface)] rounded-3xl shadow-[0_8px_30px_rgba(10,26,51,0.18)] border border-[var(--line)] grid grid-cols-5 p-1.5",
          children: nav.map(([v, label, Icon]) => {
            const active = view === v && !sub;
            return /* @__PURE__ */ jsxDEV("button", {
              type: "button",
              onClick: () => go(v),
              className: `relative flex flex-col items-center gap-0.5 py-2 rounded-2xl text-[11px] font-extrabold ${active ? "bg-[var(--primary)] text-white" : "text-[var(--muted)]"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Icon, {
                  size: 21,
                  strokeWidth: active ? 2.4 : 2
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV("span", {
                  className: "leading-none",
                  children: label
                }, undefined, false, undefined, this),
                v === "cart" && cartCount > 0 && /* @__PURE__ */ jsxDEV("span", {
                  className: "absolute top-1 right-2 min-w-5 h-5 px-1 rounded-full bg-[var(--accent)] text-[var(--ink)] text-[11px] font-black flex items-center justify-center",
                  children: cartCount
                }, undefined, false, undefined, this)
              ]
            }, v, true, undefined, this);
          })
        }, undefined, false, undefined, this)
      }, undefined, false, undefined, this)
    ]
  }, undefined, true, undefined, this);
}
export {
  App as default
};

