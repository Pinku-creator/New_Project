const colors = [
  { color: "blue", code: "#2196f3" },
  { color: "blue", code: "#42a5f5" },
  { color: "blue", code: "#64b5f6" },
  { color: "blue", code: "#90caf9" },
  { color: "blue", code: "#1976d2" },
  { color: "red", code: "#f44336" },
  { color: "red", code: "#e53935" },
  { color: "red", code: "#ff5252" },
  { color: "green", code: "#4caf50" },
  { color: "green", code: "#66bb6a" },
  { color: "green", code: "#81c784" },
  { color: "green", code: "#a5d6a7" },
];

const mainContainer = document.getElementById("mainContainer");
const thumbContainer = document.getElementById("thumbContainer");
const dropdown = document.getElementById("colorDropdown");

document.body.style.fontFamily = "Arial";
document.body.style.textAlign = "center";
document.body.style.background = "white";
mainContainer.style.marginTop = "20px";
mainContainer.style.marginBottom = "10px";
thumbContainer.style.margin = "10px auto";
thumbContainer.style.width = "max-content";
["allBtn", "redBtn", "greenBtn", "blueBtn"].forEach((id) => {
  document.getElementById(id).style.margin = "5px";
  document.getElementById(id).style.display = "inline-block";
});
dropdown.style.margin = "10px";

function showImages(filterColor = "all") {
  thumbContainer.innerHTML = "";
  let filtered =
    filterColor === "all"
      ? colors
      : colors.filter((c) => c.color === filterColor);
  filtered.forEach((item, i) => {
    const thumbnails = document.createElement("div");
    thumbnails.style.backgroundColor = item.code;
    thumbnails.style.width = "100px";
    thumbnails.style.height = "100px";
    thumbnails.style.display = "inline-flex";
    thumbnails.style.alignItems = "center";
    thumbnails.style.justifyContent = "center";
    thumbnails.style.margin = "5px";
    thumbnails.style.cursor = "pointer";
    thumbnails.style.borderRadius = "5px";
    thumbnails.style.color = "white";
    thumbnails.style.fontWeight = "bold";
    thumbnails.style.fontSize = "12px";
    thumbnails.style.textAlign = "center";

    const sameColorGroup = colors.filter((c) => c.color === item.color);
    const indexInGroup =
      sameColorGroup.findIndex((c) => c.code === item.code) + 1;
    thumbnails.innerText = `${indexInGroup}/${
      sameColorGroup.length
    } - ${item.color.toUpperCase()}`;

    thumbnails.onclick = () =>
      setMainImage(item, indexInGroup, sameColorGroup.length);
    thumbContainer.appendChild(thumbnails);
  });

  if (filterColor === "all") {
    const firstColor = colors[0].color;
    const firstGroup = colors.filter((c) => c.color === firstColor);
    setMainImage(firstGroup[0], 1, firstGroup.length);
  } else if (filtered.length > 0) {
    setMainImage(filtered[0], 1, filtered.length);
  }
}

function setMainImage(item, index, total) {
  mainContainer.innerHTML = "";
  const featureImg = document.createElement("div");
  featureImg.style.width = "400px";
  featureImg.style.height = "400px";
  featureImg.style.backgroundColor = item.code;
  featureImg.style.display = "flex";
  featureImg.style.alignItems = "center";
  featureImg.style.justifyContent = "center";
  featureImg.style.color = "black";
  featureImg.style.fontWeight = "bold";
  featureImg.style.fontSize = "20px";
  featureImg.style.margin = "10px auto";
  featureImg.style.borderRadius = "5px";
  featureImg.innerText = `${index}/${total} - ${item.color.toUpperCase()}`;
  mainContainer.appendChild(featureImg);
}

document.getElementById("allBtn").onclick = () => showImages("all");
document.getElementById("redBtn").onclick = () => showImages("red");
document.getElementById("greenBtn").onclick = () => showImages("green");
document.getElementById("blueBtn").onclick = () => showImages("blue");
dropdown.onchange = (e) => showImages(e.target.value);

showImages();
