
const mybox1 = document.getElementById('mybox');
const mybutton1 = document.getElementById('mybutton');
/* 
function changecolor(event)
 {
    console.log(event);
    event.target.style.backgroundColor="pink"
    event.target.textContent="hello "
} */

//mybox1.addEventListener("click", changecolor);

// mybox1.addEventListener("click", function(event)
// {
//        event.target.style.backgroundColor="pink"
//     event.target.textContent="hello "
// });
mybox1.addEventListener("click", (event)=>
{
       event.target.style.backgroundColor="yellow"
    event.target.textContent="hello "
});
mybox1.addEventListener("mouseover",event=>
{
      event.target.style.backgroundColor="orange"
       event.target.textContent="mouseover"
});

mybox1.addEventListener("mouseout",(event)=>
{
    event.target.style.backgroundColor="violet"
       event.target.textContent="mouseout"
});
mybutton1.addEventListener("click",(event)=>
{
 event.target.style.backgroundColor="pink"
 event.target.textContent="button clicked"
})

mybutton1.addEventListener("mouseover",(event)=>
{
 event.target.style.backgroundColor="red"
 event.target.textContent="button hover"
})

mybutton1.addEventListener("mouseout",(event)=>
{
 event.target.style.backgroundColor="green"
 event.target.textContent="mouse out"
})