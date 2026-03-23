function ac() {
    document.getElementById("popup").style.display = "block";
}

function kapat() {
    document.getElementById("popup").style.display = "none";
}

// 🔥 SAAT SİSTEMİ

const saatListesi = [
    "10:00","11:00","12:00",
    "13:00","14:00","15:00",
    "16:00","17:00"
];

// örnek dolu saatler
const doluSaatler = ["12:00","15:00"];

document.getElementById("tarih").addEventListener("change", function () {

    const secilenTarih = new Date(this.value);
    const gun = secilenTarih.getDay();

    const saatDiv = document.getElementById("saatler");
    saatDiv.innerHTML = "";

    // Pazar kontrolü
    if (gun === 0) {
        saatDiv.innerHTML = "<p>Pazar günü kapalı</p>";
        return;
    }

    saatListesi.forEach(saat => {
    const div = document.createElement("div");
    div.classList.add("saat");

    if (doluSaatler.includes(saat)) {
        div.classList.add("dolu");
    } else {
        div.classList.add("bos");

        // ✅ BURAYA KOYUYORUZ
        div.onclick = function () {

            const berber = document.querySelector("select").value;
            const tarih = document.getElementById("tarih").value;

            const mesaj = `Merhaba, ${tarih} tarihinde saat ${saat} için ${berber} ile randevu almak istiyorum.`;

            const url = "https://wa.me/38978639329?text=" + encodeURIComponent(mesaj);

            window.open(url, "_blank");
        };
    }

    div.innerText = saat;
    saatDiv.appendChild(div);
});

});
div.onclick = function () {

    const berber = document.querySelector("select").value;
    const tarih = document.getElementById("tarih").value;

    const mesaj = `Merhaba, ${tarih} tarihinde saat ${saat} için ${berber} ile randevu almak istiyorum.`;

    const url = "https://wa.me/38978639329?text=" + encodeURIComponent(mesaj);

    window.open(url, "_blank");
};