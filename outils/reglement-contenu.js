// Texte du règlement, source unique du fichier Word et de la page web.
// Une ligne = un paragraphe. « - » en début de ligne = puce. **texte** = gras.
// Tout ce qui est entre crochets reste à compléter.

const INSTAGRAM = '@cover_besancon';
const EMAIL = 'coverbesancon25@gmail.com';
const ADRESSE = '6 b rue Pasteur, Passages Pasteur, 25000 Besançon';

module.exports = {
  titre: 'Règlement du jeu « La roulette COVER »',
  sousTitre: 'Jeu sans obligation d\'achat, du samedi 5 au samedi 12 décembre 2026',
  avertissement: [
    'À faire relire avant le samedi 5 décembre 2026.',
    'Ce règlement est une base de travail, pas un avis juridique : faites-le relire par un professionnel (avocat, commissaire de justice ou votre expert-comptable) et complétez toutes les mentions entre crochets. Supprimez cet encadré avant impression.',
  ],
  articles: [
    { titre: 'Article 1. Organisateur', lignes: [
      `Le jeu est organisé par **[raison sociale de COVER]**, [forme juridique] au capital de [montant] €, immatriculée au RCS de [ville] sous le numéro [numéro SIREN], dont le siège est situé [adresse du siège], exploitant la boutique COVER, ${ADRESSE} (ci-après « COVER » ou « l'organisateur »).`,
      `Contact : ${EMAIL}, 03 81 58 00 33.`,
    ] },
    { titre: 'Article 2. Dates et lieu', lignes: [
      'Le jeu se déroule du samedi 5 décembre 2026 à 0 h au samedi 12 décembre 2026 à 23 h 59 (heure de Paris). On peut jouer sur le site de COVER, à l\'adresse cover-besancon.vercel.app/jeu-concours, ou sur la tablette mise à disposition dans la boutique COVER des Passages Pasteur à Besançon, aux heures d\'ouverture. La tablette affiche la même page que le site : il s\'agit d\'un seul et même jeu.',
      'Le tirage au sort du grand lot a lieu le dimanche 13 décembre 2026, dans les conditions de l\'article 8.',
    ] },
    { titre: 'Article 3. Conditions de participation', lignes: [
      'Le jeu est sans obligation d\'achat : on peut y jouer avec un ticket de caisse COVER ou, sans rien acheter, avec un code défi obtenu en relevant le défi photo de l\'article 6. Il est ouvert à toute personne physique majeure (18 ans ou plus à la date de participation), à l\'exception des salariés, stagiaires et dirigeants de COVER ainsi que des membres de leur foyer.',
      'Chaque personne participe avec un seul numéro de téléphone, qui lui est propre. Un numéro de téléphone correspond à un seul joueur. COVER peut demander une pièce d\'identité pour vérifier l\'âge et l\'identité d\'un participant, notamment au moment de la remise d\'un lot.',
      'Participer implique d\'accepter le présent règlement sans réserve.',
    ] },
    { titre: 'Article 4. Inscription et déroulement du jeu', lignes: [
      '**Inscription.** Le participant s\'inscrit sur la page du jeu, depuis son téléphone, son ordinateur ou la tablette de la boutique. Il indique obligatoirement son numéro de téléphone (10 chiffres) et, s\'il le souhaite, son prénom, son nom et son e-mail. Il indique aussi obligatoirement un justificatif de participation (voir ci-dessous) et coche la case obligatoire « J\'ai 18 ans ou plus et j\'accepte le règlement du jeu ». Un numéro de joueur (001, 002, etc.) lui est alors attribué et s\'affiche à l\'écran.',
      '**Justificatif de participation.** Chaque tour de roulette demande l\'un des deux justificatifs suivants, utilisable une seule fois :',
      '- le numéro d\'un ticket de caisse de la boutique COVER des Passages Pasteur émis pendant la durée du jeu (tickets numérotés à partir du n° 20939) ; un ticket ne permet qu\'un seul tour, quel que soit le montant de l\'achat ;',
      '- un code défi (CV- suivi de 6 lettres ou chiffres), remis gratuitement par COVER au participant qui a relevé le défi photo (article 6), valable jusqu\'au samedi 12 décembre 2026 inclus.',
      'Un justificatif déjà utilisé, inexistant ou hors de la plage de numéros prévue est refusé. COVER peut annuler un gain obtenu avec un numéro de ticket qui ne correspond pas à un achat réel.',
      '**Roulette.** Un numéro de téléphone permet un premier tour pour toute la durée du jeu, puis un second tour une fois le défi photo validé (article 6), soit 2 tours au maximum, chacun avec son propre justificatif. Pour éviter les abus, le nombre de parties depuis une même connexion internet est limité.',
      '**Tirage du résultat.** À chaque tour, le résultat est tiré au hasard par le serveur du jeu avant l\'animation, selon des probabilités fixées par COVER avant le début du jeu, identiques pour tous les participants, pour tous les tours et pendant toute la durée du jeu. La roue affiche 12 cases (une case « Doudoune offerte », trois cases « -5 % » et huit cases « Dommage ») : ce dessin est décoratif et ne représente pas les chances de gain. La roue s\'arrête sur une case qui porte le résultat tiré. [À vérifier avec votre conseil : les probabilités sont conservées par COVER et communiquées à l\'autorité compétente sur demande.]',
      'La roulette est indépendante du tirage au sort de l\'article 8 : gagner ou perdre à la roulette ne change rien aux chances de gagner le grand lot.',
    ] },
    { titre: 'Article 5. Lots de la roulette', lignes: [
      'Chaque case gagnante donne droit à un bon portant un code unique, qui s\'affiche à l\'écran avec la date limite et est enregistré par COVER avec le numéro de joueur : EB-001, EB-002, etc. pour le bon de 5 %, ED-001, ED-002, etc. pour la doudoune offerte. Le participant conserve ce code (par exemple par une capture d\'écran). Pour en profiter, il se présente à la boutique COVER des Passages Pasteur avec le code et le téléphone dont le numéro a servi à jouer : le vendeur vérifie le code dans le registre du jeu et peut appeler ce numéro pour s\'assurer qu\'il appartient bien au participant. Si le gain a lieu sur la tablette, le vendeur peut aussi remettre un bon papier portant ce code. Si le tour a été joué avec un ticket de caisse, le lot n\'est remis que sur présentation de ce ticket.',
      '**Bon de 5 %** : 5 % de réduction sur les articles d\'un passage en caisse.',
      '**Doudoune offerte** : une doudoune Calvin Klein [modèle(s) concerné(s)], d\'une valeur commerciale de 199,99 € TTC (prix de vente pratiqué en boutique), remise gratuitement au gagnant, sans obligation d\'achat. Une seule doudoune par bon et une seule doudoune gagnée à la roulette par personne, taille selon le stock disponible. [Nombre maximal de doudounes à gagner à la roulette pour tout le jeu : X. Une fois ce nombre atteint, la case doudoune s\'affiche « épuisée » et la roue ne peut plus s\'y arrêter.] La doudoune ne peut être ni échangée, ni reprise, ni convertie en argent.',
      'Pour les deux bons :',
      '- valable 7 jours calendaires, jour de la partie compris (donc au plus tard jusqu\'au vendredi 18 décembre 2026) ; la date limite s\'affiche à l\'écran au moment du gain ;',
      '- utilisable une seule fois, dans la boutique COVER des Passages Pasteur ;',
      '- non cumulable avec une autre réduction, promotion ou un autre bon ;',
      '- ni échangeable contre de l\'argent, ni rendu en monnaie, ni prolongé, ni remplacé s\'il n\'a pas été utilisé à temps ;',
      '- [exclusions éventuelles à préciser pour le bon de 5 %, par exemple cartes cadeaux ou articles déjà remisés].',
    ] },
    { titre: 'Article 6. Défi photo : code défi, tour bonus et inscription au tirage', lignes: [
      'Pendant la durée du jeu, le participant peut relever le défi photo :',
      `- s'abonner au compte Instagram ${INSTAGRAM} ;`,
      '- se prendre en photo dans la boutique COVER en portant un article de la boutique (un article essayé sur place suffit, aucun achat n\'est nécessaire) ;',
      '- publier cette photo en story ou en publication Instagram, ou sur TikTok, avec le mot-dièse #coverbesancon.',
      'Le participant envoie ensuite un message privé au compte Instagram @cover_besancon avec le lien ou une capture de sa publication, ou la montre en boutique sur son téléphone. COVER vérifie l\'abonnement et la publication, puis lui remet un code défi personnel, à usage unique (un seul code par personne). Il n\'est pas demandé de mentionner ou d\'identifier d\'autres personnes. COVER s\'efforce de répondre aux messages dans un délai raisonnable pendant la durée du jeu ; un code demandé trop tard pour être utilisé avant la fin du jeu ne peut pas être prolongé.',
      'Le code défi s\'utilise sur la page du jeu à la place d\'un ticket de caisse. Il donne droit à un tour de roulette et valide le défi : le participant est inscrit au tirage au sort du grand lot (article 8), avec une seule chance par participant, et peut jouer un second tour avec un autre justificatif (soit 2 tours au maximum au total).',
      'Le participant publie sur son propre compte et reste seul responsable de sa publication. Si d\'autres personnes apparaissent sur la photo, il doit avoir leur accord. COVER ne réutilise pas la photo sans l\'accord écrit du participant.',
    ] },
    { titre: 'Article 7. Grand lot', lignes: [
      'Le grand lot est **une doudoune de la marque Calvin Klein, d\'une valeur commerciale de 199,99 € TTC** (prix de vente pratiqué en boutique). [Modèle, coloris et taille à préciser, ou « taille au choix du gagnant selon le stock disponible ».]',
      'Il y a un seul grand lot. Il ne peut être ni échangé, ni repris, ni converti en argent. Si le lot devient indisponible pour une raison indépendante de la volonté de COVER, COVER peut le remplacer par un article de valeur égale ou supérieure.',
    ] },
    { titre: 'Article 8. Tirage au sort', lignes: [
      'Le tirage au sort a lieu le dimanche 13 décembre 2026 à [heure], à [lieu]. Il est réalisé par le logiciel du jeu, qui tire au hasard parmi les participants inscrits au tirage, sur le site comme sur la tablette, par [nom, prénom et qualité de la personne qui réalise le tirage], [en présence de : nom et qualité du ou des témoins, ou du commissaire de justice le cas échéant].',
      'Participent au tirage uniquement les joueurs dont le défi photo (article 6) a été validé pendant la durée du jeu, chacun avec une seule chance. Le premier joueur tiré est le gagnant. Deux autres joueurs sont ensuite tirés pour désigner, dans l\'ordre, le premier et le second suppléant.',
      'Le gagnant est prévenu par téléphone (appel ou SMS) au numéro utilisé pour jouer, à partir du dimanche 13 décembre 2026. Il dispose de 15 jours à compter du tirage pour retirer son lot à la boutique, sur présentation d\'une pièce d\'identité et du téléphone dont le numéro a servi à jouer.',
      'Si le gagnant ne peut pas être joint, ne remplit pas les conditions du règlement ou ne retire pas son lot dans ce délai, il perd son lot, qui revient au premier suppléant, puis, dans les mêmes conditions, au second suppléant. Chaque suppléant dispose à son tour de 15 jours à compter du jour où COVER le prévient. Si aucun ne retire le lot, celui-ci reste la propriété de COVER.',
      'Le nom du gagnant n\'est publié qu\'avec son accord écrit.',
    ] },
    { titre: 'Article 9. Données personnelles', lignes: [
      `Le responsable du traitement est [nom légal de COVER], ${ADRESSE}. Les données saisies pour jouer (téléphone obligatoire ; prénom, nom et e-mail facultatifs) sont enregistrées dans la base de données du site de COVER, hébergée par ses prestataires techniques [à vérifier : Supabase, base située à Francfort, Allemagne ; site hébergé par Vercel], et traitées uniquement par COVER. Elles ne sont ni vendues ni cédées.`,
      '- **Gestion du jeu :** le téléphone sert à attribuer le numéro de joueur, à éviter qu\'une même personne joue plusieurs fois, à vérifier les bons en caisse et à contacter le gagnant et les suppléants du tirage. Ces données sont conservées 3 mois après le tirage, puis effacées.',
      '- **Offres et nouveautés :** uniquement si le participant coche la case dédiée, non cochée par défaut, COVER utilise son e-mail et son téléphone pour lui envoyer ses offres et nouveautés par e-mail et SMS. Ces coordonnées sont conservées 3 ans après le dernier contact du participant avec COVER. Cocher ou non cette case n\'a aucun effet sur la participation au jeu. COVER garde la date, le texte exact de la case cochée et l\'origine du consentement (« roulette COVER décembre 2026, site ») pour pouvoir en apporter la preuve.',
      `Chaque participant peut à tout moment retirer son consentement (lien de désinscription dans chaque e-mail, réponse STOP aux SMS), et demander l'accès à ses données, leur correction, leur suppression ou s'opposer à leur usage, en écrivant à ${EMAIL}. Il peut aussi déposer une réclamation auprès de la CNIL (www.cnil.fr).`,
    ] },
    { titre: 'Article 10. Réseaux sociaux', lignes: [
      'Ce jeu n\'est ni géré ni sponsorisé par Instagram, TikTok ou Meta, et n\'est associé d\'aucune manière à ces plateformes. Les informations fournies par les participants le sont à COVER et non à ces plateformes. Les publications restent soumises aux conditions d\'utilisation d\'Instagram et de TikTok.',
    ] },
    { titre: 'Article 11. Modification, annulation et fraude', lignes: [
      'COVER peut écourter, prolonger, modifier ou annuler le jeu en cas de force majeure ou de circonstance indépendante de sa volonté (fermeture administrative, panne du site ou de la tablette, sinistre, etc.). Toute modification fait l\'objet d\'un avenant affiché en boutique et publié sur la page du jeu, et ne peut réduire les droits déjà acquis par les participants.',
      'En cas de fraude ou de tentative de fraude (fausse identité, utilisation de plusieurs numéros de téléphone ou du numéro d\'une autre personne, publication supprimée juste après la validation du défi photo, etc.), COVER peut exclure le participant, annuler ses bons de réduction et sa participation au tirage au sort, sans préjudice de poursuites.',
      'COVER ne peut être tenue responsable d\'un dysfonctionnement technique du site, de la tablette, du réseau internet ou de l\'appareil du participant indépendant de sa volonté. Un tour n\'est compté que s\'il est enregistré : si le résultat ne s\'affiche pas, le participant peut retenter avec le même numéro, et le vendeur peut retrouver un résultat enregistré à partir du numéro de téléphone.',
    ] },
    { titre: 'Article 12. Consultation du règlement', lignes: [
      `Le règlement peut être consulté gratuitement en boutique, en caisse, pendant toute la durée du jeu, ainsi qu'en ligne sur la page du jeu et via le QR code affiché en boutique. Il est envoyé gratuitement à toute personne qui en fait la demande par e-mail à ${EMAIL} ou par courrier à COVER, ${ADRESSE}, jusqu'au 31 décembre 2026.`,
    ] },
    { titre: 'Article 13. Loi applicable et litiges', lignes: [
      `Le présent règlement est soumis à la loi française. Toute réclamation doit être adressée par écrit à COVER, à ${EMAIL} ou par courrier à l'adresse de la boutique, au plus tard le 31 janvier 2027. COVER et le participant cherchent d'abord une solution amiable. Le participant consommateur peut également recourir gratuitement au médiateur de la consommation [nom et coordonnées du médiateur de COVER]. À défaut d'accord, le litige est porté devant les tribunaux compétents.`,
    ] },
  ],
  fin: [
    'Fait à Besançon, le [date].',
    '[Nom et qualité du signataire], pour [raison sociale de COVER]',
  ],
};
