
const button = document.getElementById("search");
const input = document.getElementById("city");

const cityName = document.getElementById("city_name");
const cityTime = document.getElementById("city_time");
const cityTemp = document.getElementById("city_temp");
const cityhumidity = document.getElementById("city_humidity");
const citylongitude = document.getElementById("city_longitude");
const citylatiitude = document.getElementById("city_latitude");
const citywindspeed = document.getElementById("city_wind");
const cityrain = document.getElementById("city_rain");
const citysnow = document.getElementById("city_snow");
const citypressure = document.getElementById("city_pressure");
const cityco = document.getElementById("city_co");
const cityso2 = document.getElementById("city_so2");
const cityno2 = document.getElementById("city_no2");
const button2 = document.getElementById("get_location-button");

async function getCitydata(cityname) {
    const promise = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=7c3d3b9b4f8347699d3135556261312&q=${cityname}&aqi=yes`);

    return await promise.json()

}
button.addEventListener("click", async () => {
    const value = input.value;
    const result = await getCitydata(value);
    console.log(result);
    cityName.innerText = `${result.location.name} , ${result.location.region} - ${result.location.country}`
    cityTime.innerText = `${result.location.localtime}`
    cityTemp.innerText = `${result.current.temp_c}°C / ${result.current.temp_f}°F`;
    cityhumidity.innerText = `${result.current.humidity}`
    citylatiitude.innerText = `${result.location.lat}`
    citylongitude.innerText = `${result.location.lon}`
    citywindspeed.innerText = `${result.current.wind_mph}`
    citypressure.innerText = `${result.current.pressure_mb}`
    cityrain.innerText = `${result.current.chance_of_rain}`
    citysnow.innerText = `${result.current.chance_of_snow}`
    cityco.innerText = result.current.air_quality.co;
    cityso2.innerText = result.current.air_quality.so2;
    cityno2.innerText = result.current.air_quality.no2;



});
async function getCitylocationdata(lat, long) {
    const promise = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=7c3d3b9b4f8347699d3135556261312&q=${lat},${long}&aqi=yes`);

    return await promise.json()

}



async function showpos(position) {
    const result = await getCitylocationdata(position.coords.latitude, position.coords.longitude);
    console.log(result);
    cityName.innerText = `${result.location.name} , ${result.location.region} - ${result.location.country}`
    cityTime.innerText = `${result.location.localtime}`
    cityTemp.innerText = `${result.current.temp_c}°C / ${result.current.temp_f}°F`;
    cityhumidity.innerText = `${result.current.humidity}`
    citylatiitude.innerText = `${result.location.lat}`
    citylongitude.innerText = `${result.location.lon}`
    citywindspeed.innerText = `${result.current.wind_mph}`
    citypressure.innerText = `${result.current.pressure_mb}`
    cityrain.innerText = `${result.current.chance_of_rain}`
    citysnow.innerText = `${result.current.chance_of_snow}`
    cityco.innerText = result.current.air_quality.co;
    cityso2.innerText = result.current.air_quality.so2;
    cityno2.innerText = result.current.air_quality.no2;


}
function error() {
    console.log("there is an error ");
}

button2.addEventListener("click", async () => {
    const result = navigator.geolocation.getCurrentPosition(showpos, error);
});

// const result = await getdata(va


//https://api.weatherapi.com/v1/current.json?key=7c3d3b9b4f8347699d3135556261312&q=London&aqi=yes