// PROFILE IMAGE
let aboutImg = document.querySelector("#profile-image");
let fileInput = document.querySelector("#file-input");

aboutImg.addEventListener("click", function () {
  fileInput.click();
});

fileInput.addEventListener("change", function () {
  let fayl = fileInput.files[0];

  if (!fayl) {
    return;
  }

  let render = new FileReader();

  render.onload = function () {
    localStorage.setItem("profileImage", render.result);

    aboutImg.src = render.result;
  };

  render.readAsDataURL(fayl);
});

let sevedImage = localStorage.getItem("profileImage");

if (sevedImage) {
  aboutImg.src = sevedImage;
}
