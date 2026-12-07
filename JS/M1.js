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
let answered = false;
let currentMode = "training";

let userAnswers = [];
let currentQuestion = null;


// ==========================================
// QUESTIONS DU MODULE 1
// ==========================================

const M1QCM1 = [

    {
        id: 1,
        q: "Quelle est la durée de validité d'une carte de démarcheur bancaire et financier ?",
        a: [
            "4 ans renouvelables par tacite reconduction",
            "2 ans",
            "5 ans",
            "3 ans renouvelables par tacite reconduction"
        ],
        correct: "b"
    },

    {
        id: 2,
        q: "Dans le cadre du contrat d’assurance de responsabilité civile professionnelle, les IOBSP agissant en vertu d’un mandat d’un établissement de crédit :",
        a: [
            "Ont l’obligation d’y souscrire dont le montant minimal est fixé à 500 000 euros par sinistre et 800 000 euros par année",
            "Ont l’obligation d’y souscrire dont le montant minimal est fixé à 200 000 euros par sinistre et 500 000 euros par année",
            "Ont l’obligation d’y souscrire dont le montant minimal est fixé à 100 000 euros par sinistre et 200 000 euros par année",
            "Sont couverts par la Responsabilité Civile Professionnelle de leur(s) mandant(s)"
        ],
        correct: "d"
    },

    {
        id: 3,
        q: "Dans le cadre du secteur bancaire :",
        a: [
            "Les établissements de crédit spécialisés disposent d’un agrément de l’AMF",
            "Le rôle de l’IOBSP est d’accompagner son client et de le représenter sur chaque étape de la mise en place du financement",
            "L’IOBSP se positionne comme un organisme prêteur, en finançant des crédits",
            "Les établissements de crédit peuvent être amenés à rembourser le crédit immobilier à la place de l’emprunteur"
        ],
        correct: "b"
    },

    {
        id: 4,
        q: "Un démarcheur bancaire et financier peut :",
        a: [
            "Recevoir une rémunération en espèces de la part d’un client",
            "Signer un contrat au nom et pour le compte d’un client",
            "Proposer à son client uniquement des produits pour lesquels il a été mandaté par un établissement de crédit figurant sur sa carte de démarchage",
            "Proposer à son client n’importe quel produit distribué par un courtier dont le nom figure sur sa carte de démarchage"
        ],
        correct: "c"
    },

    {
        id: 5,
        q: "Dans le cadre du rachat de crédits :",
        a: [
            "Un nouveau prêt est mis en place par l’établissement bancaire",
            "L’emprunteur dispose de plusieurs interlocuteurs",
            "Seuls les crédits immobiliers peuvent en faire l’objet",
            "En principe, la durée du nouvel emprunt est réduite tandis que les mensualités augmentent"
        ],
        correct: "a"
    },

    {
        id: 6,
        q: "Quels sont les critères pour être qualifié d'IOBSP ?",
        a: [
            "L'exercice occasionnel de l'activité sans mandat formel",
            "L'exercice habituel de l'activité grâce à l'existence d'un mandat permettant la perception d'une rémunération",
            "L'existence d'un mandat délivré par un établissement de crédit pour l'exercice habituel d'une activité sans rémunération",
            "L'exercice exclusif de l'activité d'intermédiation rémunérée sans l'existence d'un mandat"
        ],
        correct: "b"
    },

    {
        id: 7,
        q: "Une même personne peut-elle exercer l'activité d'IOBSP au titre de plusieurs catégories (courtier, mandataire exclusif, non exclusif et mandataire d'IOBSP) ?",
        a: [
            "En principe non, sauf en cas de réalisation de prestations de natures différentes",
            "Oui, qui si elle n'est pas rémunérée pour ces activités",
            "Non, jamais",
            "Oui, obligatoirement"
        ],
        correct: "a"
    },

    {
        id: 8,
        q: "Quel est l’objectif d’un contrat d'assurance de responsabilité civile professionnelle ?",
        a: [
            "Garantir les conséquences pécuniaires de la responsabilité civile professionnelle à raison de toute faute professionnelle",
            "Exempter l’IOBSP de son devoir d’information auprès du client",
            "Permettre l’exonération de la souscription d’une assurance emprunteur",
            "Assurer la finalisation de la souscription du crédit immobilier auprès du partenaire bancaire"
        ],
        correct: "a"
    },

    {
        id: 9,
        q: "D'après le code monétaire et financier, combien de catégories de mandataires existe-t-il chez les IOBSP ?",
        a: [
            "4",
            "5",
            "3",
            "2"
        ],
        correct: "c"
    },

    {
        id: 10,
        q: "Dans le cadre de l’intermédiation en opérations de banque et ses acteurs :",
        a: [
            "Le courtier ne signe pas de mandat avec les banques organismes de crédit",
            "Le courtier ne travaille que pour le compte des établissements bancaires",
            "Les mandataires d’IOBSP peuvent proposer uniquement des crédits à la consommation",
            "Les mandataires d’IOBSP signent uniquement des mandats avec leurs clients"
        ],
        correct: "a"
    },

    {
        id: 11,
        q: "Quel est le rôle d’un IOSBP ?",
        a: [
            "Il prépare les contrats sous forme authentique",
            "Il assure la gestion de portefeuille pour le compte de tiers",
            "Il assure l’interface entre leurs clients et les partenaires bancaires",
            "Il délivre des conseils en investissements financiers"
        ],
        correct: "c"
    },

    {
        id: 12,
        q: "Dans le cadre des modalités d’échanges et d’informations :",
        a: [
            "L’ORIAS doit fournir chaque année, la liste des IOBSP à l’AMF",
            "L’ACPR doit fournir chaque année, la liste des IOBSP à l’ORIAS",
            "Les établissements de crédit ont l’obligation de déclarer à l’ACPR les coordonnées des IOBSP qu’ils ont mandatés",
            "Les établissements de crédit ont l’obligation de déclarer à l’AMF les coordonnées des IOBSP qu’ils ont mandatés"
        ],
        correct: "c"
    },

    {
        id: 13,
        q: "Dans le cadre du démarchage bancaire :",
        a: [
            "La durée de validité de la carte de démarchage est de 3 ans",
            "Le démarcheur peut signer un contrat au nom et pour le compte de la personne pour laquelle il agit",
            "Le démarcheur bancaire et financier doit s’informer de la situation financière de son client et de ses besoins",
            "Le délai de rétractation dont dispose l’acheteur est de 10 jours"
        ],
        correct: "c"
    },

    {
        id: 14,
        q: "Au sujet des canaux de distribution des produits bancaires et financiers, on distingue entre :",
        a: [
            "La vente en agence et la vente directe",
            "La vente en ligne et la vente par téléphone",
            "La vente en gros et la vente au détail",
            "La vente directe et la vente à distance"
        ],
        correct: "d"
    },

    {
        id: 15,
        q: "La cotisation d’assurance emprunteur concerne :",
        a: [
            "Les assurances de crédits immobiliers uniquement",
            "Les assurances de crédits immobiliers, de crédits à la consommation et les crédits professionnels",
            "Les assurances de crédits professionnels uniquement",
            "Les assurances de crédits à la consommation uniquement"
        ],
        correct: "b"
    },

    {
        id: 16,
        q: "Dans le cadre des conditions d’exercice des IOBSP :",
        a: [
            "Le niveau de formation professionnelle requis est identique quel que soit la catégorie à laquelle appartient l’IOBSP",
            "Il n’y a que les courtiers qui sont soumis à des exigences en matière de capacité professionnelle",
            "Le niveau de diplôme requis est identique quelle que soit la catégorie à laquelle appartient l’IOBSP",
            "Tous les IOBSP sont soumis à des exigences en matière de capacité professionnelle"
        ],
        correct: "d"
    },

    {
        id: 17,
        q: "Qu’est-ce qu’une délégation d’assurance ?",
        a: [
            "Un contrat proposant un tarif quasi unique avec des conditions valables pour l’ensemble des emprunteurs",
            "Le fait d’assurer le crédit immobilier auprès d’un assureur autre que celui proposé par l’établissement de crédit",
            "Le fait de ne pas souscrire d’assurance emprunteur lors de la souscription du crédit immobilier",
            "Un contrat basé sur la mutualisation des risques"
        ],
        correct: "b"
    },

    {
        id: 18,
        q: "Dans le cadre des acteurs de l’intermédiation en opérations de banque :",
        a: [
            "Le mandataire exclusif exerce uniquement son activité en vertu d’un mandat du client",
            "Le courtier n’a pas l’obligation de s’inscrire sur le registre unique de l’ORIAS",
            "Le Code Monétaire et Financier détaille 4 catégories d’IOBSP",
            "Le courtier exerce l’intermédiation en vertu d’un mandat exclusif d’un établissement bancaire"
        ],
        correct: "c"
    },

    {
        id: 19,
        q: "Qu'est-ce qu'un courtier IOBSP en ligne ?",
        a: [
            "Un intermédiaire qui intervient dans le montage du dossier de financement du client",
            "Un courtier qui prend des rendez-vous en physique afin de proposer un crédit à son client",
            "Un intermédiaire qui traite des demandes de crédit transmises par les internautes",
            "Un client qui demande un emprunt via un formulaire en ligne"
        ],
        correct: "c"
    },

    {
        id: 20,
        q: "Dans le cadre de la vente à distance de produits bancaires et financiers, le délai de rétractation est de :",
        a: [
            "2 jours",
            "10 jours",
            "14 jours",
            "7 jours"
        ],
        correct: "c"
    },

    {
        id: 21,
        q: "Dans le cadre des conditions d’exercice d’un IOBSP, la garantie financière :",
        a: [
            "Est une sûreté assurant des sommes d’argent mises en jeu lors d’une transaction financière",
            "Vient en substitution de la responsabilité civile professionnelle",
            "Prend la forme d’un engagement hypothécaire",
            "Est obligatoire dès lors que l’IOBSP est uniquement habilité à commercialiser des crédits immobiliers"
        ],
        correct: "a"
    },

    {
        id: 22,
        q: "Dans le cadre du démarchage bancaire et financier :",
        a: [
            "Le délai de réflexion est de 3 jours",
            "Le délai de réflexion est de 7 jours",
            "Le délai de rétractation est de 14 jours",
            "Le délai de rétractation est de 10 jours"
        ],
        correct: "b"
    },

    {
        id: 23,
        q: "Quels aspects sont spécifiquement couverts par les conventions de mandatement bancaire ?",
        a: [
            "Les conditions d'ouverture de nouveaux comptes bancaires",
            "Le mode de rémunération de l'IOBSP et ses obligations envers la banque et le client",
            "Les politiques de marketing de la banque",
            "Les taux d'intérêt des prêts accordés par la banque"
        ],
        correct: "c"
    },

    {
        id: 24,
        q: "Le secteur bancaire emploie environ :",
        a: [
            "500 000 personnes",
            "2 millions de personnes",
            "350 000 personnes",
            "1 million de personnes"
        ],
        correct: "c"
    },

    {
        id: 25,
        q: "Concernant le mandat dans le cadre du démarchage bancaire et financier :",
        a: [
            "Il est anonyme",
            "La carte de démarchage a une durée minimale de 5 ans",
            "Sa durée est de 2 ans",
            "Le démarcheur ne peut recevoir qu’un seul mandat"
        ],
        correct: "d"
    },

    {
        id: 26,
        q: "Un courtier IOBSP indépendant :",
        a: [
            "Ne peut pas choisir ses propres conventions bancaires",
            "Exerce obligatoirement en licence de marque",
            "Ne peut pas adhérer à un groupement",
            "N'est affilié à aucun réseau de franchise"
        ],
        correct: "a"
    },

    {
        id: 27,
        q: "La Directive Européenne du 4 février 2014 sur le crédit immobilier :",
        a: [
            "Est destinée à créer un cadre harmonisé au niveau européen",
            "Supprime les obligations de formation des acteurs du crédit immobilier",
            "A mis en place une formation continue uniquement pour les courtiers",
            "Diminue la protection des emprunteurs immobiliers"
        ],
        correct: "a"
    },

    {
        id: 28,
        q: "Les assurances de crédits couvrent essentiellement :",
        a: [
            "Le décès, l’invalidité et l’incapacité",
            "La mutation professionnelle",
            "Le divorce",
            "La perte d’emploi"
        ],
        correct: "b"
    },

    {
        id: 29,
        q: "En cas de non-respect de ses obligations professionnelles, un IOBSP :",
        a: [
            "Avoir sa responsabilité civile personnelle engagée",
            "Peut être interdit d’exercer",
            "N’encourt pas de sanctions particulières",
            "Être enregistré aux fichiers de la Banque de France"
        ],
        correct: "a"
    },

    {
        id: 30,
        q: "Pour exercer en tant que démarcheur bancaire et financier, il est nécessaire de :",
        a: [
            "Être inscrit sur une liste préfectorale de démarcheurs agréés",
            "Disposer uniquement d’une autorisation écrite d’un établissement de crédit",
            "Justifier d’un diplôme de niveau Bac ou d’une formation ou expérience professionnelle adaptée aux opérations de démarchage",
            "Avoir suivi une formation en droit bancaire d’au moins 6 mois"
        ],
        correct: "c"
    },

    {
        id: 31,
        q: "Quel est le délai de réflexion applicable à certains produits financiers dans le cadre d’un démarchage bancaire et financier ?",
        a: [
            "8 jours",
            "5 jours",
            "11 jours",
            "2 jours"
        ],
        correct: "d"
    },

    {
        id: 32,
        q: "En l’absence d’un diplôme requis ou d’une expérience professionnelle reconnue, le futur courtier en opérations de banque et services de paiement doit suivre une formation professionnelle :",
        a: [
            "N’a pas à suivre de formation, son mandant étant habilité",
            "De niveau I (150H)",
            "De niveau II (80H)",
            "De niveau III (d’une durée suffisante pour exercer l’activité)"
        ],
        correct: "b"
    },

    {
        id: 33,
        q: "Que matérialise le mandatement bancaire ?",
        a: [
            "La relation contractuelle entre le client, la banque et l’intermédiaire en opération de banque et en service de paiement",
            "La relation contractuelle entre le client et la banque",
            "La relation contractuelle entre l’intermédiaire en opération de banque et en service de paiement et la banque",
            "La relation contractuelle entre le client et l’intermédiaire en opération de banque et de paiement"
        ],
        correct: "c"
    },

    {
        id: 34,
        q: "Si l’IOBSP ne respecte pas son obligation d’immatriculation au registre unique tenu par l’ORIAS, il peut être condamné à :",
        a: [
            "10 ans d’emprisonnement et/ou 16 000€ d’amende",
            "2 ans d’emprisonnement et/ou 6 000€ d’amende",
            "3 ans d’emprisonnement et/ou 16 000€ d’amende",
            "5 ans d’emprisonnement et/ou 6 000€ d’amende"
        ],
        correct: "b"
    },

    {
        id: 35,
        q: "Parmi les personnes suivantes, laquelle n’est pas considérée comme IOBSP au titre de l’activité concernée ?",
        a: [
            "Une personne exerçant habituellement une activité d’intermédiation en services de paiement contre rémunération",
            "Un mandataire exerçant sous mandat d’un IOBSP",
            "Un salarié d’un établissement de crédit dans le cadre de ses fonctions",
            "Un courtier exerçant son activité à titre professionnel"
        ],
        correct: "c"
    },

    {
        id: 36,
        q: "Un mandataire IOBSP exclusif est :",
        a: [
            "Un intermédiaire qui peut représenter plusieurs établissements sans restriction",
            "Un agent commercial qui n'est pas rémunéré pour ses services",
            "Un mandataire qui agit pour le compte d'un seul établissement de crédit ou de paiement",
            "Un professionnel qui agit uniquement dans le domaine des investissements financiers"
        ],
        correct: "c"
    }

];


// ==========================================
// OUTILS
// ==========================================

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


function getCorrectAnswerText(question) {
    const correctIndex = question.correct.charCodeAt(0) - 97;
    return question.a[correctIndex];
}


// ==========================================
// INITIALISATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const startScreen = document.getElementById("start");
    const quizScreen = document.getElementById("quiz");
    const resultScreen = document.getElementById("result");

    const startBtn = document.getElementById("startBtn");
    const validateBtn = document.getElementById("validateBtn");
    const nextBtn = document.getElementById("nextBtn");
    const stopBtn = document.getElementById("stopBtn");

    const restartBtn = document.getElementById("restartBtn");
    const reviewBtn = document.getElementById("reviewBtn");

    const questionText = document.getElementById("questionText");
    const answersContainer = document.getElementById("answers");
    const feedback = document.getElementById("feedback");

    const counter = document.getElementById("counter");
    const scoreLive = document.getElementById("scoreLive");
    const progressBar = document.getElementById("progressBar");

    const resultTitle = document.getElementById("resultTitle");
    const finalScore = document.getElementById("finalScore");
    const resultMessage = document.getElementById("resultMessage");
    const reviewContainer = document.getElementById("review");

    const modeChoice = document.getElementById("modeChoice");


    // ==========================================
    // DÉMARRAGE DU QCM
    // ==========================================

    startBtn.addEventListener("click", startQuiz);

    function startQuiz() {

        currentMode = modeChoice.value;

        remainingIndices = shuffleArray(
            M1QCM1.map((question, i) => i)
        );

        currentSeries = [];

        index = 0;
        scoreSeries = 0;
        totalScore = 0;
        totalAnswered = 0;

        userAnswers = [];

        startScreen.style.display = "none";
        resultScreen.style.display = "none";
        quizScreen.style.display = "block";

        reviewContainer.style.display = "none";

        prepareNextSeries();
    }


    // ==========================================
    // PRÉPARATION D'UNE SÉRIE
    // ==========================================

    function prepareNextSeries() {

        currentSeries = remainingIndices.splice(0, SERIES_SIZE);

        index = 0;
        scoreSeries = 0;

        showQuestion();
    }


    // ==========================================
    // AFFICHAGE D'UNE QUESTION
    // ==========================================

    function showQuestion() {

        selectedAnswer = null;
        answered = false;

        feedback.textContent = "";
        feedback.className = "";

        validateBtn.style.display = "inline-block";
        nextBtn.style.display = "none";

        answersContainer.innerHTML = "";

        const questionNumber = totalAnswered + 1;

        currentQuestion = M1QCM1[currentSeries[index]];

        questionText.textContent = currentQuestion.q;

        counter.textContent =
            `Question ${questionNumber} / ${M1QCM1.length}`;

        scoreLive.textContent =
            `Score : ${totalScore} / ${totalAnswered}`;

        const progress = (totalAnswered / M1QCM1.length) * 100;

        progressBar.style.width = `${progress}%`;


        // Mélange des réponses en conservant leur lettre d'origine

        const shuffledAnswers = shuffleArray(
            currentQuestion.a.map((answer, i) => ({
                text: answer,
                letter: String.fromCharCode(97 + i)
            }))
        );


        shuffledAnswers.forEach(answer => {

            const button = document.createElement("button");

            button.className = "answer-option";
            button.textContent = answer.text;

            button.dataset.letter = answer.letter;

            button.addEventListener("click", () => {

                if (answered) return;

                selectedAnswer = answer.letter;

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

    validateBtn.addEventListener("click", validateAnswer);

    function validateAnswer() {

        if (answered) return;

        if (selectedAnswer === null) {
            feedback.textContent = "Veuillez sélectionner une réponse.";
            feedback.className = "feedback-error";
            return;
        }

        answered = true;

        const isCorrect = selectedAnswer === currentQuestion.correct;

        totalAnswered++;

        if (isCorrect) {
            totalScore++;
            scoreSeries++;
        }

        userAnswers.push({
            question: currentQuestion,
            selected: selectedAnswer,
            correct: currentQuestion.correct,
            isCorrect: isCorrect
        });


        // Mise à jour du score affiché

        scoreLive.textContent =
            `Score : ${totalScore} / ${totalAnswered}`;


        // Mode entraînement : correction immédiate

        if (currentMode === "training") {

            document.querySelectorAll(".answer-option").forEach(option => {

                const letter = option.dataset.letter;

                if (letter === currentQuestion.correct) {
                    option.classList.add("correct");
                }

                if (letter === selectedAnswer && !isCorrect) {
                    option.classList.add("incorrect");
                }

            });

            if (isCorrect) {
                feedback.textContent = "Bonne réponse !";
                feedback.className = "feedback-correct";
            } else {
                feedback.textContent =
                    "Mauvaise réponse. La bonne réponse était : " +
                    getCorrectAnswerText(currentQuestion);

                feedback.className = "feedback-incorrect";
            }

        } else {

            // Mode examen : pas de correction immédiate

            feedback.textContent = "Réponse enregistrée.";
            feedback.className = "";

        }

        validateBtn.style.display = "none";
        nextBtn.style.display = "inline-block";

    }


    // ==========================================
    // QUESTION SUIVANTE
    // ==========================================

    nextBtn.addEventListener("click", nextQuestion);

    function nextQuestion() {

        index++;

        // Fin de la série

        if (index >= currentSeries.length) {

            // Il reste des questions

            if (remainingIndices.length > 0) {
                showSeriesResult();
            } else {
                showFinalResult();
            }

            return;
        }

        showQuestion();
    }


    // ==========================================
    // RÉSULTAT D'UNE SÉRIE
    // ==========================================

    function showSeriesResult() {

        questionText.textContent = "Fin de la série";

        answersContainer.innerHTML = "";

        feedback.textContent =
            `Votre score pour cette série : ${scoreSeries} / ${currentSeries.length}`;

        feedback.className = "series-result";

        counter.textContent = "Série terminée";

        progressBar.style.width =
            `${(totalAnswered / M1QCM1.length) * 100}%`;

        validateBtn.style.display = "none";
        nextBtn.style.display = "inline-block";

        nextBtn.textContent = "Commencer la série suivante";

        // Le prochain clic prépare la série suivante

        nextBtn.onclick = () => {

            nextBtn.onclick = null;
            nextBtn.textContent = "Question suivante";

            prepareNextSeries();

        };

    }


    // ==========================================
    // RÉSULTAT FINAL
    // ==========================================

    function showFinalResult() {

        quizScreen.style.display = "none";
        resultScreen.style.display = "block";

        resultTitle.textContent = "Résultat du QCM";

        finalScore.textContent =
            `Votre score : ${totalScore} / ${totalAnswered}`;

        const percentage = Math.round(
            (totalScore / totalAnswered) * 100
        );

        resultMessage.textContent =
            `Vous avez obtenu ${percentage} % de bonnes réponses.`;

        if (percentage >= 80) {
            resultMessage.textContent += " Excellent travail !";
        } else if (percentage >= 50) {
            resultMessage.textContent += " Continuez vos efforts !";
        } else {
            resultMessage.textContent += " N'hésitez pas à réviser le module.";
        }

        progressBar.style.width = "100%";

        nextBtn.onclick = null;
        nextBtn.textContent = "Question suivante";

    }


    // ==========================================
    // ARRÊTER LE QCM
    // ==========================================

    stopBtn.addEventListener("click", () => {

        if (totalAnswered === 0) {
            quizScreen.style.display = "none";
            startScreen.style.display = "block";
            return;
        }

        showFinalResult();

        resultTitle.textContent = "QCM interrompu";

        resultMessage.textContent =
            `Vous avez arrêté le questionnaire après ${totalAnswered} question(s).`;

    });


    // ==========================================
    // RECOMMENCER
    // ==========================================

    restartBtn.addEventListener("click", () => {

        resultScreen.style.display = "none";
        startScreen.style.display = "block";

        reviewContainer.style.display = "none";

    });


    // ==========================================
    // AFFICHER LES CORRECTIONS
    // ==========================================

    reviewBtn.addEventListener("click", showReview);

    function showReview() {

        reviewContainer.innerHTML = "";

        reviewContainer.style.display = "block";

        userAnswers.forEach((answer, i) => {

            const block = document.createElement("div");

            block.className = "review-question";

            const question = document.createElement("h3");

            question.textContent =
                `${i + 1}. ${answer.question.q}`;

            block.appendChild(question);


            const userAnswer = document.createElement("p");

            const selectedIndex =
                answer.selected.charCodeAt(0) - 97;

            userAnswer.textContent =
                "Votre réponse : " +
                answer.question.a[selectedIndex];

            userAnswer.className =
                answer.isCorrect ? "correct" : "incorrect";

            block.appendChild(userAnswer);


            if (!answer.isCorrect) {

                const correctAnswer = document.createElement("p");

                const correctIndex =
                    answer.correct.charCodeAt(0) - 97;

                correctAnswer.textContent =
                    "Bonne réponse : " +
                    answer.question.a[correctIndex];

                correctAnswer.className = "correct";

                block.appendChild(correctAnswer);

            }

            reviewContainer.appendChild(block);

        });

    }


    // ==========================================
    // RACCOURCI CLAVIER : ESPACE
    // ==========================================

    document.addEventListener("keydown", event => {

        if (event.code !== "Space") return;

        const activeElement = document.activeElement;

        if (
            activeElement &&
            ["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(activeElement.tagName)
        ) {
            return;
        }

        if (
            quizScreen.style.display !== "none" &&
            nextBtn.style.display !== "none"
        ) {
            event.preventDefault();
            nextBtn.click();
        }

    });

});
