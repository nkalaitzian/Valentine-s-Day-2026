const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const message = document.getElementById('message');
const container = document.querySelector('.container');
const langSelect = document.getElementById('langSelect');
const emojiHeader = document.querySelector('.emoji-header');
const loveFill = document.getElementById('loveFill');
const a11yToggle = document.getElementById('a11yToggle');
const a11yPanel = document.getElementById('a11yPanel');
const fontDown = document.getElementById('fontDown');
const fontUp = document.getElementById('fontUp');
const fontReset = document.getElementById('fontReset');
const fontPercent = document.getElementById('fontPercent');
const cbToggle = document.getElementById('cbToggle');
const themeToggle = document.getElementById('themeToggle');
const sealBtn = document.getElementById('sealBtn');
const quizCard = document.getElementById('quizCard');
const quizProgress = document.getElementById('quizProgress');
const quizQuestion = document.getElementById('quizQuestion');
const quizAnswers = document.getElementById('quizAnswers');
const buttonRow = document.querySelector('.buttons');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let jumpCount = 0;
let isMorphed = false;
let movedToBody = false;
let fontScale = 1;
let letterOpened = false;
let quizStep = 0;
let secretModeActive = false;
let keyBuffer = '';
let lastTrailTime = 0;
let loveMeterShown = false;
let yesScale = 1;
const emojiPairs = ['🐱 ❤️', '🐶 💖', '🐰 💕', '🦊 💗', '🐻 🌸', '🐼 💘', '🐣 💞'];
const translations = {
    en: {
        title: 'Be My Valentine? 💖',
        header: 'Will you be my Valentine?',
        subtitle: 'Some love stories don\'t allow "no" 🐾',
        subtitles: [
            'Some love stories don\'t allow "no" 🐾',
            'This story only accepts a sweet "yes" 💕',
            'A tiny love plot twist: no "no" today 💘',
            'Cute hearts say "yes" only 💗',
            'Our little tale is a yes-only zone ✨',
            'Warning: excessive cuteness ahead 🧸',
            'Pink flags only, please 🩷',
            'This page giggles at "no" 😄'
        ],
        yes: 'Yes 💕',
        no: 'No 🙈',
        open: 'Open the letter',
        quiz: [
            ['How do you take your coffee?', 'With you', 'With you, but iced', 'I\'m the coffee'],
            ['Who steals the blanket?', 'Me', 'Also me', 'The dog, on my orders'],
            ['What\'s the ideal date?', 'Pizza', 'Pizza, but fancy', 'Watching you choose a film for 2 hours'],
            ['How many kisses is too many?', 'Error: number not found', '7,000', 'None']
        ],
        quizDone: 'Results are in. You have mail 💌',
        yesMessage: 'Yay! 🎉💖 Happy Valentine\'s Day! 🥰',
        fakeYesMessages: [
            'Hey! That was a fake yes 😤💗',
            'Nope, not that easy! 😼',
            'Nice try, but no! 😤',
            'Caught you! Still no 🙈',
            'Oops... that was bait 😅',
            'Hehe, too slow 😌',
            'Plot twist: still no 😏',
            'You got bamboozled 😼',
            'That yes was a lie 😤',
            'Almost... but nope 😛',
            'Haha, fooled you 💗',
            'Try again, cutie 😇',
            'No button has tricks 😼',
            'Sneaky, but not enough 😏',
            'That was a decoy 😅',
            'Denied! 😤💔',
            'You clicked the trap 😼',
            'Not so fast! 😌',
            'You can do better 😘',
            'Still a no, sorry! 🙈'
        ],
        langLabel: 'English'
    },
    el: {
        title: 'Θα γίνεις το Βαλεντίνι μου; 💖',
        header: 'Θα γίνεις το Βαλεντίνι μου;',
        subtitle: 'Μερικές ιστορίες αγάπης δεν επιτρέπουν το "όχι" 🐾',
        subtitles: [
            'Μερικές ιστορίες αγάπης δεν επιτρέπουν το "όχι" 🐾',
            'Κάποιες καρδιές δεν λένε ποτέ "όχι" 💞',
            'Η αγάπη μας έχει μόνο "ναι" ✨',
            'Μερικά παραμύθια γράφονται με ένα "ναι" 🧸',
            'Σε αυτό το στόρι, το "όχι" δεν υπάρχει 🌸',
            'Σημείωση: εδώ ανθίζουν μόνο τα "ναι" 🩷',
            'Γλυκό plot twist: μόνο "ναι" σήμερα 😄',
            'Ένα μικρό παραμύθι χωρίς "όχι" 🪄'
        ],
        yes: 'Ναι 💕',
        no: 'Όχι 🙈',
        open: 'Άνοιξε το γράμμα',
        quiz: [
            ['Πώς πίνεις τον καφέ σου;', 'Μαζί σου', 'Μαζί σου, αλλά παγωμένο', 'Εγώ είμαι ο καφές'],
            ['Ποιος κλέβει την κουβέρτα;', 'Εγώ', 'Πάλι εγώ', 'Ο σκύλος, κατόπιν εντολής μου'],
            ['Ποιο είναι το ιδανικό ραντεβού;', 'Πίτσα', 'Πίτσα, αλλά με καλά ρούχα', 'Να σε βλέπω 2 ώρες να διαλέγεις ταινία'],
            ['Πόσα φιλιά είναι πάρα πολλά;', 'Σφάλμα: ο αριθμός δεν βρέθηκε', '7.000', 'Κανένα']
        ],
        quizDone: 'Βγήκαν τα αποτελέσματα. Έχεις γράμμα 💌',
        yesMessage: 'Ναι! 🎉💖 Καλή Ημέρα του Αγίου Βαλεντίνου! 🥰',
        fakeYesMessages: [
            'Ε, αυτό ήταν ψεύτικο ναι 😤💗',
            'Όχι τόσο εύκολα! 😼',
            'Καλή προσπάθεια, αλλά όχι! 😤',
            'Σε έπιασα! Ακόμα όχι 🙈',
            'Ωχ... ήταν δόλωμα 😅',
            'Χεχε, πολύ αργός/ή 😌',
            'Ανατροπή: ακόμα όχι 😏',
            'Σε μπέρδεψα 😼',
            'Αυτό το ναι ήταν ψέμα 😤',
            'Παραλίγο... αλλά όχι 😛',
            'Χαχα, σε ξεγέλασα 💗',
            'Δοκίμασε ξανά, γλυκούλη 😇',
            'Το κουμπί όχι έχει κόλπα 😼',
            'Ύπουλο, αλλά όχι αρκετό 😏',
            'Ήταν απάτη 😅',
            'Απορρίπτεται! 😤💔',
            'Πάτησες την παγίδα 😼',
            'Όχι τόσο γρήγορα! 😌',
            'Μπορείς καλύτερα 😘',
            'Ακόμα όχι, συγγνώμη! 🙈'
        ],
        langLabel: 'Greek'
    },
    fr: {
        title: 'Veux-tu être mon/ma Valentin(e) ? 💖',
        header: 'Veux-tu être mon/ma Valentin(e) ?',
        subtitle: 'Certaines histoires d\'amour n\'acceptent pas le "non" 🐾',
        subtitles: [
            'Certaines histoires d\'amour n\'acceptent pas le "non" 🐾',
            'Cette histoire préfère un doux "oui" 💕',
            'Un mini conte d\'amour, sans "non" ✨',
            'Ici, les cœurs disent "oui" 💗',
            'Zone spéciale: que des "oui" 🥰',
            'Attention: surcharge de mignonnerie 🧸',
            'Drapeaux roses uniquement 🩷',
            'Ici, "non" est en vacances 😄'
        ],
        yes: 'Oui 💕',
        no: 'Non 🙈',
        open: 'Ouvrir la lettre',
        quiz: [
            ['Tu prends ton café comment ?', 'Avec toi', 'Avec toi, mais glacé', 'Le café, c\'est moi'],
            ['Qui vole la couverture ?', 'Moi', 'Encore moi', 'Le chien, sur mes ordres'],
            ['C\'est quoi, le rendez-vous idéal ?', 'Une pizza', 'Une pizza, mais chic', 'Te regarder choisir un film pendant 2 heures'],
            ['À partir de combien de bisous, c\'est trop ?', 'Erreur : nombre introuvable', '7 000', 'Aucun']
        ],
        quizDone: 'Les résultats sont là. Tu as du courrier 💌',
        yesMessage: 'Oui ! 🎉💖 Joyeuse Saint-Valentin ! 🥰',
        fakeYesMessages: [
            'Hé ! C\'était un faux oui 😤💗',
            'Pas si facile ! 😼',
            'Bien essayé, mais non ! 😤',
            'Je t\'ai eu ! Toujours non 🙈',
            'Oups... c\'était un piège 😅',
            'Héhé, trop lent(e) 😌',
            'Plot twist : toujours non 😏',
            'Je t\'ai embobiné(e) 😼',
            'Ce oui était un mensonge 😤',
            'Presque... mais non 😛',
            'Haha, je t\'ai eu 💗',
            'Réessaie, mignon(ne) 😇',
            'Le bouton non a des tours 😼',
            'Malin, mais pas assez 😏',
            'C\'était un leurre 😅',
            'Refusé ! 😤💔',
            'Tu as cliqué le piège 😼',
            'Pas si vite ! 😌',
            'Tu peux faire mieux 😘',
            'Toujours non, désolé(e) ! 🙈'
        ],
        langLabel: 'French'
    },
    de: {
        title: 'Willst du mein Valentin sein? 💖',
        header: 'Willst du mein Valentin sein?',
        subtitle: 'Manche Liebesgeschichten erlauben kein "Nein" 🐾',
        subtitles: [
            'Manche Liebesgeschichten erlauben kein "Nein" 🐾',
            'Diese Story mag ein zartes "Ja" 💕',
            'Kleine Romantik, ohne "Nein" ✨',
            'Hier sagen Herzen nur "Ja" 💗',
            'Ein süßes Märchen: Ja-only 💘',
            'Achtung: extra cute unterwegs 🧸',
            'Nur rosa Flaggen hier 🩷',
            '"Nein" hat heute frei 😄'
        ],
        yes: 'Ja 💕',
        no: 'Nein 🙈',
        open: 'Den Brief öffnen',
        quiz: [
            ['Wie trinkst du deinen Kaffee?', 'Mit dir', 'Mit dir, aber eiskalt', 'Ich bin der Kaffee'],
            ['Wer klaut die Decke?', 'Ich', 'Auch ich', 'Der Hund, auf meinen Befehl'],
            ['Was ist das perfekte Date?', 'Pizza', 'Pizza, aber schick', 'Dir 2 Stunden beim Filmaussuchen zusehen'],
            ['Wie viele Küsse sind zu viele?', 'Fehler: Zahl nicht gefunden', '7.000', 'Keine']
        ],
        quizDone: 'Das Ergebnis ist da. Du hast Post 💌',
        yesMessage: 'Ja! 🎉💖 Frohen Valentinstag! 🥰',
        fakeYesMessages: [
            'Hey! Das war ein falsches Ja 😤💗',
            'So leicht ist das nicht! 😼',
            'Guter Versuch, aber nein! 😤',
            'Erwischt! Immer noch nein 🙈',
            'Ups... das war ein Köder 😅',
            'Hehe, zu langsam 😌',
            'Plot Twist: immer noch nein 😏',
            'Reingelegt 😼',
            'Das Ja war gelogen 😤',
            'Fast... aber nein 😛',
            'Haha, erwischt 💗',
            'Versuch es nochmal, Süße(r) 😇',
            'Der Nein-Button hat Tricks 😼',
            'Clever, aber nicht genug 😏',
            'Das war ein Lockvogel 😅',
            'Abgelehnt! 😤💔',
            'Falle getappt 😼',
            'Nicht so schnell! 😌',
            'Du kannst es besser 😘',
            'Immer noch nein, sorry! 🙈'
        ],
        langLabel: 'German'
    },
    es: {
        title: 'Quieres ser mi Valentín? 💖',
        header: 'Quieres ser mi Valentín?',
        subtitle: 'Algunas historias de amor no aceptan un "no" 🐾',
        subtitles: [
            'Algunas historias de amor no aceptan un "no" 🐾',
            'Esta historia prefiere un dulce "sí" 💕',
            'Mini cuento romántico, sin "no" ✨',
            'Aquí los corazones dicen "sí" 💗',
            'Zona de síes solamente 🥰',
            'Advertencia: ternura extrema 🧸',
            'Solo banderas rosas 🩷',
            'Aquí el "no" está de vacaciones 😄'
        ],
        yes: 'Sí 💕',
        no: 'No 🙈',
        open: 'Abrir la carta',
        quiz: [
            ['¿Cómo tomas el café?', 'Contigo', 'Contigo, pero con hielo', 'El café soy yo'],
            ['¿Quién roba la manta?', 'Yo', 'También yo', 'El perro, por orden mía'],
            ['¿Cuál es la cita ideal?', 'Pizza', 'Pizza, pero elegante', 'Verte elegir una película durante 2 horas'],
            ['¿Cuántos besos son demasiados?', 'Error: número no encontrado', '7.000', 'Ninguno']
        ],
        quizDone: 'Ya están los resultados. Tienes una carta 💌',
        yesMessage: '¡Sí! 🎉💖 ¡Feliz San Valentín! 🥰',
        fakeYesMessages: [
            '¡Eh! Ese sí era falso 😤💗',
            '¡No tan fácil! 😼',
            'Buen intento, pero no 😤',
            '¡Te atrapé! Aún no 🙈',
            'Ups... era un señuelo 😅',
            'Jeje, muy lento 😌',
            'Giro: aún no 😏',
            'Te engañé 😼',
            'Ese sí era mentira 😤',
            'Casi... pero no 😛',
            'Jaja, te pillé 💗',
            'Intenta otra vez, lindo/a 😇',
            'El botón no tiene trucos 😼',
            'Listo/a, pero no basta 😏',
            'Era un señuelo 😅',
            '¡Denegado! 😤💔',
            'Caíste en la trampa 😼',
            '¡No tan rápido! 😌',
            'Puedes hacerlo mejor 😘',
            'Aún no, lo siento 🙈'
        ],
        langLabel: 'Spanish'
    },
    pt: {
        title: 'Quer ser meu/minha Valentin(a)? 💖',
        header: 'Quer ser meu/minha Valentin(a)?',
        subtitle: 'Algumas histórias de amor não aceitam "não" 🐾',
        subtitles: [
            'Algumas histórias de amor não aceitam "não" 🐾',
            'Esta história prefere um doce "sim" 💕',
            'Mini romance, sem "não" ✨',
            'Aqui os corações dizem "sim" 💗',
            'Zona só de "sim" 🥰',
            'Cuidado: fofura em excesso 🧸',
            'Só bandeirinhas rosas 🩷',
            'Aqui o "não" está de folga 😄'
        ],
        yes: 'Sim 💕',
        no: 'Não 🙈',
        open: 'Abrir a carta',
        quiz: [
            ['Como você toma seu café?', 'Com você', 'Com você, mas gelado', 'O café sou eu'],
            ['Quem rouba o cobertor?', 'Eu', 'Eu também', 'O cachorro, por ordem minha'],
            ['Qual é o encontro ideal?', 'Pizza', 'Pizza, mas chique', 'Ver você escolher um filme por 2 horas'],
            ['Quantos beijos são demais?', 'Erro: número não encontrado', '7.000', 'Nenhum']
        ],
        quizDone: 'Saiu o resultado. Você recebeu uma carta 💌',
        yesMessage: 'Sim! 🎉💖 Feliz Dia dos Namorados! 🥰',
        fakeYesMessages: [
            'Ei! Esse sim era falso 😤💗',
            'Não tão fácil! 😼',
            'Boa tentativa, mas não 😤',
            'Peguei você! Ainda não 🙈',
            'Ops... era uma isca 😅',
            'Hehe, muito devagar 😌',
            'Plot twist: ainda não 😏',
            'Te enganei 😼',
            'Esse sim era mentira 😤',
            'Quase... mas não 😛',
            'Haha, peguei você 💗',
            'Tente de novo, fofo/a 😇',
            'O botão não tem truques 😼',
            'Esperto/a, mas não o bastante 😏',
            'Era um chamariz 😅',
            'Negado! 😤💔',
            'Você caiu na armadilha 😼',
            'Não tão rápido! 😌',
            'Você consegue melhor 😘',
            'Ainda não, desculpa! 🙈'
        ],
        langLabel: 'Portuguese'
    },
    it: {
        title: 'Vuoi essere il/la mio/a Valentino/a? 💖',
        header: 'Vuoi essere il/la mio/a Valentino/a?',
        subtitle: 'Alcune storie d\'amore non accettano un "no" 🐾',
        subtitles: [
            'Alcune storie d\'amore non accettano un "no" 🐾',
            'Questa storia vuole un dolce "sì" 💕',
            'Mini favola romantica, senza "no" ✨',
            'Qui i cuori dicono solo "sì" 💗',
            'Zona di soli sì 🥰',
            'Attenzione: troppa dolcezza 🧸',
            'Solo bandiere rosa 🩷',
            'Qui il "no" è in vacanza 😄'
        ],
        yes: 'Sì 💕',
        no: 'No 🙈',
        open: 'Apri la lettera',
        quiz: [
            ['Come prendi il caffè?', 'Con te', 'Con te, ma freddo', 'Il caffè sono io'],
            ['Chi ruba la coperta?', 'Io', 'Sempre io', 'Il cane, su mio ordine'],
            ['Qual è l\'appuntamento ideale?', 'Pizza', 'Pizza, ma elegante', 'Guardarti scegliere un film per 2 ore'],
            ['Quanti baci sono troppi?', 'Errore: numero non trovato', '7.000', 'Nessuno']
        ],
        quizDone: 'Ecco i risultati. C\'è posta per te 💌',
        yesMessage: 'Sì! 🎉💖 Buon San Valentino! 🥰',
        fakeYesMessages: [
            'Ehi! Quello era un sì finto 😤💗',
            'Non è così facile! 😼',
            'Bel tentativo, ma no 😤',
            'Ti ho preso! Ancora no 🙈',
            'Ops... era un\'esca 😅',
            'Hehe, troppo lento/a 😌',
            'Colpo di scena: ancora no 😏',
            'Ti ho fregato 😼',
            'Quel sì era una bugia 😤',
            'Quasi... ma no 😛',
            'Ahah, ti ho beccato 💗',
            'Riprova, tesoro 😇',
            'Il tasto no ha dei trucchi 😼',
            'Furbo/a, ma non abbastanza 😏',
            'Era un\'esca 😅',
            'Negato! 😤💔',
            'Sei caduto/a nella trappola 😼',
            'Non così in fretta! 😌',
            'Puoi fare di meglio 😘',
            'Ancora no, mi dispiace! 🙈'
        ],
        langLabel: 'Italian'
    },
    bg: {
        title: 'Ще бъдеш ли моят Валентин? 💖',
        header: 'Ще бъдеш ли моят Валентин?',
        subtitle: 'Някои любовни истории не приемат „не“ 🐾',
        subtitles: [
            'Някои любовни истории не приемат „не“ 🐾',
            'Тази история обича едно сладко „да“ 💕',
            'Малка романтика без „не“ ✨',
            'Тук сърцата казват „да“ 💗',
            'Зона само за „да“ 🥰',
            'Внимание: много сладко 🧸',
            'Само розови флагчета 🩷',
            'Тук „не“ е в отпуск 😄'
        ],
        yes: 'Да 💕',
        no: 'Не 🙈',
        open: 'Отвори писмото',
        quiz: [
            ['Как пиеш кафето си?', 'С теб', 'С теб, но с лед', 'Аз съм кафето'],
            ['Кой краде одеялото?', 'Аз', 'Пак аз', 'Кучето, по моя заповед'],
            ['Каква е идеалната среща?', 'Пица', 'Пица, но изискана', 'Да те гледам как избираш филм 2 часа'],
            ['Колко целувки са твърде много?', 'Грешка: числото не е намерено', '7000', 'Нито една']
        ],
        quizDone: 'Резултатите са готови. Имаш писмо 💌',
        yesMessage: 'Да! 🎉💖 Честит Свети Валентин! 🥰',
        fakeYesMessages: [
            'Хей! Това беше фалшиво „да“ 😤💗',
            'Не е толкова лесно! 😼',
            'Добър опит, но не! 😤',
            'Хванах те! Още не 🙈',
            'Упс... беше примамка 😅',
            'Хе-хе, твърде бавно 😌',
            'Изненада: още не 😏',
            'Подхлъзнах те 😼',
            'Това „да“ беше лъжа 😤',
            'Почти... но не 😛',
            'Хаха, хванах те 💗',
            'Опитай пак, сладур 😇',
            'Бутона „не“ има трикове 😼',
            'Хитро, но не достатъчно 😏',
            'Беше примамка 😅',
            'Отказано! 😤💔',
            'Влезе в капана 😼',
            'Не толкова бързо! 😌',
            'Можеш по-добре 😘',
            'Още не, съжалявам! 🙈'
        ],
        langLabel: 'Bulgarian'
    },
    ro: {
        title: 'Vrei să fii Valentinul meu? 💖',
        header: 'Vrei să fii Valentinul meu?',
        subtitle: 'Unele povești de dragoste nu acceptă un „nu” 🐾',
        subtitles: [
            'Unele povești de dragoste nu acceptă un „nu” 🐾',
            'Povestea asta preferă un „da” dulce 💕',
            'Un mic basm romantic, fără „nu” ✨',
            'Aici inimile spun „da” 💗',
            'Zonă doar cu „da” 🥰',
            'Atenție: prea multă drăgălășenie 🧸',
            'Doar stegulețe roz 🩷',
            'Aici „nu” e în vacanță 😄'
        ],
        yes: 'Da 💕',
        no: 'Nu 🙈',
        open: 'Deschide scrisoarea',
        quiz: [
            ['Cum îți bei cafeaua?', 'Cu tine', 'Cu tine, dar cu gheață', 'Eu sunt cafeaua'],
            ['Cine fură pătura?', 'Eu', 'Tot eu', 'Câinele, la ordinul meu'],
            ['Care e întâlnirea ideală?', 'Pizza', 'Pizza, dar elegantă', 'Să te privesc 2 ore cum alegi un film'],
            ['Câte săruturi sunt prea multe?', 'Eroare: număr negăsit', '7.000', 'Niciunul']
        ],
        quizDone: 'Au venit rezultatele. Ai primit o scrisoare 💌',
        yesMessage: 'Da! 🎉💖 La mulți ani de Valentine\'s Day! 🥰',
        fakeYesMessages: [
            'Hei! Asta a fost un da fals 😤💗',
            'Nu chiar așa ușor! 😼',
            'Încercare bună, dar nu! 😤',
            'Te-am prins! Tot nu 🙈',
            'Ups... a fost o momeală 😅',
            'Hehe, prea încet 😌',
            'Răsturnare: tot nu 😏',
            'Te-am păcălit 😼',
            'Da-ul ăla a fost o minciună 😤',
            'Aproape... dar nu 😛',
            'Haha, te-am prins 💗',
            'Încearcă din nou, drăguț/ă 😇',
            'Butonul de nu are trucuri 😼',
            'Șmecher, dar nu destul 😏',
            'A fost o momeală 😅',
            'Respins! 😤💔',
            'Ai căzut în capcană 😼',
            'Nu așa repede! 😌',
            'Poți mai bine 😘',
            'Tot nu, îmi pare rău! 🙈'
        ],
        langLabel: 'Romanian'
    },
    pl: {
        title: 'Zostaniesz moją Walentynką? 💖',
        header: 'Zostaniesz moją Walentynką?',
        subtitle: 'Niektóre historie miłosne nie przyjmują "nie" 🐾',
        subtitles: [
            'Niektóre historie miłosne nie przyjmują "nie" 🐾',
            'Ta historia woli słodkie "tak" 💕',
            'Mała romantyczna bajka bez "nie" ✨',
            'Tu serca mówią "tak" 💗',
            'Strefa tylko na "tak" 🥰',
            'Uwaga: nadmiar słodyczy 🧸',
            'Tylko różowe flagi 🩷',
            'Tutaj „nie” ma wolne 😄'
        ],
        yes: 'Tak 💕',
        no: 'Nie 🙈',
        open: 'Otwórz list',
        quiz: [
            ['Z czym pijesz kawę?', 'Z tobą', 'Z tobą, ale mrożoną', 'To ja jestem kawą'],
            ['Kto kradnie kołdrę?', 'Ja', 'Też ja', 'Pies, na mój rozkaz'],
            ['Jaka jest idealna randka?', 'Pizza', 'Pizza, ale elegancka', 'Patrzeć 2 godziny, jak wybierasz film'],
            ['Ile buziaków to za dużo?', 'Błąd: nie znaleziono liczby', '7000', 'Zero']
        ],
        quizDone: 'Są wyniki. Masz list 💌',
        yesMessage: 'Tak! 🎉💖 Szczęśliwego Walentynkowego Dnia! 🥰',
        fakeYesMessages: [
            'Hej! To było fałszywe tak 😤💗',
            'Nie tak łatwo! 😼',
            'Dobry prób, ale nie 😤',
            'Mam cię! Wciąż nie 🙈',
            'Ups... to była przynęta 😅',
            'Hehe, za wolno 😌',
            'Zwrot akcji: wciąż nie 😏',
            'Nabrałem cię 😼',
            'To tak było kłamstwem 😤',
            'Prawie... ale nie 😛',
            'Haha, mam cię 💗',
            'Spróbuj jeszcze raz, słodziaku 😇',
            'Przycisk nie ma sztuczki 😼',
            'Sprytne, ale niewystarczające 😏',
            'To był wabik 😅',
            'Odrzucone! 😤💔',
            'Wpadłeś/aś w pułapkę 😼',
            'Nie tak szybko! 😌',
            'Możesz lepiej 😘',
            'Wciąż nie, przepraszam! 🙈'
        ],
        langLabel: 'Polish'
    },
    zh: {
        title: '你愿意做我的情人吗？💖',
        header: '你愿意做我的情人吗？',
        subtitle: '有些爱情故事不接受“不要” 🐾',
        subtitles: [
            '有些爱情故事不接受“不要” 🐾',
            '这段故事只收下温柔的“愿意” 💕',
            '甜甜小故事，没有“不要” ✨',
            '这里的心只会说“愿意” 💗',
            '只允许“愿意”的小宇宙 🥰',
            '提示：可爱超标 🧸',
            '这里只收粉色小旗 🩷',
            '“不要”今天休假 😄'
        ],
        yes: '愿意 💕',
        no: '不要 🙈',
        open: '打开信',
        quiz: [
            ['你的咖啡要怎么喝？', '和你一起', '和你一起，加冰', '我就是咖啡'],
            ['谁总是抢被子？', '我', '还是我', '狗狗，奉我之命'],
            ['理想的约会是什么？', '披萨', '高级一点的披萨', '看你花两小时挑电影'],
            ['多少个吻才算太多？', '错误：找不到该数字', '7000个', '一个都不要']
        ],
        quizDone: '结果出来了。你有一封信 💌',
        yesMessage: '愿意！🎉💖 情人节快乐！🥰',
        fakeYesMessages: [
            '嘿！那是假的愿意 😤💗',
            '没这么容易！😼',
            '好尝试，但不行 😤',
            '抓到你了！还是不行 🙈',
            '哎呀…那是诱饵 😅',
            '嘿嘿，太慢了 😌',
            '反转：还是不行 😏',
            '被我骗到啦 😼',
            '那个“愿意”是假的 😤',
            '差点…但不行 😛',
            '哈哈，骗到你了 💗',
            '再试一次呀 😇',
            '不按钮有花招 😼',
            '机灵，但还不够 😏',
            '那是个诱饵 😅',
            '拒绝！😤💔',
            '掉进陷阱了 😼',
            '别这么快！😌',
            '你可以更好 😘',
            '还是不行，抱歉！🙈'
        ],
        langLabel: 'Chinese'
    },
    ko: {
        title: '내 발렌타인이 되어줄래? 💖',
        header: '내 발렌타인이 되어줄래?',
        subtitle: '어떤 사랑 이야기는 “아니오”를 허락하지 않아 🐾',
        subtitles: [
            '어떤 사랑 이야기는 “아니오”를 허락하지 않아 🐾',
            '이 이야기는 달콤한 “응”이 좋아 💕',
            '작은 로맨스, “아니오” 없음 ✨',
            '여기서는 마음이 “응”만 말해 💗',
            '응만 가능한 구역 🥰',
            '주의: 귀여움 과다 🧸',
            '핑크 깃발만 환영 🩷',
            '“아니오”는 오늘 휴가 😄'
        ],
        yes: '응 💕',
        no: '아니 🙈',
        open: '편지 열기',
        quiz: [
            ['커피는 어떻게 마셔?', '너랑 같이', '너랑 같이, 아이스로', '내가 바로 커피야'],
            ['이불을 뺏어 가는 범인은?', '나', '그것도 나', '강아지, 내 명령으로'],
            ['가장 이상적인 데이트는?', '피자', '근사한 피자', '네가 2시간 동안 영화 고르는 거 구경하기'],
            ['뽀뽀는 몇 번부터 너무 많은 걸까?', '오류: 숫자를 찾을 수 없음', '7,000번', '0번']
        ],
        quizDone: '결과가 나왔어. 편지가 도착했어 💌',
        yesMessage: '응! 🎉💖 해피 발렌타인데이! 🥰',
        fakeYesMessages: [
            '에이! 그건 가짜 응이야 😤💗',
            '그렇게 쉽지 않아! 😼',
            '좋은 시도지만 아니야 😤',
            '잡았다! 아직 아니야 🙈',
            '앗… 미끼였지 😅',
            '헤헤, 너무 느려 😌',
            '반전: 아직 아니야 😏',
            '속았지 😼',
            '그 응은 거짓말이야 😤',
            '거의… 하지만 아니야 😛',
            '하하, 속았어 💗',
            '다시 해봐, 귀여워 😇',
            '아니 버튼에 함정이 있어 😼',
            '영리하지만 부족해 😏',
            '미끼였어 😅',
            '거절! 😤💔',
            '덫에 걸렸어 😼',
            '그렇게 빨리는 안 돼! 😌',
            '더 잘할 수 있어 😘',
            '아직 아니야, 미안! 🙈'
        ],
        langLabel: 'Korean'
    },
    ja: {
        title: '私のバレンタインになってくれる？💖',
        header: '私のバレンタインになってくれる？',
        subtitle: 'ある恋物語は「いいえ」を許さない 🐾',
        subtitles: [
            'ある恋物語は「いいえ」を許さない 🐾',
            'この物語は優しい「はい」が好き 💕',
            '小さな恋のお話、いいえなし ✨',
            'ここでは心が「はい」だけ 💗',
            'はい限定のかわいい世界 🥰',
            '注意: かわいさ過剰 🧸',
            'ピンクの旗だけ歓迎 🩷',
            '「いいえ」はお休み中 😄'
        ],
        yes: 'はい 💕',
        no: 'いいえ 🙈',
        open: '手紙を開く',
        quiz: [
            ['コーヒーはどうやって飲む？', 'あなたと一緒に', 'あなたと一緒に、アイスで', '私がコーヒーです'],
            ['毛布を奪う犯人は？', '私', 'それも私', '犬（私の命令で）'],
            ['理想のデートは？', 'ピザ', 'ちょっとおしゃれなピザ', '2時間かけて映画を選ぶあなたを眺める'],
            ['キスは何回から多すぎる？', 'エラー：数が見つかりません', '7,000回', '0回']
        ],
        quizDone: '結果が出ました。お手紙が届いています 💌',
        yesMessage: 'はい！🎉💖 ハッピーバレンタイン！🥰',
        fakeYesMessages: [
            'えへ！それは偽物のはい 😤💗',
            'そんなに簡単じゃない！😼',
            'いい試みだけど、いいえ 😤',
            'つかまえた！まだいいえ 🙈',
            'おっと…それは餌だった 😅',
            'へへ、遅いよ 😌',
            'どんでん返し：まだいいえ 😏',
            'だまされたね 😼',
            'その「はい」は嘘だよ 😤',
            '惜しい…でもいいえ 😛',
            'はは、だまされた 💗',
            'もう一回やってみて 😇',
            'いいえボタンには罠がある 😼',
            '賢いけど足りない 😏',
            'それは囮だった 😅',
            '却下！😤💔',
            '罠にかかったね 😼',
            'そんなに急がないで！😌',
            'もっと頑張れるよ 😘',
            'まだいいえ、ごめんね！🙈'
        ],
        langLabel: 'Japanese'
    }
};

function getCookie(name) {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name, value, maxAgeSeconds) {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}`;
}

let currentLang = getCookie('lang') || 'el';
const isTouchMode = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

function applyFontScale(scale) {
    fontScale = Math.max(0.85, Math.min(1.25, scale));
    document.documentElement.style.fontSize = `${fontScale * 100}%`;
    if (fontPercent) {
        fontPercent.textContent = `${Math.round(fontScale * 100)}%`;
    }
}

function saveA11ySettings() {
    setCookie('fontScale', String(fontScale), 60 * 60 * 24 * 365);
    setCookie('colorblind', document.body.classList.contains('colorblind') ? '1' : '0', 60 * 60 * 24 * 365);
    setCookie('darkMode', document.body.classList.contains('dark-mode') ? '1' : '0', 60 * 60 * 24 * 365);
}

function loadA11ySettings() {
    const savedScale = parseFloat(getCookie('fontScale'));
    if (!Number.isNaN(savedScale)) {
        applyFontScale(savedScale);
    }

    if (getCookie('colorblind') === '1') {
        document.body.classList.add('colorblind');
    }

    if (getCookie('darkMode') === '1') {
        document.body.classList.add('dark-mode');
    }
}

function togglePanel() {
    const isOpen = a11yPanel.classList.toggle('open');
    a11yToggle.setAttribute('aria-expanded', String(isOpen));
    a11yPanel.setAttribute('aria-hidden', String(!isOpen));
}

function updateToggleButtons() {
    const isColorblind = document.body.classList.contains('colorblind');
    const isDarkMode = document.body.classList.contains('dark-mode');

    cbToggle.classList.toggle('active', isColorblind);
    cbToggle.setAttribute('aria-pressed', String(isColorblind));

    themeToggle.classList.toggle('active', isDarkMode);
    themeToggle.setAttribute('aria-pressed', String(isDarkMode));
    themeToggle.textContent = isDarkMode ? 'Light' : 'Dark';
}

function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'en';
    const t = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.title = t.title;
    document.querySelector('h1').textContent = t.header;
    setRandomSubtitle(t);
    yesBtn.textContent = t.yes;
    noBtn.textContent = isMorphed ? t.yes : t.no;
    langSelect.value = currentLang;
    sealBtn.setAttribute('aria-label', t.open);
    if (document.body.classList.contains('quizzing')) renderQuiz();
}

function updateLoveMeter() {
    if (!loveFill) return;
    const progress = Math.min(1, Math.max(0, jumpCount / 10));
    loveFill.style.transform = `scaleX(${progress})`;
    const meter = loveFill.parentElement;
    if (meter) {
        if (progress > 0) {
            loveMeterShown = true;
        }
        meter.classList.toggle('visible', loveMeterShown);
    }

    if (progress >= 1 && secretModeActive) {
        secretModeActive = false;
        document.body.classList.remove('secret-mode');
        message.classList.remove('show');
    }

    document.body.classList.toggle('cupid-cursor', progress >= 1 || secretModeActive);
}

function updateYesButtonScale() {
    yesBtn.style.setProperty('--yes-scale', String(yesScale));
}

function setRandomSubtitle(t) {
    const subtitleEl = document.querySelector('.subtitle');
    if (!subtitleEl) return;
    if (Array.isArray(t.subtitles) && t.subtitles.length > 0) {
        const randomIndex = Math.floor(Math.random() * t.subtitles.length);
        subtitleEl.textContent = t.subtitles[randomIndex];
    } else {
        subtitleEl.textContent = t.subtitle;
    }
}

function rotateEmojiHeader() {
    if (!emojiHeader) return;
    const randomIndex = Math.floor(Math.random() * emojiPairs.length);
    emojiHeader.textContent = emojiPairs[randomIndex];
}

function activateSecretMode(source) {
    secretModeActive = true;
    document.body.classList.add('secret-mode');
    document.body.classList.add('cupid-cursor');
    message.textContent = 'Secret mode unlocked! 💘';
    message.classList.add('show');
    scatterPetals(emojiHeader);
    rotateEmojiHeader();
    setRandomSubtitle(translations[currentLang]);
}

function spawnParticle(shape, x, y, size, color) {
    const el = document.createElement('div');
    el.className = 'particle';
    el.style.cssText = `left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;color:${color}`;
    el.innerHTML = `<svg width="100%" height="100%" aria-hidden="true"><use href="#${shape}"/></svg>`;
    document.body.appendChild(el);
    return el;
}

function popHeart(x, y, size, delay = 0) {
    if (reducedMotion.matches) return;
    const heart = spawnParticle('heart', x, y, size, 'var(--petal-1)');
    heart.animate([
        { opacity: 0.8, transform: 'scale(0.6)' },
        { opacity: 0, transform: `translateY(-26px) rotate(${Math.random() * 40 - 20}deg) scale(1.1)` }
    ], { duration: 900, delay, easing: 'ease-out', fill: 'both' }).onfinish = () => heart.remove();
}

function addCursorHeart(x, y) {
    const now = Date.now();
    if (now - lastTrailTime < 90) return;
    lastTrailTime = now;
    popHeart(x, y, 12);
}

// Slides an element along an arc from where it was to where it already is.
// Only the visual offset is animated, so its real position is always valid.
function glideFrom(el, from, withTrail) {
    el.getAnimations().filter((a) => a.id === 'glide').forEach((a) => a.cancel());
    const to = el.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const distance = Math.hypot(dx, dy);
    if (reducedMotion.matches || distance < 1) return;

    const lift = withTrail ? Math.max(0, Math.min(90, distance * 0.25, from.top, to.top)) : 0;
    const tilt = withTrail ? Math.sign(-dx) * 7 : 0;
    const frames = Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        const x = dx * (1 - t);
        const y = dy * (1 - t) - lift * 4 * t * (1 - t);
        if (withTrail && i % 3 === 0 && i < 12) {
            popHeart(to.left + to.width / 2 + x, to.top + to.height / 2 + y, 18, t * 500);
        }
        return { translate: `${x}px ${y}px`, rotate: `${tilt * Math.sin(Math.PI * t)}deg` };
    });
    el.animate(frames, { id: 'glide', duration: 650, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' });
}

// Puts the No button at a viewport position and glides it (and a re-centred Yes) there
function placeNoButton(pickPosition) {
    const from = noBtn.getBoundingClientRect();
    const yesFrom = yesBtn.getBoundingClientRect();
    const hadFocus = document.activeElement === noBtn;

    if (!movedToBody) {
        document.body.appendChild(noBtn);
        movedToBody = true;
        if (hadFocus) noBtn.focus();
        glideFrom(yesBtn, yesFrom);
    }

    const padding = 20;
    const maxX = Math.max(padding, document.documentElement.clientWidth - noBtn.offsetWidth - padding);
    // Stay below the language and accessibility controls, which would cover it
    const minY = document.getElementById('controls').getBoundingClientRect().bottom + 12;
    const maxY = Math.max(minY, window.innerHeight - noBtn.offsetHeight - padding);
    const { x, y } = pickPosition(padding, minY, maxX, maxY);
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    glideFrom(noBtn, from, true);
}

function moveNoButton() {
    jumpCount++;
    updateLoveMeter();
    yesScale = yesScale * 1.1;

    // After 10 jumps, morph into a fake Yes button
    if (jumpCount >= 10) {
        isMorphed = true;
        noBtn.textContent = translations[currentLang].yes;
        noBtn.classList.add('morphed');
    }

    placeNoButton((minX, minY, maxX, maxY) => ({
        x: minX + Math.random() * (maxX - minX),
        y: minY + Math.random() * (maxY - minY)
    }));
    updateYesButtonScale();
}

// Fake Yes was clicked: turn back into No and retreat to a corner
function resetToNo() {
    isMorphed = false;
    jumpCount = 0;
    updateLoveMeter();
    noBtn.textContent = translations[currentLang].no;
    noBtn.classList.remove('morphed');

    const fakeYesMessages = translations[currentLang].fakeYesMessages;
    message.textContent = fakeYesMessages[Math.floor(Math.random() * fakeYesMessages.length)];
    message.classList.add('show');
    clearTimeout(message._hideTimer);
    message._hideTimer = setTimeout(() => {
        message.classList.remove('show');
    }, 2200);

    placeNoButton((minX, minY, maxX, maxY) => ({
        x: Math.random() < 0.5 ? minX : maxX,
        y: Math.random() < 0.5 ? minY : maxY
    }));
}

function resetUiState() {
    const noFrom = noBtn.getBoundingClientRect();
    const yesFrom = yesBtn.getBoundingClientRect();
    const hadFocus = document.activeElement === noBtn;

    isMorphed = false;
    jumpCount = 0;
    loveMeterShown = false;
    secretModeActive = false;
    document.body.classList.remove('secret-mode');
    updateLoveMeter();
    yesScale = 1;
    updateYesButtonScale();

    clearTimeout(message._hideTimer);
    clearTimeout(message._resetTimer);
    message.classList.remove('show');

    noBtn.classList.remove('morphed');
    noBtn.style.cssText = '';
    buttonRow.appendChild(noBtn);
    movedToBody = false;
    if (hadFocus) noBtn.focus();
    applyLanguage(currentLang);
    glideFrom(noBtn, noFrom, true);
    glideFrom(yesBtn, yesFrom);
}

// Move button when mouse enters (only if not morphed or already on its way)
if (!isTouchMode) {
    noBtn.addEventListener('mouseenter', () => {
        const gliding = noBtn.getAnimations().some((a) => a.id === 'glide');
        if (!isMorphed && !gliding) {
            moveNoButton();
        }
    });
}

// Move button when trying to click
noBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // If morphed, reset to No button instead of triggering Yes
    if (isMorphed) {
        resetToNo();
    } else {
        moveNoButton();
    }
});

// Move button on touch devices
if (isTouchMode) {
    document.addEventListener('touchstart', (e) => {
        if (e.target === yesBtn) return;

        if (isMorphed) {
            if (e.target === noBtn) {
                e.preventDefault();
                resetToNo();
            }
            return;
        }

        if (e.target === noBtn || e.target.closest('.buttons')) {
            e.preventDefault();
            moveNoButton();
        }
    }, { passive: false });
}

// Handle Yes button click
yesBtn.addEventListener('click', () => {
    message.textContent = translations[currentLang].yesMessage;
    message.classList.add('show');

    rotateEmojiHeader();
    setRandomSubtitle(translations[currentLang]);
    updateLoveMeter();

    scatterPetals(yesBtn);

    yesScale = 1;
    updateYesButtonScale();

    clearTimeout(message._hideTimer);
    clearTimeout(message._resetTimer);
    message._resetTimer = setTimeout(() => {
        resetUiState();
    }, 5000);
});

// A burst of petals from an element, which then flutter down
function scatterPetals(origin) {
    if (reducedMotion.matches) return;
    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 48; i++) {
        const size = 14 + Math.random() * 18;
        const color = i % 2 ? 'var(--petal-1)' : 'var(--petal-2)';
        const petal = spawnParticle(i % 6 ? 'petal' : 'heart', x, y, size, color);
        const outX = (Math.random() - 0.5) * window.innerWidth * 0.9;
        const outY = -Math.random() * window.innerHeight * 0.55;
        const sway = Math.random() * 80 - 40;
        const spin = Math.random() * 360 - 180;
        const fall = window.innerHeight - y + 60;
        petal.animate([
            { transform: 'scale(0.2)', opacity: 0, easing: 'cubic-bezier(0.1, 0.7, 0.3, 1)' },
            { transform: `translate(${outX}px, ${outY}px) rotate(${spin}deg)`, opacity: 1, offset: 0.25, easing: 'ease-in-out' },
            { transform: `translate(${outX + sway}px, ${outY + (fall - outY) * 0.45}px) rotate(${spin + 100}deg)`, opacity: 1, offset: 0.6, easing: 'ease-in-out' },
            { transform: `translate(${outX - sway}px, ${fall}px) rotate(${spin + 220}deg)`, opacity: 0.6 }
        ], { duration: 3800 + Math.random() * 1600, delay: Math.random() * 250, fill: 'both' }).onfinish = () => petal.remove();
    }
}

function createDrift() {
    for (let i = 0; i < 20; i++) {
        const isHeart = i % 4 === 0;
        const size = 14 + Math.random() * 18;
        const duration = 16 + Math.random() * 14;
        const el = document.createElement('div');
        el.className = isHeart ? 'drift rising' : 'drift';
        el.style.cssText = `left:${(i + Math.random()) * 5}%;width:${size}px;opacity:${0.3 + Math.random() * 0.4};`
            + `color:var(--petal-${i % 2 + 1});animation-duration:${duration}s;animation-delay:${-Math.random() * duration}s`;
        el.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true" style="animation-delay:${-Math.random() * 8}s"><use href="#${isHeart ? 'heart' : 'petal'}"/></svg>`;
        document.body.prepend(el);
    }
}

async function playOpening() {
    const back = document.querySelector('.env-back');
    const pocket = document.querySelector('.env-pocket');
    const flap = document.querySelector('.env-flap');
    const envelope = [back, pocket, flap];
    const run = (el, frames, duration, easing) =>
        el.animate(frames, { duration, easing, fill: 'forwards' });

    // 1. The seal cracks in two
    sealBtn.style.animation = 'none';
    const halves = [['.seal-left', -1], ['.seal-right', 1]].map(([selector, side]) =>
        run(sealBtn.querySelector(selector), [
            { transform: 'none', opacity: 1 },
            { transform: `translateX(${side * 7}px) rotate(${side * 5}deg)`, opacity: 1, offset: 0.35 },
            { transform: `translate(${side * 46}px, 90px) rotate(${side * 50}deg)`, opacity: 0 }
        ], 800, 'ease-in').finished);
    await new Promise((resolve) => setTimeout(resolve, 380));

    // 2. The flap lifts, showing the letter shrunk to fit inside
    const env = back.getBoundingClientRect();
    const scale = Math.min(env.width * 0.92 / container.offsetWidth, env.height * 0.94 / container.offsetHeight);
    container.style.transform = `scale(${scale})`;
    container.style.visibility = 'visible';
    await run(flap, [
        { transform: 'perspective(1000px) rotateX(0deg)' },
        { transform: 'perspective(1000px) rotateX(180deg)' }
    ], 850, 'cubic-bezier(0.5, 0, 0.3, 1)').finished;
    flap.style.zIndex = 1;
    await Promise.all(halves);

    // 3. Letter and envelope slide apart until the letter is fully clear
    const slide = env.height * 0.52;
    envelope.forEach((el) => run(el, [
        { translate: '0 0' }, { translate: `0 ${slide}px` }
    ], 950, 'cubic-bezier(0.5, 0, 0.3, 1)'));
    await run(container, [
        { translate: '0 0' }, { translate: `0 ${-slide}px` }
    ], 950, 'cubic-bezier(0.5, 0, 0.3, 1)').finished;
    container.style.zIndex = 5;

    // 4. The letter comes forward while the envelope falls away
    envelope.forEach((el) => run(el, [
        { translate: `0 ${slide}px`, opacity: 1 }, { translate: `0 ${slide + 260}px`, opacity: 0 }
    ], 800, 'ease-in'));
    const settle = run(container, [
        { translate: `0 ${-slide}px`, transform: `scale(${scale})` },
        { translate: '0 0', transform: 'scale(1)' }
    ], 1100, 'cubic-bezier(0.3, 0, 0.15, 1)');
    await settle.finished;
    container.style.cssText = '';
    container.getAnimations().forEach((a) => a.cancel());
}

// Single entry point for showing the letter; safe to call more than once
async function openLetter() {
    if (letterOpened) return;
    letterOpened = true;
    const sealHadFocus = document.activeElement === sealBtn;

    if (!reducedMotion.matches) {
        await playOpening();
    }
    document.body.classList.remove('sealed');
    container.inert = false;
    if (sealHadFocus) {
        document.querySelector('h1').focus();
    }
}

// Keep a wandering No button on screen when the window shrinks or rotates
window.addEventListener('resize', () => {
    if (!movedToBody) return;
    placeNoButton((minX, minY, maxX, maxY) => ({
        x: Math.min(Math.max(parseFloat(noBtn.style.left), minX), maxX),
        y: Math.min(Math.max(parseFloat(noBtn.style.top), minY), maxY)
    }));
});

// Shows the current question, or the results line once all are answered
function renderQuiz() {
    const t = translations[currentLang];
    const total = t.quiz.length;
    const [question, ...answers] = t.quiz[quizStep] || [t.quizDone];

    // The tab title would otherwise give the big question away
    document.title = question;
    quizQuestion.textContent = question;
    quizProgress.setAttribute('aria-label', `${Math.min(quizStep + 1, total)}/${total}`);
    quizProgress.innerHTML = t.quiz.map((_, i) =>
        `<svg class="${i < quizStep ? 'filled' : ''}"><use href="#heart"/></svg>`).join('');

    quizAnswers.replaceChildren(...answers.map((answer, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-answer';
        btn.textContent = answer;
        // "No kisses" is not an available answer
        if (quizStep === total - 1 && i === answers.length - 1) {
            btn.classList.add('runaway');
            btn.addEventListener('mouseenter', () => dodge(btn));
            btn.addEventListener('click', () => dodge(btn));
        } else {
            btn.addEventListener('click', () => answerQuiz(btn));
        }
        return btn;
    }));
}

// Offsets the button instead of lifting it out, so the other answers stay put
function dodge(btn) {
    if (btn.getAnimations().some((a) => a.id === 'glide')) return;
    const from = btn.getBoundingClientRect();
    const homeX = from.left - (parseFloat(btn.style.left) || 0);
    const homeY = from.top - (parseFloat(btn.style.top) || 0);
    const padding = 20;
    const minY = document.getElementById('controls').getBoundingClientRect().bottom + 12;
    const maxX = Math.max(padding, document.documentElement.clientWidth - from.width - padding);
    const maxY = Math.max(minY, window.innerHeight - from.height - padding);
    btn.style.left = `${padding + Math.random() * (maxX - padding) - homeX}px`;
    btn.style.top = `${minY + Math.random() * (maxY - minY) - homeY}px`;
    glideFrom(btn, from, true);
}

function moveQuizCard(frames, duration, easing) {
    if (reducedMotion.matches) return;
    return quizCard.animate(frames, { duration, easing, fill: 'both' }).finished;
}

const quizCardLeft = { transform: 'translateX(-90px) rotate(-5deg)', opacity: 0 };
const quizCardRight = { transform: 'translateX(90px) rotate(5deg)', opacity: 0 };
const quizCardHome = { transform: 'none', opacity: 1 };

async function answerQuiz(btn) {
    quizCard.inert = true;
    const rect = btn.getBoundingClientRect();
    [0.25, 0.5, 0.75].forEach((at, i) => popHeart(rect.left + rect.width * at, rect.top, 18, i * 70));
    quizStep++;
    quizProgress.children[quizStep - 1].classList.add('filled');
    await new Promise((resolve) => setTimeout(resolve, 350));

    await moveQuizCard([quizCardHome, quizCardLeft], 320, 'ease-in');
    renderQuiz();
    await moveQuizCard([quizCardRight, quizCardHome], 520, 'cubic-bezier(0.22, 1, 0.36, 1)');
    quizCard.getAnimations().forEach((a) => a.cancel());
    quizCard.inert = false;
    quizQuestion.focus();

    if (quizStep < translations[currentLang].quiz.length) return;
    await new Promise((resolve) => setTimeout(resolve, 2200));
    await moveQuizCard([quizCardHome, quizCardLeft], 320, 'ease-in');
    document.body.classList.remove('quizzing');
    document.title = translations[currentLang].title;
    sealBtn.focus();
    setTimeout(openLetter, 4000);
}

// Its offset was picked for the old window size
window.addEventListener('resize', () => {
    const runaway = quizAnswers.querySelector('.runaway');
    if (runaway) runaway.style.left = runaway.style.top = '';
});

sealBtn.addEventListener('click', openLetter);

applyLanguage(currentLang);
loadA11ySettings();
updateToggleButtons();
rotateEmojiHeader();
createDrift();

document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    keyBuffer = (keyBuffer + e.key).toUpperCase();
    if (keyBuffer.length > 8) {
        keyBuffer = keyBuffer.slice(-8);
    }
    if (keyBuffer.endsWith('LOVE')) {
        keyBuffer = '';
        activateSecretMode('keys');
    }
});

if (emojiHeader) {
    emojiHeader.addEventListener('dblclick', () => activateSecretMode('emoji'));
}

if (isTouchMode) {
    document.addEventListener('touchmove', (e) => {
        if (!e.touches || !e.touches[0]) return;
        addCursorHeart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
} else {
    document.addEventListener('pointermove', (e) => {
        addCursorHeart(e.clientX, e.clientY);
    });
}

langSelect.addEventListener('change', () => {
    const nextLang = langSelect.value;
    applyLanguage(nextLang);
    setCookie('lang', nextLang, 60 * 60 * 24 * 365);
});

a11yToggle.addEventListener('click', () => {
    togglePanel();
});

fontDown.addEventListener('click', () => {
    applyFontScale(fontScale - 0.05);
    saveA11ySettings();
});

fontUp.addEventListener('click', () => {
    applyFontScale(fontScale + 0.05);
    saveA11ySettings();
});

fontReset.addEventListener('click', () => {
    applyFontScale(1);
    saveA11ySettings();
});

cbToggle.addEventListener('click', () => {
    document.body.classList.toggle('colorblind');
    updateToggleButtons();
    saveA11ySettings();
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    updateToggleButtons();
    saveA11ySettings();
});
