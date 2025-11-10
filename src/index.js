const bookmarkInput = document.querySelector("#bookmarkInput");
const addBookmarkBtn = document.querySelector("#addBookmarkBtn");
const bookmarkList = document.querySelector("#bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function save() {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function createLayout() {
  bookmarkList.innerHTML = "";

  bookmarks.forEach((url, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <a href="${url}" target="_blank">${url}</a>
      <button class="editBtn">Редагувати</button>
      <button class="deleteBtn">Видалити</button>
    `;
    bookmarkList.appendChild(li);

    li.querySelector(".deleteBtn").addEventListener("click", () => {
      bookmarks.splice(index, 1);
      save();
      createLayout();
    });

    li.querySelector(".editBtn").addEventListener("click", () => {
      bookmarkInput.value = url;
      bookmarks.splice(index, 1);
      save();
      createLayout();
    });
  });
}

addBookmarkBtn.addEventListener("click", () => {
  const url = bookmarkInput.value.trim();
  if (!url) return;

  bookmarks.push(url);
  save();
  createLayout();
  bookmarkInput.value = "";
});

createLayout();


// Task №2
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const saveBtn = document.querySelector("#saveBtn");

saveBtn.addEventListener("click", () => {
  localStorage.setItem("username", username.value);
  localStorage.setItem("password", password.value);
});

username.value = localStorage.getItem("username") || "";
password.value = localStorage.getItem("password") || "";
