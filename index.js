const taskinput=document.getElementById("taskinput")
const addbtn=document.getElementById("addbtn")
const tasklist=document.getElementById("tasklist")


addbtn.addEventListener("click",function(){
    if (taskinput.value===""){
        window.alert("Add a Task")
        return
    }
    let li=document.createElement("li")
    let span = document.createElement("span");
    span.textContent=taskinput.value
    li.append(span)
    tasklist.append(li)
    taskinput.value="";

    const checkbox=document.createElement("input")
    checkbox.type="checkbox"
    li.append(checkbox)
    checkbox.addEventListener("click",function(){
        span.style.textDecoration=this.checked? "line-through":"none";
    }
      
    )

    let delbtn=document.createElement("button");
    delbtn.classList.add("delbtn")
    delbtn.textContent="Delete";
    li.append(delbtn)
    delbtn.addEventListener("click",function(){
        li.remove()
    })



})



