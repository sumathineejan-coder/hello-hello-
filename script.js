const welcomeText = document.getElementById("welcome-text");

// ทำให้ข้อความเด้งขึ้นลงเรื่อยๆ
setInterval(() => {
  welcomeText.style.transform = "scale(1.2)";
  setTimeout(() => {
    welcomeText.style.transform = "scale(1)";
  }, 300);
}, 1000);

// ทำให้เปลี่ยนสีข้อความไปเรื่อยๆ


setInterval(() => {
  welcomeText.style.color = colors[index];
  index = (index + 1) % colors.length;
}, 800);
