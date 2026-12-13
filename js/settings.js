const settings_toast = bootstrap.Toast.getOrCreateInstance(document.querySelector("#liveToast"));

var szam = document.querySelector("#kerdesekSzama");
var tipus = document.querySelector("#questiontype");
var nehezseg = document.querySelector("#nehezseg");
var gomb = document.querySelector("#mentesGomb");

// betöltés, ha van mentett adat
if (localStorage.getItem("kerdesekSzama") !== null) {
    szam.value = localStorage.getItem("kerdesekSzama");
    tipus.value = localStorage.getItem("questionType");
    nehezseg.value = localStorage.getItem("nehezseg");
}

// mentés gombra
gomb.addEventListener("click", function () {
    var mindenJo = true;

    // előző hibák törlése
    szam.classList.remove("is-invalid");
    tipus.classList.remove("is-invalid");
    nehezseg.classList.remove("is-invalid");

    // ellenőrzés
    if (szam.value < 1 || szam.value > 12) {
        szam.classList.add("is-invalid");
        mindenJo = false;
    }
    if (tipus.selectedIndex === 0) {
        tipus.classList.add("is-invalid");
        mindenJo = false;
    }
    if (nehezseg.selectedIndex === 0) {
        nehezseg.classList.add("is-invalid");
        mindenJo = false;
    }

    // mentés, ha minden rendben
    if (mindenJo) {
        localStorage.setItem("kerdesekSzama", szam.value);
        localStorage.setItem("questiontype", tipus.value);
        localStorage.setItem("nehezseg", nehezseg.value);
        settings_toast.show();
    }
});