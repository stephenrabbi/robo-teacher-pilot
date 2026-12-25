import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
import {schoolLevels} from './subject-registry.mjs';
// Original written vocabulary and short phrase drills. Language labels are
// separate learner choices; these sequences are foundation/revision drafts,
// not complete grade-level language proficiency courses. Native review required.
// topic | target word/phrase | English gloss | second word/phrase | gloss
const vocabulary={
Yoruba:`
Numbers one and two|ọ̀kan|one|méjì|two
School and books|ilé ẹ̀kọ́|school|ìwé|book
Family words|bàbá|father|ìyá|mother
Numbers three and four|mẹ́ta|three|mẹ́rin|four
Water and food|omi|water|oúnjẹ|food
Home vocabulary|ilé|house|ọ̀nà|road or way
Numbers five and six|márùn-ún|five|mẹ́fà|six
Places in the community|ọjà|market|ìlú|town
Time expressions|lónìí|today|ọ̀la|tomorrow
People and relationships|ọmọ|child|ọ̀rẹ́|friend
Question words|kí ni?|what?|ta ni?|who?
Written action words|lọ|go|wá|come
Daily actions|jẹun|eat food|sùn|sleep
Time and sequence|àná|yesterday|ìsinsìnyí|now
Place questions|níbo?|where?|nígbà wo?|when?
Polite classroom language|Ẹ ṣé|thank you (respectful)|Ẹ káalẹ́|good evening (respectful)
Knowledge and language|ìmọ̀|knowledge|èdè|language
Short written phrases|Mo mọ̀.|I know.|Mi ò mọ̀.|I do not know.`,
Igbo:`
Numbers one and two|otu|one|abụọ|two
School vocabulary|akwụkwọ|book or paper|ụlọ akwụkwọ|school
Family words|nna|father|nne|mother
Numbers three and four|atọ|three|anọ|four
Water and food|mmiri|water|nri|food
Home and movement|ụlọ|house|ụzọ|road or way
Numbers five and six|ise|five|isii|six
Community places|ahịa|market|obodo|town or community
Time expressions|taa|today|echi|tomorrow
People and relationships|nwa|child|enyi|friend
Question words|gịnị?|what?|onye?|who?
Written actions|gaa|go|bịa|come
Daily actions|rie nri|eat food|rahụ ụra|sleep
Time and sequence|ụnyaahụ|yesterday|ugbu a|now
Questions about time and place|ebee?|where?|mgbe ole?|when?
Respectful conversation|Ndewo|hello|Ka ọ dị|goodbye
Language and knowledge|asụsụ|language|amamihe|wisdom
Short written phrases|Ama m.|I know.|Amaghị m.|I do not know.`,
Hausa:`
Numbers one and two|ɗaya|one|biyu|two
School vocabulary|makaranta|school|littafi|book
Family words|uba|father|uwa|mother
Numbers three and four|uku|three|huɗu|four
Water and food|ruwa|water|abinci|food
Home vocabulary|gida|home or house|hanya|road or way
Numbers five and six|biyar|five|shida|six
Community places|kasuwa|market|gari|town
Time expressions|yau|today|gobe|tomorrow
People and relationships|yaro|boy|aboki|male friend
Question words|me?|what?|wa?|who?
Written action verbs|tafi|go|zo|come
Daily actions|ci abinci|eat food|kwana|spend the night
Time and sequence|jiya|yesterday|yanzu|now
Question expressions|ina?|where?|yaushe?|when?
Polite conversation|Sannu|hello or well done|Sai an jima|see you later
Learning vocabulary|ilimi|knowledge or education|harshe|language or tongue
Short written phrases|Na sani.|I know.|Ban sani ba.|I do not know.`,
French:`
Numbers and quantities|un|one|deux|two
Classroom objects|un livre|a book|un stylo|a pen
Family words|la mère|the mother|le père|the father
Numbers and quantities|six|six|sept|seven
Food vocabulary|le riz|the rice|le pain|the bread
Places|la maison|the house|la rue|the street
Time and days|aujourd’hui|today|demain|tomorrow
Community vocabulary|le marché|the market|la bibliothèque|the library
Useful descriptions|grand|big or tall|petit|small or short
Personal pronouns|nous|we|vous|you (plural or formal)
Question words|qui ?|who?|quand ?|when?
Present-tense phrases|je parle|I speak|nous parlons|we speak
Past and future phrases|j’ai lu|I read (completed past)|je vais lire|I am going to read
Connectors|mais|but|parce que|because
Location expressions|à gauche|to the left|à droite|to the right
Polite requests|S’il vous plaît.|Please (formal or plural).|Excusez-moi.|Excuse me (formal or plural).
Reading sentences|Elle travaille à l’école.|She works at the school.|Nous habitons à Lagos.|We live in Lagos.
Written response phrases|Je comprends.|I understand.|Je ne comprends pas.|I do not understand.`,
Arabic:`
Numbers in isolation|واحد|one|اثنان|two
Classroom vocabulary|كتاب|book|قلم|pen
Family words|أب|father|أم|mother
Numbers in isolation|ثلاثة|three|أربعة|four
Food and water|ماء|water|طعام|food
Home and place|بيت|house|شارع|street
Numbers in isolation|خمسة|five|ستة|six
Community places|سوق|market|مدرسة|school
Time expressions|اليوم|today|غدًا|tomorrow
Independent pronouns|أنا|I|نحن|we
Question words|من؟|who?|ماذا؟|what?
Present-tense verbs|أقرأ|I read|أكتب|I write
Past and future|قرأتُ|I read (past)|سأقرأ|I will read
Connectors|لكن|but|لأن|because
Location expressions|هنا|here|هناك|there
Polite phrases|شكرًا|thank you|عفوًا|you are welcome or excuse me
Simple sentences|هذا كتاب.|This is a book.|هذه مدرسة.|This is a school.
Written response phrases|أفهم.|I understand.|لا أفهم.|I do not understand.`
};
const terms=['First Term','Second Term','Third Term'];
const languageEntries=Object.entries(vocabulary).flatMap(([subject,raw])=>{
 const values=raw.trim().split('\n').map(line=>line.split('|'));
 if(values.length!==18||values.some(row=>row.length!==5))throw Error('Invalid language sequence: '+subject);
 return values.map(([theme,w1,m1,w2,m2],index)=>{
  const level=schoolLevels[Math.floor(index/3)],term=terms[index%3],id='p21-'+level.toLowerCase()+'-'+subject.toLowerCase()+'-'+(index%3+1);
  const topic=subject+': '+theme,board=theme+' — '+w1+' = '+m1+'; '+w2+' = '+m2;
  const explanation='In this written example, '+w1+' means '+m1+' and '+w2+' means '+m2+'. Context, dialect and grammar may affect usage.';
  const others=values[(index+1)%values.length],other2=values[(index+2)%values.length];
  const checks=[
   ['In this '+subject+' vocabulary exercise, what does “'+w1+'” mean?',m1,m2,others[2],w1+' means '+m1+' in this exercise.'],
   ['Which '+subject+' expression matches “'+m2+'”?',w2,w1,other2[1],w2+' means '+m2+' in this exercise.']
  ];
  const lesson=prepareLesson({id,product:'school',level,subject,topic,
   steps:[{title:'Recognise the written forms',board:theme,explanation:'Study these two '+subject+' expressions and their English meanings. Ask a qualified speaker about pronunciation and context.',example:explanation},
   {title:'Compare the meanings',board,explanation,example:explanation},
   {title:'Recall the expressions',board:'Recall: '+w1+' • '+w2,explanation:'Try to recall both meanings; review the accent marks, letters or spelling with your teacher.',example:explanation}],
   summary:explanation,questions:[{aliases:[checks[0][0]],board:w1+' = '+m1,text:checks[0][4]},{aliases:[checks[1][0]],board:w2+' = '+m2,text:checks[1][4]}]});
  return makeEntry(lesson,term,checks,index);
 });
});
// Music is conceptual education only: no music playback, song excerpts,
// copyrighted notation, melodies, recordings or downloaded assets.
// Catering covers supervised conceptual planning, not risky practical procedures.
const electives={
Music:`
Elements of music|Music can be described through pitch, duration, dynamics and timbre.|A classroom vocabulary chart distinguishes high or low pitch from louder or softer dynamics.|The chart links each term to its descriptive role without reproducing any work.
Which term describes highness or lowness of sound?|Pitch|Dynamics|Timbre|Pitch concerns the perceived highness or lowness.
Which term describes relative loudness or softness?|Dynamics|Pitch|Notation staff|Dynamics concerns relative loudness.
Beat, rhythm and tempo|Beat is a regular pulse; rhythm concerns durations and their arrangement; tempo concerns the speed of the pulse.|A paper exercise compares a steady pulse with the term used for its speed.|This distinguishes beat from tempo without a melody or recording.
What describes the speed of a musical pulse?|Tempo|Timbre|Pitch|Tempo is the rate of the pulse.
What describes patterns of duration?|Rhythm|Instrument shape|Volume alone|Rhythm concerns duration and timing.
Musical instruments and timbre|Instruments may be classified by how sound is produced; timbre distinguishes sound qualities.|A conceptual chart compares string vibration, air vibration and a vibrating membrane.|Different sound production methods affect the characteristic sound.
What describes the quality distinguishing sounds of similar pitch and loudness?|Timbre|Tempo|Measure count|Timbre helps distinguish sound qualities.
Which example uses a vibrating membrane?|A membrane drum|A flute in ordinary use|A violin string|The membrane produces vibrations in a membrane drum.
Notation vocabulary|Music notation uses symbols to communicate aspects of sound and duration; systems differ across traditions.|A Western staff example is described as five horizontal lines without presenting any melody.|A staff is one component of a notation system.
How many horizontal lines are in a standard Western staff?|Five|Four|Six|A standard staff has five lines.
What is a purpose of a rest symbol?|Indicate a duration of silence.|Indicate an instrument's price.|Identify an audience member.|A rest indicates silence for a specified duration.
Music form|Form concerns organisation of musical sections over time.|A paper diagram uses abstract letters A and B to represent contrasting sections.|The letters label structural relationships, not particular music.
What does the letter B indicate in an abstract AB form?|A contrasting section|An exact melody|A specified instrument|The letters describe sections, not notes.
What is form concerned with?|Organisation of sections|Only sound volume|Only a performer's age|Form describes musical structure.
Musical roles and ensembles|An ensemble involves performers fulfilling different musical roles; coordination depends on the style and context.|A fictional rehearsal plan assigns a coordinator and identifies listening responsibilities.|Communication helps organise the shared activity.
What is an ensemble?|A group performing together|A single written note only|An instrument repair manual|An ensemble is a group of performers.
Why listen to other participants?|To coordinate the performance.|To guarantee identical roles.|To avoid communication.|Listening supports shared timing and balance.
Music and cultural context|Musical practices can reflect community histories, occasions and traditions; contexts vary.|A class reads public contextual descriptions of music used at different community events.|The evidence supports discussion without playing or copying any work.
What helps understand a musical practice?|Its documented cultural context|An unsupported stereotype|A performer's private address|Context helps explain function and significance.
Should restricted cultural material be copied without permission?|No|Yes, always|Only if popular|Rights and community permissions should be respected.
Music listening analysis concepts|Music analysis may describe dynamics, texture, form and instrumentation using appropriate evidence.|A fictional description identifies a single melodic line as an example of monophonic texture.|This describes a texture category without reproducing a melody.
What does monophonic texture generally describe?|One melodic line|Many independent simultaneous melodies|A type of ticket|Monophony concerns a single melodic line.
What should support an analytical interpretation?|Relevant musical evidence|A guess about a performer's private life|An invented recording|Evidence supports the analysis.
Music project planning and attribution|A music project plan identifies purpose, resources, roles and permissions; attribution acknowledges sources.|A class designs a written plan for an original music education presentation with no recorded music.|The plan checks permissions and intended educational outcomes.
What belongs in a project plan?|Purpose, roles and permissions|An unauthorised recording|Secret personal data|Planning includes responsibilities and rights.
Why attribute sources?|To identify creators and referenced material.|To claim others' work as original.|To replace permissions automatically.|Attribution recognises sources but does not itself grant rights.`,
'Catering Craft':`
Catering roles|Catering provides food services for planned occasions or settings and involves coordinated responsibilities.|A fictional service plan separates reception, supervision, food handling by qualified staff and records.|Roles clarify who is responsible for each activity.
What is a catering role likely to include?|Coordinating a food service|Manufacturing a solar cell|Drawing a road map only|Catering concerns planned food services.
Why clarify roles?|To coordinate and supervise work.|To remove accountability.|To guarantee every event is identical.|Role clarity supports coordination.
Hygiene in catering|Food safety depends on responsible hygiene, suitable storage and separation of raw and prepared items.|A paper layout shows clean work areas and separate zones for raw and prepared foods.|Separation helps prevent cross-contamination; practical work requires trained supervision.
Why separate raw and prepared items?|Reduce cross-contamination.|Ensure all food is sterile.|Change the menu's colour.|Separation reduces transfer opportunities.
Which supports hygiene?|Clean hands and appropriate clean facilities|Using visibly contaminated equipment|Ignoring storage instructions|Clean facilities and hands help reduce contamination.
Menu terminology|A menu describes offered items and should communicate relevant details accurately.|A fictional menu lists a main dish and a beverage without making personal nutrition claims.|A written menu informs customers about the offering.
What is a menu?|A list or description of available food offerings|An electrical wiring diagram|A personal medical prescription|Menus communicate offered items.
Why describe offerings accurately?|So customers have reliable information.|To hide relevant details.|To guarantee suitability for every person.|Accurate information supports informed choice.
Service planning|A service plan coordinates timing, roles, facilities and accessibility.|A fictional school event plan lists arrival time, authorised staff and accessible service arrangements.|Planning helps prepare resources and clarify responsibilities.
Which belongs in a service plan?|Timing and responsible staff|An invented customer diagnosis|A secret bank password|The schedule and roles support coordination.
Why consider accessibility?|Guests may have different needs.|All guests are identical.|Only one person should be served.|Accessibility supports inclusive participation.
Inventory and stock records|Inventory records track supplies received, used and remaining.|Fictional clean-paper napkin stock: 40 opening, 20 received, 15 used; closing 45.|40+20−15=45 when no other changes occur.
Opening 30 napkins, received 10, used 8. What is closing stock?|32|48|28|30+10−8=32.
Why keep stock records?|To monitor quantities and movements.|To guarantee no waste.|To hide the amount available.|Tracking supplies supports planning.
Catering costing|A classroom costing plan lists anticipated expenses and quantities using fictional figures.|A fictional estimate has ₦3000 materials and ₦2000 service costs, total ₦5000.|Add the stated costs; actual business decisions require current records.
A fictional event costs ₦4500 for supplies and ₦3500 for service. Find total.|₦8000|₦9000|₦1000|4500+3500=8000.
Why state the quantities and time period?|To explain the scope of an estimate.|To guarantee prices never change.|To avoid checking assumptions.|Context supports interpretation of estimates.
Customer information and allergens|Food services should provide accurate ingredient information and refer specific allergy concerns to appropriate qualified processes.|A fictional customer asks about ingredients; staff check authorised information instead of guessing.|Clear, verified information supports responsible communication.
What should staff do if ingredient information is uncertain?|Check appropriate verified information instead of guessing.|Make an unsupported guarantee.|Hide the uncertainty.|Guessing can create risk; verified information is needed.
Why protect customer-specific information?|Privacy and authorised use matter.|Every private detail must be public.|Privacy has no relevance to service.|Responsible record handling protects customers.
Quality and feedback|Quality review compares service outcomes with stated requirements and feedback.|A fictional event survey asks about timeliness, clarity and accessibility.|The responses help identify improvements but do not represent everybody.
Which is useful feedback?|A specific observation about service timing|An invented testimonial|A customer's private diagnosis|Specific observations support review.
What is a limitation of a small feedback sample?|It may not represent every guest.|It guarantees all guests agree.|It can never contain any information.|Sample scope limits generalisation.
Catering sustainability|Sustainable catering planning considers resources, avoidable waste, accessibility and responsible handling.|A fictional event review compares estimated supplies with recorded unused materials.|The review can identify avoidable waste while keeping safety requirements in view.
What can a sustainability review assess?|Resource use and avoidable waste|Only the logo colour|No practical considerations|Resource and waste information helps assess planning.
Should waste reduction override food safety?|No|Yes, always|Only for small events|Food safety must not be compromised.`
};
function makeEntry(lesson,term,checks,index){
 const questions=checks.map(([prompt,answer,d1,d2,feedback],i)=>{
  const correct=(index+i)%3,options=[d1,d2];options.splice(correct,0,answer);
  return {id:lesson.id+'-q'+(i+1),lessonId:lesson.id,prompt,options,correct,feedback};
 });
 return Object.freeze({term,lesson,questions:Object.freeze(questions)});
}
const electiveEntries=Object.entries(electives).flatMap(([subject,raw])=>{
 const lines=raw.trim().split('\n').map(line=>line.split('|'));
 if(lines.length!==27)throw Error('Invalid elective sequence '+subject);
 return Array.from({length:9},(_,index)=>{
  const [topic,concept,board,example]=lines[index*3],checks=lines.slice(index*3+1,index*3+3);
  if(lines[index*3].length!==4||checks.some(q=>q.length!==5))throw Error('Invalid elective row '+subject+' '+index);
  const level='SS'+(Math.floor(index/3)+1),term=terms[index%3],id='p21-'+level.toLowerCase()+'-'+(subject==='Music'?'music':'catering')+'-'+(index%3+1);
  const lesson=prepareLesson({id,product:'school',level,subject,topic,
   steps:[{title:'Understand '+topic,board:topic,explanation:concept,example},{title:'Worked example',board,explanation:example,example},{title:'Review the concept',board:concept,explanation:concept,example}],
   summary:concept,questions:[{aliases:[checks[0][0]],board:checks[0][0],text:checks[0][4]}]});
  return makeEntry(lesson,term,checks,index);
 });
});
export const languageCultureTermEntries=Object.freeze([...languageEntries,...electiveEntries]);
