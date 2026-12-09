import { Passage } from '../types';

export const PASSAGES_BATCH_2: Passage[] = [
  {
    id: 19,
    title: 'Checking out a library study room',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below explain how to book a university study room. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Students may reserve quiet group study rooms on the third floor using the online portal.',
    sentences: [
      {
        id: 'p19-s1',
        text: 'Log in with your student email address and select a two-hour slot up to seven days ahead.',
        clueType: 'Opening Link',
        rationale:
          'Gives the immediate first action inside "the online portal" mentioned in the anchor sentence.',
      },
      {
        id: 'p19-s2',
        text: 'After choosing a time, enter the names of at least two classmates who will join you.',
        clueType: 'Sequence / Time',
        rationale:
          '"After choosing a time" builds sequentially on picking a two-hour slot.',
      },
      {
        id: 'p19-s3',
        text: 'The system will then send a confirmation code to every member of your group.',
        clueType: 'Sequence / Time',
        rationale:
          '"The system will then" follows entering your classmates’ names.',
      },
      {
        id: 'p19-s4',
        text: 'On the booking date, tap that code on the digital screen beside your assigned door.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that code" refers directly back to the "confirmation code" sent in step 3.',
      },
      {
        id: 'p19-s5',
        text: 'Be sure to check in within fifteen minutes, or the door will unlock for other students.',
        clueType: 'Example / Detail',
        rationale:
          'Adds the critical timing rule tied directly to tapping the screen to check in.',
      },
      {
        id: 'p19-s6',
        text: 'When your session ends, erase the whiteboards and take all personal coffee cups with you.',
        clueType: 'Conclusion',
        rationale:
          '"When your session ends" closes the procedure with room cleanup rules.',
      },
    ],
    overallSummary:
      'Step-by-step booking flow: log in & choose slot -> "After choosing" add classmates -> system sends code -> tap "that code" on the door -> 15-minute check-in rule -> "When your session ends" clean up.',
  },
  {
    id: 20,
    title: 'The rise of vertical farming',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from an agriculture magazine article. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Growing vegetables inside multi-story city warehouses is quickly moving from experiment to daily commerce.',
    sentences: [
      {
        id: 'p20-s1',
        text: 'Unlike traditional fields, these indoor farms stack trays of leafy greens from floor to ceiling.',
        clueType: 'Opening Link',
        rationale:
          '"these indoor farms" links directly to "multi-story city warehouses" and contrasts them with outdoor fields.',
      },
      {
        id: 'p20-s2',
        text: 'Instead of sunlight, tuned LED bars bathe each shelf in red and blue wavelengths.',
        clueType: 'Contrast / Shift',
        rationale:
          'Explains how stacked trays grow without outdoor sun by introducing tuned LED lighting.',
      },
      {
        id: 'p20-s3',
        text: 'Meanwhile, misting nozzles spray nutrient-rich water directly onto the dangling plant roots.',
        clueType: 'Example / Detail',
        rationale:
          '"Meanwhile" pairs the lighting system with the indoor hydroponic/aeroponic watering method.',
      },
      {
        id: 'p20-s4',
        text: 'Because no moisture evaporates into open sky, the system uses ninety-five percent less water.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains the huge water-saving benefit of enclosed misting over dangling roots.',
      },
      {
        id: 'p20-s5',
        text: 'Another major advantage is that sealed rooms block insects, eliminating chemical pesticides.',
        clueType: 'Example / Detail',
        rationale:
          '"Another major advantage" clearly follows the first advantage (95% less water).',
      },
      {
        id: 'p20-s6',
        text: 'However, powering artificial lights and climate fans around the clock demands substantial electricity.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" shifts from the advantages to the main economic challenge: high electricity demand.',
      },
      {
        id: 'p20-s7',
        text: 'For now, this high energy cost limits indoor growers mostly to fast-growing herbs and lettuce.',
        clueType: 'Conclusion',
        rationale:
          '"this high energy cost" refers back to powering lights/fans and draws the final practical conclusion.',
      },
    ],
    overallSummary:
      'Moves from architecture ("these indoor farms") -> light & water systems -> Advantage 1 (less water) -> "Another major advantage" (no pesticides) -> "However" energy cost -> "For now" crop limitation.',
  },
  {
    id: 21,
    title: 'Workplace safety fire drill report',
    genre: 'Report',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a safety inspection report. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'On Tuesday morning, our facility conducted an unannounced fire evacuation drill across all three wings.',
    sentences: [
      {
        id: 'p21-s1',
        text: 'The alarm sounded at 10:15 a.m. while over two hundred employees were working at their desks.',
        clueType: 'Sequence / Time',
        rationale:
          'Sets the exact starting moment of the Tuesday morning drill.',
      },
      {
        id: 'p21-s2',
        text: 'Within seconds, designated floor wardens put on yellow vests and guided colleagues toward stairwells.',
        clueType: 'Sequence / Time',
        rationale:
          '"Within seconds" describes the immediate reaction right after the alarm sounded.',
      },
      {
        id: 'p21-s3',
        text: 'Most departments cleared the building cleanly in under three minutes and twenty seconds.',
        clueType: 'Example / Detail',
        rationale:
          'Reports the timing result of staff moving down the stairwells.',
      },
      {
        id: 'p21-s4',
        text: 'Unfortunately, staff in the basement archive room reported that the siren sounded too faint.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Unfortunately" contrasts the smooth main-floor exit with a problem found in the basement.',
      },
      {
        id: 'p21-s5',
        text: 'Because they heard the alert late, that team reached the outdoor assembly lawn two minutes behind others.',
        clueType: 'Cause & Effect',
        rationale:
          '"they heard the alert late" links straight back to the faint basement siren.',
      },
      {
        id: 'p21-s6',
        text: 'To fix this blind spot, technicians will install two louder strobe alarms downstairs next week.',
        clueType: 'Conclusion',
        rationale:
          '"this blind spot" refers to the faint basement coverage and closes with the corrective action.',
      },
    ],
    overallSummary:
      'Chronological report: 10:15 alarm -> "Within seconds" wardens guide staff -> fast main exit -> "Unfortunately" faint basement siren -> late arrival outside -> "To fix this blind spot" install louder alarms.',
  },
  {
    id: 22,
    title: 'How honeybees cool their hive',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a nature documentary script. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'During scorching summer afternoons, a honeybee colony must keep its wax nest near thirty-five degrees Celsius.',
    sentences: [
      {
        id: 'p22-s1',
        text: 'If the interior grows any hotter, delicate wax combs soften and developing larvae cannot survive.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains why keeping that exact 35-degree temperature matters so urgently.',
      },
      {
        id: 'p22-s2',
        text: 'To prevent this disaster, worker bees switch immediately from gathering nectar to collecting water.',
        clueType: 'Cause & Effect',
        rationale:
          '"To prevent this disaster" refers back to melting combs and dying larvae.',
      },
      {
        id: 'p22-s3',
        text: 'They fly to nearby puddles or streams and carry tiny droplets back inside their honey stomachs.',
        clueType: 'Pronoun Reference',
        rationale:
          '"They" refers to the "worker bees" sent out to collect water.',
      },
      {
        id: 'p22-s4',
        text: 'Back in the hive, house bees spread these droplets across the warm honeycomb surfaces.',
        clueType: 'Pronoun Reference',
        rationale:
          '"these droplets" links straight back to the "tiny droplets" carried from puddles.',
      },
      {
        id: 'p22-s5',
        text: 'Meanwhile, dozens of bees line up at the entrance and beat their wings rapidly in unison.',
        clueType: 'Sequence / Time',
        rationale:
          '"Meanwhile" shows the simultaneous airflow step that evaporates the spread droplets.',
      },
      {
        id: 'p22-s6',
        text: 'Their steady fanning pulls hot air out while evaporating the water like a natural air conditioner.',
        clueType: 'Pronoun Reference',
        rationale:
          '"Their steady fanning" explains the cooling effect of beating wings on the spread water.',
      },
      {
        id: 'p22-s7',
        text: 'Once sensors on their antennae detect normal warmth again, the colony resumes foraging for flowers.',
        clueType: 'Conclusion',
        rationale:
          '"Once sensors... detect normal warmth" completes the thermal loop and returns bees to normal work.',
      },
    ],
    overallSummary:
      'Natural process chain: danger if too hot -> "To prevent this disaster" collect water -> "They" carry droplets -> house bees spread "these droplets" -> "Meanwhile" wing fanning -> "Their" evaporative cooling -> return to foraging.',
  },
  {
    id: 23,
    title: 'Life of oceanographer Sylvia Earle',
    genre: 'Biography',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a biographical sketch. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Marine biologist Sylvia Earle has spent more than six decades exploring Earth’s deepest oceans.',
    sentences: [
      {
        id: 'p23-s1',
        text: 'Her fascination with sea creatures began as a child exploring salt marshes along the Florida coast.',
        clueType: 'Opening Link',
        rationale:
          'Starts her life story in childhood after the career overview in the anchor sentence.',
      },
      {
        id: 'p23-s2',
        text: 'After earning her doctorate in botany, she joined research expeditions studying deep-sea kelp beds.',
        clueType: 'Sequence / Time',
        rationale:
          'Advances chronologically from childhood curiosity to university doctorate and early expeditions.',
      },
      {
        id: 'p23-s3',
        text: 'In 1970, she led an all-female team of scientists who lived underwater for two weeks straight.',
        clueType: 'Sequence / Time',
        rationale:
          'Dates a landmark 1970 underwater habitat mission following her early career.',
      },
      {
        id: 'p23-s4',
        text: 'That pioneering mission proved women could handle rigorous saturation diving as well as men.',
        clueType: 'Pronoun Reference',
        rationale:
          '"That pioneering mission" refers directly to the 1970 all-female underwater project.',
      },
      {
        id: 'p23-s5',
        text: 'Nine years later, she walked untethered across the Pacific seafloor in a pressurized diving suit.',
        clueType: 'Sequence / Time',
        rationale:
          '"Nine years later" clearly positions 1979 after the 1970 milestone.',
      },
      {
        id: 'p23-s6',
        text: 'Seeing plastic trash even at such depths convinced her that ocean conservation needed urgent action.',
        clueType: 'Cause & Effect',
        rationale:
          '"at such depths" connects to her Pacific seafloor walk and explains her shift toward advocacy.',
      },
      {
        id: 'p23-s7',
        text: 'Today, her global foundation works with governments to establish protected marine sanctuaries worldwide.',
        clueType: 'Conclusion',
        rationale:
          '"Today" brings the biography into the present, matching the conservation mission sparked in sentence 6.',
      },
    ],
    overallSummary:
      'Strict chronological markers: childhood in Florida -> doctorate -> 1970 mission -> "That pioneering mission" -> "Nine years later" (1979 walk) -> seeing trash "at such depths" -> "Today" advocacy.',
  },
  {
    id: 24,
    title: 'How noise-canceling headphones work',
    genre: 'Process',
    difficulty: 'Advanced',
    promptInstruction:
      'The sentences below explain active noise cancellation. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Active noise-canceling headphones rely on sound physics rather than thick foam padding alone to quiet cabin roar.',
    sentences: [
      {
        id: 'p24-s1',
        text: 'Tiny microphones built into the outer earcups constantly listen to surrounding engine or street noise.',
        clueType: 'Opening Link',
        rationale:
          'Introduces the first physical component (outer microphones) that detects ambient sound.',
      },
      {
        id: 'p24-s2',
        text: 'They send real-time measurements of those incoming sound waves to an internal processor chip.',
        clueType: 'Pronoun Reference',
        rationale:
          '"They" refers to the "Tiny microphones" sending data inward.',
      },
      {
        id: 'p24-s3',
        text: 'Within microseconds, that chip calculates an exact opposite wave—high where the noise dips low.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that chip" refers back to the "internal processor chip" just introduced.',
      },
      {
        id: 'p24-s4',
        text: 'Speakers inside the earcups then play this inverted wave alongside your chosen music track.',
        clueType: 'Sequence / Time',
        rationale:
          '"this inverted wave" picks up the "exact opposite wave" calculated by the chip.',
      },
      {
        id: 'p24-s5',
        text: 'When the original noise wave and the inverted wave collide, their peaks and troughs cancel out.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains the physics result ("cancel out") when the two waves meet inside the earcup.',
      },
      {
        id: 'p24-s6',
        text: 'This clever trick works wonderfully against steady rumbles like airplane engines or train tracks.',
        clueType: 'Example / Detail',
        rationale:
          '"This clever trick" evaluates where wave cancellation succeeds best (steady low frequencies).',
      },
      {
        id: 'p24-s7',
        text: 'Sudden, unpredictable sounds such as nearby laughter remain harder for the chip to erase completely.',
        clueType: 'Contrast / Shift',
        rationale:
          'Balances "steady rumbles" with the natural limitation: "Sudden, unpredictable sounds".',
      },
    ],
    overallSummary:
      'Signal path: outer mics -> "They" feed processor chip -> "that chip" computes opposite wave -> speakers play "this inverted wave" -> collision cancels peaks -> works on steady rumbles -> limitation on sudden sounds.',
  },
  {
    id: 25,
    title: 'Submitting a warranty return package',
    genre: 'Instructions',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from an online store’s return policy. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'If an electronic item arrives faulty within thirty days, you may return it for a free replacement.',
    sentences: [
      {
        id: 'p25-s1',
        text: 'First, sign into your order history page and click the button marked Request Warranty Return.',
        clueType: 'Sequence / Time',
        rationale:
          '"First" gives the starting step in the online account portal.',
      },
      {
        id: 'p25-s2',
        text: 'Choose the reason for your claim and upload a short photo showing the damaged part.',
        clueType: 'Example / Detail',
        rationale:
          'Describes what happens immediately after clicking "Request Warranty Return".',
      },
      {
        id: 'p25-s3',
        text: 'Once our support team reviews your photo, they will email you a prepaid shipping label.',
        clueType: 'Sequence / Time',
        rationale:
          '"reviews your photo" connects straight back to uploading the photo in step 2.',
      },
      {
        id: 'p25-s4',
        text: 'Pack the defective product securely in its original box along with all cables and manuals.',
        clueType: 'Example / Detail',
        rationale:
          'Prepares the physical parcel before attaching the emailed shipping label.',
      },
      {
        id: 'p25-s5',
        text: 'Tape the printed label flat onto the top of the carton and drop it at any postal counter.',
        clueType: 'Pronoun Reference',
        rationale:
          '"the printed label" links back to the "prepaid shipping label" sent in step 3, applied to the packed box.',
      },
      {
        id: 'p25-s6',
        text: 'Keep your stamped postal receipt until tracking shows the parcel has reached our warehouse.',
        clueType: 'Sequence / Time',
        rationale:
          'Advises what to keep right after dropping the carton at the postal counter.',
      },
      {
        id: 'p25-s7',
        text: 'As soon as technicians scan your box in, a brand-new unit will ship within two business days.',
        clueType: 'Conclusion',
        rationale:
          'Concludes the return journey with the warehouse scan and replacement shipment.',
      },
    ],
    overallSummary:
      'Return flow: "First" log in -> upload photo -> support sends label -> pack item -> tape label & drop at post office -> keep receipt -> warehouse scan triggers replacement.',
  },
  {
    id: 26,
    title: 'Community swimming pool winter schedule',
    genre: 'Notice',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a recreation center announcement. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Beginning November 1, the Oakwood Aquatic Center will switch to its indoor winter operating hours.',
    sentences: [
      {
        id: 'p26-s1',
        text: 'The outdoor lap pool will close for draining and winter tile maintenance on October 31.',
        clueType: 'Sequence / Time',
        rationale:
          'Explains what happens the day before (October 31) the November 1 indoor shift.',
      },
      {
        id: 'p26-s2',
        text: 'Meanwhile, the heated indoor twenty-five-meter pool will open daily from 6:00 a.m. until 9:00 p.m.',
        clueType: 'Contrast / Shift',
        rationale:
          '"Meanwhile" contrasts the outdoor closure with the indoor winter schedule.',
      },
      {
        id: 'p26-s3',
        text: 'Early morning lanes between 6:00 and 8:00 a.m. will be reserved strictly for adult lap swimmers.',
        clueType: 'Example / Detail',
        rationale:
          'Breaks down the first time block (6:00–8:00 a.m.) of the indoor pool hours just announced.',
      },
      {
        id: 'p26-s4',
        text: 'Youth swim team practices will then occupy lanes four through six every weekday afternoon.',
        clueType: 'Sequence / Time',
        rationale:
          '"will then occupy" advances the daily schedule from morning lanes to afternoon practices.',
      },
      {
        id: 'p26-s5',
        text: 'During those afternoon sessions, lanes one through three remain open for casual family swimming.',
        clueType: 'Pronoun Reference',
        rationale:
          '"those afternoon sessions" links back to the youth swim team lane reservation.',
      },
      {
        id: 'p26-s6',
        text: 'Please check the lobby bulletin board before entering if you need exact water aerobics times.',
        clueType: 'Conclusion',
        rationale:
          'Closes the notice with a helpful pointer for additional class times.',
      },
    ],
    overallSummary:
      'Organized by calendar & time of day: Oct 31 outdoor close -> "Meanwhile" indoor hours -> 6–8 a.m. adult laps -> afternoon youth team -> "During those afternoon sessions" family lanes -> lobby board.',
  },
  {
    id: 27,
    title: 'Why the Rosetta Stone mattered',
    genre: 'Article',
    difficulty: 'Advanced',
    promptInstruction:
      'The sentences below are from a history article. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'For over fourteen centuries, scholars could read ancient Greek easily, yet Egyptian hieroglyphs remained a complete mystery.',
    sentences: [
      {
        id: 'p27-s1',
        text: 'No surviving dictionary explained whether the carved bird and eye symbols stood for sounds or whole ideas.',
        clueType: 'Opening Link',
        rationale:
          'Explains why hieroglyphs remained unreadable for fourteen centuries.',
      },
      {
        id: 'p27-s2',
        text: 'Everything changed in 1799 when French soldiers digging fort foundations unearthed a dark granite slab.',
        clueType: 'Sequence / Time',
        rationale:
          '"Everything changed in 1799" marks the turning point that broke the long mystery.',
      },
      {
        id: 'p27-s3',
        text: 'Carved across that stone was a single royal decree repeated in three separate scripts.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that stone" refers directly to the "dark granite slab" discovered in 1799.',
      },
      {
        id: 'p27-s4',
        text: 'The bottom band appeared in familiar Greek, while the top two rows carried Demotic and hieroglyphs.',
        clueType: 'Example / Detail',
        rationale:
          'Specifies what the "three separate scripts" actually were.',
      },
      {
        id: 'p27-s5',
        text: 'Because scholars already understood the Greek lines, they could finally test hypotheses against the pictures.',
        clueType: 'Cause & Effect',
        rationale:
          'Connects "familiar Greek" directly to researchers’ ability to begin decoding the symbols.',
      },
      {
        id: 'p27-s6',
        text: 'French linguist Jean-François Champollion noticed that royal names inside oval rings spelled out phonetic sounds.',
        clueType: 'Example / Detail',
        rationale:
          'Details the specific breakthrough made while testing hypotheses on the stone.',
      },
      {
        id: 'p27-s7',
        text: 'His 1822 breakthrough unlocked three thousand years of forgotten Egyptian history written on temple walls.',
        clueType: 'Conclusion',
        rationale:
          '"His 1822 breakthrough" credits Champollion and concludes with the historical impact.',
      },
    ],
    overallSummary:
      'Mystery-to-breakthrough arc: no dictionary -> 1799 slab discovery -> "that stone" had 3 scripts -> Greek + two Egyptian scripts -> Greek enables testing -> Champollion finds phonetic names -> 1822 unlock.',
  },
  {
    id: 28,
    title: 'Neighborhood farmers market report',
    genre: 'Report',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from an annual market review. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'The Greenfield Saturday Farmers Market just completed its busiest season since opening five years ago.',
    sentences: [
      {
        id: 'p28-s1',
        text: 'Between May and October, average weekly attendance climbed from nine hundred shoppers to nearly fifteen hundred.',
        clueType: 'Opening Link',
        rationale:
          'Provides concrete attendance numbers supporting "its busiest season" in the anchor sentence.',
      },
      {
        id: 'p28-s2',
        text: 'Much of that growth came after local bakers and cheese makers joined the original fruit growers.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that growth" refers directly to the attendance jump from 900 to 1,500 shoppers.',
      },
      {
        id: 'p28-s3',
        text: 'Shoppers told organizers they stayed longer when live acoustic music played near the seating benches.',
        clueType: 'Example / Detail',
        rationale:
          'Adds a second reason for stronger market engagement based on shopper feedback.',
      },
      {
        id: 'p28-s4',
        text: 'However, the surge in visitors created crowded bottlenecks around the narrow Main Street entrance.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" shifts from growth successes to the crowding problem caused by "the surge in visitors".',
      },
      {
        id: 'p28-s5',
        text: 'Stall owners also noted that morning parking behind the town hall filled completely by 9:30 a.m.',
        clueType: 'Example / Detail',
        rationale:
          '"also noted" adds a closely related logistical issue (parking) alongside entrance bottlenecks.',
      },
      {
        id: 'p28-s6',
        text: 'To solve both issues next spring, the committee plans to relocate stalls into the wider Civic Plaza.',
        clueType: 'Conclusion',
        rationale:
          '"To solve both issues" directly addresses both the entrance bottlenecks and full parking.',
      },
    ],
    overallSummary:
      'Balanced review: growth numbers -> cause of "that growth" -> music engagement -> "However" entrance crowding -> "also" parking full -> "To solve both issues" move to Civic Plaza.',
  },
  {
    id: 29,
    title: 'How glass bottles are recycled',
    genre: 'Process',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below explain glass bottle recycling. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Unlike many plastics, glass jars and bottles can be melted down and recycled endlessly without losing quality.',
    sentences: [
      {
        id: 'p29-s1',
        text: 'Collection trucks first deliver household glass bins to a regional sorting facility.',
        clueType: 'Sequence / Time',
        rationale:
          '"first" marks the beginning of the physical recycling pipeline.',
      },
      {
        id: 'p29-s2',
        text: 'There, magnets pull away metal bottle caps while workers remove plastic bags and ceramic dishes.',
        clueType: 'Pronoun Reference',
        rationale:
          '"There" points straight back to the "regional sorting facility" named in sentence 1.',
      },
      {
        id: 'p29-s3',
        text: 'Optical sensors then sort the remaining clean bottles by clear, green, and amber colors.',
        clueType: 'Sequence / Time',
        rationale:
          '"then sort the remaining clean bottles" follows removing non-glass contaminants.',
      },
      {
        id: 'p29-s4',
        text: 'Once separated by shade, powerful machines crush the bottles into fine sand-like pieces called cullet.',
        clueType: 'Sequence / Time',
        rationale:
          '"Once separated by shade" refers directly to the color sorting in step 3 and introduces "cullet".',
      },
      {
        id: 'p29-s5',
        text: 'Factories mix this crushed cullet with small amounts of fresh sand and heat it in blazing furnaces.',
        clueType: 'Pronoun Reference',
        rationale:
          '"this crushed cullet" links directly back to "cullet" defined in the previous sentence.',
      },
      {
        id: 'p29-s6',
        text: 'At fifteen hundred degrees Celsius, the mixture melts into glowing liquid ready for molding.',
        clueType: 'Example / Detail',
        rationale:
          'Describes what happens to "the mixture" inside the blazing furnaces.',
      },
      {
        id: 'p29-s7',
        text: 'Drops of that molten glass are blown into new jars that can reach grocery shelves within thirty days.',
        clueType: 'Conclusion',
        rationale:
          '"that molten glass" picks up "glowing liquid" and finishes the closed-loop recycling story.',
      },
    ],
    overallSummary:
      'Industrial loop: trucks deliver -> "There" remove caps -> "then" sort colors -> "Once separated" crush to cullet -> melt "this crushed cullet" -> 1,500°C liquid -> "that molten glass" becomes new jars.',
  },
  {
    id: 30,
    title: 'Setting up a freshwater aquarium',
    genre: 'Instructions',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a pet care handbook. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Preparing a healthy freshwater tank takes patience long before you bring any fish home from the shop.',
    sentences: [
      {
        id: 'p30-s1',
        text: 'Begin by choosing a sturdy level stand away from sunny windows that cause algae blooms.',
        clueType: 'Sequence / Time',
        rationale:
          '"Begin by" gives the very first placement step before filling the tank.',
      },
      {
        id: 'p30-s2',
        text: 'Rinse your gravel thoroughly in plain water until no cloudy dust remains, then spread it inside.',
        clueType: 'Example / Detail',
        rationale:
          'Prepares the bottom gravel substrate once the tank sits on its stand.',
      },
      {
        id: 'p30-s3',
        text: 'Next, install the heater and filter without plugging them in yet, and fill the tank gently.',
        clueType: 'Sequence / Time',
        rationale:
          '"Next" adds hardware and water over the spread gravel.',
      },
      {
        id: 'p30-s4',
        text: 'Add water conditioner right away because tap chlorine is toxic to delicate fish gills.',
        clueType: 'Cause & Effect',
        rationale:
          'Immediate action required right after filling the tank with tap water.',
      },
      {
        id: 'p30-s5',
        text: 'Once the glass is full, switch on the equipment and let the tank run empty for at least two weeks.',
        clueType: 'Sequence / Time',
        rationale:
          '"switch on the equipment" resolves "without plugging them in yet" from step 3.',
      },
      {
        id: 'p30-s6',
        text: 'During this waiting period, helpful bacteria grow inside the filter to break down future fish waste.',
        clueType: 'Pronoun Reference',
        rationale:
          '"this waiting period" refers directly to running the tank empty for two weeks.',
      },
      {
        id: 'p30-s7',
        text: 'Only after test strips show zero ammonia should you slowly introduce your first small group of fish.',
        clueType: 'Conclusion',
        rationale:
          'Closes the setup guide at the exact moment fish can safely enter—matching the opening anchor.',
      },
    ],
    overallSummary:
      'Logical sequence: place stand -> add gravel -> install unplugged gear & fill -> add conditioner -> switch on & wait 2 weeks -> why "this waiting period" builds bacteria -> test water -> add fish.',
  },
  {
    id: 31,
    title: 'Why birds fly in a V-formation',
    genre: 'Article',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a wildlife article. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Every autumn, flocks of geese cross the sky in neat V-shaped lines rather than random clusters.',
    sentences: [
      {
        id: 'p31-s1',
        text: 'Aerodynamic studies reveal that this striking pattern helps the birds conserve energy on long migrations.',
        clueType: 'Opening Link',
        rationale:
          '"this striking pattern" refers directly to "neat V-shaped lines" and introduces the energy reason.',
      },
      {
        id: 'p31-s2',
        text: 'When the lead goose flaps downward, its wingtips spin off small swirls of rising air behind it.',
        clueType: 'Example / Detail',
        rationale:
          'Explains the physical mechanism starting with "the lead goose" at the tip of the V.',
      },
      {
        id: 'p31-s3',
        text: 'A bird flying slightly behind and to the side rides that upward draft like an invisible lift.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that upward draft" links straight back to "small swirls of rising air" created by the leader.',
      },
      {
        id: 'p31-s4',
        text: 'Because each follower gains extra lift, its heart rate drops compared with flying completely alone.',
        clueType: 'Cause & Effect',
        rationale:
          'Measures the biological energy savings gained by riding the upward draft.',
      },
      {
        id: 'p31-s5',
        text: 'However, the front leader receives no draft at all and tires much faster than the rest.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" contrasts the resting followers with the exhausted lead bird.',
      },
      {
        id: 'p31-s6',
        text: 'To keep the flock fair and fresh, the tired leader peels back into a rear slot while another takes the point.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains how the flock solves the leader’s fatigue through rotation.',
      },
      {
        id: 'p31-s7',
        text: 'Frequent honking from behind is thought to encourage the front flyer to maintain a steady pace.',
        clueType: 'Conclusion',
        rationale:
          'Adds a final cooperative detail about how the flock supports whoever holds the lead.',
      },
    ],
    overallSummary:
      'Cause-and-effect biology: "this striking pattern" saves energy -> leader creates rising air -> follower rides "that upward draft" -> lower heart rate -> "However" leader tires -> rotation -> encouraging honks.',
  },
  {
    id: 32,
    title: 'Profile of mathematician Katherine Johnson',
    genre: 'Biography',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below are from a biography of Katherine Johnson. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Katherine Johnson’s precise orbital calculations helped guide the earliest American astronauts safely into space.',
    sentences: [
      {
        id: 'p32-s1',
        text: 'Born in West Virginia in 1918, she loved counting everything from steps on the porch to stars.',
        clueType: 'Opening Link',
        rationale:
          'Starts chronologically at her 1918 birth and childhood passion for numbers.',
      },
      {
        id: 'p32-s2',
        text: 'Because she skipped several grades, she graduated from university with top math honors at eighteen.',
        clueType: 'Cause & Effect',
        rationale:
          'Follows her childhood talent straight through accelerated schooling to age eighteen.',
      },
      {
        id: 'p32-s3',
        text: 'In 1953, she joined the agency that later became NASA as a human computer analyzing flight tests.',
        clueType: 'Sequence / Time',
        rationale:
          'Moves the timeline to 1953 when her aerospace career began.',
      },
      {
        id: 'p32-s4',
        text: 'When NASA introduced electronic computers in 1962, astronaut John Glenn still trusted her judgment most.',
        clueType: 'Sequence / Time',
        rationale:
          'Advances from 1953 to the famous 1962 orbital flight milestone.',
      },
      {
        id: 'p32-s5',
        text: 'He famously refused to launch until she personally verified every number the new machine had printed.',
        clueType: 'Pronoun Reference',
        rationale:
          '"He" refers to John Glenn and "the new machine" refers to the 1962 electronic computer.',
      },
      {
        id: 'p32-s6',
        text: 'Years later, her trajectory charts also helped Apollo 11 dock cleanly with the lunar module.',
        clueType: 'Sequence / Time',
        rationale:
          '"Years later" extends her contributions from 1962 Mercury into the 1969 Apollo moon mission.',
      },
      {
        id: 'p32-s7',
        text: 'In 2015, she received the Presidential Medal of Freedom in recognition of her lifelong brilliance.',
        clueType: 'Conclusion',
        rationale:
          'Concludes the life story with her 2015 national honor.',
      },
    ],
    overallSummary:
      'Timeline markers lock every slot: 1918 birth -> age 18 graduation -> 1953 NASA start -> 1962 John Glenn -> "He" insisted she check the machine -> "Years later" Apollo 11 -> 2015 Medal.',
  },
  {
    id: 33,
    title: 'Apartment building elevator repair notice',
    genre: 'Notice',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a notice to apartment residents. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Please be advised that Elevator B in the North Tower will undergo scheduled cable replacement next Wednesday.',
    sentences: [
      {
        id: 'p33-s1',
        text: 'Technicians will shut the lift down at 8:00 a.m. and expect to restore normal service by 5:00 p.m.',
        clueType: 'Opening Link',
        rationale:
          'Immediately supplies the start and end hours for next Wednesday’s repair.',
      },
      {
        id: 'p33-s2',
        text: 'During those nine hours, Elevator A will remain fully operational for all twenty-four floors.',
        clueType: 'Pronoun Reference',
        rationale:
          '"During those nine hours" refers directly to the 8:00 a.m.–5:00 p.m. window just stated.',
      },
      {
        id: 'p33-s3',
        text: 'Because only one car will run, please allow an extra five minutes when leaving for work.',
        clueType: 'Cause & Effect',
        rationale:
          'Warns residents of slower wait times resulting from having only Elevator A active.',
      },
      {
        id: 'p33-s4',
        text: 'In addition, moving furniture or large deliveries will not be permitted through the lobby that day.',
        clueType: 'Example / Detail',
        rationale:
          '"In addition" adds the freight restriction to keep the single remaining elevator moving smoothly.',
      },
      {
        id: 'p33-s5',
        text: 'If anyone requires wheelchair assistance with groceries, our concierge desk can provide porter support.',
        clueType: 'Example / Detail',
        rationale:
          'Offers practical accessibility support during the single-lift period.',
      },
      {
        id: 'p33-s6',
        text: 'We apologize for the temporary inconvenience and appreciate your patience while we upgrade safety.',
        clueType: 'Conclusion',
        rationale:
          'Standard courteous closing statement wrapping up the building notice.',
      },
    ],
    overallSummary:
      'Building notice flow: exact outage window (8–5) -> "During those nine hours" Elevator A stays open -> allow extra time -> "In addition" no large deliveries -> concierge help -> closing apology.',
  },
  {
    id: 34,
    title: 'The cooling power of ancient windcatchers',
    genre: 'Article',
    difficulty: 'Advanced',
    promptInstruction:
      'The sentences below are from an architecture history article. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Centuries before electric air conditioning existed, desert builders in Yazd cooled homes using tall clay towers.',
    sentences: [
      {
        id: 'p34-s1',
        text: 'Known as windcatchers, these chimney-like shafts rise high above rooftops to capture brisk desert breezes.',
        clueType: 'Opening Link',
        rationale:
          'Defines "tall clay towers" as "windcatchers" and explains their rooftop height.',
      },
      {
        id: 'p34-s2',
        text: 'Slanted vents at the top funnel passing wind downward into the shaded living rooms below.',
        clueType: 'Example / Detail',
        rationale:
          'Traces the air’s downward path from the top of the rooftop shaft into the house.',
      },
      {
        id: 'p34-s3',
        text: 'Meanwhile, warm indoor air rises naturally and escapes through opposite openings on the leeward side.',
        clueType: 'Sequence / Time',
        rationale:
          '"Meanwhile" describes the simultaneous upward exhaust that completes airflow circulation.',
      },
      {
        id: 'p34-s4',
        text: 'In the hottest palaces, architects also routed incoming air across shallow underground water channels.',
        clueType: 'Example / Detail',
        rationale:
          '"also routed" introduces an additional evaporative cooling enhancement inside the system.',
      },
      {
        id: 'p34-s5',
        text: 'Passing over cool water lowers the air temperature by up to ten degrees without burning any fuel.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains the cooling drop achieved by passing air across those underground water channels.',
      },
      {
        id: 'p34-s6',
        text: 'Even on still, windless nights, thick mud-brick walls release warmth slowly to keep ventilation moving.',
        clueType: 'Contrast / Shift',
        rationale:
          'Addresses what happens when there is no breeze ("Even on still, windless nights").',
      },
      {
        id: 'p34-s7',
        text: 'Modern green engineers are now adapting these timeless passive designs for zero-energy office towers.',
        clueType: 'Conclusion',
        rationale:
          'Connects "these timeless passive designs" back to present-day sustainable architecture.',
      },
    ],
    overallSummary:
      'Spatial and functional flow: name "windcatchers" -> top vents push breeze down -> "Meanwhile" warm air exits -> "also" underground water cooling -> 10-degree drop -> windless night backup -> modern adaptation.',
  },
  {
    id: 35,
    title: 'Baking sourdough bread from starter',
    genre: 'Process',
    difficulty: 'Intermediate',
    promptInstruction:
      'The sentences below explain how a baker prepares a sourdough loaf. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Unlike quick supermarket loaves, traditional sourdough gets its rise from a wild yeast starter rather than packaged yeast.',
    sentences: [
      {
        id: 'p35-s1',
        text: 'Begin the evening before baking by feeding a spoonful of starter with fresh flour and warm water.',
        clueType: 'Sequence / Time',
        rationale:
          '"Begin the evening before" sets the very first step in the multi-hour baking schedule.',
      },
      {
        id: 'p35-s2',
        text: 'By morning, that bubbly mixture will have doubled in height inside its glass jar.',
        clueType: 'Sequence / Time',
        rationale:
          '"By morning" advances chronologically from the evening feed.',
      },
      {
        id: 'p35-s3',
        text: 'Stir the active starter into flour, water, and salt until a shaggy dough comes together.',
        clueType: 'Opening Link',
        rationale:
          'Uses the doubled "active starter" to mix the main loaf dough.',
      },
      {
        id: 'p35-s4',
        text: 'Over the next three hours, stretch and fold the dough gently every thirty minutes to build strength.',
        clueType: 'Sequence / Time',
        rationale:
          '"Over the next three hours" develops gluten in the shaggy dough before shaping.',
      },
      {
        id: 'p35-s5',
        text: 'Then shape it into a tight round ball and rest it overnight inside a cold refrigerator basket.',
        clueType: 'Sequence / Time',
        rationale:
          '"Then shape it" marks the cold proofing stage after the three-hour bulk rise.',
      },
      {
        id: 'p35-s6',
        text: 'The following day, slash the chilled top with a razor blade and slide it into a blazing Dutch oven.',
        clueType: 'Sequence / Time',
        rationale:
          '"The following day" picks up the chilled dough directly out of the refrigerator.',
      },
      {
        id: 'p35-s7',
        text: 'Trapped steam inside the heavy pot creates a crisp, blistered crust as the loaf bakes.',
        clueType: 'Cause & Effect',
        rationale:
          'Explains why baking inside "the heavy pot" (Dutch oven) produces the classic crust.',
      },
      {
        id: 'p35-s8',
        text: 'Allow the finished bread at least one hour to cool on a wire rack before slicing into it.',
        clueType: 'Conclusion',
        rationale:
          '"Allow the finished bread" is clearly the final post-bake step before eating.',
      },
    ],
    overallSummary:
      'Eight-step culinary timeline: evening feed -> "By morning" bubbly starter -> mix shaggy dough -> 3-hour folds -> shape & overnight fridge -> "The following day" slash & Dutch oven -> steam crust -> cool on rack.',
  },
  {
    id: 36,
    title: 'Hospital clinic check-in upgrade report',
    genre: 'Report',
    difficulty: 'Standard',
    promptInstruction:
      'The sentences below are from a clinic operations report. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Six months ago, St. Jude Outpatient Clinic installed touch-screen kiosks to speed up morning patient arrivals.',
    sentences: [
      {
        id: 'p36-s1',
        text: 'Previously, every visitor waited in a single long line to speak with two front-desk clerks.',
        clueType: 'Sequence / Time',
        rationale:
          '"Previously" describes the old bottleneck before the kiosks were installed six months ago.',
      },
      {
        id: 'p36-s2',
        text: 'With the new screens, returning patients simply scan their appointment barcode and verify their address.',
        clueType: 'Contrast / Shift',
        rationale:
          'Contrasts the old wait line ("With the new screens") with fast self-check-in.',
      },
      {
        id: 'p36-s3',
        text: 'Average waiting time at reception dropped from fourteen minutes down to under three minutes.',
        clueType: 'Example / Detail',
        rationale:
          'Provides the measurable result of the kiosk scan process.',
      },
      {
        id: 'p36-s4',
        text: 'Meanwhile, the two desk clerks now focus on helping elderly patients or handling complex insurance forms.',
        clueType: 'Example / Detail',
        rationale:
          '"Meanwhile, the two desk clerks" refers back to the two clerks from sentence 1, showing how their role improved.',
      },
      {
        id: 'p36-s5',
        text: 'However, staff noticed that small text on the screens frustrated visitors with mild vision loss.',
        clueType: 'Contrast / Shift',
        rationale:
          '"However" introduces one usability flaw observed during the six-month trial.',
      },
      {
        id: 'p36-s6',
        text: 'A software update next month will add a prominent high-contrast button to enlarge every prompt.',
        clueType: 'Conclusion',
        rationale:
          'Closes the report with the direct fix for the small-text vision issue.',
      },
    ],
    overallSummary:
      'Before-and-after report: "Previously" one line with 2 clerks -> "With the new screens" fast scan -> wait time drops -> "Meanwhile, the two desk clerks" help complex cases -> "However" small text -> software fix.',
  },
  {
    id: 37,
    title: 'How a lighthouse Fresnel lens works',
    genre: 'Article',
    difficulty: 'Advanced',
    promptInstruction:
      'The sentences below are from a maritime museum exhibit. Put the sentences in the right order. The first sentence is done for you.',
    anchorSentence:
      'Early lighthouses burned wood or candles behind flat glass, yet sailors could barely spot their dim glow miles offshore.',
    sentences: [
      {
        id: 'p37-s1',
        text: 'Making a single solid glass magnifying lens huge enough to project light twenty miles was impractical.',
        clueType: 'Opening Link',
        rationale:
          'Explains why standard thick glass lenses could not solve the dim-light problem.',
      },
      {
        id: 'p37-s2',
        text: 'Such a massive curved block would weigh several tons and absorb half the lamp’s brightness.',
        clueType: 'Pronoun Reference',
        rationale:
          '"Such a massive curved block" refers directly to the oversized solid magnifying lens in sentence 1.',
      },
      {
        id: 'p37-s3',
        text: 'In 1822, French physicist Augustin-Jean Fresnel solved this dilemma with a brilliant stepped design.',
        clueType: 'Sequence / Time',
        rationale:
          '"solved this dilemma" addresses the weight and brightness problems just explained.',
      },
      {
        id: 'p37-s4',
        text: 'He carved away the heavy unnecessary middle glass, leaving concentric rings of thin angled prisms.',
        clueType: 'Pronoun Reference',
        rationale:
          '"He" refers to Fresnel and explains how his "stepped design" actually looked.',
      },
      {
        id: 'p37-s5',
        text: 'When a central oil lamp lit up, those stepped prisms bent stray upward and downward rays into one beam.',
        clueType: 'Pronoun Reference',
        rationale:
          '"those stepped prisms" picks up "concentric rings of thin angled prisms" and shows how they focus light.',
      },
      {
        id: 'p37-s6',
        text: 'By turning that concentrated beam slowly on clockwork gears, each lighthouse produced a unique flash pattern.',
        clueType: 'Pronoun Reference',
        rationale:
          '"that concentrated beam" links straight back to "one beam" in the previous sentence.',
      },
      {
        id: 'p37-s7',
        text: 'Ship captains could immediately recognize dangerous reefs from over thirty kilometers away in heavy fog.',
        clueType: 'Conclusion',
        rationale:
          'Concludes with the life-saving impact for sailors ("each lighthouse produced a unique flash").',
      },
    ],
    overallSummary:
      'Problem-invention chain: oversized lens impractical -> "Such a massive curved block" too heavy -> Fresnel solves "this dilemma" -> "He" uses stepped prisms -> "those stepped prisms" make one beam -> rotating "that beam" -> captains spot reefs.',
  },
];
