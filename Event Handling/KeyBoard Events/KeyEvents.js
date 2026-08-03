const mybox=document.getElementById('mybox')
document.addEventListener("keydown", (event) => {
   mybox.textContent="key down event"+event.type;
   mybox.style.backgroundColor="blue"
});

document.addEventListener("keyup", (event) => {
   mybox.textContent="key down event"+event.type;
   mybox.style.backgroundColor="pink"
});

