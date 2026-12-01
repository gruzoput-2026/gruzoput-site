(function() {
    var raw = "Абакан:53.72,91.44|Агинское:51.11,114.53|Алейск:54.88,82.09|Ангарск:52.54,103.88|Артем:43.35,132.18|Архангельск:64.54,40.52|Астрахань:46.35,48.03|Ачинск:56.27,90.50|Балаково:52.00,47.80|Балей:51.58,116.63|Барнаул:53.35,83.77|Белгород:50.60,36.59|Бийск:52.54,85.21|Биробиджан:48.79,132.92|Благовещенск:50.29,127.53|Борзя:50.38,116.52|Братск:56.15,101.63|Брянск:53.24,34.36|Великий Новгород:58.52,31.27|Владивосток:43.12,131.89|Владикавказ:43.02,44.68|Владимир:56.13,40.41|Волгоград:48.71,44.51|Волжский:48.79,44.75|Вологда:59.22,39.89|Воронеж:51.67,39.18|Горно-Алтайск:51.95,85.96|Грозный:43.32,45.70|Дарасун:51.65,113.97|Дзержинск:56.24,43.46|Екатеринбург:56.84,60.61|Железногорск:56.25,93.53|Забайкальск:49.64,117.32|Заиграево:51.78,107.60|Зеленогорск:56.11,94.59|Зима:53.92,102.04|Иваново:57.00,40.97|Ижевск:56.85,53.20|Иркутск:52.29,104.31|Йошкар-Ола:56.63,47.89|Казань:55.80,49.11|Калининград:54.71,20.45|Калуга:54.51,36.26|Каменск-Уральский:56.42,61.93|Канск:56.20,95.72|Карымское:51.61,114.34|Кемерово:55.35,86.09|Киров:58.60,49.67|Киселевск:53.99,86.64|Комсомольск-на-Амуре:50.55,137.01|Кострома:57.77,40.93|Краснодар:45.04,38.98|Краснокаменск:50.10,118.04|Красноярск:56.02,92.89|Курган:55.44,65.34|Курск:51.73,36.19|Кызыл:51.72,94.45|Ленинск-Кузнецкий:54.66,86.16|Лесосибирск:58.23,92.48|Липецк:52.61,39.60|Магадан:59.56,150.83|Магнитогорск:53.41,58.98|Майкоп:44.61,40.10|Махачкала:42.98,47.50|Междуреченск:53.68,88.07|Минусинск:53.71,91.68|Могоча:53.73,119.76|Москва:55.76,37.62|Мурманск:68.96,33.08|Набережные Челны:55.74,52.40|Назарово:56.00,90.39|Нальчик:43.48,43.61|Находка:42.82,132.87|Нерчинск:51.98,116.58|Нижневартовск:60.94,76.56|Нижнекамск:55.64,51.82|Нижнеудинск:54.90,99.02|Нижний Новгород:56.33,44.01|Нижний Тагил:57.92,59.97|Новокузнецк:53.76,87.12|Новороссийск:44.72,37.77|Новосибирск:55.01,82.94|Новый Уренгой:66.08,76.68|Норильск:69.35,88.19|Омск:54.99,73.32|Орел:52.97,36.06|Оренбург:51.77,55.10|Орск:51.20,58.56|Пенза:53.20,45.02|Пермь:58.01,56.25|Петровск-Забайкальский:51.28,108.84|Петрозаводск:61.79,34.35|Петропавловск-Камчатский:53.02,158.64|Прокопьевск:53.89,86.71|Псков:57.82,28.33|Ростов-на-Дону:47.24,39.70|Рубцовск:51.50,81.20|Рыбинск:58.05,38.84|Рязань:54.63,39.74|Самара:53.20,50.10|Санкт-Петербург:59.93,30.34|Саранск:54.19,45.18|Саратов:51.53,46.03|Саянск:54.10,102.16|Северодвинск:64.56,39.83|Смоленск:54.78,32.05|Сочи:43.59,39.72|Сретенск:52.24,117.71|Ставрополь:45.04,41.97|Старый Оскол:51.30,37.84|Стерлитамак:53.63,55.95|Сургут:61.25,73.40|Сыктывкар:61.67,50.84|Таганрог:47.21,38.92|Тайшет:55.93,98.00|Тамбов:52.72,41.45|Тверь:56.86,35.92|Тольятти:53.51,49.42|Томск:56.48,84.95|Тула:54.19,37.62|Тулун:54.56,100.57|Тюмень:57.15,65.53|Улан-Удэ:51.83,107.58|Ульяновск:54.31,48.40|Усолье-Сибирское:52.75,103.64|Уссурийск:43.80,131.95|Усть-Илимск:58.00,102.66|Уфа:54.74,55.97|Хабаровск:48.48,135.07|Ханты-Мансийск:61.00,69.00|Хилок:51.36,110.46|Чебоксары:56.15,47.25|Челябинск:55.16,61.44|Черемхово:53.15,103.07|Череповец:59.12,37.90|Черкесск:44.23,42.05|Чернышевск:52.52,117.01|Чита:52.03,113.50|Шахты:47.71,40.21|Шелехов:52.21,104.09|Шилка:51.85,116.03|Элиста:46.31,44.26|Энгельс:51.49,46.12|Южно-Сахалинск:46.96,142.74|Юрга:55.72,84.90|Якутск:62.04,129.68|Ярославль:57.63,39.87|Ясногорск:50.86,115.69";

    var fSel = document.getElementById("c-from");
    var tSel = document.getElementById("c-to");
    var tariffSel = document.getElementById("tariff");
    var tariffCards = document.querySelectorAll(".tariff-card");
    var mapBox = document.getElementById("real-map");
    if (mapBox) mapBox.style.background = "#0f172a";

    var items = raw.split("|");
    var cities = {};
    for (var i = 0; i < items.length; i++) {
        var pair = items.slice(i, i + 1).join("").split(":");
        var name = pair.slice(0, 1).join("");
        var coords = pair.slice(1, 2).join("").split(",");
        cities[name] = { lat: Number(coords.slice(0, 1).join("")), lon: Number(coords.slice(1, 2).join("")) };
        if (fSel) fSel.add(new Option(name, name, false, name === "Чита"));
        if (tSel) tSel.add(new Option(name, name, false, name === "Москва"));
    }

    tariffCards.forEach(function(card) {
        card.onclick = function() {
            tariffSel.value = card.getAttribute("data-tariff");
            tariffCards.forEach(function(c) { c.classList.remove("active"); });
            card.classList.add("active");
            calc();
            document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
        };
    });

    if (tariffSel) {
        tariffSel.onchange = function() {
            tariffCards.forEach(function(c) { c.classList.toggle("active", c.getAttribute("data-tariff") === tariffSel.value); });
            calc();
        };
    }

    function toXY(lat, lon) {
        return { x: Math.round(((lon - 19) / 151) * 920 + 40), y: Math.round(410 - ((lat - 41) / 31) * 370) };
    }

    function drawMap(c1, c2, p1, p2, dist, price) {
        if (!mapBox) return;
        var pt1 = toXY(p1.lat, p1.lon), pt2 = toXY(p2.lat, p2.lon), dots = "";
        for (var k in cities) {
            var pt = toXY(cities[k].lat, cities[k].lon);
            dots += '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="2.5" fill="#475569"/>';
        }
        var midX = (pt1.x + pt2.x) / 2, midY = Math.min(pt1.y, pt2.y) - 35;
        var pathD = "M " + pt1.x + " " + pt1.y + " Q " + midX + " " + midY + " " + pt2.x + " " + pt2.y;
        mapBox.innerHTML =
            '<svg viewBox="0 0 1000 450" style="width:100%;height:100%;display:block;">' +
            '<rect width="1000" height="450" fill="#0f172a"/>' + dots +
            (c1 !== c2 ? '<path d="' + pathD + '" fill="none" stroke="#f97316" stroke-width="4" stroke-dasharray="8,5"/>' : '') +
            '<circle cx="' + pt1.x + '" cy="' + pt1.y + '" r="7" fill="#f97316" stroke="#fff" stroke-width="2"/>' +
            '<text x="' + pt1.x + '" y="' + (pt1.y - 12) + '" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">' + c1 + '</text>' +
            (c1 !== c2 ? '<circle cx="' + pt2.x + '" cy="' + pt2.y + '" r="7" fill="#38bdf8" stroke="#fff" stroke-width="2"/>' +
            '<text x="' + pt2.x + '" y="' + (pt2.y - 12) + '" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">' + c2 + '</text>' : '') +
            '<rect x="20" y="385" width="460" height="45" rx="8" fill="#1e293b" stroke="#334155"/>' +
            '<text x="35" y="413" fill="#f8fafc" font-size="15" font-weight="bold">Маршрут: ' + c1 + ' → ' + c2 + ' | ' + dist + ' | ' + price + '</text></svg>';
    }

    function calc() {
        if (!fSel || !tSel) return;
        var c1 = fSel.value, c2 = tSel.value, p1 = cities[c1], p2 = cities[c2];
        var w = Math.max(1, Number(document.getElementById("weight").value) || 1);
        var m = Number(tariffSel.value) || 1;
        document.getElementById("r-route").textContent = c1 + " → " + c2;

        var distText = "", priceText = "";
        if (c1 === c2) {
            distText = "По городу";
            priceText = Math.round((600 + w * 15) * m).toLocaleString("ru-RU") + " ₽";
            document.getElementById("r-dist").textContent = distText;
            document.getElementById("r-days").textContent = "1 дн.";
            document.getElementById("r-price").textContent = priceText;
        } else {
            var R = 6371, dLat = (p2.lat - p1.lat) * Math.PI / 180, dLon = (p2.lon - p1.lon) * Math.PI / 180;
            var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(p1.lat * Math.PI / 180) * Math.cos(p2.lat * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
            var d = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.25);
            var dm = Math.max(1, Math.ceil(d / (m === 1.7 ? 1400 : (m === 0.9 ? 600 : 750))));
            distText = d.toLocaleString("ru-RU") + " км";
            priceText = Math.round((900 + d * 0.48 * Math.pow(w, 0.75)) * m).toLocaleString("ru-RU") + " ₽";
            document.getElementById("r-dist").textContent = distText;
            document.getElementById("r-days").textContent = dm + "–" + (dm + 2) + " дн.";
            document.getElementById("r-price").textContent = priceText;
        }
        var msgEl = document.getElementById("order-msg");
        if (msgEl) msgEl.textContent = "";
        drawMap(c1, c2, p1, p2, distText, priceText);
    }

    if (fSel) fSel.onchange = calc;
    if (tSel) tSel.onchange = calc;
    var wEl = document.getElementById("weight");
    if (wEl) wEl.oninput = calc;
    var btnEl = document.getElementById("order-btn");
    if (btnEl) {
        btnEl.onclick = function() {
            var phEl = document.getElementById("phone");
            var phone = phEl ? (phEl.value.trim() || "не указан") : "не указан";
            var msgEl = document.getElementById("order-msg");
            if (msgEl) msgEl.textContent = "✅ Заявка " + fSel.value + " → " + tSel.value + " (" + document.getElementById("r-price").textContent + ", тел: " + phone + ") принята!";
        };
    }

    calc();
})();
