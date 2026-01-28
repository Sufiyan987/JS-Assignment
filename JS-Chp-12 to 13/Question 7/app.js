
let time = prompt("Enter time in 24-hour format (e.g., 1900 for 7pm)")
time = Number(time)

if (time >= 0 && time < 1200) 
    console.log("Good morning, it's " + Math.floor(time/100) + " AM")
else if (time >= 1200 && time < 1700) 
    console.log("Good afternoon, it's " + (Math.floor(time/100) - 12) + " PM")
else if (time >= 1700 && time < 2100) 
    console.log("Good evening, it's " + (Math.floor(time/100) - 12) + " PM")
else if (time >= 2100 && time <= 2359) 
    console.log("Good night, it's " + (Math.floor(time/100) - 12) + " PM")
else 
    console.log("Invalid time entered")
