export interface Dua {
  id: number;
  name?: string;
  category: string;
  arabic: string;
  transliteration?: string;
  translation: string;
  source: string;
}

export const CATEGORIES = [
  "All",
  "Morning",
  "Evening",
  "After Salah",
  "Eating",
  "Sleep",
  "Home",
  "Protection",
  "General",
];

export const duas: Dua[] = [
  {
    id: 1,
    category: "Morning",
    arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
    transliteration:
      "Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namutu wa ilayka'n-nushur",
    translation:
      "O Allah, by You we enter the morning, by You we enter the evening, by You we live, by You we die, and to You is the resurrection.",
    source: "Abu Dawud 5068",
  },
  {
    id: 2,
    category: "Morning",
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillahi'l-ladhi la yadurru ma'a ismihi shay'un fi'l-ardi wa la fi's-sama'i wa huwa's-Sami'u'l-'Alim",
    translation:
      "In the name of Allah, with Whose name nothing is harmed on earth or in heaven, and He is the All-Hearing, All-Knowing.",
    source: "Abu Dawud 5088, Tirmidhi 3388",
  },
  {
    id: 3,
    category: "Morning",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    transliteration:
      "Asbahna wa asbahal-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah",
    translation:
      "We have entered morning and the kingdom belongs to Allah; praise be to Allah, there is no god but Allah alone with no partner.",
    source: "Sahih Muslim 2723",
  },
  {
    id: 4,
    category: "Evening",
    arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ",
    transliteration:
      "Allahumma bika amsayna wa bika asbahna wa bika nahya wa bika namutu wa ilayka'l-masir",
    translation:
      "O Allah, by You we enter the evening, by You we enter the morning, by You we live, by You we die, and to You is the return.",
    source: "Abu Dawud 5068",
  },
  {
    id: 5,
    category: "Evening",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "A'udhu bikalimatillahi't-tammati min sharri ma khalaq",
    translation:
      "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    source: "Sahih Muslim 2708",
  },
  {
    id: 6,
    category: "After Salah",
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ",
    transliteration:
      "Allahu la ilaha illa huwa'l-Hayyu'l-Qayyum, la ta'khudhuhu sinatun wa la nawm, lahu ma fis-samawati wa ma fil-ard...",
    translation:
      "Allah — there is no god except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. (Ayat al-Kursi)",
    source: "Quran 2:255",
  },
  {
    id: 7,
    category: "After Salah",
    arabic: "سُبْحَانَ اللَّهِ ٣٣ وَالْحَمْدُ لِلَّهِ ٣٣ وَاللَّهُ أَكْبَرُ ٣٤",
    transliteration: "SubhanAllah (33), Alhamdulillah (33), Allahu Akbar (34)",
    translation:
      "Glory be to Allah (33 times), Praise be to Allah (33 times), Allah is the Greatest (34 times).",
    source: "Sahih Muslim 597",
  },
  {
    id: 8,
    category: "Eating",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillah",
    translation: "In the name of Allah.",
    source: "Abu Dawud 3767",
  },
  {
    id: 9,
    category: "Eating",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَأَطْعِمْنَا خَيْرًا مِنْهُ",
    transliteration: "Allahumma barik lana fihi wa at'imna khayran minhu",
    translation: "O Allah, bless it for us and feed us better than it.",
    source: "Abu Dawud 3730",
  },
  {
    id: 10,
    category: "Eating",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Alhamdulillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah",
    translation:
      "Praise be to Allah Who has fed me this and provided it for me without any might or power on my part.",
    source: "Abu Dawud 4023, Tirmidhi 3458",
  },
  {
    id: 11,
    category: "Sleep",
    arabic: "بِسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya",
    translation: "In Your name, O Allah, I die and I live.",
    source: "Sahih Bukhari 6312",
  },
  {
    id: 12,
    category: "Sleep",
    arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
    transliteration: "Allahumma qini 'adhabaka yawma tab'athu 'ibadak",
    translation:
      "O Allah, protect me from Your punishment on the Day You resurrect Your servants.",
    source: "Abu Dawud 5045",
  },
  {
    id: 13,
    category: "Sleep",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ لَا إِلَٰهَ إِلَّا أَنْتَ أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
    transliteration:
      "Subhanakal-lahumma wa bihamdika la ilaha illa anta astaghfiruka wa atubu ilayk",
    translation:
      "Glory be to You, O Allah, and praise. There is no god but You. I seek Your forgiveness and turn to You in repentance.",
    source: "Sahih Bukhari 834",
  },
  {
    id: 14,
    category: "Home",
    arabic: "بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
    transliteration:
      "Bismillahi walajna wa bismillahi kharajna wa 'ala Allahi rabbina tawakkalna",
    translation:
      "In the name of Allah we enter, in the name of Allah we leave, and upon Allah our Lord we rely.",
    source: "Abu Dawud 5096",
  },
  {
    id: 15,
    category: "Home",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا",
    transliteration:
      "Allahumma inni as'aluka khayral-mawliji wa khayral-makhraji, bismillahi walajna, wa bismillahi kharajna",
    translation:
      "O Allah, I ask You for the best entrance and the best exit. In the name of Allah we enter and in the name of Allah we leave.",
    source: "Abu Dawud 5096",
  },
  {
    id: 16,
    category: "Protection",
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    transliteration:
      "Hasbiyallahu la ilaha illa huwa 'alayhi tawakkaltu wa huwa rabbul-'arshil-'azim",
    translation:
      "Sufficient for me is Allah; there is no god but He. In Him I put my trust, and He is the Lord of the Mighty Throne.",
    source: "Abu Dawud 5081 (Quran 9:129)",
  },
  {
    id: 17,
    category: "Protection",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    transliteration: "A'udhu billahi mina'sh-shaytani'r-rajim",
    translation: "I seek refuge in Allah from the accursed devil.",
    source: "Quran 16:98",
  },
  {
    id: 18,
    category: "General",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar",
    translation:
      "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    source: "Quran 2:201",
  },
  {
    id: 19,
    category: "General",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
    transliteration:
      "Allahumma inni as'aluka'l-'afiyata fid-dunya wa'l-akhirah",
    translation:
      "O Allah, I ask You for well-being in this world and the Hereafter.",
    source: "Tirmidhi 3514",
  },
  {
    id: 20,
    category: "General",
    arabic: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَعَافِنِي وَارْزُقْنِي",
    transliteration: "Allahumma'ghfir li warhamni wahdini wa 'afini warzuqni",
    translation:
      "O Allah, forgive me, have mercy on me, guide me, grant me well-being, and provide for me.",
    source: "Sahih Muslim 2697",
  },
  {
    id: 21,
    category: "General",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    transliteration: "Rabbi'shrah li sadri wa yassir li amri",
    translation:
      "My Lord, expand for me my breast [with assurance] and ease for me my task.",
    source: "Quran 20:25-26",
  },
  {
    id: 22,
    category: "General",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    transliteration: "La ilaha illa anta subhanaka inni kuntu mina'z-zalimin",
    translation:
      "There is no god but You; glory be to You. Indeed, I have been of the wrongdoers (Dua of Prophet Yunus).",
    source: "Quran 21:87",
  },
  // --- Newly added authentic Sunni duas ---
  {
    id: 23,
    name: "Dua on Waking Up",
    category: "Morning",
    arabic: "اَلْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration:
      "Alhamdu lillahil-lathi ahyana ba'da ma amatana wa ilayhin-nushur",
    translation:
      "All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.",
    source: "Sahih al-Bukhari",
  },
  {
    id: 24,
    name: "Morning Remembrance",
    category: "Morning",
    arabic: "اَللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
    transliteration:
      "Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu, wa ilaykan-nushur",
    translation:
      "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the final return.",
    source: "Sunan at-Tirmidhi",
  },
  {
    id: 25,
    name: "Evening Remembrance",
    category: "Evening",
    arabic: "اَللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ",
    transliteration:
      "Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu, wa ilaykal-masir",
    translation:
      "O Allah, by You we enter the evening and by You we enter the morning, by You we live and by You we die, and to You is the return.",
    source: "Sunan at-Tirmidhi",
  },
  {
    id: 26,
    name: "After Salam",
    category: "After Salah",
    arabic: "اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ تَبَارَكْتَ ذَا الْجَلاَلِ وَالإِكْرَامِ",
    transliteration:
      "Allahumma antas-salam, wa minkas-salam, tabarakta ya dhal-jalali wal-ikram",
    translation:
      "O Allah, You are Peace and from You comes peace. Blessed are You, O Owner of majesty and honor.",
    source: "Sahih Muslim",
  },
  {
    id: 27,
    name: "Before Eating",
    category: "Eating",
    arabic: "بِسْمِ اللهِ",
    transliteration: "Bismillah",
    translation: "In the name of Allah.",
    source: "Sahih al-Bukhari, Sahih Muslim",
  },
  {
    id: 28,
    name: "If Forgot Bismillah",
    category: "Eating",
    arabic: "بِسْمِ اللهِ فِي أَوَّلِهِ وَآخِرِهِ",
    transliteration: "Bismillahi fi awwalihi wa akhirihi",
    translation: "In the name of Allah at its beginning and at its end.",
    source: "Sunan Abi Dawud",
  },
  {
    id: 29,
    name: "After Eating",
    category: "Eating",
    arabic: "اَلْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    transliteration:
      "Alhamdu lillahil-lathi at'amana wa saqana wa ja'alana muslimin",
    translation:
      "All praise is for Allah who fed us, gave us drink, and made us Muslims.",
    source: "Sunan Abi Dawud",
  },
  {
    id: 30,
    name: "Before Sleeping",
    category: "Sleep",
    arabic: "اَللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا",
    transliteration: "Allahumma bismika amutu wa ahya",
    translation: "O Allah, with Your name I die and I live.",
    source: "Sahih al-Bukhari",
  },
  {
    id: 31,
    name: "Entering Home",
    category: "Home",
    arabic:
      "اَللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ وَخَيْرَ الْمَخْرَجِ بِسْمِ اللهِ وَلَجْنَا وَبِسْمِ اللهِ خَرَجْنَا وَعَلَى اللهِ رَبِّنَا تَوَكَّلْنَا",
    transliteration:
      "Allahumma inni as'aluka khayral-mawlaji wa khayral-makhraji, bismillahi walajna wa bismillahi kharajna wa alallahi rabbina tawakkalna",
    translation:
      "O Allah, I ask You for goodness in my entry and my departure. In the name of Allah we enter, in the name of Allah we leave, and upon Allah our Lord we rely.",
    source: "Sunan Abi Dawud",
  },
  {
    id: 32,
    name: "Leaving Home",
    category: "Home",
    arabic: "بِسْمِ اللهِ تَوَكَّلْتُ عَلَى اللهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ",
    transliteration:
      "Bismillahi, tawakkaltu alallah, la hawla wa la quwwata illa billah",
    translation:
      "In the name of Allah, I place my trust in Allah, and there is no might nor power except with Allah.",
    source: "Sunan Abi Dawud, Sunan at-Tirmidhi",
  },
  {
    id: 33,
    name: "Ayatul Kursi",
    category: "Protection",
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    translation:
      "Allah - there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His throne extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.",
    source: "Quran 2:255",
  },
  {
    id: 34,
    name: "Dua for Anxiety & Distress",
    category: "General",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ وَالْبُخْلِ وَالْجُبْنِ وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
    transliteration:
      "Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-ajzi wal-kasal, wal-bukhli wal-jubn, wa dhala'id-dayni wa ghalabatir-rijal",
    translation:
      "O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from miserliness and cowardice, from the burden of debt and from being overpowered by men.",
    source: "Sahih al-Bukhari",
  },
  {
    id: 35,
    name: "Dua for Parents",
    category: "General",
    arabic: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    transliteration: "Rabbir-hamhuma kama rabbayani saghira",
    translation:
      "My Lord, have mercy upon them as they brought me up when I was small.",
    source: "Quran 17:24",
  },
];
