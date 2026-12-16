// E-Mail-Vorlagen Heilmasseur Domenic Hacker — Layouts A (Brief), B (Website), C (Gutschein)
import { writeFileSync, mkdirSync } from "node:fs";
const ASSET = process.env.ASSET_BASE ?? "https://heilmasseur-domenic.at/images/email/";
const OUT = process.env.OUT_DIR ?? new URL("./dist", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const SITE = "https://heilmasseur-domenic.at";
const F = "-apple-system,BlinkMacSystemFont,'Helvetica Neue',Helvetica,Arial,sans-serif";
const K = { petrol:"#0d4f4f", petrolDeep:"#0a3d3d", coral:"#e8654a", gold:"#f2a93b", ink:"#111111", body:"#333333", muted:"#5c5c5c", mint:"#f0f7f7", mintText:"#b9d6d6", line:"#e6ebea", black:"#0b0b0b", page:"#f6f6f4" };
const img = n => ASSET + n;

const REVIEWS = {
  val: { text: "Domenic hat mir bei meinem extrem verspannten Nacken sehr gut geholfen. Er hat mich eine ganze Stunde behandelt und ich habe mich danach sehr gut und wohl gefühlt.", by: "Val" },
  lisa: { text: "Sehr gute Massage – alle Schmerzpunkte wurden gezielt erwischt und auch mit Triggerpunkten wurde intensiv und gut gearbeitet.", by: "Lisa A." },
};
const FACTS_GIFT = [["Sofort als PDF","direkt in Ihrem Postfach"],["3 Jahre gültig","Restguthaben bleibt"],["Ab 30 €","oder als Block-Karte"]];
const FACTS_BOOK = [["30, 45 oder 60 Min.","Heil-, Sport- oder klassische Massage"],["Zuschuss möglich","je nach Krankenkasse"],["Feldgasse 3/20","1080 Wien, Josefstadt"]];
const BOOK = { href: SITE + "/buchen", label: "Termin buchen" };
const GIFT = { href: SITE + "/gutscheine", label: "Gutschein verschenken" };
const PHOTO = {
  behandlung: ["domenic-behandlung.jpg", "Domenic Hacker bei einer Rückenmassage in der Praxis"],
  liege: ["praxis-liege.jpg", "Behandlungsraum mit Massageliege in der Feldgasse"],
  raum: ["praxis-raum.jpg", "Heller Behandlungsraum der Praxis in der Josefstadt"],
  sport: ["sportmassage.jpg", "Domenic Hacker bei einer Sportmassage im Wettkampf"],
  weihnachtsgruss: ["weihnachtsgruss.jpg", "Weihnachtskarte „Frohe Weihnachten“ von Heilmasseur Domenic Hacker zwischen Tannenzweigen"],
  weihnachtsgutschein: ["weihnachtsgutschein.jpg", "Weihnachtsgutschein „Zeit für sich“ von Heilmasseur Domenic Hacker zwischen Tannenzweigen"],
};

// ---------- gemeinsame Bausteine ----------
const doc = (title, bg, body, preheader) => `<!DOCTYPE html><html lang="de" xmlns:v="urn:schemas-microsoft-com:vml"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${title}</title>
<style>a{text-decoration-thickness:1px;text-underline-offset:2px}@media (max-width:620px){.px{padding-left:24px!important;padding-right:24px!important}.h1{font-size:32px!important;line-height:36px!important}.stack{display:block!important;width:100%!important;padding-left:0!important;padding-right:0!important}.chip td{padding-right:6px!important}.bleed{border-radius:0!important}}</style></head>
<body style="margin:0;padding:0;background:${bg};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${preheader}${"&#8199;&#65279;&#847;".repeat(40)}</div>
${body}</body></html>`;
const button = (cta, full = false) => `<table role="presentation" cellpadding="0" cellspacing="0" ${full ? 'width="100%"' : ""}><tr><td align="center" bgcolor="${K.coral}" style="border-radius:999px;background:${K.coral};background-image:linear-gradient(90deg,${K.coral},${K.gold});box-shadow:0 6px 16px rgba(232,101,74,.28);"><a href="${cta.href}" style="display:${full ? "block" : "inline-block"};padding:15px 30px;font-family:${F};font-size:16px;line-height:20px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">${cta.label}</a></td></tr></table>`;
const legal = (c, l = c) => `Heilmassage Domenic Hacker · Feldgasse 3/20, 1080 Wien · <a href="tel:+436701895256" style="color:${l};">+43 670 189 52 56</a> · <a href="${SITE}" style="color:${l};">heilmasseur-domenic.at</a><br>Sie erhalten diese E-Mail als Kundin oder Kunde meiner Praxis. <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:${l};">Vom Newsletter abmelden</a>`;
const signature = (closing) => `<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td valign="middle" style="padding-right:16px;"><img src="${img("portrait.jpg")}" width="56" height="56" alt="" style="display:block;border-radius:50%;border:0;"></td>
<td valign="middle" style="font-family:${F};font-size:16px;line-height:22px;color:${K.ink};">${closing}<br><strong>Domenic Hacker</strong><br><span style="color:${K.muted};font-size:14px;">Diplomierter Heilmasseur, Wien 1080</span></td></tr></table>`;
const P = (t, extra = "") => `<p style="margin:0 0 20px;${extra}">${t}</p>`;

// ---------- Layout A: Brief ----------
const layoutA = s => doc(s.subject, "#ffffff", `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;font-family:${F};color:${K.ink};">
<tr><td class="px" style="padding:40px 32px 28px;"><a href="${SITE}"><img src="${img("logo.png")}" width="49" height="32" alt="Domenic Hacker" style="display:block;border:0;"></a></td></tr>
<tr><td class="px" style="padding:0 32px;font-size:17px;line-height:28px;">${P(s.greeting ?? "Liebe Kundin, lieber Kunde,")}${s.letter.slice(0, 2).map(t => P(t)).join("")}</td></tr>
<tr><td class="px" style="padding:8px 32px 28px;"><img src="${img(PHOTO[s.photo][0])}" width="496" alt="${PHOTO[s.photo][1]}" style="display:block;width:100%;height:auto;border-radius:14px;border:0;"></td></tr>
<tr><td class="px" style="padding:0 32px 8px;font-size:17px;line-height:28px;">${s.letter.slice(2).map(t => P(t)).join("")}</td></tr>
<tr><td class="px" style="padding:0 32px 36px;">${button(s.cta)}</td></tr>
${s.outro ? `<tr><td class="px" style="padding:0 32px 12px;font-size:17px;line-height:28px;">${s.outro.map(t => P(t)).join("")}</td></tr>` : ""}
<tr><td class="px" style="padding:0 32px 32px;">${signature(s.closing)}</td></tr>
${s.ps ? `<tr><td class="px" style="padding:0 32px 40px;font-size:15px;line-height:24px;color:${K.muted};"><strong style="color:${K.ink};">P.S.</strong> ${s.ps}</td></tr>` : ""}
<tr><td class="px" style="padding:24px 32px 40px;border-top:1px solid ${K.line};font-size:12px;line-height:19px;color:#6b6b6b;">${legal("#6b6b6b")}</td></tr>
</table></td></tr></table>`, s.preheader);

// ---------- Layout B: Website ----------
const layoutB = s => { const r = REVIEWS[s.review]; const facts = s.cta === GIFT ? FACTS_GIFT : FACTS_BOOK;
return doc(s.subject, K.page, `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${K.page}"><tr><td align="center" style="padding:24px 0;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background:#ffffff;font-family:${F};color:${K.ink};">
<tr><td class="px" style="padding:24px 40px;border-bottom:1px solid ${K.line};"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td><a href="${SITE}" style="text-decoration:none;color:${K.ink};"><img src="${img("logo.png")}" width="37" height="24" alt="" style="display:inline-block;vertical-align:middle;border:0;">&nbsp;&nbsp;<span style="font-size:16px;font-weight:700;vertical-align:middle;">Domenic Hacker</span></a></td>
<td align="right"><a href="${s.cta === GIFT ? BOOK.href : GIFT.href}" style="font-size:14px;font-weight:600;color:${K.petrol};text-decoration:none;">${s.cta === GIFT ? "Termin buchen" : "Gutscheine"}&nbsp;→</a></td></tr></table></td></tr>
<tr><td class="px" style="padding:48px 40px 0;">
<h1 class="h1" style="margin:0 0 20px;font-size:42px;line-height:46px;font-weight:800;letter-spacing:-1px;color:${K.ink};">${s.headline[0]} <span style="color:${K.coral};">${s.headline[1]}</span></h1>
<p style="margin:0 0 32px;font-size:17px;line-height:27px;color:${K.body};">${s.lead}</p>${button(s.cta)}</td></tr>
<tr><td style="padding:44px 0 0;"><img src="${img(PHOTO[s.photo][0])}" width="600" alt="${PHOTO[s.photo][1]}" style="display:block;width:100%;height:auto;border:0;"></td></tr>
<tr><td class="px" style="padding:40px 40px 8px;">
<p style="margin:0 0 12px;font-size:18px;line-height:18px;color:${K.gold};letter-spacing:2px;">★★★★★</p>
<p style="margin:0 0 14px;font-size:21px;line-height:30px;font-weight:600;letter-spacing:-0.3px;color:${K.ink};">„${r.text}“</p>
<p style="margin:0;font-size:14px;line-height:20px;color:${K.muted};">${r.by}, Google-Bewertung · <strong style="color:${K.ink};">5,0</strong> aus 74 Bewertungen</p></td></tr>
<tr><td class="px" style="padding:32px 40px 44px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${K.line};"><tr>
${facts.map(([a, b], i) => `<td class="stack" width="33%" valign="top" style="padding:20px ${i < 2 ? "12px" : "0"} 0 0;font-size:14px;line-height:20px;"><strong style="display:block;font-size:15px;color:${K.ink};">${a}</strong><span style="color:${K.muted};">${b}</span></td>`).join("")}
</tr></table></td></tr>
<tr><td class="px" bgcolor="${K.black}" style="background:${K.black};padding:32px 40px;font-size:12px;line-height:19px;color:#a3a3a3;"><img src="${img("logo-weiss.png")}" width="37" height="24" alt="Domenic Hacker" style="display:block;border:0;margin-bottom:16px;">${legal("#a3a3a3", "#d4d4d4")}</td></tr>
</table></td></tr></table>`, s.preheader); };

// ---------- Layout C: Gutschein ----------
const chip = (v, i) => `<td style="padding:0 8px 8px 0;"><a href="${GIFT.href}" style="display:inline-block;padding:10px 14px;border-radius:999px;white-space:nowrap;background:${i === 0 ? K.gold : "#2a6464"};color:${i === 0 ? K.ink : "#ffffff"};font-size:15px;line-height:18px;font-weight:700;text-decoration:none;">${v} €</a></td>`;
const layoutC = s => doc(s.subject, K.mint, `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${K.mint}"><tr><td align="center" style="padding:40px 16px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;font-family:${F};color:${K.ink};">
<tr><td align="center" style="padding:0 0 32px;"><a href="${SITE}"><img src="${img("logo-mint.png")}" width="49" height="32" alt="Domenic Hacker" style="display:block;border:0;"></a></td></tr>
<tr><td align="center" class="px" style="padding:0 24px 12px;"><h1 class="h1" style="margin:0;font-size:38px;line-height:42px;font-weight:800;letter-spacing:-1px;color:${K.petrol};">${s.giftHeadline}</h1></td></tr>
<tr><td align="center" class="px" style="padding:0 40px 32px;font-size:17px;line-height:27px;color:${K.body};">${s.giftLead}</td></tr>
<tr><td bgcolor="${K.petrol}" style="background:${K.petrol};background-image:linear-gradient(160deg,${K.petrol},${K.petrolDeep});border-radius:20px;padding:32px;box-shadow:0 18px 40px rgba(13,79,79,.25);">
<p style="margin:0 0 4px;font-size:19px;line-height:24px;font-weight:700;color:#ffffff;">Beliebiger Geschenk-Betrag</p>
<p style="margin:0 0 22px;font-size:14px;line-height:20px;color:${K.mintText};">30 € bis 500 € · drei Jahre gültig · für jede Behandlung</p>
<table role="presentation" class="chip" cellpadding="0" cellspacing="0"><tr>${[50, 75, 100, 150, 200].map(chip).join("")}</tr></table>
<div style="height:16px;line-height:16px;font-size:16px;">&nbsp;</div>${button({ href: GIFT.href, label: "Gutschein auswählen" }, true)}
<p style="margin:18px 0 0;font-size:13px;line-height:20px;color:${K.mintText};text-align:center;">Lieber regelmäßig? Block-Karten mit 5 oder 10 Behandlungen gibt es auf derselben Seite.</p></td></tr>
<tr><td style="padding:36px 0 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td class="stack" width="46%" valign="middle"><img src="${img(PHOTO[s.photo][0])}" width="250" alt="${PHOTO[s.photo][1]}" style="display:block;width:100%;height:auto;border-radius:14px;border:0;"></td>
<td class="stack" width="54%" valign="middle" style="padding:16px 0 0 24px;font-size:16px;line-height:25px;color:${K.body};">Heilmassage, Sportmassage und klassische Massage in der Feldgasse 3/20, mitten in der Josefstadt.<br><strong style="display:block;margin-top:10px;color:${K.ink};">Domenic Hacker</strong><span style="font-size:14px;color:${K.muted};">Diplomierter Heilmasseur, Wien 1080</span></td></tr></table></td></tr>
<tr><td align="center" style="padding:40px 16px 0;font-size:12px;line-height:19px;color:#4f6262;">${legal("#4f6262")}</td></tr>
</table></td></tr></table>`, s.giftPreheader ?? s.preheader);

// ---------- Inhalte ----------
export const SEASONS = [
 { key:"jahresstart", label:"Jahresstart (Jänner)", cta:BOOK, photo:"liege", review:"val",
   subject:"Gut ins neue Jahr: Zeit für Ihren Rücken", preheader:"Nach den Feiertagen Verspannungen lösen, mit Block-Karte regelmäßig dranbleiben.",
   headline:["Ein Vorsatz, den Ihr Körper","spürt."], lead:"Nach Feiertagen, langem Sitzen und kalten Tagen meldet sich oft der Nacken. Starten Sie mit einer Heilmassage ins neue Jahr.",
   letter:["die Feiertage sind vorbei, der Alltag ist zurück. Viel Sitzen und wenig Bewegung hinterlassen oft Spuren in Nacken, Schultern und Rücken.","Mein Vorschlag für einen Vorsatz, der wirklich hält: regelmäßig eine Stunde für den eigenen Körper.","Ob klassische Massage, Triggerpunkt- oder Faszienbehandlung: Wir lösen gemeinsam, was sich festgesetzt hat. Mit einer 5er- oder 10er-Block-Karte planen Sie Termine ein und sparen gegenüber Einzelterminen."],
   closing:"Alles Gute fürs neue Jahr", ps:"Viele Zusatzversicherungen erstatten einen Teil der Kosten. Die Rechnung bekommen Sie nach jeder Behandlung." },
 { key:"valentinstag", label:"Valentinstag (Februar)", cta:GIFT, photo:"raum", review:"val",
   subject:"Zum Valentinstag: Zeit zum Durchatmen verschenken", preheader:"Ein Massage-Gutschein, sofort als PDF per E-Mail.",
   headline:["Schenken Sie eine Auszeit","statt Blumen."], lead:"Ein Massage-Gutschein aus der Praxis in der Josefstadt: sofort als PDF in Ihrem Postfach, auf Wunsch mit Namen.",
   letter:["am 14. Februar zählt, was von Herzen kommt. Eine Heilmassage schenkt das, was im Alltag oft fehlt: eine Stunde nur für sich.","Und das Schöne daran: Sie hält länger als ein Strauß Rosen.","Den Gutschein kaufen Sie online, er kommt sofort als PDF per E-Mail, auf Wunsch mit dem Namen der beschenkten Person. Drei Jahre gültig, einlösbar für jede Behandlung."],
   closing:"Herzliche Grüße", ps:"Auch kurzfristig möglich: Der Gutschein ist in zwei Minuten gekauft.",
   giftHeadline:"Zum Valentinstag:<br>Zeit zum Durchatmen.", giftLead:"Ein Gutschein für eine Stunde Heilmassage, sofort als PDF in Ihrem Postfach." },
 { key:"fruehling", label:"Frühling (März/April)", cta:BOOK, photo:"behandlung", review:"lisa",
   subject:"Frühling: Lockern, was der Winter festgehalten hat", preheader:"Mit neuer Energie in die hellen Tage, mit Massage und Lymphdrainage.",
   headline:["Neue Energie für die","hellen Tage."], lead:"Nach dem Winter fühlt sich der Körper oft steif und schwer an. Eine Massage lockert, bevor die aktive Jahreszeit beginnt.",
   letter:["die Tage werden länger und die Lust auf Bewegung kehrt zurück. Nach dem Winter fühlt sich der Körper aber oft noch steif und schwer an.","Eine Massage lockert verspannte Muskeln und bereitet Sie auf die aktive Jahreszeit vor.","Bei müden, schweren Beinen kann eine manuelle Lymphdrainage spürbar entlasten. Sie wissen nicht, was passt? Sprechen Sie mich beim Termin an, ich berate Sie gern."],
   closing:"Einen schönen Frühling", ps:null },
 { key:"muttertag", label:"Muttertag (Mai)", cta:GIFT, photo:"liege", review:"val",
   subject:"Zum Muttertag: Danke sagen mit einer Massage", preheader:"Ein Gutschein für eine Stunde Entspannung, sofort per E-Mail.",
   headline:["Für die Frau, die immer","für alle da ist."], lead:"Ein Massage-Gutschein schenkt Zeit zum Durchatmen. Er kommt sofort als PDF und lässt sich ausdrucken oder weiterleiten.",
   letter:["Mütter tragen viel, oft auch im wörtlichen Sinn. Nacken, Schultern und Rücken freuen sich über eine Pause.","Mit einem Massage-Gutschein schenken Sie genau das: eine Stunde, in der sich jemand um sie kümmert.","Der Gutschein kommt sofort als PDF per E-Mail und lässt sich ausdrucken oder weiterleiten. Drei Jahre gültig, für jede Behandlung."],
   closing:"Herzliche Grüße", ps:"Noch am Muttertag selbst möglich: Gutschein online kaufen, sofort verschenken.",
   giftHeadline:"Zum Muttertag:<br>eine Stunde nur für sie.", giftLead:"Der Gutschein ist in zwei Minuten gekauft und liegt sofort als PDF in Ihrem Postfach." },
 { key:"sommer", label:"Sommer (Juni/Juli)", cta:BOOK, photo:"sport", review:"lisa",
   subject:"Fit durch den Sommer: Sportmassage und leichte Beine", preheader:"Für aktive Wochen und heiße Tage: Sportmassage und Lymphdrainage.",
   headline:["Aktiv durch den Sommer,","ohne Verspannungen."], lead:"Laufen, Radfahren, Wandern: Eine Sportmassage unterstützt die Regeneration. An heißen Tagen kann Lymphdrainage schwere Beine entlasten.",
   letter:["im Sommer sind wir mehr in Bewegung: Laufen, Radfahren, Wandern. Die Muskeln danken es, wenn sie danach Zeit zur Erholung bekommen.","Eine Sportmassage unterstützt die Regeneration und hilft, verhärtete Muskeln zu lösen.","An heißen Tagen fühlen sich die Beine oft schwer an. Eine manuelle Lymphdrainage kann hier wohltuend entlasten. Am besten noch vor dem Urlaub einen Termin sichern."],
   closing:"Einen schönen Sommer", ps:null },
 { key:"herbst", label:"Herbst (Sept./Okt.)", cta:BOOK, photo:"raum", review:"val",
   subject:"Zurück im Alltag: Gönnen Sie Ihrem Nacken eine Pause", preheader:"Nach dem Sommer wieder am Schreibtisch? Zeit für eine Heilmassage.",
   headline:["Gut ankommen","nach dem Sommer."], lead:"Büro, Termine, langes Sitzen: Verspannungen setzen sich schnell fest. Eine Heilmassage löst sie, bevor sie sich verfestigen.",
   letter:["der Urlaub ist vorbei, Büro und Termine sind zurück. Langes Sitzen und Stress setzen sich schnell in Nacken und Schultern fest.","Eine Heilmassage hilft, Verspannungen zu lösen, bevor sie sich verfestigen.","Gerade in der dunkleren Jahreszeit ist sie auch eine schöne Auszeit für sich selbst. Mit einer Block-Karte bleiben Sie den Herbst über regelmäßig dran."],
   closing:"Einen guten Start in den Herbst", ps:"Viele Zusatzversicherungen erstatten einen Teil der Kosten." },
 { key:"weihnachten", label:"Weihnachten (Nov./Dez.)", cta:GIFT, photo:"weihnachtsgutschein", review:"val",
   subject:"Das Geschenk, das wirklich gut tut: Massage-Gutscheine", preheader:"Last-Minute-tauglich: Gutschein online kaufen, sofort als PDF erhalten.",
   headline:["Ein Geschenk, das man","spürt."], lead:"Massage-Gutscheine aus der Praxis in der Josefstadt: sofort als PDF in Ihrem Postfach, drei Jahre gültig, einlösbar für jede Behandlung.",
   letter:["fehlt Ihnen noch ein Weihnachtsgeschenk? Dann habe ich einen Vorschlag, der keinen Platz unter dem Christbaum braucht.","Eine Stunde Heilmassage. Für jemanden, der das ganze Jahr für andere da war, oder für Sie selbst.","Den Gutschein kaufen Sie online, er kommt sofort als PDF per E-Mail. Wählen Sie einen freien Betrag oder eine Block-Karte, drei Jahre gültig und einlösbar für jede Behandlung."],
   closing:"Frohe Weihnachten und bis bald in der Praxis", ps:"Auch am 24. Dezember noch möglich: Der Gutschein ist in zwei Minuten gekauft und liegt sofort in Ihrem Postfach.",
   giftHeadline:"Zu Weihnachten:<br>eine Stunde nur für sich.", giftLead:"Der Massage-Gutschein ist in zwei Minuten gekauft und liegt sofort als PDF in Ihrem Postfach." },
  // Info-Mail statt Werbung: nur Layout A. Datum vor dem Versand prüfen.
 { key:"winterpause", label:"Winterpause (Dez.)", layouts:["a"], cta:BOOK, photo:"weihnachtsgruss",
   subject:"Neue Termine im Jänner & herzliche Weihnachtsgrüße", preheader:"Nach der Winterpause bin ich ab 7. Jänner wieder für Sie da. Die Termine sind schon buchbar.",
   greeting:"Liebe Kundinnen und Kunden,",
   letter:["zum Jahresausklang möchte ich mich herzlich für Ihr Vertrauen in meine Arbeit und die vielen schönen Begegnungen in meiner Praxis bedanken.","Nach einer kurzen Winterpause bin ich ab dem <strong>7. Jänner 2027</strong> wieder für Sie da.","Die neuen Behandlungstermine sind bereits freigeschaltet und können ab sofort bequem über meine Website gebucht werden."],
   outro:["Ich wünsche Ihnen und Ihren Liebsten eine wunderschöne, besinnliche Weihnachtszeit, erholsame Feiertage und einen gesunden Start ins neue Jahr.","Ich freue mich auf ein Wiedersehen!"],
   closing:"Alles Liebe", ps:null },
];

const manifest = [];
for (const s of SEASONS) {
  for (const [L, fn, title] of [["a", layoutA, "Brief"], ["b", layoutB, "Website"], ["c", layoutC, "Gutschein"]]) {
    if (!(s.layouts ?? ["a", "b"]).includes(L)) continue; // Layout C vorerst nicht verwendet (Entscheidung 16.12.2026)
    const alias = `saison-${s.key}-${L}`;
    writeFileSync(`${OUT}/${alias}.html`, fn(s));
    manifest.push({ alias, name: `Saison · ${s.label} · ${L.toUpperCase()} ${title}`, subject: s.subject });
  }
}
writeFileSync(`${OUT}/manifest.json`, JSON.stringify(manifest, null, 1));
console.log(manifest.length, "Vorlagen");
