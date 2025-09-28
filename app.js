const userNumber = document.getElementById("userNumber");
const checkBtn = document.getElementById("checkBtn");
const resultBox = document.getElementById("resultBox");

checkBtn.addEventListener("click", () => {
  const userValue = Number(userNumber.value);
  const robotValue = Math.floor(Math.random() * 10) + 1; // 1 dan 10 gacha son

  if (!userValue) {
    resultBox.style.backgroundColor = "orange";
    resultBox.textContent = "⚠️ Avval son kiriting!";
    return;
  }

  if (userValue === robotValue) {
    resultBox.style.backgroundColor = "green"; // ✅ Yashil
    resultBox.style.color = "white";
    resultBox.textContent = Natija: Yutingiz!\nSiz o‘ylagan son: ${userValue}\nRobot o‘ylagan son: ${robotValue};
  } else {
    resultBox.style.backgroundColor = "red";   // ❌ Qizil
    resultBox.style.color = "white";
    resultBox.textContent = Natija: Yutqazdingiz!\nSiz o‘ylagan son: ${userValue}\nRobot o‘ylagan son: ${robotValue};
  }
});