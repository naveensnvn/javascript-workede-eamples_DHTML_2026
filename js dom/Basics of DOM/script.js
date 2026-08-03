function func()
{
    alert("hello")
    let divs=document.querySelectorAll(".box")
    res=document.getElementById('result')
    res.textContent=divs
    divs[0].innerText="unique1";
    divs[1].innerText="unique2";
    divs[2].innerText="unique2";
    // let index=0
    // let index = 1;
    // for (const div of divs) 
    // {
    //     div.innerText = `new unique ${index++}`;
    // }

    // res.textContent = `Updated ${divs.length} boxes`;

   
   

}
function func2()
{
    alert("hello")
    let div=document.querySelector("div")
    let id=div.getAttribute("id")
    res2=document.getElementById('result2')
    res2.textContent=id
    res3=document.getElementById('result3')
    let name=div.getAttribute("name")
    let para=document.querySelector("p");
    div.style.backgroundColor="green"
     div.style.color="yellow"
    res3.textContent= para.getAttribute("class")
    para.setAttribute("class","newpara")
    div.style.fontSize="20px"
 //   div.innerText="welcome to javascript";
    let newbtn=document.createElement("button")
    newbtn.innerText="submit 2";

    div.append(newbtn) // append adds at start of node
    //  div.prepend(newbtn) // prepend --adds at end of node
    //  div.before(newbtn) 
       div.after(newbtn) 
   // let para=document.getElementsByClassName("para")
    // para.after(newbtn)
     let newHeading=document.createElement("h1")
     newHeading.innerHTML="<i>Heading 1</i>";
     body= document.querySelector('body');
    body.prepend(newHeading)
     body.append(newHeading)
     body.after(newHeading)
        body.beforer(newHeading)
        result3=document.getElementById("result3")
        result3.remove()


}

function getAdd()
{
    const num1=Number(document.getElementById('val1').value)
    const num2=Number(document.getElementById('val1').value)
    const add=num1+num2;
    document.getElementById("result").innerHTML ="addition of 2 numbers is "+add;
    document.getElementById("result").style.color="blue"
    document.getElementById("result").style.backgroundColor="yellow"

}

   
     function red() {
            document.getElementsByClassName('red')[0].style.backgroundColor = 'red';
          document.body.style.backgroundColor = "blue";
        }
        
        function blue() {
            document.getElementsByClassName('blue')[0] .style.backgroundColor = 'blue';
          document.body.style.backgroundColor = "yellow";
        }
        
        function yellow() {
            document.getElementsByClassName('yellow')[0].style.backgroundColor = 'yellow';
                   document.body.style.backgroundColor = "pink";

        }
        
        function black() {
            var elements = document.getElementsByClassName('black');
            for(var i = 0; i < elements.length; i++) {
                elements[i].style.backgroundColor = 'black';
            }
               document.body.style.backgroundColor = "white";
        }





