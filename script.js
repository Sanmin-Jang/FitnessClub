document.addEventListener("DOMContentLoaded", () => {
  const colors = [
    ["#000000", "#111111"],
    ["#111111", "#550000"],
    ["#000000", "#440000"],
    ["#222222", "#880000"]
  ];

  const changeBackground = () => {
    const random = colors[Math.floor(Math.random() * colors.length)];
    document.documentElement.style.setProperty("--bg1", random[0]);
    document.documentElement.style.setProperty("--bg2", random[1]);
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
