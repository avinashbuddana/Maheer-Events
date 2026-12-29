export type HeroTheme = "wedding" | "birthday" | "corporate";
export type HeroLocale = "en" | "nl" | "de";

export const themeOrder: HeroTheme[] = ["wedding", "birthday", "corporate"];

export const heroCopy = {
  en: {
    labels: ["Weddings", "Birthdays", "Corporate"],
    eyebrow: "Maheer Events · Bespoke celebrations",
    headlines: ["Your forever day, perfectly planned.", "Celebrate every year in style.", "Events that make your brand unforgettable."],
    descriptions: [
      "From the first floral sketch to the final toast, we create beautifully personal weddings in the Netherlands and Germany.",
      "We turn birthday milestones into joyful, thoughtfully styled celebrations made entirely yours.",
      "We design polished brand experiences, from intimate meetings to memorable launches and dinners.",
    ],
    plan: "Plan my event", portfolio: "View portfolio",
    trust: ["Bespoke design", "Netherlands & Germany", "Personal planning"],
    switcher: "Choose an event theme", scene: "Interactive 3D event design",
    hint: "Drag to rotate", sceneNames: ["Rose-gold wedding arch and pearls", "Birthday balloons, gifts and cake", "Glass corporate stage and geometric shapes"],
  },
  nl: {
    labels: ["Bruiloften", "Verjaardagen", "Zakelijk"],
    eyebrow: "Maheer Events · Feesten op maat",
    headlines: ["Jullie mooiste dag, perfect gepland.", "Vier elk jaar in stijl.", "Events die je merk onvergetelijk maken."],
    descriptions: [
      "Van het eerste bloemontwerp tot de laatste toast creëren we persoonlijke bruiloften in Nederland en Duitsland.",
      "We maken van bijzondere verjaardagen een vrolijk feest met een styling die helemaal bij je past.",
      "We ontwerpen stijlvolle merkbelevingen voor intieme meetings, lanceringen en diners.",
    ],
    plan: "Plan mijn event", portfolio: "Bekijk portfolio",
    trust: ["Ontwerp op maat", "Nederland & Duitsland", "Persoonlijke planning"],
    switcher: "Kies een eventthema", scene: "Interactief 3D-eventontwerp",
    hint: "Sleep om te draaien", sceneNames: ["Roségouden trouwboog en parels", "Verjaardagsballonnen, cadeaus en taart", "Glazen podium en geometrische vormen"],
  },
  de: {
    labels: ["Hochzeiten", "Geburtstage", "Business"],
    eyebrow: "Maheer Events · Feiern nach Maß",
    headlines: ["Euer schönster Tag, perfekt geplant.", "Feiert jedes Jahr mit Stil.", "Events, die eure Marke unvergesslich machen."],
    descriptions: [
      "Vom ersten Blumenentwurf bis zum letzten Toast gestalten wir persönliche Hochzeiten in den Niederlanden und Deutschland.",
      "Wir gestalten fröhliche Geburtstage mit sorgfältig abgestimmten Details ganz nach euren Wünschen.",
      "Wir gestalten elegante Markenerlebnisse für Meetings, Produktpräsentationen und besondere Dinner.",
    ],
    plan: "Event planen", portfolio: "Portfolio ansehen",
    trust: ["Individuelles Design", "Niederlande & Deutschland", "Persönliche Planung"],
    switcher: "Eventthema wählen", scene: "Interaktives 3D-Eventdesign",
    hint: "Zum Drehen ziehen", sceneNames: ["Roségoldener Hochzeitsbogen und Perlen", "Geburtstagsballons, Geschenke und Kuchen", "Gläserne Bühne und geometrische Formen"],
  },
} satisfies Record<HeroLocale, {
  labels: string[]; eyebrow: string; headlines: string[]; descriptions: string[];
  plan: string; portfolio: string; trust: string[]; switcher: string;
  scene: string; hint: string; sceneNames: string[];
}>;
