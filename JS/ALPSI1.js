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


const M1QCM1 = [

    {
        id: 1,
        q: "Le code ISIN est un code international utilisé pour identifier",
        a: [
            "Les numéros de compte bancaire",
            "Les transactions de carte de crédit",
            "Les instruments financiers"
        ],
        correct: "c"
    },

    {
        id: 2,
        q: "L'une des missions de l'ORIAS est de :",
        a: [
            "Conseiller des intermédiaires sur leur stratégie d’investissement",
            "Supprimer les inscriptions des intermédiaires",
            "Démarcher des nouveaux intermédiaires pour leur proposer de s’inscrire dans le registre"
        ],
        correct: "b"
    },

    {
        id: 3,
        q: "Dans le cadre du processus législatif européen, quel organe propose des mesures",
        a: [
            "La commission européenne",
            "Le parlement européen",
            "Le conseil de l’Union Européenne"
        ],
        correct: "a"
    },

    {
        id: 4,
        q: "Le risque commercial est :",
        a: [
            "Le risque de mise en place d’un protectionnisme accru par un Etat",
            "Le risque qu’un Etat fasse défaut de paiement sur sa dette",
            "En lien avec les difficultés des entreprises dans un pays"
        ],
        correct: "c"
    },

    {
        id: 5,
        q: "La volatilité d’un marché est nécessairement liée :",
        a: [
            "Aux variations des cours des actifs financiers",
            "Au volume des transactions quotidiennes effectuées",
            "A la croissance régulière du PIB"
        ],
        correct: "a"
    },

    {
        id: 6,
        q: "Quel rôle joue l’association française des investisseurs institutionnels (AF2I) ?",
        a: [
            "Elle représente les acteurs du métier de la gestion d’actifs pour compte de tiers",
            "Elle fédère tous les acteurs économiques concernés par la gestion institutionnelle",
            "Elle représente les banques françaises et les banques installées en France"
        ],
        correct: "b"
    },

    {
        id: 7,
        q: "Pour se prémunir contre les risques liés aux activités, les acteurs de l’intermédiation et de la distribution d’instruments financiers doivent souscrire à :",
        a: [
            "Une assurance vie",
            "Une assurance en responsabilité civile professionnelle",
            "Une assurance emprunteur"
        ],
        correct: "b"
    },

    {
        id: 8,
        q: "Quel pouvoir d’intervention détient l’AEMF sur certains produits financiers ?",
        a: [
            "Le pouvoir de demander la liquidation des compagnies d’assurance",
            "Le pouvoir de sanctionner les prestataires de services d’investissement",
            "Le pouvoir d’interdire provisoirement la commercialisation de certains produits financiers"
        ],
        correct: "c"
    },

    {
        id: 9,
        q: "Le rôle des internalisateurs systématiques est de :",
        a: [
            "De trouver une contrepartie à leurs clients avant l’exécution des ordres",
            "De prévoir une politique de gestion des conflits d'intérêts",
            "Se porter contrepartie lors de l’exécution des ordres"
        ],
        correct: "c"
    },

    {
        id: 10,
        q: "La régulation macro-prudentielle des marchés financiers vise à :",
        a: [
            "Limiter les risques de défaillance individuelle",
            "Exercer une supervision continue des institutions financières",
            "Limiter les risques systémiques"
        ],
        correct: "c"
    },

    {
        id: 11,
        q: "Pour exercer leur activité, les sociétés de gestion de portefeuille doivent être agréées par :",
        a: [
            "L'Autorité des marchés financiers (AMF)",
            "La Direction Générale du Trésor",
            "L'Autorité de contrôle prudentiel et de résolution (ACPR)"
        ],
        correct: "a"
    },

    {
        id: 12,
        q: "Dans le cadre des différents acteurs des marchés financiers, LCH.Clearnet assure :",
        a: [
            "La protection contre la défaillance des contreparties",
            "La conservation et la transmission des titres",
            "La mise en place d’un mécanisme de fixation des prix plus efficace grâce à un carnet d’ordres"
        ],
        correct: "a"
    },

    {
        id: 13,
        q: "Dans le cadre des modes alternatifs de négociation des titres, quel organe permet une discrétion plus large dans la gestion des transactions ?",
        a: [
            "Les systèmes de négociation organisés",
            "Les internalisateurs systématiques",
            "Les systèmes multilatéraux de négociation"
        ],
        correct: "a"
    },

    {
        id: 14,
        q: "Quelle est l'une des principales fonctions des marchés financiers ?",
        a: [
            "Limiter l'accès au financement uniquement aux grandes entreprises",
            "Participer au financement de l'économie",
            "Créer de la monnaie pour financer les dépenses publiques"
        ],
        correct: "b"
    },

    {
        id: 15,
        q: "Le risque souverain :",
        a: [
            "Est le risque de mise en place d’un protectionnisme accru par un Etat",
            "Est le risque que l' Etat fasse défaut de paiement sur sa dette",
            "Se caractérise par des changements réglementaires"
        ],
        correct: "b"
    },

    {
        id: 16,
        q: "La régulation micro-prudentielle des marchés financiers vise à :",
        a: [
            "Limiter les risques de défaillance individuelle",
            "Définir le cadre réglementaire du système financier",
            "Limiter les effets de contagion"
        ],
        correct: "a"
    },

    {
        id: 17,
        q: "L'Organisation Internationale des Commissions de Valeurs (OICV) :",
        a: [
            "Ne traite que des marchés mondiaux de matières premières",
            "Etablit des standards internationaux en matière de marchés financiers",
            "Règlemente au niveau international les échanges commerciaux"
        ],
        correct: "b"
    },

    {
        id: 18,
        q: "Quelles sont les autorités européennes disposant de pouvoirs d’intervention sur certains instruments financiers ?",
        a: [
            "L’AEMF ou l’ABE",
            "L’AMF ou l’ACPR",
            "L’AEMF ou l’AMF"
        ],
        correct: "a"
    },

    {
        id: 19,
        q: "Dans le cadre du processus législatif européen, quel organe réunit les dirigeants des pays membres afin de définir les priorités politiques de l’Union Européenne ?",
        a: [
            "La commission européenne",
            "Le conseil européen",
            "Le parlement européen"
        ],
        correct: "b"
    },

    {
        id: 20,
        q: "Les conseillers en investissement participatif, qui sont des acteurs de l’intermédiation, ont pour mission de :",
        a: [
            "Proposer des opérations de dons au moyen d’un site internet",
            "Proposer des titres financiers via des plateformes de crowdfunding",
            "Réaliser des opérations de prêts avec des établissements bancaires"
        ],
        correct: "b"
    },

    {
        id: 21,
        q: "Un des rôles principaux du CCSF (Comité consultatif du secteur financier) est :",
        a: [
            "Analyser et répondre aux demandes et réclamations reçues",
            "Edicter des règlements d'application des lois en matière financière",
            "Etudier les questions liées aux relations entre les établissements financiers et leurs clients"
        ],
        correct: "c"
    },

    {
        id: 22,
        q: "Parmi les différents acteurs des marchés financiers, l’association française de la gestion financière (AFG) :",
        a: [
            "Fédère tous les acteurs économiques concernés par la gestion institutionnelle",
            "Représente les banques françaises et les banques installées en France",
            "Représente les acteurs du métier de la gestion d’actifs pour compte de tiers"
        ],
        correct: "c"
    },

    {
        id: 23,
        q: "Le code ISIN est un code international utilisé pour identifier :",
        a: [
            "Les instruments financiers",
            "Les numéros de compte bancaire",
            "Les transactions de carte de crédit"
        ],
        correct: "a"
    },

    {
        id: 24,
        q: "Dans le cadre de la supervision des marchés financiers français, quels types de sanctions l’Autorité des marchés financiers (AMF) peut- elle prononcer en cas de non-respect des réglementations en vigueur ?",
        a: [
            "Un simple avertissement sans autre mesure possible",
            "Des sanctions disciplinaires (comme le retrait d’agrément) et des sanctions pécuniaires",
            "Des sanctions uniquement pénales, décidées par les tribunaux"
        ],
        correct: "b"
    },

    {
        id: 25,
        q: "Le siège de la Banque Centrale Européenne (BCE) est à :",
        a: [
            "Francfort",
            "Bruxelles",
            "Luxembourg"
        ],
        correct: "a"
    },

    {
        id: 26,
        q: "Lors d’émission d’offre au public de produits financiers l'AMF vérifie :",
        a: [
            "Le formulaire KYC du client",
            "Le bulletin de souscription signé par le client",
            "Le prospectus"
        ],
        correct: "c"
    },

    {
        id: 27,
        q: "Dans le cadre des pouvoirs d’intervention sur les produits, les autorités européennes et nationales doivent émettre sur leur site internet :",
        a: [
            "Un avertissement",
            "Un avis",
            "Une instruction"
        ],
        correct: "b"
    },

    {
        id: 28,
        q: "Dans le cadre de la régulation des marchés financiers, la supervision macro-prudentielle des marchés financiers :",
        a: [
            "Limite les risques des défaillances individuels",
            "Veille au bon fonctionnement du système financier dans son ensemble",
            "Exige un niveau différent de fonds propres et de liquidités pour chaque institution financière"
        ],
        correct: "b"
    },

    {
        id: 29,
        q: "Un des 3 piliers de l'Union bancaire européenne est :",
        a: [
            "Le mécanisme de surveillance unique (MSU)",
            "La politique monétaire unique",
            "Le mécanisme de coopération en matière de fiscalité"
        ],
        correct: "a"
    },

    {
        id: 30,
        q: "Quel rôle joue la fédération bancaire française (FBF) ?",
        a: [
            "Elle représente les banques françaises et les banques installées en France",
            "Elle représente les entreprises d’assurance et de réassurance en France",
            "Elle fédère tous les acteurs économiques concernés par la gestion institutionnelle"
        ],
        correct: "a"
    },

    {
        id: 31,
        q: "L’appartenance à la catégorie des IOBSP est nécessairement liée à :",
        a: [
            "L’exercice à titre accessoire d'une activité d’intermédiation contre un avantage économique",
            "L’exercice à titre habituel d’une activité d’intermédiation",
            "La perception d’aucune rémunération ou tout autre forme d’avantage économique"
        ],
        correct: "b"
    },

    {
        id: 32,
        q: "Le risque pays :",
        a: [
            "Se limite aux risques de change",
            "Peut être commercial ou souverain",
            "Est le risque qu’un Etat ne puisse pas avoir une activité commerciale à l'étranger"
        ],
        correct: "b"
    },

{
    id: 34,
    q: "La Banque Centrale Européenne (BCE) :",
    a: [
        "Est une institution officielle de l’Union Européenne",
        "Dépend du parlement européen",
        "Dépend de la commission européenne"
    ],
    correct: "a"
},

{
    id: 35,
    q: "Selon la Directive MIF II, que peut exiger un État membre de l’UE lorsqu’une entreprise d’un pays tiers souhaite fournir des services d’investissement à des clients de détail ou professionnels sur son territoire ?",
    a: [
        "Qu’elle crée une société mère européenne dans au moins deux États membres",
        "Qu’elle distribue ses services uniquement via une plateforme en ligne agréée par l’ESMA",
        "Qu’elle établisse une succursale dans cet État membre et obtienne un agrément préalable"
    ],
    correct: "c"
},

{
    id: 36,
    q: "Quelles sont les autorités nationales disposant de pouvoirs d’intervention sur certains instruments financiers ?",
    a: [
        "L’AMF ou l’ACPR",
        "L’AEMF ou l’AMF",
        "L’AEMF ou l’ABE"
    ],
    correct: "a"
},

{
    id: 37,
    q: "La société LCH Clearnet SA est :",
    a: [
        "Une centrale de règlement livraison",
        "Un dépositaire central national",
        "Une chambre de compensation"
    ],
    correct: "c"
},

{
    id: 38,
    q: "L'Organisation Internationale des Commissions de Valeurs (OICV) :",
    a: [
        "Règlemente au niveau international les échanges commerciaux",
        "Ne traite que des marchés mondiaux de matières premières",
        "Etablit des standards internationaux en matière de marchés financiers"
    ],
    correct: "c"
},

{
    id: 39,
    q: "Le risque souverain :",
    a: [
        "Est le risque qu’un Etat fasse défaut de paiement sur sa dette",
        "Est le risque de mise en place d’un protectionnisme accru par un Etat",
        "Se caractérise par des changements réglementaires"
    ],
    correct: "a"
},

{
    id: 40,
    q: "L'Association Française des marchés financiers (AMAFI) est :",
    a: [
        "L'organisme représentant les professionnels de la bourse et des marchés financiers",
        "L’association représentant les intérêts des consommateurs",
        "L’autorité indépendante de supervision française de la banque"
    ],
    correct: "a"
},

{
    id: 41,
    q: "Dans le cadre du processus législatif européen, le processus du Trilogue est :",
    a: [
        "Un ensemble de réunions tripartites formelles présidées par le Parlement ou le Conseil",
        "L’ensemble des processus qui conduisent à l’élaboration des lois au niveau européen",
        "Le processus selon lequel les co-législateurs s’accordent sur un texte commun à travers une réunion présidée par le Parlement ou le Conseil"
    ],
    correct: "c"
},

{
    id: 42,
    q: "Dans le cadre de la surveillance micro-prudentielle, le système européen de surveillance financière (SESF) travaille en collaboration avec :",
    a: [
        "Les autorités de surveillance des pays émergents",
        "Les autorités de surveillance de niveau international",
        "Les autorités de surveillance de niveau européen (ABE, AEAPP, AEMF)"
    ],
    correct: "c"
},

{
    id: 43,
    q: "L’une des caractéristiques de l’activité d’agent lié est :",
    a: [
        "L’inscription au registre de l’Orias",
        "La liberté d’agir pour plusieurs établissements de crédit sans limitation",
        "La possibilité de recevoir des fonds et/ou des instruments financiers des clients de son mandant"
    ],
    correct: "a"
},

{
    id: 44,
    q: "L’Autorité des marchés financiers (AMF) a le pouvoir d’agrément :",
    a: [
        "Des sociétés de crédit",
        "Des organismes de placements collectifs",
        "Des agents d'assurance"
    ],
    correct: "b"
},

{
    id: 45,
    q: "Le risque pays :",
    a: [
        "Est le risque qu’un Etat ne puisse pas avoir une activité commerciale à l'étranger",
        "Peut être commercial ou souverain",
        "Se limite aux risques de change"
    ],
    correct: "b"
},

{
    id: 46,
    q: "Le mode d’organisation des marchés réglementés :",
    a: [
        "Permet de maximiser les chances pour un ordre d’être exécuté",
        "Garantit que les vendeurs seront payés et les acheteurs non livrés",
        "Permet un traitement plus avantageux pour les participants les plus investis"
    ],
    correct: "a"
},

{
    id: 47,
    q: "La surveillance de la commercialisation des produits financiers d’assurance et de placement est effectuée :",
    a: [
        "Par l'ACPR et l'AMF",
        "Uniquement par le Ministère de l’Economie et des Finances",
        "Par la Banque de France"
    ],
    correct: "a"
},

{
    id: 48,
    q: "La régulation prudentielle vise à :",
    a: [
        "Contrôler les acteurs intervenants sur les marchés",
        "Garantir la protection des investisseurs",
        "Garantir que les clients ayant subi un préjudice soient indemnisés"
    ],
    correct: "a"
},

{
    id: 49,
    q: "L’une des missions de la Commission Européenne est de :",
    a: [
        "Préparer les propositions législatives européennes",
        "Représenter les gouvernements des Etats de l'Union Européenne",
        "Représenter les citoyens européens"
    ],
    correct: "a"
},

{
    id: 50,
    q: "Que signifie le sigle FA ?",
    a: [
        "Fédération des Assurances",
        "France Assureurs",
        "Fédération d’Action"
    ],
    correct: "b"
},

{
    id: 51,
    q: "Dans le cadre des entreprises de marché, toutes les sociétés d’Euronext Paris ont pour obligation :",
    a: [
        "De présenter des comptes audités et certifiés sur les trois dernières années",
        "De restreindre la gestion et la surveillance des marchés",
        "De censurer la diffusion des cours en temps réel"
    ],
    correct: "a"
},

{
    id: 53,
    q: "Quel est le rôle principal de la Banque Centrale Européenne (BCE) :",
    a: [
        "Règlementer les échanges commerciaux",
        "Délivrer des agréments d’exercice aux sociétés de gestion",
        "Définir et conduire la politique monétaire de la zone euro"
    ],
    correct: "c"
},

{
    id: 54,
    q: "Quelles sont les autorités européennes disposant de pouvoirs d’intervention sur certains instruments financiers ?",
    a: [
        "L’AEMF ou l’ABE",
        "L’AEMF ou l’AMF",
        "L’AMF ou l’ACPR"
    ],
    correct: "a"
},

{
    id: 55,
    q: "L'Organisation Internationale des Commissions de Valeurs (OICV) :",
    a: [
        "Ne traite que des marchés mondiaux de matières premières",
        "Etablit des standards internationaux en matière de marchés financiers",
        "Règlemente au niveau international les échanges commerciaux"
    ],
    correct: "b"
},

{
    id: 56,
    q: "Conformément aux règles de cumul des statuts, un conseiller en investissement participatif peut devenir un intermédiaire en financement participatif à condition :",
    a: [
        "De ne pas fournir de services de paiement",
        "D’exercer cette activité à titre accessoire",
        "De partager le même régime et le même champ d’activité"
    ],
    correct: "a"
},

{
    id: 57,
    q: "Dans le cadre des différents acteurs des marchés financiers, LCH.Clearnet assure :",
    a: [
        "La conservation et la transmission des titres",
        "La protection contre la défaillance des contreparties",
        "La mise en place d’un mécanisme de fixation des prix plus efficace grâce à un carnet d’ordres"
    ],
    correct: "a"
},

{
    id: 58,
    q: "L'Association Française des marchés financiers (AMAFI) est :",
    a: [
        "L'organisme représentant les professionnels de la bourse et des marchés financiers",
        "L’association représentant les intérêts des consommateurs",
        "L’autorité indépendante de supervision française de la banque"
    ],
    correct: "a"
},

{
    id: 59,
    q: "L'ORIAS a pour mission :",
    a: [
        "D'homologuer les intermédiaires en assurance",
        "De réglementer les marchés boursiers internationaux",
        "D'octroyer des prêts à des taux d'intérêt réduits"
    ],
    correct: "a"
},

{
    id: 60,
    q: "Quel est l’objectif principal de l’Union bancaire européenne (UBE) ?",
    a: [
        "Mettre en place un mécanisme européen de surveillance et de gestion des faillites",
        "Assurer que toutes les banques européennes proposent les mêmes tarifs aux clients",
        "Supprimer toutes les règles nationales de supervision bancaire"
    ],
    correct: "a"
},

{
    id: 61,
    q: "Quel organe vise à garantir une surveillance financière homogène et cohérente dans l'Union Européenne ?",
    a: [
        "Le comité européen du risque systématique",
        "Les superviseurs nationaux",
        "Le système européen de supervision financière (SESF)"
    ],
    correct: "c"
},

{
    id: 62,
    q: "Dans le cadre du processus législatif européen, quel organe définit les grandes orientations de l’UE :",
    a: [
        "Le conseil de l’Union européenne",
        "La commission européenne",
        "Le conseil européen"
    ],
    correct: "c"
},

{
    id: 63,
    q: "Le PIB mesure :",
    a: [
        "L'endettement d'un pays",
        "La production de richesse d'un pays",
        "Le niveau des réserves de change"
    ],
    correct: "b"
},

{
    id: 64,
    q: "Quel organe assure la surveillance macro-prudentielle du système financier dans l'Union Européenne ?",
    a: [
        "Le système européen de surveillance financière",
        "Le comité européen du risque systémique",
        "Les superviseurs nationaux"
    ],
    correct: "b"
},

{
    id: 65,
    q: "Quel est le rôle du marché unique des services financiers dans l’Union européenne ?",
    a: [
        "Favoriser la croissance et la création d’emploi dans l’Union européenne",
        "Restreindre les investissements transfrontaliers pour protéger les économies nationales",
        "Restreindre la libre circulation des capitaux entre États membre"
    ],
    correct: "a"
},

{
    id: 66,
    q: "Le Comité consultatif de la législation et de la réglementation financières (CCLRF) a, entre autres, pour rôle de :",
    a: [
        "Définir la réglementation encadrant les marchés financiers",
        "Surveiller les marchés financiers",
        "Donner un avis sur tous les projets de texte à portée générale dans le domaine bancaire, financier et des assurances"
    ],
    correct: "a"
},

{
    id: 67,
    q: "Le rôle des internalisateurs systématiques est de :",
    a: [
        "Se porter contrepartie lors de l’exécution des ordres",
        "De prévoir une politique de gestion des conflits d'intérêts",
        "De trouver une contrepartie à leurs clients avant l’exécution des ordres"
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
                    `Mauvaise réponse. Bonne réponse : ${getCorrectAnswerText(currentQuestion)}`;
                feedback.className = "feedback-error";
            }

        }


        // Mode examen : pas de correction immédiate

        else {

            feedback.textContent = "Réponse enregistrée.";
            feedback.className = "feedback-correct";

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

        if (index < currentSeries.length) {

            showQuestion();

        } else {

            endSeries();

        }

    }


    // ==========================================
    // FIN D'UNE SÉRIE
    // ==========================================

    function endSeries() {

        if (remainingIndices.length === 0) {

            showResults();

            return;

        }

        const continuer = confirm(
            `Série terminée !\n\nScore de cette série : ${scoreSeries} / ${currentSeries.length}\nScore total : ${totalScore} / ${totalAnswered}\n\nVoulez-vous continuer avec la série suivante ?`
        );

        if (continuer) {

            prepareNextSeries();

        } else {

            showResults();

        }

    }


    // ==========================================
    // ARRÊTER LE QCM
    // ==========================================

    stopBtn.addEventListener("click", () => {

        if (confirm("Voulez-vous vraiment arrêter le QCM ?")) {

            showResults();

        }

    });


    // ==========================================
    // AFFICHAGE DES RÉSULTATS
    // ==========================================

    function showResults() {

        quizScreen.style.display = "none";
        resultScreen.style.display = "block";

        resultTitle.textContent = "Résultats du QCM";

        finalScore.textContent =
            `${totalScore} / ${totalAnswered}`;

        const percentage = totalAnswered > 0
            ? Math.round((totalScore / totalAnswered) * 100)
            : 0;

        resultMessage.textContent =
            `Vous avez obtenu ${percentage} % de bonnes réponses.`;

        progressBar.style.width = "100%";

        reviewContainer.style.display = "none";

    }


    // ==========================================
    // RÉVISION DES RÉPONSES
    // ==========================================

    reviewBtn.addEventListener("click", showReview);

    function showReview() {

        reviewContainer.innerHTML = "";

        userAnswers.forEach((answer, i) => {

            const question = answer.question;

            const block = document.createElement("div");

            block.className = "review-question";

            const title = document.createElement("h3");

            title.textContent =
                `Question ${i + 1} : ${question.q}`;

            block.appendChild(title);


            question.a.forEach((proposal, j) => {

                const letter = String.fromCharCode(97 + j);

                const line = document.createElement("p");

                line.textContent =
                    `${letter.toUpperCase()}. ${proposal}`;

                if (letter === answer.correct) {
                    line.classList.add("correct");
                }

                if (letter === answer.selected && !answer.isCorrect) {
                    line.classList.add("incorrect");
                }

                block.appendChild(line);

            });


            const result = document.createElement("p");

            result.textContent = answer.isCorrect
                ? "Bonne réponse"
                : "Mauvaise réponse";

            block.appendChild(result);

            reviewContainer.appendChild(block);

        });

        reviewContainer.style.display = "block";

    }


    // ==========================================
    // RECOMMENCER LE QCM
    // ==========================================

    restartBtn.addEventListener("click", () => {

        startScreen.style.display = "block";
        quizScreen.style.display = "none";
        resultScreen.style.display = "none";

        reviewContainer.innerHTML = "";

    });

});
