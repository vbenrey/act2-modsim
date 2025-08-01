//Ochoa, Bianca Venice L. CS-301
//script for the clock to work

//main
setInterval(clock, 1000);
clock();

function clock() { //function to make the clock move
    //save the time into sep variables
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    //to translate the num from get month to word equivalent
    const months = [
        "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"
    ]

    //to translate the num from get day to word equivalent
    const weekdays = [
        "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
    ]

    //this is for displaying the date
    const month = months[date.getMonth() - 1];
    const day = date.getDate();
    const year = date.getFullYear();

    //this is for dispaying the week day
    const weekday = weekdays[date.getDay()];

    //to make the clocks hands turn
    const hourAngle = ((hours / 12) * 360) + 90;
    const minutesAngle = ((minutes / 60) * 360) + 90;
    const secondsAngle = ((seconds / 60) * 360) + 90;

    //make the clock move based on the values above ^^
    document.getElementById("hour").style.transform = `rotate(${hourAngle}deg)`;
    document.getElementById("minutes").style.transform = `rotate(${minutesAngle}deg)`;
    document.getElementById("seconds").style.transform = `rotate(${secondsAngle}deg)`;

    //updates the date
    document.getElementById("date").textContent = `Today is: ${month} ${day}, ${year}`;
    document.getElementById("weekday").textContent = `${weekday}`;
}
