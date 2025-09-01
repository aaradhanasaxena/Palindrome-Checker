const checkBtn = document.getElementById("check-btn");
const textContent = document.getElementById("text-input");
const answer = document.getElementById("result");

function checker() {
  if (textContent.value === "") {
    return alert("Please input a value");
  } else {
    const str = textContent.value.replace(/\W/g, "");
    const newStr = str.replace(/_/g, "").toLowerCase();
    const newValue = newStr.split("").reverse().join("");
    if (newValue === newStr) {
      return (answer.innerText = `${textContent.value} is a palindrome`);
    } else {
      return (answer.innerText = `${textContent.value} is not a palindrome`);
    }
  }
}

checkBtn.addEventListener("click", checker);
