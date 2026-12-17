// „Wann sagt man das?“: Region, Tonfall, wie aktuell, typische Situation.
// Grundlage ist ein Profil pro Kategorie (nach Namen), dazu Ausnahmen pro Karte.
const usageRegions={uk:['🇬🇧','UK'],us:['🇺🇸','USA'],both:['🌍','UK & USA'],ny:['🗽','New York'],miami:['🌴','Miami'],au:['🇦🇺','Australien'],nz:['🇳🇿','Neuseeland'],ie:['🇮🇪','Irland'],ca:['🇨🇦','Kanada']}
const usageTones={friendly:['🤝','freundlich'],casual:['😎','locker'],cheeky:['😏','frech'],rude:['🤬','derb'],work:['💼','sachlich'],playful:['🎈','verspielt']}
const usageFresh={new:['🆕','brandneu'],hot:['🔥','angesagt'],timeless:['✅','zeitlos'],dated:['🌀','etwas angestaubt'],retro:['📼','retro'],old:['🧓','altmodisch']}
// [Region, Tonfall, Aktualität, Situation]
const usageProfiles={
 'Alright, mate?':['uk','casual','timeless','Im Pub, unterwegs in London und unter Freunden.'],
 'Bot Banter':['both','casual','new','Beim Arbeiten mit ChatGPT & Co. und wenn Kollegen über KI reden.'],
 'Get In!':['uk','casual','timeless','Beim Fußballschauen, im Stadion und in der Fankneipe.'],
 'Binge Mode':['both','casual','hot','Auf dem Sofa, beim Serien-Talk mit Freunden.'],
 'No Cap':['us','cheeky','hot','Unter Jüngeren, in Chats und auf TikTok. Im Job eher nicht.'],
 'Yo, What’s Good?':['ny','casual','hot','Auf der Straße und unter Freunden in New York. Locker, nicht fürs Büro.'],
 'Totally Rad!':['us','casual','retro','Heute vor allem ironisch oder als Anspielung auf die 80er.'],
 'Ho Ho Nope!':['uk','friendly','timeless','In der Weihnachtszeit, mit Familie, Kollegen und Freunden.'],
 'Adulting 101':['both','casual','dated','Typisch Millennials. Versteht jeder, klingt aber nach 2010er-Jahren.'],
 'It’s Giving':['both','cheeky','hot','Gen Z in Chats, Kommentaren und unter Freunden.'],
 'Aura Points':['both','cheeky','new','Gen Alpha und Gaming-Sprache. Erwachsene sagen es meist mit Augenzwinkern.'],
 'Flirt Mode':['both','friendly','timeless','Beim Kennenlernen und Flirten, charmant und unverfänglich.'],
 'Swipe Talk':['both','casual','hot','Rund um Dating-Apps, Profile und Matches.'],
 'Match Buzz':['both','friendly','hot','Im Chat mit einem Match, vom ersten Satz bis zum Date.'],
 'Gym Reaper':['both','casual','hot','Im Fitnessstudio und unter Trainingspartnern.'],
 'Nine to Die':['both','work','timeless','Im Büro, in Meetings und in Mails. Teils Business-Jargon.'],
 'Hangxiety':['uk','casual','timeless','Rund ums Ausgehen, auf Partys und am Morgen danach.'],
 'Emotional Damage':['both','cheeky','hot','Zum Kontern und Sticheln unter Freunden. Nicht bei Fremden.'],
 'Broke AF':['both','casual','timeless','Wenn es ums Geld geht, unter Freunden und im Alltag.'],
 'Resting Brunch Face':['both','casual','hot','Im Café, beim Brunch und beim Bestellen.'],
 'Maxxing Out':['both','casual','new','Selbstoptimierung, Wellness und Social Media.'],
 'Unc Status':['both','casual','timeless','Normale Alltagssätze, mit denen man über das Älterwerden scherzt.'],
 'Slopaganda':['both','work','new','Beim Prüfen von Nachrichten, Videos und Fakes im Netz.'],
 'Beige Flag Bingo':['both','casual','hot','Beim Lästern über harmlose Macken von Dates.'],
 'Canon Event':['both','casual','hot','Beim Erzählen peinlicher Momente, die jeder kennt.'],
 'Cortisol-Coded':['both','work','hot','Im Arbeitsalltag, wenn es stressig wird.'],
 'Main Character Energy':['both','cheeky','hot','Wenn jemand sich groß in Szene setzt, mit Augenzwinkern.'],
 'Dingsbums Deluxe':['both','casual','timeless','Umgangssprache für Dinge im Alltag.'],
 'Vice Vibes':['us','casual','hot','Beim Zocken, im Gaming-Chat und unter Freunden.'],
 'For Pete’s Sake!':['uk','casual','timeless','Britischer Indie-Alltag: Konzerte, Pubs, Bandleben.'],
 'Miami Vibes':['miami','casual','hot','Spanglish in Miami. Viele Ausdrücke kommen aus Kuba und der Karibik.'],
 'Fresh Drops':['both','casual','new','Unter Jüngeren, auf TikTok und in Chats. Brandneu, ändert sich schnell.'],
 'Whimsy':['uk','playful','old','Britisch, charmant altmodisch. Klingt nach Oma oder ist bewusst witzig gemeint.'],
 'Group Chat Chaos':['both','casual','hot','Im Gruppenchat, in DMs und Kommentaren. Nicht für Mails an den Chef.'],
 'Airport Mode':['both','friendly','timeless','Am Flughafen, im Flugzeug, im Hotel und auf Reisen.'],
 'Festival Szn':['uk','casual','hot','Auf Festivals und Konzerten, beim Campen und in der Menge.'],
 'Situationship':['both','casual','hot','Wenn es kompliziert ist: Dating, Gefühle, Beziehungsstatus.'],
 'Aussie Aussie Aussie':['au','casual','timeless','Australischer Alltag. Versteht man in UK und USA oft nicht sofort.']
}
// Ausnahmen pro Karte: [Region|null, Tonfall|null, Aktualität|null, Hinweis]
const usageCards={
 252:[null,'rude',null,'„AF“ steht für „as f***“. Nur unter Freunden.'],
 900:[null,'rude',null,'„AF“ steht für „as f***“. Nur unter Freunden.'],
 810:[null,'casual',null,'Umgangssprachlich, unter Freunden okay.'],
 811:['uk',null,null,'Vor allem britisch.'],
 812:[null,'casual',null,'Umgangssprachlich, unter Freunden okay.'],
 185:[null,'cheeky','retro','Bekannt durch Bart Simpson.'],
 868:[null,'cheeky',null,'Spöttisch, nicht bei echtem Kummer verwenden.'],
 874:['us',null,null,'Aus dem Süden der USA, oft leicht herablassend gemeint.'],
 2063:[null,'rude',null,''],
 2119:['au','cheeky',null,'Scherzhaft für knappe Badehosen.'],
 2196:['us','rude',null,''],
 2535:[null,'playful','old','Kinderreim, heute scherzhaft.'],
 2536:[null,'playful','old','Kinderreim, heute scherzhaft.'],
 2425:['miami',null,null,'Auch durch Pitbull bekannt.'],
 2290:['us',null,null,''],
 1050:[null,null,'hot','„Unc“ ist aktueller Slang für „Onkel“ bzw. ältere Leute.'],
 1051:[null,null,'hot',''],
 1879:[null,null,'hot','']
}
// Hinweise in Klammern bei der Übersetzung (vor allem Dingsbums Deluxe und Miami Vibes)
function usageFromNote(de){
 const m=/\(([^)]*)\)\s*$/.exec(de||'');if(!m)return {}
 const t=m[1],r={}
 if(/Cockney/.test(t))r.region='uk',r.note='Cockney-Reimslang aus London.'
 else if(/^UK|\bUK\b/.test(t))r.region='uk'
 else if(/^US|\bUS\b|Nordamerika/.test(t))r.region='us'
 if(/Australien/.test(t)&&!/Irland/.test(t))r.region='au'
 if(/Irland/.test(t))r.region='ie',r.note='Irland und Australien.'
 if(/Neuseeland/.test(t))r.region='nz'
 if(/Kanada/.test(t))r.region='ca'
 if(/kubanisch|dominikanisch|puerto-ricanisch|Miami/.test(t))r.region='miami',r.note=/Miami-Englisch/.test(t)?'Wörtlich aus dem Spanischen übertragen, typisch Miami.':'Herkunft: '+t+'.'
 if(/derb/.test(t))r.tone='rude'
 else if(/scherzhaft|spöttisch|verspielt/.test(t))r.tone='playful'
 if(/veraltet|altmodisch|älter/.test(t))r.fresh='old'
 if(/Jugendsprache/.test(t))r.fresh='hot'
 if(/jargon/i.test(t))r.note=(r.note?r.note+' ':'')+'Fachjargon: '+t.replace(/^(UK|US), /,'')+'.'
 return r
}
function usageOf(id){
 const c=bank[id];if(!c)return null
 const p=usageProfiles[topics[c.t]];if(!p)return null
 const n=usageFromNote(c.a[1]),o=usageCards[id]||[]
 const region=o[0]||n.region||p[0],tone=o[1]||n.tone||p[1],fresh=o[2]||n.fresh||p[2]
 return {region:usageRegions[region],tone:usageTones[tone],fresh:usageFresh[fresh],situation:p[3],note:o[3]||n.note||''}
}
function usageBox(id){
 const u=usageOf(id);if(!u)return ''
 const chip=([e,t])=>`<span class="uChip"><i aria-hidden="true">${e}</i>${t}</span>`
 return `<details class="usageBox"><summary><span class="uLabel">Wann sagt man das?</span><span class="uChips">${chip(u.region)}${chip(u.tone)}${chip(u.fresh)}</span></summary><p>${u.situation}${u.note?' '+u.note:''}</p></details>`
}
