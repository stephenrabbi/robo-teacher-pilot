import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
// Written vocabulary and context drafts. Native-speaker review and local voice
// pronunciation validation remain required. No pronunciation audio is bundled.
// Individual common phrases are corroborated by the Nigeria-at-a-Glance booklet
// (Nigerian Embassy, The Hague, p.108) and KAS Small Dictionary of Nigerian Languages.
// These are standalone lessons within the registry's single language-choice slot.
const records={
 Yoruba:[
 ['JSS1','Morning greeting','Ẹ káàárọ̀','A respectful morning greeting. The Ẹ form can address an elder or multiple people.','Morning at school','Greet a teacher respectfully in the morning.','What does Ẹ káàárọ̀ mean?','Good morning.'],
 ['JSS2','Expressing thanks','Mo dúpẹ́','This phrase expresses gratitude. Written tone marks help distinguish Yoruba words.','After receiving help','A learner receiving help can express thanks with Mo dúpẹ́.','What does Mo dúpẹ́ mean?','Thank you, or I am grateful.'],
 ['JSS3','Making a polite request','Jọ̀wọ́','This word means please. Context and respectful forms of address matter.','Borrowing a book','Use a polite request rather than demanding someone’s book.','What does Jọ̀wọ́ mean?','Please.'],
 ['SS1','Greetings and context','Báwo ni?','This is a question about how someone is. Choose a greeting suited to the listener and situation.','Meeting a friend','The greeting can begin a friendly conversation.','What does Báwo ni mean?','How are you?'],
 ['SS2','Asking about price','Èló ni èyí?','A practical question asking the price of an item. This is written vocabulary practice.','At a fictional market','Point to an item and ask its price politely; no actual purchase is required.','What does Èló ni èyí mean?','How much is this?'],
 ['SS3','Saying goodbye','Ó dàbọ̀','A common farewell. Dialogue typically includes an opening, main exchange and closing.','End a visit','Use a suitable farewell when the conversation finishes.','What does Ó dàbọ̀ mean?','Goodbye.']
 ],
 Igbo:[
 ['JSS1','Morning greeting','Ụtụtụ ọma','A morning greeting meaning good morning. Spelling and tone should be reviewed with an Igbo teacher.','Morning at school','Identify an appropriate written greeting in a morning scenario.','What does Ụtụtụ ọma mean?','Good morning.'],
 ['JSS2','Expressing thanks','Daalụ','A common expression of gratitude. Forms and pronunciation may vary by region.','After receiving assistance','Use a written expression of thanks when someone helps.','What does Daalụ mean?','Thank you.'],
 ['JSS3','Making a polite request','Biko','A word used to make a polite request. Respectful communication also depends on context.','Asking for a book','Choose Biko in a written request rather than a demand.','What does Biko mean?','Please.'],
 ['SS1','Greeting someone','Kedu?','A common conversational greeting or question about how someone is. Context and dialect matter.','Greeting a friend','A written dialogue may start with Kedu?','What is Kedu used for?','Greeting someone or asking how they are.'],
 ['SS2','Asking about price','Ego ole bụ nke a?','This question asks how much an item costs. It is useful in a market dialogue.','Fictional market conversation','Identify the price question and discuss an appropriate response with a teacher.','What does Ego ole bụ nke a mean?','How much is this?'],
 ['SS3','Expressing uncertainty','Amaghị m','This phrase communicates that the speaker does not know. Asking for clarification is appropriate.','Reading comprehension','If a character has no answer, identify the phrase expressing lack of knowledge.','What does Amaghị m mean?','I do not know.']
 ],
 Hausa:[
 ['JSS1','Morning greeting','Ina kwana?','A common morning greeting, used to ask how someone spent the night.','Morning conversation','Recognise this greeting when a fictional dialogue begins in the morning.','What does Ina kwana mean?','It is a morning greeting.'],
 ['JSS2','Expressing gratitude','Na gode','This means thank you. Context determines other possible expressions.','After receiving assistance','Identify Na gode as the expression of thanks.','What does Na gode mean?','Thank you.'],
 ['JSS3','Polite requests','Don Allah','This expression is commonly used to say please. It can make a request respectful.','Asking for assistance','Choose a polite expression when requesting help.','What does Don Allah mean in a request?','Please.'],
 ['SS1','Greeting and wellbeing','Kana lafiya? • Kina lafiya?','These forms ask about wellbeing, with kana commonly addressing a male and kina a female.','Written conversation','Choose the form appropriate to the fictional addressee.','What does Kana lafiya ask?','Are you well?'],
 ['SS2','Asking the price','Nawa ne wannan?','This question asks how much this is. No financial transaction is needed for the exercise.','Market vocabulary','Recognise the question as a request for a price.','What does Nawa ne wannan mean?','How much is this?'],
 ['SS3','Expressing uncertainty','Ban sani ba','This means I do not know. Identify the phrase in a conversation where the speaker lacks information.','A question without an answer','A fictional character can respond honestly with Ban sani ba.','What does Ban sani ba mean?','I do not know.']
 ]
};
export const nigerianLanguageSamples=Object.freeze(Object.entries(records).flatMap(([language,items])=>items.map(([level,topic,board,explanation,application,example,question,answer])=>prepareLesson({
 id:'p14-'+level.toLowerCase()+'-'+language.toLowerCase(),product:'school',level,subject:language,topic:language+': '+topic,
 steps:[{title:'Written vocabulary',board,explanation,example},{title:'Use in context',board:application,explanation:example,example}],
 summary:language+' written vocabulary draft: '+explanation,questions:[{aliases:[question],board,text:answer}]
}))));
