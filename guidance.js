// Guidance data: the interests test (RIASEC / Holland model), career matches and universities in Kyrgyzstan.
// Texts are [English, Russian]. University programmes and admission rules change: the page tells students to check official sites.
(()=>{
const types={
R:{n:["Doer","Практик"],d:["You like working with your hands, tools, machines and the outdoors. You learn best by doing, and you like seeing real, physical results.","Вам нравится работать руками, с инструментами, техникой и на природе. Вы лучше всего учитесь на практике и любите видеть реальный, осязаемый результат."]},
I:{n:["Thinker","Исследователь"],d:["You're curious and like solving problems, understanding how things work and finding answers with logic and facts.","Вы любознательны, любите решать задачи, разбираться, как всё устроено, и находить ответы с помощью логики и фактов."]},
A:{n:["Creator","Творец"],d:["You have ideas and like expressing them: drawing, writing, designing or filming. You enjoy freedom and making something new.","У вас много идей, и вы любите их выражать: рисовать, писать, придумывать дизайн или снимать. Вам важны свобода и создание нового."]},
S:{n:["Helper","Помощник"],d:["You care about people. You like helping, explaining, teaching and supporting others, and people often come to you with their problems.","Вам важны люди. Вы любите помогать, объяснять, учить и поддерживать других, и к вам часто приходят со своими проблемами."]},
E:{n:["Leader","Лидер"],d:["You like taking the lead, convincing people and making things happen. Goals, competition and responsibility give you energy.","Вам нравится брать инициативу, убеждать людей и добиваться результата. Цели, соревнование и ответственность дают вам энергию."]},
C:{n:["Organiser","Организатор"],d:["You like order, clear rules and details. Numbers, plans and well-organised information make you feel confident.","Вам нравятся порядок, понятные правила и детали. Цифры, планы и хорошо организованная информация дают вам уверенность."]}
};
// three statements per type, shown in a mixed order
const quiz=[
['R',"Fixing or building things with my hands","Чинить или собирать что-то своими руками"],
['I',"Solving maths problems or puzzles","Решать задачи по математике или головоломки"],
['A',"Drawing, designing or making videos","Рисовать, придумывать дизайн или снимать видео"],
['S',"Helping a friend with a problem","Помогать другу решить проблему"],
['E',"Leading a team or a school project","Руководить командой или школьным проектом"],
['C',"Keeping my notes, files and plans well organised","Держать записи, файлы и планы в порядке"],
['R',"Working outdoors rather than in an office","Работать на улице, а не в офисе"],
['I',"Finding out how things work in science","Разбираться, как устроены вещи в науке"],
['A',"Writing stories, posts or song lyrics","Писать рассказы, посты или тексты песен"],
['S',"Explaining something until a classmate understands it","Объяснять что-то, пока одноклассник не поймёт"],
['E',"Convincing people to agree with my idea","Убеждать людей поддержать мою идею"],
['C',"Working with numbers and tables","Работать с цифрами и таблицами"],
['R',"Using tools, machines or equipment","Пользоваться инструментами, техникой или оборудованием"],
['I',"Researching a question until I find the answer","Искать ответ на вопрос, пока не найду его"],
['A',"Coming up with original, unusual ideas","Придумывать оригинальные, необычные идеи"],
['S',"Taking care of someone who is sick or upset","Заботиться о том, кто болеет или расстроен"],
['E',"Starting my own small business one day","Когда-нибудь открыть свой небольшой бизнес"],
['C',"Following clear rules and checking details carefully","Следовать понятным правилам и внимательно проверять детали"]
];
// main interest first, second interest next
const code={web:'IC',design:'AI',market:'EA',acc:'CE',nurse:'SI',guide:'SR',teacher:'SA',analyst:'IC',mobile:'IR',editor:'AR',chef:'RA',lawyer:'EI',sales:'ES',hr:'SE',logistics:'CE',electrician:'RC',architect:'AI',journalist:'AE',support:'SC',agro:'RI',graphic:'AR',cyber:'IC',events:'ES',translator:'AS',founder:'EA',doctor:'IS',civil:'RI',banker:'CE'};
const U={
auca:["American University of Central Asia (AUCA)","Американский университет в Центральной Азии (АУЦА)"],
manas:["Kyrgyz-Turkish Manas University","Кыргызско-Турецкий университет «Манас»"],
knu:["Kyrgyz National University named after J. Balasagyn","Кыргызский национальный университет им. Ж. Баласагына"],
krsu:["Kyrgyz-Russian Slavic University","Кыргызско-Российский Славянский университет"],
kstu:["Kyrgyz State Technical University named after I. Razzakov","Кыргызский государственный технический университет им. И. Раззакова"],
iau:["International Ala-Too University","Международный университет Ала-Тоо"],
ksma:["Kyrgyz State Medical Academy named after I. K. Akhunbaev","Кыргызская государственная медицинская академия им. И. К. Ахунбаева"],
oshsu:["Osh State University","Ошский государственный университет"],
keu:["Kyrgyz Economic University named after M. Ryskulbekov","Кыргызский экономический университет им. М. Рыскулбекова"],
ksucta:["Kyrgyz State University of Construction, Transport and Architecture named after N. Isanov","Кыргызский государственный университет строительства, транспорта и архитектуры им. Н. Исанова"],
knau:["Kyrgyz National Agrarian University named after K. I. Skryabin","Кыргызский национальный аграрный университет им. К. И. Скрябина"],
arabaev:["Kyrgyz State University named after I. Arabaev","Кыргызский государственный университет им. И. Арабаева"],
ksla:["Kyrgyz State Law University","Кыргызский государственный юридический университет"],
med:["Medical colleges (in Bishkek, Osh and other cities)","Медицинские колледжи (в Бишкеке, Оше и других городах)"],
voc:["Professional lyceums and colleges","Профессиональные лицеи и колледжи"]
};
const IT=["Computer science, software engineering, IT","Информатика, программная инженерия, IT"],
BUS=["Business, management, marketing","Бизнес, менеджмент, маркетинг"],
FIN=["Economics, finance, accounting","Экономика, финансы, бухгалтерский учёт"],
MED=["General medicine","Лечебное дело"],
MEDIA=["Journalism, media, communication","Журналистика, медиа, коммуникации"],
TOUR=["Tourism and hospitality","Туризм и гостеприимство"];
const uni={
web:[IT,'auca','manas','kstu','iau'],mobile:[IT,'auca','manas','kstu','iau'],cyber:[["Information security, computer science","Информационная безопасность, информатика"],'kstu','auca','manas','iau'],
analyst:[["Applied mathematics, data, economics","Прикладная математика, данные, экономика"],'auca','manas','krsu','iau'],
design:[["Design, IT and user experience","Дизайн, IT и пользовательский опыт"],'krsu','iau','kstu'],graphic:[["Design","Дизайн"],'krsu','ksucta'],
editor:[MEDIA,'manas','auca','knu'],journalist:[MEDIA,'auca','manas','knu'],
translator:[["Linguistics, translation, foreign languages","Лингвистика, перевод, иностранные языки"],'knu','krsu','manas','arabaev'],
architect:[["Architecture","Архитектура"],'ksucta','krsu'],civil:[["Civil engineering, construction","Строительство, гражданское строительство"],'ksucta','kstu','krsu'],
electrician:[["Electrical work, power engineering","Электромонтаж, электроэнергетика"],'voc','kstu'],agro:[["Agronomy, agriculture","Агрономия, сельское хозяйство"],'knau'],
doctor:[MED,'ksma','krsu','oshsu'],nurse:[["Nursing","Сестринское дело"],'med','ksma'],
teacher:[["Teacher education","Педагогическое образование"],'arabaev','knu','oshsu'],lawyer:[["Law","Юриспруденция"],'ksla','knu','krsu','auca'],
acc:[FIN,'keu','auca','krsu','manas'],banker:[FIN,'keu','auca','krsu','manas'],
market:[BUS,'auca','keu','manas','iau'],sales:[BUS,'keu','auca','iau'],hr:[["Management, psychology, HR","Менеджмент, психология, управление персоналом"],'keu','auca','knu'],
logistics:[["Logistics, management","Логистика, менеджмент"],'keu','kstu','ksucta'],founder:[BUS,'auca','keu','iau'],
guide:[TOUR,'keu','manas','knu'],events:[TOUR,'keu','manas'],chef:[["Cooking, food technology","Кулинария, технология продуктов питания"],'voc','kstu'],
support:[["No special degree needed: languages and communication help most","Специальный диплом не обязателен: важнее всего языки и общение"],'keu','knu']
};
window.GUIDE={types,quiz,code,uni,unis:U};
})();
