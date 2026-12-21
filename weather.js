const weatherCountryCodes = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
const countrySelect = document.getElementById("weatherCountry");
const cityInput = document.getElementById("weatherCity");
const weatherBtn = document.getElementById("weatherBtn");
const suggestions = document.getElementById("weatherSuggestions");
const weatherResult = document.getElementById("weatherResult");
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });
countrySelect.innerHTML =
    '<option value="PK" selected>Pakistan</option>' +
    weatherCountryCodes
    .filter(code => code !== "PK")
    .map(code => `<option value="${code}">${countryNames.of(code)}</option>`)
    .sort((a, b) => a.localeCompare(b))
    .join("");
let selectedCity = {
    name: "Islamabad",
    country: "Pakistan",
    latitude: 33.6844,
    longitude: 73.0479
};
cityInput.value = "Islamabad";
cityInput.disabled = false;
cityInput.placeholder = "Type city name...";
weatherBtn.disabled = false;
let searchNumber = 0;
countrySelect.addEventListener("change", () => {
    cityInput.value = "";
    cityInput.disabled = !countrySelect.value;
    cityInput.placeholder = countrySelect.value ? "Type city name..." : "Select country first";
    weatherBtn.disabled = true;
    selectedCity = null;
    suggestions.innerHTML = "";
    weatherResult.innerHTML = "";
});
cityInput.addEventListener("input", async () => {
    const query = cityInput.value.trim();
    const requestNumber = ++searchNumber;

    weatherBtn.disabled = true;
    selectedCity = null;

    if (query.length < 2 || !countrySelect.value) {
        suggestions.innerHTML = "";
        return;
    }

    suggestions.innerHTML = "<p>Searching cities...</p>";

    try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=en&format=json&countryCode=${countrySelect.value}`;
        const response = await fetch(url);

        if (!response.ok) throw new Error("City search failed");

        const data = await response.json();

        if (requestNumber !== searchNumber) return;

        const matches = (data.results || []).filter(
            place => place.country_code?.toUpperCase() === countrySelect.value
        );

        if (!matches.length) {
            suggestions.innerHTML = "<p>No matching city found.</p>";
            return;
        }

        suggestions.innerHTML = matches.map((place, index) =>
            `<button type="button" class="action-btn weather-suggestion" data-index="${index}">${place.name}${place.admin1 ? ", " + place.admin1 : ""}</button>`
        ).join("");

        suggestions.querySelectorAll("button").forEach((button, index) => {
            button.addEventListener("click", () => {
                const place = matches[index];

                selectedCity = {
                    name: place.name,
                    country: place.country,
                    latitude: place.latitude,
                    longitude: place.longitude
                };

                cityInput.value = place.name;
                suggestions.innerHTML = "";
                weatherBtn.disabled = false;
            });
        });

    } catch {
        if (requestNumber === searchNumber) {
            suggestions.innerHTML = "<p>Could not search cities. Check your connection.</p>";
        }
    }
});

weatherBtn.addEventListener("click", loadWeather);

function weatherDescription(code) {
    return ({
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Rime fog",
        51: "Light drizzle",
        53: "Drizzle",
        55: "Heavy drizzle",
        61: "Light rain",
        63: "Rain",
        65: "Heavy rain",
        71: "Light snow",
        73: "Snow",
        75: "Heavy snow",
        80: "Rain showers",
        81: "Rain showers",
        82: "Heavy rain showers",
        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Heavy thunderstorm"
    })[code] || "Variable conditions";
}

function windDirection(degrees) {
    return ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][
        Math.round(degrees / 45) % 8
    ];
}

async function loadWeather() {
    if (!selectedCity) return;

    weatherBtn.disabled = true;
    weatherResult.innerHTML = "<p>Loading detailed weather forecast...</p>";

    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,precipitation&hourly=temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto&forecast_days=7`;

        const response = await fetch(url);

        if (!response.ok) throw new Error("Weather service unavailable");

        const data = await response.json();

        if (!data.current || !data.hourly || !data.daily) {
            throw new Error("Weather data unavailable");
        }

        const current = data.current;
        const hourly = data.hourly;
        const daily = data.daily;

        const start = hourly.time.findIndex(time => time >= current.time);
        const startIndex = Math.max(0, start);

        const hourlyHTML = hourly.time.slice(startIndex, startIndex + 24)
            .map((time, index) => {
                const i = startIndex + index;

                return `<div class="weather-day">
                    <b>${time.slice(11, 16)}</b>
                    <div>${Math.round(hourly.temperature_2m[i])}°C</div>
                    <small>${weatherDescription(hourly.weather_code[i])}</small>
                    <small>Rain ${hourly.precipitation_probability[i] ?? 0}%</small>
                    <small>Wind ${Math.round(hourly.wind_speed_10m[i])} km/h</small>
                </div>`;
            }).join("");

        const dailyHTML = daily.time.map((date, index) =>
            `<div class="weather-day">
                <b>${new Date(date + "T12:00:00").toLocaleDateString("en", { weekday: "long" })}</b>
                <div>${weatherDescription(daily.weather_code[index])}</div>
                <b>${Math.round(daily.temperature_2m_max[index])}° / ${Math.round(daily.temperature_2m_min[index])}°C</b>
                <small>Rain ${daily.precipitation_probability_max[index] ?? 0}%</small>
                <small>Precipitation ${daily.precipitation_sum[index]} mm</small>
                <small>Wind ${Math.round(daily.wind_speed_10m_max[index])} km/h</small>
            </div>`
        ).join("");

        weatherResult.innerHTML = `
            <section class="weather-card">
                <h2>${selectedCity.name}, ${selectedCity.country}</h2>
                <div class="weather-main">${Math.round(current.temperature_2m)}°C</div>
                <h3>${weatherDescription(current.weather_code)}</h3>
                <p>Feels like ${Math.round(current.apparent_temperature)}°C</p>

                <div class="weather-days">
                    <div class="weather-day">Humidity <b>${current.relative_humidity_2m}%</b></div>
                    <div class="weather-day">Wind <b>${Math.round(current.wind_speed_10m)} km/h</b></div>
                    <div class="weather-day">Direction <b>${windDirection(current.wind_direction_10m)}</b></div>
                    <div class="weather-day">Rain <b>${current.precipitation} mm</b></div>
                </div>

                <h3>Next 24 Hours</h3>
                <div class="weather-days weather-hourly">${hourlyHTML}</div>

                <h3>7-Day Forecast</h3>
                <div class="weather-days weather-weekly">${dailyHTML}</div>
            </section>
        `;

    } catch {
        weatherResult.innerHTML = "<p class='result'>Could not load weather. Check your connection and try again.</p>";
    } finally {
        weatherBtn.disabled = !selectedCity;
    }
}
