import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
// Original introductory examples for educator review. A level is a trial placement,
// not an assertion that this topic is officially prescribed for that grade or term.
const make=(id,level,subject,topic,steps,summary,alias,answer,product='school')=>prepareLesson({id,product,level,subject,topic,steps:steps.map(([title,board,explanation,example])=>({title,board,explanation,example})),summary,questions:[{aliases:[alias],board:topic,text:answer}]});
export const breadthSamples=Object.freeze([
 make('business-needs','JSS1','Business Studies','Needs and wants',[
  ['Distinguish needs','Needs • wants','A need is something essential for basic well-being. A want is something desired but not always essential.','Safe drinking water is a need; a decorative phone case may be a want.'],
  ['Explain choices','Limited resources','People make choices when their resources cannot meet every want.','A learner may prioritise a needed notebook over a decorative item.']
 ],'Distinguish needs and wants and consider choices.','What is a need?','A need is something essential for basic well-being.'),
 make('health-hygiene','JSS1','Physical & Health Education','Personal hygiene',[
  ['Explain hygiene','Clean habits','Personal hygiene involves habits that help keep the body and surroundings clean.','Washing hands with soap and clean water is a hygiene habit.'],
  ['Build a routine','Before eating • after using the toilet','Practise regular hygiene habits and access safe facilities where possible.','Clean shared materials according to school guidance.']
 ],'Regular hygiene habits support health and well-being.','Why is hygiene important?','Hygiene habits help reduce the spread of germs and support well-being.'),
 make('creative-pattern','JSS2','Cultural & Creative Arts','Pattern and repetition',[
  ['Recognise a pattern','Circle • square • circle • square','A pattern repeats elements in a recognisable order.','Red, blue, red, blue is a repeating colour pattern.'],
  ['Vary a pattern','Shape • colour • size','Changing one property can create a new pattern.','Use alternating large and small circles.']
 ],'Use repetition and variation to make visual patterns.','What is a pattern?','A pattern is a repeated arrangement of elements.'),
 make('french-greetings','JSS1','French','Simple greetings',[
  ['Greet politely','Bonjour','Bonjour is a common French greeting used during the day.','Bonjour, Madame.'],
  ['Respond','Ça va ? Très bien, merci.','Ça va ? asks how someone is. Très bien, merci means very well, thank you.','Bonjour ! Ça va ?']
 ],'Practise basic greetings and polite responses.','What does bonjour mean?','Bonjour is a common French greeting meaning hello or good day.'),
 make('agriculture-soil','SS1','Agriculture','Soil properties',[
  ['Identify soil properties','Texture • moisture • organic matter','Soil texture describes the proportions of sand, silt and clay. Organic matter and moisture also affect plant growth.','Sandy soil and clay-rich soil may hold water differently.'],
  ['Link properties to plants','Drainage and water retention','Soils differ in how easily water moves through them or is retained.','Compare soil samples using observations, not assumptions about colour alone.']
 ],'Soil properties influence plant growth and management.','What is soil texture?','Soil texture refers to the relative proportions of sand, silt and clay particles.'),
 make('geography-maps','SS1','Geography','Map symbols',[
  ['Read a key','Symbol → meaning','A map key explains the symbols used on a map.','A blue line may represent a river if the key says so.'],
  ['Read directions','North • East • South • West','Directions help describe relative locations on maps.','Use the north arrow rather than assuming every map has north at the top.']
 ],'Use the map key and direction indicator to interpret a map.','What is a map key?','A map key explains what the map symbols represent.'),
 make('accounting-equation','SS1','Accounting','Accounting equation',[
  ['Identify the relationship','Assets = liabilities + equity','Assets are resources controlled by an entity; liabilities are obligations; equity is the residual interest.','If assets are ₦10,000 and liabilities ₦3,000, equity is ₦7,000.'],
  ['Apply the relationship','10,000 = 3,000 + 7,000','The equation balances when assets equal liabilities plus equity.','If assets are ₦8,000 and equity ₦5,000, liabilities are ₦3,000.']
 ],'Assets equal liabilities plus equity.','What is the accounting equation?','Assets equal liabilities plus equity.'),
 make('marketing-audience','SS2','Marketing','Target audience',[
  ['Identify customers','Audience • need • message','A target audience is the group a product or message is designed to reach.','School stationery may be marketed to learners, parents or schools.'],
  ['Match the message','Need → useful benefit','A relevant message explains a genuine benefit for that audience.','A school might value durable, affordable notebooks.']
 ],'Identify an audience and communicate genuine relevant benefits.','What is a target audience?','A target audience is the particular group a product or message aims to reach.'),
 make('literature-character','SS2','Literature in English','Character and motivation',[
  ['Read an original sentence','Bisi returned the lost book to the library.','Characterisation describes how a writer presents a character through actions, speech or description.','Returning the book may suggest responsibility.'],
  ['Use evidence','Action → interpretation','Support interpretations with details from the passage and consider alternatives.','A character may return a book for several reasons; look for further evidence.']
 ],'Use textual evidence to explain a character interpretation.','What is characterisation?','Characterisation is the way a writer presents a character.'),
 make('drawing-scale','SS2','Technical Drawing','Scale drawings',[
  ['Read a scale','1:2','At scale 1:2, one unit on the drawing represents two units in reality.','A 4 cm line represents 8 cm.'],
  ['Calculate','8 cm ÷ 2 = 4 cm','Divide the actual length by two to find the drawing length at scale 1:2.','A 12 cm actual length becomes 6 cm on the drawing.']
 ],'Use consistent units and scale ratios to compare real and drawn lengths.','What does scale one to two mean?','One unit on the drawing represents two units in the real object.'),
 make('visual-colour','SS3','Visual Arts','Colour and contrast',[
  ['Identify contrast','Light • dark','Contrast is a noticeable difference between visual elements such as lightness, colour or size.','A dark shape on a light background has strong lightness contrast.'],
  ['Use contrast','Emphasis','Contrast can help a focal point stand out.','Use a distinct value for the central shape.']
 ],'Apply contrast deliberately to organise attention.','What is contrast?','Contrast is a noticeable difference between visual elements.'),
 make('music-rhythm','SS1','Music','Beat and rhythm',[
  ['Distinguish terms','Beat • rhythm','A beat is a regular underlying pulse. Rhythm is the pattern of durations and accents over that pulse.','Count steady beats while reading a short original sentence aloud.'],
  ['Describe durations','Long • short','Sounds may last for different lengths of time while the pulse stays steady.','A long spoken syllable can extend over more than one beat.']
 ],'Recognise the difference between a steady pulse and patterns of duration.','What is rhythm?','Rhythm is a pattern of durations and accents over time.'),
 make('crop-germination','JSS2','Horticulture and crop production','Seed germination',[
  ['Recognise germination','Seed → seedling','Germination is the process by which a seed starts growing under suitable conditions.','A bean seed may sprout when conditions are suitable.'],
  ['Identify conditions','Water • oxygen • suitable temperature','Many seeds need water, oxygen and a suitable temperature; requirements vary by species.','Observe safe, teacher-supervised seed growth.']
 ],'Describe germination and suitable conditions.','What is germination?','Germination is the beginning of growth from a seed under suitable conditions.'),
 make('adult-data','Adult learning (18+)','Data Analysis','Reading a small dataset',[
  ['Inspect data','Revenue observations: 10, 15, 20','Check units, missing values and context before analysing a dataset.','Confirm all revenue values use the same currency and period.'],
  ['Summarise','Mean = (10 + 15 + 20) ÷ 3 = 15','A mean summarises observations but may hide differences.','Compare the mean with the minimum and maximum.']
 ],'Validate data and use a summary measure with context.','What is a mean?','The arithmetic mean is the sum of the values divided by their count.','professional'),
 make('adult-programming','Adult learning (18+)','Software Development','Functions and inputs',[
  ['Understand functions','Input → function → output','A function groups a reusable operation and may accept inputs and return a result.','A function that adds two numbers accepts two inputs.'],
  ['Test a function','Expected output','Use examples with known results to check behaviour.','An addition function given 2 and 3 should return 5.']
 ],'Use functions to organise reusable behaviour and test outcomes.','What is a function?','A function groups a reusable operation that may accept inputs and return a result.','professional')
]);
