var WORDS = {
  providence: { en: 'There’s a special providence in the fall of a sparrow', tr: '[зэ́эрз э спэ́шл про́видэнс ин зэ фол ов э спэ́роу]', note: 'Особый промысел есть даже в падении воробья (Гамлет, акт V). Шекспир отсылает к евангельской мысли о том, что ни одна судьба не случайна.', ex: 'The readiness is all — Быть готовым — вот и всё.' },
  mercy: { en: 'The quality of mercy is not strained', tr: '[зэ куо́лити ов мё́рси из нот стрэ́йнд]', note: 'Милосердие не подневольно (Венецианский купец). Слово «mercy» звучит с долгим мягким [ё] перед немым «r» в британском произношении.', ex: 'It droppeth as the gentle rain from heaven — Оно нисходит, как тихий дождь с небес.' },
  conscience: { en: 'Thus conscience does make cowards of us all', tr: '[зас ко́ншенс даз мэйк ка́уардз ов ас ол]', note: 'Так совесть делает нас всех робкими перед грехом (Гамлет). Сочетание «sc» читается как [ш] в слове conscience.', ex: 'To thine own self be true — Будь верен самому себе.' },
  prospero: { en: 'We are such stuff as dreams are made on', tr: '[уи ар сач стаф аз дримз ар мэйд он]', note: 'Мы созданы из того же вещества, что и наши сны (Буря). Финальная мудрость Просперо о прощении и эфемерности земной власти.', ex: 'The rarer action is in virtue than in vengeance — Редчайший подвиг — в добродетели, а не в мести.' },
  sonnet: { en: 'Shall I compare thee to a summer’s day?', tr: '[шэл ай компэ́э зи ту э са́мэрз дэй]', note: 'Сравню ли я тебя с летним днём? (Сонет 18). Старинное местоимение «thee» (тебя) произносится со звонким межзубным [з].', ex: 'So long as men can breathe, or eyes can see, so long lives this — Пока дышат люди и видят глаза, живёт этот стих.' }
};

var CHAPTERS = [
  { num: 'Folio I • Гамлет и Провидение', title: 'Гамлет: испытание совести и принятие Промысла',
    words: ['providence', 'conscience'],
    en: 'To be, or not to be, that is the question... Yet at the end of his path, Hamlet learns peace: <span class="w" data-w="providence">there’s a special providence in the fall of a sparrow</span>. If it be now, ’tis not to come; the readiness is all.',
    ru: 'Быть или не быть — вот в чём вопрос... Но в конце своего пути Гамлет обретает тишину духа: особый промысел есть даже в падении воробья. Если суждено теперь — не случится после; быть готовым — вот и всё.',
    pathNote: 'Духовный путь героя: В начале трагедии Гамлет разрывается между жаждой мести и страхом перед грехом («так совесть делает нас всех робкими»). Лишь пройдя через сомнения и отпустив гордыню, он приходит к христианскому смирению перед Провидением.' },
  { num: 'Folio II • Порция и Милосердие', title: 'Венецианский купец: закон справедливости и свет милости',
    words: ['mercy'],
    en: '<span class="w" data-w="mercy">The quality of mercy is not strained</span>, it droppeth as the gentle rain from heaven upon the place beneath. It is twice blest: it blesseth him that gives and him that takes.',
    ru: 'Милосердие не подневольно: оно нисходит, как тихий дождь с небес на землю. Оно благословлено вдвойне: благословляет и того, кто даёт, и того, кто принимает.',
    pathNote: 'Духовный путь героя: В споре суровой буквы закона и живого сердца Шекспир показывает, что высшая истина стоит выше слепого возмездия — милость преображает и дающего, и принимающего.' },
  { num: 'Folio III • Просперо и Прощение', title: 'Буря: отречение от мести и свобода души',
    words: ['prospero'],
    en: 'Though with their high wrongs I am struck to the quick, yet with my nobler reason ’gainst my fury do I take part: the rarer action is in virtue than in vengeance. <span class="w" data-w="prospero">We are such stuff as dreams are made on</span>.',
    ru: 'Хотя их тяжкие обиды ранили меня до глубины души, благородным разумом я встаю против собственной ярости: редчайший подвиг — в добродетели, а не в мести. Мы созданы из того же вещества, что и сны.',
    pathNote: 'Духовный путь героя: В своей последней пьесе «Буря» Шекспир проводит герцога Просперо от жажды наказать врагов к полному прощению, ломая волшебный жезл власти ради мира в душе.' },
  { num: 'Folio IV • Сонет XVIII', title: 'Сонет 18: вечность красоты и бессмертие слова',
    words: ['sonnet'],
    en: '<span class="w" data-w="sonnet">Shall I compare thee to a summer’s day?</span> Thou art more lovely and more temperate... Nor shall Death brag thou wander’st in his shade, when in eternal lines to time thou grow’st.',
    ru: 'Сравню ли я тебя с летним днём? Ты прекраснее и кротче... И Смерть не похвалится, что ты блуждаешь в её тени, покуда в вечных строках ты растёшь сквозь время.',
    pathNote: 'Духовный путь героя: В сонетах Шекспир побеждает страх перед быстротечностью времени: всё земное увядает, но любовь, запечатлённая в слове и духе, становится сильнее самой смерти.' }
];
