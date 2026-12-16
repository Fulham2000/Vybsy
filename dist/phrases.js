const topics=['Alright, mate?','Bot Banter','Get In!','Binge Mode','No Cap','Yo, What’s Good?','Totally Rad!','Ho Ho Nope!','Adulting 101','It’s Giving','Aura Points','Flirt Mode','Tinder Talk','Bumble Buzz']
const topicHints=['London','KI im Alltag','Fußball','Streaming','Modewörter','Bronx · New York','Die 80er','Weihnachten · Bad Santa','Gen Y · Millennials','Gen Z','Gen Alpha','Dating & Flirten','Profile & Matches','Chats & Eisbrecher']
const bank=`Fancy a cuppa?|Lust auf einen Tee?|Fancy a cuppa before we head out?
I’m knackered.|Ich bin total platt.|I’m knackered after that shift.
Cheers, mate!|Danke, Kumpel!|You saved me a seat? Cheers, mate!
I’m skint.|Ich bin gerade pleite.|No dinner out for me. I’m skint.
That’s a rip-off.|Das ist Abzocke.|Nine quid for a coffee? That’s a rip-off.
Give us a bell.|Ruf mich mal an.|Give us a bell when you get to Soho.
I’m chuffed.|Ich freu mich riesig.|I’m chuffed we got tickets.
You’re having a laugh!|Das ist doch nicht dein Ernst!|Another two hours? You’re having a laugh!
I’ll pop round.|Ich komm kurz vorbei.|I’ll pop round after work.
Not my cup of tea.|Nicht so mein Ding.|Clubbing? Not my cup of tea.
Just prompt it.|Gib der KI einfach eine Anweisung.|Need a title? Just prompt it.
It made that up.|Das hat die KI erfunden.|I checked the quote. It made that up.
That sounds so AI.|Das klingt total nach KI.|Read that intro again. That sounds so AI.
It’s hallucinating.|Die KI erfindet gerade Fakten.|That book doesn’t exist. It’s hallucinating.
Run it through AI.|Lass das von einer KI prüfen.|Run it through AI before you send it.
Tweak the prompt.|Pass die Eingabe etwas an.|Tweak the prompt to get a shorter answer.
It nailed the tone.|Die KI hat den Ton genau getroffen.|That sounds just like me. It nailed the tone.
I hit the limit.|Mein Kontingent ist aufgebraucht.|I hit the limit after ten images.
That’s AI slop.|Das ist liebloser KI-Müll.|Another fake video? That’s AI slop.
I’m vibe coding.|Ich programmiere per KI nach Gefühl.|I’m vibe coding a little game tonight.
What a screamer!|Was für ein Traumtor!|Straight into the top corner. What a screamer!
We got battered.|Wir haben eine Klatsche bekommen.|We got battered five nil.
He bottled it.|Er hat die Nerven verloren.|He bottled it at the penalty spot.
That’s a sitter.|Den muss man machen.|An open goal from two metres? That’s a sitter.
We nicked it.|Wir haben den Sieg noch ergattert.|We nicked it in stoppage time.
Park the bus.|Hinten alles dichtmachen.|One goal up and they park the bus.
The ref’s blind!|Der Schiri ist blind!|How was that not a foul? The ref’s blind!
She’s on fire.|Sie ist in Topform.|Three goals already. She’s on fire.
We’re going up!|Wir steigen auf!|That win seals it. We’re going up!
What a save!|Was für eine Parade!|The keeper got a hand to it. What a save!
One more episode.|Noch eine Folge.|One more episode before bed?
I binged it.|Ich hab alles am Stück geschaut.|I binged it over the weekend.
No spoilers!|Verrat nichts!|I haven’t seen the finale. No spoilers!
It’s a slow burn.|Es kommt langsam in Fahrt.|Give it time. It’s a slow burn.
I’m hooked.|Ich bin total gefesselt.|Two episodes in and I’m hooked.
Skip the intro.|Überspring den Vorspann.|Grab the remote and skip the intro.
It just dropped.|Das ist gerade erschienen.|The new season? It just dropped.
What a cliffhanger!|Was für ein spannendes offenes Ende!|How can they stop there? What a cliffhanger!
It’s buffering.|Das Video lädt gerade nach.|Hang on, it’s buffering again.
It lived up to the hype.|Es hat die hohen Erwartungen erfüllt.|Everyone loved the show and it lived up to the hype.
No cap.|Ohne Witz.|That was my best run ever, no cap.
That’s cringe.|Das ist zum Fremdschämen.|He sent that to everyone? That’s cringe.
I’m low-key excited.|Ich freu mich insgeheim.|I’m low-key excited about Monday.
That’s a flex.|Damit gibst du ganz schön an.|A private cinema? That’s a flex.
It’s giving summer.|Das hat Sommervibes.|That yellow jacket? It’s giving summer.
That’s sus.|Das ist verdächtig.|She deleted the chat? That’s sus.
Let him cook.|Lass ihn mal machen.|His idea sounds wild, but let him cook.
I’m cooked.|Ich bin erledigt.|I forgot the exam was today. I’m cooked.
That’s mid.|Das ist eher mittelmäßig.|That’s mid for such an expensive burger.
She ate.|Sie hat richtig abgeliefert.|Did you see her dance? She ate.`.split('\n').map((s,i)=>({i,t:Math.floor(i/10),a:s.split('|')}))

// Append only: existing learning records refer to numeric IDs.
bank.push({i:bank.length,t:0,a:["You alright?", "Na, wie geht’s?", "You alright, mate? Long time no see."]})
bank.push({i:bank.length,t:0,a:["I’m gutted.", "Ich bin echt enttäuscht.", "I’m gutted we missed the gig."]})
bank.push({i:bank.length,t:0,a:["It’s chucking it down.", "Es schüttet wie aus Eimern.", "Grab a brolly, it’s chucking it down."]})
bank.push({i:bank.length,t:0,a:["My shout.", "Die Runde geht auf mich.", "Put your wallet away. My shout."]})
bank.push({i:bank.length,t:0,a:["I’m easy.", "Mir ist beides recht.", "Pizza or curry? I’m easy."]})
bank.push({i:bank.length,t:0,a:["Mind the gap.", "Pass auf die Lücke auf.", "Mind the gap as you get off."]})
bank.push({i:bank.length,t:0,a:["That’s dodgy.", "Das ist nicht ganz geheuer.", "A cab with no plates? That’s dodgy."]})
bank.push({i:bank.length,t:0,a:["I’m peckish.", "Ich hab ein bisschen Hunger.", "I’m peckish. Got any crisps?"]})
bank.push({i:bank.length,t:0,a:["What a faff!", "Was für ein Aufwand!", "Three forms for one ticket? What a faff!"]})
bank.push({i:bank.length,t:0,a:["It’s rammed.", "Es ist brechend voll.", "Let’s try another pub. It’s rammed."]})
bank.push({i:bank.length,t:0,a:["I’ll give it a miss.", "Ich lass das heute aus.", "Karaoke? I’ll give it a miss."]})
bank.push({i:bank.length,t:0,a:["That’s a bargain.", "Das ist ein Schnäppchen.", "Two quid for both? That’s a bargain."]})
bank.push({i:bank.length,t:0,a:["I’m off.", "Ich bin dann mal weg.", "I’m off. See you tomorrow!"]})
bank.push({i:bank.length,t:0,a:["Fancy a pint?", "Lust auf ein Bier?", "Fancy a pint after work?"]})
bank.push({i:bank.length,t:0,a:["Don’t take the mick.", "Mach dich nicht über mich lustig.", "Don’t take the mick out of my hat."]})
bank.push({i:bank.length,t:0,a:["I’m running late.", "Ich bin spät dran.", "Start without me, I’m running late."]})
bank.push({i:bank.length,t:0,a:["It’s round the corner.", "Das ist gleich um die Ecke.", "You can walk. It’s round the corner."]})
bank.push({i:bank.length,t:0,a:["Hold tight.", "Halt dich gut fest.", "Hold tight, this bus takes corners fast."]})
bank.push({i:bank.length,t:0,a:["Let’s grab a bite.", "Lass uns kurz was essen.", "Let’s grab a bite before the show."]})
bank.push({i:bank.length,t:0,a:["That’s well good.", "Das ist richtig gut.", "You made this yourself? That’s well good."]})
bank.push({i:bank.length,t:1,a:["Feed it more context.", "Gib der KI mehr Hintergrundinfos.", "Feed it more context about your audience."]})
bank.push({i:bank.length,t:1,a:["It’s stuck in a loop.", "Es dreht sich im Kreis.", "Same reply again. It’s stuck in a loop."]})
bank.push({i:bank.length,t:1,a:["Start a fresh chat.", "Mach einen neuen Chat auf.", "Start a fresh chat for the next topic."]})
bank.push({i:bank.length,t:1,a:["It lost the plot.", "Es hat den Faden verloren.", "Halfway through the story it lost the plot."]})
bank.push({i:bank.length,t:1,a:["Give it a shot.", "Probier’s einfach aus.", "Never used a chatbot? Give it a shot."]})
bank.push({i:bank.length,t:1,a:["It’s way off.", "Das liegt völlig daneben.", "Check that estimate. It’s way off."]})
bank.push({i:bank.length,t:1,a:["Make it punchier.", "Formulier das knackiger.", "The headline feels flat. Make it punchier."]})
bank.push({i:bank.length,t:1,a:["Cut the fluff.", "Lass das Geschwafel weg.", "Cut the fluff and give me the facts."]})
bank.push({i:bank.length,t:1,a:["It’s a bit robotic.", "Es klingt etwas mechanisch.", "I like the draft, but it’s a bit robotic."]})
bank.push({i:bank.length,t:1,a:["Try a different model.", "Probier ein anderes Modell.", "For maths, try a different model."]})
bank.push({i:bank.length,t:1,a:["It timed out.", "Die Zeit für die Anfrage ist abgelaufen.", "I waited for a reply but it timed out."]})
bank.push({i:bank.length,t:1,a:["Give me the gist.", "Gib mir das Wichtigste in Kürze.", "Give me the gist of this report."]})
bank.push({i:bank.length,t:1,a:["It’s still thinking.", "Es rechnet noch.", "Wait a second, it’s still thinking."]})
bank.push({i:bank.length,t:1,a:["Can you fact-check this?", "Kannst du die Fakten prüfen?", "Can you fact-check this before I post it?"]})
bank.push({i:bank.length,t:1,a:["It’s a game changer.", "Das verändert alles.", "For our tiny team it’s a game changer."]})
bank.push({i:bank.length,t:1,a:["I’m out of credits.", "Meine Credits sind aufgebraucht.", "I can’t generate another clip. I’m out of credits."]})
bank.push({i:bank.length,t:1,a:["It butchered my name.", "Es hat meinen Namen verhunzt.", "The voice sounded great but it butchered my name."]})
bank.push({i:bank.length,t:1,a:["Talk me through it.", "Erklär mir das Schritt für Schritt.", "I’m new to this. Talk me through it."]})
bank.push({i:bank.length,t:1,a:["Let’s fine-tune it.", "Lass uns noch am Feinschliff arbeiten.", "The first draft works. Let’s fine-tune it."]})
bank.push({i:bank.length,t:1,a:["That’s a deepfake.", "Das ist eine KI-Fälschung.", "Look at the lips. That’s a deepfake."]})
bank.push({i:bank.length,t:2,a:["Man on!", "Hinter dir ist ein Gegner!", "Man on! Pass it back!"]})
bank.push({i:bank.length,t:2,a:["What a nutmeg!", "Was für ein Beinschuss!", "Right through his legs. What a nutmeg!"]})
bank.push({i:bank.length,t:2,a:["That’s a dive.", "Das ist eine Schwalbe.", "Nobody touched him. That’s a dive."]})
bank.push({i:bank.length,t:2,a:["He’s offside.", "Er steht im Abseits.", "Don’t celebrate yet. He’s offside."]})
bank.push({i:bank.length,t:2,a:["We kept a clean sheet.", "Wir haben zu null gespielt.", "We kept a clean sheet at home."]})
bank.push({i:bank.length,t:2,a:["Hit it!", "Zieh ab!", "You’ve got space. Hit it!"]})
bank.push({i:bank.length,t:2,a:["Square it!", "Spiel quer!", "I’m free in the middle. Square it!"]})
bank.push({i:bank.length,t:2,a:["We’re level.", "Es steht unentschieden.", "Two each. We’re level."]})
bank.push({i:bank.length,t:2,a:["He’s been sent off.", "Er ist vom Platz geflogen.", "A second yellow and he’s been sent off."]})
bank.push({i:bank.length,t:2,a:["What a howler!", "Was für ein Patzer!", "The keeper dropped it. What a howler!"]})
bank.push({i:bank.length,t:2,a:["Top bins!", "Genau in den Winkel!", "She curls it in. Top bins!"]})
bank.push({i:bank.length,t:2,a:["We’re down to ten.", "Wir sind nur noch zu zehnt.", "After that red card we’re down to ten."]})
bank.push({i:bank.length,t:2,a:["It hit the woodwork.", "Der Ball ging ans Aluminium.", "So close! It hit the woodwork."]})
bank.push({i:bank.length,t:2,a:["That’s a pen.", "Das ist ein Elfer.", "He tripped her in the box. That’s a pen."]})
bank.push({i:bank.length,t:2,a:["He’s clear through.", "Er ist frei durch.", "Only the keeper left. He’s clear through."]})
bank.push({i:bank.length,t:2,a:["We’re playing away.", "Wir spielen auswärts.", "We’re playing away at Fulham today."]})
bank.push({i:bank.length,t:2,a:["What a comeback!", "Was für eine Aufholjagd!", "From three down to four up. What a comeback!"]})
bank.push({i:bank.length,t:2,a:["We’re through!", "Wir sind weiter!", "We’re through to the next round!"]})
bank.push({i:bank.length,t:2,a:["She bagged a brace.", "Sie hat einen Doppelpack erzielt.", "She bagged a brace before half-time."]})
bank.push({i:bank.length,t:2,a:["Blow the whistle!", "Pfeif ab!", "Time’s up, ref. Blow the whistle!"]})
bank.push({i:bank.length,t:3,a:["What’s on tonight?", "Was läuft heute Abend?", "Got the remote? What’s on tonight?"]})
bank.push({i:bank.length,t:3,a:["I’m all caught up.", "Ich bin auf dem neuesten Stand.", "I’ve seen every episode. I’m all caught up."]})
bank.push({i:bank.length,t:3,a:["Put the subtitles on.", "Mach die Untertitel an.", "I can’t hear a thing. Put the subtitles on."]})
bank.push({i:bank.length,t:3,a:["Who’s in it?", "Wer spielt da mit?", "A new comedy? Who’s in it?"]})
bank.push({i:bank.length,t:3,a:["It got cancelled.", "Die Serie wurde abgesetzt.", "It got cancelled after one season."]})
bank.push({i:bank.length,t:3,a:["They renewed it.", "Die Serie geht in eine weitere Staffel.", "Good news! They renewed it for season four."]})
bank.push({i:bank.length,t:3,a:["That twist got me.", "Die Wendung hat mich überrascht.", "I thought I knew the ending. That twist got me."]})
bank.push({i:bank.length,t:3,a:["It’s a must-watch.", "Das muss man gesehen haben.", "If you like thrillers, it’s a must-watch."]})
bank.push({i:bank.length,t:3,a:["It dragged on.", "Es hat sich hingezogen.", "The finale was long and it dragged on."]})
bank.push({i:bank.length,t:3,a:["I zoned out.", "Ich hab abgeschaltet.", "Who’s that guy? I zoned out for a minute."]})
bank.push({i:bank.length,t:3,a:["Go back a bit.", "Spul ein Stück zurück.", "I missed that line. Go back a bit."]})
bank.push({i:bank.length,t:3,a:["It’s a spin-off.", "Das ist ein Ableger.", "It’s a spin-off about the detective’s sister."]})
bank.push({i:bank.length,t:3,a:["I’m halfway through.", "Ich bin bei der Hälfte.", "I’m halfway through season two."]})
bank.push({i:bank.length,t:3,a:["It’s not out yet.", "Das ist noch nicht erschienen.", "Don’t search for it. It’s not out yet."]})
bank.push({i:bank.length,t:3,a:["It’s paywalled.", "Dafür muss man extra zahlen.", "The preview is free but the rest is paywalled."]})
bank.push({i:bank.length,t:3,a:["The stream froze.", "Der Stream ist hängen geblieben.", "The stream froze just before the goal."]})
bank.push({i:bank.length,t:3,a:["It’s dubbed.", "Das ist synchronisiert.", "It’s dubbed into German."]})
bank.push({i:bank.length,t:3,a:["I called it!", "Ich hab’s vorhergesagt!", "The butler did it. I called it!"]})
bank.push({i:bank.length,t:3,a:["It’s worth a rewatch.", "Nochmal anschauen lohnt sich.", "You missed so many clues. It’s worth a rewatch."]})
bank.push({i:bank.length,t:3,a:["It went downhill.", "Es wurde immer schlechter.", "After season one it went downhill."]})
bank.push({i:bank.length,t:4,a:["That hits different.", "Das fühlt sich ganz besonders an.", "That song hits different live."]})
bank.push({i:bank.length,t:4,a:["Say less.", "Schon verstanden.", "You need a lift? Say less."]})
bank.push({i:bank.length,t:4,a:["It’s giving me the ick.", "Das turnt mich ab.", "He keeps bragging. It’s giving me the ick."]})
bank.push({i:bank.length,t:4,a:["That’s a red flag.", "Das ist ein Warnsignal.", "They want your password? That’s a red flag."]})
bank.push({i:bank.length,t:4,a:["Big mood.", "Das fühl ich total.", "A nap instead of a party? Big mood."]})
bank.push({i:bank.length,t:4,a:["I’m here for it.", "Das feiere ich.", "A disco revival? I’m here for it."]})
bank.push({i:bank.length,t:4,a:["He ghosted me.", "Er hat sich plötzlich nicht mehr gemeldet.", "We had one date and then he ghosted me."]})
bank.push({i:bank.length,t:4,a:["She’s the GOAT.", "Sie ist die Größte aller Zeiten.", "Look at those records. She’s the GOAT."]})
bank.push({i:bank.length,t:4,a:["That’s a hot take.", "Das ist eine gewagte Meinung.", "You hate weekends? That’s a hot take."]})
bank.push({i:bank.length,t:4,a:["Living rent-free.", "Geht mir nicht mehr aus dem Kopf.", "That tune is living rent-free in my head."]})
bank.push({i:bank.length,t:4,a:["Touch grass.", "Geh mal wieder raus ins echte Leben.", "You’ve been arguing online all day. Touch grass."]})
bank.push({i:bank.length,t:4,a:["That’s a vibe.", "Das hat eine richtig gute Stimmung.", "Candles and jazz? That’s a vibe."]})
bank.push({i:bank.length,t:4,a:["I’m obsessed.", "Ich bin total begeistert davon.", "These shoes! I’m obsessed."]})
bank.push({i:bank.length,t:4,a:["He’s got rizz.", "Er hat Charme beim Flirten.", "He got her number already. He’s got rizz."]})
bank.push({i:bank.length,t:4,a:["That’s a glow-up.", "Was für eine positive Verwandlung!", "Look at your new room. That’s a glow-up."]})
bank.push({i:bank.length,t:4,a:["Plot twist!", "Überraschende Wendung!", "Plot twist! I actually liked the job."]})
bank.push({i:bank.length,t:4,a:["It’s giving main character.", "Das hat Hauptfigur-Energie.", "That entrance! It’s giving main character."]})
bank.push({i:bank.length,t:4,a:["I’m locked in.", "Ich bin voll konzentriert.", "Don’t distract me. I’m locked in."]})
bank.push({i:bank.length,t:4,a:["That’s my Roman Empire.", "Daran muss ich ständig denken.", "That missed penalty? That’s my Roman Empire."]})
bank.push({i:bank.length,t:4,a:["It’s a canon event.", "Das gehört wohl zum Erwachsenwerden dazu.", "Your first terrible haircut? It’s a canon event."]})
bank.push({i:bank.length,t:5,a:["Deadass?", "Dein Ernst?", "You walked all the way here? Deadass?"]})
bank.push({i:bank.length,t:5,a:["It’s mad cold.", "Es ist irre kalt.", "Zip up. It’s mad cold on the platform."]})
bank.push({i:bank.length,t:5,a:["I’m tight.", "Ich bin sauer.", "They left without me. I’m tight."]})
bank.push({i:bank.length,t:5,a:["That’s fire.", "Das ist der Hammer.", "You made that beat? That’s fire."]})
bank.push({i:bank.length,t:5,a:["I’m heading uptown.", "Ich fahr Richtung Norden.", "I’m heading uptown on the 4 train."]})
bank.push({i:bank.length,t:5,a:["Meet me at the bodega.", "Triff mich am kleinen Laden um die Ecke.", "Meet me at the bodega after school."]})
bank.push({i:bank.length,t:5,a:["The block is hot.", "Im Viertel ist viel Polizei unterwegs.", "The block is hot with patrol cars tonight."]})
bank.push({i:bank.length,t:5,a:["What’s good?", "Was geht?", "Yo, what’s good? Haven’t seen you in ages."]})
bank.push({i:bank.length,t:5,a:["I got you.", "Ich helf dir.", "Need a hand with those bags? I got you."]})
bank.push({i:bank.length,t:5,a:["That’s my son.", "Das ist mein Kumpel.", "See my best friend over there? That’s my son."]})
bank.push({i:bank.length,t:5,a:["We go way back.", "Wir kennen uns schon ewig.", "We go way back to second grade."]})
bank.push({i:bank.length,t:5,a:["I’m on the stoop.", "Ich sitze auf der Haustreppe.", "Come outside. I’m on the stoop."]})
bank.push({i:bank.length,t:5,a:["It’s brick out.", "Draußen ist es eiskalt.", "Grab your coat. It’s brick out."]})
bank.push({i:bank.length,t:5,a:["You’re bugging.", "Du spinnst doch.", "You want fifty bucks for that? You’re bugging."]})
bank.push({i:bank.length,t:5,a:["Don’t front.", "Tu nicht so.", "Don’t front. I know you love that song."]})
bank.push({i:bank.length,t:5,a:["That’s wack.", "Das ist echt mies.", "They cancelled your set? That’s wack."]})
bank.push({i:bank.length,t:5,a:["I’m good, thanks.", "Nein danke, ich brauch nichts.", "Want another slice? I’m good, thanks."]})
bank.push({i:bank.length,t:5,a:["Let’s bounce.", "Lass uns abhauen.", "It’s getting late. Let’s bounce."]})
bank.push({i:bank.length,t:5,a:["Pull up.", "Komm vorbei.", "We’re at the courts. Pull up."]})
bank.push({i:bank.length,t:5,a:["He’s got bars.", "Er kann richtig gut rappen.", "Listen to that verse. He’s got bars."]})
bank.push({i:bank.length,t:5,a:["That’s a dub.", "Das kannst du vergessen.", "Walking home in this storm? That’s a dub."]})
bank.push({i:bank.length,t:5,a:["I’m outside.", "Ich bin schon vor der Tür.", "Come down, I’m outside."]})
bank.push({i:bank.length,t:5,a:["The train’s packed.", "Die Bahn ist proppenvoll.", "Wait for the next one. The train’s packed."]})
bank.push({i:bank.length,t:5,a:["Let me get a slice.", "Ein Stück Pizza, bitte.", "Let me get a slice to go."]})
bank.push({i:bank.length,t:5,a:["That’s a buck fifty.", "Das kostet einen Dollar fünfzig.", "For the gum? That’s a buck fifty."]})
bank.push({i:bank.length,t:5,a:["You good?", "Alles okay bei dir?", "You look upset. You good?"]})
bank.push({i:bank.length,t:5,a:["Don’t sleep on it.", "Unterschätz das nicht.", "That little spot makes great food. Don’t sleep on it."]})
bank.push({i:bank.length,t:5,a:["I’m out.", "Ich bin weg.", "My train’s here. I’m out."]})
bank.push({i:bank.length,t:5,a:["Cut it out.", "Hör damit auf.", "Quit tapping my chair. Cut it out."]})
bank.push({i:bank.length,t:5,a:["Word up!", "Genau so ist es!", "This neighbourhood needs a park. Word up!"]})
bank.push({i:bank.length,t:6,a:["Totally rad!", "Total genial!", "That skateboard is totally rad!"]})
bank.push({i:bank.length,t:6,a:["Gag me with a spoon!", "Igitt, wie ekelhaft!", "Ketchup on ice cream? Gag me with a spoon!"]})
bank.push({i:bank.length,t:6,a:["Where’s the beef?", "Wo bleibt die Substanz?", "Nice speech, but where’s the beef?"]})
bank.push({i:bank.length,t:6,a:["Take a chill pill.", "Reg dich mal ab.", "It’s just a game. Take a chill pill."]})
bank.push({i:bank.length,t:6,a:["Psych!", "Reingelegt!", "You won a car. Psych!"]})
bank.push({i:bank.length,t:6,a:["Eat my shorts!", "Du kannst mich mal!", "Do your homework for you? Eat my shorts!"]})
bank.push({i:bank.length,t:6,a:["Grody to the max.", "Absolut widerlich.", "Those sweaty socks are grody to the max."]})
bank.push({i:bank.length,t:6,a:["I’m stoked.", "Ich bin voller Vorfreude.", "I’m stoked about the concert."]})
bank.push({i:bank.length,t:6,a:["Don’t have a cow.", "Mach kein Drama draus.", "It’s a tiny scratch. Don’t have a cow."]})
bank.push({i:bank.length,t:6,a:["Catch you later.", "Bis später.", "My ride’s here. Catch you later."]})
bank.push({i:bank.length,t:6,a:["What’s your damage?", "Was ist dein Problem?", "You keep yelling. What’s your damage?"]})
bank.push({i:bank.length,t:6,a:["That’s bogus.", "Das ist unfair.", "Only seniors get tickets? That’s bogus."]})
bank.push({i:bank.length,t:6,a:["Like, totally.", "Ja, voll und ganz.", "Are you coming to the mall? Like, totally."]})
bank.push({i:bank.length,t:6,a:["I’m beat.", "Ich bin völlig fertig.", "We danced all night. I’m beat."]})
bank.push({i:bank.length,t:6,a:["That’s a bummer.", "Das ist echt schade.", "You missed the party? That’s a bummer."]})
bank.push({i:bank.length,t:6,a:["Get real!", "Bleib mal realistisch!", "A million dollars by Friday? Get real!"]})
bank.push({i:bank.length,t:6,a:["Don’t be a square.", "Sei kein Spießer.", "Come dance. Don’t be a square."]})
bank.push({i:bank.length,t:6,a:["She’s a total airhead.", "Sie ist ein echter Hohlkopf.", "He was rude and said she’s a total airhead."]})
bank.push({i:bank.length,t:6,a:["He’s a hunk.", "Er ist ein attraktiver Typ.", "That guy on the poster? He’s a hunk."]})
bank.push({i:bank.length,t:6,a:["I’m totally buggin’.", "Ich dreh gerade durch.", "I lost my tickets. I’m totally buggin’."]})
bank.push({i:bank.length,t:6,a:["It’s a blast.", "Das macht riesig Spaß.", "Try the new arcade. It’s a blast."]})
bank.push({i:bank.length,t:6,a:["Give me five!", "Schlag ein!", "You got the job! Give me five!"]})
bank.push({i:bank.length,t:6,a:["Hit the road.", "Mach dich auf den Weg.", "Time to hit the road before dark."]})
bank.push({i:bank.length,t:6,a:["Tape it for me.", "Nimm das für mich auf Kassette auf.", "I’ll miss the show. Tape it for me."]})
bank.push({i:bank.length,t:6,a:["Crank it up!", "Dreh lauter!", "That’s my favourite song. Crank it up!"]})
bank.push({i:bank.length,t:6,a:["I made you a mixtape.", "Ich hab dir eine Musikkassette zusammengestellt.", "I made you a mixtape for the trip."]})
bank.push({i:bank.length,t:6,a:["Let’s hit the mall.", "Lass uns ins Einkaufszentrum gehen.", "School’s out. Let’s hit the mall."]})
bank.push({i:bank.length,t:6,a:["That’s gnarly.", "Das ist echt heftig.", "Look at that huge wave. That’s gnarly."]})
bank.push({i:bank.length,t:6,a:["No can do.", "Geht leider nicht.", "Friday night? No can do."]})
bank.push({i:bank.length,t:6,a:["Keep it down.", "Seid mal leiser.", "Keep it down. My parents are asleep."]})
bank.push({i:bank.length,t:7,a:["Happy Crimbo!", "Frohe Weihnachten!", "Happy Crimbo, mate! See you in January."]})
bank.push({i:bank.length,t:7,a:["I’m feeling festive.", "Ich bin in Weihnachtsstimmung.", "Put on the fairy lights. I’m feeling festive."]})
bank.push({i:bank.length,t:7,a:["Bah, humbug!", "Ach, Weihnachtsquatsch!", "Another Christmas playlist? Bah, humbug!"]})
bank.push({i:bank.length,t:7,a:["I’m on the naughty list.", "Ich steh auf der Liste der Unartigen.", "I ate Santa’s cookies. I’m on the naughty list."]})
bank.push({i:bank.length,t:7,a:["Santa’s running late.", "Der Weihnachtsmann ist spät dran.", "No presents yet? Santa’s running late."]})
bank.push({i:bank.length,t:7,a:["I’m all wrapped up.", "Ich bin dick eingemummelt.", "Scarf, gloves, two coats. I’m all wrapped up."]})
bank.push({i:bank.length,t:7,a:["Who did you get for Secret Santa?", "Wen hast du beim Wichteln gezogen?", "Who did you get for Secret Santa at work?"]})
bank.push({i:bank.length,t:7,a:["I drew my boss.", "Ich hab meinen Chef gezogen.", "Of all the names in the hat, I drew my boss."]})
bank.push({i:bank.length,t:7,a:["I’m regifting it.", "Ich verschenke das Geschenk weiter.", "Another scented candle? I’m regifting it."]})
bank.push({i:bank.length,t:7,a:["Keep the receipt.", "Heb den Kassenzettel auf.", "I’m guessing his size. Keep the receipt."]})
bank.push({i:bank.length,t:7,a:["It’s a stocking filler.", "Das ist ein kleines Zusatzgeschenk.", "It’s a stocking filler, not the main present."]})
bank.push({i:bank.length,t:7,a:["I went a bit overboard.", "Ich hab’s etwas übertrieben.", "Six trees in one flat? I went a bit overboard."]})
bank.push({i:bank.length,t:7,a:["Let’s deck the halls!", "Lasst uns weihnachtlich dekorieren!", "Grab the tinsel. Let’s deck the halls!"]})
bank.push({i:bank.length,t:7,a:["The tree’s wonky.", "Der Baum steht schief.", "The tree’s wonky. Can you straighten it?"]})
bank.push({i:bank.length,t:7,a:["The lights are all tangled up.", "Die Lichterkette ist total verknotet.", "The lights are all tangled up again."]})
bank.push({i:bank.length,t:7,a:["Stick a bow on it.", "Mach einfach eine Schleife drauf.", "No wrapping paper? Stick a bow on it."]})
bank.push({i:bank.length,t:7,a:["Hands off the presents!", "Finger weg von den Geschenken!", "It’s only December tenth. Hands off the presents!"]})
bank.push({i:bank.length,t:7,a:["Fancy a mince pie?", "Lust auf ein weihnachtliches Früchteküchlein?", "Fancy a mince pie with your tea?"]})
bank.push({i:bank.length,t:7,a:["Pass the gravy.", "Reich mal die Bratensoße rüber.", "Pass the gravy, my turkey’s a bit dry."]})
bank.push({i:bank.length,t:7,a:["I’m stuffed.", "Ich bin pappsatt.", "No more roast potatoes. I’m stuffed."]})
bank.push({i:bank.length,t:7,a:["Room for pudding?", "Passt noch Nachtisch rein?", "Room for pudding or shall I save you some?"]})
bank.push({i:bank.length,t:7,a:["The turkey’s toast.", "Der Truthahn ist hinüber.", "Is that smoke? The turkey’s toast."]})
bank.push({i:bank.length,t:7,a:["I’m in a food coma.", "Ich bin nach dem Essen völlig erledigt.", "I’m in a food coma. Save me a spot on the sofa."]})
bank.push({i:bank.length,t:7,a:["Who spiked the eggnog?", "Wer hat Alkohol in den Eierpunsch gekippt?", "That tastes like rum. Who spiked the eggnog?"]})
bank.push({i:bank.length,t:7,a:["Save me some leftovers.", "Heb mir was von den Resten auf.", "I’m working late. Save me some leftovers."]})
bank.push({i:bank.length,t:7,a:["Any chance of a white Christmas?", "Gibt’s vielleicht Schnee zu Weihnachten?", "Any chance of a white Christmas this year?"]})
bank.push({i:bank.length,t:7,a:["It’s snowing like crazy.", "Es schneit wie verrückt.", "Forget the car. It’s snowing like crazy."]})
bank.push({i:bank.length,t:7,a:["We’re snowed in.", "Wir sind eingeschneit.", "We’re snowed in. The road is completely blocked."]})
bank.push({i:bank.length,t:7,a:["See you on Boxing Day!", "Bis zum zweiten Weihnachtstag!", "I’m with Mum on the 25th. See you on Boxing Day!"]})
bank.push({i:bank.length,t:7,a:["I’m all Christmased out.", "Ich hab erst mal genug von Weihnachten.", "After five parties, I’m all Christmased out."]})
bank.push({i:bank.length,t:8,a:["Adulting is hard.", "Erwachsensein ist anstrengend.", "Another bill? Adulting is hard."]})
bank.push({i:bank.length,t:8,a:["I’ve got FOMO.", "Ich hab Angst, was zu verpassen.", "Everyone’s out and I’ve got FOMO."]})
bank.push({i:bank.length,t:8,a:["Pics or it didn’t happen.", "Ohne Foto glaub ich dir das nicht.", "You met Beyoncé? Pics or it didn’t happen."]})
bank.push({i:bank.length,t:8,a:["Throwback Thursday", "Donnerstags alte Erinnerungen posten", "Throwback Thursday! Here’s my first flat."]})
bank.push({i:bank.length,t:8,a:["I can’t even.", "Mir fehlen die Worte.", "That puppy in a bow tie! I can’t even."]})
bank.push({i:bank.length,t:8,a:["Sorry not sorry.", "Tut mir kein bisschen leid.", "I took the last slice. Sorry not sorry."]})
bank.push({i:bank.length,t:8,a:["I need a digital detox.", "Ich brauch eine Auszeit vom Bildschirm.", "I need a digital detox this weekend."]})
bank.push({i:bank.length,t:8,a:["That’s so random.", "Das kommt ja völlig aus dem Nichts.", "A penguin at a wedding? That’s so random."]})
bank.push({i:bank.length,t:8,a:["Epic fail.", "Voll daneben.", "I sent it to the wrong group. Epic fail."]})
bank.push({i:bank.length,t:8,a:["Nailed it!", "Perfekt hingekriegt!", "First try and I nailed it!"]})
bank.push({i:bank.length,t:8,a:["That’s awkward.", "Das ist unangenehm.", "We both wore the same suit. That’s awkward."]})
bank.push({i:bank.length,t:8,a:["Living my best life.", "Ich genieße mein Leben in vollen Zügen.", "Beach, book, coffee. Living my best life."]})
bank.push({i:bank.length,t:8,a:["I’m broke AF.", "Ich bin verdammt pleite.", "Rent just went out. I’m broke AF."]})
bank.push({i:bank.length,t:8,a:["BRB.", "Bin gleich zurück.", "BRB, the doorbell just rang."]})
bank.push({i:bank.length,t:8,a:["Too much information!", "So genau wollte ich das gar nicht wissen!", "Spare me the details. Too much information!"]})
bank.push({i:bank.length,t:8,a:["I’m a foodie.", "Ich begeistere mich für gutes Essen.", "I’m a foodie on a tiny budget."]})
bank.push({i:bank.length,t:8,a:["It’s Insta-worthy.", "Das ist ein Foto für Instagram wert.", "Look at that sunset. It’s Insta-worthy."]})
bank.push({i:bank.length,t:8,a:["Let’s do brunch.", "Lass uns brunchen gehen.", "Let’s do brunch on Sunday."]})
bank.push({i:bank.length,t:8,a:["I’m totally over it.", "Das Thema ist für mich durch.", "That old drama? I’m totally over it."]})
bank.push({i:bank.length,t:8,a:["First-world problems.", "Luxusprobleme.", "My latte’s too foamy. First-world problems."]})
bank.push({i:bank.length,t:8,a:["The struggle is real.", "Das ist echt ein Kampf.", "Getting up on Mondays? The struggle is real."]})
bank.push({i:bank.length,t:8,a:["Cool beans!", "Alles klar, super!", "You booked the table? Cool beans!"]})
bank.push({i:bank.length,t:8,a:["That’s my jam.", "Das ist genau meine Musik.", "Turn it up. That’s my jam."]})
bank.push({i:bank.length,t:8,a:["I’m having a quarter-life crisis.", "Ich stecke in einer Sinnkrise mit Mitte zwanzig.", "I’m 25 and I’m having a quarter-life crisis."]})
bank.push({i:bank.length,t:8,a:["We’re Facebook official.", "Unsere Beziehung ist jetzt auf Facebook offiziell.", "We changed our status. We’re Facebook official."]})
bank.push({i:bank.length,t:8,a:["I’m working on my side hustle.", "Ich bastle an meinem Nebenverdienst.", "After dinner I’m working on my side hustle."]})
bank.push({i:bank.length,t:8,a:["Can I get a plus-one?", "Darf ich jemanden mitbringen?", "Can I get a plus-one for the wedding?"]})
bank.push({i:bank.length,t:8,a:["I need a staycation.", "Ich brauche Urlaub zu Hause.", "No airports this year. I need a staycation."]})
bank.push({i:bank.length,t:8,a:["That’s a humblebrag.", "Das ist versteckte Angeberei.", "Complaining about your third holiday? That’s a humblebrag."]})
bank.push({i:bank.length,t:8,a:["All the feels.", "Gefühle ohne Ende.", "Those graduation photos give me all the feels."]})
bank.push({i:bank.length,t:9,a:["It’s giving chaos.", "Das hat Chaos-Vibes.", "Five alarms and no plan. It’s giving chaos."]})
bank.push({i:bank.length,t:9,a:["I’m in my quiet era.", "Ich hab gerade eine ruhige Phase.", "No parties for me. I’m in my quiet era."]})
bank.push({i:bank.length,t:9,a:["That’s a green flag.", "Das ist ein gutes Zeichen.", "He remembers tiny details. That’s a green flag."]})
bank.push({i:bank.length,t:9,a:["We’re in a situationship.", "Wir haben was Unverbindliches am Laufen.", "We date but there’s no label. We’re in a situationship."]})
bank.push({i:bank.length,t:9,a:["It’s a soft launch.", "Das ist eine vorsichtige Andeutung einer Beziehung.", "She posted just his hand. It’s a soft launch."]})
bank.push({i:bank.length,t:9,a:["He left me on read.", "Er hat meine Nachricht gelesen und nicht geantwortet.", "I asked him twice. He left me on read."]})
bank.push({i:bank.length,t:9,a:["I’m delulu.", "Ich mach mir da was vor.", "I think my crush noticed me. I’m delulu."]})
bank.push({i:bank.length,t:9,a:["It’s the audacity for me.", "Diese Dreistigkeit haut mich um.", "He asked for a tip after that? It’s the audacity for me."]})
bank.push({i:bank.length,t:9,a:["We love to see it.", "So sieht man das gern.", "She finally got promoted. We love to see it."]})
bank.push({i:bank.length,t:9,a:["I’m dead.", "Ich lach mich kaputt.", "That impression! I’m dead."]})
bank.push({i:bank.length,t:9,a:["This lives in my head.", "Das beschäftigt mich ständig.", "That weird advert lives in my head."]})
bank.push({i:bank.length,t:9,a:["It’s not that deep.", "Nimm das nicht so ernst.", "It’s just a meme. It’s not that deep."]})
bank.push({i:bank.length,t:9,a:["Spill the tea.", "Erzähl den neuesten Klatsch.", "You saw them together? Spill the tea."]})
bank.push({i:bank.length,t:9,a:["That’s the tea.", "Genau so sieht’s aus.", "We deserve better. That’s the tea."]})
bank.push({i:bank.length,t:9,a:["I’m just lurking.", "Ich lese nur still mit.", "I’m just lurking in the group chat."]})
bank.push({i:bank.length,t:9,a:["That’s a hard pass.", "Das kommt absolut nicht infrage.", "Camping in January? That’s a hard pass."]})
bank.push({i:bank.length,t:9,a:["I’m taking the L.", "Ich gestehe die Niederlage ein.", "You were right. I’m taking the L."]})
bank.push({i:bank.length,t:9,a:["Big W.", "Riesenerfolg.", "Free tickets for everyone? Big W."]})
bank.push({i:bank.length,t:9,a:["The math isn’t mathing.", "Da stimmt was nicht.", "Two meals and three bills? The math isn’t mathing."]})
bank.push({i:bank.length,t:9,a:["She understood the assignment.", "Sie hat genau verstanden, worauf es ankam.", "Look at her outfit. She understood the assignment."]})
bank.push({i:bank.length,t:9,a:["This song slaps.", "Der Song knallt richtig.", "Put it on repeat. This song slaps."]})
bank.push({i:bank.length,t:9,a:["I’m manifesting it.", "Ich stelle es mir fest vor, damit es wahr wird.", "A flat with a balcony? I’m manifesting it."]})
bank.push({i:bank.length,t:9,a:["I’m so done.", "Ich hab endgültig genug.", "The app crashed again. I’m so done."]})
bank.push({i:bank.length,t:9,a:["IYKYK.", "Wer’s kennt, weiß Bescheid.", "That secret menu at the café. IYKYK."]})
bank.push({i:bank.length,t:9,a:["That’s oddly specific.", "Das ist erstaunlich detailliert.", "A penguin in green socks? That’s oddly specific."]})
bank.push({i:bank.length,t:9,a:["I need to log off.", "Ich muss mal offline gehen.", "I’m arguing with strangers. I need to log off."]})
bank.push({i:bank.length,t:9,a:["It’s a whole thing.", "Das ist eine komplizierte Geschichte.", "I’ll explain later. It’s a whole thing."]})
bank.push({i:bank.length,t:9,a:["I’m spiralling.", "Ich steigere mich da immer weiter rein.", "One missed call and I’m spiralling."]})
bank.push({i:bank.length,t:9,a:["The vibes are off.", "Die Stimmung ist irgendwie komisch.", "Nobody’s talking. The vibes are off."]})
bank.push({i:bank.length,t:9,a:["Do it for the plot.", "Mach’s für die Geschichte, die du später erzählen kannst.", "Go on that trip. Do it for the plot."]})
bank.push({i:bank.length,t:10,a:["Plus ten aura points.", "Zehn Coolnesspunkte dazu.", "You caught the ball one-handed. Plus ten aura points."]})
bank.push({i:bank.length,t:10,a:["Minus aura.", "Das kostet Coolnesspunkte.", "I waved at a mannequin. Minus aura."]})
bank.push({i:bank.length,t:10,a:["He’s aura farming.", "Er inszeniert sich extra cool.", "He’s posing in the rain. He’s aura farming."]})
bank.push({i:bank.length,t:10,a:["That’s brain rot.", "Das ist total verblödender Internetkram.", "Three hours of looping memes? That’s brain rot."]})
bank.push({i:bank.length,t:10,a:["Chat, is this real?", "Leute, ist das echt?", "Chat, is this real? We just won!"]})
bank.push({i:bank.length,t:10,a:["Chat, am I cooked?", "Leute, bin ich geliefert?", "I forgot my homework. Chat, am I cooked?"]})
bank.push({i:bank.length,t:10,a:["That’s a skill issue.", "Dir fehlt einfach das Können.", "You missed the same jump again? That’s a skill issue."]})
bank.push({i:bank.length,t:10,a:["I just respawned.", "Ich bin gerade wieder im Spiel erschienen.", "Wait for me. I just respawned."]})
bank.push({i:bank.length,t:10,a:["I’m lagging.", "Bei mir ruckelt’s.", "I’m lagging. My character won’t move."]})
bank.push({i:bank.length,t:10,a:["He’s an NPC.", "Er wirkt wie eine ferngesteuerte Spielfigur.", "Same three lines every day. He’s an NPC."]})
bank.push({i:bank.length,t:10,a:["I got nerfed.", "Meine Spielfigur wurde abgeschwächt.", "After the update I got nerfed."]})
bank.push({i:bank.length,t:10,a:["That’s OP.", "Das ist viel zu stark.", "That move wins every match. That’s OP."]})
bank.push({i:bank.length,t:10,a:["We clutched it.", "Wir haben’s im letzten Moment gerettet.", "One second left and we clutched it."]})
bank.push({i:bank.length,t:10,a:["GGs.", "Gutes Spiel, Leute.", "That was close. GGs."]})
bank.push({i:bank.length,t:10,a:["I’m AFK.", "Ich bin kurz nicht am Gerät.", "I’m AFK for a minute. Dinner’s ready."]})
bank.push({i:bank.length,t:10,a:["He rage-quit.", "Er hat vor Wut das Spiel verlassen.", "After losing twice he rage-quit."]})
bank.push({i:bank.length,t:10,a:["Let’s run it back.", "Lass uns noch mal spielen.", "That round was fun. Let’s run it back."]})
bank.push({i:bank.length,t:10,a:["I got carried.", "Mein Team hat mich durchgezogen.", "I scored nothing. I got carried."]})
bank.push({i:bank.length,t:10,a:["You’re selling!", "Du verspielst gerade unseren Sieg!", "Stop scoring own goals. You’re selling!"]})
bank.push({i:bank.length,t:10,a:["That’s a cheat code.", "Das ist ein genialer Trick.", "Free refills? That’s a cheat code."]})
bank.push({i:bank.length,t:10,a:["New level unlocked.", "Neue Stufe freigeschaltet.", "First solo bus ride. New level unlocked."]})
bank.push({i:bank.length,t:10,a:["Side quest time.", "Zeit für einen kleinen Abstecher.", "We found a hidden shop. Side quest time."]})
bank.push({i:bank.length,t:10,a:["That’s so sigma.", "Das ist mega cool und unabhängig.", "He went solo and won. That’s so sigma."]})
bank.push({i:bank.length,t:10,a:["What the skibidi?", "Was zum Geier ist das denn?", "A talking fridge? What the skibidi?"]})
bank.push({i:bank.length,t:10,a:["Bro thinks he’s him.", "Der hält sich für den Größten.", "One goal and he’s posing. Bro thinks he’s him."]})
bank.push({i:bank.length,t:10,a:["Let’s gooo!", "Jaaa, wir haben’s geschafft!", "We made the final. Let’s gooo!"]})
bank.push({i:bank.length,t:10,a:["That aged like milk.", "Das ist richtig schlecht gealtert.", "You said they’d never win. That aged like milk."]})
bank.push({i:bank.length,t:10,a:["Core memory unlocked.", "Den Moment werde ich nie vergessen.", "My first concert. Core memory unlocked."]})
bank.push({i:bank.length,t:10,a:["Bro really said that.", "Der hat das echt gesagt.", "He called the teacher Mum. Bro really said that."]})
bank.push({i:bank.length,t:10,a:["I’m speedrunning it.", "Ich zieh das in Rekordzeit durch.", "Five chores before lunch. I’m speedrunning it."]})
bank.push({i:bank.length,t:11,a:["Are you seeing anyone?", "Triffst du dich gerade mit jemandem?", "Can I ask you something? Are you seeing anyone?"]})
bank.push({i:bank.length,t:11,a:["I fancy you.", "Ich steh auf dich.", "I’ll just say it. I fancy you."]})
bank.push({i:bank.length,t:11,a:["We hit it off.", "Wir haben uns auf Anhieb verstanden.", "We hit it off over coffee."]})
bank.push({i:bank.length,t:11,a:["Fancy grabbing a drink?", "Hast du Lust, was trinken zu gehen?", "Fancy grabbing a drink after work?"]})
bank.push({i:bank.length,t:11,a:["We matched.", "Wir haben uns gegenseitig gelikt.", "We matched on an app last night."]})
bank.push({i:bank.length,t:11,a:["It’s a date!", "Abgemacht, wir haben ein Date!", "Friday at eight? It’s a date!"]})
bank.push({i:bank.length,t:11,a:["I got stood up.", "Ich wurde versetzt.", "I waited for an hour. I got stood up."]})
bank.push({i:bank.length,t:11,a:["There was no spark.", "Es hat nicht gefunkt.", "He was lovely, but there was no spark."]})
bank.push({i:bank.length,t:11,a:["She asked me out.", "Sie hat mich um ein Date gebeten.", "She asked me out after class."]})
bank.push({i:bank.length,t:11,a:["I’ve got butterflies.", "Ich hab Schmetterlinge im Bauch.", "He’s almost here and I’ve got butterflies."]})
bank.push({i:bank.length,t:11,a:["Let’s take it slow.", "Lass es uns langsam angehen.", "I really like you. Let’s take it slow."]})
bank.push({i:bank.length,t:11,a:["We’re exclusive.", "Wir daten niemanden sonst.", "We both deleted the apps. We’re exclusive."]})
bank.push({i:bank.length,t:11,a:["I’m back on the market.", "Ich bin wieder zu haben.", "Three months after the breakup, I’m back on the market."]})
bank.push({i:bank.length,t:11,a:["It was a blind date.", "Es war ein Treffen mit jemandem, den ich noch nie gesehen hatte.", "My sister set it up. It was a blind date."]})
bank.push({i:bank.length,t:11,a:["He’s playing hard to get.", "Er gibt sich absichtlich unnahbar.", "He likes her but he’s playing hard to get."]})
bank.push({i:bank.length,t:11,a:["I made the first move.", "Ich habe den ersten Schritt gemacht.", "I made the first move and sent a message."]})
bank.push({i:bank.length,t:11,a:["Can I get your number?", "Gibst du mir deine Nummer?", "I’d love to see you again. Can I get your number?"]})
bank.push({i:bank.length,t:11,a:["I swiped left.", "Ich hab das Profil weggewischt und abgelehnt.", "No bio and no photo? I swiped left."]})
bank.push({i:bank.length,t:11,a:["She’s out of my league.", "Sie spielt in einer ganz anderen Liga als ich.", "I’d ask her out but she’s out of my league."]})
bank.push({i:bank.length,t:11,a:["I’m not ready to settle down.", "Ich will mich noch nicht fest binden.", "I love travelling and I’m not ready to settle down."]})
bank.push({i:bank.length,t:11,a:["We’re taking a break.", "Wir machen eine Beziehungspause.", "We need some space, so we’re taking a break."]})
bank.push({i:bank.length,t:11,a:["He bailed on me.", "Er hat mir kurzfristig abgesagt.", "He bailed on me ten minutes before dinner."]})
bank.push({i:bank.length,t:11,a:["We broke up.", "Wir haben uns getrennt.", "We broke up last summer."]})
bank.push({i:bank.length,t:11,a:["We got back together.", "Wir sind wieder zusammengekommen.", "After a year apart, we got back together."]})
bank.push({i:bank.length,t:11,a:["Is that a dealbreaker?", "Ist das ein Ausschlusskriterium?", "I have three cats. Is that a dealbreaker?"]})
bank.push({i:bank.length,t:11,a:["I’m the third wheel.", "Ich bin das fünfte Rad am Wagen.", "It’s just me and a couple. I’m the third wheel."]})
bank.push({i:bank.length,t:11,a:["We’re just friends.", "Wir sind nur befreundet.", "People keep asking, but we’re just friends."]})
bank.push({i:bank.length,t:11,a:["What’s your type?", "Auf welchen Typ Mensch stehst du?", "Funny or mysterious? What’s your type?"]})
bank.push({i:bank.length,t:11,a:["Can we split the bill?", "Können wir uns die Rechnung teilen?", "Dinner was great. Can we split the bill?"]})
bank.push({i:bank.length,t:11,a:["Text me when you get home.", "Schreib mir, wenn du zu Hause bist.", "Have a safe trip. Text me when you get home."]})
bank.push({i:bank.length,t:12,a:["That’s a right swipe.", "Das Profil gefällt mir.", "Dogs and good music? That’s a right swipe."]})
bank.push({i:bank.length,t:12,a:["What’s in your bio?", "Was steht in deinem Profiltext?", "You mentioned a joke. What’s in your bio?"]})
bank.push({i:bank.length,t:12,a:["It’s a mutual like.", "Wir haben uns beide ein Like gegeben.", "It’s a mutual like. Now we can chat."]})
bank.push({i:bank.length,t:12,a:["I’m out of likes.", "Meine Likes sind aufgebraucht.", "I’m out of likes until tomorrow."]})
bank.push({i:bank.length,t:12,a:["That’s a super like.", "Das zeigt besonders großes Interesse.", "A blue star? That’s a super like."]})
bank.push({i:bank.length,t:12,a:["I swiped by accident.", "Ich hab aus Versehen gewischt.", "Oops, I swiped by accident."]})
bank.push({i:bank.length,t:12,a:["Can I undo that swipe?", "Kann ich den letzten Swipe rückgängig machen?", "Wait, can I undo that swipe?"]})
bank.push({i:bank.length,t:12,a:["I’m just browsing.", "Ich schau mich nur um.", "I’m just browsing during my lunch break."]})
bank.push({i:bank.length,t:12,a:["His bio cracked me up.", "Sein Profiltext hat mich zum Lachen gebracht.", "His bio cracked me up with that joke about soup."]})
bank.push({i:bank.length,t:12,a:["Which one are you?", "Wer davon bist du?", "Five people in every photo. Which one are you?"]})
bank.push({i:bank.length,t:12,a:["That photo’s a bit blurry.", "Das Foto ist etwas unscharf.", "That photo’s a bit blurry. Is that a cat?"]})
bank.push({i:bank.length,t:12,a:["Is that your dog?", "Ist das dein Hund?", "Is that your dog in the second picture?"]})
bank.push({i:bank.length,t:12,a:["We’ve matched before.", "Wir hatten schon mal ein Match.", "That hiking photo looks familiar. We’ve matched before."]})
bank.push({i:bank.length,t:12,a:["We’ve got mutual friends.", "Wir haben gemeinsame Freunde.", "We’ve got mutual friends from uni."]})
bank.push({i:bank.length,t:12,a:["We’re miles apart.", "Wir wohnen ewig weit auseinander.", "Check the map. We’re miles apart."]})
bank.push({i:bank.length,t:12,a:["I widened my radius.", "Ich hab den Suchradius vergrößert.", "I widened my radius to include the next town."]})
bank.push({i:bank.length,t:12,a:["I’m hiding my profile.", "Ich verberge gerade mein Profil.", "I’m hiding my profile while I’m away."]})
bank.push({i:bank.length,t:12,a:["She unmatched me.", "Sie hat unser Match aufgelöst.", "The chat disappeared. She unmatched me."]})
bank.push({i:bank.length,t:12,a:["That’s a fake profile.", "Das Profil ist gefälscht.", "That’s a fake profile using my photos."]})
bank.push({i:bank.length,t:12,a:["That’s a bold choice.", "Das ist eine mutige Wahl.", "A wedding photo as your first pic? That’s a bold choice."]})
bank.push({i:bank.length,t:12,a:["I’m looking for something casual.", "Ich suche etwas Lockeres.", "I’m looking for something casual this summer."]})
bank.push({i:bank.length,t:12,a:["I’m here for the long haul.", "Ich suche etwas Langfristiges.", "I’m here for the long haul, not a fling."]})
bank.push({i:bank.length,t:12,a:["I’m new on here.", "Ich bin neu hier auf der App.", "I’m new on here. How does this work?"]})
bank.push({i:bank.length,t:12,a:["That’s your best pic.", "Das ist dein bestes Foto.", "That’s your best pic. Put it first."]})
bank.push({i:bank.length,t:12,a:["Lose the sunglasses.", "Lass die Sonnenbrille weg.", "Lose the sunglasses so we can see your eyes."]})
bank.push({i:bank.length,t:12,a:["That bio needs work.", "An dem Profiltext musst du noch feilen.", "Just one emoji? That bio needs work."]})
bank.push({i:bank.length,t:12,a:["He looks familiar.", "Er kommt mir bekannt vor.", "He looks familiar. Was he at the concert?"]})
bank.push({i:bank.length,t:12,a:["I’m getting swipe fatigue.", "Das ständige Swipen nervt mich langsam.", "I’m getting swipe fatigue. Time for a break."]})
bank.push({i:bank.length,t:12,a:["My profile’s verified.", "Mein Profil ist bestätigt.", "My profile’s verified. See the badge?"]})
bank.push({i:bank.length,t:12,a:["We’re a good match.", "Wir passen gut zusammen.", "We both love bad puns. We’re a good match."]})
bank.push({i:bank.length,t:13,a:["Nice opener!", "Guter Gesprächseinstieg!", "A joke about my cat? Nice opener!"]})
bank.push({i:bank.length,t:13,a:["Your move.", "Du bist dran.", "I answered the first question. Your move."]})
bank.push({i:bank.length,t:13,a:["What’s your go-to icebreaker?", "Wie brichst du normalerweise das Eis?", "What’s your go-to icebreaker on a first date?"]})
bank.push({i:bank.length,t:13,a:["I’ll break the ice.", "Ich mach mal den Anfang.", "I’ll break the ice with a terrible joke."]})
bank.push({i:bank.length,t:13,a:["The clock’s ticking.", "Die Zeit läuft.", "The clock’s ticking. Send a message!"]})
bank.push({i:bank.length,t:13,a:["Our match expired.", "Unser Match ist abgelaufen.", "We waited too long. Our match expired."]})
bank.push({i:bank.length,t:13,a:["I bought us some time.", "Ich hab uns etwas Zeit verschafft.", "I extended the match. I bought us some time."]})
bank.push({i:bank.length,t:13,a:["How’s your day going?", "Wie läuft dein Tag so?", "Hey there! How’s your day going?"]})
bank.push({i:bank.length,t:13,a:["What are you into?", "Wofür begeisterst du dich?", "I love live music. What are you into?"]})
bank.push({i:bank.length,t:13,a:["Tell me a fun fact.", "Erzähl mir was Kurioses über dich.", "Tell me a fun fact I won’t find in your bio."]})
bank.push({i:bank.length,t:13,a:["I’m all ears.", "Ich bin ganz Ohr.", "You have a story? I’m all ears."]})
bank.push({i:bank.length,t:13,a:["Go on then.", "Na los, erzähl!", "You’ve got a new joke? Go on then."]})
bank.push({i:bank.length,t:13,a:["That made my day.", "Das hat mir den Tag versüßt.", "Thanks for the voice note. That made my day."]})
bank.push({i:bank.length,t:13,a:["You had me at coffee.", "Bei Kaffee hattest du mich schon überzeugt.", "Coffee and cake? You had me at coffee."]})
bank.push({i:bank.length,t:13,a:["I like your energy.", "Ich mag deine Ausstrahlung.", "You seem so upbeat. I like your energy."]})
bank.push({i:bank.length,t:13,a:["We’re on the same wavelength.", "Wir sind auf einer Wellenlänge.", "Same weird humour. We’re on the same wavelength."]})
bank.push({i:bank.length,t:13,a:["I’m rubbish at texting.", "Ich bin schlecht im Nachrichtenschreiben.", "Can we call? I’m rubbish at texting."]})
bank.push({i:bank.length,t:13,a:["Sorry for the late reply.", "Sorry für die späte Antwort.", "Sorry for the late reply. Work was hectic."]})
bank.push({i:bank.length,t:13,a:["My phone died.", "Mein Akku war leer.", "My phone died on the train."]})
bank.push({i:bank.length,t:13,a:["I lost track of time.", "Ich hab die Zeit vergessen.", "We chatted for hours. I lost track of time."]})
bank.push({i:bank.length,t:13,a:["Are you free this weekend?", "Hast du am Wochenende Zeit?", "Are you free this weekend for a walk?"]})
bank.push({i:bank.length,t:13,a:["Rain check?", "Können wir das verschieben?", "I’ve caught a cold. Rain check?"]})
bank.push({i:bank.length,t:13,a:["I’m up for that.", "Da bin ich dabei.", "A picnic? I’m up for that."]})
bank.push({i:bank.length,t:13,a:["Let’s keep it low-key.", "Lass uns das ganz entspannt halten.", "No fancy restaurant. Let’s keep it low-key."]})
bank.push({i:bank.length,t:13,a:["Can I send a voice note?", "Kann ich dir eine Sprachnachricht schicken?", "It’s a long story. Can I send a voice note?"]})
bank.push({i:bank.length,t:13,a:["No pressure.", "Kein Stress, du musst nicht.", "Only if you want to. No pressure."]})
bank.push({i:bank.length,t:13,a:["I’d rather chat here.", "Ich würde lieber hier weiterschreiben.", "Thanks for your number, but I’d rather chat here."]})
bank.push({i:bank.length,t:13,a:["Let’s meet halfway.", "Treffen wir uns auf halber Strecke.", "We live on opposite sides of town. Let’s meet halfway."]})
bank.push({i:bank.length,t:13,a:["I’ll leave it up to you.", "Ich überlasse dir die Entscheidung.", "Park or café? I’ll leave it up to you."]})
bank.push({i:bank.length,t:13,a:["It was lovely chatting.", "Es war schön, mit dir zu schreiben.", "It was lovely chatting. Sleep well!"]})
bank.push({i:bank.length,t:0,a:["quid", "Pfund", "It costs ten quid."]})
bank.push({i:bank.length,t:0,a:["the loo", "die Toilette", "Where’s the loo?"]})
bank.push({i:bank.length,t:0,a:["a brolly", "ein Regenschirm", "Bring a brolly."]})
bank.push({i:bank.length,t:0,a:["the Tube", "die Londoner U-Bahn", "Take the Tube."]})
bank.push({i:bank.length,t:0,a:["a tenner", "ein Zehnpfundschein", "Can you change a tenner?"]})
bank.push({i:bank.length,t:0,a:["the local", "die Stammkneipe", "Meet me at the local."]})
bank.push({i:bank.length,t:0,a:["a fry-up", "ein deftiges englisches Frühstück", "Fancy a fry-up?"]})
bank.push({i:bank.length,t:0,a:["a takeaway", "Essen zum Mitnehmen", "Let’s get a takeaway."]})
bank.push({i:bank.length,t:0,a:["a queue jumper", "ein Vordrängler", "Nobody likes a queue jumper."]})
bank.push({i:bank.length,t:0,a:["a flatmate", "ein Mitbewohner", "My flatmate is moving out."]})
bank.push({i:bank.length,t:0,a:["a chippy", "ein Fish-and-Chips-Imbiss", "The chippy’s still open."]})
bank.push({i:bank.length,t:0,a:["a lie-in", "langes Ausschlafen", "I need a lie-in."]})
bank.push({i:bank.length,t:0,a:["a cuppa", "eine Tasse Tee", "Put the kettle on for a cuppa."]})
bank.push({i:bank.length,t:0,a:["the offie", "der kleine Laden für Alkohol zum Mitnehmen", "He popped into the offie."]})
bank.push({i:bank.length,t:0,a:["a cabbie", "ein Taxifahrer", "Ask the cabbie."]})
bank.push({i:bank.length,t:0,a:["a day out", "ein Tagesausflug", "We had a day out in Camden."]})
bank.push({i:bank.length,t:0,a:["a chinwag", "ein Schwätzchen", "Time for a chinwag?"]})
bank.push({i:bank.length,t:0,a:["a knees-up", "eine ausgelassene Feier", "What a knees-up!"]})
bank.push({i:bank.length,t:0,a:["a cheeky pint", "ein spontanes Bierchen", "Time for a cheeky pint?"]})
bank.push({i:bank.length,t:0,a:["a night bus", "ein Nachtbus", "We caught a night bus."]})
bank.push({i:bank.length,t:1,a:["a chatbot", "ein Chatprogramm mit KI", "Ask the chatbot."]})
bank.push({i:bank.length,t:1,a:["a voice clone", "eine künstlich kopierte Stimme", "That sounds like a voice clone."]})
bank.push({i:bank.length,t:1,a:["a rough draft", "ein erster Entwurf", "Give me a rough draft."]})
bank.push({i:bank.length,t:1,a:["a typo", "ein Tippfehler", "It spotted a typo."]})
bank.push({i:bank.length,t:1,a:["a prompt hack", "ein Trick für bessere KI-Eingaben", "Try this prompt hack."]})
bank.push({i:bank.length,t:1,a:["a quick fix", "eine schnelle Lösung", "I need a quick fix."]})
bank.push({i:bank.length,t:1,a:["a workaround", "eine Behelfslösung", "We found a workaround."]})
bank.push({i:bank.length,t:1,a:["a glitch", "ein kleiner technischer Fehler", "That was a weird glitch."]})
bank.push({i:bank.length,t:1,a:["a copy-paste job", "eine reine Kopierarbeit", "It looks like a copy-paste job."]})
bank.push({i:bank.length,t:1,a:["a time-saver", "eine echte Zeitersparnis", "This tool is a time-saver."]})
bank.push({i:bank.length,t:1,a:["a wall of text", "eine riesige Textwand", "It gave me a wall of text."]})
bank.push({i:bank.length,t:1,a:["a follow-up", "eine Anschlussfrage", "Ask a follow-up."]})
bank.push({i:bank.length,t:1,a:["a wild guess", "eine völlig freie Vermutung", "That’s just a wild guess."]})
bank.push({i:bank.length,t:1,a:["a quick rundown", "ein kurzer Überblick", "Give me a quick rundown."]})
bank.push({i:bank.length,t:1,a:["a made-up source", "eine erfundene Quelle", "It cited a made-up source."]})
bank.push({i:bank.length,t:1,a:["a free trial", "ein kostenloser Testzeitraum", "Is there a free trial?"]})
bank.push({i:bank.length,t:1,a:["a paywall", "eine Bezahlschranke", "We hit a paywall."]})
bank.push({i:bank.length,t:1,a:["a bot reply", "eine automatische Antwort", "I got a bot reply."]})
bank.push({i:bank.length,t:1,a:["a rabbit hole", "ein Thema zum endlosen Vertiefen", "AI art sent me down a rabbit hole."]})
bank.push({i:bank.length,t:1,a:["a sanity check", "eine kurze Plausibilitätsprüfung", "Can you do a sanity check?"]})
bank.push({i:bank.length,t:2,a:["a hat-trick", "drei Tore eines Spielers", "She scored a hat-trick."]})
bank.push({i:bank.length,t:2,a:["a tap-in", "ein Abstauber aus kurzer Distanz", "It was an easy tap-in."]})
bank.push({i:bank.length,t:2,a:["a belter", "ein gewaltiger Schuss", "He hit a belter."]})
bank.push({i:bank.length,t:2,a:["a derby", "ein Lokalduell", "We won the derby."]})
bank.push({i:bank.length,t:2,a:["a booking", "eine gelbe Karte", "That tackle earned him a booking."]})
bank.push({i:bank.length,t:2,a:["a sub", "ein Einwechselspieler", "The sub scored."]})
bank.push({i:bank.length,t:2,a:["a gaffer", "ein Trainer", "The gaffer picked me."]})
bank.push({i:bank.length,t:2,a:["a howler", "ein grober Schnitzer", "What a howler by the keeper!"]})
bank.push({i:bank.length,t:2,a:["the skipper", "der Kapitän", "The skipper lifted the cup."]})
bank.push({i:bank.length,t:2,a:["the away end", "der Gästeblock", "The away end went wild."]})
bank.push({i:bank.length,t:2,a:["a last-gasp winner", "ein Siegtreffer in letzter Sekunde", "They scored a last-gasp winner."]})
bank.push({i:bank.length,t:2,a:["a goal drought", "eine Torflaute", "His goal drought is over."]})
bank.push({i:bank.length,t:2,a:["a dead ball", "ein ruhender Ball", "She’s good with a dead ball."]})
bank.push({i:bank.length,t:2,a:["a screamer from distance", "ein spektakulärer Fernschuss", "What a screamer from distance!"]})
bank.push({i:bank.length,t:2,a:["a through ball", "ein Pass in die Tiefe", "He played a lovely through ball."]})
bank.push({i:bank.length,t:2,a:["a dummy", "eine Körpertäuschung", "She sold him a dummy."]})
bank.push({i:bank.length,t:2,a:["a backheel", "ein Hackentrick", "What a clever backheel!"]})
bank.push({i:bank.length,t:2,a:["a goalmouth scramble", "ein Gewühl vorm Tor", "They scored in a goalmouth scramble."]})
bank.push({i:bank.length,t:2,a:["a relegation scrap", "ein harter Abstiegskampf", "We’re in a relegation scrap."]})
bank.push({i:bank.length,t:2,a:["a giant-killing", "ein Überraschungssieg gegen einen Favoriten", "The cup saw another giant-killing."]})
bank.push({i:bank.length,t:3,a:["a watchlist", "eine Merkliste für Filme und Serien", "Add it to my watchlist."]})
bank.push({i:bank.length,t:3,a:["a teaser", "ein kurzer Vorgeschmack", "The teaser looks great."]})
bank.push({i:bank.length,t:3,a:["a recap", "eine Zusammenfassung der bisherigen Handlung", "I need a recap."]})
bank.push({i:bank.length,t:3,a:["a plot hole", "ein Logikloch in der Handlung", "Did you spot that plot hole?"]})
bank.push({i:bank.length,t:3,a:["a filler episode", "eine Folge ohne wichtigen Handlungsfortschritt", "That was a filler episode."]})
bank.push({i:bank.length,t:3,a:["a plot twist", "eine überraschende Wendung", "I loved that plot twist."]})
bank.push({i:bank.length,t:3,a:["a guilty pleasure", "ein heimliches Vergnügen", "That show is my guilty pleasure."]})
bank.push({i:bank.length,t:3,a:["a tearjerker", "ein Film zum Heulen", "Bring tissues. It’s a tearjerker."]})
bank.push({i:bank.length,t:3,a:["a flop", "ein Misserfolg", "The sequel was a flop."]})
bank.push({i:bank.length,t:3,a:["a sleeper hit", "ein unerwarteter Publikumserfolg", "It became a sleeper hit."]})
bank.push({i:bank.length,t:3,a:["a cliffhanger ending", "ein offener Schluss voller Spannung", "They love a cliffhanger ending."]})
bank.push({i:bank.length,t:3,a:["a box set", "eine komplette Seriensammlung", "We watched the whole box set."]})
bank.push({i:bank.length,t:3,a:["a cameo", "ein kurzer Gastauftritt", "Did you catch her cameo?"]})
bank.push({i:bank.length,t:3,a:["a remake", "eine Neuverfilmung", "Is this a remake?"]})
bank.push({i:bank.length,t:3,a:["a prequel", "eine Vorgeschichte", "The prequel explains his childhood."]})
bank.push({i:bank.length,t:3,a:["a double bill", "zwei Filme hintereinander", "Fancy a double bill?"]})
bank.push({i:bank.length,t:3,a:["a spoiler alert", "eine Warnung vor verratenen Details", "Give us a spoiler alert!"]})
bank.push({i:bank.length,t:3,a:["a comfort show", "eine Serie zum Wohlfühlen", "This is my comfort show."]})
bank.push({i:bank.length,t:3,a:["a binge-watch", "ein Serienmarathon", "Time for a binge-watch."]})
bank.push({i:bank.length,t:3,a:["a freebie", "etwas gratis", "The first episode was a freebie."]})
bank.push({i:bank.length,t:4,a:["a flex", "eine Angeberei", "Nice car. What a flex!"]})
bank.push({i:bank.length,t:4,a:["a vibe check", "ein Stimmungscheck", "Time for a vibe check."]})
bank.push({i:bank.length,t:4,a:["a red flag", "ein Warnzeichen", "That’s a major red flag."]})
bank.push({i:bank.length,t:4,a:["a green light", "eine Zustimmung zum Loslegen", "We got the green light."]})
bank.push({i:bank.length,t:4,a:["a hot mess", "ein liebenswertes Chaos", "My desk is a hot mess."]})
bank.push({i:bank.length,t:4,a:["a glow-down", "eine Veränderung zum Schlechteren", "That redesign was a glow-down."]})
bank.push({i:bank.length,t:4,a:["a deep dive", "ein gründliches Eintauchen in ein Thema", "Let’s do a deep dive."]})
bank.push({i:bank.length,t:4,a:["a life hack", "ein cleverer Alltagstrick", "Try this life hack."]})
bank.push({i:bank.length,t:4,a:["doomscrolling", "endloses Lesen schlechter Nachrichten", "I stayed up doomscrolling."]})
bank.push({i:bank.length,t:4,a:["a humblebrag", "verstecktes Angeben", "Was that a humblebrag?"]})
bank.push({i:bank.length,t:4,a:["a clapback", "eine schlagfertige Retourkutsche", "What a clapback!"]})
bank.push({i:bank.length,t:4,a:["a roast", "eine spöttische Abrechnung", "He asked for a roast."]})
bank.push({i:bank.length,t:4,a:["a shout-out", "eine öffentliche Erwähnung als Dank", "Give her a shout-out."]})
bank.push({i:bank.length,t:4,a:["a mood killer", "ein Stimmungskiller", "That song is a mood killer."]})
bank.push({i:bank.length,t:4,a:["a no-brainer", "eine kinderleichte Entscheidung", "For that price it’s a no-brainer."]})
bank.push({i:bank.length,t:4,a:["a wildcard", "eine unberechenbare Person", "He’s the wildcard on our team."]})
bank.push({i:bank.length,t:4,a:["a buzzkill", "eine Spaßbremse", "Don’t be a buzzkill."]})
bank.push({i:bank.length,t:4,a:["a mic drop", "ein starker Schlusspunkt", "That final line was a mic drop."]})
bank.push({i:bank.length,t:4,a:["a reality check", "ein ernüchternder Blick auf die Realität", "I needed a reality check."]})
bank.push({i:bank.length,t:4,a:["a power move", "ein selbstbewusster Schachzug", "Leaving early was a power move."]})
bank.push({i:bank.length,t:5,a:["a buck", "ein Dollar", "It costs a buck."]})
bank.push({i:bank.length,t:5,a:["a dime", "eine Zehn-Cent-Münze", "I found a dime."]})
bank.push({i:bank.length,t:5,a:["the city", "Manhattan im lokalen Sprachgebrauch", "We’re heading into the city from Queens."]})
bank.push({i:bank.length,t:5,a:["a bodega cat", "eine Katze im kleinen Nachbarschaftsladen", "The bodega cat is asleep."]})
bank.push({i:bank.length,t:5,a:["a chopped cheese", "ein New Yorker Sandwich mit Hackfleisch und Käse", "Order a chopped cheese."]})
bank.push({i:bank.length,t:5,a:["a dollar van", "ein günstiger Kleinbus als Sammeltaxi", "We took a dollar van."]})
bank.push({i:bank.length,t:5,a:["a stoop", "eine Außentreppe am Hauseingang", "We sat on the stoop."]})
bank.push({i:bank.length,t:5,a:["a block party", "ein Straßenfest", "Our block party starts at noon."]})
bank.push({i:bank.length,t:5,a:["the curb", "die Bordsteinkante", "Wait by the curb."]})
bank.push({i:bank.length,t:5,a:["the subway", "die U-Bahn", "Let’s take the subway."]})
bank.push({i:bank.length,t:5,a:["a transfer", "ein Umstieg", "Is that a free transfer?"]})
bank.push({i:bank.length,t:5,a:["a corner store", "ein Laden an der Ecke", "The corner store sells milk."]})
bank.push({i:bank.length,t:5,a:["a fire escape", "eine Feuertreppe", "The fire escape faces the yard."]})
bank.push({i:bank.length,t:5,a:["a pickup game", "ein spontan organisiertes Spiel", "We joined a pickup game."]})
bank.push({i:bank.length,t:5,a:["the court", "der Basketballplatz", "Meet me at the court."]})
bank.push({i:bank.length,t:5,a:["my kicks", "meine Sneaker", "Check out my kicks."]})
bank.push({i:bank.length,t:5,a:["a day one", "ein Freund der ersten Stunde", "Jay is a day one."]})
bank.push({i:bank.length,t:5,a:["the crew", "die Clique", "The whole crew is here."]})
bank.push({i:bank.length,t:5,a:["a cookout", "ein Grillfest", "Come to our cookout."]})
bank.push({i:bank.length,t:5,a:["a shout", "eine kurze Nachricht", "Give me a shout when you’re close."]})
bank.push({i:bank.length,t:6,a:["a boombox", "ein tragbarer Kassettenrekorder mit Lautsprechern", "Bring the boombox."]})
bank.push({i:bank.length,t:6,a:["a Walkman", "ein tragbarer Kassettenspieler mit Kopfhörern", "I wore my Walkman everywhere."]})
bank.push({i:bank.length,t:6,a:["a cassette deck", "ein Kassettendeck der Stereoanlage", "Dad fixed the cassette deck."]})
bank.push({i:bank.length,t:6,a:["a VHS tape", "eine Videokassette", "I found a VHS tape."]})
bank.push({i:bank.length,t:6,a:["a video store", "eine Videothek", "We worked at a video store."]})
bank.push({i:bank.length,t:6,a:["a rental", "ein Leihfilm", "Return the rental today."]})
bank.push({i:bank.length,t:6,a:["an arcade", "eine Spielhalle", "We met at the arcade."]})
bank.push({i:bank.length,t:6,a:["a high score", "eine Rekordpunktzahl", "I beat your high score."]})
bank.push({i:bank.length,t:6,a:["a joystick", "ein Steuerknüppel", "Pass the joystick."]})
bank.push({i:bank.length,t:6,a:["a mullet", "eine Vokuhila-Frisur", "He had a glorious mullet."]})
bank.push({i:bank.length,t:6,a:["big hair", "eine voluminöse Frisur", "Big hair was everywhere."]})
bank.push({i:bank.length,t:6,a:["leg warmers", "Beinstulpen", "She wore pink leg warmers."]})
bank.push({i:bank.length,t:6,a:["shoulder pads", "Schulterpolster", "That jacket has shoulder pads."]})
bank.push({i:bank.length,t:6,a:["acid-wash jeans", "auffällig gebleichte Jeans", "I loved my acid-wash jeans."]})
bank.push({i:bank.length,t:6,a:["a one-hit wonder", "ein Star mit nur einem Hit", "Was he a one-hit wonder?"]})
bank.push({i:bank.length,t:6,a:["a synth riff", "ein kurzes Synthesizer-Motiv", "I love that synth riff."]})
bank.push({i:bank.length,t:6,a:["a slow dance", "ein langsamer Tanz zu zweit", "They played a slow dance."]})
bank.push({i:bank.length,t:6,a:["a crush", "eine heimliche Schwärmerei", "I had a crush on her."]})
bank.push({i:bank.length,t:6,a:["a mall rat", "jemand, der ständig im Einkaufszentrum abhängt", "I was a mall rat."]})
bank.push({i:bank.length,t:6,a:["a nerd", "ein begeisterter Spezialist oder Streber", "I was a computer nerd."]})
bank.push({i:bank.length,t:7,a:["a dodgy jumper", "ein fragwürdiger Pulli", "Dad wore a dodgy jumper."]})
bank.push({i:bank.length,t:7,a:["a Christmas cracker", "ein britisches Knallbonbon", "Pull a Christmas cracker!"]})
bank.push({i:bank.length,t:7,a:["a paper crown", "eine Papierkrone", "I wore a paper crown."]})
bank.push({i:bank.length,t:7,a:["a stocking", "ein Weihnachtsstrumpf", "Hang up your stocking."]})
bank.push({i:bank.length,t:7,a:["a lump of coal", "ein Stück Kohle", "Santa left a lump of coal."]})
bank.push({i:bank.length,t:7,a:["a wish list", "ein Wunschzettel", "What’s on your wish list?"]})
bank.push({i:bank.length,t:7,a:["a gift tag", "ein Geschenkanhänger", "Write it on the gift tag."]})
bank.push({i:bank.length,t:7,a:["a gift receipt", "ein Umtauschbeleg ohne Preis", "Ask for a gift receipt."]})
bank.push({i:bank.length,t:7,a:["a last-minute gift", "ein Geschenk auf den letzten Drücker", "I need a last-minute gift."]})
bank.push({i:bank.length,t:7,a:["a stocking stuffer", "eine kleine Überraschung für den Weihnachtsstrumpf", "It’s a cute stocking stuffer."]})
bank.push({i:bank.length,t:7,a:["a snow day", "ein schulfreier Tag wegen Schnee", "We got a snow day!"]})
bank.push({i:bank.length,t:7,a:["a snowball fight", "eine Schneeballschlacht", "Who started the snowball fight?"]})
bank.push({i:bank.length,t:7,a:["a sleigh ride", "eine Schlittenfahrt", "We booked a sleigh ride."]})
bank.push({i:bank.length,t:7,a:["the trimmings", "die Beilagen zum Festessen", "Turkey with all the trimmings!"]})
bank.push({i:bank.length,t:7,a:["mulled wine", "Glühwein", "The mulled wine smells great."]})
bank.push({i:bank.length,t:7,a:["a sugar rush", "ein Energieschub nach Süßigkeiten", "The kids got a sugar rush."]})
bank.push({i:bank.length,t:7,a:["a family do", "eine Familienfeier", "We’ve got a family do."]})
bank.push({i:bank.length,t:7,a:["a festive binge", "ein weihnachtlicher Genussmarathon", "We had a festive binge."]})
bank.push({i:bank.length,t:7,a:["a Christmas grump", "ein Weihnachtsmuffel", "Don’t be a Christmas grump."]})
bank.push({i:bank.length,t:7,a:["a holiday hangover", "ein Kater nach den Feiertagen", "I’m nursing a holiday hangover."]})
bank.push({i:bank.length,t:8,a:["a selfie stick", "eine Halterung für Selbstporträts", "Remember the selfie stick?"]})
bank.push({i:bank.length,t:8,a:["a throwback", "eine Erinnerung an früher", "What a throwback!"]})
bank.push({i:bank.length,t:8,a:["a status update", "eine neue Statusmeldung", "I posted a status update."]})
bank.push({i:bank.length,t:8,a:["a friend request", "eine Freundschaftsanfrage", "He sent me a friend request."]})
bank.push({i:bank.length,t:8,a:["a photo dump", "eine Sammlung unsortierter Fotos", "Here’s my holiday photo dump."]})
bank.push({i:bank.length,t:8,a:["a group chat", "ein Gruppenchat", "Check the group chat."]})
bank.push({i:bank.length,t:8,a:["a meme lord", "jemand, der ständig Memes postet", "My cousin is a meme lord."]})
bank.push({i:bank.length,t:8,a:["a fail whale", "das frühere Twitter-Symbol bei Überlastung", "Remember the fail whale?"]})
bank.push({i:bank.length,t:8,a:["a bucket list", "eine Liste großer Lebenswünsche", "Japan is on my bucket list."]})
bank.push({i:bank.length,t:8,a:["a man bun", "ein Männerdutt", "He rocks a man bun."]})
bank.push({i:bank.length,t:8,a:["a hipster", "ein Anhänger alternativer Trends", "That café is hipster heaven."]})
bank.push({i:bank.length,t:8,a:["a coffee snob", "jemand mit sehr hohen Kaffeeansprüchen", "I’m a coffee snob."]})
bank.push({i:bank.length,t:8,a:["a binge", "ein exzessiver Konsum am Stück", "We went on a podcast binge."]})
bank.push({i:bank.length,t:8,a:["a podcast junkie", "ein Podcast-Fan, der nie genug bekommt", "I’m a podcast junkie."]})
bank.push({i:bank.length,t:8,a:["a roomie", "ein Mitbewohner", "My roomie loves yoga."]})
bank.push({i:bank.length,t:8,a:["a rent hike", "eine kräftige Mieterhöhung", "We got another rent hike."]})
bank.push({i:bank.length,t:8,a:["a starter home", "die erste eigene Immobilie", "We found a starter home."]})
bank.push({i:bank.length,t:8,a:["a grown-up job", "ein richtiger Erwachsenenjob", "I got my first grown-up job."]})
bank.push({i:bank.length,t:8,a:["a work bestie", "die beste Freundschaft im Job", "My work bestie brought snacks."]})
bank.push({i:bank.length,t:8,a:["a weekend getaway", "ein Kurztrip am Wochenende", "We booked a weekend getaway."]})
bank.push({i:bank.length,t:9,a:["a fit check", "das Präsentieren eines Outfits", "Time for a fit check."]})
bank.push({i:bank.length,t:9,a:["a thirst trap", "ein bewusst verführerischer Social-Media-Post", "That selfie was a thirst trap."]})
bank.push({i:bank.length,t:9,a:["a hard launch", "das öffentliche Zeigen einer neuen Beziehung", "They posted a couple photo. Hard launch!"]})
bank.push({i:bank.length,t:9,a:["a talking stage", "die Kennenlernphase vor einer Beziehung", "We’re in the talking stage."]})
bank.push({i:bank.length,t:9,a:["a bestie", "ein besonders enger Freund", "I told my bestie."]})
bank.push({i:bank.length,t:9,a:["a stan", "ein extrem begeisterter Fan", "I’m a huge pop stan."]})
bank.push({i:bank.length,t:9,a:["a fancam", "ein Fanvideo über eine Person", "She made a fancam."]})
bank.push({i:bank.length,t:9,a:["a photo op", "eine gute Gelegenheit für ein Foto", "This mural is a photo op."]})
bank.push({i:bank.length,t:9,a:["a private story", "ein Beitrag für ausgewählte Freunde", "I shared it on my private story."]})
bank.push({i:bank.length,t:9,a:["a close friends list", "eine Liste enger Freunde", "You’re on my close friends list."]})
bank.push({i:bank.length,t:9,a:["a content creator", "jemand, der Online-Inhalte produziert", "He’s a content creator."]})
bank.push({i:bank.length,t:9,a:["a collab", "eine kreative Zusammenarbeit", "We’re planning a collab."]})
bank.push({i:bank.length,t:9,a:["a flop era", "eine Phase voller Misserfolge", "I’m in my flop era."]})
bank.push({i:bank.length,t:9,a:["a glow-up challenge", "eine Challenge zur positiven Verwandlung", "They started a glow-up challenge."]})
bank.push({i:bank.length,t:9,a:["a safe space", "ein geschützter Ort zum Austauschen", "This chat is a safe space."]})
bank.push({i:bank.length,t:9,a:["a boundary", "eine persönliche Grenze", "I set a boundary."]})
bank.push({i:bank.length,t:9,a:["a deal-breaker", "ein Grund, etwas auszuschließen", "Smoking is a deal-breaker."]})
bank.push({i:bank.length,t:9,a:["a deep cut", "ein wenig bekannter Song", "She played a deep cut."]})
bank.push({i:bank.length,t:9,a:["a close-up selfie", "ein Selbstporträt aus nächster Nähe", "She posted a close-up selfie."]})
bank.push({i:bank.length,t:9,a:["a parasocial bond", "eine einseitige Bindung an einen Medienstar", "Fans can form a parasocial bond."]})
bank.push({i:bank.length,t:10,a:["a speedrun", "ein Durchspielen auf Zeit", "Watch my speedrun."]})
bank.push({i:bank.length,t:10,a:["a boss fight", "ein Kampf gegen einen Endgegner", "This boss fight is tough."]})
bank.push({i:bank.length,t:10,a:["a loot drop", "fallengelassene Beute im Spiel", "Look at that loot drop."]})
bank.push({i:bank.length,t:10,a:["a skin", "ein kosmetischer Spielfiguren-Look", "I unlocked a new skin."]})
bank.push({i:bank.length,t:10,a:["a noob", "ein blutiger Anfänger", "I’m still a noob."]})
bank.push({i:bank.length,t:10,a:["a sweat", "jemand, der übertrieben ehrgeizig spielt", "That player is such a sweat."]})
bank.push({i:bank.length,t:10,a:["a lobby", "ein virtueller Warteraum", "Join my lobby."]})
bank.push({i:bank.length,t:10,a:["a respawn point", "der Ort des Wiedereinstiegs ins Spiel", "Meet at the respawn point."]})
bank.push({i:bank.length,t:10,a:["a buff", "eine Verstärkung einer Spielfigur", "My character got a buff."]})
bank.push({i:bank.length,t:10,a:["a nerf", "eine Abschwächung im Spiel", "That ability needs a nerf."]})
bank.push({i:bank.length,t:10,a:["a grind", "mühsames Wiederholen für Fortschritt", "This level is a grind."]})
bank.push({i:bank.length,t:10,a:["a squad", "ein eingespieltes Team", "My squad is online."]})
bank.push({i:bank.length,t:10,a:["a streak", "eine ununterbrochene Serie", "Don’t break the streak."]})
bank.push({i:bank.length,t:10,a:["a jump scare", "ein plötzlicher Schreckmoment", "That jump scare got me."]})
bank.push({i:bank.length,t:10,a:["an emote", "eine animierte Geste im Spiel", "Show me your new emote."]})
bank.push({i:bank.length,t:10,a:["a side quest", "eine Nebenmission", "I found a side quest."]})
bank.push({i:bank.length,t:10,a:["a brainrot meme", "ein absurder, ständig wiederholter Internetwitz", "He keeps quoting a brainrot meme."]})
bank.push({i:bank.length,t:10,a:["a clip", "ein kurzer Videoausschnitt", "Send me the clip."]})
bank.push({i:bank.length,t:10,a:["a streamer", "jemand, der live im Internet sendet", "My favourite streamer is live."]})
bank.push({i:bank.length,t:10,a:["an Easter egg", "eine versteckte Überraschung im Spiel", "We found an Easter egg."]})
bank.push({i:bank.length,t:11,a:["a meet-cute", "ein charmantes zufälliges Kennenlernen", "Their meet-cute happened on a train."]})
bank.push({i:bank.length,t:11,a:["a double date", "ein Treffen mit zwei Paaren", "Let’s go on a double date."]})
bank.push({i:bank.length,t:11,a:["a fling", "eine kurze Romanze", "It was a summer fling."]})
bank.push({i:bank.length,t:11,a:["a soulmate", "ein Seelenverwandter", "She found her soulmate."]})
bank.push({i:bank.length,t:11,a:["a secret admirer", "ein heimlicher Verehrer", "I have a secret admirer."]})
bank.push({i:bank.length,t:11,a:["a pick-up line", "ein Anmachspruch", "That’s a cheesy pick-up line."]})
bank.push({i:bank.length,t:11,a:["a love triangle", "eine Dreiecksbeziehung", "They’re in a love triangle."]})
bank.push({i:bank.length,t:11,a:["a date night", "ein gemeinsamer Abend zu zweit", "Friday is date night."]})
bank.push({i:bank.length,t:11,a:["a long-distance relationship", "eine Fernbeziehung", "We’re in a long-distance relationship."]})
bank.push({i:bank.length,t:11,a:["a rebound", "eine Beziehung kurz nach einer Trennung", "I don’t want to be a rebound."]})
bank.push({i:bank.length,t:11,a:["a heartbreaker", "jemand, der Herzen bricht", "That singer is a heartbreaker."]})
bank.push({i:bank.length,t:11,a:["a hopeless romantic", "ein hoffnungsloser Romantiker", "I’m a hopeless romantic."]})
bank.push({i:bank.length,t:11,a:["a first kiss", "ein erster Kuss", "I remember our first kiss."]})
bank.push({i:bank.length,t:11,a:["a secret crush", "eine heimliche Verliebtheit", "I had a secret crush on Sam."]})
bank.push({i:bank.length,t:11,a:["a first impression", "ein erster Eindruck", "I made a good first impression."]})
bank.push({i:bank.length,t:11,a:["a second chance", "eine zweite Chance", "Give us a second chance."]})
bank.push({i:bank.length,t:11,a:["a wingman", "ein Freund, der beim Flirten hilft", "He’s my wingman tonight."]})
bank.push({i:bank.length,t:11,a:["a love letter", "ein Liebesbrief", "She wrote a love letter."]})
bank.push({i:bank.length,t:11,a:["a peck on the cheek", "ein Küsschen auf die Wange", "He gave me a peck on the cheek."]})
bank.push({i:bank.length,t:11,a:["a spark", "ein erstes Knistern", "I felt a spark."]})
bank.push({i:bank.length,t:12,a:["a profile pic", "ein Profilbild", "I changed my profile pic."]})
bank.push({i:bank.length,t:12,a:["a selfie", "ein Selbstporträt mit dem Handy", "Let’s take a selfie."]})
bank.push({i:bank.length,t:12,a:["a mirror selfie", "ein Foto von sich selbst im Spiegel", "He posted a mirror selfie."]})
bank.push({i:bank.length,t:12,a:["a group shot", "ein Gruppenfoto", "Which one is you in the group shot?"]})
bank.push({i:bank.length,t:12,a:["a close-up", "eine Nahaufnahme", "Add a close-up."]})
bank.push({i:bank.length,t:12,a:["a candid shot", "ein ungestelltes Foto", "I like that candid shot."]})
bank.push({i:bank.length,t:12,a:["a blurry snap", "ein unscharfer Schnappschuss", "All I have is a blurry snap."]})
bank.push({i:bank.length,t:12,a:["a blank bio", "ein leerer Profiltext", "She has a blank bio."]})
bank.push({i:bank.length,t:12,a:["a match notification", "eine Meldung über einen neuen Treffer", "I got a match notification."]})
bank.push({i:bank.length,t:12,a:["a verified badge", "ein Zeichen für ein bestätigtes Profil", "Look for the verified badge."]})
bank.push({i:bank.length,t:12,a:["a dealbreaker list", "eine Liste von Ausschlusskriterien", "My dealbreaker list is short."]})
bank.push({i:bank.length,t:12,a:["a catfish", "jemand mit erfundener Online-Identität", "I think that account is a catfish."]})
bank.push({i:bank.length,t:12,a:["a bot account", "ein automatisiertes Nutzerkonto", "That’s a bot account."]})
bank.push({i:bank.length,t:12,a:["a match queue", "eine Warteliste möglicher Treffer", "Check your match queue."]})
bank.push({i:bank.length,t:12,a:["a paid perk", "ein kostenpflichtiger Vorteil", "That filter is a paid perk."]})
bank.push({i:bank.length,t:12,a:["a swipe session", "eine Runde durch Profile swipen", "That was a long swipe session."]})
bank.push({i:bank.length,t:12,a:["a dating drought", "eine längere Zeit ohne Dates", "My dating drought is over."]})
bank.push({i:bank.length,t:12,a:["a profile makeover", "eine komplette Profilüberarbeitung", "I need a profile makeover."]})
bank.push({i:bank.length,t:12,a:["a conversation starter", "ein guter Gesprächsaufhänger", "Your dog is a conversation starter."]})
bank.push({i:bank.length,t:12,a:["a dating pool", "der Kreis potenzieller Partner", "It’s a small dating pool."]})
bank.push({i:bank.length,t:13,a:["a voice note", "eine Sprachnachricht", "Send me a voice note."]})
bank.push({i:bank.length,t:13,a:["a one-word reply", "eine Antwort aus nur einem Wort", "I got a one-word reply."]})
bank.push({i:bank.length,t:13,a:["a double text", "eine zweite Nachricht vor einer Antwort", "Was that a double text?"]})
bank.push({i:bank.length,t:13,a:["a typo in my opener", "ein Tippfehler im ersten Anschreiben", "I spotted a typo in my opener."]})
bank.push({i:bank.length,t:13,a:["a slow texter", "jemand, der langsam auf Nachrichten antwortet", "I’m a slow texter."]})
bank.push({i:bank.length,t:13,a:["a dry texter", "jemand, der sehr wortkarg schreibt", "He’s a dry texter."]})
bank.push({i:bank.length,t:13,a:["a quick call", "ein kurzes Telefonat", "Fancy a quick call?"]})
bank.push({i:bank.length,t:13,a:["a video chat", "ein Gespräch per Video", "Let’s try a video chat."]})
bank.push({i:bank.length,t:13,a:["a running joke", "ein wiederkehrender Witz", "That became a running joke."]})
bank.push({i:bank.length,t:13,a:["an inside joke", "ein Witz, den nur Eingeweihte verstehen", "It’s an inside joke."]})
bank.push({i:bank.length,t:13,a:["a shared interest", "ein gemeinsames Interesse", "We found a shared interest."]})
bank.push({i:bank.length,t:13,a:["a genuine compliment", "ein ehrliches Kompliment", "That was a genuine compliment."]})
bank.push({i:bank.length,t:13,a:["a cheeky question", "eine freche Frage", "Can I ask a cheeky question?"]})
bank.push({i:bank.length,t:13,a:["a gentle nudge", "eine freundliche Erinnerung", "Just a gentle nudge about Friday."]})
bank.push({i:bank.length,t:13,a:["a heart emoji", "ein Herzsymbol im Chat", "She sent a heart emoji."]})
bank.push({i:bank.length,t:13,a:["a read receipt", "eine Lesebestätigung", "I turned off read receipts."]})
bank.push({i:bank.length,t:13,a:["a missed call", "ein verpasster Anruf", "I saw a missed call."]})
bank.push({i:bank.length,t:13,a:["a first message", "die erste Nachricht", "Who sent the first message?"]})
bank.push({i:bank.length,t:13,a:["a quick heads-up", "ein kurzer Hinweis vorab", "Just a quick heads-up, I’ll be late."]})
bank.push({i:bank.length,t:13,a:["a goodnight text", "eine Gute-Nacht-Nachricht", "He sent a goodnight text."]})

topics.push('Gym Reaper','Nine to Die','Hangxiety','Emotional Damage','Broke AF','Resting Brunch Face')
topicHints.push('Fitness & Muskelkater','Büro & Karriere','Party & Kater','Sprüche & Konter','Geld & Pleiten','Brunch & Kaffee');
`gym rat|Fitnessstudio-Stammgast|My cat thinks I’m a gym rat.
leg day|Beintraining|It’s leg day. Send a lift.
spot me|sicher mich ab|Can you spot me on the bench?
gains|Muskelzuwachs|Where are my gains?
swole|aufgepumpt|You’re looking swole.
shredded|extrem definiert|He got shredded for summer.
ripped|durchtrainiert|Even his dog looks ripped.
jacked|richtig muskulös|When did you get so jacked?
the pump|pralles Muskelgefühl|I miss the pump already.
pump iron|Eisen stemmen|We pump iron before work.
hit the gym|trainieren gehen|Let’s hit the gym at six.
rep|Wiederholung|One more rep, mate.
drop set|Satz mit sinkendem Gewicht|That drop set humbled me.
superset|zwei Übungen ohne Pause|Try a superset today.
max out|ans Limit gehen|Don’t max out alone.
personal best|persönlicher Rekord|That’s a personal best!
bulk up|Masse aufbauen|I’m trying to bulk up.
cutting|in der Definitionsphase|I’m cutting until June.
clean bulk|kontrollierter Masseaufbau|Pizza ruined my clean bulk.
cheat meal|Schummelmahlzeit|My cheat meal lasted a week.
rest day|Ruhetag|My favourite workout is rest day.
pre-workout|Trainingsbooster|That pre-workout kicked in.
protein shake|Eiweißdrink|My protein shake tastes like chalk.
meal prep|Vorkochen|Sunday means meal prep.
gym bro|Fitnesskumpel|My gym bro brought snacks.
gym crush|Schwarm im Fitnessstudio|My gym crush saw me trip.
cardio bunny|Ausdauerfan|She’s a cardio bunny.
chicken legs|dünne Beinchen|These chicken legs run marathons.
abs|Bauchmuskeln|My abs are undercover.
six-pack|Waschbrettbauch|My six-pack is on holiday.
glutes|Pomuskeln|My glutes hate stairs.
quads|vordere Oberschenkelmuskeln|My quads are on fire.
lats|breite Rückenmuskeln|I can feel my lats.
core|Rumpfmuskulatur|Brace your core.
form check|Technikprüfung|Can I get a form check?
ego lifting|zu schwer heben aus Angeberei|Ego lifting looks painful.
skip leg day|Beintraining schwänzen|Never skip leg day.
work in|sich am Gerät abwechseln|Can I work in?
rack your weights|räum die Gewichte weg|Please rack your weights.
bench|Bankdrücken machen|How much do you bench?
deadlift|Kreuzheben|That deadlift felt heavy.
squat rack|Kniebeugenständer|Who’s curling in the squat rack?
burnout set|Satz bis zur Erschöpfung|Finish with a burnout set.
feel the burn|das Muskelbrennen spüren|I feel the burn already.
sore|vom Muskelkater geplagt|I’m too sore to sit.
gas out|außer Puste geraten|I gas out after ten seconds.
beast mode|volle Power|She went into beast mode.
crush a workout|ein Training rocken|Let’s crush a workout.
cool down|locker auslaufen|Time to cool down.
gym selfie|Trainingsselfie|No gym selfie today.`.split('\n').forEach(line=>bank.push({i:bank.length,t:14,a:line.split('|')}));
`circle back|später darauf zurückkommen|Let’s circle back next year.
touch base|sich kurz abstimmen|Can we touch base after lunch?
quick sync|kurze Abstimmung|Our quick sync took two hours.
hop on a call|kurz telefonieren|Can we hop on a call?
ping me|schreib mir kurz|Ping me when it’s done.
loop me in|bezieh mich mit ein|Please loop me in.
in the loop|auf dem Laufenden|Keep me in the loop.
out of office|außer Haus|My out of office is on.
desk lunch|Mittagessen am Schreibtisch|Another sad desk lunch.
water cooler talk|Büroklatsch|I miss the water cooler talk.
office politics|Machtspiele im Büro|I avoid office politics.
brown-noser|Schleimer|Nobody likes a brown-noser.
micromanage|jedes Detail kontrollieren|Don’t micromanage my coffee breaks.
quiet quitting|Dienst nach Vorschrift|They call it quiet quitting.
rage quit|wutentbrannt kündigen|I nearly rage quit on Monday.
clock in|einstempeln|I clock in at nine.
clock out|ausstempeln|Can I clock out now?
call in sick|sich krankmelden|I had to call in sick.
pull a sickie|krankfeiern|Did he pull a sickie again?
workaholic|Arbeitstier|Even our workaholic left early.
burned out|ausgebrannt|I’m burned out by Tuesday.
swamped|mit Arbeit überhäuft|I’m swamped right now.
snowed under|mit Arbeit eingedeckt|We’re snowed under with orders.
on my plate|auf meiner Aufgabenliste|I have enough on my plate.
bandwidth|freie Kapazität|Do you have the bandwidth?
hard stop|festes Ende, ich muss pünktlich los|I have a hard stop at five.
back-to-back|direkt hintereinander|My meetings are back-to-back.
crunch time|heiße Endphase|It’s crunch time, team.
fire drill|hektische Notfallaktion|Every Friday brings a fire drill.
low-hanging fruit|leicht erreichbare Ziele|Start with the low-hanging fruit.
move the needle|etwas spürbar voranbringen|Will this move the needle?
think outside the box|unkonventionell denken|Let’s think outside the box.
take it offline|es separat besprechen|Let’s take it offline.
park that|das zurückstellen|Can we park that for now?
run it by me|leg es mir kurz vor|Run it by me first.
sign off on|offiziell genehmigen|Who can sign off on this?
greenlight|grünes Licht geben|They might greenlight my holiday.
push back|Widerstand leisten|We need to push back.
pass the buck|Verantwortung abschieben|Don’t pass the buck.
throw me under the bus|mich ans Messer liefern|Don’t throw me under the bus.
pick up the slack|die Arbeit anderer auffangen|I always pick up the slack.
learn the ropes|sich einarbeiten|Give me time to learn the ropes.
newbie|Neuling|I’m the office newbie.
side hustle|Nebenverdienst|My side hustle pays the rent.
daily grind|täglicher Trott|Back to the daily grind.
rat race|Karrierehamsterrad|I escaped the rat race.
payday|Zahltag|Is it payday yet?
golden handcuffs|finanzielle Bindung an den Job|That bonus comes with golden handcuffs.
jump ship|die Firma verlassen|Half the team wants to jump ship.
you’re on mute|du bist stummgeschaltet|Great speech, but you’re on mute.`.split('\n').forEach(line=>bank.push({i:bank.length,t:15,a:line.split('|')}));
`hangxiety|Kater mit Angstgefühl|The hangxiety is real.
hungover|verkatert|I’m still hungover.
rough night|harte Nacht|Rough night, mate?
big night out|ausgiebige Partynacht|We had a big night out.
pre-drinks|Vorglühen|Pre-drinks at mine?
house party|Hausparty|Who invited my dad to the house party?
party animal|Partylöwe|Gran is a party animal.
party pooper|Spaßbremse|Don’t be a party pooper.
buzzkill|Stimmungskiller|That song is a buzzkill.
tipsy|leicht beschwipst|I felt tipsy after dinner.
wasted|stockbetrunken|He was wasted by ten.
plastered|sturzbetrunken|They got plastered last night.
hammered|völlig dicht|He turned up hammered.
sober|nüchtern|I stayed sober all night.
designated driver|eingeteilter nüchterner Fahrer|I’m the designated driver.
last orders|letzte Bestellrunde|They called last orders.
my round|meine Runde|It’s my round.
on the house|aufs Haus|Dessert is on the house.
open bar|Freigetränke an der Bar|There’s an open bar.
bar tab|offene Rechnung an der Bar|Who paid my bar tab?
pub crawl|Kneipentour|The pub crawl ended early.
dance floor|Tanzfläche|Dad cleared the dance floor.
bust a move|einen Tanzmove hinlegen|Watch me bust a move.
throw shapes|wild abtanzen|We throw shapes on Fridays.
night owl|Nachteule|I’m a night owl.
afterparty|Party danach|Where’s the afterparty?
crash at mine|bei mir übernachten|You can crash at mine.
pass out|das Bewusstsein verlieren|I saw him pass out.
blackout|Filmriss|She had a blackout.
a blur|eine verschwommene Erinnerung|Last night is a blur.
piece it together|es rekonstruieren|Help me piece it together.
drunk text|betrunkene Nachricht|I sent my boss a drunk text.
pocket dial|versehentlicher Taschenanruf|That was a pocket dial.
walk of shame|peinlicher Heimweg|I did the walk of shame.
morning after|Morgen danach|The morning after was brutal.
beer fear|Angst vor gestrigen Peinlichkeiten|I woke up with beer fear.
the spins|Drehschwindel|I’ve got the spins.
pounding headache|pochende Kopfschmerzen|I woke up with a pounding headache.
queasy|flau im Magen|I feel queasy.
wrecked|völlig fertig|I look wrecked.
sleep it off|es ausschlafen|I need to sleep it off.
lie-in|langes Ausschlafen|I deserve a lie-in.
greasy spoon|einfacher Imbiss|We found a greasy spoon.
fry-up|gebratenes englisches Frühstück|A fry-up sounds great.
damage control|Schadensbegrenzung|Time for damage control.
delete the evidence|die Beweise löschen|Please delete the evidence.
never again|nie wieder|Never again, I swear.
call it a night|den Abend beenden|Let’s call it a night.
Irish goodbye|Abgang ohne Verabschiedung|I pulled an Irish goodbye.
home safe|sicher zu Hause|Text me when you’re home safe.`.split('\n').forEach(line=>bank.push({i:bank.length,t:16,a:line.split('|')}));
`emotional damage|seelischer Schaden|That haircut caused emotional damage.
roast me|zieh mich durch den Kakao|Go on, roast me.
clap back|scharf kontern|She knows how to clap back.
sick burn|böser Spruch|That was a sick burn.
low blow|Schlag unter die Gürtellinie|That was a low blow.
cheap shot|unfairer Seitenhieb|That joke was a cheap shot.
backhanded compliment|vergiftetes Kompliment|Nice backhanded compliment, thanks.
throw shade|versteckt lästern|Why throw shade at me?
side-eye|skeptischer Seitenblick|Even my dog gave me side-eye.
eye roll|Augenrollen|I saw that eye roll.
salty|angefressen|Still salty about losing?
petty|kleinlich|That’s impressively petty.
savage comeback|gnadenloser Konter|What a savage comeback!
brutal honesty|schonungslose Ehrlichkeit|You asked for brutal honesty.
too soon|zu früh für den Witz|Too soon for divorce jokes?
read the room|die Stimmung einschätzen|Read the room, mate.
take a hint|einen Wink verstehen|Can’t you take a hint?
get a grip|reiß dich zusammen|Get a grip, it’s just lunch.
cry me a river|heul doch|You lost one follower? Cry me a river.
nice try|netter Versuch|Nice try, detective.
as if|als ob|As if I’d miss that!
big deal|na und|You beat a toddler. Big deal.
who asked|wer hat gefragt|Cool story, but who asked?
good for you|schön für dich|Another medal? Good for you.
bless your heart|ach, du Herzchen|You tried, bless your heart.
in your dreams|träum weiter|Dating my sister? In your dreams.
keep dreaming|träum ruhig weiter|A free upgrade? Keep dreaming.
hard pass|ganz klares Nein|Karaoke with my ex? Hard pass.
not impressed|wenig begeistert|The cat looks decidedly not impressed.
zero chill|null Gelassenheit|My group chat has zero chill.
hit a nerve|einen wunden Punkt treffen|Did I hit a nerve?
that stings|das tut weh|Even Mum laughed. That stings.
bruised ego|angeknackstes Ego|Ice won’t fix a bruised ego.
fragile ego|empfindliches Ego|Handle his fragile ego with care.
rent-free|ungewollt ständig im Kopf|That insult lives rent-free in my head.
caught off guard|kalt erwischt|That comeback caught me off guard.
left speechless|sprachlos gemacht|I was left speechless.
second-hand embarrassment|Fremdscham|I felt second-hand embarrassment.
facepalm|Griff an die Stirn|That deserved a facepalm.
foot in my mouth|ins Fettnäpfchen getreten|I put my foot in my mouth again.
dig yourself deeper|dich weiter reinreiten|Stop before you dig yourself deeper.
own goal|Eigentor|That insult was an own goal.
walk it back|eine Aussage zurücknehmen|Too late to walk it back.
no hard feelings|nichts für ungut|No hard feelings, right?
can’t take a joke|versteht keinen Spaß|He can’t take a joke.
dish it out|verbal austeilen|You can dish it out.
below the belt|unter der Gürtellinie|That comment was below the belt.
take the L|die Niederlage akzeptieren|Just take the L.
you wish|das hättest du gern|Me, jealous? You wish.
mic drop|souveräner Schlusspunkt|That final line was a mic drop.`.split('\n').forEach(line=>bank.push({i:bank.length,t:17,a:line.split('|')}));
`broke AF|komplett pleite|It’s payday and I’m broke AF.
skint|blank|I’m skint till Friday.
flat broke|bettelarm|We’re flat broke again.
strapped for cash|knapp bei Kasse|I’m strapped for cash this month.
short on cash|zu wenig Bargeld dabei|I’m short on cash today.
penniless|mittellos|I arrived penniless.
loaded|steinreich|His hamster looks loaded.
rolling in it|im Geld schwimmen|They must be rolling in it.
filthy rich|stinkreich|Her cat is filthy rich.
big spender|jemand mit lockerer Geldbörse|Look at you, big spender!
cheapskate|Geizhals|Don’t be a cheapskate.
tight-fisted|knauserig|My boss is tight-fisted.
penny-pinching|übertrieben sparsam|Enough with the penny-pinching.
on a budget|mit begrenztem Budget|We’re travelling on a budget.
shoestring budget|winziges Budget|We made this on a shoestring budget.
live paycheck to paycheck|von Gehalt zu Gehalt leben|We live paycheck to paycheck.
make ends meet|über die Runden kommen|I tutor to make ends meet.
in the red|im Minus|My account is in the red.
overdrawn|überzogen|My account is overdrawn again.
card declined|Karte abgelehnt|Card declined. Goodbye, cheese.
maxed out|komplett ausgeschöpft|My credit card is maxed out.
rainy day fund|Notgroschen|The vet emptied my rainy day fund.
nest egg|finanzielles Polster|That’s my little nest egg.
spare change|übriges Kleingeld|Got any spare change?
chump change|lächerlich kleiner Betrag|That’s chump change to him.
pocket money|Taschengeld|I saved my pocket money.
loose change|loses Kleingeld|I found loose change in the sofa.
a fiver|ein Fünfer|It cost a fiver.
money pit|Geldgrab|This car is a money pit.
bucks|Dollar umgangssprachlich|I owe you five bucks.
a grand|ein Tausender|Rent is a grand.
dough|Kohle|Where’s the dough?
fork out|widerwillig hinblättern|I had to fork out for repairs.
splurge|sich etwas Teures gönnen|Let’s splurge on dessert.
blow my paycheck|mein Gehalt verprassen|I might blow my paycheck on trainers.
impulse buy|Spontankauf|The kayak was an impulse buy.
buyer’s remorse|Kaufreue|I’ve got buyer’s remorse.
retail therapy|Frustshopping|I need some retail therapy.
rip-off|Abzocke|What a rip-off!
pricey|ganz schön teuer|That salad looks pricey.
dirt cheap|spottbillig|The tickets were dirt cheap.
a steal|ein echtes Schnäppchen|At five quid it’s a steal.
cost an arm and a leg|ein Vermögen kosten|Those shoes cost an arm and a leg.
break the bank|das Budget sprengen|Dinner won’t break the bank.
chip in|etwas beisteuern|Can everyone chip in?
split the bill|die Rechnung teilen|Let’s split the bill.
pick up the tab|die Rechnung übernehmen|I’ll pick up the tab.
spot me a tenner|leih mir einen Zehner|Can you spot me a tenner?
pay me back|zahl mir das Geld zurück|Pay me back on Friday.
cash flow|Geldfluss|My cash flow has stopped flowing.`.split('\n').forEach(line=>bank.push({i:bank.length,t:18,a:line.split('|')}));
`bottomless brunch|Brunch mit Getränkeflatrate|We booked bottomless brunch.
brunch spot|Brunchlokal|This is my secret brunch spot.
all-day breakfast|ganztägiges Frühstück|They serve all-day breakfast.
breakfast in bed|Frühstück im Bett|I ordered breakfast in bed.
brekkie|Frühstück|What’s for brekkie?
peckish|leicht hungrig|I’m feeling peckish.
hangry|vor Hunger gereizt|Feed me before I get hangry.
starving|am Verhungern|I’m starving over here.
stuffed|pappsatt|I’m stuffed after one pancake.
food coma|Fresskoma|I’m in a food coma.
food baby|Essensbauch|Meet my food baby.
sweet tooth|Vorliebe für Süßes|I’ve got a sweet tooth.
comfort food|Essen für die Seele|Toast is my comfort food.
guilty pleasure|heimliches Laster|Cold pizza is my guilty pleasure.
craving|Heißhunger|I’ve got a craving for waffles.
grab a bite|eine Kleinigkeit essen gehen|Let’s grab a bite.
dig in|hau rein|Don’t wait for me, dig in!
wolf down|hastig verschlingen|I watched him wolf down six eggs.
polish off|restlos aufessen|I could polish off another stack.
save me a bite|lass mir einen Bissen übrig|Please save me a bite.
just a nibble|nur ein kleiner Happen|I’ll have just a nibble.
the usual|das Übliche|I’ll have the usual.
on the side|separat dazu|Dressing on the side, please.
hold the onions|ohne Zwiebeln bitte|Hold the onions, I’ve got a date.
extra crispy|besonders knusprig|Make mine extra crispy.
sunny-side up|Spiegelei mit Eigelb oben|I like my eggs sunny-side up.
over easy|kurz beidseitig gebraten|Two eggs over easy, please.
runny yolk|flüssiges Eigelb|I love a runny yolk.
poached eggs|pochierte Eier|Who ordered poached eggs?
scrambled eggs|Rührei|My scrambled eggs went cold.
smashed avo|zerdrückte Avocado|Smashed avo costs how much?
hash browns|Kartoffelrösti|I’d trade you for hash browns.
short stack|kleine Portion Pancakes|I’ll get a short stack.
full English|komplettes englisches Frühstück|A full English for me, please.
cuppa joe|Tässchen Kaffee|I need a cuppa joe.
caffeine fix|dringend nötige Portion Koffein|Time for my caffeine fix.
double shot|doppelter Espresso im Getränk|Make it a double shot.
decaf|entkoffeinierter Kaffee|Who swapped mine for decaf?
oat milk|Hafermilch|Do you charge extra for oat milk?
free refills|kostenloses Nachschenken|Do you offer free refills?
to go|zum Mitnehmen|One latte to go.
doggy bag|Tüte für Essensreste|Can I get a doggy bag?
table for two|Tisch für zwei|A table for two, please.
walk-ins|Gäste ohne Reservierung|Do you take walk-ins?
waitlist|Warteliste|We’re on the waitlist.
queue jumper|Vordrängler|That queue jumper stole our table.
worth the wait|das Warten wert|Those waffles were worth the wait.
picture-perfect|wie aus dem Bilderbuch|My toast looks picture-perfect.
the camera eats first|erst fotografieren, dann essen|Wait, the camera eats first!
resting brunch face|grimmiger Blick beim Brunch|That’s just my resting brunch face.`.split('\n').forEach(line=>bank.push({i:bank.length,t:19,a:line.split('|')}));

topics.push(...["Maxxing Out", "Unc Status", "Slopaganda", "Beige Flag Bingo", "Canon Event", "Cortisol-Coded", "Main Character Energy"])
topicHints.push(...["Selbstoptimierung & Wellness-Wahn", "Slang, bei dem du dich alt fühlst", "KI-Müll & Fake-Content", "Schräge Date-Macken", "Peinlich, aber jeder erlebt’s", "Stress & Montagsgefühle", "Drama & Selbstinszenierung"])
;[
 [
  "What are you maxxing out?",
  "Was optimierst du bis zum Anschlag?",
  "My entire morning routine.",
  "Meine komplette Morgenroutine."
 ],
 [
  "Are you sleepmaxxing?",
  "Willst du deinen Schlaf perfektionieren?",
  "I even track my naps.",
  "Ich zeichne sogar meine Nickerchen auf."
 ],
 [
  "What's your step count?",
  "Wie viele Schritte hast du geschafft?",
  "I'm pacing the kitchen.",
  "Ich gehe in der Küche auf und ab."
 ],
 [
  "Another cold plunge?",
  "Schon wieder ein Eisbad?",
  "I'll stick to warm showers.",
  "Ich bleibe bei warmen Duschen."
 ],
 [
  "Is that a habit tracker?",
  "Ist das ein Gewohnheitstracker?",
  "I tick every box.",
  "Ich hake jedes Kästchen ab."
 ],
 [
  "Why the blackout curtains?",
  "Wozu die Verdunkelungsvorhänge?",
  "I'm chasing perfect sleep.",
  "Ich jage dem perfekten Schlaf hinterher."
 ],
 [
  "What's in your smoothie?",
  "Was ist in deinem Smoothie?",
  "Everything but the kitchen sink.",
  "So ziemlich alles, was es gibt."
 ],
 [
  "Proteinmaxxing again?",
  "Schon wieder auf möglichst viel Eiweiß aus?",
  "Even my pudding has protein.",
  "Sogar mein Pudding enthält Eiweiß."
 ],
 [
  "Do you ever switch off?",
  "Schaltest du auch mal ab?",
  "I schedule downtime.",
  "Ich plane Erholungspausen ein."
 ],
 [
  "What's your morning ritual?",
  "Was ist dein Morgenritual?",
  "Coffee before conversation.",
  "Erst Kaffee, dann reden."
 ],
 [
  "Why two smartwatches?",
  "Warum zwei Smartwatches?",
  "I want a second opinion.",
  "Ich will eine zweite Meinung."
 ],
 [
  "Did you hit your goal?",
  "Hast du dein Ziel erreicht?",
  "I smashed my personal best.",
  "Ich habe meinen persönlichen Rekord pulverisiert."
 ],
 [
  "How's the wellness kick going?",
  "Wie läuft deine Wellnessphase?",
  "My wallet needs a break.",
  "Meine Geldbörse braucht eine Pause."
 ],
 [
  "Is that a standing desk?",
  "Ist das ein Stehschreibtisch?",
  "It doubles as a clothes rack.",
  "Er dient auch als Kleiderständer."
 ],
 [
  "Why are you offline?",
  "Warum bist du offline?",
  "I'm cutting back on screen time.",
  "Ich reduziere meine Bildschirmzeit."
 ],
 [
  "Going for a glow-up?",
  "Willst du dein Aussehen aufpolieren?",
  "I'm starting with a haircut.",
  "Ich fange mit einem Haarschnitt an."
 ],
 [
  "What about rest days?",
  "Was ist mit Ruhetagen?",
  "Recovery counts too.",
  "Erholung zählt auch."
 ],
 [
  "Do you meal prep?",
  "Kochst du auf Vorrat?",
  "Sunday is batch cooking day.",
  "Sonntags koche ich große Mengen vor."
 ],
 [
  "How's your streak?",
  "Wie läuft deine Serie?",
  "I broke it yesterday.",
  "Gestern ist sie gerissen."
 ],
 [
  "What's cozymaxxing?",
  "Was heißt „Cozymaxxing“?",
  "Blankets, candles and zero plans.",
  "Decken, Kerzen und keinerlei Pläne."
 ],
 [
  "Another life hack?",
  "Noch ein Alltagstrick?",
  "This one saves ten seconds.",
  "Der hier spart zehn Sekunden."
 ],
 [
  "Is it worth the hype?",
  "Ist der Hype gerechtfertigt?",
  "It's mostly clever marketing.",
  "Es ist vor allem geschickte Werbung."
 ],
 [
  "How do you wind down?",
  "Wie kommst du zur Ruhe?",
  "I put my phone away.",
  "Ich lege mein Handy weg."
 ],
 [
  "Are you keeping score?",
  "Zählst du die Punkte mit?",
  "My watch does it for me.",
  "Meine Uhr erledigt das für mich."
 ],
 [
  "Can we skip the routine?",
  "Können wir die Routine auslassen?",
  "Let's just enjoy breakfast.",
  "Genießen wir einfach das Frühstück."
 ],
 [
  "Did you just call me unc?",
  "Hast du mich gerade Onkel genannt?",
  "You've reached unc status.",
  "Du bist jetzt offiziell von der älteren Sorte."
 ],
 [
  "Am I showing my age?",
  "Merkt man mir mein Alter an?",
  "You printed the directions.",
  "Du hast die Wegbeschreibung ausgedruckt."
 ],
 [
  "What's a mixtape?",
  "Was ist ein Mixtape?",
  "That question hurts.",
  "Diese Frage tut weh."
 ],
 [
  "Is this vintage?",
  "Ist das ein Stück aus früheren Zeiten?",
  "I bought it new.",
  "Ich hab es damals neu gekauft."
 ],
 [
  "Remember dial-up internet?",
  "Erinnerst du dich an Internet per Einwahlmodem?",
  "I can still hear it.",
  "Ich höre das Geräusch immer noch."
 ],
 [
  "Who's on the lineup?",
  "Wer tritt alles auf?",
  "I only know the headliner.",
  "Ich kenne nur den Hauptact."
 ],
 [
  "Do people still say cool?",
  "Sagt man noch cool?",
  "Depends on your crowd.",
  "Kommt auf deinen Freundeskreis an."
 ],
 [
  "Why are you squinting?",
  "Warum kneifst du die Augen zusammen?",
  "The font keeps shrinking.",
  "Die Schrift wird immer kleiner."
 ],
 [
  "Is eight too early?",
  "Ist acht zu früh?",
  "That's practically bedtime.",
  "Das ist praktisch schon Schlafenszeit."
 ],
 [
  "Is that your ringtone?",
  "Ist das dein Klingelton?",
  "It used to be a hit.",
  "Das war mal ein Hit."
 ],
 [
  "Can you burn a CD?",
  "Kannst du eine CD brennen?",
  "I haven't done that in ages.",
  "Das habe ich ewig nicht gemacht."
 ],
 [
  "Was that before my time?",
  "War das vor meiner Zeit?",
  "Way before you were born.",
  "Lange vor deiner Geburt."
 ],
 [
  "Why the thumbs-up emoji?",
  "Warum das Daumen-hoch-Emoji?",
  "I thought it meant okay.",
  "Ich dachte, das heißt okay."
 ],
 [
  "What's a landline?",
  "Was ist ein Festnetzanschluss?",
  "Ask your grandparents.",
  "Frag deine Großeltern."
 ],
 [
  "Are you on TikTok?",
  "Bist du auf TikTok?",
  "I'm still figuring out hashtags.",
  "Ich versuche noch, Hashtags zu verstehen."
 ],
 [
  "Is that a dad joke?",
  "Ist das so ein typischer Papa-Witz?",
  "It's a timeless classic.",
  "Das ist ein zeitloser Klassiker."
 ],
 [
  "Do you feel old yet?",
  "Fühlst du dich schon alt?",
  "My knees certainly do.",
  "Meine Knie auf jeden Fall."
 ],
 [
  "Can we turn it down?",
  "Können wir leiser drehen?",
  "You sound like my mum.",
  "Du klingst wie meine Mama."
 ],
 [
  "Did you say back in my day?",
  "Hast du gerade zu meiner Zeit gesagt?",
  "I've become my father.",
  "Ich bin wie mein Vater geworden."
 ],
 [
  "Is that song a cover?",
  "Ist das Lied eine Coverversion?",
  "I prefer the original.",
  "Mir gefällt das Original besser."
 ],
 [
  "Why do you text like that?",
  "Warum schreibst du so komische Nachrichten?",
  "I like full sentences.",
  "Ich mag vollständige Sätze."
 ],
 [
  "Are skinny jeans out?",
  "Sind enge Jeans aus der Mode?",
  "They'll come back around.",
  "Sie kommen wieder in Mode."
 ],
 [
  "How old is that photo?",
  "Wie alt ist das Foto?",
  "Let's not do the maths.",
  "Rechnen wir das lieber nicht aus."
 ],
 [
  "Who taught you that slang?",
  "Wer hat dir diesen Slang beigebracht?",
  "My niece keeps me updated.",
  "Meine Nichte hält mich auf dem Laufenden."
 ],
 [
  "Still young at heart?",
  "Im Herzen noch jung?",
  "Just don't ask my back.",
  "Frag bloß nicht meinen Rücken."
 ],
 [
  "Is this slopaganda?",
  "Ist das Propaganda aus KI-Müll?",
  "It looks designed to mislead.",
  "Das soll wohl gezielt täuschen."
 ],
 [
  "What's filling your feed?",
  "Was überschwemmt deinen Feed?",
  "Nothing but AI slop.",
  "Nur liebloser KI-Müll."
 ],
 [
  "Is this footage real?",
  "Sind diese Aufnahmen echt?",
  "Check the original upload.",
  "Prüf den ursprünglichen Upload."
 ],
 [
  "Who posted it first?",
  "Wer hat es zuerst gepostet?",
  "The source is unclear.",
  "Die Quelle ist unklar."
 ],
 [
  "Did she actually say that?",
  "Hat sie das wirklich gesagt?",
  "The audio sounds dubbed.",
  "Der Ton klingt nachsynchronisiert."
 ],
 [
  "Is that a deepfake?",
  "Ist das ein täuschend echtes KI-Fake?",
  "I can't tell for sure.",
  "Ich kann es nicht mit Sicherheit sagen."
 ],
 [
  "Why is everyone sharing this?",
  "Warum teilen das alle?",
  "Outrage gets clicks.",
  "Empörung bringt Klicks."
 ],
 [
  "Have you read the article?",
  "Hast du den Artikel gelesen?",
  "The headline is misleading.",
  "Die Überschrift ist irreführend."
 ],
 [
  "Where's the full clip?",
  "Wo ist der ganze Ausschnitt?",
  "They cut out the context.",
  "Sie haben den Zusammenhang herausgeschnitten."
 ],
 [
  "Is there a date on it?",
  "Steht ein Datum drauf?",
  "It's years out of date.",
  "Das ist seit Jahren veraltet."
 ],
 [
  "Can anyone verify this?",
  "Kann das jemand bestätigen?",
  "Let's cross-check the claims.",
  "Prüfen wir die Aussagen anhand weiterer Quellen."
 ],
 [
  "Does the quote match?",
  "Stimmt das Zitat überein?",
  "Someone changed the wording.",
  "Jemand hat den Wortlaut verändert."
 ],
 [
  "Who benefits from this?",
  "Wer profitiert davon?",
  "Follow the money.",
  "Folge der Spur des Geldes."
 ],
 [
  "Is the account genuine?",
  "Ist das Konto echt?",
  "It's a copycat account.",
  "Das Konto ahmt ein anderes nach."
 ],
 [
  "What's a content farm?",
  "Was ist eine Content-Farm?",
  "It churns out cheap posts.",
  "Sie produziert massenhaft billige Beiträge."
 ],
 [
  "Is this satire?",
  "Ist das Satire?",
  "The label got cropped out.",
  "Der Hinweis wurde weggeschnitten."
 ],
 [
  "Why the identical comments?",
  "Warum die identischen Kommentare?",
  "They might be bots.",
  "Das könnten Bots sein."
 ],
 [
  "Did you spot the watermark?",
  "Hast du das Wasserzeichen entdeckt?",
  "It's in the bottom corner.",
  "Es ist unten in der Ecke."
 ],
 [
  "Has it been debunked?",
  "Wurde es widerlegt?",
  "The claim fell apart.",
  "Die Behauptung hielt der Prüfung nicht stand."
 ],
 [
  "Can we trust this chart?",
  "Können wir dieser Grafik trauen?",
  "The numbers don't add up.",
  "Die Zahlen passen nicht zusammen."
 ],
 [
  "Why is it trending?",
  "Warum liegt das gerade im Trend?",
  "It's pure rage bait.",
  "Das soll nur Wut auslösen."
 ],
 [
  "Is the image edited?",
  "Ist das Bild bearbeitet?",
  "The shadows look odd.",
  "Die Schatten wirken seltsam."
 ],
 [
  "Did they issue a correction?",
  "Haben sie eine Berichtigung veröffentlicht?",
  "They quietly deleted it.",
  "Sie haben es stillschweigend gelöscht."
 ],
 [
  "Should I forward this?",
  "Soll ich das weiterleiten?",
  "Hold off until we know more.",
  "Warte, bis wir mehr wissen."
 ],
 [
  "What's your verdict?",
  "Wie lautet dein Urteil?",
  "There's not enough evidence.",
  "Es gibt zu wenige Belege."
 ],
 [
  "What's his beige flag?",
  "Was ist seine harmlose Macke?",
  "He names his houseplants.",
  "Er gibt seinen Zimmerpflanzen Namen."
 ],
 [
  "Would that put you off?",
  "Würde dich das abschrecken?",
  "It's more of a quirk.",
  "Das ist eher eine Eigenart."
 ],
 [
  "Does she always do that?",
  "Macht sie das immer?",
  "Only on first dates.",
  "Nur beim ersten Date."
 ],
 [
  "Why bring a ruler?",
  "Wozu ein Lineal mitbringen?",
  "He measures his pizza.",
  "Er misst seine Pizza ab."
 ],
 [
  "Is she a picky eater?",
  "Ist sie beim Essen wählerisch?",
  "She sorts peas by size.",
  "Sie sortiert Erbsen nach Größe."
 ],
 [
  "What's with the socks?",
  "Was hat es mit den Socken auf sich?",
  "They match his mug.",
  "Sie passen zu seiner Tasse."
 ],
 [
  "Did he rate the water?",
  "Hat er das Wasser bewertet?",
  "He gave it a seven.",
  "Er gab ihm sieben Punkte."
 ],
 [
  "Why so many alarms?",
  "Warum so viele Wecker?",
  "She likes a backup plan.",
  "Sie hat gern einen Plan B."
 ],
 [
  "Is he talking to the lift?",
  "Redet er mit dem Aufzug?",
  "He always says thanks.",
  "Er bedankt sich immer."
 ],
 [
  "What's in her bag?",
  "Was ist in ihrer Tasche?",
  "A tiny bottle of hot sauce.",
  "Eine winzige Flasche scharfe Sauce."
 ],
 [
  "Does that bother you?",
  "Stört dich das?",
  "I find it oddly charming.",
  "Ich finde es seltsam charmant."
 ],
 [
  "Why the spreadsheet?",
  "Wozu die Tabelle?",
  "He ranks every café.",
  "Er erstellt eine Rangliste aller Cafés."
 ],
 [
  "Did she pack snacks?",
  "Hat sie Snacks eingepackt?",
  "We're only crossing the street.",
  "Wir überqueren nur die Straße."
 ],
 [
  "Is that his lucky spoon?",
  "Ist das sein Glückslöffel?",
  "He takes it everywhere.",
  "Er nimmt ihn überallhin mit."
 ],
 [
  "Does he clap at the cinema?",
  "Klatscht er im Kino?",
  "Only after the credits.",
  "Erst nach dem Abspann."
 ],
 [
  "Why take a photo of the door?",
  "Warum die Tür fotografieren?",
  "So she knows it's locked.",
  "Damit sie weiß, dass sie zugesperrt ist."
 ],
 [
  "Did he just wink at himself?",
  "Hat er sich gerade selbst zugezwinkert?",
  "Every mirror gets a wink.",
  "Jeder Spiegel bekommt ein Zwinkern."
 ],
 [
  "Is that a shared calendar?",
  "Ist das ein gemeinsamer Kalender?",
  "It's for her cats.",
  "Der ist für ihre Katzen."
 ],
 [
  "What's his party trick?",
  "Was ist seine Partynummer?",
  "He knows every postcode.",
  "Er kennt jede Postleitzahl."
 ],
 [
  "Why order two desserts?",
  "Warum zwei Desserts bestellen?",
  "She hates making decisions.",
  "Sie entscheidet sich ungern."
 ],
 [
  "Does he iron his jeans?",
  "Bügelt er seine Jeans?",
  "Even his shoelaces.",
  "Sogar seine Schnürsenkel."
 ],
 [
  "Is it a red flag?",
  "Ist das ein Warnsignal?",
  "It's harmless but strange.",
  "Es ist harmlos, aber seltsam."
 ],
 [
  "Why leave at nine sharp?",
  "Warum Punkt neun gehen?",
  "Her sourdough needs feeding.",
  "Ihr Sauerteig muss gefüttert werden."
 ],
 [
  "Would you see him again?",
  "Würdest du ihn wiedersehen?",
  "I'm curious what happens next.",
  "Ich bin neugierig, was als Nächstes passiert."
 ],
 [
  "What's your own weird habit?",
  "Was ist deine eigene seltsame Angewohnheit?",
  "I rehearse ordering coffee.",
  "Ich übe das Kaffeebestellen."
 ],
 [
  "Was that my canon event?",
  "War das mein prägendes Schlüsselerlebnis?",
  "It's a rite of passage.",
  "Da muss man einmal durch."
 ],
 [
  "Did you wave back?",
  "Hast du zurückgewinkt?",
  "They meant the person behind me.",
  "Sie meinten die Person hinter mir."
 ],
 [
  "Did you send it to the group?",
  "Hast du es in die Gruppe geschickt?",
  "I meant to send it privately.",
  "Ich wollte es privat schicken."
 ],
 [
  "Was your mic on?",
  "War dein Mikro an?",
  "Everyone heard me singing.",
  "Alle haben mich singen gehört."
 ],
 [
  "Did you call her Mum?",
  "Hast du sie Mama genannt?",
  "In front of the whole class.",
  "Vor der ganzen Klasse."
 ],
 [
  "How was your first haircut alone?",
  "Wie war dein erster Friseurbesuch allein?",
  "I asked for a fringe.",
  "Ich wollte Stirnfransen."
 ],
 [
  "Did you like an old photo?",
  "Hast du ein altes Foto gelikt?",
  "I was three years deep.",
  "Ich war schon drei Jahre zurückgescrollt."
 ],
 [
  "Was it a push door?",
  "Musste man die Tür drücken?",
  "I kept pulling.",
  "Ich habe einfach weiter an der Tür gezogen."
 ],
 [
  "Did you forget his name?",
  "Hast du seinen Namen vergessen?",
  "Halfway through the introduction.",
  "Mitten in der Vorstellung."
 ],
 [
  "How did the date end?",
  "Wie endete das Date?",
  "We shook hands.",
  "Wir haben uns die Hand gegeben."
 ],
 [
  "Did you trip on stage?",
  "Bist du auf der Bühne gestolpert?",
  "I turned it into a dance.",
  "Ich hab einen Tanz daraus gemacht."
 ],
 [
  "Did you reply to everyone?",
  "Hast du allen geantwortet?",
  "The entire office saw it.",
  "Das ganze Büro hat es gesehen."
 ],
 [
  "Did you miss your stop?",
  "Hast du deine Haltestelle verpasst?",
  "I woke up at the terminus.",
  "Ich bin an der Endstation aufgewacht."
 ],
 [
  "Was it the wrong classroom?",
  "War es der falsche Klassenraum?",
  "I sat through the whole lesson.",
  "Ich bin die ganze Stunde geblieben."
 ],
 [
  "Did your voice crack?",
  "Ist dir die Stimme gekippt?",
  "Right on the high note.",
  "Genau beim hohen Ton."
 ],
 [
  "Did they say enjoy your meal?",
  "Haben sie guten Appetit gewünscht?",
  "I said you too.",
  "Ich hab „Ebenfalls!“ gesagt."
 ],
 [
  "Was your shirt inside out?",
  "Hattest du dein Shirt auf links an?",
  "All day long.",
  "Den ganzen Tag lang."
 ],
 [
  "Did you walk into glass?",
  "Bist du gegen eine Glasscheibe gelaufen?",
  "It was spotless.",
  "Sie war blitzsauber."
 ],
 [
  "Can we laugh about it now?",
  "Können wir jetzt darüber lachen?",
  "Give it another decade.",
  "Gib dem Ganzen noch zehn Jahre."
 ],
 [
  "Do you still cringe?",
  "Ist dir das immer noch peinlich?",
  "Every time I think about it.",
  "Jedes Mal, wenn ich daran denke."
 ],
 [
  "Can I undo that?",
  "Kann ich das rückgängig machen?",
  "The damage is done.",
  "Das Unheil ist schon angerichtet."
 ],
 [
  "Why didn't you warn me?",
  "Warum hast du mich nicht gewarnt?",
  "You had to learn the hard way.",
  "Du musstest es auf die harte Tour lernen."
 ],
 [
  "Has this happened to you?",
  "Ist dir das auch passiert?",
  "We've all been there.",
  "Das haben wir alle schon erlebt."
 ],
 [
  "Would you change anything?",
  "Würdest du etwas ändern?",
  "It built character.",
  "Das hat den Charakter gestärkt."
 ],
 [
  "Any regrets?",
  "Bereust du etwas?",
  "Just the haircut.",
  "Nur den Haarschnitt."
 ],
 [
  "Why is this so cortisol-coded?",
  "Warum wirkt das so stressig?",
  "It's Monday before coffee.",
  "Es ist Montag vor dem ersten Kaffee."
 ],
 [
  "Got the Sunday scaries?",
  "Hast du sonntags schon Bammel vor Montag?",
  "They kick in at six.",
  "Um sechs geht es los."
 ],
 [
  "How's your inbox?",
  "Wie sieht dein Posteingang aus?",
  "It's overflowing.",
  "Er quillt über."
 ],
 [
  "Another urgent email?",
  "Noch eine dringende Mail?",
  "Everything is urgent here.",
  "Hier ist alles dringend."
 ],
 [
  "Can you hop on a call?",
  "Kannst du kurz in ein Telefonat einsteigen?",
  "I'm in back-to-back meetings.",
  "Ich habe eine Besprechung nach der anderen."
 ],
 [
  "What's the deadline?",
  "Wann ist Abgabe?",
  "Yesterday, apparently.",
  "Anscheinend gestern."
 ],
 [
  "Did you sleep well?",
  "Hast du gut geschlafen?",
  "My mind was racing.",
  "Meine Gedanken rasten."
 ],
 [
  "Are you feeling overwhelmed?",
  "Wächst dir alles über den Kopf?",
  "I'm juggling too many things.",
  "Ich mache zu viele Dinge gleichzeitig."
 ],
 [
  "What's that noise?",
  "Was ist das für ein Geräusch?",
  "My work phone won't stop buzzing.",
  "Mein Diensthandy vibriert ununterbrochen."
 ],
 [
  "Can it wait?",
  "Kann das warten?",
  "It's not a priority.",
  "Es hat keine Priorität."
 ],
 [
  "Do you need a hand?",
  "Brauchst du Hilfe?",
  "Could you take this off my plate?",
  "Könntest du mir das abnehmen?"
 ],
 [
  "Why the long face?",
  "Warum machst du so ein langes Gesicht?",
  "They moved the deadline up.",
  "Sie haben die Frist vorgezogen."
 ],
 [
  "Where's the report?",
  "Wo ist der Bericht?",
  "I'm working against the clock.",
  "Ich arbeite unter Zeitdruck."
 ],
 [
  "How much is left?",
  "Wie viel ist noch übrig?",
  "I've barely made a dent.",
  "Ich habe kaum etwas geschafft."
 ],
 [
  "Are you on edge?",
  "Bist du angespannt?",
  "Every little thing sets me off.",
  "Jede Kleinigkeit bringt mich auf die Palme."
 ],
 [
  "Why are you rushing?",
  "Warum hast du es so eilig?",
  "I'm running behind schedule.",
  "Ich liege hinter dem Zeitplan."
 ],
 [
  "When's your next break?",
  "Wann ist deine nächste Pause?",
  "I skipped lunch again.",
  "Ich habe wieder das Mittagessen ausgelassen."
 ],
 [
  "What's on your mind?",
  "Was beschäftigt dich?",
  "I can't stop overthinking.",
  "Ich kann nicht aufhören zu grübeln."
 ],
 [
  "Need some air?",
  "Brauchst du frische Luft?",
  "Let's take a breather.",
  "Lass uns kurz durchatmen."
 ],
 [
  "Can you cover for me?",
  "Kannst du für mich einspringen?",
  "I've got your back.",
  "Ich halte dir den Rücken frei."
 ],
 [
  "What helps you decompress?",
  "Was hilft dir beim Abschalten?",
  "A walk round the block.",
  "Eine Runde um den Häuserblock."
 ],
 [
  "Is your phone on silent?",
  "Ist dein Handy lautlos gestellt?",
  "I've muted the group chat.",
  "Ich habe den Gruppenchat stummgeschaltet."
 ],
 [
  "How do we tackle this?",
  "Wie gehen wir das an?",
  "One thing at a time.",
  "Eins nach dem anderen."
 ],
 [
  "Can we wrap this up?",
  "Können wir zum Abschluss kommen?",
  "Let's pick it up tomorrow.",
  "Machen wir morgen damit weiter."
 ],
 [
  "Did we make it?",
  "Haben wir es geschafft?",
  "Just in the nick of time.",
  "Gerade noch rechtzeitig."
 ],
 [
  "Who's got main character energy?",
  "Wer hat die Ausstrahlung einer Hauptfigur?",
  "She owns the room.",
  "Sie zieht alle im Raum in ihren Bann."
 ],
 [
  "Why the dramatic entrance?",
  "Warum der dramatische Auftritt?",
  "I wanted to make a statement.",
  "Ich wollte ein Zeichen setzen."
 ],
 [
  "Is that your theme song?",
  "Ist das deine Titelmusik?",
  "I need a soundtrack.",
  "Ich brauche musikalische Untermalung."
 ],
 [
  "Why walk in slow motion?",
  "Warum gehst du in Zeitlupe?",
  "It's my big moment.",
  "Das ist mein großer Moment."
 ],
 [
  "Who's filming this?",
  "Wer filmt das hier?",
  "My best friend directs.",
  "Meine beste Freundin führt Regie."
 ],
 [
  "Are we just extras?",
  "Sind wir nur Statisten?",
  "You're the supporting cast.",
  "Ihr spielt die Nebenrollen."
 ],
 [
  "Did you steal the spotlight?",
  "Hast du allen die Schau gestohlen?",
  "I barely said a word.",
  "Ich habe kaum ein Wort gesagt."
 ],
 [
  "Why sit by the window?",
  "Warum am Fenster sitzen?",
  "I'm in my movie era.",
  "Ich bin gerade in meiner Filmphase."
 ],
 [
  "Is this your comeback tour?",
  "Ist das deine Comeback-Tour?",
  "I was gone for a weekend.",
  "Ich war ein Wochenende weg."
 ],
 [
  "What's the plot twist?",
  "Was ist die überraschende Wendung?",
  "I actually showed up early.",
  "Ich bin tatsächlich zu früh gekommen."
 ],
 [
  "Why the sunglasses indoors?",
  "Warum drinnen eine Sonnenbrille?",
  "I'm going for mysterious.",
  "Ich will geheimnisvoll wirken."
 ],
 [
  "What's your best angle?",
  "Was ist deine Schokoladenseite?",
  "Try the other side.",
  "Versuch die andere Seite."
 ],
 [
  "Did you plan that pose?",
  "Hast du diese Pose geplant?",
  "It took twelve takes.",
  "Es hat zwölf Anläufe gebraucht."
 ],
 [
  "Can we skip the monologue?",
  "Können wir den Monolog überspringen?",
  "I'm just getting started.",
  "Ich fange gerade erst an."
 ],
 [
  "Who made you the star?",
  "Wer hat dich zum Star gemacht?",
  "I cast myself.",
  "Ich habe mich selbst besetzt."
 ],
 [
  "Is this a soft launch?",
  "Ist das eine dezente erste Andeutung?",
  "Just a hand in the frame.",
  "Nur eine Hand im Bild."
 ],
 [
  "Why the cryptic caption?",
  "Warum die rätselhafte Bildunterschrift?",
  "Keep them guessing.",
  "Lass sie ruhig rätseln."
 ],
 [
  "Are you posting that?",
  "Postest du das wirklich?",
  "It's going on my story.",
  "Das kommt in meine Story."
 ],
 [
  "What's your next chapter?",
  "Wie sieht dein nächstes Kapitel aus?",
  "I'm reinventing myself.",
  "Ich erfinde mich neu."
 ],
 [
  "Is that your signature look?",
  "Ist das dein unverkennbarer Stil?",
  "The hat stays on.",
  "Der Hut bleibt auf."
 ],
 [
  "Why the dramatic pause?",
  "Warum die dramatische Pause?",
  "I'm building suspense.",
  "Ich baue Spannung auf."
 ],
 [
  "Are you making a scene?",
  "Machst du gerade eine Szene?",
  "I'm making an exit.",
  "Ich inszeniere meinen Abgang."
 ],
 [
  "Where's the audience?",
  "Wo ist das Publikum?",
  "My dog is watching.",
  "Mein Hund schaut zu."
 ],
 [
  "What's the grand finale?",
  "Was ist das große Finale?",
  "I catch the last bus.",
  "Ich erwische den letzten Bus."
 ],
 [
  "Can I have my moment?",
  "Darf ich auch mal im Mittelpunkt stehen?",
  "The stage is yours.",
  "Die Bühne gehört dir."
 ]
].forEach(([a,b,c,d],j)=>{
 const t=20+Math.floor(j/25), ex=a+' — '+c
 for(const pair of [[a,b],[c,d]])bank.push({i:bank.length,t,a:[...pair,ex]})
})

// Five short exchanges per topic. Append only to preserve existing card IDs.
;[
[["Which line are we on?", "In welcher Linie sitzen wir?"], ["The Northern line.", "In der Northern Line."], ["We need to change at Bank.", "Wir müssen bei Bank umsteigen."], ["That's the next stop.", "Das ist die nächste Station."], ["Mind the gap, then.", "Dann pass auf die Lücke auf."]],
[["Fancy a quick pint?", "Lust auf ein schnelles Bier?"], ["Make mine a half.", "Für mich bitte ein kleines."], ["Whose round is it?", "Wer ist mit der Runde dran?"], ["I got the last one.", "Ich hab die letzte bezahlt."], ["This one's on me, then.", "Dann geht diese auf mich."]],
[["Is the queue moving?", "Geht bei der Schlange etwas weiter?"], ["Not an inch.", "Keinen Zentimeter."], ["Someone's jumped the queue.", "Jemand hat sich vorgedrängelt."], ["That's a bit cheeky.", "Das ist schon etwas frech."], ["Too right it is.", "Und ob das frech ist."]],
[["Where's the nearest cashpoint?", "Wo ist der nächste Bankomat?"], ["Past the off-licence.", "Hinter dem Getränkeladen."], ["Is it far on foot?", "Ist es zu Fuß weit?"], ["Five minutes, tops.", "Höchstens fünf Minuten."], ["Cheers for that.", "Danke für den Tipp."]],
[["It's spitting outside.", "Draußen nieselt es leicht."], ["Did you bring a brolly?", "Hast du einen Schirm dabei?"], ["Left it on the bus.", "Hab ihn im Bus liegen lassen."], ["Typical London weather.", "Typisches Londoner Wetter."], ["Let's duck into that café.", "Schlüpfen wir schnell in das Café."]],
[["What did you ask the bot?", "Was hast du den Bot gefragt?"], ["I gave it a vague prompt.", "Ich gab ihm eine ungenaue Anweisung."], ["That explains the waffle.", "Das erklärt das Geschwafel."], ["Should I be more specific?", "Soll ich genauer werden?"], ["Give it an example first.", "Gib ihm zuerst ein Beispiel."]],
[["Can it sum this up?", "Kann es das zusammenfassen?"], ["Ask for bullet points.", "Bitte um Stichpunkte."], ["How many should I request?", "Wie viele soll ich verlangen?"], ["Three should do the trick.", "Drei dürften reichen."], ["That's more like it.", "So gefällt mir das schon besser."]],
[["Did it invent that book?", "Hat es dieses Buch erfunden?"], ["The title rings a bell.", "Der Titel kommt mir bekannt vor."], ["I can't find the author.", "Ich finde den Autor nicht."], ["Check the library catalogue.", "Schau im Bibliothekskatalog nach."], ["The reference is bogus.", "Die Quellenangabe ist erfunden."]],
[["Why start a fresh chat?", "Warum einen neuen Chat anfangen?"], ["It confused two projects.", "Es hat zwei Projekte verwechselt."], ["Can we bring it up to speed?", "Können wir es auf den aktuellen Stand bringen?"], ["Paste in the brief.", "Füge die Aufgabenbeschreibung ein."], ["Now we're getting somewhere.", "Jetzt kommen wir voran."]],
[["How's the draft looking?", "Wie sieht der Entwurf aus?"], ["It sounds a bit robotic.", "Er klingt etwas mechanisch."], ["Ask for a warmer tone.", "Bitte um einen herzlicheren Ton."], ["That reads much better.", "Das liest sich viel besser."], ["I'll add my own touch.", "Ich gebe dem noch meine persönliche Note."]],
[["Who's on the bench?", "Wer sitzt auf der Ersatzbank?"], ["Our usual captain.", "Unser üblicher Kapitän."], ["Is he carrying a knock?", "Ist er leicht angeschlagen?"], ["He's fit enough to play.", "Er ist fit genug zum Spielen."], ["Bring him on at half-time.", "Wechselt ihn zur Halbzeit ein."]],
[["Was that a handball?", "War das Handspiel?"], ["It came off his shoulder.", "Der Ball sprang von seiner Schulter ab."], ["The ref had a clear view.", "Der Schiri hatte freie Sicht."], ["Play goes on.", "Das Spiel läuft weiter."], ["The crowd's not happy.", "Das Publikum ist unzufrieden."]],
[["We're a goal down.", "Wir liegen ein Tor zurück."], ["There's plenty of time left.", "Es bleibt noch reichlich Zeit."], ["We've won a corner.", "Wir haben eine Ecke herausgeholt."], ["What a header!", "Was für ein Kopfball!"], ["We're back on level terms.", "Es steht wieder unentschieden."]],
[["How much added time?", "Wie viel Nachspielzeit gibt es?"], ["Four minutes minimum.", "Mindestens vier Minuten."], ["Keep the ball in the corner.", "Haltet den Ball an der Eckfahne."], ["They're running down the clock.", "Sie spielen auf Zeit."], ["There's the final whistle.", "Da ist der Schlusspfiff."]],
[["Are we going away on Saturday?", "Fahren wir Samstag zum Auswärtsspiel?"], ["The away end is sold out.", "Der Gästeblock ist ausverkauft."], ["Try the ticket exchange.", "Versuch es bei der Ticketbörse."], ["I got two seats together.", "Ich habe zwei Plätze nebeneinander bekommen."], ["See you on the terraces.", "Bis dann auf der Tribüne."]],
[["Where did we leave off?", "Wo sind wir stehen geblieben?"], ["Somewhere in season two.", "Irgendwo in der zweiten Staffel."], ["Play the recap.", "Spiel die Zusammenfassung ab."], ["That jogged my memory.", "Das hat meiner Erinnerung auf die Sprünge geholfen."], ["Now I remember the villain.", "Jetzt erinnere ich mich an den Bösewicht."]],
[["Is the whole season out?", "Ist die ganze Staffel schon draußen?"], ["They drop an episode a week.", "Jede Woche erscheint eine Folge."], ["I hate the wait.", "Ich hasse die Warterei."], ["Save them up, then.", "Dann sammle die Folgen erst mal."], ["I'll binge it in June.", "Im Juni schaue ich alles am Stück."]],
[["Who changed the language?", "Wer hat die Sprache geändert?"], ["It's set to Spanish.", "Spanisch ist eingestellt."], ["Switch to the original audio.", "Wechsle zum Originalton."], ["Leave the subtitles on.", "Lass die Untertitel an."], ["That works for me.", "Damit komme ich gut zurecht."]],
[["Don't spoil the ending.", "Verrate mir das Ende nicht."], ["I won't say a word.", "Ich sage kein Wort."], ["Your face says it all.", "Dein Gesicht sagt alles."], ["Look away from the screen.", "Schau vom Bildschirm weg."], ["The trailer gives it away.", "Der Trailer verrät es."]],
[["Is it worth sticking with?", "Lohnt es sich, dranzubleiben?"], ["It picks up after episode three.", "Nach Folge drei kommt es in Schwung."], ["The pilot dragged a bit.", "Die Pilotfolge zog sich etwas."], ["Give it another shot.", "Gib der Serie noch eine Chance."], ["You've talked me into it.", "Du hast mich überredet."]],
[["Is that legit?", "Ist das echt?"], ["I swear on my life.", "Ich schwöre bei meinem Leben."], ["Sounds a bit sus to me.", "Klingt für mich etwas verdächtig."], ["I've got the screenshots.", "Ich hab die Screenshots."], ["Okay, fair enough.", "Okay, das lass ich gelten."]],
[["That tune slaps.", "Der Song geht richtig ab."], ["It's been on repeat all day.", "Er läuft den ganzen Tag in Dauerschleife."], ["Who's on the hook?", "Wer singt den Refrain?"], ["Some kid from Leeds.", "Irgendein junger Typ aus Leeds."], ["Put me onto his music.", "Zeig mir mehr von seiner Musik."]],
[["That outfit goes hard.", "Das Outfit sieht richtig stark aus."], ["Even the bucket hat?", "Auch der Fischerhut?"], ["Especially the hat.", "Besonders der Hut."], ["I thrifted the whole fit.", "Das ganze Outfit ist aus dem Secondhandladen."], ["That's worth bragging about.", "Darauf kannst du stolz sein."]],
[["How was the new place?", "Wie war der neue Laden?"], ["The food was mid.", "Das Essen war mittelmäßig."], ["What about the vibe?", "Und wie war die Stimmung?"], ["The music carried the night.", "Die Musik hat den Abend gerettet."], ["Say less, I'm in.", "Alles klar, ich bin dabei."]],
[["Who's the real MVP?", "Wer ist hier wirklich der Held?"], ["The guy who brought snacks.", "Der Typ, der Snacks mitgebracht hat."], ["He came in clutch.", "Er hat uns im richtigen Moment gerettet."], ["Give him his flowers.", "Gebt ihm die verdiente Anerkennung."], ["Facts, he earned it.", "Absolut, er hat es verdient."]],
[["You heading downtown?", "Fährst du Richtung Süden in Manhattan?"], ["I'm going uptown instead.", "Ich fahre stattdessen Richtung Norden."], ["Catch the express.", "Nimm den Schnellzug."], ["Does it stop here?", "Hält der hier?"], ["Only on weekdays.", "Nur an Werktagen."]],
[["Want a slice?", "Willst du ein Stück Pizza?"], ["Make it a plain slice.", "Für mich ein Stück Käsepizza."], ["Fold it like this.", "Klapp es so zusammen."], ["The cheese is dripping.", "Der Käse tropft herunter."], ["Grab a couple of napkins.", "Nimm ein paar Servietten."]],
[["Where's the crew at?", "Wo steckt die Clique?"], ["Down by the courts.", "Unten bei den Basketballplätzen."], ["Are they playing pickup?", "Spielen sie spontan Basketball?"], ["They're one player short.", "Ihnen fehlt ein Spieler."], ["Tell them I'm on my way.", "Sag ihnen, ich bin unterwegs."]],
[["Is this cab free?", "Ist dieses Taxi frei?"], ["The light's on.", "Das Licht ist an."], ["Flag it down.", "Wink es heran."], ["What's the cross street?", "Wie heißt die Querstraße?"], ["Drop me at the corner.", "Lass mich an der Ecke raus."]],
[["You good, bro?", "Alles okay bei dir, Kumpel?"], ["I'm just beat.", "Ich bin einfach erledigt."], ["It's been a long day.", "Es war ein langer Tag."], ["Let's chill on the stoop.", "Entspannen wir uns auf der Eingangstreppe."], ["I'll bring the speaker.", "Ich bringe die Musikbox mit."]],
[["Did you tape the show?", "Hast du die Sendung aufgenommen?"], ["The tape ran out.", "Das Band war zu Ende."], ["Right before the finale?", "Direkt vor dem Finale?"], ["We missed the last scene.", "Uns fehlt die letzte Szene."], ["Let's catch the rerun.", "Schauen wir die Wiederholung."]],
[["Got a spare cassette?", "Hast du eine Kassette übrig?"], ["There's a blank one upstairs.", "Oben liegt eine leere."], ["I'll record the charts.", "Ich nehme die Hitparade auf."], ["Wait for the DJ to stop talking.", "Warte, bis der DJ aufhört zu reden."], ["You clipped the intro.", "Du hast den Anfang abgeschnitten."]],
[["Is that real leather?", "Ist das echtes Leder?"], ["It's my brother's jacket.", "Das ist die Jacke meines Bruders."], ["Check out those shoulder pads.", "Schau dir diese Schulterpolster an."], ["They're totally over the top.", "Die sind total übertrieben."], ["That's the whole point.", "Genau darum geht es doch."]],
[["Got change for the arcade?", "Hast du Kleingeld für die Spielhalle?"], ["I've got two tokens left.", "Ich habe noch zwei Spielmarken."], ["Let's take turns.", "Wechseln wir uns ab."], ["You beat my score.", "Du hast meine Punktzahl übertroffen."], ["Enter your initials.", "Gib deine Initialen ein."]],
[["Whose poster is that?", "Wessen Poster ist das?"], ["It came with the magazine.", "Es lag der Zeitschrift bei."], ["Put it above the stereo.", "Häng es über die Stereoanlage."], ["Pass me the sticky tape.", "Reich mir das Klebeband."], ["That looks totally awesome.", "Das sieht total genial aus."]],
[["Who drew my name?", "Wer hat meinen Namen gezogen?"], ["That's meant to be a secret.", "Das soll geheim bleiben."], ["Is there a spending limit?", "Gibt es eine Preisgrenze?"], ["Keep it under a tenner.", "Bleib unter zehn Pfund."], ["Socks it is, then.", "Dann werden es eben Socken."]],
[["Who's untangling the lights?", "Wer entwirrt die Lichterkette?"], ["I did it last year.", "Letztes Jahr habe ich das gemacht."], ["Half the bulbs are out.", "Die Hälfte der Lämpchen ist kaputt."], ["Try the other plug.", "Versuch es mit dem anderen Stecker."], ["It's a Christmas miracle!", "Ein Weihnachtswunder!"]],
[["Did you wrap my present?", "Hast du mein Geschenk eingepackt?"], ["I ran out of paper.", "Mir ist das Papier ausgegangen."], ["Use a gift bag.", "Nimm eine Geschenktüte."], ["Where are the tags?", "Wo sind die Geschenkanhänger?"], ["Under the pile of receipts.", "Unter dem Stapel Kassenbons."]],
[["Is that mulled wine?", "Ist das Glühwein?"], ["It's alcohol-free punch.", "Das ist alkoholfreier Punsch."], ["Smells like cinnamon.", "Riecht nach Zimt."], ["Have a mince pie.", "Nimm ein englisches Weihnachtstörtchen."], ["Save one for Santa.", "Heb eins für den Weihnachtsmann auf."]],
[["When do we take the tree down?", "Wann schmücken wir den Baum ab?"], ["After New Year's Day.", "Nach Neujahr."], ["It's shedding needles already.", "Er verliert schon Nadeln."], ["The cat won't leave it alone.", "Die Katze lässt ihn nicht in Ruhe."], ["There goes another bauble.", "Schon wieder eine Kugel hin."]],
[["Did you set up a direct debit?", "Hast du eine Lastschrift eingerichtet?"], ["I pay by bank transfer.", "Ich zahle per Überweisung."], ["That's easy to forget.", "Das vergisst man leicht."], ["I've set a reminder.", "Ich habe eine Erinnerung eingerichtet."], ["That's very grown-up of you.", "Das ist sehr erwachsen von dir."]],
[["What's for dinner tonight?", "Was gibt es heute Abend zu essen?"], ["Whatever's in the fridge.", "Was auch immer im Kühlschrank ist."], ["We're down to two eggs.", "Wir haben nur noch zwei Eier."], ["Omelette for one, then.", "Dann eben ein Omelett für eine Person."], ["I'll do the washing-up.", "Ich übernehme den Abwasch."]],
[["Has the warranty expired?", "Ist die Garantie abgelaufen?"], ["By a single day.", "Um genau einen Tag."], ["Do you still have the receipt?", "Hast du den Kassenbon noch?"], ["I filed it under kitchen stuff.", "Ich hab ihn unter Küchensachen abgelegt."], ["You've got a filing system?", "Du hast ein Ablagesystem?"]],
[["Why is the washing pink?", "Warum ist die Wäsche rosa?"], ["A red sock sneaked in.", "Eine rote Socke hat sich eingeschlichen."], ["Did you separate the colours?", "Hast du nach Farben sortiert?"], ["I thought I had.", "Ich dachte schon."], ["Lesson learned the hard way.", "Das war eine schmerzhafte Lektion."]],
[["Have you booked the plumber?", "Hast du den Installateur bestellt?"], ["He's coming between eight and six.", "Er kommt zwischen acht und sechs."], ["That's quite a window.", "Das ist ein ziemliches Zeitfenster."], ["I'll work from home.", "Ich arbeite von zu Hause aus."], ["Watch him turn up at seven.", "Wetten, er kommt um sieben?"]],
[["What's the dress code?", "Welche Kleidung ist angesagt?"], ["It's giving garden party.", "Das wirkt wie eine Gartenparty."], ["Should I wear linen?", "Soll ich Leinen tragen?"], ["That would look so chic.", "Das würde richtig elegant aussehen."], ["I'm sold on the idea.", "Die Idee überzeugt mich."]],
[["How's the new haircut?", "Wie ist der neue Haarschnitt?"], ["It's giving rock star.", "Das hat Rockstar-Vibes."], ["Is that a good thing?", "Ist das positiv gemeint?"], ["It's a whole mood.", "Das hat eine ganz eigene Stimmung."], ["Count me in for that vibe.", "Bei der Stimmung bin ich dabei."]],
[["What's your current obsession?", "Wovon bist du gerade besessen?"], ["Tiny bags are my thing.", "Winzige Taschen sind mein Ding."], ["Can your phone fit in there?", "Passt dein Handy da rein?"], ["Barely, but it's cute.", "Gerade so, aber sie ist süß."], ["Fashion over function, obviously.", "Aussehen vor Nutzen, ganz klar."]],
[["Did you see her entrance?", "Hast du ihren Auftritt gesehen?"], ["She absolutely nailed the theme.", "Sie hat das Motto perfekt getroffen."], ["That dress ate.", "Das Kleid war der Hammer."], ["Not a single miss.", "Kein einziger Fehlgriff."], ["The shoes sealed the deal.", "Die Schuhe machten es perfekt."]],
[["What's the vibe tonight?", "Was ist heute Abend angesagt?"], ["We're keeping it low-key.", "Wir halten es ganz entspannt."], ["No big night out?", "Also keine große Partynacht?"], ["I'm in my cosy era.", "Ich bin gerade in meiner gemütlichen Phase."], ["That's so real.", "Das kann ich so gut nachvollziehen."]],
[["Did you see that landing?", "Hast du die Landung gesehen?"], ["Plus a hundred aura points.", "Hundert Coolnesspunkte dazu."], ["I almost fell over.", "Ich wäre fast umgefallen."], ["Nobody clocked it.", "Niemand hat es bemerkt."], ["Act like it was effortless.", "Tu so, als wäre es mühelos gewesen."]],
[["Why the slow walk?", "Warum gehst du so langsam?"], ["He's aura farming again.", "Er inszeniert sich wieder extra cool."], ["Is the camera rolling?", "Läuft die Kamera?"], ["It wasn't even on.", "Sie war nicht mal an."], ["That's minus ten aura.", "Das kostet zehn Coolnesspunkte."]],
[["Did I lose aura?", "Hab ich Coolness eingebüßt?"], ["You waved at a mannequin.", "Du hast einer Schaufensterpuppe zugewinkt."], ["It looked so real.", "Sie sah so echt aus."], ["You can still recover.", "Du kannst das noch retten."], ["I'll pretend I was stretching.", "Ich tue so, als hätte ich mich gestreckt."]],
[["How did she stay so calm?", "Wie blieb sie so ruhig?"], ["She's got serious aura.", "Sie hat eine gewaltige Ausstrahlung."], ["Even under pressure?", "Sogar unter Druck?"], ["She didn't even flinch.", "Sie hat nicht mal gezuckt."], ["That's next-level composure.", "Das ist außergewöhnliche Gelassenheit."]],
[["What's the score now?", "Wie steht es jetzt?"], ["You're back in the positive.", "Du bist wieder im Plus."], ["Was it the trick shot?", "Lag es am Kunstwurf?"], ["It was the casual nod.", "Es war das lässige Nicken."], ["I'll take the win.", "Diesen Sieg nehme ich gern mit."]],
[["Can I steal you for a minute?", "Kann ich dich kurz entführen?"], ["Only if you bring snacks.", "Nur wenn du Snacks mitbringst."], ["I've got chocolate.", "Ich hab Schokolade dabei."], ["Now you're talking.", "Das klingt schon besser."], ["Walk with me?", "Kommst du ein Stück mit?"]],
[["Was that a compliment?", "War das ein Kompliment?"], ["It was meant to be.", "So war es gemeint."], ["You're making me blush.", "Du bringst mich zum Erröten."], ["That colour suits you.", "Die Farbe steht dir."], ["You're quite the charmer.", "Du bist ein echter Charmeur."]],
[["What made you come over?", "Warum bist du zu mir rübergekommen?"], ["You caught my eye.", "Du bist mir aufgefallen."], ["Was it the dancing?", "Lag es am Tanzen?"], ["It was the smile.", "Es war das Lächeln."], ["Good answer, by the way.", "Übrigens eine gute Antwort."]],
[["Are you free on Friday?", "Hast du Freitag Zeit?"], ["I could be persuaded.", "Ich könnte mich überreden lassen."], ["There's a rooftop gig.", "Es gibt ein Konzert auf einer Dachterrasse."], ["You had me at rooftop.", "Bei Dachterrasse hattest du mich schon."], ["I'll send the details.", "Ich schicke dir die Einzelheiten."]],
[["Can I hold your hand?", "Darf ich deine Hand halten?"], ["I'd like that very much.", "Das würde mir sehr gefallen."], ["Want to stay a little longer?", "Willst du noch etwas bleiben?"], ["Just until the last song.", "Nur bis zum letzten Lied."], ["I'll walk you home.", "Ich begleite dich nach Hause."]],
[["What's your opening line?", "Wie lautet dein Einstiegsspruch?"], ["I ask about their dog.", "Ich frage nach ihrem Hund."], ["What if it's not theirs?", "Und wenn es gar nicht ihrer ist?"], ["That's a conversation starter.", "Das gibt Gesprächsstoff."], ["You're playing the long game.", "Du denkst langfristig."]],
[["Which photo should go first?", "Welches Foto soll an erster Stelle stehen?"], ["Use the candid one.", "Nimm den Schnappschuss."], ["The one where I'm laughing?", "Das, auf dem ich lache?"], ["You look approachable there.", "Da wirkst du zugänglich."], ["I'll ditch the mirror selfie.", "Ich lasse das Spiegelselfie weg."]],
[["Did we match before?", "Hatten wir schon mal ein Match?"], ["Your face looks familiar.", "Dein Gesicht kommt mir bekannt vor."], ["I deleted my old profile.", "Ich habe mein altes Profil gelöscht."], ["That explains the déjà vu.", "Das erklärt das Déjà-vu."], ["Let's start over, then.", "Dann fangen wir neu an."]],
[["How far away is he?", "Wie weit ist er entfernt?"], ["It says two miles.", "Da steht zwei Meilen."], ["That's within walking distance.", "Das ist zu Fuß erreichbar."], ["He might be passing through.", "Vielleicht ist er nur auf der Durchreise."], ["Ask how long he's staying.", "Frag, wie lange er bleibt."]],
[["What are you looking for here?", "Was suchst du hier?"], ["I'm open to something serious.", "Ich bin offen für etwas Ernstes."], ["Same page, then.", "Dann sind wir uns einig."], ["Let's meet somewhere public.", "Treffen wir uns an einem öffentlichen Ort."], ["How about the bookshop café?", "Wie wäre es mit dem Café im Buchladen?"]],
[["What's her profile prompt?", "Welche Profilfrage hat sie gewählt?"], ["Two truths and a lie.", "Zwei Wahrheiten und eine Lüge."], ["Which one's the lie?", "Was davon ist gelogen?"], ["I'm guessing the skydiving bit.", "Ich tippe auf das mit dem Fallschirmspringen."], ["That's my guess too.", "Das vermute ich auch."]],
[["How long have you got left?", "Wie viel Zeit bleibt dir noch?"], ["The match expires at noon.", "Das Match läuft mittags ab."], ["Better make the first move.", "Mach lieber den ersten Schritt."], ["I need a clever opener.", "Ich brauche einen cleveren Einstieg."], ["Keep it short and sweet.", "Mach es kurz und nett."]],
[["Would you rather travel or save?", "Würdest du lieber reisen oder sparen?"], ["That's a tough one.", "Das ist eine schwierige Frage."], ["You have to pick one.", "Du musst dich für eins entscheiden."], ["Travel wins every time.", "Reisen gewinnt jedes Mal."], ["Where are we headed?", "Wohin geht die Reise?"]],
[["What's your ideal Sunday?", "Wie sieht dein idealer Sonntag aus?"], ["A lie-in and pancakes.", "Ausschlafen und Pfannkuchen."], ["Sweet or savoury?", "Süß oder herzhaft?"], ["Depends who's cooking.", "Kommt darauf an, wer kocht."], ["I'll bring the maple syrup.", "Ich bringe den Ahornsirup mit."]],
[["Did she reply to your voice note?", "Hat sie auf deine Sprachnachricht geantwortet?"], ["She sent one back.", "Sie hat eine zurückgeschickt."], ["How did it sound?", "Wie klang sie?"], ["We have the same accent.", "Wir haben denselben Akzent."], ["Small world, isn't it?", "Klein ist die Welt, oder?"]],
[["How many sets left?", "Wie viele Sätze hast du noch?"], ["Just the final one.", "Nur noch den letzten."], ["Can I work in?", "Kann ich mich mit dir abwechseln?"], ["Let's swap between sets.", "Wechseln wir uns zwischen den Sätzen ab."], ["I'll wipe the bench down.", "Ich wische die Bank ab."]],
[["What's your warm-up like?", "Wie wärmst du dich auf?"], ["Ten minutes on the bike.", "Zehn Minuten auf dem Rad."], ["Then straight to the weights?", "Dann direkt an die Gewichte?"], ["I start with an empty bar.", "Ich beginne mit einer leeren Stange."], ["That makes sense to me.", "Das leuchtet mir ein."]],
[["Did you skip leg day?", "Hast du das Beintraining ausgelassen?"], ["I can barely walk today.", "Ich kann heute kaum gehen."], ["Take the stairs, then.", "Nimm dann mal die Treppe."], ["Not a chance.", "Keine Chance."], ["The lift is broken.", "Der Aufzug ist kaputt."]],
[["Is this locker taken?", "Ist dieser Spind belegt?"], ["There's a towel inside.", "Da liegt ein Handtuch drin."], ["Try the bottom row.", "Versuch es in der untersten Reihe."], ["I forgot my padlock.", "Ich habe mein Vorhängeschloss vergessen."], ["They rent them at reception.", "An der Rezeption kann man welche ausleihen."]],
[["Did you sign up for spin?", "Hast du dich zum Spinning angemeldet?"], ["I'm on the waiting list.", "Ich bin auf der Warteliste."], ["Someone just cancelled.", "Jemand hat gerade abgesagt."], ["I'll grab that spot.", "Ich sichere mir den Platz."], ["See you in the front row.", "Wir sehen uns in der ersten Reihe."]],
[["Can we move the meeting up?", "Können wir die Besprechung vorverlegen?"], ["My morning is packed.", "Mein Vormittag ist voll."], ["What about after lunch?", "Wie wäre es nach dem Mittagessen?"], ["I've got a gap at two.", "Um zwei habe ich eine Lücke."], ["I'll update the invite.", "Ich aktualisiere die Einladung."]],
[["Who owns this task?", "Wer ist für diese Aufgabe zuständig?"], ["It's on my to-do list.", "Sie steht auf meiner Aufgabenliste."], ["Do you need any input?", "Brauchst du noch Anregungen?"], ["Just the latest figures.", "Nur die aktuellen Zahlen."], ["I'll send them across.", "Ich schicke sie dir rüber."]],
[["Can you see my screen?", "Seht ihr meinen Bildschirm?"], ["We're still seeing your desktop.", "Wir sehen noch deinen Desktop."], ["Let me share the right window.", "Ich teile das richtige Fenster."], ["There it is.", "Da ist es."], ["Let's skip to slide five.", "Springen wir zu Folie fünf."]],
[["Are you taking Friday off?", "Nimmst du dir Freitag frei?"], ["I've got leave to use up.", "Ich muss noch Urlaub aufbrauchen."], ["Who'll cover your shift?", "Wer übernimmt deine Schicht?"], ["I'm swapping with Jo.", "Ich tausche mit Jo."], ["Enjoy the long weekend.", "Genieß das lange Wochenende."]],
[["How did the review go?", "Wie lief das Mitarbeitergespräch?"], ["I asked for a raise.", "Ich habe um eine Gehaltserhöhung gebeten."], ["What did your boss say?", "Was hat dein Chef gesagt?"], ["It's under consideration.", "Es wird geprüft."], ["Fingers crossed for you.", "Ich drücke dir die Daumen."]],
[["Who ordered the last round?", "Wer hat die letzte Runde bestellt?"], ["I thought it was you.", "Ich dachte, du warst es."], ["I was already in the taxi.", "Ich saß schon im Taxi."], ["That narrows it down.", "Das grenzt die Auswahl ein."], ["Check the group chat.", "Schau im Gruppenchat nach."]],
[["Why am I wearing a crown?", "Warum trage ich eine Krone?"], ["You won the karaoke contest.", "Du hast den Karaokewettbewerb gewonnen."], ["Please tell me there's no video.", "Sag mir bitte, dass es kein Video gibt."], ["There's an entire album.", "Es gibt ein ganzes Album."], ["I'm going back to bed.", "Ich lege mich wieder hin."]],
[["Did I embarrass myself?", "Habe ich mich blamiert?"], ["You gave a speech.", "Du hast eine Rede gehalten."], ["At someone else's birthday?", "Beim Geburtstag von jemand anderem?"], ["It was surprisingly moving.", "Sie war überraschend rührend."], ["That's a relief.", "Da bin ich erleichtert."]],
[["Where did we end up?", "Wo sind wir letztlich gelandet?"], ["At a late-night diner.", "In einem Imbiss, der nachts offen hat."], ["That explains the chips.", "Das erklärt die Pommes."], ["You ordered three portions.", "Du hast drei Portionen bestellt."], ["At least I shared.", "Immerhin habe ich geteilt."]],
[["Is everyone still asleep?", "Schlafen alle noch?"], ["Nobody's answered yet.", "Noch hat niemand geantwortet."], ["I'm replaying last night.", "Ich gehe den gestrigen Abend im Kopf durch."], ["You're overthinking it.", "Du zerdenkst das Ganze."], ["Let's get some breakfast.", "Gehen wir frühstücken."]],
[["Is that your best comeback?", "Ist das dein bester Konter?"], ["I'm saving the good stuff.", "Die guten Sprüche hebe ich mir auf."], ["For what, retirement?", "Wofür, für die Pension?"], ["That was below the belt.", "Das war unter der Gürtellinie."], ["You walked right into that one.", "Da bist du direkt reingelaufen."]],
[["Did that hit a nerve?", "Hab ich da einen wunden Punkt getroffen?"], ["In your dreams, mate.", "Träum weiter, Kumpel."], ["Your face tells a different story.", "Dein Gesicht erzählt eine andere Geschichte."], ["I'm holding back a laugh.", "Ich verkneife mir das Lachen."], ["I'll take that as a compliment.", "Das fasse ich als Kompliment auf."]],
[["Who asked for your opinion?", "Wer hat dich nach deiner Meinung gefragt?"], ["It was free of charge.", "Die gab es gratis."], ["Can I get a refund?", "Kann ich mein Geld zurückhaben?"], ["All sales are final.", "Umtausch ausgeschlossen."], ["Well played, my friend.", "Gut gekontert, mein Freund."]],
[["Are you always this funny?", "Bist du immer so lustig?"], ["Only on special occasions.", "Nur zu besonderen Anlässen."], ["What's the occasion today?", "Was ist heute der Anlass?"], ["You finally turned up on time.", "Du bist endlich mal pünktlich erschienen."], ["I'll give you that one.", "Den Punkt gebe ich dir."]],
[["Was that supposed to hurt?", "Sollte mich das verletzen?"], ["It was a gentle roast.", "Das war eine harmlose Stichelei."], ["We clearly define gentle differently.", "Wir verstehen offenbar Verschiedenes unter harmlos."], ["Did I go too far?", "Bin ich zu weit gegangen?"], ["A little, honestly.", "Ein bisschen, ehrlich gesagt."]],
[["When's your next payday?", "Wann bekommst du wieder Gehalt?"], ["Not until next Friday.", "Erst nächsten Freitag."], ["Can you stretch it that far?", "Kommst du so lange damit aus?"], ["If I live on toast.", "Wenn ich mich von Toast ernähre."], ["Dinner's on me tonight.", "Heute Abend lade ich dich zum Essen ein."]],
[["Where did my money go?", "Wo ist mein Geld geblieben?"], ["Check your subscriptions.", "Prüf deine Abos."], ["I'm paying for three gyms.", "Ich zahle für drei Fitnessstudios."], ["Do you use any of them?", "Nutzt du irgendeins davon?"], ["That's beside the point.", "Darum geht es hier nicht."]],
[["Want to go halves?", "Wollen wir uns die Kosten teilen?"], ["I'm a bit short this week.", "Diese Woche bin ich etwas knapp bei Kasse."], ["I can cover your share.", "Ich kann deinen Anteil übernehmen."], ["I'll pay you back on Monday.", "Ich zahle es dir Montag zurück."], ["There's no hurry.", "Das eilt nicht."]],
[["Is that within budget?", "Liegt das im Budget?"], ["It's pushing it a bit.", "Das ist schon etwas knapp."], ["Could we buy it second-hand?", "Könnten wir es gebraucht kaufen?"], ["I'll check the listings.", "Ich schaue mir die Anzeigen an."], ["Set a price limit.", "Leg eine Preisgrenze fest."]],
[["Did you get a good deal?", "Hast du ein gutes Geschäft gemacht?"], ["I knocked twenty quid off.", "Ich habe den Preis um zwanzig Pfund gedrückt."], ["How did you manage that?", "Wie hast du das geschafft?"], ["I pointed out a scratch.", "Ich habe auf einen Kratzer hingewiesen."], ["Every little bit helps.", "Jeder kleine Betrag hilft."]],
[["Is brunch still on?", "Findet der Brunch noch statt?"], ["The kitchen closes at two.", "Die Küche schließt um zwei."], ["Can we still order eggs?", "Können wir noch Eier bestellen?"], ["Only if we hurry.", "Nur wenn wir uns beeilen."], ["I'll grab us a table.", "Ich besorge uns einen Tisch."]],
[["How do you like your eggs?", "Wie magst du deine Eier?"], ["Sunny side up, please.", "Als Spiegeleier, nur von einer Seite gebraten."], ["White or brown toast?", "Heller oder dunkler Toast?"], ["Could I have sourdough instead?", "Könnte ich stattdessen Sauerteigbrot haben?"], ["That's a pound extra.", "Das kostet ein Pfund mehr."]],
[["Is this seat in the sun?", "Liegt dieser Platz in der Sonne?"], ["It will be in a minute.", "Gleich wird er es sein."], ["Let's sit in the shade.", "Setzen wir uns in den Schatten."], ["The coffee's hot enough.", "Der Kaffee ist heiß genug."], ["I'll move the chairs.", "Ich stelle die Stühle um."]],
[["Is this a flat white?", "Ist das ein Flat White?"], ["I ordered a long black.", "Ich habe einen Long Black bestellt."], ["We got our cups mixed up.", "Wir haben die Tassen vertauscht."], ["I haven't touched yours.", "Ich habe deine noch nicht angerührt."], ["Let's swap them back.", "Tauschen wir sie zurück."]],
[["Can I try your pancakes?", "Darf ich deine Pfannkuchen probieren?"], ["Just a small bite.", "Nur einen kleinen Bissen."], ["That's half the stack!", "Das ist der halbe Stapel!"], ["I'll order another plate.", "Ich bestelle noch einen Teller."], ["Get extra syrup this time.", "Nimm diesmal mehr Sirup dazu."]],
[["What's your latest upgrade?", "Was hast du zuletzt verbessert?"], ["I bought a sunrise alarm.", "Ich habe einen Lichtwecker gekauft."], ["Does it wake you gently?", "Weckt er dich sanft?"], ["It wakes the whole street.", "Er weckt die ganze Straße."], ["So much for inner peace.", "So viel zum inneren Frieden."]],
[["How's the new routine going?", "Wie läuft die neue Routine?"], ["I've streamlined breakfast.", "Ich habe das Frühstück vereinfacht."], ["What's on the menu now?", "Was steht jetzt auf dem Speiseplan?"], ["Overnight oats every day.", "Jeden Tag über Nacht eingeweichte Haferflocken."], ["Even on your birthday?", "Sogar an deinem Geburtstag?"]],
[["Do you track your water intake?", "Erfasst du, wie viel du trinkst?"], ["My bottle lights up.", "Meine Flasche leuchtet auf."], ["What does that mean?", "Was bedeutet das?"], ["It's time for a sip.", "Zeit für einen Schluck."], ["Even your bottle nags you.", "Sogar deine Flasche nervt dich mit Ermahnungen."]],
[["What's your screen time target?", "Was ist dein Bildschirmzeitziel?"], ["Under an hour a day.", "Unter einer Stunde täglich."], ["How often do you check it?", "Wie oft kontrollierst du das?"], ["Every ten minutes or so.", "Ungefähr alle zehn Minuten."], ["Spot the irony.", "Merkst du die Ironie?"]],
[["Why time your showers?", "Warum stoppst du deine Duschzeit?"], ["I'm shaving minutes off my routine.", "Ich spare bei meiner Routine Minuten ein."], ["What for?", "Wofür denn?"], ["More time to put my feet up.", "Mehr Zeit, um die Füße hochzulegen."], ["That's a goal I can get behind.", "Das ist ein Ziel, das ich unterstützen kann."]],
[["Is that a paper ticket?", "Ist das eine Fahrkarte aus Papier?"], ["I like a hard copy.", "Ich habe gern einen Ausdruck."], ["It's on your phone too.", "Du hast sie auch auf dem Handy."], ["What if the battery dies?", "Was, wenn der Akku leer wird?"], ["Classic unc behaviour.", "Typisches Onkelverhalten."]],
[["Do you remember video shops?", "Erinnerst du dich an Videotheken?"], ["We went every Friday.", "Wir gingen jeden Freitag hin."], ["What if your film was already out?", "Und wenn dein Film schon verliehen war?"], ["We picked something else.", "Wir wählten etwas anderes."], ["Sounds oddly peaceful.", "Klingt seltsam friedlich."]],
[["Did you just say groovy?", "Hast du gerade groovy gesagt?"], ["It slipped out.", "Das ist mir rausgerutscht."], ["Nobody says that anymore.", "Das sagt niemand mehr."], ["I'm bringing it back.", "Ich bringe es wieder in Mode."], ["Good luck with that one.", "Na dann viel Glück damit."]],
[["Why do you sign your texts?", "Warum unterschreibst du deine Nachrichten?"], ["So you know it's me.", "Damit du weißt, dass ich es bin."], ["Your name is right there.", "Dein Name steht doch da."], ["Old habits die hard.", "Alte Gewohnheiten wird man schwer los."], ["Love, Uncle Dave.", "Alles Liebe, Onkel Dave."]],
[["Is that a museum piece?", "Ist das ein Museumsstück?"], ["It's my first mobile.", "Das ist mein erstes Handy."], ["Where's the touchscreen?", "Wo ist der Touchscreen?"], ["We used actual buttons.", "Wir benutzten echte Tasten."], ["You're officially ancient.", "Du bist offiziell steinalt."]],
[["Who made this clip?", "Wer hat diesen Clip erstellt?"], ["There's no credit anywhere.", "Nirgends steht ein Urheber."], ["Try a reverse image search.", "Versuch eine umgekehrte Bildersuche."], ["The original is from May.", "Das Original stammt aus dem Mai."], ["That's a different event.", "Das ist ein anderes Ereignis."]],
[["Why is the headline in capitals?", "Warum ist die Überschrift in Großbuchstaben?"], ["It's fishing for clicks.", "Sie soll Klicks anlocken."], ["Is there a byline?", "Gibt es eine Autorenzeile?"], ["Just a generic username.", "Nur einen nichtssagenden Benutzernamen."], ["I'd treat it with caution.", "Ich wäre damit vorsichtig."]],
[["Does the audio match the video?", "Passt der Ton zum Video?"], ["It's slightly out of sync.", "Es ist leicht zeitversetzt."], ["Could it be a delay?", "Könnte es eine Verzögerung sein?"], ["That's one possibility.", "Das ist eine Möglichkeit."], ["Let's avoid jumping to conclusions.", "Ziehen wir keine voreiligen Schlüsse."]],
[["What does the disclaimer say?", "Was steht im Hinweistext?"], ["It's a fictional reenactment.", "Es ist eine erfundene Nachstellung."], ["Was that clear from the start?", "War das von Anfang an klar?"], ["It was buried in the description.", "Es war in der Beschreibung versteckt."], ["Most viewers missed it.", "Die meisten Zuschauer haben es übersehen."]],
[["Did you read beyond the headline?", "Hast du mehr als die Überschrift gelesen?"], ["The story contradicts it.", "Der Artikel widerspricht ihr."], ["What's the actual finding?", "Was ist das tatsächliche Ergebnis?"], ["The evidence is mixed.", "Die Beweislage ist uneinheitlich."], ["That's a lot less dramatic.", "Das ist deutlich weniger dramatisch."]],
[["Why does he carry dice?", "Warum hat er Würfel dabei?"], ["He rolls for every decision.", "Er würfelt bei jeder Entscheidung."], ["Even where to eat?", "Auch bei der Restaurantwahl?"], ["Six means pizza.", "Eine Sechs bedeutet Pizza."], ["I like those odds.", "Die Chancen gefallen mir."]],
[["Did she just salute the bus?", "Hat sie gerade vor dem Bus salutiert?"], ["She knows the driver.", "Sie kennt den Fahrer."], ["Does he salute back?", "Salutiert er zurück?"], ["Every single morning.", "Jeden einzelnen Morgen."], ["That's actually quite sweet.", "Das ist eigentlich ziemlich süß."]],
[["Why three identical shirts?", "Warum drei identische Hemden?"], ["He's got a weekly rotation.", "Er hat einen wöchentlichen Wechselplan."], ["How does he tell them apart?", "Wie unterscheidet er sie?"], ["He labels the collars.", "Er beschriftet die Kragen."], ["That's oddly organised.", "Das ist ungewöhnlich gut organisiert."]],
[["Does she name every car?", "Gibt sie jedem Auto einen Namen?"], ["Even the rental cars.", "Sogar die Mietwagen."], ["What's this one called?", "Wie heißt dieser hier?"], ["She calls it Sir Clutch.", "Sie nennt ihn Sir Kupplung."], ["That's a new one on me.", "Das ist mir noch nie untergekommen."]],
[["Why did he bring a bell?", "Warum hat er eine Glocke mitgebracht?"], ["He rings it for good news.", "Er läutet sie bei guten Nachrichten."], ["What counts as good news?", "Was zählt als gute Nachricht?"], ["Finding a parking space.", "Einen Parkplatz finden."], ["That's worth celebrating.", "Das ist ein Grund zum Feiern."]],
[["Did you get the joke?", "Hast du den Witz verstanden?"], ["About three days later.", "Ungefähr drei Tage später."], ["Did you laugh then?", "Hast du dann gelacht?"], ["In a silent library.", "In einer mucksmäuschenstillen Bibliothek."], ["Perfect timing as always.", "Perfektes Timing wie immer."]],
[["Why did you leave the shop?", "Warum bist du aus dem Laden gegangen?"], ["I waved at my reflection.", "Ich habe meinem Spiegelbild zugewinkt."], ["Was anyone watching?", "Hat jemand zugesehen?"], ["Just the entire queue.", "Nur die ganze Warteschlange."], ["You'll laugh about it someday.", "Irgendwann lachst du darüber."]],
[["Did you wear the costume?", "Hast du das Kostüm getragen?"], ["I went as a pirate.", "Ich bin als Pirat gegangen."], ["Wasn't that party next week?", "War die Party nicht erst nächste Woche?"], ["I found out at the door.", "Ich habe es an der Tür erfahren."], ["At least you're ready early.", "Immerhin bist du früh fertig."]],
[["How was the first day?", "Wie war der erste Tag?"], ["I got off on the wrong floor.", "Ich bin im falschen Stock ausgestiegen."], ["Did you ask for directions?", "Hast du nach dem Weg gefragt?"], ["I followed a delivery guy.", "Ich bin einem Lieferanten gefolgt."], ["That explains the loading bay.", "Das erklärt die Laderampe."]],
[["Why did you go quiet?", "Warum wurdest du so still?"], ["I forgot my own postcode.", "Ich habe meine eigene Postleitzahl vergessen."], ["Did it come back to you?", "Ist sie dir wieder eingefallen?"], ["As soon as I hung up.", "Sobald ich aufgelegt hatte."], ["Brains are funny like that.", "So seltsam funktioniert unser Gehirn manchmal."]],
[["How's Monday treating you?", "Wie läuft dein Montag bisher?"], ["My coffee's gone cold.", "Mein Kaffee ist kalt geworden."], ["Already putting out fires?", "Bist du schon dabei, Probleme zu lösen?"], ["Three before nine.", "Drei vor neun Uhr."], ["That's a rough start.", "Das ist ein harter Start."]],
[["Is the printer working?", "Funktioniert der Drucker?"], ["It's jammed again.", "Schon wieder Papierstau."], ["Do we need paper copies?", "Brauchen wir Ausdrucke?"], ["A PDF will do.", "Ein PDF reicht aus."], ["That's one less headache.", "Eine Sorge weniger."]],
[["Why the early start?", "Warum fängst du so früh an?"], ["I'm trying to get ahead.", "Ich versuche vorzuarbeiten."], ["Is it paying off?", "Zahlt es sich aus?"], ["I finally have breathing room.", "Ich habe endlich etwas Luft."], ["Make the most of it.", "Nutze es aus."]],
[["Did you see the subject line?", "Hast du den Betreff gesehen?"], ["It says we need to talk.", "Da steht, wir müssen reden."], ["My heart just sank.", "Mir ist gerade das Herz in die Hose gerutscht."], ["It's about the lunch order.", "Es geht um die Essensbestellung."], ["Talk about a false alarm.", "Das nenne ich einen Fehlalarm."]],
[["Can we drop one task?", "Können wir eine Aufgabe streichen?"], ["Let's rethink the priorities.", "Überdenken wir die Prioritäten."], ["What absolutely has to happen?", "Was muss unbedingt passieren?"], ["Just get the draft out.", "Schick einfach den Entwurf raus."], ["The rest can wait.", "Der Rest kann warten."]],
[["Why are we here at sunrise?", "Warum sind wir bei Sonnenaufgang hier?"], ["I want that golden light.", "Ich will dieses goldene Licht."], ["For a profile picture?", "Für ein Profilfoto?"], ["It's for my next chapter.", "Es ist für mein nächstes Kapitel."], ["I should've brought coffee.", "Ich hätte Kaffee mitbringen sollen."]],
[["Is that a wind machine?", "Ist das eine Windmaschine?"], ["It's a desk fan.", "Das ist ein Tischventilator."], ["What's it doing outside?", "Was macht er draußen?"], ["My hair needs movement.", "Mein Haar braucht Bewegung."], ["The breeze was free.", "Die Brise wäre gratis gewesen."]],
[["Who wrote this speech?", "Wer hat diese Rede geschrieben?"], ["I made it up on the spot.", "Ich habe sie spontan erfunden."], ["Even the tearful ending?", "Auch den tränenreichen Schluss?"], ["That was pure instinct.", "Das war reiner Instinkt."], ["Take a bow.", "Verbeug dich."]],
[["Why are you wearing heels?", "Warum trägst du hohe Absätze?"], ["I dress for the occasion.", "Ich kleide mich dem Anlass entsprechend."], ["We're buying toothpaste.", "Wir kaufen Zahnpasta."], ["Every aisle is a runway.", "Jeder Gang ist ein Laufsteg."], ["Mind the wet floor.", "Pass auf den nassen Boden auf."]],
[["Did you practise that exit?", "Hast du diesen Abgang geübt?"], ["Only in my head.", "Nur in Gedanken."], ["You left your keys behind.", "Du hast deine Schlüssel liegen lassen."], ["Time for an encore.", "Zeit für eine Zugabe."], ["Here comes the star again.", "Da kommt der Star schon wieder."]]
].forEach((lines,group)=>{
 const t=Math.floor(group/5)
 lines.forEach(([en,de],j)=>{
  // Beispiel = die Zeile davor und die Karte selbst (Frage → Antwort); die erste Zeile zeigt ihre Antwort
  const first=j===0?0:j-1
  const context=lines[first][0]+' — '+lines[first+1][0]
  bank.push({i:bank.length,t,a:[en,de,context]})
 })
})
