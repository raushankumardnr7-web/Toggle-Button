let toggle = document.getElementById("toggleBtn");
let statusText = document.getElementById("status");
let image = document.getElementById("myImage");

toggle.addEventListener("change", function () {
  if (toggle.checked) {
    document.body.classList.add("dark");
    statusText.textContent = "Dark Mode";
    image.style.display = "none";   // hide image
  } else {
    document.body.classList.remove("dark");
    statusText.textContent = "Light Mode";
    image.style.display = "block";  // show image
  }
});