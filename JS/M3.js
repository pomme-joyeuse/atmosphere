alert("Le fichier M3.js est bien chargé !");

/*bdd réponses*/
const questions = [{"q": "Dans le cadre des crédits de mobilisation de créances :", "a": ["L’escompte permet d’obtenir un paiement différé", "La banque peut refuser les effets de commerce que l’entreprise souhaite escompter", "L’effet de commerce n’a pas à être signé par le client débiteur", "Si le débiteur ne paie pas, la banque n’a aucun moyen de réclamer le remboursement de la somme versée au chef d’entreprise"], "correct": "b"}, {"q": "Un découvert bancaire d'une durée supérieure à 3 mois est assimilé :", "a": ["À une avance de trésorerie", "À un service négocié par l'emprunteur auprès de la banque", "À un crédit renouvelable", "À un crédit à la consommation"], "correct": "d"}, {"q": "Le crédit-bail :", "a": ["Est proche de la méthode d’affacturage", "Est une méthode de financement", "Est comparable à la cession Dailly", "Est assimilé à un prêt"], "correct": "b"}, {"q": "Un vendeur propose à un client un crédit renouvelable de 1 500 €. Quelle est l'obligation du vendeur ?", "a": ["Il n’en a pas", "Le prêteur doit proposer le choix entre un crédit amortissable et renouvelable", "Le prêteur doit obligatoirement mettre en place un crédit amortissable", "Le prêteur doit obligatoirement exiger une garantie réelle"], "correct": "b"}, {"q": "Quel taux interbancaire correspond au prix auquel les banques se prêtent de l’argent à court terme sur le marché monétaire ?", "a": ["Le Libor", "Le Tec 10", "L’Eonia", "L’Euribor"], "correct": "d"}, {"q": "Quelle est la durée minimum d’un prêt à la consommation ?", "a": ["6 mois", "3 mois", "12 mois", "1 mois"], "correct": "b"}, {"q": "Qu'est-ce qu’un taux capé ?", "a": ["Un taux qui évolue tout au long de l’emprunt", "Un taux mixte, fixe les premières années puis variable sur la fin de l’emprunt", "Un taux qui n’évolue pas pendant la durée de l’emprunt", "Un taux révisable qui ne peut pas dépasser un plafond en cas de hausse ou de baisse des taux"], "correct": "d"}, {"q": "Afin d’évaluer la santé financière d’une entreprise, la banque va étudier :", "a": ["Sa déclaration 2044", "Ses bilans et comptes de résultats", "Son immatriculation au registre du commerce et des sociétés", "Son Kbis"], "correct": "b"}, {"q": "Dans le cadre d’un crédit affecté, que faire si le bien est livré complet mais qu'il est atteint d'un vice caché ?", "a": ["Le consommateur doit adresser une lettre recommandée avec accusé de réception à sa banque et faire opposition au prélèvement associé", "Le consommateur doit saisir le tribunal compétent et lui demander la suspension du remboursement du crédit", "Le consommateur peut suspendre lui-même le remboursement du crédit sans autorisation judiciaire", "Le consommateur ne dispose d’aucun moyen pour prouver le vice caché"], "correct": "b"}, {"q": "La banque n’est pas tenue de respecter un préavis d’interruption de facilités de trésorerie lorsque l’entreprise :", "a": ["Est dans le domaine de la gestion de patrimoine", "A un comportement gravement répréhensible", "A amélioré sa situation financière", "Ne se situe pas dans la même ville que la banque"], "correct": "b"}, {"q": "Dans le cadre d’un prêt à taux fixe, le taux d’intérêt :", "a": ["Est fixe seulement si les revenus de l’emprunteur ne sont pas amenés à évoluer", "Est fixe mais les mensualités de l’emprunteur évoluent", "Est fixe pour la totalité de la période choisie", "Est fixe mais le coût total du crédit peut varier"], "correct": "c"}, {"q": "Le TAEG :", "a": ["Peut être supérieur au taux d’usure légal", "Intègre le taux débiteur et certains des frais annexes liés à un crédit", "Sert de base pour le calcul des intérêts", "Sert à déterminer le montant du principal à chaque échéance"], "correct": "b"}, {"q": "Qu'est-ce qu'un crédit gratuit ?", "a": ["Un crédit que l’on rembourse au maximum en 10 mensualités sans frais", "Un crédit où l’on rembourse uniquement les intérêts", "Un crédit où l’on rembourse capital + intérêts", "Un crédit où l’on rembourse uniquement du capital"], "correct": "d"}, {"q": "La mise en place d’un crédit affecté est conditionnée par :", "a": ["La location d’un bien pendant 12 mois minimum avant son achat", "L’achat d’un bien mobilier ou d’un service", "Le financement libre d’un projet sans justificatif d’utilisation", "L’achat d’un bien immobilier"], "correct": "b"}, {"q": "Quel est, à ce jour, le crédit aux professionnels le moins utilisé ?", "a": ["Le crédit à l’équipement", "Le crédit investissement", "Le crédit de trésorerie", "Le crédit immobilier"], "correct": "c"}, {"q": "Qu'est-ce que la cession Dailly ?", "a": ["Un contrat de prêt entre deux entreprises pour financer un projet commun", "Une méthode de calcul pour déterminer le prix de cession de parts sociales", "Un type de garantie immobilière pour les entreprises", "Un mécanisme permettant à une entreprise de céder ses créances à une banque pour obtenir des liquidités"], "correct": "d"}, {"q": "Dans le cadre du crédit-bail :", "a": ["L’entreprise n’est pas tenue de payer un loyer s’il est prévu un achat à la fin du contrat", "La société de crédit-bail ne propose jamais d'option d'achat à la fin du contrat", "À la fin du contrat de location, l’entreprise doit acheter le bien", "Une société de crédit-bail achète un bien pour le compte d’une entreprise et le lui loue"], "correct": "d"}, {"q": "Le coût global d’un crédit se compose :", "a": ["Des intérêts et des frais liés aux assurances", "Des intérêts et de l’ensemble des frais annexes : frais de dossier, frais d’assurances et frais de garanties", "Des intérêts et des frais liés aux assurances et aux garanties", "Des intérêts et des frais liés aux garanties"], "correct": "b"}, {"q": "La durée de remboursement maximale d’un prêt de 2 000 € issu d’un crédit renouvelable est de :", "a": ["5 ans", "3 ans", "6 ans", "4 ans"], "correct": "b"}, {"q": "Le regroupement de crédit est l'opération qui consiste :", "a": ["Au regroupement de plusieurs comptes bancaires en un seul", "Au regroupement de l'ensemble des prêts que l'on détient en un seul", "Au passage d'un prêt immobilier à un prêt à la consommation", "À l'établissement d'un nouveau crédit pour financer un projet personnel"], "correct": "b"}, {"q": "La banque a l’obligation de notifier par écrit toute interruption de crédit de trésorerie avec un préavis de :", "a": ["60 jours", "20 jours", "15 jours", "30 jours"], "correct": "a"}, {"q": "Dans le cadre d’un prêt de trésorerie entre entreprises :", "a": ["L'entreprise prêteuse et l'entreprise emprunteuse doivent avoir un lien économique", "Le prêt n’a pas à être formalisé", "L’entreprise prêteuse peut être une société micro-entreprise", "Aucune condition spécifique n’est applicable à l’entreprise emprunteuse"], "correct": "a"}, {"q": "Quel est le montant minimum d'un prêt à la consommation ?", "a": ["1 500 €", "500 €", "200 €", "2 500 €"], "correct": "c"}, {"q": "Dans un prêt à taux révisable, le taux d’intérêt est susceptible de varier :", "a": ["Seulement à la hausse", "Seulement à la baisse", "Seulement à la baisse si l’emprunteur a choisi cette option", "À la hausse comme à la baisse"], "correct": "d"}, {"q": "Un LOA est également appelé :", "a": ["Avance", "Découvert bancaire", "Crédit non affecté", "Leasing"], "correct": "d"}, {"q": "L’indice de référence le plus utilisé pour déterminer un taux d’intérêt est :", "a": ["Le TIBEUR", "Le PIBOR", "Le TIOP", "L’EURIBOR"], "correct": "d"}, {"q": "L’escompte permet :", "a": ["D'obtenir un prêt à long terme avec des taux d'intérêts fixes", "D'augmenter le montant des ventes en offrant des remises aux clients", "À une entreprise d’obtenir le paiement immédiat d’un effet de commerce", "À une banque d’obtenir le paiement différé d’un effet de commerce"], "correct": "c"}, {"q": "La durée de remboursement maximale d’un prêt de 5 000 € issu d’un crédit renouvelable est de :", "a": ["6 ans", "4 ans", "5 ans", "3 ans"], "correct": "c"}, {"q": "Une facilité de paiement consentie sur 4 mois est assimilée à :", "a": ["Un crédit gratuit", "Un crédit à la consommation", "Un prêt renégocié", "Un prêt affecté"], "correct": "b"}, {"q": "Un découvert autorisé est assimilé à :", "a": ["Un crédit-bail", "Un crédit de trésorerie", "Un affacturage", "Un escompte"], "correct": "b"}, {"q": "Lequel des éléments suivants est pris en compte dans le calcul du TAEG ?", "a": ["Les frais de dossier", "Les frais d’acte notarié", "Le taux d’usure", "Les frais à la charge de l'emprunteur en cas de non-respect de l'une de ses obligations"], "correct": "a"}, {"q": "Dans le cadre du crédit de trésorerie :", "a": ["Le découvert autorisé constitue une facilité de trésorerie", "La banque peut y mettre fin unilatéralement sans en informer le professionnel", "La facilité de caisse fait partie des crédits de mobilisation de créances", "Son non-renouvellement peut être uniquement à l’initiative de la banque"], "correct": "a"}, {"q": "Le prêt viager hypothécaire permet d’obtenir des liquidités d’un logement :", "a": ["Dont on est propriétaire sans le vendre", "En le vendant à l’État", "En le vendant à ses descendants", "En le vendant à une tierce personne"], "correct": "a"}, {"q": "Que signifie le sigle LOA ?", "a": ["Location avec option d’achat", "Liberté avec option d’achat", "Loyer avec option d’achat", "Leasing avec option d’achat"], "correct": "a"}, {"q": "Quel est le montant maximum d'un prêt à la consommation ?", "a": ["35 000 €", "50 000 €", "21 000 €", "75 000 €"], "correct": "d"}, {"q": "Un emprunt avec un taux de 4,5 % capé +1,5 / 1,5 est un emprunt dont le taux d'intérêt ne pourra varier qu'entre :", "a": ["3 % et 5 %", "2 % et 5 %", "3 % et 6 %", "4 % et 5 %"], "correct": "c"}, {"q": "Les mensualités d’un crédit à taux fixe peuvent être modulables :", "a": ["En aucun cas", "À la hausse comme à la baisse selon les modalités mentionnées dans l’offre de prêt", "À la hausse uniquement", "À la baisse uniquement"], "correct": "b"}, {"q": "Le comportement bancaire d’une entreprise :", "a": ["Est considéré comme sain lorsque les découverts sont récurrents", "Est analysé par la banque afin de lui octroyer un crédit ou non", "N’a aucun impact sur l’analyse d’une demande de crédit", "Révèle une mauvaise gestion lorsque les revenus sont supérieurs aux dépenses"], "correct": "b"}, {"q": "Lequel des crédits suivants n’est pas un crédit de mobilisation de créances ?", "a": ["L’escompte", "La cession Dailly", "Le crédit-bail", "L’affacturage"], "correct": "c"}, {"q": "Qu'est-ce qu'un crédit interentreprises ?", "a": ["Un emprunt à taux variable destiné à un particulier", "Une garantie pour les prêts bancaires accordés aux entreprises", "Un prêt de trésorerie accordé par une entreprise à une autre", "Un financement accordé par une banque à une entreprise"], "correct": "c"}, {"q": "Qu'est-ce que l'affacturage ?", "a": ["Une méthode de gestion des stocks pour optimiser les coûts d'exploitation", "Un mécanisme par lequel une entreprise cède ses créances clients à un factor qui se charge ensuite de leur recouvrement", "Un prêt bancaire long terme accordé par un factor à une entreprise pour financer ses projets", "Un système de remise de paiement aux clients pour inciter des ventes"], "correct": "b"}, {"q": "Dans le cadre d'un crédit affecté, à compter de quelle période le client commence-t-il à rembourser ses mensualités ?", "a": ["Deux mois après la souscription du prêt", "Un mois après la souscription du prêt", "À l'achat du bien", "À la livraison du bien"], "correct": "d"}, {"q": "Qui peut bénéficier d’une hypothèque rechargeable ?", "a": ["Des propriétaires", "Des locataires", "Des usufruitiers", "Des nus-propriétaires"], "correct": "a"}, {"q": "Quel est, à ce jour, le crédit aux professionnels le moins utilisé ?", "a": ["Le crédit à l’équipement", "Le crédit de trésorerie", "Le crédit immobilier", "Le crédit investissement"], "correct": "b"}, {"q": "L’indice de référence le plus utilisé pour déterminer un taux d’intérêt est :", "a": ["Le TIOP", "Le PIBOR", "Le TIBEUR", "L’EURIBOR"], "correct": "d"}, {"q": "Il n'existe qu'une seule forme de crédit immobilier :", "a": ["Vrai, le crédit relais n'est pas considéré comme un crédit immobilier", "Faux, il existe plusieurs formes de crédits immobiliers", "Vrai, un crédit immobilier est toujours un prêt amortissable", "Vrai, seuls les prêts réglementés constituent des crédits immobiliers"], "correct": "b"}, {"q": "Quelles sont les principales garanties dans le cadre d'un prêt professionnel ?", "a": ["La garantie bancaire, les facilités de paiement et le crédit de mobilisation de créances", "Le crédit-bail, l'assurance-vie et le plan d'épargne entreprise", "L'hypothèque, le nantissement et le cautionnement", "Le crédit gratuit, le nantissement et la location avec option d'achat"], "correct": "c"}, {"q": "Que signifie TAEG ?", "a": ["Taux annuel d’emprunt général", "Taux annuel effectif général", "Taux annuel effectif global", "Taux annuel d’emprunt global"], "correct": "c"}];

// ==========================================
// CONFIGURATION DU QUESTIONNAIRE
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
// MÉLANGE ALÉATOIRE (FISHER-YATES)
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
// DÉMARRAGE DU QUESTIONNAIRE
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
// DÉMARRAGE D'UNE SÉRIE DE 8 QUESTIONS
// ==========================================

function startSeries() {

    currentSeries = remainingIndices.splice(
        0,
        SERIES_SIZE
    );

    lastSeries = [...currentSeries];

    index = 0;
    scoreSeries = 0;
    selectedAnswer = null;

    document.getElementById("start").style.display = "none";
    document.getElementById("result").style.display = "none";
    document.getElementById("quiz").style.display = "block";

    render();
}

// ==========================================
// AFFICHAGE D'UNE QUESTION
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

        button.innerHTML = `
            <span class="answer-letter">${letter.toUpperCase()}</span>
            <span>${answer}</span>
        `;

        button.addEventListener("click", () => {

            document.querySelectorAll(".answer-option")
                .forEach(btn => btn.classList.remove("selected"));

            button.classList.add("selected");

            selectedAnswer = letter;
        });

        answers.appendChild(button);
    });

    document.getElementById("feedback").textContent = "";

    document.getElementById("validateBtn").style.display = "inline-block";
    document.getElementById("nextBtn").style.display = "none";
}

// ==========================================
// VALIDATION DE LA RÉPONSE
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

    document.getElementById("validateBtn").style.display = "none";
    document.getElementById("nextBtn").style.display = "inline-block";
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
// RÉSULTAT DE LA SÉRIE
// ==========================================

function showResult() {

    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("finalScore").textContent =
        `${scoreSeries} / ${currentSeries.length}`;

    document.getElementById("resultMessage").textContent =
        `Vous avez obtenu ${scoreSeries} bonne(s) réponse(s) sur ${currentSeries.length}.`;

    document.getElementById("restartBtn").style.display =
        remainingIndices.length > 0 ? "inline-block" : "none";

    document.getElementById("stopBtn").style.display = "inline-block";

    document.getElementById("review").style.display = "none";
}

// ==========================================
// AFFICHAGE DU CORRIGÉ
// ==========================================

function buildReview() {

    const review = document.getElementById("review");

    review.innerHTML = "";

    lastSeries.forEach((questionIndex, i) => {

        const item = questions[questionIndex];

        const div = document.createElement("div");
        div.className = "correction-item";

        div.innerHTML = `
            <h3>Question ${i + 1}</h3>
            <p>${item.q}</p>
            <p><strong>Bonne réponse :</strong>
            ${item.correct.toUpperCase()} -
            ${item.a[["a", "b", "c", "d"].indexOf(item.correct)]}</p>
        `;

        review.appendChild(div);
    });
}

function toggleReview() {

    const review = document.getElementById("review");

    if (review.style.display === "none" || review.style.display === "") {
        buildReview();
        review.style.display = "block";
    } else {
        review.style.display = "none";
    }
}

// ==========================================
// ARRÊT DU QUESTIONNAIRE
// ==========================================

function endSession() {

    document.getElementById("result").style.display = "block";
    document.getElementById("quiz").style.display = "none";

    document.getElementById("finalScore").textContent =
        `${totalScore} / ${totalAnswered}`;

    document.getElementById("resultMessage").textContent =
        `Questionnaire terminé : ${totalScore} bonne(s) réponse(s) sur ${totalAnswered}.`;

    document.getElementById("restartBtn").style.display = "none";
    document.getElementById("stopBtn").style.display = "none";
    document.getElementById("reviewBtn").style.display = "none";
    document.getElementById("review").style.display = "none";
}

// ==========================================
// ASSOCIATION DES BOUTONS
// ==========================================

document.getElementById("startBtn").addEventListener("click", begin);

document.getElementById("validateBtn").addEventListener("click", validate);

document.getElementById("nextBtn").addEventListener("click", next);

document.getElementById("restartBtn").addEventListener("click", startSeries);

document.getElementById("stopBtn").addEventListener("click", endSession);

document.getElementById("reviewBtn").addEventListener("click", toggleReview);

// ==========================================
// PASSER À LA QUESTION SUIVANTE AVEC ESPACE
// ==========================================

document.addEventListener("keydown", function(event) {

    // On vérifie que la touche Espace est utilisée
    if (event.code === "Space") {

        // On évite le défilement de la page
        event.preventDefault();

        const nextButton = document.getElementById("nextBtn");

        // On passe à la question suivante uniquement
        // après avoir validé la réponse
        if (
            nextButton &&
            nextButton.style.display !== "none"
        ) {
            next();
        }
    }
});
