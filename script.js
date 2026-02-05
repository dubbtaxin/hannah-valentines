const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");

const messages = [
  "Nah try again 😂",
  "Be fr Hannah",
  "That button is broken 😌",
  "Wrong choice",
  "You know the answer 💕"
];

noBtn.addEventListener("click", () => {
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 100);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  message.textContent = messages[Math.floor(Math.random() * messages.length)];
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      background:#ff4d6d;
      color:white;
      text-align:center;
      padding:20px;
    ">
      <h1>Yayyy 💖</h1>
      <h2>Happy Valentine’s Day Hannah 🥰</h2>
      <p style="margin-top:20px;font-size:1.2rem;">
        Now text me so I don’t look dumb 😭❤️
      </p>
    </div>
  `;
});
