const characters = [
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q",
  "R","S","T","U","V","W","X","Y","Z",
  "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o",
  "p","q","r","s","t","u","v","w","x","y","z",
  "0","1","2","3","4","5","6","7","8","9",
  "@","#"
];

let randomPasswordBtn = document.getElementById("generateBtn");
let password1 = document.getElementById("password1");
let password2 = document.getElementById("password2");

function randomCharacter() {
  let randomIndex = Math.floor(Math.random() * characters.length);
  return characters[randomIndex];
}

function generatePasswords() {
  let pass1 = "";
  let pass2 = "";
  for (let i = 0; i < 12; i++) {
    pass1 += randomCharacter();
    pass2 += randomCharacter();
  }
  password1.value = pass1;
  password2.value = pass2;
}

function copyPassword(inputElement) {
  navigator.clipboard.writeText(inputElement.value);
  alert("Copied: " + inputElement.value);
}

randomPasswordBtn.addEventListener("click", generatePasswords);
password1.addEventListener("click", () => copyPassword(password1));
password2.addEventListener("click", () => copyPassword(password2));