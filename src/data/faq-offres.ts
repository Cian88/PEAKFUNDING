// FAQ de PEAK EXCHANGE et du livre. Chaque réponse reprend uniquement des phrases déjà publiées
// sur la page de l'offre (PeakExchangeCorps.astro, EbookCorps.astro, peak-exchange.ts, ebook.ts) :
// aucun fait nouveau. Modifier la page et cette FAQ ensemble.
import type { Lang } from '../i18n';
import type { QR } from './textes';
import { exchangeCredit, exchangeFreedom } from './peak-exchange';
import { ebook, ebookPrice, EBOOK_AUTHOR } from './ebook';

export function faqExchange(lang: Lang): QR[] {
  if (lang === 'en') return [
    { q: 'What does PEAK EXCHANGE include and how much does it cost?', r: 'PEAK EXCHANGE costs €299 incl. VAT. It includes a consultation of up to one hour and a personalised advice note sent within 24 hours.' },
    { q: 'What is in the advice note?', r: `You receive a personalised advice note with the analysis of your profile, the points discussed and the arguments relevant to your project. ${exchangeFreedom.en}` },
    { q: 'Is the €299 deducted from brokerage fees?', r: exchangeCredit.en },
    { q: 'How do I book a consultation?', r: '€299 incl. VAT by card through Stancer. Your billing details are collected before payment. Once payment is verified, access the dedicated Proton booking calendar.' },
    { q: 'Do I need to buy another service first?', r: 'No. PEAK EXCHANGE is an independent service, available without purchasing any other product.' },
    { q: 'Does PEAK EXCHANGE guarantee a loan?', r: 'This consultation and the advice note do not guarantee a loan or specific terms. Each bank remains responsible for its lending decision. This service does not include submitting your application to lenders or negotiating on your behalf.' },
  ];
  return [
    { q: 'Que comprend PEAK EXCHANGE et combien coûte-t-il ?', r: 'PEAK EXCHANGE coûte 299 € TTC. Il comprend un échange d’une heure au plus et une note de conseil personnalisée remise sous 24 heures.' },
    { q: 'Que contient la note de conseil ?', r: `Vous recevez une note de conseil personnalisée qui reprend l’analyse de votre profil, les points abordés et les arguments adaptés à votre projet. ${exchangeFreedom.fr}` },
    { q: 'Les 299 € sont-ils déduits des honoraires de courtage ?', r: exchangeCredit.fr },
    { q: 'Comment réserver un échange ?', r: '299 € TTC par carte via Stancer. Vos coordonnées de facturation sont recueillies avant le règlement. Après vérification du paiement, accédez à l’agenda Proton dédié pour choisir votre créneau.' },
    { q: 'Faut-il acheter un autre service au préalable ?', r: 'Non. PEAK EXCHANGE est une prestation indépendante, accessible sans achat d’un autre service.' },
    { q: 'PEAK EXCHANGE garantit-il l’obtention d’un prêt ?', r: 'L’échange et la note de conseil n’emportent aucune obligation de résultat et ne garantissent ni l’obtention d’un financement ni des conditions particulières. La décision appartient aux établissements bancaires sollicités. Cette prestation ne comprend pas la présentation du dossier aux banques ni la négociation pour votre compte.' },
  ];
}

export function faqLivre(lang: Lang): QR[] {
  const livre = ebook(lang), prix = ebookPrice(lang);
  if (lang === 'en') return [
    { q: `What is “${livre.title}” about?`, r: `${livre.introduction} ${livre.pages} pages and 26 chapters, from the bank’s first questions to specialist ownership and financing structures.` },
    { q: 'Who is the book for?', r: 'The book is for three kinds of reader. Buying your home: understand the application, income assessment, borrower insurance, guarantees and the steps to signing. Building a property portfolio: explore rental finance, SCI structures, holding companies and how tax choices interact with financing. Financing a business or a specialist deal: find an introduction to Lombard loans, seller finance, LBOs, OBOs and property development finance.' },
    { q: 'How much does it cost and in what format?', r: `${prix}, includes 5.5% French VAT. The complete PDF edition of the guide, in your chosen language. Sold by PEAK FUNDING, payment with Stancer.` },
    { q: 'Can I read an extract before buying?', r: 'The free extract gives you a first look at the guide before purchasing the full edition. No payment is required to read it.' },
    { q: 'Who wrote it?', r: `${EBOOK_AUTHOR}, President of PEAK FUNDING, a financing brokerage firm. The book explains how banks assess a financing application and how to prepare a documented one.` },
    { q: 'Is the book personalised advice?', r: 'This guide provides general information. It is not personalised advice or a loan offer, and it does not guarantee approval. Rules and figures are dated in the book; check those applicable to your project when making a commitment.' },
  ];
  return [
    { q: `De quoi parle « ${livre.title} » ?`, r: `${livre.introduction} ${livre.pages} pages et 26 chapitres, des premières questions de la banque aux montages patrimoniaux et aux financements spécialisés.` },
    { q: 'À qui s’adresse le livre ?', r: 'Le livre s’adresse à trois publics. Acheter votre résidence principale : comprendre le dossier, les revenus retenus, l’assurance, les garanties et les étapes jusqu’à la signature. Construire votre patrimoine immobilier : aborder le financement locatif, la SCI, la holding et les liens entre fiscalité et financement. Financer une entreprise ou une opération atypique : découvrir les repères du lombard, du crédit vendeur, du LBO, de l’OBO et de la promotion immobilière.' },
    { q: 'Quel est son prix et sous quel format ?', r: `${prix}, TVA à 5,5 % incluse. L’édition PDF complète du guide, dans la langue que vous choisissez. Vendu par PEAK FUNDING, paiement par Stancer.` },
    { q: 'Peut-on lire un extrait avant l’achat ?', r: 'L’extrait gratuit vous permet de découvrir le guide avant l’achat de l’édition complète. Aucun paiement n’est nécessaire pour le consulter.' },
    { q: 'Qui en est l’auteur ?', r: `${EBOOK_AUTHOR}, président du cabinet de courtage en financement PEAK FUNDING. Le guide présente les repères de lecture d’un dossier bancaire et la préparation d’une demande documentée.` },
    { q: 'Le livre remplace-t-il un conseil personnalisé ?', r: 'Ce guide est un ouvrage d’information générale. Il ne constitue ni un conseil personnalisé ni une offre de crédit et ne garantit aucun financement. Les règles et données chiffrées sont datées dans le livre ; vérifiez celles applicables à votre projet au moment de vous engager.' },
  ];
}
