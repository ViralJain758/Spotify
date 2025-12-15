const slider = document.querySelector('.volume-slider');
slider.value = 75;
slider.style.setProperty('--volume-level', `${slider.value}%`);

slider.addEventListener('input', (e) => {
  e.target.style.setProperty('--volume-level', `${e.target.value}%`);
});

// Update on load if value changes externally
slider.addEventListener('change', (e) => {
  e.target.style.setProperty('--volume-level', `${e.target.value}%`);
});


const slider1 = document.querySelector('.progress-slider');
slider1.value = 25;
slider1.style.setProperty('--progress-level', `${slider1.value}%`);

slider1.addEventListener('input', (e) => {
  e.target.style.setProperty('--progress-level', `${e.target.value}%`);
});

// Update on load if value changes externally
slider1.addEventListener('change', (e) => {
  e.target.style.setProperty('--progress-level', `${e.target.value}%`);
});


