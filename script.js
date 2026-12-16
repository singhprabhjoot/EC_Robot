const slide = document.querySelectorAll(".slide");
const progresso = document.getElementById("progresso");
const contatoreSlide = document.getElementById("contatore-slide");
const contenitorePunti = document.getElementById("punti");
const bagliore = document.getElementById("bagliore");
const pupillaSinistra = document.getElementById("pupilla-sx");
const pupillaDestra = document.getElementById("pupilla-dx");
const titoloHero = document.getElementById("titolo-hero");
const lettere = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@";

let punti = [];
let slideCorrente = 0;
let passoDecifra = 0;


function creaPunti() {
    for (let i = 0; i < slide.length; i++) {
        let punto = document.createElement("button");
        punto.className = "punto";
        punto.setAttribute("aria-label", slide[i].getAttribute("data-titolo"));
        punto.setAttribute("title", slide[i].getAttribute("data-titolo"));
        punto.setAttribute("data-numero", i);
        punto.addEventListener("click", cliccaPunto);
        contenitorePunti.appendChild(punto);
        punti.push(punto);
    }
}

function cliccaPunto(evento) {
    vaiAllaSlide(parseInt(evento.currentTarget.getAttribute("data-numero")));
}

function vaiAllaSlide(numero) {
    if (numero < 0 || numero >= slide.length) {
        return;
    }
    slide[numero].scrollIntoView({ behavior: "smooth" });
}

function trovaSlideCorrente() {
    let trovata = 0;
    for (let i = 0; i < slide.length; i++) {
        if (slide[i].getBoundingClientRect().top <= window.innerHeight * 0.5) {
            trovata = i;
        }
    }
    return trovata;
}

function aggiornaScorrimento() {
    slideCorrente = trovaSlideCorrente();

    for (let i = 0; i < slide.length; i++) {
        if (slide[i].getBoundingClientRect().top < window.innerHeight * 0.75) {
            slide[i].classList.add("visibile");
        }
        punti[i].classList.remove("attivo");
    }
    punti[slideCorrente].classList.add("attivo");

    let scorso = window.scrollY;
    let totale = document.documentElement.scrollHeight - window.innerHeight;
    progresso.style.width = (scorso / totale) * 100 + "%";

    let numero = String(slideCorrente + 1).padStart(2, "0");
    contatoreSlide.textContent = numero + " / " + slide.length;

    controllaContatori();
}

function premiTasto(evento) {
    if (evento.key == "ArrowDown" || evento.key == "PageDown") {
        evento.preventDefault();
        vaiAllaSlide(slideCorrente + 1);
    }
    if (evento.key == "ArrowUp" || evento.key == "PageUp") {
        evento.preventDefault();
        vaiAllaSlide(slideCorrente - 1);
    }
}

creaPunti();
window.addEventListener("scroll", aggiornaScorrimento);
document.addEventListener("keydown", premiTasto);


function muoviMouse(evento) {
    bagliore.style.left = evento.clientX + "px";
    bagliore.style.top = evento.clientY + "px";

    let x = (evento.clientX / window.innerWidth) * 2 - 1;
    let y = (evento.clientY / window.innerHeight) * 2 - 1;
    let movimento = "translate(" + x * 14 + "px, " + y * 14 + "px)";
    pupillaSinistra.style.transform = movimento;
    pupillaDestra.style.transform = movimento;
}

document.addEventListener("mousemove", muoviMouse);


function decifraTitolo() {
    let finale = titoloHero.getAttribute("data-testo");
    let testo = "";

    for (let i = 0; i < finale.length; i++) {
        if (i < passoDecifra / 4) {
            testo = testo + finale[i];
        } else {
            testo = testo + lettere[Math.floor(Math.random() * lettere.length)];
        }
    }

    titoloHero.textContent = testo;
    passoDecifra = passoDecifra + 1;

    if (passoDecifra <= finale.length * 4 + 4) {
        setTimeout(decifraTitolo, 60);
    }
}

decifraTitolo();


const carte = document.querySelectorAll(".carta");

function seguiLuce(evento) {
    let carta = evento.currentTarget;
    let riquadro = carta.getBoundingClientRect();
    carta.style.setProperty("--x", evento.clientX - riquadro.left + "px");
    carta.style.setProperty("--y", evento.clientY - riquadro.top + "px");
}

for (let i = 0; i < carte.length; i++) {
    carte[i].addEventListener("mousemove", seguiLuce);
}


const carteInclinabili = document.querySelectorAll(".inclina");

function inclinaCarta(evento) {
    let carta = evento.currentTarget;
    let riquadro = carta.getBoundingClientRect();
    let x = (evento.clientX - riquadro.left) / riquadro.width - 0.5;
    let y = (evento.clientY - riquadro.top) / riquadro.height - 0.5;
    carta.style.transform = "perspective(700px) rotateX(" + -y * 14 + "deg) rotateY(" + x * 14 + "deg)";
}

function raddrizzaCarta(evento) {
    evento.currentTarget.style.transform = "";
}

for (let i = 0; i < carteInclinabili.length; i++) {
    carteInclinabili[i].addEventListener("mousemove", inclinaCarta);
    carteInclinabili[i].addEventListener("mouseleave", raddrizzaCarta);
}


const bottoniMagnetici = document.querySelectorAll(".magnetico");

function attiraBottone(evento) {
    let bottone = evento.currentTarget;
    let riquadro = bottone.getBoundingClientRect();
    let x = evento.clientX - (riquadro.left + riquadro.width / 2);
    let y = evento.clientY - (riquadro.top + riquadro.height / 2);
    bottone.style.transform = "translate(" + x * 0.25 + "px, " + y * 0.25 + "px)";
}

function lasciaBottone(evento) {
    evento.currentTarget.style.transform = "";
}

for (let i = 0; i < bottoniMagnetici.length; i++) {
    bottoniMagnetici[i].addEventListener("mousemove", attiraBottone);
    bottoniMagnetici[i].addEventListener("mouseleave", lasciaBottone);
}


const leggi = document.querySelectorAll(".legge");

function apriLegge(evento) {
    evento.currentTarget.classList.toggle("aperta");
}

for (let i = 0; i < leggi.length; i++) {
    leggi[i].addEventListener("click", apriLegge);
}


const casi = document.querySelectorAll(".caso");

function apriCaso(evento) {
    evento.currentTarget.classList.toggle("aperto");
}

for (let i = 0; i < casi.length; i++) {
    casi[i].addEventListener("click", apriCaso);
}


const teorie = {
    utilitarismo: {
        titolo: "Utilitarismo (Bentham, Mill)",
        testo: "È giusta l'azione che produce il maggior benessere per il maggior numero di persone. Contano le conseguenze.",
        robot: "Per un robot: scegliere l'opzione con meno vittime. Rischio: il bene della maggioranza può cancellare i diritti del singolo."
    },
    deontologia: {
        titolo: "Deontologia (Kant)",
        testo: "Esistono doveri da rispettare indipendentemente dalle conseguenze. Ogni persona è un fine, mai soltanto un mezzo.",
        robot: "Per un robot: non può sacrificare deliberatamente qualcuno, anche se così ne salverebbe altri."
    },
    virtu: {
        titolo: "Etica della virtù (Aristotele)",
        testo: "Conta il carattere di chi agisce: prudenza, giustizia, coraggio e responsabilità.",
        robot: "Per un robot: le virtù riguardano chi lo progetta, che deve creare tecnologie responsabili."
    },
    cura: {
        titolo: "Etica della cura",
        testo: "Al centro ci sono le relazioni, l'empatia e l'attenzione verso le persone più fragili.",
        robot: "Per un robot: un assistente può aiutare un anziano, ma non deve sostituire l'affetto umano."
    }
};

const schede = document.querySelectorAll(".scheda");

function mostraTeoria(nome) {
    let teoria = teorie[nome];
    document.getElementById("teoria-titolo").textContent = teoria.titolo;
    document.getElementById("teoria-testo").textContent = teoria.testo;
    document.getElementById("teoria-robot").textContent = teoria.robot;
}

function cliccaScheda(evento) {
    let schedaCliccata = evento.currentTarget;

    for (let i = 0; i < schede.length; i++) {
        schede[i].classList.remove("attiva");
    }

    schedaCliccata.classList.add("attiva");
    mostraTeoria(schedaCliccata.getAttribute("data-teoria"));
}

for (let i = 0; i < schede.length; i++) {
    schede[i].addEventListener("click", cliccaScheda);
}

mostraTeoria("utilitarismo");


const auto = document.getElementById("auto");
const lampo = document.getElementById("lampo");
const verdetto = document.getElementById("verdetto");

const testoMuro =
    "<p><strong>Hai salvato i bambini, sacrificando i passeggeri.</strong></p>" +
    "<p>Un utilitarista approverebbe: meno vittime. Un deontologo obietterebbe che l'auto ha tradito chi le aveva affidato la propria vita.</p>" +
    "<p>Paradosso del Moral Machine: vogliamo che le auto degli altri si comportino così, ma non compreremmo un'auto programmata per sacrificarci.</p>";

const testoDritto =
    "<p><strong>Hai protetto i passeggeri, travolgendo i pedoni.</strong></p>" +
    "<p>Si può dire che l'auto non abbia scelto attivamente di uccidere, ma i bambini attraversavano rispettando le regole e avevano diritto alla vita.</p>" +
    "<p>Con il velo d'ignoranza di Rawls, senza sapere se saresti passeggero o pedone, accetteresti questa regola?</p>";

const testoComune =
    "<p><em>Le linee guida tedesche del 2017 vietano di classificare le vite per età, genere o condizioni fisiche. " +
    "Nella realtà l'auto non sceglie «chi»: calcola frenata e spazio per ridurre il rischio per tutti.</em></p>";

let direzioneScelta = "";
let testoScelto = "";

function resetScena() {
    auto.classList.remove("verso-muro");
    auto.classList.remove("verso-strisce");
    lampo.classList.remove("attivo");
    verdetto.classList.remove("mostra");
}

function muoviAuto() {
    auto.classList.add(direzioneScelta);
}

function mostraVerdetto() {
    lampo.classList.add("attivo");
    verdetto.innerHTML = testoScelto + testoComune;
    verdetto.classList.add("mostra");
}

function avviaScelta() {
    resetScena();
    setTimeout(muoviAuto, 50);
    setTimeout(mostraVerdetto, 1650);
}

function scegliMuro() {
    direzioneScelta = "verso-muro";
    testoScelto = testoMuro;
    avviaScelta();
}

function scegliDritto() {
    direzioneScelta = "verso-strisce";
    testoScelto = testoDritto;
    avviaScelta();
}

document.getElementById("scelta-muro").addEventListener("click", scegliMuro);
document.getElementById("scelta-dritto").addEventListener("click", scegliDritto);
document.getElementById("scelta-reset").addEventListener("click", resetScena);


const contatori = document.querySelectorAll(".conta");
let contatoriPartiti = false;

function aumentaContatori() {
    let finito = true;

    for (let i = 0; i < contatori.length; i++) {
        let valore = parseInt(contatori[i].textContent);
        let fine = parseInt(contatori[i].getAttribute("data-fine"));

        if (valore < fine) {
            valore = valore + Math.ceil(fine / 40);
            if (valore > fine) {
                valore = fine;
            }
            contatori[i].textContent = valore;
            finito = false;
        }
    }

    if (finito == false) {
        setTimeout(aumentaContatori, 30);
    }
}

function controllaContatori() {
    if (contatoriPartiti == true) {
        return;
    }

    let posizione = contatori[0].getBoundingClientRect().top;

    if (posizione < window.innerHeight * 0.7) {
        contatoriPartiti = true;
        aumentaContatori();
    }
}


aggiornaScorrimento();