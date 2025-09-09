let inputD = document.querySelector(".description")
let inputA = document.querySelector('.amount')
let button = document.querySelector(".confirm")
let ul = document.querySelector(".Transactions")
let span = document.querySelector(".Total")

let balance = 0

button.addEventListener("click", ()=>{
    
    const des = inputD.value.trim();
    const am = inputA.value.trim();
    if (des === "" || am === "") {
        alert("Please enter a description and amount!");
        return;  
    }
    let li = document.createElement("li");
    let amount = Number(inputA.value);
    ul.appendChild(li);
    balance += amount;
    span.textContent = balance;
    span.textContent = `${balance}$`;
    inputA.value = ''
    inputD.value = ''
    if (balance > 0) {
        span.style.color = "lightgreen";
    } else if (balance < 0) {
        span.style.color = "tomato";
    } else {
        span.style.color = "white";
    }
    if (amount > 0) {
        li.style.color = "lightgreen";
    } else if (amount < 0) {
        li.style.color = "tomato";
    } else {
        li.style.color = "white";
    }
    li.innerHTML = `
    <span class="desc" style="color:${amount >= 0 ? 'lightgreen' : 'tomato'}">${des}</span>
    <span style="color:white"> - </span>
    <span class="amount" style="color:${amount >= 0 ? 'lightgreen' : 'tomato'}">${am}$</span>
    <button class="delete-btn">❌</button>`;
    let deleteBtn = li.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", ()=> {
    balance -= amount;  
    span.textContent = `$${balance}`;
    li.remove();
});
})










