import {
  BOARD_GLOSSARY_NOTES,
  ContextualBoardPhoto,
  LEFT_BOARD_PHOTOS,
  RIGHT_BOARD_PHOTOS,
  TIMELINE_EVENTS,
  TimelineEvent,
} from './timelineData';

export type TextSourceKind =
  | 'Vorgegebene Vorlage'
  | 'Primärquelle'
  | 'Darstellung';

export interface SourcePassage {
  locator?: string;
  excerpt: string;
  highlights: string[];
  textFragment?: string;
}

export interface FactSourceItem {
  topicRef: string;
  kind: TextSourceKind;
  citation: string;
  url?: string;
  passage?: SourcePassage;
}

export interface QuoteSourceItem {
  quoteRef: string;
  kind: TextSourceKind;
  citation: string;
  url?: string;
  passage?: SourcePassage;
}

export interface ActorVisualSource {
  actorName: string;
  visualKind: 'Porträtfoto' | 'Logo / Wappen' | 'Vektorsymbol';
  credit: string;
  url?: string;
}

export interface EventSourceSpec {
  facts: FactSourceItem[];
  quotes?: QuoteSourceItem[];
}

export type ConclusionSourceId =
  | 'conclusion-compare'
  | 'conclusion-pillars'
  | 'conclusion-check';

export interface ConclusionSourceSpec {
  id: ConclusionSourceId;
  kicker: string;
  title: string;
  facts: FactSourceItem[];
  mediaNote: string;
}

export interface GlossarySourceSpec {
  glossaryId: string;
  citation: string;
  kind: TextSourceKind;
  url?: string;
  passage?: SourcePassage;
}

export interface ResolvedMediaSource {
  id: string;
  category: 'Flankenfoto' | 'Akteursbild';
  title: string;
  subtitle?: string;
  credit: string;
  thumbnailSrc?: string;
  actorName?: string;
  url?: string;
}

export interface ResolvedSourceBundle {
  scopeType: 'event' | 'conclusion';
  scopeId: string;
  kicker: string;
  title: string;
  officialTitle?: string;
  facts: FactSourceItem[];
  quotes: QuoteSourceItem[];
  photos: ResolvedMediaSource[];
  actorMedia: ResolvedMediaSource[];
  mediaNote?: string;
}

export type SourceScope =
  | { type: 'event'; eventId: string }
  | { type: 'conclusion'; conclusionId: ConclusionSourceId };

export function toWikimediaFilePageUrl(src: string): string | undefined {
  try {
    if (
      !src.includes('upload.wikimedia.org/') &&
      !src.includes('thumb.wikimedia.org/')
    ) {
      return undefined;
    }
    const clean = src.split('?')[0];
    const parts = clean.split('/');
    const thumbIdx = parts.indexOf('thumb');
    const encodedFile =
      thumbIdx !== -1 && parts.length >= thumbIdx + 4
        ? parts[parts.length - 2]
        : parts[parts.length - 1];
    if (!encodedFile) return undefined;
    return `https://commons.wikimedia.org/wiki/File:${encodedFile}`;
  } catch {
    return undefined;
  }
}

export const BASE_PROJECT_SOURCES = {
  handout:
    'Unterrichtsvorlage & Begleithandout: „Einrichtung und Sicherung der NS-Diktatur (1933)“',
  rgbl: 'Reichsgesetzblatt (RGBl. I/II, 1933)',
  protocol:
    'Stenographische Reichstagsberichte, Bd. 457 (23. März 1933)',
} as const;

export const ACTOR_IMAGE_SOURCES: Record<string, ActorVisualSource> = {
  'Adolf Hitler': {
    actorName: 'Adolf Hitler',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-H1216-0500-002',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-H1216-0500-002,_Adolf_Hitler.jpg',
  },
  'Paul von Hindenburg': {
    actorName: 'Paul von Hindenburg',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-R17289',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-R17289,_Paul_v._Hindenburg.jpg',
  },
  'Franz von Papen': {
    actorName: 'Franz von Papen',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-1988-0113-500',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-1988-0113-500,_Franz_v._Papen_(cropped).jpg',
  },
  'Alfred Hugenberg': {
    actorName: 'Alfred Hugenberg',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-2005-0621-500',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-2005-0621-500,_Reichsminister_Alfred_Hugenberg.jpg',
  },
  'Wilhelm Frick': {
    actorName: 'Wilhelm Frick',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Porträt Frick 912)',
    url: 'https://commons.wikimedia.org/wiki/File:Frick_912_(3x4_cropped)_(2).jpg',
  },
  'Hermann Göring': {
    actorName: 'Hermann Göring',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 102-13805',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-13805,_Hermann_G%C3%B6ring.jpg',
  },
  'Gustav Krupp': {
    actorName: 'Gustav Krupp',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 102-12331',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-12331,_Gustav_Krupp_von_Bohlen_und_Halbach.jpg',
  },
  'Albert Vögler': {
    actorName: 'Albert Vögler',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Porträt Albert Vögler)',
    url: 'https://commons.wikimedia.org/wiki/File:VoglerAlbert_Blitz.jpg',
  },
  'Hjalmar Schacht': {
    actorName: 'Hjalmar Schacht',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 102-12733',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-12733,_Hjalmar_Schacht.jpg',
  },
  'Kurt von Schröder': {
    actorName: 'Kurt von Schröder',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Köln-Lindenthal)',
    url: 'https://commons.wikimedia.org/wiki/File:K%C3%B6ln-Lindenthal_Stadtwaldg%C3%BCrtel_35.jpg',
  },
  'Marinus van der Lubbe': {
    actorName: 'Marinus van der Lubbe',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Aufnahme 1933)',
    url: 'https://commons.wikimedia.org/wiki/File:MarinusvanderLubbe1.jpg',
  },
  'Heinrich Himmler': {
    actorName: 'Heinrich Himmler',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-S72707',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-S72707,_Heinrich_Himmler.jpg',
  },
  'Otto Wels': {
    actorName: 'Otto Wels',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 102-13200',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-13200,_Otto_Wels.jpg',
  },
  'Eugenio Pacelli': {
    actorName: 'Eugenio Pacelli',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Eugenio Pacelli)',
    url: 'https://commons.wikimedia.org/wiki/File:Pius_XII,_Papst.jpg',
  },
  'Ludwig Kaas': {
    actorName: 'Ludwig Kaas',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Aufnahme 1928)',
    url: 'https://commons.wikimedia.org/wiki/File:Ludwig_Kaas_1928.jpg',
  },
  'Robert Ley': {
    actorName: 'Robert Ley',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-2008-0922-501',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-2008-0922-501,_Robert_Ley.jpg',
  },
  'Erich Kästner': {
    actorName: 'Erich Kästner',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Porträt Erich Kästner)',
    url: 'https://commons.wikimedia.org/wiki/File:Erich_K%C3%A4stner_1961.jpg',
  },
  'Heinrich Mann': {
    actorName: 'Heinrich Mann',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Porträt Heinrich Mann)',
    url: 'https://commons.wikimedia.org/wiki/File:Heinrich_Mann_in_seinen_M%C3%BCnchner_Jahren.png',
  },
  'Erich Maria Remarque': {
    actorName: 'Erich Maria Remarque',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-R04034',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-R04034,_Erich_Maria_Remarque_(cropped).jpg',
  },
  'Bertolt Brecht': {
    actorName: 'Bertolt Brecht',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-W0409-300',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-W0409-300,_Bertolt_Brecht.jpg',
  },
  'Papst Pius XI.': {
    actorName: 'Papst Pius XI.',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Nicola Perscheid)',
    url: 'https://commons.wikimedia.org/wiki/File:Pius_XI,_by_Nicola_Perscheid_(retouched).jpg',
  },
  'Erich Klausener': {
    actorName: 'Erich Klausener',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons (Porträt E. Klausener)',
    url: 'https://commons.wikimedia.org/wiki/File:E.Klausener0002.jpg',
  },
  NSDAP: {
    actorName: 'NSDAP',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (NSDAP-Zeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:NSDAP-Logo.svg',
  },
  Reichsregierung: {
    actorName: 'Reichsregierung',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (Reichswappen 1919–1933, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Wappen_Deutsches_Reich_(Weimarer_Republik).svg',
  },
  SA: {
    actorName: 'SA',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (SA-Abzeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:SA-Logo.svg',
  },
  SS: {
    actorName: 'SS',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (SS-Abzeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Schutzstaffel_Abzeichen.svg',
  },
  'Preußische Polizei': {
    actorName: 'Preußische Polizei',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (Wappen Preußen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Prussia_(1918%E2%80%931933).svg',
  },
  'Bayerische Polizei': {
    actorName: 'Bayerische Polizei',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (Wappen Bayern, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Bavaria.svg',
  },
  DNVP: {
    actorName: 'DNVP',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (DNVP-Zeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:DNVP_logo_(basic).svg',
  },
  'KPD & SPD': {
    actorName: 'KPD & SPD',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (KPD- & SPD-Symbole, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Flag_of_the_Social_Democratic_Party_of_Germany.svg',
  },
  SPD: {
    actorName: 'SPD',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (SPD-Zeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Flag_of_the_Social_Democratic_Party_of_Germany.svg',
  },
  Zentrumspartei: {
    actorName: 'Zentrumspartei',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (Zentrum-Zeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Logo_of_the_German_Centre_Party.svg',
  },
  'Bayerische Volkspartei': {
    actorName: 'Bayerische Volkspartei',
    visualKind: 'Vektorsymbol',
    credit: 'Eigenes Wappen-Vektorsymbol (BVP)',
  },
  Gewerkschaften: {
    actorName: 'Gewerkschaften',
    visualKind: 'Vektorsymbol',
    credit: 'Eigenes Organisations-Vektorsymbol (ADGB)',
  },
  NSBO: {
    actorName: 'NSBO',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (NSBO-Zeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:NSBO.svg',
  },
  'Deutsche Arbeitsfront (DAF)': {
    actorName: 'Deutsche Arbeitsfront (DAF)',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (DAF-Zeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Deutsche_Arbeitsfront.svg',
  },
  'NS-Studentenverbände': {
    actorName: 'NS-Studentenverbände',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons (NSDStB-Zeichen, SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Nationalsozialistischer_Deutscher_Studentenbund.svg',
  },
};

export const EVENT_SOURCES: Record<string, EventSourceSpec> = {
  'ernennung-hitler': {
    facts: [
      {
        topicRef: 'Kabinettsbildung (3 NSDAP-Minister) & Hindenburgs Berufung',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 · Art. 53 Weimarer Verfassung',
        url: 'https://www.verfassungen.de/de19-33/verf19.htm',
        passage: {
          locator: 'Art. 53 WRV',
          excerpt:
            'Der Reichskanzler und auf seinen Vorschlag die Reichsminister werden vom Reichspräsidenten ernannt und entlassen.',
          highlights: ['vom Reichspräsidenten ernannt und entlassen'],
          textFragment: 'Der Reichskanzler und auf seinen Vorschlag die Reichsminister werden vom Reichspräsidenten ernannt',
        },
      },
      {
        topicRef: 'Historische Einordnung (Papen, Hugenberg, Göring, Frick)',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Ernennung Hitlers zum Reichskanzler“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/ernennung-hitlers-zum-reichskanzler',
        passage: {
          locator: 'LeMO-Text',
          excerpt:
            'Die NSDAP erhielt neben der Kanzlerschaft zwei Ministerposten: Wilhelm Frick leitete zunächst das Innenministerium, Hermann Göring wurde Minister ohne Geschäftsbereich.',
          highlights: ['neben der Kanzlerschaft zwei Ministerposten', 'Wilhelm Frick', 'Hermann Göring'],
          textFragment: 'Die NSDAP erhielt neben der Kanzlerschaft zwei Ministerposten',
        },
      },
    ],
  },
  'aufloesung-reichstag': {
    facts: [
      {
        topicRef: 'Reichstagsauflösung & Neuwahltermin 5. März 1933',
        kind: 'Primärquelle',
        citation: 'Auflösungsverordnung vom 1. Feb. 1933, RGBl. I, S. 45 (Art. 25 WRV)',
        url: 'https://www.verfassungen.de/de19-33/verf19.htm',
        passage: {
          locator: 'Art. 25 WRV',
          excerpt:
            'Der Reichspräsident kann den Reichstag auflösen, jedoch nur einmal aus dem gleichen Anlaß. Die Neuwahl findet spätestens am sechzigsten Tage nach der Auflösung statt.',
          highlights: ['den Reichstag auflösen', 'Neuwahl findet spätestens am sechzigsten Tage'],
          textFragment: 'Der Reichspräsident kann den Reichstag auflösen',
        },
      },
      {
        topicRef: 'Wahlkampfauftakt der NSDAP',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 · LeMO Chronik 1933',
        url: 'https://www.dhm.de/lemo/jahreschronik/1933',
        passage: {
          locator: 'Chronik 01.02.1933',
          excerpt:
            'Auflösung des Reichstags durch Hindenburg auf Betreiben Hitlers; Festsetzung der Neuwahlen auf den 5. März 1933.',
          highlights: ['Auflösung des Reichstags', '5. März 1933'],
        },
      },
    ],
  },
  'verordnung-schutz-volk': {
    facts: [
      {
        topicRef: 'Einschränkung von Presse- und Versammlungsfreiheit (§§ 1–9)',
        kind: 'Primärquelle',
        citation: 'Notverordnung vom 4. Feb. 1933, RGBl. I, S. 35–40',
        url: 'https://www.verfassungen.de/de33-45/volkschutz33.htm',
        passage: {
          locator: '§ 1 Abs. 1',
          excerpt:
            'Öffentliche politische Versammlungen sowie alle Versammlungen und Aufzüge unter freiem Himmel sind spätestens achtundvierzig Stunden vorher unter Angabe des Ortes, der Zeit und des Verhandlungsgegenstandes der Ortspolizeibehörde anzumelden.',
          highlights: ['Öffentliche politische Versammlungen', 'achtundvierzig Stunden vorher'],
          textFragment: 'Öffentliche politische Versammlungen sowie alle Versammlungen und Aufzüge unter freiem Himmel',
        },
      },
      {
        topicRef: 'Vorgehen gegen KPD & SPD vor der Wahl',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 · LeMO „Etablierung“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung',
        passage: {
          locator: 'Vorlage Abschn. 1',
          excerpt:
            'Auf Grundlage der Notverordnung vom 4. Februar werden Versammlungen der Linksparteien verboten und sozialdemokratische wie kommunistische Zeitungen beschlagnahmt.',
          highlights: ['Versammlungen der Linksparteien verboten', 'Zeitungen beschlagnahmt'],
        },
      },
    ],
  },
  'geheimtreffen-wirtschaft': {
    facts: [
      {
        topicRef: '3-Mio.-RM-Wahlfonds & Datierungskorrektiv (20. Feb. statt 20. März)',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 2 (Korrektur: 20. Feb. 1933)',
        passage: {
          locator: 'Vorlage · Datierung',
          excerpt:
            'Das Geheimtreffen Hitlers und Görings mit Industriellen fand am 20. Februar 1933 (vor der Reichstagswahl am 5. März) statt; ein Fonds von rund 3 Millionen Reichsmark finanzierte den NS-Wahlkampf.',
          highlights: ['20. Februar 1933', '3 Millionen Reichsmark'],
        },
      },
      {
        topicRef: 'Teilnehmerkreis & Redemitschrift (Hitler, Göring, Krupp, Schacht)',
        kind: 'Primärquelle',
        citation: 'Nürnberger Dokument 203-D (IMT, Bd. XXXV) · LeMO Chronik 1933',
        url: 'https://www.dhm.de/lemo/jahreschronik/1933',
        passage: {
          locator: 'Dok. 203-D',
          excerpt:
            'Hitler erklärt den rund 25 Großindustriellen in Görings Palais, dies sei für zehn oder hundert Jahre die letzte Wahl, und wirbt über Schacht um finanzielle Unterstützung.',
          highlights: ['die letzte Wahl', 'finanzielle Unterstützung'],
        },
      },
    ],
  },
  'sa-ss-hilfspolizei': {
    facts: [
      {
        topicRef: 'Berufung von ~50.000 SA/SS-Männern als preußische Hilfspolizei',
        kind: 'Primärquelle',
        citation: 'Runderlass des Preußischen Innenministeriums (22. Feb. 1933, MBliV I, S. 187)',
        passage: {
          locator: 'Erlass 22.02.1933',
          excerpt:
            'Göring bestellt als kommissarischer preußischer Innenminister rund 50.000 Mitglieder von SA, SS und Stahlhelm zu bewaffneten Hilfspolizisten.',
          highlights: ['50.000 Mitglieder von SA, SS und Stahlhelm', 'bewaffneten Hilfspolizisten'],
        },
      },
      {
        topicRef: 'Gewalt gegen politische Gegner & Verschmelzung mit Polizei',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 · LeMO „Die Sturmabteilung (SA)“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ns-organisationen/sa',
        passage: {
          locator: 'LeMO · SA',
          excerpt:
            'Mit staatlichen Befugnissen ausgestattet, verbindet die SA nun offenen Straßenterror gegen politische Gegner mit polizeilicher Verfolgung.',
          highlights: ['staatlichen Befugnissen', 'Straßenterror gegen politische Gegner'],
        },
      },
    ],
  },
  reichstagsbrand: {
    facts: [
      {
        topicRef: 'Brand, Festnahme van der Lubbes & Vorwand für Verhaftungen',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 · DHM (LeMO) „Der Reichstagsbrand“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/reichstagsbrand',
        passage: {
          locator: 'LeMO · Reichstagsbrand',
          excerpt:
            'Am 27. Februar 1933 brannte in Berlin das Reichstagsgebäude. Die NS-Führung erklärte den Brand zum Auftakt eines kommunistischen Aufstandes und verhaftete noch in derselben Nacht Tausende Gegner.',
          highlights: ['27. Februar 1933', 'Auftakt eines kommunistischen Aufstandes'],
          textFragment: 'Am 27. Februar 1933, knapp einen Monat nach der Ernennung Adolf Hitlers',
        },
      },
    ],
  },
  reichstagsbrandverordnung: {
    facts: [
      {
        topicRef: 'Außerkraftsetzung von 6 Grundrechten & „Schutzhaft“ bis 1945',
        kind: 'Primärquelle',
        citation: 'Verordnung zum Schutz von Volk und Staat (28. Feb. 1933), RGBl. I, S. 83',
        url: 'https://www.1000dokumente.de/Dokumente/Verordnung_des_Reichspr%C3%A4sidenten_zum_Schutz_von_Volk_und_Staat',
        passage: {
          locator: '1000dok · Einführung',
          excerpt:
            '§ 1 setzt wesentliche Grundrechte „bis auf weiteres“ außer Kraft: die Freiheit der Person, die Unverletzbarkeit der Wohnung, das Brief- und Fernsprechgeheimnis, die Meinungs-, Versammlungs- und Vereinsfreiheit sowie das Eigentum.',
          highlights: ['wesentliche Grundrechte „bis auf weiteres“ außer Kraft'],
          textFragment: 'setzt wesentliche Grundrechte',
        },
      },
      {
        topicRef: 'Historische Einordnung der Notverordnung',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage & Begleithandout · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/innenpolitik/reichstagsbrandverordnung',
        passage: {
          locator: 'Einordnung',
          excerpt:
            'Die Reichstagsbrandverordnung blieb ohne zeitliche Befristung bis 1945 in Kraft und bildete das verfassungsrechtliche Fundament des NS-Polizeistaats.',
          highlights: ['bis 1945 in Kraft', 'Fundament des NS-Polizeistaats'],
        },
      },
    ],
    quotes: [
      {
        quoteRef: '§ 1: Aufhebung persönlicher Freiheit, Meinungs-, Presse- und Versammlungsfreiheit',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 83 (Volltext auf verfassungen.de)',
        url: 'https://www.verfassungen.de/de33-45/reichstagsbrand33.htm',
        passage: {
          locator: '§ 1 Wortlaut',
          excerpt:
            'Die Artikel 114, 115, 117, 118, 123, 124 und 153 der Verfassung des Deutschen Reichs werden bis auf weiteres außer Kraft gesetzt. Es sind daher Beschränkungen der persönlichen Freiheit, des Rechts der freien Meinungsäußerung, einschließlich der Pressefreiheit […] auch außerhalb der sonst hierfür bestimmten gesetzlichen Grenzen zulässig.',
          highlights: ['bis auf weiteres außer Kraft gesetzt', 'außerhalb der sonst hierfür bestimmten gesetzlichen Grenzen zulässig'],
          textFragment: 'Die Artikel 114, 115, 117, 118, 123, 124 und 153 der Verfassung des Deutschen Reichs werden bis auf weiteres außer Kraft gesetzt',
        },
      },
    ],
  },
  'reichstagswahl-1933': {
    facts: [
      {
        topicRef: 'Wahlergebnis (43,9 % NSDAP + 8 % DNVP) unter Terror gegen KPD/SPD',
        kind: 'Primärquelle',
        citation: 'Statistik des Deutschen Reichs, Bd. 434 · Unterrichtsvorlage Abschnitt 2',
        passage: {
          locator: 'Amtl. Ergebnis 05.03.1933',
          excerpt:
            'NSDAP 43,9 % (288 Sitze) und Kampffront Schwarz-Weiß-Rot/DNVP 8,0 % (52 Sitze) erreichen gemeinsam 51,9 %, SPD 18,3 %, KPD 12,3 %, Zentrum 11,2 %.',
          highlights: ['NSDAP 43,9 %', 'gemeinsam 51,9 %'],
        },
      },
      {
        topicRef: 'Einordnung als halbfreie Wahl im Ausnahmezustand',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Die Reichstagswahl 1933“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/reichstagswahl-1933',
        passage: {
          locator: 'LeMO-Text',
          excerpt:
            'Mit 43,9 Prozent verfehlte die NSDAP ihr Ziel der absoluten Mehrheit deutlich. […] Reichstagsabgeordnete der KPD wurden verhaftet oder tauchten unter.',
          highlights: ['verfehlte die NSDAP ihr Ziel der absoluten Mehrheit', 'Reichstagsabgeordnete der KPD wurden verhaftet'],
          textFragment: 'Mit 43,9 Prozent verfehlte die NSDAP ihr Ziel der absoluten Mehrheit deutlich',
        },
      },
    ],
  },
  'tag-von-potsdam': {
    facts: [
      {
        topicRef: 'Staatsinszenierung zwischen Hitler, Hindenburg & preußischen Eliten',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 2 · DHM (LeMO) „Der Tag von Potsdam“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/tag-von-potsdam',
        passage: {
          locator: 'LeMO · Potsdam',
          excerpt:
            'Auf den Tag genau 62 Jahre nach der ersten Reichstagssitzung im Kaiserreich inszeniert der Handschlag zwischen Hitler und Hindenburg vor der Garnisonkirche die Verbindung von „altem“ und „neuem“ Deutschland.',
          highlights: ['Handschlag zwischen Hitler und Hindenburg', 'Garnisonkirche'],
          textFragment: 'Auf den Tag genau 62 Jahre nach der ersten Reichstagssitzung im Kaiserreich',
        },
      },
    ],
  },
  'kz-dachau': {
    facts: [
      {
        topicRef: 'Eröffnung (22. März 1933), erste Häftlinge & „Dachauer Modell“',
        kind: 'Darstellung',
        citation: 'KZ-Gedenkstätte Dachau (Geschichte 1933–1945) · Unterrichtsvorlage Abschnitt 2',
        url: 'https://www.kz-gedenkstaette-dachau.de/historischer-ort/kz-dachau-1933-1945/',
        passage: {
          locator: 'Gedenkstätte · 1933',
          excerpt:
            'Am 22. März 1933 erreichen erste Gefangenentransporte das Lager […]. Der Lagerkommandant Theodor Eicke führt im Oktober 1933 eine Lagerordnung ein, die ein brutales Strafreglement für die Häftlinge […] festlegt.',
          highlights: ['Am 22. März 1933 erreichen erste Gefangenentransporte', 'Theodor Eicke'],
          textFragment: 'Am 22. März 1933 erreichen erste Gefangenentransporte das Lager',
        },
      },
      {
        topicRef: 'Praxis der „Schutzhaft“ ohne richterliche Kontrolle',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Schutzhaft“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/schutzhaft',
        passage: {
          locator: 'LeMO · Schutzhaft',
          excerpt:
            'Mit Hilfe der „Schutzhaft“, deren formaljuristische Grundlage die „Reichstagsbrandverordnung“ vom 28. Februar 1933 bildete, schuf sich die Geheime Staatspolizei einen von jeder rechtsstaatlichen Bindung freien Verfolgungsapparat.',
          highlights: ['von jeder rechtsstaatlichen Bindung freien Verfolgungsapparat'],
          textFragment: 'war eines der schlagkräftigsten Instrumente des NS-Regimes',
        },
      },
    ],
  },
  ermaechtigungsgesetz: {
    facts: [
      {
        topicRef: 'Gesetzgebungsmonopol für 4 Jahre (ohne Reichstag/Verfassung)',
        kind: 'Primärquelle',
        citation: 'Gesetz zur Behebung der Not von Volk und Reich (24. März 1933), RGBl. I, S. 141',
        url: 'https://www.1000dokumente.de/Dokumente/Gesetz_zur_Behebung_der_Not_von_Volk_und_Reich_%28Erm%C3%A4chtigungsgesetz%29',
        passage: {
          locator: 'Art. 1 & 2',
          excerpt:
            'Reichsgesetze können außer in dem in der Reichsverfassung vorgesehenen Verfahren auch durch die Reichsregierung beschlossen werden. […] Die von der Reichsregierung beschlossenen Reichsgesetze können von der Reichsverfassung abweichen.',
          highlights: ['auch durch die Reichsregierung beschlossen', 'von der Reichsverfassung abweichen'],
          textFragment: 'Reichsgesetze können außer in dem in der Reichsverfassung vorgesehenen Verfahren auch durch die Reichsregierung beschlossen werden',
        },
      },
      {
        topicRef: 'Krolloper-Sitzung, KPD-Ausschluss & Zustimmung des Zentrums',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage & Begleithandout · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/ermaechtigungsgesetz',
        passage: {
          locator: 'LeMO · Krolloper',
          excerpt:
            'Unter dem Druck bewaffneter SA- und SS-Verbände stimmen neben NSDAP und DNVP auch die bürgerlichen Parteien und das Zentrum zu – nur die SPD votiert geschlossen mit Nein.',
          highlights: ['SA- und SS-Verbände', 'nur die SPD votiert geschlossen mit Nein'],
        },
      },
    ],
    quotes: [
      {
        quoteRef: 'Otto Wels: „Freiheit und Leben kann man uns nehmen, die Ehre nicht.“ & Hitlers Erwiderung',
        kind: 'Primärquelle',
        citation: `${BASE_PROJECT_SOURCES.protocol}, S. 25–38 (23. März 1933)`,
        url: 'https://www.dhm.de/lemo/biografie/otto-wels',
        passage: {
          locator: 'Sitzung 23.03.1933',
          excerpt:
            '„Freiheit und Leben kann man uns nehmen, die Ehre nicht.“ — Hitlers Entgegnung an die SPD: „Ich will auch gar nicht, dass Sie dafür stimmen! Deutschland soll frei werden, aber nicht durch Sie!“',
          highlights: ['Freiheit und Leben kann man uns nehmen, die Ehre nicht', 'Ich will auch gar nicht, dass Sie dafür stimmen'],
        },
      },
      {
        quoteRef: 'Abstimmungsergebnis 444 Ja : 94 Nein (SPD-Fraktion)',
        kind: 'Primärquelle',
        citation: 'Stenographischer Bericht vom 23. März 1933, S. 42 · verfassungen.de',
        url: 'https://www.verfassungen.de/de33-45/ermaechtigungsgesetz33.htm',
        passage: {
          locator: 'Art. 5 · Geltung',
          excerpt:
            'Abstimmung in der Krolloper: 444 Ja-Stimmen gegen 94 Nein-Stimmen der anwesenden SPD-Abgeordneten (die 81 KPD-Mandate waren zuvor annulliert worden).',
          highlights: ['444 Ja-Stimmen gegen 94 Nein-Stimmen'],
          textFragment: 'Artikel 1',
        },
      },
    ],
  },
  'gleichschaltung-laender-1': {
    facts: [
      {
        topicRef: 'Umbildung der Landtage nach dem Reichstagswahlergebnis (ohne KPD)',
        kind: 'Primärquelle',
        citation: '1. Gleichschaltungsgesetz (31. März 1933), RGBl. I, S. 153',
        url: 'https://www.verfassungen.de/de33-45/gleichschaltung33.htm',
        passage: {
          locator: '§ 1 Abs. 1',
          excerpt:
            'Die Landesregierungen sind ermächtigt, außer in den in den Landesverfassungen vorgesehenen Verfahren Landesgesetze zu beschließen.',
          highlights: ['Landesregierungen sind ermächtigt', 'außer in den in den Landesverfassungen vorgesehenen Verfahren'],
          textFragment: 'Die Landesregierungen sind ermächtigt, außer in den in den Landesverfassungen vorgesehenen Verfahren Landesgesetze zu beschließen',
        },
      },
      {
        topicRef: 'Entmachtung der Länderparlamente',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage Abschnitt 2 · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/gleichschaltung-der-laender',
        passage: {
          locator: 'LeMO · Gleichschaltung',
          excerpt:
            'Alle Landtage werden neu zusammengesetzt, um Mehrheitsverhältnisse gemäß der Reichstagswahl vom 5. März 1933 unter Ausschluss der KPD herzustellen.',
          highlights: ['gemäß der Reichstagswahl vom 5. März 1933', 'unter Ausschluss der KPD'],
        },
      },
    ],
  },
  'gleichschaltung-laender-2': {
    facts: [
      {
        topicRef: 'Einsetzung von Reichsstatthaltern über die Landesregierungen',
        kind: 'Primärquelle',
        citation: '2. Gleichschaltungsgesetz (7. April 1933), RGBl. I, S. 173',
        url: 'https://www.verfassungen.de/de33-45/gleichschaltung33-2.htm',
        passage: {
          locator: '§ 1 Abs. 1',
          excerpt:
            'In den deutschen Ländern, mit Ausnahme von Preußen, ernennt der Reichspräsident auf Vorschlag des Reichskanzlers Reichsstatthalter. Der Reichsstatthalter hat die Aufgabe, für die Beobachtung der vom Reichskanzler aufgestellten Richtlinien der Politik zu sorgen.',
          highlights: ['ernennt der Reichspräsident auf Vorschlag des Reichskanzlers Reichsstatthalter', 'Richtlinien der Politik'],
          textFragment: 'ernennt der Reichspräsident auf Vorschlag des Reichskanzlers Reichsstatthalter',
        },
      },
      {
        topicRef: 'Ende des Föderalismus im Deutschen Reich',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage Abschnitt 2 · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/gleichschaltung-der-laender',
        passage: {
          locator: 'LeMO-Text',
          excerpt:
            'In der Mehrzahl wurden die NSDAP-Gauleiter als Reichsstatthalter eingesetzt; sie waren den Landesregierungen übergeordnet und hatten diese zu beaufsichtigen.',
          highlights: ['NSDAP-Gauleiter als Reichsstatthalter', 'den Landesregierungen übergeordnet'],
          textFragment: 'in der Mehrzahl die NSDAP-Gauleiter, eingesetzt',
        },
      },
    ],
  },
  berufsbeamtentum: {
    facts: [
      {
        topicRef: 'Entlassung politisch missliebiger & jüdischer Beamter (§§ 3–4)',
        kind: 'Primärquelle',
        citation: 'Berufsbeamtengesetz vom 7. April 1933, RGBl. I, S. 175–177',
        url: 'https://www.verfassungen.de/de33-45/beamte33.htm',
        passage: {
          locator: '§ 1 Abs. 1',
          excerpt:
            'Zur Wiederherstellung eines nationalen Berufsbeamtentums und zur Vereinfachung der Verwaltung können Beamte nach Maßgabe der folgenden Bestimmungen aus dem Amt entlassen werden, auch wenn die nach dem geltenden Recht hierfür erforderlichen Voraussetzungen nicht vorliegen.',
          highlights: ['aus dem Amt entlassen werden', 'erforderlichen Voraussetzungen nicht vorliegen'],
          textFragment: 'Zur Wiederherstellung eines nationalen Berufsbeamtentums',
        },
      },
      {
        topicRef: 'Säuberung von Verwaltung, Justiz & Hochschulen',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage Abschnitt 2 · DHM (LeMO) „Ausgrenzung“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ausgrenzung/antisemitismus',
        passage: {
          locator: 'LeMO · Ausgrenzung',
          excerpt:
            'Mit dem „Gesetz zur Wiederherstellung des Berufsbeamtentums“ vom 7. April 1933 konnten „nichtarische“ Beamte in den Ruhestand versetzt werden. Hiervon ausgenommen waren nach einer Intervention Hindenburgs zunächst jüdische Kriegsteilnehmer.',
          highlights: ['„nichtarische“ Beamte in den Ruhestand versetzt', 'jüdische Kriegsteilnehmer'],
          textFragment: 'Gesetz zur Wiederherstellung des Berufsbeamtentums',
        },
      },
    ],
    quotes: [
      {
        quoteRef: '§ 3 („Arierparagraph“ inkl. Frontkämpferklausel) & § 4 (politische Zuverlässigkeit)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 175',
        url: 'https://www.verfassungen.de/de33-45/beamte33.htm',
        passage: {
          locator: '§§ 3 & 4 Wortlaut',
          excerpt:
            '§ 3: „Beamte, die nicht arischer Abstammung sind, sind in den Ruhestand zu versetzen […].“ — § 4: „Beamte, die nach ihrer bisherigen politischen Betätigung nicht die Gewähr dafür bieten, daß sie jederzeit rückhaltlos für den nationalen Staat eintreten, können aus dem Dienst entlassen werden.“',
          highlights: ['nicht arischer Abstammung', 'jederzeit rückhaltlos für den nationalen Staat eintreten'],
          textFragment: 'Beamte, die nicht arischer Abstammung sind, sind in den Ruhestand',
        },
      },
    ],
  },
  'konkordatsverhandlungen-rom': {
    facts: [
      {
        topicRef: 'Verhandlungen Papen, Kaas & Pacelli (8.–18. April 1933)',
        kind: 'Primärquelle',
        citation: 'ADAP Serie C, Bd. I/1 · Kommentar bei 1000dokumente.de',
        url: 'https://www.1000dokumente.de/Dokumente/Konkordat_zwischen_dem_Heiligen_Stuhl_und_dem_Deutschen_Reich',
        passage: {
          locator: '1000dok · Verhandlung',
          excerpt:
            'Ab dem 8. April 1933 verhandelt Vizekanzler von Papen in Rom mit Kardinalstaatssekretär Pacelli und Zentrumsprälat Kaas über Schutzgarantien im Gegenzug zum Rückzug des Klerus aus der Parteipolitik.',
          highlights: ['ab dem 8. April 1933', 'Rückzug des Klerus aus der Parteipolitik'],
        },
      },
      {
        topicRef: 'Folgen für Zentrumspartei & katholischen Klerus',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Das Reichskonkordat 1933“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/aussenpolitik/reichskonkordat-1933',
        passage: {
          locator: 'LeMO · Kontext',
          excerpt:
            'Die Verhandlungen schwächten den innerdeutschen Widerstand der Zentrumspartei gegen die Gleichschaltung entscheidend.',
          highlights: ['schwächten den innerdeutschen Widerstand der Zentrumspartei'],
        },
      },
    ],
  },
  'tag-der-nationalen-arbeit': {
    facts: [
      {
        topicRef: '1. Mai als bezahlter Staatsfeiertag & Täuschung der Arbeiter',
        kind: 'Primärquelle',
        citation: 'Feiertagsgesetz vom 10. April 1933, RGBl. I, S. 191',
        url: 'https://www.verfassungen.de/de33-45/feiertag33.htm',
        passage: {
          locator: '§ 1 Gesetzestext',
          excerpt:
            '§ 1. Der 1. Mai ist der Feiertag der nationalen Arbeit. § 2. Für diesen Tag finden die für den Neujahrstag geltenden reichs- und landesgesetzlichen Bestimmungen Anwendung.',
          highlights: ['Der 1. Mai ist der Feiertag der nationalen Arbeit'],
          textFragment: 'Der 1. Mai ist der Feiertag der nationalen Arbeit',
        },
      },
      {
        topicRef: 'Propagandakundgebungen & ADGB-Einbindung',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/zerschlagung-der-gewerkschaften',
        passage: {
          locator: 'Vorlage Abschn. 3',
          excerpt:
            'Mit der Umdeutung des 1. Mai zum bezahlten Staatsfeiertag wiegt das Regime die Gewerkschaften einen Tag vor dem geplanten Zugriff in falscher Sicherheit.',
          highlights: ['einen Tag vor dem geplanten Zugriff', 'in falscher Sicherheit'],
        },
      },
    ],
  },
  'zerschlagung-gewerkschaften': {
    facts: [
      {
        topicRef: 'Sturm auf Gewerkschaftshäuser durch SA & NSBO, Verhaftungen',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · DHM (LeMO) „Zerschlagung der Gewerkschaften“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/zerschlagung-der-gewerkschaften',
        passage: {
          locator: 'LeMO · 2. Mai 1933',
          excerpt:
            'Am 2. Mai 1933 besetzen SA- und SS-Trupps zusammen mit der NSBO reichsweit alle Gewerkschaftshäuser, verhaften die Vorstände und beschlagnahmen das Gewerkschaftsvermögen.',
          highlights: ['Am 2. Mai 1933 besetzen SA- und SS-Trupps', 'beschlagnahmen das Gewerkschaftsvermögen'],
          textFragment: 'Besetzung des Gewerkschaftshauses am Berliner Engelufer, 2. Mai 1933',
        },
      },
      {
        topicRef: 'Vorbereiteter Besetzungsbefehl vom 21. April 1933',
        kind: 'Primärquelle',
        citation: 'Rundschreiben des NSBO-Aktionskomitees (Robert Ley), 21. April 1933',
        passage: {
          locator: 'Rundschreiben 21.04.',
          excerpt:
            'Bereits am 21. April 1933 legt Robert Ley im geheimen Rundschreiben Nr. 1 die schlagartige Gleichschaltung der Freien Gewerkschaften für den Morgen des 2. Mai um 10 Uhr fest.',
          highlights: ['Bereits am 21. April 1933', 'für den Morgen des 2. Mai'],
        },
      },
    ],
  },
  'gruendung-daf': {
    facts: [
      {
        topicRef: 'Errichtung der DAF unter Robert Ley & Ende der Tarifautonomie',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · Gesetz über Treuhänder der Arbeit (RGBl. I, S. 285)',
        passage: {
          locator: 'RGBl. I, S. 285',
          excerpt:
            'Anstelle freier Tarifverhandlungen regeln ab dem 19. Mai 1933 staatliche „Treuhänder der Arbeit“ Löhne und Arbeitsbedingungen rechtsverbindlich.',
          highlights: ['Treuhänder der Arbeit', 'Löhne und Arbeitsbedingungen rechtsverbindlich'],
        },
      },
      {
        topicRef: 'Funktion der DAF als Kontrollorganisation',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Die Deutsche Arbeitsfront (DAF)“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ns-organisationen/daf',
        passage: {
          locator: 'LeMO · DAF',
          excerpt:
            'Durch die „freiwillige, aber erwünschte“ Einheitsmitgliedschaft ermöglichte es die DAF dem NS-Regime, die arbeitende Bevölkerung sowohl im Beruf als auch in der Freizeit zu kontrollieren und zu indoktrinieren.',
          highlights: ['Einheitsmitgliedschaft', 'im Beruf als auch in der Freizeit zu kontrollieren'],
          textFragment: 'Wenige Tage nach der Zerschlagung der Gewerkschaften wurde am 10. Mai 1933 die Deutsche Arbeitsfront (DAF) gegründet',
        },
      },
    ],
  },
  buecherverbrennungen: {
    facts: [
      {
        topicRef: 'Verbrennung von Kästner, H. Mann, Remarque & Brecht durch NS-Studenten',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · DHM (LeMO) „Bücherverbrennung“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/buecherverbrennung',
        passage: {
          locator: 'LeMO · 10. Mai 1933',
          excerpt:
            'Wie auf dem Berliner Opernplatz am 10. Mai wurde in vielen deutschen Universitätsstädten „undeutsches Schrifttum“ verbrannt – Höhepunkt der Kampagne „Wider den undeutschen Geist“.',
          highlights: ['Berliner Opernplatz am 10. Mai', 'Wider den undeutschen Geist'],
          textFragment: 'Wie auf dem Berliner Opernplatz am 10. Mai',
        },
      },
    ],
    quotes: [
      {
        quoteRef: '„Feuersprüche“ (Opernplatz Berlin) & Augenzeugenbericht Erich Kästners',
        kind: 'Primärquelle',
        citation: 'Dokumentation zum 10. Mai 1933 auf LeMO (DHM)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/buecherverbrennung',
        passage: {
          locator: 'Feuersprüche / Kästner',
          excerpt:
            'Studentische Rufer beim Bücherwurf: „Gegen Dekadenz und moralischen Verfall! Für Zucht und Sitte in Familie und Staat! Ich übergebe der Flamme die Schriften von Heinrich Mann, Ernst Gläser und Erich Kästner.“',
          highlights: ['Ich übergebe der Flamme die Schriften von Heinrich Mann', 'Erich Kästner'],
          textFragment: 'Erich Kästner',
        },
      },
    ],
  },
  'verbot-spd': {
    facts: [
      {
        topicRef: 'Verbot vom 22. Juni 1933, Vermögensbeschlagnahme & Sopade-Exil',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · Verfügung Fricks (22. Juni 1933)',
        passage: {
          locator: 'Verfügung 22.06.1933',
          excerpt:
            'Reichsinnenminister Frick erklärt die SPD wegen angeblich „landesverräterischer“ Tätigkeit der Exilführung für „staats- und volksfeindlich“, verbietet jede Parteiarbeit und zieht ihre Mandate ein.',
          highlights: ['für „staats- und volksfeindlich“', 'zieht ihre Mandate ein'],
        },
      },
      {
        topicRef: 'Geschichte der SPD im Sommer 1933',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Die Sozialdemokratische Partei (SPD)“',
        url: 'https://www.dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/spd',
        passage: {
          locator: 'LeMO · SPD 1933',
          excerpt:
            'Am 22. Juni 1933 wurde die SPD verboten, ihre Organisationen wurden zerschlagen. Schon im Mai 1933 hatte die Parteileitung ihren Sitz nach Prag verlegt.',
          highlights: ['Am 22. Juni 1933 wurde die SPD verboten', 'Sitz nach Prag verlegt'],
          textFragment: 'Am 22. Juni 1933 wurde die SPD verboten, ihre Organisationen wurden zerschlagen',
        },
      },
    ],
  },
  'selbstaufloesung-parteien': {
    facts: [
      {
        topicRef: 'Selbstauflösung von BVP (4. Juli) & Zentrumspartei (5. Juli 1933)',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · Auflösungserklärung Zentrum (5. Juli 1933)',
        passage: {
          locator: 'Erklärung 05.07.1933',
          excerpt:
            'Unter dem Druck von Verhaftungen, Konkordatsverhandlungen und Gleichschaltung gibt die Deutsche Zentrumspartei am 5. Juli 1933 nach der BVP (4. Juli) ihre Auflösung im Einvernehmen mit der Reichsregierung bekannt.',
          highlights: ['am 5. Juli 1933', 'nach der BVP (4. Juli)'],
        },
      },
      {
        topicRef: 'Auflösung der bürgerlichen Parteien bis Juli 1933',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Zentrumspartei“ & „Einparteienstaat“',
        url: 'https://www.dhm.de/lemo/kapitel/weimarer-republik/verfassung/zentrum',
        passage: {
          locator: 'LeMO · Zentrum',
          excerpt:
            '… nur wenig später löste sich das Zentrum am 5. Juli 1933 als letzte der bürgerlichen Parteien selbst auf.',
          highlights: ['löste sich das Zentrum am 5. Juli 1933 als letzte der bürgerlichen Parteien selbst auf'],
          textFragment: 'löste sich das Zentrum am 5. Juli 1933 als letzte der bürgerlichen Parteien selbst auf',
        },
      },
    ],
  },
  'einparteienstaat-gesetz': {
    facts: [
      {
        topicRef: 'NSDAP gesetzlich einzige Partei; Strafandrohung bei Neubildung',
        kind: 'Primärquelle',
        citation: 'Gesetz gegen die Neubildung von Parteien (14. Juli 1933), RGBl. I, S. 479',
        url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
        passage: {
          locator: 'RGBl. I, S. 479',
          excerpt:
            'Die Reichsregierung verleiht der Ausschaltung aller übrigen Parteien am 14. Juli 1933 Gesetzeskraft und bedroht jede Weiterführung oder Neugründung mit Zuchthaus.',
          highlights: ['Gesetzeskraft', 'bedroht jede Weiterführung oder Neugründung mit Zuchthaus'],
          textFragment: 'In Deutschland besteht als einzige politische Partei',
        },
      },
      {
        topicRef: 'Durchsetzung des Einparteienstaates',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage Abschnitt 3 · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/einparteienstaat',
        passage: {
          locator: 'LeMO-Text',
          excerpt:
            'Mit dem „Gesetz gegen die Neubildung von Parteien“ vom 14. Juli 1933 wurde der nationalsozialistische Einparteienstaat endgültig manifestiert.',
          highlights: ['nationalsozialistische Einparteienstaat endgültig manifestiert'],
          textFragment: 'wurde der nationalsozialistische Einparteienstaat endgültig manifestiert',
        },
      },
    ],
    quotes: [
      {
        quoteRef: '§ 1 („einzige politische Partei“) & § 2 (Zuchthaus-/Gefängnisstrafe)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 479',
        url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
        passage: {
          locator: '§§ 1 & 2 Wortlaut',
          excerpt:
            '§ 1. In Deutschland besteht als einzige politische Partei die Nationalsozialistische Deutsche Arbeiterpartei. § 2. Wer es unternimmt, den organisatorischen Zusammenhalt einer anderen politischen Partei aufrechtzuerhalten oder eine neue politische Partei zu bilden, wird […] mit Zuchthaus bis zu drei Jahren oder mit Gefängnis von sechs Monaten bis zu drei Jahren bestraft.',
          highlights: ['als einzige politische Partei', 'mit Zuchthaus bis zu drei Jahren'],
          textFragment: 'In Deutschland besteht als einzige politische Partei die Nationalsozialistische Deutsche Arbeiterpartei',
        },
      },
    ],
  },
  reichskonkordat: {
    facts: [
      {
        topicRef: 'Vertrag zwischen Heiligem Stuhl & Deutschem Reich (20. Juli 1933)',
        kind: 'Primärquelle',
        citation: 'Reichskonkordat (RGBl. II 1933, S. 679) · 1000dokumente.de',
        url: 'https://www.1000dokumente.de/Dokumente/Konkordat_zwischen_dem_Heiligen_Stuhl_und_dem_Deutschen_Reich',
        passage: {
          locator: '1000dok · Einführung',
          excerpt:
            'Der Heilige Stuhl erklärte sich in Artikel 32 bereit, seinen Priestern und Ordensleuten die Tätigkeit in politischen Parteien zu untersagen, wodurch dem politischen Katholizismus in Deutschland endgültig das Rückgrat gebrochen wurde.',
          highlights: ['Priestern und Ordensleuten die Tätigkeit in politischen Parteien zu untersagen', 'dem politischen Katholizismus […] das Rückgrat gebrochen'],
          textFragment: 'seinen Priestern und Ordensleuten die Tätigkeit in politischen Parteien zu untersagen',
        },
      },
      {
        topicRef: 'Außenpolitische Aufwertung & Entpolitisierung des Klerus',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Das Reichskonkordat 1933“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/aussenpolitik/reichskonkordat-1933',
        passage: {
          locator: 'LeMO · Konkordat',
          excerpt:
            'In ihm sicherte das Deutsche Reich der katholischen Kirche innere Autonomie zu – zugleich gewann die NS-Diktatur ihren ersten bedeutenden internationalen Vertrag.',
          highlights: ['innere Autonomie', 'ersten bedeutenden internationalen Vertrag'],
          textFragment: 'Das Konkordat wurde am 20. Juli 1933 in Rom unterzeichnet',
        },
      },
    ],
    quotes: [
      {
        quoteRef: 'Art. 32 (Verbot parteipolitischer Betätigung für Geistliche)',
        kind: 'Primärquelle',
        citation: 'RGBl. II 1933, S. 689 (Volltext auf verfassungen.de)',
        url: 'https://www.verfassungen.de/de33-45/reichskonkordat33.htm',
        passage: {
          locator: 'Art. 32 Wortlaut',
          excerpt:
            '… erläßt der Heilige Stuhl Bestimmungen, die für die Geistlichen und Ordensleute die Mitgliedschaft in politischen Parteien und die Tätigkeit für solche Parteien ausschließen.',
          highlights: ['Mitgliedschaft in politischen Parteien und die Tätigkeit für solche Parteien ausschließen'],
          textFragment: 'die Mitgliedschaft in politischen Parteien und die Tätigkeit für solche Parteien ausschließen',
        },
      },
    ],
  },
  'konkordatsbruch-1934': {
    facts: [
      {
        topicRef: 'Eingriffe gegen katholische Vereine & Presse ab Herbst 1933',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Kirchen im NS-Regime“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/innenpolitik/kirchen-im-ns-regime',
        passage: {
          locator: 'LeMO · Kirchen',
          excerpt:
            'Bereits im Herbst 1933 stellte der Episkopat fest, dass das NS-Regime katholische Jugendverbände, Presse und Vereine trotz Konkordatsgarantien zunehmend behinderte und verbot.',
          highlights: ['Bereits im Herbst 1933', 'trotz Konkordatsgarantien zunehmend behinderte'],
          textFragment: 'Bereits im Herbst 1933 stellte der Episkopat jedoch fest',
        },
      },
      {
        topicRef: 'Ermordung Erich Klauseners & Adalbert Probsts am 30. Juni 1934',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Der Röhm-Putsch“ & Jahreschronik 1934',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/roehm-putsch',
        passage: {
          locator: 'LeMO · 30. Juni 1934',
          excerpt:
            'Gleichzeitig wurden „alte Rechnungen“ beglichen, denen neben SA-Führern auch konservative Kritiker und katholische Verbandsführer wie Erich Klausener und Adalbert Probst zum Opfer fielen.',
          highlights: ['Erich Klausener und Adalbert Probst zum Opfer fielen'],
          textFragment: 'am 30. Juni 1934 die gesamte SA-Führung durch SS-Einheiten liquidieren',
        },
      },
    ],
    quotes: [
      {
        quoteRef: 'Vatikanische Proteste bis zur Enzyklika „Mit brennender Sorge“ (1937)',
        kind: 'Primärquelle',
        citation: 'Päpstliche Enzyklika vom 14. März 1937 (AAS 29)',
        passage: {
          locator: 'Enzyklika · Einleitung',
          excerpt:
            'Papst Pius XI. prangert die „heimlichen und offenen Machenschaften“ der Reichsregierung an, die den Konkordatsvertrag „in Umdeutung, Umgehung, Aushöhlung“ systematisch gebrochen hätten.',
          highlights: ['Umdeutung, Umgehung, Aushöhlung', 'systematisch gebrochen'],
        },
      },
    ],
  },
};

export const GLOSSARY_SOURCES: Record<string, GlossarySourceSpec> = {
  'term-notverordnung': {
    glossaryId: 'term-notverordnung',
    kind: 'Primärquelle',
    citation: 'Weimarer Reichsverfassung, Art. 48 Abs. 2 · RGBl. I 1933, S. 35',
    url: 'https://www.verfassungen.de/de19-33/verf19.htm',
    passage: {
      locator: 'Art. 48 Abs. 2 WRV',
      excerpt:
        'Der Reichspräsident kann, wenn im Deutschen Reiche die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird, die zur Wiederherstellung […] nötigen Maßnahmen treffen.',
      highlights: ['nötigen Maßnahmen treffen'],
      textFragment: 'öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird',
    },
  },
  'term-art48': {
    glossaryId: 'term-art48',
    kind: 'Primärquelle',
    citation: 'Art. 48 WRV & Reichstagsbrandverordnung (RGBl. I 1933, S. 83)',
    url: 'https://www.1000dokumente.de/Dokumente/Verordnung_des_Reichspr%C3%A4sidenten_zum_Schutz_von_Volk_und_Staat',
    passage: {
      locator: 'Art. 48 Satz 2 WRV',
      excerpt:
        'Zu diesem Zwecke darf er vorübergehend die in den Artikeln 114, 115, 117, 118, 123, 124 und 153 festgesetzten Grundrechte ganz oder zum Teil außer Kraft setzen.',
      highlights: ['vorübergehend', 'Grundrechte ganz oder zum Teil außer Kraft setzen'],
      textFragment: 'setzt wesentliche Grundrechte',
    },
  },
  'term-schutzhaft': {
    glossaryId: 'term-schutzhaft',
    kind: 'Darstellung',
    citation: 'DHM (LeMO): „Schutzhaft“ & KZ-Gedenkstätte Dachau',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/schutzhaft',
    passage: {
      locator: 'LeMO · Schutzhaft',
      excerpt:
        'Die „Schutzhaft“ ermöglichte der Polizei und Gestapo unbefristete Verhaftungen und die Einweisung in Konzentrationslager – ohne Haftbefehl und ohne richterliche Überprüfung.',
      highlights: ['ohne Haftbefehl und ohne richterliche Überprüfung'],
      textFragment: 'war eines der schlagkräftigsten Instrumente des NS-Regimes',
    },
  },
  'term-scheinlegalitaet': {
    glossaryId: 'term-scheinlegalitaet',
    kind: 'Darstellung',
    citation: 'Unterrichtsvorlage · DHM (LeMO): „Etablierung der NS-Herrschaft“',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung',
    passage: {
      locator: 'LeMO · Einordnung',
      excerpt:
        'Durch formale Verordnungen und parlamentarisch verabschiedete Gesetze wie das Ermächtigungsgesetz wahrte die Diktatur den Anschein von Rechtmäßigkeit gegenüber Verwaltung und Militär.',
      highlights: ['Anschein von Rechtmäßigkeit'],
    },
  },
  'term-gleichschaltung': {
    glossaryId: 'term-gleichschaltung',
    kind: 'Darstellung',
    citation: 'DHM (LeMO): „Gleichschaltung“ (1933)',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/gleichschaltung',
    passage: {
      locator: 'LeMO · Begriff',
      excerpt:
        'Bezeichnung für die Zwangsangleichung aller staatlichen Institutionen, Länder, Verbände und gesellschaftlichen Organisationen an das nationalsozialistische Herrschaftssystem.',
      highlights: ['Zwangsangleichung aller staatlichen Institutionen'],
    },
  },
  'term-arierparagraph': {
    glossaryId: 'term-arierparagraph',
    kind: 'Primärquelle',
    citation: '§ 3 Berufsbeamtengesetz (7. April 1933), RGBl. I, S. 175',
    url: 'https://www.verfassungen.de/de33-45/beamte33.htm',
    passage: {
      locator: '§ 3 Abs. 1 BBG',
      excerpt:
        'Beamte, die nicht arischer Abstammung sind, sind in den Ruhestand (§§ 8 ff.) zu versetzen; soweit es sich um Ehrenbeamte handelt, sind sie aus dem Amtsverhältnis zu entlassen.',
      highlights: ['die nicht arischer Abstammung sind'],
      textFragment: 'Beamte, die nicht arischer Abstammung sind',
    },
  },
  'term-einparteienstaat': {
    glossaryId: 'term-einparteienstaat',
    kind: 'Primärquelle',
    citation: 'Gesetz gegen die Neubildung von Parteien (14. Juli 1933), RGBl. I, S. 479',
    url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
    passage: {
      locator: '§ 1 Gesetzestext',
      excerpt:
        'In Deutschland besteht als einzige politische Partei die Nationalsozialistische Deutsche Arbeiterpartei.',
      highlights: ['als einzige politische Partei'],
      textFragment: 'In Deutschland besteht als einzige politische Partei',
    },
  },
  'term-reichskonkordat': {
    glossaryId: 'term-reichskonkordat',
    kind: 'Primärquelle',
    citation: 'Reichskonkordat (20. Juli 1933), RGBl. II, S. 679',
    url: 'https://www.1000dokumente.de/Dokumente/Konkordat_zwischen_dem_Heiligen_Stuhl_und_dem_Deutschen_Reich',
    passage: {
      locator: 'Art. 32 / Kommentar',
      excerpt:
        'Der Vertrag sicherte kirchliche Selbstverwaltung und Bekenntnisschulen zu, untersagte Geistlichen jedoch in Artikel 32 jede parteipolitische Tätigkeit.',
      highlights: ['untersagte Geistlichen jedoch in Artikel 32 jede parteipolitische Tätigkeit'],
      textFragment: 'seinen Priestern und Ordensleuten die Tätigkeit in politischen Parteien zu untersagen',
    },
  },
};

export const CONCLUSION_SOURCES: Record<ConclusionSourceId, ConclusionSourceSpec> = {
  'conclusion-compare': {
    id: 'conclusion-compare',
    kicker: 'Abschluss 1 · Zustandsvergleich',
    title: 'Vorher / Nachher (1933)',
    facts: [
      {
        topicRef: '30. Jan → 23. Mär → 20. Jul: Verfassung, Gesetze & Föderalismus',
        kind: 'Primärquelle',
        citation: 'WRV 1919 · RGBl. I 1933 (S. 83, 141, 173, 479) · RGBl. II (S. 679)',
        url: 'https://www.1000dokumente.de/Dokumente/Gesetz_zur_Behebung_der_Not_von_Volk_und_Reich_%28Erm%C3%A4chtigungsgesetz%29',
        passage: {
          locator: 'Kette der Schlüsselgesetze',
          excerpt:
            'Von der Grundrechtsaufhebung (28. Feb.) über das Regierungs-Gesetzgebungsmonopol (24. März) und die Reichsstatthalter (7. April) bis zum Parteienverbot (14. Juli) wurden Rechtsstaat, Gewaltenteilung und Föderalismus vollständig abgelöst.',
          highlights: ['Rechtsstaat, Gewaltenteilung und Föderalismus vollständig abgelöst'],
          textFragment: 'Reichsgesetze können außer in dem in der Reichsverfassung vorgesehenen Verfahren',
        },
      },
      {
        topicRef: 'Einordnung der 6 Politikfelder',
        kind: 'Vorgegebene Vorlage',
        citation: 'Synthese aus Stationen 01, 07, 09, 10, 11, 13, 22 & 23',
      },
    ],
    mediaNote:
      'Jede Domänenkarte verlinkt direkt auf das jeweilige Belegdatum im Zeitstrahl.',
  },
  'conclusion-pillars': {
    id: 'conclusion-pillars',
    kicker: 'Abschluss 2 · Strukturmodell',
    title: 'Die 3 Säulen der Macht',
    facts: [
      {
        topicRef: 'Säulen „Staat & Recht“, „Terror & Gewalt“ und „Propaganda“',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage · DHM (LeMO): „Etablierung der NS-Herrschaft“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung',
        passage: {
          locator: 'Strukturbefund 1933',
          excerpt:
            'Die NS-Herrschaft stützte sich gleichzeitig auf scheinlegale Gesetze, offenen SA-/SS-Terror („Schutzhaft“ und KZ) sowie Masseninszenierung und Zensur.',
          highlights: ['scheinlegale Gesetze', 'offenen SA-/SS-Terror', 'Masseninszenierung und Zensur'],
        },
      },
      {
        topicRef: 'Schlüsselgesetze & Lagergründung (Feb.–Jul. 1933)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933 (S. 83, 141, 479) · KZ-Gedenkstätte Dachau',
        url: 'https://www.kz-gedenkstaette-dachau.de/historischer-ort/kz-dachau-1933-1945/',
        passage: {
          locator: 'Dachau 1933',
          excerpt:
            'Zur massenhaften Inhaftierung der politischen Gegner werden reichsweit Konzentrationslager eröffnet. So auch das Konzentrationslager Dachau am 22. März 1933.',
          highlights: ['massenhaften Inhaftierung der politischen Gegner'],
          textFragment: 'Zur massenhaften Inhaftierung der politischen Gegner werden reichsweit Konzentrationslager eröffnet',
        },
      },
    ],
    mediaNote:
      'Jede Säule bündelt drei zentrale Schlüsselmomente mit direktem Sprung zur Station.',
  },
  'conclusion-check': {
    id: 'conclusion-check',
    kicker: 'Abschluss 3 · Selbstkontrolle',
    title: 'Kurzer Ankreuz-Check',
    facts: [
      {
        topicRef: 'Aufgaben 1–5 (Ermächtigungsgesetz, 5. März, 3 Säulen, 1./2. Mai, Einparteienstaat)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933 (S. 83, 141, 479) · Statistik Bd. 434 · Stationen 08–22',
        url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
        passage: {
          locator: 'Prüfungsbeleg',
          excerpt:
            'Alle fünf Aufgaben prüfen direkt die belegten Eckpunkte: 444:94-Abstimmung (23. März), 43,9 % bei der Wahl (5. März), das Zusammenspiel aus Gesetz/Terror/Propaganda, die Doppelstrategie am 1./2. Mai sowie § 1 des Parteienverbots (14. Juli).',
          highlights: ['444:94-Abstimmung', '43,9 %', 'Doppelstrategie am 1./2. Mai', '§ 1 des Parteienverbots'],
          textFragment: 'In Deutschland besteht als einzige politische Partei',
        },
      },
      {
        topicRef: 'Inhaltliche Grundlage der Verständnisfragen',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage (Abschnitte 1–3) · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/zerschlagung-der-gewerkschaften',
      },
    ],
    mediaNote:
      'Alle Aufgaben verweisen in der Rückmeldung auf die jeweilige Beleg-Station.',
  },
};

export function getPhotosForEventIndex(index: number): ContextualBoardPhoto[] {
  const photos: ContextualBoardPhoto[] = [];
  const left = LEFT_BOARD_PHOTOS.find(
    (s) => index >= s.minIndex && index <= s.maxIndex
  );
  if (left) photos.push(left.photo);
  const right = RIGHT_BOARD_PHOTOS.find(
    (s) => index >= s.minIndex && index <= s.maxIndex
  );
  if (right) photos.push(right.photo);
  return photos;
}

export function getSourcesForEvent(
  event: TimelineEvent,
  eventIndex: number
): ResolvedSourceBundle {
  const spec = EVENT_SOURCES[event.id] ?? { facts: [] };
  const photos: ResolvedMediaSource[] = getPhotosForEventIndex(eventIndex).map(
    (photo) => ({
      id: `photo-${photo.id}`,
      category: 'Flankenfoto',
      title: photo.caption,
      subtitle: photo.dateLabel,
      credit: photo.sourceCredit ?? 'Historisches Archivfoto',
      thumbnailSrc: photo.src,
      url: toWikimediaFilePageUrl(photo.src),
    })
  );

  const actorMedia: ResolvedMediaSource[] = event.actors.map((actor) => {
    const actorSrc = ACTOR_IMAGE_SOURCES[actor.name];
    return {
      id: `actor-${actor.name}`,
      category: 'Akteursbild',
      title: actor.name,
      subtitle: actorSrc?.visualKind ?? 'Akteur',
      credit: actorSrc?.credit ?? 'Historischer Bildnachweis',
      actorName: actor.name,
      url: actorSrc?.url,
    };
  });

  return {
    scopeType: 'event',
    scopeId: event.id,
    kicker: `Station ${event.indexNumber} · ${event.dateLabel}`,
    title: event.title,
    officialTitle: event.officialTitle,
    facts: spec.facts,
    quotes: spec.quotes ?? [],
    photos,
    actorMedia,
  };
}

export function getSourcesForConclusion(
  conclusionId: ConclusionSourceId
): ResolvedSourceBundle {
  const spec = CONCLUSION_SOURCES[conclusionId];
  return {
    scopeType: 'conclusion',
    scopeId: spec.id,
    kicker: spec.kicker,
    title: spec.title,
    facts: spec.facts,
    quotes: [],
    photos: [],
    actorMedia: [],
    mediaNote: spec.mediaNote,
  };
}

export function resolveSourceBundle(scope: SourceScope): ResolvedSourceBundle | null {
  if (scope.type === 'conclusion') {
    return getSourcesForConclusion(scope.conclusionId);
  }
  const idx = TIMELINE_EVENTS.findIndex((e) => e.id === scope.eventId);
  if (idx < 0) return null;
  return getSourcesForEvent(TIMELINE_EVENTS[idx], idx);
}

export function getGlossarySource(glossaryId: string): GlossarySourceSpec | undefined {
  return GLOSSARY_SOURCES[glossaryId];
}

export interface DirectoryPhotoEntry {
  photo: ContextualBoardPhoto;
  side: 'links' | 'rechts';
  url?: string;
}

export function getAllDirectoryPhotos(): DirectoryPhotoEntry[] {
  return [
    ...LEFT_BOARD_PHOTOS.map((s) => ({
      photo: s.photo,
      side: 'links' as const,
      url: toWikimediaFilePageUrl(s.photo.src),
    })),
    ...RIGHT_BOARD_PHOTOS.map((s) => ({
      photo: s.photo,
      side: 'rechts' as const,
      url: toWikimediaFilePageUrl(s.photo.src),
    })),
  ];
}

export function getAllGlossaryWithSources() {
  return BOARD_GLOSSARY_NOTES.map((slot) => ({
    slot,
    source: GLOSSARY_SOURCES[slot.note.id],
  }));
}
