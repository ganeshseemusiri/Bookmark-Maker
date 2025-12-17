const bookmarkForm = document.getElementById("bookmarkForm");
const siteNameInput = document.getElementById("siteNameInput");
const siteUrlInput = document.getElementById("siteUrlInput");
const siteNameErrMsg = document.getElementById("siteNameErrMsg");
const siteUrlErrMsg = document.getElementById("siteUrlErrMsg");
const bookmarksList = document.getElementById("bookmarksList");

// Validation for Site Name
siteNameInput.addEventListener("change", function () {
  if (siteNameInput.value === "") {
    siteNameErrMsg.textContent = "Required*";
  } else {
    siteNameErrMsg.textContent = "";
  }
});

// Validation for Site URL
siteUrlInput.addEventListener("change", function () {
  if (siteUrlInput.value === "") {
    siteUrlErrMsg.textContent = "Required*";
  } else {
    siteUrlErrMsg.textContent = "";
  }
});

bookmarkForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const siteName = siteNameInput.value;
  const siteUrl = siteUrlInput.value;

  let isValid = true;

  if (siteName === "") {
    siteNameErrMsg.textContent = "Required*";
    isValid = false;
  }

  if (siteUrl === "") {
    siteUrlErrMsg.textContent = "Required*";
    isValid = false;
  }

  if (isValid) {
    const listItem = document.createElement("li");
    const anchor = document.createElement("a");

    anchor.textContent = siteName;
    anchor.href = siteUrl;
    anchor.target = "_blank";

    listItem.appendChild(anchor);
    bookmarksList.appendChild(listItem);

    siteNameInput.value = "";
    siteUrlInput.value = "";
  }
});
