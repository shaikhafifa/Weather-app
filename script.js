async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {

        // Get latitude and longitude
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found!");
            return;
        }

        const place = geoData.results[0];
        const latitude = place.latitude;
        const longitude = place.longitude;

        // Get weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
        );

        const weatherData = await weatherResponse.json();

        document.getElementById("cityName").innerHTML = place.name;
        document.getElementById("temp").innerHTML =
            weatherData.current.temperature_2m + "°C";

        document.getElementById("humidity").innerHTML =
            weatherData.current.relative_humidity_2m + "%";

        document.getElementById("wind").innerHTML =
            weatherData.current.wind_speed_10m + " km/h";

        const code = weatherData.current.weather_code;

        let description = "";
        let icon = "";

        if (code === 0) {
            description = "Clear Sky";
            icon = "☀️";
        }
        else if (code <= 3) {
            description = "Cloudy";
            icon = "☁️";
        }
        else if (code <= 67) {
            description = "Rainy";
            icon = "🌧️";
        }
        else if (code <= 77) {
            description = "Snow";
            icon = "❄️";
        }
        else {
            description = "Storm";
            icon = "⛈️";
        }

        document.getElementById("description").innerHTML =
            description;

        document.getElementById("icon").innerHTML = icon;
        
        document.getElementById("description").innerHTML =
            icon + " " + description;

    }
    catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
}