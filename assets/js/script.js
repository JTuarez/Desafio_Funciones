function pintar(ele, color = "green") {
  if (ele.style.backgroundColor !== color) {
    ele.style.backgroundColor = color;
  } else {
    ele.style.backgroundColor = "";
  }
}

const ele = document.getElementById("ele1");
ele.addEventListener("click", function () {
  pintar(ele, "yellow");
});
