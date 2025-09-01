$(function () {
    $('.selectpicker').selectpicker();
});


function formPrevent() {
    let first_btn = document.querySelector("#first-submit");
    let loading_img = document.querySelector(".loading_img");
    let form = document.querySelector(".login-register form.first-submit");
    let signup_form = document.querySelector("form.signup");
    let mainBg = document.querySelector("main.login-register");
    let backBtn = document.querySelector(".back");
    let loginRegisterRow = document.querySelector(".login-register .row .col-5");
    let loginRegisterRealRow = document.querySelector(".login-register .row");
    let heading = document.querySelector(".login-register .row h2");
    let description = document.querySelector(".login-register .row p");
    let second_btn;
    first_btn.addEventListener("click", (e) => {
        // e.preventDefault();
        mainBg.classList.add("subject");
        loginRegisterRow.classList.add("move-50");
        $(".level-select").hide();
        $(".first-submit label").hide();
        $(".subject-select").show();
        backBtn.style.display = "block";
        heading.innerText = "Which Subjects to start with?";
        heading.classList.remove("text-white");
        description.classList.remove("text-white");
        first_btn.id = "second-submit";
        second_btn = document.querySelector("#second-submit");
        second_btn.addEventListener("click", second_btn_func);
    });

    backBtn.addEventListener("click", () => {
        mainBg.classList.remove("subject");
        loginRegisterRow.classList.remove("move-50");
        $(".level-select").show();
        $(".first-submit label").show();
        $(".subject-select").hide();
        backBtn.style.display = "none";
        heading.innerText = "Find your desired level to start.";
        heading.classList.add("text-white");
        description.classList.add("text-white");
    });
    function second_btn_func() {
        mainBg.classList.remove("subject");
        mainBg.classList.add("bg-black");
        backBtn.style.display = "none";
        loginRegisterRow.classList.remove("move-50");
        loginRegisterRow.classList.add("w-75");
        heading.classList.add("text-white");
        heading.innerText = "Finding tutors who will support you.";
        description.classList.add("text-white");
        loginRegisterRealRow.classList.remove("justify-content-start");
        loginRegisterRealRow.classList.add("justify-content-center");
        form.style.display = "none";
        loading_img.style.display = "block";
        setTimeout(() => {
            mainBg.classList.remove("bg-black");
            mainBg.classList.add("bg-signup");
            loginRegisterRow.classList.remove("w-75");
            loginRegisterRealRow.classList.add("justify-content-end");
            loginRegisterRealRow.classList.remove("justify-content-center");
            heading.style.display = "none";
            description.style.display = "none";
            loading_img.style.display = "none";
            signup_form.style.display = "flex";
        }, 1000);
    }
    let formSignup = document.querySelector("form.signup");
    formSignup.addEventListener("submit", (e)=>{
        e.preventDefault();
        location.href = "/lms/dashboard.html";
    });
}