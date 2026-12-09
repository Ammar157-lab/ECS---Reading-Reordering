import { Passage } from '../types';

export const PASSAGES_BATCH_1: Passage[] = [
  {
    id: 1,
    title: 'Signs on the coast road',
    genre: 'Report',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a report. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'This report gives information about the traffic problems on the coast road.',
    sentences: [
      {
        id: 'p1-s1',
        text: 'This road is busy during the summer when tourists visit the area.',
        clueType: 'Opening Link',
        rationale:
          '"This road" links directly back to "the coast road" in the opening anchor sentence and introduces the summer tourists.',
      },
      {
        id: 'p1-s2',
        text: 'They do not know the road well because many of them are here for the first time.',
        clueType: 'Pronoun Reference',
        rationale:
          'The pronouns "They" and "them" refer back to "tourists" introduced in the previous sentence.',
      },
      {
        id: 'p1-s3',
        text: 'For this reason, it is easy for them to take a wrong turn and get lost.',
        clueType: 'Cause & Effect',
        rationale:
          '"For this reason" explains the consequence of tourists visiting for the first time and not knowing the route.',
      },
      {
        id: 'p1-s4',
        text: 'When drivers stop suddenly to check maps, long queues quickly form behind them.',
        clueType: 'Example / Detail',
        rationale:
          'Shows the specific traffic problem caused when lost drivers ("When drivers stop") hesitate on the road.',
      },
      {
        id: 'p1-s5',
        text: 'This is why we think there should be clearer signs along the main junctions.',
        clueType: 'Cause & Effect',
        rationale:
          '"This is why" connects the congestion problem directly to the report’s recommendation for clearer signs.',
      },
      {
        id: 'p1-s6',
        text: 'These signs will help visitors find their way safely to our coastal town.',
        clueType: 'Conclusion',
        rationale:
          '"These signs" refers back to the "clearer signs" just proposed and closes the report with the expected benefit.',
      },
    ],
    overallSummary:
      'The report moves logically from naming the busy summer road, to introducing the tourists ("They"), explaining why they get lost ("For this reason"), showing the traffic queue result, and recommending signs ("These signs") to fix it.',
  },
  {
    id: 2,
    title: 'Instructions for office visitors',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from some instructions. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'If you are visiting our office for the first time, please follow these instructions.',
    sentences: [
      {
        id: 'p2-s1',
        text: 'You should go straight to the front desk upon arrival and give your name and address.',
        clueType: 'Opening Link',
        rationale:
          '"Upon arrival" marks the natural starting action for a first-time visitor entering the building.',
      },
      {
        id: 'p2-s2',
        text: 'A member of staff will write this information in the official visitor book.',
        clueType: 'Pronoun Reference',
        rationale:
          '"this information" refers directly back to "your name and address" given in the first step.',
      },
      {
        id: 'p2-s3',
        text: 'Next, he or she will ask you to wait briefly while printing a visitor identity card.',
        clueType: 'Sequence / Time',
        rationale:
          '"Next" signals the following action by "he or she" (the member of staff from the previous sentence).',
      },
      {
        id: 'p2-s4',
        text: 'You can then use the card to scan through the main security gate.',
        clueType: 'Sequence / Time',
        rationale:
          '"then use the card" refers back to the "visitor identity card" just issued in step 3.',
      },
      {
        id: 'p2-s5',
        text: 'Once inside, please keep the card visible on your jacket throughout your meeting.',
        clueType: 'Sequence / Time',
        rationale:
          '"Once inside" follows directly after passing through the security gate.',
      },
      {
        id: 'p2-s6',
        text: 'Before you leave the building, please return the card to the front desk.',
        clueType: 'Conclusion',
        rationale:
          '"Before you leave" clearly signals the final step at the end of the visit.',
      },
    ],
    overallSummary:
      'Procedural texts follow strict chronological order: arrival at the desk -> staff recording "this information" -> issuing "a card" -> using "the card" at the gate -> wearing it inside -> returning it "Before you leave".',
  },
  {
    id: 3,
    title: 'How a public library card works',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a library guide. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'New residents can apply for a free city library card in just a few minutes.',
    sentences: [
      {
        id: 'p3-s1',
        text: 'First, bring a valid photo ID and a recent utility bill to the customer desk.',
        clueType: 'Sequence / Time',
        rationale:
          '"First" establishes the initial requirement needed to begin the card application.',
      },
      {
        id: 'p3-s2',
        text: 'A librarian will check these documents to confirm your local home address.',
        clueType: 'Pronoun Reference',
        rationale:
          '"these documents" refers directly to the "photo ID and a recent utility bill" mentioned in the first step.',
      },
      {
        id: 'p3-s3',
        text: 'After confirming your details, they will enter your profile into the library system.',
        clueType: 'Sequence / Time',
        rationale:
          '"After confirming your details" builds chronologically on the address check.',
      },
      {
        id: 'p3-s4',
        text: 'You will then choose a four-digit PIN for your personal online account.',
        clueType: 'Sequence / Time',
        rationale:
          '"then" advances the setup process immediately after your profile is entered into the system.',
      },
      {
        id: 'p3-s5',
        text: 'With that PIN, you can borrow up to ten books or download digital audiobooks.',
        clueType: 'Pronoun Reference',
        rationale:
          '"With that PIN" links directly to the "four-digit PIN" created in the previous sentence.',
      },
      {
        id: 'p3-s6',
        text: 'Items are normally loaned for three weeks, though you may renew them online.',
        clueType: 'Example / Detail',
        rationale:
          '"Items" expands on the books and audiobooks you can borrow, explaining the loan period.',
      },
      {
        id: 'p3-s7',
        text: 'However, late returns will result in a small daily fee on your account.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" introduces the important warning about what happens if those loaned items are not returned or renewed.',
      },
    ],
    overallSummary:
      'Each step chains cleanly to the next: bringing documents -> checking "these documents" -> entering details -> choosing "a PIN" -> borrowing with "that PIN" -> loan duration -> late fee exception.',
  },
  {
    id: 4,
    title: 'The life of Marie Curie',
    genre: 'Biography',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a short biography. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Marie Curie was born in Warsaw, Poland, in 1867 into a family of teachers.',
    sentences: [
      {
        id: 'p4-s1',
        text: 'From a young age, she showed an extraordinary talent for mathematics and physics.',
        clueType: 'Opening Link',
        rationale:
          '"From a young age" naturally follows her birth year and family background in the opening anchor.',
      },
      {
        id: 'p4-s2',
        text: 'Because women were barred from Polish universities then, she moved to Paris in 1891.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains why she could not pursue her talent in Poland and moves the timeline to 1891 in Paris.',
      },
      {
        id: 'p4-s3',
        text: 'There, she studied at the Sorbonne and lived modestly in a small attic room.',
        clueType: 'Pronoun Reference',
        rationale:
          '"There" points directly back to "Paris" at the end of the previous sentence.',
      },
      {
        id: 'p4-s4',
        text: 'Shortly after graduating, she met and married French physicist Pierre Curie.',
        clueType: 'Sequence / Time',
        rationale:
          '"Shortly after graduating" continues her timeline in Paris following her studies at the Sorbonne.',
      },
      {
        id: 'p4-s5',
        text: 'Together, the couple spent years isolating two new radioactive elements from ore.',
        clueType: 'Pronoun Reference',
        rationale:
          '"the couple" refers directly to Marie and Pierre Curie from the marriage sentence.',
      },
      {
        id: 'p4-s6',
        text: 'Their tireless research eventually earned Marie two Nobel Prizes in separate sciences.',
        clueType: 'Conclusion',
        rationale:
          '"Their tireless research" summarizes the couple’s joint work and concludes with her historic achievement.',
      },
    ],
    overallSummary:
      'Biographical chronology moves from childhood talent -> moving to Paris -> studying "There" -> marrying Pierre -> "the couple" researching -> "Their" Nobel legacy.',
  },
  {
    id: 5,
    title: 'Composting kitchen waste at home',
    genre: 'Process',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below explain how to make garden compost. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Making your own compost is an easy way to turn kitchen scraps into rich garden soil.',
    sentences: [
      {
        id: 'p5-s1',
        text: 'Start by placing a wooden or plastic compost bin in a shaded corner of your yard.',
        clueType: 'Sequence / Time',
        rationale:
          '"Start by" clearly introduces the very first physical step in setting up a compost system.',
      },
      {
        id: 'p5-s2',
        text: 'At the bottom of this bin, lay a loose layer of small twigs to allow air circulation.',
        clueType: 'Pronoun Reference',
        rationale:
          '"this bin" refers back to the "wooden or plastic compost bin" placed in the previous step.',
      },
      {
        id: 'p5-s3',
        text: 'Over the twigs, add alternating layers of wet food scraps and dry autumn leaves.',
        clueType: 'Opening Link',
        rationale:
          '"Over the twigs" builds upward directly on top of the twig base layer just described.',
      },
      {
        id: 'p5-s4',
        text: 'Avoid putting meat or dairy into the pile, as these items attract unwanted pests.',
        clueType: 'Example / Detail',
        rationale:
          'Clarifies what food scraps belong in "the pile" right after introducing food scraps.',
      },
      {
        id: 'p5-s5',
        text: 'Every two weeks, turn the mixture with a garden fork to keep oxygen flowing.',
        clueType: 'Sequence / Time',
        rationale:
          'Moves from building the pile to ongoing maintenance ("Every two weeks, turn the mixture").',
      },
      {
        id: 'p5-s6',
        text: 'Within four to six months, the material will break down into dark, crumbly humus.',
        clueType: 'Sequence / Time',
        rationale:
          '"Within four to six months" marks the result of turning the mixture over time.',
      },
      {
        id: 'p5-s7',
        text: 'You can then spread this nutrient-rich soil around flower beds and vegetable plants.',
        clueType: 'Conclusion',
        rationale:
          '"this nutrient-rich soil" links back to the "dark, crumbly humus" and completes the cycle.',
      },
    ],
    overallSummary:
      'The process moves spatially and chronologically: place a bin -> line the bottom of "this bin" with twigs -> layer scraps "Over the twigs" -> exclude meat -> turn every two weeks -> wait months -> spread the finished soil.',
  },
  {
    id: 6,
    title: 'Annual park cleanup notice',
    genre: 'Notice',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a community notice. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'The Riverside Community Association is organizing its annual park cleanup this Saturday.',
    sentences: [
      {
        id: 'p6-s1',
        text: 'Volunteers should meet near the east entrance pavilion at 8:30 in the morning.',
        clueType: 'Opening Link',
        rationale:
          'Gives the essential meeting place and time immediately after announcing the Saturday event.',
      },
      {
        id: 'p6-s2',
        text: 'At the pavilion, team leaders will distribute heavy-duty gloves and recycling bags.',
        clueType: 'Pronoun Reference',
        rationale:
          '"At the pavilion" picks up the exact meeting spot named in sentence 1.',
      },
      {
        id: 'p6-s3',
        text: 'Each group will then be assigned a specific walking trail or picnic zone to clear.',
        clueType: 'Sequence / Time',
        rationale:
          '"Each group will then" follows receiving equipment from the team leaders.',
      },
      {
        id: 'p6-s4',
        text: 'Because some paths near the creek are muddy, please wear waterproof boots.',
        clueType: 'Example / Detail',
        rationale:
          'Connects directly to the "walking trail" assignments with practical safety clothing advice.',
      },
      {
        id: 'p6-s5',
        text: 'Work will finish at noon when all filled bags are collected by city trucks.',
        clueType: 'Sequence / Time',
        rationale:
          'Advances the schedule from the 8:30 start and cleanup work to the noon finish.',
      },
      {
        id: 'p6-s6',
        text: 'Afterward, everyone is invited to stay for free sandwiches and cold drinks.',
        clueType: 'Conclusion',
        rationale:
          '"Afterward" clearly comes after work finishes at noon.',
      },
    ],
    overallSummary:
      'Event notices follow time order: meeting at the pavilion -> receiving gloves "At the pavilion" -> trail assignments -> trail footwear tip -> noon finish -> "Afterward" lunch.',
  },
  {
    id: 7,
    title: 'How solar panels power a home',
    genre: 'Process',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below explain how rooftop solar panels work. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Rooftop solar panels allow homeowners to generate clean electricity directly from sunlight.',
    sentences: [
      {
        id: 'p7-s1',
        text: 'Each panel contains dozens of silicon cells designed to absorb incoming daylight.',
        clueType: 'Opening Link',
        rationale:
          'Explains the basic component inside "Each panel" right after introducing rooftop solar panels.',
      },
      {
        id: 'p7-s2',
        text: 'When photons hit these silicon cells, they knock electrons loose to create a flow.',
        clueType: 'Pronoun Reference',
        rationale:
          '"these silicon cells" refers directly back to the "silicon cells" introduced in the previous sentence.',
      },
      {
        id: 'p7-s3',
        text: 'This electrical flow leaves the roof as direct current, commonly known as DC power.',
        clueType: 'Pronoun Reference',
        rationale:
          '"This electrical flow" links straight to "create a flow" and names its form (DC power).',
      },
      {
        id: 'p7-s4',
        text: 'However, standard household appliances cannot run safely on direct current alone.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" introduces the problem with "direct current" that requires the next device.',
      },
      {
        id: 'p7-s5',
        text: 'For this reason, the wires lead into an inverter box mounted beside the meter.',
        clueType: 'Cause & Effect',
        rationale:
          '"For this reason" explains why an inverter is required—to solve the DC incompatibility problem.',
      },
      {
        id: 'p7-s6',
        text: 'That device converts the energy into alternating current suitable for lights and ovens.',
        clueType: 'Pronoun Reference',
        rationale:
          '"That device" refers back to the "inverter box" just introduced.',
      },
      {
        id: 'p7-s7',
        text: 'Any surplus power not used immediately is sent back to the neighborhood utility grid.',
        clueType: 'Conclusion',
        rationale:
          'Concludes the energy path by describing what happens to leftover usable alternating current.',
      },
    ],
    overallSummary:
      'Energy flow is traced step-by-step: silicon cells -> "these silicon cells" create "a flow" -> "This electrical flow" is DC -> "However" appliances need AC -> "For this reason" an inverter -> "That device" converts it -> surplus goes to grid.',
  },
  {
    id: 8,
    title: 'City bike-share expansion report',
    genre: 'Report',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a municipal report. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Last year, the city council launched a pilot bike-sharing program in the downtown district.',
    sentences: [
      {
        id: 'p8-s1',
        text: 'At first, only two hundred bicycles were placed across fifteen central docking stations.',
        clueType: 'Sequence / Time',
        rationale:
          '"At first" establishes the initial scale of the pilot program launched last year.',
      },
      {
        id: 'p8-s2',
        text: 'Despite the modest size, commuters completed over forty thousand trips within six months.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Despite the modest size" directly contrasts with "only two hundred bicycles" in sentence 1.',
      },
      {
        id: 'p8-s3',
        text: 'Survey responses showed that riders especially appreciated avoiding morning parking fees.',
        clueType: 'Example / Detail',
        rationale:
          'Explains why commuters took so many trips by citing rider survey feedback.',
      },
      {
        id: 'p8-s4',
        text: 'On the other hand, residents in outer neighborhoods complained that stations stopped too far away.',
        clueType: 'Contrast / Shift',
        rationale:
          '"On the other hand" balances the positive downtown rider feedback with outer neighborhood complaints.',
      },
      {
        id: 'p8-s5',
        text: 'To address that gap, the transport office plans to install thirty new docks this autumn.',
        clueType: 'Cause & Effect',
        rationale:
          '"that gap" refers back to the missing outer-neighborhood coverage mentioned by residents.',
      },
      {
        id: 'p8-s6',
        text: 'Half of these added bikes will feature electric assist for steeper hillside streets.',
        clueType: 'Example / Detail',
        rationale:
          '"these added bikes" elaborates on the expansion planned with the thirty new docks.',
      },
      {
        id: 'p8-s7',
        text: 'Officials expect the wider network to reduce short car journeys by twelve percent.',
        clueType: 'Conclusion',
        rationale:
          'Concludes the report with the projected city-wide outcome of "the wider network".',
      },
    ],
    overallSummary:
      'The report contrasts initial small scale ("At first") against strong demand ("Despite the modest size"), balances rider praise with suburban complaints ("On the other hand"), then explains the expansion ("To address that gap") and expected impact.',
  },
  {
    id: 9,
    title: 'Why leaves change color in autumn',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a science magazine article. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Every autumn, green forests across northern regions transform into bright shades of gold and red.',
    sentences: [
      {
        id: 'p9-s1',
        text: 'Throughout spring and summer, leaves act as busy factories producing food for trees.',
        clueType: 'Sequence / Time',
        rationale:
          'Steps back to explain the spring/summer baseline before autumn arrives.',
      },
      {
        id: 'p9-s2',
        text: 'This process relies on chlorophyll, a green pigment that captures energy from sunlight.',
        clueType: 'Pronoun Reference',
        rationale:
          '"This process" refers directly to food production in leaves and introduces chlorophyll.',
      },
      {
        id: 'p9-s3',
        text: 'Because chlorophyll is so abundant, it hides other natural colors already inside the leaf.',
        clueType: 'Example / Detail',
        rationale:
          'Explains why leaves look green all summer—chlorophyll masks underlying yellow and orange pigments.',
      },
      {
        id: 'p9-s4',
        text: 'As autumn days grow shorter, however, trees sense that winter is approaching.',
        clueType: 'Contrast / Shift',
        rationale:
          '"however" signals the seasonal shift from active summer production to autumn dormancy.',
      },
      {
        id: 'p9-s5',
        text: 'They respond by shutting down food production and breaking down their green chlorophyll.',
        clueType: 'Pronoun Reference',
        rationale:
          '"They" refers to "trees" from the previous sentence, describing their biological response.',
      },
      {
        id: 'p9-s6',
        text: 'Once that green mask fades away, the hidden yellows and oranges finally become visible.',
        clueType: 'Cause & Effect',
        rationale:
          '"that green mask fades away" links directly to breaking down chlorophyll and hiding colors in step 3.',
      },
      {
        id: 'p9-s7',
        text: 'Cool, sunny nights can also trigger extra red pigments before the leaves eventually drop.',
        clueType: 'Conclusion',
        rationale:
          'Adds the final detail about red hues and concludes the seasonal cycle as leaves drop.',
      },
    ],
    overallSummary:
      'Follows a clean cause-effect explanation: summer food factory -> chlorophyll ("This process") hides other colors -> shorter days ("however") -> trees stop chlorophyll -> "Once that green mask fades" -> yellows appear + red pigments.',
  },
  {
    id: 10,
    title: 'Preparing a podcast interview',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a media workshop guide. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Recording a clear podcast interview requires careful preparation before you press record.',
    sentences: [
      {
        id: 'p10-s1',
        text: 'Begin by researching your guest thoroughly so you can write thoughtful, open questions.',
        clueType: 'Sequence / Time',
        rationale:
          '"Begin by" marks the earliest pre-recording step: researching the guest and writing questions.',
      },
      {
        id: 'p10-s2',
        text: 'Send a brief outline of those topics ahead of time so the guest feels comfortable.',
        clueType: 'Pronoun Reference',
        rationale:
          '"those topics" refers back to the questions prepared in the first step.',
      },
      {
        id: 'p10-s3',
        text: 'On the day of the session, choose a quiet room with carpets or curtains to reduce echo.',
        clueType: 'Sequence / Time',
        rationale:
          '"On the day of the session" moves chronologically from pre-interview prep to recording day setup.',
      },
      {
        id: 'p10-s4',
        text: 'Position each microphone about six inches from the speaker and slightly to one side.',
        clueType: 'Example / Detail',
        rationale:
          'Gives the next physical setup step inside the quiet room before testing sound.',
      },
      {
        id: 'p10-s5',
        text: 'Then record a thirty-second test clip and listen through headphones for background hum.',
        clueType: 'Sequence / Time',
        rationale:
          '"Then" orders the sound check immediately after positioning the microphones.',
      },
      {
        id: 'p10-s6',
        text: 'If the audio sounds clean and balanced, you are ready to welcome your guest and start.',
        clueType: 'Conclusion',
        rationale:
          'Links directly to the outcome of the test clip ("If the audio sounds clean") to begin the interview.',
      },
    ],
    overallSummary:
      'Pre-production flows strictly in time order: research & write questions -> send "those topics" -> on recording day choose room -> place mics -> "Then" run test clip -> start interview.',
  },
  {
    id: 11,
    title: 'The invention of the shipping container',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from an economic history article. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Before the 1950s, loading cargo onto ocean ships was a slow and exhausting manual job.',
    sentences: [
      {
        id: 'p11-s1',
        text: 'Dockworkers had to pack goods into wooden crates of every conceivable shape and weight.',
        clueType: 'Opening Link',
        rationale:
          'Illustrates why manual loading before the 1950s was so slow by describing irregular wooden crates.',
      },
      {
        id: 'p11-s2',
        text: 'As a result, vessels often sat idle in port for days while crews stacked items by hand.',
        clueType: 'Cause & Effect',
        rationale:
          '"As a result" connects irregular manual packing directly to costly delays in port.',
      },
      {
        id: 'p11-s3',
        text: 'Watching this bottleneck, trucking entrepreneur Malcolm McLean imagined a standardized steel box.',
        clueType: 'Pronoun Reference',
        rationale:
          '"this bottleneck" refers to ships sitting idle for days and introduces McLean’s breakthrough.',
      },
      {
        id: 'p11-s4',
        text: 'His idea was simple: pack cargo once into uniform containers that cranes could lift intact.',
        clueType: 'Pronoun Reference',
        rationale:
          '"His idea" defines McLean’s "standardized steel box" concept in clear detail.',
      },
      {
        id: 'p11-s5',
        text: 'In 1956, his converted tanker carried fifty-eight metal boxes from New Jersey to Texas.',
        clueType: 'Sequence / Time',
        rationale:
          'Moves from concept ("His idea") to the historic 1956 first real-world voyage.',
      },
      {
        id: 'p11-s6',
        text: 'Shipping costs plummeted almost overnight because loading took hours instead of weeks.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains the immediate economic impact of that successful 1956 voyage.',
      },
      {
        id: 'p11-s7',
        text: 'Within two decades, global ports rebuilt themselves around this single standard size.',
        clueType: 'Conclusion',
        rationale:
          '"Within two decades" extends the story from 1956 to the long-term global transformation.',
      },
    ],
    overallSummary:
      'Historical problem-solution arc: irregular crates -> "As a result" port delays -> watching "this bottleneck" McLean invents steel box -> "His idea" explained -> 1956 trial -> costs drop -> global adoption.',
  },
  {
    id: 12,
    title: 'Hospitality front-desk night audit',
    genre: 'Process',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below describe a hotel night-audit procedure. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Every night around midnight, a hotel auditor reviews the day’s financial records before resetting the system.',
    sentences: [
      {
        id: 'p12-s1',
        text: 'First, the auditor checks the arrival list to verify that every expected guest has checked in.',
        clueType: 'Sequence / Time',
        rationale:
          '"First" establishes the starting check before processing any charges.',
      },
      {
        id: 'p12-s2',
        text: 'Any rooms marked as no-shows are flagged according to the hotel’s cancellation policy.',
        clueType: 'Example / Detail',
        rationale:
          'Explains what happens to missing guests discovered while checking the arrival list.',
      },
      {
        id: 'p12-s3',
        text: 'Next, restaurant and spa receipts are matched against individual guest room folios.',
        clueType: 'Sequence / Time',
        rationale:
          '"Next" advances from verifying occupancy to reconciling guest spending.',
      },
      {
        id: 'p12-s4',
        text: 'If a receipt shows a missing signature, the clerk sets it aside for morning follow-up.',
        clueType: 'Example / Detail',
        rationale:
          '"a receipt" directly continues the task of matching restaurant and spa receipts.',
      },
      {
        id: 'p12-s5',
        text: 'Once all charges balance, the auditor posts room rates and local taxes for the night.',
        clueType: 'Sequence / Time',
        rationale:
          '"Once all charges balance" confirms the receipt check is complete before posting nightly room rates.',
      },
      {
        id: 'p12-s6',
        text: 'Finally, the software prints summary reports and advances the business calendar to tomorrow.',
        clueType: 'Conclusion',
        rationale:
          '"Finally" closes the workflow by printing reports and rolling over the date ("resetting the system").',
      },
    ],
    overallSummary:
      'Chronological checklist: "First" check arrivals -> handle no-shows -> "Next" match receipts -> handle missing signatures -> "Once all charges balance" post room rates -> "Finally" print reports.',
  },
  {
    id: 13,
    title: 'Urban heat island mitigation report',
    genre: 'Report',
    difficulty: 'Advanced',
    promptInstruction:
      'The sentences below are from an environmental study. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Dense city centers routinely record summer temperatures up to five degrees higher than nearby countryside.',
    sentences: [
      {
        id: 'p13-s1',
        text: 'Dark asphalt roads and concrete roofs absorb solar radiation throughout the afternoon.',
        clueType: 'Opening Link',
        rationale:
          'Explains the physical cause of the higher city temperatures introduced in the anchor sentence.',
      },
      {
        id: 'p13-s2',
        text: 'After sunset, these heavy surfaces release stored heat slowly, keeping night air warm.',
        clueType: 'Pronoun Reference',
        rationale:
          '"these heavy surfaces" refers directly back to "Dark asphalt roads and concrete roofs".',
      },
      {
        id: 'p13-s3',
        text: 'Lack of tree canopy worsens the effect by reducing natural shade and moisture evaporation.',
        clueType: 'Example / Detail',
        rationale:
          '"worsens the effect" adds a second contributing factor to the urban heat problem.',
      },
      {
        id: 'p13-s4',
        text: 'To test practical remedies, researchers coated several downtown blocks with pale reflective paint.',
        clueType: 'Cause & Effect',
        rationale:
          'Transitions from diagnosing the heat problem to testing solutions ("To test practical remedies").',
      },
      {
        id: 'p13-s5',
        text: 'Surface sensors showed that these bright coatings lowered pavement temperatures by eight degrees.',
        clueType: 'Pronoun Reference',
        rationale:
          '"these bright coatings" refers directly to the "pale reflective paint" applied in sentence 4.',
      },
      {
        id: 'p13-s6',
        text: 'However, glare from bright streets made nearby storefronts slightly warmer for pedestrians.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" introduces an unintended side effect discovered during the reflective paint trial.',
      },
      {
        id: 'p13-s7',
        text: 'Consequently, planners concluded that reflective roofs work best when paired with street trees.',
        clueType: 'Conclusion',
        rationale:
          '"Consequently" synthesizes both findings (coatings work well, but street-level trees prevent glare).',
      },
    ],
    overallSummary:
      'Moves from cause (dark surfaces -> "these heavy surfaces" -> lack of trees) to intervention (reflective paint -> "these bright coatings" result -> "However" glare issue -> "Consequently" combined solution).',
  },
  {
    id: 14,
    title: 'Replacing a bicycle inner tube',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below explain how to repair a flat bicycle tire. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Fixing a punctured bicycle tire by the roadside is straightforward if you carry a spare tube.',
    sentences: [
      {
        id: 'p14-s1',
        text: 'First, shift the chain onto the smallest gear and release the brake lever before removing the wheel.',
        clueType: 'Sequence / Time',
        rationale:
          '"First" gives the necessary preparation step to take the wheel off the frame.',
      },
      {
        id: 'p14-s2',
        text: 'Once the wheel is free, use plastic tire levers to lift one edge of the rubber tire off the rim.',
        clueType: 'Sequence / Time',
        rationale:
          '"Once the wheel is free" follows directly after removing the wheel from the bicycle.',
      },
      {
        id: 'p14-s3',
        text: 'Pull out the damaged inner tube and run your fingers carefully inside the tire to check for thorns.',
        clueType: 'Opening Link',
        rationale:
          'Once one edge of the tire is lifted off the rim, you can reach inside to remove the old tube.',
      },
      {
        id: 'p14-s4',
        text: 'Skipping that inspection risks puncturing your replacement tube on the very first ride.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that inspection" refers directly to checking inside the tire for thorns or glass.',
      },
      {
        id: 'p14-s5',
        text: 'Slightly inflate the new tube so it holds its round shape, then tuck it smoothly under the tire.',
        clueType: 'Sequence / Time',
        rationale:
          'After ensuring the tire is clean, you install "the new tube" inside it.',
      },
      {
        id: 'p14-s6',
        text: 'Press the tire edge back onto the metal rim using only your thumbs so you do not pinch the rubber.',
        clueType: 'Example / Detail',
        rationale:
          'Closes the tire over the newly tucked-in tube before pumping.',
      },
      {
        id: 'p14-s7',
        text: 'Finally, pump the wheel to the pressure printed on the sidewall and lock it back into the frame.',
        clueType: 'Conclusion',
        rationale:
          '"Finally" inflates the repaired tire and puts the wheel back on the bike.',
      },
    ],
    overallSummary:
      'Physical sequence: remove wheel -> lift tire edge -> pull tube & inspect -> why "that inspection" matters -> insert new tube -> reseat tire -> "Finally" pump & reinstall wheel.',
  },
  {
    id: 15,
    title: 'How coral reefs protect coastlines',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a marine conservation article. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Healthy coral reefs act as natural underwater barriers along thousands of kilometers of tropical shoreline.',
    sentences: [
      {
        id: 'p15-s1',
        text: 'Their rough, branching limestone skeletons create friction as deep ocean swells roll toward land.',
        clueType: 'Pronoun Reference',
        rationale:
          '"Their" refers back to "Healthy coral reefs" and explains the physical mechanism of the barrier.',
      },
      {
        id: 'p15-s2',
        text: 'By forcing waves to break offshore, reefs absorb up to ninety-seven percent of wave energy.',
        clueType: 'Example / Detail',
        rationale:
          'Quantifies the friction effect just described on incoming ocean swells.',
      },
      {
        id: 'p15-s3',
        text: 'As a result, coastal villages behind vibrant reefs suffer far less flooding during severe storms.',
        clueType: 'Cause & Effect',
        rationale:
          '"As a result" links the 97% energy absorption directly to flood protection for coastal villages.',
      },
      {
        id: 'p15-s4',
        text: 'However, rising ocean temperatures have caused widespread bleaching that weakens these structures.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" shifts from the protective benefits of healthy reefs to the modern threat against "these structures".',
      },
      {
        id: 'p15-s5',
        text: 'When dead coral crumbles into flat rubble, incoming surges pass over it almost unchecked.',
        clueType: 'Cause & Effect',
        rationale:
          'Shows the direct consequence when weakened, bleached structures break down.',
      },
      {
        id: 'p15-s6',
        text: 'Protecting reef habitats is therefore one of the most cost-effective defenses against sea erosion.',
        clueType: 'Conclusion',
        rationale:
          '"therefore" draws the final policy conclusion from both the reef’s power and the risk of losing it.',
      },
    ],
    overallSummary:
      'Follows explanation -> impact -> threat -> consequence -> conclusion: "Their" skeletons slow waves -> absorb 97% energy -> "As a result" less flooding -> "However" warming weakens "these structures" -> rubble fails -> "therefore" protect reefs.',
  },
  {
    id: 16,
    title: 'Profile of architect Zaha Hadid',
    genre: 'Biography',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from an architecture profile. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Zaha Hadid became one of the most influential architects of the twenty-first century.',
    sentences: [
      {
        id: 'p16-s1',
        text: 'Born in Baghdad in 1950, she first studied mathematics before moving to London for design school.',
        clueType: 'Opening Link',
        rationale:
          'Begins her life story at birth and tracks her early academic transition into architecture.',
      },
      {
        id: 'p16-s2',
        text: 'During the 1980s, her bold painted drawings of sweeping curves stunned critics worldwide.',
        clueType: 'Sequence / Time',
        rationale:
          'Moves chronologically into the 1980s after her London design training.',
      },
      {
        id: 'p16-s3',
        text: 'Yet for over a decade, builders dismissed those sketches as too complex to construct safely.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Yet" contrasts critics’ admiration of "those sketches" with builders’ skepticism.',
      },
      {
        id: 'p16-s4',
        text: 'That stalemate ended in 1993 when a German furniture maker commissioned her Vitra Fire Station.',
        clueType: 'Sequence / Time',
        rationale:
          '"That stalemate ended in 1993" directly resolves the decade-long inability to build.',
      },
      {
        id: 'p16-s5',
        text: 'Once completed, the angular concrete building proved her radical geometry worked in real life.',
        clueType: 'Pronoun Reference',
        rationale:
          '"the angular concrete building" refers to the Vitra Fire Station just commissioned.',
      },
      {
        id: 'p16-s6',
        text: 'From that milestone onward, major museums and stadiums across four continents sought her studio.',
        clueType: 'Sequence / Time',
        rationale:
          '"From that milestone onward" links the Vitra breakthrough to her global commissions.',
      },
      {
        id: 'p16-s7',
        text: 'In 2004, she made history as the first woman awarded the prestigious Pritzker Architecture Prize.',
        clueType: 'Conclusion',
        rationale:
          'Closes the biography with her 2004 landmark honor following global acclaim.',
      },
    ],
    overallSummary:
      'Chronological biography: 1950 birth & study -> 1980s drawings -> "Yet" builders doubted "those sketches" -> "That stalemate ended in 1993" -> completed station -> "From that milestone" global work -> 2004 Pritzker Prize.',
  },
  {
    id: 17,
    title: 'Office recycling program update',
    genre: 'Notice',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a workplace memo. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Starting next Monday, our company is updating how paper and plastic waste are sorted on every floor.',
    sentences: [
      {
        id: 'p17-s1',
        text: 'Over the weekend, facilities staff will replace individual desk bins with shared floor stations.',
        clueType: 'Sequence / Time',
        rationale:
          '"Over the weekend" explains the physical preparation happening right before Monday’s launch.',
      },
      {
        id: 'p17-s2',
        text: 'Each station will include three color-coded containers for paper, clean plastics, and landfill waste.',
        clueType: 'Pronoun Reference',
        rationale:
          '"Each station" describes the "shared floor stations" introduced in the previous sentence.',
      },
      {
        id: 'p17-s3',
        text: 'Please rinse coffee cups and food containers before dropping them into the plastic slot.',
        clueType: 'Example / Detail',
        rationale:
          'Connects directly to "clean plastics" by clarifying how staff must prepare items.',
      },
      {
        id: 'p17-s4',
        text: 'Even one unwashed container can spoil an entire bag so that haulers must reject it.',
        clueType: 'Cause & Effect',
        rationale:
          'Gives the exact reason ("unwashed container") why rinsing is mandatory.',
      },
      {
        id: 'p17-s5',
        text: 'Dedicated blue trays will also sit beside every printer for confidential shredded paper.',
        clueType: 'Example / Detail',
        rationale:
          'Adds the special rule for paper ("also") after addressing plastic containers.',
      },
      {
        id: 'p17-s6',
        text: 'Thank you for helping us cut general office landfill waste by half this year.',
        clueType: 'Conclusion',
        rationale:
          'Closes the memo with a standard polite thank-you and overarching goal.',
      },
    ],
    overallSummary:
      'Workplace memo moves from setup ("Over the weekend") -> describing "Each station" -> rinsing rule for plastics -> why "unwashed" ruins bags -> "also" printer paper trays -> closing thanks.',
  },
  {
    id: 18,
    title: 'How coffee beans are decaffeinated',
    genre: 'Process',
    difficulty: 'Advanced',
    promptInstruction:
      'The sentences below describe the Swiss Water decaffeination process. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Removing caffeine from coffee beans without stripping away their rich flavor is a delicate chemical art.',
    sentences: [
      {
        id: 'p18-s1',
        text: 'In the Swiss Water method, processors first soak a batch of green beans in hot pure water.',
        clueType: 'Sequence / Time',
        rationale:
          'Introduces the named method and its "first" action with green beans.',
      },
      {
        id: 'p18-s2',
        text: 'This warm bath dissolves both the caffeine and the delicate flavor oils out of the beans.',
        clueType: 'Pronoun Reference',
        rationale:
          '"This warm bath" refers back to soaking the beans in hot pure water.',
      },
      {
        id: 'p18-s3',
        text: 'Those first beans are discarded, leaving behind a liquid packed with coffee flavor and caffeine.',
        clueType: 'Pronoun Reference',
        rationale:
          '"Those first beans" picks up the initial batch and explains what remains in the water.',
      },
      {
        id: 'p18-s4',
        text: 'Next, workers pass that liquid through charcoal filters sized to trap only large caffeine molecules.',
        clueType: 'Sequence / Time',
        rationale:
          '"Next" and "that liquid" trace how the flavor-filled water is filtered.',
      },
      {
        id: 'p18-s5',
        text: 'The resulting caffeine-free liquid—now rich in flavor compounds—is ready for a second batch of beans.',
        clueType: 'Example / Detail',
        rationale:
          'Links the filtered liquid to a fresh second batch of green coffee beans.',
      },
      {
        id: 'p18-s6',
        text: 'Because the water is already saturated with flavor, only caffeine leaves the fresh beans this time.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains the smart chemical trick: why the second batch keeps its flavor.',
      },
      {
        id: 'p18-s7',
        text: 'Finally, the decaffeinated beans are dried gently and sent onward to roasters.',
        clueType: 'Conclusion',
        rationale:
          '"Finally" completes the process with drying and roasting the preserved beans.',
      },
    ],
    overallSummary:
      'Process chain: soak first beans -> "This warm bath" pulls flavor + caffeine -> discard "Those first beans" -> filter "that liquid" -> reuse with second batch -> only caffeine leaves -> "Finally" dry.',
  },
];
