 /*bdd réponses*/

const questionsM5QCM2 = [
    {
        id: 1,
        q: "À quoi correspond une majoration ?",
        a: [
            "C’est une cotisation de base majorée selon le nombre de co-emprunteurs",
            "C’est la cotisation de base majorée des frais de souscription",
            "C’est une cotisation majorée à la demande du client pour une couverture plus grande",
            "C’est un supplément de cotisation en sus de la cotisation de base"
        ],
        correct: "d"
    },
    {
        id: 2,
        q: "Dans le cadre des obligations bancaires :",
        a: [
            "Les caractéristiques des garanties minimales exigées par l’établissement bancaire ne sont pas indiquées dans la fiche standardisée d’information",
            "La fiche standardisée d’information est une présentation des taux d'intérêt d'une offre de crédit immobilier et de crédit à la consommation",
            "La fiche standardisée d’information précise la possibilité pour l’emprunteur de souscrire une assurance auprès de l’assureur de son choix",
            "Les caractéristiques du prêt ne sont pas précisées au sein de la fiche standardisée d’information"
        ],
        correct: "c"
    },
    {
        id: 3,
        q: "Qu’est-ce que le délai de carence ?",
        a: [
            "La période pendant laquelle l’assurance emprunteur ne couvre pas son client",
            "La période pendant laquelle l’emprunteur ne rembourse pas les échéances",
            "La période qui court entre la souscription d’un crédit immobilier et le versement du paiement de la 1ère échéance",
            "La période qui court entre la remise de la fiche standardisée d’information et l’acceptation de la délégation d’assurance par la banque"
        ],
        correct: "a"
    },
    {
        id: 4,
        q: "Quelle institution a établi la liste de critères permettant d’apprécier l’équivalence du niveau de garanties ?",
        a: [
            "La Fédération Bancaire Française",
            "La Banque de France",
            "Le Comité Consultatif du Secteur Financier",
            "La Direction générale de la concurrence, de la consommation et de la répression des fraudes"
        ],
        correct: "c"
    },
    {
        id: 5,
        q: "L’état de santé de l’emprunteur peut-il avoir une incidence sur le coût de l’assurance ?",
        a: [
            "Oui mais uniquement pour les crédits immobiliers",
            "Oui mais uniquement pour les crédits à la consommation",
            "Non, cela est interdit",
            "Oui, cela peut avoir une incidence"
        ],
        correct: "d"
    },
    {
        id: 6,
        q: "Si aucune solution d’assurance n’est acceptée :",
        a: [
            "L’assuré ne peut pas souscrire un crédit immobilier",
            "L’assuré peut se tourner vers des garanties alternatives, appréciées à la discrétion des banques",
            "L’assuré est dans l’obligation d’effectuer un apport minimum de 30% du montant du crédit souscrit",
            "L’assuré peut saisir la Banque de France"
        ],
        correct: "b"
    },
    {
        id: 7,
        q: "Qui peut bénéficier de la convention AERAS ?",
        a: [
            "Uniquement les personnes vivant seules",
            "Uniquement les seniors",
            "Tout un chacun",
            "Uniquement les personnes ayant un risque aggravé de santé"
        ],
        correct: "d"
    },
    {
        id: 8,
        q: "La fiche standardisée d’information permet :",
        a: [
            "De résilier son assurance de prêt à la consommation",
            "D’appréhender les personnes en situation de surendettement",
            "De clôturer les comptes bancaires d’un client",
            "De faciliter la comparaison des différentes solutions d’assurance emprunteur"
        ],
        correct: "d"
    },
    {
        id: 9,
        q: "Quel est l'objectif principal de la fiche standardisée d'information dans le cadre de l'assurance emprunteur ?",
        a: [
            "Permettre à l'emprunteur de comparer facilement les offres d'assurance emprunteur",
            "Résilier un contrat d'assurance emprunteur avant la fin du prêt",
            "Faciliter la souscription d'une assurance emprunteur sans déclaration de santé",
            "Obtenir une couverture d'assurance emprunteur à un tarif réduit"
        ],
        correct: "a"
    },
    {
        id: 10,
        q: "Dans le cadre de la convention AERAS, le questionnaire de santé remis à l’emprunteur doit être rempli :",
        a: [
            "Par lui-même",
            "Par son médecin traitant",
            "Par sa famille",
            "Par le médecin conseil de la compagnie d’assurance"
        ],
        correct: "a"
    },
    {
        id: 11,
        q: "Qu'est-ce que la convention AERAS ?",
        a: [
            "Elle facilite l’accès au crédit pour des personnes présentant un risque aggravé de santé",
            "Elle interdit aux personnes ayant eu un grave problème de santé de souscrire un prêt",
            "Elle favorise l’accès des crédits à la consommation pour un montant supérieur à 50 000€",
            "Elle restreint l’accès des crédits aux personnes ayant eu de graves problèmes de santé"
        ],
        correct: "a"
    },
    {
        id: "12a",
        q: "En principe, la notion de « risque aggravé » peut être utilisée par les assureurs :",
        a: [
            "Pour les personnes qui sont à découvert au moment de la souscription du prêt",
            "Pour les personnes qui exercent une profession particulière",
            "Pour les personnes qui souscrivent plusieurs prêts",
            "Pour les personnes qui souscrivent un prêt pour la 1ère fois"
        ],
        correct: "b"
    },
    {
        id: "13a",
        q: "Dans le cadre de la convention AERAS, quel est le délai global maximal prévu pour le traitement d’un dossier complet de prêt immobilier avec assurance ?",
        a: ["3 semaines", "15 semaines", "10 semaines", "5 semaines"],
        correct: "d"
    },
    {
        id: 12,
        q: "Dans le cadre de la souscription d’un crédit immobilier :",
        a: [
            "Il existe 7 garanties minimales exigées par les établissements bancaires",
            "Si le crédit est accordé à un seul emprunteur, l’établissement bancaire peut faire varier la quotité de 50% à 100%",
            "La fiche standardisée d’information permet de comparer les offres de crédit des établissements bancaires en termes de taux d’intérêt",
            "En fonction de la situation personnelle de l’emprunteur, l’établissement bancaire peut imposer la souscription de certaines garanties d’assurance"
        ],
        correct: "d"
    },
    {
        id: 13,
        q: "Dans le cadre d’une demande de crédit immobilier, aucune information médicale relative à une pathologie cancéreuse ne pourra être demandée à l’emprunteur, dès lors que le protocole thérapeutique est achevé depuis :",
        a: ["Plus de 5 ans", "Plus de 8 ans", "Plus de 2 ans", "Plus de 10 ans"],
        correct: "a"
    },
    {
        id: 14,
        q: "Le délai de carence débute :",
        a: [
            "À la réception par courrier postal de l’offre de crédit",
            "Le jour où l’emprunteur signe la fiche standardisée d’information",
            "Après le délai de rétractation laissé à l’emprunteur",
            "Dès la souscription du contrat"
        ],
        correct: "d"
    },
    {
        id: 15,
        q: "Dans le cadre d’un crédit immobilier :",
        a: [
            "En cas de refus de la délégation d’assurance par la banque, celle-ci n’est pas obligée de justifier son choix",
            "L’emprunteur n’a pas la possibilité de choisir son assureur pour souscrire une assurance de prêt",
            "Le prêteur peut modifier les conditions de taux du prêt prévues dans l’offre",
            "Une fiche d’information standardisée doit obligatoirement être remise à l’emprunteur"
        ],
        correct: "d"
    },
    {
        id: 16,
        q: "Qu'est-ce que l'équivalence de garantie dans le cadre de l'assurance emprunteur ?",
        a: [
            "L'assureur peut refuser toute offre d'assurance emprunteur d'un autre fournisseur, quelle que soit la couverture",
            "L'emprunteur peut choisir n'importe quelle assurance sans condition de couverture",
            "L'assurance choisie par l'emprunteur doit offrir un niveau de couverture au moins équivalent à celui exigé par la banque prêteuse",
            "L'équivalence de garantie signifie que l'emprunteur doit souscrire la même assurance que celle proposée par la banque"
        ],
        correct: "c"
    },
    {
        id: 17,
        q: "Quel est le rôle de la grille de référence AERAS ?",
        a: [
            "Fixer le taux d’intérêt applicable aux prêts immobiliers des personnes présentant un risque aggravé de santé",
            "Encadrer les conditions d’accès à l’assurance pour certaines pathologies, notamment en prévoyant l’absence ou le plafonnement des surprimes et des exclusions",
            "Garantir automatiquement l’obtention d’un crédit à toute personne ayant été malade",
            "Supprimer toute formalité médicale pour l’ensemble des emprunteurs"
        ],
        correct: "c"
    },
    {
        id: 18,
        q: "L’assurance emprunteur constitue une composante du crédit immobilier. En moyenne, elle représente :",
        a: [
            "70% du coût du crédit",
            "30% du coût du crédit",
            "10% du coût du crédit",
            "50% du coût du crédit"
        ],
        correct: "b"
    },
    {
        id: 19,
        q: "Quels financements peuvent entrer dans le champ de la convention AERAS ?",
        a: [
            "Les prêts à la consommation uniquement",
            "Les prêts immobiliers et les prêts à la consommation",
            "Les prêts immobiliers uniquement",
            "Tous types de prêts"
        ],
        correct: "b"
    },
    {
        id: 20,
        q: "Dans le cadre d’une assurance de crédit, le délai de carence est également appelé :",
        a: [
            "Le délai de forclusion",
            "Le délai de prévenance",
            "Le délai de franchise",
            "Le délai d’attente"
        ],
        correct: "d"
    },
    {
        id: 21,
        q: "En cas de désaccord avec la décision de l’assureur et l’application de la convention AERAS, il est possible de :",
        a: [
            "Saisir la Banque de France",
            "Saisir la Commission de la Fédération bancaire française",
            "Faire appel à un autre médecin inscrit sur une liste exhaustive établie par chaque établissement bancaire",
            "Faire appel à la Commission de médiation de la Convention AERAS"
        ],
        correct: "d"
    },
    {
        id: 22,
        q: "Quelle information est contenue au sein de la fiche d’information standardisée ?",
        a: [
            "Les sûretés immobilières applicables",
            "Les modalités de l’assurance emprunteur",
            "Le tableau d’amortissement d’emprunt",
            "La fiche patrimoniale de l’investisseur"
        ],
        correct: "b"
    },
    {
        id: 23,
        q: "Qu’est-ce que le délai de franchise ?",
        a: [
            "La période comprise entre le fait générateur défini au contrat et le début de l’indemnisation",
            "La période suivant la souscription pendant laquelle aucune garantie du contrat ne peut fonctionner",
            "La période accordée à l’emprunteur pour changer d’assureur",
            "La période pendant laquelle l’emprunteur est dispensé de payer les cotisations"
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
