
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
// QUESTIONS DU MODULE 11
// ==========================================

const M11QCM = [

    {
        id: 1,
        q: "En l’absence de garantie hypothécaire ou de sûreté immobilière comparable, un regroupement comprenant des crédits immobiliers représentant 50 % du montant total de l’opération relève :",
        a: [
            "Des dispositions du crédit à la consommation pour la part relative au crédit à la consommation, et des dispositions du crédit immobilier pour la part relative au crédit immobilier",
            "Du choix de la banque qui réalise le regroupement de crédits",
            "Des dispositions applicables au crédit à la consommation",
            "Des dispositions applicables au crédit immobilier"
        ],
        correct: "c"
    },

    {
        id: 2,
        q: "En France, l’agrément d’un établissement de crédit est délivré par :",
        a: [
            "La Banque de France seule",
            "La Banque centrale européenne, sur proposition de l’ACPR",
            "Le ministère chargé de l’Économie",
            "L’Autorité des marchés financiers"
        ],
        correct: "b"
    },

    {
        id: 3,
        q: "Quel prêt n’est-il pas opportun d’inclure dans une opération de regroupement de crédits ?",
        a: [
            "Un crédit renouvelable",
            "Un prêt immobilier à 5 %",
            "Un prêt à la consommation",
            "Un prêt à taux 0"
        ],
        correct: "d"
    },

    {
        id: 4,
        q: "Lorsque certaines informations nécessaires à l’établissement du document d’information ne peuvent pas être obtenues, le prêteur ou l’intermédiaire doit notamment :",
        a: [
            "Refuser de l’accompagner dans le montage d’une opération de regroupement de crédits",
            "Accepter une baisse de sa commission",
            "Identifier les informations manquantes ou déclaratives et avertir l’emprunteur des conséquences possibles d’une opération fondée sur des paramètres incomplets",
            "L’orienter vers une déclaration de surendettement"
        ],
        correct: "c"
    },

    {
        id: 5,
        q: "Le document d’information propre au regroupement de crédits doit être remis à l’emprunteur :",
        a: [
            "Dans les trente jours suivant la mise en place du regroupement",
            "Seulement lors du déblocage effectif des fonds",
            "Uniquement après l’acceptation de l’offre de crédit",
            "Au plus tard en même temps que la fiche d’information précontractuelle applicable ou que la FISE"
        ],
        correct: "d"
    },

    {
        id: 6,
        q: "La restructuration avec garantie hypothécaire consiste à :",
        a: [
            "Réaliser une opération de regroupement de crédits en prenant un bien immobilier en garantie",
            "Regrouper les prêts qui concernent uniquement les propriétaires de leur résidence principale",
            "Réaliser une opération de regroupement de crédit en prenant une sûreté personnelle en garantie",
            "Regrouper uniquement les prêts qui relèvent des dispositions applicables au crédit immobilier"
        ],
        correct: "a"
    },

    {
        id: 7,
        q: "Dans le cadre d’une opération de regroupement de crédits, quelle proposition ne désigne pas un critère d’analyse de l’établissement financier ?",
        a: [
            "La couleur du support publicitaire utilisé pour présenter l’offre",
            "Le nombre maximum d’impayés",
            "Le taux d’endettement après opération",
            "Le fichage au FCC/FICP"
        ],
        correct: "a"
    },

    {
        id: 8,
        q: "Dans quelle situation l’intervention d’un notaire est-elle notamment nécessaire lors d’un regroupement de crédits ?",
        a: [
            "Lorsque la part des crédits immobiliers dépasse 60 %, même sans garantie hypothécaire",
            "Lorsqu’une garantie hypothécaire doit être constituée",
            "Lorsque l’opération regroupe plus de trois crédits",
            "Lorsque le montant de l’opération dépasse 75 000 €"
        ],
        correct: "b"
    },

    {
        id: 9,
        q: "Lorsque des frais ou une commission sont dus par l’emprunteur à l’IOBSP, ils ne peuvent être perçus :",
        a: [
            "Qu’après le versement effectif des fonds prêtés",
            "Au moment choisi librement par l’intermédiaire",
            "Dès le dépôt du dossier auprès du prêteur",
            "Dès que le prêteur donne un accord de principe"
        ],
        correct: "a"
    },

    {
        id: 10,
        q: "Lorsqu’une opération de regroupement rembourse au moins deux créances antérieures, dont un crédit en cours, le prêteur ou l’intermédiaire doit établir :",
        a: [
            "Un contrat de prestation de service",
            "Un mandat de recherche immobilier",
            "Un diagnostic patrimonial",
            "Un document permettant de faire le point sur les modalités, les caractéristiques et le bilan de l’opération"
        ],
        correct: "d"
    },

    {
        id: 11,
        q: "Dans le cadre de l’évaluation de la solvabilité préalable à l’octroi d’un crédit, le prêteur doit notamment consulter :",
        a: [
            "Le fichier immobilier tenu par le service de publicité foncière",
            "Le FICP",
            "Le registre des bénéficiaires effectifs",
            "Le registre du commerce et des sociétés pour tout emprunteur"
        ],
        correct: "b"
    },

    {
        id: 12,
        q: "Suite à la loi Lagarde, le devoir d’information précontractuelle de l’IOBSP vis-à-vis de son client sur le regroupement de crédit ne porte pas directement sur :",
        a: [
            "La fixation par écrit des frais supportés par le client dans le cadre d’un mandat de recherche de capitaux",
            "La publicité liée au crédit",
            "Les caractéristiques essentielles du crédit proposé",
            "Les conséquences en cas de défaut de paiement"
        ],
        correct: "b"
    },

    {
        id: 13,
        q: "En l’absence de garantie hypothécaire, un regroupement portant uniquement sur des prêts personnels relève :",
        a: [
            "Du Code de la consommation",
            "Des crédits immobiliers",
            "Du Code monétaire et financier",
            "Des dispositions appliquées par la banque qui procède à l’opération"
        ],
        correct: "a"
    },

    {
        id: 14,
        q: "Le ratio hypothécaire correspond au rapport entre :",
        a: [
            "Le coût total du crédit et le montant des intérêts",
            "Les revenus de l’emprunteur et le montant de ses charges",
            "Le montant du financement et la valeur retenue du bien donné en garantie",
            "La part des crédits immobiliers et le montant total du regroupement"
        ],
        correct: "c"
    },

    {
        id: 15,
        q: "Un regroupement de crédits consenti à un emprunteur locataire s’étale généralement sur une durée maximum de :",
        a: [
            "8 ans",
            "15 ans",
            "10 ans",
            "12 ans"
        ],
        correct: "d"
    },

    {
        id: 16,
        q: "Un regroupement de crédit ne peut pas être :",
        a: [
            "Global",
            "Avec garantie hypothécaire",
            "Partiel",
            "Temporaire"
        ],
        correct: "d"
    },

    {
        id: 17,
        q: "Les critères d’acceptation d’un dossier de regroupement de crédit :",
        a: [
            "Ne dépendent pas de la qualité des biens mis en garantie",
            "Sont uniquement liés à la situation financière de l’emprunteur",
            "Sont définis précisément par le Code monétaire et financier",
            "Dépendent d’un établissement à l’autre"
        ],
        correct: "d"
    },

    {
        id: 18,
        q: "Généralement, le taux du ratio hypothécaire n’excède pas :",
        a: [
            "20 %",
            "80 %",
            "40 %",
            "60 %"
        ],
        correct: "b"
    },

    {
        id: 19,
        q: "Généralement, le regroupement de crédits ne permet pas :",
        a: [
            "D’améliorer son pouvoir d’achat",
            "De faire face à un accident de la vie",
            "De financer de nouveaux projets",
            "De diminuer la durée de remboursement des crédits en cours"
        ],
        correct: "d"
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

    if (selectedQCM !== "M11QCM") {
        return;
    }

    currentMode = $("modeChoice").value;

    allQuestions = M11QCM;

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
