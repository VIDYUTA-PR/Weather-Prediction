let apiKey = "1e3e8f230b6064d27976e41163a82b77";
let searchinput = document.querySelector(".searchinput");

async function search(city) {
    let url = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
    if (url.ok) {
        let data = await url.json();

        document.querySelector(".searched-city").innerHTML = data.city.name;
        document.querySelector(".searched-temp").innerHTML = Math.floor(data.list[0].main.temp) + "°";
        document.querySelector(".searched-description").innerHTML = data.list[0].weather[0].description;
        document.querySelector(".searched-humidity").innerHTML = Math.floor(data.list[0].main.humidity);
        document.querySelector(".searched-feels").innerHTML = Math.floor(data.list[0].main.feels_like);
        document.querySelector(".searched-min").innerHTML = Math.floor(data.list[0].main.temp_min) + "°";
        document.querySelector(".searched-max").innerHTML = Math.floor(data.list[0].main.temp_max) + "°";

        const condition = data.list[0].weather[0].main.toLowerCase();
        const iconSrc = getIcon(condition);

        document.querySelector(".searched-weather-icon").src = iconSrc;
        document.querySelector(".searched-today-icon").src = iconSrc;

        displayForecast(data);
    }
}

function displayForecast(data) {
    const container = document.getElementById("future-forecast-box");
    container.innerHTML = "";
    const daily = {};

    data.list.forEach(item => {
        const date = item.dt_txt.split(" ")[0];
        if (!daily[date]) daily[date] = item;
    });

    let count = 0;
    for (const date in daily) {
        if (count >= 6) break;
        const item = daily[date];
        const day = new Date(date).toLocaleDateString("en-US", { weekday: "short" });
        const temp = Math.floor(item.main.temp) + "°";
        const icon = getIcon(item.weather[0].main.toLowerCase());

        container.innerHTML += `
        <div class="weather-forecast-box">
            <div class="day-weather">${day}</div>
            <div class="weather-icon-forecast"><img src="${icon}" /></div>
            <div class="temp-weather">${temp}</div>
        </div>`;
        count++;
    }
}

function getIcon(condition) {
    if (condition.includes("rain")) return "img/rain.png";
    if (condition.includes("clear")) return "img/sun.png";
    if (condition.includes("snow")) return "img/snow.png";
    if (condition.includes("cloud")) return "img/cloud.png";
    if (condition.includes("mist") || condition.includes("fog")) return "img/mist.png";
    if (condition.includes("haze")) return "img/haze.png";
    if (condition.includes("thunderstorm")) return "img/thunderstorm.png";
    return "img/sun.png";
}

searchinput.addEventListener("keydown", e => {
    if (e.key === "Enter") search(searchinput.value.trim());
});
