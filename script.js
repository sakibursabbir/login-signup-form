const container = document.querySelector(".container");
const resisterBtn = document.querySelector(".register-btn");
const loginBtn = document.querySelector(".login-btn");

resisterBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});
