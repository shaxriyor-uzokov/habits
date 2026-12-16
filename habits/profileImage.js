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

  let reader = new FileReader();

  reader.onload = function () {
    localStorage.setItem("profileImage", reader.result);

    aboutImg.src = reader.result;
  };

  reader.readAsDataURL(fayl);
});

let sevedImage = localStorage.getItem("profileImage");

if (sevedImage) {
  aboutImg.src = sevedImage;
}
