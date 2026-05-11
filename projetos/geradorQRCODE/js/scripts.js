const container = document.querySelector(".container");
const qrCodeBtn = document.querySelector("#input-box button");
const qrCodeInput = document.querySelector("#input-box input");
const qrCodeImg = document.querySelector("#qr-code img");

function generateQrCode() {
  const qrCodeInputValue = qrCodeInput.value;

  if (!qrCodeInputValue) return;
  qrCodeBtn.innerHTML = "Gerando código...";
  qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeInputValue}`;

  qrCodeImg.addEventListener("load", () => {
    container.classList.add("ativo");
      qrCodeBtn.innerHTML = "Código criado!";
  });
}

qrCodeBtn.addEventListener("click", () => {
  generateQrCode();
});

qrCodeInput.addEventListener("keydown", (e) => {
  if(e.code === "Enter"){
      generateQrCode();
    }
});

qrCodeInput.addEventListener("keyup", () => {
  if(!qrCodeInput.value){
    container.classList.remove("ativo");
    qrCodeBtn.innerHTML = "Gerar QR Code"
    }
});
