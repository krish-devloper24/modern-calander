const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

const digital = document.getElementById("digital");
const dateText = document.getElementById("date");

function updateClock() {
    const now = new Date();
    const hr = now.getHours();
    const min = now.getMinutes();
    const sec = now.getSeconds();

    const hDeg = (hr % 12) * 30 + min * 0.5;
    const mDeg = min * 6;
    const sDeg = sec * 6;

    hour.style.transform = `rotate(${hDeg}deg)`;
    minute.style.transform = `rotate(${mDeg}deg)`;
    second.style.transform = `rotate(${sDeg}deg)`;

    digital.textContent = `${hr.toString().padStart(2, "0")}:${min
        .toString()
        .padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const days = [
        "Sunday", "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday"
    ];

    dateText.innerHTML = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

setInterval(updateClock, 1000);
updateClock();

const number = document.getElementById("numbers");

const today = new Date();

const year = today.getFullYear();

const month = today.getMonth();

const first = new Date(year,month,1).getDay();

const total = new Date(year,month+1,0).getDate();

for(let i=0;i<first;i++){
    const empty = createElement("div");

    numbers.appendChild(empty);
}
for(let i=1;i<total;i++){
    const box = document.createElement("div");
    box.innerHTML =i;

    if(i===today.getDate()){
        box.classList.add("today");
    }
    numbers.appendChild(box);
}




