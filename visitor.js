// ==========================================
// MK MIITTIKIRJA - VISITOR.JS
// Versio: 1.4.4 - Clearer Finnish wording
// ==========================================

const visitorTranslations = {
    fi: {
        title: "Mikkokalevin Sähköinen Vieraskirja",
        subtitle: "Kirjaa käyntisi vieraskirjaan",
        nickPlaceholder: "Nimimerkkisi (kuten Geocaching.com)",
        fromPlaceholder: "Mistä tulet? (Paikkakunta)",
        msgPlaceholder: "Terveiset Mikkokaleville",
        msgWallHint: "(näkyy miittiseinällä miitin ajan)",
        btnSign: "TALLENNA KÄYNTI ✅",
        reminder: "⚠️ Muista logata käyntisi myös virallisesti Geocaching.comiin!",
        alertNick: "Kirjoita nimimerkkisi!",
        alertDup: "Hei {0}, olet jo kirjannut käynnin tähän miittiin!\n\nEi tarvitse kirjata uudelleen.",
        welcomeTitle: "Kiitos käynnistä!",
        savingMsg: "Tallennetaan...",
        savedMsg: "Kirjaus tallennettu!",
        closeBtn: "Sulje",
        visitGeoBtn: "Jatka miittisivulle ➡",
        logAnotherBtn: "Kirjaa toinen kävijä 👤",
        preSignMessageTitle: "📝 Järjestäjän viesti ennen kirjausta",
        nextEventTitle: "🔮 Seuraava miitti:",
        noNextEvent: "Ei tiedossa olevia tulevia miittejä.",
        specialMessageTitle: "🎁 Järjestäjän erikoisviesti",
        expiryUntil: "⏳ Tämä kirjausikkuna voimassa {0} klo {1} asti.",
        streakInfo: "Putki: {0} miittiä (alkaa {1})",
        badgeFirst: "Ensikertalainen!",
        badgeStreak: "Putki käynnissä: {0}",
        badgeMilestone: "Juhlakerta!",
        badges: ["Hyvä meininki!", "Tervetuloa takaisin!", "Kiitos kun piipahdit!", "Legendaarinen kävijä!"],
        expiredTitle: "⛔ Kirjaus on sulkeutunut",
        expiredBody: "Tämä QR‑koodi on voimassa vain 3 päivää tapahtuman jälkeen.",
        expiredAlert: "Kirjaus on sulkeutunut. QR‑koodi ei ole enää voimassa.",
        quickSignBtn: "⚡ Kirjaa muistetuilla tiedoilla ({0})",
        duplicateInfoTime: "Kirjaus löytyi jo ({0}). Voit halutessasi päivittää vain viestin.",
        duplicateInfoNoTime: "Kirjaus löytyi jo. Voit halutessasi päivittää vain viestin.",
        duplicateUpdateBtn: "Päivitä viesti aiempaan kirjaukseen",
        duplicateUpdateNeedMsg: "Kirjoita ensin viesti, jonka haluat päivittää.",
        duplicateUpdated: "Aiemman kirjauksen viesti päivitetty.",
        queueSaved: "Yhteys katkesi — kirjaus tallennettiin jonoon ({0}). Lähetetään automaattisesti kun yhteys palaa.",
        queueSavedUpdate: "Yhteys katkesi — viestin päivitys tallennettiin jonoon ({0}).",
        queueFlushed: "Jonosta lähetetty kirjauksia: {0}",
        miniVisits: "Käynnit",
        miniWordsLocal: "Sanoja Miittikirjassa",
        miniWordsNet: "Sanoja Geocaching.comissa",
        miniWordsTotal: "Sanoja yhteensä",
        miniWordsAvg: "Keskiarvo / kirjaus",
        miniWordsMax: "Pisin {0}",
        miniWordsSummaryTitle: "Viestiyhteenveto",
        miniWordsSummaryHelp: "Näet tässä omien kirjauksiesi sanamäärät lähteittäin.",
        miniStreakNow: "Tämä on sinun {0}. Mikkokalevin miitti putkeen",
        miniStreak: "Putki",
        miniMilestone: "Seuraava",
        miniMilestoneMissing: "Puuttuu {0}",
        fuzzyDidYouMean: "Tarkoititko: {0}?",
        lastVisitDays: "Edellinen käyntisi {0} päivää sitten",
        lastVisitToday: "Kävit miitissä jo aiemmin tänään!",
        nextRankProgress: "Vielä {0} käyntiä → {1}",
        nextRankMaxed: "Korkein titteli saavutettu! 👑",
        badgeCollectionTitle: "🏅 Saavutukset",
        badgeMissingTitle: "Vielä saamatta",
        newBadgeUnlocked: "🏅 Saavutus avattu!",
        rankUpTitle: "🎖️ Tittelisi nousi",
        firstHere: "🥇 Ensimmäinen kirjautuja tähän miittiin!",
        attendeePosition: "Olet {0}. kirjautuja tässä miitissä",
        topBuddyLine: "🤝 Useimmin samoissa: {0} ({1} yhteistä)",
        nextBadge: "🎯 Seuraava saavutus",
        badgeEarnedOn: "Saavutettu {0}",
        badgeNames: { first: "Ensikertalainen", ten: "10 miittiä", twentyFive: "25 miittiä", fifty: "50 miittiä", hundred: "100 miittiä", rankSeikkailija: "Satunnainen seikkailija", rankAktiivi: "Aktiivikävijä", rankVakio: "Vakiokasvo", rankKonkari: "Konkari", vip: "VIP", rankSuperVip: "Super VIP", rankLegenda: "Legenda", rankElavaLegenda: "Elävä legenda", streak5: "Putki 5+", streak10: "Putki 10+", streak20: "Putki 20+", streak30: "Putki 30+", streak40: "Putki 40+", wordMaster: "Sanamestari", poet: "Runoilija", chatter: "Sanailija", nightOwl: "Yökävijä", earlyBird: "Aamuvirkku", podium: "Kärkikolmikko", topTen: "TOP 10", buddy: "Miittikamu", traveler: "Matkailija", veteran: "Vuosikävijä", morning: "Aamuvieras", lunch: "Lounaskävijä", afternoon: "Iltapäivävieras", evening: "Iltavieras", lateEvening: "Myöhäisillan vieras", midnight: "Keskiyön kävijä", fullClock: "Vuorokauden mestari", seventyFive: "75 miittiä", hundredTwentyFive: "125 miittiä", hundredFifty: "150 miittiä", twoHundred: "200 miittiä", netLogger: "Nettilogaaja", yearRound: "Ympärivuotinen", citoVisitor: "CITO-vieras", cceVisitor: "Juhlavieras", allRounder: "Monipuolinen", firstMessage: "Ensitervehdys", writer: "Kynäilijä", author: "Kirjailija", alwaysMessage: "Aina asialla", regularWriter: "Säännöllinen sanoja", hometown: "Kotipaikkakuntalainen", explorer: "Reissari", globeTrotter: "Maailmankiertäjä", doubleDay: "Tuplakävijä", firstSigner: "Avausvieras", bigMeet: "Massamiittari", fourSeasons: "Neljän vuodenajan vieras", khRecruit: "Kenttärekry", khSergeant: "Kenttäkersantti", khLieutenant: "Kenttäluutnantti", khGeneral: "Kenttäkenraali" },
        badgeDescs: { first: "Kirjaudu ensimmäiseen miittiin", ten: "Käy 10 miitissä", twentyFive: "Käy 25 miitissä", fifty: "Käy 50 miitissä", seventyFive: "Käy 75 miitissä", hundred: "Käy 100 miitissä", hundredTwentyFive: "Käy 125 miitissä", hundredFifty: "Käy 150 miitissä", twoHundred: "Käy 200 miitissä", rankSeikkailija: "Saavutettu 2 käynnillä", rankAktiivi: "Saavutettu 11 käynnillä", rankVakio: "Saavutettu 21 käynnillä", rankKonkari: "Saavutettu 41 käynnillä", vip: "Saavutettu 61 käynnillä", rankSuperVip: "Saavutettu 80 käynnillä", rankLegenda: "Saavutettu 100 käynnillä", rankElavaLegenda: "Saavutettu 125 käynnillä", streak5: "5 miittiä peräkkäin", streak10: "10 miittiä peräkkäin", streak20: "20 miittiä peräkkäin", streak30: "30 miittiä peräkkäin", streak40: "40 miittiä peräkkäin", wordMaster: "500+ sanaa viesteissä yhteensä", poet: "Yksi viesti vähintään 50 sanaa", chatter: "20+ viestiä kirjoitettu", netLogger: "Viesti myös geocaching.comista", earlyBird: "Miitti klo 05–08", morning: "Miitti klo 08–11", lunch: "Miitti klo 11–14", afternoon: "Miitti klo 14–17", evening: "Miitti klo 17–20", lateEvening: "Miitti klo 20–22", nightOwl: "Miitti klo 22–00", midnight: "Miitti klo 00–05", fullClock: "Miittejä kaikilla 8 aikavyöhykkeellä", podium: "Kävijärankingissa sija 1–3", topTen: "Kävijärankingissa sija 1–10", buddy: "10+ yhteistä miittiä saman kävijän kanssa", traveler: "Kirjauksia 3+ eri paikkakunnalta", veteran: "Käyntejä 3+ eri vuonna", yearRound: "Käynti kaikkina 12 kuukautena", citoVisitor: "Osallistu CITO-tapahtumaan", cceVisitor: "Osallistu yhteisöjuhlaan", allRounder: "Käy kaikissa 3 tapahtumatyypissä", firstMessage: "Kirjoita ensimmäinen viestisi", writer: "50+ viestiä kirjoitettu", author: "1000+ sanaa viesteissä yhteensä", alwaysMessage: "Viesti jokaisella käynnillä (10+ käyntiä)", regularWriter: "Viesti vähintään puolella käynneistä (10+ käyntiä)", hometown: "Kerro mistä tulet", explorer: "Kirjauksia 5+ eri paikkakunnalta", globeTrotter: "Kirjauksia 10+ eri paikkakunnalta", doubleDay: "2+ miittiä samana päivänä", firstSigner: "Ensimmäinen kirjautuja jossain miitissä", bigMeet: "Osallistu 20+ vieraan miittiin", fourSeasons: "Käy miitissä jokaisena vuodenaikana", khRecruit: "Käy yhdessä Kenttäharjoitus-vuorossa", khSergeant: "Käy vähintään 5 Kenttäharjoitus-vuorossa (~1/3)", khLieutenant: "Käy vähintään 7 Kenttäharjoitus-vuorossa (~1/2)", khGeneral: "Käy kaikissa 13 Kenttäharjoitus-vuorossa" },
        rememberedPrefillStatus: "Muistetut tiedot (myös viesti) lisätty kenttiin. Tarkista ja paina TALLENNA KÄYNTI.",
        welcomeBack: "Tervetuloa takaisin, {0}!",
        notYou: "Etkö ole sinä?",
        statsComputing: "Lasketaan tilastojasi...",
        souvenirTitle: "Digitaalinen muistokortti",
        souvenirBrand: "Mikkokalevin Miittikirja",
        nthVisitText: "Tämä oli {0}. miittisi",
        firstVisitText: "Ensimmäinen miittisi {0}",
        liveAttendees: "Miitissä nyt {0} kävijää",
        copyLogBtn: "📋 Kopioi lokiteksti Geocaching.comiin",
        copyLogDone: "✅ Lokiteksti kopioitu!",
        copyLogFail: "Kopiointi epäonnistui",
        saveCardBtn: "📷 Tallenna muistokortti kuvana",
        saveCardDone: "✅ Kuva tallennettu!",
        saveCardFail: "Tallennus epäonnistui",
        saveCardHint: "Pidä painallus kuvan päällä ja valitse Tallenna kuva",
        reactionsPrompt: "Miltä miitti tuntui? Naputtele emojeja — ne kelluvat ison näytön seinälle!",
        reactionsHint: "Täysin anonyymi — seinä näyttää vain laskurin, ei kuka naputti.",
        logTextTemplate: "Attended \"{0}\" ({1}). Kiitos miitistä! Kirjauduttu myös sähköiseen vieraskirjaan miittipaikalla.",
        passportTitle: "Kävijäpassi",
        passportStamps: "{0}/{1} leimaa",
        yearAttendance: "Olet käynyt {0} % tämän vuoden miiteistä ({1}/{2})",
        offlineBanner: "📡 Ei verkkoyhteyttä — kirjaukset tallentuvat jonoon ja lähetetään kun yhteys palaa.",
        weakBanner: "🐌 Heikko verkkoyhteys — kirjaukset voivat kestää hetken.",
        seriesPromoTitle: "Tulossa sarja!",
        seriesPromoLine: "{0} miittiä · alkaa {1}",
        historyTitle: "Käyntihistoria",
        passportsTitle: "Kävijäpassit",
        otherPassportsTitle: "Muut kävijäpassit"
    },
    en: {
        title: "Mikkokalevi's Digital Guestbook",
        subtitle: "Sign the Event Guestbook",
        nickPlaceholder: "Your Nickname (Geocaching.com)",
        fromPlaceholder: "Where are you from?",
        msgPlaceholder: "Greetings to Mikkokalevi",
        msgWallHint: "(visible on the meetup wall during the meet)",
        btnSign: "SIGN LOGBOOK ✅",
        reminder: "⚠️ Remember to log your visit officially on Geocaching.com!",
        alertNick: "Please enter your nickname!",
        alertDup: "Hi {0}, you have already signed this guestbook!\n\nNo need to sign again.",
        welcomeTitle: "Thanks for visiting!",
        savingMsg: "Saving...",
        savedMsg: "Entry saved!",
        closeBtn: "Close",
        visitGeoBtn: "Go to Event Page ➡",
        logAnotherBtn: "Log another person 👤",
        preSignMessageTitle: "📝 Organizer message before sign-in",
        nextEventTitle: "🔮 Next Event:",
        noNextEvent: "No upcoming events known.",
        specialMessageTitle: "🎁 Organizer's special message",
        expiryUntil: "⏳ This sign-in window is open until {0} at {1}.",
        streakInfo: "Streak: {0} events (starts at {1})",
        badgeFirst: "First timer!",
        badgeStreak: "Streak active: {0}",
        badgeMilestone: "Milestone visit!",
        badges: ["Great to see you!", "Welcome back!", "Thanks for stopping by!", "Community star!"],
        expiredTitle: "⛔ Sign-in closed",
        expiredBody: "This QR code is valid only 3 days after the event.",
        expiredAlert: "Sign-in is closed. This QR code is no longer valid.",
        quickSignBtn: "⚡ Sign with remembered profile ({0})",
        duplicateInfoTime: "Existing sign-in found ({0}). You can update only the message.",
        duplicateInfoNoTime: "Existing sign-in found. You can update only the message.",
        duplicateUpdateBtn: "Update message in existing sign-in",
        duplicateUpdateNeedMsg: "Please write a message to update.",
        duplicateUpdated: "Existing sign-in message updated.",
        queueSaved: "Connection lost — entry queued ({0}). Will auto-send when back online.",
        queueSavedUpdate: "Connection lost — message update queued ({0}).",
        queueFlushed: "Queued entries sent: {0}",
        miniVisits: "Visits",
        miniWordsLocal: "Guestbook Words",
        miniWordsNet: "Geocaching.com Words",
        miniWordsTotal: "Words Total",
        miniWordsAvg: "Avg / log",
        miniWordsMax: "Longest {0}",
        miniWordsSummaryTitle: "Message Summary",
        miniWordsSummaryHelp: "This shows your word counts across your own sign-ins by source.",
        miniStreakNow: "Current streak: {0} events in a row",
        miniStreak: "Streak",
        miniMilestone: "Next",
        miniMilestoneMissing: "Remaining {0}",
        fuzzyDidYouMean: "Did you mean: {0}?",
        lastVisitDays: "Last visit {0} days ago",
        lastVisitToday: "You already visited a meet today!",
        nextRankProgress: "{0} visits to go → {1}",
        nextRankMaxed: "Highest title reached! 👑",
        badgeCollectionTitle: "🏅 Achievements",
        badgeMissingTitle: "Still to earn",
        newBadgeUnlocked: "🏅 Achievement unlocked!",
        rankUpTitle: "🎖️ Your title rose to",
        firstHere: "🥇 First to sign this event!",
        attendeePosition: "You are signer #{0} at this event",
        topBuddyLine: "🤝 Most often together: {0} ({1} shared)",
        nextBadge: "🎯 Next achievement",
        badgeEarnedOn: "Earned {0}",
        badgeNames: { first: "First timer", ten: "10 meets", twentyFive: "25 meets", fifty: "50 meets", hundred: "100 meets", rankSeikkailija: "Occasional adventurer", rankAktiivi: "Active visitor", rankVakio: "Regular", rankKonkari: "Veteran", vip: "VIP", rankSuperVip: "Super VIP", rankLegenda: "Legend", rankElavaLegenda: "Living legend", streak5: "Streak 5+", streak10: "Streak 10+", streak20: "Streak 20+", streak30: "Streak 30+", streak40: "Streak 40+", wordMaster: "Word master", poet: "Poet", chatter: "Chatterbox", nightOwl: "Night owl", earlyBird: "Early bird", podium: "Podium", topTen: "Top 10", buddy: "Meet buddy", traveler: "Traveler", veteran: "Multi-year visitor", morning: "Morning visitor", lunch: "Lunch visitor", afternoon: "Afternoon visitor", evening: "Evening visitor", lateEvening: "Late evening visitor", midnight: "Midnight visitor", fullClock: "Around-the-clock master", seventyFive: "75 meets", hundredTwentyFive: "125 meets", hundredFifty: "150 meets", twoHundred: "200 meets", netLogger: "Online logger", yearRound: "Year-round visitor", citoVisitor: "CITO visitor", cceVisitor: "Celebration guest", allRounder: "All-rounder", firstMessage: "First greeting", writer: "Scribe", author: "Author", alwaysMessage: "Always on topic", regularWriter: "Regular writer", hometown: "Hometown hero", explorer: "Explorer", globeTrotter: "Globe trotter", doubleDay: "Double dipper", firstSigner: "Opening guest", bigMeet: "Mass meeter", fourSeasons: "Four-season visitor", khRecruit: "Field recruit", khSergeant: "Field sergeant", khLieutenant: "Field lieutenant", khGeneral: "Field general" },
        badgeDescs: { first: "Sign your first meet", ten: "Visit 10 meets", twentyFive: "Visit 25 meets", fifty: "Visit 50 meets", seventyFive: "Visit 75 meets", hundred: "Visit 100 meets", hundredTwentyFive: "Visit 125 meets", hundredFifty: "Visit 150 meets", twoHundred: "Visit 200 meets", rankSeikkailija: "Earned at 2 visits", rankAktiivi: "Earned at 11 visits", rankVakio: "Earned at 21 visits", rankKonkari: "Earned at 41 visits", vip: "Earned at 61 visits", rankSuperVip: "Earned at 80 visits", rankLegenda: "Earned at 100 visits", rankElavaLegenda: "Earned at 125 visits", streak5: "5 meets in a row", streak10: "10 meets in a row", streak20: "20 meets in a row", streak30: "30 meets in a row", streak40: "40 meets in a row", wordMaster: "500+ words in messages total", poet: "One message with 50+ words", chatter: "20+ messages written", netLogger: "Message from geocaching.com too", earlyBird: "Meet at 05–08", morning: "Meet at 08–11", lunch: "Meet at 11–14", afternoon: "Meet at 14–17", evening: "Meet at 17–20", lateEvening: "Meet at 20–22", nightOwl: "Meet at 22–00", midnight: "Meet at 00–05", fullClock: "Meets in all 8 time slots", podium: "Visitor rank 1–3", topTen: "Visitor rank 1–10", buddy: "10+ shared meets with the same visitor", traveler: "Logs from 3+ different places", veteran: "Visits in 3+ different years", yearRound: "Visited in all 12 months", citoVisitor: "Attend a CITO event", cceVisitor: "Attend a community celebration", allRounder: "Visit all 3 event types", firstMessage: "Write your first message", writer: "50+ messages written", author: "1000+ words in messages total", alwaysMessage: "Message on every visit (10+ visits)", regularWriter: "Message on at least half of visits (10+ visits)", hometown: "Tell where you're from", explorer: "Logs from 5+ different places", globeTrotter: "Logs from 10+ different places", doubleDay: "2+ meets on the same day", firstSigner: "First to sign a meet", bigMeet: "Attend a meet with 20+ guests", fourSeasons: "Visit a meet in every season", khRecruit: "Attend one Field Exercise shift", khSergeant: "Attend at least 5 Field Exercise shifts (~1/3)", khLieutenant: "Attend at least 7 Field Exercise shifts (~1/2)", khGeneral: "Attend all 13 Field Exercise shifts" },
        rememberedPrefillStatus: "Remembered profile (including message) loaded into fields. Review and press SIGN LOGBOOK.",
        welcomeBack: "Welcome back, {0}!",
        notYou: "Not you?",
        statsComputing: "Crunching your stats...",
        souvenirTitle: "Digital Souvenir Card",
        souvenirBrand: "Mikkokalevi's Miittikirja",
        nthVisitText: "This was visit #{0}",
        firstVisitText: "First meet {0}",
        liveAttendees: "{0} geocachers here now",
        copyLogBtn: "📋 Copy log text for Geocaching.com",
        copyLogDone: "✅ Log text copied!",
        copyLogFail: "Copy failed",
        saveCardBtn: "📷 Save souvenir card as image",
        saveCardDone: "✅ Image saved!",
        saveCardFail: "Save failed",
        saveCardHint: "Long-press the image to save it",
        reactionsPrompt: "How was the meet? Tap the emojis — they float onto the big screen!",
        reactionsHint: "Fully anonymous — the wall only shows the count, not who tapped.",
        logTextTemplate: "Attended \"{0}\" ({1}). Thanks for the event! Also signed the digital guestbook on-site.",
        passportTitle: "Visitor Passport",
        passportStamps: "{0}/{1} stamps",
        yearAttendance: "You've attended {0}% of this year's meetups ({1}/{2})",
        offlineBanner: "📡 No connection — entries are queued and sent when back online.",
        weakBanner: "🐌 Slow connection — entries may take a moment.",
        seriesPromoTitle: "Series coming!",
        seriesPromoLine: "{0} meetups · starts {1}",
        historyTitle: "Visit history",
        passportsTitle: "Visitor Passports",
        otherPassportsTitle: "Other Passports"
    },
    sv: {
        title: "Mikkokalevis Digitala Gästbok",
        subtitle: "Signera gästboken",
        nickPlaceholder: "Ditt Användarnamn (Geocaching.com)",
        fromPlaceholder: "Var kommer du ifrån?",
        msgPlaceholder: "Hälsningar till Mikkokalevi",
        msgWallHint: "(syns på träffens anslagstavla under träffen)",
        btnSign: "SIGNERA LOGGBOKEN ✅",
        reminder: "⚠️ Kom ihåg att logga ditt besök officiellt på Geocaching.com!",
        alertNick: "Ange ditt användarnamn!",
        alertDup: "Hej {0}, du har redan signerat gästboken!\n\nIngen anledning att signera igen.",
        welcomeTitle: "Tack för besöket!",
        savingMsg: "Sparar...",
        savedMsg: "Loggen sparad!",
        closeBtn: "Stäng",
        visitGeoBtn: "Gå till eventsidan ➡",
        logAnotherBtn: "Logga en annan person 👤",
        preSignMessageTitle: "📝 Arrangörens meddelande före inloggning",
        nextEventTitle: "🔮 Nästa event:",
        noNextEvent: "Inga kommande event kända.",
        specialMessageTitle: "🎁 Arrangörens specialmeddelande",
        expiryUntil: "⏳ Den här inloggningen gäller till {0} kl {1}.",
        streakInfo: "Putke: {0} miittiä (startar {1})",
        badgeFirst: "Första gången!",
        badgeStreak: "Putke på gång: {0}",
        badgeMilestone: "Jubileumsbesök!",
        badges: ["Kul att se dig!", "Välkommen tillbaka!", "Tack för besöket!", "Gemenskapsstjärna!"],
        expiredTitle: "⛔ Inskrivningen är stängd",
        expiredBody: "Den här QR‑koden gäller bara 3 dagar efter eventet.",
        expiredAlert: "Inskrivningen är stängd. Den här QR‑koden är inte längre giltig.",
        quickSignBtn: "⚡ Signera med sparad profil ({0})",
        duplicateInfoTime: "Registrering finns redan ({0}). Du kan uppdatera endast meddelandet.",
        duplicateInfoNoTime: "Registrering finns redan. Du kan uppdatera endast meddelandet.",
        duplicateUpdateBtn: "Uppdatera meddelande i befintlig registrering",
        duplicateUpdateNeedMsg: "Skriv först ett meddelande att uppdatera.",
        duplicateUpdated: "Meddelandet uppdaterat i befintlig registrering.",
        queueSaved: "Uppkopplingen bröts — loggen köades ({0}). Skickas automatiskt när nätet är tillbaka.",
        queueSavedUpdate: "Uppkopplingen bröts — meddelandeuppdatering köades ({0}).",
        queueFlushed: "Skickat från kö: {0}",
        miniVisits: "Besök",
        miniWordsLocal: "Gästbok ord",
        miniWordsNet: "Geocaching.com ord",
        miniWordsTotal: "Ord totalt",
        miniWordsAvg: "Snitt / logg",
        miniWordsMax: "Längsta {0}",
        miniWordsSummaryTitle: "Meddelandesammanfattning",
        miniWordsSummaryHelp: "Här ser du ordmängden i dina egna registreringar per källa.",
        miniStreakNow: "Nuvarande putke: {0} event i rad",
        miniStreak: "Putke",
        miniMilestone: "Nästa",
        miniMilestoneMissing: "Kvar {0}",
        fuzzyDidYouMean: "Menade du: {0}?",
        lastVisitDays: "Senaste besöket för {0} dagar sedan",
        lastVisitToday: "Du besökte redan ett möte idag!",
        nextRankProgress: "{0} besök kvar → {1}",
        nextRankMaxed: "Högsta titeln uppnådd! 👑",
        badgeCollectionTitle: "🏅 Utmärkelser",
        badgeMissingTitle: "Ännu att tjäna",
        newBadgeUnlocked: "🏅 Utmärkelse upplåst!",
        rankUpTitle: "🎖️ Din titel steg till",
        firstHere: "🥇 Först att signera detta event!",
        attendeePosition: "Du är signatör nr {0} på detta event",
        topBuddyLine: "🤝 Oftast tillsammans: {0} ({1} gemensamma)",
        nextBadge: "🎯 Nästa utmärkelse",
        badgeEarnedOn: "Uppnådd {0}",
        badgeNames: { first: "Första gången", ten: "10 möten", twentyFive: "25 möten", fifty: "50 möten", hundred: "100 möten", rankSeikkailija: "Sporadisk äventyrare", rankAktiivi: "Aktiv besökare", rankVakio: "Stamgäst", rankKonkari: "Veteran", vip: "VIP", rankSuperVip: "Super VIP", rankLegenda: "Legend", rankElavaLegenda: "Levande legend", streak5: "Putke 5+", streak10: "Putke 10+", streak20: "Putke 20+", streak30: "Putke 30+", streak40: "Putke 40+", wordMaster: "Ordmästare", poet: "Poet", chatter: "Pratkvarn", nightOwl: "Nattuggla", earlyBird: "Morgonpigg", podium: "Pallplats", topTen: "Topp 10", buddy: "Möteskompis", traveler: "Resande", veteran: "Flerårsbesökare", morning: "Morgonbesökare", lunch: "Lunchbesökare", afternoon: "Eftermiddagsbesökare", evening: "Kvällsbesökare", lateEvening: "Sen kvällsgäst", midnight: "Midnattsbesökare", fullClock: "Dygnets mästare", seventyFive: "75 möten", hundredTwentyFive: "125 möten", hundredFifty: "150 möten", twoHundred: "200 möten", netLogger: "Nättloggare", yearRound: "Året runt-besökare", citoVisitor: "CITO-besökare", cceVisitor: "Festgäst", allRounder: "Allsidig", firstMessage: "Första hälsningen", writer: "Skribent", author: "Författare", alwaysMessage: "Alltid på plats", regularWriter: "Regelbunden skribent", hometown: "Hemortshjälte", explorer: "Utforskare", globeTrotter: "Världsresande", doubleDay: "Dubbeldippare", firstSigner: "Öppningsgäst", bigMeet: "Massmötesgäst", fourSeasons: "Fyra årstiders gäst", khRecruit: "Fältrekryt", khSergeant: "Fältsergeant", khLieutenant: "Fältlöjtnant", khGeneral: "Fältgeneral" },
        badgeDescs: { first: "Skriv in dig i ditt första möte", ten: "Besök 10 möten", twentyFive: "Besök 25 möten", fifty: "Besök 50 möten", seventyFive: "Besök 75 möten", hundred: "Besök 100 möten", hundredTwentyFive: "Besök 125 möten", hundredFifty: "Besök 150 möten", twoHundred: "Besök 200 möten", rankSeikkailija: "Uppnått vid 2 besök", rankAktiivi: "Uppnått vid 11 besök", rankVakio: "Uppnått vid 21 besök", rankKonkari: "Uppnått vid 41 besök", vip: "Uppnått vid 61 besök", rankSuperVip: "Uppnått vid 80 besök", rankLegenda: "Uppnått vid 100 besök", rankElavaLegenda: "Uppnått vid 125 besök", streak5: "5 möten i rad", streak10: "10 möten i rad", streak20: "20 möten i rad", streak30: "30 möten i rad", streak40: "40 möten i rad", wordMaster: "500+ ord i meddelanden totalt", poet: "Ett meddelande med 50+ ord", chatter: "20+ meddelanden skrivna", netLogger: "Meddelande även från geocaching.com", earlyBird: "Möte kl 05–08", morning: "Möte kl 08–11", lunch: "Möte kl 11–14", afternoon: "Möte kl 14–17", evening: "Möte kl 17–20", lateEvening: "Möte kl 20–22", nightOwl: "Möte kl 22–00", midnight: "Möte kl 00–05", fullClock: "Möten i alla 8 tidsluckor", podium: "Besökarrank 1–3", topTen: "Besökarrank 1–10", buddy: "10+ gemensamma möten med samma besökare", traveler: "Loggar från 3+ olika orter", veteran: "Besök under 3+ olika år", yearRound: "Besök under alla 12 månader", citoVisitor: "Delta i ett CITO-evenemang", cceVisitor: "Delta i en gemenskapsfest", allRounder: "Besök alla 3 evenemangstyper", firstMessage: "Skriv ditt första meddelande", writer: "50+ meddelanden skrivna", author: "1000+ ord i meddelanden totalt", alwaysMessage: "Meddelande vid varje besök (10+ besök)", regularWriter: "Meddelande på minst hälften av besöken (10+ besök)", hometown: "Berätta var du kommer ifrån", explorer: "Loggar från 5+ olika orter", globeTrotter: "Loggar från 10+ olika orter", doubleDay: "2+ möten samma dag", firstSigner: "Först att signera ett möte", bigMeet: "Delta i ett möte med 20+ gäster", fourSeasons: "Besök ett möte varje årstid", khRecruit: "Delta i ett fältövningspass", khSergeant: "Delta i minst 5 fältövningspass (~1/3)", khLieutenant: "Delta i minst 7 fältövningspass (~1/2)", khGeneral: "Delta i alla 13 fältövningspass" },
        rememberedPrefillStatus: "Sparad profil (även meddelande) ifylld i fälten. Kontrollera och tryck SIGNERA LOGGBOKEN.",
        welcomeBack: "Välkommen tillbaka, {0}!",
        notYou: "Inte du?",
        statsComputing: "Räknar ut din statistik...",
        souvenirTitle: "Digitalt minneskort",
        souvenirBrand: "Mikkokalevis Miittikirja",
        nthVisitText: "Detta var ditt {0}:e möte",
        firstVisitText: "Första mötet {0}",
        liveAttendees: "{0} geocachare här nu",
        copyLogBtn: "📋 Kopiera loggtext för Geocaching.com",
        copyLogDone: "✅ Loggtext kopierad!",
        copyLogFail: "Kopiering misslyckades",
        saveCardBtn: "📷 Spara minneskortet som bild",
        saveCardDone: "✅ Bilden sparad!",
        saveCardFail: "Sparandet misslyckades",
        saveCardHint: "Håll kvar på bilden och välj Spara bild",
        reactionsPrompt: "Hur var träffen? Tryck på emojierna — de svävar upp på storbilden!",
        reactionsHint: "Helt anonymt — väggen visar bara antalet, inte vem som tryckte.",
        logTextTemplate: "Attended \"{0}\" ({1}). Tack för eventet! Loggade även i den digitala gästboken på plats.",
        passportTitle: "Besökspass",
        passportStamps: "{0}/{1} stämplar",
        yearAttendance: "Du har varit på {0} % av årets träffar ({1}/{2})",
        offlineBanner: "📡 Ingen uppkoppling — loggar köas och skickas när nätet är tillbaka.",
        weakBanner: "🐌 Svag uppkoppling — loggar kan ta en stund.",
        seriesPromoTitle: "Serie på gång!",
        seriesPromoLine: "{0} träffar · börjar {1}",
        historyTitle: "Besökshistorik",
        passportsTitle: "Besökspass",
        otherPassportsTitle: "Andra pass"
    },
    et: {
        title: "Mikkokalevi digitaalne külalisteraamat",
        subtitle: "Kirjuta oma külastus külalisteraamatusse",
        nickPlaceholder: "Sinu kasutajanimi (Geocaching.com)",
        fromPlaceholder: "Kust sa tuled? (Linn/asula)",
        msgPlaceholder: "Tervitused Mikkokalevile",
        msgWallHint: "(nähtav kohtumise teatetahvlil kohtumise ajal)",
        btnSign: "SALVESTA KÜLASTUS ✅",
        reminder: "⚠️ Ära unusta oma külastust ka Geocaching.com‑is logida!",
        alertNick: "Palun sisesta oma kasutajanimi!",
        alertDup: "Hei {0}, sa oled juba sellel üritusel kirje teinud!\n\nPole vaja uuesti.",
        welcomeTitle: "Aitäh külastuse eest!",
        savingMsg: "Salvestan...",
        savedMsg: "Kirje salvestatud!",
        closeBtn: "Sulge",
        visitGeoBtn: "Mine ürituse lehele ➡",
        logAnotherBtn: "Lisa teine külastaja 👤",
        preSignMessageTitle: "📝 Korraldaja sõnum enne registreerimist",
        nextEventTitle: "🔮 Järgmine üritus:",
        noNextEvent: "Tulevasi üritusi ei ole teada.",
        specialMessageTitle: "🎁 Korraldaja erisõnum",
        expiryUntil: "⏳ See registreerimisaken kehtib kuni {0} kell {1}.",
        streakInfo: "Seeria: {0} miitti (algab {1})",
        badgeFirst: "Esimest korda!",
        badgeStreak: "Seeria käib: {0}",
        badgeMilestone: "Tähtpäeva külastus!",
        badges: ["Hea meel sind näha!", "Tere tulemast tagasi!", "Aitäh külastamast!", "Kogukonna staar!"],
        expiredTitle: "⛔ Sisselogimine suletud",
        expiredBody: "See QR‑kood kehtib vaid 3 päeva pärast üritust.",
        expiredAlert: "Sisselogimine on suletud. See QR‑kood ei kehti enam.",
        quickSignBtn: "⚡ Logi salvestatud profiiliga ({0})",
        duplicateInfoTime: "Leidsin olemasoleva kirje ({0}). Soovi korral saad uuendada ainult sõnumit.",
        duplicateInfoNoTime: "Leidsin olemasoleva kirje. Soovi korral saad uuendada ainult sõnumit.",
        duplicateUpdateBtn: "Uuenda sõnum olemasolevas kirjes",
        duplicateUpdateNeedMsg: "Kirjuta kõigepealt sõnum, mida uuendada.",
        duplicateUpdated: "Olemasoleva kirje sõnum uuendatud.",
        queueSaved: "Võrguühendus katkes — kirje pandi järjekorda ({0}). Saadetakse automaatselt hiljem.",
        queueSavedUpdate: "Võrguühendus katkes — sõnumi uuendus pandi järjekorda ({0}).",
        queueFlushed: "Järjekorrast saadetud kirjeid: {0}",
        miniVisits: "Külastused",
        miniWordsLocal: "Külalisteraamatu sõnad",
        miniWordsNet: "Geocaching.com sõnad",
        miniWordsTotal: "Sõnu kokku",
        miniWordsAvg: "Keskm. / logi",
        miniWordsMax: "Pikim {0}",
        miniWordsSummaryTitle: "Sõnumi kokkuvõte",
        miniWordsSummaryHelp: "Siit näed oma kirjete sõnade arvu allikate kaupa.",
        miniStreakNow: "Praegune seeria: {0} järjestikust miitti",
        miniStreak: "Seeria",
        miniMilestone: "Järgmine",
        miniMilestoneMissing: "Puudu {0}",
        fuzzyDidYouMean: "Kas mõtlesid: {0}?",
        lastVisitDays: "Eelmine külastus {0} päeva tagasi",
        lastVisitToday: "Külastasid täna juba kohtumist!",
        nextRankProgress: "Veel {0} külastust → {1}",
        nextRankMaxed: "Kõrgeim tiitel saavutatud! 👑",
        badgeCollectionTitle: "🏅 Saavutused",
        badgeMissingTitle: "Veel teenimata",
        newBadgeUnlocked: "🏅 Saavutus avatud!",
        rankUpTitle: "🎖️ Sinu tiitel tõusis",
        firstHere: "🥇 Esimene kirjautuja sellel üritusel!",
        attendeePosition: "Oled sellel üritusel {0}. kirjautuja",
        topBuddyLine: "🤝 Kõige sagedamini koos: {0} ({1} ühist)",
        nextBadge: "🎯 Järgmine saavutus",
        badgeEarnedOn: "Saavutatud {0}",
        badgeNames: { first: "Esimest korda", ten: "10 kohtumist", twentyFive: "25 kohtumist", fifty: "50 kohtumist", hundred: "100 kohtumist", rankSeikkailija: "Juhuslik seikleja", rankAktiivi: "Aktiivne külaline", rankVakio: "Püsikülaline", rankKonkari: "Veteran", vip: "VIP", rankSuperVip: "Super VIP", rankLegenda: "Legend", rankElavaLegenda: "Elav legend", streak5: "Seeria 5+", streak10: "Seeria 10+", streak20: "Seeria 20+", streak30: "Seeria 30+", streak40: "Seeria 40+", wordMaster: "Sõnameister", poet: "Luuletaja", chatter: "Jutustaja", nightOwl: "Öökull", earlyBird: "Varajane", podium: "Podium", topTen: "Top 10", buddy: "Kohtumissõber", traveler: "Reisija", veteran: "Pikaajaline külaline", morning: "Hommikune külaline", lunch: "Lõunane külaline", afternoon: "Lõunajärgune külaline", evening: "Õhtune külaline", lateEvening: "Hilisõhtune külaline", midnight: "Kesköö külaline", fullClock: "Ööpäeva meister", seventyFive: "75 kohtumist", hundredTwentyFive: "125 kohtumist", hundredFifty: "150 kohtumist", twoHundred: "200 kohtumist", netLogger: "Võrgulogija", yearRound: "Aastaringselt", citoVisitor: "CITO külaline", cceVisitor: "Pidude külaline", allRounder: "Mitmekülgne", firstMessage: "Esimene tervitus", writer: "Kirjutaja", author: "Kirjanik", alwaysMessage: "Alati kohal", regularWriter: "Regulaarne kirjutaja", hometown: "Kodukoha kangelane", explorer: "Avastaja", globeTrotter: "Maailmarändur", doubleDay: "Topeltkülastaja", firstSigner: "Avakülaline", bigMeet: "Massikohtumise külaline", fourSeasons: "Nelja aastaaja külaline", khRecruit: "Väljarekrüü", khSergeant: "Väljaveebel", khLieutenant: "Väljaleitnant", khGeneral: "Väljakindral" },
        badgeDescs: { first: "Logi esimene kohtumine", ten: "Külasta 10 kohtumist", twentyFive: "Külasta 25 kohtumist", fifty: "Külasta 50 kohtumist", seventyFive: "Külasta 75 kohtumist", hundred: "Külasta 100 kohtumist", hundredTwentyFive: "Külasta 125 kohtumist", hundredFifty: "Külasta 150 kohtumist", twoHundred: "Külasta 200 kohtumist", rankSeikkailija: "Saavutatud 2 külastusega", rankAktiivi: "Saavutatud 11 külastusega", rankVakio: "Saavutatud 21 külastusega", rankKonkari: "Saavutatud 41 külastusega", vip: "Saavutatud 61 külastusega", rankSuperVip: "Saavutatud 80 külastusega", rankLegenda: "Saavutatud 100 külastusega", rankElavaLegenda: "Saavutatud 125 külastusega", streak5: "5 kohtumist järjest", streak10: "10 kohtumist järjest", streak20: "20 kohtumist järjest", streak30: "30 kohtumist järjest", streak40: "40 kohtumist järjest", wordMaster: "500+ sõna sõnumites kokku", poet: "Üks sõnum vähemalt 50 sõnaga", chatter: "20+ sõnumit kirjutatud", netLogger: "Sõnum ka geocaching.com-ist", earlyBird: "Kohtumine kell 05–08", morning: "Kohtumine kell 08–11", lunch: "Kohtumine kell 11–14", afternoon: "Kohtumine kell 14–17", evening: "Kohtumine kell 17–20", lateEvening: "Kohtumine kell 20–22", nightOwl: "Kohtumine kell 22–00", midnight: "Kohtumine kell 00–05", fullClock: "Kohtumisi kõigil 8 ajalõigul", podium: "Külastaja koht 1–3", topTen: "Külastaja koht 1–10", buddy: "10+ ühist kohtumist sama külalisega", traveler: "Logid 3+ eri kohast", veteran: "Külastusi 3+ eri aastal", yearRound: "Külastatud kõigil 12 kuul", citoVisitor: "Osale CITO üritusel", cceVisitor: "Osale kogukonna peol", allRounder: "Külasta kõiki 3 üritusetüüpi", firstMessage: "Kirjuta oma esimene sõnum", writer: "50+ sõnumit kirjutatud", author: "1000+ sõna sõnumites kokku", alwaysMessage: "Sõnum igal külastusel (10+ külastust)", regularWriter: "Sõnum vähemalt pooltel külastustel (10+ külastust)", hometown: "Räägi kust sa tuled", explorer: "Logid 5+ eri kohast", globeTrotter: "Logid 10+ eri kohast", doubleDay: "2+ kohtumist samal päeval", firstSigner: "Esimene kohtumise logija", bigMeet: "Osale kohtumisel 20+ külalisega", fourSeasons: "Külasta kohtumist igal aastaajal", khRecruit: "Osale ühel väliõppuse vahetusel", khSergeant: "Osale vähemalt 5 väliõppuse vahetusel (~1/3)", khLieutenant: "Osale vähemalt 7 väliõppuse vahetusel (~1/2)", khGeneral: "Osale kõigil 13 väliõppuse vahetusel" },
        rememberedPrefillStatus: "Salvestatud profiil (koos sõnumiga) täideti väljadele. Kontrolli ja vajuta SALVESTA KÜLASTUS.",
        welcomeBack: "Tere tulemast tagasi, {0}!",
        notYou: "Pole sina?",
        statsComputing: "Arvutan sinu statistikat...",
        souvenirTitle: "Digitaalne mälestuskaart",
        souvenirBrand: "Mikkokalevi Miittikirja",
        nthVisitText: "See oli sinu {0}. miit",
        firstVisitText: "Esimene miit {0}",
        liveAttendees: "Üritusel praegu {0} külastajat",
        copyLogBtn: "📋 Kopeeri logitekst Geocaching.com-i jaoks",
        copyLogDone: "✅ Logitekst kopeeritud!",
        copyLogFail: "Kopeerimine ebaõnnestus",
        saveCardBtn: "📷 Salvesta mälestuskaart pildina",
        saveCardDone: "✅ Pilt salvestatud!",
        saveCardFail: "Salvestus ebaõnnestus",
        saveCardHint: "Hoia pilti pikalt all ja vali Salvesta pilt",
        reactionsPrompt: "Kuidas kohtumine meeldis? Koputa emojisid — need hõljuvad suurele ekraanile!",
        reactionsHint: "Täiesti anonüümne — sein näitab ainult arvu, mitte kes koputas.",
        logTextTemplate: "Attended \"{0}\" ({1}). Aitäh ürituse eest! Kirjutasin ka kohapeal digitaalsesse külalisteraamatut.",
        passportTitle: "Külastuspass",
        passportStamps: "{0}/{1} tempelt",
        yearAttendance: "Oled käinud {0}% selle aasta miitidest ({1}/{2})",
        offlineBanner: "📡 Ühendust pole — kirjed lähevad järjekorda ja saadetakse hiljem.",
        weakBanner: "🐌 Nõrk ühendus — kirjed võivad võtta aega.",
        seriesPromoTitle: "Seeria tulekul!",
        seriesPromoLine: "{0} miitti · algab {1}",
        historyTitle: "Külastuste ajalugu",
        passportsTitle: "Külastuspassid",
        otherPassportsTitle: "Muud passid"
    }
};

const VISITOR_LANG_KEY = 'mk_visitor_lang';
function detectInitialVisitorLang() {
    try {
        const saved = localStorage.getItem(VISITOR_LANG_KEY);
        if (saved && visitorTranslations[saved]) return saved;
    } catch (e) { /* localStorage ei käytettävissä */ }
    const nav = String(navigator.language || '').slice(0, 2).toLowerCase();
    return visitorTranslations[nav] ? nav : 'fi';
}
let currentLang = detectInitialVisitorLang();
window.isVisitorExpired = false;
let currentVisitorColorTheme = 'ocean';
const VISITOR_PROFILE_KEY = 'mk_visitor_profile';
const VISITOR_QUEUE_KEY = 'mk_visitor_queue';
let visitorLiveCountRef = null;
let currentDuplicateContext = null;
let currentDuplicateMeta = null;
const visitorNicknameCacheByHost = {};
const ORGANIZER_NICKNAME_ALIASES = new Set(['mikkokalevi']);

function normalizeNickname(value) {
    return (value || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function isOrganizerNickname(normNick) {
    return ORGANIZER_NICKNAME_ALIASES.has(normNick || '');
}

function splitVisitorMessageSources(message) {
    const raw = (message || '').trim();
    if (!raw) return { local: '', net: '' };

    const parts = raw.split('|').map(p => p.trim()).filter(Boolean);
    const netParts = parts.filter(p => p.startsWith('🌐:')).map(p => p.replace(/^🌐:\s*/, '').trim()).filter(Boolean);
    const localParts = parts.filter(p => !p.startsWith('🌐:')).filter(Boolean);

    return {
        local: localParts.join(' | ').trim(),
        net: netParts.join(' | ').trim()
    };
}

function levenshteinDistance(a, b) {
    const left = a || '';
    const right = b || '';
    const matrix = Array.from({ length: left.length + 1 }, () => new Array(right.length + 1).fill(0));

    for (let i = 0; i <= left.length; i += 1) matrix[i][0] = i;
    for (let j = 0; j <= right.length; j += 1) matrix[0][j] = j;

    for (let i = 1; i <= left.length; i += 1) {
        for (let j = 1; j <= right.length; j += 1) {
            const cost = left[i - 1] === right[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }

    return matrix[left.length][right.length];
}

// Nimimerkki-avain kantaan: Firebase-avaimet eivät saa sisältää . # $ / [ ]
// -> enkoodataan ne %XX-muotoon (esim. "tt.wahala" -> "tt%2Ewahala")
function mkNickKey(norm) {
    return (norm || '').replace(/[.#$\/\[\]]/g, function (c) {
        return '%' + c.charCodeAt(0).toString(16).toUpperCase();
    });
}
function mkNickFromKey(key) {
    return (key || '').replace(/%[0-9A-Fa-f]{2}/g, function (m) {
        return String.fromCharCode(parseInt(m.slice(1), 16));
    });
}

// Vieraan indeksikirjoitus: päivittää nicks/{normNick}-aggregaatin.
// Kutsutaan onnistuneen login jälkeen — virheet sivuutetaan (kirjaus on jo tallessa).
function writeVisitorNickIndex(targetHost, eventId, nick) {
    try {
        const normNick = mkNickKey(normalizeNickname(nick));
        if (!normNick) return;
        const now = Date.now();
        const nr = firebase.database().ref(`miitit/${targetHost}/nicks/${normNick}`);
        nr.child('n').transaction(c => (typeof c === 'number' ? c : 0) + 1).catch(() => {});
        nr.child('last').transaction(c => (typeof c === 'number' && c >= now) ? c : now).catch(() => {});
        nr.child('first').transaction(c => (typeof c === 'number' ? c : now)).catch(() => {});
        nr.child('raw').transaction(c => (typeof c === 'string' ? c : String(nick || ''))).catch(() => {});
        nr.child(`ev/${eventId}`).transaction(c => (c === null ? 1 : c)).catch(() => {});
    } catch (e) {}
}

// INSTANT-vaiheen tilasto-olio — kaikki renderin lukemat kentät turvallisilla oletuksilla.
// Nopeat kentät tulevat nicks-indeksistä + tämän miitin tiedoista; raskaat jäävät tyhjiksi
// ja täydentyvät vaiheen 2 renderöinnissä.
function buildInstantVisitorStats(ev, nick, fromValue, messageValue, nickData, visitsBefore, attendeeBefore) {
    const totalVisits = visitsBefore + 1;
    const msgs = (typeof window !== 'undefined' && window.MK_Messages) ? window.MK_Messages : null;
    const lastTs = (nickData && typeof nickData.last === 'number') ? nickData.last : null;
    return {
        title: msgs ? msgs.getRankTitle(totalVisits) : '',
        greeting: msgs ? msgs.getRandomGreeting(nick, visitsBefore === 0) : ('Tervetuloa ' + nick + '!'),
        isFirstTime: visitsBefore === 0,
        streakCount: 0,
        isMilestone: false,
        daysSinceLastVisit: (visitsBefore > 0 && lastTs) ? Math.max(0, Math.floor((Date.now() - lastTs) / 86400000)) : null,
        longestStreak: 0,
        nextRank: msgs ? msgs.getNextRank(totalVisits) : null,
        totalVisits: totalVisits,
        badges: [],
        badgeTotal: 0,
        missingBadges: [],
        newBadges: [],
        messageWordLocalTotal: 0,
        messageWordNetTotal: 0,
        messageWordTotal: 0,
        messageWordAvg: 0,
        messageWordMax: 0,
        rankTotal: 0,
        rankPosition: 0,
        rankPercentile: 0,
        topBuddies: [],
        eventAttendeeCount: attendeeBefore + 1,
        specialMessage: ev.specialMessage || '',
        justSigned: { nick: nick, from: fromValue, message: messageValue },
        rankUp: false,
        isFirstSignerOfEvent: attendeeBefore === 0,
        eventName: ev.name || '',
        eventDate: ev.date || '',
        eventTime: ev.time || '',
        eventGc: ev.gc || '',
        passports: [],
        streakText: null,
        streakStartLabel: null,
        yearAttendance: null,
        nextEvent: null,
        upcomingSeries: null
    };
}

// Kevyt "väärennös"-snapshot tavalliselle objektille — sama rajapinta kuin DataSnapshot
function mkObjSnap(obj, key) {
    const has = obj !== null && obj !== undefined;
    const isObj = has && typeof obj === 'object';
    const childKeys = isObj ? Object.keys(obj) : [];
    return {
        key: key === undefined ? null : key,
        exists: () => has,
        val: () => obj,
        numChildren: () => childKeys.length,
        hasChild: (k) => isObj && obj[k] !== undefined,
        child: (k) => mkObjSnap(isObj ? obj[k] : null, k),
        forEach: (cb) => {
            for (const k of childKeys) {
                if (cb(mkObjSnap(obj[k], k)) === true) return true;
            }
            return false;
        }
    };
}

// nicks-indeksin avaimet ovat %XX-enkoodattuja — dekoodataan takaisin
function mkNickDecode(k) {
    return (k || '').replace(/%[0-9A-Fa-f]{2}/g, function (m) {
        return String.fromCharCode(parseInt(m.slice(1), 16));
    });
}

// "Ilmava" snapshot-kääre: kuten logsSnap, mutta eventId:n alta suodatetaan pois yksi logi.
// Tarvitaan prev-tilaston laskemiseen kun push on jo kannassa.
function mkFilterLogSnap(logsSnap, skipEventId, skipLogKey) {
    const wrapEvt = function (evt) {
        return {
            key: evt.key,
            val: function () { return evt.val(); },
            exists: function () { return evt.exists(); },
            numChildren: function () { return evt.numChildren(); },
            child: function (k) { return evt.child(k); },
            forEach: function (cb) { return evt.forEach(function (lg) { return lg.key === skipLogKey ? false : cb(lg); }); }
        };
    };
    return {
        key: logsSnap.key,
        val: function () { return logsSnap.val(); },
        exists: function () { return logsSnap.exists(); },
        child: function (k) { return logsSnap.child(k); },
        forEach: function (cb) {
            return logsSnap.forEach(function (evt) {
                return cb(evt.key === skipEventId ? wrapEvt(evt) : evt);
            });
        }
    };
}

async function getVisitorNicknameIndex(targetHost) {
    if (visitorNicknameCacheByHost[targetHost]) {
        return visitorNicknameCacheByHost[targetHost];
    }

    // Pikapolku: aggregaatti-indeksi (kilotavuja vs. koko kanta).
    // Fallback: vanha täysskannaus jos indeksiä ei vielä ole (ennen backfilliä).
    try {
        const nSnap = await firebase.database().ref(`miitit/${targetHost}/nicks`).once('value');
        if (nSnap.exists()) {
            const index = [];
            nSnap.forEach(c => {
                const v = c.val() || {};
                const norm = mkNickFromKey(c.key);
                const raw = (v.raw || norm || '').trim();
                if (raw && norm) index.push({ raw, norm });
            });
            visitorNicknameCacheByHost[targetHost] = index;
            return index;
        }
    } catch (e) {}

    const snap = await firebase.database().ref(`miitit/${targetHost}/logs`).once('value');
    const seen = new Set();
    const index = [];

    snap.forEach(eventLogs => {
        eventLogs.forEach(log => {
            const nick = ((log.val() || {}).nickname || '').trim();
            if (!nick) return;
            const norm = normalizeNickname(nick);
            if (!norm || seen.has(norm)) return;
            seen.add(norm);
            index.push({ raw: nick, norm });
        });
    });

    visitorNicknameCacheByHost[targetHost] = index;
    return index;
}

function hideVisitorAutocomplete() {
    const list = document.getElementById('vv-autocomplete');
    if (!list) return;
    list.innerHTML = '';
    list.style.display = 'none';
}

function renderVisitorAutocomplete(items) {
    const list = document.getElementById('vv-autocomplete');
    const input = document.getElementById('vv-nickname');
    if (!list || !input) return;

    if (!items || !items.length) {
        hideVisitorAutocomplete();
        return;
    }

    list.innerHTML = '';
    items.forEach(item => {
        const el = document.createElement('div');
        el.className = 'autocomplete-item';
        el.innerText = item.label;
        el.addEventListener('click', () => {
            input.value = item.value;
            hideVisitorAutocomplete();
        });
        list.appendChild(el);
    });

    list.style.display = 'block';
}

function findBestFuzzyNick(inputNorm, index) {
    if (!inputNorm || inputNorm.length < 3 || !Array.isArray(index) || !index.length) return null;

    let best = null;
    for (const item of index) {
        if (!item || !item.norm || item.norm === inputNorm) continue;

        const distance = levenshteinDistance(inputNorm, item.norm);
        const maxLen = Math.max(inputNorm.length, item.norm.length);
        const similarity = maxLen > 0 ? (1 - (distance / maxLen)) : 0;
        const threshold = maxLen <= 6 ? 1 : 2;

        if (distance > threshold || similarity < 0.65) continue;
        if (!best || distance < best.distance || (distance === best.distance && similarity > best.similarity)) {
            best = { raw: item.raw, distance, similarity };
        }
    }

    return best;
}

window.updateVisitorNicknameAssist = async function() {
    const input = document.getElementById('vv-nickname');
    if (!input) return;

    const val = input.value || '';
    const normalizedInput = normalizeNickname(val);
    if (normalizedInput.length < 2) {
        hideVisitorAutocomplete();
        return;
    }

    const targetHost = window.currentVisitorTargetUid || 'nKymM7y5u5PVftNfR5R9aoJlJ8J3';
    let index = [];
    try {
        index = await getVisitorNicknameIndex(targetHost);
    } catch (err) {
        hideVisitorAutocomplete();
        return;
    }

    const exactExists = index.some(item => item.norm === normalizedInput);
    if (exactExists) {
        hideVisitorAutocomplete();
        return;
    }

    const prefixMatches = index
        .filter(item => item.norm.startsWith(normalizedInput))
        .slice(0, 5)
        .map(item => ({ label: item.raw, value: item.raw }));

    if (prefixMatches.length > 0) {
        renderVisitorAutocomplete(prefixMatches);
        return;
    }

    const fuzzyMatch = findBestFuzzyNick(normalizedInput, index);
    if (!fuzzyMatch) {
        hideVisitorAutocomplete();
        return;
    }

    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const label = (t.fuzzyDidYouMean || 'Did you mean: {0}?').replace('{0}', fuzzyMatch.raw);
    renderVisitorAutocomplete([{ label, value: fuzzyMatch.raw }]);
};

window.setVisitorColorTheme = function(theme) {
    if (theme !== 'ocean' && theme !== 'forest') return;

    currentVisitorColorTheme = theme;
    document.body.setAttribute('data-visitor-theme', theme);

    const oceanBtn = document.getElementById('btn-vtheme-ocean');
    const forestBtn = document.getElementById('btn-vtheme-forest');
    if (oceanBtn) oceanBtn.classList.toggle('active', theme === 'ocean');
    if (forestBtn) forestBtn.classList.toggle('active', theme === 'forest');
    if (oceanBtn) oceanBtn.setAttribute('aria-pressed', theme === 'ocean' ? 'true' : 'false');
    if (forestBtn) forestBtn.setAttribute('aria-pressed', theme === 'forest' ? 'true' : 'false');

    try {
        localStorage.setItem('mk_visitor_color_theme', theme);
    } catch (e) {
        // Ei kriittinen, jatketaan ilman pysyvyyttä
    }
};

function initVisitorColorTheme() {
    let savedTheme = 'ocean';
    try {
        const fromStorage = localStorage.getItem('mk_visitor_color_theme');
        if (fromStorage === 'ocean' || fromStorage === 'forest') {
            savedTheme = fromStorage;
        }
    } catch (e) {
        // localStorage ei käytettävissä, käytetään oletusta
    }
    window.setVisitorColorTheme(savedTheme);
}

function readJsonFromStorage(key, fallbackValue) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallbackValue;
        const parsed = JSON.parse(raw);
        return parsed != null ? parsed : fallbackValue;
    } catch (e) {
        return fallbackValue;
    }
}

function writeJsonToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        // Non-critical
    }
}

function getSavedVisitorProfile() {
    return readJsonFromStorage(VISITOR_PROFILE_KEY, { nickname: '', from: '', message: '' });
}

function saveVisitorProfile(nickname, from, message) {
    writeJsonToStorage(VISITOR_PROFILE_KEY, {
        nickname: (nickname || '').trim(),
        from: (from || '').trim(),
        message: (message || '').trim()
    });
}

function getVisitorQueue() {
    return readJsonFromStorage(VISITOR_QUEUE_KEY, []);
}

function setVisitorQueue(queue) {
    writeJsonToStorage(VISITOR_QUEUE_KEY, Array.isArray(queue) ? queue : []);
}

function enqueueVisitorQueueItem(item) {
    const queue = getVisitorQueue();
    queue.push(item);
    setVisitorQueue(queue);
    return queue.length;
}

function formatVisitorDateOnly(dateStr) {
    if (!dateStr) return '';
    const d = new Date(String(dateStr) + 'T00:00:00');
    if (isNaN(d.getTime())) return String(dateStr);
    const locale = currentLang === 'fi' ? 'fi-FI' : currentLang === 'sv' ? 'sv-SE' : currentLang === 'et' ? 'et-EE' : 'en-GB';
    return d.toLocaleDateString(locale, { year: 'numeric', month: 'numeric', day: 'numeric' });
}

function formatVisitorTimestamp(ts) {
    if (!Number.isFinite(Number(ts))) return '';
    const date = new Date(Number(ts));
    if (!Number.isFinite(date.getTime())) return '';
    const locale = currentLang === 'fi' ? 'fi-FI' : currentLang === 'sv' ? 'sv-SE' : currentLang === 'et' ? 'et-EE' : 'en-GB';
    return date.toLocaleString(locale, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function isLikelyNetworkError(err) {
    if (!err) return false;
    const msg = (err.message || '').toLowerCase();
    return !navigator.onLine || msg.includes('network') || msg.includes('offline') || msg.includes('connection');
}

function hideDuplicatePanel() {
    const panel = document.getElementById('vv-duplicate-panel');
    if (panel) panel.style.display = 'none';
    currentDuplicateContext = null;
    currentDuplicateMeta = null;
}

function renderDuplicatePanel() {
    const panel = document.getElementById('vv-duplicate-panel');
    const info = document.getElementById('vv-duplicate-info');
    const btn = document.getElementById('btn-update-duplicate-message');
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    if (!panel || !info || !btn || !currentDuplicateContext) {
        if (panel) panel.style.display = 'none';
        return;
    }

    const timeText = (currentDuplicateMeta && currentDuplicateMeta.timestamp) ? formatVisitorTimestamp(currentDuplicateMeta.timestamp) : '';
    info.innerText = timeText
        ? (t.duplicateInfoTime || '').replace('{0}', timeText)
        : (t.duplicateInfoNoTime || '');
    btn.innerText = t.duplicateUpdateBtn || 'Update message';
    panel.style.display = 'block';
}

function visitorEscapeHtml(s) {
    return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

window.renderVisitorQuickActions = function() {
    const box = document.getElementById('vv-quick-actions');
    if (!box) return;
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const profile = getSavedVisitorProfile();
    const nickEl = document.getElementById('vv-nickname');
    const nickVal = nickEl ? nickEl.value.trim() : '';
    if (!profile.nickname) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
    }

    if (nickVal && normalizeNickname(nickVal) === normalizeNickname(profile.nickname)) {
        box.innerHTML = `<div class="vv-remembered">👤 ${(t.welcomeBack || 'Tervetuloa takaisin, {0}!').replace('{0}', visitorEscapeHtml(profile.nickname))} <button type="button" class="vv-notyou" onclick="clearVisitorPrefill()">${t.notYou || 'Etkö ole sinä?'}</button></div>`;
    } else {
        const label = (t.quickSignBtn || '').replace('{0}', visitorEscapeHtml(profile.nickname));
        box.innerHTML = `<button class="btn btn-blue btn-small" style="width:100%;" onclick="useRememberedVisitorProfile()">${label}</button>`;
    }
    box.style.display = 'block';
};

function initVisitorNicknameAssist() {
    const input = document.getElementById('vv-nickname');
    if (!input || input.dataset.fuzzyBound) return;

    input.addEventListener('input', () => {
        window.updateVisitorNicknameAssist();
        window.renderVisitorQuickActions();
    });

    input.addEventListener('focus', () => {
        if ((input.value || '').trim().length >= 2) {
            window.updateVisitorNicknameAssist();
        }
    });

    input.addEventListener('blur', () => {
        setTimeout(hideVisitorAutocomplete, 120);
    });

    input.dataset.fuzzyBound = '1';
}

window.useRememberedVisitorProfile = async function() {
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const profile = getSavedVisitorProfile();
    if (!profile.nickname) return;
    const nickEl = document.getElementById('vv-nickname');
    const fromEl = document.getElementById('vv-from');
    const msgEl = document.getElementById('vv-message');
    const statusEl = document.getElementById('vv-status');
    const errorEl = document.getElementById('vv-error');

    if (nickEl) nickEl.value = profile.nickname;
    if (fromEl) fromEl.value = profile.from || '';
    if (msgEl) msgEl.value = profile.message || '';
    if (msgEl && msgEl.classList) msgEl.classList.remove('input-error');
    if (errorEl) {
        errorEl.innerText = '';
        errorEl.style.display = 'none';
    }
    if (statusEl) {
        statusEl.innerText = t.rememberedPrefillStatus || 'Remembered profile loaded.';
        statusEl.style.display = 'block';
    }

    hideVisitorAutocomplete();
    if (typeof window.renderVisitorQuickActions === 'function') {
        window.renderVisitorQuickActions();
    }
    if (nickEl && typeof nickEl.focus === 'function') nickEl.focus();
};

// Automaattinen esitäyttö: palaavan kävijän tiedot suoraan kenttiin (1-tap-kirjaus)
window.autoFillVisitorProfile = function() {
    if (window.isVisitorExpired) return;
    const nickEl = document.getElementById('vv-nickname');
    if (!nickEl) return;
    const profile = getSavedVisitorProfile();
    if (profile.nickname) {
        const fromEl = document.getElementById('vv-from');
        const msgEl = document.getElementById('vv-message');
        if (!nickEl.value.trim()) nickEl.value = profile.nickname;
        if (fromEl && !fromEl.value.trim()) fromEl.value = profile.from || '';
        if (msgEl && !msgEl.value.trim()) msgEl.value = profile.message || '';
    } else if (!nickEl.value.trim() && typeof nickEl.focus === 'function') {
        nickEl.focus();
    }
    window.renderVisitorQuickActions();
};

window.clearVisitorPrefill = function() {
    ['vv-nickname', 'vv-from', 'vv-message'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    window.renderVisitorQuickActions();
    const nickEl = document.getElementById('vv-nickname');
    if (nickEl && typeof nickEl.focus === 'function') nickEl.focus();
};

// Reaaliaikainen kävijälaskuri tilastomodaaliin
function detachVisitorLiveCounter() {
    if (visitorLiveCountRef) {
        try { visitorLiveCountRef.off('value'); } catch (e) {}
        visitorLiveCountRef = null;
    }
}

function attachVisitorLiveCounter(targetHost, eventId) {
    detachVisitorLiveCounter();
    if (!targetHost || !eventId) return;
    try {
        const ref = firebase.database().ref('miitit/' + targetHost + '/logs/' + eventId);
        ref.on('value', function(snap) {
            const el = document.getElementById('vv-live-count');
            if (!el) { detachVisitorLiveCounter(); return; }
            const unique = new Set();
            snap.forEach(child => {
                const v = child.val();
                const ln = v && v.nickname ? normalizeNickname(v.nickname) : '';
                if (ln) unique.add(ln);
            });
            const tt = visitorTranslations[currentLang] || visitorTranslations.fi;
            el.innerText = (tt.liveAttendees || 'Miitissä nyt {0} kävijää').replace('{0}', unique.size);
            el.style.display = 'inline-block';
        });
        visitorLiveCountRef = ref;
    } catch (e) { /* offline tai ei oikeuksia — ei kriittinen */ }
}

// Kopioi valmis Geocaching.com Attended -lokiteksti leikepöydälle
window.copyVisitorLogText = function(btn) {
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const s = window.currentVisitorStatsCopy || {};
    const text = (t.logTextTemplate || 'Attended "{0}" ({1}).')
        .replace('{0}', s.eventName || '')
        .replace('{1}', s.eventDate || '');

    const setFeedback = (ok) => {
        if (!btn) return;
        if (btn.dataset.origText === undefined) btn.dataset.origText = btn.innerText;
        btn.innerText = ok ? (t.copyLogDone || 'Kopioitu!') : (t.copyLogFail || 'Kopiointi epäonnistui');
        setTimeout(() => { btn.innerText = btn.dataset.origText; }, 2500);
    };

    const fallbackCopy = () => {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            setFeedback(!!ok);
        } catch (e) {
            setFeedback(false);
        }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(() => setFeedback(true), () => fallbackCopy());
    } else {
        fallbackCopy();
    }
};

// Piirtää muistokortin <canvas>:iin ja tallentaa sen PNG-kuvana
window.saveVisitorSouvenir = function(btn) {
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const s = window.currentSouvenirData;
    if (!s) return;

    const setFeedback = (ok) => {
        if (!btn) return;
        if (btn.dataset.origText === undefined) btn.dataset.origText = btn.innerText;
        btn.innerText = ok ? (t.saveCardDone || 'Tallennettu!') : (t.saveCardFail || 'Tallennus epäonnistui');
        setTimeout(() => { btn.innerText = btn.dataset.origText; }, 2500);
    };

    try {
        const bodyCS = getComputedStyle(document.body);
        const cv = (name, fb) => {
            const v = (bodyCS.getPropertyValue(name) || '').trim();
            return v || fb;
        };
        const C = {
            bgStart: cv('--vv-card-bg', '#ffffff'),
            bgEnd: cv('--vv-post-bg-start', '#eef6ff'),
            accent: cv('--vv-theme-btn-active-bg', '#2e64aa'),
            accent2: cv('--vv-post-border', '#76a7e8'),
            event: cv('--vv-event-name-color', '#16365e'),
            heading: cv('--vv-heading-color', '#1f3d66'),
            text: cv('--vv-text-color', '#22344d'),
            muted: cv('--vv-muted-color', '#64789a'),
            rule: cv('--vv-card-border', '#d7e3f2')
        };

        const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
        const EMOJI = '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
        const W = 640;

        const measure = document.createElement('canvas').getContext('2d');
        const wrapLines = (text, font, maxWidth) => {
            measure.font = font;
            const words = String(text || '').split(/\s+/).filter(Boolean);
            const lines = [];
            let line = '';
            words.forEach(w => {
                const test = line ? line + ' ' + w : w;
                if (line && measure.measureText(test).width > maxWidth) {
                    lines.push(line);
                    line = w;
                } else {
                    line = test;
                }
            });
            if (line) lines.push(line);
            return lines;
        };

        const nameFont = '700 34px ' + SANS;
        const nameLines = wrapLines(s.eventName, nameFont, W - 90);

        const rows = [];
        rows.push({ text: (t.souvenirTitle || 'Digitaalinen muistokortti').toUpperCase(), font: '600 16px ' + SANS, color: C.muted, gap: 52 });
        nameLines.forEach(l => rows.push({ text: l, font: nameFont, color: C.event, gap: 44 }));
        if (s.meta) rows.push({ text: s.meta, font: '400 20px ' + SANS, color: C.muted, gap: 30 });
        rows.push({ divider: true, gap: 40 });
        rows.push({ text: s.nick, font: '800 42px ' + SANS, color: C.heading, gap: 58 });
        if (s.line) rows.push({ text: s.line, font: '400 22px ' + SANS, color: C.text, gap: 34 });
        if (s.badges) rows.push({ text: s.badges, font: '42px ' + EMOJI, color: C.text, gap: 58 });
        if (s.sub) rows.push({ text: s.sub, font: '400 19px ' + SANS, color: C.muted, gap: 32 });
        rows.push({ text: (t.souvenirBrand || 'Mikkokalevin Miittikirja').toUpperCase(), font: '600 15px ' + SANS, color: C.muted, gap: 70 });

        const H = rows.reduce((sum, r) => sum + r.gap, 0) + 20;
        const scale = 2;
        const canvas = document.createElement('canvas');
        canvas.width = W * scale;
        canvas.height = H * scale;
        const ctx = canvas.getContext('2d');
        ctx.scale(scale, scale);
        ctx.textAlign = 'center';

        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, C.bgStart);
        bg.addColorStop(1, C.bgEnd);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const band = ctx.createLinearGradient(0, 0, W, 0);
        band.addColorStop(0, C.accent);
        band.addColorStop(1, C.accent2);
        ctx.fillStyle = band;
        ctx.fillRect(0, 0, W, 8);

        let y = 0;
        rows.forEach(r => {
            y += r.gap;
            if (r.divider) {
                ctx.strokeStyle = C.rule;
                ctx.lineWidth = 2;
                ctx.setLineDash([10, 8]);
                ctx.beginPath();
                ctx.moveTo(70, y - 14);
                ctx.lineTo(W - 70, y - 14);
                ctx.stroke();
                ctx.setLineDash([]);
                return;
            }
            ctx.font = r.font;
            ctx.fillStyle = r.color;
            ctx.fillText(r.text, W / 2, y);
        });

        ctx.strokeStyle = C.rule;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(0.75, 0.75, W - 1.5, H - 1.5);

        const fileName = ('miittikirja-' + (s.eventName || 'muistokortti') + '-' + (s.nick || '') + '.png')
            .replace(/[^a-zA-Z0-9äöåÄÖÅ_-]+/g, '-')
            .replace(/-{2,}/g, '-')
            .toLowerCase();

        const restoreBtn = () => {
            if (btn && btn.dataset.origText !== undefined) btn.innerText = btn.dataset.origText;
        };

        // Viimeinen varakeino: kuva ruudulle -> pitkä painallus tallentaa (toimii myös webviewissä)
        const showImagePreview = (url) => {
            const overlay = document.createElement('div');
            overlay.style.cssText = 'position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.78); z-index:10000; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:16px; box-sizing:border-box;';
            const img = document.createElement('img');
            img.src = url;
            img.alt = t.souvenirTitle || 'Muistokortti';
            img.style.cssText = 'max-width:100%; max-height:70vh; border-radius:12px; box-shadow:0 6px 24px rgba(0,0,0,0.45);';
            const hint = document.createElement('div');
            hint.innerText = t.saveCardHint || 'Pidä painallus kuvan päällä ja valitse Tallenna kuva';
            hint.style.cssText = 'color:#ffffff; margin-top:14px; font-size:0.95em; text-align:center;';
            const closeBtn = document.createElement('button');
            closeBtn.className = 'btn btn-gray btn-small';
            closeBtn.innerText = t.closeBtn || 'Sulje';
            closeBtn.style.marginTop = '14px';
            const closeOverlay = () => { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); };
            closeBtn.onclick = closeOverlay;
            overlay.addEventListener('click', (e) => { if (e.target === overlay) closeOverlay(); });
            overlay.appendChild(img);
            overlay.appendChild(hint);
            overlay.appendChild(closeBtn);
            document.body.appendChild(overlay);
            restoreBtn();
        };

        const handleBlob = (blob) => {
            if (!blob) { setFeedback(false); return; }
            const url = URL.createObjectURL(blob);
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
                || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
            let file = null;
            try {
                if (typeof File === 'function') file = new File([blob], fileName, { type: 'image/png' });
            } catch (e) { file = null; }
            // iOS: jakolevystä löytyy suoraan "Tallenna kuva" -> kuvakirjasto
            if (isIOS && file && navigator.canShare && navigator.canShare({ files: [file] })) {
                navigator.share({ files: [file], title: fileName })
                    .then(() => {
                        setFeedback(true);
                        setTimeout(() => URL.revokeObjectURL(url), 15000);
                    })
                    .catch((err) => {
                        if (err && err.name === 'AbortError') {
                            restoreBtn(); // käyttäjä perui — ei virhettä
                        } else {
                            showImagePreview(url);
                        }
                    });
                return;
            }
            const a = document.createElement('a');
            a.href = url;
            if ('download' in a) {
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 15000);
                setFeedback(true);
            } else {
                showImagePreview(url);
            }
        };

        if (canvas.toBlob) {
            canvas.toBlob(handleBlob, 'image/png');
        } else {
            showImagePreview(canvas.toDataURL('image/png'));
        }
    } catch (e) {
        console.warn('Souvenir save failed:', e);
        setFeedback(false);
    }
};

window.flushVisitorQueue = async function(showStatus = false) {
    const queue = getVisitorQueue();
    if (!queue.length) return 0;

    const remaining = [];
    let sent = 0;

    for (const item of queue) {
        try {
            if (item.type === 'updateMessage') {
                await firebase.database().ref(`miitit/${item.targetHost}/logs/${item.eventId}/${item.logKey}`).update({
                    message: item.message || '',
                    messageUpdatedAt: firebase.database.ServerValue.TIMESTAMP
                });
                sent += 1;
                continue;
            }

            const logsRef = firebase.database().ref(`miitit/${item.targetHost}/logs/${item.eventId}`);
            const snap = await logsRef.once('value');
            let exists = false;
            const queueNickNorm = normalizeNickname(item.nickname);
            snap.forEach(child => {
                const val = child.val() || {};
                if (normalizeNickname(val.nickname) === queueNickNorm) {
                    exists = true;
                }
            });

            if (!exists) {
                await logsRef.push({
                    nickname: item.nickname || '',
                    from: item.from || '',
                    message: item.message || '',
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });
                writeVisitorNickIndex(item.targetHost, item.eventId, item.nickname);
                sent += 1;
            }
        } catch (err) {
            remaining.push(item);
        }
    }

    setVisitorQueue(remaining);

    if (showStatus && sent > 0) {
        const t = visitorTranslations[currentLang] || visitorTranslations.fi;
        const statusEl = document.getElementById('vv-status');
        if (statusEl) {
            statusEl.innerText = (t.queueFlushed || 'Queue sent: {0}').replace('{0}', sent);
            statusEl.style.display = 'block';
        }
    }

    return sent;
};

window.renderVisitorPreSignMessage = function() {
    const box = document.getElementById('vv-pre-special-message');
    if (!box) return;

    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const msg = (typeof window.currentVisitorPreSignMessage === 'string')
        ? window.currentVisitorPreSignMessage.trim()
        : '';

    if (!msg) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
    }

    box.style.display = 'block';
    box.innerHTML = `
        <div class="visitor-pre-sign-message-title">${t.preSignMessageTitle || '📝 Järjestäjän viesti ennen kirjausta'}</div>
        <div></div>
    `;
    const body = box.querySelector('div:last-child');
    if (body) body.textContent = msg;
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisitorColorTheme);
} else {
    initVisitorColorTheme();
}

// Kutsutaan index.html:stä kun lippua painetaan
window.setVisitorLanguage = function(lang) {
    if (!visitorTranslations[lang]) return;
    currentLang = lang;
    try { localStorage.setItem(VISITOR_LANG_KEY, lang); } catch (e) { /* ei kriittinen */ }
    
    const t = visitorTranslations[lang];
    
    const setTxt = (id, txt) => { const el = document.getElementById(id); if(el) el.innerText = txt; };
    const setAttr = (id, attr, txt) => { const el = document.getElementById(id); if(el) el.setAttribute(attr, txt); };

    setTxt('vv-ui-title', t.title);
    setTxt('vv-ui-subtitle', t.subtitle);
    setTxt('vv-ui-reminder', t.reminder);
    setTxt('btn-visitor-sign', t.btnSign);

    setAttr('vv-nickname', 'placeholder', t.nickPlaceholder);
    setAttr('vv-from', 'placeholder', t.fromPlaceholder);
    setAttr('vv-message', 'placeholder', t.msgPlaceholder);
    setTxt('vv-msg-hint', t.msgWallHint);

    ['btn-lang-fi', 'btn-lang-en', 'btn-lang-sv', 'btn-lang-et'].forEach(id => {
        const el = document.getElementById(id);
        if(el) {
            const isActive = (id === `btn-lang-${lang}`);
            el.style.opacity = isActive ? "1" : "0.5";
            el.classList.toggle('active', isActive);
            el.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        }
    });

    if (typeof window.updateVisitorExpiryNotice === 'function') {
        window.updateVisitorExpiryNotice();
    }
    if (typeof window.renderVisitorPreSignMessage === 'function') {
        window.renderVisitorPreSignMessage();
    }
    if (typeof window.renderVisitorQuickActions === 'function') {
        window.renderVisitorQuickActions();
    }
    renderDuplicatePanel();

    if (window.isVisitorExpired) {
        const expiredEl = document.getElementById('vv-expired');
        if (expiredEl) expiredEl.innerText = `${t.expiredTitle}\n${t.expiredBody}`;
    }

    updateVisitorNetBanner();
};

// Yhteystilan banneri: offline = jono-info, heikko verkko = varoitus
function updateVisitorNetBanner() {
    const el = document.getElementById('vv-net-banner');
    if (!el) return;
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || {};
    if (navigator.onLine === false) {
        el.innerText = t.offlineBanner || 'Ei verkkoyhteyttä';
        el.className = 'vv-net-banner vv-net-offline';
        el.style.display = 'block';
    } else if (conn.saveData === true || /2g/.test(conn.effectiveType || '')) {
        el.innerText = t.weakBanner || 'Heikko verkkoyhteys';
        el.className = 'vv-net-banner vv-net-weak';
        el.style.display = 'block';
    } else {
        el.style.display = 'none';
    }
}
window.addEventListener('online', updateVisitorNetBanner);
window.addEventListener('offline', updateVisitorNetBanner);
try {
    const _netConn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (_netConn && typeof _netConn.addEventListener === 'function') _netConn.addEventListener('change', updateVisitorNetBanner);
} catch (e) { /* ei tuettu */ }
document.addEventListener('DOMContentLoaded', updateVisitorNetBanner);

// Pääfunktio: Kirjauksen käsittely
window.handleVisitorSign = async function() {
    const t = visitorTranslations[currentLang];
    const errorEl = document.getElementById('vv-error');
    const statusEl = document.getElementById('vv-status');
    const signBtn = document.getElementById('btn-visitor-sign');
    const setError = (msg) => {
        if (errorEl) {
            errorEl.innerText = msg || '';
            errorEl.style.display = msg ? 'block' : 'none';
        }
    };
    const setStatus = (msg) => {
        if (statusEl) {
            statusEl.innerText = msg || '';
            statusEl.style.display = msg ? 'block' : 'none';
        }
    };
    if (window.isVisitorExpired) {
        setError(t.expiredAlert);
        return;
    }
    const setLoading = (isLoading) => {
        if (signBtn) {
            signBtn.disabled = isLoading;
            signBtn.classList.toggle('is-loading', isLoading);
        }
        const loadOverlay = document.getElementById('loading-overlay');
        if (loadOverlay) loadOverlay.style.display = isLoading ? 'flex' : 'none';
    };
    const clearFieldErrors = () => {
        ['vv-nickname', 'vv-from', 'vv-message'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.remove('input-error');
        });
    };
    const markFieldError = (id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add('input-error');
    };
    const focusField = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.focus();
            if (typeof el.select === 'function') el.select();
        }
    };

    clearFieldErrors();
    setError('');
    setStatus('');
    hideDuplicatePanel();
    hideVisitorAutocomplete();

    const nickInput = document.getElementById('vv-nickname');
    const fromInput = document.getElementById('vv-from');
    const msgInput = document.getElementById('vv-message');

    const nick = nickInput ? nickInput.value.trim() : "";
    const fromValue = fromInput ? fromInput.value.trim() : "";
    const messageValue = msgInput ? msgInput.value.trim() : "";
    if(!nick) {
        markFieldError('vv-nickname');
        setError(t.alertNick);
        focusField('vv-nickname');
        return;
    }

    saveVisitorProfile(nick, fromValue, messageValue);
    if (typeof window.renderVisitorQuickActions === 'function') {
        window.renderVisitorQuickActions();
    }

    const targetHost = window.currentVisitorTargetUid
        || (typeof MK_Config !== 'undefined' && MK_Config.HOST_UID)
        || "nKymM7y5u5PVftNfR5R9aoJlJ8J3"; 
    const eventId = window.currentEventId;

    if (!eventId) { setError("Virhe: Tapahtuman tunnistetta ei löytynyt."); return; }

    // Estä tuplapainallukset
    if (signBtn && signBtn.disabled) return;
    setLoading(true);
    setStatus(t.savingMsg || 'Tallennetaan...');

    if (navigator.onLine) {
        await window.flushVisitorQueue(false);
    }

    try {
        // Vaihe 1 (nopea): vain pienet luet — tämä miitti + tämän miitin logit + kävijäindeksi.
        // Ei enää koko tietokannan latausta ennen kirjausvahvistusta.
        const nickNorm = normalizeNickname(nick);
        const snapPair = await Promise.all([
            firebase.database().ref('miitit/' + targetHost + '/events/' + eventId).once('value'),
            firebase.database().ref('miitit/' + targetHost + '/logs/' + eventId).once('value'),
            firebase.database().ref('miitit/' + targetHost + '/nicks/' + mkNickKey(nickNorm)).once('value').catch(() => null)
        ]);
        const ev = snapPair[0].val() || {};
        const evLogsSnap = snapPair[1];
        const nickData = snapPair[2] ? (snapPair[2].val() || null) : null;

        let alreadyLogged = false;
        let duplicateLog = null;
        let duplicateLogKey = null;
        evLogsSnap.forEach(child => {
            const val = child.val();
            if (val.nickname && normalizeNickname(val.nickname) === nickNorm) {
                alreadyLogged = true;
                duplicateLog = val;
                duplicateLogKey = child.key;
            }
        });

        if (alreadyLogged) {
            setLoading(false);
            // Peli käynnissä: paluuskannaus avaa pelkän pelinäkymän suoraan —
            // vieras liitetään peliin automaattisesti tunnetulla nimimerkillä
            if (vvGame.mode) {
                vvGameAutoJoin(nick);
                vvGameFullscreen(true);
                return;
            }
            // Peliä ei ole: avataan vieraan tilastot suoraan — uudelleentulija
            // pääsee aina katsomaan tilastojaan ilman uutta kirjausta
            vvOpenStatsForNick(nick);
            setError(t.alertDup.replace('{0}', nick));
            setStatus('');
            markFieldError('vv-nickname');
            currentDuplicateContext = { targetHost, eventId, logKey: duplicateLogKey, nick };
            currentDuplicateMeta = duplicateLog;
            renderDuplicatePanel();
            focusField('vv-message');
            return;
        }

        const attendeeBefore = evLogsSnap.numChildren() || 0;
        const visitsBefore = (nickData && typeof nickData.n === 'number') ? nickData.n : 0;

        const pushRef = await firebase.database().ref('miitit/' + targetHost + '/logs/' + eventId).push({
            nickname: nick,
            from: fromValue,
            message: messageValue,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });
        const newLogKey = pushRef && pushRef.key;
        writeVisitorNickIndex(targetHost, eventId, nick);

        // INSTANT-vaihe: vahvistus + muistokortti heti — tilastot täydentyvät taustalla
        const instantStats = buildInstantVisitorStats(ev, nick, fromValue, messageValue, nickData, visitsBefore, attendeeBefore);
        setLoading(false);
        setError('');
        setStatus(t.savedMsg || 'Tallennettu');
        showVisitorModalWithLang(nick, null, instantStats);

        // Vaihe 2 (tausta): täydet tilastot — kevyt reitti kävijäindeksillä:
        // vain vieraan omien miittien logit + nicks-laskurit rankkaukseen.
        // Lite-tilassa ohitetaan kokonaan.
        if (!window.MK_LITE) {
            (async () => {
                try {
                    const eventsPromise = firebase.database().ref('miitit/' + targetHost + '/events').once('value');
                    let logsSnap = null;
                    let indexCounts = null;

                    const attendedIds = (nickData && nickData.ev) ? Object.keys(nickData.ev) : null;
                    if (attendedIds) {
                        // Kevyt reitti: haetaan vain vieraan omien miittien logit + koko nicks-indeksi
                        if (attendedIds.indexOf(eventId) === -1) attendedIds.push(eventId);
                        const reqs = attendedIds.map(id =>
                            firebase.database().ref('miitit/' + targetHost + '/logs/' + id).once('value'));
                        reqs.push(firebase.database().ref('miitit/' + targetHost + '/nicks').once('value').catch(() => null));
                        const snaps = await Promise.all(reqs);
                        const nicksSnap = snaps.pop();
                        const logsObj = {};
                        snaps.forEach(s => { if (s.exists()) logsObj[s.key] = s.val(); });
                        logsSnap = mkObjSnap(logsObj);
                        if (nicksSnap && nicksSnap.exists()) {
                            indexCounts = {};
                            nicksSnap.forEach(c => {
                                const v = c.val() || {};
                                if (typeof v.n === 'number') indexCounts[mkNickDecode(c.key)] = v.n;
                            });
                        }
                    } else {
                        // Fallback: kävijäindeksiä ei ole -> vanha täyshaku
                        logsSnap = await firebase.database().ref('miitit/' + targetHost + '/logs').once('value');
                    }
                    const eventsSnap = await eventsPromise;

                    // "Ennen"-laskenta: vähennetään juuri kirjattu käynti indeksimäärästä
                    const prevIndexCounts = indexCounts ? Object.assign({}, indexCounts) : null;
                    if (prevIndexCounts && newLogKey && prevIndexCounts[nickNorm] != null) {
                        prevIndexCounts[nickNorm] = Math.max(0, prevIndexCounts[nickNorm] - 1);
                    }

                    const prevSnap = newLogKey ? mkFilterLogSnap(logsSnap, eventId, newLogKey) : logsSnap;
                    const prevResult = await computeVisitorStats(targetHost, eventId, nick, null, { eventsSnap, logsSnap: prevSnap, indexCounts: prevIndexCounts });
                    const prevBadgeKeys = new Set((prevResult.stats.badges || []).map(b => b.key));
                    const prevTitle = prevResult.stats.title || '';
                    const after = await computeVisitorStats(targetHost, eventId, nick, null, { eventsSnap, logsSnap, indexCounts });
                    after.stats.newBadges = (after.stats.badges || []).filter(b => !prevBadgeKeys.has(b.key));
                    after.stats.rankUp = !!(prevTitle && after.stats.title && prevTitle !== after.stats.title);
                    after.stats.justSigned = { nick, from: fromValue, message: messageValue };
                    showVisitorModalWithLang(nick, after.userHistory, after.stats);
                } catch (e) { /* taustatilastot epäonnistuivat — instant-näkymä jää voimaan */ }
            })();
        }
        return;

    } catch (saveErr) {
        console.error("Virhe:", saveErr);
        if (isLikelyNetworkError(saveErr)) {
            const queuedCount = enqueueVisitorQueueItem({
                type: 'create',
                targetHost,
                eventId,
                nickname: nick,
                from: fromValue,
                message: messageValue,
                queuedAt: Date.now()
            });
            setLoading(false);
            setError('');
            setStatus((t.queueSaved || 'Queued ({0})').replace('{0}', queuedCount));
            return;
        }
        setLoading(false);
        setStatus('');
        setError("System Error: " + saveErr.message);
        return;
    }
};

// Vuorokauden aikavyöhyke kirjausajalle (badgeja varten)
function getLogTimeBucket(h) {
    if (h >= 5 && h < 8) return 'earlyBird';
    if (h >= 8 && h < 11) return 'morning';
    if (h >= 11 && h < 14) return 'lunch';
    if (h >= 14 && h < 17) return 'afternoon';
    if (h >= 17 && h < 20) return 'evening';
    if (h >= 20 && h < 22) return 'lateEvening';
    if (h >= 22) return 'nightOwl';
    return 'midnight'; // 0-5
}

// Miitin alkamistunti time-kentästä (esim. "20:15-20:45" -> 20), null jos ei aikaa
function getEventStartHour(timeStr) {
    if (!timeStr) return null;
    const m = String(timeStr).match(/\b(\d{1,2}):\d{2}\b/);
    if (!m) return null;
    const h = parseInt(m[1], 10);
    return (h >= 0 && h <= 23) ? h : null;
}

// Tilastojen laskenta eristettynä — virtualLog mahdollistaa testikirjauksen ilman tallennusta
async function computeVisitorStats(targetHost, eventId, nick, virtualLog, preloaded) {
    let userHistory = null;
    const preloadedSpecialMessage = (typeof window.currentVisitorSpecialMessage === 'string')
        ? window.currentVisitorSpecialMessage.trim()
        : "";
    let stats = {
        isFirstTime: false,
        totalVisits: 0,
        title: "",
        greeting: "",
        streakText: "",
        isMilestone: false,
        nextEvent: null,
        streakCount: 0,
        streakStartLabel: "",
        longestStreak: 0,
        daysSinceLastVisit: null,
        nextRank: null,
        badges: [],
        hometown: "",
        rankPosition: 0,
        rankTotal: 0,
        rankPercentile: 0,
        topBuddies: [],
        messageWordLocalTotal: 0,
        messageWordNetTotal: 0,
        messageWordTotal: 0,
        messageWordAvg: 0,
        messageWordMax: 0,
        specialMessage: preloadedSpecialMessage
    };

    try {
        const eventsSnap = (preloaded && preloaded.eventsSnap)
            ? preloaded.eventsSnap
            : await firebase.database().ref('miitit/' + targetHost + '/events').once('value');
        const logsSnap = (preloaded && preloaded.logsSnap)
            ? preloaded.logsSnap
            : await firebase.database().ref('miitit/' + targetHost + '/logs').once('value');
        
        const eventsMap = {};
        const allHostEvents = [];
        eventsSnap.forEach(child => { 
            const e = child.val(); e.key = child.key;
            eventsMap[child.key] = e; allHostEvents.push(e);
        });
        
        allHostEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

        // Putkilaskentaa varten: perutut tapahtumat ohitetaan (niihin ei voi osallistua)
        const streakEvents = allHostEvents.filter(e => !(e.name || '').includes("/ PERUTTU /"));
        const streakIndexByKey = {};
        streakEvents.forEach((e, i) => { streakIndexByKey[e.key] = i; });

        const isMiittiEvent = (evt) => {
            const type = (evt.type || '').toLowerCase();
            if (type) return type === 'miitti';
            const name = (evt.name || '').toLowerCase();
            if (name.includes('cito')) return false;
            if (name.includes('yhteisö') || name.includes('juhla') || name.includes('cce') || name.includes('celebration')) return false;
            return true;
        };
        const miittiEvents = allHostEvents
            .filter(e => !e.name.includes("/ PERUTTU /"))
            .filter(e => isMiittiEvent(e));
        let seq = 0;
        miittiEvents.forEach(e => { seq += 1; e.seqNumber = seq; });
        
        // Seuraava miitti (Paikallinen aika)
        const tzOffset = (new Date()).getTimezoneOffset() * 60000; 
        const localISOTime = (new Date(Date.now() - tzOffset)).toISOString().slice(0, -1);
        const todayStr = localISOTime.split('T')[0];

        const upcomingEvents = allHostEvents.filter(e => e.date > todayStr && !e.name.includes("/ PERUTTU /"));
        if (upcomingEvents.length > 0) {
            stats.nextEvent = upcomingEvents[0];
        }

        userHistory = [];
        const nickNorm = normalizeNickname(nick);

        const eventAttendees = {};
        const eventFirstSigner = {}; // eventKey -> { nick, ts } (aikaisin kirjautuja)
        // Rankkausluvut: nicks-indeksistä jos saatavilla — indeksissä olevia ei lasketa logeista uudelleen
        const indexCounts = (preloaded && preloaded.indexCounts) || null;
        const visitCountByNick = indexCounts ? Object.assign({}, indexCounts) : {};
        const fromCounts = {};
        let messageCount = 0;
        const userLogTimeBuckets = new Set();
        const userLogByKey = {}; // eventKey -> { ts, from, words, hasMsg, hasNet } (ansaintapäiviä varten)

        logsSnap.forEach(evtLogs => {
            const eventKey = evtLogs.key;
            const evtData = eventsMap[eventKey];
            if (evtData) {
                let attended = false;

                const attendees = new Set();
                evtLogs.forEach(log => {
                    const val = log.val();
                    if (!val || !val.nickname) return;
                    const ln = normalizeNickname(val.nickname);
                    if (!ln) return;
                    attendees.add(ln);

                    if (val.timestamp) {
                        const prev = eventFirstSigner[eventKey];
                        if (!prev || val.timestamp < prev.ts) {
                            eventFirstSigner[eventKey] = { nick: ln, ts: val.timestamp };
                        }
                    }

                    if (ln === nickNorm) {
                        attended = true;
                        // Aikabadget miitin alkamisajan mukaan (fallback: kirjaushetki)
                        const evtHour = getEventStartHour(evtData.time);
                        if (evtHour !== null) {
                            userLogTimeBuckets.add(getLogTimeBucket(evtHour));
                        } else if (val.timestamp) {
                            userLogTimeBuckets.add(getLogTimeBucket(new Date(val.timestamp).getHours()));
                        }
                        const fromVal = (val.from || '').trim();
                        if (fromVal) {
                            fromCounts[fromVal] = (fromCounts[fromVal] || 0) + 1;
                        }
                        const msg = (val.message || '').trim();
                        let logWords = 0;
                        let logNet = false;
                        if (msg) {
                            messageCount++;
                            const split = splitVisitorMessageSources(msg);
                            const localWords = split.local ? split.local.split(/\s+/).filter(Boolean).length : 0;
                            const netWords = split.net ? split.net.split(/\s+/).filter(Boolean).length : 0;
                            const words = localWords + netWords;
                            logWords = words;
                            logNet = netWords > 0;

                            stats.messageWordLocalTotal += localWords;
                            stats.messageWordNetTotal += netWords;
                            stats.messageWordTotal += words;
                            if (words > stats.messageWordMax) stats.messageWordMax = words;
                        }
                        userLogByKey[eventKey] = { ts: val.timestamp || 0, from: fromVal, words: logWords, hasMsg: !!msg, hasNet: logNet };
                    }
                });

                if (attendees.size > 0) {
                    eventAttendees[eventKey] = attendees;
                    attendees.forEach(n => {
                        if (!indexCounts || indexCounts[n] == null) {
                            visitCountByNick[n] = (visitCountByNick[n] || 0) + 1;
                        }
                    });
                }
                if (attended) userHistory.push(evtData);
            }
        });

        // Testitila: simuloidaan juuri tallennettu logi ilman Firebase-kirjoitusta
        if (virtualLog && !userHistory.some(h => h.key === eventId)) {
            const evtData = eventsMap[eventId];
            if (evtData) {
                const ln = normalizeNickname(virtualLog.nickname);
                if (ln) {
                    if (!eventAttendees[eventId]) eventAttendees[eventId] = new Set();
                    eventAttendees[eventId].add(ln);
                    visitCountByNick[ln] = (visitCountByNick[ln] || 0) + 1;
                    if (ln === nickNorm) {
                        userHistory.push(evtData);
                        const vEvtHour = getEventStartHour(evtData.time);
                        if (vEvtHour !== null) {
                            userLogTimeBuckets.add(getLogTimeBucket(vEvtHour));
                        } else if (virtualLog.timestamp) {
                            userLogTimeBuckets.add(getLogTimeBucket(new Date(virtualLog.timestamp).getHours()));
                        }
                        if (virtualLog.timestamp) {
                            const prevSigner = eventFirstSigner[eventId];
                            if (!prevSigner || virtualLog.timestamp < prevSigner.ts) {
                                eventFirstSigner[eventId] = { nick: ln, ts: virtualLog.timestamp };
                            }
                        }
                        const fromVal = (virtualLog.from || '').trim();
                        if (fromVal) fromCounts[fromVal] = (fromCounts[fromVal] || 0) + 1;
                        const msg = (virtualLog.message || '').trim();
                        let vWords = 0;
                        let vNet = false;
                        if (msg) {
                            messageCount++;
                            const split = splitVisitorMessageSources(msg);
                            const localWords = split.local ? split.local.split(/\s+/).filter(Boolean).length : 0;
                            const netWords = split.net ? split.net.split(/\s+/).filter(Boolean).length : 0;
                            const words = localWords + netWords;
                            vWords = words;
                            vNet = netWords > 0;
                            stats.messageWordLocalTotal += localWords;
                            stats.messageWordNetTotal += netWords;
                            stats.messageWordTotal += words;
                            if (words > stats.messageWordMax) stats.messageWordMax = words;
                        }
                        userLogByKey[eventId] = { ts: virtualLog.timestamp || 0, from: fromVal, words: vWords, hasMsg: !!msg, hasNet: vNet };
                    }
                }
            }
        }

        if (isOrganizerNickname(nickNorm)) {
            const currentEvent = eventsMap[eventId];
            const currentEventDate = (currentEvent && currentEvent.date) || '';
            streakEvents.forEach(evt => {
                if (currentEventDate && evt.date > currentEventDate) return;
                if (!userHistory.some(h => h.key === evt.key)) {
                    userHistory.push(evt);

                    const set = eventAttendees[evt.key];
                    if (set && !set.has(nickNorm)) {
                        set.add(nickNorm);
                        visitCountByNick[nickNorm] = (visitCountByNick[nickNorm] || 0) + 1;
                    }
                }
            });
        }

        // Sort userHistory by date (oldest first) for correct streak calculation
        userHistory.sort((a, b) => new Date(a.date) - new Date(b.date));

        stats.totalVisits = userHistory.length;
        stats.isFirstTime = userHistory.length === 1;
        stats.eventAttendeeCount = (eventAttendees[eventId] || new Set()).size;
        stats.isFirstSignerOfEvent = !!(eventFirstSigner[eventId] && eventFirstSigner[eventId].nick === nickNorm);
        const visitYears = new Set(userHistory.map(e => (e.date || '').slice(0, 4)).filter(Boolean)).size;
        const visitMonths = new Set(userHistory.map(e => (e.date || '').slice(5, 7)).filter(Boolean)).size;
        const visitedTypes = new Set(userHistory.map(e => (e.type || 'miitti')));

        // Päivää edellisestä käynnistä (edellinen tapahtuma ennen nykyistä)
        const currentHistIdx = userHistory.findIndex(e => e.key === eventId);
        if (currentHistIdx > 0) {
            const prevVisit = userHistory[currentHistIdx - 1];
            stats.daysSinceLastVisit = Math.max(0, Math.floor((new Date() - new Date(prevVisit.date)) / (1000 * 60 * 60 * 24)));
        }
        stats.isMilestone = stats.totalVisits >= 10 && stats.totalVisits % 10 === 0;
        stats.messageWordAvg = messageCount > 0
            ? Math.round((stats.messageWordTotal / messageCount) * 10) / 10
            : 0;

        // Kävijän yleisin "Mistä tulet" -arvo omista kirjauksista
        const fromEntries = Object.entries(fromCounts);
        if (fromEntries.length > 0) {
            fromEntries.sort((a, b) => b[1] - a[1]);
            stats.hometown = fromEntries[0][0];
        }

        // Osallistutujen tapahtumien indeksit streakEvents-listassa (perutut ohitettu)
        const attendedIdx = userHistory
            .map(e => streakIndexByKey[e.key])
            .filter(i => i !== undefined);

        // Calculate longest streak ever (using all events, not just miittis)
        if (isOrganizerNickname(nickNorm)) {
            // Organizer is in all their own events, so longest streak = total visits
            stats.longestStreak = attendedIdx.length;
        } else if (attendedIdx.length > 0) {
            // For regular visitors, calculate longest consecutive streak across all events
            let longest = 1;
            let current = 1;
            for (let i = 1; i < attendedIdx.length; i++) {
                if (attendedIdx[i] === attendedIdx[i - 1] + 1) {
                    current++;
                    if (current > longest) longest = current;
                } else {
                    current = 1;
                }
            }
            stats.longestStreak = longest;
        }

        // Järjestäjä ei ole kävijärankingissa — hän on miittien pitäjä
        const counts = Object.entries(visitCountByNick)
            .filter(([k]) => !!k)
            .filter(([k]) => !isOrganizerNickname(k))
            .sort((a, b) => b[1] - a[1]);
        stats.rankTotal = counts.length;
        if (stats.rankTotal > 0) {
            const position = counts.findIndex(([k]) => k === nickNorm);
            stats.rankPosition = position >= 0 ? position + 1 : stats.rankTotal;
            stats.rankPercentile = Math.round((1 - ((stats.rankPosition - 1) / stats.rankTotal)) * 100);
        }

        const buddyCounts = {};
        userHistory.forEach(evt => {
            const set = eventAttendees[evt.key];
            if (!set) return;
            set.forEach(other => {
                if (!other || other === nickNorm) return;
                if (isOrganizerNickname(other)) return;
                buddyCounts[other] = (buddyCounts[other] || 0) + 1;
            });
        });

        // Calculate total event count per buddy
        const buddyTotals = {};
        Object.keys(eventAttendees).forEach(evtKey => {
            const set = eventAttendees[evtKey];
            if (!set) return;
            set.forEach(other => {
                if (!other) return;
                if (isOrganizerNickname(other)) return;
                buddyTotals[other] = (buddyTotals[other] || 0) + 1;
            });
        });

        stats.topBuddies = Object.entries(buddyCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, count]) => ({ name, count, total: buddyTotals[name] || 0 }));

        // --- Erityisbadgejen laskenta ---
        // Tuplakävijä: 2+ tapahtumaa samana päivänä
        const dayCounts = {};
        userHistory.forEach(e => {
            const d = (e.date || '').slice(0, 10);
            if (d) dayCounts[d] = (dayCounts[d] || 0) + 1;
        });
        const hasDoubleDay = Object.values(dayCounts).some(c => c >= 2);

        // Massamiittari: osallistunut 20+ vieraan tapahtumaan
        const hasBigMeet = userHistory.some(e => (eventAttendees[e.key] || new Set()).size >= 20);

        // Neljän vuodenajan vieras: käynti joka vuodenaikana (0=talvi,1=kevät,2=kesä,3=syksy)
        const seasonSet = new Set(userHistory.map(e => {
            const m = parseInt((e.date || '').slice(5, 7), 10);
            return m >= 1 && m <= 12 ? Math.floor((m % 12) / 3) : null;
        }).filter(s => s !== null));
        const hasAllSeasons = seasonSet.size >= 4;

        // Avausvieras: ensimmäinen kirjautuja jossain miitissä
        const hasFirstSigning = Object.values(eventFirstSigner).some(f => f.nick === nickNorm);

        // Kenttäharjoitus-sarja (joulu 2026: 13 vuoron kotipihan puolustusoperaatio)
        // Tunnistus: miitin nimi tai kuvaus sisältää "kotipihan" tai "kenttäharjoitus"
        const isKhEvent = (e) => {
            const txt = (((e.name || '') + ' ' + (e.desc || '')).toLowerCase());
            return txt.indexOf('kotipihan') !== -1 || txt.indexOf('kenttäharjoitus') !== -1;
        };
        let khCount = 0;
        userHistory.forEach(e => { if (isKhEvent(e)) khCount++; });

        // Badge-katalogi: kaikki saavutukset + ehdot — ansaitut ja puuttuvat erotellaan
        const badgeCatalog = [
            // Käyntimäärät
            { icon: '🎉', key: 'first', earned: stats.totalVisits >= 1 },
            { icon: '🥉', key: 'ten', earned: stats.totalVisits >= 10 },
            { icon: '🥈', key: 'twentyFive', earned: stats.totalVisits >= 25 },
            { icon: '🥇', key: 'fifty', earned: stats.totalVisits >= 50 },
            { icon: '💎', key: 'seventyFive', earned: stats.totalVisits >= 75 },
            { icon: '💯', key: 'hundred', earned: stats.totalVisits >= 100 },
            { icon: '🌟', key: 'hundredTwentyFive', earned: stats.totalVisits >= 125 },
            { icon: '🏵️', key: 'hundredFifty', earned: stats.totalVisits >= 150 },
            { icon: '🎇', key: 'twoHundred', earned: stats.totalVisits >= 200 },
            // Saavutetut tittelit (rajat synkassa getRankTitle:n kanssa)
            { icon: '🚶', key: 'rankSeikkailija', earned: stats.totalVisits >= 2 },
            { icon: '⭐', key: 'rankAktiivi', earned: stats.totalVisits >= 11 },
            { icon: '🏠', key: 'rankVakio', earned: stats.totalVisits >= 21 },
            { icon: '🎖️', key: 'rankKonkari', earned: stats.totalVisits >= 41 },
            { icon: '👑', key: 'vip', earned: stats.totalVisits >= 61 },
            { icon: '💫', key: 'rankSuperVip', earned: stats.totalVisits >= 80 },
            { icon: '🌠', key: 'rankLegenda', earned: stats.totalVisits >= 100 },
            { icon: '🔱', key: 'rankElavaLegenda', earned: stats.totalVisits >= 125 },
            // Putket
            { icon: '🔥', key: 'streak5', earned: stats.longestStreak >= 5 },
            { icon: '💥', key: 'streak10', earned: stats.longestStreak >= 10 },
            { icon: '⚡', key: 'streak20', earned: stats.longestStreak >= 20 },
            { icon: '🌪️', key: 'streak30', earned: stats.longestStreak >= 30 },
            { icon: '🚀', key: 'streak40', earned: stats.longestStreak >= 40 },
            // Viestit
            { icon: '✍️', key: 'wordMaster', earned: stats.messageWordTotal >= 500 },
            { icon: '📖', key: 'poet', earned: stats.messageWordMax >= 50 },
            { icon: '💬', key: 'chatter', earned: messageCount >= 20 },
            { icon: '🌐', key: 'netLogger', earned: stats.messageWordNetTotal > 0 },
            { icon: '💌', key: 'firstMessage', earned: messageCount >= 1 },
            { icon: '🖋️', key: 'writer', earned: messageCount >= 50 },
            { icon: '📚', key: 'author', earned: stats.messageWordTotal >= 1000 },
            { icon: '🗣️', key: 'alwaysMessage', earned: stats.totalVisits >= 10 && messageCount >= stats.totalVisits },
            { icon: '📈', key: 'regularWriter', earned: stats.totalVisits >= 10 && (messageCount / stats.totalVisits) >= 0.5 },
            // Ajankohdat (kirjausajankohdan mukaan — vuorokausi jaettu 8 lohkoon)
            { icon: '🌅', key: 'earlyBird', earned: userLogTimeBuckets.has('earlyBird') },
            { icon: '☀️', key: 'morning', earned: userLogTimeBuckets.has('morning') },
            { icon: '🍽️', key: 'lunch', earned: userLogTimeBuckets.has('lunch') },
            { icon: '☕', key: 'afternoon', earned: userLogTimeBuckets.has('afternoon') },
            { icon: '🌆', key: 'evening', earned: userLogTimeBuckets.has('evening') },
            { icon: '🌙', key: 'lateEvening', earned: userLogTimeBuckets.has('lateEvening') },
            { icon: '🦉', key: 'nightOwl', earned: userLogTimeBuckets.has('nightOwl') },
            { icon: '🌌', key: 'midnight', earned: userLogTimeBuckets.has('midnight') },
            { icon: '🕐', key: 'fullClock', earned: userLogTimeBuckets.size >= 8 },
            // Yhteisö
            { icon: '🏆', key: 'podium', earned: stats.rankPosition > 0 && stats.rankPosition <= 3 },
            { icon: '🏅', key: 'topTen', earned: stats.rankPosition > 0 && stats.rankPosition <= 10 },
            { icon: '🤝', key: 'buddy', earned: stats.topBuddies.length > 0 && stats.topBuddies[0].count >= 10 },
            { icon: '📍', key: 'hometown', earned: fromEntries.length >= 1 },
            { icon: '🌍', key: 'traveler', earned: fromEntries.length >= 3 },
            { icon: '🧭', key: 'explorer', earned: fromEntries.length >= 5 },
            { icon: '🌏', key: 'globeTrotter', earned: fromEntries.length >= 10 },
            { icon: '🗓️', key: 'veteran', earned: visitYears >= 3 },
            { icon: '📆', key: 'yearRound', earned: visitMonths >= 12 },
            // Tapahtumatyypit
            { icon: '🧹', key: 'citoVisitor', earned: visitedTypes.has('cito') },
            { icon: '🎪', key: 'cceVisitor', earned: visitedTypes.has('cce') },
            { icon: '🎨', key: 'allRounder', earned: visitedTypes.size >= 3 },
            // Erityiset
            { icon: '🎰', key: 'doubleDay', earned: hasDoubleDay },
            { icon: '🥇', key: 'firstSigner', earned: hasFirstSigning },
            { icon: '👥', key: 'bigMeet', earned: hasBigMeet },
            { icon: '🍂', key: 'fourSeasons', earned: hasAllSeasons },
            // Kenttäharjoitus-sarja: 1 / 5 (~1/3) / 7 (~1/2) / 13 vuoroa
            { icon: '🎖️', key: 'khRecruit', earned: khCount >= 1 },
            { icon: '🥉', key: 'khSergeant', earned: khCount >= 5 },
            { icon: '🥈', key: 'khLieutenant', earned: khCount >= 7 },
            { icon: '🏅', key: 'khGeneral', earned: khCount >= 13 }
        ];
        // --- Ansaintapäivät: kronologinen läpikäynti kävijän historiasta ---
        const earnedDates = {};
        const markEarned = (key, date) => { if (!earnedDates[key] && date) earnedDates[key] = date; };
        const visitThresholds = {
            first: 1, rankSeikkailija: 2, ten: 10, rankAktiivi: 11, rankVakio: 21,
            twentyFive: 25, rankKonkari: 41, fifty: 50, vip: 61, seventyFive: 75,
            rankSuperVip: 80, hundred: 100, rankLegenda: 100,
            hundredTwentyFive: 125, rankElavaLegenda: 125, hundredFifty: 150, twoHundred: 200
        };
        let cumWords = 0, cumMsgs = 0, khRun = 0;
        const seenFrom = new Set(), seenYears = new Set(), seenMonths = new Set();
        const seenSeasons = new Set(), seenTypes = new Set(), seenBuckets = new Set();
        const dayCountRun = {}, buddyRun = {};
        userHistory.forEach((e, i) => {
            const n = i + 1;
            const d = e.date;
            const log = userLogByKey[e.key] || null;

            Object.keys(visitThresholds).forEach(k => { if (n >= visitThresholds[k]) markEarned(k, d); });

            if (log) {
                cumWords += log.words;
                if (log.hasMsg) { cumMsgs++; markEarned('firstMessage', d); }
                if (cumMsgs >= 20) markEarned('chatter', d);
                if (cumMsgs >= 50) markEarned('writer', d);
                if (cumWords >= 500) markEarned('wordMaster', d);
                if (cumWords >= 1000) markEarned('author', d);
                if (log.words >= 50) markEarned('poet', d);
                if (log.hasNet) markEarned('netLogger', d);
                if (log.from) {
                    seenFrom.add(log.from);
                    markEarned('hometown', d);
                    if (seenFrom.size >= 3) markEarned('traveler', d);
                    if (seenFrom.size >= 5) markEarned('explorer', d);
                    if (seenFrom.size >= 10) markEarned('globeTrotter', d);
                }
            }

            const yr = (d || '').slice(0, 4);
            if (yr) { seenYears.add(yr); if (seenYears.size >= 3) markEarned('veteran', d); }
            const mo = (d || '').slice(5, 7);
            if (mo) { seenMonths.add(mo); if (seenMonths.size >= 12) markEarned('yearRound', d); }
            const mNum = parseInt(mo, 10);
            if (mNum >= 1 && mNum <= 12) { seenSeasons.add(Math.floor((mNum % 12) / 3)); if (seenSeasons.size >= 4) markEarned('fourSeasons', d); }
            const ty = e.type || 'miitti';
            seenTypes.add(ty);
            if (ty === 'cito') markEarned('citoVisitor', d);
            if (ty === 'cce') markEarned('cceVisitor', d);
            if (seenTypes.size >= 3) markEarned('allRounder', d);

            const hr = getEventStartHour(e.time);
            const bucket = hr !== null ? getLogTimeBucket(hr) : (log && log.ts ? getLogTimeBucket(new Date(log.ts).getHours()) : null);
            if (bucket) { seenBuckets.add(bucket); markEarned(bucket, d); if (seenBuckets.size >= 8) markEarned('fullClock', d); }

            const day = (d || '').slice(0, 10);
            if (day) { dayCountRun[day] = (dayCountRun[day] || 0) + 1; if (dayCountRun[day] >= 2) markEarned('doubleDay', d); }

            const fs = eventFirstSigner[e.key];
            if (fs && fs.nick === nickNorm) markEarned('firstSigner', d);
            if ((eventAttendees[e.key] || new Set()).size >= 20) markEarned('bigMeet', d);
            const set = eventAttendees[e.key];
            if (set) set.forEach(o => {
                if (!o || o === nickNorm || isOrganizerNickname(o)) return;
                buddyRun[o] = (buddyRun[o] || 0) + 1;
                if (buddyRun[o] >= 10) markEarned('buddy', d);
            });

            if (isKhEvent(e)) {
                khRun++;
                if (khRun >= 1) markEarned('khRecruit', d);
                if (khRun >= 5) markEarned('khSergeant', d);
                if (khRun >= 7) markEarned('khLieutenant', d);
                if (khRun >= 13) markEarned('khGeneral', d);
            }

            if (n >= 10 && cumMsgs >= n) markEarned('alwaysMessage', d);
            if (n >= 10 && cumMsgs / n >= 0.5) markEarned('regularWriter', d);
        });

        // Putkibadgejen ansaintapäivät: päivä jolla putki saavutti kynnyksen
        let streakRun = 0;
        for (let i = 0; i < attendedIdx.length; i++) {
            streakRun = (i > 0 && attendedIdx[i] === attendedIdx[i - 1] + 1) ? streakRun + 1 : 1;
            const d = streakEvents[attendedIdx[i]].date;
            if (streakRun >= 5) markEarned('streak5', d);
            if (streakRun >= 10) markEarned('streak10', d);
            if (streakRun >= 20) markEarned('streak20', d);
            if (streakRun >= 30) markEarned('streak30', d);
            if (streakRun >= 40) markEarned('streak40', d);
        }
        stats.badgeEarnedDates = earnedDates;

        stats.badges = badgeCatalog.filter(b => b.earned).map(b => ({ icon: b.icon, key: b.key, earnedDate: earnedDates[b.key] || null }));
        stats.missingBadges = badgeCatalog.filter(b => !b.earned).map(b => ({ icon: b.icon, key: b.key }));
        stats.badgeTotal = badgeCatalog.length;

        const currentEvent = eventsMap[eventId];
        if (currentEvent) {
            stats.eventName = currentEvent.name || '';
            stats.eventDate = currentEvent.date || '';
            stats.eventTime = currentEvent.time || '';
            stats.eventGc = currentEvent.gc || '';
        }
        if (currentEvent && typeof currentEvent.specialMessage === 'string') {
            stats.specialMessage = currentEvent.specialMessage.trim();
        }

        if (window.MK_Messages) {
            stats.title = window.MK_Messages.getRankTitle(stats.totalVisits);
            stats.nextRank = window.MK_Messages.getNextRank(stats.totalVisits);
            
            // Valitaan viestityyppi satunnaisesti
            const greetingType = Math.random();
            let greeting;
            
            if (stats.isFirstTime) {
                // Ensikertalaisille - 15 vaihtoehtoa
                greeting = window.MK_Messages.getRandomGreeting(nick, stats.isFirstTime);
            } else if (greetingType < 0.3) {
                // 30%: Päivän mukaan vaihtuva viesti
                greeting = window.MK_Messages.getDailyGreeting(nick);
            } else if (greetingType < 0.6) {
                // 30%: Ajan mukaan vaihtuva viesti  
                greeting = window.MK_Messages.getTimeBasedGreeting(nick);
            } else {
                // 40%: Perinteinen satunnainen viesti
                greeting = window.MK_Messages.getRandomGreeting(nick, false);
            }
            
            stats.greeting = greeting;
            
            // Putkilaskuri (kaikki tapahtumat, perutut ohitettu)
            if (!stats.isFirstTime && streakEvents.length > 0) {
                const currentEventIndex = streakIndexByKey[eventId];
                if (currentEventIndex !== undefined) {
                    let streak = 0;
                    let globalIdx = currentEventIndex;
                    // Aloitetaan viimeisimmästä osallistumisesta joka on <= nykyinen tapahtuma
                    let historyIdx = attendedIdx.length - 1;
                    while (historyIdx >= 0 && attendedIdx[historyIdx] > currentEventIndex) historyIdx--;
                    // Count consecutive events backwards from current event
                    while (globalIdx >= 0 && historyIdx >= 0) {
                        if (attendedIdx[historyIdx] === globalIdx) {
                            streak++;
                            globalIdx--;
                            historyIdx--;
                        } else {
                            break;
                        }
                    }
                    stats.streakCount = streak;
                    if (streak > 1) {
                        stats.streakText = window.MK_Messages.getStreakMessage(streak);
                        const startEvent = streakEvents[globalIdx + 1];
                        if (startEvent) {
                            const num = startEvent.seqNumber ? `#${startEvent.seqNumber}` : "";
                            stats.streakStartLabel = `${num} ${startEvent.name}`.trim();
                        }
                    } else {
                        // Streak is 1 (just this event) — edellinen osallistuminen on historyIdx:ssä
                        if (historyIdx >= 0) {
                            const lastVisitEvent = streakEvents[attendedIdx[historyIdx]];
                            const daysDiff = Math.floor((new Date() - new Date(lastVisitEvent.date)) / (1000 * 60 * 60 * 24));
                            const missedCount = (currentEventIndex - attendedIdx[historyIdx]) - 1;
                            stats.streakText = window.MK_Messages.getMissedMessage(daysDiff, missedCount);
                        }
                    }
                }
            }
        } else {
            stats.greeting = `Tervetuloa ${nick}!`;
        }

        // --- Kävijäpassit: KAIKKI sarjat joissa vieras on käynyt vähintään kerran ---
        try {
            const visitedKeys = new Set((userHistory || []).map(h => h.key));
            const seriesGroups = {};
            allHostEvents.forEach(e => {
                if (e.series) {
                    if (!seriesGroups[e.series]) seriesGroups[e.series] = [];
                    seriesGroups[e.series].push(e);
                }
            });
            const curEvt = eventsMap[eventId];
            const curSeries = (curEvt && curEvt.series) ? curEvt.series : '';
            const passports = [];
            Object.keys(seriesGroups).forEach(name => {
                const evts = seriesGroups[name];
                const visitedCount = evts.filter(e => visitedKeys.has(e.key)).length;
                if (visitedCount > 0) {
                    passports.push({
                        name: name,
                        total: evts.length,
                        visited: visitedCount,
                        isCurrent: (name === curSeries),
                        stamps: evts.map(e => ({ date: e.date, visited: visitedKeys.has(e.key) }))
                    });
                }
            });
            if (passports.length) {
                // Nykyisen miitin sarja ensin, sitten leimamäärän mukaan
                passports.sort((a, b) => {
                    const aCur = (a.name === curSeries) ? 1 : 0;
                    const bCur = (b.name === curSeries) ? 1 : 0;
                    if (aCur !== bCur) return bCur - aCur;
                    return b.visited - a.visited;
                });
                stats.passports = passports;
            }
        } catch (e) { /* passi ei kriittinen */ }

        // --- Vuoden osallistumisprosentti ---
        try {
            const thisYear = todayStr.slice(0, 4);
            const yearMiitit = miittiEvents.filter(e => (e.date || '').slice(0, 4) === thisYear && (e.date || '') <= todayStr);
            if (yearMiitit.length > 0) {
                const attended = yearMiitit.filter(e => (userHistory || []).some(h => h.key === e.key)).length;
                stats.yearAttendance = { attended: attended, total: yearMiitit.length, pct: Math.round(attended / yearMiitit.length * 100) };
            }
        } catch (e) { /* ei kriittinen */ }

        // --- Sarjamainos: tulossa oleva sarja (jos nykyinen miitti ei ole siinä) ---
        try {
            const curEvt = eventsMap[eventId];
            const curSeries = (curEvt && curEvt.series) ? curEvt.series : '';
            const seriesPromos = {};
            (upcomingEvents || []).forEach(e => {
                if (e.series && e.series !== curSeries) {
                    if (!seriesPromos[e.series]) seriesPromos[e.series] = { name: e.series, count: 0, firstDate: e.date };
                    seriesPromos[e.series].count++;
                }
            });
            const promo = Object.values(seriesPromos).sort((a, b) => a.firstDate < b.firstDate ? -1 : 1)[0];
            if (promo) stats.upcomingSeries = promo;
        } catch (e) { /* ei kriittinen */ }

    } catch (statsErr) {
        console.warn("Stats error:", statsErr);
        userHistory = null;
    }

    return { userHistory, stats };
}

// Näyttää badgen selitteen info-laatikossa (klikkaus mobiililla / hover desktopilla)
window.showBadgeInfo = function(el) {
    const key = el.getAttribute('data-badge-key');
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const desc = (t.badgeDescs && t.badgeDescs[key]) || '';
    const name = (t.badgeNames && t.badgeNames[key]) || key;
    const infoBox = document.getElementById('visitor-badge-info');
    if (!infoBox) return;
    if (desc) {
        infoBox.innerHTML = '<strong>' + name + '</strong> — ' + desc;
        infoBox.style.display = 'block';
    } else {
        infoBox.style.display = 'none';
    }
};

// --- ADMIN: Testaa vieraskirjausta (ei tallenna Firebaseen) ---
window.openVisitorTest = function() {
    const modal = document.getElementById('visitor-test-modal');
    if (!modal) return;
    const nickEl = document.getElementById('vt-nickname');
    if (nickEl && !nickEl.value) {
        const profile = readJsonFromStorage(VISITOR_PROFILE_KEY, null);
        if (profile && profile.nickname) nickEl.value = profile.nickname;
    }
    modal.style.display = 'block';
};

window.runVisitorTest = async function() {
    const nickEl = document.getElementById('vt-nickname');
    const fromEl = document.getElementById('vt-from');
    const msgEl = document.getElementById('vt-message');
    const nick = nickEl ? nickEl.value.trim() : '';
    if (!nick) {
        if (nickEl) { nickEl.classList.add('input-error'); nickEl.focus(); }
        return;
    }
    if (nickEl) nickEl.classList.remove('input-error');

    const targetHost = (typeof currentUser !== 'undefined' && currentUser && currentUser.uid)
        || window.currentVisitorTargetUid
        || (typeof MK_Config !== 'undefined' && MK_Config.HOST_UID);
    const eventId = window.currentEventId;
    if (!eventId) { if (window.showToast) showToast('Avaa ensin miitti (vieraskirja-näkymä).', 'error'); return; }

    const loadOverlay = document.getElementById('loading-overlay');
    if (loadOverlay) loadOverlay.style.display = 'flex';

    const virtualLog = {
        nickname: nick,
        from: fromEl ? fromEl.value.trim() : '',
        message: msgEl ? msgEl.value.trim() : '',
        timestamp: Date.now()
    };

    const prevResult = await computeVisitorStats(targetHost, eventId, nick);
    const result = await computeVisitorStats(targetHost, eventId, nick, virtualLog);
    const prevBadgeKeys = new Set((prevResult.stats.badges || []).map(b => b.key));
    result.stats.newBadges = (result.stats.badges || []).filter(b => !prevBadgeKeys.has(b.key));
    result.stats.rankUp = !!(prevResult.stats.title && result.stats.title && prevResult.stats.title !== result.stats.title);
    result.stats.justSigned = { nick, from: virtualLog.from, message: virtualLog.message };

    if (loadOverlay) loadOverlay.style.display = 'none';
    const testModal = document.getElementById('visitor-test-modal');
    if (testModal) testModal.style.display = 'none';

    window.visitorTestMode = true;
    showVisitorModalWithLang(nick, result.userHistory, result.stats);
};

window.updateDuplicateLogMessage = async function() {
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const msgInput = document.getElementById('vv-message');
    const errorEl = document.getElementById('vv-error');
    const statusEl = document.getElementById('vv-status');
    const btn = document.getElementById('btn-update-duplicate-message');

    const setError = (msg) => {
        if (!errorEl) return;
        errorEl.innerText = msg || '';
        errorEl.style.display = msg ? 'block' : 'none';
    };
    const setStatus = (msg) => {
        if (!statusEl) return;
        statusEl.innerText = msg || '';
        statusEl.style.display = msg ? 'block' : 'none';
    };

    if (!currentDuplicateContext || !currentDuplicateContext.logKey) return;

    const newMessage = msgInput ? msgInput.value.trim() : '';
    if (!newMessage) {
        setError(t.duplicateUpdateNeedMsg || 'Write message first.');
        if (msgInput) msgInput.classList.add('input-error');
        return;
    }

    if (msgInput) msgInput.classList.remove('input-error');
    setError('');

    if (btn) btn.disabled = true;
    try {
        await firebase.database().ref(`miitit/${currentDuplicateContext.targetHost}/logs/${currentDuplicateContext.eventId}/${currentDuplicateContext.logKey}`).update({
            message: newMessage,
            messageUpdatedAt: firebase.database.ServerValue.TIMESTAMP
        });
        hideDuplicatePanel();
        setStatus(t.duplicateUpdated || 'Updated.');
    } catch (err) {
        if (isLikelyNetworkError(err)) {
            const queuedCount = enqueueVisitorQueueItem({
                type: 'updateMessage',
                targetHost: currentDuplicateContext.targetHost,
                eventId: currentDuplicateContext.eventId,
                logKey: currentDuplicateContext.logKey,
                message: newMessage,
                queuedAt: Date.now()
            });
            setStatus((t.queueSavedUpdate || 'Update queued ({0})').replace('{0}', queuedCount));
            hideDuplicatePanel();
        } else {
            setError(`System Error: ${err.message}`);
        }
    } finally {
        if (btn) btn.disabled = false;
    }
};

window.setVisitorExpiredState = function(isExpired) {
    window.isVisitorExpired = isExpired;
    const form = document.querySelector('#visitor-view .card-form');
    const expiredEl = document.getElementById('vv-expired');
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    if (expiredEl) {
        expiredEl.style.display = isExpired ? 'block' : 'none';
        expiredEl.innerText = isExpired ? `${t.expiredTitle}\n${t.expiredBody}` : '';
    }
    if (form) {
        form.style.opacity = isExpired ? '0.5' : '1';
        form.querySelectorAll('input, textarea, button').forEach(el => {
            if (el.id !== 'btn-lang-fi' && el.id !== 'btn-lang-en' && el.id !== 'btn-lang-sv' && el.id !== 'btn-lang-et') {
                el.disabled = isExpired;
            }
        });
    }
};

window.updateVisitorExpiryNotice = function() {
    const el = document.getElementById('vv-expiry-info');
    if (!el || !window.visitorExpiryUntil) return;
    const t = visitorTranslations[currentLang] || visitorTranslations.fi;
    const dateText = window.visitorExpiryUntil.date || "";
    const timeText = window.visitorExpiryUntil.time || "";
    if (!t.expiryUntil || !dateText || !timeText) return;
    el.innerText = t.expiryUntil.replace('{0}', dateText).replace('{1}', timeText);
};

function showVisitorModalWithLang(nick, history, stats) {
    const modal = document.getElementById('user-profile-modal');
    if(!modal) return;
    const t = visitorTranslations[currentLang];

    // 1. SIIVOTAAN PÖYTÄ: Poistetaan kaikki vanhat "Visitor UI" -elementit
    const oldFooter = document.getElementById('visitor-custom-footer');
    if (oldFooter) oldFooter.remove();
    const oldSpecialMessage = document.getElementById('up-special-message-box');
    if (oldSpecialMessage) oldSpecialMessage.remove();

    // 2. PIILOTETAAN ALKUPERÄINEN SULJE-NAPPI (Jätetään se ehjäksi Adminia varten)
    // Etsitään modal-contentin sisällä oleva punainen nappi
    const modalContent = modal.querySelector('.modal-content');
    const defaultClose = modalContent.querySelector('.btn-red');
    if (defaultClose) defaultClose.style.display = 'none';

    // 3. PÄIVITETÄÄN PERUSTIEDOT (Otsikot jne)
    document.getElementById('up-nickname').innerHTML = `<div style="font-size:0.8em; color:var(--vv-muted-color); margin-bottom:5px;">${stats.title || ""}</div>${stats.greeting}`;
    document.getElementById('up-nickname').style.color = stats.isFirstTime ? "#d32f2f" : "var(--header-color)";

    let badgeEl = document.getElementById('up-badge');
    if (!badgeEl) {
        badgeEl = document.createElement('div');
        badgeEl.id = 'up-badge';
        badgeEl.className = 'visitor-badge';
        document.getElementById('up-nickname').insertAdjacentElement('afterend', badgeEl);
    }
    let badgeText = "";
    if (stats.isFirstTime && t.badgeFirst) {
        badgeText = t.badgeFirst;
    } else if (stats.streakCount > 1 && t.badgeStreak) {
        badgeText = t.badgeStreak.replace('{0}', stats.streakCount);
    } else if (stats.isMilestone && t.badgeMilestone) {
        badgeText = t.badgeMilestone;
    } else if (t.badges && t.badges.length > 0) {
        badgeText = t.badges[Math.floor(Math.random() * t.badges.length)];
    }
    badgeEl.innerText = badgeText;

    const oldDashboard = document.getElementById('up-visitor-mini-dashboard');
    if (oldDashboard) oldDashboard.remove();

    // Putkirivi vain oikealle putkelle (>= 2) — "1 miitti putkeen" näyttää hassulta
    const streakLine = (stats.streakCount >= 2)
        ? (t.miniStreakNow || 'Putki: {0} miittiä').replace('{0}', stats.streakCount)
        : '';

    const lastVisitLine = (!stats.isFirstTime && stats.daysSinceLastVisit !== null)
        ? (stats.daysSinceLastVisit === 0
            ? (t.lastVisitToday || 'Kävit miitissä jo aiemmin tänään!')
            : (t.lastVisitDays || 'Edellinen käyntisi {0} päivää sitten').replace('{0}', stats.daysSinceLastVisit))
        : '';

    const longestStreakLine = (stats.longestStreak > 1)
        ? `Ennätysputki: <strong>${stats.longestStreak}</strong> miittiä`
        : '';

    const infoLines = [streakLine, lastVisitLine, longestStreakLine].filter(Boolean);
    const streakRowHtml = infoLines.length > 0
        ? `<div class="visitor-summary-line">${infoLines.map(l => `<span>${l}</span>`).join(' · ')}</div>`
        : '';

    // Edistymispalkki seuraavaan titteliin
    let progressHtml = '';
    if (stats.nextRank) {
        const remaining = stats.nextRank.at - stats.totalVisits;
        const span = Math.max(1, stats.nextRank.at - stats.nextRank.prevAt);
        const done = stats.totalVisits - stats.nextRank.prevAt;
        const pct = Math.min(100, Math.max(0, Math.round((done / span) * 100)));
        progressHtml = `
            <div class="visitor-progress-wrap">
                <div class="visitor-progress-label">${(t.nextRankProgress || 'Vielä {0} käyntiä → {1}').replace('{0}', remaining).replace('{1}', stats.nextRank.title)}</div>
                <div class="visitor-progress-bar"><div class="visitor-progress-fill" style="width:${pct}%"></div></div>
            </div>`;
    } else if (!stats.nextRank) {
        progressHtml = `<div class="visitor-progress-wrap"><div class="visitor-progress-label">${t.nextRankMaxed || 'Korkein titteli saavutettu! 👑'}</div></div>`;
    }

    // Badge-kokoelma: ansaitut + puuttuvat (klikattavat — näyttävät selitteen)
    const badgeNames = t.badgeNames || {};
    const badgeDescs = t.badgeDescs || {};
    const earnedCount = Array.isArray(stats.badges) ? stats.badges.length : 0;
    const badgeTotal = stats.badgeTotal || earnedCount;
    const missingBadges = Array.isArray(stats.missingBadges) ? stats.missingBadges : [];
    const badgeChip = (b, locked) => `<span class="visitor-badge-chip${locked ? ' locked' : ''}" data-badge-key="${b.key}" data-earned="${b.earnedDate || ''}" title="${badgeDescs[b.key] || ''}" onclick="showBadgeInfo(this)">${b.icon} ${badgeNames[b.key] || b.key}</span>`;
    // Badge-kokoelma avattavan lohkon sisään — uudet badget näkyvät silti juhla-alueella
    const badgesHtml = (earnedCount > 0 || missingBadges.length > 0)
        ? `<details class="vv-details" id="vv-badges-details" ${earnedCount <= 10 ? 'open' : ''} style="margin-top:12px;">
             <summary>${t.badgeCollectionTitle || '🏅 Saavutukset'} ${earnedCount}/${badgeTotal}</summary>
             <div class="visitor-badge-collection">${stats.badges.map(b => badgeChip(b, false)).join('')}</div>
             ${missingBadges.length > 0 ? `<div class="visitor-badge-missing-title">${t.badgeMissingTitle || 'Vielä saamatta'}:</div><div class="visitor-badge-collection">${missingBadges.map(b => badgeChip(b, true)).join('')}</div>` : ''}
             <div id="visitor-badge-info" class="visitor-badge-info" style="display:none;"></div>
           </details>`
        : '';

    // Seuraava saavutus -vihje (ensimmäinen puuttuva badge katalogista)
    const nextBadgeHint = missingBadges.length > 0
        ? `<div class="visitor-next-badge">${t.nextBadge || '🎯 Seuraava saavutus'}: ${missingBadges[0].icon} <strong>${badgeNames[missingBadges[0].key] || missingBadges[0].key}</strong> — ${badgeDescs[missingBadges[0].key] || ''}</div>`
        : '';

    // Ensimmäinen käynti: historiasta, tai tänään jos ensikertalainen / ei historiaa
    const firstVisitDate = (history && history.length > 0)
        ? history[0].date
        : new Date().toISOString().slice(0, 10);
    const firstVisitDateText = formatVisitorDateOnly(firstVisitDate) || firstVisitDate;

    const miniDashboard = document.createElement('div');
    miniDashboard.id = 'up-visitor-mini-dashboard';
    miniDashboard.className = 'visitor-mini-dashboard';
    miniDashboard.innerHTML = `
        <div class="visitor-summary-card">
            <div class="visitor-summary-title">📊 Tilastot (Mikkokalevin miitit)</div>

            <div class="visitor-summary-metrics">
                <div class="visitor-summary-metric">
                    <span class="visitor-summary-metric-label">Miittejä yhteensä</span>
                    <span class="visitor-summary-metric-value">${stats.totalVisits || 0}</span>
                </div>
                <div class="visitor-summary-metric">
                    <span class="visitor-summary-metric-label">Ensimmäinen miitti</span>
                    <span class="visitor-summary-metric-value" style="font-size:0.95em;">${firstVisitDateText}</span>
                </div>
            </div>

            ${progressHtml}

            ${nextBadgeHint}

            ${streakRowHtml}

            <div class="visitor-summary-title" style="margin-top:12px;">${t.miniWordsSummaryTitle || 'Viestien sanamäärät'}</div>
            <div class="visitor-summary-help">${t.miniWordsSummaryHelp || 'Näyttää sanamäärät eri lähteistä.'}</div>

            <div class="visitor-summary-metrics">
                <div class="visitor-summary-metric">
                    <span class="visitor-summary-metric-label">${t.miniWordsLocal || 'Vieraskirja'}</span>
                    <span class="visitor-summary-metric-value">${stats.messageWordLocalTotal || 0}</span>
                </div>
                <div class="visitor-summary-metric">
                    <span class="visitor-summary-metric-label">${t.miniWordsNet || 'Geocaching.com'}</span>
                    <span class="visitor-summary-metric-value">${stats.messageWordNetTotal || 0}</span>
                </div>
            </div>

            <div class="visitor-summary-line">
                ${t.miniWordsTotal || 'Yhteensä'}: <strong>${stats.messageWordTotal || 0}</strong>
                · ${t.miniWordsAvg || 'Keskiarvo'}: <strong>${stats.messageWordAvg || 0}</strong>
                ${stats.messageWordMax > 0 ? ` · ${(t.miniWordsMax || 'Pisin {0}').replace('{0}', stats.messageWordMax)}` : ''}
            </div>

            ${badgesHtml}
        </div>
    `;
    badgeEl.insertAdjacentElement('afterend', miniDashboard);

    const oldSocialCard = document.getElementById('up-visitor-social-card');
    if (oldSocialCard) oldSocialCard.remove();
    const hasRank = (stats.rankTotal || 0) > 0 && (stats.rankPosition || 0) > 0;
    const attendeeCount = stats.eventAttendeeCount || 0;
    const topBuddy = (Array.isArray(stats.topBuddies) && stats.topBuddies.length > 0) ? stats.topBuddies[0] : null;
    if (hasRank || attendeeCount > 0 || topBuddy) {
        const social = document.createElement('div');
        social.id = 'up-visitor-social-card';
        social.className = 'visitor-special-message';
        const socialLines = [];
        if (hasRank) socialLines.push(`🏅 Kävijärank: <strong>${stats.rankPosition}</strong> / ${stats.rankTotal} (top ${stats.rankPercentile}%)`);
        if (attendeeCount > 0) socialLines.push((t.attendeePosition || 'Olet {0}. kirjautuja tässä miitissä').replace('{0}', attendeeCount));
        if (topBuddy) socialLines.push((t.topBuddyLine || '🤝 Useimmin samoissa: {0} ({1} yhteistä)').replace('{0}', topBuddy.name).replace('{1}', topBuddy.count));
        social.innerHTML = `
            <div class="visitor-special-message-title">📊 Sinun yhteisötilastot (Mikkokalevin miitit)</div>
            <div style="margin-top:6px;">${socialLines.join('<br>')}</div>
        `;
        badgeEl.insertAdjacentElement('afterend', social);
    }

    if (stats.specialMessage) {
        const specialBox = document.createElement('div');
        specialBox.id = 'up-special-message-box';
        specialBox.className = 'visitor-special-message';
        specialBox.innerHTML = `
            <div class="visitor-special-message-title">${t.specialMessageTitle || '🎁 Järjestäjän erikoisviesti'}</div>
            <div>${stats.specialMessage}</div>
        `;
        badgeEl.insertAdjacentElement('afterend', specialBox);
    }

    // --- JUHLA-ALUE: kirjausvahvistus + tittelin nousu + avausvieras + uudet saavutukset ---
    // Insertoidaan viimeisenä badgeEl:n perään -> laskeutuu näkyvissä ylimmäksi
    const oldCelebration = document.getElementById('up-celebration');
    if (oldCelebration) oldCelebration.remove();
    const celebrationParts = [];
    if (stats.justSigned) {
        const js = stats.justSigned;
        const bits = [`<strong>${visitorEscapeHtml(js.nick)}</strong>`];
        if (js.from) bits.push(visitorEscapeHtml(js.from));
        if (js.message) bits.push(`<em>"${visitorEscapeHtml(js.message)}"</em>`);
        celebrationParts.push(`<div class="visitor-signed-line">✅ ${bits.join(' · ')}</div>`);
    }
    if (stats.rankUp) {
        celebrationParts.push(`<div class="visitor-rankup">${t.rankUpTitle || '🎖️ Tittelisi nousi'}: <strong>${stats.title}</strong></div>`);
    }
    if (stats.isFirstSignerOfEvent) {
        celebrationParts.push(`<div class="visitor-first-here">${t.firstHere || '🥇 Ensimmäinen kirjautuja tähän miittiin!'}</div>`);
    }
    if (Array.isArray(stats.newBadges) && stats.newBadges.length > 0) {
        celebrationParts.push(`
            <div class="visitor-new-badges">
                <div class="visitor-new-badges-title">${t.newBadgeUnlocked || '🏅 Saavutus avattu!'}</div>
                ${stats.newBadges.map(b => `<div class="visitor-new-badge-item"><span class="visitor-new-badge-icon">${b.icon}</span><strong>${badgeNames[b.key] || b.key}</strong><div class="visitor-new-badge-desc">${badgeDescs[b.key] || ''}</div></div>`).join('')}
            </div>`);
    }
    if (celebrationParts.length > 0) {
        const celebration = document.createElement('div');
        celebration.id = 'up-celebration';
        celebration.className = 'visitor-celebration';
        celebration.innerHTML = celebrationParts.join('');
        badgeEl.insertAdjacentElement('afterend', celebration);
    }

    // --- MUISTOKORTTI: lisätään viimeisenä -> laskeutuu modaalin ylimmäksi ---
    const oldSouvenir = document.getElementById('up-souvenir-card');
    if (oldSouvenir) oldSouvenir.remove();
    const evtNameEl = document.getElementById('vv-event-name');
    const evtName = stats.eventName || (evtNameEl ? evtNameEl.innerText : '') || '';
    const evtDateText = formatVisitorDateOnly(stats.eventDate) || stats.eventDate || '';
    const souvenirBits = [evtDateText, stats.eventTime || '', stats.eventGc || ''].filter(Boolean).join(' · ');
    const souvenirBadgeSet = (stats.newBadges && stats.newBadges.length) ? stats.newBadges : (stats.badges || []).slice(-6);
    const souvenirIcons = souvenirBadgeSet.slice(0, 10).map(b => b.icon).join(' ');
    const souvenirSubText = (!stats.isFirstTime && stats.totalVisits > 1 && firstVisitDate)
        ? (t.firstVisitText || 'Ensimmäinen miittisi {0}').replace('{0}', firstVisitDateText)
        : '';
    const souvenirSub = souvenirSubText ? `<div class="visitor-souvenir-sub">${souvenirSubText}</div>` : '';
    const souvenirLine = (t.nthVisitText || 'Tämä oli {0}. miittisi').replace('{0}', stats.totalVisits || 1)
        + (attendeeCount > 0 ? ' · ' + (t.attendeePosition || 'Olet {0}. kirjautuja tässä miitissä').replace('{0}', attendeeCount) : '');
    const souvenirCard = document.createElement('div');
    souvenirCard.id = 'up-souvenir-card';
    souvenirCard.className = 'visitor-souvenir-card';
    souvenirCard.innerHTML = `
        <div class="visitor-souvenir-band">${t.souvenirTitle || 'Digitaalinen muistokortti'}</div>
        <div class="visitor-souvenir-event">${visitorEscapeHtml(evtName)}</div>
        ${souvenirBits ? `<div class="visitor-souvenir-meta">${visitorEscapeHtml(souvenirBits)}</div>` : ''}
        <div class="visitor-souvenir-rule"></div>
        <div class="visitor-souvenir-nick">${visitorEscapeHtml(nick)}</div>
        <div class="visitor-souvenir-lines">${visitorEscapeHtml(souvenirLine)}</div>
        <div id="vv-live-count" class="visitor-live-count"${attendeeCount === 0 ? ' style="display:none;"' : ''}>${(t.liveAttendees || 'Miitissä nyt {0} kävijää').replace('{0}', attendeeCount)}</div>
        ${souvenirIcons ? `<div class="visitor-souvenir-badges">${souvenirIcons}</div>` : ''}
        ${souvenirSub}
        <div class="visitor-souvenir-brand">${t.souvenirBrand || 'Mikkokalevin Miittikirja'}</div>
    `;
    badgeEl.insertAdjacentElement('afterend', souvenirCard);

    // --- REAKTIOT SEINÄLLE: lisätään viimeisenä badgeEl:n perään -> ylimmäksi ---
    const oldReact = document.getElementById('vv-react-row');
    if (oldReact) oldReact.remove();
    const reactEvId = window.currentEventId;
    const reactHost = window.currentVisitorTargetUid
        || (typeof MK_Config !== 'undefined' && MK_Config.HOST_UID);
    if (reactEvId && reactHost && typeof firebase !== 'undefined') {
        const REACTS = (typeof MK_Config !== 'undefined' && MK_Config.WALL_REACTIONS)
            ? MK_Config.WALL_REACTIONS
            : { heart: '❤️', thumbs: '👍', laugh: '😄', fire: '🔥', cheers: '🍻', thumbsdown: '👎', yikes: '😬', bored: '🥱', meh: '😕', poop: '💩' };
        const reactRow = document.createElement('div');
        reactRow.id = 'vv-react-row';
        reactRow.className = 'vv-react-row';
        const reactTitle = document.createElement('div');
        reactTitle.className = 'vv-react-title';
        reactTitle.innerText = t.reactionsPrompt || 'Miltä miitti tuntui? Lähetä reaktio seinälle!';
        reactRow.appendChild(reactTitle);
        const btnWrap = document.createElement('div');
        btnWrap.className = 'vv-react-btns';
        Object.keys(REACTS).forEach(function (rKey) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'vv-react-btn';
            b.innerText = REACTS[rKey];
            b.onclick = function () {
                const ref = firebase.database().ref('miitit/' + reactHost + '/reactions/' + reactEvId + '/' + rKey);
                ref.transaction(function (cur) {
                    return (typeof cur === 'number' ? cur : 0) + 1;
                }).catch(function () {});
                b.classList.remove('vv-react-pop');
                void b.offsetWidth;
                b.classList.add('vv-react-pop');
                // Pieni kelluva emoji myös vieraan näytölle — sama fiilis kuin seinällä
                const fl = document.createElement('span');
                fl.className = 'vv-react-float';
                fl.innerText = REACTS[rKey];
                fl.style.left = (20 + Math.random() * 60) + '%';
                b.parentNode.appendChild(fl);
                setTimeout(function () { if (fl.parentNode) fl.parentNode.removeChild(fl); }, 1300);
            };
            btnWrap.appendChild(b);
        });
        reactRow.appendChild(btnWrap);
        const reactHint = document.createElement('div');
        reactHint.className = 'vv-react-hint';
        reactHint.innerText = '🔒 ' + (t.reactionsHint || 'Täysin anonyymi — seinä näyttää vain laskurin, ei kuka naputti.');
        reactRow.appendChild(reactHint);
        badgeEl.insertAdjacentElement('afterend', reactRow);
    }

    // Lokivihko-banneri suoraan "Hyvä meininki!" -merkin alle — dynaamiset
    // lohkot lisätään badgeEl:n perään, joten viimeisenä siirretty jää ylimmäksi
    const adBanner = document.querySelector('.up-ad-banner');
    if (adBanner && adBanner.previousElementSibling !== badgeEl) {
        badgeEl.insertAdjacentElement('afterend', adBanner);
    }

    // --- KÄVIJÄPASSIT: kaikki sarjat joissa vieras on leimoja (muistokortin alle) ---
    // Nykyisen miitin sarja näkyy auki; muut passit avattavan lohkon taakse.
    document.querySelectorAll('.visitor-passport, .visitor-passport-details').forEach(el => el.remove());
    if (stats.passports && stats.passports.length) {
        const buildPassportEl = (pp) => {
            const passportEl = document.createElement('div');
            passportEl.className = 'visitor-passport';
            const cells = pp.stamps.map((s, i) => {
                const d = s.date ? s.date.slice(8, 10) + '.' + s.date.slice(5, 7) + '.' : '';
                return '<div class="vp-stamp' + (s.visited ? ' vp-stamp-done' : '') + '">'
                    + '<span class="vp-stamp-no">' + (i + 1) + '</span>'
                    + '<small>' + d + '</small></div>';
            }).join('');
            passportEl.innerHTML = '<div class="visitor-passport-title">📖 ' + visitorEscapeHtml(t.passportTitle || 'Kävijäpassi')
                + ' · ' + visitorEscapeHtml(pp.name) + '</div>'
                + '<div class="visitor-passport-grid">' + cells + '</div>'
                + '<div class="visitor-passport-count">'
                + (pp.visited === pp.total ? '🏅 ' : '')
                + (t.passportStamps || '{0}/{1} leimaa').replace('{0}', pp.visited).replace('{1}', pp.total)
                + '</div>';
            return passportEl;
        };
        let anchor = souvenirCard;
        const curPps = stats.passports.filter(p => p.isCurrent);
        const otherPps = stats.passports.filter(p => !p.isCurrent);
        curPps.forEach(pp => {
            const el = buildPassportEl(pp);
            anchor.insertAdjacentElement('afterend', el);
            anchor = el;
        });
        if (otherPps.length === 1 && curPps.length === 0) {
            const el = buildPassportEl(otherPps[0]);
            anchor.insertAdjacentElement('afterend', el);
            anchor = el;
        } else if (otherPps.length > 0) {
            const det = document.createElement('details');
            det.className = 'vv-details visitor-passport-details';
            const sum = document.createElement('summary');
            sum.innerText = '📖 ' + (curPps.length
                ? (t.otherPassportsTitle || 'Muut kävijäpassit')
                : (t.passportsTitle || 'Kävijäpassit'))
                + ' (' + otherPps.length + ')';
            det.appendChild(sum);
            otherPps.forEach(pp => det.appendChild(buildPassportEl(pp)));
            anchor.insertAdjacentElement('afterend', det);
            anchor = det;
        }
    }

    // Muistokortin ja lokitekstin kopiointi-/tallennuskonteksti
    window.currentVisitorStatsCopy = { eventName: evtName, eventDate: evtDateText };
    window.currentSouvenirData = {
        eventName: evtName,
        meta: souvenirBits,
        nick: nick,
        line: souvenirLine,
        badges: souvenirIcons,
        sub: souvenirSubText
    };

    // 4. HISTORIALISTAN PÄIVITYS — putki/% näkyvät aina, pitkä lista avattavassa lohkossa
    const listEl = document.getElementById('up-history-list');
    const introEl = document.getElementById('up-history-intro');
    const histDetails = document.getElementById('up-history-details');
    const histSummary = document.getElementById('up-history-summary');
    listEl.innerHTML = "";
    if (introEl) introEl.innerHTML = "";

    if (history === null) {
        if (histDetails) histDetails.style.display = 'none';
        if (introEl) introEl.innerHTML = `<div style="text-align:center; padding:20px;">${t.savedMsg}</div>`;
    } else if (stats.isFirstTime) {
        if (histDetails) histDetails.style.display = 'none';
        if (introEl) introEl.innerHTML = `<div style="text-align:center; padding:20px;"><div style="font-size:3em;">🎉</div><p><strong>${t.welcomeTitle}</strong></p></div>`;
    } else {
        const last = history[history.length - 1];
        if (histDetails) histDetails.style.display = 'block';
        if (histSummary) histSummary.innerText = '🧾 ' + (t.historyTitle || 'Käyntihistoria') + ' (' + history.length + ')';

        const infoTarget = introEl || listEl;
        if (stats.streakText) {
            const infoBox = document.createElement('div');
            infoBox.style.background = "var(--highlight-bg)";
            infoBox.style.padding = "10px";
            infoBox.style.marginBottom = "10px";
            infoBox.style.borderRadius = "5px";
            infoBox.style.textAlign = "center";
            infoBox.style.border = "1px dashed var(--secondary-color)";
            const streakInfo = (stats.streakCount > 1 && stats.streakStartLabel)
                ? `<div style="margin-top:6px; font-size:0.9em; color:var(--vv-muted-color);">${t.streakInfo.replace('{0}', stats.streakCount).replace('{1}', stats.streakStartLabel)}</div>`
                : "";
            infoBox.innerHTML = stats.streakText + streakInfo;
            infoTarget.appendChild(infoBox);
        }

        // Vuoden osallistumisprosentti
        if (stats.yearAttendance && stats.yearAttendance.total > 0) {
            const yaBox = document.createElement('div');
            yaBox.style.cssText = 'text-align:center; font-size:0.9em; color:var(--vv-muted-color); margin-bottom:10px;';
            yaBox.innerText = '🔥 ' + (t.yearAttendance || 'Olet käynyt {0} % tämän vuoden miiteistä ({1}/{2})')
                .replace('{0}', stats.yearAttendance.pct)
                .replace('{1}', stats.yearAttendance.attended)
                .replace('{2}', stats.yearAttendance.total);
            infoTarget.appendChild(yaBox);
        }

        const displayHistory = [...history].reverse();
        displayHistory.forEach(evt => {
            const row = document.createElement('div');
            row.style.borderBottom = "1px dotted #555";
            row.style.padding = "5px 0";
            row.style.fontSize = "0.9em";
            if (evt.date === last.date && evt.name === last.name) {
                row.style.backgroundColor = "rgba(46, 125, 50, 0.2)";
                row.style.borderLeft = "4px solid #4caf50";
                row.style.paddingLeft = "5px";
                row.innerHTML = `<strong>${evt.date}</strong> ${evt.name} <span style="font-size:0.8em; color:#4caf50;">(NYT)</span>`;
            } else {
                row.innerHTML = `<strong>${evt.date}</strong> ${evt.name}`;
            }
            listEl.appendChild(row);
        });
        setTimeout(() => { listEl.scrollTop = 0; }, 100);
    }

    // 5. RAKENNETAAN "VISITOR FOOTER" (Täysin uusi alue)
    const footer = document.createElement('div');
    footer.id = 'visitor-custom-footer';
    footer.style.marginTop = "20px";

    // A) Seuraava miitti -laatikko
    const nextBox = document.createElement('div');
    nextBox.style.marginBottom = "15px";
    nextBox.style.padding = "10px";
    nextBox.style.background = "var(--highlight-bg)";
    nextBox.style.border = "1px solid var(--border-color)";
    nextBox.style.borderRadius = "5px";
    nextBox.style.textAlign = "center";
    
    if (stats.nextEvent) {
         nextBox.innerHTML = `<strong style="color:var(--secondary-color);">${t.nextEventTitle}</strong><br><span style="font-size:1.1em; font-weight:bold;">${stats.nextEvent.date}</span><br>${stats.nextEvent.name}`;
    } else {
         nextBox.innerHTML = `<span style="color:var(--vv-muted-color); font-style:italic;">${t.noNextEvent}</span>`;
    }
    footer.appendChild(nextBox);

    // A2) Sarjamainos — jos tulossa oleva sarja eikä nykyinen miitti kuulu siihen
    if (stats.upcomingSeries) {
        const sp = stats.upcomingSeries;
        const promoBox = document.createElement('div');
        promoBox.className = 'visitor-series-promo';
        const promoDate = formatVisitorDateOnly(sp.firstDate) || sp.firstDate;
        promoBox.innerHTML = '🎖️ <strong>' + visitorEscapeHtml(t.seriesPromoTitle || 'Tulossa sarja!')
            + '</strong> ' + visitorEscapeHtml(sp.name) + '<br><span>'
            + visitorEscapeHtml((t.seriesPromoLine || '{0} miittiä · alkaa {1}')
                .replace('{0}', sp.count).replace('{1}', promoDate))
            + '</span>';
        footer.appendChild(promoBox);
    }

    // B) Napit
    const btnCopy = document.createElement('button');
    btnCopy.className = "btn btn-blue";
    btnCopy.style.marginBottom = "10px";
    btnCopy.innerText = t.copyLogBtn || '📋 Kopioi lokiteksti Geocaching.comiin';
    btnCopy.onclick = function() { window.copyVisitorLogText(btnCopy); };
    footer.appendChild(btnCopy);

    const btnSaveCard = document.createElement('button');
    btnSaveCard.className = "btn btn-blue";
    btnSaveCard.style.marginBottom = "10px";
    btnSaveCard.innerText = t.saveCardBtn || '📷 Tallenna muistokortti kuvana';
    btnSaveCard.onclick = function() { window.saveVisitorSouvenir(btnSaveCard); };
    footer.appendChild(btnSaveCard);

    const btnGeo = document.createElement('button');
    btnGeo.className = "btn btn-green";
    btnGeo.style.fontSize = "1.1em";
    btnGeo.style.marginBottom = "10px";
    btnGeo.innerText = t.visitGeoBtn;
    btnGeo.onclick = function() { closeAndResetVisitorModal(true); };
    
    const btnNew = document.createElement('button');
    btnNew.className = "btn btn-blue";
    btnNew.style.background = "#555";
    btnNew.innerText = t.logAnotherBtn;
    btnNew.onclick = function() { closeAndResetVisitorModal(false); };

    if (window.visitorTestMode) {
        const btnCloseTest = document.createElement('button');
        btnCloseTest.className = "btn btn-red";
        btnCloseTest.innerText = "Sulje testi";
        btnCloseTest.onclick = function() { closeAndResetVisitorModal(false); };
        footer.appendChild(btnCloseTest);
    } else {
        footer.appendChild(btnGeo);
        footer.appendChild(btnNew);
    }

    // 6. LISÄTÄÄN FOOTER MODAALIIN (Aina viimeiseksi)
    modalContent.appendChild(footer);

    // 7. NÄYTETÄÄN MODAALI
    modal.style.display = 'block';

    // Live-kävijälaskuri modaalin ollessa auki
    const liveHost = window.currentVisitorTargetUid
        || (typeof currentUser !== 'undefined' && currentUser && currentUser.uid)
        || (typeof MK_Config !== 'undefined' && MK_Config.HOST_UID);
    attachVisitorLiveCounter(liveHost, window.currentEventId);
    // Peliohjain siirtyy modaalin yläreunaan heti — ei 500ms tick-viivettä
    if (typeof vvGameRender === 'function') vvGameRender();

    // Haptiikka: pieni värähdys onnistuneesta kirjauksesta (tuplavärähdys jos uusi saavutus)
    if (!window.visitorTestMode && navigator.vibrate) {
        try {
            navigator.vibrate((stats.newBadges && stats.newBadges.length > 0) ? [60, 40, 60] : 50);
        } catch (_) { /* ei tuettu */ }
    }

    if (window.triggerSpecialEffect) {
            if (stats.isMilestone) {
                // Juhlakerrat - satunnainen erikoistehoste
                const effects = ['fireworks', 'matrix', 'hearts', 'stars', 'coins'];
                const randomEffect = effects[Math.floor(Math.random() * effects.length)];
                window.triggerSpecialEffect(randomEffect, 150, 2);
            } else {
                // Normaalit kirjaukset - pieni efektien sekoitus
                const effects = ['hearts', 'stars', 'snow', 'normal'];
                const randomEffect = effects[Math.floor(Math.random() * effects.length)];
                window.triggerSpecialEffect(randomEffect, 50, 1);
            }
    } else if (window.triggerConfetti) {
        // Fallback vanhaan systeemiin
        if (stats.isMilestone) window.triggerConfetti(200, 2);
        else window.triggerConfetti(50, 0.5);
    }
}

function initVisitorInputBindings() {
    ['vv-nickname', 'vv-from', 'vv-message'].forEach(id => {
        const el = document.getElementById(id);
        if (!el || el.dataset.enterBound) return;
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                window.handleVisitorSign();
            }
        });
        el.dataset.enterBound = '1';
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initVisitorInputBindings();
        initVisitorNicknameAssist();
        window.setVisitorLanguage(currentLang);
        if (typeof window.renderVisitorQuickActions === 'function') {
            window.renderVisitorQuickActions();
        }
        window.flushVisitorQueue(false);
    });
} else {
    initVisitorInputBindings();
    initVisitorNicknameAssist();
    window.setVisitorLanguage(currentLang);
    if (typeof window.renderVisitorQuickActions === 'function') {
        window.renderVisitorQuickActions();
    }
    window.flushVisitorQueue(false);
}

window.addEventListener('online', () => {
    window.flushVisitorQueue(true);
});

// Tämä funktio palauttaa kaiken ennalleen
function closeAndResetVisitorModal(goToGeo) {
    const modal = document.getElementById('user-profile-modal');
    if(!modal) return;
    window.visitorTestMode = false;
    detachVisitorLiveCounter();

    // 1. Piilotetaan modaali
    modal.style.display = 'none';

    // 2. Poistetaan luomamme Visitor Footer kokonaan
    const footer = document.getElementById('visitor-custom-footer');
    if (footer) footer.remove();

    // 3. Palautetaan alkuperäinen Admin "Sulje"-nappi
    const modalContent = modal.querySelector('.modal-content');
    const defaultClose = modalContent.querySelector('.btn-red');
    if (defaultClose) defaultClose.style.display = 'block';

    // 4. Tyhjennetään inputit seuraavaa varten
    ['vv-nickname', 'vv-from', 'vv-message'].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.value = "";
    });
    hideVisitorAutocomplete();
    hideDuplicatePanel();
    if (typeof window.renderVisitorQuickActions === 'function') {
        window.renderVisitorQuickActions();
    }

    // 5. Ohjaus tai fokusointi
    if (goToGeo) {
        if (typeof proceedToGeo === 'function') proceedToGeo();
    } else {
        setTimeout(() => { 
            const el = document.getElementById('vv-nickname');
            if(el) el.focus();
        }, 300);
    }
}
window.closeAndResetVisitorModal = closeAndResetVisitorModal;

// ===== PELIOHJAIN: RÄMPYTYSKISA =====
// Vieras lukee mode-tilaa ja players-solmua, kirjoittaa vain omaa pelaajanotaansa.
// Napautukset lasketaan paikallisesti ja synkataan throttlettuna (~5x/s).
var vvGame = {
    modeRef: null, playersRef: null, myRef: null,
    host: null, ev: null, mode: null, players: {},
    myKey: null, myNick: null, myTaps: 0, lastSent: -1, joined: false, myDone: false, myWins: 0,
    myReact: null, quiz: null, myAns: null, seenSelf: false,
    flushTimer: null, tickTimer: null, fullscreen: false
};
var VV_GAME_TARGET = (typeof MK_Config !== 'undefined' && MK_Config.GAME_TARGET_TAPS) || 200;

function vvGameAttach(host, eventId) {
    if (!host || !eventId || typeof firebase === 'undefined') return;
    if (vvGame.host === host && vvGame.ev === eventId && vvGame.modeRef) return; // jo kiinni
    vvGameDetach();
    vvGame.host = host;
    vvGame.ev = eventId;
    var base = 'miitit/' + host + '/game/' + eventId;
    try {
        vvGame.modeRef = firebase.database().ref(base + '/mode');
        vvGame.modeRef.on('value', function (s) { vvGameOnMode(s.val()); });
        vvGame.playersRef = firebase.database().ref(base + '/players');
        vvGame.playersRef.on('value', function (s) {
            vvGame.players = s.val() || {};
            // Isäntä poisti pelaajasolmun (peli lopetettiin tai vaihtui) →
            // oma liittyminen on vanhentunut, LIITY MUKAAN palaa näkyviin
            if (vvGame.joined && vvGame.myKey) {
                if (vvGame.players[vvGame.myKey]) {
                    vvGame.seenSelf = true;
                } else if (vvGame.seenSelf) {
                    vvGameResetJoin();
                }
            }
            vvGameRender();
        });
    } catch (e) { /* peliä ei pakoteta — virhe jätetään sivuun */ }
}

function vvGameDetach() {
    if (vvGame.modeRef) { try { vvGame.modeRef.off(); } catch (e) {} vvGame.modeRef = null; }
    if (vvGame.playersRef) { try { vvGame.playersRef.off(); } catch (e) {} vvGame.playersRef = null; }
    if (vvGame.flushTimer) { clearInterval(vvGame.flushTimer); vvGame.flushTimer = null; }
    if (vvGame.tickTimer) { clearInterval(vvGame.tickTimer); vvGame.tickTimer = null; }
    if (vvGame.myRef) {
        try { vvGame.myRef.onDisconnect().cancel(); vvGame.myRef.remove(); } catch (e) {}
        vvGame.myRef = null;
    }
    vvGame.host = null; vvGame.ev = null; vvGame.mode = null; vvGame.players = {};
    vvGame.myKey = null; vvGame.myNick = null; vvGame.myTaps = 0; vvGame.lastSent = -1; vvGame.joined = false;
    vvGame.myDone = false; vvGame.myWins = 0; vvGame.myReact = null;
    vvGame.quiz = null; vvGame.myAns = null; vvGame.seenSelf = false;
    vvGame.fullscreen = false; vvGame.resumeNick = null;
    var el = document.getElementById('vv-game');
    if (el) el.style.display = 'none';
}

// Oman liittymisen nollaus — peli vaihtui tai pelaajanote poistui kannasta.
// Kutsuttaessa pelaaja palaa "LIITY MUKAAN" -tilaan.
function vvGameResetJoin() {
    if (vvGame.myRef) {
        try { vvGame.myRef.onDisconnect().cancel(); vvGame.myRef.remove(); } catch (e) {}
        vvGame.myRef = null;
    }
    vvGame.joined = false;
    vvGame.seenSelf = false;
    vvGame.myTaps = 0;
    vvGame.myReact = null;
    vvGame.myAns = null;
    vvGame.myDone = false;
    vvGame.lastSent = -1;
    var el = document.getElementById('vv-game');
    if (el) el.dataset.sig = '';
}

function vvGameOnMode(m) {
    var prevSt = vvGame.mode ? vvGame.mode.st : null;
    var prevQ = vvGame.mode ? vvGame.mode.q : null;
    var prevG = vvGame.mode ? vvGame.mode.g : null;
    // Reagoidaan vain tunnettuihin pelityyppeihin — muut ohittuvat
    // (mahdollistaa tulevien pelien rinnakkaisuuden samassa game-solmussa)
    vvGame.mode = (m && m.st && m.st !== 'off' && (!m.g || m.g === 'rampyt' || m.g === 'sahkottaja' || m.g === 'quiz')) ? m : null;
    // Pelityyppi vaihtui → edellisen pelin liittyminen nollautuu
    if (vvGame.mode && vvGame.joined && prevG && prevG !== vvGame.mode.g) vvGameResetJoin();
    if (vvGame.mode && vvGame.mode.g === 'quiz') {
        if (!vvGame.quiz) vvQuizFetch();
        // uusi kysymys → vastauslukko auki
        if (vvGame.mode.st === 'ask' && (prevSt !== 'ask' || prevQ !== vvGame.mode.q)) vvGame.myAns = null;
    }
    if (vvGame.mode && vvGame.mode.st === 'count' && prevSt !== 'count') {
        // uusi kierros alkamassa — nollataan oma tila + kannan kentät
        vvGame.myTaps = 0;
        vvGame.myDone = false;
        vvGame.myReact = null;
        vvGame.myAns = null;
        vvGame.lastSent = -1;
        if (vvGame.myRef) vvGame.myRef.update({ taps: 0, done: null, react: null, ans: null, ats: null }).catch(function () {});
        if (!vvGame.flushTimer) vvGameStartFlush();
    }
    if (vvGame.mode && vvGame.mode.st === 'podium' && vvGame.joined) vvGameFetchWins();
    if (vvGame.mode && !vvGame.tickTimer) {
        vvGame.tickTimer = setInterval(vvGameRender, 500);
    }
    vvGameRender();
}

function vvGameMyNick() {
    var inp = document.getElementById('vv-nickname');
    var nick = inp && inp.value ? inp.value.trim() : '';
    if (!nick) {
        try { nick = (getSavedVisitorProfile().nickname || '').trim(); } catch (e) {}
    }
    return nick;
}

// Avaa vieraan tilastomodaali olemassa olevalle nimimerkille — käytetään
// kun vieras palaa QR:lla eikä uutta kirjausta tehdä.
async function vvOpenStatsForNick(nick) {
    var targetHost = window.currentVisitorTargetUid || vvGame.host;
    var eventId = window.currentEventId || vvGame.ev;
    if (!targetHost || !eventId || !nick) return;
    var loadOverlay = document.getElementById('loading-overlay');
    if (loadOverlay) loadOverlay.style.display = 'flex';
    try {
        var result = await computeVisitorStats(targetHost, eventId, nick);
        if (loadOverlay) loadOverlay.style.display = 'none';
        showVisitorModalWithLang(nick, result.userHistory, result.stats);
    } catch (e) {
        if (loadOverlay) loadOverlay.style.display = 'none';
    }
}

// Automaattinen liittyminen tunnetulla nimimerkillä — kutsutaan kun vieras
// palaa QR:lla eikä tarvitse erikseen painaa LIITY MUKAAN -nappia.
function vvGameAutoJoin(nick) {
    if (!vvGame.mode || !vvGame.ev || vvGame.joined || !nick) return;
    vvGame.resumeNick = nick; // X-sulkeuduttua avataan tilastot tälle nimelle
    vvGame.myKey = mkNickKey(normalizeNickname(nick));
    var ref = firebase.database().ref('miitit/' + vvGame.host + '/game/' + vvGame.ev + '/players/' + vvGame.myKey);
    vvGame.myRef = ref;
    vvGame.joined = true;
    vvGame.myTaps = 0;
    vvGame.myReact = null;
    vvGame.myAns = null;
    vvGame.lastSent = -1;
    vvGame.myNick = nick.slice(0, 40);
    ref.set({ nick: nick.slice(0, 40), taps: 0, joined: Date.now() }).catch(function () {});
    try { ref.onDisconnect().remove(); } catch (e) {}
    vvGameStartFlush();
    vvGameFetchWins();
}

// Oman voittohistorian haku — "olet voittanut jo X kierrosta" -näyttö
function vvGameFetchWins() {
    if (!vvGame.host || !vvGame.ev || !vvGame.myKey) return;
    firebase.database().ref('miitit/' + vvGame.host + '/game/' + vvGame.ev + '/wins/' + vvGame.myKey)
        .once('value').then(function (s) {
            var w = s.val();
            vvGame.myWins = (w && typeof w.w === 'number') ? w.w : 0;
            vvGameRender();
        }).catch(function () {});
}

// Kokonäytön pelitila päälle/pois (paluuskannaus tai liittyminen)
function vvGameFullscreen(on) {
    vvGame.fullscreen = !!on;
    var el = document.getElementById('vv-game');
    if (el) el.dataset.sig = ''; // pakota uudelleenrakennus
    vvGameRender();
    // Suljettaessa avataan tilastot — käyttäjä pääsee aina niihin takaisin
    if (!on && vvGame.resumeNick) {
        var nick = vvGame.resumeNick;
        vvGame.resumeNick = null;
        vvOpenStatsForNick(nick);
    }
}

function vvGameJoin() {
    var nick = vvGameMyNick();
    if (!nick) {
        var inp = document.getElementById('vv-nickname');
        if (inp) { inp.focus(); }
        var el = document.getElementById('vv-game');
        if (el) el.innerHTML = '<div class="vvg-sub">✍️ Kirjoita ensin nimimerkkisi vieraskirjaan, sitten voit liittyä peliin!</div>';
        setTimeout(vvGameRender, 2500);
        return;
    }
    vvGame.myKey = mkNickKey(normalizeNickname(nick));
    var ref = firebase.database().ref('miitit/' + vvGame.host + '/game/' + vvGame.ev + '/players/' + vvGame.myKey);
    vvGame.myRef = ref;
    vvGame.joined = true;
    vvGame.myTaps = 0;
    vvGame.myReact = null;
    vvGame.myAns = null;
    vvGame.lastSent = -1;
    vvGame.myNick = nick.slice(0, 40);
    ref.set({ nick: nick.slice(0, 40), taps: 0, joined: Date.now() }).catch(function () {});
    try { ref.onDisconnect().remove(); } catch (e) {}
    vvGameStartFlush();
    vvGameFetchWins();
    vvGameRender();
}

function vvGameStartFlush() {
    if (vvGame.flushTimer) return;
    vvGame.flushTimer = setInterval(function () {
        if (vvGame.myRef && vvGame.myTaps !== vvGame.lastSent) {
            var t = vvGame.myTaps;
            vvGame.lastSent = t;
            // nick mukana joka synkkauksessa — jos onDisconnect poisti noden
            // (yhteyskatko + paluu), update luo sen uudelleen TÄYDELLISENÄ
            vvGame.myRef.update({ nick: vvGame.myNick, taps: t }).catch(function () {});
        }
    }, 180);
}

function vvGameTap() {
    if (vvGame.mode && vvGame.mode.g === 'sahkottaja') { vvSahTap(); return; }
    if (!vvGame.joined || !vvGame.mode || vvGame.mode.st !== 'run' || vvGame.myDone) return;
    vvGame.myTaps++;
    if (vvGame.myTaps >= VV_GAME_TARGET) {
        // MAALI! Lukitaan aikaleima — ensimmäinen tavoitteeseen voittaa
        vvGame.myDone = true;
        vvGame.myTaps = VV_GAME_TARGET;
        if (vvGame.myRef) {
            vvGame.lastSent = VV_GAME_TARGET;
            vvGame.myRef.update({ nick: vvGame.myNick, taps: VV_GAME_TARGET, done: Date.now() }).catch(function () {});
        }
        try { navigator.vibrate([80, 50, 120]); } catch (e) {}
        vvGameRender();
        return;
    }
    try { navigator.vibrate(8); } catch (e) {}
    var el = document.getElementById('vvg-taps');
    if (el) el.innerText = vvGame.myTaps;
    var btn = document.getElementById('vvg-tap');
    if (btn) { btn.classList.remove('vvg-tap-pop'); void btn.offsetWidth; btn.classList.add('vvg-tap-pop'); }
}

function vvGameMyRank() {
    var keys = Object.keys(vvGame.players).sort(function (a, b) {
        return (Number(vvGame.players[b].taps) || 0) - (Number(vvGame.players[a].taps) || 0);
    });
    var i = keys.indexOf(vvGame.myKey);
    return i < 0 ? '-' : (i + 1) + '.';
}

function vvGameRender() {
    var el = document.getElementById('vv-game');
    if (!el) return;
    // Sijoitus: kun tilastomodaali (user-profile-modal) on auki, peliohjain
    // siirretään modaalin yläreunaan — muuten se on kiinteä alapalkki.
    var modal = document.getElementById('user-profile-modal');
    var slot = document.getElementById('vv-game-slot');
    var modalOpen = modal && modal.style.display === 'block';
    if (modalOpen && slot && el.parentNode !== slot) {
        slot.appendChild(el);
        el.dataset.sig = ''; // pakota uudelleenrakennus uuteen sijaintiin
    } else if (!modalOpen && el.parentNode !== document.body) {
        document.body.appendChild(el);
        el.dataset.sig = '';
    }
    var m = vvGame.mode;
    if (!m || !vvGame.ev) { el.style.display = 'none'; return; }
    var atBody = el.parentNode === document.body;
    // Kirjautumissivulla peliä EI näytetä — ohjain tulee vain tilastomodaaliin
    // tai kokonäytön tilassa (paluuskannaus / liittynyt pelaaja)
    if (atBody && !vvGame.fullscreen) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    // Kokonäytön pelitila vain body-tasolla (modaalin sisällä virtaa normaalisti)
    el.classList.toggle('vvg-full', !!(vvGame.fullscreen && atBody));
    // Sig-vartija: layout rakennetaan vain kun tila/kierros/liittyminen muuttuu —
    // napit eivät saa kadota sormen alta 500ms tickin takia
    var count = Object.keys(vvGame.players).length;
    var isSah = m.g === 'sahkottaja';
    var isQuiz = m.g === 'quiz';
    var sahFired = isSah && m.st === 'run' && Date.now() >= (m.fire || Infinity);
    // run-tilassa count ei ole osa sigiä — NAPAUTA-nappi ei saa kadota sormen alta
    // (sähköttäjässä nappi muuttuu signaalin mukaan, joten se kuuluu sigiin)
    var sig = [m.g || '', m.st, m.round || '', m.th || '', m.q !== undefined ? m.q : '',
        vvGame.joined, vvGame.myDone, vvGame.myAns === null ? '-' : vvGame.myAns,
        vvGame.myReact === null ? '-' : vvGame.myReact, sahFired ? 'F' : '',
        (m.st === 'run' && !isSah) ? '' : count].join('|');
    if (el.dataset.sig === sig) { vvGameUpdateFields(); return; }
    el.dataset.sig = sig;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var th = (typeof mkGameTheme === 'function') ? mkGameTheme(m.th) : { icon: '🏁', title: 'RÄMPYTYSKISA', verb: 'NAPAUTA!', unit: 'napautusta' };

    if (isSah) { vvSahRender(el, m, count, esc, sahFired); }
    else if (isQuiz) { vvQuizRender(el, m, count, esc); }
    else if (m.st === 'lobby') {
        el.innerHTML = vvGame.joined
            ? '<div class="vvg-title">' + th.icon + ' ' + esc(th.title) + '</div><div class="vvg-sub">Olet mukana! (' + count + ' pelaajaa) — odotetaan lähtöä…</div>' +
                (vvGame.myWins > 0 ? '<div class="vvg-wins">⭐ Sinulla on jo ' + vvGame.myWins + ' voitto' + (vvGame.myWins > 1 ? 'a' : '') + '!</div>' : '')
            : '<div class="vvg-title">' + th.icon + ' PELI KÄYNNISSÄ!</div><div class="vvg-sub">' + esc(th.title) + ' — ensimmäinen ' + VV_GAME_TARGET + ' ' + esc(th.unit) + ':een voittaa!</div><button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>';
    } else if (m.st === 'count') {
        var n = Math.max(1, Math.ceil(((m.end || 0) - Date.now()) / 1000));
        el.innerHTML = '<div class="vvg-title">' + th.icon + ' VALMISTAUDU…</div><div class="vvg-count" id="vvg-cnum">' + n + '</div>' +
            (vvGame.joined ? '' : '<div class="vvg-sub">Et ole mukana tällä kierroksella — liity ja pääset seuraavaan!</div><button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>');
    } else if (m.st === 'run') {
        if (!vvGame.joined) {
            el.innerHTML = '<div class="vvg-title">' + th.icon + ' Kierros käynnissä!</div><div class="vvg-sub">Liity nyt niin pääset seuraavaan kierrokseen!</div><button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>';
        } else {
            // NAPAUTA-nappia EI saa rakentaa uudelleen joka päivityksellä —
            // napin alla oleva sormi menettäisi osumia. Rakennetaan layout kerran
            // ja päivitetään vain tekstikentät.
            if (!document.getElementById('vvg-tap') && !document.getElementById('vvg-done')) {
                el.innerHTML = '<div class="vvg-hud"><span class="vvg-rank" id="vvg-rank"></span><span class="vvg-time" id="vvg-time"></span><span class="vvg-taps"><span id="vvg-taps">' + vvGame.myTaps + '</span> / ' + VV_GAME_TARGET + '</span></div>' +
                    (vvGame.myDone
                        ? '<div class="vvg-done" id="vvg-done">🏁 MAALI!</div><div class="vvg-sub">Odotetaan muita maaliin…</div>'
                        : '<button id="vvg-tap" class="vvg-tap" onclick="vvGameTap()">' + esc(th.verb) + '</button>');
            }
            var left = Math.max(0, Math.ceil(((m.end || 0) - Date.now()) / 1000));
            var timeEl = document.getElementById('vvg-time');
            if (timeEl) timeEl.innerText = left + ' s';
            var rankEl = document.getElementById('vvg-rank');
            if (rankEl) rankEl.innerText = vvGameMyRank();
        }
    } else if (m.st === 'podium') {
        var keys = Object.keys(vvGame.players).sort(function (a, b) {
            return (Number(vvGame.players[b].taps) || 0) - (Number(vvGame.players[a].taps) || 0);
        }).slice(0, 3);
        var medals = ['🥇', '🥈', '🥉'];
        var rows = keys.map(function (k, i) {
            var p = vvGame.players[k] || {};
            return '<div class="vvg-prow">' + medals[i] + ' ' + esc(String(p.nick || '?').slice(0, 20)) + ' — ' + (Number(p.taps) || 0) + '</div>';
        }).join('');
        el.innerHTML = '<div class="vvg-title">' + th.icon + ' TULOKSET</div><div class="vvg-podium">' + rows + '</div>' +
            (vvGame.joined
                ? '<div class="vvg-sub">Sinun sijoituksesi: ' + vvGameMyRank() + ' — ' + vvGame.myTaps + ' ' + esc(th.unit) + '</div>' +
                    (vvGame.myWins > 0 ? '<div class="vvg-wins">⭐ Voittoja: ' + vvGame.myWins + '</div>' : '') +
                    '<div class="vvg-sub">Seuraava kierros pian…</div>'
                : '<button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY SEURAAVAAN KIERROKSEEN</button>');
    }
    // Kokonäytössä pieni sulje-ruksi — paluu normaaliin vierasnäkymään
    if (vvGame.fullscreen && el.parentNode === document.body && !el.querySelector('.vvg-close')) {
        el.insertAdjacentHTML('afterbegin', '<div class="vvg-close" onclick="vvGameFullscreen(false)">✕</div>');
    }
}

// ===== SÄHKÖTTÄJÄ: reaktiopeli =====
// Ennen fire-aikaa painallus = varaslähtö (react:-1), sen jälkeen = reaktioaika ms

function vvSahTap() {
    if (!vvGame.joined || !vvGame.mode || vvGame.mode.st !== 'run') return;
    if (vvGame.myReact !== null) return; // vain yksi yritys per kierros
    var r = Date.now() - (vvGame.mode.fire || 0);
    if (r < 0) {
        vvGame.myReact = -1;
        if (vvGame.myRef) vvGame.myRef.update({ nick: vvGame.myNick, react: -1 }).catch(function () {});
        try { navigator.vibrate([60, 60, 60]); } catch (e) {}
    } else {
        vvGame.myReact = Math.min(60000, r);
        if (vvGame.myRef) vvGame.myRef.update({ nick: vvGame.myNick, react: vvGame.myReact }).catch(function () {});
        try { navigator.vibrate(70); } catch (e) {}
    }
    var el = document.getElementById('vv-game');
    if (el) el.dataset.sig = '';
    vvGameRender();
}

function vvSahRank() {
    var keys = Object.keys(vvGame.players).sort(function (a, b) {
        var av = vvGame.players[a].react, bv = vvGame.players[b].react;
        var an = (av === undefined || av === null || av < 0) ? Infinity : av;
        var bn = (bv === undefined || bv === null || bv < 0) ? Infinity : bv;
        return an - bn;
    });
    var i = keys.indexOf(vvGame.myKey);
    return i < 0 ? '-' : (i + 1) + '.';
}

function vvSahRender(el, m, count, esc, fired) {
    if (m.st === 'lobby') {
        el.innerHTML = vvGame.joined
            ? '<div class="vvg-title">📡 SÄHKÖTTÄJÄ</div><div class="vvg-sub">Olet mukana! (' + count + ' pelaajaa) — odota signaalia…</div>' +
                (vvGame.myWins > 0 ? '<div class="vvg-wins">⭐ Sinulla on jo ' + vvGame.myWins + ' voitto' + (vvGame.myWins > 1 ? 'a' : '') + '!</div>' : '')
            : '<div class="vvg-title">📡 PELI KÄYNNISSÄ!</div><div class="vvg-sub">Sähköttäjä — paina NYT heti kun signaali syttyy. Varaslähtö hylätään!</div><button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>';
    } else if (m.st === 'count') {
        var n = Math.max(1, Math.ceil(((m.end || 0) - Date.now()) / 1000));
        el.innerHTML = '<div class="vvg-title">📡 VALMISTAUDU…</div><div class="vvg-count" id="vvg-cnum">' + n + '</div>' +
            '<div class="vvg-sub">Älä paina ennen signaalia!</div>' +
            (vvGame.joined ? '' : '<button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>');
    } else if (m.st === 'run') {
        if (!vvGame.joined) {
            el.innerHTML = '<div class="vvg-title">📡 Kierros käynnissä!</div><div class="vvg-sub">Liity nyt niin pääset seuraavaan kierrokseen!</div><button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>';
        } else if (vvGame.myReact !== null && vvGame.myReact >= 0) {
            el.innerHTML = '<div class="vvg-title">📡 SÄHKÖTTÄJÄ</div><div class="vvg-react">⚡ ' + vvGame.myReact + ' ms</div><div class="vvg-sub">Odotetaan muita…</div>';
        } else if (vvGame.myReact === -1) {
            el.innerHTML = '<div class="vvg-title">📡 SÄHKÖTTÄJÄ</div><div class="vvg-foul">⚠️ VARASLÄHTÖ!</div><div class="vvg-sub">Painoit ennen signaalia — ei tulosta tällä kierroksella.</div>';
        } else if (fired) {
            el.innerHTML = '<div class="vvg-title">📡 SÄHKÖTTÄJÄ</div><button id="vvg-tap" class="vvg-tap vvg-tap-fire" onclick="vvGameTap()">⚡ NYT!</button>';
        } else {
            el.innerHTML = '<div class="vvg-title">📡 SÄHKÖTTÄJÄ</div><button id="vvg-tap" class="vvg-tap vvg-tap-wait" onclick="vvGameTap()">🔴 ODOTA…</button>';
        }
    } else if (m.st === 'podium') {
        var keys = Object.keys(vvGame.players).sort(function (a, b) {
            var av = vvGame.players[a].react, bv = vvGame.players[b].react;
            var an = (av === undefined || av === null || av < 0) ? Infinity : av;
            var bn = (bv === undefined || bv === null || bv < 0) ? Infinity : bv;
            return an - bn;
        }).slice(0, 3);
        var medals = ['🥇', '🥈', '🥉'];
        var rows = keys.map(function (k, i) {
            var p = vvGame.players[k] || {};
            var v = p.react;
            var st = (v === undefined || v === null) ? '—' : (v < 0 ? '⚠️' : v + ' ms');
            return '<div class="vvg-prow">' + medals[i] + ' ' + esc(String(p.nick || '?').slice(0, 20)) + ' — ' + st + '</div>';
        }).join('');
        var mySt = vvGame.myReact === null ? '—' : (vvGame.myReact < 0 ? 'varaslähtö' : vvGame.myReact + ' ms');
        el.innerHTML = '<div class="vvg-title">📡 TULOKSET</div><div class="vvg-podium">' + rows + '</div>' +
            (vvGame.joined
                ? '<div class="vvg-sub">Sinun sijoituksesi: ' + vvSahRank() + ' — ' + mySt + '</div>' +
                    (vvGame.myWins > 0 ? '<div class="vvg-wins">⭐ Voittoja: ' + vvGame.myWins + '</div>' : '') +
                    '<div class="vvg-sub">Seuraava kierros pian…</div>'
                : '<button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY SEURAAVAAN KIERROKSEEN</button>');
    }
}

// ===== TIETOVISA =====
// Seinä esittää kysymyksen, vieras valitsee A/B/C — kirjoitus vain kerran.

function vvQuizFetch() {
    if (!vvGame.host || !vvGame.ev) return;
    firebase.database().ref('miitit/' + vvGame.host + '/game/' + vvGame.ev + '/quiz')
        .once('value').then(function (s) {
            var arr = [];
            s.forEach(function (c) {
                var v = c.val();
                if (v && v.q && v.a && v.a.length >= 3) {
                    arr.push({ q: String(v.q), a: v.a.slice(0, 3).map(String), c: Math.min(2, Math.max(0, Number(v.c) || 0)) });
                }
            });
            vvGame.quiz = arr;
            vvGameRender();
        }).catch(function () {});
}

function vvQuizAnswer(i) {
    if (!vvGame.joined || !vvGame.mode || vvGame.mode.g !== 'quiz') return;
    if (vvGame.mode.st !== 'ask' || vvGame.myAns !== null) return;
    vvGame.myAns = i;
    if (vvGame.myRef) {
        vvGame.myRef.update({ nick: vvGame.myNick, ans: i, ats: Date.now() }).catch(function () {});
    }
    try { navigator.vibrate(50); } catch (e) {}
    var el = document.getElementById('vv-game');
    if (el) el.dataset.sig = '';
    vvGameRender();
}

function vvQuizMyScore() {
    var p = vvGame.players[vvGame.myKey];
    return p && p.score !== undefined ? Number(p.score) : 0;
}

function vvQuizMyGain() {
    var p = vvGame.players[vvGame.myKey];
    return p && p.gain !== undefined ? Number(p.gain) : 0;
}

function vvQuizRank() {
    var keys = Object.keys(vvGame.players).sort(function (a, b) {
        return (Number(vvGame.players[b].score) || 0) - (Number(vvGame.players[a].score) || 0);
    });
    var i = keys.indexOf(vvGame.myKey);
    return i < 0 ? '-' : (i + 1) + '.';
}

function vvQuizRender(el, m, count, esc) {
    var quiz = vvGame.quiz || [];
    var letters = ['A', 'B', 'C'];
    if (m.st === 'lobby') {
        el.innerHTML = vvGame.joined
            ? '<div class="vvg-title">🧠 TIETOVISA</div><div class="vvg-sub">Olet mukana! (' + count + ' pelaajaa) — visa alkaa pian…</div>' +
                (vvGame.myWins > 0 ? '<div class="vvg-wins">⭐ Sinulla on jo ' + vvGame.myWins + ' voitto' + (vvGame.myWins > 1 ? 'a' : '') + '!</div>' : '')
            : '<div class="vvg-title">🧠 PELI KÄYNNISSÄ!</div><div class="vvg-sub">Tietovisa — vastaa oikein ja nopeasti, niin saat eniten pisteitä!</div><button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>';
    } else if (m.st === 'count') {
        var n = Math.max(1, Math.ceil(((m.end || 0) - Date.now()) / 1000));
        el.innerHTML = '<div class="vvg-title">🧠 VISA ALKAA…</div><div class="vvg-count" id="vvg-cnum">' + n + '</div>' +
            (vvGame.joined ? '' : '<button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>');
    } else if (m.st === 'ask') {
        var q = quiz[m.q || 0] || { q: '…', a: [], c: 0 };
        if (!vvGame.joined) {
            el.innerHTML = '<div class="vvg-title">🧠 Visa käynnissä!</div><div class="vvg-sub">Liity nyt niin pääset mukaan seuraavaan kysymykseen!</div><button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>';
        } else if (vvGame.myAns !== null) {
            el.innerHTML = '<div class="vvg-title">🧠 TIETOVISA</div><div class="vvg-hud"><span class="vvg-time" id="vvg-time"></span></div>' +
                '<div class="vvg-q">' + esc(q.q) + '</div>' +
                '<div class="vvg-sub">Vastauksesi: ' + letters[vvGame.myAns] + ' — odotetaan tulosta…</div>';
        } else {
            el.innerHTML = '<div class="vvg-title">🧠 TIETOVISA</div><div class="vvg-hud"><span class="vvg-time" id="vvg-time"></span></div>' +
                '<div class="vvg-q">' + esc(q.q) + '</div>' +
                '<div class="vvg-opts">' + q.a.map(function (a, i) {
                    return '<button class="vvg-opt" onclick="vvQuizAnswer(' + i + ')"><span class="vvg-letter">' + letters[i] + '</span>' + esc(a) + '</button>';
                }).join('') + '</div>';
        }
    } else if (m.st === 'reveal') {
        var rq = quiz[m.q || 0] || { q: '…', a: [], c: 0 };
        var myGain = vvQuizMyGain();
        var verdict = vvGame.myAns === null
            ? '<div class="vvg-sub">Et vastannut tähän kysymykseen.</div>'
            : (myGain > 0
                ? '<div class="vvg-react">✅ +' + myGain + ' p</div>'
                : '<div class="vvg-foul">❌ Väärin</div>');
        el.innerHTML = '<div class="vvg-title">🧠 TIETOVISA</div><div class="vvg-q">' + esc(rq.q) + '</div>' +
            '<div class="vvg-sub">Oikein: ' + letters[rq.c] + ' — ' + esc(rq.a[rq.c] || '') + '</div>' +
            verdict +
            '<div class="vvg-sub">Pisteesi yhteensä: ' + vvQuizMyScore() + ' p · Sija ' + vvQuizRank() + '</div>';
    } else if (m.st === 'podium') {
        var keys = Object.keys(vvGame.players).sort(function (a, b) {
            return (Number(vvGame.players[b].score) || 0) - (Number(vvGame.players[a].score) || 0);
        }).slice(0, 3);
        var medals = ['🥇', '🥈', '🥉'];
        var rows = keys.map(function (k, i) {
            var p = vvGame.players[k] || {};
            return '<div class="vvg-prow">' + medals[i] + ' ' + esc(String(p.nick || '?').slice(0, 20)) + ' — ' + (Number(p.score) || 0) + ' p</div>';
        }).join('');
        el.innerHTML = '<div class="vvg-title">🧠 TULOKSET</div><div class="vvg-podium">' + rows + '</div>' +
            (vvGame.joined
                ? '<div class="vvg-sub">Sinun sijoituksesi: ' + vvQuizRank() + ' — ' + vvQuizMyScore() + ' p</div>' +
                    (vvGame.myWins > 0 ? '<div class="vvg-wins">⭐ Voittoja: ' + vvGame.myWins + '</div>' : '') +
                    '<div class="vvg-sub">Katso seinää — peli jatkuu pian…</div>'
                : '<button class="vvg-btn vvg-join" onclick="vvGameJoin()">🎮 LIITY MUKAAN</button>');
    }
}

// Kevyt kenttäpäivitys sig-tilan pysyessä — countdown, kello ja sija elävät
// ilman että nappeja rakennetaan uudelleen
function vvGameUpdateFields() {
    var m = vvGame.mode;
    if (!m) return;
    if (m.st === 'ask') {
        var tEl = document.getElementById('vvg-time');
        if (tEl) tEl.innerText = '⏱ ' + Math.max(0, Math.ceil(((m.end || 0) - Date.now()) / 1000)) + ' s';
        return;
    }
    if (m.st === 'count') {
        var el = document.getElementById('vvg-cnum');
        if (el) el.innerText = Math.max(1, Math.ceil(((m.end || 0) - Date.now()) / 1000));
    } else if (m.st === 'run' && vvGame.joined) {
        var timeEl = document.getElementById('vvg-time');
        if (timeEl) timeEl.innerText = Math.max(0, Math.ceil(((m.end || 0) - Date.now()) / 1000)) + ' s';
        var rankEl = document.getElementById('vvg-rank');
        if (rankEl) rankEl.innerText = vvGameMyRank();
    }
}

window.vvGameAttach = vvGameAttach;
window.vvGameJoin = vvGameJoin;
window.vvGameTap = vvGameTap;
window.vvQuizAnswer = vvQuizAnswer;
window.vvGameFullscreen = vvGameFullscreen;
