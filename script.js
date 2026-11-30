const distances = {
    chita:       { chita: 50,   irkutsk: 1100, novosibirsk: 2950, moscow: 6200, vladivostok: 2900 },
    irkutsk:     { chita: 1100, irkutsk: 50,   novosibirsk: 1850, moscow: 5100, vladivostok: 4000 },
    novosibirsk: { chita: 2950, irkutsk: 1850, novosibirsk: 50,   moscow: 3350, vladivostok: 5850 },
    moscow:      { chita: 6200, irkutsk: 5100, novosibirsk: 3350, moscow: 50,   vladivostok: 9100 },
    vladivostok: { chita: 2900, irkutsk: 4000, novosibirsk: 5850, moscow: 9100, vladivostok: 50   }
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

const resDistanceEl = document.getElementById('res-distance');
const resDaysEl = document.getElementById('res-days');
const resPriceEl = document.getElementById('res-price');
const orderBtn = document.getElementById('order-btn');
const orderMsg = document.getElementById('order-msg');

function calculateDelivery() {
    const from = cityFromEl.value;
    const to = cityToEl.value;
    let weight = parseFloat(weightEl.value);

    if (isNaN(weight) || weight < 1) {
        weight = 1;
    }

    const dist = distances[from][to];
    const mult = tariffMultipliers[tariffEl.value];

    const basePrice = 450 + (dist * weight * 0.12);
    const finalPrice = Math.round(basePrice * mult);

    let minDays = Math.max(1, Math.ceil(dist / 700));
    if (tariffEl.value === 'express') {
        minDays = Math.max(1, Math.ceil(minDays * 0.6));
    }
    const maxDays = minDays + 2;

    resDistanceEl.textContent = dist.toLocaleString('ru-RU') + ' км';
    resDaysEl.textContent = (from === to) ? '1 день (по городу)' : `${minDays}–${maxDays} дн.`;
    resPriceEl.textContent = finalPrice.toLocaleString('ru-RU') + ' ₽';
    orderMsg.textContent = '';
}

cityFromEl.addEventListener('change', calculateDelivery);
cityToEl.addEventListener('change', calculateDelivery);
weightEl.addEventListener('input', calculateDelivery);
tariffEl.addEventListener('change', calculateDelivery);

orderBtn.addEventListener('click', () => {
    const track = Math.floor(10000 + Math.random() * 90000);
    orderMsg.textContent = `✅ Заявка принята! Предварительный трек-номер: №${track}`;
});

calculateDelivery();
