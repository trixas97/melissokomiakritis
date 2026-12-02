// Starting content for the Queens page and its two breed products, from the
// client's layout. Called by seedContent; like it, only fills what is still
// empty, so it never overwrites the owner's edits.
import type { Payload } from "payload";

const VIDEO_URL = "https://www.youtube.com/watch?v=4xrMltwE6YI";

const QUEENS_PAGE = {
  el: {
    hero: {
      title: "Επιλεγμένες Βασίλισσες Μελισσών Υψηλής Απόδοσης",
      description:
        "Από το 1989 παράγουμε και διαθέτουμε εγγυημένες γονιμοποιημένες βασίλισσες των φυλών Καυκάσιας και Κεκρόπιας, για επαγγελματίες και ερασιτέχνες μελισσοκόμους σε όλη την Ελλάδα και την Ευρώπη.",
      interestLabel: "Εκδήλωση Ενδιαφέροντος",
      typesLabel: "Δείτε τις Φυλές",
    },
    story: {
      eyebrow: "Ιστορία & Τεχνογνωσία",
      title: "Πολυετής Εξειδίκευση στη Βασιλοτροφία Υψηλών Προδιαγραφών",
      description: [
        "Μετά από πάνω από 31 συναπτά έτη ενασχόλησης με την παραγωγή βασιλισσών, με εξειδίκευση στις φυλές της Καυκάσιας και της Κεκρόπιας βασίλισσας, η Μελισσοκομία Κρήτης θεωρείται μία από τις μεγαλύτερες και πλέον αξιόπιστες μονάδες παραγωγής βασιλισσών στην Ευρώπη.",
        "Η ιστορία ξεκινά το 1989, όταν ο Λευτέρης Μαραγκουδάκης ήρθε για πρώτη φορά σε επαφή με την Καυκάσια βασίλισσα. Οι απαράμιλλες ιδιότητες, η ηρεμία και οι εξαιρετικές αποδόσεις της κέντρισαν αμέσως το ενδιαφέρον του, οδηγώντας τον σε συστηματική έρευνα και γενετική επιλογή.",
        "Παράλληλα με την Καυκάσια φυλή, αξιοποιεί συστηματικά και την αυτόχθονη φυλή της Κεκρόπιας — τη φυσική επιλογή των περισσότερων μελισσοκόμων σε όλη την Ελλάδα.",
      ].join("\n\n"),
    },
    quote: {
      text: "Μέσα από μεγάλη εμπειρία χρόνων και πειραματισμούς, η Μελισσοκομία Κρήτης διατηρεί τα τελευταία 20 χρόνια κορυφαίο γενετικό υλικό εμβολιασμού Καυκάσιας βασίλισσας, καταφέρνοντας παράλληλα να παράγει χιλιάδες βασίλισσες ετησίως.",
      author: "Φραγκίσκος Μαραγκουδάκης",
      role: "Μελισσοκομία Κρήτης · Υπεύθυνος Παραγωγής & Γενετικής Επιλογής",
    },
    video: {
      title: "Δείτε τη Διαδικασία Παραγωγής",
      description:
        "Παρακολουθήστε τα πλαίσια εκτροφής βασιλισσών και τον αυστηρό έλεγχο γονιμοποίησης στα μελισσοκομεία μας.",
      youtubeUrl: VIDEO_URL,
    },
    types: {
      eyebrow: "Γενετικά Επιλεγμένες Φυλές",
      title: "Οι Φυλές που Παράγουμε",
      description:
        "Επιλέξτε τη φυλή που ταιριάζει στις κλιματικές συνθήκες της περιοχής σας και στον τρόπο διαχείρισης του μελισσοκομείου σας.",
      note: "Όλες οι βασίλισσες παραδίδονται σε ειδικούς κλωβούς αποστολής με συνοδούς μέλισσες και τροφή ζαχαροζύμης.",
    },
    interest: {
      eyebrow: "Έγκαιρη Κράτηση Σεζόν",
      title: "Ενδιαφέρεστε για παραγγελία βασιλισσών;",
      description:
        "Λόγω υψηλής ζήτησης κατά την εαρινή περίοδο, τηρείται αυστηρή σειρά προτεραιότητας. Επικοινωνήστε σήμερα για να εξασφαλίσετε τις βασίλισσες για τα μελίσσια σας.",
      formTitle: "Γρήγορη Εκδήλωση Ενδιαφέροντος",
      formDescription: "Συμπληρώστε τα στοιχεία σας και θα σας καλέσουμε άμεσα για επιβεβαίωση.",
    },
  },
  en: {
    hero: {
      title: "Selected High-Performance Queen Bees",
      description:
        "Since 1989 we have raised guaranteed mated Caucasian and Cecropia queens for professional and hobby beekeepers across Greece and Europe.",
      interestLabel: "Register Interest",
      typesLabel: "See the Breeds",
    },
    story: {
      eyebrow: "History & Know-how",
      title: "Decades of Expertise in High-Standard Queen Rearing",
      description: [
        "After more than 31 years of queen production, specialising in Caucasian and Cecropia queens, Μελισσοκομία Κρήτης is regarded as one of the largest and most reliable queen-rearing operations in Europe.",
        "The story begins in 1989, when Lefteris Marangoudakis first worked with the Caucasian queen. Her unmatched qualities, calm temperament and outstanding yields caught his interest at once and led to years of systematic research and genetic selection.",
        "Alongside the Caucasian line he has always worked with the native Cecropia bee — the natural choice of most beekeepers across Greece.",
      ].join("\n\n"),
    },
    quote: {
      text: "Through long experience and experimentation, Μελισσοκομία Κρήτης has kept top-quality Caucasian grafting stock for the last 20 years, while producing thousands of queens every year.",
      author: "Frangiskos Marangoudakis",
      role: "Μελισσοκομία Κρήτης · Head of Production & Genetic Selection",
    },
    video: {
      title: "See the Production Process",
      description: "Watch our queen-rearing frames and the careful mating checks in our apiaries.",
      youtubeUrl: VIDEO_URL,
    },
    types: {
      eyebrow: "Genetically Selected Breeds",
      title: "The Breeds We Raise",
      description: "Choose the breed that best suits the climate of your area and the way you run your apiary.",
      note: "Every queen is shipped in a special mailing cage with attendant bees and candy food.",
    },
    interest: {
      eyebrow: "Early Booking for the Season",
      title: "Interested in ordering queens?",
      description:
        "Demand is high in spring, so orders are handled strictly in turn. Get in touch today to secure queens for your colonies.",
      formTitle: "Quick Interest Form",
      formDescription: "Fill in your details and we'll call you back shortly to confirm.",
    },
  },
} as const;

type Feature = { title: string; text: string };
type BreedCopy = { description: string; availabilityLabel: string; features: Feature[] };

const BREEDS: { slug: string; scientificName: string; el: BreedCopy; en: BreedCopy }[] = [
  {
    slug: "cecropia-queen",
    scientificName: "Apis mellifera cecropia",
    el: {
      description:
        "Η αυτόχθονη φυλή της νότιας και κεντρικής Ελλάδας. Έχει εξελιχθεί μέσα σε χιλιετίες για να αντέχει στα θερμά ελληνικά καλοκαίρια και να εκμεταλλεύεται τάχιστα τις ανοιξιάτικες ανθοφορίες.",
      availabilityLabel: "Διαθέσιμη",
      features: [
        { title: "Εκρηκτική ανοιξιάτικη ανάπτυξη", text: "με ταχύτατο γόνο από νωρίς τον Φεβρουάριο." },
        { title: "Απόλυτη προσαρμογή", text: "στο ξηροθερμικό κλίμα και τη μεσογειακή χλωρίδα." },
        { title: "Υψηλή ανθεκτικότητα", text: "και φυσική προστασία απέναντι σε ενδημικές ασθένειες." },
        { title: "Ιδανική για νομαδική μελισσοκομία", text: "και συνεχείς μετακινήσεις σε πεύκο και θυμάρι." },
      ],
    },
    en: {
      description:
        "The native bee of southern and central Greece. Over thousands of years it has adapted to hot Greek summers and to making the most of the spring bloom.",
      availabilityLabel: "Available",
      features: [
        { title: "Explosive spring build-up", text: "with fast brood rearing from early February." },
        { title: "Fully adapted", text: "to the hot, dry climate and Mediterranean flora." },
        { title: "Highly resilient", text: "with natural protection against local diseases." },
        { title: "Ideal for migratory beekeeping", text: "and frequent moves to pine and thyme." },
      ],
    },
  },
  {
    slug: "caucasica-queen",
    scientificName: "Apis mellifera caucasica",
    el: {
      description:
        "Διεθνώς αναγνωρισμένη για την αξιοσημείωτη πραότητα και την εργατικότητά της. Αποτελεί την ειδικότητα του Λευτέρη Μαραγκουδάκη, με συνεχή γενετική επιλογή από το 1989.",
      availabilityLabel: "Περιορισμένη διαθεσιμότητα",
      features: [
        { title: "Μοναδική πραότητα:", text: "εξαιρετικά ήρεμη μέλισσα, εύκολη στον χειρισμό." },
        { title: "Μακρύτερη προβοσκίδα (7,2 mm):", text: "συλλέγει νέκταρ από άνθη με βαθύ κάλυκα, π.χ. τριφύλλια." },
        { title: "Κορυφαία συλλογή πρόπολης:", text: "άριστη απολύμανση της κυψέλης και ισχυρό σμήνος." },
        { title: "Εξαιρετικό ξεχειμώνιασμα", text: "με οικονομία αποθεμάτων και άριστη αντοχή στο κρύο." },
      ],
    },
    en: {
      description:
        "Known worldwide for her remarkable gentleness and hard work. She is Lefteris Marangoudakis's speciality, with continuous genetic selection since 1989.",
      availabilityLabel: "Limited availability",
      features: [
        { title: "Exceptionally gentle:", text: "a very calm bee that is easy to handle." },
        { title: "Longer tongue (7.2 mm):", text: "reaches nectar in deep flowers such as clover." },
        { title: "Top propolis collector:", text: "keeps the hive clean and the colony strong." },
        { title: "Excellent wintering", text: "with thrifty use of stores and great cold tolerance." },
      ],
    },
  },
];

async function seedQueensPage(payload: Payload) {
  const page = await payload.findGlobal({ slug: "queens-page", locale: "el" });
  if (page.hero?.title) return;

  for (const locale of ["el", "en"] as const) {
    await payload.updateGlobal({ slug: "queens-page", locale, data: QUEENS_PAGE[locale] });
  }
  payload.logger.info("Seeded Queens page copy");
}

// Adds the Latin name, card text and features to the breed products, once
async function seedBreeds(payload: Payload) {
  for (const breed of BREEDS) {
    const { docs } = await payload.find({
      collection: "products",
      where: { slug: { equals: breed.slug } },
      locale: "el",
      limit: 1,
    });
    const product = docs[0];
    if (!product || product.scientificName) continue;

    const updated = await payload.update({
      collection: "products",
      id: product.id,
      locale: "el",
      data: { scientificName: breed.scientificName, ...breed.el },
    });
    // Localized fields inside an array row are matched by the row's id
    const features = (updated.features ?? []).map((row, index) => ({ ...breed.en.features[index], id: row.id }));
    await payload.update({
      collection: "products",
      id: product.id,
      locale: "en",
      data: { ...breed.en, features },
    });
    payload.logger.info(`Seeded ${breed.slug} card`);
  }
}

export async function seedQueens(payload: Payload) {
  await seedQueensPage(payload);
  await seedBreeds(payload);
}
