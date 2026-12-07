
// ==========================================
// CONFIGURATION
// ==========================================

const SERIES_SIZE = 8;

let allQuestions = [];
let shuffledQuestions = [];

let currentIndex = 0;

let scoreSeries = 0;
let totalScore = 0;
let totalAnswered = 0;

let selectedAnswer = null;
let answeredCurrent = false;

let answersGiven = {};

let currentMode = "training";


// ==========================================
// QUESTIONS DU MODULE 12
// ==========================================

const M12QCM = [

    {
        id: 1,
        q: "Un ordre de paiement effectué par carte bancaire est en principe :",
        a: [
            "Librement modifiable par le payeur",
            "Irrévocable",
            "Valable uniquement après confirmation écrite de la banque",
            "Automatiquement annulé à la fin de la journée"
        ],
        correct: "b"
    },

    {
        id: 2,
        q: "Dans quel espace géographique les règles européennes relatives aux services de paiement s’appliquent-elles principalement ?",
        a: [
            "Dans l’espace économique européen",
            "Uniquement dans les pays utilisant l’euro",
            "Uniquement en France",
            "Dans tous les pays du monde"
        ],
        correct: "a"
    },

    {
        id: 3,
        q: "Quelle proposition ne désigne pas une opération de paiement ?",
        a: [
            "Virement automatique",
            "Prélèvement permanent",
            "Paiement par carte",
            "Réception et transmission d’ordres"
        ],
        correct: "d"
    },

    {
        id: 4,
        q: "Avant de délivrer un chéquier à son client, la banque doit consulter le FCC. Il s’agit du :",
        a: [
            "Formulaire Certifié Conforme",
            "Fichier Central des Chèques",
            "Fichier des Consommateurs Certifiés",
            "Formulaire des Chèques Certifiés"
        ],
        correct: "b"
    },

    {
        id: 5,
        q: "Que peut-il se produire après plusieurs saisies erronées du code confidentiel d’une carte ?",
        a: [
            "La carte est transformée en carte à débit différé",
            "Le plafond de paiement est automatiquement doublé",
            "Le compte bancaire est automatiquement clôturé",
            "La carte ou certaines de ses fonctionnalités peuvent être bloquées"
        ],
        correct: "d"
    },

    {
        id: 6,
        q: "Avec un budget serré ou pour éviter tout risque de dépassement, la carte la plus adaptée est :",
        a: [
            "Une carte à autorisation systématique",
            "Une carte sans contact",
            "Une carte à débit immédiat",
            "Une carte à débit différé"
        ],
        correct: "a"
    },

    {
        id: 7,
        q: "Le délai maximal pour l’exécution d’un virement européen est de :",
        a: [
            "1 jour ouvrable",
            "5 jours ouvrables",
            "3 jours ouvrables",
            "6 jours ouvrables"
        ],
        correct: "a"
    },

    {
        id: 8,
        q: "Quelle carte vous permet de disposer d'un crédit renouvelable pour effectuer des achats ou retirer de l'argent, avec la possibilité de rembourser en plusieurs fois ?",
        a: [
            "Une carte de crédit",
            "Une carte de retrait",
            "Une carte à débit immédiat",
            "Une carte de paiement"
        ],
        correct: "a"
    },

    {
        id: 9,
        q: "Afin que le total des opérations soit décompté en une seule fois, en général en fin de mois, il convient de posséder :",
        a: [
            "Une carte sans contact",
            "Une carte à débit immédiat",
            "Une carte à autorisation systématique",
            "Une carte à débit différé"
        ],
        correct: "d"
    },

    {
        id: 10,
        q: "Lequel de ces moyens de paiement peut constituer un instrument de paiement SEPA ?",
        a: [
            "Le chèque",
            "La lettre de change",
            "Le paiement en espèces",
            "Le prélèvement"
        ],
        correct: "d"
    },

    {
        id: 11,
        q: "En l’absence de régularisation, pendant quelle durée maximale une interdiction d’émettre des chèques peut-elle être maintenue ?",
        a: [
            "5 ans",
            "10 ans",
            "Sans limite de durée",
            "6 mois"
        ],
        correct: "a"
    },

    {
        id: 12,
        q: "La mise en place d’un prélèvement automatique se fait :",
        a: [
            "En agence uniquement",
            "Sur papier libre",
            "Via un formulaire d’autorisation de prélèvement",
            "Sur le site internet de la banque ou en agence"
        ],
        correct: "c"
    },

    {
        id: 13,
        q: "Le SEPA représente :",
        a: [
            "Les prestataires de services de paiement",
            "L’espace unique de paiement en euros",
            "La directive des services de paiement",
            "L’espace économique européen"
        ],
        correct: "b"
    },

    {
        id: 14,
        q: "La durée de validité d’un chèque est de :",
        a: [
            "18 mois",
            "1 an et 8 jours",
            "8 mois et 8 jours",
            "12 mois"
        ],
        correct: "b"
    },

    {
        id: 15,
        q: "Les paiements SEPA sont effectués :",
        a: [
            "En dollars uniquement",
            "Dans toutes les devises européennes",
            "En euros uniquement",
            "Dans la devise choisie librement par le payeur"
        ],
        correct: "c"
    },

    {
        id: 16,
        q: "Dans quel délai le client peut-il demander le remboursement d’une opération autorisée lorsque son montant exact n’était pas connu au moment de l’autorisation et qu’il excède ce à quoi il pouvait raisonnablement s’attendre ?",
        a: [
            "4 mois",
            "2 semaines",
            "8 semaines",
            "18 mois"
        ],
        correct: "c"
    },

    {
        id: 17,
        q: "Pour proposer des services de paiement, un établissement de paiement doit obtenir un agrément délivré par :",
        a: [
            "L’ACPR",
            "La Banque de France",
            "L’AMF",
            "Le ministère de l’Économie et des Finances"
        ],
        correct: "a"
    },

    {
        id: 18,
        q: "Les trois derniers chiffres imprimés sans embossage au dos d’une carte de paiement s’appellent :",
        a: [
            "Un logigramme",
            "Un numéro de contrôle",
            "Un identifiant",
            "Un cryptogramme visuel"
        ],
        correct: "d"
    },

    {
        id: 19,
        q: "Quand un ordre de paiement devient-il en principe irrévocable ?",
        a: [
            "Lorsque le bénéficiaire consulte son compte",
            "Lorsqu’il est reçu par le prestataire de services de paiement du payeur",
            "Sept jours après l’émission de l’ordre",
            "Lorsque le client reçoit son relevé mensuel"
        ],
        correct: "b"
    },

    {
        id: 20,
        q: "Quel est le montant maximal habituel d’un paiement sans contact par carte effectué sans saisie du code confidentiel ?",
        a: [
            "30 €",
            "100 €",
            "10 €",
            "50 €"
        ],
        correct: "d"
    },

    {
        id: 21,
        q: "Un porteur de carte de paiement ne peut pas faire opposition en cas de :",
        a: [
            "Litige avec un commerçant",
            "Vol",
            "Perte",
            "Utilisation frauduleuse de la carte ou des données liées à son utilisation"
        ],
        correct: "a"
    },

    {
        id: 22,
        q: "Quelle carte permet uniquement d’effectuer des retraits et, selon le contrat, certaines opérations sur les automates bancaires ?",
        a: [
            "Une carte à débit immédiat",
            "Une carte de retrait",
            "Une carte de paiement",
            "Une carte de crédit"
        ],
        correct: "b"
    },

    {
        id: 23,
        q: "Quelle proposition ne désigne pas un prestataire de services de paiement ?",
        a: [
            "Une société de gestion de portefeuille",
            "Un établissement de paiement",
            "Une banque",
            "Un établissement de crédit"
        ],
        correct: "a"
    },

    {
        id: 24,
        q: "Pour signaler une opération de paiement non autorisée ou mal exécutée, un client bénéficie d’un délai maximum de :",
        a: [
            "12 mois",
            "3 mois",
            "6 mois",
            "13 mois"
        ],
        correct: "d"
    },

    {
        id: 25,
        q: "Vis-à-vis de son client, le banquier a :",
        a: [
            "Un devoir d’information et de conseil",
            "Une obligation de supprimer tout risque de perte",
            "Une obligation d’accepter toutes les demandes du client",
            "Une obligation de garantir la réussite financière de chaque opération"
        ],
        correct: "a"
    },

    {
        id: 26,
        q: "Pour effectuer une demande de remboursement d’un prélèvement ou TIP autorisé, un client bénéficie d’un délai de :",
        a: [
            "12 semaines",
            "1 semaine",
            "8 semaines",
            "6 semaines"
        ],
        correct: "c"
    },

    {
        id: 27,
        q: "Quelle carte vous permet de disposer d'un crédit renouvelable pour effectuer des achats ou retirer de l'argent, avec la possibilité de rembourser en plusieurs fois ?",
        a: [
            "Une carte de retrait",
            "Une carte à débit immédiat",
            "Une carte de paiement",
            "Une carte de crédit"
        ],
        correct: "d"
    },

    {
        id: 28,
        q: "Le secret professionnel d’un banquier est opposable :",
        a: [
            "Dans le cadre d’une procédure pénale",
            "Au client lui-même",
            "Aux tiers",
            "À la Banque de France"
        ],
        correct: "c"
    }

];


// ==========================================
// OUTILS
// ==========================================

function $(id) {
    return document.getElementById(id);
}


function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];

    }

    return result;
}


// ==========================================
// DÉMARRAGE DU QCM
// ==========================================

function startQuiz() {

    const selectedQCM = $("qcmChoice").value;

    if (selectedQCM !== "M12QCM") {
        return;
    }

    currentMode = $("modeChoice").value;

    allQuestions = M12QCM;

    // Mélange des questions
    shuffledQuestions = shuffle(allQuestions);

    currentIndex = 0;

    scoreSeries = 0;
    totalScore = 0;
    totalAnswered = 0;

    selectedAnswer = null;
    answeredCurrent = false;

    answersGiven = {};

    $("start").hidden = true;
    $("quiz").hidden = false;
    $("result").hidden = true;

    $("review").hidden = true;

    showQuestion();

}


// ==========================================
// AFFICHAGE D'UNE QUESTION
// ==========================================

function showQuestion() {

    const question = shuffledQuestions[currentIndex];

    selectedAnswer = null;
    answeredCurrent = false;

    // Début d'une nouvelle série
    if (currentIndex % SERIES_SIZE === 0) {
        scoreSeries = 0;
    }

    $("feedback").textContent = "";

    $("validateBtn").hidden = false;
    $("nextBtn").hidden = true;
    $("stopBtn").hidden = false;

    $("questionText").textContent = question.q;

    const seriesNumber = Math.floor(currentIndex / SERIES_SIZE) + 1;

    const questionInSeries = (currentIndex % SERIES_SIZE) + 1;

    const questionsInThisSeries = Math.min(
        SERIES_SIZE,
        shuffledQuestions.length - Math.floor(currentIndex / SERIES_SIZE) * SERIES_SIZE
    );

    $("counter").textContent =
        "Série " + seriesNumber +
        " - Question " + questionInSeries +
        " / " + questionsInThisSeries;

    $("scoreLive").textContent =
        "Score : " + totalScore + " / " + totalAnswered;

    // Barre de progression
    const progress = ((currentIndex + 1) / shuffledQuestions.length) * 100;

    $("progressBar").style.width = progress + "%";

    // Mélange des réponses
    const answersContainer = $("answers");

    answersContainer.innerHTML = "";

    const letters = ["a", "b", "c", "d"];

    const answers = question.a.map((text, index) => ({
        letter: letters[index],
        text: text
    }));

    const shuffledAnswers = shuffle(answers);

    shuffledAnswers.forEach(answer => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        button.textContent = answer.text;

        button.dataset.letter = answer.letter;

        button.addEventListener("click", () => {

            if (answeredCurrent) {
                return;
            }

            selectedAnswer = answer.letter;

            // Retirer la sélection précédente
            document.querySelectorAll(".answer-option").forEach(option => {
                option.classList.remove("selected");
            });

            button.classList.add("selected");

        });

        answersContainer.appendChild(button);

    });

}


// ==========================================
// VALIDATION DE LA RÉPONSE
// ==========================================

function validateAnswer() {

    if (answeredCurrent) {
        return;
    }

    if (selectedAnswer === null) {

        $("feedback").textContent = "Veuillez sélectionner une réponse.";

        return;
    }

    const question = shuffledQuestions[currentIndex];

    const isCorrect = selectedAnswer === question.correct;

    answeredCurrent = true;

    totalAnswered++;

    answersGiven[question.id] = {
        selected: selectedAnswer,
        correct: question.correct
    };

    if (isCorrect) {

        totalScore++;
        scoreSeries++;

    }

    // MODE ENTRAÎNEMENT
    if (currentMode === "training") {

        document.querySelectorAll(".answer-option").forEach(button => {

            const letter = button.dataset.letter;

            button.disabled = true;

            if (letter === question.correct) {
                button.classList.add("correct");
            }

            if (letter === selectedAnswer && !isCorrect) {
                button.classList.add("incorrect");
            }

        });

        if (isCorrect) {

            $("feedback").textContent = "Bonne réponse !";

        } else {

            const correctText = question.a[
                ["a", "b", "c", "d"].indexOf(question.correct)
            ];

            $("feedback").textContent =
                "Mauvaise réponse. La bonne réponse était : " + correctText;

        }

    } else {

        // MODE EXAMEN
        $("feedback").textContent = "Réponse enregistrée.";

        document.querySelectorAll(".answer-option").forEach(button => {
            button.disabled = true;
        });

    }

    $("scoreLive").textContent =
        "Score : " + totalScore + " / " + totalAnswered;

    $("validateBtn").hidden = true;
    $("nextBtn").hidden = false;

}


// ==========================================
// QUESTION SUIVANTE
// ==========================================

function nextQuestion() {

    if (!answeredCurrent) {
        return;
    }

    // Dernière question du QCM
    if (currentIndex === shuffledQuestions.length - 1) {

        showFinalResult();

        return;
    }

    currentIndex++;

    // Fin d'une série de 8 questions
    if (currentIndex % SERIES_SIZE === 0) {

        showSeriesResult();

        return;
    }

    showQuestion();

}


// ==========================================
// RÉSULTAT DE FIN DE SÉRIE
// ==========================================

function showSeriesResult() {

    $("quiz").hidden = true;
    $("result").hidden = false;

    $("resultTitle").textContent = "Fin de la série !";

    $("finalScore").textContent =
        "Votre score pour cette série : " +
        scoreSeries + " / " + SERIES_SIZE;

    $("resultMessage").textContent =
        "Votre score total est de " +
        totalScore + " bonne(s) réponse(s) sur " +
        totalAnswered + " question(s).";

    $("restartBtn").textContent = "Série suivante";

    $("restartBtn").onclick = function () {

        $("result").hidden = true;
        $("quiz").hidden = false;

        $("review").hidden = true;

        showQuestion();

    };

    $("reviewBtn").hidden = false;
    $("reviewBtn").textContent = "Voir le corrigé";

    $("review").hidden = true;

}


// ==========================================
// RÉSULTAT FINAL
// ==========================================

function showFinalResult() {

    $("quiz").hidden = true;
    $("result").hidden = false;

    $("resultTitle").textContent = "Questionnaire terminé !";

    $("finalScore").textContent =
        "Votre score final : " +
        totalScore + " / " + totalAnswered;

    const percentage = totalAnswered > 0
        ? Math.round((totalScore / totalAnswered) * 100)
        : 0;

    $("resultMessage").textContent =
        "Vous avez obtenu " + percentage + " % de bonnes réponses.";

    $("restartBtn").textContent = "Recommencer le QCM";

    $("restartBtn").onclick = function () {

        $("result").hidden = true;
        $("review").hidden = true;
        $("start").hidden = false;

    };

    $("reviewBtn").hidden = false;
    $("reviewBtn").textContent = "Voir le corrigé";

    $("review").hidden = true;

}


// ==========================================
// ARRÊTER LE QUESTIONNAIRE
// ==========================================

function stopQuiz() {

    if (totalAnswered === 0) {

        $("quiz").hidden = true;
        $("start").hidden = false;

        return;
    }

    $("quiz").hidden = true;
    $("result").hidden = false;

    $("resultTitle").textContent = "Questionnaire interrompu";

    $("finalScore").textContent =
        "Votre score actuel : " +
        totalScore + " / " + totalAnswered;

    $("resultMessage").textContent =
        "Vous avez répondu à " + totalAnswered +
        " question(s) sur " + shuffledQuestions.length + ".";

    $("restartBtn").textContent = "Recommencer le QCM";

    $("restartBtn").onclick = function () {

        $("result").hidden = true;
        $("review").hidden = true;
        $("start").hidden = false;

    };

    $("reviewBtn").hidden = false;
    $("reviewBtn").textContent = "Voir le corrigé";

    $("review").hidden = true;

}


// ==========================================
// CONSTRUCTION DU CORRIGÉ
// ==========================================

function buildReview() {

    const reviewContainer = $("review");

    reviewContainer.innerHTML = "";

    shuffledQuestions.forEach((question, index) => {

        const answerData = answersGiven[question.id];

        // Ne pas afficher les questions non traitées
        if (!answerData) {
            return;
        }

        const block = document.createElement("div");

        block.className = "review-question";

        const title = document.createElement("h3");

        title.textContent =
            "Question " + (index + 1) + " : " + question.q;

        block.appendChild(title);

        const selectedText = question.a[
            ["a", "b", "c", "d"].indexOf(answerData.selected)
        ];

        const correctText = question.a[
            ["a", "b", "c", "d"].indexOf(answerData.correct)
        ];

        const selectedParagraph = document.createElement("p");

        selectedParagraph.textContent =
            "Votre réponse : " + selectedText;

        if (answerData.selected === answerData.correct) {

            selectedParagraph.className = "correct";

        } else {

            selectedParagraph.className = "incorrect";

        }

        block.appendChild(selectedParagraph);

        const correctParagraph = document.createElement("p");

        correctParagraph.textContent =
            "Bonne réponse : " + correctText;

        correctParagraph.className = "correct";

        block.appendChild(correctParagraph);

        reviewContainer.appendChild(block);

    });

}


// ==========================================
// AFFICHER / MASQUER LE CORRIGÉ
// ==========================================

function toggleReview() {

    const reviewContainer = $("review");

    if (reviewContainer.hidden) {

        buildReview();

        reviewContainer.hidden = false;

        $("reviewBtn").textContent = "Masquer le corrigé";

    } else {

        reviewContainer.hidden = true;

        $("reviewBtn").textContent = "Voir le corrigé";

    }

}


// ==========================================
// ÉVÉNEMENTS DES BOUTONS
// ==========================================

$("startBtn").addEventListener("click", startQuiz);

$("validateBtn").addEventListener("click", validateAnswer);

$("nextBtn").addEventListener("click", nextQuestion);

$("stopBtn").addEventListener("click", stopQuiz);

$("reviewBtn").addEventListener("click", toggleReview);


// ==========================================
// RACCOURCI CLAVIER : ESPACE
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.code !== "Space") {
        return;
    }

    const activeElement = document.activeElement;

    // Ne pas déclencher le raccourci lorsqu'on utilise un champ
    if (
        activeElement.tagName === "INPUT" ||
        activeElement.tagName === "TEXTAREA" ||
        activeElement.tagName === "SELECT" ||
        activeElement.tagName === "BUTTON"
    ) {
        return;
    }

    if ($("quiz").hidden) {
        return;
    }

    if (!$("nextBtn").hidden) {

        event.preventDefault();

        nextQuestion();

    }

});
