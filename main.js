const input = document.querySelector('input')
const button = document.querySelector('button')
const errorMsg = document.querySelector('p.error_msg')
const cityName = document.querySelector('h2.city_name')
const weatherImg = document.querySelector('img.weather_img')
const temp = document.querySelector('p.temp')
const weatherDesc = document.querySelector('p.weather_description')
const feelsLike = document.querySelector('span.feels_like')
const pressure = document.querySelector('span.pressure')
const humidity = document.querySelector('span.humidity')
const windSpeed = document.querySelector('span.wind_speed')
const visibility = document.querySelector('span.visibility')
const clouds = document.querySelector('span.clouds')
const pollutionImg = document.querySelector('img.img_pollution')
const pollutionValue = document.querySelector('p.value')

const APIinfo = {
	link: 'https://api.openweathermap.org/data/2.5/weather?q=',
	key: '&appid=f1c539f66b82815578e29c8d8370a849',
	units: '&units=metric',
	lang: '&lang=pl',
}

function getWeather() {
	const APIcity = input.value // Dodano const
	const apiURL = `${APIinfo.link}${APIcity}${APIinfo.key}${APIinfo.units}${APIinfo.lang}` // Dodano const

	axios
		.get(apiURL)
		.then(response => {
			console.log(response.data)
			const dat = response.data
			cityName.textContent = `${dat.name}, ${dat.sys.country}` // Dodano przecinek
			weatherImg.src = `https://openweathermap.org/img/wn/${dat.weather[0].icon}@2x.png`
			temp.textContent = `${Math.round(dat.main.temp)}°C`
			weatherDesc.textContent = `${dat.weather[0].description}`
			weatherDesc.classList.add('description_red')
			feelsLike.textContent = `${Math.round(dat.main.feels_like)}°C`
			pressure.textContent = `${dat.main.pressure} hPa`
			humidity.textContent = `${dat.main.humidity}%`
			windSpeed.textContent = `${Math.round(dat.wind.speed * 3.6)} km/h`
			visibility.textContent = `${dat.visibility / 1000} km`
			clouds.textContent = `${dat.clouds.all}%`
			errorMsg.textContent = ''

			// Odpytanie drugiego API o zanieczyszczenie powietrza
			const apiURLpollution = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${response.data.coord.lat}&lon=${response.data.coord.lon}${APIinfo.key}`

			axios.get(apiURLpollution).then(res => {
				const pollutionValueNum = res.data.list[0].components.pm2_5
				pollutionValue.textContent = `${pollutionValueNum.toFixed(1)}` // Poprawiono - ustawienie wartości w elemencie

				if (pollutionValueNum < 10) {
					pollutionImg.style.backgroundColor = '#58d96dff'
				} else if (pollutionValueNum >= 10 && pollutionValueNum < 25) {
					pollutionImg.style.backgroundColor = '#c4ea5bff'
				} else if (pollutionValueNum >= 25 && pollutionValueNum < 50) {
					pollutionImg.style.backgroundColor = '#bdd80dff'
				} else if (pollutionValueNum >= 50 && pollutionValueNum < 75) {
					pollutionImg.style.backgroundColor = '#ec940fff'
				} else {
					pollutionImg.style.backgroundColor = '#cf1818ff'
				}
			})
		})
		.catch(error => {
			console.log(error.response.data)
			errorMsg.textContent = `${error.response.data.message}`

			// Czyszczenie wszystkich pól z poprzedniego zapytania
			const elementsToClear = [
				cityName,
				temp,
				weatherDesc,
				feelsLike,
				pressure,
				humidity,
				windSpeed,
				visibility,
				clouds,
				pollutionValue,
			]
			elementsToClear.forEach(el => (el.textContent = ''))

			weatherImg.src = ''
			pollutionImg.style.backgroundColor = 'transparent'
		})
		.finally(() => {
			input.value = ''
		})
}

function getWeatherByEnter(e) {
	if (e.key === 'Enter') {
		// Zmieniono == na ===
		getWeather()
	}
}

button.addEventListener('click', getWeather)
input.addEventListener('keypress', getWeatherByEnter)
