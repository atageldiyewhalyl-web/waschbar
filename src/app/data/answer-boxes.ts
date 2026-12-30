// "Kurz beantwortet" boxes shown at the top of Ratgeber articles (Dec 2026 CTR work).
// Each box answers the main search question in a few lines, taken from the article itself,
// and ends with a short pointer to the Waschbar locations. Inline **bold** and [links](/x) work.

export type AnswerBox = {
  question: string;
  answer: string;
  points?: string[];
  cta?: { title: string; copy: string };
};

export const answerBoxes: Record<string, AnswerBox> = {
  "matratzenschoner-topper-waschen": {
    question: "Bei wie viel Grad wäscht man einen Matratzenschoner?",
    answer:
      "Das hängt vom Material ab: **Baumwolle, Frottee und Baumwoll-Molton** meist bei **60 Grad**, Schoner mit **wasserdichter Membran** und Kunstfaser meist bei **40 Grad**. Das Pflegeetikett hat immer Vorrang. Kein Weichspüler.",
    points: [
      "**Wie oft?** Etwa alle 4 bis 8 Wochen, häufiger bei Allergie, kleinen Kindern oder Haustieren im Bett.",
      "**Trockner?** Nur wenn das Etikett es erlaubt, dann bei niedriger Temperatur. Erst wieder aufziehen, wenn er komplett trocken ist.",
      "**Topper?** Meist nur den abnehmbaren Bezug waschen. Der Schaumkern wird nur gelüftet.",
    ],
    cta: {
      title: "Großer Matratzenschoner oder dicker Topperbezug?",
      copy: "Die 15-kg-Maschinen bei Waschbar geben großen Teilen Platz, Trockner stehen direkt daneben. Täglich 6–24 Uhr, ohne Termin.",
    },
  },
  "bettdecke-kissen-waschen-grosse-waschmaschine": {
    question: "Welches Programm für die Bettdecke?",
    answer:
      "Wasche Bettdecken im **Schonprogramm** (je nach Maschine „Fein“, „Schonend“ oder „Pflegeleicht“) bei der Temperatur auf dem Pflegeetikett, meist **40 Grad**, bei Allergien **60 Grad**. Schleudere mit höchstens **400 bis 600 Touren**, sonst verklumpt die Füllung.",
    points: [
      "**Welche Maschine?** Mindestens 7 bis 8 kg. Große Winter- und Doppelbettdecken füllen so eine Trommel aber randvoll und werden nicht richtig durchgespült.",
      "**Wie oft?** Alle 6 bis 12 Monate, bei Allergien, Haustieren im Bett oder nach Krankheit 2 bis 4 Mal im Jahr.",
      "**Trocknen:** Im Trockner meist 20 bis 30 Minuten, damit keine Feuchtigkeit in der Füllung bleibt.",
    ],
    cta: {
      title: "Zu groß für deine Maschine?",
      copy: "Die 15-kg-Maschinen bei Waschbar sind für Bettdecken gemacht: ab 9,00 € pro Waschgang, Trockner direkt daneben. Täglich 6–24 Uhr, ohne Termin.",
    },
  },
  "kuscheldecke-plaid-waschen": {
    question: "Welches Programm und wie viel Grad für die Kuscheldecke?",
    answer:
      "Das hängt vom Material ab: **Fleece und Mikroplüsch** bei **30–40 Grad** ohne Weichspüler, **Baumwolle** bei **40–60 Grad**, **Wolle** nur im **Wollprogramm bei 30 Grad**. Ohne Etikett bist du mit 30 Grad im Schonprogramm auf der sicheren Seite.",
    points: [
      "**Trockner?** Fleece nur bei niedriger Temperatur und sofort herausnehmen. Wolldecken und Kunstfell gehören nicht in den Trockner.",
      "**Trommel:** nur etwa zur Hälfte füllen und niedrig bis mittel schleudern.",
      "**Wie oft?** Sofadecke alle 4 bis 8 Wochen, Decke mit Haustier alle 1 bis 2 Wochen.",
    ],
    cta: {
      title: "Mehrere Decken auf einmal?",
      copy: "Bei Waschbar passt eine einzelne Decke in die 7-kg-Maschine (ab 4,50 €), mehrere Decken oder ein großes Plaid in die 15-kg-Maschine (ab 9,00 €).",
    },
  },
  "wie-viel-waesche-passt-in-7-kg-15-kg-trommel": {
    question: "Wie viel Wäsche passt in eine 7-kg-Waschmaschine?",
    answer:
      "Die 7 kg gelten für **trockene Baumwollwäsche** im Normalprogramm. Das sind etwa **8 bis 10 Jeans**, **10 bis 12 Duschtücher** oder **4 bis 5 Bettwäsche-Sets**. In eine 15-kg-Trommel passt gut doppelt so viel.",
    points: [
      "**Synthetik, Pflegeleicht, Wolle:** nur etwa die Hälfte der Kilo-Angabe einfüllen.",
      "**Handbreit-Regel:** Oben in der Trommel immer eine Handbreit Platz lassen, damit sich die Wäsche bewegen kann.",
      "**Bettdecken, Kissen, Jacken** zählen nach Volumen, nicht nach Gewicht. Dafür lieber die große Trommel.",
    ],
    cta: {
      title: "Mehr als 7 kg?",
      copy: "Bei Waschbar gibt es 7-kg-Maschinen (ab 4,50 €) und 15-kg-Maschinen (ab 9,00 €) für WG-Wäsche, Bettdecken und große Ladungen.",
    },
  },
  "hundedecke-tierdecke-waschen": {
    question: "Wie wäscht man eine Hundedecke richtig?",
    answer:
      "Wasche die Hundedecke **alle 1 bis 2 Wochen**, meist bei **30 bis 40 Grad**, robuste Baumwolldecken und Bezüge auch bei **60 Grad**. Entferne vorher die losen Haare, nimm **keinen Weichspüler** und gönn der Decke bei empfindlicher Hundehaut einen extra Spülgang.",
    points: [
      "**Waschmittel:** Vollwaschmittel (Pulver) für helle Baumwolldecken bei 40–60 °C, Colorwaschmittel für bunte Decken und Fleece.",
      "**Haare vorher raus,** sonst verfilzen sie in der Trommel und setzen sich im Flusensieb fest.",
      "**Getrennt waschen:** nicht zusammen mit Bettwäsche oder Kleidung.",
    ],
    cta: {
      title: "Hundehaare nicht in der eigenen Maschine?",
      copy: "Bei Waschbar gibt es eine eigene Pet Station nur für Tierdecken, Körbchen-Bezüge und Kissen. Täglich 6–24 Uhr, ohne Termin.",
    },
  },
  "waschtemperatur-30-40-60-grad-guide": {
    question: "Bei wie viel Grad soll ich waschen?",
    answer:
      "So kühl wie möglich, so heiß wie nötig: **30 Grad** für normal verschmutzte Alltags- und Buntwäsche, **40 Grad** für stärker Getragenes und Weißwäsche, **60 Grad** für Handtücher, Spüllappen und alles mit vielen Keimen. Die Höchsttemperatur steht immer auf dem Pflegeetikett.",
    points: [
      "**30 Grad:** T-Shirts, Blusen, Jeans, leichte Sportsachen.",
      "**40 Grad:** Hemden, Trainingsanzüge, weiße Bettwäsche, normal verschmutzte Handtücher.",
      "**60 Grad:** Küchenhandtücher, Spüllappen, Waschlappen, stark verschmutzte Handtücher.",
    ],
    cta: {
      title: "Weiß, bunt und 60 Grad gleichzeitig?",
      copy: "Im Waschsalon laufen mehrere Maschinen nebeneinander, jede mit ihrem eigenen Programm. Bei Waschbar ab 4,50 € pro Waschgang.",
    },
  },
  "sonntags-waesche-waschen-ruhezeiten": {
    question: "Darf man sonntags Wäsche waschen?",
    answer:
      "Ja. Ein gesetzliches Verbot gibt es nicht. Es zählen **Hausordnung** und **Mietvertrag**. Meist gilt Nachtruhe von **22 bis 6 Uhr**, teils bis 7 Uhr, manchmal auch eine Mittagsruhe. In der **gemeinsamen Waschküche** kann der Vermieter das Waschen am Sonntag stärker einschränken.",
    points: [
      "**Eigene Maschine in der Wohnung:** Ein pauschales Sonntagsverbot ist meist nicht durchsetzbar. Rücksicht auf Hausordnung und Nachbarn gilt trotzdem.",
      "**Nachts:** Zwischen 22 und 6 Uhr ist die Nachtruhe üblicherweise einzuhalten, vor allem beim Schleudern.",
    ],
    cta: {
      title: "Lieber ohne Ärger mit den Nachbarn?",
      copy: "Waschbar in Heidelberg und Ludwigshafen ist auch sonntags und an Feiertagen von 6 bis 24 Uhr geöffnet.",
    },
  },
};
