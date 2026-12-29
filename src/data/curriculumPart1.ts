import { CurriculumModule } from '../types';

export const CURRICULUM_PART_1: CurriculumModule[] = [
  {
    id: 'mod-1',
    order: 1,
    title: 'Úvod do ekonomie a potřeby',
    description:
      'Základní pojmy ekonomické teorie, vzácnost zdrojů, potřeby, statky, výrobní faktory a ekonomické systémy.',
    month6m: '1. měsíc (týden 1–2)',
    month12m: '1. měsíc',
    lessons: [
      {
        id: 'les-1-1',
        order: 1,
        moduleId: 'mod-1',
        title: 'Potřeby, statky, služby a vzácnost',
        subtitle: 'Rozdíl mezi ekonomií a ekonomikou, Maslowova pyramida a náklady obětované příležitosti',
        textbookRef: 'Klínský–Münch: Ekonomika 1, kap. 1',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 1–4',
        plan12mDayRange: 'Den 1–8',
        summary:
          'Ekonomie je věda zkoumající alokaci vzácných zdrojů k uspokojování neomezených lidských potřeb. Probíráme členění potřeb, statků, služeb a klíčový koncept nákladů obětované příležitosti.',
        teacherOpening:
          'Dobrý den, posaďte se a začneme od úplných základů. Ekonomie není jen o penězích na účtu — je to věda o volbě, protože našich potřeb je neomezeně mnoho, ale času, peněz a surovin máme omezeně.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Ekonomie vs. ekonomika a základní problém',
            content:
              'Ekonomie je teoretická věda (zkoumá, jak společnost nakládá se vzácnými zdroji). Ekonomika je praktická hospodářská činnost (např. ekonomika České republiky nebo konkrétní firmy). Protože zdroje jsou vzácné, musí každá společnost řešit tři základní otázky: Co vyrábět? Jak vyrábět? Pro koho vyrábět?',
            keyFormula: 'Neomezené potřeby + Omezené zdroje → Vzácnost → Nutnost volby',
            czechExample:
              'Český stát má omezený státní rozpočet: pokud přidá 20 mld. Kč na dálnice, má méně na školství nebo obranu.',
          },
          {
            heading: 'Potřeby, statky a služby',
            content:
              'Potřeba je pocit nedostatku spojený se snahou jej odstranit. Členíme je na hmotné/nehmotné, základní (biologické)/zbytné, individuální/kolektivní. Uspokojujeme je pomocí statků (hmotné i nehmotné výsledky přírody či práce) a služeb (činnosti uspokojující potřeby). Statky dělíme na volné (např. vzduch) a ekonomické (vzácné, většinou placené), dále na spotřební a kapitálové.',
            czechExample:
              'Pec na pizzu v restauraci je kapitálový statek (slouží k další výrobě). Pizza koupená k večeři je statek spotřební, krátkodobý.',
          },
          {
            heading: 'Náklady obětované příležitosti',
            content:
              'Při každém ekonomickém rozhodnutí se vzdáváme jiné varianty. Nákladem obětované příležitosti (opportunity cost) je hodnota nejlepší nevyužité alternativy.',
            keyFormula: 'NOP = hodnota nejlepší obětované alternativy',
            czechExample:
              'Pokud místo roční brigády za 180 000 Kč čistého nastoupíte na prezenční studium VOŠ, vašimi náklady obětované příležitosti je ušlý výdělek 180 000 Kč plus případné školné.',
          },
        ],
        quizQuestions: [
          {
            id: 'q-1-1-1',
            question: 'Který pojem označuje vědu zkoumající, jak společnost rozděluje vzácné zdroje?',
            options: ['Ekonomika', 'Ekonomie', 'Účetnictví', 'Marketing'],
            correctIndex: 1,
            explanation:
              'Ekonomie je věda (teorie), zatímco ekonomika označuje konkrétní hospodářskou činnost (např. ekonomika podniku či státu).',
            topicTag: 'Základní pojmy',
            difficulty: 'zakladni',
          },
          {
            id: 'q-1-1-2',
            question: 'Co patří mezi kapitálové (výrobní) statky?',
            options: [
              'Chléb koupený pro domácnost',
              'Sluneční záření',
              'CNC obráběcí stroj v továrně',
              'Vstupenka do kina',
            ],
            correctIndex: 2,
            explanation:
              'Kapitálové statky slouží k další výrobě jiných statků a služeb (stroje, haly, vybavení). Chléb je spotřební statek, slunce volný statek.',
            topicTag: 'Statky a služby',
            difficulty: 'zakladni',
          },
          {
            id: 'q-1-1-3',
            question:
              'Student má 10 000 Kč. Buď pojede na dovolenou, koupí si kurz (očekávaný přínos 14 000 Kč), nebo peníze uloží na spořicí účet (úrok 500 Kč). Rozhodne se pro dovolenou. Jaké jsou náklady obětované příležitosti?',
            options: ['500 Kč', '10 000 Kč', '14 000 Kč', '14 500 Kč'],
            correctIndex: 2,
            explanation:
              'Nákladem obětované příležitosti je vždy hodnota JEDNÉ nejlepší nevyužité alternativy (nesčítají se). Zde je to kurz s přínosem 14 000 Kč.',
            topicTag: 'Náklady obětované příležitosti',
            difficulty: 'stredni',
          },
          {
            id: 'q-1-1-4',
            question: 'Které tři základní otázky musí řešit každá ekonomika?',
            options: [
              'Kde, kdy a kolik danit',
              'Co, jak a pro koho vyrábět',
              'Jak vyvážet, dovážet a půjčovat si',
              'Kdo bude majitelem, ředitelem a účetním',
            ],
            correctIndex: 1,
            explanation:
              'Základní ekonomická triáda je: CO vyrábět (druh a množství), JAK vyrábět (technologie a zdroje) a PRO KOHO vyrábět (rozdělování).',
            topicTag: 'Základní pojmy',
            difficulty: 'zakladni',
          },
        ],
        openTask: {
          id: 'ot-1-1',
          prompt:
            'Uvažujete, zda po střední škole nastoupíte do práce s čistou mzdou 26 000 Kč měsíčně, nebo půjdete na 3 roky na VOŠ ekonomickou (školné 6 000 Kč ročně, učebnice 4 000 Kč ročně). Vypočítejte celkové náklady obětované příležitosti tříletého studia (ušlý příjem + přímé studijní náklady) a stručně vysvětlete, proč se studium i přesto může ekonomicky vyplatit.',
          hint: 'Spočítejte ušlou mzdu za 36 měsíců a připočtěte školné a učebnice za 3 roky.',
          modelSolution:
            'Ušlý čistý příjem za 3 roky: 36 × 26 000 Kč = 936 000 Kč. Přímé náklady na studium: 3 × (6 000 + 4 000) Kč = 30 000 Kč. Celkové ekonomické náklady studia (včetně NOP) = 966 000 Kč. Studium se vyplatí jako investice do lidského kapitálu: pokud absolvent VOŠ bude vydělávat například o 6 000–10 000 Kč více měsíčně, vrátí se mu tato investice během několika let a zvýší celoživotní příjem i uplatnitelnost.',
          rubric:
            'Správný výpočet ušlé mzdy (936 000 Kč), správný výpočet přímých nákladů (30 000 Kč), správný součet (966 000 Kč) a logické ekonomické zdůvodnění (investice do lidského kapitálu / vyšší budoucí mzda).',
          topicTag: 'Náklady obětované příležitosti',
        },
      },
      {
        id: 'les-1-2',
        order: 2,
        moduleId: 'mod-1',
        title: 'Výrobní faktory a ekonomické systémy',
        subtitle: 'Práce, půda, kapitál a jejich důchody; smíšená ekonomika ČR',
        textbookRef: 'Klínský–Münch: Ekonomika 1, kap. 2',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 5–9',
        plan12mDayRange: 'Den 9–18',
        summary:
          'Každá výroba vyžaduje výrobní faktory — práci, půdu a kapitál (v moderním pojetí i podnikatelskou schopnost a technologie). Porovnáme zvykový, příkazový, tržní a smíšený ekonomický systém.',
        teacherOpening:
          'V minulé hodině jsme vyřešili vzácnost a volbu. Dnes se podíváme na to, Z ČEHO vlastně firmy vyrábějí — na výrobní faktory — a jak se společnost může organizovat, aby na tři základní otázky odpověděla.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Tři klasické výrobní faktory a jejich důchody',
            content:
              'Práce (L) je lidská fyzická i duševní činnost; jejím důchodem je mzda nebo plat. Půda a přírodní zdroje (N) zahrnují zemědělskou půdu, lesy, nerostné bohatství; jejich důchodem je renta. Kapitál (K) jsou statky určené k další výrobě (stroje, budovy, patenty, ale i finanční kapitál); jeho důchodem je úrok nebo zisk.',
            keyFormula: 'L → mzda | N → renta | K → úrok / zisk',
            czechExample:
              'Pekárna potřebuje pekaře (práce), prostor a mouku (přírodní zdroje), pec a dodávku (reálný kapitál) a peníze na výplaty (finanční kapitál).',
          },
          {
            heading: 'Reprodukční proces a koloběh',
            content:
              'Hospodářský proces probíhá ve čtyřech fázích: výroba → rozdělování → směna → spotřeba. Jejich opakování označujeme jako reprodukci (prostá, rozšířená, zúžená).',
            czechExample:
              'Při rozšířené reprodukci si firma část zisku nevyplatí, ale investuje jej do nové výrobní linky.',
          },
          {
            heading: 'Typy ekonomických systémů',
            content:
              'Zvyková ekonomika se řídí tradicí. Příkazová (centrálně plánovaná) ekonomika spoléhá na příkazy státu a státní vlastnictví (např. ČSSR před rokem 1989). Tržní ekonomika nechává rozhodnutí na střetu poptávky a nabídky. Moderní vyspělé země včetně ČR mají smíšenou ekonomiku — základ tvoří trh, ale stát reguluje selhání trhu, vybírá daně a poskytuje veřejné statky.',
          },
        ],
        quizQuestions: [
          {
            id: 'q-1-2-1',
            question: 'Co je důchodem (odměnou) z výrobního faktoru půda a přírodní zdroje?',
            options: ['Mzda', 'Úrok', 'Pozemková renta', 'Dividenda'],
            correctIndex: 2,
            explanation:
              'Za práci dostáváme mzdu, za kapitál úrok (či zisk), a za půdu a přírodní zdroje pozemkovou rentu.',
            topicTag: 'Výrobní faktory',
            difficulty: 'zakladni',
          },
          {
            id: 'q-1-2-2',
            question: 'Jaký ekonomický systém dnes funguje v České republice?',
            options: [
              'Čistě příkazová ekonomika',
              'Smíšená ekonomika',
              'Zvyková ekonomika',
              'Čistě tržní ekonomika bez jakéhokoli zásahu státu',
            ],
            correctIndex: 1,
            explanation:
              'ČR má smíšenou ekonomiku: trh určuje většinu cen a produkce, stát však zajišťuje legislativu, veřejné statky (policie, silnice, školství) a sociální politiku.',
            topicTag: 'Ekonomické systémy',
            difficulty: 'zakladni',
          },
          {
            id: 'q-1-2-3',
            question: 'Co charakterizuje rozšířenou reprodukci?',
            options: [
              'Výroba se snižuje vlivem krize',
              'Výroba probíhá ve stejném rozsahu jako minule',
              'Část zisku je investována a rozsah výroby roste',
              'Zrušení směny peněz za zboží',
            ],
            correctIndex: 2,
            explanation:
              'Rozšířená reprodukce znamená, že společnost či firma zvětšuje objem své produkce a investuje nad rámec pouhé obnovy opotřebovaného majetku.',
            topicTag: 'Výrobní faktory',
            difficulty: 'stredni',
          },
          {
            id: 'q-1-2-4',
            question: 'Který pojem nepatří mezi fáze koloběhu hospodářského procesu?',
            options: ['Výroba', 'Rozdělování', 'Inflace', 'Spotřeba'],
            correctIndex: 2,
            explanation:
              'Čtyři fáze jsou výroba, rozdělování, směna a spotřeba. Inflace je makroekonomický jev růstu cenové hladiny.',
            topicTag: 'Výrobní faktory',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-1-2',
          prompt:
            'Uveďte konkrétní příklad českého podniku (např. kavárna, truhlářství nebo IT firma) a přesně roztřiďte 3 konkrétní vstupy do kategorií práce, půda/přírodní zdroje a kapitál. Poté vlastními slovy popište, jak se na fungování tohoto podniku projevuje, že žijeme ve smíšené ekonomice (uveďte alespoň dva zásahy státu).',
          hint: 'Nezapomeňte odlišit energii/suroviny/prostor od strojů a softwaru a uvést např. DPH, hygienu nebo minimální mzdu.',
          modelSolution:
            'Příklad kavárna: práce (barista, účetní), půda/přírodní zdroje (pozemek pod kavárnou, voda, zrnková káva jako surovina), kapitál (kávovar, mlýnek, nábytek, provozní peníze). Smíšená ekonomika: kavárna si sama určuje ceny kávy i sortiment (tržní prvek), ale stát vyžaduje hygienické normy, EET/evidenci tržeb, minimální mzdu, odvody za zaměstnance a vybírá DPH 12 %/21 % a daň z příjmu (zásahy státu).',
          rubric:
            'Správné zařazení všech 3 výrobních faktorů a uvedení minimálně 2 realistických zásahů státu v ČR.',
          topicTag: 'Ekonomické systémy',
        },
      },
    ],
  },
  {
    id: 'mod-2',
    order: 2,
    title: 'Tržní mechanismus a mikroekonomie',
    description:
      'Jak fungují ceny, poptávka, nabídka, tržní rovnováha, elasticita a formy konkurence.',
    month6m: '1. měsíc (týden 3–4)',
    month12m: '2. měsíc',
    lessons: [
      {
        id: 'les-2-1',
        order: 3,
        moduleId: 'mod-2',
        title: 'Poptávka, nabídka a tržní rovnováha',
        subtitle: 'Zákon klesající poptávky, rostoucí nabídky, přebytek a nedostatek na trhu',
        textbookRef: 'Synek: Podniková ekonomika / Klínský–Münch 1, kap. 3',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 10–16',
        plan12mDayRange: 'Den 19–32',
        summary:
          'Trh spojuje kupující (poptávku) a prodávající (nabídku). V interaktivním grafu si ukážeme, jak vzniká rovnovážná cena P* a množství Q* a co způsobí cenový strop nebo minimální cena.',
        teacherOpening:
          'Dnes přichází srdce celé mikroekonomie! Až pochopíte kříž poptávky a nabídky, začnete rozumět tomu, proč zdražuje máslo, proč jsou byty v Praze drahé i co se stane, když stát uměle zastropuje ceny.',
        diagramType: 'supply-demand',
        sections: [
          {
            heading: 'Poptávka (D — Demand) a její determinanty',
            content:
              'Poptávka vyjadřuje množství statků, které jsou kupující ochotni a schopni koupit při různých cenách. Platí zákon klesající poptávky: čím vyšší cena, tím menší poptávané množství (pohyb po křivce). Posun celé křivky D způsobují necenové faktory: změna příjmů, ceny substitutů (zastupitelných statků, např. máslo/margarín) a komplementů (doplňkových statků, např. auto/benzín), preference a očekávání.',
            keyFormula: 'P ↑ ⇒ Q_D ↓ (pohyb po křivce D)',
            czechExample:
              'Když výrazně zdraží káva (substitut), část lidí přejde na čaj — křivka poptávky po čaji se posune doprava.',
          },
          {
            heading: 'Nabídka (S — Supply) a její determinanty',
            content:
              'Nabídka vyjadřuje množství statků, které jsou výrobci ochotni vyrobit a prodat při určité ceně. Zákon rostoucí nabídky říká, že s vyšší cenou roste motivace nabízet více. Posun celé křivky S vyvolávají změny cen výrobních vstupů (energií, mezd), technologie, daně, dotace nebo počet firem na trhu.',
          },
          {
            heading: 'Tržní rovnováha, přebytek a nedostatek',
            content:
              'Rovnováha (E) nastává tam, kde se křivky protínají (Q_D = Q_S). Je-li tržní cena nad rovnováhou, vzniká přebytek zboží (Q_S > Q_D) a tlak na pokles ceny. Je-li cena pod rovnováhou, vzniká nedostatek (Q_D > Q_S) a tlak na růst ceny.',
            keyFormula: 'Rovnováha: Q_D(P*) = Q_S(P*)',
          },
        ],
        quizQuestions: [
          {
            id: 'q-2-1-1',
            question: 'Co nastane na trhu, pokud stát zavede maximální (stropovou) cenu POD úrovní tržní rovnováhy?',
            options: [
              'Vznikne přebytek zboží na skladech',
              'Vznikne nedostatek zboží (převis poptávky)',
              'Poptávka klesne na nulu',
              'Cena se ustálí nad rovnováhou',
            ],
            correctIndex: 1,
            explanation:
              'Nízká umělá cena zvýší poptávané množství, ale odradí výrobce — výsledkem je převis poptávky nad nabídkou (nedostatek, fronty, černý trh).',
            topicTag: 'Tržní rovnováha',
            difficulty: 'stredni',
          },
          {
            id: 'q-2-1-2',
            question: 'Jak se projeví výrazné zlevnění elektromobilů na trhu s nabíjecími stanicemi (komplement)?',
            options: [
              'Poptávka po nabíječkách se posune doprava (vzroste)',
              'Poptávka po nabíječkách klesne',
              'Nabídka nabíječek okamžitě zmizí',
              'Nemá to žádný vliv',
            ],
            correctIndex: 0,
            explanation:
              'Elektromobil a nabíječka jsou komplementy (spotřebovávají se společně). Zlevnění jednoho zvyšuje poptávku po druhém.',
            topicTag: 'Substituty a komplementy',
            difficulty: 'stredni',
          },
          {
            id: 'q-2-1-3',
            question:
              'Poptávka je dána rovnicí Q_D = 200 − 2P a nabídka Q_S = 50 + P. Jaká je rovnovážná cena P*?',
            options: ['30 Kč', '50 Kč', '75 Kč', '100 Kč'],
            correctIndex: 1,
            explanation:
              '200 − 2P = 50 + P → 150 = 3P → P* = 50 Kč. Rovnovážné množství Q* = 50 + 50 = 100 ks.',
            topicTag: 'Výpočet rovnováhy',
            difficulty: 'narocna',
          },
          {
            id: 'q-2-1-4',
            question: 'Jaký faktor posune celou křivku nabídky S doleva (snížení nabídky)?',
            options: [
              'Zavedení modernější levnější technologie',
              'Pokles ceny daného výrobku',
              'Prudký růst cen elektřiny a surovin pro výrobce',
              'Zvýšení příjmů spotřebitelů',
            ],
            correctIndex: 2,
            explanation:
              'Růst cen vstupů zvyšuje výrobní náklady, takže firmy za stejnou cenu nabízejí méně — křivka S se posouvá doleva/nahoru.',
            topicTag: 'Posuny křivek',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-2-1',
          prompt:
            'Na trhu s kávou je poptávka dána rovnicí Q_D = 300 − 3P a nabídka Q_S = 60 + P (P je cena za balení v Kč, Q v kusech). 1) Vypočítejte rovnovážnou cenu P* a množství Q*. 2) Určete, zda při ceně 80 Kč vznikne přebytek, nebo nedostatek, a o kolik kusů.',
          hint: 'Položte Q_D = Q_S pro nalezení P*. Potom dosaďte P = 80 do obou rovnic zvlášť.',
          modelSolution:
            '1) 300 − 3P = 60 + P → 240 = 4P → P* = 60 Kč. Po dosazení: Q* = 60 + 60 = 120 ks (kontrola: 300 − 180 = 120 ks). 2) Při P = 80 Kč: Q_D = 300 − 240 = 60 ks, Q_S = 60 + 80 = 140 ks. Protože Q_S > Q_D, vzniká přebytek 140 − 60 = 80 ks, což vytvoří tlak na pokles ceny zpět k 60 Kč.',
          rubric:
            'Správný výpočet P* = 60 Kč, Q* = 120 ks, správné dosazení P = 80 Kč, správné vyčíslení rozdílu 80 ks a určení, že jde o přebytek.',
          topicTag: 'Výpočet rovnováhy',
        },
      },
      {
        id: 'les-2-2',
        order: 4,
        moduleId: 'mod-2',
        title: 'Elasticita poptávky a tržní struktury',
        subtitle: 'Cenová elasticita, dokonalá konkurence, monopol a oligopol',
        textbookRef: 'Klínský–Münch: Ekonomika 1, kap. 3–4',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 17–22',
        plan12mDayRange: 'Den 33–45',
        summary:
          'Zjistíme, jak citlivě reagují zákazníci na změnu ceny (cenová elasticita) a jak se liší chování firem v dokonalé konkurenci, monopolistické konkurenci, oligopolu a monopolu.',
        teacherOpening:
          'Když pekař zdraží rohlík o 1 Kč, koupíte si ho pořád. Když ale luxusní restaurace zdraží menu o 30 %, hodně hostů odejde. Přesně tuto citlivost měří cenová elasticita.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Cenová elasticita poptávky (e_PD)',
            content:
              'Cenová elasticita měří procentní změnu poptávaného množství vyvolanou 1% změnou ceny. Je-li |e_PD| > 1, jde o poptávku elastickou (luxusní zboží, zboží se spoustou substitutů). Je-li |e_PD| < 1, je poptávka neelastická (základní potřeby, léky, pohonné hmoty krátkodobě).',
            keyFormula: 'e_PD = (%ΔQ_D) / (%ΔP)',
            czechExample:
              'Poptávka po inzulínu je téměř dokonale neelastická. Poptávka po konkrétní značce dovolené je vysoce elastická.',
          },
          {
            heading: 'Typy konkurence na trhu',
            content:
              'Dokonalá konkurence: mnoho malých firem, homogenní produkt, žádná firma nemůže sama určit cenu (price taker). Monopolistická konkurence: mnoho firem s diferencovaným zbožím (např. kavárny, kadeřnictví). Oligopol: několik velkých dominantních firem (např. mobilní operátoři v ČR). Monopol: jediný výrobce bez blízkých substitutů (přirozený monopol např. rozvodná síť).',
            czechExample:
              'Český trh mobilních operátorů (O2, T-Mobile, Vodafone) je klasický příklad oligopolu.',
          },
        ],
        quizQuestions: [
          {
            id: 'q-2-2-1',
            question: 'Pokud cena klesne o 10 % a poptávané množství vzroste o 25 %, jaká je poptávka?',
            options: [
              'Neelastická (|e| = 0,4)',
              'Elastická (|e| = 2,5)',
              'Jednotkově elastická (|e| = 1)',
              'Dokonale neelastická',
            ],
            correctIndex: 1,
            explanation: '|e_PD| = |25 % / (−10 %)| = 2,5. Jelikož je větší než 1, jde o elastickou poptávku.',
            topicTag: 'Cenová elasticita',
            difficulty: 'stredni',
          },
          {
            id: 'q-2-2-2',
            question: 'Který příklad nejlépe odpovídá oligopolu v ČR?',
            options: [
              'Stánky se zeleninou na farmářském trhu',
              'Tři hlavní mobilní operátoři',
              'Městské kadeřnictví',
              'Jediný provozovatel distribuční soustavy elektřiny',
            ],
            correctIndex: 1,
            explanation: 'Oligopol znamená trh ovládaný několika málo silnými hráči.',
            topicTag: 'Tržní struktury',
            difficulty: 'zakladni',
          },
          {
            id: 'q-2-2-3',
            question: 'Chceme-li zvýšit celkové tržby (P × Q) u zboží s neelastickou poptávkou (|e_PD| < 1), měli bychom cenu:',
            options: ['Zvýšit', 'Snížit na nulu', 'Snížit o polovinu', 'Cena nemá na tržby vliv'],
            correctIndex: 0,
            explanation:
              'U neelastické poptávky klesne prodané množství procentuálně méně, než vzroste cena — celkové tržby se proto při zdražení zvýší.',
            topicTag: 'Cenová elasticita',
            difficulty: 'narocna',
          },
          {
            id: 'q-2-2-4',
            question: 'Který znak je typický pro dokonalou konkurenci?',
            options: [
              'Vysoké bariéry vstupu do odvětví',
              'Unikátní patentovaný produkt',
              'Homogenní (stejnorodé) zboží a volný vstup na trh',
              'Firmy určují cenu podle libosti',
            ],
            correctIndex: 2,
            explanation: 'V dokonalé konkurenci je zboží zaměnitelné a firmy cenu přebírají z trhu.',
            topicTag: 'Tržní struktury',
            difficulty: 'zakladni',
          },
        ],
        openTask: {
          id: 'ot-2-2',
          prompt:
            'Kino prodávalo lístek za 200 Kč a chodilo 100 diváků denně. Po zvýšení ceny na 240 Kč (+20 %) klesl počet diváků na 70 denně (−30 %). Vypočítejte cenovou elasticitu poptávky, určete typ elasticity a zhodnoťte změnu celkových tržeb kina. Doporučil(a) byste zdražení zachovat?',
          hint: 'Porovnejte původní tržby (200 × 100) s novými tržbami (240 × 70).',
          modelSolution:
            'Cenová elasticita e_PD = (−30 %) / (+20 %) = −1,5 (|e_PD| = 1,5 > 1, tedy poptávka je elastická). Původní tržby: 200 × 100 = 20 000 Kč. Nové tržby: 240 × 70 = 16 800 Kč. Tržby klesly o 3 200 Kč (−16 %). Zdražení se nevyplatilo, doporučuji vrátit cenu blíže k 200 Kč (nebo nabídnout slevy studentům).',
          rubric:
            'Správná hodnota elasticity (−1,5 / elastická), správné tržby před a po (20 000 vs. 16 800 Kč) a logické podnikatelské doporučení.',
          topicTag: 'Cenová elasticita',
        },
      },
    ],
  },
  {
    id: 'mod-3',
    order: 3,
    title: 'Podnik a právní formy podnikání',
    description:
      'Živnostenský zákon, OSVČ a obchodní korporace (s.r.o., a.s., v.o.s., k.s.) podle českého práva.',
    month6m: '2. měsíc (týden 1–2)',
    month12m: '3. měsíc',
    lessons: [
      {
        id: 'les-3-1',
        order: 5,
        moduleId: 'mod-3',
        title: 'Podnikání, živnosti a OSVČ',
        subtitle: 'Znaky podnikání dle občanského zákoníku a druhy živností',
        textbookRef: 'Klínský–Münch: Ekonomika 1, kap. 5',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 23–28',
        plan12mDayRange: 'Den 46–60',
        summary:
          'Seznámíme se s pěti zákonnými znaky podnikání, všeobecnými a zvláštními podmínkami provozování živnosti a dělením živností na ohlašovací a koncesované.',
        teacherOpening:
          'Každá úspěšná firma v Česku začíná volbou právní formy. Nejdřív si rozebereme podnikání jednotlivce — OSVČ a živnostenské oprávnění, protože to je nejčastější cesta začínajících podnikatelů.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Zákonné znaky podnikání',
            content:
              'Podle § 420 občanského zákoníku je podnikáním činnost, která je vykonávána: 1) samostatně, 2) na vlastní účet, 3) na vlastní odpovědnost, 4) soustavně a 5) za účelem dosažení zisku.',
            czechExample:
              'Jednorázový prodej starého kola na inzerát není podnikání (chybí soustavnost i úmysl dosahovat zisku).',
          },
          {
            heading: 'Dělení živností (zákon č. 455/1991 Sb.)',
            content:
              'Ohlašovací živnosti (lze začít dnem ohlášení): volná (stačí všeobecné podmínky — svéprávnost, bezúhonnost), řemeslná (např. truhlář, kadeřník — vyžaduje vyučení nebo praxi), vázaná (např. vedení účetnictví, masáže — odborná způsobilost). Koncesované živnosti vyžadují státní povolení / koncesi (např. taxislužba, silniční motorová doprava, ostraha).',
            czechExample:
              'Správní poplatek za ohlášení první živnosti při založení je 1 000 Kč (u elektronického podání méně).',
          },
        ],
        quizQuestions: [
          {
            id: 'q-3-1-1',
            question: 'Který z následujících znaků NEPATŘÍ mezi zákonné znaky podnikání?',
            options: ['Soustavnost', 'Na vlastní odpovědnost', 'Povinný počet zaměstnanců', 'Za účelem dosažení zisku'],
            correctIndex: 2,
            explanation: 'Podnikatel (např. OSVČ) může podnikat úplně sám bez jediného zaměstnance.',
            topicTag: 'Znaky podnikání',
            difficulty: 'zakladni',
          },
          {
            id: 'q-3-1-2',
            question: 'Jakým typem živnosti je silniční motorová nákladní doprava nebo taxislužba?',
            options: ['Volná', 'Řemeslná', 'Vázaná', 'Koncesovaná'],
            correctIndex: 3,
            explanation: 'Provozování dopravy či taxislužby vyžaduje schválení státu — koncesi.',
            topicTag: 'Druhy živností',
            difficulty: 'stredni',
          },
          {
            id: 'q-3-1-3',
            question: 'Jak ručí OSVČ za závazky ze svého podnikání?',
            options: [
              'Pouze do výše 1 Kč',
              'Celým svým majetkem (i osobním)',
              'Neručívá vůbec',
              'Pouze do výše posledního ročního obratu',
            ],
            correctIndex: 1,
            explanation: 'Fyzická osoba podnikající jako OSVČ ručí neomezeně celým svým obchodním i soukromým majetkem.',
            topicTag: 'Ručení OSVČ',
            difficulty: 'stredni',
          },
          {
            id: 'q-3-1-4',
            question: 'Co patří mezi všeobecné podmínky provozování živnosti?',
            options: [
              'Vysokoškolský titul z ekonomie',
              'Minimálně 100 000 Kč na účtu',
              'Plná svéprávnost a bezúhonnost',
              'Vlastnictví nemovitosti',
            ],
            correctIndex: 2,
            explanation: 'Všeobecné podmínky podle živnostenského zákona jsou plná svéprávnost (zpravidla 18 let) a trestní bezúhonnost.',
            topicTag: 'Druhy živností',
            difficulty: 'zakladni',
          },
        ],
        openTask: {
          id: 'ot-3-1',
          prompt:
            'Kamarád si chce otevřít vlastní účetní kancelář a současně provozovat e-shop s kancelářskými potřebami. Vysvětlete mu, jaké druhy živností potřebuje, jaké jsou hlavní výhody a rizika podnikání jako OSVČ oproti s.r.o. (zaměřte se na ručení, administrativu a daně).',
          hint: 'Vedení účetnictví je živnost vázaná, e-shop spadá pod živnost volnou.',
          modelSolution:
            'Pro e-shop stačí ohlašovací živnost volná (velkoobchod/maloobchod). Pro účetní kancelář potřebuje ohlašovací živnost vázanou (činnost účetních poradců, vedení účetnictví — nutné vzdělání a praxe). Výhoda OSVČ: nízká administrativa, jednoduchá daňová evidence či paušální daň, peníze si může brát přímo. Riziko: neomezené ručení celým osobním majetkem — u účetních chyb je to rizikové, proto s.r.o. (spolu s pojištěním odpovědnosti) lépe chrání soukromý majetek.',
          rubric:
            'Správné rozlišení vázané a volné živnosti, zmínka o ručení celým majetkem vs. omezeným ručením a srovnání administrativy.',
          topicTag: 'Druhy živností',
        },
      },
      {
        id: 'les-3-2',
        order: 6,
        moduleId: 'mod-3',
        title: 'Obchodní korporace: s.r.o. a a.s.',
        subtitle: 'Základní kapitál, ručení společníků, orgány společností a zápis do OR',
        textbookRef: 'Klínský–Münch: Ekonomika 1, kap. 6',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 29–35',
        plan12mDayRange: 'Den 61–75',
        summary:
          'Porovnáme osobní (v.o.s., k.s.) a kapitálové společnosti (s.r.o., a.s.) dle zákona o obchodních korporacích (ZOK).',
        teacherOpening:
          'Jakmile firma roste a přicházejí vyšší rizika nebo investoři, přechází se z OSVČ na obchodní korporaci. Dnes si ukážeme s.r.o. a a.s. — dvě nejdůležitější kapitálové společnosti v Česku.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Společnost s ručením omezeným (s.r.o.)',
            content:
              'Minimální vklad společníka i základní kapitál činí 1 Kč (v praxi často 10 000–200 000 Kč kvůli důvěryhodnosti). Společnost odpovídá celým svým majetkem; společníci ručí společně a nerozdílně pouze do výše nesplacených vkladů. Orgány: valná hromada (nejvyšší orgán) a jednatel (statutární orgán).',
          },
          {
            heading: 'Akciová společnost (a.s.)',
            content:
              'Základní kapitál je rozvržen na určitý počet akcií a činí minimálně 2 000 000 Kč (nebo 80 000 EUR). Akcionáři za závazky společnosti během jejího trvání neručí. Dualistický systém má valnou hromadu, představenstvo a dozorčí radu; monistický systém má správní radu.',
            keyFormula: 'Min. ZK s.r.o. = 1 Kč | Min. ZK a.s. = 2 000 000 Kč',
          },
          {
            heading: 'Vznik společnosti',
            content:
              'Rozlišujeme založení (sepsání společenské smlouvy / zakladatelské listiny notářským zápisem) a vznik (dnem zápisu do obchodního rejstříku — OR).',
          },
        ],
        quizQuestions: [
          {
            id: 'q-3-2-1',
            question: 'Jaký je minimální zákonný základní kapitál akciové společnosti (a.s.) v ČR v korunách?',
            options: ['200 000 Kč', '1 000 000 Kč', '2 000 000 Kč', '10 000 000 Kč'],
            correctIndex: 2,
            explanation: 'Zákon o obchodních korporacích stanoví minimální základní kapitál a.s. na 2 000 000 Kč (nebo 80 000 EUR).',
            topicTag: 'Základní kapitál',
            difficulty: 'zakladni',
          },
          {
            id: 'q-3-2-2',
            question: 'Kdo je statutárním orgánem společnosti s ručením omezeným (s.r.o.)?',
            options: ['Dozorčí rada', 'Jednatel', 'Představenstvo', 'Prokurista'],
            correctIndex: 1,
            explanation: 'Statutárním orgánem s.r.o., který za společnost jedná navenek a obchodně ji řídí, je jednatel (jeden nebo více).',
            topicTag: 'Orgány korporací',
            difficulty: 'zakladni',
          },
          {
            id: 'q-3-2-3',
            question: 'Kterým okamžikem právně VZNIKÁ obchodní společnost?',
            options: [
              'Podpisem společenské smlouvy u notáře',
              'Otevřením bankovního účtu',
              'Zápisem do obchodního rejstříku',
              'Vydáním první faktury',
            ],
            correctIndex: 2,
            explanation: 'Podpisem u notáře je společnost založena, právně však vzniká až dnem zápisu do obchodního rejstříku.',
            topicTag: 'Založení a vznik',
            difficulty: 'stredni',
          },
          {
            id: 'q-3-2-4',
            question: 'Jak ručí společníci v s.r.o. za dluhy firmy, pokud jsou všechny jejich vklady již plně splaceny?',
            options: [
              'Celým svým osobním majetkem',
              'Do výše dvojnásobku vkladu',
              'Za dluhy společnosti již neručí',
              'Stejně jako komplementáři v k.s.',
            ],
            correctIndex: 2,
            explanation: 'Po úplném splacení vkladů zapsaných v OR zaniká ručení společníků za závazky s.r.o.',
            topicTag: 'Ručení společníků',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-3-2',
          prompt:
            'Dva zakladatelé založili s.r.o. se základním kapitálem 200 000 Kč (každý se zavázal vložit 100 000 Kč). Zakladatel A splatil celých 100 000 Kč, zakladatel B zatím splatil jen 40 000 Kč. Firma se dostala do dluhu 500 000 Kč. Vysvětlete, jakým majetkem firma odpovídá a kolik může věřitel vymáhat z osobního majetku po A a po B.',
          hint: 'V s.r.o. ručí společníci společně a nerozdílně do výše souhrnu nesplacených částí vkladů.',
          modelSolution:
            'Nejprve odpovídá samotná společnost celým svým firemním majetkem. Pokud to nestačí, ručí společníci společně a nerozdílně do výše nesplacených vkladů všech společníků. Nesplacená část vkladu je 100 000 − 40 000 = 60 000 Kč (za B). Protože jde o solidární ručení, může věřitel vymáhat 60 000 Kč buď po B, nebo i po A (A by pak měl regresní nárok vůči B).',
          rubric:
            'Rozlišení odpovědnosti firmy a ručení společníků, správný výpočet nesplaceného vkladu (60 000 Kč) a zmínka společného a nerozdílného ručení.',
          topicTag: 'Ručení společníků',
        },
      },
    ],
  },
  {
    id: 'mod-4',
    order: 4,
    title: 'Majetek, kapitál a účetnictví',
    description:
      'Struktura majetku, odpisy, zdroje financování, bilanční princip, rozvaha a výsledovka.',
    month6m: '2. měsíc (týden 3–4)',
    month12m: '4.–5. měsíc',
    lessons: [
      {
        id: 'les-4-1',
        order: 7,
        moduleId: 'mod-4',
        title: 'Rozvaha, aktiva a pasiva',
        subtitle: 'Dlouhodobý vs. oběžný majetek, vlastní vs. cizí kapitál a bilanční rovnice',
        textbookRef: 'Štohl: Učebnice účetnictví 1 / Klínský–Münch 2',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 36–43',
        plan12mDayRange: 'Den 76–95',
        summary:
          'Každá firma eviduje na jedné straně co vlastní (aktiva / majetek) a na druhé straně z čeho to financovala (pasiva / kapitál). Bilanční rovnice platí vždy bez výjimky.',
        teacherOpening:
          'Účetnictví je jazykem byznysu. Jakmile pochopíte rozdíl mezi aktivy a pasivy, přečtete rozvahu libovolné české firmy za pět minut.',
        diagramType: 'balance-sheet',
        sections: [
          {
            heading: 'Bilanční princip',
            content:
              'Rozvaha (bilance) zachycuje stav majetku a zdrojů jeho financování k určitému dni. Součet aktiv se vždy rovná součtu pasiv.',
            keyFormula: 'Aktiva (Majetek) = Pasiva (Vlastní kapitál + Cizí zdroje)',
          },
          {
            heading: 'Aktiva: Dlouhodobý a oběžný majetek',
            content:
              'Dlouhodobý majetek (DM) slouží déle než 1 rok: hmotný (budovy, stroje), nehmotný (software, patenty), finanční (dlouhodobé akcie, podíly). Oběžný majetek (OM) se spotřebuje nebo změní formu do 1 roku: zásoby (materiál, zboží), pohledávky (nezaplacené faktury od odběratelů) a krátkodobý finanční majetek (pokladna, bankovní účet).',
          },
          {
            heading: 'Pasiva: Vlastní a cizí kapitál',
            content:
              'Vlastní kapitál tvoří vklady vlastníků (základní kapitál), fondy a nerozdělený zisk. Cizí zdroje (závazky) jsou dluhy: bankovní úvěry, závazky vůči dodavatelům, zaměstnancům a finančnímu úřadu.',
          },
        ],
        quizQuestions: [
          {
            id: 'q-4-1-1',
            question: 'Kam v rozvaze patří nezaplacená faktura vydaná našemu zákazníkovi (pohledávka)?',
            options: [
              'Do vlastního kapitálu',
              'Do cizích zdrojů (závazků)',
              'Do oběžného majetku (aktiv)',
              'Do dlouhodobého nehmotného majetku',
            ],
            correctIndex: 2,
            explanation: 'Pohledávka je nárok na budoucí příjem peněz — je to tedy náš majetek (oběžná aktiva).',
            topicTag: 'Aktiva a pasiva',
            difficulty: 'zakladni',
          },
          {
            id: 'q-4-1-2',
            question: 'Firma má dlouhodobý majetek 1 200 000 Kč, oběžný majetek 800 000 Kč a cizí zdroje 600 000 Kč. Jaký je vlastní kapitál?',
            options: ['2 600 000 Kč', '1 400 000 Kč', '1 000 000 Kč', '400 000 Kč'],
            correctIndex: 1,
            explanation: 'Aktiva celkem = 1 200 000 + 800 000 = 2 000 000 Kč. Vlastní kapitál = Aktiva − Cizí zdroje = 2 000 000 − 600 000 = 1 400 000 Kč.',
            topicTag: 'Bilanční rovnice',
            difficulty: 'stredni',
          },
          {
            id: 'q-4-1-3',
            question: 'Co patří mezi pasiva — konkrétně cizí zdroje?',
            options: [
              'Peníze v pokladně',
              'Dlouhodobý bankovní úvěr',
              'Výrobní hala',
              'Základní kapitál',
            ],
            correctIndex: 1,
            explanation: 'Bankovní úvěr je cizí zdroj financování (dluh). Základní kapitál je vlastní kapitál; hala a pokladna jsou aktiva.',
            topicTag: 'Aktiva a pasiva',
            difficulty: 'zakladni',
          },
          {
            id: 'q-4-1-4',
            question: 'Došlo k nákupu materiálu za hotové z pokladny (50 000 Kč). Jak se změní bilanční suma?',
            options: [
              'Zvýší se o 50 000 Kč',
              'Sníží se o 50 000 Kč',
              'Nezmění se (jedná se o změnu uvnitř aktiv)',
              'Zvýší se pouze vlastní kapitál',
            ],
            correctIndex: 2,
            explanation: 'Peníze v pokladně klesnou o 50 000 Kč, ale zásoby materiálu vzrostou o 50 000 Kč — celková aktiva zůstanou stejná.',
            topicTag: 'Bilanční rovnice',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-4-1',
          prompt:
            'Sestavte zjednodušenou rozvahu firmy Alfa s.r.o. z těchto položek: bankovní účet 350 000 Kč, dodávka 650 000 Kč, zboží na skladě 200 000 Kč, pohledávky 100 000 Kč, bankovní úvěr 400 000 Kč, závazky k dodavatelům 150 000 Kč. Určete celková aktiva, cizí zdroje a dopočítejte vlastní kapitál. Uveďte, zda má firma zdravou míru zadlužení.',
          hint: 'Sečtěte aktiva zvlášť a cizí zdroje zvlášť. Podíl cizích zdrojů na celkových aktivech vypočtete jako (Cizí zdroje / Aktiva) × 100.',
          modelSolution:
            'Aktiva: DM (dodávka) 650 000 Kč + OM (zboží 200 000 + pohledávky 100 000 + banka 350 000) = 1 300 000 Kč. Pasiva: Cizí zdroje = úvěr 400 000 + dodavatelé 150 000 = 550 000 Kč. Vlastní kapitál = 1 300 000 − 550 000 = 750 000 Kč. Zadluženost = 550 000 / 1 300 000 ≈ 42,3 %, což je zdravá úroveň (pod 50 %, převládá vlastní kapitál).',
          rubric:
            'Správné roztřídění položek na aktiva a cizí zdroje, aktiva 1 300 000 Kč, cizí zdroje 550 000 Kč, vlastní kapitál 750 000 Kč a komentář k zadluženosti (~42 %).',
          topicTag: 'Bilanční rovnice',
        },
      },
      {
        id: 'les-4-2',
        order: 8,
        moduleId: 'mod-4',
        title: 'Odpisy dlouhodobého majetku',
        subtitle: 'Fyzické a morální opotřebení, účetní vs. rovnoměrné daňové odpisy',
        textbookRef: 'Klínský–Münch: Ekonomika 2 / Zákon o daních z příjmů',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 44–50',
        plan12mDayRange: 'Den 96–115',
        summary:
          'Dlouhodobý majetek se do nákladů nedostává najednou při nákupu, ale postupně prostřednictvím odpisů. Naučíme se počítat rovnoměrné daňové odpisy podle českých odpisových skupin.',
        teacherOpening:
          'Když firma koupí stroj za milion korun, není celý milion letošním nákladem — stroj přece bude vydělávat třeba pět let. Proto používáme odpisy. Pojďme si je spočítat.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Účetní a daňové odpisy',
            content:
              'Odpis vyjadřuje peněžní míru opotřebení dlouhodobého majetku za určité období (fyzické i morální opotřebení). Účetní odpisy určuje firma podle skutečné doby životnosti. Daňové odpisy se počítají podle zákona o daních z příjmů (skupiny 1–6) a ovlivňují daňový základ.',
          },
          {
            heading: 'Rovnoměrné daňové odpisy (2. skupina = 5 let)',
            content:
              'Například osobní automobil nebo stroj (vstupní cena > 80 000 Kč) spadá do 2. odpisové skupiny (5 let): 1. rok roční odpisová sazba 11 %, v dalších 4 letech 22,25 %. Zůstatková cena = vstupní cena − oprávky (kumulované odpisy).',
            keyFormula: 'Roční odpis = (Vstupní cena × roční sazba) / 100 | ZC = VC − oprávky',
            czechExample:
              'Stroj za 200 000 Kč (2. skupina): 1. rok = 22 000 Kč, 2.–5. rok = 44 500 Kč/rok (součet = 200 000 Kč).',
          },
        ],
        quizQuestions: [
          {
            id: 'q-4-2-1',
            question: 'Co vyjadřují oprávky v rozvaze?',
            options: [
              'Opravy stroje v servisu',
              'Kumulovaný součet dosavadních odpisů od pořízení majetku',
              'Budoucí zisk z prodeje majetku',
              'Daňovou slevu na poplatníka',
            ],
            correctIndex: 1,
            explanation: 'Oprávky sčítají všechny dosud provedené odpisy a od vstupní ceny dávají zůstatkovou (netto) hodnotu.',
            topicTag: 'Odpisy majetku',
            difficulty: 'zakladni',
          },
          {
            id: 'q-4-2-2',
            question: 'Od jaké vstupní ceny (pro daňové účely) je hmotný majetek v ČR odepisován jako dlouhodobý?',
            options: ['20 000 Kč', '40 000 Kč', '80 000 Kč', '150 000 Kč'],
            correctIndex: 2,
            explanation: 'Podle aktuální české úpravy zákona o daních z příjmů je hranice hmotného majetku 80 000 Kč.',
            topicTag: 'Odpisy majetku',
            difficulty: 'stredni',
          },
          {
            id: 'q-4-2-3',
            question: 'Auto má vstupní cenu 500 000 Kč (2. skupina: 1. rok 11 %, další roky 22,25 %). Jaká bude zůstatková cena po 1. roce?',
            options: ['445 000 Kč', '388 750 Kč', '400 000 Kč', '55 000 Kč'],
            correctIndex: 0,
            explanation: '1. rok odpis = 500 000 × 0,11 = 55 000 Kč. Zůstatková cena = 500 000 − 55 000 = 445 000 Kč.',
            topicTag: 'Výpočet odpisů',
            difficulty: 'stredni',
          },
          {
            id: 'q-4-2-4',
            question: 'Jaký je rozdíl mezi fyzickým a morálním opotřebením?',
            options: [
              'Žádný rozdíl není',
              'Morální je zastarání vlivem technického pokroku, fyzické je reálné opotřebení používáním',
              'Fyzické se týká jen softwaru',
              'Morální opotřebení zvyšuje cenu majetku',
            ],
            correctIndex: 1,
            explanation: 'Počítač může být fyzicky nepoškozený, ale za 4 roky morálně zastaralý kvůli novější generaci.',
            topicTag: 'Odpisy majetku',
            difficulty: 'zakladni',
          },
        ],
        openTask: {
          id: 'ot-4-2',
          prompt:
            'Firma zakoupila obráběcí stroj za 400 000 Kč (2. odpisová skupina, rovnoměrný odpis: 1. rok 11 %, další roky 22,25 %). Vypočítejte odpis v 1. roce, ve 2. roce, oprávky po 2. roce a zůstatkovou cenu po 2. roce. Stručně vysvětlete, jak odpisy ovlivňují daň z příjmu.',
          hint: 'Nezapomeňte, že rovnoměrné odpisy se vždy počítají ze vstupní ceny (400 000 Kč).',
          modelSolution:
            'Odpis v 1. roce: 400 000 × 11 % = 44 000 Kč. Odpis ve 2. roce: 400 000 × 22,25 % = 89 000 Kč. Oprávky po 2. roce: 44 000 + 89 000 = 133 000 Kč. Zůstatková cena po 2. roce: 400 000 − 133 000 = 267 000 Kč. Odpisy jsou daňově uznatelným nákladem (snižují základ daně a tedy i daň z příjmu), přestože neznamenají okamžitý odtok hotovosti v daném roce.',
          rubric:
            'Správný odpis 1. rok (44 000), 2. rok (89 000), oprávky (133 000), ZC (267 000) a vysvětlení daňového štítu.',
          topicTag: 'Výpočet odpisů',
        },
      },
    ],
  },
];
