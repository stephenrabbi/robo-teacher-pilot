import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
import {schoolLevels,subjectOfferings} from './subject-registry.mjs';
// Original, proposed term placements. These are conceptual lessons, not practical
// trade instructions, official schemes of work, or religious observance guidance.
const rows={
agriculture:`
Agricultural production|Agriculture includes growing crops and raising animals for useful products.|A fictional farm grows maize and keeps goats for sale.
Soil texture|Soil texture describes the relative proportions of sand, silt and clay particles.|Two soil samples have differing proportions of fine clay and coarse sand.
Crop classification|Crops can be grouped by use, growth habit or botanical characteristics.|A class groups maize as a cereal and cowpea as a legume.
Farm records|Farm records document inputs, outputs and activities for planning and review.|A farmer records 30 harvested baskets and 12 sold baskets.
Soil conservation|Soil conservation aims to protect soil against loss and degradation.|A map shows ground cover protecting soil from rainfall impact.
Crop rotation|Crop rotation involves planned changes of crops over successive growing seasons.|A paper farm plan alternates maize and cowpea across seasons.
Agricultural marketing|Marketing connects agricultural products with buyers and considers quality, demand and distribution.|A cooperative compares buyer requirements for different grades of produce.
Farm budgeting|A farm budget estimates expected costs and receipts for a specified activity.|A fictional budget shows ₦8000 for materials and ₦12000 in expected receipts.
Sustainable agriculture|Sustainable agriculture considers long-term productivity alongside environmental and social effects.|Students compare plans by their soil protection, resource use and future productivity.`,
business:`
Occupations|An occupation is a type of work through which people contribute goods or services.|A class compares the roles of a carpenter, teacher and shopkeeper.
Goods and services|Goods are tangible products while services are activities performed for others.|A shop sells notebooks; a tutor offers a lesson.
Office functions|Offices organise information, communication and administrative tasks.|A fictional school office keeps attendance records and sends notices.
Business documents|Business documents record and communicate transaction details.|A receipt is retained as evidence that a purchase was paid for.
Bookkeeping|Bookkeeping records financial transactions systematically.|A class keeps a fictional cash record of receipts and payments.
Consumer awareness|Consumer awareness includes checking product information and understanding purchase terms.|A shopper compares the stated quantities and prices on two labels.
Stock records|Stock records track quantities received, issued and held.|A stationery shop records opening stock and items sold.
Simple profit and loss|Profit occurs when revenue exceeds total relevant costs; a loss is the reverse.|A fictional shop sells goods for ₦9000 after spending ₦6000 on all relevant costs, leaving ₦3000 profit.
Enterprise planning|An enterprise plan describes a product or service, intended customers, resources and expected costs.|A student proposes a fictional school stationery service with a list of resources and customer needs.`,
citizenship:`
Community membership|A community brings people together through shared places, interests or relationships.|Pupils belong to a school community and participate in shared activities.
Respectful communication|Respectful communication listens to others and expresses disagreement without insults.|Two class members discuss different ideas and take turns speaking.
Shared responsibilities|Shared responsibilities help members maintain common spaces and activities.|A class agrees on fair duties for keeping its reading corner organised.
Diversity|Diversity includes differences in languages, traditions, perspectives and experiences.|Students hear greetings used by families with different language backgrounds.
Conflict resolution|Peaceful conflict resolution uses dialogue, listening and agreed fair solutions.|Two groups agree to share time in a classroom after discussing a timetable.
Public property|Public property is held for public use or benefit under applicable arrangements.|Students protect a community library book so others can use it.
Rights and responsibilities|Rights protect important freedoms and interests; responsibilities concern duties toward others and society.|A school discussion considers fair treatment alongside respect for classmates.
Civic participation|Civic participation involves lawful engagement in community and public affairs.|Young people contribute ideas during a school community meeting.
Information literacy|Information literacy includes checking sources, evidence and context before sharing claims.|A pupil compares a public notice against an official announcement.
Cultural heritage|Cultural heritage includes inherited objects, places, knowledge and traditions with significance to communities.|A class studies an authorised museum display about local crafts.
Constitutional citizenship|Citizenship is a legal relationship with a state; its acquisition and rights depend on applicable law.|Students distinguish a legal citizenship status from membership of a school club.
National identity and diversity|A shared national identity can coexist with multiple cultural and linguistic identities.|A class discusses Nigerian national symbols while respecting local traditions.
Civic institutions|Civic institutions organise public functions and community participation.|A fictional community directs a service concern to the institution responsible.
Accountability|Accountability involves explaining decisions and accepting appropriate review of actions.|A school committee publishes a summary of approved spending for members.
Heritage preservation|Heritage preservation protects valued records, places and traditions with community participation.|A museum documents an exhibit without removing objects from an unauthorised site.
Inclusive participation|Inclusive participation seeks to reduce barriers so different people can contribute.|A meeting provides accessible materials and multiple ways to give feedback.
Public-interest dialogue|Public-interest dialogue uses evidence and respectful discussion to examine shared issues.|Participants compare proposed improvements to a public reading space.
Civic project evaluation|Evaluation compares a civic project's objectives, activities and evidence of results.|A fictional reading campaign compares attendance records with its original goal.`,
crs:`
Bible as a collection|Christians regard the Bible as scripture; its books include multiple literary forms.|A class identifies narrative, poetry and letters as different literary forms.
Creation narratives|Biblical creation narratives address origins and humanity's relationship with creation within Christian traditions.|A reader distinguishes the religious meaning of a creation narrative from a laboratory report.
Care for others|Christian ethical teaching often emphasises compassion and care for neighbours.|A fictional pupil helps a new classmate find the library.
Covenant|In biblical studies, covenant refers to a solemn relationship or agreement described in scripture.|A study chart uses the concept of covenant to compare biblical accounts.
Prophets|Biblical prophets are figures associated with conveying messages understood as divine within the tradition.|A class distinguishes the role of a prophet from that of a merchant.
Wisdom literature|Biblical wisdom literature explores questions of conduct, experience and good judgement.|Students classify a proverb-like passage by its emphasis on practical reflection.
Gospels|The four canonical Gospels concern the life and teachings of Jesus in Christian scripture.|A student identifies Matthew, Mark, Luke and John as Gospel books.
Parables|Parables are stories used to communicate teachings through familiar situations.|A teacher explains the literary role of a short illustrative story in Gospel study.
Early Christian communities|The New Testament describes early Christian communities and their activities.|A class studies how an account of a gathering illustrates communal life.
Biblical interpretation|Interpretation considers literary form, historical context and the traditions through which a text is read.|Students compare the context of a narrative with that of a letter.
Teachings on reconciliation|Reconciliation concerns restoring relationships and is a recurring theme in Christian ethics.|A fictional disagreement is resolved through acknowledgement and agreed repair.
Service and leadership|Christian traditions often discuss leadership in relation to service and responsibility.|A classroom discussion contrasts serving a community with seeking status alone.
Christian worship traditions|Christian worship practices differ across denominations and communities.|Students describe differences in worship formats without ranking their validity.
Church history|Church history examines the development of Christian communities, institutions and traditions over time.|A timeline records the development of different Christian communities.
Ethical reasoning|Ethical reasoning examines values and reasons when considering choices.|A class explores honesty in reporting a fictional school transaction.
Christianity in Nigeria|Christian communities in Nigeria include diverse denominations, histories and local practices.|A student compares two public historical descriptions of different communities.
Ecumenical dialogue|Ecumenical dialogue involves communication and cooperation among Christian traditions.|Different denominations participate in a shared community discussion.
Religion and society|Religious studies can examine how beliefs, institutions and communities interact with social life.|Students compare publicly documented charitable activities without judging personal belief.`,
islam:`
Quran in Islamic studies|Muslims regard the Quran as revelation; it is central to Islamic belief and scholarship.|A class identifies the Quran as Islam's central scripture.
Hadith|Hadith are reports concerning the words, actions or approvals attributed to Prophet Muhammad.|A student distinguishes a hadith report from a general history textbook.
Compassion and conduct|Islamic ethical traditions emphasise compassion, honesty and responsible conduct.|A fictional learner returns a lost item rather than keeping it.
Five pillars|The Five Pillars are commonly described as foundational acts of Islamic faith and practice.|A student identifies the term used for the familiar framework of five foundational acts.
Zakat as a concept|Zakat is an obligation of giving in Islamic tradition, subject to specific rules and scholarly interpretation.|A class discusses obligatory giving as a religious concept rather than calculating a personal obligation.
Islamic community|Ummah commonly refers to the Muslim community, which includes diverse peoples and cultures.|Students recognise that Muslims live in many countries and speak different languages.
Hijrah|Hijrah refers in Islamic history to the migration of Prophet Muhammad and followers from Mecca to Medina.|A historical timeline labels the migration in 622 CE.
Islamic scholarship|Islamic scholarship includes study of scripture, law, language, history and other fields.|A class compares different areas of scholarly study.
Peaceful relations|Islamic ethical discussions include justice, neighbourly conduct and peaceful relations.|A fictional group resolves a disagreement through respectful dialogue.
Quranic studies|Quranic studies examine the text, its language, interpretation and related disciplines.|A student distinguishes studying the context of a passage from merely naming its location.
Hadith scholarship|Hadith scholarship includes methods for evaluating the transmission and content of reports.|Students compare the idea of documenting sources with unsupported attribution.
Islamic ethical reasoning|Islamic ethical reasoning considers principles, context and scholarly traditions when discussing conduct.|A fictional case of honesty in trade is discussed with attention to reasons and context.
Mosque and community|Mosques serve as places of worship and may also support education and community activities.|A public community description notes a mosque's educational activities.
Islamic history|Islamic history studies Muslim societies and institutions across different regions and periods.|A timeline compares developments in different places without assuming uniformity.
Charity and social responsibility|Islamic traditions discuss both obligatory and voluntary forms of charitable giving.|A class distinguishes the concept of social support from private commercial exchange.
Islam in Nigeria|Muslim communities in Nigeria have diverse historical, linguistic and scholarly traditions.|A pupil examines two public historical accounts of Muslim communities in Nigeria.
Interfaith dialogue|Interfaith dialogue involves respectful communication across religious traditions.|Students discuss shared civic concerns without being asked to adopt another belief.
Religion and public life|Religious studies examine how faith communities relate to social institutions and public concerns.|A class studies documented educational and charitable initiatives in different communities.`,
solar:`
Solar energy|Solar energy is energy from sunlight.|A class identifies sunlight as the energy source in a picture of a solar panel.
Photovoltaic cells|Photovoltaic cells convert light energy directly into electrical energy.|A labelled diagram shows light reaching a PV cell and electrical output.
Electrical safety awareness|Electrical equipment can present shock and fire hazards even when it appears inactive.|A learner notices damaged equipment and informs a qualified adult without touching it.
Energy and power|Power measures the rate of energy transfer; energy accumulates over time.|A paper exercise shows 10 W used for 2 hours equals 20 Wh.
Solar module labels|A module label provides rated characteristics under specified test conditions.|Students compare two example nameplates without handling equipment.
Shading effects|Shading can reduce photovoltaic output, with effects depending on system design.|A diagram compares an unobstructed panel and one partially under a tree shadow.
System components|A PV system may include modules, conversion equipment, controls and optional storage.|A paper block diagram identifies the separate functions of generation and conversion.
Weather and output|Sunlight intensity and operating conditions influence PV output.|A fictional output chart shows different readings on clear and cloudy days.
Maintenance records|Maintenance records document observations, inspections and qualified service work.|A sample log notes a damaged enclosure reported for professional assessment.
Rated versus actual output|A rated output is measured under specified conditions; actual output depends on operating conditions.|A fictional 100 W rating is compared with a recorded 65 W observation.
Energy demand estimates|Energy demand can be estimated from rated power and assumed operating time.|A paper example totals two 5 W lamps used for 3 hours each as 30 Wh.
Storage concepts|Energy storage can retain energy for later use within its design limits.|A block diagram shows stored energy available after sunlight decreases.
Inverter concepts|An inverter changes direct current into alternating current for suitable loads.|A non-operational diagram labels DC input and AC output.
System efficiency|Efficiency compares useful output energy with input energy using consistent units.|A paper problem gives 80 Wh useful output from 100 Wh input, or 80 percent.
Safety signage|Safety signage communicates hazards and restrictions to people near equipment.|A learner identifies a warning sign and stays outside a restricted area.
Energy monitoring|Monitoring tracks energy-related measurements over time to identify patterns.|A fictional daily generation graph shows a lower value on a cloudy day.
Environmental considerations|PV system planning considers material use, placement, lifecycle and end-of-life handling.|A class compares hypothetical projects using lifecycle and location criteria.
Conceptual system review|A conceptual review checks whether a paper design meets stated needs and flags issues for qualified assessment.|Students compare an illustrative demand chart with assumed generation and identify missing information.`,
fashion:`
Textiles|Textiles are materials made from fibres, yarns or fabrics.|A classroom illustration shows cotton fabric and synthetic fabric as textile examples.
Garment types|Garments can be classified by purpose, construction or design.|A class groups fictional clothing sketches into school, sports and ceremonial wear.
Design and colour|Design uses visual elements such as colour, line and form to communicate an intended appearance.|Two paper garment sketches use different colour arrangements.
Fabric properties|Fabrics differ in properties such as flexibility, texture and absorbency.|Students compare written descriptions of a flexible fabric and a stiff one.
Measurement concepts|Garment measurements describe dimensions using consistent units.|A fictional paper pattern lists a length of 40 cm and width of 25 cm.
Pattern symbols|Pattern diagrams use symbols to communicate design and assembly information.|A non-operational pattern illustration labels grain direction and reference marks.
Design briefs|A design brief identifies purpose, audience and constraints.|A fictional brief specifies a comfortable school garment and a colour preference.
Sizing and fit|Sizing systems relate garment dimensions to intended fit and differ by context.|A paper chart compares two garment sizes without collecting learner body data.
Textile care labels|Care labels convey information about appropriate textile care.|A class identifies a care label as a source of garment-care information.
Garment construction vocabulary|Construction terminology describes features such as seams, hems and closures.|A labelled drawing identifies a hem as a garment edge finish.
Technical sketches|Technical sketches describe garment features visually for communication.|A flat drawing labels pockets and collar shape.
Material estimation|Material estimation uses draft dimensions and allowances to plan resources.|A paper estimate combines two fictional fabric lengths of 1 m and 0.5 m.
Design balance|Balance concerns the visual distribution of elements within a design.|A class compares symmetrical and deliberately asymmetrical drawings.
Quality criteria|Garment quality may be evaluated against documented fit, appearance and construction criteria.|A paper review checks whether a sketch meets its stated design brief.
Cost estimation|A cost estimate lists anticipated material, labour and other relevant costs.|A fictional design budget adds ₦2000 materials and ₦1000 labour.
Waste reduction|Waste reduction seeks to use resources thoughtfully and minimise discarded material.|Students compare two hypothetical layouts by unused paper area.
Product presentation|Product presentation communicates design features accurately to an intended audience.|A fictional catalogue describes fabric type and garment purpose without false claims.
Design portfolio|A portfolio collects work and evidence of design decisions for review.|A class assembles sketches, briefs and written reflections in a paper portfolio.`,
livestock:`
Livestock species|Livestock includes domesticated animals kept for agricultural purposes.|A chart groups cattle, goats and poultry as examples.
Animal products|Livestock can provide products including eggs, milk, fibre and other outputs depending on species.|A class matches poultry with eggs in a conceptual chart.
Animal welfare|Animal welfare considers animals' health, comfort and ability to meet behavioural needs.|A learner reports an observed welfare concern to a responsible adult.
Housing concepts|Livestock housing should be considered in relation to species, welfare and environmental conditions.|A paper comparison considers shelter and space without constructing a pen.
Animal nutrition concepts|Animals need suitable nutrients and access to clean water; specific diets depend on species and health.|A pupil identifies water and appropriate feed as general needs, not a feeding prescription.
Record keeping|Livestock records track events and observations for responsible management.|A fictional record lists animal counts on two dates.
Biosecurity awareness|Biosecurity aims to reduce the introduction and spread of disease.|A class identifies a restricted farm area and respects its access rules.
Animal health observation|Changes in animal behaviour or appearance can indicate a need for expert assessment.|A learner observes an animal behaving unusually from a safe distance and reports it.
Livestock production systems|Livestock systems vary by species, environment and management arrangements.|A paper chart compares two hypothetical systems by space and resources.
Breeds and characteristics|Breeds may have distinctive inherited characteristics, with variation within breeds.|Students compare descriptions of two breeds in a reference table.
Growth records|Growth records document changes over time for professional assessment and planning.|A fictional chart shows recorded masses on three dates.
Animal reproduction concepts|Reproduction produces offspring and differs by species.|A class compares the terms birth and hatching using diagrams.
Farm welfare assessment|A welfare assessment considers multiple indicators rather than a single observation.|A fictional report examines water availability and shelter observations.
Production economics|Production economics examines inputs, outputs and costs in an agricultural activity.|A paper record shows fictional expenditure and revenue over a period.
Environmental effects|Livestock production can affect land, water and other environmental resources.|Students compare hypothetical farms by water use and waste management plans.
Traceability|Traceability links products or animals with relevant records through a supply chain.|A fictional batch record connects collection and delivery information.
Livestock markets|Livestock markets connect producers and buyers under relevant quality and welfare requirements.|A class compares fictional buyer requirements using a written table.
Farm planning review|A livestock plan review considers resources, welfare, costs and expert advice.|Students identify missing welfare information in a hypothetical plan.`,
beauty:`
Personal grooming concepts|Grooming refers to care of personal appearance and hygiene.|A class discusses tidy presentation without judging someone's natural features.
Hair diversity|Hair varies naturally in texture, appearance and structure.|A diagram presents several hair textures without assigning superiority.
Salon roles|Salon roles include customer communication, administration and appropriately trained services.|A fictional salon chart distinguishes reception from professional service work.
Hygiene awareness|Hygiene awareness includes recognising contamination risks and following trained supervision.|A learner reports visibly soiled equipment and does not share it.
Client preferences|Client preferences should be understood through respectful communication and consent.|A fictional customer describes a hairstyle preference and is listened to.
Visual design|Visual design uses shape, colour and proportion to plan an appearance.|Students compare two original paper hairstyle sketches.
Skin awareness|Skin varies across people and may react differently to products or conditions.|A student recognises that a skin concern should be referred to a qualified health professional.
Product labels|Labels communicate ingredients, directions and warnings; they do not establish suitability for everyone.|A classroom exercise identifies the warning section on a fictional product label.
Professional boundaries|Professional boundaries protect consent, dignity and privacy.|A fictional worker asks permission before sharing a client image.
Service records|Service records can document appointments and agreed details while protecting personal information.|A sample appointment record uses fictional data only.
Colour theory concepts|Colour theory describes relationships between colours in visual design.|A paper colour wheel illustrates neighbouring hues.
Safety and referral|Recognising limits and referring concerns to qualified professionals supports safety.|A learner reports an adverse reaction for professional attention rather than attempting treatment.
Workplace organisation|Workplace organisation concerns arranging tasks and resources to support responsible service.|A paper salon plan separates reception and restricted storage.
Customer communication|Customer communication should set realistic expectations and clarify requested service.|A fictional receptionist explains that a trained professional must assess suitability.
Quality feedback|Quality feedback compares service experience with agreed expectations.|A fictional feedback form asks about communication and timeliness.
Privacy in service|Privacy means protecting personal details and images from unauthorised use.|A worker declines to publish a fictional customer photograph without permission.
Service costing|Service costing estimates resources and relevant costs for a planned service.|A fictional budget adds room costs and administrative time.
Professional development|Professional development involves ongoing learning and appropriate qualifications.|A student compares hypothetical training plans by their supervised learning and safety content.`,
repairs:`
Computer hardware|Hardware consists of physical computer components.|A labelled diagram identifies a keyboard, display and storage device.
Input and output|Input devices send data to a computer; output devices present results.|A chart identifies a keyboard as input and a display as output.
Device safety awareness|Damaged electronics and batteries may present hazards requiring qualified attention.|A learner notices a swollen battery, avoids handling it and alerts a responsible adult.
Storage concepts|Storage retains data for later access, subject to the device's characteristics.|A class compares a fictional storage capacity of 64 GB with 128 GB.
Operating systems|An operating system manages computer resources and supports applications.|A diagram places the operating system between hardware and applications.
Device documentation|Device documentation describes specifications, limitations and approved support information.|A pupil identifies model information on a fictional documentation sheet.
Fault descriptions|A fault description records symptoms and context without assuming a cause.|A fictional service note says a device display did not light, without asserting a diagnosis.
Data privacy|Data privacy requires protecting personal information and obtaining appropriate authorisation.|A fictional technician refuses to browse a customer's personal messages.
Repair service roles|Qualified repair work requires appropriate skills, resources and safety procedures.|A classroom discussion identifies why damaged equipment is referred to a trained technician.
Component functions|Computer components have distinct functions within a system.|A diagram describes the processor as executing instructions and memory as holding active data.
Network concepts|Networks connect devices to exchange information through defined protocols.|A paper diagram shows two computers connected through network equipment.
Battery awareness|Device batteries store energy and may become hazardous when damaged.|A student recognises a damaged battery as a matter for qualified handling.
Troubleshooting logic|Conceptual troubleshooting compares symptoms and possible causes before drawing conclusions.|A written case lists several possible explanations for a display fault without testing equipment.
Service authorisation|Service authorisation defines the scope of work agreed with a device owner.|A fictional intake form records consent for an inspection only.
Parts compatibility|Compatibility depends on documented device and component specifications.|A paper comparison notes different fictional connector specifications without attempting installation.
Electronic waste|Electronic waste should be managed through suitable collection and recycling channels.|A class discusses authorised disposal rather than dismantling discarded devices.
Service quality records|Quality records document authorised work and observations for accountability.|A fictional report distinguishes observed results from unverified claims.
Repair business planning|A repair business plan considers trained staff, safety, privacy and service costs.|A classroom case evaluates whether a fictional business has adequate qualified supervision.`,
horticulture:`
Horticultural crops|Horticulture encompasses areas such as fruit, vegetable and ornamental plant production.|A class groups mango, tomato and ornamental flowers in a crop chart.
Plant structures|Plant structures include roots, stems and leaves, with functions that vary among plants.|A diagram identifies roots as structures associated with water and mineral uptake.
Growing conditions|Plant growth depends on factors such as light, temperature, water and nutrients.|A paper comparison describes two plants growing under different light conditions.
Seed and germination concepts|Germination is the beginning of growth from a seed under suitable conditions.|A diagram shows emergence of a young root in a fictional seed sequence.
Crop records|Crop records document observations, dates and quantities.|A fictional garden log records two dates and plant heights.
Water resource awareness|Water management considers plant needs, availability and resource conservation.|Students compare hypothetical plans using estimated water quantities.
Plant health observations|Visible changes in plants may have multiple causes and need appropriate assessment.|A learner notes yellow leaves without assuming a particular cause.
Horticultural planning|A horticultural plan considers intended crops, site, resources and seasonal conditions.|A paper garden layout labels paths and proposed crop areas.
Harvest records|Harvest records track quantities and dates for planning and review.|A fictional record totals 5 kg and 7 kg harvested as 12 kg.
Plant propagation concepts|Propagation refers to producing new plants through sexual or asexual means.|A diagram contrasts seeds with vegetative propagation conceptually.
Soil and growing media|Growing media differ in structure, water-holding capacity and other properties.|Students compare written descriptions of two media without mixing chemicals.
Pollination concepts|Pollination transfers pollen to the appropriate receptive structure in flowering plants.|A labelled illustration shows pollen transfer between flower structures.
Crop quality|Crop quality may be described using relevant criteria such as appearance and maturity.|A fictional buyer provides written grade criteria for produce.
Postharvest concepts|Postharvest activities concern handling and preservation after crops are harvested.|A supply-chain diagram labels harvest, storage and distribution stages.
Biodiversity and gardens|Biodiversity concerns variation among living organisms and can be considered in garden planning.|A paper plan compares areas with one plant species and several species.
Production estimates|Production estimates use stated assumptions about area and expected yield.|An illustrative estimate multiplies 4 square metres by 2 kg per square metre to obtain 8 kg.
Horticultural enterprise|A horticultural enterprise connects planned production with resources and buyer needs.|A fictional project considers customer demand, input costs and staff roles.
Sustainability review|A sustainability review considers long-term resources, biodiversity and environmental effects.|Students compare fictional garden plans by water use and habitat considerations.`
};
const terms=['First Term','Second Term','Third Term'];
export const practicalTermEntries=Object.freeze(Object.entries(rows).flatMap(([subjectId,raw])=>{
 const items=raw.trim().split('\n').map(line=>line.split('|'));
 const levels=schoolLevels.filter(level=>subjectOfferings[level].some(s=>s.id===subjectId));
 if(items.length!==levels.length*3||items.some(r=>r.length!==3))throw Error('Invalid phase 18 plan: '+subjectId);
 return items.map(([topic,explanation,example],index)=>{
  const level=levels[Math.floor(index/3)],term=terms[index%3];
  const subject=subjectOfferings[level].find(s=>s.id===subjectId).name;
  const id='p18-'+level.toLowerCase()+'-'+subjectId+'-'+(index%3+1);
  const checks=[
   ['Which concept matches this definition?',explanation,topic,items[(index+1)%items.length][0],items[(index+2)%items.length][0],explanation],
   ['Which concept does this example illustrate?',example,topic,items[(index+3)%items.length][0],items[(index+4)%items.length][0],topic+': '+explanation]
  ];
  const questions=checks.map(([prompt,context,answer,d1,d2,feedback],i)=>{
   const correct=(index+i)%3,options=[d1,d2];options.splice(correct,0,answer);
   return {id:id+'-q'+(i+1),lessonId:id,prompt,context,options,correct,feedback};
  });
  const lesson=prepareLesson({id,product:'school',level,subject,topic,
   steps:[{title:'Understand '+topic,board:topic,explanation,example},{title:'Apply the concept',board:example,explanation:example,example}],
   summary:explanation,questions:[{aliases:['What is '+topic+'?'],board:topic,text:explanation}]});
  return Object.freeze({term,lesson,questions:Object.freeze(questions)});
 });
}));
