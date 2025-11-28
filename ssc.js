let boss = document.getElementById("boss")

let body = document.querySelector("body")







movies.forEach((item) => {

    let div = document.createElement("div")
    div.innerHTML += item.Title
    body.appendChild(div)
    
    div.style.width = "100px"
    div.style.height = "100px"
    div.style.backgroundColor = "red"
    div.style.color = "blue"
    div.style.marginBottom = "100px"
})



boss.addEventListener("input",() => {
    let mov = movies.filter((add,index)=>{
        return add.Title === boss.value
        
    })
     
   console.log(mov)
})