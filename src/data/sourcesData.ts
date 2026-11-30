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

export interface FactSourceItem {
  topicRef: string;
  kind: TextSourceKind;
  citation: string;
  url?: string;
}

export interface QuoteSourceItem {
  quoteRef: string;
  kind: TextSourceKind;
  citation: string;
  url?: string;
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
        url: 'https://www.verfassungen.de/de19-33/verf19-i.htm',
      },
      {
        topicRef: 'Historische Einordnung (Papen, Hugenberg, Göring, Frick)',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Ernennung Hitlers zum Reichskanzler“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/ernennung-hitlers-zum-reichskanzler',
      },
    ],
  },
  'aufloesung-reichstag': {
    facts: [
      {
        topicRef: 'Reichstagsauflösung & Neuwahltermin 5. März 1933',
        kind: 'Primärquelle',
        citation: 'Auflösungsverordnung vom 1. Feb. 1933, RGBl. I, S. 45 (Art. 25 WRV)',
        url: 'https://www.verfassungen.de/de19-33/verf19-i.htm',
      },
      {
        topicRef: 'Wahlkampfauftakt der NSDAP',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 · LeMO Chronik 1933',
        url: 'https://www.dhm.de/lemo/jahreschronik/1933',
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
      },
      {
        topicRef: 'Vorgehen gegen KPD & SPD vor der Wahl',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 · LeMO „Etablierung“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung',
      },
    ],
  },
  'geheimtreffen-wirtschaft': {
    facts: [
      {
        topicRef: '3-Mio.-RM-Wahlfonds & Datierungskorrektiv (20. Feb. statt 20. März)',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 2 (Korrektur: 20. Feb. 1933)',
      },
      {
        topicRef: 'Teilnehmerkreis & Redemitschrift (Hitler, Göring, Krupp, Schacht)',
        kind: 'Primärquelle',
        citation: 'Nürnberger Dokument 203-D (IMT, Bd. XXXV) · LeMO Chronik 1933',
        url: 'https://www.dhm.de/lemo/jahreschronik/1933',
      },
    ],
  },
  'sa-ss-hilfspolizei': {
    facts: [
      {
        topicRef: 'Berufung von ~50.000 SA/SS-Männern als preußische Hilfspolizei',
        kind: 'Primärquelle',
        citation: 'Runderlass des Preußischen Innenministeriums (22. Feb. 1933, MBliV I, S. 187)',
      },
      {
        topicRef: 'Gewalt gegen politische Gegner & Verschmelzung mit Polizei',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 · LeMO „Die Sturmabteilung (SA)“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ns-organisationen/sa',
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
      },
      {
        topicRef: 'Historische Einordnung der Notverordnung',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage & Begleithandout · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/innenpolitik/reichstagsbrandverordnung',
      },
    ],
    quotes: [
      {
        quoteRef: '§ 1: Aufhebung persönlicher Freiheit, Meinungs-, Presse- und Versammlungsfreiheit',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 83 (Volltext auf verfassungen.de)',
        url: 'https://www.verfassungen.de/de33-45/reichstagsbrand33.htm',
      },
    ],
  },
  'reichstagswahl-1933': {
    facts: [
      {
        topicRef: 'Wahlergebnis (43,9 % NSDAP + 8 % DNVP) unter Terror gegen KPD/SPD',
        kind: 'Primärquelle',
        citation: 'Statistik des Deutschen Reichs, Bd. 434 · Unterrichtsvorlage Abschnitt 2',
      },
      {
        topicRef: 'Einordnung als halbfreie Wahl im Ausnahmezustand',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Die Reichstagswahl 1933“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/reichstagswahl-1933',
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
      },
      {
        topicRef: 'Praxis der „Schutzhaft“ ohne richterliche Kontrolle',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Schutzhaft“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/schutzhaft',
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
      },
      {
        topicRef: 'Krolloper-Sitzung, KPD-Ausschluss & Zustimmung des Zentrums',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage & Begleithandout · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/ermaechtigungsgesetz',
      },
    ],
    quotes: [
      {
        quoteRef: 'Otto Wels: „Freiheit und Leben kann man uns nehmen, die Ehre nicht.“ & Hitlers Erwiderung',
        kind: 'Primärquelle',
        citation: `${BASE_PROJECT_SOURCES.protocol}, S. 25–38 (23. März 1933)`,
        url: 'https://www.dhm.de/lemo/biografie/otto-wels',
      },
      {
        quoteRef: 'Abstimmungsergebnis 444 Ja : 94 Nein (SPD-Fraktion)',
        kind: 'Primärquelle',
        citation: 'Stenographischer Bericht vom 23. März 1933, S. 42 · verfassungen.de',
        url: 'https://www.verfassungen.de/de33-45/ermaechtigungsgesetz33.htm',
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
      },
      {
        topicRef: 'Entmachtung der Länderparlamente',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage Abschnitt 2 · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/gleichschaltung-der-laender',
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
      },
      {
        topicRef: 'Ende des Föderalismus im Deutschen Reich',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage Abschnitt 2 · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/gleichschaltung-der-laender',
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
      },
      {
        topicRef: 'Säuberung von Verwaltung, Justiz & Hochschulen',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage Abschnitt 2 · DHM (LeMO) „Ausgrenzung“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ausgrenzung/antisemitismus',
      },
    ],
    quotes: [
      {
        quoteRef: '§ 3 („Arierparagraph“ inkl. Frontkämpferklausel) & § 4 (politische Zuverlässigkeit)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 175',
        url: 'https://www.verfassungen.de/de33-45/beamte33.htm',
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
      },
      {
        topicRef: 'Folgen für Zentrumspartei & katholischen Klerus',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Das Reichskonkordat 1933“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/aussenpolitik/reichskonkordat-1933',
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
      },
      {
        topicRef: 'Propagandakundgebungen & ADGB-Einbindung',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/zerschlagung-der-gewerkschaften',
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
      },
      {
        topicRef: 'Vorbereiteter Besetzungsbefehl vom 21. April 1933',
        kind: 'Primärquelle',
        citation: 'Rundschreiben des NSBO-Aktionskomitees (Robert Ley), 21. April 1933',
      },
    ],
  },
  'gruendung-daf': {
    facts: [
      {
        topicRef: 'Errichtung der DAF unter Robert Ley & Ende der Tarifautonomie',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · Gesetz über Treuhänder der Arbeit (RGBl. I, S. 285)',
      },
      {
        topicRef: 'Funktion der DAF als Kontrollorganisation',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Die Deutsche Arbeitsfront (DAF)“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ns-organisationen/daf',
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
      },
    ],
    quotes: [
      {
        quoteRef: '„Feuersprüche“ (Opernplatz Berlin) & Augenzeugenbericht Erich Kästners',
        kind: 'Primärquelle',
        citation: 'Dokumentation zum 10. Mai 1933 auf LeMO (DHM)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/buecherverbrennung',
      },
    ],
  },
  'verbot-spd': {
    facts: [
      {
        topicRef: 'Verbot vom 22. Juni 1933, Vermögensbeschlagnahme & Sopade-Exil',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · Verfügung Fricks (22. Juni 1933)',
      },
      {
        topicRef: 'Geschichte der SPD im Sommer 1933',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Die Sozialdemokratische Partei (SPD)“',
        url: 'https://www.dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/spd',
      },
    ],
  },
  'selbstaufloesung-parteien': {
    facts: [
      {
        topicRef: 'Selbstauflösung von BVP (4. Juli) & Zentrumspartei (5. Juli 1933)',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 · Auflösungserklärung Zentrum (5. Juli 1933)',
      },
      {
        topicRef: 'Auflösung der bürgerlichen Parteien bis Juli 1933',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Zentrumspartei“ & „Einparteienstaat“',
        url: 'https://www.dhm.de/lemo/kapitel/weimarer-republik/verfassung/zentrum',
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
      },
      {
        topicRef: 'Durchsetzung des Einparteienstaates',
        kind: 'Darstellung',
        citation: 'Unterrichtsvorlage Abschnitt 3 · DHM (LeMO)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/einparteienstaat',
      },
    ],
    quotes: [
      {
        quoteRef: '§ 1 („einzige politische Partei“) & § 2 (Zuchthaus-/Gefängnisstrafe)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 479',
        url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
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
      },
      {
        topicRef: 'Außenpolitische Aufwertung & Entpolitisierung des Klerus',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Das Reichskonkordat 1933“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/aussenpolitik/reichskonkordat-1933',
      },
    ],
    quotes: [
      {
        quoteRef: 'Art. 32 (Verbot parteipolitischer Betätigung für Geistliche)',
        kind: 'Primärquelle',
        citation: 'RGBl. II 1933, S. 689 (Volltext auf verfassungen.de)',
        url: 'https://www.verfassungen.de/de33-45/reichskonkordat33.htm',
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
      },
      {
        topicRef: 'Ermordung Erich Klauseners & Adalbert Probsts am 30. Juni 1934',
        kind: 'Darstellung',
        citation: 'DHM (LeMO): „Der Röhm-Putsch“ & Jahreschronik 1934',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/roehm-putsch',
      },
    ],
    quotes: [
      {
        quoteRef: 'Vatikanische Proteste bis zur Enzyklika „Mit brennender Sorge“ (1937)',
        kind: 'Primärquelle',
        citation: 'Päpstliche Enzyklika vom 14. März 1937 (AAS 29)',
      },
    ],
  },
};

export const GLOSSARY_SOURCES: Record<string, GlossarySourceSpec> = {
  'term-notverordnung': {
    glossaryId: 'term-notverordnung',
    kind: 'Primärquelle',
    citation: 'Weimarer Reichsverfassung, Art. 48 Abs. 2 · RGBl. I 1933, S. 35',
    url: 'https://www.verfassungen.de/de19-33/verf19-i.htm',
  },
  'term-art48': {
    glossaryId: 'term-art48',
    kind: 'Primärquelle',
    citation: 'Art. 48 WRV & Reichstagsbrandverordnung (RGBl. I 1933, S. 83)',
    url: 'https://www.1000dokumente.de/Dokumente/Verordnung_des_Reichspr%C3%A4sidenten_zum_Schutz_von_Volk_und_Staat',
  },
  'term-schutzhaft': {
    glossaryId: 'term-schutzhaft',
    kind: 'Darstellung',
    citation: 'DHM (LeMO): „Schutzhaft“ & KZ-Gedenkstätte Dachau',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/schutzhaft',
  },
  'term-scheinlegalitaet': {
    glossaryId: 'term-scheinlegalitaet',
    kind: 'Darstellung',
    citation: 'Unterrichtsvorlage · DHM (LeMO): „Etablierung der NS-Herrschaft“',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung',
  },
  'term-gleichschaltung': {
    glossaryId: 'term-gleichschaltung',
    kind: 'Darstellung',
    citation: 'DHM (LeMO): „Gleichschaltung“ (1933)',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/gleichschaltung',
  },
  'term-arierparagraph': {
    glossaryId: 'term-arierparagraph',
    kind: 'Primärquelle',
    citation: '§ 3 Berufsbeamtengesetz (7. April 1933), RGBl. I, S. 175',
    url: 'https://www.verfassungen.de/de33-45/beamte33.htm',
  },
  'term-einparteienstaat': {
    glossaryId: 'term-einparteienstaat',
    kind: 'Primärquelle',
    citation: 'Gesetz gegen die Neubildung von Parteien (14. Juli 1933), RGBl. I, S. 479',
    url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
  },
  'term-reichskonkordat': {
    glossaryId: 'term-reichskonkordat',
    kind: 'Primärquelle',
    citation: 'Reichskonkordat (20. Juli 1933), RGBl. II, S. 679',
    url: 'https://www.1000dokumente.de/Dokumente/Konkordat_zwischen_dem_Heiligen_Stuhl_und_dem_Deutschen_Reich',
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
      },
      {
        topicRef: 'Schlüsselgesetze & Lagergründung (Feb.–Jul. 1933)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933 (S. 83, 141, 479) · KZ-Gedenkstätte Dachau',
        url: 'https://www.kz-gedenkstaette-dachau.de/historischer-ort/kz-dachau-1933-1945/',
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
