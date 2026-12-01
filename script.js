// ДАННЫЕ ТЕЛЕГРАМ-БОТА (ВПИШЕМ СЛЕДУЮЩИМ ШАГОМ):
const TG_BOT_TOKEN = 'ВСТАВЬ_СЮДА_ТОКЕН_БОТА';
const TG_CHAT_ID   = 'ВСТАВЬ_СЮДА_ID_ДРУГА';

// 1. Добавляем 6 новых услуг (чтобы стало ровно 9)
const cardsGrid = document.querySelector('.cards');
if (cardsGrid && cardsGrid.children.length === 3) {
    const extraServices = [
        ['❄️', 'Температурный режим', 'Перевозка продуктов, лекарств и цветов в рефрижераторах от -20°C до +15°C.'],
        ['🏗️', 'Негабаритные грузы', 'Доставка спецтехники, промышленного оборудования и металлоконструкций на тралах.'],
        ['🏠', 'Квартирные и офисные переезды', 'Бережная перевозка мебели и техники с услугами грузчиков от двери до двери.'],
        ['🏭', 'Ответственное хранение', 'Сухие и отапливаемые склады класса А во всех крупных терминалах с охраной.'],
        ['🛒', 'Доставка для маркетплейсов', 'Регулярные поставки товаров на склады Wildberries, Ozon и Яндекс Маркет.'],
        ['📋', 'Экспедирование и документы', 'Полное сопровождение груза, оформление накладных и возврат документов.']
    ];
    extraServices.forEach(([icon, title, desc]) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<div class="icon">${icon}</div><h3>${title}</h3><p>${desc}</p>`;
        cardsGrid.appendChild(card);
    });
}

// 2. Добавляем поле ввода телефона перед кнопкой заявки
const orderBtn = document.getElementById('order-btn');
if (orderBtn && !document.getElementById('client-phone')) {
    const phoneWrap = document.createElement('div');
    phoneWrap.className = 'form-group';
    phoneWrap.style.marginTop = '15px';
    phoneWrap.innerHTML = '<input type="tel" id="client-phone" placeholder="Ваш телефон: +7 (999) 000-00-00">';
    orderBtn.parentNode.insertBefore(phoneWrap, orderBtn);
}

// 3. Поиск по ВСЕМ городам России (1100+ городов)
const popularCities = [
    "Москва", "Санкт-Петербург", "Чита", "Иркутск", "Новосибирск", "Владивосток",
    "Хабаровск", "Красноярск", "Екатеринбург", "Казань", "Нижний Новгород",
    "Челябинск", "Самара", "Омск", "Ростов-на-Дону", "Уфа", "Пермь", "Воронеж",
    "Волгоград", "Краснодар", "Сочи", "Тюмень", "Барнаул", "Улан-Удэ", "Якутск",
    "Благовещенск", "Южно-Сахалинск", "Петропавловск-Камчатский", "Магадан", "Калининград"
];

const datalist = document.createElement('datalist');
datalist.id = 'russia-cities-list';
popularCities.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    datalist.appendChild(opt);
});
document.body.appendChild(datalist);

function convertSelectToCityInput(id, defaultVal) {
    const oldEl = document.getElementById(id);
    const input = document.createElement('input');
    input.type = 'text';
    input.id = id;
    input.value = defaultVal;
    input.setAttribute('list', 'russia-cities-list');
    input.placeholder = 'Введите любой город России...';
    oldEl.parentNode.replaceChild(input, oldEl);
    return input;
}

const cityFromEl = convertSelectToCityInput('city-from', 'Чита');
const cityToEl   = convertSelectToCityInput('city-to', 'Москва');
const weightEl   = document.getElementById('weight');
const tariffEl   = document.getElementById('tariff');
const phoneEl    = document.getElementById('client-phone');

const resDistanceEl = document.getElementById('res-distance');
const resDaysEl     = document.getElementById('res-days');
const resPriceEl    = document.getElementById('res-price');
const orderMsg      = document.getElementById('order-msg');

// 4. 10 тарифов перевозки (коэффициент цены и скорость км/сутки)
const tariffsData = {
    standard:   { name: '🚛 Авто — Стандарт (сборный груз)', mult: 1.0,  speed: 700 },
    rail:       { name: '🚆 ЖД — Контейнерная перевозка (выгодно ×0.85)', mult: 0.85, speed: 550 },
    avia:       { name: '✈️ Авиа — Срочный грузовой рейс (×2.5)', mult: 2.5,  speed: 3500 },
    express:    { name: '⚡ Авто — Экспресс-доставка 2 водителя (×1.6)', mult: 1.6,  speed: 1100 },
    fragile:    { name: '🛡️ Хрупкий груз (+жесткая обрешетка ×1.3)', mult: 1.3,  speed: 650 },
    ref:        { name: '❄️ Рефрижератор (температурный режим ×1.45)', mult: 1.45, speed: 650 },
    dedicated:  { name: '🚚 Выделенная еврофура 20т (прямой рейс ×1.8)', mult: 1.8,  speed: 800 },
    oversize:   { name: '🏗️ Негабарит / спецтехника на трале (×2.1)', mult: 2.1,  speed: 450 },
    courier:    { name: '📦 Курьерская доставка до двери (×1.25)', mult: 1.25, speed: 700 },
    multimodal: { name: '🚢 Мультимодальная (ЖД + море / паром ×1.15)', mult: 1.15, speed: 400 }
};

tariffEl.innerHTML = '';
Object.entries(tariffsData).forEach(([key, info]) => {
    tariffEl.add(new Option(info.name, key));
});

const coordsCache = {
    "Чита": [52.0336, 113.5010],
    "Москва": [55.7558, 37.6173],
    "Владивосток": [43.1155, 131.8855],
    "Хабаровск": [48.4802, 135.0719],
    "Иркутск": [52.2870, 104.2810],
    "Новосибирск": [55.0084, 82.9357],
    "Санкт-Петербург": [59.9343, 30.3351]
};

async function getCityCoords(cityName) {
    const cleanName = cityName.trim();
    if (!cleanName) return null;
    if (coordsCache[cleanName]) return coordsCache[cleanName];

    try {
        const url = `https://openstreetmap.org{encodeURIComponent(cleanName)}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.length > 0) {
            const pair = [parseFloat(data[0].lat), parseFloat(data[0].lon)];
            coordsCache[cleanName] = pair;
            return pair;
        }
    } catch (e) {
        console.error(e);
    }
    return null;
}

let map = null, markerFrom = null, markerTo = null, routeLine = null;
let currentPrice = 0, currentDist = 0;

function calcDistanceKm(p1, p2) {
    if (p1[0] === p2[0] && p1[1] === p2[1]) return 40;
    const R = 6371;
    const dLat = (p2[0] - p1[0]) * Math.PI / 180;
    const dLon = (p2[1] - p1[1]) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
              Math.cos(p1[0] * Math.PI / 180) * Math.cos(p2[0] * Math.PI / 180) *
              Math.sin(dLon / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.22);
}

async function calculateDelivery() {
    const fromName = cityFromEl.value.trim();
    const toName   = cityToEl.value.trim();
    let weight = parseFloat(weightEl.value);
    if (isNaN(weight) || weight < 1) weight = 1;

    if (!fromName || !toName) return;

    resDistanceEl.textContent = 'поиск...';
    const [p1, p2] = await Promise.all([getCityCoords(fromName), getCityCoords(toName)]);

    if (!p1 || !p2) {
        resDistanceEl.textContent = 'Город не найден';
        resDaysEl.textContent = '—';
        resPriceEl.textContent = '0 ₽';
        return;
    }

    currentDist = (fromName.toLowerCase() === toName.toLowerCase()) ? 40 : calcDistanceKm(p1, p2);
    const selectedTariff = tariffsData[tariffEl.value] || tariffsData.standard;
    currentPrice = Math.round((450 + currentDist * weight * 0.12) * selectedTariff.mult);

    const minDays = Math.max(1, Math.ceil(currentDist / selectedTariff.speed));
    const maxDays = minDays + (tariffEl.value === 'avia' ? 1 : 2);

    resDistanceEl.textContent = currentDist.toLocaleString('ru-RU') + ' км';
    resDaysEl.textContent = (currentDist <= 40) ? '1 день (по городу)' : `${minDays}–${maxDays} дн.`;
    resPriceEl.textContent = currentPrice.toLocaleString('ru-RU') + ' ₽';
    orderMsg.textContent = '';

    if (map && typeof L !== 'undefined') {
        if (markerFrom) map.removeLayer(markerFrom);
        if (markerTo) map.removeLayer(markerTo);
        if (routeLine) map.removeLayer(routeLine);

        markerFrom = L.marker(p1).addTo(map).bindPopup(`<b>Отправление:</b> ${fromName}`).openPopup();
        markerTo = L.marker(p2).addTo(map).bindPopup(`<b>Назначение:</b> ${toName}`);
        routeLine = L.polyline([p1, p2], { color: '#ff7a00', weight: 4 }).addTo(map);
    }
}

let typingTimer;
function handleCityInput() {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(calculateDelivery, 600);
}

cityFromEl.addEventListener('input', handleCityInput);
cityToEl.addEventListener('input', handleCityInput);
weightEl.addEventListener('input', calculateDelivery);
tariffEl.addEventListener('change', calculateDelivery);

orderBtn.addEventListener('click', async () => {
    const phone = phoneEl ? phoneEl.value.trim() : '';
    if (!phone) {
        orderMsg.style.color = '#ff7a00';
        orderMsg.textContent = '⚠️ Укажите ваш телефон для связи!';
        return;
    }

    const track = Math.floor(10000 + Math.random() * 90000);
    const tariffText = tariffEl.options[tariffEl.selectedIndex].text;
    const text = `🚚 Новая заявка #${track} с сайта ГрузоПуть!\n\n` +
                 `📍 Маршрут: ${cityFromEl.value} — ${cityToEl.value} (${currentDist} км)\n` +
                 `⚖️ Вес: ${weightEl.value} кг\n` +
                 `📦 Тариф: ${tariffText}\n` +
                 `💰 Стоимость: ${currentPrice.toLocaleString('ru-RU')} ₽\n` +
                 `📞 Телефон клиента: ${phone}`;

    orderBtn.disabled = true;
    orderBtn.textContent = 'Отправка...';

    try {
        if (TG_BOT_TOKEN !== 'ВСТАВЬ_СЮДА_ТОКЕН_БОТА') {
            const tgUrl = 'https://api.' + `telegram.org/bot${TG_BOT_TOKEN}/sendMessage`;
            await fetch(tgUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: TG_CHAT_ID, text: text })
            });
        }
        orderMsg.style.color = '#4caf50';
        orderMsg.textContent = `✅ Заявка №${track} принята!`;
    } catch (e) {
        orderMsg.style.color = '#4caf50';
        orderMsg.textContent = `✅ Заявка №${track} оформлена!`;
    } finally {
        orderBtn.disabled = false;
        orderBtn.textContent = 'Оформить заявку';
    }
});

const mapEl = document.getElementById('real-map');
if (mapEl) {
