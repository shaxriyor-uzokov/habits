// PROFILE IMAGE
let profileImage = document.querySelector("#profile-image");
let fileInput = document.querySelector("#file-input");

profileImage.addEventListener("click", function () {
  fileInput.click();
});

fileInput.addEventListener("change", function () {
  let fayl = fileInput.files[0];

  if (!fayl) {
    return;
  }
});
