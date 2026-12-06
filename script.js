let dark = document.getElementById("dark");
let card1 = document.getElementById("card1");
let card2 = document.getElementById("card2");
let card3 = document.getElementById("card3");

let seroe = document.getElementById("seroe");
let nol = document.getElementById("nol");
let like = document.getElementById("like");
let isLiked = false;

let matn = document.getElementById("matn");
let hide = document.getElementById("hide");

let rasm = document.getElementById("rasm");
let nomi = document.getElementById("nomi");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");



dark.onclick = () => {
  let isDark = document.body.classList.toggle("bg-neutral-900");

  if (isDark) {
    dark.textContent = "Light Mode☀️";
    dark.className =
      "px-4 py-2 rounded-[20px] bg-white text-black font-medium transition";
  } else {
    dark.textContent = "Dark Mode🌙";
    dark.className =
      "px-4 py-2 rounded-[20px] bg-black text-white font-medium transition";
  }
};


dark.onclick = () => {
    let isDark = document.body.classList.toggle("!bg-[#12121a]");


    card1.classList.toggle("!bg-[#1e1e2e]");
    card1.classList.toggle("text-white");


    card2.classList.toggle("!bg-[#1e1e2e]");
    card2.classList.toggle("text-white");


    card3.classList.toggle("!bg-[#1e1e2e]");
    card3.classList.toggle("text-white");


    matn.classList.toggle("!bg-[#2a2a3c]");


    if (isDark) {
        dark.textContent = "Light Mode ☀️";
        dark.className = "px-4 py-2 rounded-[20px] bg-white text-black font-medium transition";
    } else {
        dark.textContent = "Dark Mode 🌙";
        dark.className = "px-4 py-2 rounded-[20px] bg-black text-white font-medium transition";
    }
};





like.onclick = () => {
  if (isLiked === false) {
    nol.textContent = "1";
    seroe.textContent = "❤️";
    isLiked = true;
  } else {
    nol.textContent = "0";
    seroe.textContent = "🩶";
    isLiked = false;
  }
};



hide.onclick = () => {
    let isHidden = matn.classList.toggle("hidden");

    if (isHidden) {
        hide.textContent = "Ko'rsatish";
    } else {
        hide.textContent = "Yashirish";
    }
}



btn1.onclick = () => {
    rasm.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbiBR2144nHPxEw6znqCCXcJXqO3S-mtYY8WW__LjRAFHCh08ad2ATBkA&s=10";
    nomi.textContent = "1-rasm";
};

btn2.onclick = () => {
    rasm.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuSo7icbMASJ2xHZJ4IXV9ksIL9fgEOKbD5vgJNQOJKw&s=10";
    nomi.textContent = "2-rasm";
};

btn3.onclick = () => {
    rasm.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7trLRdYFxZ8-cgzTHWsGRf3N9Cldn3rZCI9oOXOkQbQ&s=10";
    nomi.textContent = "3-rasm";
};