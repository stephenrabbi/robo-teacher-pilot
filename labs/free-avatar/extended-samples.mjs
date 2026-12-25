import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
// New original example lessons. English objectives reflect existing subject_tutor.py;
// other subject examples are not asserted to be mapped to official grade/term topics.
const make=(id,level,subject,topic,steps,summary,alias,answer)=>prepareLesson({id,product:'school',level,subject,topic,steps:steps.map(([title,board,explanation,example])=>({title,board,explanation,example})),summary,questions:[{aliases:[alias],board:topic,text:answer}]});
export const extendedSamples=Object.freeze([
 make('writers-purpose','JSS2','English Language',"Writer's purpose",[
  ['Read the message','Please bring a reusable water bottle to school.','A writer may inform, entertain, persuade or explain. Look at the words used.','A notice asking readers to act usually has a persuasive purpose.'],
  ['Find evidence','Please bring a reusable water bottle','The request “Please bring” suggests the writer wants readers to take an action.','A report of an event primarily informs readers.']
 ],'Identify the purpose and support your interpretation with words from the text.',"What is the writer’s purpose?",'The writer wants readers to bring reusable water bottles. The request is evidence.'),
 make('fact-opinion','JSS3','English Language','Facts and opinions',[
  ['Separate evidence and judgement','A claim can be checked; an opinion expresses judgement.','A factual claim can be checked with evidence. A claim may be inaccurate even if it appears in a passage.','“The book has 100 pages” can be checked. “It is the best book” expresses a judgement.'],
  ['Give a reason','Fact claim or opinion?','Look for evidence that could confirm a claim. Identify words of preference or judgement.','“The library opens at eight” is checkable; “The library is wonderful” is a judgement.']
 ],'Explain whether a statement is checkable or expresses a judgement, and give your reason.','What is an opinion?','An opinion expresses a judgement, belief or preference.'),
 make('history-sources','JSS2','Nigerian History','Historical sources',[
  ['Recognise evidence','Oral accounts • documents • artefacts','Historians compare different forms of evidence to investigate the past.','A family photograph and an interview can both provide historical evidence.'],
  ['Evaluate a source','Who made it? When? Why?','Consider a source’s origin, purpose and limitations and compare it with other evidence.','A newspaper report and a later interview may give different perspectives.']
 ],'Use evidence and evaluate source limitations.','Why compare sources?','Comparing sources helps identify agreement, differences and limitations.'),
 make('citizenship-duties','JSS3','Social and Citizenship Studies','Community responsibility',[
  ['Identify responsibilities','Care for shared spaces','Citizens can support their community by respecting others and caring for shared resources.','Put litter in an appropriate bin.'],
  ['Make a decision','Respect • cooperation • fairness','Consider how a decision affects other people and seek fair solutions.','Share limited classroom materials fairly.']
 ],'Responsible participation involves respecting others and shared resources.','What is community responsibility?','It means taking reasonable actions that support the well-being of the community and respect others.'),
 make('matter-mixtures','SS1','Chemistry','Elements and mixtures',[
  ['Distinguish substances','Element • compound • mixture','An element contains atoms with the same proton number. A compound contains chemically combined elements. A mixture contains substances physically combined.','Iron is an element; pure water is a compound; air is a mixture.'],
  ['Classify examples','Air = mixture','Air contains several gases mixed together. Their proportions may vary.','A mixture of sand and salt contains separate substances.']
 ],'Classify materials by their composition.','Why is air a mixture?','Air contains different gases physically mixed together, and the proportions may vary.'),
 make('government-branches','SS2','Government','Separation of powers',[
  ['Identify functions','Legislature • executive • judiciary','Legislatures make laws, executives carry them out, and judiciaries interpret and apply laws in disputes.','A legislature debates a proposed law.'],
  ['Explain the idea','Checks and balances','Dividing responsibilities can limit the concentration of power. Specific powers depend on the constitution.','Courts may review whether actions comply with the law.']
 ],'Understand distinct government functions and the purpose of checks and balances.','Why separate powers?','Dividing powers helps limit concentration of authority and supports accountability.'),
 make('commerce-distribution','SS3','Commerce','Channels of distribution',[
  ['Trace goods','Producer → wholesaler → retailer → consumer','A distribution channel moves goods from producers to consumers. Routes vary by product and business.','A bakery sells bread directly or through retail shops.'],
  ['Compare channels','Direct or indirect','A direct channel connects producer and buyer; intermediaries may help reach more customers.','A farmer selling produce at a market uses a short channel.']
 ],'Identify and compare routes by which goods reach consumers.','What is a retailer?','A retailer sells goods to final consumers.'),
 make('solar-concept','JSS3','Solar photovoltaic installation and maintenance','Solar energy basics',[
  ['Understand the concept','Sunlight → solar panel → electrical energy','Photovoltaic cells convert some light energy into electrical energy. This is conceptual learning only, not installation guidance.','A solar-powered calculator uses a small photovoltaic cell.'],
  ['Understand safety','Trained supervision is essential','Electrical equipment may be hazardous. Practical installation and maintenance require qualified supervision.','Observe a labelled diagram rather than handling live electrical equipment.']
 ],'Photovoltaic devices convert light into electrical energy; practical work requires qualified supervision.','What does a solar panel do?','A photovoltaic panel converts some sunlight into electrical energy.')
]);
