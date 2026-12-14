const questions = [
    {
        id: 1,
        q: "Un des objectifs du contrôle interne est de :",
        a: [
            "Limiter le nombre d’établissements agréés",
            "Améliorer l’image des banques françaises",
            "Fixer les règles du jeu entre les banques et les marchés financiers",
            "Fixer un corps de règles de référence pour les autorités de contrôle"
        ],
        correct: "d"
    },
    {
        id: 2,
        q: "Selon l’arrêté du 3 novembre 2014, qu’est-ce qu’une PSEE ?",
        a: [
            "Toute prestation fournie à titre ponctuel à l’établissement, même sans lien avec son agrément",
            "Un service juridique ou de formation confié à un cabinet externe",
            "Une prestation non stratégique confiée à un prestataire pour des raisons de coût",
            "Une activité externalisée dont la défaillance pourrait compromettre la conformité, la situation financière ou la continuité de service de la banque"
        ],
        correct: "d"
    },
    {
        id: 3,
        q: "Parmi les prestations suivantes, laquelle n’est pas considérée comme une PSEE ?",
        a: [
            "La gestion externalisée des dossiers de crédit",
            "Le traitement informatique des opérations de paiement",
            "La formation interne du personnel assurée par un organisme extérieur",
            "L’hébergement du système d’information bancaire"
        ],
        correct: "c"
    },
    {
        id: 4,
        q: "De quelle autorité dépend la DGCCRF ?",
        a: [
            "Du ministère de l’agriculture",
            "Du ministère de l’économie sociale et solidaire",
            "Du ministère chargé de l’économie",
            "Du ministère de la consommation"
        ],
        correct: "c"
    },
    {
        id: 5,
        q: "Que signifie le sigle DGCCRF ?",
        a: [
            "Direction générale de la concurrence, de la concertation et de la répression des fraudes",
            "Direction générale de la consommation, de la concurrence et de la répression des fraudes",
            "Direction générale de la consommation, de la concertation et de la répression des fraudes",
            "Direction générale de la concurrence, de la consommation et de la répression des fraudes"
        ],
        correct: "d"
    },
    {
        id: 6,
        q: "Quelle instance de l’ACPR a compétence pour prononcer une sanction ?",
        a: [
            "Le collège",
            "La commission d’examen",
            "La commission consultative",
            "La commission des sanctions"
        ],
        correct: "d"
    },
    {
        id: 7,
        q: "Quel est l’objectif du contrôle interne au niveau des établissements de crédit ?",
        a: [
            "La maîtrise des dépenses et des achats",
            "La maîtrise des risques bancaires",
            "La maîtrise des marchés",
            "La maîtrise des stratégies de développement"
        ],
        correct: "b"
    },
    {
        id: 8,
        q: "Les sanctions appliquées aux IOBSP en cas de non-respect de leurs obligations peuvent être de natures différentes, lesquelles ?",
        a: [
            "Civiles, pénales et/ou administratives",
            "Civiles, fiscales et/ou contractuelles",
            "Administratives, financières et/ou disciplinaires",
            "Pénales, commerciales et/ou fiscales"
        ],
        correct: "a"
    },
    {
        id: 9,
        q: "L’une des principales missions de l’ACPR consiste à :",
        a: [
            "Défendre les intérêts commerciaux des IOBSP",
            "Administrer le registre ORIAS",
            "Financer directement les établissements bancaires",
            "Protéger la clientèle des secteurs bancaire et assurantiel"
        ],
        correct: "d"
    },
    {
        id: 10,
        q: "Quel est le code qui encadre la plupart des sanctions liées au crédit à la consommation, au crédit immobilier ou au crédit hypothécaire ?",
        a: [
            "Le Livre III du Code de la Consommation",
            "Le Livre III du Code général des impôts",
            "Le Livre III du Code civil",
            "Le Livre V du Code monétaire et financier"
        ],
        correct: "a"
    },
    {
        id: 11,
        q: "Dans le cadre des comités spécialisés, celui qui est en charge des missions relatives à l'assistance du conseil d'administration est :",
        a: [
            "Le comité des rémunérations",
            "Le comité d'audit",
            "Le comité des risques",
            "Le comité des nominations"
        ],
        correct: "c"
    },
    {
        id: 12,
        q: "Quel pouvoir l’ACPR exerce-t-elle à l’égard des établissements relevant de sa compétence ?",
        a: [
            "Elle fixe les taux d’intérêt de tous les crédits",
            "Elle délivre les agréments prévus par la réglementation",
            "Elle immatricule les IOBSP sur le registre ORIAS",
            "Elle renouvelle chaque année tous les contrats bancaires"
        ],
        correct: "b"
    },
    {
        id: 13,
        q: "Qui est assujetti à l'arrêté du 3 novembre 2014 (qui remplace le règlement n° 97-02) relatif au contrôle interne ?",
        a: [
            "Les MIA",
            "Les établissements de crédit",
            "Les CIF",
            "Les IOBSP"
        ],
        correct: "b"
    },
    {
        id: 14,
        q: "Que signifie le sigle PSEE ?",
        a: [
            "Prestations de services échues externalisées",
            "Prestations de services essentielles élargies",
            "Prestations de services essentielles externalisées",
            "Prestations de services externes essentielles"
        ],
        correct: "c"
    },
    {
        id: 15,
        q: "Parmi les pouvoirs suivants, lequel appartient à l’ACPR ?",
        a: [
            "Le pouvoir de rendre les décisions des juridictions civiles",
            "Le pouvoir de délivrer les immatriculations ORIAS",
            "Le pouvoir de contrôle",
            "Le pouvoir de voter les lois"
        ],
        correct: "c"
    },
    {
        id: 16,
        q: "Un des rôles de l’ACPR est :",
        a: [
            "Vérifier l’inscription sur le registre unique pour les intermédiaires en assurance et les professionnels de la finance",
            "Contribuer à la stabilité du secteur financier",
            "Renforcer les conditions d’exercice pour les IOBSP",
            "Développer le nombre d’établissements bancaires en France"
        ],
        correct: "b"
    },
    {
        id: 17,
        q: "La DGCCRF a pour mission :",
        a: [
            "La protection environnementale",
            "L’amélioration de l’image des banques",
            "La protection du consommateur",
            "La protection de l'État"
        ],
        correct: "c"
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
