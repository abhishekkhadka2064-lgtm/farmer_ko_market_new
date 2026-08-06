function loginUser(){

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    let error =
    document.getElementById("error");

    if(
        email === "admin@gmail.com" &&
        password === "12345"
    ){

        localStorage.setItem(
            "loggedIn",
            "true"
        );

        window.location.href =
        "dashboard.html";

    }

    else{

        error.innerHTML =
        "Invalid Email or Password";

    }

}