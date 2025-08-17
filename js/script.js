console.log(1);
const toggleEl = document.getElementById('toggle')
const lightEl = document.getElementById('light')

console.log(1);
toggleEl.addEventListener('click', () => {
	if (lightEl.alt === 'off') {
		toggleEl.textContent = 'off'
		lightEl.src = '../img/on.png'
		lightEl.alt = 'on'
		
	} else {
		toggleEl.textContent ="on"
		lightEl.alt = 'off'
		lightEl.src = '../img/off_light.png'
	}
})
