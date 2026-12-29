import { CurriculumModule } from '../types';

export const CURRICULUM_PART_2: CurriculumModule[] = [
  {
    id: 'mod-5',
    order: 5,
    title: 'Náklady, výnosy a cenotvorba',
    description:
      'Fixní a variabilní náklady, analýza bodu zvratu, kalkulace ceny a měření ziskovosti.',
    month6m: '3. měsíc (týden 1–2)',
    month12m: '6. měsíc',
    lessons: [
      {
        id: 'les-5-1',
        order: 9,
        moduleId: 'mod-5',
        title: 'Struktura nákladů a bod zvratu',
        subtitle: 'Fixní vs. variabilní náklady, příspěvek na úhradu a kritický objem výroby',
        textbookRef: 'Synek: Podniková ekonomika / Klínský–Münch 2',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 51–58',
        plan12mDayRange: 'Den 116–138',
        summary:
          'Bod zvratu ukáže každému podnikateli přesné množství výrobků, které musí prodat, aby nebyl ve ztrátě. Procvičíme vzorec i interaktivní graf.',
        teacherOpening:
          'Tohle je vzorec, který používá každý finanční ředitel i majitel malé kavárny: kolik kusů musím prodat, abych pokryl nájem, elektřinu i suroviny a dostal se na nulu — do bodu zvratu?',
        diagramType: 'break-even',
        sections: [
          {
            heading: 'Fixní a variabilní náklady',
            content:
              'Fixní náklady (FC) se při změně objemu výroby nemění (nájemné, pojištění, základní odpisy, manažerské platy). Variabilní náklady (VC) se mění přímo úměrně s objemem výroby (materiál, obaly, úkolové mzdy). Celkové náklady TC = FC + VC.',
          },
          {
            heading: 'Bod zvratu (BEP — Break-Even Point)',
            content:
              'Bod zvratu nastává tehdy, kdy se celkové výnosy rovnají celkovým nákladům (zisk = 0 Kč). Rozdíl mezi prodejní cenou (P) a jednotkovými variabilními náklady (b) se nazývá příspěvek na úhradu fixních nákladů a zisku.',
            keyFormula: 'BEP (ks) = FC / (P − b)',
            czechExample:
              'Kavárna má nájem a fixní náklady 60 000 Kč/měsíc, káva stojí 75 Kč a suroviny+kelímek stojí 25 Kč. BEP = 60 000 / (75 − 25) = 1 200 káv měsíčně.',
          },
        ],
        quizQuestions: [
          {
            id: 'q-5-1-1',
            question: 'Který náklad je typicky fixním nákladem?',
            options: [
              'Mouka na pečení chleba',
              'Měsíční nájemné za pekárnu',
              'Kartonové krabice pro zabalené zboží',
              'Provize obchodníka za prodaný kus',
            ],
            correctIndex: 1,
            explanation: 'Nájemné se platí ve stejné výši bez ohledu na to, zda pekárna upeče 100 nebo 1 000 chlebů.',
            topicTag: 'Fixní a variabilní náklady',
            difficulty: 'zakladni',
          },
          {
            id: 'q-5-1-2',
            question: 'Fixní náklady jsou 150 000 Kč, cena za kus 500 Kč a variabilní náklad na kus 200 Kč. Kolik kusů je bod zvratu?',
            options: ['300 ks', '500 ks', '750 ks', '1 000 ks'],
            correctIndex: 1,
            explanation: 'BEP = 150 000 / (500 − 200) = 150 000 / 300 = 500 ks.',
            topicTag: 'Bod zvratu',
            difficulty: 'stredni',
          },
          {
            id: 'q-5-1-3',
            question: 'Jak nazýváme rozdíl mezi prodejní cenou za kus a variabilním nákladem na kus (P − b)?',
            options: [
              'Hrubá mzda',
              'Příspěvek na úhradu (krycí příspěvek)',
              'Odpis',
              'Daňový základ',
            ],
            correctIndex: 1,
            explanation: 'Příspěvek na úhradu ukazuje, kolik korun z každého prodaného kusu pomůže zaplatit fixní náklady a tvořit zisk.',
            topicTag: 'Bod zvratu',
            difficulty: 'stredni',
          },
          {
            id: 'q-5-1-4',
            question: 'Pokud podnik zvýší prodejní cenu (ostatní zůstává stejné), bod zvratu se:',
            options: ['Zvýší', 'Sníží', 'Nezmění', 'Zdvojnásobí'],
            correctIndex: 1,
            explanation: 'Vyšší cena zvětší příspěvek na úhradu (jmenovatel), takže k pokrytí stejných fixních nákladů stačí prodat méně kusů.',
            topicTag: 'Bod zvratu',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-5-1',
          prompt:
            'Výrobce dřevěných stolů má měsíční fixní náklady 240 000 Kč, variabilní náklady na 1 stůl 3 000 Kč a prodává ho za 7 000 Kč. 1) Vypočítejte bod zvratu v kusech i v korunách (tržbách). 2) Kolik stolů musí prodat, aby dosáhl měsíčního zisku před zdaněním 120 000 Kč?',
          hint: 'Pro cílový zisk připočtěte požadovaný zisk k fixním nákladům: Q = (FC + Zisk) / (P − b).',
          modelSolution:
            '1) Příspěvek na úhradu = 7 000 − 3 000 = 4 000 Kč/stůl. BEP (ks) = 240 000 / 4 000 = 60 stolů. BEP (Kč) = 60 × 7 000 = 420 000 Kč. 2) Pro zisk 120 000 Kč: Q = (240 000 + 120 000) / 4 000 = 360 000 / 4 000 = 90 stolů.',
          rubric:
            'Správný příspěvek na úhradu (4 000 Kč), bod zvratu 60 ks i 420 000 Kč a množství pro cílový zisk 90 stolů.',
          topicTag: 'Bod zvratu',
        },
      },
      {
        id: 'les-5-2',
        order: 10,
        moduleId: 'mod-5',
        title: 'Cenové kalkulace a rentabilita',
        subtitle: 'Kalkulační vzorec, rozdíl mezi marží a přirážkou, ROE a ROA',
        textbookRef: 'Klínský–Münch: Ekonomika 2, kap. kalkulace a controlling',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 59–66',
        plan12mDayRange: 'Den 139–162',
        summary:
          'Pozor na častou školní i podnikatelskou chybu — záměnu obchodní marže a přirážky! Probereme i základní poměrové ukazatele rentability.',
        teacherOpening:
          'Mnoho podnikatelů si myslí, že když koupí zboží za 100 Kč a prodají za 150 Kč, mají 50% marži. Omyl! To je 50% přirážka, ale marže je jen 33,3 %. Dnes si to natrénujeme jednou provždy.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Obchodní přirážka vs. marže',
            content:
              'Základem pro přirážku je nákupní cena (zdola). Základem pro marži je prodejní cena (shora). Marže nikdy nemůže přesáhnout 100 %.',
            keyFormula:
              'Přirážka = (P − N) / N × 100 %  |  Marže = (P − N) / P × 100 %',
            czechExample:
              'Nákup 100 Kč, prodej 200 Kč → přirážka je 100 %, ale obchodní marže je 50 %.',
          },
          {
            heading: 'Ukazatele rentability (výnosnosti)',
            content:
              'ROE (Return on Equity) měří výnosnost vlastního kapitálu = čistý zisk / vlastní kapitál. ROA (Return on Assets) měří výnosnost celkových aktiv = zisk / celková aktiva. ROS měří ziskovost tržeb.',
            keyFormula: 'ROE = Čistý zisk / Vlastní kapitál',
          },
        ],
        quizQuestions: [
          {
            id: 'q-5-2-1',
            question: 'Zboží nakoupíte za 400 Kč a prodáváte za 500 Kč (bez DPH). Jaká je vaše obchodní marže?',
            options: ['25 %', '20 %', '100 %', '15 %'],
            correctIndex: 1,
            explanation: 'Marže = (500 − 400) / 500 = 100 / 500 = 20 %. (25 % by byla obchodní přirážka.)',
            topicTag: 'Marže a přirážka',
            difficulty: 'stredni',
          },
          {
            id: 'q-5-2-2',
            question: 'Co vyjadřuje ukazatel ROE?',
            options: [
              'Kolik procent vlastního kapitálu firma proměnila v čistý zisk',
              'Podíl dluhů na celkových aktivech',
              'Průměrnou splatnost faktur',
              'Výši měsíční DPH',
            ],
            correctIndex: 0,
            explanation: 'ROE (Return on Equity) porovnává čistý zisk s vlastním kapitálem — klíčový ukazatel pro majitele a investory.',
            topicTag: 'Rentabilita',
            difficulty: 'stredni',
          },
          {
            id: 'q-5-2-3',
            question: 'Jaká je prodejní cena výrobku, pokud je nákupní cena 600 Kč a požadovaná přirážka 40 %?',
            options: ['840 Kč', '1 000 Kč', '750 Kč', '900 Kč'],
            correctIndex: 0,
            explanation: 'Prodej = nákup × (1 + přirážka) = 600 × 1,40 = 840 Kč.',
            topicTag: 'Marže a přirážka',
            difficulty: 'zakladni',
          },
          {
            id: 'q-5-2-4',
            question: 'Může být obchodní marže rovna 120 %?',
            options: [
              'Ano, u luxusního zboží běžně',
              'Ne, protože je vztažena k prodejní ceně (při kladné nákupní ceně je vždy pod 100 %)',
              'Ano, pokud se přičte DPH',
              'Ano, ve službách',
            ],
            correctIndex: 1,
            explanation: 'Marže = (P − N)/P. Pokud je N > 0, podíl je vždy menší než 1 (tj. pod 100 %).',
            topicTag: 'Marže a přirážka',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-5-2',
          prompt:
            'Obchod kupuje sportovní boty za 1 200 Kč bez DPH. Chce dosáhnout obchodní marže 40 %. 1) Vypočítejte potřebnou prodejní cenu bez DPH. 2) Vypočítejte prodejní cenu včetně 21 % DPH. 3) Jaká je výsledná obchodní přirážka v %?',
          hint: 'Pokud je marže 40 %, tvoří nákupní cena 60 % prodejní ceny bez DPH (P = N / 0,6).',
          modelSolution:
            '1) Prodejní cena bez DPH = 1 200 / (1 − 0,40) = 1 200 / 0,60 = 2 000 Kč. 2) Cena s DPH 21 % = 2 000 × 1,21 = 2 420 Kč. 3) Přirážka = (2 000 − 1 200) / 1 200 = 800 / 1 200 ≈ 66,67 %.',
          rubric:
            'Správná cena bez DPH (2 000 Kč), s DPH (2 420 Kč) a přirážka (66,67 %).',
          topicTag: 'Marže a přirážka',
        },
      },
    ],
  },
  {
    id: 'mod-6',
    order: 6,
    title: 'Daňový systém ČR a mzdy',
    description:
      'Přímé a nepřímé daně, DPH (21 % / 12 %), daň z příjmu PO/FO a výpočet čisté mzdy zaměstnance.',
    month6m: '3. měsíc (týden 3–4)',
    month12m: '7. měsíc',
    lessons: [
      {
        id: 'les-6-1',
        order: 11,
        moduleId: 'mod-6',
        title: 'DPH a daně z příjmu v ČR',
        subtitle: 'Sazby DPH 21 % a 12 %, DPPO 21 %, DPFO 15 % / 23 % a princip odpočtu',
        textbookRef: 'Klínský–Münch: Ekonomika 3 / Aktuální daňová soustava ČR',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 67–74',
        plan12mDayRange: 'Den 163–185',
        summary:
          'Daně jsou hlavním příjmem státního rozpočtu. Podrobně rozlišíme přímé a nepřímé daně a naučíme se počítat daňovou povinnost u DPH i daně z příjmu právnických osob.',
        teacherOpening:
          'Benjamin Franklin řekl, že jisté jsou jen dvě věci: smrt a daně. V Česku platí od roku 2024 zjednodušené dvě sazby DPH (21 % a 12 %) a daň z příjmu firem 21 %. Pojďme se na to podívat prakticky.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Přímé vs. nepřímé daně',
            content:
              'Přímé daně platí poplatník přímo ze svého příjmu či majetku (DPFO, DPPO, daň z nemovitých věcí, silniční daň). Nepřímé daně jsou zahrnuty v ceně zboží a služeb — platí je spotřebitel, ale odvádí prodejce (DPH, spotřební daně z pohonných hmot, alkoholu a tabáku).',
          },
          {
            heading: 'Daň z přidané hodnoty (DPH)',
            content:
              'V ČR existují dvě sazby: základní 21 % a snížená 12 % (potraviny, léky, vodné, teplo, MHD, ubytování, knihy jsou dokonce osvobozeny s nárokem na odpočet). Plátce DPH odvádí státu rozdíl mezi DPH na výstupu (z prodejů) a DPH na vstupu (z nákupů).',
            keyFormula: 'Daňová povinnost = DPH na výstupu − DPH na vstupu',
            czechExample:
              'Při ceně s DPH 21 % vypočtete základ daně dělením 1,21 (ne odečtením 21 % z koncové ceny!).',
          },
          {
            heading: 'Daň z příjmu PO a FO',
            content:
              'Daň z příjmu právnických osob (s.r.o., a.s.) činí 21 %. Daň z příjmu fyzických osob činí 15 % do zákonné hranice (36násobek průměrné mzdy) a 23 % nad tuto hranici.',
          },
        ],
        quizQuestions: [
          {
            id: 'q-6-1-1',
            question: 'Jaká je současná sazba daně z příjmu právnických osob (DPPO) v České republice?',
            options: ['15 %', '19 %', '21 %', '23 %'],
            correctIndex: 2,
            explanation: 'Od roku 2024 činí sazba DPPO v ČR 21 %.',
            topicTag: 'Daně z příjmu',
            difficulty: 'zakladni',
          },
          {
            id: 'q-6-1-2',
            question: 'Které zboží v ČR podléhá snížené sazbě DPH 12 %?',
            options: ['Automobily', 'Základní potraviny a léky', 'Kancelářský nábytek', 'Benzín'],
            correctIndex: 1,
            explanation: 'Potraviny, léky, zdravotnické prostředky či vodné spadají do snížené sazby 12 %.',
            topicTag: 'DPH',
            difficulty: 'zakladni',
          },
          {
            id: 'q-6-1-3',
            question: 'Zboží stojí v obchodě 1 210 Kč včetně 21 % DPH. Jaká je částka samotného DPH?',
            options: ['254,10 Kč', '210 Kč', '121 Kč', '200 Kč'],
            correctIndex: 1,
            explanation: 'Základ = 1 210 / 1,21 = 1 000 Kč. Samotné DPH = 1 210 − 1 000 = 210 Kč.',
            topicTag: 'Výpočet DPH',
            difficulty: 'stredni',
          },
          {
            id: 'q-6-1-4',
            question: 'Firma nakoupila zboží s DPH na vstupu 42 000 Kč a prodala ho s DPH na výstupu 63 000 Kč. Co vyplyne z daňového přiznání?',
            options: [
              'Nadměrný odpočet 21 000 Kč',
              'Vlastní daňová povinnost 21 000 Kč (odvede FÚ)',
              'Odvede státu 105 000 Kč',
              'Neplatí nic',
            ],
            correctIndex: 1,
            explanation: 'DPH výstup (63 000) > DPH vstup (42 000) ⇒ vlastní daňová povinnost 21 000 Kč.',
            topicTag: 'Výpočet DPH',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-6-1',
          prompt:
            'Plátce DPH nakoupil materiál za 100 000 Kč bez DPH (sazba 21 %) a vyrobil z něj nábytek, který prodal zákazníkovi za 242 000 Kč včetně 21 % DPH. Vypočítejte: 1) DPH na vstupu, 2) základ daně a DPH na výstupu, 3) výslednou vlastní daňovou povinnost nebo nadměrný odpočet k finančnímu úřadu.',
          hint: 'U prodejní ceny včetně DPH použijte dělení 1,21 pro zjištění základu daně.',
          modelSolution:
            '1) DPH na vstupu = 100 000 × 0,21 = 21 000 Kč. 2) Základ daně u prodeje = 242 000 / 1,21 = 200 000 Kč, DPH na výstupu = 242 000 − 200 000 = 42 000 Kč. 3) Daňová povinnost = 42 000 − 21 000 = 21 000 Kč (tuto částku podnik odvede finančnímu úřadu).',
          rubric:
            'Správné DPH na vstupu (21 000), základ na výstupu (200 000), DPH na výstupu (42 000) a daňová povinnost (21 000 Kč).',
          topicTag: 'Výpočet DPH',
        },
      },
      {
        id: 'les-6-2',
        order: 12,
        moduleId: 'mod-6',
        title: 'Hrubá a čistá mzda, mzdové náklady',
        subtitle: 'Sociální a zdravotní pojištění zaměstnance i zaměstnavatele a sleva na poplatníka',
        textbookRef: 'Klínský–Münch: Ekonomika 2 / Zákony o pojistném ČR',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 75–82',
        plan12mDayRange: 'Den 186–210',
        summary:
          'Každý student i manažer musí přesně umět spočítat výplatní pásku. Naučíme se převést hrubou mzdu na čistou mzdu a určit celkové náklady zaměstnavatele.',
        teacherOpening:
          'Až podepíšete první pracovní smlouvu na třeba 40 000 Kč hrubého, na účet vám nepřijde celých 40 tisíc. Dnes si výplatní pásku rozložíme korunu po koruně.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Odvody z hrubé mzdy (zaměstnanec)',
            content:
              'Z hrubé mzdy (HM) se zaměstnanci strhává: zdravotní pojištění 4,5 %, sociální pojištění 7,1 % (včetně nemocenského pojištění 0,6 % od roku 2024) a záloha na daň z příjmu 15 % ze zaokrouhlené HM snížená o základní slevu na poplatníka 2 570 Kč měsíčně (při podepsaném prohlášení).',
            keyFormula:
              'Čistá mzda = HM − ZP (4,5 %) − SP (7,1 %) − (15 % z HM − 2 570 Kč)',
          },
          {
            heading: 'Náklady zaměstnavatele (mzdová zátěž)',
            content:
              'Kromě hrubé mzdy odvádí zaměstnavatel nad rámec HM dalších 24,8 % na sociální pojištění a 9 % na zdravotní pojištění — celkem tedy 33,8 %. Zaměstnanec s hrubou mzdou 40 000 Kč tak firmu stojí celkem 53 520 Kč.',
            keyFormula: 'Celkový náklad firmy = HM × 1,338',
          },
        ],
        quizQuestions: [
          {
            id: 'q-6-2-1',
            question: 'Kolik procent činí základní sleva na poplatníka měsíčně (v Kč)?',
            options: ['1 267 Kč', '2 070 Kč', '2 570 Kč', '3 500 Kč'],
            correctIndex: 2,
            explanation: 'Roční sleva na poplatníka činí 30 840 Kč, tedy 2 570 Kč měsíčně.',
            topicTag: 'Výpočet mzdy',
            difficulty: 'zakladni',
          },
          {
            id: 'q-6-2-2',
            question: 'Jaké procento ze své hrubé mzdy odvádí zaměstnanec celkem na sociální (7,1 %) a zdravotní (4,5 %) pojištění?',
            options: ['11,0 %', '11,6 %', '15,0 %', '33,8 %'],
            correctIndex: 1,
            explanation: 'Zaměstnanec odvádí 7,1 % (SP) + 4,5 % (ZP) = 11,6 % z hrubé mzdy.',
            topicTag: 'Odvody ze mzdy',
            difficulty: 'stredni',
          },
          {
            id: 'q-6-2-3',
            question: 'Hrubá mzda je 50 000 Kč. Kolik celkem stojí tento zaměstnanec firmu (včetně odvodů zaměstnavatele 33,8 %)?',
            options: ['55 800 Kč', '66 900 Kč', '57 500 Kč', '75 000 Kč'],
            correctIndex: 1,
            explanation: '50 000 × 1,338 = 66 900 Kč.',
            topicTag: 'Náklady zaměstnavatele',
            difficulty: 'stredni',
          },
          {
            id: 'q-6-2-4',
            question: 'Proč se daňový základ počítá při podepsaném „růžovém prohlášení“?',
            options: [
              'Aby zaměstnanec nemusel platit zdravotní pojištění',
              'Aby mohl uplatňovat měsíční daňové slevy (zejména slevu na poplatníka)',
              'Aby firma neplatila sociální pojištění',
              'Kvůli zvýšení hrubé mzdy',
            ],
            correctIndex: 1,
            explanation: 'Prohlášení poplatníka k dani umožňuje uplatňovat slevu na poplatníka 2 570 Kč měsíčně a další slevy/zvýhodnění.',
            topicTag: 'Výpočet mzdy',
            difficulty: 'zakladni',
          },
        ],
        openTask: {
          id: 'ot-6-2',
          prompt:
            'Zaměstnanec má hrubou mzdu 40 000 Kč měsíčně a podepsané prohlášení poplatníka (uplatňuje jen základní slevu 2 570 Kč). Vypočítejte: 1) zdravotní pojištění (4,5 %) a sociální pojištění (7,1 %), 2) daň po slevě (15 % − 2 570 Kč), 3) čistou mzdu na účet, 4) celkové náklady zaměstnavatele (HM × 1,338).',
          hint: 'Nezapomeňte, že daň se počítá z hrubé mzdy (zde 40 000 × 0,15 = 6 000 Kč) a pak se odečte sleva 2 570 Kč.',
          modelSolution:
            '1) ZP = 40 000 × 4,5 % = 1 800 Kč. SP = 40 000 × 7,1 % = 2 840 Kč. 2) Záloha na daň před slevou = 40 000 × 15 % = 6 000 Kč. Daň po slevě = 6 000 − 2 570 = 3 430 Kč. 3) Čistá mzda = 40 000 − 1 800 − 2 840 − 3 430 = 31 930 Kč. 4) Celkové náklady zaměstnavatele = 40 000 × 1,338 = 53 520 Kč.',
          rubric:
            'Správné ZP (1 800), SP (2 840), daň po slevě (3 430), čistá mzda (31 930 Kč) a náklady zaměstnavatele (53 520 Kč).',
          topicTag: 'Výpočet mzdy',
        },
      },
    ],
  },
  {
    id: 'mod-7',
    order: 7,
    title: 'Makroekonomie a hospodářská politika',
    description:
      'HDP, hospodářský cyklus, nezaměstnanost, inflace, centrální banka (ČNB) a fiskální politika.',
    month6m: '4.–5. měsíc',
    month12m: '8.–10. měsíc',
    lessons: [
      {
        id: 'les-7-1',
        order: 13,
        moduleId: 'mod-7',
        title: 'HDP, hospodářský cyklus a nezaměstnanost',
        subtitle: 'Výdajová metoda výpočtu HDP, nominální vs. reálný HDP a fáze cyklu',
        textbookRef: 'Samuelson–Nordhaus / Klínský–Münch: Ekonomie',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 83–105',
        plan12mDayRange: 'Den 211–250',
        summary:
          'Z mikroekonomie podniku přecházíme na celou ekonomiku státu. Naučíme se počítat HDP výdajovou metodou, číst hospodářský cyklus a chápat druhy nezaměstnanosti.',
        teacherOpening:
          'Teď zvedneme pohled z jedné firmy na celou Českou republiku. Jak vlastně zjistíme, jestli česká ekonomika roste nebo padá do recese? Odpovědí je hrubý domácí produkt — HDP.',
        diagramType: 'gdp-components',
        sections: [
          {
            heading: 'Hrubý domácí produkt (HDP / GDP)',
            content:
              'HDP je celková peněžní hodnota finálních statků a služeb vyrobených na území daného státu za určité období (zpravidla 1 rok), bez ohledu na státní příslušnost vlastníků. Výdajová metoda sčítá spotřebu domácností (C), hrubé investice firem (I), vládní nákupy (G) a čistý export (NX = export − import).',
            keyFormula: 'HDP = C + I + G + (X − M)',
          },
          {
            heading: 'Hospodářský cyklus a nezaměstnanost',
            content:
              'Ekonomika prochází fázemi expanze (růstu), vrcholu, recese (pokles HDP dvě po sobě jdoucí čtvrtletí) a dna. Nezaměstnanost dělíme na frikční (hledání lepší práce), strukturální (nesoulad kvalifikací a poptávky) a cyklickou (vlivem recese).',
            keyFormula: 'Míra nezaměstnanosti = (Nezaměstnaní / Pracovní síla) × 100 %',
          },
        ],
        quizQuestions: [
          {
            id: 'q-7-1-1',
            question: 'Který vztah správně vyjadřuje výdajovou metodu výpočtu HDP?',
            options: [
              'HDP = C + S + T',
              'HDP = C + I + G + (X − M)',
              'HDP = mzdy + daně − dotace',
              'HDP = C − I + G + M',
            ],
            correctIndex: 1,
            explanation: 'Výdajová metoda sčítá spotřebu (C), investice (I), vládní výdaje (G) a čistý export (X − M).',
            topicTag: 'Výpočet HDP',
            difficulty: 'zakladni',
          },
          {
            id: 'q-7-1-2',
            question: 'Kdy zpravidla mluvíme o technické recesi ekonomiky?',
            options: [
              'Když míra inflace přesáhne 2 %',
              'Když reálný HDP klesá alespoň dvě po sobě jdoucí čtvrtletí',
              'Když státní rozpočet má přebytek',
              'Když klesne cena zlata',
            ],
            correctIndex: 1,
            explanation: 'Technická recese je definována jako pokles reálného HDP ve dvou po sobě následujících čtvrtletích.',
            topicTag: 'Hospodářský cyklus',
            difficulty: 'stredni',
          },
          {
            id: 'q-7-1-3',
            question: 'Čemu se říká nominální HDP oproti reálnému HDP?',
            options: [
              'Nominální je vyjádřen v běžných cenách (zahrnuje vliv inflace), reálný ve stálých cenách',
              'Reálný HDP zahrnuje černou ekonomiku',
              'Nominální HDP měří pouze export',
              'Rozdíl neexistuje',
            ],
            correctIndex: 0,
            explanation: 'Reálný HDP je očištěn o inflaci, proto přesněji vyjadřuje skutečný nárůst objemu produkce.',
            topicTag: 'Výpočet HDP',
            difficulty: 'stredni',
          },
          {
            id: 'q-7-1-4',
            question: 'Horník ztratil práci po zavření uhelných dolů a nemá rekvalifikaci pro nové IT obory. O jakou nezaměstnanost jde?',
            options: ['Frikční', 'Sezónní', 'Strukturální', 'Dobrovolnou'],
            correctIndex: 2,
            explanation: 'Strukturální nezaměstnanost vzniká při změně struktury ekonomiky, kdy dovednosti pracovníků neodpovídají novým pracovním místům.',
            topicTag: 'Nezaměstnanost',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-7-1',
          prompt:
            'Pro zjednodušenou ekonomiku platí: spotřeba domácností C = 4 200 mld. Kč, investice firem I = 1 800 mld. Kč, vládní nákupy G = 1 500 mld. Kč, export X = 3 900 mld. Kč a import M = 3 500 mld. Kč. Vypočítejte HDP výdajovou metodou, čistý export a procentní podíl spotřeby domácností na HDP.',
          hint: 'Nezapomeňte, že import (M) se odečítá, protože jde o zboží vyrobené v zahraničí.',
          modelSolution:
            'Čistý export NX = X − M = 3 900 − 3 500 = +400 mld. Kč (přebytek obchodní bilance). HDP = 4 200 + 1 800 + 1 500 + 400 = 7 900 mld. Kč. Podíl spotřeby domácností = (4 200 / 7 900) × 100 ≈ 53,16 %.',
          rubric:
            'Správný čistý export (+400 mld. Kč), celkový HDP (7 900 mld. Kč) a podíl spotřeby (~53,2 %).',
          topicTag: 'Výpočet HDP',
        },
      },
      {
        id: 'les-7-2',
        order: 14,
        moduleId: 'mod-7',
        title: 'Inflace, ČNB a měnová politika',
        subtitle: 'Cílování inflace (2 %), repo sazba ČNB, reálná úroková sazba a hospodářský cyklus',
        textbookRef: 'Klínský–Münch: Ekonomie / Česká národní banka',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 106–135',
        plan12mDayRange: 'Den 251–295',
        summary:
          'Inflace znehodnocuje kupní sílu peněz. Podíváme se, jak ji měří ČSÚ (index spotřebitelských cen CPI) a jak proti ní zasahuje Česká národní banka pomocí 2T repo sazby.',
        teacherOpening:
          'Když v novinách čtete, že ČNB zvýšila repo sazbu, dotkne se to přímo vaší hypotéky, spořicího účtu i firmy. Pojďme si vysvětlit, proč centrální banka někdy brzdí ekonomiku.',
        diagramType: 'business-cycle',
        sections: [
          {
            heading: 'Inflace a její měření',
            content:
              'Inflace je všeobecný a dlouhodobý růst cenové hladiny (pokles kupní síly peněz). Měří se pomocí indexu spotřebitelských cen (CPI) ze spotřebního koše. Rozlišujeme mírnou inflaci (jednociferná), pádivou (desítky až stovky %) a hyperinflaci. Opakem je deflace (pokles cen).',
            keyFormula: 'Reálná úroková sazba ≈ Nominální úroková sazba − Inflace',
          },
          {
            heading: 'Česká národní banka a 2T repo sazba',
            content:
              'Hlavním cílem ČNB je udržovat cenovou stabilitu (inflační cíl 2 % ročně, toleranční pásmo ±1 p. b.). Hlavním nástrojem měnové politiky je 2T repo sazba. Při vysoké inflaci ČNB sazbu zvyšuje (restriktivní politika — zdražuje úvěry, podporuje spoření a brzdí poptávku). Při recesi a nízké inflaci sazbu snižuje (expanzivní politika).',
          },
        ],
        quizQuestions: [
          {
            id: 'q-7-2-1',
            question: 'Jaký je dlouhodobý inflační cíl České národní banky (ČNB)?',
            options: ['0 %', '2 %', '5 %', '10 %'],
            correctIndex: 1,
            explanation: 'ČNB cíluje meziroční inflaci ve výši 2 % s tolerančním pásmem ±1 procentní bod.',
            topicTag: 'ČNB a měnová politika',
            difficulty: 'zakladni',
          },
          {
            id: 'q-7-2-2',
            question: 'Spořicí účet nabízí nominální úrok 4 % ročně, ale inflace je 6 % ročně. Jaká je přibližná reálná úroková sazba?',
            options: ['+10 %', '+2 %', '−2 %', '0 %'],
            correctIndex: 2,
            explanation: 'Reálná sazba ≈ 4 % − 6 % = −2 % (kupní síla úspor reálně klesá).',
            topicTag: 'Inflace a úrok',
            difficulty: 'stredni',
          },
          {
            id: 'q-7-2-3',
            question: 'Co udělá ČNB při přehřátí ekonomiky a vysoké inflaci (restriktivní měnová politika)?',
            options: [
              'Sníží repo sazbu na 0 %',
              'Zvýší 2T repo sazbu',
              'Začne rozdávat peníze domácnostem',
              'Zruší povinné minimální rezervy bank',
            ],
            correctIndex: 1,
            explanation: 'Vyšší repo sazba zdraží peníze v ekonomice, zpomalí úvěrování a spotřebu, čímž tlumí inflaci.',
            topicTag: 'ČNB a měnová politika',
            difficulty: 'stredni',
          },
          {
            id: 'q-7-2-4',
            question: 'Kdo nejvíce prodělává na neočekávaně vysoké inflaci?',
            options: [
              'Lidé s dlouhodobým úvěrem s pevným nízkým úrokem',
              'Vlastníci velkých zásob zlata a nemovitostí',
              'Střadatelé držící hotovost na běžném účtu bez úroku',
              'Dlužníci',
            ],
            correctIndex: 2,
            explanation: 'Hotovost a nízko úročené vklady při vysoké inflaci rychle ztrácejí kupní sílu. Dlužníci s fixní sazbou naopak splácejí reálně „levnější“ peníze.',
            topicTag: 'Inflace a úrok',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-7-2',
          prompt:
            'Inflace v roce 2026 dosáhne 5 %, zatímco nominální úroková sazba na vašem termínovaném vkladu 200 000 Kč je 3,5 % p.a. (úrok podléhá 15% srážkové dani). Vypočítejte čistý úrok po zdanění, nominální stav účtu po roce a porovnejte jej s tím, kolik peněz by bylo potřeba k zachování stejné kupní síly (vliv inflace 5 %).',
          hint: 'Zdanění sníží úrok: čistý úrok = hrubý úrok × 0,85. Pro zachování kupní síly vynásobte jistinu 1,05.',
          modelSolution:
            'Hrubý úrok = 200 000 × 0,035 = 7 000 Kč. Daň 15 % = 1 050 Kč. Čistý úrok = 5 950 Kč. Nominální stav na účtu = 205 950 Kč (čisté zhodnocení +2,975 %). Pro zachování stejné kupní síly při 5% inflaci by bylo potřeba 200 000 × 1,05 = 210 000 Kč. Vklad tak reálně ztratil 4 050 Kč kupní síly.',
          rubric:
            'Správný hrubý úrok (7 000), čistý úrok po 15% dani (5 950), srovnání s 210 000 Kč a závěr o reálné ztrátě kupní síly.',
          topicTag: 'Inflace a úrok',
        },
      },
    ],
  },
  {
    id: 'mod-8',
    order: 8,
    title: 'Finanční trhy, bankovnictví a mezinárodní obchod',
    description:
      'Složené úročení, investiční nástroje (akcie, dluhopisy, ETF), kurz koruny a závěrečná příprava na zkoušku.',
    month6m: '6. měsíc (včetně generálky zkoušky)',
    month12m: '11.–12. měsíc (včetně absolutoria)',
    lessons: [
      {
        id: 'les-8-1',
        order: 15,
        moduleId: 'mod-8',
        title: 'Bankovní produkty a složené úročení',
        subtitle: 'Jednoduché vs. složené úročení, RPSN, úvěry a síla času',
        textbookRef: 'Klínský–Münch: Finance / Finanční matematika pro OA a VOŠ',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 136–158',
        plan12mDayRange: 'Den 296–328',
        summary:
          'Albert Einstein údajně nazval složené úročení osmým divem světa. Interaktivně porovnáme jednoduché a složené úročení a vysvětlíme, proč je RPSN důležitější než samotný úrok.',
        teacherOpening:
          'Dnes se podíváme na kouzlo času v penězích — složené úročení — a na to, podle čeho poznáte, jestli je bankovní úvěr opravdu výhodný.',
        diagramType: 'compound-interest',
        sections: [
          {
            heading: 'Jednoduché vs. složené úročení',
            content:
              'U jednoduchého úročení se úročí stále jen původní jistina (K_0). U složeného úročení se úroky na konci období připisují k jistině a v dalším období se úročí i dříve získané úroky („úroky z úroků“).',
            keyFormula: 'K_n = K_0 × (1 + i)^n',
          },
          {
            heading: 'RPSN (roční procentní sazba nákladů)',
            content:
              'RPSN zahrnuje nejen samotnou úrokovou sazbu úvěru, ale i veškeré povinné poplatky (za zřízení, vedení účtu, povinné pojištění). Je to klíčové číslo pro srovnání dvou úvěrových nabídek.',
          },
        ],
        quizQuestions: [
          {
            id: 'q-8-1-1',
            question: 'Který ukazatel nejlépe porovnává celkovou roční cenu spotřebitelského úvěru včetně poplatků?',
            options: ['DPI', 'RPSN', 'DPH', 'HDP'],
            correctIndex: 1,
            explanation: 'RPSN (roční procentní sazba nákladů) sčítá úrok i všechny povinné poplatky spojené s úvěrem.',
            topicTag: 'Úvěry a RPSN',
            difficulty: 'zakladni',
          },
          {
            id: 'q-8-1-2',
            question: 'Uložíte 100 000 Kč na 2 roky při složeném úročení 10 % p.a. (bez daně). Kolik budete mít po 2 letech?',
            options: ['120 000 Kč', '121 000 Kč', '110 000 Kč', '122 000 Kč'],
            correctIndex: 1,
            explanation: 'K_2 = 100 000 × (1,10)^2 = 100 000 × 1,21 = 121 000 Kč (o 1 000 Kč více než při jednoduchém úročení).',
            topicTag: 'Složené úročení',
            difficulty: 'stredni',
          },
          {
            id: 'q-8-1-3',
            question: 'Co znamená aktivní bankovní operace komerční banky?',
            options: [
              'Přijímání vkladů od klientů',
              'Poskytování úvěrů klientům',
              'Vydávání debetních karet zdarma',
              'Platba mezd pokladním',
            ],
            correctIndex: 1,
            explanation: 'Banka vystupuje při poskytování úvěrů jako věřitel (pohledávky = aktiva). Přijímání vkladů je pasivní operace.',
            topicTag: 'Bankovní produkty',
            difficulty: 'stredni',
          },
          {
            id: 'q-8-1-4',
            question: 'Jakou roli plní v ČR Fond pojištění vkladů (Garanční systém finančního trhu)?',
            options: [
              'Pojišťuje ztráty z nákupu kryptoměn',
              'Pojišťuje vklady v bankách do limitu ekvivalentu 100 000 EUR na klienta a banku',
              'Zaručuje 10% zisk z akcií',
              'Vyplácí důchody',
            ],
            correctIndex: 1,
            explanation: 'Zákonné pojištění vkladů v bankách a družstevních záložnách kryje až 100 000 EUR na jednoho vkladatele u jedné instituce.',
            topicTag: 'Bankovní produkty',
            difficulty: 'stredni',
          },
        ],
        openTask: {
          id: 'ot-8-1',
          prompt:
            'Investujete 50 000 Kč na 3 roky při úrokové sazbě 8 % p.a. (uvažujte zjednodušeně bez daně). Porovnejte konečnou částku při jednoduchém úročení a při složeném úročení s ročním připisováním úroků. O kolik korun je složené úročení výhodnější a proč je tento efekt ještě výraznější u 20letého investování?',
          hint: 'Jednoduché: 50 000 × (1 + 3 × 0,08). Složené: 50 000 × 1,08^3.',
          modelSolution:
            'Jednoduché úročení: 50 000 × 1,24 = 62 000 Kč. Složené úročení: 50 000 × (1,08)^3 = 50 000 × 1,259712 = 62 985,60 Kč. Rozdíl je 985,60 Kč ve prospěch složeného úročení. Při 20 letech roste kapitál exponenciálně (50 000 × 1,08^20 ≈ 233 048 Kč oproti jednoduchým 130 000 Kč), protože každým rokem generují úroky další úroky.',
          rubric:
            'Správné jednoduché (62 000 Kč), složené (62 985,60 Kč), rozdíl (985,60 Kč) a zmínka o exponenciálním efektu v čase.',
          topicTag: 'Složené úročení',
        },
      },
      {
        id: 'les-8-2',
        order: 16,
        moduleId: 'mod-8',
        title: 'Kapitálový trh, investování a mezinárodní obchod',
        subtitle: 'Akcie, dluhopisy, ETF, investiční trojúhelník a směnný kurz koruny',
        textbookRef: 'Klínský–Münch: Ekonomie / Závěrečné opakování k maturitě a absolutoriu',
        estimatedMinutes: 60,
        plan6mDayRange: 'Den 159–180',
        plan12mDayRange: 'Den 329–360',
        summary:
          'Závěrečná souhrnná lekce spojuje kapitálové trhy, pravidlo diverzifikace, vliv posílení/oslabení české koruny na exportéry i importéry a přípravu na zkoušku s vyznamenáním.',
        teacherOpening:
          'Gratuluji, dostali jsme se až k finální lekci našeho kurzu! Spojíme vše, co jsme se naučili — investiční trojúhelník, burzu cenných papírů i měnový kurz — abyste u závěrečné zkoušky zazářili na jedničku.',
        diagramType: 'none',
        sections: [
          {
            heading: 'Investiční trojúhelník a diverzifikace',
            content:
              'Žádná investice nemůže zároveň maximalizovat výnos, minimalizovat riziko a nabídnout okamžitou likviditu. Akcie a ETF nabízejí dlouhodobě vyšší výnos za cenu volatility (kolísání). Státní dluhopisy mívají nižší riziko i výnos. Diverzifikace znamená rozložení peněz do více aktiv a regionů.',
          },
          {
            heading: 'Apreciace a depreciace měny (CZK)',
            content:
              'Pokud koruna posílí (apreciuje, např. z 25 Kč/EUR na 23 Kč/EUR), zlevňuje se dovoz a dovolená v zahraničí — radují se importéři a turisté. Čeští exportéři však dostanou za stejný vývoz v eurech méně korun.',
            czechExample:
              'Exportér vyveze zboží za 100 000 EUR: při kurzu 25 Kč/EUR inkasuje 2 500 000 Kč, při silnější koruně 23 Kč/EUR jen 2 300 000 Kč.',
          },
        ],
        quizQuestions: [
          {
            id: 'q-8-2-1',
            question: 'Které tři vrcholy tvoří klasický magický investiční trojúhelník?',
            options: [
              'Výnos, riziko, likvidita',
              'Cena, náklady, daně',
              'Poptávka, nabídka, inflace',
              'Export, import, HDP',
            ],
            correctIndex: 0,
            explanation: 'Investor vždy vyvažuje očekávaný výnos, míru rizika a likviditu (rychlost přeměny na hotovost).',
            topicTag: 'Investiční trojúhelník',
            difficulty: 'zakladni',
          },
          {
            id: 'q-8-2-2',
            question: 'Česká koruna posílila z 25,50 Kč/EUR na 24,00 Kč/EUR. Pro koho je tato změna nejvýhodnější?',
            options: [
              'Pro českou firmu vyvážející většinu výroby do Německa',
              'Pro českého dovozce elektroniky z eurozóny',
              'Pro zahraniční turisty nakupující v Praze',
              'Pro věřitele půjčujícího v eurech českým bankám',
            ],
            correctIndex: 1,
            explanation: 'Silnější koruna znamená, že dovozce zaplatí za stejné zboží v eurech méně korun.',
            topicTag: 'Směnný kurz',
            difficulty: 'stredni',
          },
          {
            id: 'q-8-2-3',
            question: 'Co je hlavním rozdílem mezi akcií a dluhopisem?',
            options: [
              'Akcie představuje podíl na vlastnictví firmy (vlastní kapitál), dluhopis je potvrzením o půjčce (cizí kapitál)',
              'Dluhopis vždy vynáší více než akcie',
              'Akcii může vydat pouze stát',
              'Žádný rozdíl není',
            ],
            correctIndex: 0,
            explanation: 'Držitel akcie je spolumajitelem (má právo na dividendu a hlasování). Držitel dluhopisu je věřitelem s nárokem na úrok a splacení jistiny.',
            topicTag: 'Akcie a dluhopisy',
            difficulty: 'zakladni',
          },
          {
            id: 'q-8-2-4',
            question: 'Co znamená pojem diverzifikace portfolia?',
            options: [
              'Vsadit všechny úspory na jednu úspěšnou firmu',
              'Rozložit investice do různých aktiv, sektorů a měn za účelem snížení rizika',
              'Půjčit si peníze na nákup akcií',
              'Neplatit daně ze zisku',
            ],
            correctIndex: 1,
            explanation: 'Diverzifikace snižuje specifické riziko („nedávej všechna vejce do jednoho košíku“).',
            topicTag: 'Investování',
            difficulty: 'zakladni',
          },
        ],
        openTask: {
          id: 'ot-8-2',
          prompt:
            'Český podnik vyváží stroje do Německa za 50 000 EUR měsíčně. V prvním měsíci je kurz 25,20 Kč/EUR, ve druhém koruna posílí na 24,00 Kč/EUR. 1) Vypočítejte tržbu v Kč v obou měsících a rozdíl. 2) Jako finanční ředitel navrhněte, jak může podnik riziko výkyvu kurzu nebo ekonomického cyklu omezit a jak byste využil(a) volné firemní peníze (min. 2 nástroje podle investičního trojúhelníku).',
          hint: 'Porovnejte 50 000 × 25,20 a 50 000 × 24,00.',
          modelSolution:
            '1) 1. měsíc: 50 000 × 25,20 = 1 260 000 Kč. 2. měsíc: 50 000 × 24,00 = 1 200 000 Kč. Pokles tržby činí 60 000 Kč (−4,76 %) bez změny fyzického objemu prodeje. 2) Kurzové riziko lze omezit zajištěním (forward, devizový účet v EUR pro platby zahraničním dodavatelům — přirozený hedging). Volnou likviditu rozdělit podle investičního trojúhelníku: rezerva na spořicím účtu/repo fondu (vysoká likvidita, nízké riziko), zbytek do státních dluhopisů nebo diverzifikovaných ETF pro střednědobé až dlouhodobé zhodnocení.',
          rubric:
            'Správné tržby (1 260 000 a 1 200 000 Kč), rozdíl 60 000 Kč, návrh omezení kurzového rizika a smysluplná diverzifikace volných prostředků.',
          topicTag: 'Směnný kurz',
        },
      },
    ],
  },
];
