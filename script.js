const pythonBtn = document.getElementById("pythonBtn");

pythonBtn.addEventListener("click", () => {
  alert("Welcome to Python Course 🐍");

  const content = document.createElement("p");
  content.textContent = "Python is easy, powerful, and used in AI, web, and games.";
  content.style.marginTop = "15px";
  content.style.color = "#00eaff";
  content.style.fontWeight = "bold";

  pythonBtn.after(content);
});

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("mouseenter", () => {
    button.style.transform = "scale(1.1)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "scale(1)";
  });
});

let welcomeShown = false;

window.addEventListener("scroll", () => {
  if (!welcomeShown && window.scrollY > 200) {
    console.log("User is exploring the course 👀");
    welcomeShown = true;
  }
});
;


