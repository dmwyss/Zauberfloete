let trackListData = [
  {
    "id": 101,
    "sFile": "1-01_Zauberfloete_Overture.mp3",
    "iRank": 1,
    "sName": "Ouvertüre",
    "sContext": "Setting the scene for the opera to start.",
    "sVoices": "Instrumentalstück",
    "secs": "7:13"
  },
  {
    "id": 102,
    "sFile": "1-02_Zauberfloete_Act_I.mp3",
    "iRank": 2,
    "sName": "Zu Hilfe! Zu Hilfe!",
    "sContext": "'Help! Help!'. The handsome Tamino is being chased by a giant snake. He passes out, and 3 ladies find him, and argue over who can marry him.",
    "sVoices": "Tamino, Die drei Damen",
    "secs": "7:04"
  },
  {
    "id": 103,
    "sFile": "1-03_Zauberfloete_Act_I.mp3",
    "iRank": 2,
    "sName": "Der Vogelfänger bin ich ja",
    "sContext": "'The bird catcher I am yes'. Papagano says who he is, and how wants to find a wife.",
    "sVoices": "Papageno",
    "secs": "2:34"
  },
  {
    "id": 104,
    "sFile": "1-04_Zauberfloete_Act_I.mp3",
    "iRank": 1,
    "sName": "Dies Bildnis ist bezaubernd schön",
    "sContext": "'This picture is enchantingly beautiful'. The 3 ladies give Tamino a picture of Pamina, and he falls in love with her.",
    "sVoices": "Tamino",
    "secs": "5:21"
  },
  {
    "id": 105,
    "sFile": "1-05_Zauberfloete_Act_I.mp3",
    "iRank": 1,
    "sName": "O zittre nicht, mein lieber Sohn!",
    "sContext": "'Shake not, my dear man'. Queen of the night tells Tamino not to worry, but go save Pamina - her daughter.",
    "sVoices": "Königin der Nacht",
    "secs": "5:26"
  },
  {
    "id": 106,
    "sFile": "1-06_Zauberfloete_Act_I.mp3",
    "iRank": 2,
    "sName": "Hm! hm! hm! hm!",
    "sContext": "Papageno was being annoying and has a lock put on his mouth. He is trying to sing.",
    "sVoices": "Papageno, Tamino, Die drei Damen",
    "secs": "6:28"
  },
  {
    "id": 107,
    "sFile": "1-07_Zauberfloete_Act_I.mp3",
    "iRank": 0,
    "sName": "Du feines Täubchen, nur herein!",
    "sContext": "'You pretty little dove, come here'. Monostatos tries to capture Pamina.",
    "sVoices": "Monostatos, Pamina, Papageno",
    "secs": "3:09"
  },
  {
    "id": 108,
    "sFile": "1-08_Zauberfloete_Act_I.mp3",
    "iRank": 2,
    "sName": "Bei Männern, welche Liebe fühlen",
    "sContext": "'Men who feel love'. They sing as friends about men who feel love.",
    "sVoices": "Pamina, Papageno",
    "secs": "3:18"
  },
  {
    "id": 109,
    "sFile": "1-09_Zauberfloete_Act_I.mp3",
    "iRank": 0,
    "sName": "Zum Ziele führt dich diese Bahn",
    "sContext": "'To your goal this path leads'. Tamino gets help to survive his trials.",
    "sVoices": "Die drei Knaben, Tamino, Priester, Sprecher, Chor",
    "secs": "10:25"
  },
  {
    "id": 110,
    "sFile": "1-10_Zauberfloete_Act_I.mp3",
    "iRank": 2,
    "sName": "Wie stark ist nicht dein Zauberton!",
    "sContext": "'How strong is your magic tone!' Tamino plays the magic flute and tames the animals.",
    "sVoices": "Tamino",
    "secs": "3:19"
  },
  {
    "id": 111,
    "sFile": "1-11_Zauberfloete_Act_I.mp3",
    "iRank": 2,
    "sName": "Schnelle Füße, rascher Mut",
    "sContext": "'Swift feet, quick courage'. Pamina and Papageno try to escape. Papagano plays his pan flute, and hears Tamino.",
    "sVoices": "Pamina, Papageno, Monostatos, Die Sklaven",
    "secs": "2:28"
  },
  {
    "id": 112,
    "sFile": "1-12_Zauberfloete_Act_I.mp3",
    "iRank": 2,
    "sName": "Könnte jeder brave Mann",
    "sContext": "'If every good man could find such bells', Pamina and Papageno celebrate their escape",
    "sVoices": "Pamina, Papageno, Chor",
    "secs": "0:44"
  },
  {
    "id": 113,
    "sFile": "1-13_Zauberfloete_Act_I.mp3",
    "iRank": 0,
    "sName": "Es lebe Sarastro, Sarastro soll leben!",
    "sContext": "'Long live Sarastro'. Singing about how mighty he is.",
    "sVoices": "Chor, Pamina, Sarastro",
    "secs": "5:23"
  },
  {
    "id": 114,
    "sFile": "1-14_Zauberfloete_Act_I.mp3",
    "iRank": 0,
    "sName": "Nun, stolzer Jüngling, nur hierher!",
    "sContext": "'Now, proud youth, right over here!' Monostatos drags a captured Tamino before Sarastro.",
    "sVoices": "Monostatos, Pamina, Tamino, Chor, Sarastro",
    "secs": "3:38"
  },
  {
    "id": 201,
    "sFile": "2-01_Zauberfloete_Act_II.mp3",
    "iRank": 0,
    "sName": "Marsch der Priester",
    "sContext": "March of the priests. We see how mighty they are.",
    "sVoices": "Instrumentalstück",
    "secs": "3:42"
  },
  {
    "id": 202,
    "sFile": "2-02_Zauberfloete_Act_II.mp3",
    "iRank": 0,
    "sName": "O Isis und Osiris",
    "sContext": "We hear about their religion and belief in Isis und Osiris.",
    "sVoices": "Sarastro, Chor der Priester",
    "secs": "4:53"
  },
  {
    "id": 203,
    "sFile": "2-03_Zauberfloete_Act_II.mp3",
    "iRank": 0,
    "sName": "Bewahret euch vor Weibertücken",
    "sContext": "'Beware of the Queen', two priests warn Tamino and Papageno",
    "sVoices": "Zwei Priester",
    "secs": "1:08"
  },
  {
    "id": 204,
    "sFile": "2-04_Zauberfloete_Act_II.mp3",
    "iRank": 0,
    "sName": "Wie? wie? wie? Ihr an diesem Schreckensort?",
    "sContext": "'What? You at this place of terror?' The three Ladies and try to frighten Tamino and Papageno into breaking their vow of silence.",
    "sVoices": "Die drei Damen, Papageno, Tamino, Chor",
    "secs": "4:04"
  },
  {
    "id": 205,
    "sFile": "2-05_Zauberfloete_Act_II.mp3",
    "iRank": 1,
    "sName": "Alles fühlt der Liebe Freuden",
    "sContext": "'Everyone feels the joys of love', Monostatos tries to kiss Pamina.",
    "sVoices": "Monostatos",
    "secs": "1:41"
  },
  {
    "id": 206,
    "sFile": "2-06_Zauberfloete_Act_II.mp3",
    "iRank": 2,
    "sName": "Der Hölle Rache kocht in meinem Herzen",
    "sContext": "'Hell's vengeance boils in my heart'. Queen of the Night orders Pamina to murder Sarastro or 'be my daughter no more'.",
    "sVoices": "Königin der Nacht",
    "secs": "3:45"
  },
  {
    "id": 207,
    "sFile": "2-07_Zauberfloete_Act_II.mp3",
    "iRank": 2,
    "sName": "ln diesen heil'gen Hallen",
    "sContext": "'In these holy halls'. Sarastro says how he is forgiving and kind.",
    "sVoices": "Sarastro",
    "secs": "5:51"
  },
  {
    "id": 208,
    "sFile": "2-08_Zauberfloete_Act_II.mp3",
    "iRank": 0,
    "sName": "Seid uns zum zweitenmal willkommen",
    "sContext": "'We welcome you again'. The boys provide a banquet for Tamino and Papagano.",
    "sVoices": "Die drei Knaben",
    "secs": "2:55"
  },
  {
    "id": 209,
    "sFile": "2-09_Zauberfloete_Act_II.mp3",
    "iRank": 2,
    "sName": "Ach, ich fühl's, es ist verschwunden",
    "sContext": "'Ah, I think it [love] has vanished'. Pamina is heartbroken, because Tamino won't speak to her. She does not know about his trial of silence.",
    "sVoices": "Pamina",
    "secs": "4:30"
  },
  {
    "id": 210,
    "sFile": "2-10_Zauberfloete_Act_II.mp3",
    "iRank": 0,
    "sName": "O Isis und Osiris, welche Wonne!",
    "sContext": "'O Isis and Osiris, what bliss!' Tamino succeeds in the silence trial. Starts the fire trial.",
    "sVoices": "Chor der Priester",
    "secs": "3:39"
  },
  {
    "id": 211,
    "sFile": "2-11_Zauberfloete_Act_II.mp3",
    "iRank": 0,
    "sName": "Soll ich dich, Teurer",
    "sContext": "'Shall I see you no more, beloved?' Pamina, Tamino, and Sarastro sing farewell.",
    "sVoices": "Pamina, Sarastro, Tamino",
    "secs": "4:11"
  },
  {
    "id": 212,
    "sFile": "2-12_Zauberfloete_Act_II.mp3",
    "iRank": 2,
    "sName": "Ein Mädchen oder Weibchen",
    "sContext": "'A girl or a little-wife'. Papageno drinks a cup of wine and wishes for a sweet wife of his own.",
    "sVoices": "Papageno",
    "secs": "4:55"
  },
  {
    "id": 213,
    "sFile": "2-13_Zauberfloete_Act_II.mp3",
    "iRank": 1,
    "sName": "Bald prangt, den Morgen zu verkünden",
    "sContext": "'Soon morning will come'. The Three Boys greet the dawn and find Pamina preparing to take her own life and intervene just in time.",
    "sVoices": "Die drei Knaben, Pamina",
    "secs": "6:26"
  },
  {
    "id": 214,
    "sFile": "2-14_Zauberfloete_Act_II.mp3",
    "iRank": 1,
    "sName": "Der, welcher wandelt diese Straβe voll Beschwerden",
    "sContext": "'He who walks this road full of hardships'. The Armored Men guard the gates, and explain the trials. Pamina and Tamino escape through fire and water with the magic flute.",
    "sVoices": "Zwei Geharnischte Männer, Tamino, Pamina",
    "secs": "5:25"
  },
  {
    "id": 215,
    "sFile": "2-15_Zauberfloete_Act_II.mp3",
    "iRank": 1,
    "sName": "Tamino mein! O welch ein Glück!",
    "sContext": "'My Tamino! Oh, what happiness!' Pamina and Tamino reunite.",
    "sVoices": "Pamina, Tamino, Zwei Geharnischte Männer, Chor",
    "secs": "7:04"
  },
  {
    "id": 216,
    "sFile": "2-16_Zauberfloete_Act_II.mp3",
    "iRank": 1,
    "sName": "Papagena!",
    "sContext": "Papagena! Little wife! Little dove! Heartbroken Papageno loses Papagena. The Three Boys intervene and tell him to play his magic bells to summon her back.",
    "sVoices": "Papageno, Die drei Knaben",
    "secs": "5:30"
  },
  {
    "id": 217,
    "sFile": "2-17_Zauberfloete_Act_II.mp3",
    "iRank": 2,
    "sName": "Pa-pa-gena! Pa-pa-geno!",
    "sContext": "Papageno and Papagena reunite and celebrate finding each other and plan a huge family.",
    "sVoices": "Papageno, Papagena",
    "secs": "2:40"
  },
  {
    "id": 218,
    "sFile": "2-18_Zauberfloete_Act_II.mp3",
    "iRank": 1,
    "sName": "Nur stille, stille, stille!",
    "sContext": "'Quiet quiet'. Monostatos the Queen and her ladies sneak into Sarastro’s temple to attack, but are cast down into eternal night the moment the sun rises.",
    "sVoices": "Monostatos, Königin der Nacht, Die drei Damen",
    "secs": "2:16"
  },
  {
    "id": 219,
    "sFile": "2-19_Zauberfloete_Act_II.mp3",
    "iRank": 2,
    "sName": "Die Strahlen der Sonne vertreiben die Nacht",
    "sContext": "'The rays of the sun drive away the night'. Sarastro proclaims the triumph of light over darkness. Tamino and Pamina are welcomed into the Temple of the Sun.",
    "sVoices": "Sarastro, Chor",
    "secs": "3:20"
  }
]