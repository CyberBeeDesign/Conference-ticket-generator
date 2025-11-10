const dropArea = document.getElementById("drop-area");
const inputFile = document.getElementById("input-file");
const imageView = document.getElementById("img-view");

let hasImage = false;

dropArea.addEventListener("click", (e) => {
  // Only open file dialog if no image is shown
  if (!hasImage) {
    inputFile.click();
  }
});

inputFile.addEventListener("change", uploadImage);

// Function to reset the image view to its initial state
function resetImageView() {
  hasImage = false;
  imageView.innerHTML = `
        <img src="assets/images/icon-upload.svg" alt="Upload Icon" class="upload-icon" />
        <p>Drag and drop or click to upload</p>
    `;
}

// Function to handle image upload and display
function uploadImage() {
  const file = inputFile.files[0];
  if (!file) return;

  hasImage = true;
  imageView.innerHTML = "";

  const imgElement = document.createElement("img");
  imgElement.src = URL.createObjectURL(file);
  imgElement.style.height = "70px";
  imgElement.style.width = "auto";
  imgElement.style.objectFit = "cover";
  imgElement.style.border = "2px solid #ffffff63";
  imgElement.style.borderRadius = "5px";

  imageView.appendChild(imgElement);

  // Create a container for the action texts
  const actions = document.createElement("div");
  actions.style.display = "flex";
  actions.style.justifyContent = "center";
  actions.style.gap = "15px";
  actions.style.marginBottom = "10px";

  const changeText = document.createElement("span");
  changeText.textContent = "Change Photo";
  changeText.style.cursor = "pointer";
  changeText.style.padding = "5px";
  changeText.style.backgroundColor = "#ffffff13";
  changeText.style.borderRadius = "5px";
  changeText.addEventListener("click", (e) => {
    e.stopPropagation();
    inputFile.click();
  });

  const removeText = document.createElement("span");
  removeText.textContent = "Remove Photo";
  removeText.style.cursor = "pointer";
  removeText.style.padding = "5px";
  removeText.style.backgroundColor = "#ffffff13";
  removeText.style.borderRadius = "5px";
  removeText.addEventListener("click", (e) => {
    e.stopPropagation();
    resetImageView();
    inputFile.value = "";
  });

  actions.appendChild(changeText);
  actions.appendChild(removeText);
  imageView.appendChild(actions);
}

// Set initial state on page load
resetImageView();

const headerStart = document.getElementById("header-start");
const form = document.getElementById("ticket-form");
const headerConfirmation = document.getElementById("header-confirmation");
const confirmationContent = document.getElementById("confirmation-content");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form submission to server

  const name = document.getElementById("name").value; //Get name Value
  const email = document.getElementById("email").value;
  const git = document.getElementById("git").value;
  const avatarImg = document.querySelector("#img-view img:not(.upload-icon)");
  const avatarSrc = avatarImg ? avatarImg.src : "assets/images/icon-upload.svg";

  function randomTocketNumber() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let str = "#";
    for (let i = 0; i < 5; i++) {
      str += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return str;
  }

  const ticketNumber = randomTocketNumber();

  confirmationContent.innerHTML = `
    <h1>Congrats, ${name}! Your ticket is ready.</h1>
    <p>We've emailed your ticket to <b>${email}</b> and will send updates in the run up to the event.</p>
    <div id="ticket-bg" style="
      background: url('./assets/images/pattern-ticket.svg') center/contain no-repeat;
      width: 560px; min-height: 320px; margin: 40px auto; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative;">
      <img id="Coding-logo" src="./assets/images/logo-full.svg" alt="Coding Logo" style="width:120px; margin-top:20px;" />
      <div style="margin: 10px 0 20px 0; color: #fff;">Jan 31, 2027 / Austin TX</div>
      <div style="display: flex; flex-direction: column; align-items: center;">
        <img src="${avatarSrc}" alt="Avatar" style="width:70px; height:70px; border-radius:50%; object-fit:cover; border:2px solid #fff; margin-bottom:10px;" />
        <div style="color:#fff; font-size:20px; font-weight:600;">${name}</div>
        <div style="color:#fff; font-size:16px;">${git}</div>
      </div>
      <div style="
        color:hsl(245, 15%, 58%); font-size:22px; font-weight:500;
        position: absolute; right: 20px; top: 150px;
        transform: rotate(90deg);
        white-space: nowrap;
        letter-spacing: 2px;
      ">
        ${ticketNumber}
      </div>
    </div>
  `;

  // Slide animation
  document.body.classList.add("slide-left");
});
