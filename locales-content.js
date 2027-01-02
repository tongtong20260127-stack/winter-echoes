/* Complete localized story and learning content. Names in non-Chinese locales use romanization. */
window.WE_CONTENT = {
  en: {
    names:{ narrator:'Narrator', you:'You', jiacan:'Xiaocan', dongming:'Xiniao', hanbai:'Xiaobai', jiaqi:'Xiaoqi', hanyu:'Hanyu', tongtong:'Tongtong' },
    characters:{
      jiacan:{role:'MATHEMATICS · ARCHIVE',subject:'Mathematics',short:'Quiet and meticulous; she finds structure in clues that seem unrelated.',quote:'Write down the conditions first. The answer will gradually take shape.',stat:'Structural reasoning'},
      dongming:{role:'CHEMISTRY · COORDINATION',subject:'Chemistry',short:'Action-oriented and practical; he breaks complex tasks into clear steps.',quote:'Let us not rush to a conclusion. First, see what changed when the variables changed.',stat:'Coordination'},
      hanbai:{role:'BIOLOGY · OBSERVATION',subject:'Biology',short:'Perceptive and rigorous; she notices details that others may overlook.',quote:'Understand the system before judging the role of one part.',stat:'Systems observation'},
      jiaqi:{role:'PHYSICS · EXPERIMENT',subject:'Physics',short:'Curious and hands-on; she likes to test every hypothesis herself.',quote:'A rule on paper should stand up to the test bench.',stat:'Experimental verification'},
      hanyu:{role:'ENGLISH · EDITORIAL',subject:'English',short:'Sensitive to language and expression; she makes complex ideas easier to understand.',quote:'Expressing an idea precisely is a skill in itself.',stat:'Communication'},
      tongtong:{role:'LEAD · ARCHIVE COORDINATOR',subject:'General studies',short:'The group’s temporary coordinator, good at listening, recording and connecting different clues.',quote:'Let us put everyone’s ideas together before deciding what to do next.',stat:'Overall coordination'}
    },
    scenes:[
      {title:'Before the Snow Falls',subtitle:'December 18 · Activity room in the old school building',location:'Old school building · Activity room',lines:[
        'The December wind moves between the teaching buildings. The interdisciplinary winter exhibition is only a week away, yet the old activity room is brighter than usual. Blank display boards, old documents and a program blurred by melting snow cover the table.',
        'The original plan was an exhibition about how knowledge connects. But the experiment records no longer match the presentation script, and the most important page of the display is missing. We need to rebuild the archive.',
        'I found some index cards in the old archive room. Clues from mathematics, physics, chemistry, biology and English seem to have been separated. If we put them back together logically, the missing part may reappear.',
        'I will number the sources and revision histories of every document, so we do not lose their context while reorganizing the clues.',
        'You—Tongtong—have joined the group as its temporary coordinator. Dusk settles outside as everyone rearranges the documents. Where should we begin?',
        'Let us not rush to fill in the blank. We should keep the source, reasoning and revision history of every clue. Only then can we understand how they fit together.',
        'I checked the equipment in the exhibition hall. The projector and experiment apparatus are fine. What is really missing is a master index that connects the records from every team.',
        'I also found five index cards in the document bag. Each has a different color, but all five bear the same snowflake mark, as if someone had deliberately stored them apart.',
        'There is an English sentence on the back: “A record is more than its result.” I think it reminds us not only to organize the results, but also not to lose the process.',
        'The five cards are placed in the center of the table. For the first time, a clear route appears on the blank board: find the clues first, then understand why they belong here.'
      ],choice:{title:'Where will you begin?',note:'There is no right or wrong answer here; this is a team assignment. Your choice affects team rapport.',options:['Organize the old archive with Xiaocan and build a clear index of clues.','Check the exhibition plan with Xiniao and identify the most urgent gaps.']}},
      {title:'The Ellipse and the Unfinished Map',subtitle:'December 19 · Old archive room',location:'Old school building · Archive room',lines:[
        'Look at this route sketch. It is not just a closed curve drawn at random: the sum of the distances from two fixed points to any point on the curve remains constant. That may be the definition of an ellipse.',
        'Xiaocan marks the two foci on the sketch and writes a, b and c beside them. The missing archive page asks us to find the foci using the lengths of the semi-major and semi-minor axes.',
        'Do not rush to substitute into a formula. First identify a and b, then derive c from the fundamental relationship. Others must be able to check the reasoning.',
        'I will organize the derivation into an index. Even if someone sees only the conclusion later, they will be able to verify every step.',
        'There is a faint pencil note at the edge of the sketch: “Do not mistake the focus for the destination.” It looks as if it was written years ago.',
        'I used to want the one final answer as quickly as possible. Later I realized that it matters just as much whether someone else can follow my steps and reach the same conclusion.',
        'We relabel the two foci, the major and minor axes, and their key relationships. The scattered lines finally become a map that can be checked.'
      ],choice:{title:'How should this mathematical clue be preserved?',note:'Choose the format that will make the team’s work easiest to verify.',options:['Write down the relationship among a, b and c, step by step.','Draw a structural diagram showing the foci, axes and vertices.']}},
      {title:'The Timing of a Reaction',subtitle:'December 20 · Chemistry laboratory',location:'Science building · Chemistry laboratory',lines:[
        'Found it! The second set of exhibition records tracks the same reaction under different conditions. Concentration, temperature, pressure and catalysts can all affect the reaction rate.',
        'But we cannot simply write, “It became faster after adding a catalyst.” We need to explain what the catalyst changes in the reaction pathway.',
        'The words “activation energy” remain on a folded experiment card. Xiniao slides the record sheet toward you.',
        'Two records seem to contradict each other: one says the reaction became much faster, while the other shows almost no change. We cannot choose only the data we like.',
        'Check whether the experimental conditions were consistent first. Any difference in temperature, concentration or catalyst amount could affect the comparison.',
        'I will list the conditions of all three records side by side. We must identify which variables are controlled before deciding whether the data really conflict.',
        'Exactly. State the controlled variables before drawing a conclusion. Reliable teamwork does not hide a teammate’s mistakes; it works together to find where they began.'
      ],choice:{title:'How will you make the experimental conclusion more reliable?',note:'Turn an observation into evidence that can be checked.',options:['Recheck the data and controlled variables before and after adding the catalyst.','Design a control experiment and record each condition and observation.']}},
      {title:'Patterns We Can See',subtitle:'December 21 · Physics laboratory',location:'Science building · Physics laboratory',lines:[
        'The track apparatus is working again, but the explanation of the v–t graph is missing from the display. People often confuse the meanings of its slope and area.',
        'Let us measure the cart’s motion again. A graph is not decoration: it compresses information about motion into patterns we can read.',
        'Xiaoqi projects the measurements onto the screen. The cart accelerates uniformly, and its speed increases over time. Help her identify what the graph tells us.',
        'The starting point of the first measurement was slightly off. I almost deleted that set of data, but then realized the outlier might remind us to inspect the apparatus.',
        'Mark every measurement on the graph and we can see whether the deviations occur randomly. A graph shows not only the result but also problems with the method.',
        'I will save the raw data separately from the processed graph. The display can show the pattern while preserving the evidence behind the measurement.',
        'Then let us include the procedure, data and sources of error on the display. We do not need to pretend that every experiment is perfect.'
      ],choice:{title:'How will you finish this display?',note:'Practice and reasoning can work together; the key is to make the conclusion verifiable.',options:['Return to the apparatus and inspect the data collection and measurement steps.','Draw the graph first, then label the physical meaning of its slope and area.']}},
      {title:'Inside the Cell',subtitle:'December 22 · Campus greenhouse',location:'Campus · Winter greenhouse',lines:[
        'The biology team’s display has finally been found. It shows that a cell is not merely a collection of structures: each organelle has a relatively clear role.',
        'Ribosomes synthesize proteins, while the endoplasmic reticulum and Golgi apparatus help process and transport them. Matching structure to function is more useful than memorizing names in isolation.',
        'Xiaobai leaves a blank space beside the cell diagram. It needs the name of the organelle that directly carries out protein synthesis.',
        'Someone suggested making a separate card for each organelle. I think we can go one step further and draw the connections among them.',
        'Like a production line? From information to synthesis, then processing and transport? The audience would remember more than a set of isolated names.',
        'I will draw an overall map of the connections among these structures. That way, the audience sees a complete system, not just a list of names.',
        'Exactly. A system’s function often comes from the ordered cooperation of its parts, rather than one structure doing everything alone.'
      ],choice:{title:'How will you help Xiaobai improve the diagram?',note:'Turn isolated facts into a connected system.',options:['Redraw the diagram around “structure — function — relationships”.','Organize an organelle function chart first, then add examples for each item.']}},
      {title:'The Last Page of the Script',subtitle:'December 23 · Editorial room',location:'Teaching building · Editorial room',lines:[
        'The last document is a bilingual presentation script. The Chinese version is complete, but several tenses and voices are inconsistent in the English draft.',
        'The passive voice is not simply a matter of moving the subject. First identify the receiver of the action, then choose the tense of “be”, and finally add the past participle.',
        'Snow finally begins to fall outside. Hanyu hands you the last section of the script and waits for one final round of proofreading.',
        'I kept both the first draft and the revised version. The first was written quickly, but it was vague about who did the work. The revision is more accurate, though a little less warm.',
        'Then do not keep only the final version. Add the reasons for the revisions to the archive, so visitors can see how a sentence became more precise.',
        'I will place the first draft, revised draft and reasons for revision on the same page. Readers will be able to see how the expression became more accurate.',
        'Thank you. Language does not merely transmit information; it also determines whether others can truly understand what we have done.'
      ],choice:{title:'How will you complete the bilingual presentation?',note:'What matters now is bringing everyone’s work together.',options:['Let Hanyu edit the English narration, then have the whole group proofread it.','Have everyone write the English for their own chapter, then standardize the terminology.']}},
      {title:'The Other Side of the Draft',subtitle:'December 24 · Archive room',location:'Old school building · Archive room',lines:[
        'The exhibition materials seem complete, but after the five index cards are joined, one final page is still missing. A set of years and several archive codes appear on their backs.',
        'These codes are arranged by time, not by subject. It seems the previous archivist wanted us to reconstruct a piece of history before understanding why the display was separated.',
        'I found the timeline of China’s traditional selection systems: hereditary office, recommendation, the nine-rank system, and the imperial examination. If the order is wrong, every later explanation will be distorted.',
        'This is much like organizing experiment records. First establish when each document came from and what its context was; only then compare their contents.',
        'I will standardize the date, source and background of each historical document. Once the sequence is clear, we can explain how the systems relate to one another.',
        'A note is tucked inside the folder: “Do not keep only the final answer. Leave every revision here as well.”',
        'So the page was not lost. It was deliberately placed in another timeline. We must put the events in chronological order first.'
      ],choice:{title:'How will you preserve this historical clue?',note:'Historical sources need dates, context and provenance.',options:['Arrange the documents chronologically and mark the source of each one.','Write a concise narrative first, then attach the original documents.']}},
      {title:'A Glimmer in the Greenhouse',subtitle:'December 25 · Campus greenhouse',location:'Campus · Winter greenhouse',lines:[
        'Following the old map, the group reaches the campus greenhouse. It marks the direction of sunlight, ventilation openings and the water cycle; “local solar time” is circled beside them.',
        'These records span several months. Changes in a plant’s condition cannot be explained by the temperature on one day alone; light, water supply and environmental conditions matter too.',
        'The map also shows different daylight durations. Earth’s rotation causes day and night and differences in local time, while its revolution is related to seasonal changes in day length.',
        'So the display cannot simply say, “There is less sunlight in winter.” We need to state where and when the observations were made.',
        'Mist gathers on the greenhouse glass. Several plant observation sheets are clipped by the window, and Xiaobai reorganizes them by date and area.',
        'When we see the environment as an interconnected system, we are less likely to mistake one factor for the whole explanation.',
        'I will put the records of sunlight, temperature and watering from different dates on one timeline, so we can compare how they relate.'
      ],choice:{title:'How should the greenhouse records be presented?',note:'Choose a format that makes the observation process clearer.',options:['Draw an area map showing sunlight, ventilation and observation points.','Create a dated observation log that highlights changes over time.']}},
      {title:'A Disagreement in the Radio Room',subtitle:'December 25 · Campus radio room',location:'Main building · Campus radio room',lines:[
        'Only one day remains before the exhibition, yet a new disagreement has emerged in the radio room. Some want to compress everything into a slogan; others insist on preserving the process and different viewpoints.',
        'I want the introduction to have impact, but we cannot omit conditions just to make it sound good. Concepts must be accurate, especially when discussing economic and social issues.',
        'We can be concise without changing the meaning. Explain the key concepts clearly, then use examples to help the audience understand; that may be more persuasive.',
        'I suggest matching every keyword with a concrete action and evidence. During the rehearsal, everyone should check whether any conditions have been omitted.',
        'The five key ideas of the new development philosophy form a structure: innovation, coordination, green development, openness and shared benefits. Remove any one and the whole structure changes.',
        'We can turn the slogan into five observable actions instead of leaving it as words on a wall.',
        'The red light on the control panel turns on. The rehearsal is about to begin. Help the group check whether an unrelated concept has slipped into the list.'
      ],choice:{title:'How will you handle this disagreement?',note:'Different opinions can be the starting point for a better plan.',options:['Keep the different versions, compare their evidence one by one, then reach a consensus.','Agree on a shared goal first, then let each person add their part.']}},
      {title:'Footnotes Written in Snow',subtitle:'December 26 · Corridor of the old school building',location:'Old school building · Corridor',lines:[
        'After the rehearsal, everyone notices an old display board in the corridor. Several sentences have been rewritten again and again, with the words “context”, “meaning” and “evidence” written densely beside them.',
        'These look like annotations for a classical Chinese reading. A word can mean different things in different sentences; we cannot simply memorize the most familiar definition.',
        'It is like a symbol in mathematics: without its conditions, it can be misused. We must first see the relationship in which it appears.',
        'So the archive has been reminding us of the same thing all along: an answer cannot be separated from the conditions that make it valid.',
        'I will file the original text, annotations and final explanation side by side. Later readers will be able to see how the conclusion was formed step by step.',
        'On the back of the display board, you find that the missing final page is actually a letter to future readers. It begins with one sentence: “Do not be afraid to leave traces of revision.”',
        'Then let us display the first draft, annotations and final version together. How an idea is understood, questioned and revised is itself worth sharing.'
      ],choice:{title:'How should this letter be included in the exhibition?',note:'Reading needs context, and an archive needs to preserve its own history.',options:['Display the original text, annotations and final explanation side by side.','Create a reading-method card and attach the complete original text.']}},
      {title:'The Snow Curtain Rises',subtitle:'December 27 · Winter exhibition hall',location:'Main building · Winter exhibition hall',lines:[
        'On exhibition day, snow rests on the steps outside the hall. The five index cards have become a complete timeline, and every blank display board is now filled. Tongtong stands beside the group for one last check of the index.',
        'The apparatus is working, and the measurements and uncertainty notes are all here. I am no longer afraid that someone will ask about that failed experiment — it is part of the display too.',
        'Beside the organelle diagram, we have also placed a systems map. Visitors can see how one part works with the others to complete a task.',
        'The experiment records, timeline and planning discussions are all here. We did not erase the disagreements; we put the evidence and revisions on display.',
        'The five index cards have not produced one standard answer. They have formed a path that can keep extending.',
        'I changed the English title to “Keep the Questions Alive”. I hope visitors remember not only the conclusions, but also keep asking questions.',
        'The index is checked. None of the five cards stands alone. Just like our ideas, their full path becomes visible only when they are put together.',
        'The lights come on, and the first visitor enters the hall. The six of you stand on both sides of the display, with no one at the front. You finally understand that this archive records much more than one team’s achievement.'
      ],choice:{title:'What sentence would you leave on the final page of the archive?',note:'The ending reflects your knowledge challenges, team rapport and completed side stories.',options:['“Answers may change, but the method of verification is worth keeping.”','“What matters is not doing it alone, but making room for everyone to take part.”','“Record mistakes and revisions too, so the next reader can go further.”']}}
    ],
    sideStories:[
      {title:'Coordinates on the Back of the Drawing',subtitle:'Xiaocan · Mathematics route',summary:'An old map with incorrectly placed foci reminds Xiaocan why she first fell in love with mathematics.',knowledge:'For an ellipse: c² = a² − b², and eccentricity e = c/a.',lines:[
        'While sorting drawings in the archive room, you find a route map that has been folded many times. Xiaocan’s name is written in the lower-right corner, but the two foci are marked in the wrong places.',
        'I drew this when I first started learning conic sections. I thought memorizing formulas was enough, and I did not want anyone to see it when I made a mistake.',
        'But this drawing preserves the way you were thinking at the time. We can follow it and find where the mistake happened.',
        'a is the semi-major axis, b the semi-minor axis, and c the focal distance. From c² = a² − b² we can locate the foci. I had confused the meanings of b and c.',
        'She places the old drawing beside the new derivation and tears up neither one.',
        'I want to put this drawing in the side-story display case too. Not to show off a mistake, but to remind myself that reasoning can be checked and revised.'
      ],choice:{title:'How would you preserve this old drawing?',options:['Keep the original and annotate the mistake and correction step by step.','Redraw a standard diagram and attach the derivation.']}},
      {title:'The Failure Missing from the Report',subtitle:'Xiniao · Chemistry route',summary:'Faced with inconsistent experiment records, Xiniao decides for the first time not to carry every responsibility alone.',knowledge:'A catalyst can provide an alternative pathway and lower activation energy; it does not change reaction enthalpy.',lines:[
        'Only Xiniao remains in the experiment preparation room. Three record sheets with different results lie in front of him; the top one has been crossed out repeatedly.',
        'I wanted to exclude the inconsistent data. The exhibition deadline is close, and I did not want everyone to repeat the work.',
        'If the data do not agree, perhaps it means we have not yet found the conditions affecting the result.',
        'The first trial was two degrees warmer, and the second used a different amount of catalyst. Only the third met the requirements for controlled variables. The problem was not that the experiment failed, but that I did not state the conditions clearly.',
        'Let us check the apparatus and procedure together. As long as we can explain the differences, the records still have value.',
        'I used to take every task on myself because I thought it was faster. Now I want to share the process and let everyone check it together.'
      ],choice:{title:'What should Xiniao do with the experiment report?',options:['Keep all three results and clearly label the controlled variables and sources of deviation.','Run a new control experiment and include the earlier data as supplementary material.']}},
      {title:'A Small Leaf in the Greenhouse',subtitle:'Xiaobai · Biology route',summary:'A changing leaf leads Xiaobai to reconsider the relationship between a system and its individual parts.',knowledge:'Homeostasis means the internal environment remains relatively stable in composition and physical and chemical properties, not absolutely unchanged.',lines:[
        'In a corner of the greenhouse, a potted plant has yellowing leaves. Xiaobai has recorded light, watering and temperature, but has not yet reached a conclusion.',
        'If we look only at the leaf color, it is easy to blame a lack of water. But the records show that light and temperature also changed a few days ago.',
        'Mark when each condition changed first, then see whether they are connected.',
        'Exactly. A living system relies on multiple parts to maintain relative stability. Homeostasis does not mean every value stays fixed; it means relative stability is maintained through regulation.',
        'When we write it this way, the audience can understand why we did not draw a conclusion from a single leaf.',
        'I want to put “what we observed” and “what we inferred” in separate columns. There should be a clear boundary between evidence and explanation.'
      ],choice:{title:'What structure should this observation record use?',options:['Divide it into four columns: observation, variables, inference and questions to verify.','Draw a systems diagram first, then attach a continuous observation log.']}},
      {title:'One Last Timing',subtitle:'Xiaoqi · Physics route',summary:'To obtain a more reliable experimental result, Xiaoqi decides to check every measurement again.',knowledge:'The slope of a v–t graph represents acceleration; its signed area represents displacement.',lines:[
        'The exhibition hall is empty. Xiaoqi puts the cart back on the track, ready to take another measurement.',
        'I have repeated the experiment many times, but each timing is slightly different. I am worried the final curve will not look neat enough.',
        'Real measurements do not always produce perfectly overlapping curves. What matters is explaining the method and the uncertainty clearly.',
        'The slope of a v–t graph represents acceleration, and the signed area between the graph and the time axis represents displacement. Chasing a smooth curve can hide real information.',
        'We can put several measurements on the same graph and explain how the data were processed.',
        'All right. I want to do the final timing together with everyone.'
      ],choice:{title:'How would you present repeated measurements?',options:['Overlay the repeated data and explain uncertainty and the average trend.','Show one representative data set and attach the complete raw records.']}},
      {title:'Between Two Languages',subtitle:'Hanyu · English route',summary:'Hanyu searches for a balance between accuracy and natural expression, and rediscovers what communication means.',knowledge:'The basic passive-voice structure is be + past participle; tense is shown by the form of “be”.',lines:[
        'The desk lamp is still on in the editorial room. Hanyu places the Chinese and English scripts side by side; several sentences are circled in different colors.',
        'The Chinese draft says, “We completed this experiment”, while the English first draft uses the passive voice. Some people think they do not match, but I think each expression has its own focus.',
        'The active voice highlights the doer. The passive voice can highlight the receiver of the action or the result. The key is whether the context calls for one emphasis or the other.',
        'Exactly. In the passive voice, pay attention to the tense of “be” and the past participle. Grammar is a tool, not a way to make a sentence look complicated.',
        'Then keep both expressions and explain why one was chosen.',
        'Thank you. I used to want every sentence to be perfect on the first try. Now I would rather let others see the revision process too.'
      ],choice:{title:'How should the two versions of the script be presented?',options:['Show both voices side by side and explain the information each emphasizes.','Choose the version that best fits the context and attach the reason for the revision.']}},
      {title:'A Star Map on the Rooftop After Snow',subtitle:'Full cast · Special episode',summary:'After all five character routes are complete, Tongtong and the others assemble a new star map on the rooftop.',knowledge:'Interdisciplinary thinking connects evidence, models, experiments, observations and communication.',lines:[
        'The day after the exhibition, Tongtong and the five companions bring their route records to the rooftop. City lights fall on the thin snow, and the sky is clearer than they expected.',
        'I rearranged every record according to its logical relationships. I used to search for a single route, but now I see that different paths can lead to the same question.',
        'I kept the inconsistent results from the experiment. They remind us that conclusions must withstand repeated checks.',
        'I placed local observations into the systems diagram. Only by seeing the connections can we understand why one change affects another part.',
        'I put all the repeated measurements on the graph. Data do not need to pretend to be perfect; they need to be interpreted correctly.',
        'I organized everyone’s revisions into bilingual notes. Communication is not speaking on behalf of others; it is making sure everyone’s thinking can be heard.',
        'I placed the final index in the archive folder. The five cards preserve clues from different fields, and you gave them a reason to connect.',
        'They join the five cards into a star map. None sits at the center, yet the pattern would be incomplete without any one of them.',
        'Will we run into new questions next time?',
        'Then we will keep recording and keep testing.',
        'Leave the questions for the future, and preserve the work we completed together.'
      ],choice:{title:'What would you name this star map?',options:['“An Unfinished Map” — knowledge can always extend further.','“Shared Coordinates” — everyone is part of the whole.','“Starlight of Revision” — every correction makes it clearer.']}}
    ],
    questions:{
      'math-ellipse-c':{title:'An ellipse has its foci on the x-axis, with a = 5 and b = 3. What is the focal distance c?',context:'Start with the fundamental relationship among a, b and c.',options:['4','8','√34','2'],explanation:'c² = a² − b² = 25 − 9 = 16. Since c > 0, c = 4. This is the basic relationship for an ellipse with foci on the x-axis.'},
      'math-ellipse-e':{title:'Which relationship connects an ellipse’s eccentricity e with a and c?',context:'Remember that a is the semi-major axis, c is the focal distance, and 0 < e < 1.',options:['e = a / c','e = c / a','e = b / a','e = c / b'],explanation:'The eccentricity of an ellipse is e = c/a. Since 0 < c < a, its eccentricity lies between 0 and 1.'},
      'math-ellipse-standard':{title:'What feature should the standard equation have for an ellipse centered at the origin with foci on the x-axis?',context:'The major axis lies along the x-axis, so the denominator under x² is the larger a².',options:['x²/a² + y²/b² = 1, a > b > 0','x²/b² + y²/a² = 1, a > b > 0','x²/a² − y²/b² = 1','x² + y² = a²'],explanation:'With foci on the x-axis, the standard equation is x²/a² + y²/b² = 1 (a > b > 0), and the foci are (±c, 0).'},
      'physics-vt':{title:'In a v–t graph, what do the slope and the signed area between the graph and the time axis represent?',context:'Recall the meaning of a derivative and the accumulation of velocity over time.',options:['Displacement, acceleration','Acceleration, displacement','Velocity, distance','Acceleration, velocity'],explanation:'The slope of a v–t graph represents acceleration. The signed area between the graph and the time axis represents displacement.'},
      'physics-newton':{title:'If the mass stays constant and the net force doubles, how does the acceleration change?',context:'Use the vector relationship in Newton’s second law.',options:['It becomes half as large','It stays the same','It doubles','It becomes four times as large'],explanation:'From F_net = ma, acceleration is directly proportional to net force when mass is constant. If the net force doubles, acceleration doubles too.'},
      'physics-third':{title:'What is a shared feature of an action–reaction pair?',context:'Pay attention to how many objects the two forces act on.',options:['Equal magnitude, opposite directions, acting on the same object','Equal magnitude, opposite directions, acting on different objects','Unequal magnitude, opposite directions, acting on different objects','Same direction, acting on different objects'],explanation:'Action and reaction forces have equal magnitudes and opposite directions, and act on two different objects. They therefore cannot cancel as the net force on one object.'},
      'chem-catalyst':{title:'How does a catalyst usually increase the rate of a chemical reaction?',context:'Think about the reaction pathway and activation energy.',options:['By raising the initial concentration of reactants','By lowering the activation energy','By changing the reaction enthalpy','By increasing the mass of products'],explanation:'A catalyst provides an alternative reaction pathway with lower activation energy, allowing a larger fraction of molecules to overcome the energy barrier. It does not change the reaction enthalpy.'},
      'chem-temp':{title:'Why does raising the temperature usually increase the reaction rate?',context:'The key is not simply that particles move faster; consider activated molecules.',options:['The fraction of activated molecules increases','The mass of reactants increases','The equilibrium constant always increases','A catalyst is generated automatically'],explanation:'Higher temperature increases the fraction of molecules with enough energy to undergo effective collisions, so the reaction rate usually increases.'},
      'chem-stoich':{title:'In one reaction, how are reaction rates expressed using different reactants related?',context:'Focus on the stoichiometric coefficients in the chemical equation.',options:['They are always equal','Their ratio equals the ratio of the corresponding stoichiometric coefficients','They are unrelated to stoichiometric coefficients','They are always reciprocals'],explanation:'For one reaction, the rates expressed for different substances are proportional to their corresponding stoichiometric coefficients. Divide each rate by its coefficient to compare the overall progress of the reaction.'},
      'bio-ribosome':{title:'Which organelle directly carries out protein synthesis in a cell?',context:'Recall the division of labor among organelles.',options:['Golgi apparatus','Ribosome','Lysosome','Vacuole'],explanation:'Ribosomes are the sites of protein synthesis. The endoplasmic reticulum and Golgi apparatus help process, transport and sort proteins.'},
      'bio-mito':{title:'What is the main site of aerobic respiration in eukaryotic cells?',context:'Match each organelle structure with its function.',options:['Chloroplast','Ribosome','Mitochondrion','Centrosome'],explanation:'Mitochondria are the main site of aerobic respiration, while chloroplasts are the site of photosynthesis.'},
      'bio-homeostasis':{title:'What does homeostasis of the internal environment mean?',context:'The key phrase is “relatively stable”, not absolutely unchanged.',options:['The composition and physicochemical properties of extracellular fluid remain relatively stable','The amount of every substance in the body never changes','Cells stop exchanging substances with the outside','Body temperature stays at one absolute value'],explanation:'Homeostasis means that the chemical composition and physicochemical properties of the internal environment remain relatively stable. It is necessary for normal life activities.'},
      'english-passive':{title:'What is the basic structure of the English passive voice?',context:'Where are tense changes mainly reflected in the passive voice?',options:['have/has + past participle','be + past participle','do/does + -ing form','will + be + -ing form'],explanation:'The basic passive structure is be + past participle. Tense is shown by the form of “be”; for example, the past simple passive uses was/were + past participle.'},
      'english-perfect':{title:'Which tense usually describes something that happened in the past and has an effect on the present?',context:'This is one of the central meanings of the present perfect.',options:['Simple past','Present continuous','Present perfect','Past perfect'],explanation:'The present perfect uses have/has + past participle. It often describes a past action with a present result, or a situation continuing from the past to the present.'},
      'chinese-context':{title:'A classical Chinese word may have several meanings in different contexts. What is the safest way to determine its meaning?',context:'Do not mechanically apply the most common meaning to every sentence.',options:['Memorize only the first common meaning','Use context and test the meaning by substituting it into the sentence','Translate it entirely according to modern Chinese','Ignore the context and look only at the character'],explanation:'Use context to identify the meaning, then test it by substituting it into the sentence. Also watch for changes in meaning between classical and modern Chinese.'},
      'history-selection':{title:'In the evolution of traditional Chinese official-selection systems, which system followed the nine-rank system?',context:'Recall the sequence: hereditary office → recommendation → nine-rank system → …',options:['Imperial examination','Hereditary office','Recommendation','Enfeoffment'],explanation:'The sequence in the knowledge archive is hereditary office → recommendation → nine-rank system → imperial examination. This is distinct from the timeline of political institutions.'},
      'geography-rotation':{title:'Which major geographical phenomenon is caused by Earth’s rotation?',context:'Distinguish the geographical effects of rotation from those of revolution.',options:['The alternation of day and night and differences in local time','Seasonal changes in day length','The change of seasons','The movement of the direct rays of the Sun between the tropics'],explanation:'Earth’s rotation causes day and night, differences in local time and the Coriolis effect. Seasonal day-length changes, changes in solar altitude at noon, and the seasons are mainly related to Earth’s revolution.'},
      'politics-development':{title:'Which of the following is NOT one of the five key ideas in the new development philosophy?',context:'Recall the five ideas: innovation, coordination, green development, openness and shared benefits.',options:['Innovation','Coordination','Competition','Green development'],explanation:'The five ideas are innovation, coordination, green development, openness and shared benefits. “Competition” is not one of them.'}
    },
        atlas:{
      'ellipse-a':{name:'Ellipse: definition and standard equation',desc:'Define an ellipse as the locus whose distances to two fixed points have a constant sum, and learn its standard equations for different focal axes.'},
      'ellipse-e':{name:'Ellipse: parameters and eccentricity',desc:'Understand the geometric meanings of a, b and c, and use c² = a² − b² and e = c/a.'},
      'ellipse-property':{name:'Ellipse: geometric properties',desc:'Review the domain, symmetry, vertices, directrices, parametric equations and focal radii.'},
      kinematics:{name:'Kinematics graphs',desc:'Read slopes and areas from x–t and v–t graphs and understand the relationships among velocity, acceleration and displacement.'},
      newton:{name:'Newton’s laws of motion',desc:'Learn the law of inertia, F_net = ma, and the different objects on which action and reaction act.'},
      rate:{name:'Chemical reaction rates',desc:'Understand v = Δc/Δt, stoichiometric relationships, and the effects of concentration, temperature, pressure and catalysts.'},
      catalyst:{name:'Catalysts and activation energy',desc:'Understand catalysts through reaction pathways and activation energy; distinguish rate changes from reaction enthalpy.'},
      organelles:{name:'Functions of organelles',desc:'Connect the structures and functions of mitochondria, chloroplasts, ribosomes, the endoplasmic reticulum, Golgi apparatus and lysosomes.'},
      membrane:{name:'Cell membrane and cell structure',desc:'The fluid-mosaic model uses a phospholipid bilayer as its basic framework. Cell membranes support separation, exchange and communication.'},
      homeostasis:{name:'Internal environment and homeostasis',desc:'Extracellular fluid forms the internal environment. Its relatively stable composition and physicochemical properties support normal life activities.'},
      tenses:{name:'Major English tenses',desc:'Distinguish the simple present, simple past, simple future, present continuous, present perfect and past perfect.'},
      passive:{name:'Passive voice',desc:'Learn the basic be + past participle structure; tense changes are mainly shown by the form of “be”.'},
      chinese:{name:'Classical Chinese, reading and writing',desc:'Review common classical words, sentence translation, modern-text reading, argumentative structure and selected quotations.'},
      history:{name:'Chinese and world history',desc:'Build chronological and spatial connections across ancient and modern Chinese history and world history, focusing on institutions, economics and ideas.'},
      geography:{name:'Physical, human and regional geography',desc:'Connect Earth’s movements, atmosphere, water and landforms with population, cities, industries and regional development.'},
      politics:{name:'Economics, politics and philosophy',desc:'Includes market economics, people’s participation in governance, cultural confidence, materialism and dialectics.'}
    }
  },
    ja: {
    names:{ narrator:'ナレーター', you:'あなた', jiacan:'Xiaocan', dongming:'Xiniao', hanbai:'Xiaobai', jiaqi:'Xiaoqi', hanyu:'Hanyu', tongtong:'Tongtong' },
    characters:{
      jiacan:{role:'数学 · アーカイブ',subject:'数学',short:'物静かで几帳面。一見無関係な手がかりから構造を見つけ出す。',quote:'まず条件を書き出そう。答えは少しずつ見えてくる。',stat:'構造的な推論'},
      dongming:{role:'化学 · コーディネート',subject:'化学',short:'行動力があり、複雑な課題を明確な手順に分解するのが得意。',quote:'結論を急がず、変数を変えると何が変わるか確かめよう。',stat:'調整と実行'},
      hanbai:{role:'生物 · 観察',subject:'生物',short:'観察力と論理性に優れ、見落とされがちな細部にも気づく。',quote:'一部分の役割を判断する前に、まずシステム全体を理解しよう。',stat:'システム観察'},
      jiaqi:{role:'物理 · 実験',subject:'物理',short:'好奇心旺盛で、仮説を自分の手で確かめることを好む。',quote:'紙の上の法則も、実験台で確かめる必要がある。',stat:'実験による検証'},
      hanyu:{role:'英語 · 編集',subject:'英語',short:'言葉と表現に敏感で、複雑な内容を分かりやすく伝える。',quote:'意味を正確に伝えること自体が、一つの力だ。',stat:'言語表現'},
      tongtong:{role:'主人公 · アーカイブ担当',subject:'総合',short:'グループの臨時コーディネーター。話を聞き、記録し、異なる手がかりをつなぐ。',quote:'みんなの考えを並べてから、次の一歩を決めよう。',stat:'総合調整'}
    },
    scenes:[
      {title:'雪が降る前に',subtitle:'12月18日 · 旧校舎の活動室',location:'旧校舎 · 活動室',lines:[
        '12月の風が校舎の間を吹き抜ける。冬の学際展示会まであと一週間。旧校舎の活動室はいつもより明るい。机には白紙の展示パネル、古い資料、雪解け水でにじんだプログラムが広がっている。',
        '当初の計画は「知識がどうつながるか」をテーマにした展示だった。しかし実験記録と説明原稿が合わず、展示パネルの最も重要な一枚もなくなってしまった。資料を整理し直す必要がある。',
        '古い資料室で索引カードを見つけた。数学、物理、化学、生物、英語の手がかりが分けられているようだ。論理的につなぎ直せば、失われた部分が見つかるかもしれない。',
        '資料を整理するときに文脈を失わないよう、各資料の出典と修正履歴に番号を付けるよ。',
        'あなた――Tongtongは臨時コーディネーターとしてグループに加わった。外が暗くなり、みんなが机の資料を並べ直す。最初にどこから始めるべきだろう？',
        '空白を急いで埋める必要はない。手がかりの出典、推論、修正の過程を残そう。そうすれば、なぜ互いにつながるのか最後に分かるはずだ。',
        '展示ホールの設備を確認した。プロジェクターも実験装置も壊れていない。本当に足りないのは、各チームの記録をつなぐ総合目録だ。',
        '資料袋から色の違う索引カードも五枚見つけた。縁には同じ雪の結晶の印がある。誰かが意図的に別々に保管したようだ。',
        'カードの裏には英語で「A record is more than its result.」とある。結果を整理するだけでなく、過程を失わないようにという意味だと思う。',
        '五枚のカードを机の中央に並べる。白紙のパネルに初めて明確な道筋が現れた。まず手がかりを見つけ、なぜここにあるのかを理解しよう。'
      ],choice:{title:'どこから始める？',note:'正解・不正解の問題ではなく、チームの役割分担だ。選択は協力関係に影響する。',options:['Xiaocanと古い資料を整理し、手がかりの目録を作る。','Xiniaoと展示の流れを確認し、最も急ぐべき不足を探す。']}},
      {title:'楕円と未完成の地図',subtitle:'12月19日 · 旧資料室',location:'旧校舎 · 資料室',lines:[
        'この経路のスケッチを見て。適当に描かれた閉曲線ではない。二つの定点から曲線上の任意の点までの距離の和は一定だ。楕円の定義に当てはまるかもしれない。',
        'Xiaocanはスケッチに二つの焦点を記し、a、b、cを書き添える。失われた資料には、長半径と短半径から焦点の位置を求める課題がある。',
        '公式を急いで当てはめないで。まずaとbが何を表すか確認し、基本関係からcを導こう。推論を書き残せば、ほかの人も検証できる。',
        '導出の手順を索引にまとめておく。後から結論だけを見た人も、各段階を確かめられる。',
        'スケッチの端に薄い鉛筆書きがある。「焦点を目的地と取り違えないこと」。何年も前に書かれたようだ。',
        '以前は唯一の答えをできるだけ早く出そうとしていた。でも、ほかの人が手順をたどって同じ結論にたどり着けるかどうかも、同じくらい大切だと気づいた。',
        '二つの焦点、長軸と短軸、重要な関係を記し直す。ばらばらだった線が、検証できる地図になった。'
      ],choice:{title:'この数学の手がかりをどう保存する？',note:'チームが検証しやすいと思う整理方法を選ぼう。',options:['a、b、cの関係と導出過程を順番に書く。','焦点、長軸・短軸、頂点の構造図を描く。']}},
      {title:'反応の時間',subtitle:'12月20日 · 化学実験室',location:'理科棟 · 化学実験室',lines:[
        '見つけた！展示用の二番目の記録には、異なる条件で同じ反応を調べた結果がある。濃度、温度、圧力、触媒はどれも反応速度に影響する。',
        'でも「触媒を加えたら速くなった」と書くだけでは不十分だ。触媒は反応経路の何を変えるのか、説明しなければならない。',
        '折りたたまれた実験カードに「活性化エネルギー」と残っている。Xiniaoは記録用紙をあなたの前に滑らせた。',
        '二つの記録は矛盾しているように見える。一方は反応が大幅に速くなったとあり、もう一方はほとんど変化がない。都合のよいデータだけを選んではいけない。',
        'まず実験条件が一致していたか確認しよう。温度、濃度、触媒量のどれかが違えば、比較に影響する。',
        '三つの記録の条件を並べて整理するよ。どの変数が同じなのかを先に確かめてから、本当に矛盾しているか判断しよう。',
        'その通り。結論の前に制御変数を明記しよう。信頼できる協力とは、仲間の誤りを隠すことではなく、一緒に誤りの始まりを探すことだ。'
      ],choice:{title:'実験の結論をより信頼できるものにするには？',note:'観察を検証可能な証拠に変えよう。',options:['触媒を加える前後のデータと制御変数を再確認する。','対照実験を設計し、条件と現象を一つずつ記録する。']}},
      {title:'目に見える規則',subtitle:'12月21日 · 物理実験室',location:'理科棟 · 物理実験室',lines:[
        '滑走装置は正常に動くようになったが、展示パネルからv-tグラフの説明が抜けている。傾きと面積の意味を混同する人が多い。',
        '台車の運動をもう一度測定しよう。グラフは飾りではない。運動の情報を読み取れる規則にまとめてくれる。',
        'Xiaoqiが測定データをスクリーンに映す。台車は等加速度運動をし、速度は時間とともに増加する。グラフに何が隠れているか確認してほしい。',
        '最初の測定では開始位置に少しずれがあった。データを消そうかと思ったけれど、外れ値は装置を点検するきっかけになるかもしれない。',
        '各回の測定値をグラフに記せば、ずれがランダムに起きているか分かる。グラフは結果だけでなく、方法の問題も示してくれる。',
        '生データと処理後のグラフを分けて保存するよ。展示では規則を示しつつ、測定の根拠も残そう。',
        'それなら測定手順、データ、誤差の原因を一緒に展示しよう。すべての実験が完璧だったふりをする必要はない。'
      ],choice:{title:'この展示パネルをどう完成させる？',note:'実践と推論は両立する。結論を検証できるようにすることが大切だ。',options:['装置のところへ戻り、データ収集と測定手順を点検する。','先にグラフを描き、傾きと面積の物理的意味を記す。']}},
      {title:'細胞の内側',subtitle:'12月22日 · 学内温室',location:'学内 · 冬の温室',lines:[
        '生物チームの展示パネルが見つかった。細胞は単なる構造の集まりではなく、それぞれの細胞小器官に比較的明確な役割があることを示している。',
        '例えばリボソームはタンパク質を合成し、小胞体とゴルジ体は加工や輸送に関わる。名前だけを暗記するより、構造と機能を対応させるほうが役に立つ。',
        'Xiaobaiは細胞の図の横に空欄を残した。タンパク質合成を直接担う細胞小器官の名前を入れる必要がある。',
        'それぞれの細胞小器官を一枚ずつカードにする案が出た。でも、互いのつながりまで描けば、もう一歩進められると思う。',
        '生産ラインのようだね。情報から合成、そして加工と輸送へ。そうすれば観客は孤立した名前だけを覚えずに済む。',
        '構造どうしのつながりを一枚の図にまとめるよ。名前の一覧ではなく、完全なシステムを見てもらおう。',
        'その通り。システムの機能は、一つの構造がすべてを担うのではなく、各部分が順序よく協力することで生まれる。'
      ],choice:{title:'Xiaobaiの図解をどう改善する？',note:'ばらばらの知識をつながりのあるシステムにしよう。',options:['「構造・機能・相互関係」に沿って図を描き直す。','まず細胞小器官の役割の表を作り、それぞれに例を加える。']}},
      {title:'原稿の最後のページ',subtitle:'12月23日 · 編集室',location:'校舎 · 編集室',lines:[
        '最後の資料は二言語の説明原稿だ。中国語版は完成しているが、英語版では時制と態が統一されていない箇所がある。',
        '受動態は文の主語を入れ替えるだけではない。まず動作を受けるものを見つけ、次にbe動詞の時制を決め、最後に過去分詞を続ける。',
        '窓の外でようやく雪が降り始めた。Hanyuは原稿の最後の段落を渡し、最後の校正を待っている。',
        '初稿と修正版の両方を残した。初稿は早く書けたけれど、誰が作業したのか曖昧だった。修正版は正確になったけれど、少し温かみが減った。',
        '最終版だけを残すのはやめよう。修正理由もアーカイブに入れれば、文がどう正確になったか見てもらえる。',
        '初稿、修正版、修正理由を同じページに置くよ。読者は表現が正確になっていく過程を見ることができる。',
        'ありがとう。言語は情報を伝えるだけでなく、私たちがしたことを相手が本当に理解できるかどうかも左右する。'
      ],choice:{title:'二言語の説明をどう完成させる？',note:'今一番大切なのは、全員の仕事を一つにまとめること。',options:['Hanyuが英語ナレーションを整え、全員で校正する。','各自が担当章の英語表現を書き、最後に用語を統一する。']}},
      {title:'草稿の裏側',subtitle:'12月24日 · 資料室',location:'旧校舎 · 資料室',lines:[
        '展示資料はそろったように見えたが、五枚の索引カードを合わせても最後の一枚が足りない。カードの裏には年号と異なる資料番号が記されている。',
        '番号は学科順ではなく、時間順に並んでいる。前任の記録係は、展示が分けられた理由を理解する前に、歴史を復元してほしかったようだ。',
        '官吏登用制度の年表を見つけた。世襲、推薦、九品中正、科挙。この順序を間違えると、その後の説明もすべてずれてしまう。',
        '実験記録の整理とよく似ている。まず各資料がいつ、どんな背景で作られたかを確認し、その後で内容を比べよう。',
        '各史料の年代、出典、背景を統一して記録するよ。順序が分かれば、制度の変化の関係も説明できる。',
        'フォルダーに古いメモが挟まっている。「最後の答えだけを残さないで。修正のたびにここへ記録してほしい。」',
        'つまり、そのページは失われたのではなく、別の年表に意図的に入れられていた。まず時間の順序を整理しよう。'
      ],choice:{title:'歴史の手がかりをどう保存する？',note:'史料には年代、背景、出典が必要だ。',options:['年代順に資料を並べ、それぞれの出典を記す。','簡潔な説明文を先に書き、原資料を添付する。']}},
      {title:'温室の小さな光',subtitle:'12月25日 · 学内温室',location:'学内 · 冬の温室',lines:[
        '古い地図をたどって温室に着いた。地図には日光の方向、換気口、水循環が記され、横には「地方時」が丸で囲まれている。',
        '記録は数か月にわたっている。植物の変化を一日の気温だけで説明することはできない。光、水の供給、環境条件も考える必要がある。',
        '地図には日照時間の違いもある。地球の自転は昼夜の交替と地方時の差を生み、公転は昼夜の長さの季節変化に関係する。',
        'だから展示に「冬は日照が少ない」とだけ書くのは不十分だ。どこで、いつ観察したのかを説明しよう。',
        '温室のガラスに霧がつく。窓辺に植物の観察表が留められ、Xiaobaiは日付と区域ごとに並べ直した。',
        '環境を互いにつながるシステムとして見れば、一つの要因だけを全体の原因と誤解しにくくなる。',
        '異なる日の光、温度、水やりの記録を一本の時間軸にまとめて、関係を比べやすくするよ。'
      ],choice:{title:'温室の記録をどう見せる？',note:'観察の過程が分かりやすくなる方法を選ぼう。',options:['日照、換気、観察地点を記した区域図を描く。','日付順の観察日誌を作り、変化の過程を強調する。']}},
      {title:'放送室での意見の違い',subtitle:'12月25日 · 校内放送室',location:'本館 · 校内放送室',lines:[
        '展示会まであと一日なのに、放送室では新たな意見の対立が起きている。すべてを一つの標語にまとめたい人もいれば、過程や異なる意見を残したい人もいる。',
        '紹介を印象的にしたいけれど、聞こえをよくするために条件を省いてはいけない。経済や社会の話題では特に、概念を正確に伝える必要がある。',
        '簡潔に表現しても意味をすり替える必要はない。重要な概念を説明し、例で理解を助ければ、もっと説得力があるはずだ。',
        'それぞれのキーワードを具体的な行動と証拠に結びつけよう。リハーサルでも条件の抜けがないか確認してほしい。',
        '新発展理念の五つのキーワードは、革新、協調、グリーン、開放、共有だ。一つでも欠けると全体の形が変わる。',
        '標語を壁の文字のままにせず、観察できる五つの行動に分けられる。',
        '操作盤の赤いランプが点灯した。リハーサルが始まる。五つのキーワードに関係のない概念が混ざっていないか、一緒に確かめよう。'
      ],choice:{title:'この意見の対立をどう扱う？',note:'異なる意見は計画を改善する出発点になり得る。',options:['異なる案を残し、根拠を一つずつ比較してから合意する。','共通の目標を先に決め、それぞれが担当部分を補う。']}},
      {title:'雪に書かれた脚注',subtitle:'12月26日 · 旧校舎の廊下',location:'旧校舎 · 廊下',lines:[
        'リハーサルの後、廊下で古い展示パネルを見つけた。何度も書き直された文章の横には「文脈」「語義」「証拠」と細かく書き込まれている。',
        '古典中国語の読解注釈のようだ。一つの語でも文によって意味が変わる。最もよく知っている意味だけを覚えてはいけない。',
        '数学の記号と同じで、条件を離れると誤用することがある。どのような関係の中にあるかを先に見よう。',
        'このアーカイブはずっと同じことを伝えていた。答えは、それが成り立つ条件から切り離せない。',
        '原文、注釈、最終的な説明を並べて保存するよ。後の読者も結論がどのようにできたか分かる。',
        'パネルの裏を見ると、失われた最後のページは後世の読者に宛てた手紙だった。冒頭には「修正の跡を残すことを恐れないで」とある。',
        '初稿、注釈、最終版を一緒に展示しよう。考えが理解され、疑問を持たれ、修正される過程そのものに共有する価値がある。'
      ],choice:{title:'この手紙を展示にどう加える？',note:'読解には文脈が必要で、アーカイブには来歴を残す必要がある。',options:['原文、注釈、最終的な説明を並べて展示する。','読解方法カードにまとめ、完全な原文を添付する。']}},
      {title:'雪の幕が上がる',subtitle:'12月27日 · 冬の展示ホール',location:'本館 · 冬の展示ホール',lines:[
        '展示当日、ホールの外の階段に雪が積もる。五枚の索引カードは一本の年表になり、白紙だった展示パネルも埋まった。Tongtongは皆のそばで最後の目録確認をしている。',
        '装置は正常で、測定データと誤差の説明もそろった。あの失敗した実験について質問される心配はもうない。あれも展示の一部になった。',
        '細胞小器官の図の隣には、システムの関係図も置いた。一つの部分がほかと協力して役割を果たす様子を見てもらえる。',
        '実験記録、年表、計画の議論がここにある。意見の対立を消すのではなく、根拠と修正の過程を展示した。',
        '五枚の索引カードからできたのは、唯一の正解ではない。これからも伸びていく道筋だ。',
        '英語のタイトルを「Keep the Questions Alive」に直した。結論だけでなく、問い続ける気持ちも持ち帰ってほしい。',
        '目録の確認が終わった。五枚のカードはどれも孤立していない。私たちの考えと同じで、合わせて初めて道筋全体が見える。',
        '照明がつき、最初の観客がホールに入ってくる。六人は展示の両側に立ち、誰も先頭には立たない。このアーカイブが一つのグループの成果だけを記録しているのではないと、ようやく分かった。'
      ],choice:{title:'アーカイブの最後にどんな言葉を残す？',note:'結末は知識チャレンジ、チームの協力関係、完了した支線をもとに決まる。',options:['「答えは変わっても、確かめる方法は残す価値がある。」','「一人で完成させることより、みんなが参加できることが大切だ。」','「間違いと修正も記録すれば、次の読者はもっと遠くへ進める。」']}}
    ],
    sideStories:[
      {title:'図面の裏にある座標',subtitle:'Xiaocan · 数学ルート',summary:'焦点の位置を間違えた古い地図が、Xiaocanに数学を好きになった理由を思い出させる。',knowledge:'楕円の基本関係：c² = a² − b²、離心率 e = c/a。',lines:[
        '資料室で図面を整理していると、何度も折りたたまれた経路図が見つかった。右下にはXiaocanの名前があるが、二つの焦点の位置が間違っている。',
        '円錐曲線を学び始めたころに描いたものだよ。公式を覚えれば十分だと思っていて、間違えても人に見られたくなかった。',
        'でも、この図には当時の考え方が残っている。たどっていけば、どこで間違えたのか見つけられるよ。',
        'aは長半径、bは短半径、cは焦点距離。c²=a²−b²から焦点の位置が分かる。当時はbとcの意味を混同していたんだ。',
        '彼女は古い図面と新しい導出を並べ、どちらも捨てなかった。',
        'この図も支線の展示ケースに入れたい。間違いを見せるためではなく、推論は検証も修正もできると自分に思い出させるために。'
      ],choice:{title:'この古い図をどう保存する？',options:['原図を残し、間違いと修正を横に順番に記す。','標準的な図を描き直し、導出手順を添える。']}},
      {title:'報告書に書かれなかった失敗',subtitle:'Xiniao · 化学ルート',summary:'結果が一致しない実験記録を前に、Xiniaoは初めて責任を一人で抱え込まないと決める。',knowledge:'触媒は別の反応経路を与えて活性化エネルギーを下げるが、反応エンタルピーは変えない。',lines:[
        '実験準備室にはXiniaoだけが残っている。彼の前には結果の異なる記録用紙が三枚あり、一番上の紙には何度も線が引かれている。',
        '一致しないデータを除外しようと思っていた。展示まで時間がなく、みんなにやり直しをさせたくなかった。',
        'データが一致しないのは、結果に影響する条件をまだ見つけていないということかもしれない。',
        '一回目は温度が二度高く、二回目は触媒の量が違った。制御変数の条件を本当に満たしていたのは三回目だけだった。問題は実験の失敗ではなく、条件を書かなかったことだ。',
        '装置と手順を一緒に確認しよう。違いを説明できれば、記録にはまだ価値がある。',
        '以前は、早く進めるために仕事を全部引き受けていた。今は過程を共有し、みんなで確認することを学びたい。'
      ],choice:{title:'Xiniaoは実験報告をどう扱うべき？',options:['三つの結果を残し、制御変数とずれの原因を明記する。','対照実験をもう一度行い、古いデータは補足資料にする。']}},
      {title:'温室の小さな葉',subtitle:'Xiaobai · 生物ルート',summary:'一枚の葉の変化を通して、Xiaobaiはシステムと部分の関係を考え直す。',knowledge:'恒常性とは内部環境の成分と物理化学的性質が相対的に安定することであり、絶対に変化しないことではない。',lines:[
        '温室の隅に、葉が黄色くなった鉢植えがある。Xiaobaiは光、水やり、温度を記録したが、まだ結論を書いていない。',
        '葉の色だけを見れば、水不足が原因だと思いやすい。でも記録を調べると、数日前に光と温度も同時に変化していた。',
        'それぞれの条件が変化した時刻を先に記し、互いにつながりがあるか調べよう。',
        'そうだね。生命システムは複数の部分が協力して相対的な安定を保つ。恒常性はすべての値が固定されることではなく、調節によって相対的な安定を保つことだ。',
        'こう書けば、一枚の葉だけを見て結論を出さなかった理由が観客にも伝わる。',
        '「観察したこと」と「推測したこと」を別の欄にしたい。証拠と説明の間には明確な境界が必要だ。'
      ],choice:{title:'この観察記録はどんな構成にする？',options:['現象、変数、推論、検証すべき問いの四欄に分ける。','先にシステム図を描き、その後に連続した観察日誌を添える。']}},
      {title:'最後の計時',subtitle:'Xiaoqi · 物理ルート',summary:'より信頼できる実験結果を得るため、Xiaoqiは一つ一つの測定を再確認する。',knowledge:'v-tグラフの傾きは加速度を表し、時間軸との符号付き面積は変位を表す。',lines:[
        '展示ホールには誰もいない。Xiaoqiは台車をレールに戻し、もう一度測定しようとしている。',
        '何度も実験したけれど、計時の結果は毎回少しずつ違う。最後の曲線がきれいに見えないのではと心配なんだ。',
        '実際の測定で曲線が完全に重なるとは限らない。測定方法と誤差を明確に説明することが大切だ。',
        'v-tグラフの傾きは加速度を表し、グラフと時間軸に囲まれた符号付き面積は変位を表す。曲線を滑らかにすることだけを追うと、本当の情報を隠してしまう。',
        '複数回の測定値を同じグラフに置き、データ処理の方法を説明しよう。',
        '分かった。最後の計時はみんなと一緒にやりたい。'
      ],choice:{title:'複数回の測定結果をどう示す？',options:['複数のデータを重ね、誤差と平均的な傾向を説明する。','代表的な一組のデータを示し、元の記録をすべて添付する。']}},
      {title:'二つの言語のあいだ',subtitle:'Hanyu · 英語ルート',summary:'Hanyuは正確さと自然さのバランスを探しながら、表現の意味を改めて理解する。',knowledge:'受動態の基本構造は be + 過去分詞。時制はbe動詞の形で表す。',lines:[
        '編集室のデスクライトはまだ点いている。Hanyuは中国語と英語の原稿を並べ、いくつかの文に異なる色のペンで丸をつけた。',
        '中国語の原稿は「私たちがこの実験を完成させた」と強調しているのに、英語の初稿では受動態を使った。一致しないと言う人もいるけれど、それぞれに異なる焦点があると思う。',
        '能動態は動作主を強調し、受動態は動作を受けるものや結果を強調できる。文脈でどちらを強調すべきかが大切だ。',
        'その通り。受動態ではbe動詞の時制と過去分詞に注意する。文法は道具であって、文を複雑に見せるためのものではない。',
        'それなら両方の表現を残して、どちらを選んだか説明しよう。',
        'ありがとう。以前は最初から完璧な文を書こうとしていた。今は修正の過程も人に見せたい。'
      ],choice:{title:'二つの原稿をどう見せる？',options:['二つの態を並べ、それぞれが強調する情報を説明する。','文脈に合う一方を選び、修正理由を添える。']}},
      {title:'雪上がりの屋上の星図',subtitle:'全員の支線 · 特別編',summary:'五人の個別支線をすべて終えた後、Tongtongたちは屋上で新しい星図を作る。',knowledge:'学際的思考とは、証拠、モデル、実験、観察、表現をつなげること。',lines:[
        '展示会の翌日、Tongtongと五人の仲間はそれぞれの支線記録を持って屋上に集まった。街の灯りが薄い雪に映り、空は思ったより澄んでいる。',
        '記録を論理的な関係に沿って並べ直した。以前は唯一の道を探していたけれど、異なる道が同じ問いにたどり着くこともあると分かった。',
        '実験で一致しなかった結果も残した。結論は何度も検証に耐えなければならないと教えてくれる。',
        '局所的な観察をシステム図に入れた。つながりを見て初めて、なぜ一つの変化が別の部分に影響するのか分かる。',
        '複数回の測定をすべて図に描いた。データは完璧に見せる必要はない。正しく解釈することが大切だ。',
        'みんなの修正記録を二言語の注釈にまとめた。表現は誰かの代わりに話すことではなく、一人ひとりの考えを聞いてもらうことだ。',
        '最後の目録をフォルダーに入れた。五枚のカードは異なる分野の手がかりを保存し、みんながそれらをつなぐ理由を作ってくれた。',
        '五枚のカードを星図にする。中央にあるカードはないが、一枚でも欠ければ図柄は完成しない。',
        '次も新しい問いに出会うかな？',
        'それなら記録を続け、検証を続けよう。',
        '問いを未来に残し、一緒に完成させた過程も残そう。'
      ],choice:{title:'この星図にどんな名前をつける？',options:['「未完成の地図」――知識はいつでも広がっていく。','「共有された座標」――一人ひとりが全体の一部だ。','「修正の星明かり」――訂正するたびに、もっと明確になる。']}}
    ],
    questions:{
      'math-ellipse-c':{title:'焦点がx軸上にある楕円で、a = 5、b = 3である。焦点距離cはいくつ？',context:'まずa、b、cの基本関係を書き出そう。',options:['4','8','√34','2'],explanation:'c² = a² − b² = 25 − 9 = 16。c > 0なのでc = 4。焦点がx軸上にある楕円の基本関係だ。'},
      'math-ellipse-e':{title:'楕円の離心率eとa、cの関係はどれ？',context:'aは長半径、cは焦点距離で、0 < e < 1である。',options:['e = a / c','e = c / a','e = b / a','e = c / b'],explanation:'楕円の離心率はe = c/a。0 < c < aなので、離心率は0と1の間にある。'},
      'math-ellipse-standard':{title:'原点を中心とし、焦点がx軸上にある楕円の標準方程式はどれ？',context:'長軸はx軸に沿うため、x²の分母が大きいa²になる。',options:['x²/a² + y²/b² = 1, a > b > 0','x²/b² + y²/a² = 1, a > b > 0','x²/a² − y²/b² = 1','x² + y² = a²'],explanation:'焦点がx軸上にある場合、標準方程式はx²/a² + y²/b² = 1（a > b > 0）、焦点座標は(±c, 0)である。'},
      'physics-vt':{title:'v-tグラフで、傾きと時間軸との符号付き面積はそれぞれ何を表す？',context:'導関数の意味と速度の時間積分を思い出そう。',options:['変位、加速度','加速度、変位','速度、道のり','加速度、速度'],explanation:'v-tグラフの傾きは加速度を表し、グラフと時間軸に囲まれた符号付き面積は変位を表す。'},
      'physics-newton':{title:'質量が一定で、合力が2倍になったとき、加速度はどう変わる？',context:'ニュートンの運動方程式のベクトル関係を使おう。',options:['1/2になる','変わらない','2倍になる','4倍になる'],explanation:'F合 = maより、質量が一定なら加速度は合力に比例する。合力が2倍なら加速度も2倍になる。'},
      'physics-third':{title:'作用・反作用の一対の力に共通する特徴はどれ？',context:'二つの力がいくつの物体に作用するかに注目しよう。',options:['大きさが等しく逆向きで、同じ物体に作用する','大きさが等しく逆向きで、異なる物体に作用する','大きさが異なり逆向きで、異なる物体に作用する','同じ向きで、異なる物体に作用する'],explanation:'作用・反作用は大きさが等しく逆向きで、異なる二つの物体に作用する。同じ物体に働く合力として打ち消し合うことはない。'},
      'chem-catalyst':{title:'触媒は通常、どのように化学反応の速度を上げる？',context:'反応経路と活性化エネルギーの観点から考えよう。',options:['反応物の初濃度を高める','活性化エネルギーを下げる','反応エンタルピーを変える','生成物の質量を増やす'],explanation:'触媒は異なる反応経路を与え、活性化エネルギーを下げる。より多くの分子がエネルギー障壁を越えられるようになる。反応エンタルピーは変わらない。'},
      'chem-temp':{title:'通常、温度を上げると反応速度が大きくなる主な理由は？',context:'単に「粒子の運動が速くなる」だけでなく、活性化分子に注目しよう。',options:['活性化分子の割合が増える','反応物の質量が増える','平衡定数が必ず大きくなる','触媒が自動的に生成する'],explanation:'温度が上がると、有効衝突を起こせる十分なエネルギーを持つ分子の割合が増えるため、反応速度は通常大きくなる。'},
      'chem-stoich':{title:'同じ反応で、異なる反応物を用いて表した反応速度にはどのような関係がある？',context:'化学反応式の化学量論係数に注目しよう。',options:['必ず等しい','速度の比は対応する化学量論係数の比に等しい','化学量論係数とは無関係','常に互いの逆数である'],explanation:'同じ反応では、各物質で表す反応速度の比は対応する化学量論係数の比に等しい。反応の進み方を比較するには各速度を係数で割る。'},
      'bio-ribosome':{title:'細胞でタンパク質合成を直接担う細胞小器官はどれ？',context:'細胞小器官の役割分担を思い出そう。',options:['ゴルジ体','リボソーム','リソソーム','液胞'],explanation:'リボソームはタンパク質合成の場である。小胞体やゴルジ体などはタンパク質の加工、輸送、分類に関わる。'},
      'bio-mito':{title:'真核細胞で好気呼吸が主に行われる場所は？',context:'細胞小器官の構造と機能を対応させよう。',options:['葉緑体','リボソーム','ミトコンドリア','中心体'],explanation:'ミトコンドリアは好気呼吸の主な場であり、葉緑体は光合成の場である。'},
      'bio-homeostasis':{title:'内部環境の恒常性とは何を意味する？',context:'重要なのは「相対的に安定」であり、絶対に変化しないことではない。',options:['細胞外液の成分と物理化学的性質が相対的に安定する','体内のすべての物質量が永久に変わらない','細胞が外界との物質交換を止める','体温が絶対に一つの値に固定される'],explanation:'内部環境の恒常性とは、内部環境の化学成分と物理化学的性質が相対的に安定すること。正常な生命活動に必要な条件である。'},
      'english-passive':{title:'英語の受動態の最も基本的な構造は？',context:'受動態の時制変化は主にどこに表れる？',options:['have/has + 過去分詞','be + 過去分詞','do/does + -ing形','will + be + -ing形'],explanation:'受動態の基本構造はbe + 過去分詞。時制はbe動詞の形で表される。例えば過去形の受動態はwas/were + 過去分詞。'},
      'english-perfect':{title:'「過去に起き、現在に影響している」ことを通常表す時制は？',context:'これは現在完了形の中心的な意味の一つだ。',options:['過去形','現在進行形','現在完了形','過去完了形'],explanation:'現在完了形の基本構造はhave/has + 過去分詞。過去の動作が現在に影響している場合や、過去から現在まで続く状況を表す。'},
      'chinese-context':{title:'古典中国語の実詞は文脈によって複数の意味を持つ。最も確実な判断方法は？',context:'一つの文字の一般的な意味を、すべての文に機械的に当てはめない。',options:['最初の一般的な意味だけを覚える','文脈で判断し、文に当てはめて確かめる','現代中国語の意味だけで訳す','前後を無視し、字形だけを見る'],explanation:'文脈に基づいて意味を判断し、文に当てはめて自然かどうか確かめる。古今異義にも注意し、現代語の意味をそのまま古典文に当てはめない。'},
      'history-selection':{title:'中国の伝統的な官吏登用制度の変遷で、九品中正の次に来るのは？',context:'世襲 → 推薦 → 九品中正 → … の順序を思い出そう。',options:['科挙','世襲','推薦','封建制'],explanation:'知識アーカイブの順序は、世襲 → 推薦 → 九品中正 → 科挙。政治制度の変化とは別の流れとして整理する。'},
      'geography-rotation':{title:'地球の自転によって生じる主な地理現象はどれ？',context:'自転と公転の地理的な意味を区別しよう。',options:['昼夜の交替と地方時の違い','昼夜の長さの季節変化','四季の変化','太陽直射点が南北回帰線の間を移動すること'],explanation:'地球の自転は昼夜の交替、地方時の違い、地転偏向力などを生む。昼夜の長さや正午の太陽高度の変化、四季などは主に公転に関係する。'},
      'politics-development':{title:'新発展理念の五つのキーワードに含まれないものはどれ？',context:'革新、協調、グリーン、開放、共有の五つを思い出そう。',options:['革新','協調','競争','グリーン'],explanation:'新発展理念は革新、協調、グリーン、開放、共有である。「競争」はこの五つのキーワードに含まれない。'}
    },
    atlas:{
      'ellipse-a':{name:'楕円：定義と標準方程式',desc:'二つの定点からの距離の和が一定となる点の軌跡として楕円を定義し、焦点軸に応じた標準方程式を学ぶ。'},
      'ellipse-e':{name:'楕円：基本量と離心率',desc:'a、b、cの幾何学的意味を理解し、c² = a² − b²とe = c/aを使う。'},
      'ellipse-property':{name:'楕円：幾何学的性質',desc:'定義域、対称性、頂点、準線、媒介変数表示、焦半径などの性質を整理する。'},
      kinematics:{name:'運動学のグラフ',desc:'x-t、v-tグラフから傾きと面積を読み取り、速度、加速度、変位の関係を理解する。'},
      newton:{name:'ニュートンの運動法則',desc:'慣性の法則、F合 = ma、作用・反作用が異なる物体に働くことを学ぶ。'},
      rate:{name:'化学反応速度',desc:'v = Δc/Δt、化学量論係数の関係、濃度・温度・圧力・触媒の影響を理解する。'},
      catalyst:{name:'触媒と活性化エネルギー',desc:'反応経路と活性化エネルギーから触媒の働きを理解し、速度変化と反応エンタルピーを混同しない。'},
      organelles:{name:'細胞小器官の役割',desc:'ミトコンドリア、葉緑体、リボソーム、小胞体、ゴルジ体、リソソームの構造と機能を対応させる。'},
      membrane:{name:'細胞膜と細胞構造',desc:'流動モザイクモデルはリン脂質二重層を基本とする。細胞膜は区画化、物質交換、情報伝達に関わる。'},
      homeostasis:{name:'内部環境と恒常性',desc:'細胞外液は内部環境を構成する。その成分と物理化学的性質の相対的な安定は正常な生命活動を支える。'},
      tenses:{name:'英語の主な時制',desc:'現在形、過去形、未来形、現在進行形、現在完了形、過去完了形を区別する。'},
      passive:{name:'受動態',desc:'be + 過去分詞の基本構造を理解し、時制は主にbe動詞の形で表す。'},
      chinese:{name:'古典中国語・読解・作文',desc:'古典語彙、文の翻訳、現代文読解、論説文の構成、重要な表現を扱う。'},
      history:{name:'中国史と世界史',desc:'中国古代史・近現代史・世界史の時空間的な流れを作り、制度、経済、思想文化に注目する。'},
      geography:{name:'自然・人文・地域地理',desc:'地球運動、大気、水、地形から人口、都市、産業、地域発展までを総合的に考える。'},
      politics:{name:'経済・政治・哲学',desc:'市場経済、人民の政治参加、文化への自信、唯物論と弁証法の要点を含む。'}
    }
  }
};
