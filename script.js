const roles = [
  "Aspiring Software Engineer",
  "AIML Enthusiast",
  "Problem Solver"
];

let i = 0, j = 0, current = "";
const typing = document.querySelector(".typing");

function typeEffect() {
  if (j < roles[i].length) {
    current += roles[i][j++];
    typing.textContent = current;
  } else {
    setTimeout(deleteEffect, 1500);
    return;
  }
  setTimeout(typeEffect, 100);
}

function deleteEffect() {
  if (current.length > 0) {
    current = current.slice(0, -1);
    typing.textContent = current;
    setTimeout(deleteEffect, 50);
  } else {
    i = (i + 1) % roles.length;
    j = 0;
    setTimeout(typeEffect, 300);
  }
}

typeEffect();
