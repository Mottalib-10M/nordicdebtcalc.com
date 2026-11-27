import { defineGuide, type Helpers } from '../../lib/guide-types';

// Exemple : utslag en mars de l'année du site.
const bsp = (H: Helpers) => H.M.anmarkningGallras(1, `${H.today.slice(0, 4)}-03-01`);
const tider = (H: Helpers) => {
  const a = H.P.anmarkning; const sv = H.lang === 'sv';
  return H.table(sv ? ['Uppgift', 'Tas bort senast', 'Räknat från'] : ['Entry', 'Deleted at the latest', 'Counted from'], [
    [sv ? 'Obetald skuld, utslag, utmätning' : 'Unpaid debt, judgment, enforcement', sv ? `${a.privatAr} år` : `${a.privatAr} years`, sv ? 'dagen då händelsen inträffade' : 'the day of the event'],
    [sv ? 'Skuldsanering' : 'Debt restructuring', sv ? `${a.skuldsaneringAr} år, eller planens slut` : `${a.skuldsaneringAr} years, or the end of the plan`, sv ? 'beslutet att inleda' : 'the decision to open the case'],
    [sv ? 'F-skuldsanering' : 'F-restructuring (business owners)', sv ? `${a.fSkuldsaneringAr} år, eller planens slut` : `${a.fSkuldsaneringAr} years, or the end of the plan`, sv ? 'beslutet att inleda' : 'the decision to open the case'],
  ], undefined, ['l', 'l', 'l']);
};

export default defineGuide({
  id: 'se-betalningsanmarkning', pays: 'se', rubrique: 'records', order: 40, mini: 'se-anmarkning',
  related: ['se-skuldsanering', 'se-betalningsforelaggande', 'se-inkassokrav', 'se-skuldebrev'],
  sources: ['kreditupplysningslag'],
  local: {
    slug: 'betalningsanmarkning',
    nav: 'Betalningsanmärkning',
    card: 'När en anmärkning ska vara borta, typ för typ.',
    title: 'Betalningsanmärkning 2026: när försvinner den? Ditt datum',
    description: 'Betalningsanmärkning 2026: räkna ut när en anmärkning för obetald skuld, utslag eller skuldsanering ska tas bort enligt kreditupplysningslagen. Svar direkt.',
    h1: 'Betalningsanmärkning: när försvinner den?',
    intro: 'Räknare för betalningsanmärkning: välj vad anmärkningen gäller och när det hände. Räknaren visar den sista dag då uppgiften får finnas kvar.',
    resume: (H) => {
      const a = H.P.anmarkning; const b = bsp(H);
      return `En betalningsanmärkning är en uppgift hos ett kreditupplysningsföretag om att du inte har betalat en skuld, till exempel ett utslag från Kronofogden. Kreditupplysningslagen 8 § sätter en yttersta gräns för hur länge uppgiften får sparas om en privatperson: ${H.num(a.privatAr)} år från den dag då händelsen inträffade. <!--ex-->Ett utslag i mars ${H.today.slice(0, 4)} ska alltså vara borta senast i mars ${b.datum.slice(0, 4)}.<!--/ex--> För skuldsanering gäller ${H.num(a.skuldsaneringAr)} år från beslutet att inleda, och för F-skuldsanering ${H.num(a.fSkuldsaneringAr)} år, men om betalningsplanen löper längre ska uppgiften tas bort först när planen slutar. Att du betalar skulden förkortar inte tiden för en anmärkning från ett utslag: uppgiften om att du inte betalade i tid finns kvar. Däremot ska en uppgift som är felaktig rättas eller tas bort direkt, och du har rätt att få veta vilka uppgifter som finns om dig.`;
    },
    faqs: (H) => [
      { q: 'Försvinner anmärkningen om jag betalar skulden?', a: `Nej, inte för en anmärkning från ett utslag eller en utmätning. Den får finnas kvar i upp till ${H.num(H.P.anmarkning.privatAr)} år från händelsen även om skulden är betald. Den som gör en kreditprövning ser dock ofta att skulden är betald, och det kan väga in i bedömningen.` },
      { q: 'Får jag en anmärkning av ett inkassokrav?', a: 'Nej. Ett inkassokrav ger ingen betalningsanmärkning. Den kommer först när Kronofogden har meddelat ett utslag eller när en skuld har gått till indrivning hos Kronofogden. Bestrider du kravet i tid blir det inget utslag, och därmed ingen anmärkning från det ärendet.' },
      { q: 'Hur ser jag vilka anmärkningar jag har?', a: 'Du har rätt att gratis få veta vilka uppgifter ett kreditupplysningsföretag har om dig. Begär ett registerutdrag direkt från företaget. Hittar du en uppgift som är felaktig eller för gammal kan du kräva att den rättas eller tas bort, och klaga hos Integritetsskyddsmyndigheten om det inte sker.' },
      { q: 'Räknas tiden från skulden eller från utslaget?', a: 'Tiden räknas från den dag då den omständighet som uppgiften gäller inträffade. För ett utslag är det dagen för utslaget, inte dagen då skulden förföll. En uppgift om att någon begärt en kreditupplysning om dig sparas kortare tid, högst ett år.' },
    ],
    body: (H) => `<h2>Betalningsanmärkning: hur länge uppgifterna får sparas</h2>
${tider(H)}
<p>Tiderna står i ${H.src('kreditupplysningslag', '8 § kreditupplysningslagen')}. De är längsta tider: ett kreditupplysningsföretag får ta bort uppgifter tidigare men aldrig spara dem längre.</p>
<h2>Var anmärkningen kommer ifrån</h2>
<p>Kreditupplysningsföretagen hämtar uppgifter om utslag och om skulder som drivs in hos Kronofogden. När Kronofogden har meddelat ett utslag i ett mål om betalningsföreläggande blir det därför en anmärkning. Uppgifter från Kronofogdens indrivning ska också tas bort när de inte längre omfattas av undantaget från sekretess.</p>
<h2>Vad anmärkningen påverkar</h2>
<p>En anmärkning gör det svårare att få lån, krediter och avbetalningsköp, och vissa hyresvärdar och mobiloperatörer tar en kreditupplysning. Den påverkar inte din lön eller ditt arbete. När tiden har gått ut ska uppgiften vara borta hos alla kreditupplysningsföretag.</p>
<p>Kommer anmärkningen från ett ${H.a('se-betalningsforelaggande', 'betalningsföreläggande')} som du inte kände till, kan du ansöka om återvinning eller resning enligt reglerna för föreläggandet. Upphävs utslaget, ska uppgiften om det inte längre användas. Kontrollera därefter med ett registerutdrag att anmärkningen verkligen har tagits bort hos varje kreditupplysningsföretag.</p>`,
  },
  en: {
    slug: 'payment-remark',
    nav: 'Payment remark',
    card: 'When a Swedish payment remark must be gone, type by type.',
    title: 'Betalningsanmärkning in Sweden 2026: when is it deleted?',
    description: 'Betalningsanmärkning, the Swedish payment remark, in 2026: when an entry for unpaid debt, a judgment or debt restructuring must be deleted. Get your date.',
    h1: 'Betalningsanmärkning: when does a Swedish payment remark go?',
    intro: 'Calculator for betalningsanmärkning in Sweden: choose what the remark is about and when it happened. The calculator shows the last day the entry may be kept.',
    resume: (H) => {
      const a = H.P.anmarkning; const b = bsp(H);
      return `A betalningsanmärkning (payment remark) is an entry held by a Swedish credit reference agency saying that you did not pay a debt, for example after a judgment (utslag) from Kronofogden, the Swedish Enforcement Authority. Section 8 of the Credit Information Act sets the outer limit for how long such an entry about a private person may be kept: ${H.num(a.privatAr)} years from the day of the event. <!--ex-->A judgment in March ${H.today.slice(0, 4)} must therefore be gone by March ${b.datum.slice(0, 4)} at the latest.<!--/ex--> For debt restructuring the limit is ${H.num(a.skuldsaneringAr)} years from the decision to open the case, and ${H.num(a.fSkuldsaneringAr)} years for business owners' F-restructuring, but if the payment plan runs longer the entry is only deleted when the plan ends. Paying the debt does not shorten the period for a remark based on a judgment: the record that you did not pay on time stays. An entry that is wrong must however be corrected or deleted at once, and you are entitled to know what is held about you.`;
    },
    faqs: (H) => [
      { q: 'Does a Swedish payment remark go once I pay the debt?', a: `No, not for a remark based on a judgment or enforcement. It may remain for up to ${H.num(H.P.anmarkning.privatAr)} years from the event even after the debt is paid. A lender running a credit check will often see that the debt has been paid, and may take that into account.` },
      { q: 'Does an inkasso demand in Sweden lead to a remark?', a: 'No. A collection demand alone gives no payment remark. A remark only follows once Kronofogden has issued a judgment or a debt has been passed to Kronofogden for enforcement. If you dispute the demand in time there is no judgment, and so no remark from that case.' },
      { q: 'How can I see my payment remarks in Sweden?', a: 'You are entitled to know, free of charge, what a credit reference agency holds about you. Ask the agency for an extract. If you find an entry that is wrong or too old, you can demand that it be corrected or deleted, and complain to the Swedish data protection authority (IMY) if nothing happens.' },
      { q: 'Does the Swedish period run from the debt or from the judgment?', a: 'It runs from the day of the event the entry is about. For a judgment that is the date of the judgment, not the day the debt fell due. An entry saying that someone requested a credit report on you is kept for a shorter time, one year at most.' },
    ],
    body: (H) => `<h2>Betalningsanmärkning in Sweden: how long entries may be kept</h2>
${tider(H)}
<p>The periods are set by ${H.src('kreditupplysningslag', 'section 8 of the Credit Information Act')}. They are maximum periods: an agency may delete an entry earlier but never keep it longer.</p>
<h2>Where the remark comes from</h2>
<p>Credit reference agencies collect information about judgments and debts being enforced by Kronofogden. Once Kronofogden has issued a judgment in an order-to-pay case, a remark therefore follows. Information from Kronofogden's enforcement work must also be deleted once it is no longer covered by the exception from secrecy.</p>
<h2>What a remark affects</h2>
<p>A remark makes loans, credit and buying on instalments harder, and some landlords and phone companies run credit checks. It does not affect your pay or your job. When the period has passed, the entry must be gone at every credit reference agency.</p>
<p>If the remark comes from an ${H.a('se-betalningsforelaggande', 'order to pay')} you never knew about, you can apply to have the judgment reopened under the rules for that procedure.</p>`,
  },
});
