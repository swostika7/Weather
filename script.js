const API_KEY = '7c646c156b8ad51fc58fa903ad1bd15d';

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const errorBox = document.getElementById('errorMessage');

    if (!city) return;

    try {
        errorBox.classList.add('hidden');
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );
        
        const data = await response.json();

        if (data.cod !== 200) {
            throw new Error(data.message);
        }

     

        document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    
        document.getElementById('tempDisplay').textContent = `${Math.round(data.main.temp)}°`;
    
        document.getElementById('description').textContent = data.weather[0].main;

    } catch (err) {
        errorBox.textContent = `Error: ${err.message}`;
        errorBox.classList.remove('hidden');
    }
}

document.getElementById('cityInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') getWeather();
});