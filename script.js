document.addEventListener("DOMContentLoaded", () => {

  const colors = [
    ["#000000", "#111111"],
    ["#111111", "#550000"],
    ["#000000", "#440000"],
    ["#222222", "#880000"]
  ];


  const changeBackground = () => {
    const random = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.transition = "background 2s ease";
    document.body.style.background = `linear-gradient(135deg, ${random[0]}, ${random[1]})`;
// ANIMATION
    const cards = document.querySelectorAll(".card");
    cards.forEach((card, i) => {
      card.style.transition = "transform 0.6s ease";
      card.style.transform = "scale(1.1)";
      setTimeout(() => {
        card.style.transform = "scale(1)";
      }, 600 + i * 100);
    });
  };

  const button = document.createElement("button");
  button.textContent = "Change Background";
  button.classList.add("btn", "btn-danger", "btn-sm");
  Object.assign(button.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: "9999",
    borderRadius: "8px",
    width: "auto",
    alignSelf: "flex-start",
    padding: "8px 14px"
  });

  document.body.appendChild(button);

  button.addEventListener("click", changeBackground);

});
