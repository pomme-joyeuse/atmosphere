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
];
