
const questions = [
    {
        id: 1,
        q: "Le « devoir de mise en garde » correspond à :",
        a: [
            "La vérification de la rentabilité du projet de l’emprunteur",
            "La vérification de l’état de santé de l’emprunteur",
            "La vérification de la viabilité du projet de l’emprunteur",
            "La vérification de l’honorabilité des intervenants à l’origine du projet de l’emprunteur"
        ],
        correct: "c"
    },
    {
        id: 2,
        q: "Un IOBSP proposant à la fois des crédits immobiliers et des prêts à la consommation signe :",
        a: [
            "Une seule convention de partenariat avec l’établissement financier",
            "Une seule convention portant sur du prêt immobilier",
            "Une seule convention portant sur du prêt à la consommation",
            "Une convention portant sur du prêt immobilier et une convention portant sur du prêt à la consommation"
        ],
        correct: "d"
    },
    {
        id: 3,
        q: "Qu’est-ce qu’un co-emprunteur ?",
        a: [
            "Une personne qui achète un bien avec une autre personne",
            "Une personne coacquéreur",
            "Une personne qui emprunte avec une autre personne",
            "Une personne qui se porte caution"
        ],
        correct: "c"
    },
    {
        id: 4,
        q: "Sous quelle forme les informations réglementaires fournies par l’IOBSP doivent-elles être mises à la disposition du client ?",
        a: [
            "Exclusivement au moyen d’une présentation orale",
            "Uniquement après la conclusion du contrat",
            "Uniquement au cours d’un échange téléphonique non enregistré",
            "Sur un support durable auquel le client a facilement accès"
        ],
        correct: "d"
    },
    {
        id: 5,
        q: "Le surendettement résulte de plusieurs types de circonstances. L’une des circonstances qui correspond au surendettement passif est :",
        a: [
            "Une dépendance aux jeux d'argent",
            "L’excès de crédit",
            "Le chômage",
            "Une mauvaise gestion du budget familial"
        ],
        correct: "c"
    },
    {
        id: 6,
        q: "Les mesures anti-endettement de la loi Châtel visent essentiellement à encadrer :",
        a: [
            "Le crédit renouvelable",
            "Les intermédiaires bancaires",
            "Les organismes de crédit",
            "Les consommateurs"
        ],
        correct: "a"
    },
    {
        id: 7,
        q: "Un co-emprunteur est soumis aux mêmes droits et obligations contractuelles que l’emprunteur.",
        a: [
            "Toujours",
            "Jamais",
            "Uniquement si le co-emprunteur donne son consentement",
            "Uniquement si l’emprunteur donne son accord"
        ],
        correct: "a"
    },
    {
        id: 8,
        q: "Lorsqu’un ménage a une mauvaise gestion de ses revenus, il peut se retrouver dans une situation de surendettement :",
        a: [
            "Actif",
            "Institutionnel",
            "Collectif",
            "Administratif"
        ],
        correct: "a"
    },
    {
        id: 9,
        q: "Depuis la loi Lagarde, le délai de rétractation accordé aux clients de crédits à la consommation est de :",
        a: [
            "30 jours",
            "14 jours",
            "3 jours",
            "7 jours"
        ],
        correct: "b"
    },
    {
        id: 10,
        q: "À compter du dépôt du dossier complet, de quel délai la commission dispose-t-elle pour examiner sa recevabilité et décider de son orientation ?",
        a: [
            "Aucune limite",
            "6 mois",
            "1 mois",
            "3 mois"
        ],
        correct: "d"
    },
    {
        id: 11,
        q: "Avant de nouer une relation contractuelle avec un client, un intermédiaire en opérations de banque et services de paiement doit vérifier :",
        a: [
            "Son patrimoine",
            "Ses besoins en financement",
            "Sa capacité de remboursement",
            "Son identité"
        ],
        correct: "d"
    },
    {
        id: 12,
        q: "Quels sont les 2 types de surendettement observés en France ?",
        a: [
            "Le surendettement individuel et le surendettement collectif",
            "Le surendettement ponctuel et le surendettement conjoncturel",
            "Le surendettement passif et le surendettement actif",
            "Le surendettement positif et le surendettement négatif"
        ],
        correct: "c"
    },
    {
        id: 13,
        q: "Quelle est l’autre appellation de la Loi Borloo ?",
        a: [
            "Loi de la seconde chance",
            "Loi de la prévention",
            "Loi de la rénovation",
            "Loi de la commission"
        ],
        correct: "a"
    },
    {
        id: 14,
        q: "Pour fonder une analyse objective du marché, que doivent faire les IOBSP ?",
        a: [
            "Limiter leur analyse au premier contrat proposé par un établissement",
            "Laisser le client comparer seul les contrats sans lui fournir d’explication",
            "Présenter systématiquement le contrat qui procure la rémunération la plus élevée",
            "Analyser un nombre suffisant de contrats afin de proposer une solution adaptée aux besoins du client"
        ],
        correct: "d"
    },
    {
        id: 15,
        q: "Que doit faire un IOBSP s’il ne peut vérifier la véracité des éléments lui permettant de nouer une relation contractuelle avec un client en toute sérénité ?",
        a: [
            "Informer la Banque de France",
            "Faire une déclaration à Tracfin",
            "Arrêter la relation précontractuelle",
            "Demander des éléments complémentaires"
        ],
        correct: "c"
    },
    {
        id: 16,
        q: "Une convention de partenariat entre un IOBSP et une banque est en principe valable :",
        a: [
            "1 an",
            "5 ans",
            "3 ans",
            "2 ans"
        ],
        correct: "a"
    }
];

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
