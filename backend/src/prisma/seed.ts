import type { AgeGroup, DiseaseCategory, Gender, Severity } from "@prisma/client";
import { prisma } from "../utils/prisma";

interface SeedDisease {
  slug: string;
  nameSw: string;
  nameEn: string;
  category: DiseaseCategory;
  descriptionSw: string;
  symptomsSw: string[];
  causesSw: string[];
  preventionSw: string[];
  treatmentSw: string;
  redFlagsSw: string[];
  ageGroups: AgeGroup[];
  gender: Gender;
  severity: Severity;
}

const ALL_AGES: AgeGroup[] = ["INFANT", "CHILD", "TEEN", "ADULT", "ELDERLY"];

const DISEASES: SeedDisease[] = [
  // ------------------------------------------------------------------
  // MAGONJWA YA KUAMBUKIZA
  // ------------------------------------------------------------------
  {
    slug: "malaria",
    nameSw: "Malaria",
    nameEn: "Malaria",
    category: "COMMUNICABLE",
    descriptionSw:
      "Homa ya malaria husababishwa na vimelea vinavyoenezwa na mbu jike aina ya Anopheles, anayeuma hasa jioni na usiku. Dalili ni homa, kichefuchefu, maumivu ya kichwa, na uchovu. Kama una dalili hizi baada ya kuumwa na mbu, nenda kwa daktari haraka — malaria inatibika vizuri ikigunduliwa mapema.",
    symptomsSw: [
      "Homa kali inayopanda na kushuka",
      "Kutetemeka na baridi kali, kisha jasho jingi",
      "Maumivu ya kichwa",
      "Kichefuchefu na kutapika",
      "Maumivu ya viungo na misuli",
      "Uchovu mwingi",
    ],
    causesSw: [
      "Kuumwa na mbu jike mwenye vimelea vya malaria",
      "Maji yaliyotuama karibu na nyumba ambapo mbu huzaliana",
      "Kulala bila chandarua, hasa kwenye maeneo ya joto na mvua",
      "Mara chache, mama mjamzito kumwambukiza mtoto au kuongezewa damu yenye vimelea",
    ],
    preventionSw: [
      "Lala ndani ya chandarua kilichowekwa dawa kila usiku",
      "Mwaga au funika maji yaliyotuama kuzunguka nyumba",
      "Vaa nguo ndefu jioni na tumia dawa ya kufukuza mbu",
      "Mjamzito apate dawa ya kinga ya malaria kliniki kwa ratiba aliyopewa",
      "Kubali dawa ya kuua mbu ndani ya nyumba ikitolewa na serikali kwenye eneo lako",
    ],
    treatmentSw:
      "Kipimo cha haraka au cha darubini hupima damu kuthibitisha malaria. Malaria isiyo kali hutibiwa kwa dawa mseto zenye artemisinin kwa siku tatu. Maliza dozi zote hata ukijisikia nafuu. Malaria kali hutibiwa hospitalini kwa dawa ya sindano. Usinunue dawa bila kipimo, na usitegemee dawa za kienyeji pekee.",
    redFlagsSw: [
      "Kuchanganyikiwa, kuweweseka au kupoteza fahamu",
      "Degedege (kifafa)",
      "Mkojo mweusi au macho kuwa ya manjano",
      "Kushindwa kunywa au kutapika kila kitu",
      "Kupumua kwa shida",
      "Mtoto mdogo au mjamzito mwenye homa — nenda hospitali mara moja",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "homa-ya-matumbo",
    nameSw: "Homa ya matumbo",
    nameEn: "Typhoid fever",
    category: "COMMUNICABLE",
    descriptionSw:
      "Homa ya matumbo husababishwa na bakteria aitwaye Salmonella Typhi, anayepatikana kwenye chakula na maji machafu. Mtu huambukizwa anapokula au kunywa vitu vilivyochafuliwa na kinyesi cha mgonjwa. Ugonjwa huu unatibika kwa dawa za antibiotiki ukigunduliwa mapema.",
    symptomsSw: [
      "Homa inayopanda polepole kwa siku kadhaa",
      "Maumivu ya tumbo",
      "Kichwa kuuma na uchovu mwingi",
      "Kukosa hamu ya kula",
      "Kuharisha au kufunga choo",
      "Vipele vidogo vya rangi ya waridi kifuani (si kila mgonjwa)",
    ],
    causesSw: [
      "Kunywa maji yasiyochemshwa au yasiyotibiwa",
      "Kula chakula kilichoshikwa na mtu asiyenawa mikono baada ya kutoka chooni",
      "Kula matunda na mboga zilizooshwa kwa maji machafu",
      "Ukosefu wa vyoo safi na maji salama",
      "Kuishi karibu na mtu mwenye ugonjwa huu bila kuzingatia usafi",
    ],
    preventionSw: [
      "Chemsha maji ya kunywa au yatibu kwa dawa ya klorini",
      "Nawa mikono kwa maji safi na sabuni baada ya kutoka chooni na kabla ya kula",
      "Pika chakula vizuri na ukile kikiwa cha moto",
      "Osha matunda na mboga kwa maji salama",
      "Tumia choo na usitupe kinyesi ovyo",
      "Uliza kliniki kuhusu chanjo ya homa ya matumbo",
    ],
    treatmentSw:
      "Daktari atapima damu au kinyesi kuthibitisha ugonjwa. Matibabu ni antibiotiki kwa siku kadhaa kulingana na ushauri wa daktari; maliza dozi yote hata ukipona mapema. Pumzika, kunywa maji mengi na kula chakula laini. Usijitibu kwa dawa za dukani bila kipimo, kwa sababu bakteria wengine hawafi tena kwa dawa za kawaida.",
    redFlagsSw: [
      "Maumivu makali ya tumbo ghafla",
      "Kinyesi chenye damu au cheusi",
      "Homa kali inayodumu zaidi ya siku tatu bila nafuu",
      "Kuchanganyikiwa au usingizi mzito",
      "Dalili za kukosa maji mwilini: mdomo mkavu na kukojoa kidogo",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "MODERATE",
  },
  {
    slug: "kifua-kikuu",
    nameSw: "Kifua kikuu (TB)",
    nameEn: "Tuberculosis (TB)",
    category: "COMMUNICABLE",
    descriptionSw:
      "Kifua kikuu husababishwa na bakteria wanaoshambulia hasa mapafu, na huambukizwa kwa hewa mgonjwa anapokohoa au kupiga chafya. Dalili kuu ni kikohozi cha wiki mbili au zaidi. Habari njema ni kwamba kifua kikuu kinatibika kabisa, na matibabu ni bure katika hospitali za serikali.",
    symptomsSw: [
      "Kikohozi cha wiki mbili au zaidi, wakati mwingine chenye makohozi yenye damu",
      "Homa ya jioni na jasho jingi usiku",
      "Kupungua uzito bila sababu",
      "Kukosa hamu ya kula",
      "Uchovu na maumivu ya kifua",
    ],
    causesSw: [
      "Bakteria wa kifua kikuu wanaosambaa hewani mgonjwa anapokohoa",
      "Kuishi au kufanya kazi karibu na mgonjwa ambaye hajaanza matibabu",
      "Kinga dhaifu ya mwili, kwa mfano VVU, utapiamlo au kisukari",
      "Msongamano wa watu na vyumba visivyo na hewa safi",
      "Uvutaji sigara na pombe nyingi",
    ],
    preventionSw: [
      "Mtoto apate chanjo ya BCG akizaliwa",
      "Pima kifua kikuu ukikohoa kwa zaidi ya wiki mbili",
      "Mgonjwa afunike mdomo anapokohoa na afungue madirisha ndani ya nyumba",
      "Wanaoishi na mgonjwa wapimwe na wapewe ushauri wa kinga",
      "Wenye VVU wapimwe kifua kikuu mara kwa mara",
      "Maliza dawa zote ulizopewa",
    ],
    treatmentSw:
      "Mgonjwa hupima makohozi au kipimo cha haraka hospitalini. Kifua kikuu cha kawaida hutibiwa kwa mchanganyiko wa dawa kwa angalau miezi sita, na dawa ni bure katika vituo vya serikali. Ni muhimu kumeza dawa kila siku bila kuacha, hata ukijisikia vizuri baada ya wiki chache; kuacha mapema kunaweza kusababisha kifua kikuu sugu ambacho ni kigumu kutibu. Mgonjwa anayetumia dawa ipasavyo huambukiza kidogo sana baada ya wiki mbili hadi tatu.",
    redFlagsSw: [
      "Kukohoa damu nyingi",
      "Kupumua kwa shida au kukosa pumzi",
      "Kupungua uzito kwa kasi kubwa",
      "Homa kali pamoja na kuchanganyikiwa au kichwa kuuma sana",
      "Mtoto mwenye kikohozi cha muda mrefu anayezidi kudhoofika",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "kipindupindu",
    nameSw: "Kipindupindu",
    nameEn: "Cholera",
    category: "COMMUNICABLE",
    descriptionSw:
      "Kipindupindu ni ugonjwa wa kuhara wa ghafla unaosababishwa na bakteria wanaopatikana kwenye maji na chakula chafu. Unaweza kumwondolea mtu maji mengi mwilini ndani ya masaa machache, hivyo ni hatari sana, hasa kwa watoto. Ukipata matibabu haraka, mgonjwa hupona.",
    symptomsSw: [
      "Kuharisha maji mengi mfano wa maji ya mchele, bila maumivu makali",
      "Kutapika",
      "Kiu kali",
      "Misuli kukaza na kuuma",
      "Mdomo mkavu na macho kuzama",
      "Kukojoa kidogo au kutokojoa kabisa",
    ],
    causesSw: [
      "Kunywa maji ya mto, kisima au bomba yaliyochafuliwa",
      "Kula chakula kisichopikwa vizuri au kilichoshikwa kwa mikono michafu",
      "Kinyesi cha mgonjwa kuingia kwenye vyanzo vya maji",
      "Ukosefu wa vyoo na maji safi, hasa wakati wa mafuriko au kwenye kambi zenye msongamano",
      "Kula samaki au vyakula vya baharini ambavyo havijapikwa vizuri",
    ],
    preventionSw: [
      "Chemsha au tibu maji ya kunywa",
      "Nawa mikono kwa sabuni baada ya kutoka chooni na kabla ya kula",
      "Tumia choo na usiruhusu kinyesi kuchafua vyanzo vya maji",
      "Pika chakula vizuri na ukifunike",
      "Pata chanjo ya kinywa inapotolewa wakati wa mlipuko",
    ],
    treatmentSw:
      "Hii ni dharura. Anza mara moja kumnywesha mgonjwa maji ya chumvi na sukari (ORS) kidogokidogo huku ukimpeleka hospitali au kituo cha afya cha karibu. Wagonjwa wengi hupona kwa kunywa ORS tu; wenye hali mbaya hupewa maji kwa mshipa na antibiotiki. Kipindupindu huripotiwa kwa mamlaka za afya, kwa hivyo toa taarifa mapema ili kuzuia kuenea.",
    redFlagsSw: [
      "Kuharisha na kutapika kusikoisha",
      "Kuzimia au kuwa dhaifu sana",
      "Macho kuzama na ngozi kurudi polepole ukiibana",
      "Kutokojoa kwa saa sita au zaidi",
      "Degedege",
      "Mtoto kushindwa kunywa au kunyonya",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "vvu-ukimwi",
    nameSw: "VVU na UKIMWI",
    nameEn: "HIV and AIDS",
    category: "COMMUNICABLE",
    descriptionSw:
      "VVU ni virusi vinavyoshambulia kinga ya mwili, na UKIMWI ni hatua ya mwisho ikiwa virusi havikutibiwa. VVU huambukizwa kwa kujamiiana bila kinga, kwa damu, kwa sindano zilizotumika, na kutoka kwa mama kwenda kwa mtoto. Leo kuna dawa zinazomwezesha mtu kuishi maisha marefu na yenye afya.",
    symptomsSw: [
      "Mwanzoni huenda kusiwe na dalili kabisa — kipimo ndicho kinachoonyesha",
      "Homa na koo kuuma wiki chache baada ya kuambukizwa",
      "Uchovu wa muda mrefu",
      "Kuvimba tezi shingoni au kwapani",
      "Kupungua uzito, kuharisha kwa muda mrefu na vidonda mdomoni",
      "Kuugua mara kwa mara magonjwa kama kifua kikuu au nimonia",
    ],
    causesSw: [
      "Kujamiiana bila kinga na mtu mwenye VVU",
      "Kuchangia sindano, wembe au vifaa vya kuchoma vyenye damu",
      "Kuongezewa damu isiyopimwa (ni nadra sana siku hizi)",
      "Mama mwenye VVU kumwambukiza mtoto wakati wa ujauzito, kujifungua au kunyonyesha bila dawa",
      "VVU haviambukizwi kwa kushikana mikono, kula pamoja au kukumbatiana",
    ],
    preventionSw: [
      "Tumia kondomu kila mara",
      "Pima VVU mara kwa mara ili ujue hali yako",
      "Dawa ya kinga kabla ya kuambukizwa inapatikana kwa walio hatarini — uliza kliniki",
      "Mjamzito apimwe na aanze dawa mapema ili mtoto azaliwe bila VVU",
      "Usichangie sindano wala wembe",
      "Tohara ya kitabibu kwa wanaume hupunguza hatari",
    ],
    treatmentSw:
      "Hakuna dawa ya kumaliza virusi kabisa, lakini dawa za kufubaza VVU (ARV) humsaidia mtu kuishi muda mrefu na kuwa na afya njema. Dawa hutolewa bila malipo katika vituo vya serikali na humezwa kila siku maisha yote. Mtu anayetumia dawa vizuri hadi virusi visionekane kwenye damu hawezi kumwambukiza mwenzi wake kwa kujamiiana. Ukikutwa na VVU, anza dawa haraka na uhudhurie kliniki kama ulivyoelekezwa.",
    redFlagsSw: [
      "Homa ya zaidi ya wiki mbili au kikohozi kisichoisha",
      "Kuharisha kwa wiki kadhaa na kupungua uzito haraka",
      "Kupumua kwa shida",
      "Kuchanganyikiwa au kichwa kuuma sana",
      "Ulijamiiana bila kinga au ulichomwa na sindano chafu: nenda hospitali ndani ya saa 72 upate dawa ya dharura",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "homa-ya-ini-aina-b",
    nameSw: "Homa ya ini aina ya B",
    nameEn: "Hepatitis B",
    category: "COMMUNICABLE",
    descriptionSw:
      "Homa ya ini aina ya B husababishwa na virusi vinavyoshambulia ini. Huambukizwa kwa damu na majimaji ya mwili, kwa kujamiiana bila kinga, na kutoka kwa mama kwenda kwa mtoto wakati wa kuzaliwa. Watu wengi hawaoni dalili kwa miaka mingi, ndiyo maana kupima ni muhimu. Chanjo inalinda vizuri sana.",
    symptomsSw: [
      "Mara nyingi hakuna dalili mwanzoni",
      "Uchovu mwingi",
      "Macho na ngozi kuwa ya manjano",
      "Mkojo mweusi kama chai",
      "Maumivu upande wa juu wa kulia wa tumbo",
      "Kichefuchefu na kukosa hamu ya kula",
    ],
    causesSw: [
      "Virusi vya hepatitis B vinavyoambukiza ini",
      "Mama mwenye virusi kumwambukiza mtoto wakati wa kuzaa",
      "Kujamiiana bila kinga",
      "Kuchangia sindano, wembe, miswaki au vifaa vya kuchoma",
      "Kuchomwa kwa bahati mbaya na sindano kazini, kwa wahudumu wa afya",
    ],
    preventionSw: [
      "Hakikisha mtoto anakamilisha chanjo zote kliniki, ikiwemo ya hepatitis B",
      "Watu wazima ambao hawajachanjwa wapime kisha wachanje",
      "Tumia kondomu",
      "Usichangie sindano, wembe au miswaki",
      "Mjamzito apimwe hepatitis B kwenye kliniki ya wajawazito",
      "Wahudumu wa afya wapate chanjo kamili",
    ],
    treatmentSw:
      "Kipimo cha damu huonyesha kama una virusi. Homa ya ini ya muda mfupi mara nyingi hupona yenyewe kwa kupumzika, kunywa maji mengi na kuepuka pombe. Ile ya muda mrefu hufuatiliwa na daktari kwa vipimo vya ini, na wengine hupewa dawa za kila siku za kudhibiti virusi. Usinywe pombe wala dawa zinazoharibu ini bila ushauri wa daktari.",
    redFlagsSw: [
      "Manjano kali ya macho na ngozi",
      "Kutapika damu au kinyesi cheusi",
      "Tumbo kuvimba na kujaa maji",
      "Kuchanganyikiwa au usingizi usio wa kawaida",
      "Maumivu makali ya tumbo upande wa kulia",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "MODERATE",
  },
  {
    slug: "uviko-19",
    nameSw: "UVIKO-19",
    nameEn: "COVID-19",
    category: "COMMUNICABLE",
    descriptionSw:
      "UVIKO-19 husababishwa na virusi vya corona vinavyoenea kwa hewa mtu mwenye maambukizi anapokohoa, kupiga chafya au kuongea. Watu wengi hupata dalili nyepesi kama za mafua, lakini wazee na wenye magonjwa sugu wanaweza kuugua sana. Chanjo na tabia za usafi hupunguza hatari kubwa.",
    symptomsSw: [
      "Homa",
      "Kikohozi kikavu",
      "Koo kuuma na mafua ya pua",
      "Kupoteza ladha au harufu",
      "Uchovu na maumivu ya mwili",
      "Kukosa pumzi katika hali kali",
    ],
    causesSw: [
      "Virusi vya corona aina ya SARS-CoV-2",
      "Kuvuta hewa yenye matone kutoka kwa mgonjwa",
      "Kugusa sehemu zilizochafuka kisha kugusa uso",
      "Kukaa karibu na watu wengi kwenye vyumba visivyo na hewa ya kutosha",
      "Kinga dhaifu ya mwili hufanya ugonjwa kuwa mkali zaidi",
    ],
    preventionSw: [
      "Pata chanjo na dozi za nyongeza unapopendekezwa",
      "Nawa mikono mara kwa mara kwa sabuni",
      "Vaa barakoa kwenye msongamano au ukiwa mgonjwa",
      "Fungua madirisha ili hewa iingie",
      "Baki nyumbani ukiumwa ili usiwaambukize wengine",
      "Wazee na wenye magonjwa sugu wawe waangalifu zaidi",
    ],
    treatmentSw:
      "Wengi hupona nyumbani: pumzika, kunywa maji mengi, kula vizuri, na tumia dawa ya kupunguza homa kama ulivyoshauriwa na mfamasia. Jitenge na wengine ili usiwaambukize. Wazee, wajawazito na wenye magonjwa sugu wamwone daktari mapema, kwani wengine wanaweza kupewa dawa maalum. Usitumie antibiotiki bila ushauri, kwa sababu hazitibu virusi.",
    redFlagsSw: [
      "Kukosa pumzi au kupumua kwa shida",
      "Maumivu au kubana kifuani kunakoendelea",
      "Midomo au uso kuwa na rangi ya bluu",
      "Kuchanganyikiwa au kushindwa kuamka",
      "Homa kali isiyoshuka kwa zaidi ya siku tatu",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "MODERATE",
  },

  // ------------------------------------------------------------------
  // MAGONJWA YASIYOAMBUKIZA
  // ------------------------------------------------------------------
  {
    slug: "kisukari",
    nameSw: "Kisukari",
    nameEn: "Diabetes mellitus",
    category: "NCD",
    descriptionSw:
      "Kisukari ni hali ambapo sukari kwenye damu inabaki juu kwa sababu mwili hautengenezi insulini ya kutosha, au hauitumii vizuri. Insulini ni kichocheo kinachosaidia sukari kuingia kwenye seli ili itoe nguvu. Usipodhibiti kisukari, huharibu macho, figo, neva na moyo; lakini ukidhibiti vizuri, unaweza kuishi maisha marefu.",
    symptomsSw: [
      "Kiu kali na kunywa maji mengi",
      "Kukojoa mara kwa mara, hasa usiku",
      "Njaa kupita kiasi na uchovu",
      "Kupungua uzito bila sababu",
      "Kuona ukungu",
      "Vidonda vinavyochelewa kupona na kufa ganzi miguuni",
    ],
    causesSw: [
      "Mwili kushindwa kutengeneza insulini (aina ya kwanza, mara nyingi kwa watoto na vijana)",
      "Mwili kutoitikia insulini ipasavyo (aina ya pili, hasa kwa watu wazima)",
      "Unene, kitambi na kukosa mazoezi",
      "Kurithi kutoka kwa wazazi au ndugu",
      "Lishe yenye sukari na mafuta mengi",
      "Kisukari cha mimba kwa baadhi ya wajawazito",
    ],
    preventionSw: [
      "Fanya mazoezi angalau dakika 30 siku nyingi za wiki",
      "Kula mboga, matunda, nafaka zisizokobolewa na kunde",
      "Punguza soda, vinywaji vyenye sukari na vyakula vya kukaanga",
      "Dumisha uzito unaofaa",
      "Pima sukari kila mwaka ukiwa na miaka 40 au zaidi, au una ndugu mwenye kisukari",
      "Epuka sigara",
    ],
    treatmentSw:
      "Daktari hupima sukari ya damu kuthibitisha. Aina ya kwanza inahitaji insulini ya sindano maisha yote. Aina ya pili hudhibitiwa kwa lishe bora, mazoezi, vidonge, na wakati mwingine insulini. Tumia dawa kila siku hata ukijisikia vizuri, pima sukari mara kwa mara, kagua miguu yako kila siku, na hudhuria kliniki ya kisukari ili macho, figo na miguu vikaguliwe kila mwaka.",
    redFlagsSw: [
      "Kuzimia au kuchanganyikiwa",
      "Kupumua haraka na pumzi yenye harufu ya matunda",
      "Kutapika kusikoisha pamoja na maumivu ya tumbo",
      "Jasho jingi, kutetemeka na kizunguzungu (sukari kushuka) — kunywa kitu kitamu kisha nenda hospitali",
      "Kidonda cha mguu chenye usaha au kinachoanza kuoza",
      "Kupoteza uwezo wa kuona ghafla",
    ],
    ageGroups: ["CHILD", "TEEN", "ADULT", "ELDERLY"],
    gender: "ALL",
    severity: "MODERATE",
  },
  {
    slug: "shinikizo-la-damu",
    nameSw: "Shinikizo la damu",
    nameEn: "Hypertension (high blood pressure)",
    category: "NCD",
    descriptionSw:
      "Shinikizo la damu ni hali ambapo damu inasukumwa kwenye mishipa kwa nguvu kupita kiasi. Mara nyingi huitwa 'muuaji kimya' kwa sababu watu wengi hawana dalili kabisa. Likiachwa bila kudhibitiwa, husababisha kiharusi, shambulio la moyo na ugonjwa wa figo.",
    symptomsSw: [
      "Mara nyingi hakuna dalili kabisa",
      "Maumivu ya kichwa, hasa asubuhi",
      "Kizunguzungu",
      "Kuona ukungu",
      "Moyo kwenda mbio",
      "Damu kutoka puani (mara chache)",
    ],
    causesSw: [
      "Chumvi nyingi kwenye chakula",
      "Unene na kukosa mazoezi",
      "Pombe nyingi na uvutaji sigara",
      "Msongo wa mawazo wa muda mrefu",
      "Kurithi kutoka kwa familia",
      "Umri kuongezeka na magonjwa ya figo",
    ],
    preventionSw: [
      "Punguza chumvi, vyakula vya makopo na vya kukaanga",
      "Kula matunda, mboga, ndizi na maharage",
      "Tembea au fanya mazoezi angalau dakika 30 kila siku",
      "Punguza pombe na uache sigara",
      "Pima shinikizo la damu angalau mara moja kwa mwaka",
      "Lala vya kutosha na punguza msongo wa mawazo",
    ],
    treatmentSw:
      "Shinikizo la damu hupimwa kwa mashine mara kadhaa. Matibabu ni mabadiliko ya lishe na maisha pamoja na vidonge vya kila siku vinavyopunguza shinikizo. Dawa hizi hutumika kwa muda mrefu — usiache hata ukijisikia vizuri, na usibadilishe dozi bila ushauri wa daktari. Pima shinikizo mara kwa mara na uende kwenye ukaguzi kama ulivyopangiwa.",
    redFlagsSw: [
      "Maumivu makali ya kichwa ghafla",
      "Kinywa kupinda upande mmoja au mkono na mguu kushindwa kusogea (dalili za kiharusi)",
      "Maumivu ya kifua yanayosambaa mkono wa kushoto au taya",
      "Kukosa pumzi",
      "Kupoteza uwezo wa kuona au kuzimia",
      "Degedege kwa mjamzito mwenye shinikizo kubwa la damu",
    ],
    ageGroups: ["ADULT", "ELDERLY"],
    gender: "ALL",
    severity: "MODERATE",
  },
  {
    slug: "pumu",
    nameSw: "Pumu",
    nameEn: "Asthma",
    category: "NCD",
    descriptionSw:
      "Pumu ni ugonjwa unaofanya mirija ya hewa kwenye mapafu kuvimba na kubana, hivyo kupumua kunakuwa kugumu. Hutokea kwa mashambulizi yanayoweza kuchochewa na vumbi, moshi, baridi au mazoezi makali. Pumu haiponi kabisa, lakini inadhibitiwa vizuri kwa dawa na kuepuka vichochezi.",
    symptomsSw: [
      "Kukohoa, hasa usiku au asubuhi",
      "Kupumua kwa mluzi (sauti ya filimbi kifuani)",
      "Kubana kwa kifua",
      "Kukosa pumzi, hasa wakati wa mazoezi",
      "Kupumua kwa kasi wakati wa shambulio",
    ],
    causesSw: [
      "Kurithi — familia yenye pumu au mzio",
      "Vumbi, wadudu wa ndani na manyoya ya wanyama",
      "Moshi wa kuni, makaa na sigara",
      "Mafua na maambukizi ya kifua",
      "Hewa baridi, mazoezi makali na hisia kali",
      "Baadhi ya dawa na vyakula vinavyosababisha mzio",
    ],
    preventionSw: [
      "Tambua vichochezi vyako na uviepuke",
      "Pika jikoni penye hewa ya kutosha na moshi mdogo",
      "Epuka sigara na moshi wa wengine",
      "Safisha matandiko na nyumba ili kuondoa vumbi",
      "Tumia dawa ya kinga kila siku kama daktari alivyoagiza",
      "Uliza kliniki kuhusu chanjo ya mafua na nimonia",
    ],
    treatmentSw:
      "Kuna aina mbili za dawa: ya kupunguza shambulio haraka (kifaa cha kuvuta dawa, kinachojulikana kama bomba la pumu) na dawa ya kudhibiti ugonjwa kila siku. Beba kifaa cha dharura kila mahali na jifunze kukitumia ipasavyo. Mtoto wa shule amweleze mwalimu hali yake. Hudhuria kliniki ili daktari aone kama dawa zinakutosha. Usitumie dawa za mafua ovyo bila ushauri.",
    redFlagsSw: [
      "Kushindwa kuongea sentensi nzima kwa sababu ya kukosa pumzi",
      "Midomo au kucha kuwa na rangi ya bluu",
      "Dawa ya dharura haisaidii baada ya dakika 10 hadi 20",
      "Kupumua kwa kasi sana huku kifua kikivutika ndani",
      "Kuchanganyikiwa au uchovu uliopitiliza wakati wa shambulio",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "MODERATE",
  },
  {
    slug: "saratani-ya-matiti",
    nameSw: "Saratani ya matiti",
    nameEn: "Breast cancer",
    category: "NCD",
    descriptionSw:
      "Saratani ya matiti hutokea pale seli za titi zinapoanza kukua bila udhibiti na kutengeneza uvimbe. Ni mojawapo ya saratani zinazowapata wanawake wengi zaidi, lakini ikigunduliwa mapema inatibika kwa kiwango kikubwa. Kujichunguza matiti kila mwezi ni hatua rahisi inayoweza kuokoa maisha.",
    symptomsSw: [
      "Uvimbe au kinundu kwenye titi au kwapani",
      "Mabadiliko ya umbo au ukubwa wa titi",
      "Ngozi ya titi kuwa na mashimo kama ganda la chungwa",
      "Chuchu kuingia ndani au kutoa majimaji au damu",
      "Uwekundu au kidonda kwenye titi kisichopona",
      "Maumivu yasiyoisha (mara chache ndiyo dalili ya kwanza)",
    ],
    causesSw: [
      "Umri kuongezeka",
      "Kurithi — mama, dada au bibi mwenye saratani ya matiti",
      "Kuanza hedhi mapema sana au kukoma hedhi kuchelewa",
      "Unene, kukosa mazoezi na pombe nyingi",
      "Kutonyonyesha au kutozaa kabisa",
      "Kutumia homoni za nje kwa muda mrefu bila ushauri wa daktari",
    ],
    preventionSw: [
      "Jichunguze matiti mara moja kila mwezi, siku chache baada ya hedhi",
      "Mwone mhudumu wa afya akuchunguze matiti angalau mara moja kwa mwaka",
      "Fanya kipimo cha picha ya matiti (mamografia) kuanzia umri wa miaka 40 hadi 50 kama daktari anavyoshauri",
      "Nyonyesha watoto wako",
      "Dumisha uzito mzuri, fanya mazoezi na punguza pombe",
      "Wenye historia ya saratani kwenye familia waende uchunguzi mapema zaidi",
    ],
    treatmentSw:
      "Daktari huchunguza titi, hupiga picha na huchukua kipande kidogo cha uvimbe kupimwa. Matibabu hutegemea hatua ya ugonjwa na yanaweza kujumuisha upasuaji, mionzi, dawa za kemikali na dawa za homoni. Ikigunduliwa mapema, nafasi ya kupona ni kubwa sana. Hospitali kuu za kaunti na za taifa hutoa huduma ya saratani — muulize daktari wako akuelekeze. Usichelewe kwa kukimbilia matibabu ya kienyeji pekee.",
    redFlagsSw: [
      "Kinundu kipya kwenye titi au kwapani — usisubiri, nenda ukaguliwe wiki hii",
      "Titi kubadilika umbo au ngozi kuwa na mashimo",
      "Chuchu kutoa damu",
      "Kidonda cha titi kisichopona",
      "Kupungua uzito kwa kasi, maumivu ya mifupa au kikohozi kwa mtu mwenye historia ya saratani",
    ],
    ageGroups: ["ADULT", "ELDERLY"],
    gender: "FEMALE",
    severity: "SEVERE",
  },
  {
    slug: "saratani-ya-shingo-ya-kizazi",
    nameSw: "Saratani ya shingo ya kizazi",
    nameEn: "Cervical cancer",
    category: "NCD",
    descriptionSw:
      "Saratani ya shingo ya kizazi husababishwa karibu kila mara na virusi vya HPV vinavyoenezwa kwa kujamiiana. Hukua polepole kwa miaka mingi, na inaweza kugunduliwa na kutibiwa kabla haijawa saratani kamili kupitia uchunguzi rahisi. Chanjo ya HPV kwa wasichana huwalinda dhidi yake.",
    symptomsSw: [
      "Mara nyingi hakuna dalili mwanzoni",
      "Kutokwa damu ukeni baada ya kujamiiana",
      "Kutokwa damu kati ya hedhi au baada ya kukoma hedhi",
      "Ute ukeni wenye harufu mbaya au damu",
      "Maumivu wakati wa kujamiiana",
      "Maumivu ya nyonga au mgongo katika hatua za juu",
    ],
    causesSw: [
      "Maambukizi ya muda mrefu ya virusi vya HPV",
      "Kuanza kujamiiana katika umri mdogo",
      "Kuwa na wapenzi wengi, au mwenzi mwenye wapenzi wengi",
      "Kinga dhaifu ya mwili, hasa kutokana na VVU",
      "Uvutaji sigara",
      "Kutopima mara kwa mara",
    ],
    preventionSw: [
      "Wasichana wadogo, kuanzia umri wa miaka 9 hadi 14, wapate chanjo ya HPV kupitia mpango wa chanjo wa serikali",
      "Wanawake wapime shingo ya kizazi kuanzia miaka 25, au mapema zaidi wenye VVU, na warudie kama walivyoshauriwa",
      "Tumia kondomu",
      "Usivute sigara",
      "Pima hata ukiwa huna dalili — kipimo huchukua dakika chache",
    ],
    treatmentSw:
      "Mabadiliko ya awali yakigunduliwa hutibiwa kwa njia rahisi kama kuganda kwa baridi au kuondoa sehemu ndogo ya shingo ya kizazi, mara nyingi siku hiyo hiyo. Saratani iliyoendelea hutibiwa kwa upasuaji, mionzi na dawa za kemikali. Matokeo ni mazuri sana ikigunduliwa mapema, ndiyo maana kupima ni muhimu kuliko kitu kingine chochote.",
    redFlagsSw: [
      "Kutokwa damu ukeni kusikoeleweka, hasa baada ya kujamiiana",
      "Kutokwa damu nyingi isiyoisha",
      "Ute wenye harufu kali na damu",
      "Maumivu makali ya nyonga au mgongo",
      "Kuvimba miguu au kushindwa kukojoa",
    ],
    ageGroups: ["TEEN", "ADULT", "ELDERLY"],
    gender: "FEMALE",
    severity: "SEVERE",
  },
  {
    slug: "saratani-ya-tezi-dume",
    nameSw: "Saratani ya tezi dume",
    nameEn: "Prostate cancer",
    category: "NCD",
    descriptionSw:
      "Tezi dume ni kiungo kidogo cha wanaume kilicho chini ya kibofu cha mkojo, kinachotengeneza sehemu ya majimaji ya shahawa. Saratani ya tezi dume hutokea seli za tezi hii zinapokua bila udhibiti, na huwapata sana wanaume wenye umri mkubwa. Mara nyingi hukua polepole, na ikigunduliwa mapema inatibika.",
    symptomsSw: [
      "Kukojoa mara nyingi, hasa usiku",
      "Mkojo kutoka polepole au kukatikakatika",
      "Kuhisi kibofu hakijatoka chote",
      "Damu kwenye mkojo au shahawa",
      "Maumivu ya mgongo, nyonga au mapaja",
      "Matatizo ya nguvu za kiume",
    ],
    causesSw: [
      "Umri zaidi ya miaka 50",
      "Kurithi — baba au ndugu mwenye saratani hii",
      "Wanaume wenye asili ya Kiafrika wako hatarini zaidi",
      "Unene na lishe yenye mafuta mengi ya wanyama",
      "Kukosa mazoezi",
    ],
    preventionSw: [
      "Kula mboga, matunda na samaki kwa wingi",
      "Fanya mazoezi na dumisha uzito mzuri",
      "Wanaume wenye miaka 50 au zaidi (au 45 wenye historia ya familia) wazungumze na daktari kuhusu uchunguzi wa PSA",
      "Usipuuze matatizo ya kukojoa",
      "Hakuna kinga ya uhakika, kwa hivyo uchunguzi wa mapema ndio silaha bora",
    ],
    treatmentSw:
      "Daktari hupima damu (kipimo cha PSA), huchunguza tezi na huchukua sampuli kuthibitisha. Saratani ndogo inayokua polepole inaweza kufuatiliwa tu; nyingine hutibiwa kwa upasuaji, mionzi au dawa za homoni. Matibabu yanaweza kuathiri mkojo na nguvu za kiume, kwa hivyo zungumza wazi na daktari wako kuhusu chaguo zote.",
    redFlagsSw: [
      "Kushindwa kabisa kukojoa",
      "Damu kwenye mkojo",
      "Maumivu makali ya mgongo au mifupa",
      "Miguu kuvimba au kupoteza nguvu miguuni",
      "Kupungua uzito kwa kasi",
    ],
    ageGroups: ["ADULT", "ELDERLY"],
    gender: "MALE",
    severity: "SEVERE",
  },
  {
    slug: "selimundu",
    nameSw: "Ugonjwa wa selimundu",
    nameEn: "Sickle cell disease",
    category: "NCD",
    descriptionSw:
      "Selimundu ni ugonjwa wa kurithi ambapo chembe nyekundu za damu zinakuwa na umbo la mundu (kama mpevu) badala ya duara, hivyo zinakwama kwenye mishipa na kufa mapema. Husababisha upungufu wa damu na vipindi vya maumivu makali. Mtoto huupata anaporithi jeni kutoka kwa wazazi wote wawili; hauambukizwi kwa kuishi na mgonjwa.",
    symptomsSw: [
      "Maumivu makali ya ghafla mifupani, kifuani, tumboni au mgongoni",
      "Uchovu na uso kupauka",
      "Macho kuwa ya manjano",
      "Mikono na miguu ya mtoto kuvimba na kuuma",
      "Maambukizi ya mara kwa mara",
      "Ukuaji wa polepole kwa watoto",
    ],
    causesSw: [
      "Kurithi jeni ya mundu kutoka kwa mama na baba",
      "Wazazi wawili wenye 'chembe ya mundu' (wabebaji) wana nafasi moja kati ya nne ya kuzaa mtoto mwenye ugonjwa katika kila ujauzito",
      "Ni wa kawaida zaidi kwenye maeneo yenye historia ya malaria nyingi, kama Pwani na kanda ya Ziwa Victoria",
      "Mashambulizi huchochewa na baridi, kukosa maji mwilini, maambukizi na uchovu mkali",
    ],
    preventionSw: [
      "Wanandoa wapime chembe ya mundu kabla ya kuzaa na wapate ushauri nasaha",
      "Mtoto apimwe mapema na aanze kuhudhuria kliniki maalum",
      "Kunywa maji mengi kila siku",
      "Epuka baridi kali na uchovu uliopitiliza",
      "Mtoto apate chanjo zote, ikiwemo ya nimonia, na dawa ya kinga ya malaria",
      "Tibu homa haraka, usisubiri",
    ],
    treatmentSw:
      "Tiba ya kudumu ni ngumu, lakini huduma bora hupunguza mashambulizi na kurefusha maisha. Mgonjwa hupewa asidi ya foliki, dawa za maumivu, dawa ya kinga ya maambukizi (hasa kwa watoto), na baadhi hupewa dawa ya hydroxyurea. Mashambulizi ya maumivu hutibiwa hospitalini kwa dawa za maumivu na maji. Mgonjwa hufuatiliwa kliniki mara kwa mara. Upandikizaji wa uboho unapatikana kwa baadhi ya wagonjwa katika vituo maalum.",
    redFlagsSw: [
      "Homa ya nyuzi joto 38 au zaidi, hasa kwa mtoto — nenda hospitali mara moja",
      "Maumivu makali yasiyopungua kwa dawa",
      "Dalili za kiharusi: kinywa kupinda au udhaifu wa upande mmoja wa mwili",
      "Kukosa pumzi pamoja na maumivu ya kifua",
      "Tumbo kuvimba upande wa kushoto na uso kupauka sana",
      "Manjano mapya na makali",
    ],
    ageGroups: ALL_AGES,
    gender: "ALL",
    severity: "SEVERE",
  },

  // ------------------------------------------------------------------
  // WATOTO CHINI YA MIAKA 5
  // ------------------------------------------------------------------
  {
    slug: "surua",
    nameSw: "Surua",
    nameEn: "Measles",
    category: "CHILD_UNDER5",
    descriptionSw:
      "Surua ni ugonjwa unaoambukiza sana unaosababishwa na virusi, na huenea kwa hewa mtoto mwenye surua anapokohoa au kupiga chafya. Husababisha homa na vipele vyekundu mwilini. Surua inaweza kusababisha nimonia, kuhara na hata kifo kwa watoto wadogo, lakini chanjo inazuia ugonjwa huu.",
    symptomsSw: [
      "Homa kali",
      "Macho mekundu, kutoa machozi na kuogopa mwanga",
      "Kikohozi na mafua",
      "Vidoti vyeupe ndani ya mashavu mdomoni",
      "Vipele vyekundu vinavyoanzia usoni kisha kusambaa mwilini kwa siku tatu hadi tano",
      "Mtoto kukosa hamu ya kula na kuwa mnyonge",
    ],
    causesSw: [
      "Virusi vya surua",
      "Kuvuta hewa yenye virusi kutoka kwa mgonjwa",
      "Mtoto kutopata chanjo ya surua",
      "Utapiamlo na upungufu wa vitamini A hufanya ugonjwa kuwa mkali",
      "Msongamano na kuchelewa kuchanja",
    ],
    preventionSw: [
      "Mpeleke mtoto kupata chanjo ya surua akiwa na miezi tisa, na tena akiwa na miezi kumi na minane",
      "Peleka watoto wako kwenye kampeni za chanjo zinapotangazwa",
      "Mtenge mtoto mgonjwa na watoto wengine",
      "Mpe mtoto vitamini A kama inavyotolewa kliniki",
      "Endelea kumnyonyesha mtoto",
    ],
    treatmentSw:
      "Hakuna dawa maalum ya kuua virusi vya surua. Matibabu ni kumsaidia mtoto apone na kuzuia matatizo: mpe maji na chakula kwa wingi, endelea kumnyonyesha, mpe dawa ya kushusha homa kama daktari alivyoshauri, na mpatie vitamini A kwa kipimo kinachopendekezwa na mhudumu wa afya. Mpeleke mtoto hospitali hata kama dalili ni ndogo ili afuatiliwe kwa matatizo. Mweke nyumbani mbali na wengine hadi siku nne baada ya vipele kuanza.",
    redFlagsSw: [
      "Kupumua kwa kasi au kwa shida",
      "Kuharisha kwa muda mrefu au dalili za kukosa maji",
      "Mtoto kushindwa kunywa au kunyonya",
      "Degedege au kusinzia sana",
      "Macho kuwa na vidonda au mtoto kushindwa kuona vizuri",
      "Homa kali inayoendelea baada ya vipele kuonekana",
    ],
    ageGroups: ["INFANT", "CHILD"],
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "kuhara",
    nameSw: "Kuhara kwa watoto",
    nameEn: "Childhood diarrhoea",
    category: "CHILD_UNDER5",
    descriptionSw:
      "Kuhara ni kutoa kinyesi chepesi cha maji mara tatu au zaidi kwa siku. Kwa watoto wadogo ni hatari kwa sababu mwili hupoteza maji na chumvi haraka na mtoto anaweza kukauka. Habari njema ni kwamba kuhara kunatibika nyumbani kwa maji ya chumvi na sukari (ORS) na zinki.",
    symptomsSw: [
      "Kinyesi chepesi cha maji mara nyingi",
      "Kutapika kwa baadhi ya watoto",
      "Homa kidogo",
      "Kiu na mdomo mkavu",
      "Kulia bila machozi na kukojoa kidogo",
      "Mtoto kuwa mnyonge au kukasirika",
    ],
    causesSw: [
      "Maji yasiyo safi",
      "Chakula chafu au kisichohifadhiwa vizuri",
      "Mikono michafu, hasa baada ya kubadilisha nepi au kutoka chooni",
      "Virusi, bakteria au vimelea vingine",
      "Vyombo vya mtoto, kama chupa, visivyosafishwa vizuri",
      "Utapiamlo na kutonyonyeshwa maziwa ya mama",
    ],
    preventionSw: [
      "Mnyonyeshe mtoto maziwa ya mama pekee kwa miezi sita ya kwanza",
      "Mpeleke mtoto kupata chanjo ya rotavirus kliniki",
      "Nawa mikono kwa sabuni baada ya kutoka chooni na kabla ya kumlisha mtoto",
      "Chemsha maji ya kunywa",
      "Tupa kinyesi cha mtoto chooni",
      "Safisha vyombo vya mtoto vizuri",
    ],
    treatmentSw:
      "Mpe mtoto ORS kidogokidogo mara kwa mara kila anapoharisha — itengeneze kwa kufuata maelekezo yaliyo kwenye pakiti. Mpe zinki kila siku kwa siku 10 hadi 14 kwa kipimo kilichoandikwa kwenye pakiti au alichoelekeza mhudumu wa afya. Endelea kumnyonyesha na kumpa chakula. Usimpe dawa za kuzuia kuhara wala antibiotiki bila ushauri wa daktari. Mpeleke hospitali dalili za hatari zikionekana.",
    redFlagsSw: [
      "Mtoto kushindwa kunywa au kunyonya",
      "Macho kuzama na ngozi kurudi polepole ukiibana",
      "Kinyesi chenye damu",
      "Kutapika kila kitu anachopewa",
      "Kuhara kwa zaidi ya siku tatu bila nafuu, au mtoto mchanga chini ya miezi miwili mwenye kuhara",
      "Kusinzia sana, kuzimia au degedege",
    ],
    ageGroups: ["INFANT", "CHILD"],
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "nimonia",
    nameSw: "Nimonia",
    nameEn: "Pneumonia",
    category: "CHILD_UNDER5",
    descriptionSw:
      "Nimonia ni maambukizi ya mapafu yanayosababisha mifuko midogo ya hewa kujaa maji au usaha, na kufanya kupumua kuwe kugumu. Ni mojawapo ya sababu kubwa za vifo vya watoto chini ya miaka mitano, lakini inatibika vizuri ikigunduliwa mapema. Kupumua kwa kasi ndiyo dalili muhimu ya kutazama kwa mtoto.",
    symptomsSw: [
      "Kupumua kwa kasi (kifua kupanda na kushuka haraka)",
      "Kikohozi",
      "Homa na kutetemeka",
      "Kifua kuvutika ndani wakati wa kupumua",
      "Mtoto kukataa kunyonya au kula",
      "Mtoto kuwa mnyonge au kusinzia",
    ],
    causesSw: [
      "Bakteria, virusi na wakati mwingine kuvu",
      "Mafua au surua yanayoshuka hadi kwenye mapafu",
      "Moshi wa kuni na makaa ndani ya nyumba",
      "Utapiamlo na kutonyonyeshwa maziwa ya mama",
      "Msongamano na baridi",
      "Mtoto kuzaliwa kabla ya wakati au kuwa na VVU",
    ],
    preventionSw: [
      "Mpeleke mtoto kupata chanjo ya nimonia na ya Hib kliniki",
      "Mnyonyeshe maziwa ya mama pekee miezi sita ya kwanza",
      "Epuka moshi ndani ya nyumba — pika nje au kwenye jiko lenye bomba la moshi",
      "Nawa mikono mara kwa mara",
      "Mpe mtoto lishe bora",
      "Mweke mtoto mbali na watu wanaokohoa",
    ],
    treatmentSw:
      "Nimonia ya kawaida kwa mtoto hutibiwa kwa antibiotiki za kumeza, kama amoksilini, kwa siku tano hadi saba kwa maelekezo ya mhudumu wa afya. Nimonia kali inahitaji kulazwa hospitalini, kupewa oksijeni na dawa za sindano. Mpe mtoto maji na chakula, endelea kumnyonyesha, na usimfunike nguo nyingi akiwa na homa. Maliza dozi hata mtoto akipata nafuu, na umrudishe kliniki kama kupumua hakuboreki baada ya siku mbili.",
    redFlagsSw: [
      "Mtoto kupumua kwa shida sana au kifua kuvutika ndani sana",
      "Midomo au ulimi kuwa na rangi ya bluu",
      "Kushindwa kunyonya, kunywa au kula",
      "Kusinzia sana au kuzimia",
      "Degedege",
      "Homa kali kwa mtoto mchanga chini ya miezi miwili",
    ],
    ageGroups: ["INFANT", "ELDERLY"],
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "utapiamlo",
    nameSw: "Utapiamlo",
    nameEn: "Malnutrition",
    category: "CHILD_UNDER5",
    descriptionSw:
      "Utapiamlo hutokea mtoto anapopata chakula kisichotosha au kisicho na virutubisho vya kutosha, hivyo mwili hushindwa kukua na kupambana na magonjwa. Unaweza kuonekana kama kupungua uzito sana, kudumaa kimo, au kuvimba miguu. Utapiamlo unazuilika na kutibika kwa lishe bora na huduma za afya.",
    symptomsSw: [
      "Uzito mdogo kuliko unaotakiwa kwa umri wake",
      "Kudumaa — kimo kifupi kuliko watoto wa rika lake",
      "Kukonda sana na mbavu kuonekana",
      "Miguu na uso kuvimba",
      "Nywele kubadilika rangi na kunyonyoka",
      "Mtoto mnyonge, asiyecheza, au anayeugua mara kwa mara",
    ],
    causesSw: [
      "Chakula kisichotosha au kisicho na mchanganyiko wa virutubisho",
      "Kuacha kunyonyesha mapema au kuanza chakula cha ziada mapema au kuchelewa",
      "Magonjwa ya mara kwa mara kama kuhara, surua na malaria",
      "Umaskini, ukame na njaa",
      "Mama kukosa lishe bora wakati wa ujauzito na kunyonyesha",
      "Ukosefu wa maji safi na usafi",
    ],
    preventionSw: [
      "Mnyonyeshe mtoto maziwa ya mama pekee miezi sita ya kwanza, kisha uendelee hadi miaka miwili au zaidi",
      "Anza chakula cha ziada akiwa na miezi sita — uji mzito wenye nafaka, kunde, mboga, matunda, mayai au nyama",
      "Mpeleke kliniki apimwe uzito na apate vitamini A na dawa ya minyoo",
      "Mchanje mtoto kwa ratiba",
      "Tibu kuhara na magonjwa mengine mapema",
      "Mama mjamzito ale vizuri",
    ],
    treatmentSw:
      "Mhudumu wa afya hupima uzito, kimo na mzunguko wa mkono wa mtoto ili kujua kiwango cha utapiamlo. Utapiamlo wa kawaida hutibiwa nyumbani kwa vyakula vyenye virutubisho vingi na ufuatiliaji kliniki. Utapiamlo mkali hutibiwa kwa chakula maalum cha tiba na dawa, na mtoto mwenye matatizo hulazwa hospitalini. Kamwe usimpunguzie mtoto mgonjwa chakula — mpe mara nyingi na kwa wingi.",
    redFlagsSw: [
      "Miguu au uso wa mtoto kuvimba",
      "Mtoto kuwa mkonda sana na dhaifu",
      "Kushindwa kula au kunywa",
      "Kuzimia au kusinzia sana",
      "Homa kali, kupumua kwa shida, au kuharisha sana",
      "Kipimo cha mkono (MUAC) kuonyesha rangi nyekundu",
    ],
    ageGroups: ["INFANT", "CHILD"],
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "kifaduro",
    nameSw: "Kifaduro",
    nameEn: "Whooping cough (pertussis)",
    category: "CHILD_UNDER5",
    descriptionSw:
      "Kifaduro husababishwa na bakteria wanaoshambulia njia ya hewa na kusababisha vipindi vya kikohozi kikali kinachofuatwa na sauti ya 'hoo' mtoto anapovuta pumzi. Ni hatari sana kwa watoto wachanga walio chini ya mwaka mmoja. Chanjo ya pentavalent inalinda dhidi ya ugonjwa huu.",
    symptomsSw: [
      "Mwanzoni mafua madogo na kikohozi kidogo kwa wiki ya kwanza",
      "Kisha vipindi virefu vya kukohoa mfululizo",
      "Sauti ya 'hoo' wakati wa kuvuta pumzi baada ya kikohozi",
      "Kutapika baada ya kukohoa",
      "Uso kuwa mwekundu au wa bluu wakati wa kikohozi",
      "Watoto wachanga wanaweza kuacha kupumua kwa muda bila kukohoa sana",
    ],
    causesSw: [
      "Bakteria aitwaye Bordetella pertussis",
      "Kuvuta matone ya hewa kutoka kwa mtu anayekohoa",
      "Mtoto kutopata chanjo kamili",
      "Watu wazima wenye kikohozi kidogo wanaoweza kuwaambukiza watoto",
      "Msongamano nyumbani au shuleni",
    ],
    preventionSw: [
      "Mpeleke mtoto kupata chanjo ya DPT-HepB-Hib (pentavalent) akiwa na wiki 6, 10 na 14",
      "Hakikisha watoto wote wa familia wanakamilisha chanjo zao",
      "Mtenge mtoto mchanga na watu wenye kikohozi",
      "Nawa mikono na funika mdomo unapokohoa",
      "Mtu mwenye kikohozi cha wiki mbili au zaidi aende hospitali",
    ],
    treatmentSw:
      "Daktari anaweza kuthibitisha kwa kipimo cha koo au damu. Antibiotiki husaidia hasa zikitolewa mapema na hupunguza kuenea kwa wengine; wanafamilia wa karibu wanaweza pia kupewa dawa ya kinga. Watoto wachanga mara nyingi hulazwa hospitalini ili kuangaliwa upumuaji wao. Mpe mtoto chakula kidogokidogo mara nyingi, maji, na endelea kumnyonyesha; punguza vumbi na moshi chumbani. Dawa za kikohozi hazisaidii na hazipendekezwi kwa watoto wadogo.",
    redFlagsSw: [
      "Mtoto mchanga kuacha kupumua au kuwa na rangi ya bluu",
      "Kushindwa kunyonya au kunywa",
      "Kutapika kila baada ya kukohoa na kupungua uzito",
      "Degedege",
      "Kupumua kwa shida kati ya vipindi vya kikohozi",
      "Mtoto chini ya miezi sita mwenye kikohozi chochote kikali",
    ],
    ageGroups: ["INFANT", "CHILD"],
    gender: "ALL",
    severity: "SEVERE",
  },
  {
    slug: "homa-ya-manjano-ya-watoto-wachanga",
    nameSw: "Homa ya manjano ya watoto wachanga",
    nameEn: "Neonatal jaundice",
    category: "CHILD_UNDER5",
    descriptionSw:
      "Homa ya manjano ya watoto wachanga ni hali ambapo ngozi na macho ya mtoto aliyezaliwa karibuni huwa ya manjano kwa sababu ya kuongezeka kwa kemikali iitwayo bilirubini mwilini. Mara nyingi ni ya kawaida na hupotea yenyewe ndani ya wiki mbili, lakini wakati mwingine ni hatari na inahitaji matibabu ya haraka.",
    symptomsSw: [
      "Ngozi na macho kuwa ya manjano, kuanzia usoni kisha kushuka kifuani, tumboni na miguuni",
      "Mtoto kusinzia sana na kuamka kwa shida",
      "Kunyonya vibaya",
      "Mkojo wa manjano iliyokolea au kinyesi cheupe kama udongo",
      "Manjano kuonekana ndani ya saa 24 za kwanza baada ya kuzaliwa (hatari)",
    ],
    causesSw: [
      "Ini la mtoto mchanga bado halijakomaa kuondoa bilirubini",
      "Mtoto kunyonya kidogo siku za kwanza",
      "Tofauti ya kundi la damu kati ya mama na mtoto",
      "Mtoto kuzaliwa kabla ya wakati",
      "Maambukizi",
      "Upungufu wa kimeng'enya fulani mwilini kwa baadhi ya watoto",
    ],
    preventionSw: [
      "Mnyonyeshe mtoto mara nane hadi kumi na mbili kwa siku kuanzia saa za kwanza",
      "Mama ahudhurie kliniki ya wajawazito na apimwe kundi la damu",
      "Zaa hospitalini ili matatizo yagunduliwe mapema",
      "Mtoto aangaliwe na mhudumu wa afya kabla ya kuondoka hospitalini na arudi kliniki siku ya tatu hadi ya tano",
      "Usimpe mtoto mchanga dawa za kienyeji au mimea",
    ],
    treatmentSw:
      "Mtoto hupimwa kiwango cha bilirubini. Manjano mepesi hutibiwa kwa kunyonyesha mara nyingi. Manjano ya juu hutibiwa hospitalini kwa tiba ya mwanga wa buluu, na ya hatari sana kwa kubadilishwa damu. Kumweka mtoto juani si tiba salama wala ya uhakika — jua linaweza kumchoma ngozi na kuchelewesha matibabu sahihi. Usimpe mtoto maji wala dawa za kienyeji.",
    redFlagsSw: [
      "Manjano ndani ya siku ya kwanza ya maisha",
      "Manjano kufika kwenye mikono na miguu au kuongezeka haraka",
      "Mtoto kuwa mlegevu, kukataa kunyonya, au kulia kwa sauti ya juu",
      "Mwili kujikunja nyuma au kichwa kurudi nyuma",
      "Homa au mtoto kuhisi baridi sana",
      "Manjano kudumu zaidi ya wiki mbili, au kinyesi cheupe",
    ],
    ageGroups: ["INFANT"],
    gender: "ALL",
    severity: "MODERATE",
  },

  // ------------------------------------------------------------------
  // MENGINEYO: UMRI NA JINSIA
  // ------------------------------------------------------------------
  {
    slug: "afya-ya-akili",
    nameSw: "Afya ya akili",
    nameEn: "Mental health (depression and anxiety)",
    category: "OTHER",
    descriptionSw:
      "Afya ya akili ni jinsi tunavyofikiri, tunavyohisi na tunavyoishi na wengine. Msongo wa mawazo na wasiwasi ni hali za kawaida zinazoweza kumpata mtu yeyote — si udhaifu wala laana. Zinatibika kwa kuzungumza na wataalamu, kwa dawa pale inapohitajika, na kwa msaada wa familia na marafiki.",
    symptomsSw: [
      "Huzuni au kukosa matumaini kwa wiki mbili au zaidi",
      "Kupoteza hamu ya vitu ulivyovipenda",
      "Kulala sana au kukosa usingizi",
      "Uchovu, kukosa nguvu na kushindwa kuzingatia",
      "Wasiwasi mwingi, moyo kwenda mbio na kuogopa bila sababu",
      "Kujitenga na watu",
    ],
    causesSw: [
      "Matukio magumu kama kufiwa, kupoteza kazi, ugomvi wa ndoa au ukatili",
      "Shida za kipato na maisha magumu",
      "Mabadiliko ya kemikali za ubongo na kurithi",
      "Magonjwa sugu kama VVU na kisukari, au kujifungua",
      "Matumizi ya pombe na dawa za kulevya",
      "Upweke wa muda mrefu",
    ],
    preventionSw: [
      "Zungumza na mtu unayemwamini mara kwa mara",
      "Fanya mazoezi, tembea na ule vizuri",
      "Lala vya kutosha",
      "Epuka pombe na dawa za kulevya",
      "Shiriki kwenye vikundi vya kanisa, msikiti, jamii au marafiki",
      "Tafuta msaada mapema unapoona dalili",
    ],
    treatmentSw:
      "Mtaalamu wa afya ya akili, kama mshauri nasaha, mwanasaikolojia au daktari, atazungumza nawe na kupendekeza matibabu: tiba ya kuzungumza, na wakati mwingine dawa za kupunguza msongo wa mawazo, ambazo huanza kufanya kazi baada ya wiki kadhaa. Usiache dawa ghafla bila kumwambia daktari. Hospitali nyingi za kaunti zina kliniki ya afya ya akili. Kuomba msaada ni ishara ya nguvu.",
    redFlagsSw: [
      "Mawazo ya kujiua au kujidhuru — usiwe peke yako, mwambie mtu unayemwamini na nenda hospitali mara moja",
      "Kusikia sauti au kuona vitu ambavyo wengine hawaoni",
      "Kushindwa kula, kunywa au kujitunza kwa siku nyingi",
      "Kutaka kuwadhuru wengine",
      "Kuchanganyikiwa ghafla au kuwa na fujo isiyo ya kawaida",
    ],
    ageGroups: ["CHILD", "TEEN", "ADULT", "ELDERLY"],
    gender: "ALL",
    severity: "MODERATE",
  },
  {
    slug: "vidonda-vya-tumbo",
    nameSw: "Vidonda vya tumbo",
    nameEn: "Peptic ulcer",
    category: "OTHER",
    descriptionSw:
      "Vidonda vya tumbo ni vidonda vidogo vinavyotokea kwenye ukuta wa ndani wa tumbo au sehemu ya juu ya utumbo mdogo. Mara nyingi husababishwa na bakteria aitwaye Helicobacter pylori au matumizi ya muda mrefu ya dawa za maumivu. Vinatibika kwa dawa na mabadiliko ya tabia.",
    symptomsSw: [
      "Maumivu au kuungua sehemu ya juu ya tumbo, kati ya kifua na kitovu",
      "Maumivu kuongezeka tumbo likiwa tupu au usiku",
      "Kujaa gesi na kupiga mbweu",
      "Kichefuchefu",
      "Kukosa hamu ya kula na kupungua uzito",
      "Kiungulia",
    ],
    causesSw: [
      "Bakteria aitwaye Helicobacter pylori",
      "Kutumia mara kwa mara dawa za maumivu kama aspirini na ibuprofen",
      "Pombe nyingi na uvutaji sigara",
      "Kukaa na njaa kwa muda mrefu na kula kwa nyakati zisizo za kawaida",
      "Msongo wa mawazo huongeza dalili",
    ],
    preventionSw: [
      "Nawa mikono na kunywa maji salama ili kuepuka bakteria wa H. pylori",
      "Epuka dawa za maumivu zisizo za lazima, na uzitumie baada ya kula",
      "Punguza pombe na uache sigara",
      "Kula milo kwa wakati",
      "Punguza vyakula vikali na vya mafuta vinavyokuumiza",
    ],
    treatmentSw:
      "Daktari anaweza kupima kinyesi, pumzi au kuchukua sampuli ya tumbo kuona kama una bakteria wa H. pylori. Matibabu ni mchanganyiko wa antibiotiki mbili na dawa ya kupunguza asidi kwa wiki moja hadi mbili, kisha dawa ya kupunguza asidi kwa muda zaidi. Maliza dawa zote. Epuka pombe, sigara na dawa za maumivu zinazoumiza tumbo. Maziwa hayatibu vidonda vya tumbo kwa kudumu.",
    redFlagsSw: [
      "Kutapika damu au matapishi yanayofanana na kahawa",
      "Kinyesi cheusi kama lami au chenye damu",
      "Maumivu makali ya ghafla tumboni na tumbo kuwa gumu",
      "Kizunguzungu, kuzimia au uso kupauka",
      "Kutapika kila mara na kushindwa kula",
    ],
    ageGroups: ["ADULT", "ELDERLY"],
    gender: "ALL",
    severity: "MODERATE",
  },
  {
    slug: "upungufu-wa-damu-kwa-wajawazito",
    nameSw: "Upungufu wa damu kwa wajawazito",
    nameEn: "Anaemia in pregnancy",
    category: "OTHER",
    descriptionSw:
      "Upungufu wa damu kwa mjamzito hutokea wakati damu haina chembe nyekundu au madini ya chuma ya kutosha kubeba oksijeni kwa mama na mtoto. Ni tatizo la kawaida wakati wa ujauzito. Likiachwa bila matibabu, linaweza kusababisha mama kuvuja damu nyingi wakati wa kujifungua na mtoto kuzaliwa mapema au akiwa na uzito mdogo.",
    symptomsSw: [
      "Uchovu mwingi na kukosa nguvu",
      "Uso, viganja na ndani ya kope kupauka",
      "Kizunguzungu na kichwa kuuma",
      "Moyo kwenda mbio",
      "Kukosa pumzi unapofanya kazi ndogo",
      "Hamu isiyo ya kawaida ya kula udongo au barafu",
    ],
    causesSw: [
      "Upungufu wa madini ya chuma na asidi ya foliki kwenye chakula",
      "Mwili wa mjamzito kuhitaji damu zaidi kwa ajili ya mtoto",
      "Malaria ya mara kwa mara",
      "Minyoo ya tumbo, hasa minyoo ya kulabu",
      "Kupata mimba mfululizo bila kupumzika",
      "Selimundu au magonjwa mengine ya damu",
    ],
    preventionSw: [
      "Anza kliniki ya wajawazito mapema na uhudhurie ziara zote",
      "Meza vidonge vya chuma na asidi ya foliki kila siku kama ulivyopewa",
      "Kula nyama, samaki, maini, dagaa, maharage na mboga za kijani kibichi pamoja na matunda yenye vitamini C",
      "Lala ndani ya chandarua",
      "Pata dawa ya minyoo na ya kinga ya malaria kliniki",
      "Weka nafasi ya miaka miwili au zaidi kati ya watoto",
    ],
    treatmentSw:
      "Mhudumu wa afya hupima kiwango cha damu (hemoglobini). Matibabu ya kawaida ni vidonge vya chuma na asidi ya foliki kila siku, chakula chenye chuma, na kutibu chanzo kama malaria au minyoo. Meza vidonge baada ya kula au usiku ukipata kichefuchefu, na usivinywe pamoja na chai au maziwa kwani hupunguza ufyonzaji. Upungufu mkubwa unaweza kuhitaji kuongezewa damu hospitalini.",
    redFlagsSw: [
      "Kukosa pumzi hata ukiwa umepumzika",
      "Kuzimia au kizunguzungu kikali",
      "Maumivu ya kifua au moyo kwenda mbio sana",
      "Mtoto tumboni kupunguza kucheza",
      "Kuvuja damu ukeni wakati wa ujauzito",
      "Miguu na uso kuvimba sana pamoja na kichwa kuuma",
    ],
    ageGroups: ["TEEN", "ADULT"],
    gender: "FEMALE",
    severity: "MODERATE",
  },
  {
    slug: "kukoma-hedhi",
    nameSw: "Kukoma hedhi",
    nameEn: "Menopause",
    category: "OTHER",
    descriptionSw:
      "Kukoma hedhi ni hatua ya asili katika maisha ya mwanamke ambapo hedhi inakoma kabisa, kwa kawaida kati ya umri wa miaka 45 na 55. Hutokea kwa sababu ovari hupunguza uzalishaji wa homoni. Si ugonjwa, lakini dalili zake zinaweza kusumbua, na zipo njia nyingi za kuzipunguza.",
    symptomsSw: [
      "Hedhi kuwa isiyo ya kawaida kisha kukoma kwa miezi 12",
      "Joto kali la ghafla mwilini na jasho usiku",
      "Kukosa usingizi",
      "Mabadiliko ya hisia, hasira au huzuni",
      "Ukavu wa uke na maumivu wakati wa kujamiiana",
      "Kudhoofika kwa mifupa na kuongezeka uzito kiunoni",
    ],
    causesSw: [
      "Umri — ovari hupunguza homoni za kike polepole",
      "Upasuaji wa kuondoa ovari au kizazi",
      "Matibabu ya saratani kama mionzi na dawa za kemikali",
      "Uvutaji sigara unaweza kuleta kukoma hedhi mapema",
      "Kurithi kutoka kwa mama au dada",
    ],
    preventionSw: [
      "Hakuna kinga kwa sababu ni hatua ya asili, lakini unaweza kujiandaa",
      "Kula vyakula vyenye kalsiamu kama maziwa, dagaa na mboga za kijani",
      "Fanya mazoezi kama kutembea ili mifupa iwe imara",
      "Acha sigara na punguza pombe",
      "Pima shinikizo la damu, sukari na uchunguzi wa matiti na shingo ya kizazi mara kwa mara",
      "Zungumza na daktari mapema kuhusu dalili zinazokusumbua",
    ],
    treatmentSw:
      "Wanawake wengi hawahitaji dawa; mabadiliko ya maisha kama kuvaa nguo nyepesi, kuepuka vyakula vikali na pombe, kufanya mazoezi na kulala chumba chenye hewa husaidia. Dalili zikisumbua sana, daktari anaweza kupendekeza dawa za homoni au njia nyingine, mafuta ya uke kwa ukavu, na virutubisho vya kalsiamu na vitamini D. Usitumie dawa za homoni bila ushauri wa daktari, kwa sababu si salama kwa kila mtu.",
    redFlagsSw: [
      "Kutokwa damu ukeni baada ya kutopata hedhi kwa mwaka mzima — nenda hospitali",
      "Hedhi nzito sana au damu nyingi kati ya hedhi",
      "Maumivu ya kifua, kukosa pumzi au moyo kwenda mbio",
      "Huzuni kali au mawazo ya kujidhuru",
      "Maumivu ya mifupa au kuvunjika mfupa kwa urahisi",
    ],
    ageGroups: ["ADULT", "ELDERLY"],
    gender: "FEMALE",
    severity: "MILD",
  },
  {
    slug: "kuvimba-kwa-tezi-dume",
    nameSw: "Kuvimba kwa tezi dume",
    nameEn: "Benign prostatic hyperplasia (BPH)",
    category: "OTHER",
    descriptionSw:
      "Tezi dume ni kiungo kidogo cha mwanaume kilicho chini ya kibofu cha mkojo. Kadiri umri unavyoongezeka, tezi hii huvimba na kubana mrija wa mkojo, hivyo kukojoa kunakuwa kugumu. Hii si saratani; ni hali ya kawaida kwa wanaume wengi wenye zaidi ya miaka 50, na inatibika.",
    symptomsSw: [
      "Kukojoa mara nyingi, hasa usiku",
      "Mkojo kutoka polepole au kwa mtiririko dhaifu",
      "Kuchelewa kuanza kukojoa",
      "Kuhisi kibofu hakijatoka chote",
      "Mkojo kuchuruzika baada ya kumaliza",
      "Hamu ya ghafla ya kukojoa",
    ],
    causesSw: [
      "Mabadiliko ya homoni za kiume kadiri umri unavyoongezeka",
      "Umri zaidi ya miaka 50",
      "Kurithi kutoka kwa baba au ndugu",
      "Unene, kisukari na magonjwa ya moyo",
      "Kukosa mazoezi",
      "Baadhi ya dawa za mafua zinazoziba pua",
    ],
    preventionSw: [
      "Kula mboga, matunda na samaki",
      "Fanya mazoezi mara kwa mara",
      "Dumisha uzito mzuri",
      "Punguza pombe na kahawa nyakati za jioni",
      "Usizuie mkojo kwa muda mrefu",
      "Nenda ukaguliwe tezi dume ukiwa na miaka 50 au zaidi",
    ],
    treatmentSw:
      "Daktari hukuuliza dalili, huchunguza tezi kwa kidole, hupima mkojo na damu (PSA), na wakati mwingine hupiga picha ya kibofu. Dalili nyepesi hudhibitiwa kwa mabadiliko ya maisha; za wastani hutibiwa kwa vidonge vinavyolegeza misuli ya mrija au kupunguza tezi; zilizo kali hutibiwa kwa upasuaji mdogo. Usisubiri hadi ushindwe kukojoa. Dalili hizi zinaweza pia kuwa za saratani, kwa hivyo uchunguzi ni muhimu.",
    redFlagsSw: [
      "Kushindwa kabisa kukojoa — ni dharura",
      "Damu kwenye mkojo",
      "Maumivu makali chini ya tumbo",
      "Homa, baridi na maumivu wakati wa kukojoa",
      "Maumivu ya mgongo au kupungua uzito haraka",
    ],
    ageGroups: ["ADULT", "ELDERLY"],
    gender: "MALE",
    severity: "MODERATE",
  },
];

function assertValid(d: SeedDisease): void {
  const lists: [string, string[]][] = [
    ["symptomsSw", d.symptomsSw],
    ["causesSw", d.causesSw],
    ["preventionSw", d.preventionSw],
    ["redFlagsSw", d.redFlagsSw],
  ];
  for (const [field, items] of lists) {
    if (items.length < 3 || items.length > 6) {
      throw new Error(`Seed error in "${d.slug}": ${field} has ${items.length} items (expected 3-6)`);
    }
  }
  if (d.ageGroups.length === 0) throw new Error(`Seed error in "${d.slug}": ageGroups is empty`);
}

async function main(): Promise<void> {
  DISEASES.forEach(assertValid);

  for (const d of DISEASES) {
    await prisma.disease.upsert({
      where: { slug: d.slug },
      create: d,
      update: d,
    });
  }

  const total = await prisma.disease.count();
  // eslint-disable-next-line no-console
  console.log(`Seed imekamilika: magonjwa ${DISEASES.length} yameandikwa (jumla kwenye hifadhidata: ${total}).`);
}

main()
  .catch((err: unknown) => {
    // eslint-disable-next-line no-console
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
