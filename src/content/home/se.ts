import { defineHome, type Helpers } from '../../lib/guide-types';

const SKULDER = (H: Helpers) => H.ex.debt * 5;
const bsp = (H: Helpers) => H.M.loneutmatning(H.ex.netPay, { vuxna: 1, barnAldrar: [H.ex.childAge], boende: H.ex.housing });

export default defineHome({
  pays: 'se', mini: 'se-check',
  sources: ['kfmfs', 'utsokningsbalk', 'skuldsaneringslag', 'inkassokostnadslag', 'kreditupplysningslag', 'rantelag'],
  texte: {
    title: 'Skulder och inkasso 2026: vad du får behålla och betalar',
    description: 'Skulder i Sverige 2026: räkna ut förbehållsbelopp, löneutmätning, skuldsanering, inkassoavgifterna och när en anmärkning försvinner, enligt lagtexten.',
    h1: 'Skulder: hur lång tid tar det, och vad får du behålla?',
    intro: 'Skriv in din lön och dina skulder. Räknaren visar vad som blir över efter förbehållsbeloppet och hur många år det tar att betala allt.',
    resume: (H) => {
      const b = bsp(H);
      return `Den som inte kan betala sina skulder i Sverige möter samma kedja: påminnelse, inkassokrav, betalningsföreläggande hos Kronofogden, utslag och till sist utmätning. I varje steg finns gränser i lagen. Inkassoavgifterna har ett tak på ${H.kr(H.P.inkasso.inkassokrav)} för kravet och ${H.kr(H.P.inkasso.avbetalningsplan)} för en avbetalningsplan, dröjsmålsräntan är referensräntan plus åtta procentenheter, och vid löneutmätning får du alltid behålla ett förbehållsbelopp: ${H.kr(H.P.normalbelopp.ensam)} i månaden för en ensamstående vuxen under ${H.P.normalbelopp.ar}, plus barn och boende. <!--ex-->För en ensamstående förälder med ett barn, ${H.kr(H.ex.netPay)} i nettolön och ${H.kr(H.ex.housing)} i hyra blir ${H.kr(b.utmatning)} över varje månad. Med ${H.kr(SKULDER(H))} i skulder räcker det inte på kort tid, och då kan skuldsanering bli aktuell: en plan på ${H.num(H.P.skuldsanering.planAr)} år, varefter resten skrivs av.<!--/ex--> En betalningsanmärkning försvinner senast efter ${H.num(H.P.anmarkning.privatAr)} år.`;
    },
    faqs: (H) => [
      { q: 'Var börjar jag om jag har många skulder?', a: 'Gör en lista över alla skulder med belopp, borgenär och ränta, och räkna ut vad som blir över av lönen efter förbehållsbeloppet. Kontakta sedan kommunens budget- och skuldrådgivning, som är gratis och har tystnadsplikt. Den hjälper dig att prioritera och att ansöka om skuldsanering om det behövs.' },
      { q: 'Vilka skulder ska jag betala först?', a: 'Betala först det som hotar boendet och vardagen: hyra eller bolån, el och skulder som redan är hos Kronofogden. Skulder hos Kronofogden kan leda till utmätning av lön och egendom. Kontakta övriga borgenärer och be om en avbetalningsplan innan ärendet går vidare.' },
      { q: 'Kan Kronofogden ta mina sparpengar och min bil?', a: 'Ja, Kronofogden kan utmäta egendom som har ett värde, också pengar på bankkonto, om du har en skuld där. Det du behöver för ditt hem och ditt arbete, till exempel vanliga möbler, kläder och arbetsredskap av normalt värde, är skyddat. Lön utmäts bara över förbehållsbeloppet.' },
      { q: 'Kostar det något att få hjälp med skulderna?', a: `Kommunens budget- och skuldrådgivning är gratis, och att ansöka om skuldsanering hos Kronofogden kostar inget. Under en beviljad skuldsanering tar Kronofogden ut en årlig avgift för att hantera betalningarna. Akta dig för företag som tar betalt för att "lösa" skulder.` },
      { q: 'Hur länge finns en skuld kvar?', a: `En fordran preskriberas normalt efter ${H.num(H.P.preskription.allmanAr)} år, och efter ${H.num(H.P.preskription.konsumentAr)} år när en näringsidkare har en fordran på en konsument för en vara eller tjänst. Varje krav, betalning eller erkännande startar en ny period. En skuld som Kronofogden har fastställt kan drivas in under lång tid.` },
      { q: 'Vad gör jag om jag får ett brev från Kronofogden?', a: 'Läs brevet direkt och notera sista dagen. Gäller det ett betalningsföreläggande kan du betala eller bestrida inom tiden; gör du ingenting blir det utslag och betalningsanmärkning. Gäller det utmätning får du besked om vad som tas och varför. Ring Kronofogden om något är oklart, det kostar inget.' },
    ],
    body: (H) => `<h2>Från obetald faktura till Kronofogden</h2>
<p>En obetald faktura går oftast först till ${H.a('se-inkasso', 'inkasso')}. Avgifterna får inte överstiga taken i ${H.src('inkassokostnadslag', 'lagen om ersättning för inkassokostnader')}, och räntan följer ${H.src('rantelag', 'räntelagen')}. Med räknaren för ${H.a('se-inkassobolag', 'kontroll av inkassobolaget')} jämför du kravbrevet med lagen, och sidan om ${H.a('se-inkassokrav', 'inkassokrav')} visar vad varje nytt steg kostar.</p>
<p>Betalar eller bestrider du inte, kan borgenären ansöka om ${H.a('se-betalningsforelaggande', 'betalningsföreläggande')}. Svarar du inte i tid meddelar Kronofogden utslag, och då kommer en ${H.a('se-betalningsanmarkning', 'betalningsanmärkning')} som enligt ${H.src('kreditupplysningslag', 'kreditupplysningslagen')} får finnas kvar i upp till ${H.num(H.P.anmarkning.privatAr)} år.</p>
<h2>Vad du alltid får behålla</h2>
<p>Vid ${H.a('se-loneutmatning', 'löneutmätning')} skyddar ${H.src('utsokningsbalk', 'utsökningsbalken')} ett förbehållsbelopp: normalbeloppet i ${H.src('kfmfs', 'Kronofogdens föreskrifter')} plus en skälig boendekostnad. Normalbeloppet för ${H.P.normalbelopp.ar} är ${H.kr(H.P.normalbelopp.ensam)} för en ensamstående och ${H.kr(H.P.normalbelopp.sambor)} för ett par, med tillägg för varje barn efter ålder. Arbetsgivaren drar resten och betalar till Kronofogden.</p>
<h2>När skulderna inte går att betala</h2>
<p>Den som är kvalificerat insolvent kan ansöka om ${H.a('se-skuldsanering', 'skuldsanering')} enligt ${H.src('skuldsaneringslag', 'skuldsaneringslagen')}. Kronofogden bestämmer en betalningsplan, normalt på ${H.num(H.P.skuldsanering.planAr)} år, med det som blir över efter förbehållsbeloppet, och resten av skulderna skrivs av när planen är klar. Företagare kan få F-skuldsanering med en kortare plan.</p>
<h2>Lån mellan privatpersoner</h2>
<p>Lånar du ut till en vän eller släkting, skriv ett ${H.a('se-skuldebrev', 'skuldebrev')}. Det visar beloppet, räntan och hur lånet ska betalas tillbaka, och det är underlaget om du senare behöver hjälp av Kronofogden.</p>
<h2>Om räknarna</h2>
<p>Varje räknare på webbplatsen bygger på lagtexten och de belopp som myndigheterna har publicerat, med länk till källan. Normalbeloppen för 2027 är beslutade (KFMFS 2026:3) och står på sidan om ${H.a('se-loneutmatning', 'löneutmätning')}; räknarna använder dem från den 1 januari 2027. Resultaten är beräkningar, inte beslut: Kronofogden, domstolen eller borgenären avgör i ditt ärende. Räknarna sparar inget av det du skriver.</p>`,
  },
});
