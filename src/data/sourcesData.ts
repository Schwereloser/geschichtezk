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
  quotes: QuoteSourceItem[];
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
  quotes: QuoteSourceItem[];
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
  media: ResolvedMediaSource[];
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
    let encodedFile: string | undefined;
    if (thumbIdx !== -1 && parts.length >= thumbIdx + 4) {
      // .../commons/thumb/<h1 >/<h2 >/<Filename>/<width>px-<Filename>
      encodedFile = parts[parts.length - 2];
    } else {
      encodedFile = parts[parts.length - 1];
    }
    if (!encodedFile) return undefined;
    return `https://commons.wikimedia.org/wiki/File:${encodedFile}`;
  } catch {
    return undefined;
  }
}

export const BASE_PROJECT_SOURCES = {
  handout:
    'Vorgegebene Unterrichtsvorlage: Chronologie- und Arbeitstext „Einrichtung und Sicherung der NS-Diktatur (1933)“ (inkl. Begleithandout zu Reichstagsbrandverordnung, Ermächtigungsgesetz & Gleichschaltung)',
  protocol:
    'Verhandlungen des Reichstags, VIII. Wahlperiode 1933, Stenographische Berichte, Bd. 457 (2. Sitzung vom 23. März 1933, Krolloper Berlin)',
  rgbl: 'Reichsgesetzblatt (RGBl.) Teil I, Jahrgang 1933, Reichsdruckerei Berlin',
} as const;

export const ACTOR_IMAGE_SOURCES: Record<string, ActorVisualSource> = {
  'Adolf Hitler': {
    actorName: 'Adolf Hitler',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-H1216-0500-002 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-H1216-0500-002,_Adolf_Hitler.jpg',
  },
  'Paul von Hindenburg': {
    actorName: 'Paul von Hindenburg',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-R17289 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-R17289,_Paul_v._Hindenburg.jpg',
  },
  'Franz von Papen': {
    actorName: 'Franz von Papen',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-1988-0113-500 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-1988-0113-500,_Franz_v._Papen_(cropped).jpg',
  },
  'Alfred Hugenberg': {
    actorName: 'Alfred Hugenberg',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-2005-0621-500 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-2005-0621-500,_Reichsminister_Alfred_Hugenberg.jpg',
  },
  'Wilhelm Frick': {
    actorName: 'Wilhelm Frick',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Porträt Wilhelm Frick (Frick 912)',
    url: 'https://commons.wikimedia.org/wiki/File:Frick_912_(3x4_cropped)_(2).jpg',
  },
  'Hermann Göring': {
    actorName: 'Hermann Göring',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 102-13805 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-13805,_Hermann_G%C3%B6ring.jpg',
  },
  'Gustav Krupp': {
    actorName: 'Gustav Krupp',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 102-12331 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-12331,_Gustav_Krupp_von_Bohlen_und_Halbach.jpg',
  },
  'Albert Vögler': {
    actorName: 'Albert Vögler',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Historisches Porträt Albert Vögler',
    url: 'https://commons.wikimedia.org/wiki/File:VoglerAlbert_Blitz.jpg',
  },
  'Hjalmar Schacht': {
    actorName: 'Hjalmar Schacht',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 102-12733 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-12733,_Hjalmar_Schacht.jpg',
  },
  'Kurt von Schröder': {
    actorName: 'Kurt von Schröder',
    visualKind: 'Porträtfoto',
    credit:
      'Wikimedia Commons: Bankhaus/Haus Schröder, Köln-Lindenthal (Stadtwaldgürtel 35)',
    url: 'https://commons.wikimedia.org/wiki/File:K%C3%B6ln-Lindenthal_Stadtwaldg%C3%BCrtel_35.jpg',
  },
  'Marinus van der Lubbe': {
    actorName: 'Marinus van der Lubbe',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Historische Aufnahme Marinus van der Lubbe (1933)',
    url: 'https://commons.wikimedia.org/wiki/File:MarinusvanderLubbe1.jpg',
  },
  'Heinrich Himmler': {
    actorName: 'Heinrich Himmler',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-S72707 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-S72707,_Heinrich_Himmler.jpg',
  },
  'Otto Wels': {
    actorName: 'Otto Wels',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 102-13200 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_102-13200,_Otto_Wels.jpg',
  },
  'Eugenio Pacelli': {
    actorName: 'Eugenio Pacelli',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Porträt Eugenio Pacelli (später Papst Pius XII.)',
    url: 'https://commons.wikimedia.org/wiki/File:Pius_XII,_Papst.jpg',
  },
  'Ludwig Kaas': {
    actorName: 'Ludwig Kaas',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Porträt Prälat Ludwig Kaas (1928)',
    url: 'https://commons.wikimedia.org/wiki/File:Ludwig_Kaas_1928.jpg',
  },
  'Robert Ley': {
    actorName: 'Robert Ley',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-2008-0922-501 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-2008-0922-501,_Robert_Ley.jpg',
  },
  'Erich Kästner': {
    actorName: 'Erich Kästner',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Porträt Erich Kästner',
    url: 'https://commons.wikimedia.org/wiki/File:Erich_K%C3%A4stner_1961.jpg',
  },
  'Heinrich Mann': {
    actorName: 'Heinrich Mann',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Heinrich Mann in seinen Münchner Jahren',
    url: 'https://commons.wikimedia.org/wiki/File:Heinrich_Mann_in_seinen_M%C3%BCnchner_Jahren.png',
  },
  'Erich Maria Remarque': {
    actorName: 'Erich Maria Remarque',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-R04034 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-R04034,_Erich_Maria_Remarque_(cropped).jpg',
  },
  'Bertolt Brecht': {
    actorName: 'Bertolt Brecht',
    visualKind: 'Porträtfoto',
    credit: 'Bundesarchiv, Bild 183-W0409-300 (via Wikimedia Commons)',
    url: 'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-W0409-300,_Bertolt_Brecht.jpg',
  },
  'Papst Pius XI.': {
    actorName: 'Papst Pius XI.',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Porträt Papst Pius XI. (Nicola Perscheid)',
    url: 'https://commons.wikimedia.org/wiki/File:Pius_XI,_by_Nicola_Perscheid_(retouched).jpg',
  },
  'Erich Klausener': {
    actorName: 'Erich Klausener',
    visualKind: 'Porträtfoto',
    credit: 'Wikimedia Commons: Porträt Erich Klausener',
    url: 'https://commons.wikimedia.org/wiki/File:E.Klausener0002.jpg',
  },
  NSDAP: {
    actorName: 'NSDAP',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Historisches Parteiabzeichen (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:NSDAP-Logo.svg',
  },
  Reichsregierung: {
    actorName: 'Reichsregierung',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Reichswappen Deutsches Reich 1919–1933 (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Wappen_Deutsches_Reich_(Weimarer_Republik).svg',
  },
  SA: {
    actorName: 'SA',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Historisches Abzeichen der Sturmabteilung (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:SA-Logo.svg',
  },
  SS: {
    actorName: 'SS',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Historisches Abzeichen der Schutzstaffel (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Schutzstaffel_Abzeichen.svg',
  },
  'Preußische Polizei': {
    actorName: 'Preußische Polizei',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Staatswappen des Freistaates Preußen 1918–1933 (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Prussia_(1918%E2%80%931933).svg',
  },
  'Bayerische Polizei': {
    actorName: 'Bayerische Polizei',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Landeswappen Bayern (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Bavaria.svg',
  },
  DNVP: {
    actorName: 'DNVP',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Historisches Zeichen der DNVP (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:DNVP_logo_(basic).svg',
  },
  'KPD & SPD': {
    actorName: 'KPD & SPD',
    visualKind: 'Logo / Wappen',
    credit:
      'Wikimedia Commons: Historisches KPD-Logo (um 1920) & SPD-Parteiwappen (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Flag_of_the_Social_Democratic_Party_of_Germany.svg',
  },
  SPD: {
    actorName: 'SPD',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Parteifahne / Zeichen der SPD (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Flag_of_the_Social_Democratic_Party_of_Germany.svg',
  },
  Zentrumspartei: {
    actorName: 'Zentrumspartei',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Zeichen der Deutschen Zentrumspartei (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Logo_of_the_German_Centre_Party.svg',
  },
  'Bayerische Volkspartei': {
    actorName: 'Bayerische Volkspartei',
    visualKind: 'Vektorsymbol',
    credit: 'Eigenes historisierendes Wappen-Vektorsymbol (BVP, weiß-blauer Schild)',
  },
  Gewerkschaften: {
    actorName: 'Gewerkschaften',
    visualKind: 'Vektorsymbol',
    credit:
      'Eigenes historisierendes Organisations-Vektorsymbol (ADGB – Allgemeiner Deutscher Gewerkschaftsbund)',
  },
  NSBO: {
    actorName: 'NSBO',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Historisches Zeichen der NSBO (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:NSBO.svg',
  },
  'Deutsche Arbeitsfront (DAF)': {
    actorName: 'Deutsche Arbeitsfront (DAF)',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Historisches Zeichen der DAF (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Deutsche_Arbeitsfront.svg',
  },
  'NS-Studentenverbände': {
    actorName: 'NS-Studentenverbände',
    visualKind: 'Logo / Wappen',
    credit: 'Wikimedia Commons: Zeichen des NSDStB (SVG)',
    url: 'https://commons.wikimedia.org/wiki/File:Nationalsozialistischer_Deutscher_Studentenbund.svg',
  },
};

export const EVENT_SOURCES: Record<string, EventSourceSpec> = {
  'ernennung-hitler': {
    facts: [
      {
        topicRef: 'Ernennung Hitlers, Kabinettsverteilung (3 NSDAP-Minister) & Rolle Papens',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 1 („30. Januar 1933 – Ernennung zum Reichskanzler“)',
      },
      {
        topicRef: 'Verfassungsmäßige Berufung nach Art. 53 WRV durch Hindenburg',
        kind: 'Primärquelle',
        citation:
          'Weimarer Reichsverfassung (WRV) vom 11. August 1919, Art. 53 (RGBl. 1919, S. 1383); Kabinettsprotokoll vom 30. Januar 1933',
        url: 'https://www.verfassungen.de/de19-33/verf19-i.htm',
      },
      {
        topicRef: 'Koalitionsbildung mit DNVP, Frick (Reichsinnenminister) & Göring (Preußen)',
        kind: 'Darstellung',
        citation:
          'Deutsches Historisches Museum (LeMO): „Ernennung Hitlers zum Reichskanzler“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/ernennung-hitlers-zum-reichskanzler',
      },
    ],
    quotes: [
      {
        quoteRef: 'Papens „Einrahmungskonzept“ (Kabinettsverhältnis 3 : 8)',
        kind: 'Darstellung',
        citation:
          'Überliefert als Leitgedanke konservativer Eliten im Januar 1933; dargestellt in LeMO (DHM), Chronik 1933',
        url: 'https://www.dhm.de/lemo/jahreschronik/1933',
      },
    ],
  },
  'aufloesung-reichstag': {
    facts: [
      {
        topicRef: 'Auflösung des Reichstags & Ansetzung der Neuwahlen für den 5. März',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 1 („1. Februar 1933 – Auflösung des Reichstags“)',
      },
      {
        topicRef: 'Verordnung des Reichspräsidenten über die Auflösung des Reichstags (1. Februar 1933)',
        kind: 'Primärquelle',
        citation:
          'Reichsgesetzblatt (RGBl.) I 1933, S. 45 (gestützt auf Art. 25 WRV); Hitlers „Aufruf an das deutsche Volk“ vom 1. Februar 1933',
        url: 'https://www.verfassungen.de/de19-33/verf19-i.htm',
      },
      {
        topicRef: 'Wahlkampfauftakt unter Einsatz staatlicher Machtmittel',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): Jahreschronik 1933 (Februar 1933)',
        url: 'https://www.dhm.de/lemo/jahreschronik/1933',
      },
    ],
    quotes: [
      {
        quoteRef: 'Auflösungsbegründung („Neubildung der Reichsregierung / Appell an das Volk“)',
        kind: 'Primärquelle',
        citation: 'Verordnung vom 1. Februar 1933, RGBl. I 1933, S. 45',
      },
    ],
  },
  'verordnung-schutz-volk': {
    facts: [
      {
        topicRef: 'Erste Einschränkungen von Versammlungen & oppositionellen Zeitungen (KPD/SPD)',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 1 („4. Februar 1933 – Verordnung zum Schutz des Deutschen Volkes“)',
      },
      {
        topicRef: 'Verordnung des Reichspräsidenten zum Schutze des Deutschen Volkes (4. Februar 1933)',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 35–40 (§§ 1–9 zu Versammlungs-, Druckschriften- und Beschlagnahmerechten)',
        url: 'https://www.verfassungen.de/de33-45/volkschutz33.htm',
      },
      {
        topicRef: 'Wirkung gegen Arbeiterparteien vor der Märzwahl',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): Etablierung der NS-Herrschaft',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung',
      },
    ],
    quotes: [
      {
        quoteRef: 'Rechtsgrundlage § 1 & § 9 (Verbot politischer Versammlungen und Druckschriften)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 35 (§§ 1 und 9 der Notverordnung vom 4. Februar 1933)',
        url: 'https://www.verfassungen.de/de33-45/volkschutz33.htm',
      },
    ],
  },
  'geheimtreffen-wirtschaft': {
    facts: [
      {
        topicRef: 'Geheimtreffen mit Industriellen & 3-Mio.-RM-Wahlkampffonds (inkl. Korrektur Feb./März)',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 2 (dort fälschlich „20. März“; historisch korrekt: 20. Februar 1933)',
      },
      {
        topicRef: 'Teilnehmer (Hitler, Göring, Krupp, Vögler, Schacht, Schröder) & Spendenzusage',
        kind: 'Primärquelle',
        citation:
          'Aufzeichnung über das Treffen im Reichstagspräsidentenpalais vom 20. Februar 1933, Nürnberger Dokument 203-D (IMT, Bd. XXXV) sowie Aussage Georg von Schnitzler (EC-439)',
      },
      {
        topicRef: 'Bedeutung der Wahlfinanzierung durch die Großindustrie',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): Jahreschronik 1933 (20. Februar 1933)',
        url: 'https://www.dhm.de/lemo/jahreschronik/1933',
      },
    ],
    quotes: [
      {
        quoteRef: 'Hitlers Ankündigung vor Industriellen („letzte Wahl“ / Beseitigung der Demokratie)',
        kind: 'Primärquelle',
        citation:
          'Protokoll-Mitschrift vom 20. Februar 1933, Nürnberger Dokument 203-D (Bundesarchiv / IMT)',
      },
    ],
  },
  'sa-ss-hilfspolizei': {
    facts: [
      {
        topicRef: 'Einsetzung von SA und SS als Hilfspolizei in Preußen & Gewalt gegen Gegner',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 1 („22. Februar 1933 – SA und SS als Hilfspolizei“)',
      },
      {
        topicRef: 'Erlass Hermann Görings als kommissarischer preußischer Innenminister (~50.000 Mann)',
        kind: 'Primärquelle',
        citation:
          'Runderlass des Preußischen Ministers des Innern vom 22. Februar 1933 (Ministerialblatt für die preußische innere Verwaltung / MBliV I 1933, S. 187)',
      },
      {
        topicRef: 'Verschmelzung von SA/SS-Terror und Staatsgewalt',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): Die Sturmabteilung (SA)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ns-organisationen/sa',
      },
    ],
    quotes: [
      {
        quoteRef: '„Schießerlass“ Görings (17. Februar) & Hilfspolizei-Verfügung (22. Februar 1933)',
        kind: 'Primärquelle',
        citation: 'Preußisches Innenministerium, MBliV I 1933, S. 169 & S. 187',
      },
    ],
  },
  reichstagsbrand: {
    facts: [
      {
        topicRef: 'Brand des Reichstagsgebäudes, Festnahme van der Lubbes & Aufstands-Behauptung',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 1 („27. Februar 1933 – Reichstagsbrand“)',
      },
      {
        topicRef: 'Historische Einordnung des Brandes, Verhaftungswelle & Forschungsstand',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Der Reichstagsbrand“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/reichstagsbrand',
      },
      {
        topicRef: 'Nacht der Massenverhaftungen in Preußen (27./28. Februar 1933)',
        kind: 'Primärquelle',
        citation:
          'Amtlicher Preußischer Pressedienst vom 28. Februar 1933 & Prozessakten Reichsgericht Leipzig (Herbst 1933)',
      },
    ],
    quotes: [
      {
        quoteRef: 'NS-Propagandadarstellung eines angeblichen „kommunistischen Fanal“-Aufstands',
        kind: 'Darstellung',
        citation: 'LeMO (DHM): „Der Reichstagsbrand“ (Dokumentation amtlicher Meldungen 1933)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/reichstagsbrand',
      },
    ],
  },
  reichstagsbrandverordnung: {
    facts: [
      {
        topicRef: 'Aussetzung von 6 Grundrechten, „Schutzhaft“ & Gültigkeit bis 1945',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage & Begleithandout („28. Februar 1933 – Reichstagsbrandverordnung“)',
      },
      {
        topicRef: 'Verordnung des Reichspräsidenten zum Schutz von Volk und Staat (28. Februar 1933)',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 83 (§ 1: Aufhebung der Art. 114, 115, 117, 118, 123, 124, 153 WRV „bis auf weiteres“)',
        url: 'https://www.1000dokumente.de/Dokumente/Verordnung_des_Reichspr%C3%A4sidenten_zum_Schutz_von_Volk_und_Staat',
      },
      {
        topicRef: 'Volltext-Gesetzesedition & historische Analyse',
        kind: 'Darstellung',
        citation:
          'Deutsches Historisches Museum (LeMO) & verfassungen.de (Edition RGBl. I 1933, S. 83)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/innenpolitik/reichstagsbrandverordnung',
      },
    ],
    quotes: [
      {
        quoteRef: '§ 1 (Außerkraftsetzung persönlicher Freiheit, Meinungs-, Presse- und Versammlungsfreiheit)',
        kind: 'Primärquelle',
        citation:
          '„Verordnung zum Schutz von Volk und Staat“, § 1, RGBl. I 1933, S. 83',
        url: 'https://www.verfassungen.de/de33-45/reichstagsbrand33.htm',
      },
    ],
  },
  'reichstagswahl-1933': {
    facts: [
      {
        topicRef: 'Ergebnis 43,9 % NSDAP, Koalition mit DNVP (8 %) & Terror gegen KPD/SPD',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 2 („5. März 1933 – Reichstagswahl“)',
      },
      {
        topicRef: 'Amtliches Endergebnis der Reichstagswahl vom 5. März 1933',
        kind: 'Primärquelle',
        citation:
          'Statistik des Deutschen Reichs, Bd. 434 (Reichstagswahl am 5. März 1933: NSDAP 43,9 %, SPD 18,3 %, KPD 12,3 %, Zentrum 11,2 %, Kampffront Schwarz-Weiß-Rot/DNVP 8,0 %)',
      },
      {
        topicRef: 'Rahmenbedingungen einer halbfreien Wahl unter Ausnahmezustand',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Die Reichstagswahl 1933“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/reichstagswahl-1933',
      },
    ],
    quotes: [
      {
        quoteRef: 'Mandats- und Prozentverteilung (43,9 % NSDAP + 8,0 % Kampffront Schwarz-Weiß-Rot)',
        kind: 'Primärquelle',
        citation: 'Statistik des Deutschen Reichs, Bd. 434 (Amtliches Wahlergebnis 1933)',
      },
    ],
  },
  'tag-von-potsdam': {
    facts: [
      {
        topicRef: 'Inszenierte Einheit von Hitler, Hindenburg & preußisch-konservativen Eliten',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 2 („21. März 1933 – Tag von Potsdam“)',
      },
      {
        topicRef: 'Ablauf der Reichstagseröffnung in der Garnisonkirche Potsdam',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Der Tag von Potsdam“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/tag-von-potsdam',
      },
      {
        topicRef: 'Ansprachen Hindenburgs und Hitlers bei der Staatsfeier',
        kind: 'Primärquelle',
        citation:
          'Schulthess’ Europäischer Geschichtskalender 1933, S. 73–75 (Reden vom 21. März 1933)',
      },
    ],
    quotes: [
      {
        quoteRef: 'Hitlers Bekenntnis zur „Vermählung“ der alten Größe mit der jungen Kraft',
        kind: 'Primärquelle',
        citation: 'Rede Hitlers in der Potsdamer Garnisonkirche, 21. März 1933 (LeMO DHM)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/tag-von-potsdam',
      },
    ],
  },
  'kz-dachau': {
    facts: [
      {
        topicRef: 'Einrichtung des KZ Dachau (22. März 1933), erste Häftlinge & Modellfunktion',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 2 („22. März 1933 – Erste Häftlinge im KZ Dachau“)',
      },
      {
        topicRef: 'Presseankündigung Himmlers (20. März) & Eröffnung des Lagers Dachau (22. März 1933)',
        kind: 'Primärquelle',
        citation:
          'Münchner Neueste Nachrichten vom 21. März 1933 (Erklärung des kommissarischen Polizeipräsidenten Heinrich Himmler); Lagergeschichte der KZ-Gedenkstätte Dachau',
        url: 'https://www.kz-gedenkstaette-dachau.de/historischer-ort/kz-dachau-1933-1945/',
      },
      {
        topicRef: '„Schutzhaft“ und Entwicklung des frühen KZ-Systems',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Schutzhaft“ & „Frühe Konzentrationslager“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/schutzhaft',
      },
    ],
    quotes: [
      {
        quoteRef: 'Himmlers öffentliche Ankündigung eines „Konzentrationslagers für politische Gefangene“',
        kind: 'Primärquelle',
        citation: 'Münchner Neueste Nachrichten, 21. März 1933 (dokumentiert bei KZ-Gedenkstätte Dachau)',
        url: 'https://www.kz-gedenkstaette-dachau.de/historischer-ort/kz-dachau-1933-1945/',
      },
    ],
  },
  ermaechtigungsgesetz: {
    facts: [
      {
        topicRef: '4 Jahre Regierungsgesetzgebung, Annullierung der KPD-Mandate & 444 : 94 Abstimmung',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 2 & Begleithandout („23. März 1933 – Ermächtigungsgesetz“)',
      },
      {
        topicRef: 'Gesetz zur Behebung der Not von Volk und Reich (verkündet 24. März 1933)',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 141 (Art. 1–5); dokumentiert auf 1000dokumente.de & verfassungen.de',
        url: 'https://www.1000dokumente.de/Dokumente/Gesetz_zur_Behebung_der_Not_von_Volk_und_Reich_%28Erm%C3%A4chtigungsgesetz%29',
      },
      {
        topicRef: 'Ausschaltung des Reichstags, Rolle der Zentrumspartei & Ablauf in der Krolloper',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Das Ermächtigungsgesetz“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/ermaechtigungsgesetz',
      },
    ],
    quotes: [
      {
        quoteRef: 'Otto Wels: „Freiheit und Leben kann man uns nehmen, die Ehre nicht.“',
        kind: 'Primärquelle',
        citation: `${BASE_PROJECT_SOURCES.protocol}, S. 32–34 (Rede Otto Wels am 23. März 1933)`,
        url: 'https://www.dhm.de/lemo/biografie/otto-wels',
      },
      {
        quoteRef: 'Hitlers Antwort auf Wels & Drohung mit Gewalt / Zusagen an die Kirchen',
        kind: 'Primärquelle',
        citation: `${BASE_PROJECT_SOURCES.protocol}, S. 25–38 (Regierungserklärung und Erwiderung Hitlers am 23. März 1933)`,
        url: 'https://www.1000dokumente.de/Dokumente/Gesetz_zur_Behebung_der_Not_von_Volk_und_Reich_%28Erm%C3%A4chtigungsgesetz%29',
      },
      {
        quoteRef: 'Abstimmungsergebnis 444 Ja : 94 Nein (nach geschlossener SPD-Ablehnung)',
        kind: 'Primärquelle',
        citation: `${BASE_PROJECT_SOURCES.protocol}, S. 42 (Namentliche Schlussabstimmung vom 23. März 1933)`,
        url: 'https://www.verfassungen.de/de33-45/ermaechtigungsgesetz33.htm',
      },
    ],
  },
  'gleichschaltung-laender-1': {
    facts: [
      {
        topicRef: 'Neubildung der Landtage nach dem Reichstagswahlergebnis vom 5. März ohne KPD',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 2 („31. März 1933 – 1. Gesetz zur Gleichschaltung der Länder“)',
      },
      {
        topicRef: 'Vorläufiges Gesetz zur Gleichschaltung der Länder mit dem Reich (31. März 1933)',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 153–154 (§§ 1–12; Umbildung der Länderparlamente ohne KPD-Sitze)',
        url: 'https://www.verfassungen.de/de33-45/gleichschaltung33.htm',
      },
      {
        topicRef: 'Bedeutung für das Ende der föderalen Eigenständigkeit',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Gleichschaltung der Länder“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/gleichschaltung-der-laender',
      },
    ],
    quotes: [
      {
        quoteRef: '§ 4 (Umbildung der Landtage nach den gültigen Stimmen vom 5. März ohne KPD)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 153 (§ 4 Abs. 1–2 vom 31. März 1933)',
        url: 'https://www.verfassungen.de/de33-45/gleichschaltung33.htm',
      },
    ],
  },
  'gleichschaltung-laender-2': {
    facts: [
      {
        topicRef: 'Einsetzung von Reichsstatthaltern & Kontrolle über Landesregierungen',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 2 („7. April 1933 – 2. Gesetz zur Gleichschaltung der Länder“)',
      },
      {
        topicRef: 'Zweites Gesetz zur Gleichschaltung der Länder mit dem Reich (7. April 1933)',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 173 (§§ 1–6: Befugnisse der Reichsstatthalter zur Ernennung von Landesregierungen und Landtagsauflösung)',
        url: 'https://www.verfassungen.de/de33-45/gleichschaltung33-2.htm',
      },
      {
        topicRef: 'Zentralisierung des Reiches & Gleichschaltungsprozess 1933',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Gleichschaltung der Länder“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/gleichschaltung-der-laender',
      },
    ],
    quotes: [
      {
        quoteRef: '§ 1 Abs. 1 (Reichsstatthalter zur „Beobachtung der vom Reichskanzler aufgestellten Richtlinien“)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 173 (§ 1 vom 7. April 1933)',
        url: 'https://www.verfassungen.de/de33-45/gleichschaltung33-2.htm',
      },
    ],
  },
  berufsbeamtentum: {
    facts: [
      {
        topicRef: '„Arierparagraph“, Entlassung jüdischer/demokratischer Beamter & Frontkämpfer-Ausnahme',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 2 („7. April 1933 – Gesetz zur Wiederherstellung des Berufsbeamtentums“)',
      },
      {
        topicRef: 'Gesetz zur Wiederherstellung des Berufsbeamtentums (BBG) vom 7. April 1933',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 175–177 (§ 3 „nicht arische Abstammung“ inkl. Frontkämpferklausel, § 4 „politische Unzuverlässigkeit“)',
        url: 'https://www.verfassungen.de/de33-45/beamte33.htm',
      },
      {
        topicRef: 'Antisemitische und politische Säuberung von Justiz, Verwaltung & Hochschulen',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Ausgrenzung und Verfolgung“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ausgrenzung/antisemitismus',
      },
    ],
    quotes: [
      {
        quoteRef: '§ 3 („Arierparagraph“) & § 4 (Entlassung politisch missliebiger Beamter)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 175 (§§ 3 und 4 des BBG vom 7. April 1933)',
        url: 'https://www.verfassungen.de/de33-45/beamte33.htm',
      },
    ],
  },
  'konkordatsverhandlungen-rom': {
    facts: [
      {
        topicRef: 'Römische Geheimverhandlungen von Papen, Kaas & Kardinalstaatssekretär Pacelli (8.–18. April 1933)',
        kind: 'Primärquelle',
        citation:
          'Akten zur deutschen auswärtigen Politik (ADAP), Serie C, Bd. I/1; Berichte aus dem Vatikanischen Geheimarchiv (April 1933)',
      },
      {
        topicRef: 'Verknüpfung von Kirchenschutz-Garantien mit Politikverbot für Geistliche',
        kind: 'Darstellung',
        citation:
          'Deutsches Historisches Museum (LeMO): „Das Reichskonkordat“ & „Zentrumspartei“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/aussenpolitik/reichskonkordat-1933',
      },
      {
        topicRef: 'Verbindung zur Zentrums-Zustimmung am 23. März und zur späteren Selbstauflösung',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage & historische Kontextualisierung (Ergänzung zur Leitfrage Kirche/Vatikan)',
      },
    ],
    quotes: [
      {
        quoteRef: 'Aufzeichnungen über Papens Rom-Reise und Entwürfe zum späteren Art. 32',
        kind: 'Primärquelle',
        citation:
          '1000dokumente.de: Kommentar & Aktennachweis zum Reichskonkordat (Vorverhandlungen April 1933)',
        url: 'https://www.1000dokumente.de/Dokumente/Konkordat_zwischen_dem_Heiligen_Stuhl_und_dem_Deutschen_Reich',
      },
    ],
  },
  'tag-der-nationalen-arbeit': {
    facts: [
      {
        topicRef: '1. Mai als gesetzlicher Feiertag, Großkundgebungen & Täuschung der Arbeiterschaft',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 3 („1. Mai 1933 – Tag der nationalen Arbeit“)',
      },
      {
        topicRef: 'Gesetz über die Einführung eines Feiertags der nationalen Arbeit (10. April 1933)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 191 (erklärte den 1. Mai zum bezahlten Staatsfeiertag)',
        url: 'https://www.verfassungen.de/de33-45/feiertag33.htm',
      },
      {
        topicRef: 'Teilnahme-Aufruf des ADGB-Bundesvorstands & propagandistische Instrumentalisierung',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Zerschlagung der Gewerkschaften“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/zerschlagung-der-gewerkschaften',
      },
    ],
    quotes: [
      {
        quoteRef: 'Gesetzestext vom 10. April 1933 („Der 1. Mai ist der Feiertag der nationalen Arbeit“)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 191 (§ 1)',
        url: 'https://www.verfassungen.de/de33-45/feiertag33.htm',
      },
    ],
  },
  'zerschlagung-gewerkschaften': {
    facts: [
      {
        topicRef: 'Besetzung der Gewerkschaftshäuser durch SA & NSBO, Verhaftungen & Vermögensraub',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 3 („2. Mai 1933 – Zerschlagung der Gewerkschaften“)',
      },
      {
        topicRef: 'Ablauf der Aktion vom 2. Mai 1933 gegen den ADGB und freie Gewerkschaften',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Zerschlagung der Gewerkschaften“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/zerschlagung-der-gewerkschaften',
      },
      {
        topicRef: 'Geheimes Rundschreiben „Aktionskomitee zum Schutz der deutschen Arbeit“ (21. April 1933)',
        kind: 'Primärquelle',
        citation:
          'Anordnung Robert Leys vom 21. April 1933 zur Besetzung der Gewerkschaftshäuser (Dokumentiert in: Ursachen und Folgen, Bd. 9)',
      },
    ],
    quotes: [
      {
        quoteRef: 'Einsatzbefehl zur gleichzeitigen Besetzung aller freien Gewerkschaftshäuser um 10 Uhr',
        kind: 'Primärquelle',
        citation: 'Rundschreiben Nr. 6 des NSBO-Aktionskomitees vom 21. April 1933',
      },
    ],
  },
  'gruendung-daf': {
    facts: [
      {
        topicRef: 'Gründung der DAF unter Robert Ley, Zwangsvereinigung & Ende von Tarifautonomie/Streikrecht',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 3 („10. Mai 1933 – Gründung der Deutschen Arbeitsfront“)',
      },
      {
        topicRef: 'Aufbau der DAF als Kontroll- statt Schutzorganisation (inkl. Gesetz über Treuhänder der Arbeit, 19. Mai 1933)',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Die Deutsche Arbeitsfront (DAF)“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/ns-organisationen/daf',
      },
      {
        topicRef: 'Gründungskongress am 10. Mai 1933 & Übernahme des Gewerkschaftsvermögens',
        kind: 'Primärquelle',
        citation:
          'Erster Kongress der Deutschen Arbeitsfront am 10. Mai 1933 in Berlin; Gesetz über Treuhänder der Arbeit vom 19. Mai 1933 (RGBl. I 1933, S. 285)',
      },
    ],
    quotes: [
      {
        quoteRef: 'Abschaffung der Tarifautonomie durch staatliche Lohnfestsetzung („Treuhänder der Arbeit“)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 285 (Gesetz vom 19. Mai 1933)',
      },
    ],
  },
  buecherverbrennungen: {
    facts: [
      {
        topicRef: 'Öffentliche Verbrennung „undeutscher“ Schriften (u. a. Kästner, H. Mann, Remarque, Brecht)',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 („10. Mai 1933 – Bücherverbrennungen“)',
      },
      {
        topicRef: '„Aktion wider den undeutschen Geist“ durch Deutsche Studentenschaft & NSDStB',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Bücherverbrennung“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/buecherverbrennung',
      },
      {
        topicRef: 'Augenzeugenbericht Erich Kästners am Berliner Opernplatz',
        kind: 'Primärquelle',
        citation:
          'Erich Kästner, Erinnerung an den 10. Mai 1933 („Bei der Verbrennung meiner eigenen Bücher“); Zwölf Thesen „Wider den undeutschen Geist“ (April 1933)',
      },
    ],
    quotes: [
      {
        quoteRef: '„Feuersprüche“ bei der Verbrennung auf dem Berliner Opernplatz (u. a. gegen Remarque, Kästner, Mann)',
        kind: 'Primärquelle',
        citation: 'Protokollierter Ablauf & „Feuersprüche“ vom 10. Mai 1933, LeMO (DHM)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/buecherverbrennung',
      },
    ],
  },
  'verbot-spd': {
    facts: [
      {
        topicRef: 'Offizielles SPD-Verbot, Beschlagnahmung des Parteivermögens & Verfolgung / Sopade-Exil',
        kind: 'Vorgegebene Vorlage',
        citation: 'Unterrichtsvorlage Abschnitt 3 („22. Juni 1933 – Verbot der SPD“)',
      },
      {
        topicRef: 'Verfügung des Reichsinnenministers Frick vom 22. Juni 1933 & Vermögenseinziehung',
        kind: 'Primärquelle',
        citation:
          'Anordnung zur Auflösung und zum Betätigungsverbot der SPD vom 22. Juni 1933 (Amtlicher Preußischer Pressedienst / Reichsanzeiger) sowie RGBl. I 1933, S. 479',
      },
      {
        topicRef: 'Weg der SPD in den Untergrund und ins Prager Exil (Sopade)',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Die Sozialdemokratische Partei (SPD)“',
        url: 'https://www.dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/spd',
      },
    ],
    quotes: [
      {
        quoteRef: 'Begründung des Verbots als angeblich „volks- und staatsfeindliche“ Partei',
        kind: 'Primärquelle',
        citation: 'Verfügung Wilhelm Fricks vom 22. Juni 1933, LeMO (DHM)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/einparteienstaat',
      },
    ],
  },
  'selbstaufloesung-parteien': {
    facts: [
      {
        topicRef: 'Selbstauflösung von BVP (4. Juli) und Zentrumspartei (5. Juli 1933) unter Druck',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 3 („Juni–Juli 1933 – Selbstauflösung anderer Parteien“)',
      },
      {
        topicRef: 'Auflösungserklärungen von DNVP (27. Juni), DStP, DVP, BVP (4. Juli) & Zentrum (5. Juli)',
        kind: 'Darstellung',
        citation:
          'Deutsches Historisches Museum (LeMO): „Einparteienstaat“ & „Zentrumspartei“',
        url: 'https://www.dhm.de/lemo/kapitel/weimarer-republik/verfassung/zentrum',
      },
      {
        topicRef: 'Zusammenhang zwischen Zentrumsauflösung und Konkordatsverhandlungen in Rom',
        kind: 'Primärquelle',
        citation:
          'Auflösungserklärung der Deutschen Zentrumspartei vom 5. Juli 1933 (Schulthess’ Europäischer Geschichtskalender 1933, S. 161)',
      },
    ],
    quotes: [
      {
        quoteRef: 'Auflösungsbeschluss der Zentrumspartei vom 5. Juli 1933',
        kind: 'Primärquelle',
        citation:
          'Schulthess’ Europäischer Geschichtskalender 1933, S. 161; eingeordnet auf LeMO (DHM)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/einparteienstaat',
      },
    ],
  },
  'einparteienstaat-gesetz': {
    facts: [
      {
        topicRef: 'NSDAP gesetzlich einzige Partei; Zuchthaus-/Gefängnisstrafen bei Neubildung',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtsvorlage Abschnitt 3 („14. Juli 1933 – Gesetz gegen die Neubildung von Parteien“)',
      },
      {
        topicRef: 'Gesetz gegen die Neubildung von Parteien (14. Juli 1933)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 479 (§ 1 NSDAP als einzige politische Partei; § 2 Strafandrohung)',
        url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
      },
      {
        topicRef: 'Juristische Besiegelung des Einparteienstaates',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Der Einparteienstaat“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/einparteienstaat',
      },
    ],
    quotes: [
      {
        quoteRef: '§ 1 („In Deutschland besteht als einzige politische Partei die NSDAP“) & § 2 (Zuchthausstrafe)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 479 (§§ 1 und 2 vom 14. Juli 1933)',
        url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
      },
    ],
  },
  reichskonkordat: {
    facts: [
      {
        topicRef: 'Unterzeichnung in Rom (20. Juli 1933), Art. 32 Politikverbot & internationale Aufwertung',
        kind: 'Primärquelle',
        citation:
          'Konkordat zwischen dem Heiligen Stuhl und dem Deutschen Reich vom 20. Juli 1933 (RGBl. II 1933, S. 679–690; Art. 31 & Art. 32)',
        url: 'https://www.1000dokumente.de/Dokumente/Konkordat_zwischen_dem_Heiligen_Stuhl_und_dem_Deutschen_Reich',
      },
      {
        topicRef: 'Diplomatische Bewertung, Vertragspartner Pacelli / Papen & Entpolitisierung des Klerus',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Das Reichskonkordat 1933“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/aussenpolitik/reichskonkordat-1933',
      },
      {
        topicRef: 'Einordnung in die Phase „Ausbau des Führerstaates“ & Leitfrage',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Unterrichtskontextualisierung (Ergänzungsmodul: Kirchenpolitik & Außenlegitimation 1933)',
      },
    ],
    quotes: [
      {
        quoteRef: 'Artikel 32 des Reichskonkordats (Verbot parteipolitischer Betätigung für Geistliche)',
        kind: 'Primärquelle',
        citation: 'RGBl. II 1933, S. 689 (Art. 32 Reichskonkordat, Volltext auf verfassungen.de)',
        url: 'https://www.verfassungen.de/de33-45/reichskonkordat33.htm',
      },
    ],
  },
  'konkordatsbruch-1934': {
    facts: [
      {
        topicRef: 'Aushöhlung katholischer Jugendverbände, Pressezensur & Druck auf Bekenntnisschulen ab Herbst 1933',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Kirchen im NS-Regime“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/innenpolitik/kirchen-im-ns-regime',
      },
      {
        topicRef: 'Ermordung Erich Klauseners & Adalbert Probsts am 30. Juni 1934 („Röhm-Putsch“)',
        kind: 'Darstellung',
        citation: 'Deutsches Historisches Museum (LeMO): „Der Röhm-Putsch“ & Jahreschronik 1934',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/roehm-putsch',
      },
      {
        topicRef: 'Vatikanische Protestnoten & spätere Enzyklika „Mit brennender Sorge“ (14. März 1937)',
        kind: 'Primärquelle',
        citation:
          'Diplomatischer Schriftwechsel Pacellis 1933–1936 (Akten zur deutschen auswärtigen Politik / Vatikanische Noten) sowie Päpstliche Enzyklika „Mit brennender Sorge“ (1937)',
      },
    ],
    quotes: [
      {
        quoteRef: 'Vatikanischer Protest gegen Vertragsbrüche („Mit brennender Sorge“ über systematische Konkordatsverletzungen)',
        kind: 'Primärquelle',
        citation: 'Päpstliche Enzyklika „Mit brennender Sorge“ vom 14. März 1937 (Acta Apostolicae Sedis 29)',
      },
    ],
  },
};

export const GLOSSARY_SOURCES: Record<string, GlossarySourceSpec> = {
  'term-notverordnung': {
    glossaryId: 'term-notverordnung',
    kind: 'Primärquelle',
    citation: 'Weimarer Reichsverfassung (1919), Art. 48 Abs. 2; RGBl. I 1933, S. 35',
    url: 'https://www.verfassungen.de/de19-33/verf19-i.htm',
  },
  'term-art48': {
    glossaryId: 'term-art48',
    kind: 'Primärquelle',
    citation: 'Art. 48 Weimarer Reichsverfassung (1919) & Reichstagsbrandverordnung (RGBl. I 1933, S. 83)',
    url: 'https://www.1000dokumente.de/Dokumente/Verordnung_des_Reichspr%C3%A4sidenten_zum_Schutz_von_Volk_und_Staat',
  },
  'term-schutzhaft': {
    glossaryId: 'term-schutzhaft',
    kind: 'Darstellung',
    citation: 'Deutsches Historisches Museum (LeMO): „Schutzhaft“ & KZ-Gedenkstätte Dachau',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/schutzhaft',
  },
  'term-scheinlegalitaet': {
    glossaryId: 'term-scheinlegalitaet',
    kind: 'Darstellung',
    citation:
      'Unterrichtsvorlage & Deutsches Historisches Museum (LeMO): „Etablierung der NS-Herrschaft“',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung',
  },
  'term-gleichschaltung': {
    glossaryId: 'term-gleichschaltung',
    kind: 'Darstellung',
    citation: 'Deutsches Historisches Museum (LeMO): „Gleichschaltung“ (1933)',
    url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/gleichschaltung',
  },
  'term-arierparagraph': {
    glossaryId: 'term-arierparagraph',
    kind: 'Primärquelle',
    citation: '§ 3 Gesetz zur Wiederherstellung des Berufsbeamtentums vom 7. April 1933 (RGBl. I 1933, S. 175)',
    url: 'https://www.verfassungen.de/de33-45/beamte33.htm',
  },
  'term-einparteienstaat': {
    glossaryId: 'term-einparteienstaat',
    kind: 'Primärquelle',
    citation: 'Gesetz gegen die Neubildung von Parteien vom 14. Juli 1933 (RGBl. I 1933, S. 479)',
    url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
  },
  'term-reichskonkordat': {
    glossaryId: 'term-reichskonkordat',
    kind: 'Primärquelle',
    citation: 'Konkordat zwischen dem Heiligen Stuhl und dem Deutschen Reich (20. Juli 1933, RGBl. II, S. 679)',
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
        topicRef: '30. Januar 1933: Koalitionsregierung, Verfassung & föderale Ausgangslage',
        kind: 'Primärquelle',
        citation:
          'Weimarer Reichsverfassung (1919); Unterrichtsvorlage Abschnitt 1 (3 NSDAP-Minister im Kabinett)',
        url: 'https://www.verfassungen.de/de19-33/verf19-i.htm',
      },
      {
        topicRef: '23. März 1933: Reichstagsbrandverordnung, KZ Dachau & Ermächtigungsgesetz',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 83 & S. 141; KZ-Gedenkstätte Dachau (Eröffnung 22. März 1933)',
        url: 'https://www.1000dokumente.de/Dokumente/Gesetz_zur_Behebung_der_Not_von_Volk_und_Reich_%28Erm%C3%A4chtigungsgesetz%29',
      },
      {
        topicRef: '20. Juli 1933: Gleichschaltung der Länder, Parteienverbot & Reichskonkordat',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 173 & S. 479; RGBl. II 1933, S. 679 (Reichskonkordat)',
        url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
      },
    ],
    quotes: [
      {
        quoteRef: 'Jede der sechs Domänenkarten verweist auf das konkrete Belegdatum im Zeitstrahl',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Synthese der Stationen 01, 07, 09, 10, 11, 13, 22 und 23 der Pinnwand-Chronologie',
      },
    ],
    mediaNote:
      'Alle Statusbewertungen stützen sich unmittelbar auf die verlinkten Einzelstationen (30. Jan, 28. Feb, 21.–23. Mär, 07. Apr, 14. Jul, 20. Jul 1933).',
  },
  'conclusion-pillars': {
    id: 'conclusion-pillars',
    kicker: 'Abschluss 2 · Strukturmodell',
    title: 'Die 3 Säulen der Macht',
    facts: [
      {
        topicRef: 'Säule 01 „Staat & Recht“ (Scheinlegalität, Notverordnungen, Einparteienstaat)',
        kind: 'Primärquelle',
        citation:
          'RGBl. I 1933, S. 83 (28. Feb), S. 141 (24. Mär), S. 479 (14. Jul)',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung',
      },
      {
        topicRef: 'Säule 02 „Terror & Gewalt“ (SA/SS-Hilfspolizei, Schutzhaft, KZ Dachau, SPD-Verbot)',
        kind: 'Darstellung',
        citation:
          'Deutsches Historisches Museum (LeMO): „Schutzhaft“ & KZ-Gedenkstätte Dachau',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung/schutzhaft',
      },
      {
        topicRef: 'Säule 03 „Gesellschaft & Propaganda“ (Tag von Potsdam, 1. Mai, Bücherverbrennung)',
        kind: 'Darstellung',
        citation:
          'Unterrichtsvorlage Abschnitte 2–3 sowie LeMO (DHM): „Etablierung der NS-Herrschaft“',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/tag-von-potsdam',
      },
    ],
    quotes: [
      {
        quoteRef: 'Analytische Dreiteilung (Recht · Terror · Propaganda) gemäß Unterrichtsaufbau',
        kind: 'Vorgegebene Vorlage',
        citation:
          'Strukturmodell nach Leitfrage und Themenfeldern der Unterrichtsvorlage (1933)',
      },
    ],
    mediaNote:
      'Jede Säule bündelt drei zentrale Schlüsselmomente direkt mit Sprungmarken in den Zeitstrahl.',
  },
  'conclusion-check': {
    id: 'conclusion-check',
    kicker: 'Abschluss 3 · Selbstkontrolle',
    title: 'Kurzer Ankreuz-Check',
    facts: [
      {
        topicRef: 'Frage 1 (Ermächtigungsgesetz vs. Reichstagsbrandverordnung)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 83 & S. 141; Stationen 07 und 11',
        url: 'https://www.1000dokumente.de/Dokumente/Gesetz_zur_Behebung_der_Not_von_Volk_und_Reich_%28Erm%C3%A4chtigungsgesetz%29',
      },
      {
        topicRef: 'Frage 2 (Reichstagswahl 5. März: 43,9 % NSDAP + DNVP)',
        kind: 'Primärquelle',
        citation: 'Statistik des Deutschen Reichs Bd. 434; Station 08',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/reichstagswahl-1933',
      },
      {
        topicRef: 'Frage 3 & 4 (Zusammenspiel der 3 Säulen & Täuschung am 1./2. Mai 1933)',
        kind: 'Darstellung',
        citation:
          'Unterrichtsvorlage Abschnitte 2–3; LeMO (DHM): Tag von Potsdam & Zerschlagung der Gewerkschaften',
        url: 'https://www.dhm.de/lemo/kapitel/ns-regime/etablierung-der-ns-herrschaft/zerschlagung-der-gewerkschaften',
      },
      {
        topicRef: 'Frage 5 (SPD-Verbot, Selbstauflösungen & Gesetz vom 14. Juli 1933)',
        kind: 'Primärquelle',
        citation: 'RGBl. I 1933, S. 479; Stationen 20–22',
        url: 'https://www.verfassungen.de/de33-45/parteien33.htm',
      },
    ],
    quotes: [
      {
        quoteRef: 'Alle 5 Auswertungen verlinken nach Prüfung direkt zur jeweiligen Beleg-Station',
        kind: 'Vorgegebene Vorlage',
        citation: 'Prüffragen abgeleitet aus den Stationen 08, 09, 11, 17 und 22',
      },
    ],
    mediaNote:
      'Jede Aufgabe enthält im Feedback eine direkte Nachschlage-Verknüpfung in den Zeitstrahl.',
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
  const spec = EVENT_SOURCES[event.id] ?? { facts: [], quotes: [] };
  const photos = getPhotosForEventIndex(eventIndex);

  const media: ResolvedMediaSource[] = [];

  for (const photo of photos) {
    media.push({
      id: `photo-${photo.id}`,
      category: 'Flankenfoto',
      title: photo.caption,
      subtitle: photo.dateLabel,
      credit: photo.sourceCredit ?? 'Historisches Archivfoto',
      thumbnailSrc: photo.src,
      url: toWikimediaFilePageUrl(photo.src),
    });
  }

  for (const actor of event.actors) {
    const actorSrc = ACTOR_IMAGE_SOURCES[actor.name];
    media.push({
      id: `actor-${actor.name}`,
      category: 'Akteursbild',
      title: actor.name,
      subtitle: actorSrc?.visualKind ?? 'Akteur',
      credit: actorSrc?.credit ?? 'Historischer Bild- bzw. Symbolnachweis',
      actorName: actor.name,
      url: actorSrc?.url,
    });
  }

  return {
    scopeType: 'event',
    scopeId: event.id,
    kicker: `Station ${event.indexNumber} · ${event.dateLabel}`,
    title: event.title,
    officialTitle: event.officialTitle,
    facts: spec.facts,
    quotes: spec.quotes,
    media,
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
    quotes: spec.quotes,
    media: [],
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
  const all: DirectoryPhotoEntry[] = [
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
  return all;
}

export function getAllGlossaryWithSources() {
  return BOARD_GLOSSARY_NOTES.map((slot) => ({
    slot,
    source: GLOSSARY_SOURCES[slot.note.id],
  }));
}
