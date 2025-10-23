
//  elements
const bookmarkNameInput = document.getElementById("bookmarkName");
const websiteurlInput = document.getElementById("websiteUrl");
const tableBody = document.getElementById("tableBody");
const submitBtn = document.querySelector(".btn-primary");

// Regex 
const bookmarkRegex = /^[A-Za-z0-9_]{3,}$/;
const siteRegex = /^(https?:\/\/)?(www\.)?[A-Za-z0-9._-]+\.[A-Za-z]{2,}(\S*)?$/;


let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

// functions
function displayBookmarks() {
  tableBody.innerHTML = "";

  bookmarks.forEach((site, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${site.name}</td>
        <td>
          <a href="${site.url}" target="_blank" class="btn btnn p-2 px-3 btn-sm">
            <i class="fa-solid fa-eye"></i> Visit
          </a>
        </td>
        <td>
          <button class="btn btnnn btn-sm" onclick="deleteBookmark(${index})">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </td>
      </tr>
    `;
  });
}

// function
function validate(regex, input) {
  const errorMsg = input.nextElementSibling;
  if (regex.test(input.value.trim())) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    errorMsg.classList.add("invisible");
    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    errorMsg.classList.remove("invisible");
    return false;
  }
}

// Function
function formatURL(url) {
  if (!/^https?:\/\//i.test(url)) {
    return "https://" + url;
  }
  return url;
}

// function
function clearForm() {
  bookmarkNameInput.value = "";
  websiteurlInput.value = "";
  bookmarkNameInput.classList.remove("is-valid");
  websiteurlInput.classList.remove("is-valid");
}

// function
function submitBookmark() {
  const nameValid = validate(bookmarkRegex, bookmarkNameInput);
  const urlValid = validate(siteRegex, websiteurlInput);

  if (!nameValid || !urlValid) {
    alert("⚠️ Please enter valid data before submitting!");
    return;
  }

  const newBookmark = {
    name: bookmarkNameInput.value.trim(),
    url: formatURL(websiteurlInput.value.trim()),
  };

  bookmarks.push(newBookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  displayBookmarks();
  clearForm();

  console.log("✅ Bookmark saved:", newBookmark);
  console.log("📦 localStorage:", localStorage.getItem("bookmarks"));
}

// function
function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
  console.log("🗑️ Bookmark deleted. Updated list:", bookmarks);
}


submitBtn.addEventListener("click", submitBookmark);
bookmarkNameInput.addEventListener("input", () => validate(bookmarkRegex, bookmarkNameInput));
websiteurlInput.addEventListener("input", () => validate(siteRegex, websiteurlInput));


displayBookmarks();
