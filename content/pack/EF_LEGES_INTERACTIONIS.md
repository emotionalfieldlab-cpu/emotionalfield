# EF_LEGES_INTERACTIONIS: архитектура принципов взаимодействия / architecture of interaction principles

Источник: EF Foundations v3.0 (RU и EN, научно эквивалентные редакции). Текст ниже воспроизводит канонический текст дословно; номера разделов (§) совпадают в обеих редакциях. Метки статусов: RU [АО], [ОП], [МД], [Т], [ВЭ✓], [ВЭ≠], [Ф], [ГП], [ОВ], [ГР] = EN [ONT], [DEF], [MA], [T], [CE✓], [CE≠], [FACT], [HYP], [OQ], [SL].

---

## RU (каноническая редакция)

# Часть VIII. Leges Interactionis: общие принципы взаимодействия и динамики организации поля

## 28. Leges Interactionis

Части I–VII ввели поле, его характеристики, конфигурации, среду, восприятие и коллективную реальность по отдельности. Эта часть связывает их в одну причинную архитектуру: организация поля определяет доступные взаимодействия; взаимодействия трансформируют организацию поля; трансформированная организация определяет доступность последующих взаимодействий. Универсальность здесь означает сохранение принципа при любой форме конфигурации, а не одинаковость физических, биологических или социальных механизмов. Конкретные уравнения задаются для классов систем; общим остаётся способ их связи.

### 28.1. Основания взаимодействия

**[АО] Concordantia.** Доступность взаимодействия определяется соответствием состава и организации локального поля составу и внутренней организации воспринимающей конфигурации. Соответствие не требует подобия и может формироваться посредством промежуточных конфигураций.

**[АО] Interactio.** Взаимодействие конфигураций представляет собой процесс взаимного изменения локальной и общей организации единого поля. Результат взаимодействия способен изменять не только организацию участвующих конфигураций, но и проходимость поля, структуру и множество возможных последующих взаимодействий.

**[АО] Принцип рекурсивной трансформации поля.** Конфигурация воспринимает доступную ей организацию поля, трансформирует её посредством собственной организации и посредством исходящего взаимодействия изменяет общее поле. Изменённое поле становится условием последующих взаимодействий, способных поддерживать, расширять, ограничивать или разрушать существующие организации.

**[АО] Цель EF.** Целью EF является установление универсальных принципов организации и взаимодействия поля, а не выведение одинаковых физических или математических уравнений для всех классов конфигураций. Конкретные механизмы взаимодействия определяются составом, структурой и динамикой соответствующих конфигураций. **[ГП]** Универсальность принципов остаётся исследовательской гипотезой до выполнения критериев межуровневой проверки (§30).

**[ГР]** Отсутствие восприятия через данный канал не освобождает конфигурацию от физического воздействия через другие каналы: доступность восприятия, физическое воздействие и интеграция различаются (§22.1).

### 28.2. Множество доступных преобразований

**[ОП]** Пусть $\Phi$ есть состояние поля в модели, $\{T_a\}_{a\in\mathcal I}$ есть семейство преобразований с множеством индексов $\mathcal I$, а $\operatorname{Dom}(T_a)$ есть условия, при которых преобразование $a$ возможно. Множество доступных взаимодействий
$$\Gamma(\Phi)=\{a:\ \Phi\in\operatorname{Dom}(T_a)\}.$$
Осуществлённое взаимодействие даёт $\Phi'=T_a(\Phi)$ и вместе с ним новое множество $\Gamma(\Phi')$. Изменение пространства возможностей
для конечного $\mathcal I$ измеряется числом
$$\Delta G=|\Gamma(\Phi')\setminus\Gamma(\Phi)|-|\Gamma(\Phi)\setminus\Gamma(\Phi')|.$$
Для бесконечного $\mathcal I$ разность мощностей может быть не определена; тогда вместо $|\cdot|$ используется конечная мера $\nu$ на $\mathcal I$, заданная в модели. Независимо от способа измерения включения множеств разделяют три режима: сохранение ($\Gamma(\Phi')=\Gamma(\Phi)$), расширение (появились новые возможности) и сужение (часть возможностей исчезла); возможен смешанный режим.

**[МД] Рекурсивная динамика.**
$$\Phi_n\ \longrightarrow\ \Gamma(\Phi_n)\ \longrightarrow\ T_{a_n}\ \longrightarrow\ \Phi_{n+1},\qquad a_n\in\Gamma(\Phi_n),$$
где $n$ есть номер преобразования, а не фундаментальное время (§6, теорема об устранимости глобального шага). Это формальная запись принципа рекурсивной трансформации: одно событие меняет и актуальную организацию, и множество возможных следующих событий.

**[ГР] Условие некруговости.** Условия $\operatorname{Dom}(T_a)$ задаются до наблюдения результата: через физические свойства, совместимость протоколов, ресурсы или иные независимо проверяемые характеристики. Если доступность выводится из того, что взаимодействие состоялось, формализация становится круговой.

### 28.3. Структурное соответствие

**[МД] Канальная модель.** Пусть $S_A^{\rm out}$ есть множество форм, которые конфигурация $A$ способна выдавать по рассматриваемому каналу, а $S_B^{\rm in}$ есть множество форм, которые $B$ способна принять.

**[Т] Необходимое условие.** В модели непосредственной передачи взаимодействие $A\to B$ по каналу возможно только при $S_A^{\rm out}\cap S_B^{\rm in}\ne\varnothing$. При наличии пути передачи, ресурсов и остальных условий протокола это условие становится достаточным. *Доказательство:* по определению канальной модели переданная форма принадлежит $S_A^{\rm out}$ и должна принадлежать $S_B^{\rm in}$. ∎

**[Т] Посредник.** Если $M$ преобразует принятые формы, то взаимодействие $A\to M\to B$ возможно при $S_A^{\rm out}\cap S_M^{\rm in}\ne\varnothing$ и $M(S_A^{\rm out}\cap S_M^{\rm in})\cap S_B^{\rm in}\ne\varnothing$, даже если $S_A^{\rm out}\cap S_B^{\rm in}=\varnothing$. ∎ Соответствие может существовать изначально или создаваться трансформацией одной из конфигураций, среды или промежуточной организации (переводчик, браузер, языковая модель как интерфейс к вычислительным системам; [ГП], иллюстрация).

**[ОП]** Для взаимодействия не требуется соответствие всей организации двух конфигураций; достаточно соответствия тех частей организации, которые участвуют в конкретном взаимодействии. Так совместимые протоколы связывают компьютеры разного внутреннего устройства [Ф].

**[ОВ]** Количественная мера степени структурного соответствия, определяемая независимо от исхода, построена только для канальных моделей; её общий вид относится к программе (ОВ-05′, §30).

### 28.4. Возникновение возможностей при изменении отношений

**[Т] Эффект соединения.** Пусть две сети из $n$ и $m$ элементов связны внутри себя и не связаны между собой. Добавление одного двустороннего совместимого канала между ними увеличивает число достижимых неупорядоченных пар ровно на $nm$, без добавления элементов. *Доказательство:* после соединения достижима любая пара из разных сетей; до соединения таких пар не было; пары внутри сетей не изменились. ∎ Разрыв канала уничтожает те же $nm$ пар. Достижимость по сети ещё не означает смысловой совместимости и достаточной пропускной способности.

**[Т] Достижимость и инвариант при парных преобразованиях.** Пусть $N$ бинарных элементов являются вершинами графа, и допустимое преобразование одновременно переворачивает оба элемента любого ребра. Из состояния $0$ достижимы ровно те состояния, у которых в каждой компоненте связности графа чётное число единиц; их $2^{N-c}$, где $c$ есть число компонент. *Доказательство:* векторы рёбер $e_i+e_j$ над полем $\mathbb F_2$ порождают пространство векторов с чётной суммой в каждой компоненте; его размерность равна рангу матрицы инцидентности над $\mathbb F_2$, то есть $N-c$. ∎ Чётность каждой компоненты является инвариантом этого класса трансформаций, а число достижимых организаций определяется не числом элементов, а структурой связей. Полный перебор всех 1099 простых графов на 1–5 вершинах совпадает с формулой [ВЭ✓].

**[ОП] Генеративный потенциал.** Для конечных множеств результатов $\mathcal R_0$ (до изменения организации) и $\mathcal R_1$ (после него, при сопоставимых ресурсах и горизонте)
$$G_{\rm new}=|\mathcal R_1\setminus\mathcal R_0|,$$
а пороговый вариант $G_q$ есть число целевых форм, достижимых с надёжностью не ниже $q$.

**[ВЭ✓] Немонотонность генеративного потенциала.** Три бинарных элемента $s_i\in\{-1,1\}$ со связью $K$ и стационарным распределением $\propto e^{K\sum_{i<j}s_is_j+h\sum s_i}$; динамика Глаубера (обновление одного случайного элемента, обратимая цепь); управляющее воздействие $h=\pm0{,}5$; цель: большинство элементов в заданном знаке с надёжностью не ниже $0{,}9$ через 50 шагов из худшего начального состояния. Организация измеряется как $D_{\rm str}=3-H$ бит при $h=0$. Точное вычисление:

| $K$ | 0 | 0,2 | 0,4 | 0,5 | 0,6 | 0,8 | 1 | 2 | 4 |
|---|---|---|---|---|---|---|---|---|---|
| $D_{\rm str}$, бит | 0 | 0,106 | 0,446 | 0,675 | 0,912 | 1,331 | 1,622 | 1,987 | 2,000 |
| Надёжность из худшего состояния | 0,822 | 0,866 | 0,903 | 0,915 | 0,920 | 0,862 | 0,657 | 0,022 | $7\cdot10^{-6}$ |
| $G_{0{,}9}$ | 0 | 0 | 2 | 2 | 2 | 0 | 0 | 0 | 0 |

Без организации форма не удерживается; при умеренной организации достижимы обе целевые формы; при чрезмерной организации система застревает в достигнутом состоянии и перестаёт откликаться на воздействие.

**[ГП] Уплотнение и пространство возможностей (положение автора).** Структурное уплотнение на одном уровне организации способно расширять пространство возможностей на другом; чрезмерное уплотнение может его сокращать. Модель выше подтверждает немонотонность в одном классе; иллюстрации: общий протокол ограничивает разнообразие способов передачи данных и тем создаёт глобальную сеть; генетический код, язык и социальные нормы требуют проверки по классам (§30).

### 28.5. Взаимное воспроизводство конфигурации и среды

**[ГП] Принцип взаимного поддержания.** Организация сохраняется и распространяется, если поддерживающие её процессы превосходят ослабляющие. Конфигурация способна формировать среду, которая обеспечивает её дальнейшее сохранение и распространение. Ниже приведены три модели; каждая даёт собственный порог, и пороги не отождествляются вне условий своих моделей.

**[Т] Линейная модель начального роста.** Для распространённости организации $x$ и поддерживающей среды $y$
$$x_{n+1}=ax_n+by_n,\qquad y_{n+1}=cx_n+dy_n,\qquad 0\le a,d<1,\ b,c>0,$$
малые положительные возмущения растут тогда и только тогда, когда
$$bc>(1-a)(1-d).$$
*Доказательство:* характеристический многочлен $p(\lambda)=(\lambda-a)(\lambda-d)-bc$; доминирующий корень Перрона больше $\max(a,d)$, а $p$ возрастает на $[\max(a,d),\infty)$, поэтому корень больше 1 тогда и только тогда, когда $p(1)=(1-a)(1-d)-bc<0$. ∎ Две организации, каждая из которых по отдельности ослабевает, совместно образуют растущую систему. *Пример:* $a=0{,}6$, $d=0{,}7$, $b=0{,}5$, $c=0{,}4$: $bc=0{,}20>0{,}12$, коэффициент роста $1{,}1$ за цикл [ВЭ✓].

**[Т] Модель взаимного поддержания.** Для двух компонент $x,y\in[0,1]$ с внешним ресурсом $r$
$$\dot x=ary(1-x)-dx,\qquad \dot y=brx(1-y)-ey$$
ненулевое равновесие существует и нулевое состояние неустойчиво тогда и только тогда, когда $(ar)(br)>de$. Равновесие
$$x^*=\frac{a b r^2-de}{br(ar+d)},\qquad y^*=\frac{abr^2-de}{ar(br+e)}.$$
*Доказательство:* матрица линеаризации в нуле $\begin{pmatrix}-d&ar\\ br&-e\end{pmatrix}$ имеет отрицательный след и определитель $de-abr^2$; подстановка проверяет равновесие. ∎ При $a=b=2$, $d=e=1$ порог $r=0{,}5$. Ниже порога организация исчезает при любом начальном состоянии. Выше порога численно проверено восстановление после повреждения одной компоненты (одна из компонент обнулена, другая сохранена) и после симметричного повреждения; полное уничтожение обеих компонент необратимо, так как нулевое состояние является равновесием [ВЭ✓]. Для симметричной траектории $x(0)=y(0)$ динамика сводится к логистической с показателем $2r-1$, и время роста от 10% до 90% равновесного уровня равно $\ln81/(2r-1)$ [Т]; при несимметричном повреждении эта формула не применяется.

**[Т] Модель с изменяемой проходимостью.** Для проникновения организации $x$ и проходимости среды для неё $p$
$$\dot x=\beta px(1-x)-\delta x,\qquad \dot p=\alpha x(1-p)-\gamma p,\qquad \beta>\delta>0,\ \gamma>0,$$
ненулевые равновесия существуют тогда и только тогда, когда
$$\alpha\ge\alpha_{\rm crit}=\frac{4\delta\gamma\beta}{(\beta-\delta)^2}.$$
Различаются три случая: при $\alpha<\alpha_{\rm crit}$ ненулевых равновесий нет; при $\alpha=\alpha_{\rm crit}$ существует одно вырожденное равновесие $x^*=(1-\delta/\beta)/2$ (седло-узел, определитель матрицы линеаризации равен нулю); при $\alpha>\alpha_{\rm crit}$ существуют два равновесия $0<x_-<x_+<1$, из которых $x_+$ асимптотически устойчиво, а $x_-$ является седлом.
*Доказательство:* из $\dot p=0$ следует $p^*=\alpha x^*/(\alpha x^*+\gamma)$; подстановка в $\dot x=0$ даёт $f(x^*)=0$, где $f(x)=x^2-(1-\delta/\beta)x+\delta\gamma/(\alpha\beta)$; действительные корни существуют при неотрицательном дискриминанте, а сумма корней $1-\delta/\beta\in(0,1)$ и положительное произведение помещают их в $(0,1)$. В ненулевом равновесии $\beta p^*(1-x^*)=\delta$, поэтому матрица линеаризации равна $\begin{pmatrix}-\beta p^*x^*&\beta x^*(1-x^*)\\ \alpha(1-p^*)&-(\alpha x^*+\gamma)\end{pmatrix}$, её след отрицателен, а определитель равен $-x^*(\alpha x^*+\gamma)\,h'(x^*)$, где $h(x)=\beta\frac{\alpha x}{\alpha x+\gamma}(1-x)-\delta$ и $h(x)(\alpha x+\gamma)=-\alpha\beta f(x)$. Функция $h$ положительна между корнями $f$ и отрицательна вне их, поэтому $h'(x_+)<0$ (определитель положителен, равновесие устойчиво), $h'(x_-)>0$ (определитель отрицателен, седло), а в двойном корне $h'=0$. ∎ Нулевое состояние остаётся устойчивым (собственные значения $-\delta$, $-\gamma$), поэтому строго выше порога система бистабильна: одна и та же форма исчезает в малопроходимой среде и закрепляется в проходимой; на самом пороге бистабильности нет. *Пример:* $\beta=1$, $\delta=0{,}2$, $\gamma=0{,}1$, $\alpha=0{,}8$ ($\alpha_{\rm crit}=0{,}125$), начальное проникновение $0{,}025$: при начальной проходимости $0{,}05$ форма исчезает, при $0{,}5$ устанавливается $x=0{,}767$, $p=0{,}860$ [ВЭ✓]. Проверка порога на 2000 случайных наборах параметров без исключений.

**[ГР]** Все три модели являются условными; коэффициенты введены как допущения; самоподдержание не означает независимости от энергии, вещества и других ресурсов. Применение к интернету, электронной торговле, ИИ, лесу и водному циклу, языку, семейным и социальным нормам требует оценки параметров обратной связи для каждой системы (ОВ-15, ОВ-17).

### 28.6. Избирательность, потребность и сохранение идентичности

**[Т] Избирательность взаимодействия как условие существования.** Пусть конфигурация встречает полезные воздействия с долей $q$ и вредные с долей $1-q$, принимает полезные с вероятностью $\alpha$ и вредные с вероятностью $\beta$, а различение стоит $c$. При логистическом восстановлении $\dot z=\lambda z-gz^2$ с $g=bq\alpha$ и $\lambda=bq\alpha-\delta-d(1-q)\beta-c$ ненулевое состояние существует при $\lambda>0$. Для различителя точности $s$ ($\alpha=s$, $\beta=1-s$) это выполняется тогда и только тогда, когда
$$s>s^*=\frac{\delta+c+d(1-q)}{bq+d(1-q)}.$$
При $q=0{,}4$, $b=4$, $d=3$, $\delta=1$, $c=0{,}1$ порог $s^*=0{,}85$; без различения ($\alpha=\beta$) при этих параметрах существование невозможно при любом уровне взаимодействия; в однородно благоприятной среде слепое взаимодействие может быть достаточным [ВЭ✓]. Это модельное основание принципа *Perceptio*: избирательность доступа является условием сохранения организации в смешанной среде.

**[ОП] Потребность.** Для конфигурации в состоянии $x$ с функцией потерь $L$ и множеством действий $\mathcal U$ потребность в действии $u$ есть рост минимальных потерь при исключении $u$:
$$N_u(x)=\min_{v\in\mathcal U\setminus\{u\}}L(x,v)-\min_{v\in\mathcal U}L(x,v)\ \ge0.$$
**[Т]** $N_u\ge0$ всегда; равные дефициты не означают равной потребности, если существует заменяющее действие с тем же результатом. ∎ Направленность движения определяется не дефицитом самим по себе, а различием доступных путей.

**[Т] Инвестиция в будущую жизнеспособность.** Если расширение организации удаётся с вероятностью $s$, приводит к гибели с вероятностью $d$, а иначе возвращает к исходному состоянию, и будущая среда требует новой организации с вероятностью $p$, то расширение повышает вероятность сохранения тогда и только тогда, когда $p>d/(s+d)$. *Доказательство:* разность вероятностей сохранения равна $sp-d(1-p)$. ∎ Проверено на 23 331 сочетании параметров [ВЭ✓].

**[ВЭ✓] Идентичность не локализована в одном элементе.** В конечной модели с двумя функциональными каналами и нейтральным признаком разбиение состояний по наблюдаемой жизнеспособности под всеми воздействиями (бисимуляция) различает только функциональные каналы; минимальные достаточные наборы элементов не пересекаются. Функциональная идентичность есть свойство организации, а не отдельного элемента.

**[Ф] Иерархическая надёжность.** Если ошибки трёх составляющих элементов независимы и каждая происходит с вероятностью $p$, повторение с голосованием большинства снижает вероятность ошибки уровня с $p$ до $3p^2-2p^3$; при независимости ошибок на каждом уровне и $p=0{,}1$ вероятность ошибки после четырёх уровней повторения равна $7{,}6\cdot10^{-10}$ при $3^4=81$ физическом элементе. Это классический результат теории кодирования [@shannon1948]; в EF он иллюстрирует, как локальное ограничение вариативности создаёт надёжность более высокого уровня.

### 28.7. Реестр принципов EF

Реестр связывает принципы с уровнями архитектуры, статусом, математическим основанием, границами и критерием проверки. Статус принципа не сильнее самого слабого из его оснований (раздел «Статусы утверждений»).

| Уровень | Принцип | Статус | Основание | Границы применимости | Критерий проверки |
|---|---|---|---|---|---|
| Первичная сущность | *Campus* (N-A1) | [АО] | Модель $X$ с мерами (§9.1) | Модель не есть само поле | Не проверяется; основание |
| Характеристики | *Densitas* (N-A2) | [АО]; меры [ОП] | $D$, $D_{\rm str}$, $d_{\rm str}$ (§10) | Относительно канала $C$ | Межуровневая калибровка (П-1) |
| Характеристики | *Velocitas* (N-A2) | [АО]; [Т] | $v_{A\mid B}=dA/dB$ (§6), MF3-T05 | Эталонный процесс задан | Физический мост (ОВ-01) |
| Процессы | *Conservatio* (N-A3) | [АО]; [Т] в классах | MF3-T03, T06, T09; §28.4 | Сохраняется поле, а не форма | Инварианты класса |
| Процессы | *Transformatio* | [Т] в моделях | MF3-T01, T02 | Композиция задана | По классам |
| Процессы | *Propagatio* | [Т] | §11.4, FR-02, §27.7 | Локальные правила | Скорость фронта |
| Основания взаимодействия | *Concordantia* | [АО]; [Т] в канальной модели | §28.3 | $S^{\rm out}$, $S^{\rm in}$ заданы заранее | ОВ-05′ |
| Основания взаимодействия | *Interactio* | [АО] | §28.2, связанные системы | Механизмы по классам | ОВ-15, ОВ-17 |
| Доступность | *Perceptio* | [Т] | MF3-T11, T12, §28.6 | Модель канала | ОВ-11 |
| Доступность | *Permeabilitas* | [МД]; [Т] | §20.2, §28.5 | Условия (а)–(в) | ОВ-10 |
| Доступность | *Resistentia* | [ОП]; [Т] | §19–21, MF3-T13 | Относительно процесса | ОВ-10 |
| Изменение организации | *Integratio* | [ОП]; [Т] | §27.6 | Модель MF3-T10 | ОВ-17 |
| Изменение организации | *Influentia* | [ГП]; [Т] в модели | §27.5 | $K=2^{2D_{\rm str}}$ допущено | ОВ-17 |
| Сохранение организации | *Aequilibrium* | [АО]; [Т] | §15, AX3-T6, §28.6 | Класс $\mathcal K_C$ задан | ОВ-09 |
| Сохранение организации | *Stabilitas* | [Т] | MF3-T09, §14 | Сжатие $q<1$ | По классам |
| Новые возможности | *Generatio* | [ОП]; [ВЭ✓] | §28.4 | Конечные множества | ОВ-08 |
| Новые возможности | Расширение и сужение $\Gamma$ | [ОП]; [Т] | §28.2, §28.4 | Условия доступности заданы | ОВ-08 |
| Общая динамика | Рекурсивная трансформация поля | [АО]; [Т] в моделях | §28.2, §28.5, CS-T1 | Пороги не переносятся между моделями | ОВ-15, ОВ-17 |
| Общая цель | Универсальность принципов | [ГП] | Реестр в целом | Не тождество уравнений | Межуровневая проверка (§30) |

**[ГР]** Восемь производных принципов (*Perceptio*, *Integratio*, *Influentia*, *Permeabilitas*, *Resistentia*, *Aequilibrium*, *Generatio*, *Stabilitas*) являются систематизацией результатов этой работы, а не восемью эмпирически установленными законами. Математическая истинность теоремы, применимость её допущений к конкретной системе и универсальность принципа для всей реальности являются тремя разными вопросами.

---

## EN (canonical edition)

# Part VIII. Leges Interactionis: general principles of interaction and of the dynamics of the organization of the field



## 28. Leges Interactionis

Parts I–VII introduced the field, its characteristics, configurations, environment, perception and collective reality separately. This part connects them into one causal architecture: the organization of the field determines the available interactions; interactions transform the organization of the field; the transformed organization determines the accessibility of subsequent interactions. Universality here means the preservation of a principle for any form of configuration, not the sameness of physical, biological or social mechanisms. Specific equations are given for classes of systems; what is common is the way they are connected.

### 28.1. Foundations of interaction

**[ONT] Concordantia.** The accessibility of interaction is determined by the correspondence of the composition and organization of the local field to the composition and internal organization of the perceiving configuration. Correspondence does not require similarity and can be formed by means of intermediate configurations.

**[ONT] Interactio.** Interaction of configurations is a process of mutual change of the local and general organization of the single field. The result of interaction can change not only the organization of the participating configurations but also the permeability of the field, its structure and the set of possible subsequent interactions.

**[ONT] Principle of recursive transformation of the field.** A configuration perceives the organization of the field accessible to it, transforms it by means of its own organization and changes the general field through outgoing interaction. The changed field becomes a condition of subsequent interactions, which can support, widen, restrict or destroy existing organizations.

**[ONT] Goal of EF.** The goal of EF is to establish universal principles of the organization and interaction of the field, not to derive identical physical or mathematical equations for all classes of configurations. The specific mechanisms of interaction are determined by the composition, structure and dynamics of the corresponding configurations. **[HYP]** The universality of the principles remains a research hypothesis until the criteria of cross-level testing are met (§30).

**[SL]** The absence of perception through a given channel does not exempt a configuration from physical action through other channels: accessibility to perception, physical action and integration are different (§22.1).

### 28.2. The set of available transformations

**[DEF]** Let $\Phi$ be the state of the field in a model, $\{T_a\}_{a\in\mathcal I}$ a family of transformations with index set $\mathcal I$, and $\operatorname{Dom}(T_a)$ the conditions under which the transformation $a$ is possible. The set of available interactions is
$$\Gamma(\Phi)=\{a:\ \Phi\in\operatorname{Dom}(T_a)\}.$$
An interaction that takes place gives $\Phi'=T_a(\Phi)$ and with it a new set $\Gamma(\Phi')$. For finite $\mathcal I$ the change of the space of possibilities is measured by the number
$$\Delta G=|\Gamma(\Phi')\setminus\Gamma(\Phi)|-|\Gamma(\Phi)\setminus\Gamma(\Phi')|.$$
For infinite $\mathcal I$ the difference of cardinalities may be undefined; then a finite measure $\nu$ on $\mathcal I$, specified in the model, is used instead of $|\cdot|$. Independently of the way of measuring, set inclusions separate three regimes: preservation ($\Gamma(\Phi')=\Gamma(\Phi)$), widening (new possibilities have appeared) and narrowing (some possibilities have disappeared); a mixed regime is possible.

**[MA] Recursive dynamics.**
$$\Phi_n\ \longrightarrow\ \Gamma(\Phi_n)\ \longrightarrow\ T_{a_n}\ \longrightarrow\ \Phi_{n+1},\qquad a_n\in\Gamma(\Phi_n),$$
where $n$ is the number of a transformation, not fundamental time (§6, theorem on the removability of the global step). This is the formal notation of the principle of recursive transformation: one event changes both the current organization and the set of possible next events.

**[SL] Non-circularity condition.** The conditions $\operatorname{Dom}(T_a)$ are specified before the result is observed: through physical properties, compatibility of protocols, resources or other independently testable characteristics. If accessibility is derived from the fact that the interaction took place, the formalization becomes circular.

### 28.3. Structural correspondence

**[MA] Channel model.** Let $S_A^{\rm out}$ be the set of forms that a configuration $A$ is able to emit through the channel considered, and $S_B^{\rm in}$ the set of forms that $B$ is able to accept.

**[T] Necessary condition.** In a model of direct transmission, the interaction $A\to B$ through the channel is possible only if $S_A^{\rm out}\cap S_B^{\rm in}\ne\varnothing$. Given a transmission path, resources and the other conditions of the protocol, this condition becomes sufficient. *Proof:* by the definition of the channel model, the transmitted form belongs to $S_A^{\rm out}$ and must belong to $S_B^{\rm in}$. ∎

**[T] Mediator.** If $M$ transforms the forms it accepts, the interaction $A\to M\to B$ is possible when $S_A^{\rm out}\cap S_M^{\rm in}\ne\varnothing$ and $M(S_A^{\rm out}\cap S_M^{\rm in})\cap S_B^{\rm in}\ne\varnothing$, even if $S_A^{\rm out}\cap S_B^{\rm in}=\varnothing$. ∎ Correspondence can exist from the start or be created by a transformation of one of the configurations, of the environment or of an intermediate organization (a translator, a browser, a language model as an interface to computational systems; [HYP], illustration).

**[DEF]** Interaction does not require correspondence of the whole organization of two configurations; correspondence of those parts of the organization that take part in the specific interaction is sufficient. In this way compatible protocols connect computers of different internal construction [FACT].

**[OQ]** A quantitative measure of the degree of structural correspondence, defined independently of the outcome, has been constructed only for channel models; its general form belongs to the programme (OQ-05′, §30).

### 28.4. Emergence of possibilities through changed relations

**[T] Connection effect.** Let two networks of $n$ and $m$ elements be connected within themselves and not connected with each other. Adding one two-way compatible channel between them increases the number of reachable unordered pairs by exactly $nm$, without adding elements. *Proof:* after connection any pair from different networks is reachable; before connection there were no such pairs; pairs within the networks have not changed. ∎ Breaking the channel destroys the same $nm$ pairs. Reachability through the network does not yet mean semantic compatibility and sufficient capacity.

**[T] Reachability and invariant under pair transformations.** Let $N$ binary elements be the vertices of a graph, and let an admissible transformation flip both elements of any edge simultaneously. From state $0$ exactly those states are reachable that have an even number of ones in each connected component of the graph; there are $2^{N-c}$ of them, where $c$ is the number of components. *Proof:* the edge vectors $e_i+e_j$ over the field $\mathbb F_2$ generate the space of vectors with even sum in each component; its dimension equals the rank of the incidence matrix over $\mathbb F_2$, that is, $N-c$. ∎ The parity of each component is an invariant of this class of transformations, and the number of reachable organizations is determined not by the number of elements but by the structure of links. Exhaustive enumeration of all 1099 simple graphs on 1–5 vertices agrees with the formula [CE✓].

**[DEF] Generative potential.** For finite sets of results $\mathcal R_0$ (before the change of organization) and $\mathcal R_1$ (after it, with comparable resources and horizon)
$$G_{\rm new}=|\mathcal R_1\setminus\mathcal R_0|,$$
and the threshold variant $G_q$ is the number of target forms reachable with reliability at least $q$.

**[CE✓] Non-monotonicity of generative potential.** Three binary elements $s_i\in\{-1,1\}$ with coupling $K$ and stationary distribution $\propto e^{K\sum_{i<j}s_is_j+h\sum s_i}$; Glauber dynamics (update of one random element, reversible chain); control action $h=\pm0.5$; goal: a majority of elements with a given sign with reliability at least $0.9$ after 50 steps from the worst initial state. Organization is measured as $D_{\rm str}=3-H$ bits at $h=0$. Exact computation:

| $K$ | 0 | 0.2 | 0.4 | 0.5 | 0.6 | 0.8 | 1 | 2 | 4 |
|---|---|---|---|---|---|---|---|---|---|
| $D_{\rm str}$, bits | 0 | 0.106 | 0.446 | 0.675 | 0.912 | 1.331 | 1.622 | 1.987 | 2.000 |
| Reliability from the worst state | 0.822 | 0.866 | 0.903 | 0.915 | 0.920 | 0.862 | 0.657 | 0.022 | $7\cdot10^{-6}$ |
| $G_{0.9}$ | 0 | 0 | 2 | 2 | 2 | 0 | 0 | 0 | 0 |

Without organization the form is not held; with moderate organization both target forms are reachable; with excessive organization the system gets stuck in the state reached and stops responding to action.

**[HYP] Densification and the space of possibilities (position of the author).** Structural densification at one level of organization can widen the space of possibilities at another; excessive densification can reduce it. The model above confirms non-monotonicity in one class; illustrations: a common protocol restricts the diversity of ways of transmitting data and thereby creates a global network; the genetic code, language and social norms require testing by class (§30).

### 28.5. Mutual reproduction of a configuration and its environment

**[HYP] Principle of mutual maintenance.** An organization persists and propagates if the processes supporting it exceed the weakening ones. A configuration is able to form an environment that ensures its further persistence and propagation. Three models are given below; each gives its own threshold, and the thresholds are not identified outside the conditions of their models.

**[T] Linear model of initial growth.** For the prevalence of an organization $x$ and the supporting environment $y$
$$x_{n+1}=ax_n+by_n,\qquad y_{n+1}=cx_n+dy_n,\qquad 0\le a,d<1,\ b,c>0,$$
small positive perturbations grow if and only if
$$bc>(1-a)(1-d).$$
*Proof:* the characteristic polynomial is $p(\lambda)=(\lambda-a)(\lambda-d)-bc$; the dominant Perron root is greater than $\max(a,d)$, and $p$ increases on $[\max(a,d),\infty)$, so the root is greater than 1 if and only if $p(1)=(1-a)(1-d)-bc<0$. ∎ Two organizations, each of which weakens on its own, together form a growing system. *Example:* $a=0.6$, $d=0.7$, $b=0.5$, $c=0.4$: $bc=0.20>0.12$, growth factor $1.1$ per cycle [CE✓].

**[T] Model of mutual maintenance.** For two components $x,y\in[0,1]$ with an external resource $r$
$$\dot x=ary(1-x)-dx,\qquad \dot y=brx(1-y)-ey$$
a non-zero equilibrium exists and the zero state is unstable if and only if $(ar)(br)>de$. The equilibrium is
$$x^*=\frac{a b r^2-de}{br(ar+d)},\qquad y^*=\frac{abr^2-de}{ar(br+e)}.$$
*Proof:* the linearization matrix at zero $\begin{pmatrix}-d&ar\\ br&-e\end{pmatrix}$ has negative trace and determinant $de-abr^2$; substitution checks the equilibrium. ∎ For $a=b=2$, $d=e=1$ the threshold is $r=0.5$. Below the threshold the organization disappears from any initial state. Above the threshold, recovery after damage to one component (one component set to zero, the other preserved) and after symmetric damage has been checked numerically; total destruction of both components is irreversible, since the zero state is an equilibrium [CE✓]. For a symmetric trajectory $x(0)=y(0)$ the dynamics reduces to a logistic one with exponent $2r-1$, and the time of growth from 10% to 90% of the equilibrium level equals $\ln81/(2r-1)$ [T]; for asymmetric damage this formula does not apply.

**[T] Model with changeable permeability.** For the penetration of an organization $x$ and the permeability of the environment for it $p$
$$\dot x=\beta px(1-x)-\delta x,\qquad \dot p=\alpha x(1-p)-\gamma p,\qquad \beta>\delta>0,\ \gamma>0,$$
non-zero equilibria exist if and only if
$$\alpha\ge\alpha_{\rm crit}=\frac{4\delta\gamma\beta}{(\beta-\delta)^2}.$$
Three cases are distinguished: for $\alpha<\alpha_{\rm crit}$ there are no non-zero equilibria; for $\alpha=\alpha_{\rm crit}$ there is one degenerate equilibrium $x^*=(1-\delta/\beta)/2$ (saddle-node; the determinant of the linearization matrix is zero); for $\alpha>\alpha_{\rm crit}$ there are two equilibria $0<x_-<x_+<1$, of which $x_+$ is asymptotically stable and $x_-$ is a saddle.
*Proof:* from $\dot p=0$ it follows that $p^*=\alpha x^*/(\alpha x^*+\gamma)$; substitution into $\dot x=0$ gives $f(x^*)=0$, where $f(x)=x^2-(1-\delta/\beta)x+\delta\gamma/(\alpha\beta)$; real roots exist when the discriminant is non-negative, and the sum of the roots $1-\delta/\beta\in(0,1)$ and the positive product place them in $(0,1)$. At a non-zero equilibrium $\beta p^*(1-x^*)=\delta$, so the linearization matrix equals $\begin{pmatrix}-\beta p^*x^*&\beta x^*(1-x^*)\\ \alpha(1-p^*)&-(\alpha x^*+\gamma)\end{pmatrix}$, its trace is negative, and its determinant equals $-x^*(\alpha x^*+\gamma)\,h'(x^*)$, where $h(x)=\beta\frac{\alpha x}{\alpha x+\gamma}(1-x)-\delta$ and $h(x)(\alpha x+\gamma)=-\alpha\beta f(x)$. The function $h$ is positive between the roots of $f$ and negative outside them, so $h'(x_+)<0$ (positive determinant, stable equilibrium), $h'(x_-)>0$ (negative determinant, saddle), and at a double root $h'=0$. ∎ The zero state remains stable (eigenvalues $-\delta$, $-\gamma$), so strictly above the threshold the system is bistable: one and the same form disappears in a low-permeability environment and becomes fixed in a permeable one; at the threshold itself there is no bistability. *Example:* $\beta=1$, $\delta=0.2$, $\gamma=0.1$, $\alpha=0.8$ ($\alpha_{\rm crit}=0.125$), initial penetration $0.025$: with initial permeability $0.05$ the form disappears, with $0.5$ the state $x=0.767$, $p=0.860$ is established [CE✓]. The threshold was checked on 2000 random parameter sets without exceptions.

**[SL]** All three models are conditional; the coefficients are introduced as assumptions; self-maintenance does not mean independence from energy, matter and other resources. Application to the internet, e-commerce, AI, the forest and the water cycle, language, family and social norms requires estimating the feedback parameters for each system (OQ-15, OQ-17).

### 28.6. Selectivity, need and preservation of identity

**[T] Selectivity of interaction as a condition of existence.** Let a configuration encounter useful actions with share $q$ and harmful ones with share $1-q$, accept useful ones with probability $\alpha$ and harmful ones with probability $\beta$, and let discrimination cost $c$. With logistic restoration $\dot z=\lambda z-gz^2$, $g=bq\alpha$ and $\lambda=bq\alpha-\delta-d(1-q)\beta-c$, a non-zero state exists when $\lambda>0$. For a discriminator of accuracy $s$ ($\alpha=s$, $\beta=1-s$) this holds if and only if
$$s>s^*=\frac{\delta+c+d(1-q)}{bq+d(1-q)}.$$
With $q=0.4$, $b=4$, $d=3$, $\delta=1$, $c=0.1$ the threshold is $s^*=0.85$; without discrimination ($\alpha=\beta$), for these parameters existence is impossible at any level of interaction; in a uniformly favourable environment blind interaction may suffice [CE✓]. This is the model basis of the principle *Perceptio*: selectivity of access is a condition for preserving organization in a mixed environment.

**[DEF] Need.** For a configuration in state $x$ with loss function $L$ and set of actions $\mathcal U$, the need for action $u$ is the growth of minimal losses when $u$ is excluded:
$$N_u(x)=\min_{v\in\mathcal U\setminus\{u\}}L(x,v)-\min_{v\in\mathcal U}L(x,v)\ \ge0.$$
**[T]** $N_u\ge0$ always; equal deficits do not mean equal need if a substitute action with the same result exists. ∎ The directedness of motion is determined not by a deficit as such but by the difference between available paths.

**[T] Investment in future viability.** If widening an organization succeeds with probability $s$, leads to destruction with probability $d$, and otherwise returns to the initial state, and the future environment requires a new organization with probability $p$, then widening raises the probability of persistence if and only if $p>d/(s+d)$. *Proof:* the difference of the probabilities of persistence equals $sp-d(1-p)$. ∎ Checked on 23 331 parameter combinations [CE✓].

**[CE✓] Identity is not localized in one element.** In a finite model with two functional channels and a neutral attribute, the partition of states by observed viability under all actions (bisimulation) distinguishes only the functional channels; the minimal sufficient sets of elements do not intersect. Functional identity is a property of organization, not of an individual element.

**[FACT] Hierarchical reliability.** If the errors of the three constituent elements are independent and each occurs with probability $p$, repetition with majority voting reduces the error probability of a level from $p$ to $3p^2-2p^3$; with errors independent at each level and $p=0.1$, the error probability after four levels of repetition equals $7.6\cdot10^{-10}$ with $3^4=81$ physical elements. This is a classical result of coding theory [@shannon1948]; in EF it illustrates how a local restriction of variability creates reliability at a higher level.

### 28.7. Register of EF principles

The register connects the principles with the levels of the architecture, status, mathematical basis, limits and test criterion. The status of a principle is no stronger than the weakest of its foundations (section "Claim statuses").

| Level | Principle | Status | Basis | Limits of applicability | Test criterion |
|---|---|---|---|---|---|
| Primary entity | *Campus* (N-A1) | [ONT] | Model $X$ with measures (§9.1) | The model is not the field itself | Not tested; foundation |
| Characteristics | *Densitas* (N-A2) | [ONT]; measures [DEF] | $D$, $D_{\rm str}$, $d_{\rm str}$ (§10) | Relative to the channel $C$ | Cross-level calibration (P-1) |
| Characteristics | *Velocitas* (N-A2) | [ONT]; [T] | $v_{A\mid B}=dA/dB$ (§6), MF3-T05 | Reference process given | Physical bridge (OQ-01) |
| Processes | *Conservatio* (N-A3) | [ONT]; [T] in classes | MF3-T03, T06, T09; §28.4 | The field is conserved, not the form | Invariants of a class |
| Processes | *Transformatio* | [T] in models | MF3-T01, T02 | Composition given | By class |
| Processes | *Propagatio* | [T] | §11.4, FR-02, §27.7 | Local rules | Front speed |
| Foundations of interaction | *Concordantia* | [ONT]; [T] in the channel model | §28.3 | $S^{\rm out}$, $S^{\rm in}$ given in advance | OQ-05′ |
| Foundations of interaction | *Interactio* | [ONT] | §28.2, coupled systems | Mechanisms by class | OQ-15, OQ-17 |
| Accessibility | *Perceptio* | [T] | MF3-T11, T12, §28.6 | Channel model | OQ-11 |
| Accessibility | *Permeabilitas* | [MA]; [T] | §20.2, §28.5 | Conditions (a)–(c) | OQ-10 |
| Accessibility | *Resistentia* | [DEF]; [T] | §19–21, MF3-T13 | Relative to a process | OQ-10 |
| Change of organization | *Integratio* | [DEF]; [T] | §27.6 | Model MF3-T10 | OQ-17 |
| Change of organization | *Influentia* | [HYP]; [T] in the model | §27.5 | $K=2^{2D_{\rm str}}$ assumed | OQ-17 |
| Preservation of organization | *Aequilibrium* | [ONT]; [T] | §15, AX3-T6, §28.6 | Class $\mathcal K_C$ given | OQ-09 |
| Preservation of organization | *Stabilitas* | [T] | MF3-T09, §14 | Contraction $q<1$ | By class |
| New possibilities | *Generatio* | [DEF]; [CE✓] | §28.4 | Finite sets | OQ-08 |
| New possibilities | Widening and narrowing of $\Gamma$ | [DEF]; [T] | §28.2, §28.4 | Accessibility conditions given | OQ-08 |
| General dynamics | Recursive transformation of the field | [ONT]; [T] in models | §28.2, §28.5, CS-T1 | Thresholds are not transferred between models | OQ-15, OQ-17 |
| General goal | Universality of the principles | [HYP] | Register as a whole | Not identity of equations | Cross-level testing (§30) |

**[SL]** The eight derived principles (*Perceptio*, *Integratio*, *Influentia*, *Permeabilitas*, *Resistentia*, *Aequilibrium*, *Generatio*, *Stabilitas*) are a systematization of the results of this work, not eight empirically established laws. The mathematical truth of a theorem, the applicability of its assumptions to a specific system and the universality of a principle for the whole of reality are three different questions.
