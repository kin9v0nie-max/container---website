document.querySelectorAll('a'[href^="#"]').forEach(link => {
    link.addeventlistener('click', function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
});
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    if(user && pass){
        alert("login successful");
        window.location.href = "dashboard.html";
    } else {
        alert("Enter username and password");
    }
}
function logout() {
    alert("you have been logged out");
    window.location.href = "login.html";
}