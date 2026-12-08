// lang-config.js  -  English (en) and Setswana (tn) text for every page.
// NOTE: Setswana was written as a best effort. Please have a Setswana speaker
// review it before a public launch (edit the "tn" block below).
// Use {name} placeholders for values filled in by the code.

const translations = {
  en: {
    // splash + nav + footer
    tagline: 'Connecting Cities', byCityBus: 'By City Bus', chooseLanguage: 'Choose your language',
    navRoutes: 'Routes', navFleet: 'Fleet & Comfort', navBook: 'Book a Bus', navTickets: 'My Tickets', navContact: 'Depot & Contact', bookNow: 'Book Now',
    footAbout: 'Intercity & cross-border coach operations across Gaborone, Francistown, and Maun.', footLinks: 'QUICK LINKS', footRoutes: 'Routes & Schedules',
    footDesks: 'DEPOT & RANK DESKS', deskGabName: 'Gaborone Station Bay 4', deskFtwName: 'Francistown Rank Office 2', rights: 'ALL RIGHTS RESERVED.', footPowered: 'BOOKING POWERED BY BOTSQUICK • BWP FARES',
    // home
    heroTag: '00 / INTERCITY & CROSS-BORDER CORRIDORS', heroT1: 'Connecting', heroT2: 'cities',
    heroLead: 'Scheduled long-distance coach travel across Gaborone, Francistown, Maun and more. Reserved seating, air-conditioned cabins and punctual departures.',
    exploreBoth: 'Explore Routes & Fleet', strip1s: 'Daily Express Departures', strip2s: 'Long-Haul Comfort', strip3t: 'PAY ONLINE OR AT RANK', strip3s: 'Mobile Money, Card & Cash Reservation',
    hl0t: 'BUILT FOR THE LONG CORRIDOR', hl0x: 'Our intercity fleet is built for long-distance precision across Gaborone, Francistown and Maun. Every coach combines climate control, a quiet cabin and disciplined depot maintenance for punctual arrivals.',
    hl1t: '65 NUMBERED SEATS', hl1x: 'Reclining seats in a comfortable 2+3 layout with generous highway legroom. Pick your exact seat when you book.',
    hl2t: 'CONNECTED & CHARGED', hl2x: 'Onboard corridor Wi-Fi and USB charging points so you stay online and powered from departure to arrival.',
    hl3t: 'TAGGED CARGO BAYS', hl3x: 'Dedicated under-floor hold with numbered baggage checks at every terminal.', discover: 'Discover',
    aboutTag: 'ABOUT US', aboutT1: 'PRECISION INTERCITY', aboutT2: 'TRAVEL',
    aboutText: 'City Bus Coaches operates scheduled long-distance and cross-border coach services connecting Gaborone, Francistown, Maun and regional hubs. Built on punctual departures, clear BWP fares and direct booking without app friction, our team runs every corridor like a precision rail timetable.',
    m1: 'DAILY CORRIDORS', m2: 'RESERVED SEATING', m3: 'CHECK-IN WINDOW',
    coreTag: 'DAILY SCHEDULED CORRIDORS', coreTitle: 'CORE ROUTES & DEPARTURE WINDOWS', viewTimetable: 'VIEW FULL TIMETABLE',
    colCorridor: 'CORRIDOR', colDepartures: 'DAILY DEPARTURES', colStops: 'KEY STOPS', colFare: 'FROM FARE', colBooking: 'BOOKING',
    corr1Sub: 'Direct A1 Highway Express', corr1Stops: 'Mahalapye, Palapye, Serule', corr2Sub: 'Long-Haul Northern Corridor', corr2Stops: 'Jwaneng, Kang, Ghanzi (Rest Stops)',
    corr3Sub: 'Regional Connecting Link', corr3Stops: 'Nata, Gweta, Motopi',
    svcTag: 'CROSS-BORDER & FREIGHT OPERATIONS', svcTitle: 'OUR SERVICES', svcAside: 'Daily cross-border passenger coaches and dedicated parcel & document transport linking Botswana and Zimbabwe.',
    svc1k: 'PASSENGER TRAVEL', svc1lead: 'Scheduled daily cross-border departures with Wi-Fi onboard and dedicated luggage trailer capacity.',
    svc1a: 'Departs Mogoditshane @ 21:00 (9 PM)', svc1b: 'Departs Harare Roadport @ 06:00 (6 AM)', svc1c: 'BULAWAYO OFFICE', svc1d: 'Coaches depart daily at 12:30 PM',
    svc2k: 'PARCEL & CARGO', svc2t: 'DOCUMENT & PARCEL TRANSPORT', svc2lead: 'Need to send an important document, parcel or package? Our reliable service makes sure items arrive safely and on time. Visit our offices for pricing.',
    svc2a: 'BOTSWANA DEPOT', svc2b: 'DISPATCH DESK', ctaTitle: 'READY TO TRAVEL?', ctaText: 'Choose your route, pick your seat and get your ticket in minutes.',
    // routes / fleet / contact pages
    routesTag: '02 / INTERCITY & CROSS-BORDER CORRIDORS', routesTitle: 'ROUTES & SCHEDULES', routesLead: 'Scheduled corridors with clear departure windows, key stops and transparent BWP fares.',
    fleetTag: '03 / FLEET SPECIFICATIONS BY CLASS', fleetTitle: 'FLEET & COMFORT', fleetLead: "Coach classes, cabin systems and operating specifications built for Botswana's long-distance corridors.",
    engTag: 'ENGINEERING & CABIN', engTitle: 'BUILT FOR HIGHWAY ENDURANCE', engAside: 'Every coach is maintained at our central depot for a quiet cabin, reliable climate control and punctual arrivals.',
    tiersTag: 'FLEET SPECIFICATIONS BY CLASS', tiersTitle: 'COACH & SERVICE TIERS', tiersAside: 'A clear comparison of seating, luggage and onboard systems.',
    class1: 'CLASS 01 • FLAGSHIP', class1n: 'EXPRESS COACH', class1a: '2+3 Reclining • 65 seats', class1b: '20 kg Hold + 7 kg', class1c: 'Wi-Fi, AC & USB Ports',
    class2: 'CLASS 02', class2n: 'GROUP / CHARTER SERVICE', class2a: '44–65 Passengers', class2b: 'Custom Route', class2c: 'Full Under-Floor',
    kSeating: 'SEATING', kLuggage: 'LUGGAGE', kAmen: 'AMENITIES', kCap: 'CAPACITY', kDispatch: 'DISPATCH', kCargo: 'CARGO BAY',
    opsTag: 'OPERATIONAL LEDGER', specsTitle: 'TECHNICAL SPECIFICATIONS',
    spec1k: 'SEATING CONFIGURATION', spec1v: '65 numbered seats in a 2+3 layout with seat reservation',
    spec2k: 'LUGGAGE ALLOWANCE PER TICKET', spec2v: '20 kg tagged under-floor hold plus 1 cabin bag up to 7 kg',
    spec3k: 'BOARDING & CHECK-IN WINDOW', spec3v: 'Check-in opens 45 min prior; boarding gates close strictly 15 min before departure',
    spec4k: 'ONBOARD AMENITIES', spec4v: 'Air conditioning, corridor Wi-Fi, individual USB charging points',
    spec5k: 'PAYMENT METHODS SUPPORTED', spec5v: 'Orange Money, MyZaka, Smega, Debit/Credit Card, or Pay at Rank / Office',
    spec6k: 'SUPPORT & GARAGE DESK', spec6v: 'Gaborone Main Bus Rank Bay 4 • +267 391 4400 • Daily 04:30–21:30',
    contactTag: '04 / DEPOT, RANK DESKS & DISPATCH', contactTitle: 'DEPOT & CONTACT', contactLead: 'Find our rank desks, depot and dispatch contacts for bookings, parcels and corridor support.',
    whereTag: 'WHERE TO FIND US', whereTitle: 'RANK DESKS & DISPATCH', whereAside: 'Terminal desks and dispatch channels across Botswana and Zimbabwe.',
    dGab: 'GABORONE MAIN RANK', dGab1: 'Station Bay 4', dGab2: 'Check-in opens 45 min before departure',
    dFtw: 'FRANCISTOWN RANK', dFtw1: 'Rank Office 2', dFtw2: 'Central terminal',
    dSup: 'SUPPORT & GARAGE DESK', dSup1: '+267 391 4400', dSup2: 'Dispatch: +267 72 382 353',
    dMail: 'EMAIL', dMail1: 'ask@citybuscoaches.com', dMail2: 'Zimbabwe: +263 77 608 6257',
    dDep: 'BOTSWANA DEPOT', dDep1: 'Plot No. 130A, Block 2', dDep2: 'Mogoditshane, Botswana',
    dHrs: 'DESK HOURS', dHrs1: 'Daily 04:30 – 21:30', dHrs2: 'Boarding gates close 15 min prior',
    // booking flow
    stepWord: 'STEP', stepRoute: 'Route & Departure', stepSeats: 'Seat Selection', stepPassenger: 'Passenger Details', stepPayment: 'Payment & Ticket',
    kicker1: '01 / ROUTE PLANNING', vtitle1: 'Choose your corridor.', vnote1: 'Scheduled departures across Botswana with clear BWP fares.',
    kicker2: '02 / CABIN SELECTION', vtitle2: 'Pick your seat.', vnote2: 'Reserved seating on every coach. Window or aisle, your place is held for the whole trip.',
    kicker3: '03 / PASSENGER MANIFEST', vtitle3: 'Travel details.', vnote3: 'Your details keep boarding fast and secure at every rank desk.',
    kicker4: '04 / CONFIRMATION', vtitle4: 'Confirm & board.', vnote4: 'Pay by mobile money, card, or reserve at the rank. Your ticket is issued instantly.',
    title1: 'SELECT ROUTE, DATE & DEPARTURE', title2: 'SELECT YOUR COACH SEAT', title3: 'PASSENGER DETAILS & LUGGAGE', title4: 'PAYMENT & INSTANT TICKET',
    origin: 'ORIGIN', destination: 'DESTINATION', travelDate: 'TRAVEL DATE', passengers: 'PASSENGERS', paxOne: '{n} Passenger', paxMany: '{n} Passengers',
    availableDepartures: 'AVAILABLE DEPARTURES', scheduledCoaches: '{n} SCHEDULED COACHES', coachWord: 'Coach', seatsLeft: '{n} SEATS LEFT', selectDeparture: 'SELECT DEPARTURE',
    expressCoach: 'EXPRESS COACH (2+3)', expressShort: 'Express Coach (2+3)', amenities: 'Wi-Fi, AC & USB Ports', direct: 'DIRECT', noDepartures: 'No departures for this route. Please try another route.',
    deckPlan: 'BUS SEAT MAP (2+3 • 65 SEATS)', legendAvail: 'Available', legendSel: 'Selected', legendBooked: 'Booked', door: 'DOOR', rear: 'REAR OF BUS',
    pickHint: 'Tap a seat to select it. Tap again to deselect.', selectN: 'Select {n} seat(s) — {c} chosen.', seatWord: 'Seat',
    tripSummary: 'TRIP SUMMARY', baseFare: 'BASE FARE', rowDate: 'DATE', rowDeparture: 'DEPARTURE', rowClass: 'CLASS', rowSeats: 'SELECTED SEAT(S)', noneYet: 'None yet', coachLabel: 'COACH',
    continuePassenger: 'CONTINUE TO PASSENGER DETAILS', seat_window: 'Window', seat_aisle: 'Aisle', seat_middle: 'Middle',
    fullName: 'Full Name', nameHelp: 'Must match Omang or Passport at boarding', namePh: 'e.g. Kagiso Molefe', mobile: 'Mobile Number (SMS / WhatsApp)', mobileHelp: 'Ticket & boarding gate updates sent here',
    omang: 'Omang / Passport Number', omangHelp: 'Recommended for manifest verification (optional in demo)', email: 'Email Address (Optional)', emailHelp: 'Optional PDF receipt copy',
    luggageNote: 'Extra Luggage / Cargo Note (Optional)', luggagePh: 'e.g. 1 extra suitcase (15 kg)', luggageHelp: 'Standard allowance: 20 kg under-floor + 7 kg cabin bag included. Extra items are assessed at the bay (P 50.00 estimate added).',
    orderSummary: 'ORDER SUMMARY', totalFare: 'TOTAL FARE (BWP)', proceedPayment: 'PROCEED TO PAYMENT', rowDateTime: 'DATE & TIME', rowPassenger: 'PASSENGER', seatNumber: 'SEAT NUMBER',
    errName: 'Enter your full name.', errPhone: 'Enter a valid phone number, e.g. +267 71 482 910.', errEmail: 'Enter a valid email address or leave it empty.',
    selectPayment: 'SELECT PAYMENT METHOD', mMobile: 'MOBILE MONEY', mMobileSub: 'Orange Money / MyZaka', mCard: 'BANK CARD', mCardSub: 'Debit / Credit Card', mRank: 'PAY AT RANK', mRankSub: 'Reserve & Pay at Office',
    provider: 'Provider', wallet: 'Mobile Wallet Number', cardNumber: 'Card Number', expiry: 'Expiry (MM/YY)', cvc: 'CVC',
    rankHint: 'Your seat is held until check-in closes. Pay at the Gaborone Main Bus Rank desk (Bay 4) at least 45 minutes before departure with your Omang or Passport.',
    demoNote: 'Demo mode: no real payment is taken.', finalReview: 'FINAL REVIEW', totalDue: 'TOTAL DUE', fareLine: 'Fare ({n}x)', luggageLine: 'Extra luggage fee', feeLine: 'Booking & SMS Dispatch Fee',
    confirmBooking: 'CONFIRM BOOKING / GENERATE TICKET', errWallet: 'Enter a wallet number like +267 71 482 910.', errCard: 'Check the card number, expiry (MM/YY) and CVC.',
    procMobile: 'Check your phone and approve the payment prompt…', procCard: 'Processing card payment…', procRank: 'Reserving your seat…',
    // confirmation + tickets
    bookingConfirmed: 'Booking Confirmed!', seatReserved: 'Seat Reserved!', yourTripReserved: 'Your trip is booked. Have a safe journey.', thankYou: 'Thank you for choosing City Bus.',
    ticketConfirmation: 'TICKET CONFIRMATION', statusPaid: 'PAID • CONFIRMED', statusReserved: 'RESERVED • PAY AT RANK', route: 'Route', passenger: 'Passenger',
    dateDeparture: 'DATE & DEPARTURE', totalLabel: 'TOTAL', reservedNote: 'Reservation confirmed. Pay at the rank desk before check-in closes.',
    smsSent: 'Boarding pass sent by WhatsApp & SMS to {phone}.', boardingBay: 'BOARDING BAY {bay} • GATE CLOSES {time}',
    importantInfo: 'Important Information', arriveEarly: 'Arrive at the rank 45 minutes before departure for check-in.', bringId: 'Bring your Omang or Passport and this booking reference.',
    rankPay: 'For Pay at Rank bookings, pay at the desk before check-in closes.', printTicket: 'Print Ticket', bookAnother: 'Book Another Trip', backHome: 'Back to Home',
    noTicketTitle: 'No ticket found', noTicketText: "We couldn't find that ticket on this device. Start a new booking or open My Tickets.",
    ticketsTag: 'MY BOOKINGS', ticketsLead: 'Tickets booked on this device.', noTickets: 'You have no tickets yet.', viewTicket: 'VIEW TICKET', clearTickets: 'Clear all tickets', confirmClear: 'Remove all tickets saved on this device?'
  },

  tn: {
    tagline: 'Re Golaganya Ditoropo', byCityBus: 'Go tswa go City Bus', chooseLanguage: 'Tlhopha puo ya gago',
    navRoutes: 'Ditsela', navFleet: 'Dibese le Bonolo', navBook: 'Bukisa Bese', navTickets: 'Ditikiti tsa me', navContact: 'Depo le Dikgolagano', bookNow: 'Bukisa Jaanong',
    footAbout: 'Ditirelo tsa dibese magareng a ditoropo le gofeta melelwane kwa Gaborone, Francistown le Maun.', footLinks: 'DIKGOLAGANYO', footRoutes: 'Ditsela le Nako',
    footDesks: 'DEPO LE DITESEKE TSA RANK', deskGabName: 'Teseke ya Gaborone Bay 4', deskFtwName: 'Ofisi ya Rank ya Francistown 2', rights: 'DITIRELO TSOTSE DI NTSHIWE.', footPowered: 'GO BUKISA GO TLHAGISWA KE BOTSQUICK • DITEFELO TSA BWP',
    heroTag: '00 / DITSELA TSA MAGARENG A DITOROPO LE MELELWANE', heroT1: 'Re golaganya', heroT2: 'ditoropo',
    heroLead: 'Loeto lwa dibese tse di tsamayang sebaka se se kgakala fa gare ga Gaborone, Francistown, Maun le go feta. Ditulo tse di beilweng, dibese tse di nang le AC le go tloga ka nako.',
    exploreBoth: 'Bona Ditsela le Dibese', strip1s: 'Go tloga ga Express letsatsi le letsatsi', strip2s: 'Bonolo jwa Loeto lo Loleele', strip3t: 'DUELA KA INTERNET KANA KWA RANK', strip3s: 'Mobile Money, Karata le go Beela ka Madi',
    hl0t: 'E TSHWANETSE LOETO LO LOLEELE', hl0x: 'Dibese tsa rona di agetswe loeto lo loleele fa gare ga Gaborone, Francistown le Maun. Bese nngwe le nngwe e na le AC, mokgwa o o didimetseng le tlhokomelo e e siameng kwa depong gore e goroge ka nako.',
    hl1t: 'DITULO TSE 65 TSE DI NANG LE DINOMORO', hl1x: 'Ditulo tse di ka sekametsang morago ka tsamaiso ya 2+3 le sebaka se se lekaneng. Tlhopha setulo sa gago fa o bukisa.',
    hl2t: 'WI-FI LE TSHAJO', hl2x: 'Wi-Fi mo beseng le mafelo a USB a go tsenya motlakase gore o nne mo inthaneteng go tloga go fitlha.',
    hl3t: 'MAFELO A MEKOTLA A A BOLOKILWENG', hl3x: 'Sebaka sa mekotla fa tlase ga bese se se nang le dinomoro kwa teseke nngwe le nngwe.', discover: 'Bona Tse Dintsi',
    aboutTag: 'KA GA RONA', aboutT1: 'LOETO LO LO NANG', aboutT2: 'LE BOTLHALE',
    aboutText: 'City Bus Coaches e tsamaisa dibese tse di tsamayang sebaka se se kgakala le go feta melelwane, di golaganya Gaborone, Francistown, Maun le ditoropo tse dingwe. Re ikaelela go tloga ka nako, ditefelo tse di tlhamaletseng tsa BWP le go bukisa ka tlhamalalo. Setlhopha sa rona se tsamaisa tsela nngwe le nngwe ka nako e e tlhomameng.',
    m1: 'DITSELA LETSATSI LE LETSATSI', m2: 'DITULO TSE DI BEILWENG', m3: 'NAKO YA GO ITSHWAELA',
    coreTag: 'DITSELA TSE DI TSAMAYANG LETSATSI LE LETSATSI', coreTitle: 'DITSELA TSE DI KGOLO LE DINAKO TSA GO TLOGA', viewTimetable: 'BONA THEBOLO YOTSE',
    colCorridor: 'TSELA', colDepartures: 'GO TLOGA LETSATSI LE LETSATSI', colStops: 'MAFELO A GO EMA', colFare: 'TEFELO GO TLOGA KA', colBooking: 'GO BUKISA',
    corr1Sub: 'Express ya Tsela e kgolo ya A1', corr1Stops: 'Mahalapye, Palapye, Serule', corr2Sub: 'Tsela e telele ya Bokone', corr2Stops: 'Jwaneng, Kang, Ghanzi (Mafelo a go khutla)',
    corr3Sub: 'Tsela ya Kgolagano ya Kgaolo', corr3Stops: 'Nata, Gweta, Motopi',
    svcTag: 'DITIRELO TSA MELELWANE LE TSA MAKGETHWA', svcTitle: 'DITIRELO TSA RONA', svcAside: 'Dibese tsa banamedi letsatsi le letsatsi go ya ka mose ga molelwane le tsamaiso ya dikgatiso le diphuthelo magareng a Botswana le Zimbabwe.',
    svc1k: 'LOETO LWA BANAMEDI', svc1lead: 'Go tloga ga letsatsi le letsatsi go ya kwa dinageng tse dingwe ka Wi-Fi mo beseng le sebaka sa mekotla.',
    svc1a: 'Go tloga Mogoditshane ka 21:00 (9 maitseboa)', svc1b: 'Go tloga Harare Roadport ka 06:00 (6 mo mosong)', svc1c: 'OFISI YA BULAWAYO', svc1d: 'Dibese di tloga letsatsi le letsatsi ka 12:30 motshegare',
    svc2k: 'DIPHUTHELO LE MEKOTLA', svc2t: 'TSAMAISO YA DIKGATISO LE DIPHUTHELO', svc2lead: 'A o batla go romela tokomane e e botlhokwa kgotsa phuthelo? Ditirelo tsa rona di dira bonnete jwa gore dilo di goroga sentle le ka nako. Etela diofisi tsa rona go itse ditefelo.',
    svc2a: 'DEPO YA BOTSWANA', svc2b: 'TESEKE YA TSAMAISO', ctaTitle: 'A O LOKILE GO ENDA?', ctaText: 'Tlhopha tsela ya gago, tlhopha setulo mme o bone tikiti ya gago mo metsotsong.',
    routesTag: '02 / DITSELA TSA MAGARENG A DITOROPO LE MELELWANE', routesTitle: 'DITSELA LE DINAKO', routesLead: 'Ditsela tse di rulaganyeditsweng ka dinako tse di tlhamaletseng, mafelo a go ema le ditefelo tsa BWP tse di bonagalang.',
    fleetTag: '03 / DINTLHA TSA DIBESE KA SETLHANGWA', fleetTitle: 'DIBESE LE BONOLO', fleetLead: 'Ditlhopha tsa dibese, ditsamaiso tsa teng le dintlha tsa tiro tse di agetsweng ditsela tse dikgolo tsa Botswana.',
    engTag: 'BOENJINERE LE TENG YA BESE', engTitle: 'E AGETSWE GO TSAYA TSELA E TELELE', engAside: 'Bese nngwe le nngwe e tlhokomelwa kwa depong ya rona gore e nne kgutsana, e nne le AC e e tshepegang le go goroga ka nako.',
    tiersTag: 'DINTLHA TSA DIBESE KA SETLHANGWA', tiersTitle: 'DITLHOPHA TSA DIBESE LE DITIRELO', tiersAside: 'Papiso e e tlhamaletseng ya ditulo, mekotla le ditsamaiso tsa mo beseng.',
    class1: 'SETLHANGWA 01 • SE SENG KGOLO', class1n: 'BESE YA EXPRESS', class1a: '2+3 e e sekametsang • ditulo tse 65', class1b: '20 kg ya fa tlase + 7 kg', class1c: 'Wi-Fi, AC le USB',
    class2: 'SETLHANGWA 02', class2n: 'TIRELO YA SETLHOPHA / CHARTER', class2a: 'Banamedi ba 44–65', class2b: 'Tsela e e ikgethileng', class2c: 'Sebaka sotlhe fa tlase',
    kSeating: 'DITULO', kLuggage: 'MEKOTLA', kAmen: 'DITIRELO', kCap: 'BOGOLO', kDispatch: 'GO TLOGA', kCargo: 'SEBAKA SA MEKOTLA',
    opsTag: 'DINTLHA TSA TIRO', specsTitle: 'DINTLHA TSA TEKENO',
    spec1k: 'TSAMAISO YA DITULO', spec1v: 'Ditulo tse 65 tse di nang le dinomoro ka tsamaiso ya 2+3, di ka beelwa',
    spec2k: 'MEKOTLA E E letleletsweng KA TIKITI', spec2v: '20 kg ya mekotla e e bonwang fa tlase ga bese gammogo le kgetsana e le nngwe ya 7 kg',
    spec3k: 'NAKO YA GO ITSHWAELA LE GO NAMELA', spec3v: 'Go itshwaela go simolola metsotso e le 45 pele; dikgoro di tswalwa metsotso e le 15 pele ga go tloga',
    spec4k: 'DITIRELO TSA MO BESENG', spec4v: 'AC, Wi-Fi ya mo tseleng, mafelo a USB a go tsenya motlakase',
    spec5k: 'DITSELA TSA TEFELO', spec5v: 'Orange Money, MyZaka, Smega, Karata ya Banka, kgotsa Duela kwa Rank / Ofising',
    spec6k: 'TESEKE YA THUSO', spec6v: 'Gaborone Main Bus Rank Bay 4 • +267 391 4400 • Letsatsi le letsatsi 04:30–21:30',
    contactTag: '04 / DEPO, DITESEKE TSA RANK LE TSAMAISO', contactTitle: 'DEPO LE DIKGOLAGANO', contactLead: 'Fitlhela ditseke tsa rona tsa rank, depo le dinomoro tsa tsamaiso tsa go bukisa, diphuthelo le thuso.',
    whereTag: 'GO FITLHELA RONA', whereTitle: 'DITESEKE TSA RANK LE TSAMAISO', whereAside: 'Ditseke tsa teminale le ditsela tsa tsamaiso mo Botswana le Zimbabwe.',
    dGab: 'RANK KGOLO YA GABORONE', dGab1: 'Station Bay 4', dGab2: 'Go itshwaela go simolola metsotso e le 45 pele ga go tloga',
    dFtw: 'RANK YA FRANCISTOWN', dFtw1: 'Ofisi ya Rank 2', dFtw2: 'Teminale ya bogareng',
    dSup: 'TESEKE YA THUSO', dSup1: '+267 391 4400', dSup2: 'Tsamaiso: +267 72 382 353',
    dMail: 'IMEILE', dMail1: 'ask@citybuscoaches.com', dMail2: 'Zimbabwe: +263 77 608 6257',
    dDep: 'DEPO YA BOTSWANA', dDep1: 'Plot No. 130A, Block 2', dDep2: 'Mogoditshane, Botswana',
    dHrs: 'DINAKO TSA TESEKE', dHrs1: 'Letsatsi le letsatsi 04:30 – 21:30', dHrs2: 'Dikgoro di tswalwa metsotso e le 15 pele',
    stepWord: 'SETEPE', stepRoute: 'Tsela le go Tloga', stepSeats: 'Go Tlhopha Setulo', stepPassenger: 'Dintlha tsa Monamedi', stepPayment: 'Tefelo le Tikiti',
    kicker1: '01 / GO REREA TSELA', vtitle1: 'Tlhopha tsela ya gago.', vnote1: 'Go tloga ga dibese ka nako mo Botswana ka ditefelo tse di tlhamaletseng tsa BWP.',
    kicker2: '02 / GO TLHOPHA SETULO', vtitle2: 'Tlhopha setulo sa gago.', vnote2: 'Ditulo tse di beilweng mo bese nngwe le nngwe. Fa fenstere kana fa tsela, setulo sa gago se bolokilwe loeto lotlhe.',
    kicker3: '03 / DINTLHA TSA MONAMEDI', vtitle3: 'Dintlha tsa loeto.', vnote3: 'Dintlha tsa gago di dira gore go namela go nne bonolo le go babalesega.',
    kicker4: '04 / TLHOMAMISO', vtitle4: 'Tlhomamisa o nne o namele.', vnote4: 'Duela ka mobile money, karata, kana o beele kwa rank. Tikiti ya gago e fiwa ka bonako.',
    title1: 'TLHOPHA TSELA, LETLHA LE GO TLOGA', title2: 'TLHOPHA SETULO SA GAGO MO BESENG', title3: 'DINTLHA TSA MONAMEDI LE MEKOTLA', title4: 'TEFELO LE TIKITI KA BONAKO',
    origin: 'GO TLOGA KWA', destination: 'GO YA KWA', travelDate: 'LETLHA LA LOETO', passengers: 'BANAMEDI', paxOne: 'Monamedi {n}', paxMany: 'Banamedi {n}',
    availableDepartures: 'GO TLOGA GO GO TENG', scheduledCoaches: 'DIBESE TSE {n} TSE DI RULAGANYEDITSWENG', coachWord: 'Bese', seatsLeft: 'DITULO TSE {n} DI SALETSE', selectDeparture: 'TLHOPHA GO TLOGA',
    expressCoach: 'BESE YA EXPRESS (2+3)', expressShort: 'Bese ya Express (2+3)', amenities: 'Wi-Fi, AC le USB', direct: 'KA TLHAMALALO', noDepartures: 'Ga go na go tloga mo tseleng eno. Tsweetswee leka tsela e nngwe.',
    deckPlan: 'POPEGO YA DITULO TSA BESE (2+3 • DITULO TSE 65)', legendAvail: 'E teng', legendSel: 'E tlhophilwe', legendBooked: 'E tserwe', door: 'SEGORO', rear: 'MORAGO GA BESE',
    pickHint: 'Tobetsa setulo go se tlhopha. Tobetsa gape go se tlosa.', selectN: 'Tlhopha ditulo tse {n} — o tlhophile {c}.', seatWord: 'Setulo',
    tripSummary: 'KAKARETSO YA LOETO', baseFare: 'TEFELO YA SENTLE', rowDate: 'LETLHA', rowDeparture: 'GO TLOGA', rowClass: 'SETLHANGWA', rowSeats: 'SETULO / DITULO TSE DI TLHOPHILWENG', noneYet: 'Ga go na le nngwe', coachLabel: 'BESE',
    continuePassenger: 'TSWELELA GO DINTLHA TSA MONAMEDI', seat_window: 'Fenstere', seat_aisle: 'Tsela', seat_middle: 'Bogareng',
    fullName: 'Leina le le Feletseng', nameHelp: 'Le tshwanetse go tshwana le la Omang kana Pasepoto', namePh: 'sk. Kagiso Molefe', mobile: 'Nomore ya Mogala (SMS / WhatsApp)', mobileHelp: 'Ditlhaeletsano tsa tikiti le go namela di romelwa fa',
    omang: 'Nomore ya Omang / Pasepoto', omangHelp: 'Go a rotloetsa go tlhomamisa lenaane (ga go tlhokege mo demong)', email: 'Aterese ya Imeile (Ga e patelesege)', emailHelp: 'Kopi ya rasiti ya PDF (ga e patelesege)',
    luggageNote: 'Mekotla e e oketsegileng / Tshedimosetso (Ga e patelesege)', luggagePh: 'sk. kgetsana e le nngwe e e oketsegileng (15 kg)', luggageHelp: 'Tekanyetso e e tlwaelegileng: 20 kg fa tlase + kgetsana ya 7 kg di akareditswe. Dilo tse di oketsegileng di lekolwa kwa bese (go okeditswe P 50.00).',
    orderSummary: 'KAKARETSO YA TSHWAELO', totalFare: 'TEFELO YOTSE (BWP)', proceedPayment: 'TSWELELA GO TEFELO', rowDateTime: 'LETLHA LE NAKO', rowPassenger: 'MONAMEDI', seatNumber: 'NOMORE YA SETULO',
    errName: 'Kwala leina la gago le le feletseng.', errPhone: 'Kwala nomore ya mogala e e nepagetseng, sk. +267 71 482 910.', errEmail: 'Kwala aterese ya imeile e e nepagetseng kgotsa o e tlogele e le lefela.',
    selectPayment: 'TLHOPHA MOKGWA WA TEFELO', mMobile: 'MOBILE MONEY', mMobileSub: 'Orange Money / MyZaka', mCard: 'KARATA YA BANKA', mCardSub: 'Karata ya Debit / Credit', mRank: 'DUELA KWA RANK', mRankSub: 'Beela o duele kwa ofising',
    provider: 'Moabi', wallet: 'Nomore ya Wallet ya Mogala', cardNumber: 'Nomore ya Karata', expiry: 'Go Fela (MM/YY)', cvc: 'CVC',
    rankHint: 'Setulo sa gago se tla bolokwa go fitlha go itshwaela go tswalwa. Duela kwa teseke ya Gaborone Main Bus Rank (Bay 4) metsotso e le 45 pele ga go tloga o na le Omang kana Pasepoto.',
    demoNote: 'Mokgwa wa demo: ga go tsewe madi a nile.', finalReview: 'GO LEBELELA GO GO FELETSENG', totalDue: 'GOTLHE GO GO TLHOKEGANG', fareLine: 'Tefelo ({n}x)', luggageLine: 'Tefelo ya mekotla e e oketsegileng', feeLine: 'Tefelo ya go Bukisa le SMS',
    confirmBooking: 'TLHOMAMISA GO BUKISA / TLHAMA TIKITI', errWallet: 'Kwala nomore ya wallet jaaka +267 71 482 910.', errCard: 'Lebelela nomore ya karata, letlha la go fela (MM/YY) le CVC.',
    procMobile: 'Lebelela mogala wa gago o amogele kopo ya tefelo…', procCard: 'Re dira tefelo ya karata…', procRank: 'Re baya setulo sa gago…',
    bookingConfirmed: 'Go Bukisa go Tlhomamisitswe!', seatReserved: 'Setulo se Beilwe!', yourTripReserved: 'Loeto lwa gago lo bukilwe. O nne le loeto lo lo babalesegileng.', thankYou: 'Re a leboga go tlhopha City Bus.',
    ticketConfirmation: 'TLHOMAMISO YA TIKITI', statusPaid: 'E DUELETSWE • E TLHOMAMISITSWE', statusReserved: 'E BEILWE • DUELA KWA RANK', route: 'Tsela', passenger: 'Monamedi',
    dateDeparture: 'LETLHA LE GO TLOGA', totalLabel: 'GOTLHE', reservedNote: 'Go beelwa go tlhomamisitswe. Duela kwa teseke ya rank pele go itshwaela go tswalwa.',
    smsSent: 'Tikiti ya go namela e rometswe ka WhatsApp le SMS go {phone}.', boardingBay: 'BAY YA GO NAMELA {bay} • DIKGORO DI TSWALWA {time}',
    importantInfo: 'Tshedimosetso e e Botlhokwa', arriveEarly: 'Goroga kwa rank metsotso e le 45 pele ga go tloga go itshwaela.', bringId: 'Tla le Omang kana Pasepoto le nomore eno ya go bukisa.',
    rankPay: 'Fa o bukile go duela kwa rank, duela kwa teseke pele go itshwaela go tswalwa.', printTicket: 'Gatisa Tikiti', bookAnother: 'Bukisa Loeto Lengwe', backHome: 'Boela Gae',
    noTicketTitle: 'Ga go a bonwa tikiti', noTicketText: 'Ga re a kgona go bona tikiti eo mo setsing seno. Simolola go bukisa gape kgotsa bula Ditikiti tsa me.',
    ticketsTag: 'DITIKITI TSA ME TSA GO BUKISA', ticketsLead: 'Ditikiti tse di bukilweng mo setsing seno.', noTickets: 'Ga o na ditikiti go fitlha jaanong.', viewTicket: 'BONA TIKITI', clearTickets: 'Tlosa ditikiti tsotlhe', confirmClear: 'A o batla go tlosa ditikiti tsotlhe tse di bolokilweng mo setsing seno?'
  }
};

function getCurrentLanguage() {
  try { return localStorage.getItem('userLanguage') || 'en'; } catch (e) { return 'en'; }
}

// t('key', {n: 3})  ->  translated text with {n} replaced
function t(key, vars) {
  const lang = getCurrentLanguage();
  let s = (translations[lang] && translations[lang][key]) || translations.en[key] || key;
  if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}

function applyTranslations(lang) {
  document.documentElement.lang = lang === 'tn' ? 'tn' : 'en';
  document.querySelectorAll('[data-translate]').forEach((el) => {
    const key = el.getAttribute('data-translate');
    if (translations[lang] && translations[lang][key] !== undefined) el.textContent = translations[lang][key];
  });
  document.querySelectorAll('[data-translate-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-translate-placeholder');
    if (translations[lang] && translations[lang][key]) el.placeholder = translations[lang][key];
  });
}

// Save the language. Pages re-render themselves, so we just reload (or go to `next`).
function setLanguage(lang, next) {
  try { localStorage.setItem('userLanguage', lang); } catch (e) { /* ignore */ }
  if (next) location.href = next; else location.reload();
}
