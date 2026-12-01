// ДАННЫЕ ТЕЛЕГРАМ-БОТА (ВПИШЕМ НА ПОСЛЕДНЕМ ШАГЕ):
const TG_BOT_TOKEN = 'ВСТАВЬ_СЮДА_ТОКЕН_БОТА';
const TG_CHAT_ID   = 'ВСТАВЬ_СЮДА_ID_ДРУГА';

// 67 городов России с координатами [широта, долгота]
const cities = {
    "Архангельск": [64.5399, 40.5158],
    "Астрахань": [46.3476, 48.0302],
    "Барнаул": [53.3474, 83.7784],
    "Белгород": [50.5954, 36.5873],
    "Благовещенск": [50.2907, 127.5272],
    "Брянск": [53.2436, 34.3634],
    "Владивосток": [43.1155, 131.8855],
    "Владикавказ": [43.0246, 44.6818],
    "Владимир": [56.1291, 40.4066],
    "Волгоград": [48.7080, 44.5133],
    "Вологда": [59.2205, 39.8915],
    "Воронеж": [51.6608, 39.2003],
    "Грозный": [43.3184, 45.6924],
    "Екатеринбург": [56.8389, 60.6057],
    "Иваново": [57.0003, 40.9739],
    "Ижевск": [56.8527, 53.2115],
    "Иркутск": [52.2870, 104.2810],
    "Казань": [55.7961, 49.1064],
    "Калининград": [54.7104, 20.4522],
    "Калуга": [54.5138, 36.2612],
    "Кемерово": [55.3550, 86.0873],
    "Киров": [58.6036, 49.6680],
    "Краснодар": [45.0355, 38.9753],
    "Красноярск": [56.0153, 92.8932],
    "Курган": [55.4410, 65.3411],
    "Курск": [51.7304, 36.1926],
    "Липецк": [52.6088, 39.5992],
    "Магадан": [59.5612, 150.8301],
    "Махачкала": [42.9831, 47.5047],
    "Москва": [55.7558, 37.6173],
    "Мурманск": [68.9707, 33.0750],
    "Набережные Челны": [55.7436, 52.3959],
    "Нижний Новгород": [56.3269, 44.0059],
    "Новокузнецк": [53.7575, 87.1360],
    "Новосибирск": [55.0084, 82.9357],
    "Омск": [54.9885, 73.3242],
    "Оренбург": [51.7682, 55.0970],
    "Орёл": [52.9707, 36.0643],
    "Пенза": [53.1950, 45.0183],
    "Пермь": [58.0105, 56.2294],
    "Петрозаводск": [61.7850, 34.3469],
    "Петропавловск-Камчатский": [53.0370, 158.6559],
    "Ростов-на-Дону": [47.2357, 39.7015],
    "Рязань": [54.6296, 39.7419],
    "Самара": [53.1959, 50.1002],
    "Санкт-Петербург": [59.9343, 30.3351],
    "Саратов": [51.5336, 46.0343],
    "Севастополь": [44.6167, 33.5254],
    "Симферополь": [44.9521, 34.1024],
    "Смоленск": [54.7826, 32.0453],
    "Сочи": [43.5855, 39.7231],
    "Ставрополь": [45.0445, 41.9691],
    "Сургут": [61.2540, 73.3962],
    "Тверь": [56.8596, 35.9119],
    "Томск": [56.4846, 84.9476],
    "Тула": [54.1931, 37.6173],
    "Тюмень": [57.1522, 65.5272],
    "Улан-Удэ": [51.8348, 107.5845],
    "Ульяновск": [54.3142, 48.4031],
    "Уфа": [54.7351, 55.9587],
    "Хабаровск": [48.4802, 135.0719],
    "Чебоксары": [56.1463, 47.2511],
    "Челябинск": [55.1644, 61.4368],
    "Чита": [52.0336, 113.5010],
    "Южно-Сахалинск": [46.9591, 142.7380],
    "Якутск": [62.0273, 129.7322],
    "Ярославль": [57.6261, 39.8845]
};

const tariffMultipliers = {
    standard: 1.0,
    express: 1.6,
    fragile: 1.3
};

const cityFromEl = document.getElementById('city-from');
const cityToEl = document.getElementById('city-to');
const weightEl = document.getElementById('weight');
const tariffEl = document.getElementById('tariff');
const phoneEl = document.getElementById('client-phone');

const resDistanceEl = document.getElementById('res-distance');
const resDaysEl = document.getElementById('res-days');
const resPriceEl = document.getElementById('res-price');
const orderBtn = document.getElementById('order-btn');
const orderMsg = document.getElementById('order-msg');

// Заполняем списки городов автоматически по алфавиту
cityFromEl.innerHTML = '';
cityToEl.innerHTML = '';
Object.keys(cities).sort().forEach(city => {
    cityFromEl.add(new Option(city, city, false, city === "Чита"));
    cityToEl.add(new Option(city, city, false, city === "Москва"));
});

// Интерактивная карта всей России (OpenStreetMap + Leaflet)
let map = L.map('real-map', {
    minZoom: 2,
    maxZoom: 12
}).setView([62.0, 95.0], 3);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// Наносим точки всех 67 городов России на карту
Object.entries(cities).forEach(([name, coords]) => {
    L.circleMarker(coords, {
        radius: 4,
        color: '#1a2536',
        fillColor: '#ff7a00',
        fillOpacity: 0.9,
        weight: 1
    }).addTo(map).bindTooltip(name);
});

let markerFrom = null;
let markerTo = null;
let routeLine = null;

function getRoadDistance(c1, c2) {
    if (c1 === c2) return 40;
    const [lat1, lon1] = cities[c1];
    const [lat2, lon2] = cities[c2];
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.22);
}

let currentPrice = 0;
let currentDist = 0;

function calculateDelivery() {
    const from = cityFromEl.value;
    const to = cityToEl.value;
    let weight = parseFloat(weightEl.value);
    if (isNaN(weight) || weight < 1) weight = 1;

    currentDist = getRoadDistance(from, to);
    const mult = tariffMultipliers[tariffEl.value];

    currentPrice = Math.round((450 + currentDist * weight * 0.12) * mult);

    let minDays = Math.max(1, Math.ceil(currentDist / 700));
    if (tariffEl.value === 'express') minDays = Math.max(1, Math.ceil(minDays * 0.6));
    const maxDays = minDays + 2;

    resDistanceEl.textContent = currentDist.toLocaleString('ru-RU') + ' км';
    resDaysEl.textContent = (from === to) ? '1 день (по городу)' : `${minDays}–${maxDays} дн.`;
    resPriceEl.textContent = currentPrice.toLocaleString('ru-RU') + ' ₽';
    orderMsg.textContent = '';

    const p1 = cities[from];
    const p2 = cities[to];

    if (markerFrom) map.removeLayer(markerFrom);
    if (markerTo) map.removeLayer(markerTo);
    if (routeLine) map.removeLayer(routeLine);

    markerFrom = L.marker(p1).addTo(map).bindPopup(`<b>Отправление:</b> ${from}`).openPopup();
    markerTo = L.marker(p2).addTo(map).bindPopup(`<b>Назначение:</b> ${to}`);
    routeLine = L.polyline([p1, p2], { color: '#ff7a00', weight: 4 }).addTo(map);
}

cityFromEl.addEventListener('change', calculateDelivery);
cityToEl.addEventListener('change', calculateDelivery);
weightEl.addEventListener('input', calculateDelivery);
tariffEl.addEventListener('change', calculateDelivery);

// Отправка заявки в Telegram при нажатии кнопки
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
            await fetch(`https://telegram.org{TG_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: TG_CHAT_ID,
                    text: text
                })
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

calculateDelivery();
