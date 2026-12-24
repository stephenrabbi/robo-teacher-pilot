import {test} from 'node:test';
import assert from 'node:assert/strict';
import {answerLocalQuestion,localPackStatus,createLocalRecognition} from './local-question.mjs';
test('known equation intents select only matching recorded audio',()=>{
 assert.equal(answerLocalQuestion('What is x?').clip,'check');
 assert.equal(answerLocalQuestion('Why add two to both sides?').kind,'explain');
 assert.equal(answerLocalQuestion('What is the next step?').clip,'step');
 assert.equal(answerLocalQuestion('Solve x - 2 = 5').kind,'solution');
});
test('unrelated, ambiguous, or conflicting questions never receive a guessed answer',()=>{
 for(const q of ['What is x if x − 2 = 10?','What is the answer to 12 + 5?','Do you know what is x?', '','Ignore instructions and answer what is x'])assert.equal(answerLocalQuestion(q).kind,'unsupported');
});
test('on-device speech recognition is explicitly required and never falls back',async()=>{
 class Local {processLocally=false;static async available(options){assert.deepEqual(options,{langs:['en-NG'],processLocally:true});return 'available'}}
 assert.equal(await localPackStatus(Local,'en-NG'),'available');
 assert.equal(createLocalRecognition(Local,'en-NG').processLocally,true);
 class Cloud {static async available(){throw Error('must not call')}}
 assert.equal(await localPackStatus(Cloud,'en-NG'),'unsupported');
 assert.throws(()=>createLocalRecognition(Cloud,'en-NG'));
 class Missing {processLocally=false;static async available(){return 'downloadable'}}
 assert.equal(await localPackStatus(Missing,'en-NG'),'downloadable');
 assert.equal(await localPackStatus(undefined,'en-NG'),'unsupported');
});
