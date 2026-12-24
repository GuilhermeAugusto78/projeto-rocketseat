function toggleMode() {
  const html = document.documentElement;
  html.classList.toggle('light');

  const img = document.querySelector('#profile img');

  if (html.classList.contains('light')) {
    img.src = './assets/Avata-1.png';
  } else {
    img.src = './assets/Avata-2.png';
  }
}

