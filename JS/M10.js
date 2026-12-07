
// ==========================================
// CONFIGURATION
// ==========================================

const SERIES_SIZE = 8;

let allQuestions = [];
let shuffledQuestions = [];

let currentIndex = 0;
let currentSeries = [];

let scoreSeries = 0;
let totalScore = 0;
let totalAnswered = 0;

let selectedAnswer = null;
let answeredCurrent = false;

let answersGiven = {};

let currentMode = "training";


// ==========================================
// QUESTIONS DU MODULE 10
// ==========================================

const M10QCM = [

    {
        id: 1,
        q: "Quel est l’autre nom donné au crédit affecté ?",
        a: [
            "Crédit renouvelable",
            "Crédit lié à la revente d’un bien",
            "Crédit de trésorerie",
            "Crédit lié à un achat"
        ],
        correct: "d"
    },

    {
        id: 2,
        q: "Le FIBEN constitue :",
        a: [
            "Une base de données statistique des entreprises en France",
            "Une centrale d’informations juridiques sur les entreprises",
            "Une base de données qui recense toutes les entreprises en France",
            "Une centrale de données comptables et financières sur les entreprises"
        ],
        correct: "d"
    },

    {
        id: 3,
        q: "Quel est l’objectif principal de l’analyse d’un dossier de crédit à la consommation ?",
        a: [
            "Apprécier la capacité de l’emprunteur à supporter le remboursement du crédit",
            "Déterminer les avantages commerciaux auxquels l’emprunteur peut prétendre",
            "Déterminer le montant d’épargne que l’emprunteur devra constituer après l’octroi",
            "Fixer la valeur future du bien financé"
        ],
        correct: "a"
    },

    {
        id: 4,
        q: "Un établissement prêteur doit maintenir les conditions indiquées sur son offre de contrat de crédit à la consommation pendant au moins :",
        a: [
            "15 jours",
            "30 jours",
            "10 jours",
            "20 jours"
        ],
        correct: "a"
    },

    {
        id: 5,
        q: "Qu’est-ce que le FCC ?",
        a: [
            "Le fichier central du commerce",
            "Le fichier des chèques caractérisés",
            "Le fichier central des chèques",
            "Le fichier caractérisé du commerce"
        ],
        correct: "c"
    },

    {
        id: 6,
        q: "Quel est le principe du crédit renouvelable ?",
        a: [
            "Un prêt non affecté",
            "Une réserve d’argent",
            "Un prêt remboursé sans frais ni intérêts",
            "Une somme définie affectée à un achat précis"
        ],
        correct: "b"
    },

    {
        id: 7,
        q: "Que demande généralement un établissement bancaire pour l’octroi d’un prêt à la consommation ?",
        a: [
            "Domicilier ses revenus sur un compte ouvert auprès de l'établissement bancaire",
            "Détenir un portefeuille titres",
            "Ne pas avoir plus de 2 prêts en cours",
            "Ne jamais avoir eu un compte en débiteur"
        ],
        correct: "a"
    },

    {
        id: 8,
        q: "Suite à la réforme de la loi Lagarde, quelle est la durée d’inscription d’un débiteur au FICP pour un incident de paiement caractérisé ?",
        a: [
            "8 ans",
            "10 ans",
            "5 ans",
            "3 ans"
        ],
        correct: "c"
    },

    {
        id: 9,
        q: "Concernant le taux d’endettement dans l’analyse d’un crédit à la consommation, quelle affirmation est correcte ?",
        a: [
            "Il constitue le seul critère permettant d’évaluer la solvabilité",
            "Il est obligatoirement plafonné à 35 % pour tous les crédits à la consommation",
            "Il n’est pris en compte que pour les crédits immobiliers",
            "Il constitue un indicateur d’analyse qui doit être apprécié avec la situation globale de l’emprunteur"
        ],
        correct: "d"
    },

    {
        id: 10,
        q: "Quelle mention ne figure pas sur la fiche précontractuelle standardisée communiquée par le prêteur à l’emprunteur ?",
        a: [
            "Le TAEG avec un exemple représentatif",
            "L’existence d’un délai de rétractation",
            "Les ressources de l’emprunteur",
            "Les indemnités en cas de retard de paiement"
        ],
        correct: "c"
    },

    {
        id: 11,
        q: "Après au moins un an sans utilisation d’un crédit renouvelable, que se passe-t-il lors de l’échéance annuelle ?",
        a: [
            "Le capital disponible est automatiquement doublé",
            "Le taux débiteur est supprimé",
            "Le crédit devient automatiquement un prêt personnel",
            "Le renouvellement est soumis à l’approbation de l’emprunteur"
        ],
        correct: "d"
    },

    {
        id: 12,
        q: "Depuis la réforme de la loi Lagarde, quel est le délai de rétractation en matière de crédit à la consommation ?",
        a: [
            "7 jours",
            "14 jours",
            "11 jours",
            "21 jours"
        ],
        correct: "b"
    },

    {
        id: 13,
        q: "De quel délai dispose un établissement bancaire pour transmettre sa demande d’inscription d’un client au FCC suite à un rejet de son chèque ?",
        a: [
            "1 jour",
            "5 jours",
            "3 jours",
            "2 jours"
        ],
        correct: "d"
    },

    {
        id: 14,
        q: "Qu’est-ce que le FICP ?",
        a: [
            "Le fichier des incidents de remboursement des crédits aux particuliers",
            "Le fichier d’interdiction des remboursements des crédits aux particuliers",
            "Le fichier d’interdiction des remboursements des crédits personnels",
            "Le fichier des incidents de remboursement des crédits personnels"
        ],
        correct: "a"
    },

    {
        id: 15,
        q: "Concernant l’assurance emprunteur associée à un crédit à la consommation, quelle affirmation est correcte ?",
        a: [
            "Elle rembourse automatiquement l’intégralité du crédit en cas de difficulté",
            "Elle couvre obligatoirement la perte d’emploi dans tous les contrats",
            "La prise en charge dépend des garanties et des conditions prévues au contrat d’assurance",
            "Elle dispense l’emprunteur de rembourser son crédit dès qu’un incident survient"
        ],
        correct: "c"
    },

    {
        id: 16,
        q: "Quelle est la durée maximale d’inscription au FICP liée à l’exécution d’un plan conventionnel ou de mesures imposées de surendettement ?",
        a: [
            "7 ans",
            "3 ans",
            "10 ans",
            "8 ans"
        ],
        correct: "a"
    },

    {
        id: 17,
        q: "La liste des justificatifs nécessaires à un dossier de crédit à la consommation :",
        a: [
            "Se limite systématiquement à une pièce d’identité et un justificatif de revenus",
            "Dépend uniquement du montant des revenus de l’emprunteur",
            "Doit être adaptée à la situation de l’emprunteur, au montant et aux caractéristiques du crédit",
            "Est identique pour tous les crédits à la consommation"
        ],
        correct: "c"
    },

    {
        id: 18,
        q: "Un établissement prêteur doit maintenir les conditions indiquées sur son offre de contrat de crédit à la consommation pendant au moins :",
        a: [
            "30 jours",
            "10 jours",
            "20 jours",
            "15 jours"
        ],
        correct: "d"
    },

    {
        id: 19,
        q: "La réforme de la loi Lagarde stipule que les règles de protection des consommateurs-emprunteurs du Code de la consommation s’appliquent aux crédits à la consommation d’un montant inférieur à :",
        a: [
            "50 000 €",
            "35 500 €",
            "21 500 €",
            "75 000 €"
        ],
        correct: "d"
    },

    {
        id: 20,
        q: "Quelle est la « devise » du gouvernement en matière de crédit renouvelable ?",
        a: [
            "Un crédit responsable est un crédit maîtrisé",
            "Un crédit responsable est un crédit qui se rembourse",
            "Un crédit responsable est nécessairement un crédit gratuit",
            "Un crédit responsable est un crédit à court terme"
        ],
        correct: "a"
    },

    {
        id: 21,
        q: "Quelle proposition ne désigne pas une garantie associée à un prêt à la consommation ?",
        a: [
            "La garantie hypothécaire",
            "La bonne foi",
            "Le gage",
            "La caution personnelle"
        ],
        correct: "b"
    },

    {
        id: 22,
        q: "Lorsqu’un crédit renouvelable est proposé pour financer un achat de biens ou de services supérieur à 1 000 €, quel type de crédit doit également être proposé en alternative ?",
        a: [
            "Un crédit amortissable",
            "Un regroupement de crédit",
            "Un crédit gratuit",
            "Un crédit à taux 0"
        ],
        correct: "a"
    },

    {
        id: 23,
        q: "Quel est le délai dont dispose un client pour régulariser sa situation avant inscription au FICP ?",
        a: [
            "30 jours",
            "L’ORIAS",
            "60 jours",
            "120 jours"
        ],
        correct: "a"
    },

    {
        id: 24,
        q: "Quel élément n’entre pas dans le calcul du TAEG ?",
        a: [
            "Les frais d’intermédiation obligatoires",
            "Les frais de dossier obligatoires pour obtenir le crédit",
            "Le coût d’une assurance exigée pour obtenir le crédit",
            "Le taux d’usure"
        ],
        correct: "d"
    },

    {
        id: 25,
        q: "Une carte associée à une ligne de crédit doit porter la mention :",
        a: [
            "Carte de crédit",
            "Un crédit vous engage et doit être remboursé",
            "Crédit renouvelable",
            "Carte de paiement"
        ],
        correct: "a"
    },

    {
        id: 26,
        q: "Quel est le principe d’un crédit gratuit ?",
        a: [
            "Une facilité de caisse",
            "Un crédit sans intérêts mais avec des frais",
            "Un crédit sans intérêts et sans frais",
            "Un crédit sans frais mais avec des intérêts"
        ],
        correct: "d"
    },

    {
        id: 27,
        q: "Qui peut accéder aux données FIBEN dans le cadre prévu par la Banque de France ?",
        a: [
            "Les établissements et organismes habilités",
            "Toute entreprise sans habilitation",
            "Tout client d’une banque sans condition",
            "Tout particulier qui souhaite étudier une entreprise"
        ],
        correct: "a"
    },

    {
        id: 28,
        q: "Une convention de compte entre un client et un établissement de crédit :",
        a: [
            "Détaille les différents tarifs liés à la gestion du compte et des services souscrits",
            "Est obligatoirement envoyée tous les mois au client",
            "Permet à un client de déposer et retirer des fonds",
            "Détaille l'ensemble des opérations financières d’un compte"
        ],
        correct: "d"
    },

    {
        id: 29,
        q: "Depuis le 1er mai 2011, quel est le montant maximum qu’un emprunteur peut demander dans le cadre d’un crédit affecté ?",
        a: [
            "55 000 €",
            "65 500 €",
            "21 500 €",
            "75 000 €"
        ],
        correct: "d"
    },

    {
        id: 30,
        q: "La liste des justificatifs nécessaires à un dossier de crédit à la consommation :",
        a: [
            "Est identique pour tous les crédits à la consommation",
            "Doit être adaptée à la situation de l’emprunteur, au montant et aux caractéristiques du crédit",
            "Se limite systématiquement à une pièce d’identité et un justificatif de revenus",
            "Dépend uniquement du montant des revenus de l’emprunteur"
        ],
        correct: "a"
    },

    {
        id: 31,
        q: "Le FICP est géré par :",
        a: [
            "La Banque de France",
            "L’AMF",
            "L’ACPR",
            "L’ORIAS"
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

    if (selectedQCM !== "M10QCM") {
        return;
    }

    currentMode = $("modeChoice").value;

    allQuestions = M10QCM;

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

    $("counter").textContent =
        "Série " + seriesNumber +
        " - Question " + questionInSeries +
        " / " + Math.min(SERIES_SIZE, shuffledQuestions.length - Math.floor(currentIndex / SERIES_SIZE) * SERIES_SIZE);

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

    // Mode entraînement : affichage immédiat de la correction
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

        // Mode examen : aucune correction immédiate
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

    const seriesStart = currentIndex - SERIES_SIZE;
    const seriesEnd = currentIndex;

    const questionsInSeries = shuffledQuestions.slice(
        Math.max(0, seriesStart),
        seriesEnd
    );

    const answeredInSeries = questionsInSeries.filter(
        question => answersGiven[question.id]
    ).length;

    $("resultTitle").textContent = "Fin de la série !";

    $("finalScore").textContent =
        "Votre score pour cette série : " +
        scoreSeries + " / " + answeredInSeries;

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
