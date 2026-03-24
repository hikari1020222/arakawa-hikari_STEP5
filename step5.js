const textInput = document.getElementById("textInput");
const showBtn = document.getElementById("showBtn");
const displayArea = document.getElementById("displayArea");
const addBtn = document.getElementById("addBtn");

showBtn.addEventListener("click", () => {
    const text = textInput.value.trim();

    if (text === "") {
        alert("入力値が空です。");
        return;
    }

    displayArea.textContent = text;

    displayArea.classList.toggle("highlight");

    addRow(text);
});


const bgBtn = document.getElementById("bgBtn");

const colors = ["lightblue", "lightgreen", "lightcoral"];
let colorIndex = 0;

bgBtn.addEventListener("click", () => {
    document.body.style.backgroundColor = colors[colorIndex];

    colorIndex = (colorIndex + 1) % colors.length;
});
const dataTable = document.getElementById("dataTable");
let addCount = 0;

function addRow(text) {
    addCount++;

    if (addCount >= 3) {
        showBtn.style.display = "none";
    }

    while (dataTable.rows.length > 3) {
        dataTable.deleteRow(1);
        addCount--;
    }

    const row = dataTable.insertRow(-1);
    const cellText = row.insertCell(0);
    const cellBtn = row.insertCell(1);

    cellText.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "削除";
    delBtn.addEventListener("click", () => {
        dataTable.deleteRow(row.rowIndex);
        addCount--;

        if (addCount < 3) {
            showBtn.style.display = "inline-block";
        }
    });

    cellBtn.appendChild(delBtn);
}

for (let i = 1; i <= 5; i++) {
    console.log("ループ回数:", i);
}

