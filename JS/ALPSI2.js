const questions = [
    {
        id: 1,
        q: "Comment un PSI peut-il prévenir les conflits d'intérêts ?",
        a: [
            "En mettant en place des mesures de prévention, limitation ou interdiction",
            "En respectant l'obligation de filialiser sur des lieux séparés physiquement chacune de ses activités",
            "En ayant plusieurs responsables de conformité"
        ],
        correct: "a"
    },
    {
        id: 2,
        q: "Dans le cadre des traitements de réclamation, sous quelle forme le PSI doit-il communiquer les coordonnées du ou des médiateurs compétents à ses clients ?",
        a: [
            "Seulement sur demande écrite du client",
            "De manière visible et lisible, sur son site internet et sur tout support adapté (documents contractuels, réponse écrite à la réclamation)",
            "Uniquement dans les campagnes publicitaires de l'établissement"
        ],
        correct: "b"
    },
    {
        id: 3,
        q: "Afin d'éviter tout conflit d'intérêts, que recense la liste d'interdictions établie par le responsable de la conformité ?",
        a: [
            "Les restrictions d'activités relatives à des émetteurs, à des instruments financiers ou à des personnes concernées",
            "Les restrictions sur la communication avec les clients",
            "Les restrictions concernant l'utilisation des outils informatiques"
        ],
        correct: "a"
    },
    {
        id: 4,
        q: "Le fait, pour une personne, d'utiliser pour compte propre ou pour compte d'autrui, une information privilégiée pour acheter ou vendre les titres d'une société cotée avant que le marché n'ait connaissance de cette information est appelé :",
        a: [
            "Safe Harbor",
            "Market trading",
            "Délit d'initié"
        ],
        correct: "c"
    },
    {
        id: 5,
        q: "La sanction pour tout manquement aux obligations d'information concernant le traitement des réclamations est :",
        a: [
            "Une amende de 3 000 euros pour une personne physique et 15 000 euros pour une personne morale",
            "Une amende de 5 000 euros pour une personne physique et 100 000 euros pour une personne morale",
            "Une amende de 2 000 euros pour une personne physique et 10 000 euros pour une personne morale"
        ],
        correct: "a"
    },
    {
        id: 6,
        q: "Une information non publique, dont la divulgation serait susceptible d'avoir une influence significative sur le cours d'une action ou d'un autre instrument financier, est appelée :",
        a: [
            "Une information avantageuse",
            "Une information confidentielle",
            "Une information privilégiée"
        ],
        correct: "c"
    },
    {
        id: 7,
        q: "Sont prévus dans les procédures Muraille de Chine pour cloisonner les activités et éviter les conflits d'intérêts :",
        a: [
            "La communication libre entre tous les services pour accélérer les décisions commerciales",
            "L'obligation pour tous les salariés de transmettre systématiquement leurs mails internes à l'AMF",
            "Les conditions dans lesquelles le responsable conformité peut autoriser la transmission d'une information confidentielle d'un service à l'autre"
        ],
        correct: "c"
    },
    {
        id: 8,
        q: "La pratique qualifiée de Late trading correspond à :",
        a: [
            "La réalisation d'une opération d'arbitrage sur valeur liquidative",
            "L'exécution d'opérations de souscription de parts d'Organismes de Placement Collectifs (OPC) résultant d'un ordre transmis au-delà de l'heure limite autorisée",
            "L'achat et la vente de produits dérivés effectués sur le marché de gré à gré après la clôture des marchés réglementés"
        ],
        correct: "b"
    },
    {
        id: 9,
        q: "Dans le cadre de l'organisation de la déontologie, le PSI doit établir une liste d'initiés. Peuvent être concernés :",
        a: [
            "Toutes les personnes travaillant dans l'entreprise",
            "Des personnes et des tiers, qui au titre de leur profession peuvent avoir accès de manière régulière ou occasionnelle à une information privilégiée",
            "Les clients réguliers"
        ],
        correct: "b"
    },
        {
        id: 10,
        q: "Le traitement des réclamations est :",
        a: [
            "Unifié pour le secteur des assurances, des banques et de la finance",
            "Cloisonné pour le secteur des assurances, des banques et de la finance",
            "Scindé entre le secteur des assurances et celui des banques et de la finance"
        ],
        correct: "a"
    },
    {
        id: 11,
        q: "Qui peut autoriser la transmission d'une information confidentielle d'un service à un autre ?",
        a: [
            "Le RCSI (responsable de la conformité des services d'investissement)",
            "L'AMF",
            "Le responsable conformité des systèmes informatiques"
        ],
        correct: "a"
    },
    {
        id: 12,
        q: "La pratique qualifiée de Market timing désigne :",
        a: [
            "Une opération d'arbitrage consistant à tirer profit d'un écart entre la valeur comptable d'un fonds et sa valeur de marché",
            "La souscription-rachat de parts ou d'actions d'OPCVM résultant d'un ordre transmis au-delà de l'heure limite autorisée",
            "Une opération d'arbitrage consistant à tirer profit d'un écart entre les prix d'un instrument financier coté à la fois sur Euronext Paris et London Stock Exchange"
        ],
        correct: "a"
    },
    {
        id: 13,
        q: "Le détenteur d'informations privilégiées :",
        a: [
            "Utilise ces informations pour son propre compte afin de réaliser des gains",
            "Peut partager ces informations avec ses proches",
            "Doit s'abstenir de les communiquer à une personne en dehors du cadre normal de son travail"
        ],
        correct: "c"
    },
    {
        id: 14,
        q: "Dans le cadre des obligations de conformité au sein des établissements financiers, quelles règles doivent impérativement être respectées par les professionnels ?",
        a: [
            "Les codes de bonne conduite (agir de manière honnête, loyale et professionnelle, servir au mieux les intérêts des clients)",
            "Les préférences commerciales individuelles des conseillers financiers",
            "Les seules directives internes définies librement par chaque établissement"
        ],
        correct: "a"
    },
    {
        id: 15,
        q: "Conformément à l'organisation du traitement des réclamations clients, dans quel cas le client peut-il saisir un médiateur interne ou externe ?",
        a: [
            "Dans le cas où le client n'est pas d'accord avec la réponse du professionnel",
            "Dans le cas où le client reçoit une réponse négative à sa réclamation de la part du professionnel",
            "Dans le cas où le client ne comprend pas la réponse du professionnel"
        ],
        correct: "b"
    },
    {
        id: 16,
        q: "Dans le cadre des principales règles de bonne conduite et d'éthique, lorsqu'il y a obtention d'un avantage autre que les frais normalement facturés par un PSI ou un collaborateur de la part de son client, on parle :",
        a: [
            "De délit d'entrave",
            "De délit d'initié",
            "De conflit d'intérêts"
        ],
        correct: "c"
    },
    {
        id: 17,
        q: "Sont exclues du régime des transactions personnelles :",
        a: [
            "Les transactions personnelles exécutées dans le cadre d'un mandat de gestion",
            "Les opérations réalisées pour son propre compte",
            "Les opérations réalisées pour un membre de sa famille"
        ],
        correct: "a"
    },
    {
        id: 18,
        q: "Une manipulation de cours sur un marché d'instruments financiers est le fait de :",
        a: [
            "Exercer une pression sur le marché avec intention d'induire autrui en erreur",
            "Utiliser des stratégies d'investissement complexes sans tromper les autres participants",
            "Acheter un nombre de titres conséquent sans intention de manipulation"
        ],
        correct: "c"
    },
    {
        id: 19,
        q: "Les listes d'interdiction sont du ressort :",
        a: [
            "De l'Autorité des Marchés Financiers (AMF)",
            "Du commissaire aux comptes",
            "Du responsable conformité"
        ],
        correct: "c"
    },
    {
        id: 20,
        q: "Quelle obligation s'impose à un prestataire de services d'investissement (PSI) confronté à des conflits d'intérêts ?",
        a: [
            "Il doit faire un reporting à l'AMF",
            "Il doit disposer de procédures de prévention et de gestion de ces conflits d'intérêts",
            "Il n'a aucune obligation en la matière"
        ],
        correct: "b"
    },
    {
        id: 21,
        q: "Quels sont les principaux enjeux du traitement des réclamations clients pour un établissement ?",
        a: [
            "Déléguer systématiquement la gestion des réclamations à un prestataire externe",
            "Répondre à l'objectif de satisfaction et de fidélisation du client, engager l'image de l'entreprise et s'appuyer sur une charte qualité interne",
            "Accélérer uniquement les délais de réponse sans se soucier de la qualité du service"
        ],
        correct: "b"
    },
    {
        id: 22,
        q: "Dans le cadre de la réglementation abus de marché, le market timing est :",
        a: [
            "Une opération de souscription ou de rachat de parts d'OPC",
            "Une opération d'arbitrage sur valeur liquidative",
            "Une opération d'émission d'ordres hors délai"
        ],
        correct: "b"
    },
    {
        id: 23,
        q: "Toute personne qui constate une violation potentielle ou réelle d'abus de marché doit alerter :",
        a: [
            "L'AMF",
            "Le responsable conformité",
            "L'ACPR"
        ],
        correct: "a"
    },
    {
        id: 24,
        q: "Dans le cadre du traitement des réclamations clients, les échanges d'information qui ont lieu pendant la médiation de l'Autorité des Marchés financiers (AMF) :",
        a: [
            "Doivent être obligatoirement communiqués au tribunal de commerce compétent",
            "Doivent rester confidentiels",
            "Sont communiqués au marché par l'AMF"
        ],
        correct: "b"
    },
    {
        id: 25,
        q: "Le front running est une forme de :",
        a: [
            "Une opération de souscription ou de rachat de parts d'OPC hors délai",
            "Un délit d'initié",
            "Une opération d'arbitrage sur valeur liquidative"
        ],
        correct: "b"
    },
    {
        id: 26,
        q: "Le responsable de la conformité établit une liste de surveillance recensant :",
        a: [
            "Les émetteurs et les instruments financiers pour lesquels le PSI doit restreindre ses activités",
            "Les émetteurs et les instruments financiers sur lesquels le PSI dispose d'une information privilégiée",
            "Les fournisseurs et prestataires externes du PSI"
        ],
        correct: "c"
    },
    {
        id: 27,
        q: "D'après le Règlement Général de l'AMF, le PSI doit agir d'une manière honnête, loyale et professionnelle afin :",
        a: [
            "D'éviter un délit d'initié",
            "De servir au mieux l'intérêt du client et respecter l'intégrité des marchés",
            "D'éviter un délit d'entrave"
        ],
        correct: "b"
    },
    {
        id: 28,
        q: "L'objectif du front running est de :",
        a: [
            "Utiliser la connaissance préalable des événements susceptibles d'affecter le marché afin d'obtenir un avantage économique",
            "Tirer profit d'un éventuel décalage entre la valeur comptable et la valeur de marché d'un fonds",
            "Centraliser les ordres de souscription ou de rachat"
        ],
        correct: "a"
    },
    {
        id: 29,
        q: "Quelles transactions sont soumises à la procédure de contrôle des PSI ?",
        a: [
            "Les transactions personnelles",
            "Les opérations immobilières privées des collaborateurs",
            "Les échanges de devises"
        ],
        correct: "a"
    },
    {
        id: 30,
        q: "À quoi s'applique la procédure de contrôle élaborée par le PSI concernant le respect des restrictions ?",
        a: [
            "À la gestion des campagnes marketing et commerciales",
            "À la fixation des taux d'intérêt appliqués aux clients",
            "Aux transactions sur instruments financiers effectuées pour son propre compte"
        ],
        correct: "c"
    },
    {
        id: 31,
        q: "Dans quel cas l'abus de marché peut-il être invoqué ?",
        a: [
            "Lorsque des investisseurs perdent de l'argent à cause de fluctuations normales des marchés financiers",
            "Lorsque des investisseurs ont été lésés, directement ou indirectement, par des investisseurs ayant propagé des informations fausses",
            "Lorsque des investisseurs suivent des recommandations financières basées sur des informations publiques disponibles"
        ],
        correct: "b"
    },
    {
        id: 32,
        q: "Dans le cadre du traitement des réclamations clients, pour émettre sa recommandation, le médiateur interne dispose d'un délai de :",
        a: [
            "3 mois à compter de la saisine",
            "14 jours à compter de la saisine",
            "2 mois à compter de la saisine"
        ],
        correct: "a"
    },
    {
        id: 33,
        q: "Dans le cadre du traitement des réclamations clients, une fois les recommandations du médiateur transmises à l'établissement concerné, celui-ci :",
        a: [
            "A l'obligation de suivre l'avis du médiateur",
            "Peut poursuivre le médiateur devant les tribunaux en cas de désaccord",
            "Est libre d'accepter ou de refuser sa proposition de solution"
        ],
        correct: "c"
    },
    {
        id: 34,
        q: "La conformité peut être assimilée à :",
        a: [
            "La prévention du risque",
            "Une procédure juridique",
            "Un contrôle administratif"
        ],
        correct: "a"
    },
    {
        id: 35,
        q: "Pour gérer les conflits d'intérêts, les PSI peuvent :",
        a: [
            "Émettre des avis de conformité sur les nouveaux produits/services",
            "Laisser les conflits d'intérêts non résolus, tant qu'ils ne sont pas signalés par un collaborateur",
            "Réaliser des arbitrages à chaque fois que c'est nécessaire, en effectuant des contrôles et en tenant un registre des conflits"
        ],
        correct: "c"
    },
    {
        id: 36,
        q: "Dans le cadre de la réglementation abus de marché, les initiés ont l'obligation de :",
        a: [
            "Réaliser le plus d'opérations possibles pour réaliser des gains avant que l'information soit rendue publique",
            "Rendre publique l'information sans préciser que c'est une information privilégiée pour éviter les sanctions",
            "S'abstenir de toute opération sur les titres de la société jusqu'à ce que l'information soit rendue publique"
        ],
        correct: "c"
    }
];
// ==========================================
// CONFIGURATION
// ==========================================

const SERIES_SIZE = 11;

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
