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
// Part 1: 30 concrete activities, five per interest type, in a mixed order (like the O*NET Interest Profiler)
const quiz=[
['R',"Repair a broken bicycle or phone","Починить сломанный велосипед или телефон"],
['I',"Do a science experiment in a lab","Провести научный эксперимент в лаборатории"],
['A',"Draw, paint or design a poster","Рисовать, писать красками или придумать плакат"],
['S',"Teach a younger student a difficult topic","Объяснить младшему ученику сложную тему"],
['E',"Lead a team in a competition or project","Руководить командой на конкурсе или в проекте"],
['C',"Keep track of money in a budget or spreadsheet","Вести учёт денег в бюджете или таблице"],
['R',"Build furniture or a model from wood","Собрать мебель или модель из дерева"],
['I',"Figure out why a computer program doesn't work","Разобраться, почему компьютерная программа не работает"],
['A',"Write stories, poems or blog posts","Писать рассказы, стихи или посты в блог"],
['S',"Help a sick or elderly person","Помогать больному или пожилому человеку"],
['E',"Sell something or convince people to buy it","Продавать что-то или убеждать людей купить"],
['C',"Organise files, notes or a timetable","Упорядочить файлы, записи или расписание"],
['R',"Work on a farm or in a big garden","Работать на ферме или в большом саду"],
['I',"Study how the human body works","Изучать, как устроен организм человека"],
['A',"Edit videos or take creative photos","Монтировать видео или делать творческие фото"],
['S',"Listen to a friend's problems and give advice","Выслушать проблемы друга и дать совет"],
['E',"Start and run a small business","Открыть и вести небольшой бизнес"],
['C',"Check a document carefully for mistakes","Внимательно проверить документ на ошибки"],
['R',"Drive or operate a big machine","Водить или управлять большой машиной"],
['I',"Solve hard maths problems","Решать сложные задачи по математике"],
['A',"Design how a room or a building looks","Придумать, как будет выглядеть комната или здание"],
['S',"Volunteer for a charity or community project","Волонтёрить в благотворительном или общественном проекте"],
['E',"Give a speech in front of a big audience","Выступить с речью перед большой аудиторией"],
['C',"Follow step-by-step instructions exactly","Точно следовать пошаговой инструкции"],
['R',"Set up wiring, lights or sound for an event","Подключить провода, свет или звук для мероприятия"],
['I',"Research a question and compare different sources","Исследовать вопрос и сравнить разные источники"],
['A',"Play music, act or perform on stage","Играть музыку, актёрствовать или выступать на сцене"],
['S',"Help a new student feel welcome","Помочь новому ученику почувствовать себя своим"],
['E',"Organise and lead a school event","Организовать и провести школьное мероприятие"],
['C',"Enter and sort information in a table","Вносить и сортировать данные в таблице"]
];
const like=[["Strongly dislike","Очень не нравится"],["Dislike","Не нравится"],["Not sure","Не уверен(а)"],["Like","Нравится"],["Strongly like","Очень нравится"]];
// Part 2: work values, rated by importance
const values={
help:["Helping people and making a difference","Помогать людям и приносить пользу"],
money:["Earning a high income","Хорошо зарабатывать"],
create:["Creating new things and expressing my ideas","Создавать новое и выражать свои идеи"],
stable:["A stable, secure job","Стабильная и надёжная работа"],
free:["Freedom to decide how I work","Свобода самому решать, как работать"],
lead:["Leading people and taking responsibility","Руководить людьми и нести ответственность"]
};
const importance=[["Not important","Не важно"],["A little","Немного"],["Somewhat","Средне"],["Important","Важно"],["Very important","Очень важно"]];
// Part 3: how you like to work, 0 = left side, 4 = right side
const style={
out:[["Indoors","В помещении"],["Outdoors","На улице"]],
team:[["Alone, focused","Одному, сосредоточенно"],["With lots of people","С большим количеством людей"]],
vary:[["A clear routine and rules","Понятный распорядок и правила"],["Something new every day","Каждый день что-то новое"]],
hands:[["With ideas, information and screens","С идеями, информацией и экранами"],["With my hands and real objects","Руками, с реальными предметами"]]
};
// Part 4: school subjects
const subjects={
math:["Maths","Математика"],phys:["Physics","Физика"],chem:["Chemistry","Химия"],bio:["Biology","Биология"],
lang:["Languages and literature","Языки и литература"],hist:["History and social studies","История и обществознание"],
art:["Art and music","ИЗО и музыка"],cs:["Computer science","Информатика"],econ:["Economics","Экономика"],sport:["Sport","Физкультура"]
};
// per career: values it offers, style vector [out,team,vary,hands] and subjects it uses
const prof={
web:[['money','create','free'],[0,1,2,0],['cs','math']],design:[['create','free','help'],[0,2,3,0],['art','cs']],
market:[['create','lead','money'],[0,3,4,0],['lang','econ','art']],acc:[['stable','money'],[0,1,0,0],['math','econ']],
nurse:[['help','stable'],[1,4,2,3],['bio','chem']],guide:[['free','help'],[4,4,3,2],['hist','lang','sport']],
teacher:[['help','stable'],[0,4,2,1],['lang','hist']],analyst:[['money','stable','free'],[0,1,1,0],['math','cs','econ']],
mobile:[['money','create','free'],[0,2,2,0],['cs','math']],editor:[['create','free'],[0,1,3,1],['art','cs']],
chef:[['create','help'],[0,3,2,4],['chem','art']],lawyer:[['money','lead','help'],[0,3,2,0],['hist','lang']],
sales:[['money','lead'],[1,4,3,0],['lang','econ']],hr:[['help','lead','stable'],[0,4,2,0],['lang','hist']],
logistics:[['stable','lead'],[2,3,2,1],['math','econ']],electrician:[['stable','free','money'],[2,1,2,4],['phys','math']],
architect:[['create','money'],[1,2,3,1],['art','math','phys']],journalist:[['create','help','free'],[2,4,4,0],['lang','hist']],
support:[['help','stable'],[0,4,1,0],['lang','cs']],agro:[['stable','free'],[4,1,2,3],['bio','chem']],
graphic:[['create','free'],[0,1,3,1],['art','cs']],cyber:[['money','stable'],[0,1,2,0],['cs','math']],
events:[['create','lead'],[2,4,4,2],['art','lang','econ']],translator:[['free','create'],[0,0,2,0],['lang']],
founder:[['lead','free','money'],[1,4,4,1],['econ','lang']],doctor:[['help','money','stable'],[0,4,2,2],['bio','chem']],
civil:[['stable','money','lead'],[3,3,2,2],['phys','math']],banker:[['money','stable'],[0,3,1,0],['math','econ']]
};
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
window.GUIDE={types,quiz,like,values,importance,style,subjects,prof,code,uni,unis:U};
})();
