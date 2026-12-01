(function() {
    const cities = {
        "Абакан":{lat:53.72,lon:91.44},"Агинское":{lat:51.11,lon:114.53},"Алейск":{lat:54.88,lon:82.09},"Ангарск":{lat:52.54,lon:103.88},
        "Артем":{lat:43.35,lon:132.18},"Архангельск":{lat:64.54,lon:40.52},"Астрахань":{lat:46.35,lon:48.03},"Ачинск":{lat:56.27,lon:90.50},
        "Балаково":{lat:52.00,lon:47.80},"Балей":{lat:51.58,lon:116.63},"Барнаул":{lat:53.35,lon:83.77},"Белгород":{lat:50.60,lon:36.59},
        "Бийск":{lat:52.54,lon:85.21},"Биробиджан":{lat:48.79,lon:132.92},"Благовещенск":{lat:50.29,lon:127.53},"Борзя":{lat:50.38,lon:116.52},
        "Братск":{lat:56.15,lon:101.63},"Брянск":{lat:53.24,lon:34.36},"Великий Новгород":{lat:58.52,lon:31.27},"Владивосток":{lat:43.12,lon:131.89},
        "Владикавказ":{lat:43.02,lon:44.68},"Владимир":{lat:56.13,lon:40.41},"Волгоград":{lat:48.71,lon:44.51},"Волжский":{lat:48.79,lon:44.75},
        "Вологда":{lat:59.22,lon:39.89},"Воронеж":{lat:51.67,lon:39.18},"Горно-Алтайск":{lat:51.95,lon:85.96},"Грозный":{lat:43.32,lon:45.70},
        "Дарасун":{lat:51.65,lon:113.97},"Дзержинск":{lat:56.24,lon:43.46},"Екатеринбург":{lat:56.84,lon:60.61},"Железногорск":{lat:56.25,lon:93.53},
        "Забайкальск":{lat:49.64,lon:117.32},"Заиграево":{lat:51.78,lon:107.60},"Зеленогорск":{lat:56.11,lon:94.59},"Зима":{lat:53.92,lon:102.04},
        "Иваново":{lat:57.00,lon:40.97},"Ижевск":{lat:56.85,lon:53.20},"Иркутск":{lat:52.29,lon:104.31},"Йошкар-Ола":{lat:56.63,lon:47.89},
        "Казань":{lat:55.80,lon:49.11},"Калининград":{lat:54.71,lon:20.45},"Калуга":{lat:54.51,lon:36.26},"Каменск-Уральский":{lat:56.42,lon:61.93},
        "Канск":{lat:56.20,lon:95.72},"Карымское":{lat:51.61,lon:114.34},"Кемерово":{lat:55.35,lon:86.09},"Киров":{lat:58.60,lon:49.67},
        "Киселевск":{lat:53.99,lon:86.64},"Комсомольск-на-Амуре":{lat:50.55,lon:137.01},"Кострома":{lat:57.77,lon:40.93},"Краснодар":{lat:45.04,lon:38.98},
        "Краснокаменск":{lat:50.10,lon:118.04},"Красноярск":{lat:56.02,lon:92.89},"Курган":{lat:55.44,lon:65.34},"Курск":{lat:51.73,lon:36.19},
        "Кызыл":{lat:51.72,lon:94.45},"Ленинск-Кузнецкий":{lat:54.66,lon:86.16},"Лесосибирск":{lat:58.23,lon:92.48},"Липецк":{lat:52.61,lon:39.60},
        "Магадан":{lat:59.56,lon:150.83},"Магнитогорск":{lat:53.41,lon:58.98},"Майкоп":{lat:44.61,lon:40.10},"Махачкала":{lat:42.98,lon:47.50},
        "Междуреченск":{lat:53.68,lon:88.07},"Минусинск":{lat:53.71,lon:91.68},"Могоча":{lat:53.73,lon:119.76},"Москва":{lat:55.76,lon:37.62},
        "Мурманск":{lat:68.96,lon:33.08},"Набережные Челны":{lat:55.74,lon:52.40},"Назарово":{lat:56.00,lon:90.39},"Нальчик":{lat:43.48,lon:43.61},
        "Находка":{lat:42.82,lon:132.87},"Нерчинск":{lat:51.98,lon:116.58},"Нижневартовск":{lat:60.94,lon:76.56},"Нижнекамск":{lat:55.64,lon:51.82},
        "Нижнеудинск":{lat:54.90,lon:99.02},"Нижний Новгород":{lat:56.33,lon:44.01},"Нижний Тагил":{lat:57.92,lon:59.97},"Новокузнецк":{lat:53.76,lon:87.12},
        "Новороссийск":{lat:44.72,lon:37.77},"Новосибирск":{lat:55.01,lon:82.94},"Новый Уренгой":{lat:66.08,lon:76.68},"Норильск":{lat:69.35,lon:88.19},
        "Омск":{lat:54.99,lon:73.32},"Орел":{lat:52.97,lon:36.06},"Оренбург":{lat:51.77,lon:55.10},"Орск":{lat:51.20,lon:58.56},
        "Пенза":{lat:53.20,lon:45.02},"Пермь":{lat:58.01,lon:56.25},"Петровск-Забайкальский":{lat:51.28,lon:108.84},"Петрозаводск":{lat:61.79,lon:34.35},
        "Петропавловск-Камчатский":{lat:53.02,lon:158.64},"Прокопьевск":{lat:53.89,lon:86.71},"Псков":{lat:57.82,lon:28.33},"Ростов-на-Дону":{lat:47.24,lon:39.70},
        "Рубцовск":{lat:51.50,lon:81.20},"Рыбинск":{lat:58.05,lon:38.84},"Рязань":{lat:54.63,lon:39.74},"Самара":{lat:53.20,lon:50.10},
        "Санкт-Петербург":{lat:59.93,lon:30.34},"Саранск":{lat:54.19,lon:45.18},"Саратов":{lat:51.53,lon:46.03},"Саянск":{lat:54.10,lon:102.16},
        "Северодвинск":{lat:64.56,lon:39.83},"Смоленск":{lat:54.78,lon:32.05},"Сочи":{lat:43.59,lon:39.72},"Сретенск":{lat:52.24,lon:117.71},
        "Ставрополь":{lat:45.04,lon:41.97},"Старый Оскол":{lat:51.30,lon:37.84},"Стерлитамак":{lat:53.63,lon:55.95},"Сургут":{lat:61.25,lon:73.40},
        "Сыктывкар":{lat:61.67,lon:50.84},"Таганрог":{lat:47.21,lon:38.92},"Тайшет":{lat:55.93,lon:98.00},"Тамбов":{lat:52.72,lon:41.45},
        "Тверь":{lat:56.86,lon:35.92},"Тольятти":{lat:53.51,lon:49.42},"Томск":{lat:56.48,lon:84.95},"Тула":{lat:54.19,lon:37.62},
        "Тулун":{lat:54.56,lon:100.57},"Тюмень":{lat:57.15,lon:65.53},"Улан-Удэ":{lat:51.83,lon:107.58},"Ульяновск":{lat:54.31,lon:48.40},
        "Усолье-Сибирское":{lat:52.75,lon:103.64},"Уссурийск":{lat:43.80,lon:131.95},"Усть-Илимск":{lat:58.00,lon:102.66},"Уфа":{lat:54.74,lon:55.97},
        "Хабаровск":{lat:48.48,lon:135.07},"Ханты-Мансийск":{lat:61.00,lon:69.00},"Хилок":{lat:51.36,lon:110.46},"Чебоксары":{lat:56.15,lon:47.25},
        "Челябинск":{lat:55.16,lon:61.44},"Черемхово":{lat:53.15,lon:103.07},"Череповец":{lat:59.12,lon:37.90},"Черкесск":{lat:44.23,lon:42.05},
        "Чернышевск":{lat:52.52,lon:117.01},"Чита":{lat:52.03,lon:113.50},"Шахты":{lat:47.71,lon:40.21},"Шелехов":{lat:52.21,lon:104.09},
        "Шилка":{lat:51.85,lon:116.03},"Элиста":{lat:46.31,lon:44.26},"Энгельс":{lat:51.49,lon:46.12},"Южно-Сахалинск":{lat:46.96,lon:142.74},
        "Юрга":{lat:55.72,lon:84.90},"Якутск":{lat:62.04,lon:129.68},"Ярославль":{lat:57.63,lon:39.87},"Ясногорск":{lat:50.86,lon:115.69}
    };

    const fSel = document.getElementById("c-from");
    const tSel = document.getElementById("c-to");
    const tariffSel = document.getElementById("tariff");
    const tariffCards = document.querySelectorAll(".tariff-card");

    for (const city in cities) {
        fSel.add(new Option(city, city, false, city === "Чита"));
        tSel.add(new Option(city, city, false, city === "Москва"));
    }

    tariffCards.forEach(card => {
        card.addEventListener("click", () => {
            tariffSel.value = card.getAttribute("data-tariff");
            tariffCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            calc();
            document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
        });
    });

    tariffSel.addEventListener("change", () => {
        tariffCards.forEach(c => c.classList.toggle("active", c.getAttribute("data-tariff") === tariffSel.value));
        calc();
    });

    // Перевод координат в X, Y для SVG карты России (1000 x 450)
    function toXY(lat, lon) {
        const x = ((lon - 19) / (170 - 19)) * 920 + 40;
        const y = 410 - ((lat - 41) / (72 - 41)) * 370;
        return { x: Math.round(x), y: Math.round(y) };
    }

    const mapBox = document.getElementById("real-map");
    mapBox.style.background = "#0f172a";
    mapBox.style.position = "relative";

    function drawMap(c1, c2, p1, p2, dist, price) {
        const pt1 = toXY(p1.lat, p1.lon);
        const pt2 = toXY(p2.lat, p2.lon);
        let dots = "";
        for (const k in cities) {
            const pt = toXY(cities[k].lat, cities[k].lon);
            dots += '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="2.5" fill="#475569"/>';
        }
        const hubs = ["Калининград","Санкт-Петербург","Москва","Сочи","Екатеринбург","Новосибирск","Иркутск","Чита","Якутск","Хабаровск","Владивосток","Магадан"];
        let hubLabels = "";
        hubs.forEach(h => {
            if (cities[h]) {
                const pt = toXY(cities[h].lat, cities[h].lon);
                hubLabels += '<text x="' + (pt.x + 6) + '" y="' + (pt.y + 3) + '" fill="#94a3b8" font-size="11" font-family="sans-serif">' + h + '</text>';
            }
        });

        const midX = (pt1.x + pt2.x) / 2;
        const midY = Math.min(pt1.y, pt2.y) - 35;
        const pathD = "M " + pt1.x + " " + pt1.y + " Q " + midX + " " + midY + " " + pt2.x + " " + pt2.y;

        mapBox.innerHTML =
            '<svg viewBox="0 0 1000 450" style="width:100%;height:100%;display:block;">' +
            '<defs><pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M 50 0 L 0 0 0 50" fill="none" stroke="#1e293b" stroke-width="1"/></pattern></defs>' +
            '<rect width="1000" height="450" fill="url(#grid)"/>' +
            dots + hubLabels +
            (c1 !== c2 ? '<path d="' + pathD + '" fill="none" stroke="#f97316" stroke-width="4" stroke-dasharray="8,5"/>' : '') +
            '<circle cx="' + pt1.x + '" cy="' + pt1.y + '" r="7" fill="#f97316" stroke="#fff" stroke-width="2"/>' +
            '<text x="' + pt1.x + '" y="' + (pt1.y - 12) + '" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">' + c1 + '</text>' +
            (c1 !== c2 ? '<circle cx="' + pt2.x + '" cy="' + pt2.y + '" r="7" fill="#38bdf8" stroke="#fff" stroke-width="2"/>' +
            '<text x="' + pt2.x + '" y="' + (pt2.y - 12) + '" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">' + c2 + '</text>' : '') +
            '<rect x="20" y="385" width="440" height="45" rx="8" fill="#1e293b" stroke="#334155"/>' +
            '<text x="35" y="413" fill="#f8fafc" font-size="15" font-weight="bold">Маршрут: ' + c1 + ' → ' + c2 + ' | ' + dist + ' | ' + price + '</text>' +
            '</svg>';
    }

    function calc() {
        const c1 = fSel.value, c2 = tSel.value;
        const p1 = cities[c1], p2 = cities[c2];
        const w = Math.max(1, Number(document.getElementById("weight").value) || 1);
        const m = Number(tariffSel.value) || 1;
        document.getElementById("r-route").textContent = c1 + " → " + c2;

        let distText = "", priceText = "";
        if (c1 === c2) {
            distText = "По городу";
            priceText = Math.round((600 + w * 15) * m).toLocaleString("ru-RU") + " ₽";
            document.getElementById("r-dist").textContent = distText;
            document.getElementById("r-days").textContent = "1 дн.";
            document.getElementById("r-price").textContent = priceText;
        } else {
            const R = 6371;
