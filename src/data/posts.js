const rawPosts = [
  {
    title: 'Should We Rent or Buy with Kids?',
    date: 'December 31, 2026',
    dateSort: '2026-12-31',
    excerpt: 'Buy if the household expects to stay seven years or longer; rent if the next move is already planned.',
    readTime: '4 min read',
    link: '/blog/rent-or-buy-with-kids',
    tags: ['Stewardship', 'Planning', 'Housing'],
    featured: false
  },
  {
    title: 'Is Refinancing for 1% Worth It?',
    date: 'December 29, 2026',
    dateSort: '2026-12-29',
    excerpt: 'Only if the monthly savings cover the closing costs before you sell or refinance again. On a $300,000 balance dropping from 7% to 6%, the break-even is about 11 months at LodeStar’s 2025 average of $2,207.',
    readTime: '4 min read',
    link: '/blog/is-refinancing-for-1-worth-it',
    tags: ['Stewardship', 'Planning', 'Debt'],
    featured: false
  },
  {
    title: 'What Is the True Cost of Owning a Minivan?',
    date: 'December 24, 2026',
    dateSort: '2026-12-24',
    excerpt: 'It is the sticker price plus five years of depreciation, fuel, insurance, maintenance, and financing. On a 2025 Honda Odyssey EX-L, Edmunds lists that five-year total at $47,695.',
    readTime: '4 min read',
    link: '/blog/true-cost-of-owning-a-minivan',
    tags: ['Stewardship', 'Planning', 'Vehicles'],
    featured: false
  },
  {
    title: '401k Match or Pay Off Debt First?',
    date: 'December 22, 2026',
    dateSort: '2026-12-22',
    excerpt: 'Take the match first. A typical 50% employer match returns fifty cents the same day; almost no ordinary debt rate beats that immediate, guaranteed return.',
    readTime: '4 min read',
    link: '/blog/401k-match-or-pay-off-debt-first',
    tags: ['Stewardship', 'Planning', 'Debt'],
    featured: false
  },
  {
    title: 'How Much to Save for College per Child?',
    date: 'December 17, 2026',
    dateSort: '2026-12-17',
    excerpt: 'Enough to cover roughly one-third of a public four-year degree, scaled to the child\u2019s current age. The monthly number is set by the years that remain, not by a fixed percentage of income.',
    readTime: '4 min read',
    link: '/blog/how-much-to-save-for-college-per-child',
    tags: ['Stewardship', 'Planning', 'College'],
    featured: false
  },
  {
    title: 'Should Catholics Tithe on Gross or Net?',
    date: 'December 10, 2026',
    dateSort: '2026-12-10',
    excerpt: 'Neither. The Church requires support according to ability, not a fixed base of gross or net. Households that use a percentage still choose the starting number themselves.',
    readTime: '4 min read',
    link: '/blog/should-catholics-tithe-on-gross-or-net',
    tags: ['Stewardship', 'Tithing', 'Planning'],
    featured: false
  },
  {
    title: 'Before December 31: A Catholic Household Year-End Checklist',
    date: 'December 8, 2026',
    dateSort: '2026-12-08',
    excerpt: 'Advent is a season of waiting; the tax calendar is not. Finish the year\u2019s giving, capture the full employer match, check the HSA and the emergency fund, and face the balances \u2014 before December 31.',
    readTime: '4 min read',
    link: '/blog/before-december-31-catholic-household-year-end-checklist',
    tags: ['Stewardship', 'Planning', 'Seasonal'],
    featured: false
  },
  {
    title: 'Is Debt a Sin for Catholics?',
    date: 'November 19, 2026',
    dateSort: '2026-11-19',
    excerpt: 'No. Debt itself is not a sin for Catholics. The Catechism treats freely contracted obligations as a demand of commutative justice that must be paid on time, not as something the Church forbids before it is taken on.',
    readTime: '4 min read',
    link: '/blog/is-debt-a-sin-for-catholics',
    tags: ['Stewardship', 'Planning', 'Debt'],
    featured: false
  },
  {
    title: 'Cast the Belt Before the Standards: St. Marcellus',
    date: 'October 30, 2026',
    dateSort: '2026-10-30',
    excerpt: 'On 21 July 298 Marcellus threw his military belt and vine staff before the standards and said he served only Jesus Christ. The household that has already claimed every surplus dollar cannot make that same public refusal.',
    readTime: '4 min read',
    link: '/blog/cast-the-belt-before-the-standards',
    tags: ['Stewardship', 'Seasonal', 'Courage'],
    featured: false
  },
  {
    title: 'Jude Asked Why Not the World: The Hidden Work of a Household',
    date: 'October 28, 2026',
    dateSort: '2026-10-28',
    excerpt: 'Jude asked at the Last Supper why Jesus would show himself to the disciples and not to the world. The unclaimed dollar is the household version of that same hidden keeping.',
    readTime: '4 min read',
    link: '/blog/jude-asked-why-not-the-world',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Bring the Spices Before Dawn: St. Mary Salome',
    date: 'October 22, 2026',
    dateSort: '2026-10-22',
    excerpt: 'Mary Salome and the other women carried spices they had already bought to the tomb while it was still dark. The myrrh was paid for before anyone knew the stone would move.',
    readTime: '4 min read',
    link: '/blog/bring-the-spices-before-dawn',
    tags: ['Stewardship', 'Seasonal', 'Mercy'],
    featured: false
  },
  {
    title: 'How Much Does an Extra $100 a Month Save on a Mortgage?',
    date: 'October 21, 2026',
    dateSort: '2026-10-21',
    excerpt: 'On a $350,000 loan at 6.5%, an extra $100 a month on the mortgage ends it 42 payments early and saves about $62,600 in interest. Here is the math, and when I would send that $100 elsewhere.',
    readTime: '4 min read',
    link: '/blog/extra-100-a-month-on-a-mortgage',
    tags: ['Stewardship', 'Planning', 'Debt'],
    featured: false
  },
  {
    title: 'Barefoot Past the Next Raise: St. Paul of the Cross',
    date: 'October 20, 2026',
    dateSort: '2026-10-20',
    excerpt: 'On 22 November 1720 the bishop vested Paul of the Cross in rough village wool and he walked out barefoot. A household that has already claimed the next raise cannot make that same refusal.',
    readTime: '4 min read',
    link: '/blog/barefoot-past-the-next-raise',
    tags: ['Stewardship', 'Seasonal', 'Poverty'],
    featured: false
  },
  {
    title: 'Count the Cost Before You Build: Lessons from St. Luke',
    date: 'October 14, 2026',
    dateSort: '2026-10-14',
    excerpt: 'Luke recorded the question Jesus put to every builder: which of you does not first sit down and count the cost? A household raising its tower without that number is building barns in the dark.',
    readTime: '4 min read',
    link: '/blog/count-the-cost-before-you-build-lessons-from-st-luke',
    tags: ['Stewardship', 'Seasonal', 'Planning'],
    featured: false
  },
  {
    title: 'Be Not Afraid of the Honest Number: Lessons from St. John Paul II',
    date: 'October 15, 2026',
    dateSort: '2026-10-15',
    excerpt: "His first words as pope were \u2018be not afraid.\u2019 The household that will not total its debts and state its savings rate is managing a fog \u2014 and the fog always lifts as a crisis.",
    readTime: '4 min read',
    link: '/blog/be-not-afraid-of-the-honest-number-lessons-from-st-john-paul-ii',
    tags: ['Stewardship', 'Seasonal', 'Courage'],
    featured: false
  },
  {
    title: 'Finish the Course: Lessons from Sts. Simon and Jude',
    date: 'October 16, 2026',
    dateSort: '2026-10-16',
    excerpt: 'They walked to Persia and never came back \u2014 the long, obscure middle was the whole assignment. The middle years of FI are not the waiting room; they are the formation.',
    readTime: '4 min read',
    link: '/blog/finish-the-course-lessons-from-sts-simon-and-jude',
    tags: ['Stewardship', 'Seasonal', 'Perseverance'],
    featured: false
  },

  {
    title: 'Give the Ring at the Gate: Lessons from St. Edward',
    date: 'October 13, 2026',
    dateSort: '2026-10-13',
    excerpt: 'Edward slipped the ring from his finger and pressed it into the beggar’s hand at the palace gate. A household that has already spent the next raise cannot make that same open-handed gift.',
    readTime: '4 min read',
    link: '/blog/give-the-ring-at-the-gate-lessons-from-st-edward',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },

  {
    title: 'Catalog the Miracles: Lessons from St. Carlo Acutis',
    date: 'October 12, 2026',
    dateSort: '2026-10-12',
    excerpt: 'Carlo limited himself to one hour of video games a week so the computer could list Eucharistic miracles. A free hour already spent on the next subscription cannot build that site.',
    readTime: '4 min read',
    link: '/blog/catalog-the-miracles-lessons-from-st-carlo-acutis',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Resign the Oriel Fellowship While You Still Can',
    date: 'October 9, 2026',
    dateSort: '2026-10-09',
    excerpt: 'Newman resigned the Oriel fellowship on 3 October, then knelt in the Littlemore chapel while Dominic Barberi’s cloak was still wet. A stipend already promised to the house cannot be handed back.',
    readTime: '4 min read',
    link: '/blog/resign-the-oriel-fellowship-while-you-still-can',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Lend the Three Loaves to the Friend at Midnight',
    date: 'October 8, 2026',
    dateSort: '2026-10-08',
    excerpt: 'He got up at midnight and would not stop knocking until the neighbor handed over three loaves. An empty bread box cannot host the traveler, and a card is not that neighbor.',
    readTime: '4 min read',
    link: '/blog/lend-the-three-loaves',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Interrupt the Ledger: Lessons from Pius V at Lepanto',
    date: 'October 7, 2026',
    dateSort: '2026-10-07',
    excerpt: 'Pius V left the treasurer mid-meeting and ordered Rome\'s bells rung before the Lepanto messenger arrived. A card left on the counter cannot pray the next decade.',
    readTime: '4 min read',
    link: '/blog/interrupt-the-ledger-lessons-from-pius-v-at-lepanto',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Refuse the See of Reggio: Lessons from St. Bruno',
    date: 'October 6, 2026',
    dateSort: '2026-10-06',
    excerpt: 'Bruno was offered the see of Reggio and the mitre that came with it. He walked back to a cell in Calabria instead. A household that has already spent the raise cannot make that walk.',
    readTime: '4 min read',
    link: '/blog/refuse-the-see-of-reggio-lessons-from-st-bruno',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Leave the Two Denarii: Lessons from the Jericho Road',
    date: 'October 5, 2026',
    dateSort: '2026-10-05',
    excerpt: 'The Samaritan set the wounded man on his own animal, then left two denarii with the innkeeper and promised to cover whatever else the night cost. A household with no open tab cannot make that promise.',
    readTime: '4 min read',
    link: '/blog/leave-the-two-denarii-lessons-from-the-jericho-road',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Hand Him the Sealed Bond: Lessons from Tobias',
    date: 'October 2, 2026',
    dateSort: '2026-10-02',
    excerpt: 'Tobit put the sealed bond in his son\'s hand: ten talents of silver left with Gabael, not to be spent on the road. Raphael walked with the boy until the purse was paid out whole.',
    readTime: '4 min read',
    link: '/blog/hand-him-the-sealed-bond-lessons-from-tobias',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Open the Christmas Shoes: Lessons from St. Thérèse',
    date: 'October 1, 2026',
    dateSort: '2026-10-01',
    excerpt: 'Thérèse heard her father say the shoes by the hearth would be filled for the last time. She dried the tears, ran downstairs, and opened them with joy. A denied want does not have to become a purchase.',
    readTime: '4 min read',
    link: '/blog/open-the-christmas-shoes-lessons-from-st-therese',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Copy the Manuscript: Lessons from St. Jerome',
    date: 'September 30, 2026',
    dateSort: '2026-09-30',
    excerpt: 'Jerome sat in a Bethlehem cave and copied Hebrew into Latin so the Church would not starve for the Word. Households that keep surplus unclaimed can still fund that same slow work of formation.',
    readTime: '4 min read',
    link: '/blog/copy-the-manuscript-lessons-from-st-jerome',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Cast Down the Dragon: Lessons from St. Michael',
    date: 'September 29, 2026',
    dateSort: '2026-09-29',
    excerpt: 'Michael and his angels threw the dragon down. Households that leave a share of surplus unclaimed can still refuse the quieter snare that every extra dollar is already spoken for.',
    readTime: '4 min read',
    link: '/blog/cast-down-the-dragon-lessons-from-st-michael',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Grind the Wheat: Lessons from St. Wenceslaus',
    date: 'September 28, 2026',
    dateSort: '2026-09-28',
    excerpt: 'St. Wenceslaus rose at night, barefoot, to grind wheat and bake bread for the poor with his own hands. Households that leave surplus unclaimed can still answer that same quiet call.',
    readTime: '4 min read',
    link: '/blog/grind-the-wheat-lessons-from-st-wenceslaus',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Compose the Hymn: Lessons from Blessed Herman',
    date: 'September 25, 2026',
    dateSort: '2026-09-25',
    excerpt: 'Born twisted and barely able to speak, Blessed Herman still wrote the Salve Regina from his cell. Households that keep real surplus free can still offer the better part when health or schedule feels locked.',
    readTime: '4 min read',
    link: '/blog/compose-the-hymn-lessons-from-blessed-herman',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Ransom the Captive: Lessons from Our Lady of Mercy',
    date: 'September 24, 2026',
    dateSort: '2026-09-24',
    excerpt: 'Peter Nolasco looked at the Christian slaves and said, “Behold eternal treasures which never fail.” Households that keep real surplus free can treat the next captive need the same way.',
    readTime: '4 min read',
    link: '/blog/ransom-the-captive-lessons-from-our-lady-of-mercy',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Offer the First Coin: Lessons from Padre Pio',
    date: 'September 23, 2026',
    dateSort: '2026-09-23',
    excerpt: 'When the hospital was only an idea, Padre Pio pulled a single coin from his pocket and handed it over as the first gift. Families that treat every small surplus the same way keep the ledger open for real works of mercy.',
    readTime: '4 min read',
    link: '/blog/offer-the-first-coin-lessons-from-padre-pio',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Stand with the Legion: Lessons from St. Maurice',
    date: 'September 22, 2026',
    dateSort: '2026-09-22',
    excerpt: 'When the emperor ordered sacrifice to the gods, Maurice and the Theban Legion refused as one body. Households that keep unclaimed surplus can make the same quiet refusal when fidelity costs a job, a raise, or a lifestyle.',
    readTime: '4 min read',
    link: '/blog/stand-with-the-legion-lessons-from-st-maurice',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Leave the Tax Booth: Lessons from St. Matthew',
    date: 'September 21, 2026',
    dateSort: '2026-09-21',
    excerpt: 'Matthew rose from the customs post the moment Jesus said “Follow me.” Households that release the claim on every extra dollar keep the same free hand for the next call of mercy or vocation.',
    readTime: '4 min read',
    link: '/blog/leave-the-tax-booth-lessons-from-st-matthew',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Travel Light: Lessons from St. Joseph of Cupertino',
    date: 'September 18, 2026',
    dateSort: '2026-09-18',
    excerpt: 'On his deathbed Joseph of Cupertino told his superior he had nothing left to resign. Households that keep no fixed claims on surplus can answer the next transfer without panic.',
    readTime: '4 min read',
    link: '/blog/travel-light-lessons-from-st-joseph-of-cupertino',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Sell the Tapestries: Lessons from St. Robert Bellarmine',
    date: 'September 17, 2026',
    dateSort: '2026-09-17',
    excerpt: 'When famine hit Rome, Cardinal Bellarmine tore the tapestries from his walls and sold them for the poor. “The walls won’t catch cold,” he said. Families that keep real surplus can do the same with their own comforts.',
    readTime: '4 min read',
    link: '/blog/sell-the-tapestries-lessons-from-st-robert-bellarmine',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Give Away the Inheritance: Lessons from St. Cyprian',
    date: 'September 16, 2026',
    dateSort: '2026-09-16',
    excerpt: 'Cyprian distributed his entire fortune to the poor the hour he turned to Christ. Households that release the claim on surplus keep the same free hand for mercy when the need appears.',
    readTime: '4 min read',
    link: '/blog/give-away-the-inheritance-lessons-from-st-cyprian',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Stand Beside the Cross: Lessons from Our Lady of Sorrows',
    date: 'September 15, 2026',
    dateSort: '2026-09-15',
    excerpt: 'Mary stood at the foot of the Cross while others fled. A household that keeps real margin can stay present when sorrow lands instead of scrambling for the next dollar or distraction.',
    readTime: '4 min read',
    link: '/blog/stand-beside-the-cross-lessons-from-our-lady-of-sorrows',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Leave Room for the Cross: Lessons from Its Exaltation',
    date: 'September 14, 2026',
    dateSort: '2026-09-14',
    excerpt: 'Christ emptied Himself and took the form of a slave. Households that claim every dollar have no free hand when the real cross arrives.',
    readTime: '4 min read',
    link: '/blog/leave-room-for-the-cross-lessons-from-its-exaltation',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Open the Mantle: Lessons from St. Nicholas of Tolentino',
    date: 'September 10, 2026',
    dateSort: '2026-09-10',
    excerpt: 'When the prior stopped him, the bread under St. Nicholas’s mantle turned to roses. Families that keep a real surplus can open the same hand without counting the cost.',
    readTime: '4 min read',
    link: '/blog/open-the-mantle-lessons-from-st-nicholas-of-tolentino',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Begin in the Small: Lessons from Mary\'s Nativity',
    date: 'September 8, 2026',
    dateSort: '2026-09-08',
    excerpt: 'Joachim and Anne received the child in an ordinary house after long waiting. Families that keep the cradle and the budget small leave room for the grace that arrives quietly and grows without fanfare.',
    readTime: '4 min read',
    link: '/blog/begin-in-the-small-lessons-from-marys-nativity',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Cut the Royal Hair: Lessons from St. Cloud',
    date: 'September 7, 2026',
    dateSort: '2026-09-07',
    excerpt: 'Cloud cut his long royal hair before the bishop, renouncing the Frankish throne. Families that cut the claim on every extra dollar free surplus for vocation and the poor.',
    readTime: '4 min read',
    link: '/blog/cut-the-royal-hair-lessons-from-st-cloud',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Leave the Court for the Cave: Lessons from St. Rosalia',
    date: 'September 4, 2026',
    dateSort: '2026-09-04',
    excerpt: 'Rosalia left the Palermo court and carved her resolution on the cave wall. Families that trade lifestyle inflation for a simpler rule gain the quiet margin prayer and mercy actually need.',
    readTime: '4 min read',
    link: '/blog/leave-the-court-for-the-cave-lessons-from-st-rosalia',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Pay the Debt of Justice: Lessons from St. Gregory the Great',
    date: 'September 3, 2026',
    dateSort: '2026-09-03',
    excerpt: 'Gregory sold the family estates and founded monasteries. Surplus left in checking is already owed — when we meet the needy we pay a debt of justice, not offer a gift.',
    readTime: '4 min read',
    link: '/blog/pay-the-debt-of-justice-lessons-from-st-gregory-the-great',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Books We Keep in the House',
    date: 'September 3, 2026',
    dateSort: '2026-09-03',
    excerpt: 'A short shelf we actually reread — not a coffee-table stack. Six TAN titles that train ordered love, detachment, and a household rule of prayer.',
    readTime: '6 min read',
    link: '/blog/books-we-keep-in-the-house',
    tags: ['Stewardship', 'Prayer'],
    featured: true
  },
  {
    title: 'Give the Windfall a Job: Lessons from St. Ingrid',
    date: 'September 2, 2026',
    dateSort: '2026-09-02',
    excerpt: 'Ingrid gave the unexpected inheritance to the poor and the Church before claiming it for herself. Windfalls keep their freedom when they are assigned a job the same day they arrive.',
    readTime: '4 min read',
    link: '/blog/give-the-windfall-a-job-lessons-from-st-ingrid',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'Purchasing Is a Moral Act: Lessons from Creation Day',
    date: 'September 1, 2026',
    dateSort: '2026-09-01',
    excerpt: 'Every purchase is a vote for a kind of world. Catholic households that treat the cart as a moral act keep the ledger and the conscience aligned.',
    readTime: '4 min read',
    link: '/blog/purchasing-is-a-moral-act-lessons-from-creation-day',
    tags: ['Stewardship', 'Seasonal'],
    featured: false
  },
  {
    title: 'Give Away the Horse: Lessons from St. Aidan',
    date: 'August 31, 2026',
    dateSort: '2026-08-31',
    excerpt: 'Aidan gave the king’s gift horse to the first beggar he met. Surplus that stays unclaimed can move the same day the need appears.',
    readTime: '4 min read',
    link: '/blog/give-away-the-horse-lessons-from-st-aidan',
    tags: ['Stewardship', 'Seasonal', 'Tithing'],
    featured: false
  },
  {
    title: 'He Must Increase: Lessons from St. John the Baptist',
    date: 'August 29, 2026',
    dateSort: '2026-08-29',
    excerpt: 'John pointed away from himself so Christ could be seen. Households that refuse to make lifestyle the center leave room for the same decrease.',
    readTime: '4 min read',
    link: '/blog/he-must-increase-lessons-from-st-john-the-baptist',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Order Your Loves: Lessons from St. Augustine',
    date: 'August 28, 2026',
    dateSort: '2026-08-28',
    excerpt: 'Augustine learned that disordered love turns even good things into weights. Ordering the loves first keeps the budget from becoming a second master.',
    readTime: '4 min read',
    link: '/blog/order-your-loves-lessons-from-st-augustine',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Stay the Course: Lessons from St. Monica',
    date: 'August 27, 2026',
    dateSort: '2026-08-27',
    excerpt: 'Monica prayed and waited through years of her son’s wandering. Long obedience in the same direction is the household version of her tears.',
    readTime: '4 min read',
    link: '/blog/stay-the-course-lessons-from-st-monica',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Form Children, Not Status: Lessons from St. Joseph Calasanz',
    date: 'August 26, 2026',
    dateSort: '2026-08-26',
    excerpt: 'Calasanz opened free schools for the poor instead of chasing status. Families that form children rather than project image keep the same priority in the budget.',
    readTime: '4 min read',
    link: '/blog/form-children-not-status-lessons-from-st-joseph-calasanz',
    tags: ['Stewardship', 'Seasonal', 'Prayer'],
    featured: false
  },
  {
    title: 'Is It a Sin to Retire Early? A Catholic Answer on FIRE',
    date: 'August 20, 2026',
    dateSort: '2026-08-20',
    excerpt: 'No. Early retirement is not sinful in itself, but the Church calls work a duty, so the plan is judged by what the freedom is for. What FIRE gets right, where it goes wrong, and a three-question test.',
    readTime: '5 min read',
    link: '/blog/is-fire-compatible-with-catholicism',
    tags: ['Stewardship', 'FI'],
    featured: true
  },
  {
    title: 'How Much Should a Catholic Tithe? A Budget That Gives First',
    date: 'August 15, 2026',
    dateSort: '2026-08-15',
    excerpt: 'The Church sets no fixed percentage; each Catholic supports the Church according to ability (CCC 2043). Many families use 10% as a benchmark. Here is a budget that takes it out first.',
    readTime: '5 min read',
    link: '/blog/how-to-budget-as-a-catholic-family-with-tithing-first',
    tags: ['Stewardship', 'Tithing', 'Budget'],
    featured: false
  },
  {
    title: 'How Big Should a Catholic Family’s Emergency Fund Be?',
    date: 'August 12, 2026',
    dateSort: '2026-08-12',
    excerpt: 'Three to six months of essential expenses, tithe included, built after a $1,000–$2,000 starter fund. One-income and large families should aim high, and keep giving while the fund grows.',
    readTime: '4 min read',
    link: '/blog/building-an-emergency-fund-without-neglecting-the-tithe',
    tags: ['Stewardship', 'Tithing', 'Emergency'],
    featured: false
  },
  {
    title: 'How Should Catholics Invest? Faith-Based Investing Basics',
    date: 'August 10, 2026',
    dateSort: '2026-08-10',
    excerpt: 'Take the full 401(k) match, hold low-cost index or target-date funds, and decide deliberately whether to add moral screens. A plain starting point for Catholic households with surplus to invest.',
    readTime: '5 min read',
    link: '/blog/faith-based-investing-basics-for-catholic-households',
    tags: ['Stewardship', 'Investing'],
    featured: false
  },
  {
    title: 'Build Margin for Catholic Families',
    date: 'August 5, 2026',
    dateSort: '2026-08-05',
    excerpt: 'Margin is the practical foundation of faithful FI. Without it, every good intention collides with the next bill.',
    readTime: '4 min read',
    link: '/blog/build-margin-for-catholic-families',
    tags: ['Stewardship', 'FI'],
    featured: true
  },
  {
    title: 'Why FI for Catholics',
    date: 'August 1, 2026',
    dateSort: '2026-08-01',
    excerpt: 'Financial independence is not an end. For Catholic families it is a means to freer obedience and quieter generosity.',
    readTime: '4 min read',
    link: '/blog/why-fi-for-catholics',
    tags: ['Stewardship', 'FI'],
    featured: true
  },
  {
    title: 'How Do You Start on the Path to Financial Independence?',
    date: 'July 28, 2026',
    dateSort: '2026-07-28',
    excerpt: 'One shared goal, rough numbers, one calculator run and one change this month. Seven steps for a Catholic household starting toward financial independence from zero.',
    readTime: '5 min read',
    link: '/blog/how-to-get-started-on-your-fi-path',
    tags: ['Stewardship', 'FI'],
    featured: true
  },
  {
    title: 'Why Financial Independence Is for Everyone',
    date: 'July 20, 2026',
    dateSort: '2026-07-20',
    excerpt: 'FI is not reserved for high earners. The math works for any household willing to keep a gap and put it to work.',
    readTime: '4 min read',
    link: '/blog/why-fi-for-everyone',
    tags: ['Stewardship', 'FI'],
    featured: false
  }
];

export const allPosts = rawPosts.filter((post) => {
  return post && post.title && post.link;
});

export const allTags = [
  ...new Set(allPosts.flatMap((p) => p.tags || []))
].sort();

export const featuredPosts = allPosts.filter((p) => p.featured);

export const PILLAR_LINKS = [
  {
    to: '/blog/why-fi-for-catholics',
    label: 'Why FI for Catholics',
    blurb: 'The deeper why behind the numbers'
  },
  {
    to: '/blog/is-fire-compatible-with-catholicism',
    label: 'Is FIRE Compatible?',
    blurb: 'A clear answer for Catholic households'
  },
  {
    to: '/blog/how-to-get-started-on-your-fi-path',
    label: 'How to Get Started',
    blurb: 'One clear path for Catholic households'
  },
  {
    to: '/blog/build-margin-for-catholic-families',
    label: 'Build Margin',
    blurb: 'The practical foundation of faithful FI'
  }
];

export function getPostByPath(pathname) {
  if (!pathname) return null;
  const normalized = pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
  return allPosts.find((p) => p.link === normalized) || null;
}

export function getRelatedPosts(currentLink, limit = 3) {
  if (!currentLink) return allPosts.filter((p) => p.featured).slice(0, limit);
  const normalized = currentLink.endsWith('/') && currentLink.length > 1
    ? currentLink.slice(0, -1)
    : currentLink;
  const current = allPosts.find((p) => p.link === normalized);
  if (!current) return allPosts.filter((p) => p.featured).slice(0, limit);
  const currentTags = new Set(current.tags || []);
  const scored = allPosts
    .filter((p) => p.link !== normalized)
    .map((p) => {
      const shared = (p.tags || []).filter((t) => currentTags.has(t)).length;
      const featuredBoost = p.featured ? 1.5 : 0;
      return { post: p, score: shared + featuredBoost };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.post.dateSort.localeCompare(a.post.dateSort));
  const related = scored.slice(0, limit).map((x) => x.post);
  if (related.length >= limit) return related;
  const used = new Set([normalized, ...related.map((p) => p.link)]);
  for (const p of allPosts) {
    if (related.length >= limit) break;
    if (!used.has(p.link) && p.featured) {
      related.push(p);
      used.add(p.link);
    }
  }
  return related;
}




