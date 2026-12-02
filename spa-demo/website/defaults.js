/* Alderwyn House: starting settings, taken from the live alderwynhouse.co.uk pages (November 2026).
   Everything here can be changed in the admin portal. Shared by the admin and the public site. */
(function (root) {
  const wk = (o, c) => ({ start: o, end: c });
  const D = {
    v: 1,
    business: {
      name: 'Alderwyn House', phone: '01632 960 123', email: 'info@alderwynhouse.co.uk', whatsapp: '',
      address: 'Orchard Lane, Wyndale, The Cotswolds GL00 1AH', website: 'https://www.grimmittgames.com/spa-demo/website',
      googleReviewUrl: '', vatNumber: '', currency: 'GBP',
      // "How to find us" in booking emails (2026-11-28)
      directions: "On Orchard Lane, just after the national speed limit signs as you leave Wyndale towards Little Wyndale.", what3words: "demo.only.example", parking: "Free parking on site, plus one electric car charger"
    },
    rules: {
      bookAheadDays: 365,        // how far ahead people can book online
      minNoticeHours: 24,        // online bookings need this much notice
      slotStep: 30,              // treatments start every N minutes, on the clock: 15, 30 (on the hour and half hour) or 60 (on the hour)
      minHandover: 15,           // every treatment leaves at least this long before the next one (room reset + therapist)
      maxHandsOn: 360,           // default therapist hands-on minutes per day (4-6 hours is good practice)
      // Breaks (each person can have their own in Staff). UK law: a 20-minute break for days over 6 hours.
      breaks: {
        lunchMin: 30, lunchMax: 60,            // lunch length, minutes
        lunchFrom: '11:30', lunchTo: '15:00',  // lunch has to happen in this window
        lunchIfOver: 360,                      // days longer than this (minutes) need a lunch
        breakMin: 15, breakMax: 30,            // other breaks, minutes (a free gap this long counts as a break)
        maxWithoutBreak: 240                   // longest stretch of work without a break, minutes
      },
      headSpaOff: 10,            // % off Japanese head spa with a spa session or stay
      blueLight: true,           // Blue Light Card: included treatments upgraded to 30 minutes
      blueLightMin: 30,
      share: 'fill',             // 'fill' = use therapist 1 (by priority) where possible, then the next; 'even' = share evenly
      groupTogether: true,       // groups: try to give guests their treatments at the same time, with different therapists
      groupTogetherFrom: 2,      // ...for bookings of this many guests or more (each product can override with together: true/false)
      holdMinutes: 30,           // online checkout holds a slot this long (needs the live payment server)
      houseReserve: true,        // whole-house weekends kept free of spa days, Spa Access and treatments-only (user 2026-11-30)
      // "Just for us" (exclusive use for fewer than 6): a charge per empty place (user 2026-11-28), last-minute discount on
      exclHalf: 25, exclFull: 40, exclNight: 75, exclLast: true, exclLastDays: 7, exclLastPct: 50,
      groupOn: true, groupFrom: 6, groupPct: 10   // group discount: % off the booking price for this many guests or more (user 2026-11-28)
    },
    // Spa opening hours by weekday (0 = Sunday). null = closed.
    hours: { 0: wk('09:30', '22:30'), 1: wk('09:30', '22:00'), 2: wk('09:30', '22:00'), 3: wk('09:30', '22:00'), 4: wk('09:30', '22:00'), 5: wk('09:30', '22:00'), 6: wk('09:30', '22:00') },
    hoursOverride: {},
    // Treatments start no earlier than 'first' and no later than 'last' (guests arrive 09:30, first treatment 10:00).
    // Override per weekday (0 = Sunday) or for a date in dates: { '2026-12-24': { last:'14:00' } }.
    treatTimes: { default: { first: '10:00', last: '21:00' }, dates: {} },           // { '2026-12-24': { start:'09:30', end:'15:00' } }
    // Closures: whole place, the spa, rooms, treatments, one product or one room. Dates inclusive.
    closures: [
      { id: 'xmas26', from: '2026-12-25', to: '2026-12-26', scope: ['all'], reason: 'Christmas' }
    ],
    // Shared spa: at most this many people at once across normal bookings (Day Spa, Spa Access, spa breaks).
    // Exclusive bookings (Private Spa, Group Spa Break, Whole House, breaks of 6+) can go above it, but only when
    // nobody else is booked in the spa at that time, and nothing can be booked alongside them.
    spa: { capacity: 6, changeover: 30, groupMax: 12 },  // changeover: minutes of overlap allowed as one session leaves and the next arrives
    sessions: [
      {"id":"day-am","product":"day","name":"Morning","start":"09:30","end":"13:30","arrive":"09:15","cap":6,"days":[1,2,3,4,5,6,0],"active":true,"length":"half"},
      {"id":"day-pm","product":"day","name":"Afternoon","start":"13:00","end":"17:00","arrive":"12:45","cap":6,"days":[1,2,3,4,5,6,0],"active":true,"length":"half"},
      {"id":"day-full","product":"day","name":"Full day","start":"09:30","end":"17:00","arrive":"09:15","length":"full","price":135,"cap":6,"days":[1,2,3,4,5,6,0],"active":true},
      {"id":"acc-am","product":"access","name":"Morning","start":"09:30","end":"13:30","arrive":"09:15","cap":6,"days":[1,2,3,4,5,6,0],"active":true,"length":"half"},
      {"id":"acc-aft","product":"access","name":"Afternoon","start":"13:00","end":"17:00","arrive":"12:45","length":"half","cap":6,"days":[1,2,3,4,5,6,0],"active":true},
      {"id":"acc-full","product":"access","name":"Full day","start":"09:30","end":"17:00","arrive":"09:15","length":"full","price":75,"cap":6,"days":[1,2,3,4,5,6,0],"active":true},
      {"id":"acc-pm","product":"access","name":"Afternoon","start":"14:00","end":"18:00","arrive":"13:45","cap":6,"days":[1,2,3,4,5,6,0],"active":false},
      {"id":"acc-ev","product":"access","name":"Evening","start":"18:30","end":"22:00","arrive":"18:15","cap":6,"days":[5,6],"active":false},
    ],
    // booking types (user 2026-11-28); private, break2 and group are kept for older bookings, not sold
    products: {
      day: {"name":"Spa, Lunch & Treatment","kind":"session","price":100,"min":1,"max":6,"food":true,"benefits":["Pool, sauna & relaxation lounge","Lunch: afternoon tea or grazing board","20-minute massage or facial each","Towel, robe & slippers"],"includedPick":"one","active":true,"online":true,"blurb":"Everything in Spa Access Only, plus lunch (afternoon tea or a grazing board) and a 20-minute massage or facial each.","policy":"Spa days are paid in full and are non-refundable. You can move your visit (subject to availability) by emailing us at least 30 days before.","pay":{"deposit":100},"cancel":{"moveDays":30,"rules":[{"minDays":0,"keepPct":100}]},"exclusiveFrom":6,"exclusiveOption":true,"exclusiveCharge":6,"groupDiscount":true},
      access: {"name":"Spa Access Only","kind":"session","price":50,"min":1,"max":6,"food":false,"benefits":["Pool, sauna & relaxation lounge","Hot & cold drinks","Towel & robe"],"includedPick":"one","active":true,"online":true,"blurb":"Just the spa: pool, sauna and relaxation lounge, with hot & cold drinks, towel and robe. No food or treatment.","policy":"Spa days are paid in full and are non-refundable. You can move your visit (subject to availability) by emailing us at least 30 days before.","pay":{"deposit":100},"cancel":{"moveDays":30,"rules":[{"minDays":0,"keepPct":100}]},"exclusiveFrom":6,"exclusiveOption":true,"exclusiveCharge":6,"groupDiscount":true},
      break: {"name":"Spa Break","kind":"stay","priceN":{"1":150,"2":250,"3":350,"4":450,"5":550},"perPerson":true,"min":1,"max":16,"nights":[1,2,3,4,5],"arriveDays":{"1":[0,1,2,3,4],"2":[0,1,2,3],"3":[0,1,2],"4":[0,1],"5":[0]},"food":false,"foodsIncluded":["lunch"],"breakfast":true,"exclusiveFrom":6,"benefits":["A bedroom for every 2 guests","The spa from 2pm on arrival to 6pm on your last day","Lunch every day","Use of the kitchen for your dinner","20-minute massage or facial each"],"includedPick":"one","active":true,"online":true,"blurb":"Sunday to Thursday nights, 1 to 5 nights, 1 to 16 guests. The spa from 2pm on the day you arrive until 6pm on your last evening (Sunday arrivals 6pm–10:30pm), lunch every day, the kitchen for your dinner and a 20-minute massage or facial each.","times":{"0":{"checkIn":"14:00","spa":["18:00","22:30"],"food":"18:00","checkOut":"11:00"},"default":{"checkIn":"13:00","spa":["14:00","18:00"],"spaMid":["09:30","18:00"],"food":"13:00","checkOut":"11:00"}},"policy":"Spa breaks can be refunded if you cancel at least 30 days before arrival. With less notice the full cost is charged, and there are no refunds for leaving early.","pay":{"deposit":100},"cancel":{"rules":[{"minDays":30,"keepPct":0},{"minDays":0,"keepPct":100}]},"lunchDaily":true,"anyRoom":true,"singleSupp":50,"exclusiveOption":true,"exclusiveCharge":6,"dayHours":{"0":{"on":true,"from":"17:30","to":"22:00"}},"groupDiscount":true},
      house: {"name":"Whole House & Spa","kind":"house","night":1840,"nightOther":900,"minN":2,"maxN":30,"min":1,"max":16,"food":false,"benefits":["Exclusive use of the house & spa","Pool & sauna","Full kitchen & 2 living rooms","A basket of firewood"],"includedPick":"one","active":true,"online":true,"blurb":"The whole house and spa just for your group, up to 16 guests: 8 bedrooms, kitchen, 2 living rooms, pool and sauna. Friday and Saturday nights, and you can add nights either side.","times":{"default":{"checkIn":"16:00","spa":["08:00","22:00"],"checkOut":"11:00","spaLastDay":"10:30"}},"policy":"50% is paid now and the balance 6 weeks before arrival (bookings within 6 weeks are paid in full). Cancel 6+ months ahead and you can move your dates; 6+ weeks ahead, the deposit is kept; under 6 weeks, the full cost is kept. A £500 damage hold is placed on a card shortly before arrival (we email you a secure link to add it) and released within 48 hours of departure.","pay":{"deposit":50,"balanceDays":42,"damage":500},"cancel":{"moveDays":183,"rules":[{"minDays":42,"keepDeposit":true},{"minDays":0,"keepPct":100}]},"mustInclude":[5,6]},
      treat: {"name":"Treatments only","kind":"treat","price":0,"min":1,"max":4,"food":false,"benefits":[],"includedPick":"one","active":true,"online":true,"blurb":"Just here for a massage, facial or head spa? Choose your treatments with no spa session.","parts":{"Morning":["09:30","13:00"],"Afternoon":["13:00","18:00"]},"policy":"Spa days are paid in full and are non-refundable. You can move your visit (subject to availability) by emailing us at least 30 days before.","pay":{"deposit":100},"cancel":{"moveDays":30,"rules":[{"minDays":0,"keepPct":100}]}}
    },
    breakfastPrice: 10,
    // Food service: someone must be free to serve it (at least 1 person), so they can't be booked for treatments then.
    services: [
      {"id":"lunch","name":"Spa lunch service","start":"13:00","end":"14:00","products":["day","break"],"staff":1,"active":true,"byDay":{}},
      {"id":"grazing","name":"Grazing board service","start":"18:00","end":"18:30","products":["break"],"staff":1,"active":true,"byDay":{"0":{"start":"18:00","end":"18:30"}}}
    ],
    serviceAssign: {},
    roles: null,                 // set in Settings → Roles (null = the standard roles)
    // Consultation form: questions (null = the standard set), online receiving address, how long to keep forms, public key
    consult: { questions: null, endpoint: '', retentionMonths: 24, publicKey: null },           // pinned people: { '2026-12-01': { lunch: ['s2'] } }
    foods: [
      {"id":"tea","name":"Afternoon tea","desc":"Sweet & savoury treats","products":["day"],"vegan":true,"active":true},
      {"id":"grazing","name":"Sweet & savoury grazing board","desc":"Meats, cheese & sweet treats · vegan available","products":["day","break"],"vegan":true,"active":true},
      {"id":"lunch","name":"Lunch","desc":"Lunch in the house each day of a spa break","products":["break"],"active":true}
    ],
    treatments: [
      { id: 'inc-massage', cat: 'Massage', name: '20-Minute Aromatherapy Massage', min: 20, buffer: 10, price: 0, sell: false, includedWith: ['day', 'break'], active: true, desc: 'A relaxing back, neck and shoulder massage with aromatherapy oils.' },
      { id: 'inc-facial', cat: 'Facials', name: '20-Minute Aromatherapy Facial', min: 20, buffer: 10, price: 0, sell: false, includedWith: ['day', 'break'], active: true, desc: 'A short aromatherapy facial.' },
      { id: 'inc-lux-facial', cat: 'Facials', name: '20-Minute Luxury Facial', min: 20, buffer: 10, price: 0, sell: false, includedWith: [], active: true, desc: 'A short luxury facial.' },
      { id: 'basics', cat: 'Facials', name: 'Back to Basics Facial', min: 30, buffer: 15, price: 50, active: true, desc: 'Aromatherapy facial with double cleanse, exfoliation, shoulder massage, serum and moisturiser.' },
      { id: 'radiance', cat: 'Facials', name: 'Recipe for Radiance Relaxation Facial', min: 45, buffer: 15, price: 70, active: true, desc: 'Aromatherapy facial with double cleanse, tone, exfoliation and mask, a chest, neck, shoulder and scalp massage, serum and moisturiser.' },
      { id: 'tension', cat: 'Massage', name: 'Tension Melt Back, Neck & Shoulder Massage', min: 30, buffer: 15, price: 50, active: true, desc: 'Focused massage to ease tight backs, necks and shoulders.' },
      { id: 'scalp', cat: 'Massage', name: 'Ultimate Relaxation Scalp, Neck & Shoulder Massage', min: 30, buffer: 15, price: 50, active: true, desc: 'Slow, soothing massage for the scalp, neck and shoulders.' },
      { id: 'recipe', cat: 'Massage', name: 'Recipe for Relaxation Massage', min: 45, buffer: 15, price: 70, active: true, desc: 'Back, neck, shoulder and scalp massage.' },
      { id: 'full', cat: 'Massage', name: 'Relax & Unwind Full Body Massage', min: 60, buffer: 15, price: 80, active: true, heavy: true, desc: 'A full body massage from head to toe.' },
      { id: 'classic', cat: 'Japanese Head Spa', name: 'The Classic Renewal', min: 60, buffer: 15, price: 90, head: true, rooms: ['headspa'], active: true, desc: 'Traditional Japanese scalp massage with deep cleansing and nourishing scalp care.' },
      { id: 'ritual', cat: 'Japanese Head Spa', name: 'The Radiance Ritual', min: 70, buffer: 15, price: 115, head: true, rooms: ['headspa'], active: true, desc: 'An extended head spa with a mini facial.' },
      { id: 'zen', cat: 'Japanese Head Spa', name: 'The Ultimate Zen Experience', min: 80, buffer: 15, price: 145, head: true, rooms: ['headspa'], active: true, desc: 'Deep scalp renewal with a bespoke facial, extended massage and premium botanical serums.' }
    ],
    // Treatment rooms (where treatments happen). tags let a treatment need a certain room (e.g. the head spa bed).
    treatRooms: [
      { id: 'tr1', name: 'Treatment room 1', beds: 2, tags: ['headspa'], active: true },
      { id: 'tr2', name: 'Treatment room 2', beds: 1, tags: [], active: true }
    ],
    // Bedrooms for stays. The website lists 8 bedrooms for up to 16 guests (5 king, 2 double, 2 single beds).
    rooms: [
      { id: 'r1', name: 'Room 1', bed: 'King', people: 2, ensuite: true, forBreaks: true, active: true },
      { id: 'r2', name: 'Room 2', bed: 'King', people: 2, ensuite: true, forBreaks: true, active: true },
      { id: 'r3', name: 'Room 3', bed: 'King', people: 2, ensuite: true, forBreaks: true, active: true },
      { id: 'r4', name: 'Room 4', bed: 'King', people: 2, ensuite: true, forBreaks: true, active: true },
      { id: 'r5', name: 'Room 5', bed: 'King', people: 2, ensuite: true, forBreaks: true, active: true },
      { id: 'r6', name: 'Room 6', bed: 'Double', people: 2, ensuite: false, forBreaks: false, building: 'The Annex', active: true },
      { id: 'r7', name: 'Room 7', bed: 'Double', people: 2, ensuite: false, forBreaks: false, building: 'The Annex', active: true },
      { id: 'r8', name: 'Room 8', bed: '2 singles', people: 2, ensuite: false, forBreaks: false, building: 'The Annex', active: true }
    ],
    // Date prices: special rates or stop-sell for a product over dates (e.g. peak weekends).
    rates: [],
    // Two therapists who can do every treatment (rename them and adjust hours in Staff).
    // Between them they cover spa days 09:30-17:00 every day and the spa-break evenings Wednesday to Sunday.
    staff: [
      { id: 's1', name: 'Therapist 1', role: 'Spa therapist', colour: '#a9803f', email: '', phone: '', active: true, priority: 1, maxHands: 360, holidayDays: 28,
        treatments: ['inc-massage', 'inc-facial', 'inc-lux-facial', 'basics', 'radiance', 'tension', 'scalp', 'recipe', 'full', 'classic', 'ritual', 'zen'],
        pattern: { 1: { shifts: [{ start: '09:00', end: '18:00' }], breaks: [] }, 2: { shifts: [{ start: '09:00', end: '18:00' }], breaks: [] }, 3: { shifts: [{ start: '09:00', end: '18:00' }], breaks: [] },
          4: { shifts: [{ start: '09:00', end: '18:00' }], breaks: [] }, 5: { shifts: [{ start: '09:00', end: '18:00' }], breaks: [] } } },
      { id: 's2', name: 'Therapist 2', role: 'Spa therapist', colour: '#3f7f86', email: '', phone: '', active: true, priority: 2, maxHands: 360, holidayDays: 28,
        treatments: ['inc-massage', 'inc-facial', 'inc-lux-facial', 'basics', 'radiance', 'tension', 'scalp', 'recipe', 'full', 'classic', 'ritual', 'zen'],
        pattern: { 0: { shifts: [{ start: '11:00', end: '22:30' }], breaks: [] }, 3: { shifts: [{ start: '13:00', end: '22:00' }], breaks: [] }, 4: { shifts: [{ start: '13:00', end: '22:00' }], breaks: [] },
          5: { shifts: [{ start: '09:00', end: '18:00' }], breaks: [] }, 6: { shifts: [{ start: '09:00', end: '18:00' }], breaks: [] } } }
    ],
    // Discount codes. banner: shows an offer bar on the website between its dates.
    promos: [],
    emails: {
      fromName: 'Alderwyn House', replyTo: 'info@alderwynhouse.co.uk',
      preArrivalDays: 3, reviewDays: 2, balanceReminderDays: 7,
      templates: {
        confirm: { on: true, subject: 'Your Alderwyn House booking {ref}', body: 'Hello {first},\n\nThank you for booking {product} on {when}.\n\n{details}\n\nPayment:\nTotal: {total}\nPaid: {paid}{balanceLine}\n\nManage your booking: {manageLink}\n\n{findUs}\n\nWe look forward to seeing you.\nAlderwyn House · 01632 960 123' },
        holdCharged: { on: true, subject: 'Damage charge for your stay ({ref})', body: 'Hello {first},\n\nThank you for staying at Alderwyn House. When we checked the house after your stay ({when}), we found damage, so we have taken {chargeAmount} from the {holdAmount} damage hold on your card.\n\nWhat it was for: {chargeReason}\n\n{restLine}\n\nIf you have any questions, or would like to talk it through, just reply to this email.\nAlderwyn House · 01632 960 123' },
        hold: { on: true, subject: 'Your damage hold for {ref}', body: 'Hello {first},\n\nThank you for booking {product} on {when}. As with all whole-house stays, we place a {holdAmount} damage hold on a card. Nothing is taken unless something is damaged.\n\nPlease add your card here: {holdLink}\n\nHow it works:\n- Your card is saved securely by Stripe. We never see the card number.\n- {holdAmount} is held on it on {holdDate}, shortly before you arrive. You may see it as pending on your statement.\n- It is released automatically on {releaseDate}, after you leave, unless we need to charge for damage. We would always tell you first.\n\nIf you have any questions, just reply to this email.\nAlderwyn House · 01632 960 123' },
        pay: { on: true, subject: 'Please pay for your Alderwyn House booking {ref}', body: 'Hello {first},\n\nWe’ve put together your booking for {product} on {when}. To confirm it, please pay below. The link works for 7 days.\n\n{details}\n\nPayment:\nTo pay now: {due}\n\nPay now: {payLink}\n\nIf anything doesn’t look right, just reply to this email.\nAlderwyn House · 01632 960 123' },
        preArrival: { on: true, subject: 'See you soon at Alderwyn House', body: 'Hello {first},\n\nWe’re looking forward to welcoming you on {when}.\n\n{details}\n\nBefore you arrive:\nWhat to bring: Swimwear and flip-flops\nWe provide: Robes, towels and slippers\n\nFill in your consultation form: {consultLink}\n\nManage your booking: {manageLink}\n\n{findUs}\n\nWe look forward to seeing you.\nAlderwyn House · 01632 960 123' },
        review: { on: true, subject: 'Thank you for visiting Alderwyn House', body: 'Hello {first},\n\nThank you for visiting us. We hope you had a lovely, relaxing time.\n\nIf you have a minute, we’d love to hear how it went. It really helps other guests find us.\n\nLeave a review: {reviewLink}\n\nWe hope to see you again soon.\nAlderwyn House · 01632 960 123' },
        balance: { on: true, subject: 'Your balance for {ref} is due soon', body: 'Hello {first},\n\nThe balance for your stay on {when} is due soon.\n\nPayment:\nStill to pay: {due}\nDue by: {dueDate}\nBooking: {ref}\n\nPay now: {payLink}\n\nIf you’ve already paid, thank you, and please ignore this email.\nAlderwyn House · 01632 960 123' },
        changed: { on: true, subject: 'Your Alderwyn House booking {ref} has changed', body: 'Hello {first},\n\nWe’ve updated your booking. Here are your new details.\n\n{details}\n\nPayment:\nTotal: {total}\nPaid: {paid}{balanceLine}\n\nManage your booking: {manageLink}\n\nIf anything doesn’t look right, just reply to this email.\nAlderwyn House · 01632 960 123' },
        cancel: { on: true, subject: 'Your Alderwyn House booking {ref} is cancelled', body: 'Hello {first},\n\nYour booking has been cancelled.\n\nCancelled booking:\nBooking: {product}\nReference: {ref}\nWas for: {when}{reasonLine}{refundLine}\n\n{message}\n\nWe’re sorry not to see you this time. You’re always welcome to book again.\nAlderwyn House · 01632 960 123' },
        dayOf: { on: true, subject: 'Today at Alderwyn House', body: 'Hello {first},\n\nWe’re looking forward to seeing you today.\n\n{details}\n\nWhat to bring:\nBring: Swimwear and flip-flops\nWe provide: Robes, towels and slippers\n\nManage your booking: {manageLink}\n\n{findUs}\n\nSee you soon.\nAlderwyn House · 01632 960 123' },
        voucherExpiry: { on: true, subject: 'Your Alderwyn House gift voucher expires soon', body: 'Hello {name},\n\nJust a reminder that your gift voucher still has money on it, and it expires soon.\n\nYour gift voucher:\nCode: {code}\nLeft to spend: {balance}\nExpires: {expires}\n\nBook now: {site}book.html\n\nEnter the code when you pay.\nAlderwyn House · 01632 960 123' },
        channelWelcome: {on: true,subject: "Welcome to Alderwyn House: your spa break {ref}",body: "Hello {first},\n\nThank you for booking your spa break with us through {channelName}. We’re delighted you’re coming to stay.\n\n{details}\n\nTreatments during your stay:\nWhat we offer: Massages, facials and more from our therapists\nWhen: Any time during your stay, booked in advance\n\nAdd treatments to your stay: {treatLink}\n\nTell us who’d like what and roughly when, and we’ll arrange the times and send you the details.\n\nManage your booking: {manageLink}\n\n{findUs}\n\nWe look forward to welcoming you.\nAlderwyn House · 01632 960 123"},
        channelHouse: {on: true,subject: "Welcome to Alderwyn House: your whole house stay {ref}",body: "Hello {first},\n\nThank you for booking the whole house with us through {channelName}. We’re delighted you’re coming to stay.\n\n{details}\n\nTreatments during your stay:\nWhat we offer: Massages, facials and more from our therapists\nWhen: Any time during your stay, booked in advance\n\nAdd treatments to your stay: {treatLink}\n\nTell us who’d like what and roughly when, and we’ll arrange the times and send you the details.\n\nManage your booking: {manageLink}\n\n{findUs}\n\nWe look forward to welcoming you.\nAlderwyn House · 01632 960 123"},
        waitlist: { on: true, subject: 'A space has come up at Alderwyn House', body: 'Hello {first},\n\nGood news: a space has come up, and we’re letting you know first.\n\nThe space:\nBooking: {product}\nWhen: {when}\nGuests: {guests}\nHeld until: {until}\n\nBook it here: {bookLink}\n\nIf we don’t hear from you by {until}, we’ll offer it to the next person waiting.\nAlderwyn House · 01632 960 123' },
        // split the bill (user 2026-11-30): sent to each guest with their own payment link
        treatPay: { on: true, subject: "{whose} {treatment} at Alderwyn House", body: "Hello {guestFirst},\n\n{whose} {treatment} is booked for {treatTime} with {therapist}.\n\nAmount: {due}\n\nPay now: {payLink}\n\nYou can pay by card, Apple Pay or Google Pay. If you'd rather pay at reception, just let us know.\n\nAlderwyn House · 01632 960 123" },
        shareLink: { on: true, subject: "Your share for {product}, {when}", body: "Hello {guestFirst},\n\n{lead} has booked {product} at Alderwyn House for your group, and everyone is paying their own share.\n\nYour share:\nFor: {guestName}\nAmount: {due}\nPlease pay by: {dueDate}\n\nPay now: {payLink}\n\nYour share includes your own treatments and an equal part of the rest of the booking.\n\n{details}\n\n{findUs}\n\nWe look forward to welcoming you.\nAlderwyn House · 01632 960 123" },
        voucher: { on: true, image: "pool.jpg", heading: "A little time for you", subject: "{from} has sent you a Alderwyn House gift voucher", body: "Hello {name},\n\n{from} has sent you a gift voucher for Alderwyn House, our spa and cottage in the The Cotswolds countryside.\n\nYour gift voucher:\nValue: {value}\nFor: {name}\nFrom: {from}{messageLine}\nCode: {code}\nValid until: {expires}\n\nWhat it could be spent on:\n{ideas}\n\nBook your visit: {site}book.html\n\n{printLine}Enter your code when you pay online, or quote it when you call us on {phone}. You can spend it over more than one visit until it runs out.\n\nWe look forward to welcoming you.\nAlderwyn House · 01632 960 123" },
        voucherReceipt: { on: true, image: "loungers.jpg", heading: "Thank you for your gift", subject: "Your Alderwyn House gift voucher for {name} ({code})", body: "Hello {buyerFirst},\n\nThank you for buying a Alderwyn House gift voucher. {deliveryLine}\n\nYour gift voucher:\nValue: {value}\nFor: {name}\nFrom: {from}{messageLine}\nCode: {code}\nValid until: {expires}\n\n{printLine}Payment:\nTotal: {total}\nPaid by: {method}\nDate: {soldDate}\n\nIt can be spent on spa days, treatments and stays, over more than one visit until it runs out. Vouchers can’t be exchanged for cash.\n\nIf anything needs changing, just reply to this email or call us on {phone}.\n\nAlderwyn House · 01632 960 123" }
      }
    },
    // text messages (user 2026-11-27): switched on here for the whole platform; each booking says email, text or both.
    // Sent by the data job through Twilio (secrets TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, optional SMS_FROM).
    // Grimmitt Games licence fee (2026-11-28): a share of booking money taken. Locked in the admin: only Grimmitt Games changes it.
    platform: { name: 'Grimmitt Games', rates: [] },
    // the website's AI chat (2026-12-01): on or off, and how it should talk (Settings → AI Chat)
    chat: { on: true, style: '' },
    sms: { on: false, sender: 'Alderwyn', off: {}, templates: {
      confirm: 'Alderwyn House: you’re booked for {product} on {when} (ref {ref}). Manage it: {manageLink}',
      preArrival: 'Alderwyn House: see you on {when}. {consultLine}Manage your booking: {manageLink}',
      dayOf: 'Alderwyn House: we look forward to seeing you today. {arrive}Questions? Call {phone}',
      changed: 'Alderwyn House: your booking {ref} has changed. New details: {manageLink}',
      cancel: 'Alderwyn House: your booking {ref} for {when} is cancelled.',
      balance: 'Alderwyn House: the balance of {due} for {ref} is due by {dueDate}. Pay here: {payLink}',
      review: 'Thank you for visiting Alderwyn House. We’d love a review: {reviewLink}',
      waitlist: 'Alderwyn House: a space has come up for {product} on {when}. Book before {until}: {bookLink}' } },
    // alerts to the team (user 2026-11-27): new bookings and booking requests to the manager, schedule changes to each therapist
    alerts: { email: '', newBooking: true, requests: true, therapists: true },
    policies: {
      spa: 'Spa days are paid in full and are non-refundable. You can move your visit (subject to availability) by emailing us at least 30 days before.',
      stay: 'Spa breaks can be refunded if you cancel at least 30 days before arrival. With less notice the full cost is charged, and there are no refunds for leaving early.',
      house: '50% is paid now and the balance 6 weeks before arrival (bookings within 6 weeks are paid in full). Cancel 6+ months ahead and you can move your dates; 6+ weeks ahead, the deposit is kept; under 6 weeks, the full cost is kept. A £500 damage hold is placed on a card shortly before arrival (we email you a secure link to add it) and released within 48 hours of departure.'
    },
    // ways to pay (user 2026-11-30): switched on and off in Settings → Payments; card is always on. Split the bill: on bookings
    // for minGuests or more, the lead guest can pay their share and everyone else gets their own payment link, paid within payWithinHours.
    payments: { methods: { card: true, applepay: true, googlepay: true, bank: true, paypal: true, paypal3: true, klarna: true }, split: { on: true, minGuests: 2, payWithinHours: 48 } },    vouchers: {
      validMonths: 12,
      products: [{ id: 'day1', name: 'Day Spa gift voucher', price: 90, was: 100, value: 100, product: 'day', guests: 1, active: true }, { id: 'day2', name: 'Day Spa for Two gift voucher', price: 181, was: 200, value: 200, product: 'day', guests: 2, active: true }, { id: 'break2', name: 'Ensuite Spa Break for 2 gift voucher', price: 290, value: 290, product: 'break', guests: 2, active: true }]
    },
    // website gallery (user 2026-11-27): edited in the admin (Set-up → Gallery). src = the picture shown, full = the big one
    gallery: [{"id": "g1", "full": "wl/62.jpg", "src": "wl/62.jpg", "alt": "Morning sun through the trees at the front of the cottage", "tags": ["outside", "garden"]}, {"id": "g2", "full": "wl/28.jpg", "src": "wl/28.jpg", "alt": "The spa lounge, with armchairs beside the pool and the garden beyond", "tags": ["spa", "pool", "relax"]}, {"id": "g3", "full": "wl/305.jpg", "src": "wl/305.jpg", "alt": "Alderwyn House across the lawn on a sunny day", "tags": ["outside", "garden", "cottage", "summer"]}, {"id": "g4", "full": "wl/124.jpg", "src": "wl/124.jpg", "alt": "Loungers beside the pool, with fresh fruit water", "tags": ["spa", "pool", "relax"]}, {"id": "g5", "full": "wl/300.jpg", "src": "wl/300.jpg", "alt": "The spa: a long, light room with daybeds and the pool", "tags": ["spa", "relax", "pool"]}, {"id": "g6", "full": "wl/298.jpg", "src": "wl/298.jpg", "alt": "Rosemary-infused water in the relaxation room", "tags": ["spa", "relax", "food & drink"]}, {"id": "g7", "full": "wl/324.jpg", "src": "wl/324.jpg", "alt": "A colourful grazing board of fruit, crudités, breadsticks and treats", "tags": ["food & drink", "events"]}, {"id": "g8", "full": "wl/173.jpg", "src": "wl/173.jpg", "alt": "A grazing board with brownies, berries and cheeses", "tags": ["food & drink", "events"]}, {"id": "g9", "full": "wl/23.jpg", "src": "wl/23.jpg", "alt": "Afternoon tea with sandwiches, scones and cakes", "tags": ["food & drink", "afternoon tea"]}, {"id": "g10", "full": "wl/185.jpg", "src": "wl/185.jpg", "alt": "The sitting room, with a grand piano and an open fireplace", "tags": ["cottage", "inside", "stay"]}, {"id": "g11", "full": "wl/213.jpg", "src": "wl/213.jpg", "alt": "A four-poster bedroom with a sofa bed", "tags": ["bedroom", "stay"]}, {"id": "g12", "full": "wl/187.jpg", "src": "wl/187.jpg", "alt": "A bright bedroom with a double bed and a dressing table", "tags": ["bedroom", "stay"]}, {"id": "g13", "full": "wl/234.jpg", "src": "wl/234.jpg", "alt": "The dining room laid for a group meal", "tags": ["dining", "events", "groups"]}, {"id": "g14", "full": "wl/192.jpg", "src": "wl/192.jpg", "alt": "The long dining table laid for a celebration", "tags": ["dining", "events", "groups"]}, {"id": "g15", "full": "wl/127.jpg", "src": "wl/127.jpg", "alt": "The garden and orchard in summer", "tags": ["outside", "garden", "summer"]}, {"id": "g16", "full": "wl/58.jpg", "src": "wl/58.jpg", "alt": "The brick barn in the grounds", "tags": ["outside", "stay"]}, {"id": "g17", "full": "wl/235.jpg", "src": "wl/235.jpg", "alt": "An open-plan kitchen, dining and living room", "tags": ["inside", "stay", "groups"]}, {"id": "g18", "full": "wl/217.jpg", "src": "wl/217.jpg", "alt": "The spa from the far end, with the pool and garden views", "tags": ["spa", "pool", "relax"]}, {"id": "g19", "full": "wl/63.jpg", "src": "wl/63.jpg", "alt": "A double bedroom with gold cushions", "tags": ["bedroom", "stay"]}, {"id": "g20", "full": "wl/28.jpg", "src": "wl/28.jpg", "alt": "An orchid beside the pool", "tags": ["spa", "relax"]}],
    bankHolidays: ['2026-12-25', '2026-12-28', '2027-01-01', '2027-03-26', '2027-03-29', '2027-05-03', '2027-05-31', '2027-08-30', '2027-12-27', '2027-12-28']
  };

  // the demo team: four therapists, four rooms, and nobody real
  (function () { const T = D.staff[0].treatments, day = (a, b) => ({ shifts: [{ start: a, end: b }], breaks: [] }), wk = (days, a, b) => Object.fromEntries(days.map(d => [d, day(a, b)]));
    const P = (id, name, colour, pattern, i) => ({ id, name, role: 'Spa therapist', colour, email: '', phone: '', active: true, priority: i, maxHands: 360, holidayDays: 28, treatments: T.slice(), pattern });
    D.staff = [P('s1', 'Amelia Hart', '#a9803f', wk([1, 2, 3, 4, 5], '09:00', '18:00'), 1), P('s2', 'Sophie Lane', '#3f7f86', wk([0, 1, 2, 3, 6], '09:30', '18:30'), 1), P('s3', 'Priya Shah', '#8a5a83', wk([0, 2, 3, 4, 5, 6], '10:00', '18:00'), 1), P('s4', 'Grace Moore', '#5b7f4d', wk([0, 1, 4, 5, 6], '12:00', '20:00'), 1)];
    D.treatRooms = [{ id: 'tr1', name: 'The Willow Room', beds: 2, tags: ['headspa'], active: true }, { id: 'tr2', name: 'The Fern Room', beds: 1, tags: [], active: true }, { id: 'tr3', name: 'The Cedar Room', beds: 2, tags: ['headspa'], active: true }, { id: 'tr4', name: 'The Rowan Room', beds: 1, tags: [], active: true }];
    D.consult.endpoint = ''; })();
  if (typeof module !== 'undefined') module.exports = D; else root.YC_DEFAULTS = D;
})(this);
