import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
// Original demonstration content, not a complete or officially verified syllabus.
const sample=(id,product,level,subject,topic,steps,summary,questions=[])=>prepareLesson({id,product,level,subject,topic,steps:steps.map(([title,board,explanation,example])=>({title,board,explanation,example})),summary,questions});
export const lessons=Object.freeze([
 sample('equations','school','JSS1','Mathematics','Simple equations',[
  ['Understand the equation','x − 2 = 5','An equation has equal expressions on both sides. We want x on its own.','If y − 3 = 4, add 3 to both sides.'],
  ['Balance both sides','x − 2 + 2 = 5 + 2','Adding 2 to both sides keeps the equation balanced.','If y − 3 = 4, then y = 7.'],
  ['Check the solution','x = 7','Substitute 7: 7 − 2 = 5. The equation is true.','Check y = 7 in y − 3 = 4.']
 ],'Use the same operation on both sides and check the solution.',[
  {aliases:['what is x','what is the value of x','find x','what is the answer','what is the solution','check the answer','is x = 7','solve x - 2 = 5','solve for x','solve x','why is x = 7','how do we check the answer','how can we check the answer','how can i check the answer','check'],board:'x = 7',text:'Simplify to get x = 7. Check: 7 − 2 = 5.',clip:'check'},
  {aliases:['why add two to both sides','why add 2 to both sides','why do we add two to both sides','why do we add 2 to both sides','why add two','why add 2','why both sides','why do we add to both sides','why do we do the same thing to both sides','why add the same number to both sides','why adding the same number to both sides','why adding 2 to both sides'],board:'x − 2 + 2 = 5 + 2',text:'Adding the same number to both sides keeps an equation balanced. Adding 2 cancels −2, leaving x = 7.'},
  {aliases:['what should i add','how do we isolate x','how can we isolate x','how do we get x on its own'],board:'x − 2 + 2 = 5 + 2',text:'Add two to both sides of the equation.',clip:'step'}
 ]),
 sample('main-idea','school','JSS1','English Language','Reading comprehension',[
  ['Read the passage','Amina waters her school garden every morning. The vegetables grow well.','Read carefully and identify what the sentences are mainly about.','A paragraph about cleaning a classroom may have cleanliness as its main idea.'],
  ['Identify evidence','Main idea: Amina cares for the garden.','The detail that she waters it every morning supports the main idea.','The words “every morning” show the action is regular.']
 ],'Identify the main idea and a detail that supports it.',[{aliases:['what is the main idea','what is the passage about'],board:'Amina cares for the school garden.',text:'Amina looks after the garden regularly. Her daily watering is a supporting detail.'}]),
 sample('states','school','JSS2','Basic Science','States of matter',[
  ['Identify states','Solid • liquid • gas','A solid keeps its own shape, a liquid takes the shape of its container, and a gas spreads to fill available space.','Ice, liquid water and water vapour are three states of water.'],
  ['Explain changes','Melting → liquid','Adding thermal energy can cause ice to melt into liquid water.','An ice cube melts on a warm plate.']
 ],'Matter can exist in different states and change state when energy is transferred.',[{aliases:['why does ice melt','what is melting'],board:'Ice → liquid water',text:'Melting changes a solid into a liquid when it absorbs enough thermal energy.'}]),
 sample('data','school','JSS3','Digital Technologies','Data and information',[
  ['Distinguish data','12, 14, 16','Data are recorded observations or values. Information is data organised to convey meaning.','Three temperature readings are data. Their average is useful information.'],
  ['Interpret values','Mean = 14','Add the three values and divide by three. The result gives a summary.','The average of 12, 14 and 16 is 14.']
 ],'Organise and interpret data to communicate meaningful information.',[{aliases:['what is data','what are data'],board:'Data = recorded observations',text:'Data are facts, readings or observations collected for analysis.'}]),
 sample('motion','school','SS1','Physics','Average speed',[
  ['Define average speed','Speed = distance ÷ time','Average speed is total distance travelled divided by total time taken.','A 100 m journey in 20 s gives an average speed of 5 m/s.'],
  ['Calculate','100 m ÷ 20 s = 5 m/s','Divide the distance by elapsed time and include the unit.','For 60 m in 10 s, average speed is 6 m/s.']
 ],'Average speed compares total distance with total time.',[{aliases:['what is average speed','how do i calculate speed'],board:'v = d ÷ t',text:'Divide total distance by total elapsed time. SI speed is measured in metres per second.'}]),
 sample('scarcity','school','SS2','Economics','Scarcity and choice',[
  ['Recognise scarcity','Limited resources • competing wants','Scarcity means resources are limited relative to wants, so choices must be made.','A school has a limited budget and must choose which books to buy.'],
  ['Identify opportunity cost','Choice → next best alternative forgone','Opportunity cost is the value of the next best alternative given up when a choice is made.','Choosing a textbook instead of a calculator means giving up the calculator if it was the next best alternative.']
 ],'Scarcity requires choices, and choices involve opportunity cost.',[{aliases:['what is opportunity cost','why do we make choices'],board:'Opportunity cost',text:'Resources are limited. A choice means giving up the next best alternative.'}]),
 sample('cells','school','SS3','Biology','Cell specialisation',[
  ['Recognise specialisation','Structure supports function','Specialised cells have features suited to their functions.','Root hair cells have a long extension that increases the surface area for absorbing water and minerals.'],
  ['Compare cells','Root hair cell • red blood cell','Human mature red blood cells carry oxygen; their biconcave shape increases surface area and helps exchange gases efficiently.','Compare the shape of a root hair cell and red blood cell with their roles.']
 ],'Cell structure supports the function a cell performs.',[{aliases:['why are cells specialised','what is cell specialisation'],board:'Structure → function',text:'Cells develop features adapted to particular functions, allowing an organism to carry out different tasks.'}]),
 sample('planning','professional','Adult learning (18+)','Project Management','Project scope',[
  ['Define the deliverable','Goal → deliverable → acceptance criteria','A project scope describes the work and deliverables included in a project.','For an online course, scope might include five lessons, quizzes and a pilot.'],
  ['Control change','Request → impact review → decision','Assess changes against time, cost and deliverables before accepting them.','Adding a sixth lesson may require changing the schedule.']
 ],'Define clear deliverables and assess changes before expanding scope.',[{aliases:['what is project scope','how do we manage scope changes'],board:'Scope = agreed work and deliverables',text:'Scope defines the agreed work. Review the effects of proposed changes before approving them.'}])
]);
