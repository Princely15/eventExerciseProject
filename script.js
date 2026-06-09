document.addEventListener("DOMContentLoaded", () => {
  const boxContainer = document.getElementById("box-container");
  const newBoxButton = document.getElementById("new-box-button");
  const colorForm = document.getElementById("color-form");
  const colorInput = document.getElementById("color-input");

  let boxColor = "";
  let boxCounter = 1;

  colorForm.addEventListener("submit", (event) => {
    event.preventDefault();

    boxColor = colorInput.value;

    const boxes = document.getElementsByClassName("box");
    for (const box of boxes) {
      box.style.backgroundColor = boxColor;
    }

    colorInput.value = "";
  });

  function addBox() {
    const box = document.createElement("div");

    box.classList.add("box");
    box.textContent = boxCounter;
    box.dataset.id = boxCounter;
    box.style.backgroundColor = boxColor;

    boxContainer.appendChild(box);

    boxCounter++;
  }

  newBoxButton.addEventListener("click", addBox);

  document.addEventListener("dblclick", (event) => {
    if (event.target.classList.contains("box")) {
      event.target.remove();
    }
  });

  document.addEventListener("mouseover", (event) => {
    if (event.target.classList.contains("box")) {
      event.target.textContent = `(${event.pageX}, ${event.pageY})`;
    }
  });

  document.addEventListener("mouseout", (event) => {
    if (event.target.classList.contains("box")) {
      event.target.textContent = event.target.dataset.id;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.target === colorInput) {
      return;
    }

    if (event.key === "n" || event.key === "N") {
      addBox();
    }
  });
});