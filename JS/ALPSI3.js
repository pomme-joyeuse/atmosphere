const questions = [
    {
        id: 1,
        q: "En quoi est-il important de catégoriser les clients ?",
        a: [
            "La personnalisation du service d’investissement est plus simple",
            "Cela permet aux professionnels de déterminer les clients les plus averses au risque",
            "Les règles applicables et le niveau de protection sont différents selon les catégories"
        ],
        correct: "c"
    },
    {
        id: 2,
        q: "En cas de détection de faits susceptibles de relever du blanchiment de capitaux, à quelle autorité le Service Tracfin transmet-il les informations ?",
        a: [
            "La Cour des comptes",
            "Le Médiateur de la République",
            "Le Procureur de la République"
        ],
        correct: "c"
    },
    {
        id: 3,
        q: "Dans le cadre de la connaissance du client :",
        a: [
            "Les sociétés cotées ont l’obligation de déclarer leurs bénéficiaires effectifs",
            "Les groupements d’intérêts économiques ayant leur siège en France sont des entités concernées par la déclaration du bénéficiaire effectif",
            "Le bénéficiaire effectif d’une société représente la personne physique qui détient plus de 10% du capital de la société"
        ],
        correct: "b"
    },
    {
        id: 4,
        q: "Pour pouvoir exercer son activité en toute légalité, l'agent lié :",
        a: [
            "Peut recevoir des fonds de la part des clients de son mandant",
            "Doit s'immatriculer dans le registre unique de l’ORIAS",
            "N’est pas tenu d’informer le client sur l’identité de son mandant"
        ],
        correct: "b"
    },
    {
        id: 5,
        q: "Dans le cadre de la LCB-FT, si le professionnel se trouve dans l'impossibilité d'identifier clairement un client :",
        a: [
            "Il a l’interdiction d’effectuer une déclaration de soupçon",
            "Il a l’interdiction d’exécuter l’opération envisagée",
            "Il a l’obligation de laisser un laps de temps au client afin d’apporter des éclaircissements"
        ],
        correct: "b"
    },
    {
        id: 6,
        q: "Dans le cadre du démarchage bancaire et financier, le démarcheur bancaire :",
        a: [
            "Doit s’informer de la situation financière de son client, son expérience et ses objectifs en matière de placement",
            "Doit garantir un rendement minimal sur les placements proposés",
            "Doit imposer des produits financiers standardisés à tous ses clients"
        ],
        correct: "a"
    },
    {
        id: 7,
        q: "Dans le cadre de la fourniture de services aux clients, le client doit recevoir un récapitulatif personnalisé de l’ensemble des frais facturés :",
        a: [
            "Lorsqu’il le demande",
            "Tous les 6 mois",
            "Une fois par an"
        ],
        correct: "c"
    },
    {
        id: 8,
        q: "Quelles informations doivent être portées à la connaissance de l’acheteur avant la conclusion d’un contrat de vente à distance de produits bancaires et financiers ?",
        a: [
            "Les coordonnées du prestataire, une note d’information sur les produits avec les risques encourus, les modalités de conclusion et d’exécution du contrat, ainsi qu’une mention sur le droit de rétractation",
            "Une explication détaillée des avantages fiscaux des produits proposés",
            "Les coordonnées du prestataire uniquement"
        ],
        correct: "a"
    },
    {
        id: 9,
        q: "Dans le cadre de la publicité et la communication promotionnelle des instruments financiers considérés comme hautement spéculatifs, il est interdit au PSI d’adresser les documents par voie électronique :",
        a: [
            "Aux clients non professionnels",
            "Aux contreparties éligibles",
            "Aux clients professionnels"
        ],
        correct: "a"
    },
{
    id: 10,
    q: "Qui définit les règles d’organisation et de bonne conduite auxquelles sont soumis les professionnels autorisés à fournir des services d’investissement ?",
    a: [
        "L’autorité nationale de surveillance des banques",
        "L’AMF",
        "L’ACPR"
    ],
    correct: "b"
},
{
    id: 11,
    q: "Dans le cadre de la gouvernance produit, qui définit le marché cible ?",
    a: [
        "Le producteur et le distributeur",
        "Le distributeur uniquement",
        "Le producteur uniquement"
    ],
    correct: "a"
},
{
    id: 12,
    q: "Dans le cadre du démarchage bancaire et financier, le silence de la personne démarchée à l’issue du délai de réflexion signifie-t-il consentement ?",
    a: [
        "Le silence ne vaut pas consentement",
        "La personne démarchée est dans l’obligation de donner une réponse au démarcheur suite au délai de réflexion",
        "Oui"
    ],
    correct: "a"
},
{
    id: 13,
    q: "Dans le cadre des informations relatives aux coûts et aux frais des services financiers :",
    a: [
        "Le coût total des frais liés au service doit être présenté en euros et en pourcentage",
        "Le professionnel n’a pas à délivrer au client professionnel les informations relatives aux coûts et aux frais",
        "Lors du conseil en investissement, et après chaque opération, l’intermédiaire a l’obligation d’informer le client des frais liés au service"
    ],
    correct: "a"
},
{
    id: 14,
    q: "Dans le cadre de la LCB-FT et d’une vigilance renforcée, le professionnel doit conserver les documents sur une durée de :",
    a: [
        "5 ans",
        "2 ans",
        "10 ans"
    ],
    correct: "a"
},
{
    id: 15,
    q: "Dans le cadre du démarchage bancaire et financier, les personnes mandatées :",
    a: [
        "N'ont pas de conditions nécessaires à remplir pour exercer l'activité",
        "Doivent avoir conclu un contrat de mandat",
        "Exercent pendant 3 ans"
    ],
    correct: "b"
},
{
    id: 16,
    q: "Parmi les facteurs de risque identifiés dans la LCB-FT, on retrouve :",
    a: [
        "Les personnes politiquement exposées, les sociétés écrans et les clients non-résidents",
        "Les sociétés cotées en bourse",
        "Les clients salariés du secteur public uniquement"
    ],
    correct: "a"
},
{
    id: 17,
    q: "Dans le cadre de leurs pouvoirs d’intervention sur les produits financiers à haut risque, que peuvent faire les autorités comme l’Autorité Européenne des Marchés Financiers ou les autorités nationales ?",
    a: [
        "Fixer librement les prix des produits financiers sur le marché",
        "Interdire ou restreindre temporairement la commercialisation de certains produits auprès des investisseurs de détail",
        "Garantir les pertes subies par les investisseurs particuliers"
    ],
    correct: "b"
},
{
    id: 18,
    q: "La réglementation relative au dispositif LCB-FT impose :",
    a: [
        "De communiquer chaque nouveau client à Tracfin",
        "Une vigilance constante à l’entrée en relation mais également tout au long de la relation d’affaires",
        "Une vigilance uniquement lors de l’entrée en relation"
    ],
    correct: "b"
},
    {
    id: 19,
    q: "Un professionnel peut cumuler à la fois le statut d'agent lié et le statut CIF :",
    a: [
        "Après 5 ans d'exercice",
        "Jamais",
        "Uniquement s'il est mandaté"
    ],
    correct: "b"
},
{
    id: 20,
    q: "Dans le cadre de la LCB-FT, en cas de suspicion sur des opérations effectuées par son client potentiel, le professionnel doit :",
    a: [
        "Signaler auprès du Procureur de la République le nom du client potentiel",
        "Effectuer une fiche d’informations auprès de Tracfin",
        "Transmettre une déclaration de soupçon auprès de Tracfin"
    ],
    correct: "c"
},
{
    id: 21,
    q: "Quelle est la durée de validité d'une carte de démarcheur bancaire et financier ?",
    a: [
        "3 ans renouvelables par tacite reconduction",
        "5 ans",
        "2 ans"
    ],
    correct: "c"
},
{
    id: 22,
    q: "Dans le cadre de la LCB-FT, la vigilance complémentaire est exigée :",
    a: [
        "Lorsque le risque de la LCB/FT présenté par le client paraît élevé",
        "Lorsque le produit ou l’opération envisagée favorise le nominatif",
        "Si le client n’est pas physiquement présent lors de l'entrée en relation d'affaires"
    ],
    correct: "c"
},
{
    id: 23,
    q: "Dans le cadre de la lutte contre le blanchiment, Tracfin a pour mission principale :",
    a: [
        "De sanctionner directement les établissements financiers en cas de manquement",
        "De recevoir et analyser les déclarations de soupçon transmises par les professionnels assujettis",
        "De rendre publiques les opérations suspectes afin d’alerter le marché"
    ],
    correct: "b"
},
{
    id: 24,
    q: "La perception de rémunérations ou de commissions en rapport avec la fourniture de services au client, par un tiers, est désormais interdite si :",
    a: [
        "Le professionnel fournit à son client le service de gestion de portefeuille pour son compte propre",
        "Le professionnel fournit à son client le service de gestion de portefeuille pour compte de tiers",
        "Le professionnel indique à un client que le conseil en investissement ne lui est pas fourni de manière indépendante"
    ],
    correct: "b"
},
{
    id: 25,
    q: "Qu’est-ce qu’une contrepartie éligible ?",
    a: [
        "Un investisseur non professionnel ayant besoin d’un accompagnement renforcé",
        "Un groupe spécifique de clients professionnels constitué par des entreprises d’investissement agréées autorisées à conclure des transactions",
        "Un client particulier bénéficiant du niveau de protection le plus élevé"
    ],
    correct: "b"
},
{
    id: 26,
    q: "Un démarcheur bancaire et financier peut :",
    a: [
        "Proposer à son client uniquement des produits pour lesquels il a été mandaté par un établissement de crédit figurant sur sa carte de démarchage",
        "Recevoir une rémunération en espèces de la part d’un client",
        "Proposer à son client n’importe quel produit distribué par un courtier dont le nom figure sur sa carte de démarchage"
    ],
    correct: "a"
},
    {
    id: 27,
    q: "Quelle catégorie de clients est constituée par des entreprises d’investissement agréées pour conclure des transactions ?",
    a: [
        "Client non professionnel",
        "Contrepartie éligible",
        "Client professionnel"
    ],
    correct: "b"
},
{
    id: 28,
    q: "Dans le cadre de la vente à distance, et durant le délai de rétractation, l'exécution du contrat est :",
    a: [
        "Suspendue",
        "Poursuivie",
        "Annulée"
    ],
    correct: "a"
},
{
    id: 29,
    q: "Dans le cadre de l’intervention de l’agent lié, ce dernier peut :",
    a: [
        "Effectuer des missions au-delà de son mandat",
        "Refuser d’obtenir un mandat d’un PSI pour exercer ses missions",
        "Fournir un service de réception – transmission d’ordres pour le compte de tiers"
    ],
    correct: "c"
},
{
    id: 30,
    q: "Dans le cadre des informations relatives aux coûts et aux frais des services financiers :",
    a: [
        "Lors du conseil en investissement, et après chaque opération, l’intermédiaire a l’obligation d’informer le client des frais liés au service",
        "Le coût total des frais liés au service doit être présenté en euros et en pourcentage",
        "Le professionnel n’a pas à délivrer au client professionnel les informations relatives aux coûts et aux frais"
    ],
    correct: "b"
},
{
    id: 31,
    q: "Dans le cadre de la vente à distance, qu’entend-on par responsabilité délictuelle ?",
    a: [
        "Le non-respect des obligations entrainant des sanctions appelées dommages matériels",
        "Le non-respect des obligations entrainant des sanctions appelées dommages moraux",
        "Le non-respect des obligations entrainant des sanctions appelées dommages et intérêts"
    ],
    correct: "c"
},
{
    id: 32,
    q: "Que signifie le sigle GAFI ?",
    a: [
        "Groupement d’Aide contre le Financement Illégal",
        "Groupe d’Action Financière Internationale",
        "Groupe d’Aide Financière Intergouvernemental"
    ],
    correct: "b"
},
{
    id: 33,
    q: "Quelle définition correspond à une Personne Politiquement Exposée (PPE) ?",
    a: [
        "Toute personne ayant déjà participé à une campagne électorale locale.",
        "Une personne qui exerce ou qui a cessé d’exercer depuis moins d’un an une fonction publique importante en France, à l’étranger ou dans une organisation internationale",
        "Une personne travaillant dans la fonction publique depuis plus de cinq ans."
    ],
    correct: "b"
},
{
    id: 34,
    q: "Dans le cadre d’une déclaration de soupçon, si Tracfin manifeste son droit d’opposition :",
    a: [
        "Le professionnel est seul décisionnaire quant à la réalisation de l’opération",
        "L’opération ne doit pas être réalisée",
        "L’opération doit être réalisée"
    ],
    correct: "b"
},
    {
    id: 35,
    q: "Lorsque l’AMF constate des manquements dans le dispositif LCB-FT, elle transmet ces derniers à :",
    a: [
        "La Commission des sanctions de l’ACPR",
        "La Commission des sanctions de l’AMF",
        "Tracfin"
    ],
    correct: "b"
},
{
    id: 36,
    q: "Avant de démarcher un client, le professionnel doit :",
    a: [
        "Vérifier la solvabilité de son client",
        "S’informer de la situation financière de son client et de ses besoins",
        "Informer son client des informations confidentielles"
    ],
    correct: "b"
},
{
    id: 37,
    q: "Le démarcheur est-il autorisé à proposer des produits, instruments financiers et services, autres que ceux pour lesquels il a reçu mandat ou instructions ?",
    a: [
        "Non",
        "Uniquement si le client le demande",
        "Oui"
    ],
    correct: "a"
},
{
    id: 38,
    q: "Dans le cadre de la catégorisation clients, la catégorie ayant un niveau de protection le moins élevé est :",
    a: [
        "Les contreparties éligibles",
        "Les clients professionnels",
        "Les clients non professionnels"
    ],
    correct: "a"
},
{
    id: 39,
    q: "Dans le cadre de la fourniture de services aux clients, le client doit recevoir un récapitulatif personnalisé de l’ensemble des frais facturés :",
    a: [
        "Lorsqu’il le demande",
        "Une fois par an",
        "Tous les 6 mois"
    ],
    correct: "b"
},
{
    id: 40,
    q: "Quelles sont les principales obligations du PSI à l’égard de l’agent lié agissant pour son compte ?",
    a: [
        "S’assurer de son honorabilité, de ses connaissances professionnelles et surveiller ses activités pour garantir le respect des règles légales et réglementaires",
        "Lui verser une commission fixe annuelle et lui fournir un bureau au sein du siège",
        "L’autoriser à représenter plusieurs PSI afin d’élargir sa clientèle"
    ],
    correct: "a"
},
{
    id: 41,
    q: "Le blanchiment est qualifié d’aggravé lorsqu’il est :",
    a: [
        "Commis en connaissance de cause",
        "Réalisé par plusieurs personnes",
        "Commis en utilisant les facilités que procure l’exercice d’une activité professionnelle"
    ],
    correct: "c"
},
{
    id: 42,
    q: "La mise en place de procédures internes LCB-FT permet notamment :",
    a: [
        "De garantir la traçabilité et de démontrer la conformité de l’entreprise auprès des autorités",
        "D’éviter tout contrôle par l’ACPR",
        "De supprimer l’obligation de vigilance constante"
    ],
    correct: "a"
},
{
    id: 43,
    q: "Le responsable conformité LCB-FT dans une entreprise a pour rôle :",
    a: [
        "De superviser la mise en œuvre des procédures et de centraliser les signalements d’opérations suspectes",
        "De définir seul les seuils réglementaires de vigilance",
        "D’effectuer directement toutes les déclarations auprès du Procureur de la République"
    ],
    correct: "c"
},
{
    id: 44,
    q: "Quel lien existe-t-il entre le questionnaire sur les préférences clients et le devoir de conseil du conseiller financier ?",
    a: [
        "Le devoir de conseil s’applique uniquement aux clients professionnels, pas aux particuliers",
        "Aucun lien, le questionnaire est purement informatif",
        "Le conseiller a l’obligation de prendre en compte les préférences de ses clients pour formuler ses propositions d’investissement"
    ],
    correct: "c"
},
{
    id: 45,
    q: "Le démarcheur peut être sanctionné dans la mesure où :",
    a: [
        "Il ne mentionne pas aux personnes démarchées l’existence d’un droit de rétractation et ses modalités d’exercice",
        "Il permet aux personnes démarchées de bénéficier du délai de rétractation auquel elles ont droit",
        "Il exerce l’activité de démarchage bancaire et financier sans détention d’une carte de démarchage"
    ],
    correct: "a"
},
{
    id: 46,
    q: "Dans le cadre de l’intervention de l’agent lié :",
    a: [
        "Le PSI doit être immatriculé dans le registre unique de l’ORIAS",
        "L’AMF peut délivrer des services d’investissement",
        "Le service de conseil en investissement consiste à délivrer au client une recommandation personnalisée"
    ],
    correct: "c"
},
{
    id: 47,
    q: "Le blanchiment de capitaux nécessite 3 étapes successives :",
    a: [
        "Le placement - l’empilement - l’intégration",
        "L’intégration - l’empilement - le placement",
        "L’empilement - le placement - l’intégration"
    ],
    correct: "a"
},
{
    id: 48,
    q: "Dans le cadre de la LCB-FT, les actes d’investigation de TRACFIN correspondent :",
    a: [
        "Au pouvoir disciplinaire de l’ACPR",
        "Aux accords de l’ACPR et du Tracfin pour caractériser le soupçon du professionnel",
        "À des recherches documentaires destinées à enrichir le soupçon déclaré par le professionnel"
    ],
    correct: "c"
},
    {
    id: 49,
    q: "L’agent lié agit en vertu d’un mandat donné par :",
    a: [
        "Un unique PSI agréé",
        "Différents PSI",
        "L'ACPR"
    ],
    correct: "a"
},
{
    id: 50,
    q: "Dans le cadre des acteurs institutionnels de la LCB-FT :",
    a: [
        "L’ACPR est en charge du volet répressif de la lutte contre le blanchiment de capitaux",
        "Le GAFI vise à développer et promouvoir des politiques nationales et internationales de la LCB-FT",
        "L’OCRGDF est placé au sein du Ministère de la Justice"
    ],
    correct: "b"
},
{
    id: 51,
    q: "Dans le cadre de la gouvernance des produits financiers :",
    a: [
        "Les produits commercialisés doivent être conformes aux exigences de la gestion des conflits d’intérêts",
        "Le marché cible est identifié par le distributeur",
        "Certains produits dits complexes sont exclus de la gouvernance des produits financiers"
    ],
    correct: "a"
},
{
    id: 52,
    q: "Que signifie le sigle « TRACFIN » ?",
    a: [
        "Traitement du Renseignement et Action contre les Circuits Financiers Clandestins",
        "Traitement Rapide et Analytique des Circuits Financiers Illégaux et Nationaux",
        "Traitement du Renseignement et de l’Analyse des Circuits Financiers Clandestins"
    ],
    correct: "a"
},
{
    id: 53,
    q: "Un démarcheur bancaire et financier peut :",
    a: [
        "Contacter un client sur son lieu de travail",
        "Avoir mandat de son client pour signer un contrat à sa place",
        "Proposer tout type de produit"
    ],
    correct: "a"
},
{
    id: 54,
    q: "Quel organisme tient et met à jour le registre national de gel des avoirs en France ?",
    a: [
        "Le ministère de l’Intérieur",
        "La direction générale du Trésor",
        "Le ministère de la Justice"
    ],
    correct: "b"
},
{
    id: 55,
    q: "Les établissements de crédit qui mandatent des IOBSP pour recourir au démarchage bancaire et financier leur délivrent :",
    a: [
        "Une carte de démarchage",
        "Aucun document en particulier",
        "Une attestation"
    ],
    correct: "a"
},
    {
    id: 56,
    q: "Qu’est-ce qui constitue un acte de démarchage bancaire ou financier ?",
    a: [
        "Toute publicité diffusée sur Internet concernant un produit d’épargne",
        "Toute prise de contact non sollicitée, par quelque moyen que ce soit, afin de proposer un produit bancaire ou financier",
        "Toute prise de contact sollicitée avec un client existant pour un nouveau produit"
    ],
    correct: "b"
},
{
    id: 57,
    q: "Dans le cadre de la vente de certains produits financiers ou services d’investissement, le délai de rétractation ne s’applique pas. Dans ce cas, les personnes démarchées disposent d’un :",
    a: [
        "Délai de réflexion de 48h",
        "Délai de réflexion de 14 jours",
        "Délai de rétractation renouvelé de 48h"
    ],
    correct: "a"
},
{
    id: 58,
    q: "Toute personne est considérée comme bénéficiaire effectif dès lors :",
    a: [
        "Qu’elle détient plus de 15% du capital de la société",
        "Qu’elle détient plus de 25% des droits de vote de la société",
        "Qu’elle assure une vigilance constante tout au long de la relation d’affaires"
    ],
    correct: "b"
},
{
    id: 59,
    q: "Les sanctions de l’ACPR en cas de manquement à la LCB-FT peuvent aller jusqu’à :",
    a: [
        "Une simple lettre de rappel adressée à l’établissement",
        "Le retrait d’agrément ou des sanctions disciplinaires décidées par sa Commission des sanctions",
        "La transmission automatique du dossier au GAFI"
    ],
    correct: "b"
},
{
    id: 60,
    q: "Quelle caractéristique définit un client professionnel ?",
    a: [
        "Il ne possède aucune expérience ni compétence en matière d’investissement",
        "Il possède l’expérience, les connaissances et les compétences nécessaires pour prendre ses propres décisions d’investissement et évaluer correctement les risques encourus",
        "Il bénéficie du niveau de protection le plus élevé parmi les trois catégories de clients"
    ],
    correct: "b"
},
{
    id: 61,
    q: "Un agent lié qui exerce en vertu d’un mandat donné par un PSI :",
    a: [
        "N’a pas l’obligation d’être immatriculé à l’ORIAS",
        "Exerce son activité sous l’entière responsabilité de ce dernier",
        "Est autorisé à recevoir des fonds de la part de ses clients"
    ],
    correct: "b"
},
    {
    id: 62,
    q: "Le service de conseil en investissement peut-il être fourni par des professionnels qui ne sont pas agréés en tant que PSI ?",
    a: [
        "Uniquement si les activités exercées par ces personnes sont réglementées au niveau national",
        "Uniquement si les activités exercées par ces personnes sont réglementées au niveau international",
        "Uniquement si les activités exercées par ces personnes sont réglementées au niveau régional"
    ],
    correct: "a"
},
{
    id: 63,
    q: "Quel est le rôle de l’AMF dans le cadre du suivi des prestataires de services d’investissement ?",
    a: [
        "Fixer les taux directeurs appliqués aux établissements de crédit",
        "Définir les règles d’organisation et de bonne conduite et mener des contrôles encadrés par une charte",
        "Établir les règles prudentielles applicables aux établissements de crédit"
    ],
    correct: "b"
},
{
    id: 64,
    q: "Dans le cadre de la lutte contre le blanchiment, les 40 recommandations du GAFI ont pour objectif :",
    a: [
        "De définir un seuil unique de vigilance applicable à l’ensemble des pays membres",
        "D’harmoniser les sanctions financières appliquées en cas de manquement",
        "De guider les États dans la mise en place de dispositifs efficaces contre le blanchiment et le financement du terrorisme"
    ],
    correct: "c"
},
{
    id: 65,
    q: "Parmi les propositions suivantes, qui est considéré comme un proche d’une Personne Politiquement Exposée (PPE) et soumis à la même vigilance ?",
    a: [
        "Les membres de sa famille (conjoint, parents, enfants et conjoints des enfants), les personnes morales dont elle est bénéficiaire effectif, ou les personnes ayant des liens d’affaires étroits avec elle.",
        "Toute personne travaillant dans la même institution que la PPE.",
        "Les voisins ou connaissances personnelles de la PPE."
    ],
    correct: "a"
},
{
    id: 66,
    q: "Dans le cadre de la réglementation de la LCB-FT :",
    a: [
        "Les assureurs ne sont pas soumis à la LCB-FT",
        "Les personnes politiquement exposées sont concernées par les mesures de vigilances complémentaires",
        "Tracfin et la DGCCRF ont supprimé les lignes directrices relatives à la LCB/FT"
    ],
    correct: "b"
},
{
    id: 67,
    q: "Dans le cadre d’une vente à distance, le délai de rétractation dont dispose un acheteur est de :",
    a: [
        "11 jours",
        "8 jours",
        "14 jours"
    ],
    correct: "c"
},
{
    id: 68,
    q: "La gouvernance produit s’applique :",
    a: [
        "Uniquement aux produits complexes mais à tous types de clients",
        "Uniquement aux clients non professionnels mais à tous types de produits",
        "À tous types de clients et à tous types de produits"
    ],
    correct: "c"
},
];
// ==========================================
// CONFIGURATION
// ==========================================

const SERIES_SIZE = 9;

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
