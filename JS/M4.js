 /*bdd réponses*/
const questions = [
    {
        id: 1,
        q: "Dans le cadre des sûretés :",
        a: [
            "L’hypothèque est une sûreté réelle",
            "La sûreté personnelle porte sur un bien",
            "L'hypothèque légale spéciale est une sûreté personnelle",
            "Le nantissement est une sûreté personnelle"
        ],
        correct: "a"
    },
    {
        id: 2,
        q: "Une sûreté réelle est constituée par :",
        a: [
            "Un cautionnement",
            "Une garantie autonome",
            "Une lettre d’intention",
            "Un gage"
        ],
        correct: "d"
    },
    {
        id: 3,
        q: "Lequel des biens suivants peut être nanti ?",
        a: [
            "Une clientèle",
            "Un bien immeuble compris dans un fonds de commerce",
            "Un outil seul",
            "Un bien immobilier"
        ],
        correct: "a"
    },
    {
        id: 4,
        q: "Dans le cadre des principales garanties liées aux crédits des professionnels, le nantissement doit :",
        a: [
            "Être enregistré sur un registre spécifique tenu par le greffe du Tribunal de commerce",
            "Être listé sur une liste spécifique tenue par la mairie",
            "Faire l’objet d’un séquestre sur un compte tenu par le notaire",
            "Faire l’objet d’une déclaration auprès de la Banque de France"
        ],
        correct: "a"
    },
    {
        id: 5,
        q: "Une hypothèque se prend pour :",
        a: [
            "La durée du prêt + 1 an",
            "La durée du prêt + 18 mois",
            "La durée du prêt",
            "La durée du prêt + 3 ans"
        ],
        correct: "a"
    },
    {
        id: 6,
        q: "L’une des garanties liées à un financement est :",
        a: [
            "Le cautionnement préférentiel",
            "L’hypothèque",
            "La convention AREAS",
            "L’ADI"
        ],
        correct: "b"
    },
    {
        id: 7,
        q: "Un même bien peut être grevé de plusieurs hypothèques.",
        a: [
            "Seulement si le bien a une valeur supérieure à 500 000 €",
            "Vrai",
            "Faux",
            "Uniquement si le notaire donne son accord"
        ],
        correct: "b"
    },
    {
        id: 8,
        q: "À quoi sert une garantie dans le cadre de la mise en place d’un prêt immobilier ?",
        a: [
            "À protéger le bien d’une éventuelle saisie",
            "À protéger l’établissement prêteur en cas de défaillance du ou des emprunteurs",
            "À protéger les héritiers en cas de décès du ou des emprunteurs",
            "À protéger le ou les emprunteurs en cas de sinistre sur le bien"
        ],
        correct: "b"
    },
    {
        id: 9,
        q: "Dans le cadre des crédits aux professionnels, le cautionnement solidaire :",
        a: [
            "Ne se transmet pas par succession",
            "Peut être disproportionné aux capacités financières des dirigeants",
            "Est systématiquement demandé au dirigeant sans clause spécifique en ce sens",
            "Est fréquemment demandé au dirigeant dans le cadre du financement de leur société"
        ],
        correct: "d"
    },
    {
        id: 10,
        q: "Quel est le rôle principal du cautionnement dans un contrat ?",
        a: [
            "Organiser le remboursement progressif d'une dette",
            "Permettre de transférer une dette à une autre personne",
            "Garantir le paiement d'une dette par une personne tierce",
            "Assurer la saisie des biens de l'emprunteur"
        ],
        correct: "c"
    },
    {
        id: 11,
        q: "Dans le cadre de la sûreté réelle mobilière :",
        a: [
            "Le créancier qui reçoit le bien peut vendre celui-ci",
            "La sûreté peut être prévue de façon légale, judiciaire ou contractuelle",
            "Le gage ne doit pas être formalisé par écrit",
            "La personne qui constitue le gage doit être propriétaire de la chose"
        ],
        correct: "d"
    },
    {
        id: 12,
        q: "Dans le cadre d’un cautionnement par une personne physique, à partir de combien d’incidents de paiement un créancier doit-il faire une déclaration auprès de l’organisme de cautionnement ?",
        a: [
            "3 incidents",
            "2 incidents",
            "5 incidents",
            "1 incident"
        ],
        correct: "d"
    },
    {
        id: 13,
        q: "Qui inscrit l’hypothèque au service de la publicité foncière ?",
        a: [
            "Le notaire",
            "La banque",
            "L’agent immobilier",
            "La Banque de France"
        ],
        correct: "a"
    },
    {
        id: 14,
        q: "En tant que sûreté, le gage :",
        a: [
            "Porte sur un bien meuble corporel",
            "Porte sur un immeuble",
            "Porte sur un bien meuble incorporel",
            "Est une sûreté personnelle"
        ],
        correct: "a"
    },
    {
        id: 15,
        q: "Une hypothèque légale spéciale (anciennement Privilège de prêteur de deniers) :",
        a: [
            "Ne fait pas obligatoirement l’objet d’un acte notarié",
            "Peut être prise sur un bien en construction",
            "Permet à l’établissement financier de se substituer à l’emprunteur s’il ne rembourse pas son prêt",
            "Est inscrite au service de la publicité foncière"
        ],
        correct: "d"
    },
    {
        id: 16,
        q: "En cas de revente d’un bien hypothéqué avant le terme prévu, que devra payer l’emprunteur ?",
        a: [
            "Des frais d’huissier",
            "Des frais de justice",
            "Des frais de mainlevée",
            "Des frais de dossier à la banque"
        ],
        correct: "c"
    },
    {
        id: 17,
        q: "Dans le cadre des principales garanties liées aux crédits des professionnels, le nantissement doit :",
        a: [
            "Être listé sur une liste spécifique tenue par la mairie",
            "Faire l’objet d’une déclaration auprès de la Banque de France",
            "Faire l’objet d’un séquestre sur un compte tenu par le notaire",
            "Être enregistré sur un registre spécifique tenu par le greffe du Tribunal de commerce"
        ],
        correct: "d"
    },
    {
        id: 20,
        q: "Une hypothèque constitue :",
        a: [
            "Une sûreté réelle",
            "Une sûreté préférentielle",
            "Une sûreté personnelle",
            "Une sûreté substantielle"
        ],
        correct: "a"
    },
    {
        id: 21,
        q: "Pour quel type de financement peut-on utiliser une hypothèque légale spéciale (prêteur de deniers) ?",
        a: [
            "L’achat d’un bien existant",
            "La construction d’une maison individuelle",
            "Le rachat d’un prêt ou le regroupement de crédits",
            "L’achat d’un bien en VEFA"
        ],
        correct: "a"
    },
    {
        id: 22,
        q: "Les créanciers privilégiés sont :",
        a: [
            "Des créanciers qui sont les premiers à être remboursés",
            "Des créanciers qui ne détiennent jamais de créance",
            "Des créanciers qui sont les derniers à être remboursés",
            "Des créanciers qui ne bénéficient pas de sûreté"
        ],
        correct: "a"
    },
    {
        id: 23,
        q: "Il existe des frais de mainlevée dans le cadre d’une garantie avec caution :",
        a: ["Cela dépend du montant du prêt","Vrai","Faux","Cela dépend du taux d’endettement de l’emprunteur"],correct: "c"}];


// ==========================================
// CONFIGURATION
// ==========================================

const SERIES_SIZE = 8;

let remainingIndices = [];
let currentSeries = [];
let index = 0;

let scoreSeries = 0;
let totalScore = 0;
let totalAnswered = 0;

let selectedAnswer = null;
let lastSeries = [];

// ==========================================
// AFFICHER / MASQUER LES ÉLÉMENTS
// ==========================================

function setVisible(id, visible) {
    const element = document.getElementById(id);

    element.hidden = !visible;
    element.style.display = visible ? "" : "none";
}

// ==========================================
// MÉLANGE ALÉATOIRE
// ==========================================

function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// ==========================================
// DÉMARRAGE
// ==========================================

function begin() {

    remainingIndices = shuffle(
        Array.from(
            { length: questions.length },
            (_, i) => i
        )
    );

    totalScore = 0;
    totalAnswered = 0;

    startSeries();
}

// ==========================================
// NOUVELLE SÉRIE
// ==========================================

function startSeries() {

    currentSeries = remainingIndices.splice(0, SERIES_SIZE);

    lastSeries = [...currentSeries];

    index = 0;
    scoreSeries = 0;
    selectedAnswer = null;

    setVisible("start", false);
    setVisible("result", false);
    setVisible("quiz", true);

    render();
}

// ==========================================
// AFFICHAGE QUESTION
// ==========================================

function render() {

    const item = questions[currentSeries[index]];

    selectedAnswer = null;

    document.getElementById("counter").textContent =
        `Question ${index + 1} / ${currentSeries.length}`;

    document.getElementById("scoreLive").textContent =
        `Score : ${scoreSeries} / ${index}`;

    document.getElementById("progressBar").style.width =
        `${(index / currentSeries.length) * 100}%`;

    document.getElementById("questionText").textContent = item.q;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    item.a.forEach((answer, i) => {

        const letter = ["a", "b", "c", "d"][i];

        const button = document.createElement("button");
        button.className = "answer-option";
        button.type = "button";

        button.innerHTML = `
            <span class="answer-letter">${letter.toUpperCase()}</span>
            <span>${answer}</span>
        `;

        button.addEventListener("click", () => {

            document.querySelectorAll(".answer-option")
                .forEach(btn => btn.classList.remove("selected"));

            button.classList.add("selected");

            selectedAnswer = letter;

            // Activation du bouton Valider
            document.getElementById("validateBtn").disabled = false;
        });

        answers.appendChild(button);
    });

    document.getElementById("feedback").textContent = "";

    const validateButton = document.getElementById("validateBtn");
    validateButton.disabled = true;

    setVisible("validateBtn", true);
    setVisible("nextBtn", false);
}

// ==========================================
// VALIDATION
// ==========================================

function validate() {

    if (selectedAnswer === null) {
        alert("Veuillez sélectionner une réponse.");
        return;
    }

    const item = questions[currentSeries[index]];

    const correct = selectedAnswer === item.correct;

    if (correct) {
        scoreSeries++;
        totalScore++;
    }

    totalAnswered++;

    const feedback = document.getElementById("feedback");

    if (correct) {
        feedback.textContent = "Bonne réponse !";
    } else {
        feedback.textContent =
            `Mauvaise réponse. La bonne réponse était : ${item.correct.toUpperCase()}.`;
    }

    document.querySelectorAll(".answer-option").forEach((btn, i) => {

        const letter = ["a", "b", "c", "d"][i];

        btn.disabled = true;

        if (letter === item.correct) {
            btn.classList.add("correct");
        } else if (letter === selectedAnswer) {
            btn.classList.add("incorrect");
        }
    });

    document.getElementById("scoreLive").textContent =
        `Score : ${scoreSeries} / ${index + 1}`;

    document.getElementById("progressBar").style.width =
        `${((index + 1) / currentSeries.length) * 100}%`;

    setVisible("validateBtn", false);
    setVisible("nextBtn", true);
}

// ==========================================
// QUESTION SUIVANTE
// ==========================================

function next() {

    index++;

    if (index < currentSeries.length) {
        render();
    } else {
        showResult();
    }
}

// ==========================================
// FIN DE LA SÉRIE
// ==========================================

function showResult() {

    setVisible("quiz", false);
    setVisible("result", true);

    document.getElementById("finalScore").textContent =
        `${scoreSeries} / ${currentSeries.length}`;

    document.getElementById("resultMessage").textContent =
        `Vous avez obtenu ${scoreSeries} bonne(s) réponse(s) sur ${currentSeries.length}.`;

    setVisible("restartBtn", remainingIndices.length > 0);
    setVisible("stopBtn", true);
    setVisible("reviewBtn", true);
    setVisible("review", false);
}

// ==========================================
// CORRIGÉ
// ==========================================

function buildReview() {

    const review = document.getElementById("review");

    review.innerHTML = "";

    lastSeries.forEach((questionIndex, i) => {

        const item = questions[questionIndex];

        const div = document.createElement("div");
        div.className = "correction-item";

        const correctIndex = ["a", "b", "c", "d"].indexOf(item.correct);

        div.innerHTML = `
            <h3>Question ${i + 1}</h3>
            <p>${item.q}</p>
            <p><strong>Bonne réponse :</strong>
            ${item.correct.toUpperCase()} - ${item.a[correctIndex]}</p>
        `;

        review.appendChild(div);
    });
}

function toggleReview() {

    const review = document.getElementById("review");

    if (review.hidden) {
        buildReview();
        setVisible("review", true);
    } else {
        setVisible("review", false);
    }
}

// ==========================================
// ARRÊT DU QUESTIONNAIRE
// ==========================================

function endSession() {

    setVisible("quiz", false);
    setVisible("result", true);

    document.getElementById("finalScore").textContent =
        `${totalScore} / ${totalAnswered}`;

    document.getElementById("resultMessage").textContent =
        `Questionnaire terminé : ${totalScore} bonne(s) réponse(s) sur ${totalAnswered}.`;

    setVisible("restartBtn", false);
    setVisible("stopBtn", false);
    setVisible("reviewBtn", false);
    setVisible("review", false);
}

// ==========================================
// BARRE D'ESPACE
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.code !== "Space" || event.repeat) {
        return;
    }

    const nextButton = document.getElementById("nextBtn");

    // On ne réagit que si le bouton Question suivante est visible
    if (
        !nextButton.hidden &&
        nextButton.style.display !== "none"
    ) {
        event.preventDefault();
        next();
    }
});

// ==========================================
// ASSOCIATION DES BOUTONS
// ==========================================

document.getElementById("startBtn")
    .addEventListener("click", begin);

document.getElementById("validateBtn")
    .addEventListener("click", validate);

document.getElementById("nextBtn")
    .addEventListener("click", next);

document.getElementById("restartBtn")
    .addEventListener("click", startSeries);

document.getElementById("stopBtn")
    .addEventListener("click", endSession);

document.getElementById("reviewBtn")
    .addEventListener("click", toggleReview);
