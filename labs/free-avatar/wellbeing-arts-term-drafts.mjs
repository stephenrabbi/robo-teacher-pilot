import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
import {schoolLevels,subjectOfferings} from './subject-registry.mjs';
// Original proposed sequence: one conceptual lesson in each selected class/term.
// Health and food topics are classroom literacy, not personal medical or diet advice.
// Art examples are original; no music, protected artwork or copied assessment items.
const rows={
pe:`
Movement and space|Movement skills include locomotor movements that change location and non-locomotor movements performed mainly in one place.|A paper game diagram shows walking from A to B and turning in place.|Walking changes location; turning in place mainly changes orientation.
Which example changes location?|Walking across a marked space|Turning in place|Standing still|Locomotor movement moves a person from one location to another.
Which factor helps a shared movement space be inclusive?|Adequate clear space and agreed rules|Blocking every exit|Ignoring differences in ability|Clear accessible spaces allow different learners to participate.
Personal hygiene|Personal hygiene concerns practices that help maintain cleanliness and reduce avoidable contamination.|A classroom poster shows handwashing with soap and water.|Handwashing removes dirt and helps reduce transmission of germs.
Which practice helps maintain hand hygiene?|Washing hands with soap and water|Sharing unwashed tissues|Wiping hands on a dirty desk|Soap and water help remove dirt and germs.
Why is access to washing facilities important?|It supports hygiene for everyone.|It replaces all cleaning.|It makes illness impossible.|Facilities enable hygiene practices but cannot eliminate all illness.
Fair play|Fair play means participating honestly, respectfully and according to agreed rules.|In a fictional game, a player admits the ball went outside the boundary.|Acknowledging the event supports fairness even when it costs a point.
Which action demonstrates fair play?|Admitting a rule violation|Changing a score secretly|Mocking another team|Honesty supports fair competition.
What should happen if a rule is unclear?|Ask the teacher or referee to clarify.|Invent a new rule during play.|Ignore every rule.|Clarification supports consistent decisions.
Components of physical fitness|Fitness includes different capacities such as endurance, strength, flexibility and balance, varying by person and task.|A conceptual chart associates balance with maintaining stability.|The components describe abilities, not the value of a person.
Which capacity is associated with stability?|Balance|Colour vision|Vocabulary size|Balance concerns maintaining stability.
Do all learners need identical performance targets?|No, needs and abilities differ.|Yes, every learner is identical.|Only the fastest should participate.|Inclusive learning recognises different abilities and needs.
Health and the environment|Environmental health considers how surroundings such as water, sanitation and waste management affect wellbeing.|A class compares a covered waste container with litter around a shared area.|Responsible waste management helps maintain cleaner surroundings.
Which is an environmental health concern?|Waste in shared spaces|The spelling of a team name|The colour of a notebook|Waste management affects the shared environment.
Who can contribute to maintaining a clean school?|The school community within appropriate roles|Only one pupil|No one|Shared responsibility supports environmental cleanliness.
Team communication|Teamwork uses clear communication, agreed roles and respectful support.|A paper activity plan assigns a coordinator and a recorder.|Roles help participants understand responsibilities.
Which communication supports a team?|Listening and clarifying roles|Insulting teammates|Refusing all feedback|Communication helps coordinate actions.
Why agree roles in advance?|To clarify responsibilities|To exclude quieter members|To guarantee a win|Clear roles support cooperation.
Safety awareness in physical activity|Safe participation depends on suitable environments, supervision and recognising concerns.|A learner notices a damaged playing surface and reports it before activity.|Reporting to a responsible adult allows the concern to be assessed.
What should a learner do on noticing a damaged playing surface?|Avoid the hazard and inform the teacher.|Ignore it and continue.|Attempt an unsupervised repair.|The teacher can arrange appropriate assessment.
What makes a group activity more accessible?|Adapting participation where needed|Forcing one format on everyone|Removing all breaks and choices|Different participation options can reduce barriers.
Health information literacy|Reliable health information comes from qualified sources and should be checked before being shared.|A learner compares an anonymous message with a public health agency resource.|Identifying the source helps assess reliability.
Which source is more appropriate for general health education?|A recognised public health agency|An anonymous rumour|An invented advertisement|Qualified sources provide more reliable guidance.
What if the learner has a personal health concern?|Speak to a trusted adult and qualified health professional.|Let a class quiz diagnose it.|Copy an anonymous remedy.|Personal concerns need appropriate support, not classroom diagnosis.
Inclusive recreation|Recreation includes enjoyable activities that can support social connection and participation.|A class offers several supervised activity options and accessible rules.|Choice supports participation without judging physical ability.
Which approach supports inclusion?|Offer accessible activity choices.|Rank everyone by body size.|Exclude learners with disabilities.|Accessible choices reduce participation barriers.
What is an aim of recreation?|Enjoyment and participation|Guaranteeing athletic success|Punishing slower learners|Recreation can support enjoyment and social connection.`,
creative:`
Elements of art|Visual art uses elements such as line, shape, colour, texture and space.|A sketch contains a curved line, a circle and a shaded square.|These marks illustrate line, shape and value.
Which element describes a path made by a mark?|Line|Volume of sound|Grammar|Line describes an extended mark or path.
Which element concerns the apparent surface quality?|Texture|Plot|Tempo only|Texture describes or suggests surface quality.
Pattern and repetition|A pattern repeats visual elements in an identifiable arrangement.|A border repeats triangle, circle, triangle, circle.|Alternating shapes make a repeated sequence.
What comes next in triangle, circle, triangle, circle?|Triangle|Square|Star|The alternating pattern repeats with a triangle.
What makes the arrangement a pattern?|Recognisable repetition|No relationship between marks|A single unrelated shape|Recurring elements create a pattern.
Drama and character|Drama communicates a story or situation through characters, dialogue and action.|Original scene: a pupil asks a friend to help find a missing book.|The conversation presents characters and a simple situation.
What is dialogue?|Speech exchanged between characters|The price of a ticket|The colour of the floor|Dialogue conveys spoken interaction.
What is a character?|A person or figure represented in a story|Only the title of a play|The number of seats|Characters participate in the dramatic situation.
Colour relationships|Artists use colour relationships to create harmony or contrast; colour models vary by medium.|In a traditional paint-colour model, red and yellow can be combined to create an orange mixture.|The outcome depends on the pigments used.
Which is a common traditional paint mixture for orange?|Red and yellow|Blue and green|Black and white|Red and yellow commonly combine toward orange.
Why can a mixture differ from a classroom colour chart?|Pigments vary.|All pigments are identical.|Colour has no relation to materials.|Material properties influence mixed colours.
Cultural heritage in art|Art can express community histories, skills and identities; meanings differ across communities.|A class studies public museum descriptions of Nigerian textiles and pottery.|Public contextual information helps interpretation without assuming one culture represents all.
What helps explain a cultural artwork?|Its documented context|An unsupported stereotype|Its price alone|Context supports informed interpretation.
How should restricted cultural material be treated?|Respect community permissions.|Copy it without permission.|Assume everything is public.|Permissions preserve cultural and personal rights.
Composition|Composition arranges visual elements within a space to guide attention and relationships.|A paper design places a larger circle beside two smaller shapes.|Placement and size affect where attention goes.
Which choice can create emphasis?|A larger or contrasting element|Making all elements absent|Removing every mark|Contrast or size can draw attention.
Why consider spacing?|It affects how elements relate.|It determines the artist's age.|It removes all visual meaning.|Spacing helps organise a composition.
Storytelling through images|Sequential images can convey narrative through ordered events and visual clues.|Three original panels show a seed, a sprout and a growing plant.|The ordered images suggest change over time.
What does image sequence help convey?|Order of events|A bank balance|Only the artist's signature|Panels can communicate progression.
Which panel belongs after a seed in the stated sequence?|Sprout|Empty page as a required ending|A banknote|The sprout follows the seed in the example.
Art criticism|Art criticism can describe, analyse and interpret a work using visual evidence.|A learner describes strong contrasts and then explains how they create emphasis.|Description identifies evidence before interpretation.
Which is a description?|The image contains two circles.|The artist must be unhappy.|Every viewer feels the same.|A description identifies observable features.
What supports an interpretation?|Evidence from the artwork|A claim about every viewer|An invented biography|Interpretations should relate to evidence.
Creative project planning|A project plan identifies purpose, materials, sequence and review criteria.|A class plans an original poster for a reading club using paper and pencils.|A simple brief helps the group organise its work.
Which item belongs in a creative brief?|Purpose and intended audience|Random private details|An unrelated market price|Audience and purpose guide design decisions.
What does project review compare?|The work with its intended brief|Only the number of classmates|The artist with another person's appearance|Review checks whether the work meets its aims.`,
'physical-education':`
Principles of movement|Movement can be described by direction, level, speed and pathway.|A theoretical movement diagram marks a straight pathway and a curved pathway.|Pathway describes the route through space.
Which pathway changes direction continuously along a bend?|Curved|Straight|Stationary|A curved path bends rather than remaining straight.
What describes how quickly movement occurs?|Speed|Colour|Surface texture|Speed concerns rate of motion.
Sports officiating|Officials apply the agreed rules of a sport and communicate decisions.|A fictional referee records an out-of-bounds decision from the stated boundary rule.|Rules provide a shared basis for decisions.
What is the main purpose of officiating?|Apply agreed rules fairly|Guarantee a home-team victory|Invent scores|Officiating supports consistent rule application.
How should a participant respond to an unclear ruling?|Seek clarification respectfully.|Threaten an official.|Alter the score secretly.|Respectful clarification supports fair communication.
Physical activity and inclusion|Inclusive physical education adapts equipment, rules and roles when suitable to learner needs.|A teacher plans multiple participation roles for a supervised activity.|The adaptations aim to support participation.
Which is an inclusive approach?|Offer appropriate adapted roles.|Use one mandatory performance target.|Exclude pupils needing accommodations.|Adaptations can reduce barriers.
What should determine an adaptation?|Learner needs and qualified supervision|Only the most competitive player's preference|A random choice|Appropriate support depends on the learner and activity.
Basic biomechanics|Biomechanics studies movement using mechanics, including force, balance and motion.|A diagram compares a stable broad base and a narrow base with a similar centre of mass.|Base of support is one factor influencing stability.
What does biomechanics study?|Mechanics of movement|Only language pronunciation|Only poster colours|It applies mechanical concepts to movement.
Which term describes the area supporting a body or object?|Base of support|Market segment|Narrative structure|The base of support is the area of contact or support.
Fitness assessment concepts|Fitness assessment describes selected physical capacities under appropriate conditions; results need suitable interpretation.|A fictional teacher compares two records for the same task and notes different conditions.|The conditions affect interpretation; the records do not measure personal worth.
What should accompany an assessment result?|Task conditions and context|An insult|A claim of medical diagnosis|Context helps explain results.
Why avoid comparing results without context?|Conditions and individual needs may differ.|Every condition is identical.|Scores cannot contain numbers.|Comparisons require relevant context.
Rules and tactics|A rule specifies permitted play; a tactic is a planned choice within the rules.|A fictional team chooses which space to defend without violating rules.|The rule sets limits; the tactic is the strategic choice.
Which describes a tactic?|A planned choice within rules|A compulsory rule change|An unrelated receipt|Tactics guide how participants approach play.
Why must tactics respect the rules?|To maintain fair participation|To remove the need for officials|To guarantee victory|Agreed rules define permitted play.
Sports event organisation|An event plan identifies roles, facilities, accessibility, supervision and procedures.|A fictional school event plan includes a schedule and named responsible adults.|Planning clarifies responsibility and supports safe organisation.
Which belongs in an event plan?|Supervision and accessible facilities|A promise nobody can get tired|An anonymous unverified contact list|Planning requires responsible people and suitable facilities.
Why plan a schedule?|To coordinate activities and roles|To ignore participants' needs|To substitute for supervision|A schedule helps coordinate the event.
Interpreting performance data|Performance records should be interpreted using defined measures and relevant conditions.|A paper chart shows a fictional team's completed passes: 12 of 20 in one practice.|The completion rate is 12 divided by 20, or 60 percent.
What is the completion rate for 15 of 25 attempts?|60%|40%|75%|15 divided by 25 equals 0.6.
Why record the number of attempts?|It provides a denominator for comparison.|It guarantees the outcome.|It replaces every other observation.|Counts give percentages their context.
Sports ethics and leadership|Ethical leadership involves honest decisions, respect and responsibility for group participation.|A team leader asks all members for input instead of favouring friends.|The decision process supports fairness.
Which action shows ethical leadership?|Listen and apply agreed fair criteria.|Hide the criteria from members.|Mock a struggling participant.|Respectful, transparent decisions support fairness.
What is a leadership responsibility?|Support participation and communicate roles.|Win regardless of conduct.|Exclude opposing viewpoints.|Leaders coordinate and respect participants.`,
health:`
Health literacy|Health literacy involves finding, understanding and evaluating health information for appropriate decisions.|A class compares public agency information with an anonymous message.|The source and evidence help assess credibility.
What helps evaluate a health claim?|Source and evidence|Number of exclamation marks|Popularity alone|Source quality and evidence matter.
What should a student use for a personal health decision?|Appropriate qualified support|A class quiz diagnosis|An anonymous message alone|Personal concerns require qualified context.
Water and sanitation|Safe water, sanitation and hygiene are important environmental conditions for health.|A diagram connects water access, sanitation facilities and hygiene education.|These are related community health supports.
Which is a sanitation facility?|An appropriately maintained toilet|A sports score sheet|A poster frame|Sanitation includes facilities managing human waste safely.
Why maintain water and sanitation facilities?|To support hygiene and public health.|To guarantee no illness.|To replace every health service.|Maintenance supports reliable hygiene.
Communicable disease concepts|Communicable diseases can spread between people or through other routes depending on the agent.|A lesson diagram contrasts person-to-person spread and contaminated food pathways.|Routes differ; not every disease spreads in the same way.
Are all diseases communicable?|No|Yes, always|Only if a classmate says so|Some conditions do not transmit between people.
What determines an appropriate prevention approach?|The specific disease and qualified guidance|A random rumour|One universal method|Different transmission routes need suitable measures.
Noncommunicable disease concepts|Noncommunicable diseases are generally not transmitted from person to person and may have multiple influences.|A conceptual chart distinguishes disease categories without diagnosing anyone.|Classification helps organise health information.
Which statement is accurate?|Noncommunicable diseases generally do not spread person to person.|All illnesses spread by touch.|A classroom chart diagnoses patients.|The classification concerns transmission, not diagnosis.
Why avoid attributing illness to one personal choice?|Health conditions can have multiple influences.|All conditions have the same cause.|Health has no influences.|Biological, environmental and social factors may interact.
Health services and trusted support|Health services include qualified professionals and organisations providing appropriate information and care.|A school directory lists the designated adult support contact and local health service.|Knowing appropriate contacts can help people seek support.
What is an appropriate response to a personal health concern?|Seek a trusted adult and qualified health professional.|Ask a classmate to prescribe treatment.|Rely on an unverified advertisement.|Qualified support can consider the actual concern.
Why keep a support directory current?|Contact details can change.|Every contact is permanent.|Names are never useful.|Current information helps people reach appropriate services.
Respectful mental health awareness|Mental health is part of wellbeing; respectful language and supportive relationships matter.|A fictional learner listens to a classmate and encourages trusted adult support without making a diagnosis.|Listening and appropriate referral can support a respectful response.
Which approach is respectful?|Listen without mocking and encourage trusted support.|Label a person with a diagnosis.|Share private information publicly.|Respect and appropriate support protect dignity.
What should a classmate avoid?|Diagnosing another person|Listening kindly|Respecting privacy|Diagnosis requires qualified assessment.
Health data interpretation|Rates and counts need context, including population, time and definition.|Fictional school survey: 20 of 100 responses report access to a facility.|The proportion is 20 percent among surveyed responses.
What is 15 of 60 as a percentage?|25%|15%|40%|15 divided by 60 times 100 is 25.
What does the fictional survey establish?|The responses of that sample|Every school in the country|Individual medical diagnoses|Limited samples cannot establish population-wide claims.
Community health communication|Health communication should be accurate, clear, accessible and respectful.|A fictional school notice provides a date, responsible contact and source for a hygiene session.|Specific information helps readers understand and verify the notice.
Which information improves a notice?|An identifiable source and contact|An unsupported promise|A private student diagnosis|Source and contact improve traceability.
Why use clear language?|To make information easier to understand.|To hide the purpose.|To prevent questions.|Accessible communication supports comprehension.
Evaluating health projects|Evaluation compares agreed objectives with relevant evidence and recognises limits.|A fictional hygiene education project records attendance and participant feedback.|Those measures describe reach and reported experience, not proof of medical outcomes.
Which measure documents reach?|Number of attendees|Colour of the poster alone|An invented cure rate|Attendance indicates participation.
Can attendance alone prove improved health outcomes?|No|Yes, always|Only if attendance is high|Outcome claims need appropriate evidence.`,
food:`
Food science and nutrients|Foods contain different nutrients and other components; nutrients serve varied roles in the body.|A food science table groups carbohydrates, proteins, fats, vitamins, minerals and water by broad functions.|Grouping helps describe food composition without recommending a personal diet.
Which is a nutrient category?|Protein|Packaging|Price|Protein is a nutrient category.
What does a food composition table describe?|Components present in foods|A person's required diet|A restaurant's seating plan|Composition data describe the food, not an individual prescription.
Food hygiene|Food hygiene reduces contamination risks through suitable handling, clean surroundings and safe food systems.|A classroom chart shows separate areas for raw and prepared foods.|Separation helps reduce transfer of contaminants.
Why separate raw and prepared foods?|To reduce cross-contamination|To change the food's colour|To make all food sterile|Separation reduces opportunities for transfer.
Which practice supports food hygiene?|Handwashing with soap and water|Using visibly dirty equipment|Ignoring storage instructions|Clean hands support hygienic handling.
Food groups and diversity|Food group frameworks classify foods by shared characteristics; cultures use varied foods and preparation methods.|A class groups beans, grains, vegetables and fruit as examples in a food study chart.|Classification is for learning, not ranking foods or prescribing intake.
Why can food classifications vary?|Frameworks and cultural contexts differ.|All cultures eat identical meals.|Food composition never differs.|Groups are educational models with varying definitions.
What is an appropriate classroom objective?|Describe food characteristics respectfully.|Judge learners by their bodies.|Prescribe a restrictive diet.|Food literacy should not stigmatise people or prescribe diets.
Food labels|Labels may provide ingredients, allergen information, storage instructions and other required details depending on rules.|A fictional label lists ingredients and a storage instruction.|Labels help consumers locate product information.
Where might ingredient information be found?|On the product label|Only in a sports timetable|Only in an unrelated advertisement|Labels commonly provide ingredient information.
What should a person with a specific food allergy concern do?|Seek qualified guidance and follow their established safety plan.|Rely on a classroom guessing exercise.|Ignore ingredient information.|Allergy concerns require appropriate individual guidance.
Food preservation concepts|Preservation uses controlled conditions or processing to slow spoilage or improve storage stability.|A chart compares refrigeration, drying and sealed packaging as general concepts.|Each method has limits and requires appropriate safety standards.
What is a general purpose of preservation?|Slow deterioration under suitable conditions.|Guarantee food lasts forever.|Make every food identical.|Preservation aims to manage deterioration, not eliminate every risk.
Why follow verified storage instructions?|Different foods have different safety requirements.|Every food stores in the same way.|A label always predicts exact spoilage timing.|Appropriate guidance depends on the product.
Food quality and sensory description|Sensory description records characteristics such as colour, aroma and texture; it does not alone establish safety.|A hypothetical food sample is described as smooth and pale.|These descriptors concern appearance and texture, not contamination testing.
Which is a texture descriptor?|Smooth|Kilogram|Invoice|Smooth describes a surface or mouthfeel.
Can appearance alone prove that food is safe?|No|Yes, always|Only if colours are bright|Some contamination is not visible.
Food processing concepts|Food processing changes raw materials through controlled activities to create or preserve products.|A paper flow diagram shows grain received, processed and packaged.|A flow diagram communicates the conceptual stages, not a production recipe.
What does a process diagram show?|Ordered stages of an activity|Every worker's private information|Only a product's price|It shows how stages connect.
Why include quality checks in a process plan?|To review whether specified requirements are met.|To ensure no records are kept.|To replace all supervision.|Checks support process control.
Food budgeting|A classroom food budget estimates prices and quantities in a fictional purchasing plan.|Fictional list: beans ₦500, tomatoes ₦300, rice ₦700; total ₦1500.|Adding stated costs gives the total, not a dietary recommendation.
A fictional list contains items costing ₦400, ₦250 and ₦350. Find total.|₦1000|₦650|₦1100|400+250+350=1000.
Why record the date of a price estimate?|Prices may change over time.|Prices never change.|Dates determine nutrient content.|Date context helps interpret estimates.
Food systems and sustainability|Food systems connect production, transport, storage, sale and use with environmental and social considerations.|A class traces a fictional produce shipment from farm to market.|Each stage can affect resources, access and waste.
Which is a food system stage?|Transport to a market|A geometry proof alone|An unrelated film title|Transport connects production and consumers.
What can a sustainability review consider?|Resource use and avoidable waste|Only the logo colour|No environmental factors|The system uses resources and may create waste.`,
'visual-arts':`
Visual elements and value|Value describes the lightness or darkness of a colour or tone.|A grayscale study orders five shades from dark to light.|Changing value can create contrast and suggest form.
Which term describes lightness or darkness?|Value|Tempo|Dialogue|Value concerns tonal lightness or darkness.
What can a contrast of light and dark help create?|Visual emphasis|An exact audio recording|A legal contract|Tonal contrast can guide attention.
Balance and symmetry|Balance concerns distribution of visual weight; symmetry is one possible way to achieve it.|Two matching circles are placed on either side of a central axis.|The mirrored arrangement demonstrates approximate bilateral symmetry.
What does bilateral symmetry involve?|Correspondence across an axis|Random unrelated placement|No visual elements|Mirrored correspondence characterises bilateral symmetry.
Must every balanced composition be symmetrical?|No|Yes, always|Only if it has colour|Asymmetrical compositions can also feel balanced.
Positive and negative space|Positive space is occupied by a subject; negative space surrounds or lies between subjects.|A dark circle appears on a light background.|The circle is the positive shape and the surrounding field is negative space.
In a drawing of a vase on an empty background, what is commonly negative space?|The surrounding background|The vase itself|The title of the drawing|Negative space surrounds the subject.
Why consider negative space?|It shapes the visual relationships.|It removes all meaning.|It sets the market price.|Negative space contributes to composition.
Perspective concepts|Linear perspective uses converging lines and scale changes to represent depth on a flat surface.|A road sketch shows its parallel edges appearing to converge at a vanishing point.|Perspective uses projected appearance rather than actual convergence in the depicted world.
What is a vanishing point?|The apparent convergence point of receding parallel lines.|The centre of every object.|A pigment colour.|A vanishing point represents apparent recession.
Do the actual parallel road edges have to meet?|No|Yes, always|Only in a picture frame|The apparent convergence is a projection effect.
Drawing observation|Observational drawing examines relative proportions, shapes, positions and tones.|A class studies a simple geometric still life and compares relative heights.|Observation helps represent relationships rather than relying on guesses.
Which observation helps establish proportion?|Relative size of the objects|The artist's favourite song|The price of the paper|Proportion compares sizes.
Why compare shapes before adding detail?|To establish the main relationships.|To guarantee a perfect drawing.|To avoid observing the subject.|Large relationships organise the drawing.
Art media and processes|Art media are materials used to create work; each has distinctive properties and limitations.|A class compares paper collage, graphite and a digital drawing on the basis of their typical effects.|Choice of medium depends on the design intention and suitable resources.
Which is an art medium?|Graphite|A timetable|A market invoice|Graphite can be used to make marks.
Why choose a particular medium?|Its effects and properties suit the intention.|Every medium is identical.|Only the cost determines quality.|Media offer different visual possibilities.
Graphic communication|Graphic design arranges images, text and visual hierarchy to communicate information to an audience.|An original library poster gives its main message the largest type and places details beneath.|Hierarchy helps readers identify important information.
What is a visual hierarchy?|An arrangement indicating relative importance|A random jumble of words|A list of unrelated prices|Hierarchy guides attention.
Why check legibility?|Readers need to understand the information.|Only decorative marks matter.|Text must be unreadable.|Readable text supports communication.
Art history and interpretation|Art history studies objects and practices in context, using evidence about makers, communities and periods.|A class compares public descriptions of artworks made in different contexts.|Differences can reflect purpose, materials or historical circumstances.
What helps interpret a historical artwork?|Documented context and visual evidence|An invented biography|The assumption that all artists agree|Evidence supports contextual understanding.
Why respect attribution?|It identifies creators and sources where known.|It guarantees every interpretation.|It removes cultural context.|Attribution recognises the origin of work.
Portfolio evaluation|A portfolio documents original work, research, revisions and reflection.|A fictional student includes an initial sketch, revised design and explanation of changes.|The sequence demonstrates development and decisions.
Which item shows design development?|Initial and revised sketches with reflection|A copied work claimed as original|An unrelated grocery receipt|Comparing revisions shows development.
What is a useful review criterion?|How well the work meets the brief|The artist's body shape|A random score without criteria|Evidence-based criteria connect decisions to the intended purpose.`,
'home-management':`
Household resources|Household resources include time, money, skills, materials and shared facilities.|A fictional household plan lists available time and materials for a task.|Resource awareness supports planning without assuming everyone has the same resources.
Which is a household resource?|Time|A fictional planet|A punctuation mark|Time is a resource that can be planned.
Why identify available resources?|To plan realistic activities.|To assume resources are unlimited.|To remove all priorities.|Planning depends on what is available.
Time planning|A schedule organises activities, responsibilities and time while allowing flexibility.|A paper schedule allocates a fictional reading period and shared household task.|The schedule supports coordination, not rigid control of people's time.
Which item helps a schedule?|A stated time and responsibility|An unrelated slogan|A hidden obligation|Clear timing and roles guide coordination.
Why allow flexibility?|Unexpected needs may arise.|Every day is always identical.|Plans never need review.|Flexible plans can respond to changing needs.
Household safety awareness|Household safety concerns identifying hazards and seeking appropriate help.|A learner notices a damaged electrical fitting and reports it without touching it.|Reporting allows a qualified adult to arrange assessment.
What is appropriate after noticing damaged electrical equipment?|Avoid handling it and inform a responsible adult.|Open it without supervision.|Ignore the concern.|Potential hazards require qualified attention.
Why identify hazards?|To reduce avoidable risk.|To guarantee no accident can ever occur.|To replace all professional help.|Recognition supports appropriate risk management.
Household budgeting|A budget records anticipated resources and expenses for a stated period.|Fictional budget: ₦6000 available, ₦4000 planned expenses; ₦2000 remains.|Subtract planned expenses from stated resources.
A fictional budget has ₦9000 available and ₦6500 planned expenses. Find remainder.|₦2500|₦3500|₦15500|9000−6500=2500.
What does a planned budget represent?|An estimate for a period|Guaranteed exact future expenses|A personal investment recommendation|A budget is a planning estimate.
Consumer information|Consumer information helps people compare goods and services using relevant facts and terms.|A fictional household compares package quantities and stated prices.|Comparable information supports reasoned choices.
Which detail helps compare packaged goods?|Quantity and stated price|Only package colour|The seller's unrelated hobby|Quantity and price help establish comparable information.
Why review purchase terms?|To understand conditions and obligations.|To guarantee every product works forever.|To avoid reading information.|Terms may affect a purchase.
Textile and household care labels|Care labels state product-specific information that helps users understand appropriate care.|A class reads fictional labels for two household fabrics.|Different materials may have different care requirements.
What should guide care for a particular textile?|The relevant care label and suitable guidance|A random rule for all textiles|The unrelated colour of a room|Product-specific information supports suitable care.
Why can care requirements differ?|Materials and construction vary.|All textiles are identical.|Every label is decorative.|Material properties differ.
Shared responsibilities|Household responsibilities can be distributed according to age, ability, availability and agreement.|A fictional household discusses appropriate roles without assigning them by gender.|Fair distribution considers participants and circumstances.
Which principle supports fair responsibilities?|Consider ability, availability and agreement.|Assign everything by stereotype.|Ignore individual needs.|Fairness requires attention to people's circumstances.
Why communicate about roles?|To clarify expectations.|To create secret obligations.|To guarantee no disagreement.|Communication supports coordination.
Household records|Household records organise relevant documents and should protect personal information.|A fictional record tracks a purchase amount and date without sharing identities publicly.|Records help review information while protecting privacy.
Which detail supports a purchase record?|Date and amount|A posted password|A private medical history unrelated to purchase|Relevant details help track the transaction.
How should sensitive household information be handled?|Protected from unauthorised access|Published to strangers|Shared without purpose|Privacy supports responsible record keeping.
Resource conservation|Resource conservation concerns reducing avoidable waste and using available resources responsibly.|A fictional household compares two paper plans with different amounts of discarded material.|The review identifies opportunities to reduce waste within practical constraints.
Which is a resource conservation objective?|Reduce avoidable waste.|Use all supplies unnecessarily.|Remove all planning.|Conservation considers efficient and responsible use.
Why evaluate a conservation plan?|To compare expected and observed results.|To guarantee perfect outcomes.|To ignore changing conditions.|Review helps identify opportunities and limitations.`,
marketing:`
Marketing concepts|Marketing identifies needs, develops and communicates value, and connects offerings with intended audiences.|A fictional stationery service studies student preferences before planning its product information.|Understanding an audience helps shape relevant communication.
What is an aim of marketing?|Connect offerings with relevant customer needs.|Guarantee every person purchases.|Conceal all product information.|Marketing concerns audience needs and value.
Which should marketing avoid?|Misleading claims|Truthful descriptions|Clear information|Misleading claims undermine trust.
Market segmentation|Market segmentation groups potential customers by relevant shared characteristics or needs.|A fictional book service distinguishes learners seeking textbooks from those seeking storybooks.|Different needs may inform different offerings.
What is market segmentation?|Grouping potential customers by relevant characteristics|Adding all sales without categories|Choosing a logo colour alone|Segmentation identifies meaningful groups.
Why avoid stereotypes when segmenting?|People within groups can have different needs.|Every group is identical.|Evidence is unnecessary.|Actual evidence is better than assumptions.
Market research|Market research collects and evaluates information about customer needs, demand and alternatives.|A fictional shop uses a short voluntary survey and documents its small sample.|The survey provides limited evidence about respondents.
What is a market research method?|A voluntary survey|An invented statistic|A secret password|Surveys can collect relevant information.
What is a limitation of a survey of ten customers?|It may not represent all customers.|It proves every buyer agrees.|It can never contain useful evidence.|Small samples have limited generalisability.
Product and positioning|Product positioning concerns how an offering is presented relative to alternatives for an intended audience.|A fictional notebook service emphasises refillable pages and clear product information.|Positioning communicates a relevant distinction, not a guarantee of sales.
What is positioning?|Presenting a relevant distinction to an audience|Hiding product information|Changing all customers' preferences by force|Positioning helps communicate relative value.
What should support a claimed product feature?|Accurate evidence|An invented testimonial|An unrelated image|Claims should be verifiable.
Price and customer value|Price is an amount charged; perceived value depends on benefits, costs and customer circumstances.|A fictional shop compares two notebooks with different page counts and stated prices.|Prices and relevant characteristics help customers compare alternatives.
A fictional product costs ₦500 per unit. What is the price of three units?|₦1500|₦1000|₦2000|500×3=1500.
Is the lowest price always perceived as the greatest value?|No|Yes, in every situation|Only if the price is hidden|Customers may consider multiple factors.
Distribution channels|Distribution channels help an offering reach customers through appropriate intermediaries or direct routes.|A paper diagram shows producer, retailer and customer.|A retailer can help connect a producer's offering with buyers.
Which is a distribution channel example?|Producer through retailer to customer|An unrelated weather chart|A hidden claim|Channels describe routes to customers.
What can influence channel choice?|Customer access and product requirements|Only the owner's favourite colour|No practical considerations|Distribution depends on the offering and audience.
Marketing communication|Marketing communication explains offerings through appropriate channels and truthful messages.|An original fictional school book notice states its scope, price and contact process.|Clear factual details support informed decisions.
Which supports trustworthy communication?|Accurate price and product information|Fake urgency|Invented customer reviews|Truthful information supports informed choice.
Why adapt communication for an audience?|Audiences may have different needs and access.|Every audience is identical.|Clear communication is unnecessary.|Audience understanding guides meaningful communication.
Marketing metrics|Metrics such as enquiries, reach and conversion need defined measures and periods.|Fictional campaign: 10 purchases from 50 recorded enquiries, conversion 20 percent.|The rate divides purchases by enquiries for the stated set.
A fictional campaign records 12 purchases from 60 enquiries. Find conversion rate.|20%|12%|50%|12÷60×100=20.
Why define the denominator?|Different denominators change the meaning of a rate.|Rates always mean the same thing.|No numbers are required.|The denominator identifies the reference group.
Marketing ethics and review|Ethical marketing respects accuracy, privacy and appropriate treatment of audiences; review checks outcomes against goals.|A fictional campaign uses consent-based feedback and reports results without personal details.|A responsible review uses relevant measures and protects information.
What should a marketing review compare?|Stated goals and relevant evidence|Invented outcomes|Private data published without consent|Review compares actual evidence with intended goals.
Which practice respects audience privacy?|Use appropriately authorised information.|Publish private contact lists.|Collect unnecessary personal information.|Responsible data use respects privacy and purpose.`
};
const terms=['First Term','Second Term','Third Term'];
export const wellbeingArtsTermEntries=Object.freeze(Object.entries(rows).flatMap(([subjectId,raw])=>{
 const lines=raw.trim().split('\n').map(line=>line.split('|'));
 const levels=schoolLevels.filter(level=>subjectOfferings[level].some(s=>s.id===subjectId));
 if(lines.length!==levels.length*9)throw Error('Invalid phase 20 sequence '+subjectId);
 return Array.from({length:levels.length*3},(_,index)=>{
  const [topic,concept,board,example]=lines[index*3],checks=lines.slice(index*3+1,index*3+3);
  if(lines[index*3].length!==4||checks.some(q=>q.length!==5))throw Error('Invalid phase 20 row '+subjectId+' '+index);
  const level=levels[Math.floor(index/3)],term=terms[index%3],subject=subjectOfferings[level].find(s=>s.id===subjectId).name,id='p20-'+level.toLowerCase()+'-'+subjectId+'-'+(index%3+1);
  const questions=checks.map(([prompt,answer,d1,d2,feedback],i)=>{
   const correct=(index+i)%3,options=[d1,d2];options.splice(correct,0,answer);
   return {id:id+'-q'+(i+1),lessonId:id,prompt,options,correct,feedback};
  });
  const lesson=prepareLesson({id,product:'school',level,subject,topic,
   steps:[{title:'Understand '+topic,board:topic,explanation:concept,example},{title:'Worked example',board,explanation:example,example},{title:'Review the concept',board:concept,explanation:concept,example}],
   summary:concept,questions:[{aliases:['Explain '+topic],board:topic,text:concept},{aliases:[checks[0][0]],board:checks[0][0],text:checks[0][4]}]});
  return Object.freeze({term,lesson,questions:Object.freeze(questions)});
 });
}));
