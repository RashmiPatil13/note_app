let addNote = document.getElementById("addNote");
let deleteIcon = document.querySelector(".icon");
let addBtn = document.getElementById("addBtn");

addNote.addEventListener("click", function () {
  document.querySelector(".addForm").style.display = "block";
});

deleteIcon.addEventListener("click", function () {
  document.querySelector(".addForm").style.display = "none";
});

// addBtn.addEventListener("click", function () {
//   document.querySelector(".addForm").style.display = "none";
// });

addBtn.addEventListener("click", function () {
  document.querySelector(".addForm").style.display = "none";

  let div = document.createElement("div");
  div.classList.add("myNote");
  div.innerHTML = `
    <h2>${document.getElementById("tittle").value}</h2>
    <p>${document.getElementById("date").value}</p>
    <p>${document.getElementById("discription").value}</p>
    
    <button>Delete</button>`;
  div.querySelector("button").addEventListener("click", function () {
    div.remove();
  });
  document.querySelector(".newNotes").appendChild(div);
});

document.getElementById("colorToggle").addEventListener("change", function () {
  if (this.checked) {
    document.body.style.backgroundColor = "#333"; // Dark background
  } else {
    document.body.style.backgroundColor = "rgb(151, 200, 255)"; // Light background
  }
});
