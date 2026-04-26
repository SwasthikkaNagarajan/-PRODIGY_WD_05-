const apiKey = "4f7c1a3bd9ac36be88777ebb8cdf5cb5";

// SEARCH WEATHER
function getWeather(){

let city = document.getElementById("cityInput").value;

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
.then(res => res.json())
.then(data => showWeather(data));

}

// DISPLAY WEATHER
function showWeather(data){

document.getElementById("cityName").innerText =
data.name;

document.getElementById("temp").innerText =
Math.round(data.main.temp) + "°C";

document.getElementById("condition").innerText =
data.weather[0].main;

document.getElementById("humidity").innerText =
data.main.humidity + "%";

document.getElementById("wind").innerText =
data.wind.speed + " km/h";

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

}

// LOCATION WEATHER
function getLocationWeather(){

navigator.geolocation.getCurrentPosition(position=>{

let lat = position.coords.latitude;
let lon = position.coords.longitude;

fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
.then(res => res.json())
.then(data => showWeather(data));

});

}