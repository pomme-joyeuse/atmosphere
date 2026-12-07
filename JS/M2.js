// ==========================================
// CONFIGURATION
// ==========================================

const SERIES_SIZE = 8;

let currentQCM = [];
let remainingIndices = [];
let currentSeries = [];
let index = 0;

let scoreSeries = 0;
let totalScore = 0;
let totalAnswered = 0;

let selectedAnswer = null;
let answersHistory = [];

let currentMode = "training";
let currentQCMName = "";


// ==========================================
// QUESTIONS - QCM 1
// ==========================================

const M2QCM1 = [

    {
        q: "Dans le cadre des régimes matrimoniaux, le régime primaire correspond :",
        a: [
            "Au régime légal applicable avant le 1er février 1966",
            "Au régime légal applicable après le 1er février 1966",
            "Aux règles d’ordre public qui s’appliquent à tous les époux indépendamment des règles de leur propre régime matrimonial",
            "Au régime matrimonial des couples pacsés"
        ],
        correct: "c"
    },

    {
        q: "La tutelle est une mesure de protection destinée à une personne qui :",
        a: [
            "A besoin d'être conseillée de manière continue dans les actes de la vie courante",
            "A besoin d'être contrôlée de manière temporaire dans les actes de la vie civile",
            "A besoin d'être accompagnée de manière temporaire dans les actes de la vie courante",
            "A besoin d'être représentée de manière continue dans les actes de la vie civile"
        ],
        correct: "d"
    },

    {
        q: "Le choix d’une situation matrimoniale n’a aucune incidence sur les conditions d’obtention d’un emprunt immobilier et ses modalités de remboursement :",
        a: [
            "Vrai uniquement pour les couples mariés et pacsés",
            "Vrai uniquement pour les couples mariés",
            "Vrai quel que soit la nature du lien (mariage, pacs, concubinage)",
            "Faux et ce quelle que soit la nature du lien (mariage, pacs, concubinage)"
        ],
        correct: "d"
    },

    {
        q: "En choisissant le régime de la communauté universelle, les époux mettent en principe, en commun l’intégralité de leurs biens et de leurs dettes :",
        a: [
            "Faux, uniquement leurs dettes",
            "Vrai",
            "Faux, uniquement leurs biens",
            "Faux"
        ],
        correct: "b"
    },

    {
        q: "Parmi les propositions suivantes, lequel constitue un vice du consentement lié à une atteinte à la liberté de contracter ?",
        a: [
            "Le changement d'avis du contractant",
            "La violence morale",
            "L'erreur sur la valeur du bien",
            "L'insatisfaction après la signature"
        ],
        correct: "b"
    },

    {
        q: "Dans le cadre des régimes de protection, l’habilitation familiale (sans renouvellement) ne peut pas excéder :",
        a: [
            "3 ans",
            "5 ans",
            "10 ans",
            "20 ans"
        ],
        correct: "c"
    },

    {
        q: "Parmi les dispositifs de protection suivants, lequel constitue une mesure de protection juridique des majeurs ?",
        a: [
            "Le placement sous sauvegarde administrative",
            "La tutelle",
            "La protection fonctionnelle",
            "L’habilitation orientée"
        ],
        correct: "b"
    },

    {
        q: "Depuis le 1er février 1966, le régime légal en France est :",
        a: [
            "Le régime de la participation aux acquêts",
            "Le régime de la communauté réduite aux acquêts",
            "Le régime des acquêts sans participation",
            "Le régime de la communauté de meubles et d’acquêts"
        ],
        correct: "b"
    },

    {
        q: "Un majeur sous curatelle simple doit être assisté de son curateur pour :",
        a: [
            "Obtenir un emprunt",
            "Gérer son compte",
            "Souscrire une assurance auto",
            "Percevoir ses revenus"
        ],
        correct: "a"
    },

    {
        q: "Dans un régime de séparation de biens, chacun des époux peut disposer librement de ses biens propres sauf pour :",
        a: [
            "Le logement de fonction",
            "La résidence secondaire",
            "La voiture familiale",
            "Le logement familial"
        ],
        correct: "d"
    },

    {
        q: "Dans le patrimoine d’un couple marié sous le régime de la communauté réduite aux acquêts, les biens propres correspondent :",
        a: [
            "Aux biens démembrés",
            "Aux biens détenus en indivision par les époux",
            "Aux biens neufs nouvellement acquis",
            "Aux biens appartenant à un seul époux"
        ],
        correct: "d"
    },

    {
        q: "Le majeur placé sous tutelle doit être protégé :",
        a: [
            "Au niveau de sa personne uniquement",
            "Au niveau de ses biens uniquement",
            "Au niveau de ses actes uniquement",
            "Tant au niveau de sa personne que de ses biens"
        ],
        correct: "d"
    },

    {
        q: "Lorsqu’un contrat est révoqué avec le consentement mutuel des parties, il s’agit :",
        a: [
            "D’une annulation contractuelle",
            "D’une déposition bilatérale",
            "D’une résiliation contractuelle",
            "D’une rétractation unilatérale d’origine conventionnelle"
        ],
        correct: "c"
    },

    {
        q: "En cas de divorce et de conservation du bien par un des époux, que se passe-t-il concernant le crédit contracté en commun ?",
        a: [
            "Le crédit est automatiquement transféré au seul époux qui conserve le bien",
            "Le remboursement du prêt est suspendu jusqu'à la finalisation du divorce",
            "Il convient de désolidariser l'autre époux du crédit",
            "La banque demande dans tous les cas le remboursement anticipé du crédit"
        ],
        correct: "c"
    },

    {
        q: "Quelle est la conséquence d’un vice du consentement ?",
        a: [
            "La renégociation du contrat",
            "La nullité du contrat",
            "Le report du contrat",
            "L’ajournement du contrat"
        ],
        correct: "b"
    },

    {
        q: "Les 3 formes de curatelle sont :",
        a: [
            "La curatelle souple / organisée / renforcée",
            "La curatelle souple / aménagée / renforcée",
            "La curatelle simple / organisée / renforcée",
            "La curatelle simple / aménagée / renforcée"
        ],
        correct: "d"
    },

    {
        q: "En l’absence de contrat de mariage, le régime matrimonial des époux est obligatoirement :",
        a: [
            "La communauté réduite aux acquêts",
            "La communauté universelle",
            "La séparation de biens",
            "La séparation réduite aux acquêts"
        ],
        correct: "a"
    },

    {
        q: "Une personne mariée sous le régime de la communauté réduite aux acquêts peut-elle emprunter pour acheter un bien pendant son divorce ?",
        a: [
            "Oui, à condition de dédommager le conjoint non acquéreur",
            "Non, car il faut attendre que le divorce soit prononcé",
            "Non, car cette possibilité n'est offerte qu'aux époux mariés sous le régime de la séparation de biens",
            "Oui, à condition que le conjoint non acquéreur intervienne à l'acte et donne son accord"
        ],
        correct: "d"
    },

    {
        q: "En droit civil, en raison soit de leur état physique, soit de leur état mental, certains majeurs font l’objet :",
        a: [
            "D’un régime de surveillance",
            "D’un régime d’accompagnement",
            "D’un régime d'optimisation",
            "D’un régime de protection"
        ],
        correct: "d"
    },

    {
        q: "Il existe deux grandes familles de régimes matrimoniaux :",
        a: [
            "Les régimes séparatistes et indépendants",
            "Les régimes communautaires et séparatistes",
            "Les régimes communautaires et indépendantistes",
            "Les régimes primaires et secondaires"
        ],
        correct: "b"
    },

    {
        q: "Pour des époux mariés sous un régime de communauté, la pratique bancaire :",
        a: [
            "Accepte automatiquement l'emprunt sans impliquer le conjoint",
            "Exige en principe que le conjoint soit coemprunteur",
            "Demande au conjoint de fournir une simple attestation de consentement",
            "Exige uniquement la signature du conjoint sans le faire participer à l'emprunt"
        ],
        correct: "b"
    },

    {
        q: "Le tuteur a pour mission de :",
        a: [
            "Fixer la durée de la tutelle",
            "Prendre soin du majeur protégé et de gérer son patrimoine",
            "Surveiller les actes du subrogé tuteur",
            "Désigner les membres du conseil de famille"
        ],
        correct: "b"
    },

    {
        q: "Parmi les dispositifs de protection suivants, lequel constitue une mesure de protection juridique des majeurs ?",
        a: [
            "Le placement sous sauvegarde administrative",
            "L’habilitation orientée",
            "La protection fonctionnelle",
            "La tutelle"
        ],
        correct: "d"
    },

    {
        q: "Lorsque 2 concubins achètent un bien ensemble, celui-ci est acquis :",
        a: [
            "Sous le régime de la communauté universelle",
            "Sous le régime de l’indivision",
            "Sous le régime de la répartition",
            "Sous le régime de la communauté de meubles et acquêts"
        ],
        correct: "b"
    }

];


// ==========================================
// QUESTIONS - QCM 2
// ==========================================

const M2QCM2 = [

    {
        q: "Dans quel cas un professionnel doit-il déclarer à Tracfin des sommes ou opérations suspectes provenant d’une fraude fiscale ?",
        a: [
            "Uniquement si la fraude fiscale dépasse un certain montant",
            "Uniquement lorsqu’au moins un des 16 critères définis par l’article D561-32-1 du Code monétaire et financier est présent",
            "Jamais, car la fraude fiscale n’est pas concernée par Tracfin",
            "Chaque fois qu’il soupçonne une fraude fiscale, quel que soit le critère"
        ],
        correct: "b"
    },

    {
        q: "Le fichier des comptes bancaires et assimilés (FICOBA) est géré par :",
        a: [
            "La Direction Générale des Finances publiques",
            "L’Orias",
            "La Banque de France",
            "L'AMF"
        ],
        correct: "a"
    },

    {
        q: "En cas d’impossibilité d’identifier le bénéficiaire effectif d’une société :",
        a: [
            "L’obligation de déclaration de soupçon disparaît",
            "Le seuil de détention de 10 % s’applique par défaut",
            "Tracfin procède automatiquement à l’identification",
            "La personne représentant légalement la société est réputée bénéficiaire effectif"
        ],
        correct: "d"
    },

    {
        q: "Parmi les facteurs de risque identifiés dans la LCB-FT, on retrouve :",
        a: [
            "Les personnes politiquement exposées, les sociétés écrans et les clients non-résidents",
            "Les sociétés cotées en bourse",
            "Les clients salariés du secteur public uniquement",
            "Les clients domiciliés dans l’Union européenne"
        ],
        correct: "a"
    },

    {
        q: "Dans le cadre de la lutte contre le blanchiment, Tracfin a pour mission principale :",
        a: [
            "De sanctionner directement les établissements financiers en cas de manquement",
            "De recevoir et analyser les déclarations de soupçon transmises par les professionnels assujettis",
            "De rendre publiques les opérations suspectes afin d’alerter le marché",
            "D’imposer des mesures correctives aux professionnels"
        ],
        correct: "b"
    },

    {
        q: "L’une des missions principales de la CNIL est de :",
        a: [
            "Contrôler la concurrence entre les entreprises",
            "Réguler les activités bancaires et financières",
            "Protéger les données personnelles des individus",
            "Promouvoir les droits des consommateurs dans le commerce en ligne"
        ],
        correct: "c"
    },

    {
        q: "Dans quel cas un professionnel doit-il déclarer des sommes ou opérations à Tracfin ?",
        a: [
            "Lorsqu’elles proviennent d’une infraction passible d’une peine privative de liberté supérieure à un an ou participent au financement du terrorisme",
            "Uniquement lorsqu’il existe une condamnation judiciaire préalable",
            "Jamais, sauf si le client est une personne politiquement exposée",
            "Chaque fois qu’il soupçonne la moindre infraction, quelle qu’en soit la gravité"
        ],
        correct: "a"
    },

    {
        q: "Que signifie le sigle CNIL ?",
        a: [
            "Commission nationale de l’information et des libertés",
            "Convention nationale de l’informatique et des libertés",
            "Convention nationale de l’information et des libertés",
            "Commission nationale de l’informatique et des libertés"
        ],
        correct: "d"
    },

    {
        q: "La mise en place de procédures internes LCB-FT permet notamment :",
        a: [
            "D’éviter tout contrôle par l’ACPR",
            "De supprimer l’obligation de vigilance constante",
            "De déléguer l’ensemble des responsabilités à Tracfin",
            "De garantir la traçabilité et de démontrer la conformité de l’entreprise auprès des autorités"
        ],
        correct: "d"
    },

    {
        q: "Le secret bancaire face à Tracfin :",
        a: [
            "Est limité uniquement aux opérations en espèces supérieures à 10 000 €",
            "Peut être invoqué pour protéger la confidentialité des clients",
            "Ne concerne que les établissements bancaires, pas les assureurs",
            "Ne peut pas être opposé et le professionnel doit communiquer les informations demandées"
        ],
        correct: "d"
    },

    {
        q: "Dans le cadre de la LCB-FT, quelle autorité exerce le pouvoir de sanction disciplinaire ?",
        a: [
            "La Direction Régionale des Douanes et Droits Indirects",
            "La cellule spécialisée en matière de prédation économique",
            "La Commission nationale des sanctions",
            "Le ministère de l’Économie, des Finances et de l’Industrie"
        ],
        correct: "c"
    },

    {
        q: "En l'absence de régularisation, les décisions d'interdiction d'émettre des chèques sont enregistrées au FCC durant :",
        a: [
            "2 ans",
            "8 ans",
            "5 ans",
            "10 ans"
        ],
        correct: "c"
    },

    {
        q: "Les décisions de retrait de carte bancaire sont enregistrées au FCC durant :",
        a: [
            "3 ans à compter de la décision du retrait",
            "10 ans à compter de la décision du retrait",
            "2 ans à compter de la décision du retrait",
            "5 ans à compter de la décision du retrait"
        ],
        correct: "c"
    },

    {
        q: "Dans les petites structures ou pour un professionnel indépendant, le dispositif LCB-FT permet :",
        a: [
            "Qu’aucune procédure interne ne soit formalisée",
            "Que la même personne assume le rôle de responsable conformité et de déclarant Tracfin",
            "Que la vigilance renforcée soit systématiquement appliquée",
            "Que l’AMF prenne directement en charge les déclarations de soupçon"
        ],
        correct: "b"
    },

    {
        q: "Quel fichier est géré par la Banque de France ?",
        a: [
            "Le Fichier Financier Personnel (FFP)",
            "Le Fichier Central des Chèques (FCC)",
            "Le Fichier des Comptes Bancaires et Assimilés (FICOBA)",
            "Le Fichier des Anomalies Bancaires (FAB)"
        ],
        correct: "b"
    },

    {
        q: "Dans le cadre de la LCB-FT, la vigilance dite simplifiée doit être exécutée :",
        a: [
            "Si le professionnel a un doute sur la régularité des documents fournis par le client",
            "Si le client n’est pas physiquement présent lors de la relation d’affaires",
            "Avant d’entrer en relation d’affaires et doit s’exercer tout au long de la relation d’affaires",
            "Si le client fait partie des personnes politiquement exposées"
        ],
        correct: "c"
    },

    {
        q: "Quel organisme tient et met à jour le registre national de gel des avoirs en France ?",
        a: [
            "Le ministère de la Justice",
            "La Commission européenne",
            "Le ministère de l’Intérieur",
            "La direction générale du Trésor"
        ],
        correct: "d"
    },

    {
        q: "Dans le cadre de la lutte contre le blanchiment, l’analyse des risques doit être :",
        a: [
            "Confiée exclusivement à l’ACPR",
            "Établie une fois par an sans obligation de mise à jour",
            "Réalisée uniquement à l’entrée en relation d’affaires",
            "Documentée, tenue à jour et disponible pour les autorités compétentes"
        ],
        correct: "d"
    },

    {
        q: "Dans le cadre de la LCB-FT, parmi ces différentes mesures, laquelle est applicable dans le cadre des mesures de vigilance complémentaires ?",
        a: [
            "Déclarer une opération à TRACFIN",
            "Exiger des pièces justificatives supplémentaires",
            "Effectuer une enquête de satisfaction client",
            "Exercer une vigilance plus poussée sur l’ensemble des contrats"
        ],
        correct: "b"
    },

    {
        q: "Dans le cadre des acteurs institutionnels de la LCB-FT :",
        a: [
            "TRACFIN est en charge de surveiller les opérations bancaires",
            "Le GAFI vise à développer et promouvoir des politiques nationales et internationales de la LCB-FT",
            "L’OCRGDF est placé au sein du Ministère de la Justice",
            "L’ACPR est en charge du volet répressif de la lutte contre le blanchiment de capitaux"
        ],
        correct: "b"
    },

    {
        q: "Le secret bancaire :",
        a: [
            "Concerne uniquement les clients et ne peut pas concerner les tiers",
            "Interdit de divulguer des données confidentielles des clients",
            "S'applique uniquement aux informations financières",
            "S'applique à n'importe quelle donnée client même publique"
        ],
        correct: "b"
    },

    {
        q: "Les sanctions de l’ACPR en cas de manquement à la LCB-FT peuvent aller jusqu’à :",
        a: [
            "La transmission automatique du dossier au GAFI",
            "Le retrait d’agrément ou des sanctions disciplinaires décidées par sa Commission des sanctions",
            "Une simple lettre de rappel adressée à l’établissement",
            "Une amende symbolique plafonnée à 1 000 €"
        ],
        correct: "b"
    },

    {
        q: "L'ensemble des droits fondamentaux qui permettent à chaque individu de s'épanouir librement dans la société constituent :",
        a: [
            "Les droits économiques",
            "Les obligations civiques",
            "Les droits collectifs",
            "Les libertés individuelles"
        ],
        correct: "d"
    },

    {
        q: "La loi Informatique et Libertés confère notamment aux particuliers :",
        a: [
            "Un droit de créance",
            "Un droit de préemption",
            "Un droit de formation",
            "Un droit d'accès"
        ],
        correct: "d"
    },

    {
        q: "La faculté d'agir selon sa volonté en fonction des moyens dont on dispose, sans être restreint par le pouvoir des autres, et sans porter atteinte aux droits des autres est :",
        a: [
            "La docilité",
            "La liberté",
            "La capacité",
            "L’autonomie"
        ],
        correct: "b"
    },

    {
        q: "Quelle institution vérifie le respect des dispositions du Règlement général sur la protection des données ?",
        a: [
            "La CNIL",
            "L’AMF",
            "La banque de France",
            "L’ACPR"
        ],
        correct: "a"
    },

    {
        q: "Dans le cadre d’une déclaration de soupçon, si Tracfin manifeste son droit d’opposition :",
        a: [
            "L’opération doit être réalisée",
            "Le professionnel est seul décisionnaire quant à la réalisation de l’opération",
            "L’opération ne doit pas être réalisée",
            "Le client doit effectuer lui-même sa propre déclaration de soupçon"
        ],
        correct: "c"
    },

    {
        q: "Dans le cadre d’une déclaration de soupçon :",
        a: [
            "Tracfin transfère la déclaration au pôle compétent de l’ACPR pour contrôle",
            "La motivation du soupçon ne doit pas être indiquée",
            "Le professionnel a l’obligation d’alerter son client",
            "Le professionnel a l’interdiction de communiquer cette information à ses clients"
        ],
        correct: "d"
    },

    {
        q: "Que signifie le sigle GAFI ?",
        a: [
            "Groupe d’Aide Financière Intergouvernemental",
            "Groupe d’Action Financière Internationale",
            "Groupement d’Aide contre le Financement Illégal",
            "Groupement d’Action contre le Financement Illégal"
        ],
        correct: "b"
    },

    {
        q: "Toute personne est considérée comme bénéficiaire effectif dès lors :",
        a: [
            "Qu’elle détient plus de 25% des droits de vote de la société",
            "Qu’elle assure une vigilance renforcée à l’entrée de la relation d’affaires",
            "Qu’elle détient plus de 15% du capital de la société",
            "Qu’elle assure une vigilance constante tout au long de la relation d’affaires"
        ],
        correct: "a"
    },

    {
        q: "Dans le cadre de la réglementation de la LCB-FT :",
        a: [
            "Les lignes directrices suppriment la distinction entre le client occasionnel et la relation d’affaires",
            "Les personnes politiquement exposées sont concernées par les mesures de vigilances complémentaires",
            "Tracfin et la DGCCRF ont supprimé les lignes directrices relatives à la LCB/FT",
            "Les assureurs ne sont pas soumis à la LCB-FT"
        ],
        correct: "b"
    },

    {
        q: "Le blanchiment est qualifié d’aggravé lorsqu’il est :",
        a: [
            "Commis en utilisant les facilités que procure l’exercice d’une activité professionnelle",
            "Réalisé uniquement par des dirigeants de sociétés",
            "Réalisé par plusieurs personnes",
            "Commis en connaissance de cause"
        ],
        correct: "a"
    },

    {
        q: "En cas de détection de faits susceptibles de relever du blanchiment de capitaux, à quelle autorité le Service Tracfin transmet-il les informations ?",
        a: [
            "La Direction générale des douanes et droits indirects",
            "Le Médiateur de la République",
            "Le Procureur de la République",
            "La Cour des comptes"
        ],
        correct: "c"
    },

    {
        q: "Le blanchiment de capitaux nécessite 3 étapes successives :",
        a: [
            "L’empilage – le placement – l’intégration",
            "L’empilement – le placement – l’intégration",
            "L’intégration - l’empilement – le placement",
            "Le placement - l’empilement - l’intégration"
        ],
        correct: "d"
    },

    {
        q: "Dans le cadre des acteurs institutionnels de la LCB-FT :",
        a: [
            "Le GAFI vise à développer et promouvoir des politiques nationales et internationales de la LCB-FT",
            "TRACFIN est en charge de surveiller les opérations bancaires",
            "L’ACPR est en charge du volet répressif de la lutte contre le blanchiment de capitaux",
            "L’OCRGDF est placé au sein du Ministère de la Justice"
        ],
        correct: "a"
    },

    {
        q: "Dans le cadre de la LCB-FT, si le professionnel se trouve dans l'impossibilité d'identifier clairement un client :",
        a: [
            "Il a l’interdiction d’effectuer une déclaration de soupçon",
            "Il a l’interdiction de mettre un terme à la relation d’affaires",
            "Il a l’obligation de laisser un laps de temps au client afin d’apporter des éclaircissements",
            "Il a l’interdiction d’exécuter l’opération envisagée"
        ],
        correct: "d"
    }

];


// ==========================================
// ELEMENTS HTML
// ==========================================

const startSection = document.getElementById("start");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const reviewSection = document.getElementById("review");

const qcmChoice = document.getElementById("qcmChoice");
const modeChoice = document.getElementById("modeChoice");

const startBtn = document.getElementById("startBtn");
const validateBtn = document.getElementById("validateBtn");
const nextBtn = document.getElementById("nextBtn");
const stopBtn = document.getElementById("stopBtn");

const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");

const counter = document.getElementById("counter");
const scoreLive = document.getElementById("scoreLive");
const progressBar = document.getElementById("progressBar");

const resultTitle = document.getElementById("resultTitle");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");

const reviewBtn = document.getElementById("reviewBtn");
const restartBtn = document.getElementById("restartBtn");
const restartBtnReview = document.getElementById("restartBtnReview");
const reviewContent = document.getElementById("reviewContent");


// ==========================================
// MELANGE ALEATOIRE
// ==========================================

function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// ==========================================
// DEMARRER LE QCM
// ==========================================

startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    currentQCMName = qcmChoice.value;
    currentMode = modeChoice.value;

    if (currentQCMName === "M2QCM1") {
        currentQCM = M2QCM1;
    } else {
        currentQCM = M2QCM2;
    }

    remainingIndices = shuffle(
        currentQCM.map((question, i) => i)
    );

    currentSeries = [];
    index = 0;

    scoreSeries = 0;
    totalScore = 0;
    totalAnswered = 0;

    answersHistory = [];

    startSection.hidden = true;
    resultSection.hidden = true;
    reviewSection.hidden = true;
    quizSection.hidden = false;

    startNewSeries();
}


// ==========================================
// NOUVELLE SERIE
// ==========================================

function startNewSeries() {

    currentSeries = remainingIndices.splice(0, SERIES_SIZE);

    index = 0;
    scoreSeries = 0;

    showQuestion();
}


// ==========================================
// AFFICHER UNE QUESTION
// ==========================================

function showQuestion() {

    selectedAnswer = null;

    const questionIndex = currentSeries[index];
    const question = currentQCM[questionIndex];

    questionText.textContent = question.q;

    answersContainer.innerHTML = "";
    feedback.textContent = "";

    validateBtn.hidden = false;
    nextBtn.hidden = true;

    const shuffledAnswers = shuffle(
        question.a.map((answer, i) => ({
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

            if (validateBtn.hidden) return;

            document.querySelectorAll(".answer-option").forEach(option => {
                option.classList.remove("selected");
            });

            button.classList.add("selected");

            selectedAnswer = answer.letter;
        });

        answersContainer.appendChild(button);
    });

    updateInformation();
}


// ==========================================
// INFORMATIONS ET PROGRESSION
// ==========================================

function updateInformation() {

    counter.textContent =
        `Question ${totalAnswered + 1} / ${currentQCM.length}`;

    scoreLive.textContent =
        `Score : ${totalScore} / ${totalAnswered}`;

    const percentage =
        (totalAnswered / currentQCM.length) * 100;

    progressBar.style.width = `${percentage}%`;
}


// ==========================================
// VALIDER LA REPONSE
// ==========================================

validateBtn.addEventListener("click", validateAnswer);

function validateAnswer() {

    if (selectedAnswer === null) {
        feedback.textContent = "Veuillez sélectionner une réponse.";
        return;
    }

    const questionIndex = currentSeries[index];
    const question = currentQCM[questionIndex];

    const isCorrect = selectedAnswer === question.correct;

    totalAnswered++;

    if (isCorrect) {
        totalScore++;
        scoreSeries++;
    }

    answersHistory.push({
        question: question.q,
        answers: question.a,
        selected: selectedAnswer,
        correct: question.correct,
        isCorrect: isCorrect
    });

    if (currentMode === "training") {

        document.querySelectorAll(".answer-option").forEach(option => {

            const letter = option.dataset.letter;

            if (letter === question.correct) {
                option.classList.add("correct");
            }

            if (
                letter === selectedAnswer &&
                !isCorrect
            ) {
                option.classList.add("incorrect");
            }

            option.disabled = true;
        });

        feedback.textContent = isCorrect
            ? "Bonne réponse !"
            : `Mauvaise réponse. La bonne réponse était : ${question.a[question.correct.charCodeAt(0) - 97]}`;

    } else {

        document.querySelectorAll(".answer-option").forEach(option => {
            option.disabled = true;
        });

        feedback.textContent = "Réponse enregistrée.";
    }

    validateBtn.hidden = true;
    nextBtn.hidden = false;

    updateInformation();
}


// ==========================================
// QUESTION SUIVANTE
// ==========================================

nextBtn.addEventListener("click", nextQuestion);

function nextQuestion() {

    index++;

    if (index < currentSeries.length) {

        showQuestion();

    } else if (remainingIndices.length > 0) {

        showSeriesResult();

    } else {

        showFinalResult();
    }
}


// ==========================================
// FIN D'UNE SERIE
// ==========================================

function showSeriesResult() {

    questionText.textContent = "Série terminée";

    answersContainer.innerHTML = "";

    feedback.textContent =
        `Votre score pour cette série : ${scoreSeries} / ${currentSeries.length}`;

    validateBtn.hidden = true;
    nextBtn.hidden = false;
    nextBtn.textContent = "Commencer la série suivante";

    nextBtn.onclick = () => {
        nextBtn.textContent = "Question suivante";
        nextBtn.onclick = nextQuestion;
        startNewSeries();
    };
}


// ==========================================
// RESULTAT FINAL
// ==========================================

function showFinalResult() {

    quizSection.hidden = true;
    resultSection.hidden = false;

    const percentage = Math.round(
        (totalScore / currentQCM.length) * 100
    );

    resultTitle.textContent = "Résultat du QCM";

    finalScore.textContent =
        `Votre score : ${totalScore} / ${currentQCM.length} (${percentage} %)`;

    if (percentage >= 80) {
        resultMessage.textContent = "Excellent travail !";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Bon travail, continuez vos efforts.";
    } else {
        resultMessage.textContent = "Il est conseillé de revoir les notions du cours.";
    }

    reviewBtn.hidden = false;
}


// ==========================================
// ARRETER LE QCM
// ==========================================

stopBtn.addEventListener("click", stopQuiz);

function stopQuiz() {

    if (totalAnswered === 0) {
        quizSection.hidden = true;
        startSection.hidden = false;
        return;
    }

    showFinalResult();

    resultTitle.textContent = "QCM interrompu";

    const percentage = Math.round(
        (totalScore / totalAnswered) * 100
    );

    finalScore.textContent =
        `Votre score : ${totalScore} / ${totalAnswered} (${percentage} %)`;

    resultMessage.textContent =
        "Voici votre résultat provisoire. Vous pouvez consulter les réponses déjà données.";
}


// ==========================================
// AFFICHER LES CORRECTIONS
// ==========================================

reviewBtn.addEventListener("click", showReview);

function showReview() {

    resultSection.hidden = true;
    reviewSection.hidden = false;

    reviewContent.innerHTML = "";

    answersHistory.forEach((item, i) => {

        const questionBlock = document.createElement("div");
        questionBlock.className = "review-question";

        const title = document.createElement("h3");
        title.textContent = `Question ${i + 1} : ${item.question}`;

        questionBlock.appendChild(title);

        item.answers.forEach((answer, answerIndex) => {

            const letter = String.fromCharCode(97 + answerIndex);

            const answerLine = document.createElement("p");

            answerLine.textContent =
                `${letter.toUpperCase()}. ${answer}`;

            if (letter === item.correct) {
                answerLine.classList.add("correct");
                answerLine.textContent += " — Bonne réponse";
            }

            if (
                letter === item.selected &&
                letter !== item.correct
            ) {
                answerLine.classList.add("incorrect");
                answerLine.textContent += " — Votre réponse";
            }

            questionBlock.appendChild(answerLine);
        });

        reviewContent.appendChild(questionBlock);
    });
}


// ==========================================
// RECOMMENCER
// ==========================================

restartBtn.addEventListener("click", returnToStart);
restartBtnReview.addEventListener("click", returnToStart);

function returnToStart() {

    resultSection.hidden = true;
    reviewSection.hidden = true;
    quizSection.hidden = true;
    startSection.hidden = false;

    nextBtn.textContent = "Question suivante";
    nextBtn.onclick = nextQuestion;
}


// ==========================================
// RACCOURCI CLAVIER : ESPACE
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.code !== "Space") return;

    const activeElement = document.activeElement;

    if (
        activeElement.tagName === "INPUT" ||
        activeElement.tagName === "SELECT" ||
        activeElement.tagName === "TEXTAREA" ||
        activeElement.tagName === "BUTTON"
    ) {
        return;
    }

    if (
        !quizSection.hidden &&
        !nextBtn.hidden
    ) {
        event.preventDefault();
        nextBtn.click();
    }
});
