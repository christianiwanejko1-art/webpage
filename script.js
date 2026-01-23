function randomHexColor() {
  return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
}

let all = document.querySelectorAll('.projectImg');
all.forEach((one)=> {
    one.style.backgroundColor = randomHexColor();
})
