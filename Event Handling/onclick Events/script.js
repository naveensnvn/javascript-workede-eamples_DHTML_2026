// Function to modify the text content of the paragraph

const changeText=()=>
{
    const p=document.querySelector('p')
    p.textContent="i have changed because of an inline event handler"
}
  function changeColor(){
        document.querySelector("button").style.backgroundColor = "blue"; //change background color
        document.querySelector("button").style.color = "orange"; //change font color
        document.querySelector("p").innerHTML = "Great! The button changed its color." //add text
        document.querySelector("button").innerText="clicked"
      }