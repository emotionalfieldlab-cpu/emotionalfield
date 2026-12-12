# EF_VERSION_TRANSITION: разграничение v2.0 и v3.0 / v2.0 and v3.0

Источник: EF Foundations v3.0 (RU и EN, научно эквивалентные редакции). Текст ниже воспроизводит канонический текст дословно; номера разделов (§) совпадают в обеих редакциях. Метки статусов: RU [АО], [ОП], [МД], [Т], [ВЭ✓], [ВЭ≠], [Ф], [ГП], [ОВ], [ГР] = EN [ONT], [DEF], [MA], [T], [CE✓], [CE≠], [FACT], [HYP], [OQ], [SL]. Опубликованный корпус v2.0 (DOI 10.5281/zenodo.19924326) не изменяется и остаётся моделью EF v2.0 с поправками EF Errata v1.0 (DOI 10.5281/zenodo.25096068).

---

## RU (каноническая редакция)

## 2. Три редакции онтологии

| Редакция | Первичное | Статус |
|---|---|---|
| Корпус v2.0 (2026, DOI 10.5281/zenodo.19924326) | Различимость: «реальность состоит из различимостей» (AX-A1), квант различия Q, множество Σ, плотность $\rho=R_{dup}/R_{dist}$ | Опубликован; сохраняется как модель EF v2.0; поправки: EF Errata v1.0 |
| Авторский документ S25, 01.12.2026 (не опубликован) | «Свет есть информация»; существование независимо от различимости; 15 авторских положений F01–F15 | Сохраняется дословно как исторический источник |
| v3.0 | Единое поле *Campus*; информация есть поле, приобретшее форму; *Lux* есть производное возбуждение | Настоящая работа |

Переход v2.0 → v3.0 является онтологической сменой, а не поправкой: различимость перестаёт быть условием существования и становится свойством взаимодействия конкретных конфигураций (§22). Переход S25 → v3.0 уточняет первичную сущность: свет в физическом смысле есть распространяющееся возбуждение электромагнитного поля, а не его источник. Положение F01 «Свет есть информация» сохраняется в S25 без изменения; в ветви v3.0 его заменяет N-A1.

# Приложение Б. Переход от корпуса v2.0 к архитектуре v3.0

Корпус v2.0 сохраняется в оригинальных версиях как модель EF v2.0; его исправления содержит EF Errata v1.0. Таблицы ниже не исправляют корпус, а показывают, где каждый элемент находится в v3.0 и при каких условиях он сохраняет силу. Перенос нельзя объявлять доказанным по совпадению символов или вида формул. Символ $\rho$ в цитируемых формулах v2.0 соответствует $\rho_{RD}$ настоящей работы (§9.1).


## Б.1. Понятия и символы

| v2.0 | Смысл в v2.0 | Место в v3.0 | Условие / статус |
|---|---|---|---|
| Реальность $(X,\Sigma,\rho)$ | Множество различимостей | *Campus* (N-A1); $(X,\Sigma,\rho)$: частная модель | Онтологическая смена |
| $Q$ | Квант различия, примитив существования | Бинарный тест $q_i:X\to\{0,1\}$ | Кодировка, не квант существования (§22.1) |
| $\Sigma$ | Множество различимостей агента | Набор реализуемых тестов; образ $h_C(E)$ | Модель восприятия |
| IS | Информационная структура | Конфигурация с сохраняемым классом $K$ | MF3-T09 |
| IA $=(\Sigma,\rho,P)$ | Информационный агент | Конфигурация с каналом $h_C$ и законом адаптации | Частная система |
| $\rho=R_{dup}/R_{dist}$ | Центральная плотность | $\rho_{RD}$: показатель режима воспроизведения/различения | Не фундаментальная плотность; FR-01; Errata ER025 |
| $R_{dup}$, $R_{dist}$ | Частоты дублирования/различения | Частоты событий *Repetitio* / интеграции новых различий | Модельные |
| $O_0(x)=x$, $O_1(x)=x\oplus q_{\rm new}$ | Две фундаментальные операции | Модельные операции сохранения и интеграции | Не исчерпывают *Conservatio*, *Transformatio*, *Propagatio*; $O_0$ может менять скрытые переменные |
| $\mathrm{Avail}(O_1)=1/(1+\rho)$ | Доступность различения | $R_{dist}/(R_{dup}+R_{dist})$: вероятность типа следующего события для независимых пуассоновских потоков | Не мера Layer; не переносить на $D$ |
| $I$ | Входящий поток различий | Входящий поток по каналу $h_C$ | Единицы задаются |
| $P$ | Проводимость | *Permeabilitas* канала $\Pi_C$ (§20.2) | $0\le P\le1$ |
| $S=f(\rho)$ | Структурное сопротивление | *Resistentia* $S=F(C,\mathcal E,\mathbf J)$ (§19) | Строгий рост по $\rho$: модельное допущение модулей (ER003) |
| $\Delta IA=I\cdot P-S$ | Изменение агента | Скалярная модель $\Delta IA=I\,\Pi_C-S_C$ | Только при согласованных единицах; знак не характеризует всё состояние |
| $\mathrm{Layer}=f(\rho)$ | Скалярная шкала реальности | *Stratum*: $h_C(E)$, $E/\!\sim$, $\operatorname{rank}P$ | Ориентация в v2.0 противоречива (ER013) |
| Emotion $=\partial\rho/\partial t$ | Эмоция | *Emotio*$_C=\mathcal E(B_C,\dot B_C,x_C)$ | C1: модель EF v2.0 |
| Прошлое: замороженный высокоплотный слой | Past-layer | *Vestigium*; *Praesentia*; *Repetitio* | Прошлое не выведено из $R_{dist}=0$ |
| Информационная смерть | $R_{dist}\to0$, $P=0$ | Условная потеря адаптивности при законе сходимости | MATH-T4 → MF3-T09 |
| Свет: режим $\rho=0$ (P05) | Физический мост | *Lux* как возбуждение поля (§17.2) | Физический мост открыт (EM-H01) |
| $m_{EF}=(h/c^2)R_{dup}$ и др. (P01–P03) | Масса в мосте | Масса: инвариант организации движения (EX-09) | Мост открыт; ER012 |
| $\nabla\rho$ ↔ гравитация (P07) | Гравитационный мост | Не выводится | Требует физического моста (§18.7) |
| Гильбертово пространство, гамильтониан (P08) | Формализм | Не переносится без операторов, единиц, областей, самосопряжённости | Открыто |
| Топология по порогу Хэмминга | Топология Σ | Частная модель $\rho_{RD}$ | Не топология универсального поля |

## Б.2. Аксиомы EF-AXIOMS v2.0

| AX v2.0 | Формулировка (кратко) | Место и действие в v3.0 |
|---|---|---|
| A1 | Реальность состоит из различимостей | N-A1; различимость перенесена в AX3-T5 / §22 |
| A2 | Различение: единственная первичная операция | N-A3; исключительность различения снята |
| A3 | Бинарный квант различимости | Бинарные тесты: частное кодирование |
| A4 | Информационная структура IS | Класс организации и MF3-T09; микродинамика допускается |
| A5 | Информационный агент IA | Частная система с каналом и законом адаптации |
| A6 | Плотность $\rho=R_{dup}/R_{dist}$ | $\rho_{RD}$: показатель режима; $D$: кандидатная плотность модели |
| A7 | Условие восприятия (пересечение) | Канал $h_C$; пересечение: частный критерий |
| A8 | Восприятие позволяет изменяться | MF3-T12; изменение требует интеграции |
| A9 | Проводимость определяет интеграцию | *Permeabilitas* конкретного канала, не всей динамики |
| A10 | Уравнение изменения IA | $\Delta IA$: частная скалярная модель |
| A11 | Высокая плотность: материальный режим | Гипотеза; MF3-T08/T10 не дают универсальной зависимости |
| A12 | Баланс частот: жизнь | Гипотеза; равенство частот не означает жизнеспособность |
| A13 | Низкая плотность: высокая адаптивность | Условная зависимость; зависит от динамики |
| A14 | Информационная смерть | Условная потеря адаптивности; нужен закон сходимости |
| A15 | Прошлое как замороженное состояние | Замороженная запись: частный режим; не определение физического прошлого |
| A16 | Операторы $O_0$, $O_1$ | Модельные операции разных типов |
| A17 | Доступность различения | Частный показатель конкурирующих событий |
| A18 | Layer: функция плотности | *Stratum* как множество доступных откликов |

## Б.3. Правила вывода R1–R4

| Правило | Условие сохранения в v3.0 |
|---|---|
| R1 | Реализуемый канал и чувствительность; возможность, не обязательность изменения |
| R2 | Фиксированный положительный $R_{dist}$ |
| R3 | Только отсутствие изменения через данный канал; не исключает других воздействий |
| R4 | $IP=S$: стационарность скалярного показателя; устойчивость требует MF3-T09 |

## Б.4. Теоремы EF-MATH FOUNDATIONS v2.0

| Теорема v2.0 | Найденная проблема | Замена в v3.0 |
|---|---|---|
| T1 Perception–Change Compatibility | Из $I=0$ следует $\Delta IA=-S<0$, а не невозможность изменения | Условное утверждение о канале и интеграции: MF3-T11, MF3-T12; $\Delta IA>0\iff IP>S$ |
| T2 Density–Matter Correspondence | $\rho_{RD}\to\infty$ не влечёт $R_{dist}\to0$ (контрпример $R_{dup}=n^2,R_{dist}=n$; ER008) | Разграничение плотности и устойчивости: MF3-T04, T08–T10; материальный мост открыт |
| T3 The Past as a High-Density Layer | $R_{dist}=0$ не гарантирует $I=0$ и замороженности | Инвариантность записи (MF3-T09), *Vestigium*; прошлое не выведено |
| T4 Informational Death | Монотонное сокращение не доказывает стабилизацию | Условие сходимости (MF3-T09) |
| T5 Evolutionary Expansion | Рост доступности различения не доказывает роста сложности | Условное расширение возможностей (MF3-T12) + интеграция |

## Б.5. Теоремы EF-PREPRINT v2.0

| Теорема | Исходное основание | Что необходимо в v3.0 |
|---|---|---|
| T1 Восприятие | AX-A7–A10 | Разграничение восприятия, интеграции и изменения (§22.1) |
| T2 Плотность и инертность | AX-A6, A11, A14 | Закон динамической устойчивости (§14) |
| T3 Гравитация | Physical Bridge P1–P3 | Физическое обоснование связи распределения с гравитацией |
| T4 Чёрная дыра | AX-A6, A14; PP-A10 | Вывод условий формирования горизонта |
| T5 Эмоция | PP-A6 | Модель воспринимаемого баланса (§26) и эмпирическая проверка |
| T6 Эволюция | AX-A6, A16–A17 | Закон интеграции и сохранения новых возможностей |
| T7 Социальная власть | AX-A6, A7, R1 | Модель межагентного влияния (§27.4) |

## Б.6. Пятнадцать положений S25 в архитектуре v3.0

| S25 | Положение | Место в v3.0 |
|---|---|---|
| F01 | Свет есть информация | Заменено N-A1 в ветви v3.0; S25 сохранён дословно |
| F02 | Движение и плотность: фундаментальные характеристики | N-A2 |
| F03 | Информация сохраняется, распространяется, трансформируется | N-A3 |
| F04 | Распространение внутри структуры порождает уплотнение | Уточнённая формулировка (§14.8); FR-04, MF3-T10, EX-08; исходная сохранена в S25 |
| F05 | Изменение плотности изменяет характер движения | MF3-T05, FR-05; знак не универсален (§11.2) |
| F06 | Конфигурация: локальная организация общего поля | N-A1, §5 |
| F07 | Конфигурация и среда: одна онтологическая основа | §19, §20 |
| F08 | Взаимодействие изменяет организацию и условия распространения | §19, EM-H03, MF3-T02 |
| F09 | Результат зависит от структуры и пропускной способности | *Permeabilitas*, MF3-T13, EX-01 |
| F10 | Сохранение формы определяется совместимостью | MF3-T09, EX-03, §15 |
| F11 | Критическое уплотнение может привести к потере формы | MF3-T10, EX-08, KS-порог |
| F12 | Ритм организует повторяющиеся движения и синхронизирует | §12.3 (собственные значения $-1$, $e^{i\theta}$); синхронизация требует механизма связи |
| F13 | Время производно | §6 |
| F14 | Различимость определяется взаимодействием; существование от неё независимо | §22, MF3-T11 |
| F15 | Закономерности применимы независимо от масштаба | U-H01–U-H03, U-T01–U-T03 |

## Б.7. Прикладные и сопутствующие модули

Прикладные модули остаются моделями EF v2.0 с поправками EF Errata v1.0. Их переоценка в архитектуре v3.0 является отдельной задачей.

| Модуль | Статус сейчас | Направление следующего поколения |
|---|---|---|
| EF-C1 Emotion Dynamics v1.0 | модель EF v2.0; ER002, ER003 | *Emotio* как переживаемый сдвиг и индикатор взаимодействия (§26) |
| EF-C2 Informational Paralysis v1.0 | модель EF v2.0 | Сужение $\Gamma$ и повторение конфигураций ($\pi\to0$) |
| EF-C3 Relational Fields v1.0 | модель EF v2.0; ER004 | Совместимость, *Conflictus*, взаимная трансформация |
| EF-C4 Informational Abundance | модель EF v2.0 | Доступность информации и стоимость интеграции (VM-T03) |
| EF-C5 Perceptual Development v1.0 | модель EF v2.0; ER003 | *Amplitudo perceptionis* (§25) |
| EF-B3 Two-Channel Resistance v1.0 | модель EF v2.0 | Относительное сопротивление и проходимость (§19–20) |
| EF-Attention Conductance Framework v1.0, Glossary | модель EF v2.0 | Внимание как выбор пути (§23) |
| Studies I–V | Study I v2.1 опубликована (исправление глифов, ER011); для Studies III и IV поправки ER006, ER007 | Переоценка после v3.0 |
| EF-Topological Foundations v1.0 | Частная модель $\rho_{RD}$ | Топология сохранения организации (§14.3) |
| EF-Dynamical Systems v1.0 | Условные результаты | Переходы, устойчивость, реляционная динамика |
| EF-PHYSICAL BRIDGE v3.0 | Модель; ER012 | Часть IV настоящей редакции |
| EF-SOCIAL FOUNDATIONS v2.0 | Модель | §27 |
| EF-PRACTICE v2.0 | Прикладная модель, не терапия | Внимание, присутствие, сопротивление, расширение путей |

---

## EN (canonical edition)

## 2. Three versions of the ontology

| Version | Primary | Status |
|---|---|---|
| Corpus v2.0 (2026, DOI 10.5281/zenodo.19924326) | Distinguishability: "reality consists of distinguishabilities" (AX-A1), quantum of difference Q, set Σ, density $\rho=R_{dup}/R_{dist}$ | Published; kept as the EF v2.0 model; corrections: EF Errata v1.0 |
| Authorial document S25, 01.12.2026 (unpublished) | "Light is information"; existence independent of distinguishability; 15 authorial positions F01–F15 | Kept verbatim as a historical source |
| v3.0 | Single field *Campus*; information is field that has acquired form; *Lux* is a derived excitation | The present work |

The transition v2.0 → v3.0 is an ontological change, not a correction: distinguishability ceases to be a condition of existence and becomes a property of the interaction of specific configurations (§22). The transition S25 → v3.0 refines the primary entity: light in the physical sense is a propagating excitation of the electromagnetic field, not its source. Position F01 "Light is information" is kept in S25 unchanged; in the v3.0 branch it is replaced by N-A1.

# Appendix B. Transition from the v2.0 corpus to the v3.0 architecture

The v2.0 corpus is kept in its original versions as the EF v2.0 model; its corrections are contained in EF Errata v1.0. The tables below do not correct the corpus; they show where each element is located in v3.0 and under which conditions it remains valid. A transfer cannot be declared proved on the basis of coinciding symbols or the form of formulas. The symbol $\rho$ in quoted v2.0 formulas corresponds to $\rho_{RD}$ of the present work (§9.1).


## B.1. Concepts and symbols

| v2.0 | Meaning in v2.0 | Place in v3.0 | Condition / status |
|---|---|---|---|
| Reality $(X,\Sigma,\rho)$ | Set of distinguishabilities | *Campus* (N-A1); $(X,\Sigma,\rho)$: a particular model | Ontological change |
| $Q$ | Quantum of difference, primitive of existence | Binary test $q_i:X\to\{0,1\}$ | An encoding, not a quantum of existence (§22.1) |
| $\Sigma$ | Set of distinguishabilities of an agent | Set of realizable tests; image $h_C(E)$ | Model of perception |
| IS | Informational structure | Configuration with a preserved class $K$ | MF3-T09 |
| IA $=(\Sigma,\rho,P)$ | Informational agent | Configuration with a channel $h_C$ and a law of adaptation | Particular system |
| $\rho=R_{dup}/R_{dist}$ | Central density | $\rho_{RD}$: index of the regime of reproduction/distinction | Not the fundamental density; FR-01; Errata ER025 |
| $R_{dup}$, $R_{dist}$ | Frequencies of duplication/distinction | Frequencies of the events *Repetitio* / integration of new differences | Model quantities |
| $O_0(x)=x$, $O_1(x)=x\oplus q_{\rm new}$ | Two fundamental operations | Model operations of conservation and integration | Do not exhaust *Conservatio*, *Transformatio*, *Propagatio*; $O_0$ can change hidden variables |
| $\mathrm{Avail}(O_1)=1/(1+\rho)$ | Availability of distinction | $R_{dist}/(R_{dup}+R_{dist})$: probability of the type of the next event for independent Poisson flows | Not a measure of Layer; not to be transferred to $D$ |
| $I$ | Incoming flow of differences | Incoming flow through the channel $h_C$ | Units must be specified |
| $P$ | Conductance | *Permeabilitas* of the channel $\Pi_C$ (§20.2) | $0\le P\le1$ |
| $S=f(\rho)$ | Structural resistance | *Resistentia* $S=F(C,\mathcal E,\mathbf J)$ (§19) | Strict growth in $\rho$: a model assumption of the modules (ER003) |
| $\Delta IA=I\cdot P-S$ | Change of the agent | Scalar model $\Delta IA=I\,\Pi_C-S_C$ | Only in consistent units; the sign does not characterize the whole state |
| $\mathrm{Layer}=f(\rho)$ | Scalar scale of reality | *Stratum*: $h_C(E)$, $E/\!\sim$, $\operatorname{rank}P$ | Orientation in v2.0 is contradictory (ER013) |
| Emotion $=\partial\rho/\partial t$ | Emotion | *Emotio*$_C=\mathcal E(B_C,\dot B_C,x_C)$ | C1: EF v2.0 model |
| Past: a frozen high-density layer | Past-layer | *Vestigium*; *Praesentia*; *Repetitio* | The past is not derived from $R_{dist}=0$ |
| Informational death | $R_{dist}\to0$, $P=0$ | Conditional loss of adaptivity under a convergence law | MATH-T4 → MF3-T09 |
| Light: regime $\rho=0$ (P05) | Physical bridge | *Lux* as an excitation of the field (§17.2) | Physical bridge open (EM-H01) |
| $m_{EF}=(h/c^2)R_{dup}$ etc. (P01–P03) | Mass in the bridge | Mass: an invariant of the organization of motion (EX-09) | Bridge open; ER012 |
| $\nabla\rho$ ↔ gravity (P07) | Gravitational bridge | Not derived | Requires a physical bridge (§18.7) |
| Hilbert space, Hamiltonian (P08) | Formalism | Not transferred without operators, units, domains, self-adjointness | Open |
| Topology by Hamming threshold | Topology of Σ | Particular model of $\rho_{RD}$ | Not a topology of the universal field |

## B.2. Axioms of EF-AXIOMS v2.0

| AX v2.0 | Formulation (brief) | Place and effect in v3.0 |
|---|---|---|
| A1 | Reality consists of distinguishabilities | N-A1; distinguishability moved to AX3-T5 / §22 |
| A2 | Distinction: the only primary operation | N-A3; the exclusivity of distinction is removed |
| A3 | Binary quantum of distinguishability | Binary tests: a particular encoding |
| A4 | Informational structure IS | Class of organization and MF3-T09; microdynamics allowed |
| A5 | Informational agent IA | Particular system with a channel and a law of adaptation |
| A6 | Density $\rho=R_{dup}/R_{dist}$ | $\rho_{RD}$: regime index; $D$: candidate density of the model |
| A7 | Condition of perception (intersection) | Channel $h_C$; intersection: a particular criterion |
| A8 | Perception allows change | MF3-T12; change requires integration |
| A9 | Conductance determines integration | *Permeabilitas* of a specific channel, not of the whole dynamics |
| A10 | Equation of change of IA | $\Delta IA$: a particular scalar model |
| A11 | High density: material regime | Hypothesis; MF3-T08/T10 give no universal dependence |
| A12 | Balance of frequencies: life | Hypothesis; equality of frequencies does not mean viability |
| A13 | Low density: high adaptivity | Conditional dependence; depends on the dynamics |
| A14 | Informational death | Conditional loss of adaptivity; a convergence law is needed |
| A15 | The past as a frozen state | A frozen record: a particular regime; not a definition of the physical past |
| A16 | Operators $O_0$, $O_1$ | Model operations of different types |
| A17 | Availability of distinction | A particular index of competing events |
| A18 | Layer: a function of density | *Stratum* as the set of available responses |

## B.3. Inference rules R1–R4

| Rule | Condition of preservation in v3.0 |
|---|---|
| R1 | A realizable channel and sensitivity; possibility, not necessity, of change |
| R2 | Fixed positive $R_{dist}$ |
| R3 | Only absence of change through the given channel; does not exclude other actions |
| R4 | $IP=S$: stationarity of the scalar index; stability requires MF3-T09 |

## B.4. Theorems of EF-MATH FOUNDATIONS v2.0

| Theorem v2.0 | Problem found | Replacement in v3.0 |
|---|---|---|
| T1 Perception–Change Compatibility | $I=0$ implies $\Delta IA=-S<0$, not impossibility of change | Conditional statement about the channel and integration: MF3-T11, MF3-T12; $\Delta IA>0\iff IP>S$ |
| T2 Density–Matter Correspondence | $\rho_{RD}\to\infty$ does not imply $R_{dist}\to0$ (counterexample $R_{dup}=n^2,R_{dist}=n$; ER008) | Distinction of density and stability: MF3-T04, T08–T10; the material bridge is open |
| T3 The Past as a High-Density Layer | $R_{dist}=0$ guarantees neither $I=0$ nor frozenness | Invariance of a record (MF3-T09), *Vestigium*; the past is not derived |
| T4 Informational Death | Monotonic decrease does not prove stabilization | Convergence condition (MF3-T09) |
| T5 Evolutionary Expansion | Growth of the availability of distinction does not prove growth of complexity | Conditional widening of possibilities (MF3-T12) + integration |

## B.5. Theorems of EF-PREPRINT v2.0

| Theorem | Original basis | What is needed in v3.0 |
|---|---|---|
| T1 Perception | AX-A7–A10 | Distinction of perception, integration and change (§22.1) |
| T2 Density and inertness | AX-A6, A11, A14 | A law of dynamic stability (§14) |
| T3 Gravity | Physical Bridge P1–P3 | Physical justification of the connection between distribution and gravity |
| T4 Black hole | AX-A6, A14; PP-A10 | Derivation of the conditions of horizon formation |
| T5 Emotion | PP-A6 | A model of perceived balance (§26) and empirical testing |
| T6 Evolution | AX-A6, A16–A17 | A law of integration and preservation of new possibilities |
| T7 Social power | AX-A6, A7, R1 | A model of inter-agent influence (§27.4) |

## B.6. The fifteen positions of S25 in the v3.0 architecture

| S25 | Position | Place in v3.0 |
|---|---|---|
| F01 | Light is information | Replaced by N-A1 in the v3.0 branch; S25 kept verbatim |
| F02 | Motion and density: fundamental characteristics | N-A2 |
| F03 | Information is conserved, propagates, transforms | N-A3 |
| F04 | Propagation within a structure gives rise to densification | Refined formulation (§14.8); FR-04, MF3-T10, EX-08; the original kept in S25 |
| F05 | Change of density changes the character of motion | MF3-T05, FR-05; the sign is not universal (§11.2) |
| F06 | Configuration: a local organization of the common field | N-A1, §5 |
| F07 | Configuration and environment: one ontological basis | §19, §20 |
| F08 | Interaction changes organization and the conditions of propagation | §19, EM-H03, MF3-T02 |
| F09 | The result depends on structure and capacity | *Permeabilitas*, MF3-T13, EX-01 |
| F10 | Preservation of form is determined by compatibility | MF3-T09, EX-03, §15 |
| F11 | Critical densification can lead to loss of form | MF3-T10, EX-08, KS threshold |
| F12 | Rhythm organizes repeating motions and synchronizes | §12.3 (eigenvalues $-1$, $e^{i\theta}$); synchronization requires a coupling mechanism |
| F13 | Time is derived | §6 |
| F14 | Distinguishability is determined by interaction; existence is independent of it | §22, MF3-T11 |
| F15 | The regularities apply independently of scale | U-H01–U-H03, U-T01–U-T03 |

## B.7. Applied and accompanying modules

The applied modules remain EF v2.0 models with the corrections of EF Errata v1.0. Their reassessment in the v3.0 architecture is a separate task.

| Module | Current status | Direction of the next generation |
|---|---|---|
| EF-C1 Emotion Dynamics v1.0 | EF v2.0 model; ER002, ER003 | *Emotio* as an experienced shift and an indicator of interaction (§26) |
| EF-C2 Informational Paralysis v1.0 | EF v2.0 model | Narrowing of $\Gamma$ and repetition of configurations ($\pi\to0$) |
| EF-C3 Relational Fields v1.0 | EF v2.0 model; ER004 | Compatibility, *Conflictus*, mutual transformation |
| EF-C4 Informational Abundance | EF v2.0 model | Availability of information and cost of integration (VM-T03) |
| EF-C5 Perceptual Development v1.0 | EF v2.0 model; ER003 | *Amplitudo perceptionis* (§25) |
| EF-B3 Two-Channel Resistance v1.0 | EF v2.0 model | Relative resistance and permeability (§19–20) |
| EF-Attention Conductance Framework v1.0, Glossary | EF v2.0 model | Attention as choice of path (§23) |
| Studies I–V | Study I v2.1 published (correction of glyphs, ER011); corrections ER006, ER007 for Studies III and IV | Reassessment after v3.0 |
| EF-Topological Foundations v1.0 | Particular model of $\rho_{RD}$ | Topology of the persistence of organization (§14.3) |
| EF-Dynamical Systems v1.0 | Conditional results | Transitions, stability, relational dynamics |
| EF-PHYSICAL BRIDGE v3.0 | Model; ER012 | Part IV of the present version |
| EF-SOCIAL FOUNDATIONS v2.0 | Model | §27 |
| EF-PRACTICE v2.0 | Applied model, not therapy | Attention, presence, resistance, widening of paths |
