const pages = [

{
title:"Bunu okumanı gerçekten isterim.",
text:`Sadece birkaç dakikanı alacak.

Sonuna kadar okur musun?`
},

{
title:"Belki bu mesajı benden beklemiyordun.",
text:`Belki de neden yazdı diye düşündün.

Ama içimde kalanları söylemeden
devam etmek istemedim.`
},

{
title:"Öncelikle senden özür diliyorum.",
text:`Seni kırdıysam...

Üzdüysem...

Yanlış hissettirdiysem...

Bunun için gerçekten üzgünüm.`
},

{
title:"Kendimi haklı çıkarmaya çalışmıyorum.",
text:`Çünkü bazen açıklamalar
yapılan şeyi değiştirmiyor.

Sadece bunu söylemeden
geçmek istemedim.`
},

{
title:"Son zamanlarda çok düşündüm.",
text:`Olanları tekrar tekrar düşündüm.

Belki farklı davranabilirdim.

Belki bazı cümleleri
hiç kurmamalıydım.`
},

{
title:"Hayatta bazı insanlar vardır.",
text:`Çok uzun süre tanımazsın.

Ama kısa zamanda bile
iz bırakırlar.

Sen de benim için
öyle biri oldun.`
},

{
title:"Son olarak...",
text:`Bu mesajın amacı
senden bir cevap beklemek değil.

Sadece içimde kalan
özrü sana ulaştırmaktı.

Teşekkür ederim.

— Şenol`
}

];

let index = 0;

const startBtn = document.getElementById("start");
const nextBtn = document.getElementById("next");

const loading = document.getElementById("loading");
const app = document.getElementById("app");

const title = document.getElementById("title");
const message = document.getElementById("message");

const bar = document.getElementById("bar");

const music = document.getElementById("music");
function typeWriter(element, text, speed = 35) {

element.innerHTML = "";

let i = 0;

const timer = setInterval(() => {

if (i < text.length) {

if (text.charAt(i) == "\n") {

element.innerHTML += "<br>";

} else {

element.innerHTML += text.charAt(i);

}

i++;

} else {

clearInterval(timer);

nextBtn.disabled = false;

}

}, speed);

}

function showPage() {

nextBtn.disabled = true;

title.style.opacity = 0;

message.style.opacity = 0;

setTimeout(() => {

title.innerHTML = pages[index].title;

title.style.opacity = 1;

message.style.opacity = 1;

typeWriter(message, pages[index].text);

bar.style.width = ((index + 1) / pages.length) * 100 + "%";

}, 400);

}

startBtn.onclick = () => {

loading.classList.add("hidden");

app.classList.remove("hidden");

music.volume = 0.18;

music.play().catch(() => {});

showPage();

};

nextBtn.onclick = () => {

index++;

if (index >= pages.length) {

nextBtn.style.display = "none";

title.innerHTML = "Teşekkür ederim.";

message.innerHTML =
"Kendine iyi bak.<br><br>— Şenol";

bar.style.width = "100%";

return;

}

showPage();

};
