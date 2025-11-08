function showGreeting() {
    const now = new Date();
    const hour = now.getHours();
    let greeting = "";

    if (hour >= 5 && hour < 12) {
        greeting = "🌞 Good Morning!";
    } else if (hour >= 12 && hour < 18) {
        greeting = "☀️ Good Afternoon!";
    } else {
        greeting = "🌙 Good Night!";
    }

    document.getElementById("greeting").innerText = greeting;
}

// Run once on page load
window.onload=showGreeting;

// Update every minute
setInterval(showGreeting, 60000);
