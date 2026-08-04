let count = 0;
const max = 100;
const Num = document.getElementById("Num");
// buttons

const buttons = ["Add1", "Add10", "Reset", "Sub1", "Sub10"];
const Add1btn = document.getElementById("Add1");
const Add10btn = document.getElementById("Add10");
const Resetbtn = document.getElementById("Reset");
const Sub1btn = document.getElementById("Sub1");
const Sub10btn = document.getElementById("Sub10");

// Work

function UpdateCount() {
  Num.textContent = count;
}

Add1btn.addEventListener("click", function () {
  if (count < max) {
    count++;
    UpdateCount();
  } else {
    alert("Reached Maximum count, Please reset counter");
  }
});
Add10btn.addEventListener("click", function () {
  if (count < max) {
    count += 10;
    if (count > max) {
      count = max;
    }
    UpdateCount();
  } else {
    alert("Reached Maximum count, Please reset counter");
  }
});
Sub1btn.addEventListener("click", function () {
  if (count >= 0) {
    count--;
    if (count < 0) {
      count = 0;
    }
    UpdateCount();
  }
});
Sub10btn.addEventListener("click", function () {
  if (count >= 0) {
    count -= 10;
    if (count < 0) {
      count = 0;
    }
    UpdateCount();
  }
});
Resetbtn.addEventListener("click", function () {
  count = 0;
  UpdateCount();
});
