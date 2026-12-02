---
title: "Перед расчётом цены мы читаем чертёж: что именно проверяет разбор"
description: "Медленный разбор чертежа экономит переделку потом. Три проверки: согласован ли чертёж, можем ли мы его сделать, сможем ли доказать результат. Пройдите все три — и работа пойдёт быстрее."
pubDate: 2026-12-02
category: "Machining Tips"
tags: ["разбор чертежа", "DFM", "инженерный чертёж", "база", "допуск", "технология обработки", "расчёт цены"]
system: "general"
author: "Eternal CNC Engineering Team"
---

Когда приходит чертёж, первое, что мы делаем, — не считаем цену.

Мы его читаем.

Кто-то решит, что это значит мельком глянуть: сделаем или нет. Нет. Взгляд отвечает только на один вопрос: «Делали ли мы уже нечто подобное?» Настоящий разбор задаёт три других: согласован ли чертёж сам с собой, можно ли сделать его именно так и как мы докажем, что деталь правильная.

Эти три проверки кажутся медленными. На самом деле они экономят время во всех следующих шагах. Проблема, не найденная на чертеже, превращается в остановку станка, переделку и исправление файлов. К тому моменту она стоит неизмеримо дороже получаса, потраченного на разбор.

## 1. Согласован ли чертёж сам с собой

Сначала смотрим бумагу — до всякого станка.

- **Сходятся ли проекции?** Возьмём один элемент и проследим его положение по всем видам. Не сходится — значит, где-то один вид нарисован неверно.
- **Замыкается ли цепочка размеров?** Сложите размеры и сравните с габаритным. Каждый по отдельности верный, а в сумме — нет.
- **Ясна ли база?** Какая плоскость — ноль, какое отверстие — установочное. База — самая часто пропускаемая строка на чертеже. Без неё технолог выберет свою, и она может не совпасть с той, что используется при сборке.
- **Не спорят ли обозначения?** Жёсткий допуск в одном месте и общий допуск, который его перекрывает, в другом. Или модель и 2D-чертёж расходятся. Выясните сейчас — иначе деталь будет неверной в ту или иную сторону.

Когда эта проверка что-то находит, лучший исход — короткий звонок. Худший — никто, включая заказчика, не может сказать наверняка. Это тоже хорошо: выяснить сейчас гораздо дешевле.

<figure style="margin:1.8em 0;">
<svg viewBox="0 0 520 296" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Три проверки чертежа" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border:1px solid #E5E7EB;border-radius:10px;background:#FFFFFF;">
<text x="260" y="30" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Чертёж проходит три проверки</text>
<rect x="24" y="52" width="152" height="196" rx="10" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<rect x="184" y="52" width="152" height="196" rx="10" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<rect x="344" y="52" width="152" height="196" rx="10" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="100" y="82" text-anchor="middle" style="font-size:19px;font-weight:700;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">1 · Согласован</text>
<text x="260" y="82" text-anchor="middle" style="font-size:19px;font-weight:700;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">2 · Исполним</text>
<text x="420" y="82" text-anchor="middle" style="font-size:19px;font-weight:700;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">3 · Проверяем</text>
<text x="42" y="116" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Виды сходятся</text>
<text x="42" y="148" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Сходятся</text>
<text x="42" y="180" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">База ясна</text>
<text x="42" y="212" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Обозначения</text>
<text x="202" y="116" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Инструмент</text>
<text x="202" y="148" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Крепление</text>
<text x="202" y="180" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Ход станка</text>
<text x="202" y="212" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Порядок шагов</text>
<text x="362" y="116" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Измерить чем</text>
<text x="362" y="148" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Та же база</text>
<text x="362" y="180" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Отчёт нужен</text>
<text x="362" y="212" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">Допуск судить</text>
<text x="100" y="262" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Правим чертёж</text>
<text x="260" y="262" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Правим процесс</text>
<text x="420" y="262" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">До отгрузки</text>
<text x="260" y="286" text-anchor="middle" style="font-size:17px;fill:#6B7280;font-family:system-ui, 'Segoe UI', sans-serif;">Чем правее нашли — тем дороже</text>
</svg>
<figcaption style="margin-top:.6em;font-size:.85rem;color:#6B7280;text-align:center;">Рис. 1 · Три проверки: одна и та же ошибка — правка на бумаге или брак перед отгрузкой</figcaption>
</figure>

## 2. Можем ли мы это сделать

Теперь подключается цех. Вопрос не «можно ли сделать» — большинство деталей можно. Вопрос: «во что обойдётся сделать именно так».

**Достанет ли инструмент?** Обычный на вид внутренний угол становится проблемой, если его радиус меньше радиуса фрезы. Либо меняем конструкцию и раскрываем угол, либо применяем электроэрозию, либо дорабатываем вручную. Три варианта стоят по-разному. Заметить радиус при разборе дешевле, чем упереться в него на станке.

**Удержится ли деталь?** Тонкие стенки, сложные формы, детали без готовой базовой плоскости чаще всего страдают не от резания, а от крепления. Плохое крепление — это отжим, деформация и уход размеров. При разборе мы решаем, как деталь ляжет на станок. Не получается — сначала делаем оснастку.

**Хватит ли станка?** Вписываются ли габариты в ходы, есть ли поверхности, требующие пятиосевой обработки за одну установку, нужен ли специальный инструмент. Ничего из этого невозможно не бывает — просто всё это надо запланировать, а не обнаруживать на столе.

**Каков порядок операций?** Нужно ли после черновой обработки дать детали отлежаться и снять напряжения, нужна ли выдержка, после какого шага измерять при стабильной температуре. Всё это определяется при разборе, потому что от этого зависит срок.

Вывод этой проверки — не «да» или «нет», а «да, за такую цену и в такой срок». Одна и та же деталь может стоить по-разному из-за одного радиуса. Это суждение должно быть сделано до начала работы, а не после.

## 3. Как мы докажем, что всё верно

Эту проверку пропускают чаще всего, а она часть разбора.

На чертеже стоит допуск — значит, спрашиваем: чем измеряют этот размер? Достаточна ли точность измерителя? Та же ли база измерения, что указана на чертеже? Некоторые размеры требуют КИМ, некоторые — отдельного калибра. Организуйте это заранее, а не после готовой детали.

Важнее другое: **как будете принимать вы?** Нужен отчёт по размерам, сертификат на материал, входной контроль первой детали? Согласуйте форму отчёта и правило годности до старта. Иначе деталь готова, а стороны описывают разные стандарты.

Если эта проверка нашла, что чертёж требует того, что никто не может подтвердить, — это проблема чертежа, не обработки. Скажите сейчас. Это гораздо лучше, чем спорить после отгрузки.

## 4. Что на самом деле делает разбор медленным

Дело не во внимательном чтении. Дело в том, что эти шаги нельзя пропустить.

- **Надо пройти весь путь в голове.** От заготовки до готовой детали: где на каждом шаге может пойти не так и как эта ошибка отзовётся на следующем. Это не поиск по таблице, это рассуждение.
- **Надо угадать то, что на чертеже не написано.** Чертежи никогда не бывают полными. Отличить «намеренно не указано» от «забыли» — опыт цеха. Ошибётесь — заплатите переделкой.
- **Надо спросить и подождать ответа.** Вопрос может идти полдня. Это не потеря времени. Это покупка уверенности.

Поэтому медленный разбор — это попытка вывести неопределённость из цеха до того, как включится шпиндель. После этого каждая невыясненная деталь оплачивается настоящими деньгами.

<figure style="margin:1.8em 0;">
<svg viewBox="0 0 520 308" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Во что обходится ошибка на разных этапах" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border:1px solid #E5E7EB;border-radius:10px;background:#FFFFFF;">
<text x="260" y="30" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Одна ошибка — разная цена</text>
<line x1="48" y1="242" x2="474" y2="242" style="stroke:#D9D9D9;stroke-width:1.5;"/>
<rect x="36" y="80" width="108" height="40" rx="8" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="90" y="105" text-anchor="middle" style="font-size:18px;font-weight:700;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Разбор</text>
<rect x="144" y="114" width="120" height="40" rx="8" style="fill:#FAFAFA;stroke:#9CA3AF;stroke-width:1.5;"/>
<text x="204" y="139" text-anchor="middle" style="font-size:18px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Программа</text>
<rect x="264" y="148" width="108" height="40" rx="8" style="fill:#FAFAFA;stroke:#9CA3AF;stroke-width:1.5;"/>
<text x="318" y="173" text-anchor="middle" style="font-size:18px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Обработка</text>
<rect x="378" y="196" width="108" height="40" rx="8" style="fill:#FAFAFA;stroke:#9CA3AF;stroke-width:1.5;"/>
<text x="432" y="221" text-anchor="middle" style="font-size:18px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Приёмка</text>
<text x="90" y="142" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Одна правка</text>
<text x="204" y="176" text-anchor="middle" style="font-size:17px;fill:#6B7280;font-family:system-ui, 'Segoe UI', sans-serif;">Переписать</text>
<text x="318" y="210" text-anchor="middle" style="font-size:17px;fill:#6B7280;font-family:system-ui, 'Segoe UI', sans-serif;">Останов</text>
<text x="432" y="268" text-anchor="middle" style="font-size:17px;fill:#6B7280;font-family:system-ui, 'Segoe UI', sans-serif;">Переделка</text>
<text x="260" y="294" text-anchor="middle" style="font-size:17px;fill:#8B0000;font-family:system-ui, 'Segoe UI', sans-serif;">Нашли левее — дешевле, правее — дороже</text>
</svg>
<figcaption style="margin-top:.6em;font-size:.85rem;color:#6B7280;text-align:center;">Рис. 2 · Разбор сдвигает момент обнаружения влево, где ошибка ещё дешёвая</figcaption>
</figure>

## 5. Что именно мы спрашиваем за полчаса

У нас есть короткий список вопросов. Не каждый раз все, но каждый чертёж проходит через него:

- **Это финальная редакция?** Осталось ли что-то нерешённым?
- **На каком элементе стоит ответственный допуск?** Это посадка или он просто кажется важным?
- **Та же ли база измерения, что при сборке?**
- **Есть ли особые требования к внутренним углам, глубоким отверстиям, тонким стенкам?**
- **Покрытие до или после получения размера?** Что-то нужно защитить?
- **Какой отчёт нужен при приёмке и по какому правилу?**

Любой из этих вопросов может изменить цену или срок. Спросили — цена настоящая. Не спросили — её придётся пересчитать.

Кто-то опасается, что столько вопросов раздражает заказчика. Наш опыт обратный. **Те заказчики, которые ответили на всё заранее, потом работают спокойнее всего.** Труднее всего с теми, кто в начале говорит «делайте как знаете», а принимает по стандарту, о котором не упоминал.

<figure style="margin:1.8em 0;">
<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Шесть вопросов при разборе чертежа" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;border:1px solid #E5E7EB;border-radius:10px;background:#FFFFFF;">
<text x="260" y="30" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#1F2937;font-family:system-ui, 'Segoe UI', sans-serif;">Шесть вопросов при разборе чертежа</text>
<rect x="28" y="48" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="71" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">1. Финальная редакция? Что-то не решено?</text>
<rect x="28" y="88" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="111" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">2. Где ответственный допуск?</text>
<rect x="28" y="128" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="151" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">3. Та же база, что при сборке?</text>
<rect x="28" y="168" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="191" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">4. Углы, отверстия, стенки — нюансы?</text>
<rect x="28" y="208" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="231" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">5. Покрытие до или после? Защита нужна?</text>
<rect x="28" y="248" width="464" height="34" rx="7" style="fill:#FAFAFA;stroke:#8B0000;stroke-width:1.5;"/>
<text x="44" y="271" style="font-size:17px;fill:#374151;font-family:system-ui, 'Segoe UI', sans-serif;">6. Какой отчёт и по какому правилу?</text>
</svg>
<figcaption style="margin-top:.6em;font-size:.85rem;color:#6B7280;text-align:center;">Рис. 3 · Любой из шести вопросов может изменить цену и срок</figcaption>
</figure>

## Где мы стоим в этом вопросе

Eternal CNC изготавливает прецизионные детали для робототехники, вычислительной техники и систем охлаждения, медицины и автоматизации. Мы разбираем чертёж до расчёта цены — проходим все три проверки, чтобы названные срок и стоимость устояли.

Обычный запрос цены — ответ в течение двух часов, о пригодности чертежа скажем в тот же день. Для прототипов и малых партий пришлите чертёж. По вашим допускам и материалу честно скажем, сможем ли сделать, сколько это займёт и где одна ранняя правка сэкономит больше всего.

[Бесплатный DFM-анализ и расчёт стоимости](/ru/contact/get-a-quote)
