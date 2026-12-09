import { Passage } from '../types';

export const PASSAGES_BATCH_3: Passage[] = [
  {
    id: 38,
    title: 'Submitting an expense claim online',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a staff finance guide. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Employees traveling on company business can claim meal and hotel costs through our expense portal.',
    sentences: [
      {
        id: 'p38-s1',
        text: 'First, take clear smartphone photos of every itemized paper receipt before leaving the restaurant or hotel.',
        clueType: 'Sequence / Time',
        rationale:
          '"First" captures the earliest step on the trip itself before receipts get lost.',
      },
      {
        id: 'p38-s2',
        text: 'Open the finance portal within five days of returning and select Create New Travel Claim.',
        clueType: 'Sequence / Time',
        rationale:
          'Moves chronologically from collecting photos during travel to opening the portal upon return.',
      },
      {
        id: 'p38-s3',
        text: 'Upload your receipt images and match each cost to its correct date and spending category.',
        clueType: 'Pronoun Reference',
        rationale:
          '"your receipt images" refers directly to the smartphone photos taken in step 1.',
      },
      {
        id: 'p38-s4',
        text: 'If any single meal exceeds the daily allowance, add a short note explaining why it was necessary.',
        clueType: 'Example / Detail',
        rationale:
          'Gives the exception rule while entering each cost and category.',
      },
      {
        id: 'p38-s5',
        text: 'Click Submit for Manager Review once the total matches your bank card statement.',
        clueType: 'Sequence / Time',
        rationale:
          'Submits the completed form after verifying amounts and notes.',
      },
      {
        id: 'p38-s6',
        text: 'Approved reimbursements are deposited automatically into your regular salary account on the fifteenth.',
        clueType: 'Conclusion',
        rationale:
          'Closes the workflow with when and how the money arrives after manager approval.',
      },
    ],
    overallSummary:
      'Workflow order: "First" photo receipts -> return & open portal -> upload "your receipt images" -> add exception note -> click Submit -> reimbursement deposited.',
  },
  {
    id: 39,
    title: 'How coffee shops shape urban acoustics',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a psychology feature. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Many remote writers find they concentrate better in a lively café than in an ultra-silent library.',
    sentences: [
      {
        id: 'p39-s1',
        text: 'At first glance, grinding espresso beans and murmured chatter might seem like terrible distractions.',
        clueType: 'Opening Link',
        rationale:
          '"At first glance" acknowledges the apparent contradiction in the opening anchor sentence.',
      },
      {
        id: 'p39-s2',
        text: 'Yet acoustic researchers discovered that moderate ambient noise around seventy decibels actually boosts creativity.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Yet" counters the idea of distraction with scientific research on 70-decibel background sound.',
      },
      {
        id: 'p39-s3',
        text: 'This gentle hum forces the brain to work slightly harder to process thoughts, encouraging abstract thinking.',
        clueType: 'Pronoun Reference',
        rationale:
          '"This gentle hum" refers directly to "moderate ambient noise around seventy decibels".',
      },
      {
        id: 'p39-s4',
        text: 'By contrast, total silence makes every dropped pen or cough feel jarring and breaks deep focus.',
        clueType: 'Contrast / Shift',
        rationale:
          '"By contrast" compares the helpful café hum against why "ultra-silent" rooms fail.',
      },
      {
        id: 'p39-s5',
        text: 'At the other extreme, roaring construction noise above eighty-five decibels overwhelms working memory.',
        clueType: 'Example / Detail',
        rationale:
          '"At the other extreme" completes the noise spectrum: too quiet -> sweet spot (70 dB) -> too loud (85+ dB).',
      },
      {
        id: 'p39-s6',
        text: 'That is why specialized websites now stream café background loops for people working from quiet bedrooms.',
        clueType: 'Conclusion',
        rationale:
          '"That is why" wraps up the practical takeaway from the 70-decibel sweet spot.',
      },
    ],
    overallSummary:
      'Builds a clear spectrum: apparent paradox ("At first glance") -> "Yet" 70 dB helps -> "This gentle hum" mechanism -> "By contrast" silence jars -> "At the other extreme" 85+ dB hurts -> "That is why" café audio apps exist.',
  },
  {
    id: 40,
    title: 'School bus route winter weather policy',
    genre: 'Notice',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a school district letter to parents. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'With winter storms approaching, the Oakridge School District wants to remind families of our snow-day bus procedures.',
    sentences: [
      {
        id: 'p40-s1',
        text: 'Every morning at 4:30 a.m., transportation supervisors drive main rural roads to inspect ice conditions.',
        clueType: 'Sequence / Time',
        rationale:
          'Starts the storm-day timeline at 4:30 a.m. when safety checks begin.',
      },
      {
        id: 'p40-s2',
        text: 'Based on their road report, the superintendent decides by 5:30 a.m. whether buses can run safely.',
        clueType: 'Sequence / Time',
        rationale:
          '"Based on their road report" moves chronologically from the 4:30 inspection to the 5:30 decision.',
      },
      {
        id: 'p40-s3',
        text: 'If a two-hour delay is declared, morning pickups will shift exactly two hours later than usual.',
        clueType: 'Example / Detail',
        rationale:
          'Explains the first possible outcome of that 5:30 a.m. decision.',
      },
      {
        id: 'p40-s4',
        text: 'Should heavy snow force a full closure instead, all afternoon sports practices are automatically canceled too.',
        clueType: 'Contrast / Shift',
        rationale:
          '"instead" pairs the second possible decision (full closure) right after a two-hour delay.',
      },
      {
        id: 'p40-s5',
        text: 'Either announcement will go out via text alert and appear at the top of the district homepage.',
        clueType: 'Pronoun Reference',
        rationale:
          '"Either announcement" refers back to both the delay and the full closure options.',
      },
      {
        id: 'p40-s6',
        text: 'Please make sure your mobile phone number is current in the parent portal so you never miss an update.',
        clueType: 'Conclusion',
        rationale:
          'Closes with the action parents must take so "via text alert" actually reaches them.',
      },
    ],
    overallSummary:
      'Decision timeline: 4:30 a.m. road check -> 5:30 a.m. decision -> Option A (delay) -> Option B (closure "instead") -> "Either announcement" sent via text -> keep phone number updated.',
  },
  {
    id: 41,
    title: 'How automated baggage sorting works',
    genre: 'Process',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below explain an airport baggage system. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Behind every airport check-in counter lies a hidden maze of conveyor belts moving thousands of suitcases per hour.',
    sentences: [
      {
        id: 'p41-s1',
        text: 'As soon as an agent tags your suitcase, it drops onto a feeder belt leading beneath the terminal floor.',
        clueType: 'Sequence / Time',
        rationale:
          '"As soon as an agent tags your suitcase" marks the moment the bag enters the hidden system.',
      },
      {
        id: 'p41-s2',
        text: 'Overhead laser scanners read the printed barcode from every angle within a fraction of a second.',
        clueType: 'Example / Detail',
        rationale:
          'Explains how the tag attached in step 1 is immediately read underground.',
      },
      {
        id: 'p41-s3',
        text: 'Once identified, the bag passes through high-speed X-ray tunnels monitored by security officers.',
        clueType: 'Sequence / Time',
        rationale:
          '"Once identified" happens right after the laser scanner reads the barcode.',
      },
      {
        id: 'p41-s4',
        text: 'If a suitcase shows an unclear item, automated diverters push it onto a side belt for hand inspection.',
        clueType: 'Example / Detail',
        rationale:
          'Explains the branch path triggered directly by the X-ray security check.',
      },
      {
        id: 'p41-s5',
        text: 'Cleared bags continue onto tilting trays that tip each case smoothly down the chute for its specific flight.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Cleared bags" contrasts with flagged bags in step 4 and routes them to flight chutes.',
      },
      {
        id: 'p41-s6',
        text: 'Wait-time sensors also hold bags whose flights depart hours later inside a temporary storage rack.',
        clueType: 'Example / Detail',
        rationale:
          'Adds what happens to early check-ins before reaching the gate chute.',
      },
      {
        id: 'p41-s7',
        text: 'Finally, ground crews load the sorted containers from the chute directly into the aircraft belly.',
        clueType: 'Conclusion',
        rationale:
          '"Finally" completes the journey from check-in counter to airplane cargo hold.',
      },
    ],
    overallSummary:
      'Journey of a suitcase: agent tags bag -> lasers read barcode -> "Once identified" X-ray -> flagged bags diverted -> "Cleared bags" go to flight chutes -> early bags held -> "Finally" loaded onto plane.',
  },
  {
    id: 42,
    title: 'The story of Ada Lovelace',
    genre: 'Biography',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a computing history profile. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Nearly a century before modern electronic computers existed, Ada Lovelace envisioned what programmable machines could do.',
    sentences: [
      {
        id: 'p42-s1',
        text: 'Born in London in 1815, she received strict private tutoring in mathematics and science from her mother.',
        clueType: 'Opening Link',
        rationale:
          'Starts chronologically with her 1815 birth and early mathematical education.',
      },
      {
        id: 'p42-s2',
        text: 'At seventeen, she met inventor Charles Babbage, who showed her a small brass calculating machine.',
        clueType: 'Sequence / Time',
        rationale:
          '"At seventeen" advances from childhood tutoring to the pivotal meeting with Babbage.',
      },
      {
        id: 'p42-s3',
        text: 'Fascinated by his later plans for a steam-powered Analytical Engine, she translated an Italian paper about it.',
        clueType: 'Pronoun Reference',
        rationale:
          '"his later plans" links back to Charles Babbage and introduces her translation work.',
      },
      {
        id: 'p42-s4',
        text: 'Rather than stopping at a simple translation, she added extensive notes three times longer than the original essay.',
        clueType: 'Contrast / Shift',
        rationale:
          'Expands on "translated an Italian paper" with her famous lengthy Notes.',
      },
      {
        id: 'p42-s5',
        text: 'Inside those notes, she wrote out a step-by-step sequence of operations to calculate complex Bernoulli numbers.',
        clueType: 'Pronoun Reference',
        rationale:
          '"Inside those notes" points directly to the "extensive notes" just described.',
      },
      {
        id: 'p42-s6',
        text: 'She even predicted that such a machine might someday compose music or weave graphics if symbols represented notes.',
        clueType: 'Example / Detail',
        rationale:
          'Highlights her visionary insight beyond pure arithmetic within the same notes.',
      },
      {
        id: 'p42-s7',
        text: 'Today, historians celebrate that published algorithm as the world’s very first computer program.',
        clueType: 'Conclusion',
        rationale:
          '"that published algorithm" refers to the Bernoulli sequence and closes with her modern legacy.',
      },
    ],
    overallSummary:
      'Biography sequence: 1815 birth -> age 17 meets Babbage -> translates paper on "his" engine -> adds "extensive notes" -> "Inside those notes" writes algorithm -> predicts music/graphics -> "Today" honored.',
  },
  {
    id: 43,
    title: 'City tree-planting survival audit',
    genre: 'Report',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a municipal forestry report. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Two years ago, the Parks Department planted twelve hundred young shade trees along major downtown avenues.',
    sentences: [
      {
        id: 'p43-s1',
        text: 'A follow-up census conducted this spring found that eighty-eight percent of the saplings are thriving.',
        clueType: 'Sequence / Time',
        rationale:
          'Connects "Two years ago" directly to the follow-up census "this spring".',
      },
      {
        id: 'p43-s2',
        text: 'Survival rates were highest along Oak Avenue, where shopkeepers volunteered to water trees outside their doors.',
        clueType: 'Example / Detail',
        rationale:
          'Explains what drove success among the thriving 88% of saplings.',
      },
      {
        id: 'p43-s3',
        text: 'In contrast, nearly a third of the saplings died along busy highway ramps lacking nearby foot traffic.',
        clueType: 'Contrast / Shift',
        rationale:
          '"In contrast" compares watered shopfront trees against neglected highway ramp trees.',
      },
      {
        id: 'p43-s4',
        text: 'Inspectors also discovered that tight plastic tree guards had rubbed bark off several thicker trunks.',
        clueType: 'Example / Detail',
        rationale:
          '"Inspectors also discovered" adds a second cause of damage alongside lack of water.',
      },
      {
        id: 'p43-s5',
        text: 'To protect new plantings from both drought and rubbing, crews will install slow-release watering bags this fall.',
        clueType: 'Cause & Effect',
        rationale:
          'Proposes the practical fix directly targeting drought ("both drought and rubbing").',
      },
      {
        id: 'p43-s6',
        text: 'They will simultaneously replace rigid plastic sleeves with breathable wire mesh cages.',
        clueType: 'Example / Detail',
        rationale:
          '"simultaneously" pairs the mesh cage fix with the watering bags to solve the bark rubbing issue.',
      },
      {
        id: 'p43-s7',
        text: 'With these adjustments, foresters aim to raise citywide sapling survival above ninety-five percent.',
        clueType: 'Conclusion',
        rationale:
          '"With these adjustments" closes the report with the new measurable target.',
      },
    ],
    overallSummary:
      'Audit report flow: spring census -> Oak Ave success -> "In contrast" highway ramp losses -> "also" plastic guard damage -> watering bags fix -> mesh cages fix -> "With these adjustments" 95% goal.',
  },
  {
    id: 44,
    title: 'How vaccines train the immune system',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a health education brochure. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'A vaccine works like a safe training exercise that teaches your body to recognize a dangerous germ before you ever catch it.',
    sentences: [
      {
        id: 'p44-s1',
        text: 'Each dose contains a harmless fragment or weakened blueprint of a specific virus or bacterium.',
        clueType: 'Opening Link',
        rationale:
          'Explains what is inside the vaccine that acts as a safe training target.',
      },
      {
        id: 'p44-s2',
        text: 'Once injected, patrolling immune cells spot these unfamiliar markers and sound a controlled alarm.',
        clueType: 'Sequence / Time',
        rationale:
          '"these unfamiliar markers" refers directly to the harmless fragment introduced in sentence 1.',
      },
      {
        id: 'p44-s3',
        text: 'In response, white blood cells manufacture tailored antibodies shaped specifically to lock onto that target.',
        clueType: 'Cause & Effect',
        rationale:
          '"In response" describes the immune reaction triggered by sounding the alarm.',
      },
      {
        id: 'p44-s4',
        text: 'Mild soreness in your arm or a brief low fever during this stage simply shows the practice drill is working.',
        clueType: 'Pronoun Reference',
        rationale:
          '"during this stage" reassures readers about common side effects while antibodies are being made.',
      },
      {
        id: 'p44-s5',
        text: 'After the harmless fragments clear away, a reserve squad of memory cells stays behind in your bloodstream.',
        clueType: 'Sequence / Time',
        rationale:
          'Advances to what remains long-term once the temporary training drill ends.',
      },
      {
        id: 'p44-s6',
        text: 'If the real live germ enters your body months later, those memory cells recognize its signature immediately.',
        clueType: 'Pronoun Reference',
        rationale:
          '"those memory cells" connects straight back to the "reserve squad of memory cells" stored in step 5.',
      },
      {
        id: 'p44-s7',
        text: 'They unleash fresh antibodies within hours, stopping the infection before serious illness can develop.',
        clueType: 'Conclusion',
        rationale:
          '"They" refers to the memory cells and completes the protection story.',
      },
    ],
    overallSummary:
      'Immunology sequence: harmless fragment -> "these unfamiliar markers" trigger alarm -> "In response" antibodies built -> mild fever during "this stage" -> memory cells remain -> real germ arrives -> "those memory cells" stop infection.',
  },
  {
    id: 45,
    title: 'Preparing soil for a spring vegetable bed',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a gardening guide. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Getting your raised vegetable bed ready in early spring ensures strong root growth all summer.',
    sentences: [
      {
        id: 'p45-s1',
        text: 'Wait until the soil dries enough that a squeezed handful crumbles easily instead of forming a sticky mud ball.',
        clueType: 'Opening Link',
        rationale:
          'Gives the critical readiness check before stepping on or digging spring soil.',
      },
      {
        id: 'p45-s2',
        text: 'Once the earth passes that squeeze test, pull out overwintered weeds along with their full taproots.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that squeeze test" refers directly to squeezing a handful of soil in step 1.',
      },
      {
        id: 'p45-s3',
        text: 'Next, spread a two-inch blanket of aged compost evenly across the cleared surface.',
        clueType: 'Sequence / Time',
        rationale:
          '"Next" adds compost over "the cleared surface" just weeded.',
      },
      {
        id: 'p45-s4',
        text: 'Use a broadfork to loosen compacted dirt gently downward without flipping the topsoil layers upside down.',
        clueType: 'Example / Detail',
        rationale:
          'Works the compost and air into the loosened bed.',
      },
      {
        id: 'p45-s5',
        text: 'Rake the top smooth to break up large clods so tiny seeds can make firm contact with damp earth.',
        clueType: 'Sequence / Time',
        rationale:
          'Finishes leveling the bed right after loosening with the broadfork.',
      },
      {
        id: 'p45-s6',
        text: 'Finally, press shallow planting rows into the smooth bed and label each variety with wooden stakes.',
        clueType: 'Conclusion',
        rationale:
          '"Finally" uses "the smooth bed" created in step 5 to sow and label seeds.',
      },
    ],
    overallSummary:
      'Gardening sequence: squeeze test -> "passes that squeeze test" weed bed -> "Next" spread compost on cleared surface -> loosen with broadfork -> rake smooth -> "Finally" sow rows in "the smooth bed".',
  },
  {
    id: 46,
    title: 'How the Panama Canal locks lift ships',
    genre: 'Process',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below explain how ships cross the Panama Canal. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Because central Panama rises twenty-six meters above sea level, ships cannot simply sail straight across on a flat trench.',
    sentences: [
      {
        id: 'p46-s1',
        text: 'Instead, giant steel lock chambers act like water elevators to raise vessels step by step to Gatun Lake.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Instead" solves the 26-meter height problem introduced in the anchor sentence.',
      },
      {
        id: 'p46-s2',
        text: 'As a cargo vessel approaches the first chamber, electric locomotives pull it gently inside through open steel gates.',
        clueType: 'Sequence / Time',
        rationale:
          'Starts the physical crossing at "the first chamber".',
      },
      {
        id: 'p46-s3',
        text: 'Once the ship sits safely centered, workers swing the massive gates tightly shut behind it.',
        clueType: 'Sequence / Time',
        rationale:
          '"Once the ship sits safely centered" seals the chamber right after entry.',
      },
      {
        id: 'p46-s4',
        text: 'Gravity-fed culverts then release millions of liters of freshwater from the highland lake into the bottom.',
        clueType: 'Sequence / Time',
        rationale:
          '"then release... water" can only occur once the steel gates are sealed shut.',
      },
      {
        id: 'p46-s5',
        text: 'Within roughly ten minutes, the rising water floats the heavy vessel smoothly up to the next higher level.',
        clueType: 'Cause & Effect',
        rationale:
          'Shows the direct lifting result of flooding the sealed lock chamber.',
      },
      {
        id: 'p46-s6',
        text: 'The forward gates open so the ship enters the upper chamber and repeats the lift twice more.',
        clueType: 'Sequence / Time',
        rationale:
          'Moves the lifted ship forward out of the first chamber into the remaining locks.',
      },
      {
        id: 'p46-s7',
        text: 'After crossing the wide freshwater lake, an identical staircase of locks lowers the vessel back down to the ocean.',
        clueType: 'Conclusion',
        rationale:
          'Completes the ocean-to-ocean journey after reaching and crossing Gatun Lake.',
      },
    ],
    overallSummary:
      'Lock mechanics: "Instead" water elevators -> ship enters first chamber -> gates shut -> gravity floods bottom -> ship floats up -> forward gates open -> cross lake and descend.',
  },
  {
    id: 47,
    title: 'Museum weekend photography policy',
    genre: 'Notice',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a museum visitor guide. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Visitors are welcome to take personal photographs inside our permanent sculpture galleries.',
    sentences: [
      {
        id: 'p47-s1',
        text: 'However, camera flashes must remain switched off at all times to protect light-sensitive paintings and textiles.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" immediately sets the essential rule alongside the general photo permission.',
      },
      {
        id: 'p47-s2',
        text: 'Extendable selfie sticks and tripods are also prohibited because they can easily bump fragile display cases.',
        clueType: 'Example / Detail',
        rationale:
          '"are also prohibited" adds the equipment ban right after the flash ban.',
      },
      {
        id: 'p47-s3',
        text: 'If you brought a tripod for outdoor courtyard shots, please check it for free at the cloakroom desk.',
        clueType: 'Pronoun Reference',
        rationale:
          '"a tripod" links directly to the tripod ban just mentioned, offering storage.',
      },
      {
        id: 'p47-s4',
        text: 'In addition, temporary loan exhibitions on the second floor enforce a strict no-camera policy.',
        clueType: 'Example / Detail',
        rationale:
          '"In addition" contrasts the permanent galleries with restricted temporary loan exhibitions.',
      },
      {
        id: 'p47-s5',
        text: 'You will see clear red camera-crossed icons posted beside the doorway of any restricted room.',
        clueType: 'Pronoun Reference',
        rationale:
          '"any restricted room" refers directly to the second-floor loan exhibitions.',
      },
      {
        id: 'p47-s6',
        text: 'Commercial filming crews must request written press permission at least two weeks before arriving.',
        clueType: 'Conclusion',
        rationale:
          'Closes the policy by separating commercial media rules from personal visitor photos.',
      },
    ],
    overallSummary:
      'Policy structure: general permission -> "However" no flash -> "also" no tripods -> cloakroom check for tripods -> "In addition" no cameras in loan rooms -> doorway signs -> commercial filming.',
  },
  {
    id: 48,
    title: 'Why medieval bridges had houses on them',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a European urban history essay. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Walk across Florence’s Ponte Vecchio today and you will still see jewelry shops clinging directly to the stone arches.',
    sentences: [
      {
        id: 'p48-s1',
        text: 'During the Middle Ages, crowded bridges packed with shops and apartments were actually common across Europe.',
        clueType: 'Opening Link',
        rationale:
          'Broadens the specific Ponte Vecchio example into the wider medieval pattern.',
      },
      {
        id: 'p48-s2',
        text: 'Building a stone river crossing was enormously expensive for any medieval town treasury.',
        clueType: 'Cause & Effect',
        rationale:
          'Introduces the financial problem that explains why towns allowed shops on bridges.',
      },
      {
        id: 'p48-s3',
        text: 'To recover those construction costs, city councils rented narrow wooden stalls along both bridge edges to merchants.',
        clueType: 'Pronoun Reference',
        rationale:
          '"those construction costs" refers directly to the expensive stone river crossing in sentence 2.',
      },
      {
        id: 'p48-s4',
        text: 'Merchants eagerly paid high rents because heavy foot traffic funneled every traveler right past their counters.',
        clueType: 'Example / Detail',
        rationale:
          'Explains why shopkeepers wanted stalls on the bridge despite high rents.',
      },
      {
        id: 'p48-s5',
        text: 'Over decades, successful shopkeepers added upper timber stories above their stores where their families lived.',
        clueType: 'Sequence / Time',
        rationale:
          'Shows how single stalls grew upward into full multi-story bridge houses.',
      },
      {
        id: 'p48-s6',
        text: 'Unfortunately, that extra weight and narrow roadway blocked wagons and turned fires into disasters.',
        clueType: 'Contrast / Shift',
        rationale:
          '"that extra weight" links to the added timber upper stories and explains why the trend ended.',
      },
      {
        id: 'p48-s7',
        text: 'By the eighteenth century, most cities demolished bridge houses to widen streets and keep rivers clear.',
        clueType: 'Conclusion',
        rationale:
          'Closes the historical arc by explaining why almost none survive besides Ponte Vecchio.',
      },
    ],
    overallSummary:
      'Historical arc: Ponte Vecchio -> common in Middle Ages -> building bridges costly -> rent stalls to recover "those costs" -> merchants liked foot traffic -> added upper homes -> "Unfortunately" weight & fire risk -> demolished.',
  },
  {
    id: 49,
    title: 'Calibrating an office coffee espresso grinder',
    genre: 'Instructions',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a barista training manual. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Even fresh roasted coffee beans will taste sour or bitter if your espresso grinder is not dialed in each morning.',
    sentences: [
      {
        id: 'p49-s1',
        text: 'Start by weighing exactly eighteen grams of whole beans into a clean, dry portafilter basket.',
        clueType: 'Sequence / Time',
        rationale:
          '"Start by" sets the exact baseline dose weight before pulling a test shot.',
      },
      {
        id: 'p49-s2',
        text: 'Level the grounds gently with your finger and tamp straight down with firm, even pressure.',
        clueType: 'Example / Detail',
        rationale:
          'Prepares the weighed 18-gram dose inside the portafilter basket.',
      },
      {
        id: 'p49-s3',
        text: 'Lock the handle into the espresso group head and start your digital scale timer at the exact moment of brewing.',
        clueType: 'Sequence / Time',
        rationale:
          'Begins the timed test extraction immediately after tamping.',
      },
      {
        id: 'p49-s4',
        text: 'Aim to collect thirty-six grams of liquid espresso in roughly twenty-seven to thirty seconds.',
        clueType: 'Example / Detail',
        rationale:
          'Defines the target weight and time metrics you are watching on the scale timer.',
      },
      {
        id: 'p49-s5',
        text: 'If the coffee gushes out too fast in fifteen seconds, turn the grinder collar slightly finer.',
        clueType: 'Contrast / Shift',
        rationale:
          'Explains the first diagnostic adjustment if the shot runs faster than 27–30 seconds.',
      },
      {
        id: 'p49-s6',
        text: 'Conversely, if dark drops barely drip out after forty seconds, twist the setting one notch coarser.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Conversely" pairs the opposite adjustment when the shot runs too slow.',
      },
      {
        id: 'p49-s7',
        text: 'Always discard a quick spoonful of grounds after changing the dial so old particles do not skew your next test.',
        clueType: 'Conclusion',
        rationale:
          'Gives the essential purge rule right after turning the grind dial before re-testing.',
      },
    ],
    overallSummary:
      'Barista dialing loop: "Start by" weighing 18g -> level & tamp -> lock in & start timer -> target 36g in 27-30s -> too fast = finer -> "Conversely" too slow = coarser -> purge after adjusting.',
  },
  {
    id: 50,
    title: 'Profile of architect-engineer Fazlur Rahman Khan',
    genre: 'Biography',
    difficulty: 'Advanced',
    promptInstruction:
      'The sentences below are from an engineering biography. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Structural engineer Fazlur Rahman Khan transformed city skylines by inventing a radical new way to support skyscrapers.',
    sentences: [
      {
        id: 'p50-s1',
        text: 'Growing up in Dhaka in the 1930s, he learned mathematics early from his father, a schoolteacher.',
        clueType: 'Opening Link',
        rationale:
          'Opens the biography in his 1930s childhood and traces his mathematical foundation.',
      },
      {
        id: 'p50-s2',
        text: 'After topping his engineering class in university, he won a Fulbright scholarship to study in Illinois.',
        clueType: 'Sequence / Time',
        rationale:
          'Advances chronologically from early schooling to university excellence and moving to the U.S.',
      },
      {
        id: 'p50-s3',
        text: 'In Chicago, he noticed that traditional skyscraper frames needed dense interior steel columns that ate up floor space.',
        clueType: 'Opening Link',
        rationale:
          'Connects his Chicago career to the exact structural limitation he set out to solve.',
      },
      {
        id: 'p50-s4',
        text: 'To eliminate that inner clutter, Khan proposed treating a tower’s outer walls like a rigid hollow tube.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that inner clutter" refers directly to the dense interior steel columns just criticized.',
      },
      {
        id: 'p50-s5',
        text: 'This tubular frame resisted fierce wind gusts from the outside while using far less steel overall.',
        clueType: 'Pronoun Reference',
        rationale:
          '"This tubular frame" explains the structural strength and savings of his hollow-tube idea.',
      },
      {
        id: 'p50-s6',
        text: 'He proved the concept dramatically with Chicago’s hundred-story John Hancock Center in 1969.',
        clueType: 'Sequence / Time',
        rationale:
          'Shows the 1969 real-world proof of "the concept" (the tubular frame).',
      },
      {
        id: 'p50-s7',
        text: 'Four years later, his bundled-tube design carried the Sears Tower to become the world’s tallest building.',
        clueType: 'Conclusion',
        rationale:
          '"Four years later" (1973) extends the achievement from the 1969 Hancock Center to his landmark peak.',
      },
    ],
    overallSummary:
      'Biography + engineering arc: 1930s Dhaka -> Illinois scholarship -> Chicago column problem -> "that inner clutter" solved by hollow tube -> "This tubular frame" benefit -> 1969 Hancock Center -> "Four years later" Sears Tower.',
  },
  {
    id: 51,
    title: 'Customer satisfaction survey report',
    genre: 'Report',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a retail store customer report. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'During May, our regional bookstore chain collected four thousand customer satisfaction surveys across twelve branches.',
    sentences: [
      {
        id: 'p51-s1',
        text: 'Overall, eighty-nine percent of shoppers praised staff members for giving thoughtful book recommendations.',
        clueType: 'Opening Link',
        rationale:
          'Reports the headline positive finding from the four thousand surveys collected.',
      },
      {
        id: 'p51-s2',
        text: 'Families also gave high marks to the new weekend storytelling corner inside larger stores.',
        clueType: 'Example / Detail',
        rationale:
          '"also gave high marks" adds a second praised feature after staff recommendations.',
      },
      {
        id: 'p51-s3',
        text: 'However, checkout speed scored noticeably lower at our three busiest downtown locations.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" introduces the primary weak spot revealed by the survey data.',
      },
      {
        id: 'p51-s4',
        text: 'Many shoppers wrote that waiting ten minutes behind gift-wrapping orders felt frustrating during lunch hour.',
        clueType: 'Example / Detail',
        rationale:
          'Explains why downtown checkout speed scored low based on written comments.',
      },
      {
        id: 'p51-s5',
        text: 'In addition, forty percent of respondents asked for clearer signs above the science and travel aisles.',
        clueType: 'Example / Detail',
        rationale:
          '"In addition" lists a secondary complaint uncovered in the surveys.',
      },
      {
        id: 'p51-s6',
        text: 'To address checkout delays first, managers will open an express card-only register at noon next month.',
        clueType: 'Cause & Effect',
        rationale:
          'Directly resolves the lunch-hour checkout queue complaint.',
      },
      {
        id: 'p51-s7',
        text: 'Larger hanging aisle banners will follow in August before the autumn school rush begins.',
        clueType: 'Conclusion',
        rationale:
          'Closes with the timeline for fixing the second complaint (aisle signs).',
      },
    ],
    overallSummary:
      'Report structure: praise 1 -> "also" praise 2 -> "However" checkout issue -> lunch gift-wrap detail -> "In addition" aisle signs -> fix checkout first -> fix signs in August.',
  },
  {
    id: 52,
    title: 'How noise-reducing highway walls work',
    genre: 'Process',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below explain roadside acoustic barriers. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Tall concrete or wooden walls lining busy highways do far more than simply block passing cars from view.',
    sentences: [
      {
        id: 'p52-s1',
        text: 'Tire roar and engine rumble normally travel outward in straight acoustic waves toward nearby bedrooms.',
        clueType: 'Opening Link',
        rationale:
          'Explains how unblocked highway traffic noise travels toward houses.',
      },
      {
        id: 'p52-s2',
        text: 'When those sound waves hit a solid barrier wall, most of the energy cannot pass straight through.',
        clueType: 'Pronoun Reference',
        rationale:
          '"those sound waves" refers directly to the tire roar and engine rumble in sentence 1.',
      },
      {
        id: 'p52-s3',
        text: 'Part of the wave bounces back toward the highway, while another portion bends weakly over the top edge.',
        clueType: 'Example / Detail',
        rationale:
          'Breaks down what happens to the blocked wave at impact (reflection vs. weak diffraction).',
      },
      {
        id: 'p52-s4',
        text: 'Because sound waves lose strength as they bend downward, a quieter shadow zone forms behind the wall.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains the direct benefit ("quieter shadow zone") created by bending weakly over the wall.',
      },
      {
        id: 'p52-s5',
        text: 'However, hard smooth walls can bounce echoes across the road and make opposite neighborhoods louder.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" highlights the echo problem from bouncing waves mentioned in step 3.',
      },
      {
        id: 'p52-s6',
        text: 'To prevent that echo, engineers coat modern panels with porous mineral wool that traps sound energy.',
        clueType: 'Pronoun Reference',
        rationale:
          '"To prevent that echo" directly addresses the cross-road bounce problem.',
      },
      {
        id: 'p52-s7',
        text: 'Well-placed barriers typically cut traffic noise inside adjacent homes roughly in half.',
        clueType: 'Conclusion',
        rationale:
          'Concludes with the overall acoustic reduction achieved for nearby residents.',
      },
    ],
    overallSummary:
      'Physics flow: straight sound waves -> hit barrier -> bounce & bend over top -> "shadow zone" behind wall -> "However" echoes bounce across road -> porous wool prevents "that echo" -> noise cut in half.',
  },
  {
    id: 53,
    title: 'Preparing a hiking backpack safely',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a mountain club packing checklist. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Packing a multi-day hiking backpack in the right order prevents sore shoulders and keeps your balance steady on steep trails.',
    sentences: [
      {
        id: 'p53-s1',
        text: 'First, line the inside of your empty pack with a heavy waterproof dry bag so rain cannot soak your gear.',
        clueType: 'Sequence / Time',
        rationale:
          '"First" protects "your empty pack" before placing a single item inside.',
      },
      {
        id: 'p53-s2',
        text: 'Push bulky, lightweight items like your sleeping bag and spare fleece down to the very bottom.',
        clueType: 'Example / Detail',
        rationale:
          'Fills the lowest compartment inside the dry-bag liner first.',
      },
      {
        id: 'p53-s3',
        text: 'Next, pack your heaviest equipment—such as food bags and stove—tight against the middle of your spine.',
        clueType: 'Sequence / Time',
        rationale:
          '"Next" positions heavy items above the sleeping bag and close to your center of gravity.',
      },
      {
        id: 'p53-s4',
        text: 'Keeping weight close to your back stops the load from pulling you backward when climbing rocks.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains the balance reason behind packing heavy gear against your spine.',
      },
      {
        id: 'p53-s5',
        text: 'Tuck medium items like your tent body around those heavy cores to fill empty gaps and stop shifting.',
        clueType: 'Pronoun Reference',
        rationale:
          '"around those heavy cores" links directly to the food bags and stove in step 3.',
      },
      {
        id: 'p53-s6',
        text: 'Finally, place sunglasses, trail maps, and rain jackets inside the top lid pocket for instant reach.',
        clueType: 'Conclusion',
        rationale:
          '"Finally" packs the topmost lid pocket last so essentials stay within easy reach.',
      },
    ],
    overallSummary:
      'Bottom-to-top spatial packing: "First" line empty pack -> light bulky items at bottom -> "Next" heavy gear against spine -> why balance matters -> pack medium items around "those heavy cores" -> "Finally" top lid pocket.',
  },
  {
    id: 54,
    title: 'Why paper books still thrive alongside e-readers',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a publishing trends article. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Fifteen years ago, many analysts predicted that glowing tablet screens would quickly make printed paperbacks obsolete.',
    sentences: [
      {
        id: 'p54-s1',
        text: 'Digital books indeed soared at first because travelers could carry an entire library inside one slim pouch.',
        clueType: 'Opening Link',
        rationale:
          'Explains why early digital sales rose rapidly ("at first"), partially validating analysts’ predictions.',
      },
      {
        id: 'p54-s2',
        text: 'Yet print sales stabilized surprisingly fast and continue to make up roughly three-quarters of book revenue.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Yet" contrasts the early e-book surge with the surprising resilience of print.',
      },
      {
        id: 'p54-s3',
        text: 'Reading studies suggest that turning physical pages helps readers remember plot locations more vividly.',
        clueType: 'Example / Detail',
        rationale:
          'Offers a cognitive reason why readers still prefer physical books.',
      },
      {
        id: 'p54-s4',
        text: 'Screen fatigue after eight hours of laptop work also pushes many office workers toward paper at bedtime.',
        clueType: 'Example / Detail',
        rationale:
          '"also pushes" adds a second lifestyle driver behind enduring print popularity.',
      },
      {
        id: 'p54-s5',
        text: 'Moreover, younger readers have turned decorated hardcover editions into prized gifts and bookshelf art.',
        clueType: 'Example / Detail',
        rationale:
          '"Moreover" adds the cultural/aesthetic appeal of physical editions.',
      },
      {
        id: 'p54-s6',
        text: 'Meanwhile, e-books found a loyal niche among commuters, visually impaired readers adjusting font sizes, and researchers.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Meanwhile" balances the discussion by showing where digital books genuinely excel.',
      },
      {
        id: 'p54-s7',
        text: 'Rather than replacing paper, digital screens simply expanded the different ways people enjoy reading.',
        clueType: 'Conclusion',
        rationale:
          'Directly answers the opening prediction ("make printed paperbacks obsolete") with a balanced conclusion.',
      },
    ],
    overallSummary:
      'Argument flow: initial digital rise -> "Yet" print holds 75% -> Reason 1 (memory) -> Reason 2 ("also" screen fatigue) -> Reason 3 ("Moreover" bookshelf art) -> "Meanwhile" e-book strengths -> balanced conclusion.',
  },
  {
    id: 55,
    title: 'How a geothermal power plant generates electricity',
    genre: 'Process',
    difficulty: 'Advanced',
    promptInstruction:
      'The sentences below explain how geothermal energy produces electricity. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Deep beneath volcanic regions, intense natural heat warms underground rock layers to hundreds of degrees Celsius.',
    sentences: [
      {
        id: 'p55-s1',
        text: 'Rainwater seeping down through porous cracks collects in deep reservoirs right on top of this hot bedrock.',
        clueType: 'Pronoun Reference',
        rationale:
          '"this hot bedrock" links directly back to "underground rock layers" in the anchor sentence.',
      },
      {
        id: 'p55-s2',
        text: 'Engineers drill production wells more than a kilometer downward to tap those pressurized hot water pockets.',
        clueType: 'Pronoun Reference',
        rationale:
          '"those pressurized hot water pockets" refers directly to the deep reservoirs formed in sentence 1.',
      },
      {
        id: 'p55-s3',
        text: 'As the superheated water rises up the pipe toward lower surface pressure, it flashes immediately into steam.',
        clueType: 'Sequence / Time',
        rationale:
          'Traces the water rising through the drilled production wells and turning to steam.',
      },
      {
        id: 'p55-s4',
        text: 'That rushing steam blows across finely angled turbine blades, spinning a central shaft at high speed.',
        clueType: 'Pronoun Reference',
        rationale:
          '"That rushing steam" connects straight to "flashes immediately into steam".',
      },
      {
        id: 'p55-s5',
        text: 'A connected electromagnetic generator converts that mechanical rotation into steady electricity for city power lines.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that mechanical rotation" links directly to the spinning turbine shaft.',
      },
      {
        id: 'p55-s6',
        text: 'After leaving the turbine, the spent steam passes through a cooling tower where it condenses back into liquid water.',
        clueType: 'Sequence / Time',
        rationale:
          '"After leaving the turbine" follows the steam after it has done its work.',
      },
      {
        id: 'p55-s7',
        text: 'Pumps then inject that cooled water down a separate return well so the underground reservoir never runs dry.',
        clueType: 'Conclusion',
        rationale:
          '"that cooled water" picks up the condensed liquid and closes the sustainable geothermal loop.',
      },
    ],
    overallSummary:
      'Closed geothermal loop: water hits "this hot bedrock" -> drill into "those... pockets" -> rises & flashes to steam -> "That rushing steam" spins turbine -> generator converts "that rotation" -> cooling tower condenses -> inject "that cooled water" back down.',
  },
];
