const GEMINI_API_KEY = "AQ.Ab8RN6Kpv8iyyoA6yrULfFoMspnkIWk3d4QdB8lJY3-OKJii5w";


async function getAISummary(current, city) {
    const prompt = `
You are an AI Weather Assistant.

Weather Details:
City: ${city}
Temperature: ${current.temp_C}°C
Condition: ${current.weatherDesc[0].value}
Humidity: ${current.humidity}%
Wind Speed: ${current.windspeedKmph} km/h

Give:
1. Short weather summary.
2. Clothing suggestion.
3. Health advice.
4. Travel advice.

Keep response under 100 words.
Use bullet points.
`;

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: prompt,
                                },
                            ],
                        },
                    ],
                }),
            }
        );

        const data = await response.json();

        return data.candidates[0].content.parts[0].text;
    } catch (err) {
        return "❌ AI Summary unavailable.";
    }
}

async function getWeather() {

    let city = document.getElementById("city").value.trim();

    if (!city) {
        alert("Please enter city name.");
        return;
    }

    document.getElementById("weather").innerHTML =
        "<div class='loading'>Loading Weather...</div>";

    document.getElementById("news").innerHTML =
        "<div class='loading'>🤖 AI is Thinking...</div>";

    try {

        let response = await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        let data = await response.json();

        let current = data.current_condition[0];

        const aiSummary = await getAISummary(current, city);

        document.getElementById("weather").innerHTML = `

<h2>${city.toUpperCase()}</h2>

<div class="temp-highlight">
${current.temp_C}°C
</div>

<p>☁ ${current.weatherDesc[0].value}</p>

<hr>

<h3>Weather Details</h3>

<p>🌡 Feels Like : ${current.FeelsLikeC}°C</p>

<p>💧 Humidity : ${current.humidity}%</p>

<p>🌬 Wind : ${current.windspeedKmph} km/h</p>

<p>📊 Pressure : ${current.pressure} mb</p>

<p>👀 Visibility : ${current.visibility} km</p>

<hr>

<h3>Location</h3>

<p>📍 Latitude : ${data.nearest_area[0].latitude}</p>

<p>📍 Longitude : ${data.nearest_area[0].longitude}</p>

<hr>

<h3>Sun Timing</h3>

<p>🌅 Sunrise : ${data.weather[0].astronomy[0].sunrise}</p>

<p>🌇 Sunset : ${data.weather[0].astronomy[0].sunset}</p>

`;

        document.getElementById("news").innerHTML = `

<h2>🤖 AI Weather Assistant</h2>

<div class="ai-response">

${aiSummary}

</div>

`;

    } catch (error) {

        document.getElementById("weather").innerHTML = `

<h2>❌ Error</h2>

<p>City not found.</p>

`;

        document.getElementById("news").innerHTML = `
<h2>AI Assistant</h2>
<p>No response.</p>
`;

    }

}

function changeBackground() {

    let hour = new Date().getHours();

    if (hour >= 6 && hour < 12) {

        document.body.style.background =
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=80') center/cover";

    }

    else if (hour >= 12 && hour < 17) {

        document.body.style.background =
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80') center/cover";

    }

    else if (hour >= 17 && hour < 20) {

        document.body.style.background =
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80') center/cover";

    }

    else {

        document.body.style.background =
            "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1800&q=80') center/cover";

    }

}

changeBackground();

document.getElementById("city").addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        getWeather();

    }

});

