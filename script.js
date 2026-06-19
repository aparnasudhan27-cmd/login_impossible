const inputs = document.querySelectorAll("input");
const btn = document.getElementById("loginBtn");
const message = document.getElementById("message");

let attempts = 0;

// Random typing effect
inputs.forEach(input => {
    input.addEventListener("keydown", function(e){
        e.preventDefault();

        const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

        const randomChar =
        chars[Math.floor(Math.random() * chars.length)];

        this.value += randomChar;
    });
});

// Randomly clear password
setInterval(() => {
    if(Math.random() < 0.15 && attempts < 5){
        document.getElementById("password").value = "";
    }
}, 2500);

// Runaway button
btn.addEventListener("mouseover", () => {
    if(attempts < 5){
        btn.style.position = "absolute";
        btn.style.left =
            Math.random() * (window.innerWidth - 150) + "px";
        btn.style.top =
            Math.random() * (window.innerHeight - 60) + "px";
    }
});

const failMessages = [
    "Access Denied!",
    "Wrong Dimension!",
    "Human Verification Failed!",
    "Server Is Not Impressed!",
    "Nice Try!"
];

btn.addEventListener("click", () => {

    attempts++;

    if(attempts < 6){

        message.className = "fail";

        message.innerText =
            failMessages[Math.floor(Math.random() *
            failMessages.length)];

    } else {

        btn.style.position = "static";

        message.className = "success";
        message.innerText =
            "🎉 Congratulations! Login Successful!";

        setTimeout(() => {
            document.body.innerHTML = `
                <div style="
                    display:flex;
                    justify-content:center;
                    align-items:center;
                    height:100vh;
                    font-family:Arial;">
                    <h1>Welcome User 🚀</h1>
                </div>
            `;
        }, 1500);
    }
});