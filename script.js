async function getWeather() {
    let city = document.getElementById("city").value.trim();

    if (!city) {
        alert("Enter city name");
        return;
    }

    try {
        let response = await fetch(`https://wttr.in/${city}?format=j1`);
        let data = await response.json();

        let current = data.current_condition[0];

        // Left Card
        document.getElementById("weather").innerHTML = `
            <h2>${city}</h2>
            <div class="temp-highlight">${current.temp_C}°C</div>
            <p>☁ ${current.weatherDesc[0].value}</p>

            <hr>

            <h3>Weather Details:</h3>
            <p>🌬 Wind Speed: ${current.windspeedKmph} km/h</p>
            <p>💧 Humidity: ${current.humidity}%</p>
            <p>📊 Pressure: ${current.pressure} mb</p>

            <hr>

            <h3>Coordinates:</h3>
            <p>📍 Latitude: ${data.nearest_area[0].latitude}</p>
            <p>📍 Longitude: ${data.nearest_area[0].longitude}</p>
        `;

        // Right Card
        document.getElementById("news").innerHTML = `
            <h2>Extra Info</h2>
            <p>🌡 Feels Like: ${current.FeelsLikeC}°C</p>
            <p>👀 Visibility: ${current.visibility} km</p>
            <p>🌅 Sunrise: ${data.weather[0].astronomy[0].sunrise}</p>
            <p>🌇 Sunset: ${data.weather[0].astronomy[0].sunset}</p>
        `;

    } catch (error) {
        document.getElementById("weather").innerHTML = `
            <h2>Location not found ❌</h2>
            <p>Try city/state/country correctly</p>
        `;

        document.getElementById("news").innerHTML = "";
    }
}

// Background change by time
function changeBackground() {
    let hour = new Date().getHours();

    if (hour >= 6 && hour < 12) {
        document.body.style.background =
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80') no-repeat center center/cover";
    }
    else if (hour >= 12 && hour < 17) {
        document.body.style.background =
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80') no-repeat center center/cover";
    }
    else if (hour >= 17 && hour < 19) {
        document.body.style.background =
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80') no-repeat center center/cover";
    }
    else {
        document.body.style.background =
            "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80') no-repeat center center/cover";
    }
}

changeBackground();

