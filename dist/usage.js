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
// Kontext statt bloßer Übersetzung: Stilebene (1 formell … 5 derb), wer es sagt, wann man es besser lässt
const usageLevels=['formell','neutral','umgangssprachlich','Slang','derb']
// [Stilebene, Szene (kurz), Wer sagt das?, Besser vermeiden]
const usageScenes={
 'Alright, mate?':[3,'Briten-Alltag','Briten jeden Alters, besonders in London und im Pub.','In Bewerbungen und offiziellen Mails. Amerikaner kennen viele britische Ausdrücke nicht.'],
 'Bot Banter':[2,'Tech & Büro','Alle, die mit ChatGPT & Co. arbeiten: Büro, Uni, Tech-Szene.','Bei Leuten ohne KI-Erfahrung, sonst wirkt es wie Fachchinesisch.'],
 'Get In!':[3,'Fußball-Fans','Britische Fußballfans im Stadion, im Pub und vor dem Fernseher.','Außerhalb des Fußballs und bei Leuten, die mit dem Sport nichts anfangen können.'],
 'Binge Mode':[3,'Serien-Fans','Fast alle unter 50, die Streaming nutzen.','Kaum Risiko. Im Job nur im Smalltalk, nicht im Meeting.'],
 'No Cap':[4,'Gen Z · US-Slang','Gen Z, US-Rap und TikTok. Ursprünglich aus dem afroamerikanischen Englisch (AAVE).','Im Job, bei Älteren und gezwungen locker. Wer es nur aufsetzt, wirkt schnell „cringe“.'],
 'Yo, What’s Good?':[4,'NY-Straßenslang','Jüngere New Yorker, Hip-Hop-Szene, Bronx und Brooklyn.','Im Büro, bei Fremden und als Tourist zu dick aufgetragen. Klingt sonst nach Kostüm.'],
 'Totally Rad!':[3,'80er-Retro','Kinder der 80er, heute meist ironisch oder in Retro-Partys.','Wenn du ernst genommen werden willst: Ernst gemeint wirkt es veraltet.'],
 'Ho Ho Nope!':[2,'Weihnachten','Alle, in Familie, Büro und Freundeskreis rund um Weihnachten.','Die frechen Sprüche nicht bei der Chefin oder Leuten, die Weihnachten ernst nehmen.'],
 'Adulting 101':[3,'Millennials','Millennials (heute etwa 30 bis 45), auf Instagram und unter Freunden.','Bei Gen Z wirkt es angestaubt, im Job unseriös.'],
 'It’s Giving':[4,'Gen Z','Gen Z in Kommentaren, Chats und auf TikTok. Viel aus der queeren Ballroom-Szene.','Im Job, bei Älteren und in E-Mails. Wer es falsch einsetzt, wird schnell belächelt.'],
 'Aura Points':[4,'Gen Alpha · Gaming','Gen Alpha, Schulhöfe, Gaming-Chats und Streamer.','Bei Erwachsenen ohne Augenzwinkern und überall, wo es seriös sein soll.'],
 'Flirt Mode':[3,'Dating','Erwachsene beim Kennenlernen, in Bars und auf Partys.','Bei Kollegen, Kunden und allen, die kein Interesse zeigen.'],
 'Swipe Talk':[3,'Dating-Apps','Nutzer von Tinder, Hinge, Bumble, meist 20 bis 40.','Bei Leuten ohne Dating-App-Erfahrung und im Job.'],
 'Match Buzz':[3,'Dating-Chat','Alle, die gerade mit einem Match schreiben.','Zu früh zu vertraut: Erst lesen, wie locker das Gegenüber schreibt.'],
 'Gym Reaper':[3,'Fitness-Szene','Gym-Gänger, Fitness-Influencer und Trainingspartner.','Außerhalb der Szene versteht man „gains“ oder „PR“ oft nicht.'],
 'Nine to Die':[2,'Büro & Business','Angestellte, Teams und Führungskräfte, in Meetings und Mails.','Business-Floskeln im Privaten, dort wirken sie steif oder ironisch.'],
 'Hangxiety':[3,'Party & Nightlife','Junge Erwachsene, besonders in UK, rund ums Ausgehen.','Im Job und bei Leuten, die keinen Alkohol trinken.'],
 'Emotional Damage':[4,'Meme-Sprache','Gen Z und Millennials, aus Memes und Comedy-Clips.','Bei echtem Kummer, bei Fremden und im Job. Wirkt sonst verletzend.'],
 'Broke AF':[4,'Alltag unter Freunden','Junge Leute unter Freunden, im Chat und im Alltag.','Bei Fremden, Älteren und im Job. „AF“ ist ein verkürzter Kraftausdruck.'],
 'Resting Brunch Face':[3,'Café & Brunch','Großstädter beim Brunch, im Café und auf Instagram.','Kaum Risiko. Nur nicht zu frech gegenüber dem Personal.'],
 'Maxxing Out':[4,'Social Media','Gen Z und Wellness-Influencer, TikTok und YouTube.','Bei Älteren und im Job. „-maxxing“ kommt teils aus problematischen Online-Foren.'],
 'Unc Status':[3,'Alle Generationen','Alle, die sich über das Älterwerden lustig machen. „Unc“ selbst ist Gen-Z-Slang.','„Unc“ nicht zu Älteren sagen, die das nicht witzig finden.'],
 'Slopaganda':[2,'Medien & Netz','Journalisten, Netzkritiker und alle, die Fakes prüfen.','Den Begriff „Slopaganda“ nur, wenn das Gegenüber ihn kennt.'],
 'Beige Flag Bingo':[3,'Dating-Talk','Gen Z und Millennials, beim Reden über Dates.','Nicht direkt über das Date selbst, das kann kränken.'],
 'Canon Event':[4,'Gen Z · Memes','Gen Z, aus Memes zum Film „Spider-Verse“.','Bei ernsten Erlebnissen und bei Leuten, die das Meme nicht kennen.'],
 'Cortisol-Coded':[3,'Büro-Gen-Z','Gen Z und Millennials im Arbeitsalltag.','In der Mail an die Chefin oder beim Kunden.'],
 'Main Character Energy':[4,'Gen Z · TikTok','Gen Z und TikTok, mit Augenzwinkern.','Als ernste Kritik an jemandem, das wirkt schnell gemein.'],
 'Dingsbums Deluxe':[3,'Alltag','Normale Leute im Alltag, je nach Land unterschiedlich.','Wörter mit UK/US-Hinweis nur dort verwenden, wo sie üblich sind.'],
 'Vice Vibes':[4,'Gaming-Szene','Gamer im Voice-Chat, in Lobbys und auf Twitch.','Außerhalb des Gamings und bei Leuten, die nicht zocken.'],
 'For Pete’s Sake!':[3,'Indie-Szene UK','Britische Indie-Fans, Bands und Konzertgänger.','Bei Amerikanern ist manches unbekannt, im Job zu salopp.'],
 'Miami Vibes':[4,'Miami · Spanglish','Latinos in Miami, besonders kubanische Community.','Außerhalb Miamis versteht man es oft nicht; nicht als Akzent-Imitation einsetzen.'],
 'Whimsy':[2,'Britisch-altmodisch','Ältere Briten oder Leute, die bewusst charmant-altmodisch klingen.','Ernst gemeint bei Jüngeren, dort wirkt es verstaubt.'],
 'Group Chat Chaos':[4,'Chat-Sprache','Alle unter 40 im Gruppenchat, in DMs und Kommentaren.','In E-Mails, Bewerbungen und gegenüber Vorgesetzten.'],
 'Airport Mode':[2,'Reisen','Reisende, Flughafen- und Hotelpersonal.','Kaum Risiko, das ist höfliches Alltagsenglisch.'],
 'Festival Szn':[4,'Festival-Szene','Junge Festivalgänger, vor allem in UK.','Im Job und bei Leuten, die nie auf Festivals gehen.'],
 'Situationship':[3,'Dating-Talk','Gen Z und Millennials beim Reden über Beziehungen.','Nicht beim ernsten Beziehungsgespräch mit der Person selbst.'],
 'Aussie Aussie Aussie':[3,'Australien','Australier im Alltag.','In UK und USA oft unverständlich. Nicht als Aussie-Imitation einsetzen.']
}
const usageAvoidRude='Nur unter guten Freunden. Nie im Job, bei Fremden, Älteren oder Kindern.'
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
 const region=o[0]||n.region||p[0],tone=o[1]||n.tone||p[1],fresh=typeof ultraNew!=='undefined'&&ultraNew.has(id)?'new':o[2]||n.fresh||p[2]
 const sc=usageScenes[topics[c.t]]||[3,'','',''],level=tone==='rude'?5:tone==='work'&&sc[0]>2?2:fresh==='old'&&sc[0]>3?3:sc[0]
 return {region:usageRegions[region],tone:usageTones[tone],fresh:usageFresh[fresh],situation:p[3],note:o[3]||n.note||'',level,scene:sc[1],who:sc[2],avoid:tone==='rude'?usageAvoidRude:sc[3]}
}
function usageBox(id){
 const u=usageOf(id);if(!u)return ''
 const chip=([e,t])=>`<span class="uChip"><i aria-hidden="true">${e}</i>${t}</span>`
 const meter=`<span class="uLevel" data-level="${u.level}"><span class="uDots" role="img" aria-label="Stilebene ${u.level} von 5, von formell bis derb">${[1,2,3,4,5].map(n=>'<i'+(n<=u.level?' class="on"':'')+'></i>').join('')}</span><b>${usageLevels[u.level-1]}</b></span>`
 return `<details class="usageBox"><summary><span class="uLabel">Wann sagt man das?</span><span class="uChips">${meter}${u.scene?chip(['👥',u.scene]):''}${chip(u.region)}</span></summary><dl class="uFacts">
<dt>Ton</dt><dd>${chip(u.tone)} ${chip(u.fresh)}</dd>
${u.who?'<dt>Wer sagt das?</dt><dd>'+u.who+'</dd>':''}<dt>Passt gut</dt><dd>${u.situation}${u.note?' '+u.note:''}</dd>
${u.avoid?'<dt>Besser vermeiden</dt><dd class="uAvoid">'+u.avoid+'</dd>':''}</dl></details>`
}

// 5.83: Zweitbedeutungen und Warnhinweise aus der Übersetzungsprüfung; erscheinen nach dem Antworten unter der Lösung
const cardHints={
 67:"auch: Warte kurz! / Bleib dran!",
 73:"bei Personen (UK): durchdrehen, nicht mehr klarkommen",
 159:"NYC-Slang für einen engen Freund; „son“ allein ist meist Anrede („Yo, son!“)",
 170:"Achtung: in Gen-Z-Sprache ist „a dub“ meist ein Sieg (W)",
 191:"auch: gefälscht, erfunden",
 202:"als Befehl an jemanden auch: Hau ab!",
 215:"„wrap up“ kann auch „abschließen“ heißen",
 433:"kurz für off-licence: Laden für Alkohol zum Mitnehmen",
 466:"UK-Slang, auch für den Chef",
 724:"oft spöttisch: der typische Muckibuden-Typ",
 726:"abwertend für Frauen, die nur Ausdauer trainieren",
 757:"als Adjektiv: außer Haus, nicht im Büro",
 778:"wörtlich: Feueralarmübung",
 787:"auch: (einen Termin) nach hinten verschieben",
 827:"auch: (betrunken) wegpennen",
 904:"kann auch heißen: zu wenig Bargeld dabei",
 1457:"„on the hook“ heißt sonst: dafür geradestehen müssen",
 2038:"als Slang auch: Coolness, Stil",
 2047:"scherzhaft für ein nutzloses, schweres Gerät",
 2048:"scherzhaft für ein Gerät, das nicht mehr funktioniert",
 2052:"in UK: trägerloses Bandeau-Top",
 2066:"meist in „hit the sack“; „get the sack“ heißt gefeuert werden",
 2074:"meist aber: eine attraktive Person",
 2088:"Achtung: in UK und USA ein String-Tanga",
 2095:"sonst: Betrüger, Fremdgeher",
 2096:"sonst meist: Mülltonnen",
 2097:"Grundbedeutung: Deckel",
 2103:"nicht verwechseln mit „duds“ = Blindgänger, Nieten",
 2144:"kurz für dinner jacket; sonst: Discjockey",
 2151:"in UK meist: selbstgedrehte Zigarette",
 2160:"auch: BH-Polster",
 2164:"Grundbedeutung: Teppich, Vorleger",
 2169:"auch: Würstchen (UK) und, vor allem bei Jüngeren, ein Kracher-Song",
 2200:"sonst: Gummi; UK auch Radiergummi, US salopp Kondom",
 2214:"Grundbedeutung: Quietscheentchen",
 2249:"meint Aussie Rules oder Rugby League; in UK: Fußball",
 2279:"auch: noch eine Runde spielen",
 2290:"auch: aufkreuzen; „Roll up, roll up!“ = Hereinspaziert!",
 2575:"Meme-Ruf ohne feste Bedeutung",
 2591:"im Spiel: mich zum Sieg tragen",
 2595:"auch: Auf keinen Fall!"
}
function hintLine(id){return cardHints[id]?'<p class="cardHint">'+cardHints[id]+'</p>':''}
