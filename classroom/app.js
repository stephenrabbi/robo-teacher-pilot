const welcome=document.getElementById('welcome');
let subjectClassroom=null;
let subjectRecording=false;
let subjectMathsLanguage=null;
let subjectTeachingLanguage=null;
const classroom=document.getElementById('classroom');
let teacherPresenceActivity='';
/* Treat onboarding and the classroom as distinct screens, not sections of a
   scrolling landing page. Preserve existing tutor/session state. */
function enterClassroomView(){
  welcome.classList.add('hidden');
  classroom.classList.remove('hidden');
  document.body.classList.add('classroom-view-active');
  window.scrollTo({top:0,left:0,behavior:'instant'});
}
function leaveClassroomView(){
  subjectClassroom?.reset();
  classroom.classList.add('hidden');
  welcome.classList.remove('hidden');
  document.body.classList.remove('classroom-view-active');
  window.scrollTo({top:0,left:0,behavior:'instant'});
}

const start=document.getElementById('startLearning');
const subjectsButton=document.getElementById('subjectsButton');
const subjectLearning=document.getElementById('subjectLearning');
const resumeLearningButton=document.getElementById('resumeLearning');
const founderPanel=document.getElementById('founderPanel');
const hearFounderButton=document.getElementById('hearFounder');
const learnerNickname=document.getElementById('learnerNickname');
const learnerCode=document.getElementById('learnerCode');
const generateLearnerCode=document.getElementById('generateLearnerCode');
const learnerClass=document.getElementById('learnerClass');
const onboardingError=document.getElementById('onboardingError');
const learnerIdentity=document.getElementById('learnerIdentity');
const showTeacherLogin=document.getElementById('showTeacherLogin');
const teacherLogin=document.getElementById('teacherLogin');
const teacherAccessKey=document.getElementById('teacherAccessKey');
const openTeacherDashboardButton=document.getElementById('openTeacherDashboard');
const teacherLoginError=document.getElementById('teacherLoginError');
const changeLearnerButton=document.getElementById('changeLearner');
const toggle=document.getElementById('toggleTeacher');
const teacherPanel=document.getElementById('teacherPanel');
const readAnswerButton=document.getElementById('readAnswer');
const handsFreeToggle=document.getElementById('handsFreeToggle');
const handsFreeHeard=document.getElementById('handsFreeHeard');
const teacherSpeed=document.getElementById('teacherSpeed');
const teacherVolume=document.getElementById('teacherVolume');
const voiceHelpToggle=document.getElementById('voiceHelpToggle');
const handsFreeHelp=document.getElementById('handsFreeHelp');
const handsFreeHelpTitle=document.getElementById('handsFreeHelpTitle');
const handsFreeHelpList=document.getElementById('handsFreeHelpList');
const handsFreeAutoResume=document.getElementById('handsFreeAutoResume');
if(handsFreeAutoResume)handsFreeAutoResume.checked=false;
const teacherVoiceStatus=document.getElementById('teacherVoiceStatus');
const learningStatus=document.getElementById('learningStatus');
const form=document.getElementById('chatForm');
const question=document.getElementById('question');
const messages=document.getElementById('messages');
const sendButton=form.querySelector('.send');
const uploadButton=document.getElementById('uploadButton');
const cameraButton=document.getElementById('cameraButton');
const imageUpload=document.getElementById('imageUpload');
const cameraCapture=document.getElementById('cameraCapture');
const micButton=document.getElementById('micButton');
const simplifyButton=document.getElementById('simplifyButton');
const understandingButton=document.getElementById('understandingButton');
const visualButton=document.getElementById('visualButton');
const visualArea=document.getElementById('visualArea');
const visualTitle=document.getElementById('visualTitle');
const visualGraphic=document.getElementById('visualGraphic');
const visualCaption=document.getElementById('visualCaption');
const closeVisualButton=document.getElementById('closeVisual');
const mediaButton=document.getElementById('mediaButton');
const mediaArea=document.getElementById('mediaArea');
const mediaTitle=document.getElementById('mediaTitle');
const mediaFrame=document.getElementById('mediaFrame');
const mediaReplay=document.getElementById('mediaReplay');
const mediaSource=document.getElementById('mediaSource');
const closeMediaButton=document.getElementById('closeMedia');
const understandingArea=document.getElementById('understandingArea');
const understandingQuestion=document.getElementById('understandingQuestion');
const understandingForm=document.getElementById('understandingForm');
const understandingChoices=document.getElementById('understandingChoices');
const understandingFeedback=document.getElementById('understandingFeedback');
const closeUnderstandingButton=document.getElementById('closeUnderstanding');
const teachingCanvas=document.getElementById('canvas');
const canvasEmpty=document.getElementById('canvasEmpty');
const canvasWork=document.getElementById('canvasWork');
const problemPreview=document.getElementById('problemPreview');
const canvasStatus=document.getElementById('canvasStatus');
const canvasAnswer=document.getElementById('canvasAnswer');
const lessonDirector=document.getElementById('lessonDirector');
const lessonStepLabel=document.getElementById('lessonStepLabel');
const lessonStepTrack=document.getElementById('lessonStepTrack');
const previousLessonStep=document.getElementById('previousLessonStep');
const nextLessonStep=document.getElementById('nextLessonStep');
const replayLessonStep=document.getElementById('replayLessonStep');
const askLessonQuestion=document.getElementById('askLessonQuestion');
const lessonPauseNotice=document.getElementById('lessonPauseNotice');
const returnToLesson=document.getElementById('returnToLesson');
const endLesson=document.getElementById('endLesson');
const teachingStageMode=document.getElementById('teachingStageMode');
const autoTeachToggle=document.getElementById('autoTeachToggle');
const lessonChoreographyHint=document.getElementById('lessonChoreographyHint');
const teachingMemoryStatus=document.getElementById('teachingMemoryStatus');
const showStepVisual=document.getElementById('showStepVisual');
const watchStepExample=document.getElementById('watchStepExample');
const checkStepUnderstanding=document.getElementById('checkStepUnderstanding');
const canvasVoiceAvatar=document.getElementById('canvasVoiceAvatar');
const canvasVoiceAvatarStatus=canvasVoiceAvatar.querySelector('span');
const whiteboardButton=document.getElementById('whiteboardButton');
const whiteboardArea=document.getElementById('whiteboardArea');
const whiteboard=document.getElementById('whiteboard');
const penTool=document.getElementById('penTool');
const eraserTool=document.getElementById('eraserTool');
const clearBoardButton=document.getElementById('clearBoard');
const closeBoardButton=document.getElementById('closeBoard');
const submitBoardButton=document.getElementById('submitBoard');
const backToWhiteboard=document.getElementById('backToWhiteboard');
const language=document.getElementById('language');
const languageButton=document.getElementById('languageButton');
const chatButton=document.getElementById('chatButton');
const practiceButton=document.getElementById('practiceButton');
const practiceArea=document.getElementById('practiceArea');
const practiceSetup=document.getElementById('practiceSetup');
const practiceQuestion=document.getElementById('practiceQuestion');
const practiceClass=document.getElementById('practiceClass');
const practiceTerm=document.getElementById('practiceTerm');
const practiceClassSummary=document.getElementById('practiceClassSummary');
const practiceTopic=document.getElementById('practiceTopic');
const practiceDifficulty=document.getElementById('practiceDifficulty');
const practiceCount=document.getElementById('practiceCount');
const startPracticeButton=document.getElementById('startPractice');
const startDiagnosticButton=document.getElementById('startDiagnostic');
const practiceProgress=document.getElementById('practiceProgress');
const practiceScore=document.getElementById('practiceScore');
const practiceContext=document.getElementById('practiceContext');
const practicePrompt=document.getElementById('practicePrompt');
const practiceForm=document.getElementById('practiceForm');
const practiceAnswer=document.getElementById('practiceAnswer');
const showHintButton=document.getElementById('showHint');
const nextPracticeButton=document.getElementById('nextPractice');
const closePracticeButton=document.getElementById('closePractice');
const practiceFeedback=document.getElementById('practiceFeedback');
const practiceResults=document.getElementById('practiceResults');
const resultPercentage=document.getElementById('resultPercentage');
const resultScore=document.getElementById('resultScore');
const resultRecommendation=document.getElementById('resultRecommendation');
const missedReview=document.getElementById('missedReview');
const practiceAgainButton=document.getElementById('practiceAgain');
const changePracticeTopicButton=document.getElementById('changePracticeTopic');
const exitPracticeResultsButton=document.getElementById('exitPracticeResults');
const viewProgressFromResults=document.getElementById('viewProgressFromResults');
const progressButton=document.getElementById('progressButton');
const dailyPlanButton=document.getElementById('dailyPlanButton');
const dailyPlanArea=document.getElementById('dailyPlanArea');
const dailyPlanLoading=document.getElementById('dailyPlanLoading');
const dailyPlanList=document.getElementById('dailyPlanList');
const dailyPlanError=document.getElementById('dailyPlanError');
const closeDailyPlan=document.getElementById('closeDailyPlan');
const bookmarkLessonButton=document.getElementById('bookmarkLesson');
const myLessonsButton=document.getElementById('myLessonsButton');
const myLessonsArea=document.getElementById('myLessonsArea');
const myLessonsList=document.getElementById('myLessonsList');
const myLessonsEmpty=document.getElementById('myLessonsEmpty');
const closeMyLessonsButton=document.getElementById('closeMyLessons');
const lessonSearch=document.getElementById('lessonSearch');
const lessonFilter=document.getElementById('lessonFilter');
lessonFilter.add(new Option('Mastered','mastered'));lessonFilter.add(new Option('Needs review','review'));lessonFilter.add(new Option('Due now','due'));
const lessonRecommendation=document.getElementById('lessonRecommendation');
const lessonRecommendationTitle=document.getElementById('lessonRecommendationTitle');
const lessonRecommendationReason=document.getElementById('lessonRecommendationReason');
const reviseRecommended=document.getElementById('reviseRecommended');
const lessonLibrary=document.getElementById('lessonLibrary');
const revisionPanel=document.getElementById('revisionPanel');
const revisionTitle=document.getElementById('revisionTitle');
const revisionProgress=document.getElementById('revisionProgress');
const revisionRecap=document.getElementById('revisionRecap');
const revisionForm=document.getElementById('revisionForm');
const revisionQuestion=document.getElementById('revisionQuestion');
const revisionChoices=document.getElementById('revisionChoices');
const revisionSubmit=document.getElementById('revisionSubmit');
const revisionFeedback=document.getElementById('revisionFeedback');
const revisionResult=document.getElementById('revisionResult');
const revisionNext=document.getElementById('revisionNext');
const closeRevision=document.getElementById('closeRevision');
const progressArea=document.getElementById('progressArea');
const progressLoading=document.getElementById('progressLoading');
const progressEmpty=document.getElementById('progressEmpty');
const progressDashboard=document.getElementById('progressDashboard');
const closeProgressButton=document.getElementById('closeProgress');
const emptyStartPractice=document.getElementById('emptyStartPractice');
const progressSessions=document.getElementById('progressSessions');
const progressQuestions=document.getElementById('progressQuestions');
const progressAverage=document.getElementById('progressAverage');
const progressStrongest=document.getElementById('progressStrongest');
const progressRecommendation=document.getElementById('progressRecommendation');
const weeklySessions=document.getElementById('weeklySessions');
const weeklyQuestions=document.getElementById('weeklyQuestions');
const weeklyScore=document.getElementById('weeklyScore');
const weeklyImprovement=document.getElementById('weeklyImprovement');
const weeklyStrongest=document.getElementById('weeklyStrongest');
const weeklyFocus=document.getElementById('weeklyFocus');
const weeklyNextAction=document.getElementById('weeklyNextAction');
const practiceRecommendation=document.getElementById('practiceRecommendation');
const learningPath=document.getElementById('learningPath');
const progressTopics=document.getElementById('progressTopics');
const recentSessions=document.getElementById('recentSessions');
const progressStorageNotice=document.getElementById('progressStorageNotice');
const teacherDashboardButton=document.getElementById('teacherDashboardButton');
const teacherDashboard=document.getElementById('teacherDashboard');
const teacherDashboardContent=document.getElementById('teacherDashboardContent');
const closeTeacherDashboard=document.getElementById('closeTeacherDashboard');
const teacherClass=document.getElementById('teacherClass');
const downloadTeacherReport=document.getElementById('downloadTeacherReport');
const manageLearnerCodes=document.getElementById('manageLearnerCodes');
const learnerCodeManager=document.getElementById('learnerCodeManager');
const learnerCodeGenerator=document.getElementById('learnerCodeGenerator');
const learnerCodePrefix=document.getElementById('learnerCodePrefix');
const learnerCodeCount=document.getElementById('learnerCodeCount');
const learnerCodeManagerStatus=document.getElementById('learnerCodeManagerStatus');
const learnerCodeRoster=document.getElementById('learnerCodeRoster');
const printLearnerCodes=document.getElementById('printLearnerCodes');
const downloadLearnerCodes=document.getElementById('downloadLearnerCodes');
const closeLearnerCodes=document.getElementById('closeLearnerCodes');
const openQaChecklist=document.getElementById('openQaChecklist');
const qaChecklist=document.getElementById('qaChecklist');
const qaChecklistItems=document.getElementById('qaChecklistItems');
const qaCompleted=document.getElementById('qaCompleted');
const qaPassed=document.getElementById('qaPassed');
const qaBlockers=document.getElementById('qaBlockers');
const qaReleaseStatus=document.getElementById('qaReleaseStatus');
const downloadQaReport=document.getElementById('downloadQaReport');
const closeQaChecklist=document.getElementById('closeQaChecklist');
const showDeviceTimings=document.getElementById('showDeviceTimings');
const deviceTimingOutput=document.getElementById('deviceTimingOutput');
let currentPractice=null;
let currentPracticeSummary=null;
let practiceMode='practice';
let currentProgress=null;
let currentRevision=null;
let sessionToken=null;
let previewUrl=null;
let mediaRecorder=null;
let micStream=null;
let recordedChunks=[];
let teacherSpeechController=null;
let teacherSpeechRequest=0;
let teacherPlaybackCompletion=null;
let teacherAudioContext=null;
let teacherAudioAnalyser=null;
let teacherAudioGain=null;
const teacherAudioSources=new Set();
let activeMathsNarration=null;
const mathsNarrationCheckpoints=new Map();
const recordedVoiceCheckpoints=new WeakSet();
const founderAudioSources=new Set();
let teacherStreamComplete=false;
let founderStreamComplete=false;
let teacherSpeechPaused=false;
let teacherSpeechPace=['slower','normal','faster'].includes(localStorage.getItem('roboTeacherSpeechPace'))?localStorage.getItem('roboTeacherSpeechPace'):'normal';
let teacherVolumeLevel=['mute','low','normal','high'].includes(localStorage.getItem('roboTeacherVolume'))?localStorage.getItem('roboTeacherVolume'):'normal';
let lastAudibleTeacherVolume=teacherVolumeLevel==='mute'?'normal':teacherVolumeLevel;
let founderSpeechController=null;
let founderSpeechRequest=0;
let avatarMotionFrame=null;
let activeAvatarRig=null;
let avatarEnergy=0;
let showVoiceAnswerAvatar=false;
let currentLesson=null;
const lessonHistory=[];
let lessonInterruption=null;
let pendingChatRecovery=null;
let savedClassroomSnapshot=null;
const teachingStage={mode:'lesson',checkpoint:null,lesson:null};
const lessonController=window.RoboTeacherLessonController.createLessonController();
let classroomModeRevision=0;
// Recommendations remain visible, but the learner decides when to open a
// visual, example, or check. Automatic mode changes were disorienting and
// could hide the explanation before it had been read.
const lessonChoreography={enabled:false,visited:new Set(),timer:null};
let learnerMemoryId='';
let adaptiveMemory={replays:0,simplifications:0,questions:0,correct:0,incorrect:0};
const pitchVoiceDemo=new URLSearchParams(window.location.search).get('pitchVoice')==='1';
const handsFree={enabled:false,recognition:null,processing:false,restartTimer:null,restartAttempts:0,lastError:'',startedAt:0,hasStarted:false,listening:false,phraseTimer:null,phraseBuffer:'',bufferConfidence:0,pending:'',lastPhrase:'',lastAt:0,armedUntil:0,bargeInAt:0,ignorePauseUntil:0,resumeOffer:null};
let languageSwitchRequest=0;
let teacherAudioKeepAlive=null;
let understandingCheckId=null;
let mediaReplayPlayer=null;
let currentWorkedExample=null;
let drawing=false;
let drawingTool='pen';
let boardHasInk=false;
let teacherDashboardAccessKey='';
let currentTeacherDashboard=null;
const boardContext=whiteboard.getContext('2d');
const qaChecks={
  'Learner journey':['Fresh onboarding opens','Class selection controls curriculum','Returning nickname restores progress','Change learner clears the visible session'],
  'Diagnostic assessment':['JSS1 term diagnostic completes','JSS2 term diagnostic completes','JSS3 term diagnostic completes','Topic scores and recommendation are correct','Diagnostic result restores after a new session'],
  'Practice and personalisation':['Questions do not repeat or freeze','Correct and incorrect feedback explains the answer','Auto difficulty moves up after two strong sessions','Auto difficulty moves down after two low sessions','Continue Learning opens the recommended topic'],
  'Language and voice':['English voice input and reply work','Yorùbá input, numbers and reply work','Igbo input and reply work','Hausa input and reply work','Language switches during Practice','Audio pauses and continues from the same place','Voice questions receive automatic spoken answers'],
  'Progress and Teacher View':['Practice result saves to Google Sheets','Diagnostic saves to its separate worksheet','Weekly learner summary is correct','Teacher class selector and trends are correct','Diagnostic class aggregates contain no identities','Practice and QA CSV reports download'],
  'Devices':['Android Chrome works','Desktop Chrome or Edge works','iPhone or Safari checked when available','No clipped controls or horizontal scrolling']
};
const savedLanguage=localStorage.getItem('roboTeacherLanguage');

try{pendingChatRecovery=JSON.parse(sessionStorage.getItem('roboTeacherPendingChat')||'null')}catch(_error){sessionStorage.removeItem('roboTeacherPendingChat')}

// Keep interactive visual controls with the checkpoint for this page session.
const lessonVisualCheckpoints=new WeakMap();
let activeCoordinateGraph=null;

// A checkpoint preserves the exact rendered steps, including translated steps.
// Audio resumes from the start of this step; sample-level playback is separate.
function captureLessonCheckpoint(includeNarration=false){
  if(!currentLesson)return null;
  let checkpoint={text:currentLesson.text,index:currentLesson.index,steps:currentLesson.steps.slice(),step:currentLesson.steps[currentLesson.index]};
  if(typeof teachingStage!=='undefined'&&teachingStage.mode==='example'&&typeof currentWorkedExample!=='undefined'&&currentWorkedExample&&typeof mediaReplayPlayer!=='undefined'){
    const active=mediaReplayPlayer?.getStep?.();
    if(active){const base=teachingStage.checkpoint||checkpoint;checkpoint={...base,steps:base.steps.slice(),step:active.text,example:{...currentWorkedExample,steps:currentWorkedExample.steps.slice(),index:active.index}};}
  }
  if(typeof teachingStage!=='undefined'&&teachingStage.mode==='example'&&typeof mediaReplayPlayer!=='undefined'&&mediaReplayPlayer?.getCheckpoint){
    const video=mediaReplayPlayer.getCheckpoint();
    if(video){const base=teachingStage.checkpoint||checkpoint;checkpoint={...base,steps:base.steps.slice(),video,step:`${base.step}\nVideo paused at ${Math.floor(video.time)} seconds: ${window.RoboTeacherVideos.getTopicVideo(video.id)?.title||'topic video'}`};}
  }
  if(typeof teachingStage!=='undefined'&&teachingStage.mode==='visual'&&!visualArea.classList.contains('hidden')){
    if(activeCoordinateGraph)checkpoint.coordinateGraph=activeCoordinateGraph.checkpoint();
    lessonVisualCheckpoints.set(checkpoint,{
      title:visualTitle.textContent,caption:visualCaption.textContent,kind:visualGraphic.dataset.kind,
      nodes:Array.from(visualGraphic.childNodes),
    });
  }
  if(includeNarration)rememberMathsNarration(checkpoint);
  return checkpoint;
}

function restoreLessonCheckpoint(checkpoint){
  if(!checkpoint)return;
  startLessonDirector(checkpoint.text,checkpoint.index,checkpoint.steps,true);
  if(checkpoint.example&&typeof restoreWorkedExample==='function')restoreWorkedExample(checkpoint.example);
  else if(checkpoint.video&&typeof restoreTopicVideo==='function')restoreTopicVideo(checkpoint.video);
  else if(typeof restoreLessonVisual==='function')restoreLessonVisual(checkpoint);
}

function restoreLessonHistory(snapshot){
  lessonHistory.length=0;lessonInterruption=null;
  const valid=item=>item&&typeof item.text==='string'&&Number.isInteger(item.index)&&item.index>=0&&Array.isArray(item.steps)&&item.steps.length>item.index&&item.steps.every(step=>typeof step==='string');
  for(const item of (Array.isArray(snapshot.lessonHistory)?snapshot.lessonHistory:[]).slice(-20)){
    if(valid(item))lessonHistory.push({...item,steps:item.steps.slice()});
  }
  if(valid(snapshot.lessonInterruption))lessonInterruption={...snapshot.lessonInterruption,steps:snapshot.lessonInterruption.steps.slice()};
  lessonDirector.classList.toggle('lesson-paused',!!lessonInterruption);
}

function isServiceFailureReply(text){
  return /^(?:Lots of students are asking me questions right now,|Sorry, I had a small technical hiccup while working on that\.)/.test(String(text||'').trim());
}

function loadClassroomSnapshot(){
  try{
    const snapshot=JSON.parse(localStorage.getItem('roboTeacherClassroomSnapshot')||'null');
    if(!snapshot||Date.now()-snapshot.savedAt>7*24*60*60*1000||!snapshot.answer||!/^JSS[1-3]$/.test(snapshot.classLevel))throw new Error('expired');
    if(isServiceFailureReply(snapshot.answer))throw new Error('service-error');
    return snapshot;
  }catch(_error){localStorage.removeItem('roboTeacherClassroomSnapshot');return null}
}

function refreshResumeLearning(){savedClassroomSnapshot=loadClassroomSnapshot();resumeLearningButton.classList.toggle('hidden',!savedClassroomSnapshot)}

function saveClassroomSnapshot(){
  const nickname=learnerNickname.value.trim(),answer=currentLesson?.text||canvasAnswer.innerText.trim();
  if(nickname.length<2||!answer)return;
  const checkpoint=captureLessonCheckpoint();
  savedClassroomSnapshot={nickname,learnerCode:learnerCode.value.trim().toUpperCase(),classLevel:learnerClass.value,language:language.value,lessonSteps:currentLesson?.steps?.slice()||null,lessonHistory:lessonHistory.slice(-20),lessonInterruption,workedExample:checkpoint?.example||null,topicVideo:checkpoint?.video||null,coordinateGraph:checkpoint?.coordinateGraph||null,answer,lessonIndex:currentLesson?.index||0,canvasStatus:canvasStatus.textContent,savedAt:Date.now()};
  localStorage.setItem('roboTeacherClassroomSnapshot',JSON.stringify(savedClassroomSnapshot));refreshResumeLearning();
}

function clearClassroomSnapshot(){mathsNarrationCheckpoints.clear();lessonController.begin('idle');lessonHistory.length=0;lessonInterruption=null;currentLesson=null;teachingStage.checkpoint=null;teachingStage.lesson=null;clearPendingChatRecovery();savedClassroomSnapshot=null;localStorage.removeItem('roboTeacherClassroomSnapshot');resumeLearningButton.classList.add('hidden')}

refreshResumeLearning();

function isConnectionFailure(error){
  return !navigator.onLine||error instanceof TypeError||/failed to fetch|networkerror|load failed/i.test(error?.message||'');
}

function savePendingChatRecovery(job){
  pendingChatRecovery={text:job.text,interruptedLesson:job.interruptedLesson,language:job.language};
  sessionStorage.setItem('roboTeacherPendingChat',JSON.stringify(pendingChatRecovery));
}

function clearPendingChatRecovery(){pendingChatRecovery=null;sessionStorage.removeItem('roboTeacherPendingChat')}

function retryPendingChat(){
  if(!pendingChatRecovery||!navigator.onLine||sendButton.disabled||classroom.classList.contains('hidden'))return;
  question.value=pendingChatRecovery.text;setLearningStatus('Connection restored — continuing your question','thinking');
  form.requestSubmit();
}

window.addEventListener('online',()=>setTimeout(retryPendingChat,600));
if(['English','Yoruba','Igbo','Hausa'].includes(savedLanguage))language.value=savedLanguage;
const dashboardCopy={
  English:{sessions:'Sessions',questions:'Questions',overall:'Overall score',strongest:'Strongest topic',next:'Recommended next step',continue:'Continue Learning →',week:'This week',weekStrongest:'Strongest this week',attention:'Needs attention',learners:'Learners',average:'Average',weakest:'Weakest topic',score:'Score',trend:'Trend',noData:'Not enough data',noCompare:'No previous-week comparison',noChange:'No score change',sixWeek:'Six-week performance trend',topicPerformance:'Topic performance'},
  Yoruba:{sessions:'Ìgbà ìdánwò',questions:'Àwọn ìbéèrè',overall:'Àpapọ̀ máàkì',strongest:'Kókó tó dára jù',next:'Ohun tó yẹ kó tẹ̀lé',continue:'Tẹ̀síwájú Kíkọ́ →',week:'Ọ̀sẹ̀ yìí',weekStrongest:'Kókó tó dára jù lọ ọ̀sẹ̀ yìí',attention:'Ohun tó nílò àtúnṣe',learners:'Àwọn akẹ́kọ̀ọ́',average:'Àpapọ̀',weakest:'Kókó tó nílò iṣẹ́ síi',score:'Máàkì',trend:'Bí máàkì ṣe ń lọ',noData:'Kò tíì sí data tó',noCompare:'Kò tíì sí ọ̀sẹ̀ míì láti fi wé e',noChange:'Máàkì kò yí padà',sixWeek:'Bí máàkì ṣe lọ fún ọ̀sẹ̀ mẹ́fà',topicPerformance:'Máàkì àwọn kókó'},
  Igbo:{sessions:'Oge omume',questions:'Ajụjụ',overall:'Akara niile',strongest:'Isiokwu kacha mma',next:'Ihe ị ga-eme ọzọ',continue:'Gaa n’Ihu n’Ịmụ →',week:'Izu a',weekStrongest:'Isiokwu kacha mma n’izu a',attention:'Ihe chọrọ mgbakwunye',learners:'Ụmụ akwụkwọ',average:'Nkezi',weakest:'Isiokwu chọrọ ọrụ ọzọ',score:'Akara',trend:'Mgbanwe akara',noData:'Data ezughị',noCompare:'Enweghị izu gara aga iji tụnyere',noChange:'Akara agbanwebeghị',sixWeek:'Mgbanwe akara izu isii',topicPerformance:'Nsonaazụ isiokwu'},
  Hausa:{sessions:'Zaman atisaye',questions:'Tambayoyi',overall:'Jimillar maki',strongest:'Darasi mafi ƙarfi',next:'Mataki na gaba',continue:'Ci Gaba da Koyo →',week:'Wannan makon',weekStrongest:'Darasi mafi ƙarfi a makon nan',attention:'Abin da ke buƙatar kulawa',learners:'Dalibai',average:'Matsakaici',weakest:'Darasi mai buƙatar ƙarin aiki',score:'Maki',trend:'Canjin maki',noData:'Babu isasshen bayani',noCompare:'Babu makon baya don kwatantawa',noChange:'Maki bai canza ba',sixWeek:'Canjin maki na makonni shida',topicPerformance:'Sakamakon darussa'}
};
const resultCopy={
  English:{score:(correct,total)=>`${correct} out of ${total} correct`,diagnostic:'Diagnostic topic results',review:'Questions to review',perfect:'Perfect score!',perfectNote:'You answered every question correctly. Excellent work!',yourAnswer:'Your answer',noAnswer:'No answer',correctAnswer:'Correct answer',again:'Practise Again',progress:'View Progress',change:'Change Topic',recommended:'Practise Recommended Topic',exit:'Exit Practice'},
  Yoruba:{score:(correct,total)=>`${correct} nínú ${total} ló dáa`,diagnostic:'Àbájáde kókó nínú ìdánwò',review:'Àwọn ìbéèrè láti tún wo',perfect:'Gbogbo rẹ̀ dáa!',perfectNote:'O dáhùn gbogbo ìbéèrè dáadáa. Iṣẹ́ rere!',yourAnswer:'Ìdáhùn rẹ',noAnswer:'Kò sí ìdáhùn',correctAnswer:'Ìdáhùn tó tọ́',again:'Ṣe lẹ́ẹ̀kan sí',progress:'Wo Ìtẹ̀síwájú',change:'Yí Kókó Padà',recommended:'Ṣe Kókó Tí A Dábàá',exit:'Jáde nínú Practice'},
  Igbo:{score:(correct,total)=>`${correct} n’ime ${total} ziri ezi`,diagnostic:'Nsona isiokwu ule',review:'Ajụjụ ị ga-elegharị anya',perfect:'Akara zuru oke!',perfectNote:'Ị zara ajụjụ niile nke ọma. Ezigbo ọrụ!',yourAnswer:'Azịza gị',noAnswer:'Enweghị azịza',correctAnswer:'Azịza ziri ezi',again:'Mee ọzọ',progress:'Lee Ọganihu',change:'Gbanwee Isiokwu',recommended:'Mee Isiokwu A Tụrụ Aro',exit:'Kwidata Practice'},
  Hausa:{score:(correct,total)=>`${correct} cikin ${total} daidai`,diagnostic:'Sakamakon batutuwan gwaji',review:'Tambayoyin da za a sake dubawa',perfect:'Cikakken maki!',perfectNote:'Ka amsa duk tambayoyin daidai. Madalla!',yourAnswer:'Amsarka',noAnswer:'Babu amsa',correctAnswer:'Amsa daidai',again:'Sake Gwaji',progress:'Duba Ci Gaba',change:'Canja Batu',recommended:'Gwada Batun da Aka Ba da Shawara',exit:'Fita daga Practice'}
};
function dcopy(key){return (dashboardCopy[language.value]||dashboardCopy.English)[key]}
const pathCopy={English:{not_started:'Not started',needs_practice:'Needs practice',mastered:'Mastered',recommended:'Recommended next',continue:'Continue →',start:'Start',practise:'Practise',mastery:'mastery',confidence:'confidence',correct:'correct'},Yoruba:{not_started:'Kò tíì bẹ̀rẹ̀',needs_practice:'Ó nílò Practice',mastered:'Ó ti mọ̀ ọ́',recommended:'Èyí ló kàn',continue:'Tẹ̀síwájú →',start:'Bẹ̀rẹ̀',practise:'Ṣe Practice',mastery:'ìmọ̀',confidence:'ìdánilójú',correct:'tó tọ́'},Igbo:{not_started:'Amalitebeghị',needs_practice:'Ọ chọrọ Practice',mastered:'Ọ mụtala ya',recommended:'Ihe na-esote',continue:'Gaa n’ihu →',start:'Bido',practise:'Mee Practice',mastery:'ọmụma',confidence:'ntụkwasị obi',correct:'ziri ezi'},Hausa:{not_started:'Ba a fara ba',needs_practice:'Yana buƙatar Practice',mastered:'An iya shi',recommended:'Mataki na gaba',continue:'Ci gaba →',start:'Fara',practise:'Yi Practice',mastery:'ƙwarewa',confidence:'tabbaci',correct:'daidai'}};
const diagnosticLabels={English:{title:'Diagnostic placement',completed:'Completed tests',learners:'Learners assessed',average:'Average score',focus:'Most common starting topic'},Yoruba:{title:'Ìdánwò ìbẹ̀rẹ̀',completed:'Ìdánwò tó parí',learners:'Akẹ́kọ̀ọ́ tí a yẹ̀wò',average:'Àpapọ̀ máàkì',focus:'Kókó ìbẹ̀rẹ̀ tó wọ́pọ̀'},Igbo:{title:'Nnwale mbido',completed:'Nnwale emechara',learners:'Ụmụ akwụkwọ enyochara',average:'Nkezi akara',focus:'Isiokwu mmalite kacha pụta'},Hausa:{title:'Gwajin farawa',completed:'Gwajin da aka kammala',learners:'Daliban da aka gwada',average:'Matsakaicin maki',focus:'Darasin farawa mafi yawa'}};
function learnerRecommendation(data){
  if(language.value==='English')return data.recommendation;const topic=data.recommended_topic,term=data.recommended_term,level=data.recommended_difficulty;
  if(language.value==='Yoruba')return data.recommendation_reason==='strengthen'?`Tun ${topic} ṣe ní ipele ${level}. Wo gbogbo àlàyé dáadáa.`:`Tẹ̀síwájú pẹ̀lú ${topic} ní ipele ${level}.`;
  if(language.value==='Igbo')return data.recommendation_reason==='strengthen'?`Megharịa ${topic} n’ọkwa ${level}, gụọkwa nkọwa niile.`:`Gaa n’ihu na ${topic} n’ọkwa ${level}.`;
  return data.recommendation_reason==='strengthen'?`Sake yin ${topic} a matakin ${level}, ka duba duk bayanin.`:`Ci gaba da ${topic} a matakin ${level}.`;
}
function weeklyAction(week){
  if(language.value==='English')return week.next_action;const topic=week.focus_topic||'';
  if(language.value==='Yoruba')return !week.sessions?'Ṣe Practice kan kí o lè rí ìmọ̀ràn ọ̀sẹ̀.':week.percentage<50?`Wo àpẹẹrẹ ${topic}, kí o sì ṣe ipele tó rọrùn.`:week.percentage<80?`Tun ${topic} ṣe, kí o sì wo ibi tí o ṣìṣe.`:`O ṣe dáadáa. Gbìyànjú ipele tó kàn ní ${topic}.`;
  if(language.value==='Igbo')return !week.sessions?'Mee otu Practice ka ị nweta ndụmọdụ izu.':week.percentage<50?`Gụọ ihe atụ ${topic}, wee mee ọkwa dị mfe.`:week.percentage<80?`Megharịa ${topic} ma lelee ebe i mejọrọ.`:`Ị mere nke ọma. Gbalịa ọkwa ọzọ na ${topic}.`;
  return !week.sessions?'Yi Practice ɗaya domin samun shawarar mako.':week.percentage<50?`Duba misalan ${topic}, sannan ka yi mataki mai sauƙi.`:week.percentage<80?`Sake yin ${topic}, ka duba kurakuranka.`:`Ka yi kyau. Gwada mataki na gaba a ${topic}.`;
}
function teacherAction(data){
  if(language.value==='English')return data.weekly_summary.action;const week=data.weekly_summary,topic=week.weakest_topic||'';
  if(language.value==='Yoruba')return !week.sessions?'Kò sí Practice lọ́sẹ̀ yìí. Yan ìdánwò tó bá kíláàsì mu.':week.percentage<50?`Tun ${topic} kọ́ pẹ̀lú àpẹẹrẹ, kí o sì fún wọn ní Easy.`:week.percentage<80?`Ṣe àtúnyẹ̀wò ${topic} pẹ̀lú ẹgbẹ́ kékeré, kí wọn tún Practice ṣe.`:`Kíláàsì ṣe dáadáa. Fún wọn ní Challenge lórí ${topic}.`;
  if(language.value==='Igbo')return !week.sessions?'Enweghị Practice n’izu a. Nye otu omume dabara na klas.':week.percentage<50?`Kụzie ${topic} ọzọ site n’ihe atụ, nyezie Easy.`:week.percentage<80?`Legharịa ${topic} na obere otu, nyezie Practice ọzọ.`:`Klas mere nke ọma. Nye Challenge na ${topic}.`;
  return !week.sessions?'Babu Practice a makon nan. Ba ajin atisayen da ya dace.':week.percentage<50?`Sake koyar da ${topic} da misalai, sannan a yi Easy.`:week.percentage<80?`Sake duba ${topic} a ƙaramin rukuni, sannan a sake Practice.`:`Ajin ya yi kyau. Ba su Challenge a ${topic}.`;
}
function teacherOverallAction(data){
  if(language.value==='English')return data.recommendation;const weakest=data.topics[0],topic=data.weakest_topic||'';
  if(language.value==='Yoruba')return !data.questions?'Jẹ́ kí àwọn akẹ́kọ̀ọ́ ṣe Practice kan kí o tó ṣètò ìrànlọ́wọ́.':weakest.percentage<50?`Tun ${topic} kọ́ pẹ̀lú àpẹẹrẹ, kí o sì fún wọn ní Easy.`:weakest.percentage<80?`Ṣe àtúnyẹ̀wò ${topic}, kí wọn sì tún Practice ṣe.`:`Kíláàsì ṣe dáadáa. Lo Challenge fún ${topic}.`;
  if(language.value==='Igbo')return !data.questions?'Gwa ụmụ akwụkwọ ka ha mee otu Practice tupu ịhazi enyemaka.':weakest.percentage<50?`Kụzie ${topic} ọzọ site n’ihe atụ, nyezie Easy.`:weakest.percentage<80?`Legharịa ${topic}, nyezie Practice ọzọ.`:`Klas mere nke ọma. Jiri Challenge maka ${topic}.`;
  return !data.questions?'Ka dalibai yi Practice ɗaya kafin a shirya taimako.':weakest.percentage<50?`Sake koyar da ${topic} da misalai, sannan a yi Easy.`:weakest.percentage<80?`Sake duba ${topic}, sannan a sake Practice.`:`Ajin ya yi kyau. Yi amfani da Challenge a ${topic}.`;
}
function weeklyImprovementText(week){
  if(language.value==='English')return week.improvement_points===null?'Complete another week to measure improvement.':week.improvement_points>0?`Improved by ${week.improvement_points} percentage points.`:week.improvement_points<0?`Down ${Math.abs(week.improvement_points)} points—review the recommended topic.`:'Your score is steady compared with last week.';
  const points=Math.abs(week.improvement_points||0);
  if(language.value==='Yoruba')return week.improvement_points===null?'Parí ọ̀sẹ̀ míì ká lè rí ìlọsíwájú.':week.improvement_points>0?`Máàkì pọ̀ sí i pẹ̀lú ${points}.`:week.improvement_points<0?`Máàkì dín kù pẹ̀lú ${points}; tún kókó náà ṣe.`:'Máàkì dúró bí ọ̀sẹ̀ tó kọjá.';
  if(language.value==='Igbo')return week.improvement_points===null?'Mechaa izu ọzọ ka a tụọ ọganihu.':week.improvement_points>0?`Akara rịrị site na ${points}.`:week.improvement_points<0?`Akara dara site na ${points}; megharịa isiokwu ahụ.`:'Akara gị ka dị ka izu gara aga.';
  return week.improvement_points===null?'Kammala wani mako domin a auna ci gaba.':week.improvement_points>0?`Maki ya ƙaru da ${points}.`:week.improvement_points<0?`Maki ya ragu da ${points}; sake duba darasin.`:'Maki bai canza daga makon baya ba.';
}
// Always show clean onboarding. Anonymous progress profiles remain on-device
// and reconnect when the same nickname and class are entered again.
learnerNickname.value='';
learnerClass.value='JSS2';
const practiceCurriculum={
  JSS1:{
    'First Term':['Whole Numbers','Factors, Multiples, LCM & HCF','Fractions','Estimation'],
    'Second Term':['Decimals & Approximation','Number Bases (Binary)','Positive & Negative Integers','Introductory Algebra'],
    'Third Term':['Simple Equations','Plane Shapes & Mensuration','3D Shapes & Volume','Angles & Construction','Data Presentation','Mean, Median & Mode']
  },
  JSS2:{
    'First Term':['Standard Form','Prime Factors, Squares & Roots','Fractions, Ratios, Decimals & Percentages','Commercial Arithmetic','Approximation','Directed Numbers','Algebraic Expressions & Factorisation','Algebraic Fractions'],
    'Second Term':['Simple Equations','Linear Inequalities','Linear Graphs','Plane Shapes & Scale Drawing'],
    'Third Term':['Angles & Polygons','Elevation & Depression','Bearings & Distances','Pythagoras & Mensuration','Statistics & Data Presentation','Probability']
  },
  JSS3:{
    'First Term':['Number Bases','Rational & Irrational Numbers','Ratio, Proportion & Variation','Approximation','Factorisation & Quadratic Expressions','Formulae & Change of Subject'],
    'Second Term':['Equations Involving Fractions','Simultaneous Equations','Similar Shapes','Trigonometry','Geometry & Construction'],
    'Third Term':['Mensuration & Volumes','Statistics & Averages','Pie Charts','Commercial Arithmetic']
  }
};
const classTopics=Object.fromEntries(Object.entries(practiceCurriculum).map(([level,terms])=>[level,Object.values(terms).flat()]));
function updatePracticeTopics(){
  const selectedClass=practiceClass.value;const selectedTerm=practiceTerm.value;const previous=practiceTopic.value;const topics=practiceCurriculum[selectedClass][selectedTerm];practiceTopic.replaceChildren(...topics.map(topic=>{const option=document.createElement('option');option.textContent=topic;return option}));
  if(topics.includes(previous))practiceTopic.value=previous;
  practiceClassSummary.textContent=`Showing ${selectedClass} Mathematics · ${selectedTerm} (${topics.length} topics)`;
}
practiceClass.value=learnerClass.value;updatePracticeTopics();
learnerClass.addEventListener('change',()=>{practiceClass.value=learnerClass.value;practiceTerm.value='First Term';updatePracticeTopics()});practiceClass.addEventListener('change',()=>{practiceTerm.value='First Term';updatePracticeTopics()});practiceTerm.addEventListener('change',updatePracticeTopics);

function loadAdaptiveMemory(profileId){
  learnerMemoryId=profileId;
  try{adaptiveMemory={replays:0,simplifications:0,questions:0,correct:0,incorrect:0,...JSON.parse(localStorage.getItem(`roboTeacherMemory:${profileId}`)||'{}')}}catch(_error){adaptiveMemory={replays:0,simplifications:0,questions:0,correct:0,incorrect:0}}
  renderAdaptiveMemory();
}

function recordLearningSignal(signal){
  if(!learnerMemoryId||!(signal in adaptiveMemory))return;
  adaptiveMemory[signal]=Math.min(999,(Number(adaptiveMemory[signal])||0)+1);
  localStorage.setItem(`roboTeacherMemory:${learnerMemoryId}`,JSON.stringify(adaptiveMemory));
  renderAdaptiveMemory();
}

function adaptiveSupportLevel(){
  const difficulty=adaptiveMemory.replays+adaptiveMemory.simplifications*2+adaptiveMemory.questions+adaptiveMemory.incorrect*2;
  const confidence=adaptiveMemory.correct*2;
  if(difficulty>=confidence+4)return 'support';
  if(confidence>=difficulty+4)return 'challenge';
  return 'learning';
}

function renderAdaptiveMemory(){
  if(!teachingMemoryStatus)return;
  const level=adaptiveSupportLevel();
  teachingMemoryStatus.dataset.level=level;
  teachingMemoryStatus.textContent=level==='support'?'Extra support active':level==='challenge'?'Ready for challenge':'Learning your pace';
}

function adaptivePromptContext(){
  if(typeof pitchVoiceDemo!=='undefined'&&pitchVoiceDemo&&handsFree.processing)return 'Teaching memory: give a direct spoken answer with one short worked example. Aim for 45 words when possible. Keep all necessary maths steps.';
  const level=adaptiveSupportLevel();
  if(level==='support')return 'Teaching memory: this learner benefits from shorter steps, one familiar example, and a brief check after the explanation.';
  if(level==='challenge')return 'Teaching memory: this learner is answering confidently. Keep the explanation concise and include one slightly more challenging follow-up.';
  return 'Teaching memory: use clear age-appropriate steps and one short understanding check.';
}

function handsFreeLanguage(){return {English:'en-NG',Yoruba:'yo-NG',Igbo:'ig-NG',Hausa:'ha-NG'}[language.value]||'en-NG'}

function updateHandsFreeStatus(message){
  handsFreeToggle.textContent=handsFree.enabled?(message||'Listening…'):'Wake-word';
  handsFreeToggle.setAttribute('aria-pressed',String(handsFree.enabled));
  handsFreeToggle.setAttribute('aria-label',handsFree.enabled?'Disable hands-free teaching':'Enable hands-free teaching');
  if(typeof syncTeacherPresence==='function')syncTeacherPresence();
}

function showHandsFreeHeard(message){handsFreeHeard.textContent=message;handsFreeHeard.classList.toggle('hidden',!message)}

function speechAlternativeScore(alternative){
  const transcript=(alternative?.transcript||'').trim().toLowerCase();
  if(!transcript)return -Infinity;
  const confidence=Number(alternative.confidence)||0;
  const wordCount=transcript.split(/\s+/).length;
  let score=confidence*8+Math.min(wordCount,18)*.12;
  if(/\b(?:robo|robot|robotic)\s*(?:teacher|tutor|feature|olukọ|oluko|malam|malami|onye nkuzi)(?=\s|[,.:;-]|$)/u.test(transcript))score+=4;
  if(/\b(?:square root|square route|squared root|fraction|multiply|divide|division|equation|angle|graph|plus|minus|solve|calculate)\b/.test(transcript))score+=3;
  if(/\b(?:pause|pulse|paws|pose|pores|continue|resume|repeat|simpler|understanding|visual|diagram|next step|previous step|speak slower|normal speed|speak faster|volume up|volume down|mute|unmute|help|commands)\b/.test(transcript))score+=2;
  return score;
}

function chooseBestSpeechAlternative(result){
  let best=result[0],bestScore=speechAlternativeScore(best);
  for(let index=1;index<result.length;index++){
    const score=speechAlternativeScore(result[index]);
    if(score>bestScore){best=result[index];bestScore=score}
  }
  return best;
}

function normalizeSpokenIntent(phrase){
  return phrase.toLowerCase().replace(/\s+/g,' ').trim().replace(/\b(?:square route|squared root)\b/g,'square root').replace(/^(?:pulse|pals|paws|pose|pores)$/,'pause').replace(/^(?:duro|dúró|kwusi|kwụsị|kwụsịtụ|dakata|dakatar)$/,'pause').replace(/^(?:continues|continue you|tesiwaju|tẹ̀síwájú|ga nihu|gaa nihu|ci gaba)$/,'continue').replace(/^(?:health|held|help me)$/,'help').trim();
}

function handsFreeWakePattern(){return '(?:teacher|tutor|feature|olukọ|oluko|malam|malami|onye\\s+nkuzi)'}

function clearHandsFreePhraseBuffer(){
  clearTimeout(handsFree.phraseTimer);handsFree.phraseTimer=null;handsFree.phraseBuffer='';handsFree.bufferConfidence=0;
}

function openHandsFreeFollowUpWindow(){
  handsFree.armedUntil=Date.now()+15000;updateHandsFreeStatus('Ask or say Continue…');setLearningStatus('Teacher paused — ask a follow-up or say Continue','paused');
}

function handsFreeBargeIn(result){
  const alternatives=Array.from(result).map(item=>(item.transcript||'').trim().replace(/[.!?]+$/,'')).filter(Boolean);
  const wakePattern=handsFreeWakePattern();
  const command=alternatives.find(transcript=>new RegExp(`^(?:(?:hey\\s+)?(?:robo|robot|robotic)[\\s-]*${wakePattern}[\\s,.:;-]*)?(?:please\\s+)?(?:pause|pulse|pals|paws|pose|pores|duro|dúró|kwusi|kwụsị|kwụsịtụ|dakata|dakatar)$`,'iu').test(transcript));
  if(command&&Date.now()<handsFree.ignorePauseUntil)return true;
  if(!teacherPanel.classList.contains('speaking')||Date.now()-handsFree.bargeInAt<1200)return false;
  const wake=alternatives.find(transcript=>new RegExp(`(?:^|\\s)(?:hey\\s+)?(?:robo|robot|robotic)[\\s-]*${wakePattern}(?=\\s|[,.:;-]|$)`,'iu').test(transcript));
  if(!command&&!wake)return pitchVoiceDemo;
  handsFree.bargeInAt=Date.now();clearHandsFreePhraseBuffer();void pauseTeacherAudio();handsFree.armedUntil=Date.now()+7000;
  // Refresh after arming the microphone, not only when the audio pauses.
  syncTeacherPresence();
  if(command){
    const interpreted=normalizeSpokenIntent(command.toLowerCase().replace(new RegExp(`^(?:(?:hey\\s+)?(?:robo|robot|robotic)[\\s-]*${wakePattern}[\\s,.:;-]*)?(?:please\\s+)?`,'iu'),''));
    handsFree.pending='';handsFree.ignorePauseUntil=Date.now()+1800;openHandsFreeFollowUpWindow();showHandsFreeHeard(`Heard: “${command}” · Teacher paused. Ask your follow-up within 15 seconds, or say “Continue”.`);return true;
  }
  showHandsFreeHeard(`Heard: “${wake}” — teacher paused so I can hear you.`);updateHandsFreeStatus('Ask your question…');return false;
}

function queueHandsFreePhrase(rawPhrase,confidence=0){
  const phrase=rawPhrase.trim();if(!phrase)return;
  clearTimeout(handsFree.phraseTimer);
  handsFree.phraseBuffer=[handsFree.phraseBuffer,phrase].filter(Boolean).join(' ').trim();
  handsFree.bufferConfidence=Math.max(handsFree.bufferConfidence,Number(confidence)||0);
  handsFree.phraseTimer=setTimeout(()=>{
    const buffered=handsFree.phraseBuffer,bufferedConfidence=handsFree.bufferConfidence;clearHandsFreePhraseBuffer();handleHandsFreePhrase(buffered,bufferedConfidence);
  },800);
}

function startHandsFreeListening(){
  if(!handsFree.enabled||handsFree.processing||!handsFree.recognition)return;
  clearTimeout(handsFree.restartTimer);handsFree.recognition.lang=handsFreeLanguage();
  try{handsFree.recognition.start()}catch(error){if(error?.name!=='InvalidStateError')scheduleHandsFreeRecovery('start')}
}

// Local VAD developer trial: only a freshly detected candidate on an explicitly
// mounted, headphone-confirmed trial can pause. Speech recognition still owns words.
function localVadTrialEligible(){
  return handsFree.enabled&&handsFree.listening&&!handsFree.processing&&document.visibilityState==='visible';
}
function handleLocalVadCandidate(trial,candidate){
  if(typeof window==='undefined'||window.RoboTeacherLocalVadTrial!==trial||!localVadTrialEligible())return false;
  if(!candidate||candidate.event!=='start'||!Number.isFinite(candidate.time)||performance.now()-candidate.time>700||candidate.time>performance.now()+10)return false;
  if(!trial.allowNaturalPause||!trial.echoCancellation||!trial.headphonesConfirmed)return false;
  if(!currentLesson||subjectClassroom?.isOpen()||teachingStage.mode!=='lesson'||teacherSpeechPaused||
     !teacherPanel.classList.contains('speaking')||!teacherAudioContext||teacherAudioContext.state!=='running'||
     Date.now()-handsFree.bargeInAt<1800||Date.now()<handsFree.ignorePauseUntil||handsFree.pending)return false;
  handsFree.bargeInAt=Date.now();
  clearHandsFreePhraseBuffer();
  void pauseTeacherAudio();
  openHandsFreeFollowUpWindow();
  showHandsFreeHeard('Speech detected — teacher paused. Ask a question or say Continue.');
  return true;
}

function stopHandsFreeListening(){handsFree.listening=false;try{if(typeof window!=='undefined')window.RoboTeacherLocalVadTrial?.stop?.()}catch(_error){};clearTimeout(handsFree.restartTimer);try{handsFree.recognition?.stop()}catch(_error){/* Already stopped. */}}

function scheduleHandsFreeRecovery(reason=''){
  if(!handsFree.enabled||handsFree.processing)return;
  clearTimeout(handsFree.restartTimer);
  if(document.visibilityState==='hidden'){handsFree.lastError='background';updateHandsFreeStatus('Paused in background…');return}
  if(!navigator.onLine){handsFree.lastError='offline';updateHandsFreeStatus('Waiting for network…');showHandsFreeHeard('Hands-free paused because this device is offline. It will reconnect automatically.');return}
  handsFree.lastError=reason;handsFree.restartAttempts=Math.min(handsFree.restartAttempts+1,6);
  const delay=Math.min(500*2**(handsFree.restartAttempts-1),8000);
  updateHandsFreeStatus(`Reconnecting… ${handsFree.restartAttempts}`);
  handsFree.restartTimer=setTimeout(startHandsFreeListening,delay);
}

window.addEventListener('online',()=>{if(handsFree.enabled&&!handsFree.processing){handsFree.restartAttempts=0;updateHandsFreeStatus('Reconnecting…');scheduleHandsFreeRecovery('online')}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&handsFree.enabled&&!handsFree.processing)scheduleHandsFreeRecovery('visible')});

function resumeBookmarkedLessonByVoice(){
  const interrupted=lessonInterruption;
  const narrationCheckpoint=interrupted||lessonHistory[lessonHistory.length-1];
  stopTeacherAudio();lessonInterruption=null;lessonDirector.classList.remove('lesson-paused');
  if(interrupted)restoreLessonCheckpoint(interrupted);
  else if(lessonHistory.length){
    const lesson=lessonHistory.pop();restoreLessonCheckpoint(lesson);canvasStatus.textContent='Previous lesson resumed';setLearningStatus(`Returned to lesson step ${lesson.index+1}`);
  }else if(currentLesson)renderCurrentLessonStep();
  // After a voice follow-up, make the speaking Maths teacher visible again.
  // Preserve the intentionally minimised layout for visual/video stages.
  if(currentLesson&&teachingStage.mode==='lesson')restoreTeacherPanel();
  if(readCurrentWorkedExample(true))return;
  // A restored diagram is its own teaching stage. Do not hide it by starting a new narration.
  if(teachingStage.mode==='visual')return;
  const step=currentLesson?.steps[currentLesson.index];
  if(step&&typeof resumeMathsNarration==='function'&&mathsNarrationCheckpoints.has(narrationCheckpoint))void resumeMathsNarration(narrationCheckpoint,step);
  else if(step)void speakText(step,true,true);else void resumeTeacherAudio();
}

function readCurrentWorkedExample(preserveAudioUnlock=true){
  if(teachingStage.mode!=='example'||!mediaReplayPlayer)return false;
  if(mediaReplayPlayer.getCheckpoint){mediaReplayPlayer.resume();return true;}
  const step=mediaReplayPlayer.getStep?.();if(!step)return false;
  void speakText(step.text,preserveAudioUnlock,false,true);return true;
}

function continueHandsFreeTeaching(){
  if(teachingStage.mode==='example'&&!lessonInterruption&&mediaReplayPlayer){
    if(teacherSpeechPaused)void resumeTeacherAudio();else readCurrentWorkedExample(true);return;
  }
  // A paused current answer takes precedence over older lesson history.
  if(teacherSpeechPaused&&!lessonInterruption){void resumeTeacherAudio();return}
  if(lessonHistory.length||lessonInterruption){resumeBookmarkedLessonByVoice();return}
  if(currentLesson){renderCurrentLessonStep();const step=currentLesson.steps[currentLesson.index];if(step)void speakText(step,true,true)}
}

function replayCurrentTeachingAudio(){
  if(subjectClassroom?.isOpen()){
    const text=subjectClassroom.getAnswer();
    if(text){setLearningStatus('Repeating this explanation','thinking');void speakText(text,false,false,true);}
    return;
  }
  if(readCurrentWorkedExample(false))return;
  const text=currentLesson?.steps[currentLesson.index]?.trim()||canvasAnswer.innerText.trim();
  if(!text){showHandsFreeHeard('There is no explanation to repeat yet.');updateHandsFreeStatus('Listening…');return}
  setLearningStatus('Repeating this explanation','thinking');void speakText(text,false,true);
}

function setTeacherSpeechPace(pace,replay=false){
  if(!['slower','normal','faster'].includes(pace))return;
  teacherSpeechPace=pace;teacherSpeed.value=pace;localStorage.setItem('roboTeacherSpeechPace',pace);
  const label={slower:'Slower voice selected',normal:'Normal voice speed selected',faster:'Faster voice selected'}[pace];setLearningStatus(label,'success');showHandsFreeHeard(label);
  if(replay)replayCurrentTeachingAudio();
}

function teacherVolumeValue(level){return {mute:0,low:.45,normal:.75,high:1}[level]??.75}

function setTeacherVolumeLevel(level,resumeAfter=false){
  if(!['mute','low','normal','high'].includes(level))return;
  if(level!=='mute')lastAudibleTeacherVolume=level;teacherVolumeLevel=level;teacherVolume.value=level;localStorage.setItem('roboTeacherVolume',level);
  if(teacherAudioGain&&teacherAudioContext)teacherAudioGain.gain.setTargetAtTime(teacherVolumeValue(level),teacherAudioContext.currentTime,.025);
  const label={mute:'Teacher muted',low:'Low volume selected',normal:'Normal volume selected',high:'High volume selected'}[level];setLearningStatus(label,level==='mute'?'paused':'success');showHandsFreeHeard(label);
  if(resumeAfter&&teacherSpeechPaused)void resumeTeacherAudio();
}

function changeTeacherVolume(direction){
  const levels=['low','normal','high'];let index=levels.indexOf(teacherVolumeLevel);if(index<0)index=direction>0?0:1;setTeacherVolumeLevel(levels[Math.max(0,Math.min(levels.length-1,index+direction))],teacherSpeechPaused&&Date.now()-handsFree.bargeInAt<5000);
}

function renderHandsFreeHelp(){
  const local={English:{title:'Voice commands',pause:'Pause',continue:'Continue',wake:'Robo-Teacher'},Yoruba:{title:'Àwọn àṣẹ ohùn',pause:'Dúró',continue:'Tẹ̀síwájú',wake:'Robo olùkọ́'},Igbo:{title:'Iwu olu',pause:'Kwụsị',continue:'Gaa n’ihu',wake:'Robo onye nkuzi'},Hausa:{title:'Umarnin murya',pause:'Dakata',continue:'Ci gaba',wake:'Robo malami'}}[language.value];
  handsFreeHelpTitle.textContent=local.title;
  const commands=[`${local.wake}, ${local.pause}`,local.continue,'Continue with teacher','Explain it simpler','Repeat that','Show a visual','Check my understanding','Next step / Previous step','Speak slower / Speak faster','Volume up / Volume down','Mute / Unmute'];
  handsFreeHelpList.replaceChildren(...commands.map(command=>{const item=document.createElement('li');item.textContent=command;return item}));
}

function showHandsFreeHelp(show=true){
  renderHandsFreeHelp();
  if(show)restoreTeacherPanel();
  handsFreeHelp.classList.toggle('hidden',!show);voiceHelpToggle.setAttribute('aria-expanded',String(show));voiceHelpToggle.textContent=show?'Hide commands':'Commands';
  if(show)setTimeout(()=>handsFreeHelp.scrollIntoView({block:'nearest',behavior:'smooth'}),80);
}

function isSafeHandsFreeControl(intent){
  return /^(?:pause|stop|continue|resume|go on|continue with (?:the )?teacher|explain (?:that )?again|repeat(?: that)?|say (?:that )?again|show (?:me )?(?:a )?visual|show (?:the )?diagram|explain (?:it |that )?simpler|make (?:it |that )?simpler|simplify (?:it|that)|check my understanding|test me|ask me a question|next|next step|move on|back|previous|previous step|go back|speak slower|slow down|normal speed|speak normally|speak faster|speed up|volume up|turn it up|volume down|turn it down|mute|unmute|help|what can i say|show commands|iranlowo|ìrànlọ́wọ́|nyere m aka|taimako)$/.test(normalizeSpokenIntent(intent));
}

function executeHandsFreeIntent(phrase){
  const command=phrase.toLowerCase().replace(/[^a-zà-ž0-9\s()+,.?=\-]/gu,'').trim();
  const pauseCommand=/^(pause|stop)$/.test(normalizeSpokenIntent(command));
  const continueCommand=/^(continue|resume|go on)$/.test(normalizeSpokenIntent(command));
  const replayCommand=/^(explain (that )?again|repeat( that)?|say (that )?again)$/.test(command);
  const visualCommand=/^(show (me )?(a )?visual|show (the )?diagram)$/.test(command);
  const simplerCommand=/^(explain (it |that )?simpler|make (it |that )?simpler|simplify (it|that)|i do not understand|i dont understand)$/.test(command);
  const understandingCommand=/^(check my understanding|test me|ask me a question)$/.test(command);
  const nextStepCommand=/^(next|next step|move on)$/.test(command);
  const previousStepCommand=/^(back|previous|previous step|go back)$/.test(command);
  const slowerCommand=/^(speak slower|slow down)$/.test(command);
  const normalSpeedCommand=/^(normal speed|speak normally)$/.test(command);
  const fasterCommand=/^(speak faster|speed up)$/.test(command);
  const volumeUpCommand=/^(volume up|turn it up)$/.test(command);
  const volumeDownCommand=/^(volume down|turn it down)$/.test(command);
  const muteCommand=/^mute$/.test(command);
  const unmuteCommand=/^unmute$/.test(command);
  const helpCommand=/^(help|what can i say|show commands|iranlowo|ìrànlọ́wọ́|nyere m aka|taimako)$/.test(normalizeSpokenIntent(command));
  const stopListeningCommand=/^(stop listening|turn off|goodbye)$/.test(command);
  if(/^continue with (?:the )?teacher$/.test(normalizeSpokenIntent(command))){
    if(teachingStage.mode==='example'&&mediaReplayPlayer?.getCheckpoint)continueTeacherAfterVideo();
    else showHandsFreeHeard('This command returns to the teacher from a lesson video.');
    updateHandsFreeStatus('Listening…');
    return;
  }
  if(teacherPanel.classList.contains('speaking')&&!pauseCommand&&!continueCommand&&!replayCommand&&!visualCommand&&!simplerCommand&&!understandingCommand&&!nextStepCommand&&!previousStepCommand&&!slowerCommand&&!normalSpeedCommand&&!fasterCommand&&!volumeUpCommand&&!volumeDownCommand&&!muteCommand&&!unmuteCommand&&!helpCommand&&!stopListeningCommand)return;
  if(pauseCommand){
    if(mediaReplayPlayer?.getCheckpoint)mediaReplayPlayer.pause();else if(teacherPanel.classList.contains('speaking'))void pauseTeacherAudio();else if(currentLesson)pauseLessonForQuestion('voice');
    openHandsFreeFollowUpWindow();return;
  }
  if(continueCommand){
    handsFree.resumeOffer=null;
    continueHandsFreeTeaching();
    updateHandsFreeStatus('Listening…');return;
  }
  if(replayCommand){recordLearningSignal('replays');replayCurrentTeachingAudio();updateHandsFreeStatus('Listening…');return}
  if(visualCommand){void showVisualExplanation();updateHandsFreeStatus('Listening…');return}
  if(simplerCommand){void simplifyCurrentAnswer();updateHandsFreeStatus('Listening…');return}
  if(understandingCommand){void startUnderstandingCheck();updateHandsFreeStatus('Listening…');return}
  if(nextStepCommand){if(teachingStage.mode==='example'&&mediaReplayPlayer)mediaReplayPlayer.moveBy(1);else if(currentLesson)moveLessonStep(1);updateHandsFreeStatus('Listening…');return}
  if(previousStepCommand){if(teachingStage.mode==='example'&&mediaReplayPlayer)mediaReplayPlayer.moveBy(-1);else if(currentLesson)moveLessonStep(-1);updateHandsFreeStatus('Listening…');return}
  if(slowerCommand){setTeacherSpeechPace('slower',true);updateHandsFreeStatus('Listening…');return}
  if(normalSpeedCommand){setTeacherSpeechPace('normal',true);updateHandsFreeStatus('Listening…');return}
  if(fasterCommand){setTeacherSpeechPace('faster',true);updateHandsFreeStatus('Listening…');return}
  if(volumeUpCommand){changeTeacherVolume(1);updateHandsFreeStatus('Listening…');return}
  if(volumeDownCommand){changeTeacherVolume(-1);updateHandsFreeStatus('Listening…');return}
  if(muteCommand){setTeacherVolumeLevel('mute',teacherSpeechPaused&&Date.now()-handsFree.bargeInAt<5000);updateHandsFreeStatus('Listening…');return}
  if(unmuteCommand){setTeacherVolumeLevel(lastAudibleTeacherVolume,teacherSpeechPaused&&Date.now()-handsFree.bargeInAt<5000);updateHandsFreeStatus('Listening…');return}
  if(helpCommand){showHandsFreeHelp(true);updateHandsFreeStatus('Commands shown');return}
  if(stopListeningCommand){
    if(handsFreeAutoResume)handsFreeAutoResume.checked=false;handsFree.enabled=false;handsFree.processing=false;stopHandsFreeListening();updateHandsFreeStatus();showHandsFreeHeard('Wake-word listening is off.');setLearningStatus('Wake-word teaching off');return;
  }
  if(sendButton.disabled){showHandsFreeHeard('Please wait for the current answer.');return;}
  if(currentLesson&&!lessonInterruption){
    if(teachingStage.mode==='example'&&mediaReplayPlayer?.getCheckpoint)askTopicVideo();
    else pauseLessonForQuestion('voice');
  }
  handsFree.processing=true;clearHandsFreePhraseBuffer();stopHandsFreeListening();
  updateHandsFreeStatus('Answering your question…');question.value=phrase;form.requestSubmit();
}

// Only resume a successfully heard follow-up owned by the same learner,
// speech generation and lesson step. Never replay behind another workspace.
function finishHandsFreeFollowUp(played,context){
  const {spokenFollowUp,recognition,answer,answerIndex,interruptedLesson,learnerSession,spokenLanguage,speechRequest}=context;
  if(!spokenFollowUp||played!==true||!handsFree.enabled||handsFree.recognition!==recognition||!answer||currentLesson!==answer||answer.index!==answerIndex)return;
  if(sessionToken!==learnerSession||language.value!==spokenLanguage||teacherSpeechRequest!==speechRequest+1)return;
  if(subjectClassroom?.isOpen()||teachingStage.mode!=='lesson'||lessonHistory[lessonHistory.length-1]!==interruptedLesson)return;
  if(document.visibilityState!=='visible'||sendButton.disabled||question.value.trim()||teacherSpeechPaused||teacherPanel.classList.contains('speaking'))return;
  if((pitchVoiceDemo||handsFreeAutoResume?.checked)&&!interruptedLesson.video&&!interruptedLesson.example){
    handsFree.resumeOffer=null;
    showHandsFreeHeard('Returning to the lesson…');
    resumeBookmarkedLessonByVoice();
    return;
  }
  handsFree.resumeOffer={answer,answerIndex,interruptedLesson,learnerSession,spokenLanguage,speechRequest:teacherSpeechRequest,expiresAt:Date.now()+15000};
  showHandsFreeHeard('Say “Continue” within 15 seconds to return to your Maths lesson.');
}

function handleHandsFreePhrase(rawPhrase,confidence=0){
  if(!handsFree.enabled||handsFree.processing)return;
  const phrase=rawPhrase.trim();if(!phrase)return;
  const now=Date.now();if(phrase===handsFree.lastPhrase&&now-handsFree.lastAt<1800)return;handsFree.lastPhrase=phrase;handsFree.lastAt=now;
  const normalized=phrase.toLowerCase().replace(/[^a-zà-ž0-9\s()+,.?=\-]/gu,'').trim();
  const wake=normalized.match(new RegExp(`^(?:hey\\s+)?(?:robo|robot|robotic)[\\s-]*${handsFreeWakePattern()}(?=\\s|[,.:;-]|$)[\\s,.:;-]*(.*)$`,'iu'));
  const continueIntent=normalizeSpokenIntent(normalized.replace(/[,.?!:;]+$/,'').trim());
  const wantsToContinue=/^(?:continue|resume|go on)$/.test(continueIntent);
  const offer=handsFree.resumeOffer;
  const canResumeAfterAnswer=offer&&now<offer.expiresAt&&currentLesson===offer.answer&&
    currentLesson.index===offer.answerIndex&&sessionToken===offer.learnerSession&&language.value===offer.spokenLanguage&&teacherSpeechRequest===offer.speechRequest&&lessonHistory[lessonHistory.length-1]===offer.interruptedLesson
    &&!subjectClassroom?.isOpen()&&teachingStage.mode==='lesson'&&!teacherPanel.classList.contains('speaking');
  const pausedControl=wantsToContinue&&(teacherSpeechPaused||canResumeAfterAnswer);
  const clarificationReply=Boolean(handsFree.pending);
  let intent='';
  if(wake){
    intent=wake[1].trim().replace(/[,.?!:;]+$/,'').trim();handsFree.armedUntil=now+7000;
  }else if(pausedControl){
    intent=continueIntent;
  }else if(clarificationReply){
    intent=normalized.replace(/[,.?!:;]+$/,'').trim();
  }else if(now<handsFree.armedUntil){
    intent=normalized.replace(/[,.?!:;]+$/,'').trim();
  }else{showHandsFreeHeard(`Heard: “${phrase}” — start with “Robo-Teacher”.`);return}
  showHandsFreeHeard(`Heard: “${phrase}”`);
  const interpretedIntent=normalizeSpokenIntent(intent);
  if(interpretedIntent!==intent)showHandsFreeHeard(`Heard: “${phrase}” · Interpreted: “${interpretedIntent}”`);
  intent=interpretedIntent;
  if(/^(confirm|yes|yes please|correct)$/.test(intent)&&handsFree.pending){const pending=handsFree.pending;handsFree.pending='';handsFree.armedUntil=0;showHandsFreeHeard(`Confirmed: “${pending}”`);executeHandsFreeIntent(pending);return}
  if(/^(no|nope|cancel|try again|listen again)$/.test(intent)&&handsFree.pending){handsFree.pending='';handsFree.armedUntil=0;updateHandsFreeStatus('Listening…');showHandsFreeHeard('Okay—please say “Robo-Teacher” and try again.');return}
  if(handsFree.pending&&intent!==handsFree.pending){handsFree.pending='';showHandsFreeHeard(`Correction heard: “${intent}”`)}
  if(!intent){updateHandsFreeStatus('Command ready…');showHandsFreeHeard('Wake word heard. Say the command within 7 seconds.');return}
  if(confidence>0&&confidence<.55&&!isSafeHandsFreeControl(intent)){handsFree.pending=intent;handsFree.armedUntil=now+15000;updateHandsFreeStatus('Please confirm…');showHandsFreeHeard(`Did you mean “${intent}”? Say “Yes”, “No”, “Try again”, or say the correction.`);return}
  handsFree.pending='';handsFree.armedUntil=0;executeHandsFreeIntent(intent);
}

function enableHandsFree(){
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Recognition){addMessage('Hands-free commands are not supported in this browser. You can still use the Voice button.','teacher');return;}
  handsFree.recognition=new Recognition();handsFree.recognition.continuous=true;handsFree.recognition.interimResults=true;handsFree.recognition.maxAlternatives=5;
  handsFree.recognition.addEventListener('result',event=>{if(!handsFree.enabled||handsFree.processing||event.target!==handsFree.recognition)return;handsFree.restartAttempts=0;for(let index=event.resultIndex;index<event.results.length;index++){const result=event.results[index];if(handsFreeBargeIn(result))continue;const alternative=chooseBestSpeechAlternative(result),transcript=(alternative?.transcript||'').trim();if(!transcript)continue;if(result.isFinal)queueHandsFreePhrase(transcript,alternative.confidence);else showHandsFreeHeard(`Hearing: “${transcript}…”`)}});
  handsFree.recognition.addEventListener('start',()=>{handsFree.listening=true;handsFree.startedAt=Date.now();handsFree.hasStarted=true;handsFree.lastError='';updateHandsFreeStatus(lessonInterruption?'Ask your question…':'Listening…')});
  handsFree.recognition.addEventListener('end',()=>{handsFree.listening=false;if(Date.now()-handsFree.startedAt>5000)handsFree.restartAttempts=0;scheduleHandsFreeRecovery('ended')});
  handsFree.recognition.addEventListener('error',event=>{
    handsFree.listening=false;handsFree.lastError=event.error;
    if(event.error==='not-allowed'&&!handsFree.hasStarted&&document.visibilityState==='visible'){
      handsFree.enabled=false;clearTimeout(handsFree.restartTimer);updateHandsFreeStatus();addMessage('Microphone permission is needed for hands-free teaching.','teacher');setLearningStatus('Microphone access blocked','paused');return;
    }
    if(event.error==='aborted'&&(!handsFree.enabled||handsFree.processing))return;
    scheduleHandsFreeRecovery(event.error);
  });
  handsFree.enabled=true;handsFree.restartAttempts=0;handsFree.lastError='';handsFree.hasStarted=false;handsFree.pending='';handsFree.armedUntil=0;clearHandsFreePhraseBuffer();showHandsFreeHeard('Listening for “Robo-Teacher”…');updateHandsFreeStatus('Connecting…');startHandsFreeListening();setLearningStatus('Say “Robo-Teacher” before a command','listening');
}

handsFreeToggle.addEventListener('click',()=>{
  if(!handsFree.enabled){
    if(window.SpeechRecognition||window.webkitSpeechRecognition)void prepareTeacherAudio().catch(()=>{});
    handsFree.resumeOffer=null;enableHandsFree();return;
  }
  if(handsFreeAutoResume)handsFreeAutoResume.checked=false;handsFree.enabled=false;handsFree.processing=false;handsFree.restartAttempts=0;handsFree.lastError='';handsFree.pending='';clearHandsFreePhraseBuffer();stopHandsFreeListening();updateHandsFreeStatus();showHandsFreeHeard('');setLearningStatus('Wake-word teaching off');
});

// Retry only a read-only readiness probe; never replay a tutoring POST.
let classroomWakePromise=null;
async function waitForClassroom(){
  if(classroomWakePromise)return classroomWakePromise;
  classroomWakePromise=(async()=>{
    const notice=setTimeout(()=>setLearningStatus('Your AI teacher is waking up. Please keep this page open.','thinking'),3000);
    try{
      for(let attempt=0;attempt<4;attempt++){
        const controller=new AbortController();
        const timer=setTimeout(()=>controller.abort(),20000);
        try{
          const response=await fetch('/',{headers:{Accept:'application/json'},cache:'no-store',signal:controller.signal});
          if(response.ok){const data=await response.json();if(data.status)return;}
        }catch(error){if(!navigator.onLine)throw error;}
        finally{clearTimeout(timer);}
        if(attempt<3)await new Promise(resolve=>setTimeout(resolve,2000));
      }
      throw new Error('Your AI teacher is still waking up. Your question is saved; please try again shortly.');
    }finally{clearTimeout(notice);}
  })();
  try{await classroomWakePromise;}finally{classroomWakePromise=null;}
}

async function ensureSession(){
  if(typeof pitchVoiceDemo!=='undefined'&&pitchVoiceDemo&&sessionToken)return sessionToken;
  await waitForClassroom();
  if(sessionToken)return sessionToken;
  const code=learnerCode.value.trim().toUpperCase();
  const profileId=`${learnerClass.value}:${code}`;
  if(learnerMemoryId!==profileId)loadAdaptiveMemory(profileId);
  let profiles={};
  try{profiles=JSON.parse(localStorage.getItem('roboTeacherProfiles')||'{}')}catch(_){profiles={}}
  let learnerKey=profiles[profileId];
  if(!learnerKey&&Object.keys(profiles).length===0)learnerKey=localStorage.getItem('roboTeacherLearnerKey');
  if(!/^[a-f0-9]{32,64}$/.test(learnerKey||'')){
    const bytes=crypto.getRandomValues(new Uint8Array(24));learnerKey=Array.from(bytes,byte=>byte.toString(16).padStart(2,'0')).join('');
  }
  profiles[profileId]=learnerKey;localStorage.setItem('roboTeacherProfiles',JSON.stringify(profiles));
  localStorage.removeItem('roboTeacherLearnerKey');
  const response=await fetch('/api/classroom/session',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({learner_key:learnerKey,learner_code:code,nickname:learnerNickname.value.trim(),class_level:learnerClass.value})});
  if(!response.ok)throw new Error('session');
  const data=await response.json();
  sessionToken=data.session_token;
  return sessionToken;
}

start.addEventListener('click',async()=>{
  const nickname=learnerNickname.value.trim();
  if(nickname.length<2){onboardingError.textContent='Please enter a nickname with at least 2 letters.';onboardingError.classList.remove('hidden');learnerNickname.focus();return}
  // School enrollment is optional. An independent code is a local learning reference,
  // never proof of identity or permission to access someone else's cloud progress.
  let code=learnerCode.value.trim().toUpperCase();
  if(!code){
    const bytes=crypto.getRandomValues(new Uint8Array(3));
    code=`IND-${Array.from(bytes,byte=>byte.toString(16).padStart(2,'0')).join('').toUpperCase()}`;
  }
  if(!/^[A-Z0-9][A-Z0-9-]{3,23}$/.test(code)){onboardingError.textContent='Enter a valid school code, or leave this blank to generate an independent code.';onboardingError.classList.remove('hidden');learnerCode.focus();return}
  learnerCode.value=code;
  onboardingError.classList.add('hidden');start.disabled=true;start.textContent='Opening classroom…';
  try{
    stopFounderSpeech();
    await ensureSession();learnerIdentity.textContent=`${nickname.toUpperCase()} · ${code} · ${learnerClass.value} CLASSROOM`;
    enterClassroomView();
    addMessage(`Welcome, ${nickname}! I’ll explain each lesson at ${learnerClass.value} level.`,'teacher');question.focus({preventScroll:true});
    if(new URLSearchParams(location.search).get('subject')==='english'&&!pendingChatRecovery){
      subjectsButton.click();
      const subject=document.getElementById('teachingSubject');
      if(subjectClassroom.isOpen()&&subject.value!=='English Language'){
        subject.value='English Language';
        subject.dispatchEvent(new Event('change'));
      }
      if(subjectClassroom.isOpen())document.getElementById('subjectQuestion').focus({preventScroll:true});
    }
    if(pendingChatRecovery)setTimeout(retryPendingChat,300);
  }catch(_){onboardingError.textContent='I could not start the classroom connection. Please try again.';onboardingError.classList.remove('hidden')}
  finally{start.disabled=false;start.textContent='Start Learning Now →'}
});

generateLearnerCode.addEventListener('click',()=>{
  const bytes=crypto.getRandomValues(new Uint8Array(3));
  learnerCode.value=`IND-${Array.from(bytes,byte=>byte.toString(16).padStart(2,'0')).join('').toUpperCase()}`;
  onboardingError.classList.add('hidden');learnerCode.focus();
});

resumeLearningButton.addEventListener('click',async()=>{
  const snapshot=loadClassroomSnapshot();if(!snapshot){refreshResumeLearning();return}
  resumeLearningButton.disabled=true;resumeLearningButton.textContent='Restoring lesson…';
  try{
    learnerNickname.value=snapshot.nickname;learnerCode.value=snapshot.learnerCode||'';learnerClass.value=snapshot.classLevel;practiceClass.value=snapshot.classLevel;language.value=snapshot.language||'English';localStorage.setItem('roboTeacherLanguage',language.value);updatePracticeTopics();
    if(!learnerCode.value){refreshResumeLearning();return}await ensureSession();learnerIdentity.textContent=`${snapshot.nickname.toUpperCase()} · ${learnerCode.value} · ${snapshot.classLevel} CLASSROOM`;enterClassroomView();
    dismissLessonOverlays();canvasEmpty.classList.add('hidden');canvasWork.classList.remove('hidden');canvasStatus.textContent=snapshot.canvasStatus||'Previous lesson restored';const autoTeachWasEnabled=lessonChoreography.enabled;lessonChoreography.enabled=false;restoreLessonHistory(snapshot);startLessonDirector(snapshot.answer,snapshot.lessonIndex||0,snapshot.lessonSteps);if(snapshot.workedExample)restoreWorkedExample(snapshot.workedExample);else if(snapshot.topicVideo)restoreTopicVideo(snapshot.topicVideo);else if(snapshot.coordinateGraph)restoreCoordinateVisual(snapshot.coordinateGraph);lessonChoreography.enabled=autoTeachWasEnabled;readAnswerButton.disabled=false;setActiveMode(chatButton);setLearningStatus('Previous lesson restored','success');
    void practiceRequest('progress',{class_level:snapshot.classLevel}).then(data=>{currentProgress=data}).catch(()=>{});
    if(pendingChatRecovery)setTimeout(retryPendingChat,300);keepTeachingCanvasVisible();
  }catch(_error){onboardingError.textContent='I could not restore the previous lesson. Check your connection and try again.';onboardingError.classList.remove('hidden')}
  finally{resumeLearningButton.disabled=false;resumeLearningButton.textContent='Continue previous lesson →'}
});

showTeacherLogin.addEventListener('click',()=>{teacherLogin.classList.toggle('hidden');if(!teacherLogin.classList.contains('hidden'))teacherAccessKey.focus()});

openTeacherDashboardButton.addEventListener('click',async()=>{
  const accessKey=teacherAccessKey.value.trim();
  if(accessKey.length<16){teacherLoginError.textContent='Enter the private teacher access key.';teacherLoginError.classList.remove('hidden');teacherAccessKey.focus();return}
  teacherLoginError.classList.add('hidden');openTeacherDashboardButton.disabled=true;openTeacherDashboardButton.textContent='Opening…';
  try{teacherClass.value=learnerClass.value;teacherDashboardAccessKey=accessKey;const data=await fetchTeacherDashboard(accessKey);enterClassroomView();learnerIdentity.textContent=`TEACHER DASHBOARD · ${teacherClass.value}`;showTeacherDashboard(data)}
  catch(error){teacherLoginError.textContent=error.message;teacherLoginError.classList.remove('hidden');teacherAccessKey.focus()}
  finally{openTeacherDashboardButton.disabled=false;openTeacherDashboardButton.textContent='Open Dashboard →';teacherAccessKey.value=''}
});
teacherAccessKey.addEventListener('keydown',event=>{if(event.key==='Enter')openTeacherDashboardButton.click()});

changeLearnerButton.addEventListener('click',()=>{
  stopTeacherAudio();if(handsFreeAutoResume)handsFreeAutoResume.checked=false;handsFree.enabled=false;handsFree.processing=false;stopHandsFreeListening();updateHandsFreeStatus();if(typeof pitchClips!=='undefined'&&pitchVoiceDemo){pitchClips.clear();pitchClipSession=null;}sessionToken=null;currentProgress=null;clearClassroomSnapshot();learnerNickname.value='';learnerCode.value='';learnerClass.value='JSS2';practiceClass.value='JSS2';updatePracticeTopics();leaveClassroomView();teacherLogin.classList.add('hidden');onboardingError.classList.add('hidden');learnerNickname.focus();
});

toggle.addEventListener('click',()=>{
  setTeacherPanelMinimized(!teacherPanel.classList.contains('minimized'));
});
window.RoboTeacherPresence?.initGestureMotion(teacherPanel,document.getElementById('teacherMotion'),window.matchMedia('(prefers-reduced-motion: reduce)'));

function setTeacherPanelMinimized(minimized){
  teacherPanel.classList.toggle('minimized',minimized);
  classroom.classList.toggle('teacher-min',minimized);
  toggle.textContent=minimized?'Show':'Hide';
  toggle.setAttribute('aria-label',minimized?'Show teacher':'Hide teacher');
  toggle.setAttribute('aria-expanded',String(!minimized));
}

function prepareSpeechText(text){
  return text
    .replace(/\*\*/g,'')
    .replace(/\s*\n+\s*/g,'. ')
    .replace(/\s*([=:])\s*/g,' $1 ')
    .replace(/\s+/g,' ')
    .replace(/([A-Za-zÀ-ž0-9])$/u,'$1.')
    .trim();
}

function syncMathsStepPointing(){
  // Draw attention to the current worked step without replacing the talking
  // portrait, losing mouth cues, or persisting a gesture after interruption.
  const guiding=teacherPanel.classList.contains('speaking')&&!teacherSpeechPaused&&
    teachingStage.mode==='lesson'&&Boolean(currentLesson)&&
    !(typeof subjectClassroom!=='undefined'&&subjectClassroom?.isOpen());
  canvasWork.classList.toggle('teacher-pointing-step',guiding);
  // The compact presenter is independent of the talking portrait, so mouth
  // synchronisation remains visible while the teaching arm gestures.
  teacherPanel.dataset.teachingGesture=guiding?'pointing':'idle';
  // Select a presenter-arm motion appropriate to the Maths lesson content.
  // Keep the talking portrait and the existing interruption/resume logic.
  const lessonText=currentLesson
    ?[currentLesson.text||'',currentLesson.steps?.[currentLesson.index]||''].join(' ')
    :'';
  teacherPanel.dataset.gestureTopic=guiding
    ?(window.RoboTeacherPresence?.mathsGestureTopic?.(lessonText)||'calculation')
    :'idle';
}

function setTeacherSpeaking(speaking){
  if(typeof mediaReplayPlayer!=='undefined'&&mediaReplayPlayer?.setVoiceState)mediaReplayPlayer.setVoiceState(speaking?'speaking':'idle');
  teacherPanel.classList.toggle('speaking',speaking);
  syncMathsStepPointing();
  if(speaking)startAvatarMotion(teacherPanel);else stopAvatarMotion(teacherPanel);
  if(speaking)teacherPanel.classList.remove('paused');
  teacherVoiceStatus.textContent=speaking?'Speaking…':'Ready';
  if(showVoiceAnswerAvatar)canvasVoiceAvatarStatus.textContent=speaking?'Speaking':'Ready';
  readAnswerButton.innerHTML=speaking?'<span>Pause</span>':'<span>Read answer</span>';
  readAnswerButton.setAttribute('aria-label',speaking?'Pause reading the answer':'Read the current answer aloud');
  if(speaking)setLearningStatus('Speaking','speaking');
  else if(typeof syncTeacherPresence==='function')syncTeacherPresence();
}

async function pauseTeacherAudio(){
  if(!teacherAudioContext||teacherSpeechPaused)return;
  const requestId=teacherSpeechRequest;
  // Lock the state before suspension so a final streamed chunk cannot close
  // the audio context while the learner is pausing it.
  lessonController.begin('paused');
  teacherSpeechPaused=true;
  teacherPanel.classList.remove('speaking');teacherPanel.classList.add('paused');teacherVoiceStatus.textContent='Paused';
  syncMathsStepPointing();
  if(typeof mediaReplayPlayer!=='undefined'&&mediaReplayPlayer?.setVoiceState)mediaReplayPlayer.setVoiceState('paused');
  if(showVoiceAnswerAvatar)canvasVoiceAvatarStatus.textContent='Paused';
  stopAvatarMotion(teacherPanel);
  readAnswerButton.innerHTML='<span>Continue</span>';readAnswerButton.setAttribute('aria-label','Continue reading the answer');setLearningStatus('Audio paused','paused');
  try{await teacherAudioContext.suspend()}
  catch(_error){
    if(requestId!==teacherSpeechRequest||!teacherSpeechPaused)return;
    teacherSpeechPaused=false;setTeacherSpeaking(true);
  }
}

async function resumeTeacherAudio(){
  if(!teacherAudioContext||!teacherSpeechPaused)return;
  const narration=activeMathsNarration;
  if(teacherAudioContext.state==='closed'&&narration&&narration.lesson===currentLesson&&narration.index===currentLesson.index&&teachingStage.mode==='lesson'){
    const checkpoint={};
    const step=currentLesson.steps[currentLesson.index];
    rememberMathsNarration(checkpoint);
    stopTeacherAudio();
    return resumeMathsNarration(checkpoint,step);
  }
  const requestId=teacherSpeechRequest;
  try{
    await teacherAudioContext.resume();
    if(requestId!==teacherSpeechRequest||!teacherSpeechPaused)return;
    if(teacherAudioContext.state!=='running')throw new Error('audio context did not resume');
    teacherSpeechPaused=false;lessonController.begin('speech');setTeacherSpeaking(true);
    if(teacherStreamComplete&&!teacherAudioSources.size)stopTeacherAudio();
  }catch(_error){
    if(requestId!==teacherSpeechRequest||!teacherSpeechPaused)return;
    teacherSpeechPaused=false;stopTeacherAudio();
    addMessage('I could not continue that audio. Please tap Read answer to try again.','teacher');
  }
}

function stopAudioKeepAlive(){
  if(!teacherAudioKeepAlive)return;
  try{teacherAudioKeepAlive.oscillator.stop()}catch(_error){/* Already stopped. */}
  teacherAudioKeepAlive=null;
}

function ensureAvatarAnalyser(context){
  if(teacherAudioAnalyser?.context===context)return teacherAudioAnalyser;
  teacherAudioAnalyser=context.createAnalyser();teacherAudioAnalyser.fftSize=256;teacherAudioAnalyser.smoothingTimeConstant=.38;teacherAudioGain=context.createGain();teacherAudioGain.gain.value=teacherVolumeValue(teacherVolumeLevel);teacherAudioAnalyser.connect(teacherAudioGain);teacherAudioGain.connect(context.destination);return teacherAudioAnalyser;
}

const mathsMouthShapes={X:'0-0',A:'1-0',B:'2-0',C:'0-1',D:'0-1',E:'2-1',F:'1-1',G:'2-0',H:'0-1'};
const mathsMouthImages=new Map();

function parseMathsMouthCues(header){
  if(!header||header.length>12000)return null;
  try{
    const cues=JSON.parse(header);
    if(!Array.isArray(cues)||!cues.length||cues.length>240)return null;
    let end=0;
    for(const cue of cues){
      if(!cue||!Object.hasOwn(mathsMouthShapes,cue.value)||!Number.isFinite(cue.start)||!Number.isFinite(cue.end)||
        cue.start<end||cue.end<=cue.start||cue.end>90)return null;
      end=cue.end;
    }
    return cues;
  }catch(_error){return null}
}

function prepareMathsMouthImages(cues=Object.keys(mathsMouthShapes).map(value=>({value}))){
  for(const {value} of cues){
    const shape=mathsMouthShapes[value];
    if(mathsMouthImages.has(shape))continue;
    const image=new Image();
    mathsMouthImages.set(shape,image);
    image.addEventListener('error',()=>mathsMouthImages.delete(shape),{once:true});
    image.src=`/classroom/assets/maths-mouth-${shape}.webp`;
  }
}

function mathsMouthCueAt(narration,position){
  if(!narration?.cues)return null;
  const chunk=narration.chunks.find(item=>item.start<=position&&position<item.start+item.buffer.duration-item.offset);
  if(!chunk)return 'X';
  const audioTime=chunk.timeline+chunk.offset+position-chunk.start;
  return narration.cues.find(cue=>cue.start<=audioTime&&audioTime<cue.end)?.value||'X';
}

function renderMathsMouthCue(rig,cue){
  const image=mathsMouthImages.get(mathsMouthShapes[cue]);
  if(!image?.naturalWidth){delete rig.dataset.mouthCue;return}
  const stage=rig.querySelector('.avatar-stage');
  if(!stage)return;
  let overlay=stage.querySelector('.maths-mouth-cue');
  if(!overlay){
    overlay=document.createElement('img');
    overlay.className='maths-mouth-cue';
    overlay.alt='';
    overlay.setAttribute('aria-hidden','true');
    stage.appendChild(overlay);
  }
  if(overlay.src!==image.src)overlay.src=image.src;
  rig.dataset.mouthCue=cue;
}

function resetAvatarRig(rig){
  if(!rig)return;rig.classList.remove('avatar-speaking');delete rig.dataset.mouthCue;
  rig.style.setProperty('--mouth-open','0');rig.style.setProperty('--head-x','0px');rig.style.setProperty('--head-y','0px');rig.style.setProperty('--head-turn','0deg');rig.style.setProperty('--breath','1');
}

function setCanvasVoiceAvatar(visible){
  showVoiceAnswerAvatar=visible;
  if(!visible)resetAvatarRig(canvasVoiceAvatar);
  canvasVoiceAvatar.classList.toggle('hidden',!visible);
  canvasWork.classList.toggle('voice-avatar-visible',visible);
}

function stopAvatarMotion(rig=activeAvatarRig){
  if(rig&&activeAvatarRig&&rig!==activeAvatarRig){resetAvatarRig(rig);return}
  if(avatarMotionFrame){cancelAnimationFrame(avatarMotionFrame);avatarMotionFrame=null}
  const stoppedRig=activeAvatarRig||rig;
  resetAvatarRig(stoppedRig);
  if(stoppedRig===teacherPanel)resetAvatarRig(canvasVoiceAvatar);
  activeAvatarRig=null;avatarEnergy=0;
}

function startAvatarMotion(rig){
  if(!rig||!teacherAudioAnalyser||activeAvatarRig===rig)return;
  stopAvatarMotion();activeAvatarRig=rig;rig.classList.add('avatar-speaking');
  const mathsAvatar=rig===teacherPanel&&!subjectClassroom?.isOpen();
  const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
  if(mathsAvatar&&!reducedMotion.matches)prepareMathsMouthImages([{value:"X"},{value:"F"},{value:"C"}]);
  let fallbackCue="X";
  const samples=new Uint8Array(teacherAudioAnalyser.fftSize);
  let previousFrame=performance.now();
  const update=now=>{
    if(activeAvatarRig!==rig)return;
    if(!teacherAudioAnalyser){stopAvatarMotion(rig);return;}
    teacherAudioAnalyser.getByteTimeDomainData(samples);let energy=0;
    for(const sample of samples){const level=(sample-128)/128;energy+=level*level}
    const rms=Math.sqrt(energy/samples.length);const target=Math.max(0,Math.min(1,(rms-.012)*8.5));
    const elapsed=Math.max(0,now-previousFrame);
    previousFrame=now;
    if(mathsAvatar){
      avatarEnergy=window.RoboTeacherPresence.speechMotion(samples,avatarEnergy,elapsed);
    }else avatarEnergy+=(target>avatarEnergy ? .58 : .2)*(target-avatarEnergy);
    const pulse=mathsAvatar?1:.86+.14*Math.sin(now*.041);
    const mouth=Math.round(Math.max(0,Math.min(1,avatarEnergy*pulse))*120)/120;
    const motion=mathsAvatar?avatarEnergy:.55+.45*avatarEnergy;
    const nod=Math.sin(now*.0047)*1.8*motion;
    const turn=Math.sin(now*.0029)*1.2*motion;
    let cue=null;
    if(mathsAvatar){
      // Keep the audio timeline current; CSS hides the animated overlay in reduced-motion mode.
      const timedCue=mathsMouthCueAt(activeMathsNarration,teacherAudioContext.currentTime);
      fallbackCue=window.RoboTeacherPresence.fallbackMouthCue(avatarEnergy,fallbackCue);
      cue=timedCue??fallbackCue;
    }
    if(mathsAvatar)renderMathsMouthCue(rig,cue);
    rig.style.setProperty('--mouth-open',mouth.toFixed(3));
    rig.style.setProperty('--head-y',`${nod.toFixed(2)}px`);
    rig.style.setProperty('--head-turn',`${turn.toFixed(2)}deg`);
    if(rig===teacherPanel&&showVoiceAnswerAvatar){
      if(mathsAvatar)renderMathsMouthCue(canvasVoiceAvatar,cue);
      canvasVoiceAvatar.style.setProperty('--mouth-open',mouth.toFixed(3));
      canvasVoiceAvatar.style.setProperty('--head-y',`${nod.toFixed(2)}px`);
      canvasVoiceAvatar.style.setProperty('--head-turn',`${turn.toFixed(2)}deg`);
    }
    avatarMotionFrame=requestAnimationFrame(update);
  };
  avatarMotionFrame=requestAnimationFrame(update);
}

async function startAudioKeepAlive(){
  const context=await prepareTeacherAudio();
  stopAudioKeepAlive();
  const oscillator=context.createOscillator();const gain=context.createGain();gain.gain.value=.00001;
  oscillator.connect(gain);gain.connect(context.destination);oscillator.start();teacherAudioKeepAlive={oscillator,gain};
}

// Experimental, opt-in local preview hook. The avatar never owns teacher audio.
function notifyTeacherPcmPreview(event, detail){
  try{
    if(typeof window!=='undefined')window.RoboTeacherPcmPreview?.[event]?.(detail);
  }catch(_error){/* Visual preview failure must never interrupt the lesson. */}
}

function stopTeacherAudio(preserveAudioUnlock=false){
  activeMathsNarration=null;
  if(typeof teacherPlaybackCompletion!=='undefined'&&teacherPlaybackCompletion){teacherPlaybackCompletion.resolve(false);teacherPlaybackCompletion=null;}
  teacherSpeechRequest+=1;
  notifyTeacherPcmPreview('reset',{requestId:teacherSpeechRequest});
  if(teacherSpeechController){teacherSpeechController.abort();teacherSpeechController=null}
  if(!preserveAudioUnlock)stopAudioKeepAlive();
  teacherAudioSources.forEach(source=>{try{source.stop()}catch(_error){/* Already stopped. */}});teacherAudioSources.clear();
  teacherStreamComplete=false;
  teacherSpeechPaused=false;
  teacherPanel.classList.remove('paused');
  setTeacherSpeaking(false);
  setCanvasVoiceAvatar(false);
  readAnswerButton.disabled=!(typeof subjectClassroom!=='undefined'&&subjectClassroom?.isOpen()?subjectClassroom.getAnswer():canvasAnswer.textContent.trim());
}

async function prepareTeacherAudio(){
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)throw new Error('Web Audio is unavailable');
  if(!teacherAudioContext||teacherAudioContext.state==='closed')teacherAudioContext=new AudioContextClass({sampleRate:24000});
  if(teacherAudioContext.state==='suspended')await teacherAudioContext.resume();
  ensureAvatarAnalyser(teacherAudioContext);
  return teacherAudioContext;
}

function rememberMathsNarration(checkpoint){
  const narration=activeMathsNarration;
  // An incomplete stream has no trustworthy remainder. Replay the step in that case.
  if(!teacherStreamComplete||!narration||narration.lesson!==currentLesson||narration.index!==currentLesson.index||teachingStage.mode!=='lesson')return;
  const position=teacherAudioContext.currentTime;
  const remaining=narration.chunks.filter(chunk=>chunk.start+chunk.buffer.duration-chunk.offset>position);
  if(!remaining.length||remaining.at(-1).start+remaining.at(-1).buffer.duration-remaining.at(-1).offset-position>90)return;
  const chunks=remaining.map(chunk=>({
    buffer:chunk.buffer,
    offset:chunk.offset+Math.max(0,position-chunk.start),
    delay:Math.max(0,chunk.start-position),timeline:chunk.timeline,
  }));
  mathsNarrationCheckpoints.set(checkpoint,{settings:narration.settings,cues:narration.cues,chunks});
  if(mathsNarrationCheckpoints.size>3)mathsNarrationCheckpoints.delete(mathsNarrationCheckpoints.keys().next().value);
}

function mathsNarrationSettings(){
  return [language.value,teacherPanel.dataset.voiceGender,teacherSpeechPace].join(':');
}

async function resumeMathsNarration(checkpoint,step){
  const saved=mathsNarrationCheckpoints.get(checkpoint);
  mathsNarrationCheckpoints.delete(checkpoint);
  if(!saved||saved.settings!==mathsNarrationSettings())return speakText(step,true,true);
  const requestId=teacherSpeechRequest;
  try{
    const context=await prepareTeacherAudio();
    if(requestId!==teacherSpeechRequest)return;
    if(context.state!=='running')throw new Error('Audio unavailable');
    const start=context.currentTime+.06;
    activeMathsNarration={lesson:currentLesson,index:currentLesson.index,settings:saved.settings,cues:saved.cues,chunks:[]};
    for(const chunk of saved.chunks){
      const source=context.createBufferSource();
      source.buffer=chunk.buffer;
      source.connect(ensureAvatarAnalyser(context));
      teacherAudioSources.add(source);
      source.addEventListener('ended',()=>{
        teacherAudioSources.delete(source);
        if(requestId===teacherSpeechRequest&&!teacherAudioSources.size&&!teacherSpeechPaused)stopTeacherAudio();
      },{once:true});
      const startAt=start+chunk.delay;
      source.start(startAt,chunk.offset);
      if(typeof notifyTeacherPcmPreview==='function')notifyTeacherPcmPreview('observe',{context,buffer:chunk.buffer,startAt,offset:chunk.offset,requestId});
      activeMathsNarration.chunks.push({buffer:chunk.buffer,start:startAt,offset:chunk.offset,timeline:chunk.timeline});
    }
    teacherStreamComplete=true;
    lessonController.begin('speech');
    setCanvasVoiceAvatar(true);
    readAnswerButton.disabled=false;
    setTeacherSpeaking(true);
  }catch(_error){
    if(requestId===teacherSpeechRequest)return speakText(step,true,true);
  }
}

// Pitch playback: collect a short runway before starting and coalesce tiny
// transport packets. Keep PCM bytes aligned, including the final short block.
function pitchAudioReader(reader){
  let done=false, first=true;
  return {
    cancel:()=>reader.cancel(),
    async read(){
      if(done)return {done:true};
      const parts=[];
      let size=0;
      const target=first?57600:4800; // 1.2 s then 100 ms of 24 kHz mono PCM
      while(size<target){
        const packet=await reader.read();
        if(packet.done){done=true;break}
        parts.push(packet.value);
        size+=packet.value.length;
      }
      if(!size)return {done:true};
      first=false;
      if(parts.length===1)return {done:false,value:parts[0]};
      const value=new Uint8Array(size);
      let offset=0;
      for(const part of parts){value.set(part,offset);offset+=part.length}
      return {done:false,value};
    },
  };
}

async function playPcmStream(response,requestId,narration=null){
  const context=await prepareTeacherAudio();if(requestId!==teacherSpeechRequest)return;const reader=typeof pitchVoiceDemo!=='undefined'&&pitchVoiceDemo?pitchAudioReader(response.body.getReader()):response.body.getReader();let pending=new Uint8Array(0);let nextStart=context.currentTime+.06;let receivedAudio=false;let timeline=0;
  const finishIfDone=()=>{if(teacherStreamComplete&&!teacherAudioSources.size&&!teacherSpeechPaused&&requestId===teacherSpeechRequest){if(typeof teacherPlaybackCompletion!=='undefined'&&teacherPlaybackCompletion){teacherPlaybackCompletion.resolve(true);teacherPlaybackCompletion=null;}stopTeacherAudio()}};
  while(requestId===teacherSpeechRequest){
    const {done,value}=await reader.read();
    if(requestId!==teacherSpeechRequest){await reader.cancel();return;}
    if(done)break;
    const joined=new Uint8Array(pending.length+value.length);joined.set(pending);joined.set(value,pending.length);
    const evenLength=joined.length-joined.length%2;pending=joined.slice(evenLength);
    if(!evenLength)continue;
    if(!receivedAudio){
      receivedAudio=true;
      stopAudioKeepAlive();
      readAnswerButton.disabled=false;
      setTeacherSpeaking(true);
    }
    const samples=evenLength/2;const buffer=context.createBuffer(1,samples,24000);const channel=buffer.getChannelData(0);const view=new DataView(joined.buffer,joined.byteOffset,evenLength);
    for(let index=0;index<samples;index++)channel[index]=view.getInt16(index*2,true)/32768;
    const source=context.createBufferSource();source.buffer=buffer;source.connect(ensureAvatarAnalyser(context));teacherAudioSources.add(source);
    source.addEventListener('ended',()=>{teacherAudioSources.delete(source);finishIfDone()},{once:true});
    const startAt=Math.max(nextStart,context.currentTime+.025);source.start(startAt);nextStart=startAt+buffer.duration;
    if(typeof notifyTeacherPcmPreview==='function')notifyTeacherPcmPreview('observe',{context,buffer,startAt,offset:0,requestId});
    if(narration){
      narration.chunks.push({buffer,start:startAt,offset:0,timeline});
      timeline+=buffer.duration;
      if(nextStart-narration.chunks[0].start>90){activeMathsNarration=null;narration=null;}
    }
  }
  if(requestId===teacherSpeechRequest&&!receivedAudio)throw new Error('empty voice stream');
  if(requestId===teacherSpeechRequest){teacherStreamComplete=true;finishIfDone();}
}

// Reuse only complete clips within one active classroom session. Never persist
// text or audio; changing the session invalidates all entries.
const pitchClips=new Map();
let pitchClipSession=null;
async function pitchTeacherSpeech(payload,signal,requestId){
  if(pitchClipSession!==payload.session_token){
    pitchClips.clear();
    pitchClipSession=payload.session_token;
  }
  const key=JSON.stringify([payload.text,payload.language,payload.voice_gender,payload.pace,payload.mouth_cues]);
  const cached=pitchClips.get(key);
  if(cached&&Date.now()-cached.time<600000){
    return new Response(cached.bytes,{headers:cached.headers});
  }
  const response=await requestTeacherSpeech(payload,signal,requestId);
  if(response.ok&&response.body&&response.clone&&/^audio\/l16/i.test(response.headers.get('Content-Type')||'')){
    const copy=response.clone();
    void (async()=>{
      const reader=copy.body.getReader();
      const parts=[];
      let size=0;
      while(true){
        const {done,value}=await reader.read();
        if(done)break;
        size+=value.length;
        if(size>2880000||signal.aborted){await reader.cancel();return}
        parts.push(value);
      }
      if(!size||size%2||signal.aborted||pitchClipSession!==payload.session_token)return;
      if(pitchClips.size>=4)pitchClips.delete(pitchClips.keys().next().value);
      pitchClips.set(key,{bytes:new Blob(parts),headers:copy.headers,time:Date.now()});
    })().catch(()=>{}); // Caching must never interrupt the live player.
  }
  return response;
}

async function requestTeacherSpeech(payload,signal,requestId){
  let response;
  for(let attempt=0;attempt<3;attempt++){
    response=await fetch('/api/classroom/speech',{method:'POST',headers:{'Content-Type':'application/json','Accept':'audio/L16'},body:JSON.stringify(payload),signal});
    if(response.ok||response.status===401||![429,503].includes(response.status))return response;
    if(attempt<2){
      teacherVoiceStatus.textContent='Voice busy — retrying…';
      canvasVoiceAvatarStatus.textContent='Preparing';
      setLearningStatus('Natural voice is busy — retrying','thinking');
      await new Promise(resolve=>setTimeout(resolve,900*(attempt+1)));
      if(requestId!==teacherSpeechRequest)throw new DOMException('Speech cancelled','AbortError');
    }
  }
  return response;
}

async function speakText(text,preserveAudioUnlock=false,displayCanvasAvatar=true,keepExampleOpen=false,waitForPlayback=false){
  if(!text.trim())return;
  if(teachingStage.mode==='example'&&!keepExampleOpen){stopLessonMedia();restoreTeachingStage();}
  lessonController.begin('speech');
  stopTeacherAudio(preserveAudioUnlock);
  const playback=waitForPlayback?new Promise(resolve=>{teacherPlaybackCompletion={resolve}}):null;
  setCanvasVoiceAvatar(displayCanvasAvatar);
  teacherVoiceStatus.textContent='Preparing teacher voice…';
  if(typeof mediaReplayPlayer!=='undefined'&&mediaReplayPlayer?.setVoiceState)mediaReplayPlayer.setVoiceState('preparing');
  readAnswerButton.disabled=true;
  readAnswerButton.innerHTML='<span>Preparing…</span>';
  readAnswerButton.setAttribute('aria-label','Preparing the teacher voice');
  setLearningStatus('Preparing teacher voice','thinking');
  const requestId=teacherSpeechRequest;
  teacherSpeechController=new AbortController();
  try{
    if(!preserveAudioUnlock||!teacherAudioKeepAlive)await startAudioKeepAlive();
    const token=await ensureSession();
    if(requestId!==teacherSpeechRequest)return;
    const settings=mathsNarrationSettings();
    const step=currentLesson?.steps[currentLesson.index];
    const narration=teachingStage.mode==='lesson'&&!subjectClassroom?.isOpen()&&step&&(text===step||text===canvasAnswer.textContent)
      ? {lesson:currentLesson,index:currentLesson.index,settings,chunks:[]}
      : null;
    // Load reusable mouth poses before the speech response arrives. Otherwise a
    // newly generated lesson can start audio before its timed poses have loaded.
    // Respect reduced-motion preference and leave non-Maths speech untouched.
    if(narration&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)prepareMathsMouthImages();
    const response=await (typeof pitchVoiceDemo!=='undefined'&&pitchVoiceDemo?pitchTeacherSpeech:requestTeacherSpeech)({text:prepareSpeechText(text),session_token:token,language:language.value,voice_gender:teacherPanel.dataset.voiceGender==='male'?'male':'female',pace:teacherSpeechPace,mouth_cues:Boolean(narration)},teacherSpeechController.signal,requestId);
    if(response.status===401){sessionToken=null;throw new Error('session')}
    if(!response.ok)throw new Error(response.status===429?'voice-rate-limited':response.status===503?'voice-service-unavailable':'voice-http-error');
    if(!response.body)throw new Error('stream unavailable');
    if(requestId!==teacherSpeechRequest)return;
    if(narration&&typeof parseMathsMouthCues==='function'){
      narration.cues=parseMathsMouthCues(response.headers.get('X-Robo-Mouth-Cues'));
      if(narration.cues)prepareMathsMouthImages(narration.cues);
    }
    activeMathsNarration=narration;
    await playPcmStream(response,requestId,narration);
    if(playback)return await playback;
  }catch(error){
    if(error.name==='AbortError'||requestId!==teacherSpeechRequest)return;
    stopTeacherAudio();
    readAnswerButton.disabled=!(typeof subjectClassroom!=='undefined'&&subjectClassroom?.isOpen()?subjectClassroom.getAnswer():canvasAnswer.textContent.trim());
    const reason=error?.message||'';
    const guidance=reason==='voice-service-unavailable'||reason==='voice-rate-limited'
      ? 'The voice service is busy or unavailable. Please try Read answer again shortly.'
      : reason==='stream unavailable'||reason==='empty voice stream'
        ? 'The voice response did not contain usable audio. Please retry Read answer.'
        : reason==='session'
          ? 'The voice session expired. Please tap Read answer again.'
          : 'Audio playback was interrupted. Please retry Read answer, or use Chrome with sound enabled.';
    teacherVoiceStatus.textContent='Voice unavailable';
    addMessage(guidance+' The written answer is still available on the Teaching Canvas.','teacher');
    return false;
  }
}

readAnswerButton.addEventListener('click',async()=>{
  if(teacherSpeechPaused){await resumeTeacherAudio();return;}
  if(teacherPanel.classList.contains('speaking')){await pauseTeacherAudio();return;}
  const requestId=teacherSpeechRequest;
  const isSubjectOpen=Boolean(subjectClassroom?.isOpen());
  const readText=()=>isSubjectOpen?subjectClassroom.getAnswer():canvasAnswer.textContent;
  const text=readText();
  try{await prepareTeacherAudio()}catch(_error){return}
  if(requestId!==teacherSpeechRequest||isSubjectOpen!==Boolean(subjectClassroom?.isOpen())||text!==readText())return;
  void speakText(text,false,!isSubjectOpen,true);
});
teacherSpeed.value=teacherSpeechPace;
teacherSpeed.addEventListener('change',()=>setTeacherSpeechPace(teacherSpeed.value,teacherPanel.classList.contains('speaking')||teacherSpeechPaused));
teacherVolume.value=teacherVolumeLevel;
teacherVolume.addEventListener('change',()=>setTeacherVolumeLevel(teacherVolume.value));
voiceHelpToggle.addEventListener('click',()=>showHandsFreeHelp(handsFreeHelp.classList.contains('hidden')));

function stopFounderSpeech(){
  founderSpeechRequest+=1;if(founderSpeechController){founderSpeechController.abort();founderSpeechController=null}
  founderAudioSources.forEach(source=>{try{source.stop()}catch(_error){/* Already stopped. */}});founderAudioSources.clear();founderStreamComplete=false;stopAvatarMotion(founderPanel);hearFounderButton.disabled=false;hearFounderButton.textContent='Hear Herbert';
}

async function playFounderPcmStream(response,requestId){
  const context=await prepareTeacherAudio();if(requestId!==teacherSpeechRequest)return;const reader=response.body.getReader();let pending=new Uint8Array(0);let nextStart=context.currentTime+.06;let received=false;founderStreamComplete=false;
  while(requestId===founderSpeechRequest){const {done,value}=await reader.read();if(done)break;const joined=new Uint8Array(pending.length+value.length);joined.set(pending);joined.set(value,pending.length);const evenLength=joined.length-joined.length%2;pending=joined.slice(evenLength);if(!evenLength)continue;
    if(!received){received=true;hearFounderButton.disabled=false;hearFounderButton.textContent='Stop Herbert';startAvatarMotion(founderPanel)}
    const samples=evenLength/2;const buffer=context.createBuffer(1,samples,24000);const channel=buffer.getChannelData(0);const view=new DataView(joined.buffer,joined.byteOffset,evenLength);for(let index=0;index<samples;index++)channel[index]=view.getInt16(index*2,true)/32768;
    const source=context.createBufferSource();source.buffer=buffer;source.connect(ensureAvatarAnalyser(context));founderAudioSources.add(source);source.addEventListener('ended',()=>{founderAudioSources.delete(source);if(requestId===founderSpeechRequest&&founderStreamComplete&&!founderAudioSources.size)stopFounderSpeech()},{once:true});const startAt=Math.max(nextStart,context.currentTime+.025);source.start(startAt);nextStart=startAt+buffer.duration;
  }
  if(requestId===founderSpeechRequest&&!received)throw new Error('empty voice stream');
  founderStreamComplete=true;if(requestId===founderSpeechRequest&&!founderAudioSources.size)stopFounderSpeech();
}

hearFounderButton.addEventListener('click',async()=>{
  if(founderAudioSources.size||founderPanel.classList.contains('avatar-speaking')){stopFounderSpeech();return}
  if(learnerNickname.value.trim().length<2){onboardingError.textContent='Enter your nickname first, then tap Hear Herbert.';onboardingError.classList.remove('hidden');learnerNickname.focus();return}
  onboardingError.classList.add('hidden');hearFounderButton.disabled=true;hearFounderButton.textContent='Preparing Herbert…';const requestId=++founderSpeechRequest;founderSpeechController=new AbortController();
  try{await prepareTeacherAudio();const token=await ensureSession();if(requestId!==founderSpeechRequest)return;const intro=`Hello ${learnerNickname.value.trim()}. I am Herbert, the founder of Robo-Teacher. Welcome to your AI classroom. Choose your class, then tap Start Learning Now.`;const response=await fetch('/api/classroom/speech',{method:'POST',headers:{'Content-Type':'application/json','Accept':'audio/L16'},body:JSON.stringify({text:intro,session_token:token,language:'English',voice_gender:'male'}),signal:founderSpeechController.signal});if(!response.ok||!response.body)throw new Error('voice unavailable');await playFounderPcmStream(response,requestId)}catch(error){if(error.name!=='AbortError'&&requestId===founderSpeechRequest){onboardingError.textContent='Herbert’s natural voice is temporarily unavailable. Please try again later.';onboardingError.classList.remove('hidden')}stopFounderSpeech()}
});

function addMessage(text,role){
  const el=document.createElement('div');el.className=`message ${role}`;el.textContent=text;
  messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el;
}

function syncTeacherPresence(activity=teacherPresenceActivity){
  teacherPresenceActivity=activity;
  if(!window.RoboTeacherPresence)return;
  window.RoboTeacherPresence.renderTeacherPresence(teacherPanel,document.getElementById('teacherCue'),{
    activity,stage:teachingStage.mode,speaking:teacherPanel.classList.contains('speaking'),paused:teacherSpeechPaused,
    listening:Boolean(mediaRecorder?.state==='recording'||(handsFree.listening&&Date.now()<handsFree.armedUntil)||(typeof subjectRecording!=='undefined'&&subjectRecording)),
    wakeListening:handsFree.listening,
  });
}

function setLearningStatus(message,state=''){
  learningStatus.textContent=message;learningStatus.dataset.state=state;
  teachingCanvas.setAttribute('aria-busy',String(state==='thinking'));
  syncTeacherPresence(state);
}

function setActiveMode(button){
  if(document.querySelector('.class-tools [data-mode].active')!==button)classroomModeRevision++;
  if(typeof subjectsButton!=='undefined'&&typeof subjectLearning!=='undefined'){
    const active=button===subjectsButton;
    document.querySelector('.learning-area').classList.toggle('subject-mode',active);
    subjectLearning.classList.toggle('hidden',!active);subjectsButton.setAttribute('aria-expanded',String(active));
    if(!active&&typeof subjectClassroom!=='undefined'&&subjectClassroom?.isOpen()){subjectTeachingLanguage=language.value;language.value=subjectMathsLanguage||language.value;localStorage.setItem('roboTeacherLanguage',language.value);subjectClassroom.close();readAnswerButton.disabled=!canvasAnswer.textContent.trim();}
  }
  if(button!==myLessonsButton)myLessonsArea.classList.add('hidden');
  if(button!==dailyPlanButton)dailyPlanArea.classList.add('hidden');
  document.querySelectorAll('.class-tools [data-mode]').forEach(item=>{
    const active=item===button;item.classList.toggle('active',active);
    if(active)item.setAttribute('aria-current','page');else item.removeAttribute('aria-current');
  });
}

function lessonLibraryKey(){return `${learnerClass.value}:${learnerCode.value.trim().toUpperCase()}`}
function loadSavedLessons(){try{return JSON.parse(localStorage.getItem(`roboTeacherLessons:${lessonLibraryKey()}`)||'[]')}catch(_error){return []}}
function storeSavedLessons(items){localStorage.setItem(`roboTeacherLessons:${lessonLibraryKey()}`,JSON.stringify(items.slice(0,20)))}
function lessonSummary(text){return text.replace(/\*\*/g,'').replace(/\s+/g,' ').trim().slice(0,180)}
function revisionSchedule(item,now=Date.now()){
  const day=86400000,attempts=Number(item.revisionAttempts)||0,last=Number(item.lastRevisedAt)||Number(item.savedAt)||now,latest=Number(item.latestScore);
  const intervalDays=!attempts?0:latest<2?1:attempts>=3?30:attempts===2?14:7;
  const dueAt=!attempts?Number(item.savedAt)||now:last+(intervalDays*day),daysUntil=Math.ceil((dueAt-now)/day),isDue=dueAt<=now;
  const timing=isDue?(attempts?'Due now':'Ready for first revision'):(daysUntil===1?'Revise tomorrow':`Revise in ${daysUntil} days`);
  return {dueAt,isDue,timing,intervalDays};
}
function recommendedLesson(items){return [...items].sort((a,b)=>{const aPlan=revisionSchedule(a),bPlan=revisionSchedule(b);if(aPlan.isDue!==bPlan.isDue)return aPlan.isDue?-1:1;if((Number(a.latestScore)||0)!==(Number(b.latestScore)||0))return (Number(a.latestScore)||0)-(Number(b.latestScore)||0);return aPlan.dueAt-bPlan.dueAt})[0]||null}

function dailyNewTopic(progress){const topics=(progress?.learning_path||[]).flatMap(term=>term.topics.map(item=>({...item,term:term.term})));return topics.find(item=>item.status==='not_started'&&item.topic!==progress?.recommended_topic)||topics.find(item=>item.status==='not_started')||null}
function appendDailyTask(number,label,title,detail,action,buttonText,complete=false){const card=document.createElement('article');card.className='daily-plan-task';card.dataset.complete=String(complete);const marker=document.createElement('span'),copy=document.createElement('div'),kind=document.createElement('small'),heading=document.createElement('strong'),note=document.createElement('p'),button=document.createElement('button');marker.textContent=complete?'✓':String(number);kind.textContent=label;heading.textContent=title;note.textContent=detail;copy.append(kind,heading,note);button.type='button';button.dataset.dailyAction=action;button.textContent=buttonText;button.classList.toggle('hidden',complete);card.append(marker,copy,button);dailyPlanList.appendChild(card)}
function renderDailyPlan(progress){
  dailyPlanList.replaceChildren();const dueLesson=loadSavedLessons().filter(item=>revisionSchedule(item).isDue).sort((a,b)=>revisionSchedule(a).dueAt-revisionSchedule(b).dueAt)[0]||null,newTopic=dailyNewTopic(progress),focus=progress?.recommended_topic||newTopic?.topic||'Start with a diagnostic';
  appendDailyTask(1,'RECALL',dueLesson?.title||'Revision is up to date',dueLesson?'A short three-question review will strengthen your memory.':'No saved lesson is due today.','revision',dueLesson?'Revise now':'Done',!dueLesson);
  appendDailyTask(2,'STRENGTHEN',focus,progress?.sessions?`Practise at ${progress.recommended_difficulty||'Auto'} difficulty based on your recent results.`:'Complete a short practice to establish your starting point.','practice','Start practice');
  appendDailyTask(3,'DISCOVER',newTopic?.topic||'Continue your learning path',newTopic?`${newTopic.term} · Begin the next untouched topic.`:'Ask Robo-Teacher to extend your recommended topic.','lesson','Start lesson');
  dailyPlanList.dataset.revisionId=dueLesson?.id||'';dailyPlanList.dataset.newTopic=newTopic?.topic||focus;dailyPlanLoading.classList.add('hidden');dailyPlanList.classList.remove('hidden');setLearningStatus("Today's plan is ready",'success');
}
async function openDailyPlan(){
  dismissLessonOverlays();whiteboardArea.classList.add('hidden');practiceArea.classList.add('hidden');progressArea.classList.add('hidden');canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');myLessonsArea.classList.add('hidden');dailyPlanArea.classList.remove('hidden');dailyPlanLoading.classList.remove('hidden');dailyPlanList.classList.add('hidden');dailyPlanError.classList.add('hidden');setActiveMode(dailyPlanButton);setLearningStatus("Preparing today's plan",'thinking');
  try{currentProgress=currentProgress||await practiceRequest('progress',{class_level:learnerClass.value});renderDailyPlan(currentProgress)}catch(error){dailyPlanLoading.classList.add('hidden');dailyPlanError.textContent='I could not load progress, but your saved lessons are still available.';dailyPlanError.classList.remove('hidden');renderDailyPlan(null)}
}

function renderMyLessons(){
  const allItems=loadSavedLessons(),recommended=recommendedLesson(allItems);lessonRecommendation.classList.toggle('hidden',!recommended);reviseRecommended.dataset.lessonId=recommended?.id||'';if(recommended){const plan=revisionSchedule(recommended);lessonRecommendationTitle.textContent=recommended.title;lessonRecommendationReason.textContent=plan.isDue?(recommended.revisionAttempts&&Number(recommended.latestScore)<2?'This lesson needs another review.':plan.timing):`${plan.timing} · Your next scheduled lesson.`}
  const query=lessonSearch.value.trim().toLocaleLowerCase(),filter=lessonFilter.value;const items=allItems.filter(item=>(filter!=='favourites'||item.favourite)&&(filter!=='mastered'||item.mastered)&&(filter!=='review'||!item.mastered)&&(filter!=='due'||revisionSchedule(item).isDue)&&(!query||`${item.title} ${item.summary} ${item.language} ${item.classLevel}`.toLocaleLowerCase().includes(query)));myLessonsList.replaceChildren();myLessonsEmpty.textContent=query||filter!=='all'?'No saved lessons match this search or filter.':'Save a useful explanation and it will appear here.';myLessonsEmpty.classList.toggle('hidden',items.length>0);
  items.forEach(item=>{const plan=revisionSchedule(item),card=document.createElement('article');card.className='saved-lesson-card';card.dataset.mastery=item.mastered?'mastered':'review';card.dataset.due=String(plan.isDue);const copy=document.createElement('div'),heading=document.createElement('div'),title=document.createElement('strong'),mastery=document.createElement('span'),summary=document.createElement('p'),meta=document.createElement('small'),history=document.createElement('small'),schedule=document.createElement('small'),actions=document.createElement('div'),favourite=document.createElement('button'),revise=document.createElement('button'),open=document.createElement('button'),remove=document.createElement('button');title.textContent=item.title;mastery.className='lesson-mastery';mastery.textContent=item.revisionAttempts?(item.mastered?'Mastered':'Needs review'):'Not revised';heading.className='saved-lesson-heading';heading.append(title,mastery);summary.textContent=item.summary;meta.textContent=`${item.classLevel} · ${item.language} · Saved ${new Date(item.savedAt).toLocaleDateString()}`;history.className='lesson-revision-history';history.textContent=item.revisionAttempts?`Latest ${item.latestScore}/3 · Best ${item.bestScore}/3 · ${item.revisionAttempts} revision${item.revisionAttempts===1?'':'s'} · ${new Date(item.lastRevisedAt).toLocaleDateString()}`:'No revision score yet';schedule.className='lesson-revision-schedule';schedule.textContent=plan.timing;favourite.type='button';favourite.dataset.lessonAction='favourite';favourite.dataset.lessonId=item.id;favourite.setAttribute('aria-pressed',String(Boolean(item.favourite)));favourite.textContent=item.favourite?'★ Favourite':'☆ Favourite';revise.type='button';revise.dataset.lessonAction='revise';revise.dataset.lessonId=item.id;revise.textContent=item.revisionAttempts?'Revise again':'Revise';open.type='button';open.dataset.lessonAction='open';open.dataset.lessonId=item.id;open.textContent='Open lesson';remove.type='button';remove.dataset.lessonAction='delete';remove.dataset.lessonId=item.id;remove.textContent='Remove';copy.append(heading,summary,meta,history,schedule);actions.append(favourite,revise,open,remove);card.append(copy,actions);myLessonsList.appendChild(card)});
}

function recordRevisionResult(){const items=loadSavedLessons(),item=items.find(saved=>saved.id===currentRevision.lesson.id);if(!item)return;item.latestScore=currentRevision.score;item.bestScore=Math.max(Number(item.bestScore)||0,currentRevision.score);item.revisionAttempts=(Number(item.revisionAttempts)||0)+1;item.lastRevisedAt=Date.now();item.mastered=item.bestScore>=2;storeSavedLessons(items)}

function openMyLessons(){dismissLessonOverlays();currentRevision=null;revisionPanel.classList.add('hidden');lessonLibrary.classList.remove('hidden');whiteboardArea.classList.add('hidden');practiceArea.classList.add('hidden');progressArea.classList.add('hidden');canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');myLessonsArea.classList.remove('hidden');renderMyLessons();setActiveMode(myLessonsButton);setLearningStatus('Saved lessons')}
function closeMyLessons(){myLessonsArea.classList.add('hidden');openChat()}

bookmarkLessonButton.addEventListener('click',()=>{
  if(!currentLesson?.text){setLearningStatus('Ask a question before saving a lesson','attention');return}
  const title=lessonSummary(currentLesson.text).split(/[.!?]/)[0].slice(0,70)||'Saved Maths lesson';const items=loadSavedLessons();const duplicate=items.find(item=>item.answer===currentLesson.text);
  const saved={...duplicate,id:duplicate?.id||String(Date.now()),title,summary:lessonSummary(currentLesson.text),answer:currentLesson.text,lessonIndex:currentLesson.index,classLevel:learnerClass.value,language:language.value,favourite:Boolean(duplicate?.favourite),savedAt:Date.now()};storeSavedLessons([saved,...items.filter(item=>item.id!==saved.id)]);setLearningStatus('Lesson saved to My Lessons','success');bookmarkLessonButton.textContent='Saved ✓';setTimeout(()=>{bookmarkLessonButton.textContent='Save Lesson'},1400);
});
myLessonsButton.addEventListener('click',openMyLessons);closeMyLessonsButton.addEventListener('click',closeMyLessons);
dailyPlanButton.addEventListener('click',()=>{void openDailyPlan()});closeDailyPlan.addEventListener('click',()=>{dailyPlanArea.classList.add('hidden');openChat()});
dailyPlanList.addEventListener('click',event=>{const button=event.target.closest('button[data-daily-action]');if(!button)return;if(button.dataset.dailyAction==='revision'){const item=loadSavedLessons().find(saved=>saved.id===dailyPlanList.dataset.revisionId);if(item){dailyPlanArea.classList.add('hidden');myLessonsArea.classList.remove('hidden');lessonLibrary.classList.add('hidden');revisionPanel.classList.remove('hidden');void startRevision(item)}}else if(button.dataset.dailyAction==='practice'){openRecommendedPractice()}else{const topic=dailyPlanList.dataset.newTopic;openChat();question.value=`Teach me ${topic} step by step at ${learnerClass.value} level.`;chatForm.requestSubmit()}});
lessonSearch.addEventListener('input',renderMyLessons);lessonFilter.addEventListener('change',renderMyLessons);
reviseRecommended.addEventListener('click',()=>{const item=loadSavedLessons().find(saved=>saved.id===reviseRecommended.dataset.lessonId);if(item)void startRevision(item)});
myLessonsList.addEventListener('click',event=>{const button=event.target.closest('button[data-lesson-action]');if(!button)return;const items=loadSavedLessons(),item=items.find(saved=>saved.id===button.dataset.lessonId);if(button.dataset.lessonAction==='delete'){storeSavedLessons(items.filter(saved=>saved.id!==button.dataset.lessonId));renderMyLessons();return}if(button.dataset.lessonAction==='favourite'&&item){item.favourite=!item.favourite;storeSavedLessons(items);renderMyLessons();return}if(button.dataset.lessonAction==='revise'&&item){void startRevision(item);return}if(!item)return;myLessonsArea.classList.add('hidden');language.value=item.language;startLessonDirector(item.answer,item.lessonIndex);canvasStatus.textContent='Saved lesson reopened';canvasEmpty.classList.add('hidden');canvasWork.classList.remove('hidden');setActiveMode(chatButton);setLearningStatus('Saved lesson ready','success');saveClassroomSnapshot();keepTeachingCanvasVisible()});

async function loadRevisionQuestion(){
  revisionProgress.textContent=`Question ${currentRevision.number} of 3`;revisionQuestion.textContent='Preparing your question…';revisionChoices.replaceChildren();revisionFeedback.textContent='This normally takes a few seconds.';revisionSubmit.disabled=true;revisionNext.classList.add('hidden');revisionResult.classList.add('hidden');
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
  try{
    const token=await ensureSession();const lessonContext=`Quick recap: ${currentRevision.lesson.summary}\nLesson details: ${currentRevision.lesson.answer.slice(0,1400)}\nCreate revision question ${currentRevision.number} of 3. Test one important idea from this lesson.`;
    const response=await fetch('/api/classroom/understanding/start',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({session_token:token,text:lessonContext,language:currentRevision.lesson.language}),signal:controller.signal});const data=await response.json();if(!response.ok)throw new Error(data.detail||'Revision unavailable');currentRevision.checkId=data.check_id;revisionQuestion.textContent=data.question;revisionFeedback.textContent='Choose the best answer.';data.choices.forEach((choice,index)=>{const label=document.createElement('label'),input=document.createElement('input'),span=document.createElement('span');input.type='radio';input.name='revisionChoice';input.value=String(index);span.textContent=choice;label.append(input,span);revisionChoices.appendChild(label)});revisionSubmit.disabled=false;
  }catch(error){revisionQuestion.textContent=error.name==='AbortError'?'The question took too long to prepare.':'I could not prepare this question right now.';revisionFeedback.textContent='Tap Try again. Your revision score has not been affected.';revisionNext.textContent='Try again';revisionNext.classList.remove('hidden')}
  finally{clearTimeout(timeout)}
}

async function startRevision(item){currentRevision={lesson:item,number:1,score:0,answered:false};lessonLibrary.classList.add('hidden');revisionPanel.classList.remove('hidden');revisionTitle.textContent=item.title;revisionRecap.textContent=item.summary;setLearningStatus('Revision Mode');await loadRevisionQuestion()}

revisionForm.addEventListener('submit',async event=>{event.preventDefault();if(!currentRevision||currentRevision.answered)return;const selected=revisionForm.querySelector('input[name="revisionChoice"]:checked');if(!selected){revisionFeedback.textContent='Choose one answer first.';return}revisionSubmit.disabled=true;try{const token=await ensureSession();const response=await fetch('/api/classroom/understanding/answer',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({session_token:token,check_id:currentRevision.checkId,choice_index:Number(selected.value)})});const data=await response.json();if(!response.ok)throw new Error(data.detail||'Could not check answer');currentRevision.answered=true;if(data.correct)currentRevision.score+=1;revisionFeedback.textContent=`${data.correct?'Correct.':'Not quite.'} ${data.feedback}`;revisionFeedback.dataset.correct=String(data.correct);if(currentRevision.number<3){revisionNext.textContent='Next question →';revisionNext.classList.remove('hidden')}else{recordRevisionResult();revisionResult.textContent=`Revision score: ${currentRevision.score}/3. ${currentRevision.score>=2?'Well done—continue to the next topic.':'Review this saved lesson once more, then try revision again.'}`;revisionResult.classList.remove('hidden')}}catch(error){revisionFeedback.textContent=error.message;revisionSubmit.disabled=false}});
revisionNext.addEventListener('click',()=>{if(!currentRevision)return;if(!currentRevision.answered){void loadRevisionQuestion();return}currentRevision.number+=1;currentRevision.answered=false;void loadRevisionQuestion()});
closeRevision.addEventListener('click',()=>{currentRevision=null;revisionPanel.classList.add('hidden');lessonLibrary.classList.remove('hidden');renderMyLessons();setLearningStatus('Saved lessons')});

function openChat(){
  dismissLessonOverlays();
  whiteboardArea.classList.add('hidden');practiceArea.classList.add('hidden');progressArea.classList.add('hidden');teacherDashboard.classList.add('hidden');qaChecklist.classList.add('hidden');
  if(canvasAnswer.textContent.trim())canvasWork.classList.remove('hidden');else canvasEmpty.classList.remove('hidden');
  setActiveMode(chatButton);setLearningStatus('Ready to learn');question.focus();
}

function showCanvasAnswer(answer,status='Worked solution',preserveAudioUnlock=false){
  if(isServiceFailureReply(answer))throw new Error('The AI service is temporarily unavailable. Please try again shortly.');
  // A newly displayed solution always replaces any playing or paused answer.
  stopTeacherAudio(preserveAudioUnlock);
  dismissLessonOverlays();restoreTeacherPanel();
  whiteboardArea.classList.add('hidden');practiceArea.classList.add('hidden');progressArea.classList.add('hidden');canvasEmpty.classList.add('hidden');canvasWork.classList.remove('hidden');
  canvasStatus.textContent=status;startLessonDirector(answer);
  readAnswerButton.disabled=!answer.trim();setActiveMode(chatButton);setLearningStatus('Answer ready');
  keepTeachingCanvasVisible();
}

function keepTeachingCanvasVisible(){
  if(document.activeElement===question)question.blur();
  setTimeout(()=>teachingCanvas.scrollIntoView({block:'start',behavior:'smooth'}),220);
}

function splitLessonSteps(text){
  const blocks=text.trim().split(/\n\s*\n|(?=\bStep\s+\d+\s*[:.-])/i).map(item=>item.trim()).filter(Boolean);
  if(blocks.length>1){
    if(blocks.length<=6)return blocks;
    const groupSize=Math.ceil(blocks.length/6),grouped=[];
    for(let index=0;index<blocks.length;index+=groupSize)grouped.push(blocks.slice(index,index+groupSize).join('\n\n'));
    return grouped;
  }
  const lines=text.trim().split(/\n+/).map(item=>item.trim()).filter(Boolean);
  if(lines.length<=6)return lines.length>1?lines:[text.trim()];
  const groupSize=Math.ceil(lines.length/6),grouped=[];
  for(let index=0;index<lines.length;index+=groupSize)grouped.push(lines.slice(index,index+groupSize).join('\n'));
  return grouped;
}

function renderLessonBlock(container,text){
  container.replaceChildren();
  const paragraph=document.createElement('p');
  text.split('\n').forEach((line,lineIndex)=>{
    if(lineIndex)paragraph.appendChild(document.createElement('br'));
    line.split('**').forEach((part,index)=>{
      const node=index%2?document.createElement('strong'):document.createTextNode(part);
      if(index%2)node.textContent=part;
      paragraph.appendChild(node);
    });
  });
  container.appendChild(paragraph);
}

function startLessonDirector(text,index=0,stepsOverride=null,restoring=false){
  lessonController.begin('lesson');
  teachingStage.checkpoint=null;teachingStage.lesson=null;
  const steps=Array.isArray(stepsOverride)&&stepsOverride.length?stepsOverride:splitLessonSteps(text);
  currentLesson={text,steps,index:Math.max(0,Math.min(index,steps.length-1))};
  lessonChoreography.visited.clear();
  lessonDirector.classList.remove('hidden');
  setTeachingStageMode('lesson');
  renderCurrentLessonStep();
  // Returning to a saved step must not launch the same automatic visual/example again.
  if(restoring)clearTimeout(lessonChoreography.timer);
}

function chooseTeachingMode(step,index,total){
  const text=step.toLowerCase();
  if(adaptiveSupportLevel()==='support'&&index>0)return {mode:'example',label:'Teaching memory recommends an extra worked example'};
  if(adaptiveSupportLevel()==='challenge'&&index===total-1)return {mode:'check',label:'Teaching memory recommends a challenge check'};
  if(/plot|graph|diagram|shape|angle|coordinate|number line|fraction|triangle|circle|area|perimeter/.test(text))return {mode:'visual',label:'A visual will make this step clearer'};
  if(index===total-1)return {mode:'check',label:'A quick check will confirm understanding'};
  if(/example|calculate|solve|work out|multiply|divide|subtract|add|equation|=|\d/.test(text))return {mode:'example',label:'A worked example will help with this step'};
  return {mode:'lesson',label:'Read and discuss this explanation'};
}

function scheduleLessonChoreography(){
  clearTimeout(lessonChoreography.timer);
  if(!currentLesson)return;
  const {steps,index}=currentLesson;
  const choice=chooseTeachingMode(steps[index],index,steps.length);
  lessonChoreographyHint.textContent=`Recommended: ${choice.label}.`;
  showStepVisual.classList.toggle('recommended',choice.mode==='visual');
  watchStepExample.classList.toggle('recommended',choice.mode==='example');
  checkStepUnderstanding.classList.toggle('recommended',choice.mode==='check');
  if(!lessonChoreography.enabled||choice.mode==='lesson')return;
  const key=`${currentLesson.text}\u0000${index}\u0000${choice.mode}`;
  if(lessonChoreography.visited.has(key))return;
  lessonChoreography.visited.add(key);
  const owner=currentLesson,revision=lessonController.state().revision;
  lessonChoreography.timer=setTimeout(()=>{
    if(!lessonChoreography.enabled||currentLesson!==owner||currentLesson.index!==index||lessonInterruption||!lessonController.owns(revision)||lessonController.state().mode!=='lesson')return;
    if(choice.mode==='visual')showVisualExplanation();
    else if(choice.mode==='example')openLessonMedia();
    else if(choice.mode==='check')startUnderstandingCheck();
  },650);
}

autoTeachToggle.addEventListener('click',()=>{
  lessonChoreography.enabled=!lessonChoreography.enabled;
  autoTeachToggle.setAttribute('aria-pressed',String(lessonChoreography.enabled));
  autoTeachToggle.textContent=`Auto Teach: ${lessonChoreography.enabled?'On':'Off'}`;
  setLearningStatus(`Automatic teaching ${lessonChoreography.enabled?'on':'off'}`);
  if(lessonChoreography.enabled)scheduleLessonChoreography();else clearTimeout(lessonChoreography.timer);
});

function setTeachingStageMode(mode){
  const labels={lesson:'Lesson',visual:'Visual',example:'Example',check:'Check'};
  lessonController.begin(mode);
  teachingStage.mode=mode;teachingCanvas.dataset.stageMode=mode;
  syncMathsStepPointing();
  teachingStageMode.textContent=labels[mode]||'Lesson';
  syncTeacherPresence();
}

function enterTeachingStage(mode){
  if(teachingStage.mode==='lesson'||teachingStage.lesson!==currentLesson){
    teachingStage.checkpoint=captureLessonCheckpoint();teachingStage.lesson=currentLesson;
  }
  setTeachingStageMode(mode);setCanvasVoiceAvatar(false);
  setTeacherPanelMinimized(true);saveClassroomSnapshot();
}

function restoreTeachingStage(){
  const checkpoint=teachingStage.lesson===currentLesson?teachingStage.checkpoint:null;
  teachingStage.checkpoint=null;teachingStage.lesson=null;
  setTeachingStageMode('lesson');
  // Retain the choreography's visited stages so returning does not reopen
  // the same automatic visual or example immediately.
  if(checkpoint)currentLesson={text:checkpoint.text,index:checkpoint.index,steps:checkpoint.steps.slice()};
  if(currentLesson){renderCurrentLessonStep();canvasWork.classList.remove('hidden');canvasEmpty.classList.add('hidden')}
  else if(canvasAnswer.textContent.trim())canvasWork.classList.remove('hidden');else canvasEmpty.classList.remove('hidden');
  restoreTeacherPanel();setLearningStatus(`Returned to lesson step ${(currentLesson?.index||0)+1}`);
}

function renderCurrentLessonStep(){
  if(!currentLesson)return;
  const {steps,index}=currentLesson;
  renderLessonBlock(canvasAnswer,steps[index]);
  lessonStepLabel.textContent=`Step ${index+1} of ${steps.length}`;
  lessonStepTrack.replaceChildren();
  steps.forEach((_step,stepIndex)=>{const marker=document.createElement('i');marker.classList.toggle('active',stepIndex===index);marker.classList.toggle('complete',stepIndex<index);lessonStepTrack.appendChild(marker)});
  previousLessonStep.disabled=index===0;
  nextLessonStep.disabled=index===steps.length-1;
  nextLessonStep.textContent=index===steps.length-1?'Lesson complete':'Next →';
  returnToLesson.classList.toggle('hidden',!lessonHistory.length);
  lessonPauseNotice.classList.toggle('hidden',!lessonInterruption);
  askLessonQuestion.textContent=lessonInterruption?'Continue this step':'Ask about this step';
  if(!lessonInterruption)question.placeholder='Ask your teacher a question…';
  readAnswerButton.disabled=!steps[index].trim();
  canvasAnswer.scrollIntoView({block:'nearest',behavior:'smooth'});
  saveClassroomSnapshot();
  scheduleLessonChoreography();
}

function moveLessonStep(direction){
  if(!currentLesson)return;stopTeacherAudio();lessonController.begin('lesson');lessonInterruption=null;
  currentLesson.index=Math.max(0,Math.min(currentLesson.steps.length-1,currentLesson.index+direction));
  renderCurrentLessonStep();setLearningStatus(`Lesson step ${currentLesson.index+1} ready`);
}

for(const [button,direction] of [[previousLessonStep,-1],[nextLessonStep,1]]){
  button.addEventListener('click',event=>{
    const keyboardActivation=event.detail===0;
    moveLessonStep(direction);
    if(keyboardActivation&&button.disabled)canvasAnswer.focus({preventScroll:true});
  });
}
replayLessonStep.addEventListener('click',()=>{if(currentLesson){recordLearningSignal('replays');void speakText(currentLesson.steps[currentLesson.index])}});
showStepVisual.addEventListener('click',showVisualExplanation);
watchStepExample.addEventListener('click',openLessonMedia);
checkStepUnderstanding.addEventListener('click',startUnderstandingCheck);
function pauseLessonForQuestion(source='text'){
  if(!currentLesson)return;
  const checkpoint=lessonInterruption||captureLessonCheckpoint(true);
  lessonController.begin('question');clearTimeout(lessonChoreography.timer);stopLessonMedia();
  if(!lessonInterruption){lessonInterruption=checkpoint;recordLearningSignal('questions')}
  stopTeacherAudio();
  lessonPauseNotice.textContent=`Lesson paused at Step ${currentLesson.index+1}. Ask your question ${source==='voice'?'using the microphone':'below'}.`;
  lessonPauseNotice.classList.remove('hidden');askLessonQuestion.textContent='Continue this step';lessonDirector.classList.add('lesson-paused');
  setLearningStatus('Lesson paused for your question','paused');saveClassroomSnapshot();
}
askLessonQuestion.addEventListener('click',event=>{
  if(lessonInterruption){const checkpoint=lessonInterruption;lessonInterruption=null;lessonDirector.classList.remove('lesson-paused');if(checkpoint.example||checkpoint.video)restoreLessonCheckpoint(checkpoint);else renderCurrentLessonStep();setLearningStatus('Paused explanation resumed');if(event.detail===0&&teachingStage.mode==='lesson')canvasAnswer.focus({preventScroll:true});return}
  pauseLessonForQuestion();question.placeholder='Ask a question about this step…';question.focus();
});
returnToLesson.addEventListener('click',event=>{
  if(!lessonHistory.length)return;
  const checkpoint=lessonHistory[lessonHistory.length-1];
  if(recordedVoiceCheckpoints.has(checkpoint)&&mathsNarrationCheckpoints.has(checkpoint)){
    resumeBookmarkedLessonByVoice();
  }else{
    stopTeacherAudio();lessonInterruption=null;lessonDirector.classList.remove('lesson-paused');
    restoreLessonCheckpoint(lessonHistory.pop());
    canvasStatus.textContent='Previous lesson resumed';setLearningStatus('Returned to your lesson');
  }
  if(event.detail===0&&teachingStage.mode==='lesson')canvasAnswer.focus({preventScroll:true});
});
endLesson.addEventListener('click',event=>{stopTeacherAudio();currentLesson=null;lessonInterruption=null;lessonHistory.length=0;clearClassroomSnapshot();lessonDirector.classList.add('hidden');lessonDirector.classList.remove('lesson-paused');canvasWork.classList.add('hidden');canvasEmpty.classList.remove('hidden');canvasAnswer.replaceChildren();readAnswerButton.disabled=true;question.placeholder='Ask your teacher a question…';setLearningStatus('Lesson ended');if(event.detail===0)question.focus()});

window.addEventListener('pagehide',saveClassroomSnapshot);

function renderLesson(container,text){
  renderLessonBlock(container,text);
}

uploadButton.addEventListener('click',()=>imageUpload.click());
cameraButton.addEventListener('click',()=>cameraCapture.click());
imageUpload.addEventListener('change',()=>handleImage(imageUpload.files[0]));
cameraCapture.addEventListener('change',()=>handleImage(cameraCapture.files[0]));
micButton.addEventListener('click',toggleRecording);
simplifyButton.addEventListener('click',simplifyCurrentAnswer);
understandingButton.addEventListener('click',startUnderstandingCheck);
visualButton.addEventListener('click',showVisualExplanation);
closeVisualButton.addEventListener('click',closeVisualExplanation);
mediaButton.addEventListener('click',openLessonMedia);
closeMediaButton.addEventListener('click',closeLessonMedia);
understandingForm.addEventListener('submit',submitUnderstandingAnswer);
closeUnderstandingButton.addEventListener('click',closeUnderstandingCheck);
whiteboardButton.addEventListener('click',openWhiteboard);
closeBoardButton.addEventListener('click',closeWhiteboard);
penTool.addEventListener('click',()=>selectDrawingTool('pen'));
eraserTool.addEventListener('click',()=>selectDrawingTool('eraser'));
clearBoardButton.addEventListener('click',clearWhiteboard);
submitBoardButton.addEventListener('click',submitWhiteboard);
whiteboard.addEventListener('pointerdown',startDrawing);
whiteboard.addEventListener('pointermove',drawOnWhiteboard);
whiteboard.addEventListener('pointerup',stopDrawing);
whiteboard.addEventListener('pointercancel',stopDrawing);
backToWhiteboard.addEventListener('click',openWhiteboard);
language.addEventListener('change',async()=>{
  if(!handsFreeHelp.classList.contains('hidden'))renderHandsFreeHelp();
  if(subjectClassroom?.isOpen()){stopTeacherAudio();localStorage.setItem('roboTeacherLanguage',language.value);subjectClassroom.languageChanged();return;}
  const wasReading=teacherPanel.classList.contains('speaking')||teacherSpeechPaused;
  const practiceIsActive=Boolean(currentPractice)&&!practiceArea.classList.contains('hidden');
  const practiceFeedbackWasVisible=practiceIsActive&&
    !practiceFeedback.classList.contains('hidden')&&
    (practiceFeedback.classList.contains('correct')||practiceFeedback.classList.contains('incorrect'));
  const lessonIndexToPreserve=currentLesson?.index||0;
  const lessonStepsToPreserve=currentLesson?.steps?.slice()||null;
  const answerToTranslate=currentLesson?.text?.trim()||canvasAnswer.textContent.trim();
  stopTeacherAudio();
  if(wasReading){try{await startAudioKeepAlive()}catch(_error){/* Translation still works without automatic audio. */}}
  const switchId=++languageSwitchRequest;
  localStorage.setItem('roboTeacherLanguage',language.value);
  const notices={English:'I will teach you in English from now on.',Yoruba:'Mo máa kọ́ ọ ní Yorùbá láti ìsinsin yìí.',Igbo:'Aga m akụziri gị ihe n’Igbo site ugbu a.',Hausa:'Zan koyar da kai da Hausa daga yanzu.'};
  addMessage(notices[language.value],'teacher');
  let switchedPractice=null;
  if(practiceIsActive)switchedPractice=await switchPracticeLanguage();
  if(practiceFeedbackWasVisible){
    if(wasReading&&switchedPractice?.answered&&switchedPractice.feedback){
      const feedback=switchedPractice.feedback;
      const translatedFeedback=feedback.correct?`${feedback.message}\n\n${feedback.explanation}`:`${feedback.message}\n\n${feedback.targeted_tip?`${feedback.targeted_tip}\n\n`:''}${feedback.explanation}\n\n${feedback.correct_answer_label}: ${feedback.expected_answer}`;
      if(translatedFeedback)void speakText(translatedFeedback,true,true);
    }else stopAudioKeepAlive();
  }else if(answerToTranslate){
    setLearningStatus(`Switching explanation to ${language.options[language.selectedIndex].text}…`,'thinking');
    readAnswerButton.disabled=true;
    try{
      const token=await ensureSession();
      const response=await fetch('/api/classroom/translate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:answerToTranslate,steps:lessonStepsToPreserve,session_token:token,language:language.value})});
      const data=await response.json();
      if(switchId!==languageSwitchRequest)return;
      if(response.status===401){sessionToken=null;throw new Error('session')}
      if(!response.ok)throw new Error(data.detail||'translation');
      startLessonDirector(data.translation,lessonIndexToPreserve,data.translated_steps);readAnswerButton.disabled=false;
      canvasStatus.textContent=`Explanation switched to ${language.options[language.selectedIndex].text}`;
      setLearningStatus('Explanation ready');
      if(wasReading)void speakText(data.translation,true);
    }catch(error){
      if(switchId!==languageSwitchRequest)return;
      stopAudioKeepAlive();
      readAnswerButton.disabled=false;setLearningStatus('Language switch needs another try','attention');
      addMessage(error.message&&!['translation','session'].includes(error.message)?error.message:'I could not switch the current explanation. Please change the language again.','teacher');
    }
  }
  if(currentProgress&&!progressArea.classList.contains('hidden'))renderProgress(currentProgress);
  if(currentTeacherDashboard&&!teacherDashboard.classList.contains('hidden'))renderTeacherDashboard(currentTeacherDashboard);
  question.focus();
});
languageButton.addEventListener('click',()=>language.focus());
chatButton.addEventListener('click',openChat);
function openMathsExample(buttonId, topic, steps){
  document.getElementById(buttonId).addEventListener('click',event=>{
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)prepareMathsMouthImages();
    openChat();
    showCanvasAnswer(steps.join('\n\n'),topic);
    if(event.detail===0)canvasAnswer.focus({preventScroll:true});
  });
}

openMathsExample('simpleEquationsExample','Simple Equations',[
  'Solve x − 2 = 5. The goal is to get x on its own.',
  'Add two to both sides of the equation.',
  'Simplify to get x = 7. Check: 7 − 2 = 5.',
]);
openMathsExample('directedNumbersExample','Directed Numbers',[
  'Work out 3 + (−5). Start at 3 on the number line.',
  'Adding negative five means moving five places to the left from 3.',
  'You land on −2. So 3 + (−5) = −2. Check by moving five places to the right from −2 to get back to 3.',
]);
openMathsExample('unlikeFractionsExample','Adding Unlike Fractions',[
  'Work out 1/2 + 1/3. Choose a common denominator. Six is the smallest number divisible by both 2 and 3.',
  'Multiply the top and bottom of 1/2 by 3 to get 3/6. Multiply the top and bottom of 1/3 by 2 to get 2/6.',
  'Add 3/6 and 2/6. Three sixths plus two sixths is five sixths, so 1/2 + 1/3 = 5/6.',
]);
openMathsExample('roundingTenExample','Rounding to the Nearest Ten',[
  'Round 47 to the nearest ten. On a number line, 47 lies between 40 and 50.',
  'The halfway point between 40 and 50 is 45. Since 47 is greater than 45, it is closer to 50.',
  'So 47 rounded to the nearest ten is 50. For whole numbers, round up when the units digit is 5 or more, and round down when it is less than 5.',
]);
openMathsExample('linearGraphsExample','Linear Graphs',[
  'Draw the graph of y = 2x + 1. Start a table of values with x equal to −1, 0, and 1.',
  'Substitute each x value into y = 2x + 1. The corresponding y values are −1, 1, and 3.',
  'Plot the points (−1, −1), (0, 1), and (1, 3). Join them with a straight line. The line crosses the y-axis at 1 and rises by 2 for every 1 unit to the right.',
]);
openMathsExample('linearInequalitiesExample','Linear Inequalities',[
  'Solve 2x + 3 < 9. Subtract 3 from both sides to get 2x < 6.',
  'Divide both sides by positive 2. The inequality sign keeps its direction, so x < 3.',
  'On a number line, draw an open circle at 3 and shade to the left. Check with x = 2: 2 × 2 + 3 = 7, and 7 < 9.',
]);
practiceButton.addEventListener('click',openPractice);
startPracticeButton.addEventListener('click',startPracticeSession);
startDiagnosticButton.addEventListener('click',startDiagnosticSession);
practiceForm.addEventListener('submit',submitPracticeAnswer);
showHintButton.addEventListener('click',showPracticeHint);
nextPracticeButton.addEventListener('click',loadNextPracticeQuestion);
closePracticeButton.addEventListener('click',closePractice);
practiceAgainButton.addEventListener('click',startPracticeSession);
changePracticeTopicButton.addEventListener('click',openResultRecommendation);
exitPracticeResultsButton.addEventListener('click',closePractice);
progressButton.addEventListener('click',openProgress);
teacherDashboardButton.addEventListener('click',openTeacherDashboard);
closeTeacherDashboard.addEventListener('click',()=>{teacherDashboard.classList.add('hidden');canvasEmpty.classList.remove('hidden')});
teacherClass.addEventListener('change',refreshTeacherDashboard);
downloadTeacherReport.addEventListener('click',downloadTeacherDashboardReport);
openQaChecklist.addEventListener('click',showQaChecklist);
closeQaChecklist.addEventListener('click',()=>{qaChecklist.classList.add('hidden');teacherDashboard.classList.remove('hidden')});
downloadQaReport.addEventListener('click',downloadQaChecklistReport);
viewProgressFromResults.addEventListener('click',openProgress);
closeProgressButton.addEventListener('click',closeProgress);
emptyStartPractice.addEventListener('click',openPracticeFromProgress);
practiceRecommendation.addEventListener('click',openRecommendedPractice);
learningPath.addEventListener('click',event=>{const button=event.target.closest('button[data-topic]');if(button)openLearningPathTopic(button.dataset.term,button.dataset.topic)});

function openPractice(){
  whiteboardArea.classList.add('hidden');progressArea.classList.add('hidden');canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');practiceArea.classList.remove('hidden');setActiveMode(practiceButton);setLearningStatus('Practice Mode');
  if(currentPracticeSummary)renderPracticeResults(currentPracticeSummary);
  else if(currentPractice){practiceSetup.classList.add('hidden');practiceQuestion.classList.remove('hidden');practiceResults.classList.add('hidden');practiceAnswer.focus()}
  else resetPracticeSetup();
}

function closePractice(){
  practiceArea.classList.add('hidden');
  if(canvasAnswer.textContent.trim())canvasWork.classList.remove('hidden');else canvasEmpty.classList.remove('hidden');setActiveMode(chatButton);setLearningStatus('Ready to learn');
}

function renderPracticeQuestion(data){
  currentPractice=data;currentPracticeSummary=null;practiceSetup.classList.add('hidden');practiceResults.classList.add('hidden');practiceQuestion.classList.remove('hidden');
  practiceProgress.textContent=`Question ${data.question_number} of ${data.total_questions}`;practiceScore.textContent=`Score: ${data.score}/${data.attempted}`;
  practiceContext.textContent=`${data.class_level} · ${data.topic} · ${data.difficulty}`;practicePrompt.textContent=data.question;
  practiceAnswer.value='';practiceAnswer.disabled=false;practiceForm.querySelector('button').disabled=false;
  practiceFeedback.textContent='';practiceFeedback.className='practice-feedback hidden';showHintButton.disabled=false;
  showHintButton.textContent='Show Hint';nextPracticeButton.textContent='Next Question →';nextPracticeButton.classList.add('hidden');setLearningStatus(`Question ${data.question_number} of ${data.total_questions}`);practiceAnswer.focus();
}

async function practiceRequest(path,body){
  const token=await ensureSession();
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);
  try{
    const response=await fetch(`/api/classroom/practice/${path}`,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({session_token:token,...body}),signal:controller.signal});
    let data={};try{data=await response.json()}catch(_error){/* Use the friendly fallback below. */}
    if(response.status===401)sessionToken=null;if(!response.ok)throw new Error(data.detail||'Practice request failed. Please try again.');return data;
  }catch(error){if(error.name==='AbortError')throw new Error('The connection took too long. Please try again.');throw error}
  finally{clearTimeout(timeout)}
}

async function diagnosticRequest(path,body){
  const token=await ensureSession();const response=await fetch(`/api/classroom/diagnostic/${path}`,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({session_token:token,...body})});const data=await response.json();if(!response.ok)throw new Error(data.detail||'Diagnostic request failed.');return data
}

async function startPracticeSession(){
  practiceMode='practice';
  startPracticeButton.disabled=true;practiceAgainButton.disabled=true;startPracticeButton.textContent='Preparing…';setLearningStatus('Preparing your practice','thinking');
  try{renderPracticeQuestion(await practiceRequest('start',{topic:practiceTopic.value,difficulty:practiceDifficulty.value,question_count:Number(practiceCount.value),class_level:practiceClass.value,language:language.value}))}
  catch(err){addMessage(err.message,'teacher')}
  finally{startPracticeButton.disabled=false;practiceAgainButton.disabled=false;startPracticeButton.textContent='Start Practice →';setLearningStatus('Practice ready')}
}

async function startDiagnosticSession(){
  startDiagnosticButton.disabled=true;startDiagnosticButton.textContent='Preparing diagnostic…';practiceMode='diagnostic';
  try{renderPracticeQuestion(await diagnosticRequest('start',{class_level:practiceClass.value,term:practiceTerm.value,language:language.value}))}
  catch(err){addMessage(err.message,'teacher');practiceMode='practice'}
  finally{startDiagnosticButton.disabled=false;startDiagnosticButton.textContent='Take 10-Question Diagnostic'}
}

async function switchPracticeLanguage(){
  const languageNames={English:'English',Yoruba:'Yorùbá',Igbo:'Igbo',Hausa:'Hausa'};
  const selectedLanguage=languageNames[language.value]||language.value;
  language.disabled=true;setLearningStatus(`Switching question to ${selectedLanguage}…`,'thinking');
  try{
    const data=await (practiceMode==='diagnostic'?diagnosticRequest('language',{language:language.value}):practiceRequest('language',{language:language.value}));
    currentPractice={...currentPractice,...data};practicePrompt.textContent=data.question;
    if(data.answered&&data.feedback){
      const feedback=data.feedback;
      practiceFeedback.textContent=feedback.correct?`${feedback.message}\n\n${feedback.explanation}`:`${feedback.message}\n\n${feedback.targeted_tip?`${feedback.targeted_tip}\n\n`:''}${feedback.explanation}\n\n${feedback.correct_answer_label}: ${feedback.expected_answer}`;
      practiceFeedback.className=`practice-feedback ${feedback.correct?'correct':'incorrect'}`;
    }else if(showHintButton.disabled){practiceFeedback.textContent=`Hint: ${data.hint}`}
    if(data.summary){currentPracticeSummary=data.summary;if(!practiceResults.classList.contains('hidden'))renderPracticeResults(data.summary)}
    setLearningStatus(`${selectedLanguage} question ready`);
    return data;
  }catch(err){addMessage(err.message,'teacher');setLearningStatus('Language switch needs attention','attention')}
  finally{language.disabled=false}
  return null;
}

function showPracticeHint(){
  if(!currentPractice)return;practiceFeedback.textContent=`Hint: ${currentPractice.hint}`;practiceFeedback.className='practice-feedback';showHintButton.disabled=true;showHintButton.textContent='Hint shown';
}

async function submitPracticeAnswer(event){
  event.preventDefault();const answer=practiceAnswer.value.trim();if(!answer)return;
  const checkButton=practiceForm.querySelector('button');checkButton.disabled=true;setLearningStatus('Checking your answer','thinking');
  try{
    const result=await (practiceMode==='diagnostic'?diagnosticRequest('answer',{answer}):practiceRequest('answer',{answer}));practiceAnswer.disabled=true;
    practiceScore.textContent=`Score: ${result.score}/${result.attempted} (${result.percentage}%)`;
    practiceFeedback.textContent=result.correct?`${result.message}\n\n${result.explanation}`:`${result.message}\n\n${result.targeted_tip?`${result.targeted_tip}\n\n`:''}${result.explanation}\n\n${result.correct_answer_label}: ${result.expected_answer}`;
    practiceFeedback.className=`practice-feedback ${result.correct?'correct':'incorrect'}`;nextPracticeButton.classList.remove('hidden');showHintButton.disabled=true;
    if(result.completed){currentPracticeSummary=result.summary;nextPracticeButton.textContent='View Results →'}setLearningStatus(result.correct?'Correct answer':'Review the explanation',result.correct?'success':'attention')
  }catch(err){practiceFeedback.textContent=err.message;practiceFeedback.className='practice-feedback incorrect';checkButton.disabled=false}
}

async function loadNextPracticeQuestion(){
  if(currentPracticeSummary){renderPracticeResults(currentPracticeSummary);return}
  nextPracticeButton.disabled=true;
  try{renderPracticeQuestion(await (practiceMode==='diagnostic'?diagnosticRequest('next',{}):practiceRequest('next',{})))}
  catch(err){practiceFeedback.textContent=err.message;practiceFeedback.className='practice-feedback incorrect'}
  finally{nextPracticeButton.disabled=false}
}

function resetPracticeSetup(){
  currentPractice=null;currentPracticeSummary=null;practiceQuestion.classList.add('hidden');practiceResults.classList.add('hidden');practiceSetup.classList.remove('hidden');
}

function renderPracticeResults(summary){
  currentPracticeSummary=summary;practiceSetup.classList.add('hidden');practiceQuestion.classList.add('hidden');practiceResults.classList.remove('hidden');
  const labels=resultCopy[language.value]||resultCopy.English;
  resultPercentage.textContent=`${summary.percentage}%`;resultScore.textContent=labels.score(summary.score,summary.attempted);
  resultRecommendation.textContent=summary.recommendation;missedReview.replaceChildren();
  practiceAgainButton.textContent=labels.again;viewProgressFromResults.textContent=labels.progress;exitPracticeResultsButton.textContent=labels.exit;
  changePracticeTopicButton.textContent=summary.diagnostic?labels.recommended:labels.change;
  if(summary.topic_results){const topicHeading=document.createElement('h4');topicHeading.textContent=labels.diagnostic;missedReview.appendChild(topicHeading);summary.topic_results.forEach(item=>{const row=document.createElement('article');row.textContent=`${item.topic}: ${item.percentage}% (${item.correct}/${item.attempted})`;missedReview.appendChild(row)})}
  const heading=document.createElement('h4');heading.textContent=summary.missed.length?labels.review:labels.perfect;missedReview.appendChild(heading);
  if(!summary.missed.length){const note=document.createElement('p');note.textContent=labels.perfectNote;missedReview.appendChild(note);return}
  summary.missed.forEach((item,index)=>{
    const card=document.createElement('article');
    const title=document.createElement('strong');title.textContent=`${index+1}. ${item.question}`;
    const answers=document.createElement('p');answers.textContent=`${labels.yourAnswer}: ${item.learner_answer || labels.noAnswer} · ${labels.correctAnswer}: ${item.correct_answer}`;
    const explanation=document.createElement('p');explanation.textContent=item.explanation;
    card.append(title,answers,explanation);missedReview.appendChild(card);
  });
}

function openResultRecommendation(){
  const summary=currentPracticeSummary;resetPracticeSetup();
  if(summary?.diagnostic){practiceClass.value=summary.class_level;practiceTerm.value=summary.term;updatePracticeTopics();practiceTopic.value=summary.recommended_topic;practiceDifficulty.value=summary.recommended_difficulty}
}

async function openProgress(){
  whiteboardArea.classList.add('hidden');practiceArea.classList.add('hidden');teacherDashboard.classList.add('hidden');canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');progressArea.classList.remove('hidden');setActiveMode(progressButton);setLearningStatus('Loading your progress','thinking');
  progressLoading.classList.remove('hidden');progressEmpty.classList.add('hidden');progressDashboard.classList.add('hidden');
  try{currentProgress=await practiceRequest('progress',{class_level:learnerClass.value});renderProgress(currentProgress)}
  catch(error){progressLoading.textContent=error.message;progressLoading.classList.add('error')}
}

async function openTeacherDashboard(){
  const accessKey=window.prompt('Enter the private teacher access key.');if(!accessKey)return;
  teacherDashboardAccessKey=accessKey;teacherClass.value=learnerClass.value;
  try{await loadTeacherDashboard(accessKey)}catch(error){teacherDashboardContent.textContent=error.message}
}

async function loadTeacherDashboard(accessKey){
  whiteboardArea.classList.add('hidden');practiceArea.classList.add('hidden');progressArea.classList.add('hidden');canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');teacherDashboard.classList.remove('hidden');teacherDashboardContent.textContent='Loading class performance…';setActiveMode(teacherDashboardButton);setLearningStatus('Loading Teacher View','thinking');
  showTeacherDashboard(await fetchTeacherDashboard(accessKey))
}

async function fetchTeacherDashboard(accessKey){
  const response=await fetch('/api/classroom/teacher/dashboard',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({access_key:accessKey,class_level:teacherClass.value})});const data=await response.json();if(!response.ok)throw new Error(data.detail||'Teacher dashboard unavailable');return data
}

function showTeacherDashboard(data){
  currentTeacherDashboard=data;whiteboardArea.classList.add('hidden');practiceArea.classList.add('hidden');progressArea.classList.add('hidden');canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');teacherDashboard.classList.remove('hidden');renderTeacherDashboard(data);setLearningStatus('Teacher View ready')
}

function filteredTeacherLearners(data,query='',status='all',sort='attention'){
  const normalized=query.trim().toUpperCase();const rows=(data.learner_rows||[]).filter(item=>(!normalized||item.learner_code.includes(normalized))&&(status==='all'||item.status.toLowerCase()===status));
  return rows.sort((left,right)=>sort==='code'?left.learner_code.localeCompare(right.learner_code):sort==='sessions'?right.sessions-left.sessions||left.learner_code.localeCompare(right.learner_code):(left.percentage===null)-(right.percentage===null)||(left.percentage??101)-(right.percentage??101)||left.learner_code.localeCompare(right.learner_code))
}

function renderTeacherDashboard(data){
  teacherDashboardContent.replaceChildren();const stats=document.createElement('div');stats.className='progress-stats';
  [[dcopy('learners'),data.learners],[dcopy('sessions'),data.sessions],[dcopy('questions'),data.questions],[dcopy('average'),`${data.average_percentage}%`]].forEach(([label,value])=>{const card=document.createElement('article');const name=document.createElement('span');name.textContent=label;const score=document.createElement('strong');score.textContent=value;card.append(name,score);stats.appendChild(card)});
  const insight=document.createElement('div');insight.className='teacher-insights';
  [[dcopy('strongest'),data.strongest_topic||dcopy('noData')],[dcopy('weakest'),data.weakest_topic||dcopy('noData')]].forEach(([label,value])=>{const card=document.createElement('article');const name=document.createElement('span');name.textContent=label;const topic=document.createElement('strong');topic.textContent=value;card.append(name,topic);insight.appendChild(card)});
  const recommendation=document.createElement('p');recommendation.className='teacher-recommendation';recommendation.textContent=teacherOverallAction(data);
  const diagnostic=data.diagnostic_summary,dl=diagnosticLabels[language.value]||diagnosticLabels.English;const diagnosticPanel=document.createElement('section');diagnosticPanel.className='teacher-weekly';const diagnosticTitle=document.createElement('h4');diagnosticTitle.textContent=dl.title;const diagnosticStats=document.createElement('div');diagnosticStats.className='teacher-weekly-stats';[[dl.completed,diagnostic.completed],[dl.learners,diagnostic.learners],[dl.average,`${diagnostic.average_percentage}%`],[dl.focus,diagnostic.common_focus_topic||dcopy('noData')]].forEach(([label,value])=>{const card=document.createElement('article');const name=document.createElement('span');name.textContent=label;const detail=document.createElement('strong');detail.textContent=value;card.append(name,detail);diagnosticStats.appendChild(card)});diagnosticPanel.append(diagnosticTitle,diagnosticStats);
  const week=data.weekly_summary;const weekly=document.createElement('section');weekly.className='teacher-weekly';const weeklyTitle=document.createElement('h4');weeklyTitle.textContent=dcopy('week');const weeklyStats=document.createElement('div');weeklyStats.className='teacher-weekly-stats';
  const change=week.change_points===null?dcopy('noCompare'):week.change_points>0?`+${week.change_points}`:week.change_points<0?`-${Math.abs(week.change_points)}`:dcopy('noChange');
  [[dcopy('sessions'),week.sessions],[dcopy('questions'),week.questions],[dcopy('score'),week.percentage===null?'—':`${week.percentage}%`],[dcopy('trend'),change],[dcopy('strongest'),week.strongest_topic||dcopy('noData')],[dcopy('attention'),week.weakest_topic||dcopy('noData')]].forEach(([label,value])=>{const card=document.createElement('article');const name=document.createElement('span');name.textContent=label;const detail=document.createElement('strong');detail.textContent=value;card.append(name,detail);weeklyStats.appendChild(card)});const weeklyAction=document.createElement('p');weeklyAction.textContent=teacherAction(data);weekly.append(weeklyTitle,weeklyStats,weeklyAction);
  const trend=document.createElement('section');trend.className='teacher-trend';const trendTitle=document.createElement('h4');trendTitle.textContent=dcopy('sixWeek');const bars=document.createElement('div');bars.className='teacher-trend-bars';
  data.weekly_trend.forEach(item=>{const column=document.createElement('div');const value=document.createElement('strong');value.textContent=item.percentage===null?'—':`${item.percentage}%`;const bar=document.createElement('i');bar.style.height=`${Math.max(item.percentage||0,4)}%`;bar.title=`${item.sessions} sessions · ${item.questions} questions`;const label=document.createElement('span');label.textContent=new Date(`${item.week_start}T00:00:00`).toLocaleDateString(undefined,{day:'numeric',month:'short'});column.append(value,bar,label);bars.appendChild(column)});trend.append(trendTitle,bars);
  const learners=document.createElement('section');learners.className='teacher-learner-table';const learnersHeading=document.createElement('div');learnersHeading.className='teacher-learner-heading';const learnersTitle=document.createElement('h4');learnersTitle.textContent='Learner progress';const learnersCount=document.createElement('span');learnersHeading.append(learnersTitle,learnersCount);const tools=document.createElement('div');tools.className='teacher-learner-tools';const search=document.createElement('input');search.type='search';search.placeholder='Search learner code';search.setAttribute('aria-label','Search learner code');const statusFilter=document.createElement('select');statusFilter.setAttribute('aria-label','Filter learner-code status');[['all','All codes'],['active','Active'],['retired','Retired']].forEach(([value,label])=>statusFilter.add(new Option(label,value)));const sort=document.createElement('select');sort.setAttribute('aria-label','Sort learner progress');[['attention','Needs attention'],['code','Learner code'],['sessions','Most sessions']].forEach(([value,label])=>sort.add(new Option(label,value)));tools.append(search,statusFilter,sort);const table=document.createElement('table');const header=document.createElement('thead');header.innerHTML='<tr><th>Learner code</th><th>Status</th><th>Sessions</th><th>Questions</th><th>Score</th><th>Support topic</th></tr>';const body=document.createElement('tbody');table.append(header,body);const empty=document.createElement('p');empty.className='progress-empty hidden';empty.textContent='No learner codes match these filters.';const drawLearners=()=>{body.replaceChildren();const rows=filteredTeacherLearners(data,search.value,statusFilter.value,sort.value);learnersCount.textContent=`${rows.length} of ${(data.learner_rows||[]).length}`;empty.classList.toggle('hidden',rows.length>0);rows.forEach(item=>{const row=document.createElement('tr');if(item.status==='Retired')row.className='retired';[item.learner_code,item.status,item.sessions,item.questions,item.percentage===null?'Not started':`${item.percentage}%`,item.support_topic||dcopy('noData')].forEach(value=>{const cell=document.createElement('td');cell.textContent=value;row.appendChild(cell)});body.appendChild(row)})};search.addEventListener('input',drawLearners);statusFilter.addEventListener('change',drawLearners);sort.addEventListener('change',drawLearners);learners.append(learnersHeading,tools,table,empty);drawLearners();
  const note=document.createElement('p');note.className='teacher-privacy-note';note.textContent='Learner codes are shown instead of names. Keep the code-to-name roster privately at school.';
  const topics=document.createElement('section');topics.className='topic-progress';const topicTitle=document.createElement('h4');topicTitle.textContent=dcopy('topicPerformance');topics.appendChild(topicTitle);data.topics.forEach(item=>{const row=document.createElement('article');row.textContent=`${item.topic}: ${item.percentage}% · ${item.questions} ${dcopy('questions').toLowerCase()}`;topics.appendChild(row)});teacherDashboardContent.append(stats,diagnosticPanel,weekly,insight,recommendation,trend,learners,note,topics);
}

async function refreshTeacherDashboard(){
  if(!teacherDashboardAccessKey)return;teacherDashboardContent.textContent=`Loading ${teacherClass.value} performance…`;learnerIdentity.textContent=`TEACHER DASHBOARD · ${teacherClass.value}`;
  try{showTeacherDashboard(await fetchTeacherDashboard(teacherDashboardAccessKey))}catch(error){teacherDashboardContent.textContent=error.message}
}

function downloadTeacherDashboardReport(){
  if(!currentTeacherDashboard)return;const data=currentTeacherDashboard;const week=data.weekly_summary;const diagnostic=data.diagnostic_summary;const rows=[['Robo-Teacher Privacy-Safe Class Report'],['Class',data.class_level],['Generated',new Date().toISOString()],[],['Diagnostic placement'],['Completed tests',diagnostic.completed],['Learners assessed',diagnostic.learners],['Average',`${diagnostic.average_percentage}%`],['Most common starting topic',diagnostic.common_focus_topic||'Not enough data'],[],['Learners',data.learners],['Sessions',data.sessions],['Questions',data.questions],['Average',`${data.average_percentage}%`],['Strongest topic',data.strongest_topic||'Not enough data'],['Weakest topic',data.weakest_topic||'Not enough data'],['Recommendation',data.recommendation],[],['Learner code','Status','Sessions','Questions','Percentage','Support topic'],...(data.learner_rows||[]).map(item=>[item.learner_code,item.status,item.sessions,item.questions,item.percentage??'Not started',item.support_topic||'']),[],['Topic','Sessions','Questions','Percentage'],...data.topics.map(item=>[item.topic,item.sessions,item.questions,`${item.percentage}%`]),[],['Week starting','Sessions','Questions','Percentage'],...data.weekly_trend.map(item=>[item.week_start,item.sessions,item.questions,item.percentage===null?'':`${item.percentage}%`])];
  const csv=rows.map(row=>row.map(value=>`"${String(value??'').replaceAll('"','""')}"`).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=`robo-teacher-${data.class_level.toLowerCase()}-class-report.csv`;link.click();URL.revokeObjectURL(url)
}

function learnerRosterKey(){return `roboTeacherPrivateRoster:${teacherClass.value}`}
function loadLearnerRoster(){try{const rows=JSON.parse(localStorage.getItem(learnerRosterKey())||'[]');return Array.isArray(rows)?rows:[]}catch(_error){return []}}
function saveLearnerRoster(rows){localStorage.setItem(learnerRosterKey(),JSON.stringify(rows));renderLearnerRoster()}
function nextLearnerCode(prefix,rows){const stem=`${prefix}-${teacherClass.value}-`;const used=rows.map(item=>item.code).filter(code=>code.startsWith(stem)).map(code=>Number(code.slice(stem.length))).filter(Number.isFinite);return `${stem}${String(Math.max(0,...used)+1).padStart(3,'0')}`}
async function teacherCodesRequest(action,payload={}){const response=await fetch('/api/classroom/teacher/codes',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({access_key:teacherDashboardAccessKey,class_level:teacherClass.value,action,...payload})}),data=await response.json();if(!response.ok)throw new Error(data.detail||'Learner-code manager unavailable');return data}
function mergeCentralRoster(data){const local=loadLearnerRoster(),names=new Map(local.map(item=>[item.code,item.name||'']));data.codes.forEach(item=>{if(!names.get(item.code)&&item.replaces&&names.get(item.replaces))names.set(item.code,names.get(item.replaces))});localStorage.setItem(learnerRosterKey(),JSON.stringify(data.codes.map(item=>({...item,active:item.status==='Active',name:names.get(item.code)||''}))));renderLearnerRoster();if(!data.storage_synced)learnerCodeManagerStatus.textContent+=' · Central storage is temporarily unavailable.'}
async function openLearnerCodeManager(){teacherDashboard.classList.add('hidden');learnerCodeManager.classList.remove('hidden');learnerCodeManagerStatus.textContent='Loading learner codes…';try{mergeCentralRoster(await teacherCodesRequest('list'))}catch(error){learnerCodeManagerStatus.textContent=error.message;renderLearnerRoster()}}
function renderLearnerRoster(){
  const rows=loadLearnerRoster();learnerCodeRoster.replaceChildren();learnerCodeManagerStatus.textContent=rows.length?`${rows.filter(item=>item.active).length} active · ${rows.filter(item=>!item.active).length} retired`:'No learner codes generated for this class yet.';
  if(!rows.length)return;
  const table=document.createElement('table'),head=document.createElement('thead'),body=document.createElement('tbody');head.innerHTML='<tr><th>No.</th><th>Learner code</th><th>Student name (private)</th><th>Status</th><th>Action</th></tr>';
  rows.forEach((item,index)=>{const row=document.createElement('tr');if(!item.active)row.className='retired';const number=document.createElement('td');number.textContent=index+1;const code=document.createElement('td');code.textContent=item.code;const nameCell=document.createElement('td');const name=document.createElement('input');name.value=item.name||'';name.placeholder='Write student name';name.disabled=!item.active;name.addEventListener('change',()=>{const latest=loadLearnerRoster(),match=latest.find(entry=>entry.code===item.code);if(match){match.name=name.value.trim();saveLearnerRoster(latest)}});nameCell.appendChild(name);const status=document.createElement('td');status.textContent=item.active?'Active':'Retired';const actionCell=document.createElement('td');const action=document.createElement('button');action.type='button';action.textContent=item.active?'Replace':'Replaced';action.disabled=!item.active;action.addEventListener('click',()=>replaceLearnerCode(item.code));actionCell.appendChild(action);row.append(number,code,nameCell,status,actionCell);body.appendChild(row)});table.append(head,body);learnerCodeRoster.appendChild(table)
}
async function replaceLearnerCode(code){
  const old=loadLearnerRoster().find(item=>item.code===code);if(!old||!old.active)return;learnerCodeManagerStatus.textContent=`Replacing ${code}…`;try{const data=await teacherCodesRequest('replace',{learner_code:code});mergeCentralRoster(data);const replacement=data.codes.find(item=>item.replaces===code);learnerCodeManagerStatus.textContent=`${code} retired. Give ${replacement?.code||'the new code'} to ${old.name||'the learner'}.`}catch(error){learnerCodeManagerStatus.textContent=error.message}
}
function rosterCsv(){const rows=loadLearnerRoster(),data=[['Robo-Teacher private learner-code roster'],['Class',teacherClass.value],['Generated',new Date().toISOString()],[],['Learner code','Student name','Status','Replaces'],...rows.map(item=>[item.code,item.name||'',item.active?'Active':'Retired',item.replaces||''])];return data.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\r\n')}
learnerCodeGenerator.addEventListener('submit',async event=>{event.preventDefault();const prefix=learnerCodePrefix.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g,'').replace(/^-+|-+$/g,''),count=Math.min(100,Math.max(1,Number(learnerCodeCount.value)||1));if(!prefix){learnerCodeManagerStatus.textContent='Enter a school prefix such as ISE.';return}learnerCodePrefix.value=prefix;learnerCodeManagerStatus.textContent='Generating learner codes…';try{mergeCentralRoster(await teacherCodesRequest('generate',{prefix,count}))}catch(error){learnerCodeManagerStatus.textContent=error.message}});
manageLearnerCodes.addEventListener('click',openLearnerCodeManager);closeLearnerCodes.addEventListener('click',()=>{learnerCodeManager.classList.add('hidden');teacherDashboard.classList.remove('hidden')});teacherClass.addEventListener('change',()=>{if(!learnerCodeManager.classList.contains('hidden'))void openLearnerCodeManager()});
downloadLearnerCodes.addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([rosterCsv()],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download=`robo-teacher-${teacherClass.value.toLowerCase()}-private-roster.csv`;link.click();URL.revokeObjectURL(url)});
printLearnerCodes.addEventListener('click',()=>window.print());

function qaStorage(){try{return JSON.parse(localStorage.getItem('roboTeacherQaChecklist')||'{}')}catch(_error){return {}}}
function displayDeviceTimings(){
  const navigation=performance.getEntriesByType('navigation')[0];
  if(!navigation){deviceTimingOutput.textContent='Navigation timings are unavailable in this browser.';return}
  const elapsed=(start,end)=>Number.isFinite(start)&&Number.isFinite(end)&&end>=start?`${Math.round(end-start)} ms`:'unavailable';
  const lines=[
    `Page load type: ${navigation.type==='reload'?'reload':navigation.type==='back_forward'?'back/forward':'new navigation'}`,
    `Connection setup: ${elapsed(navigation.connectStart,navigation.connectEnd)}`,
    `HTTPS setup: ${navigation.secureConnectionStart>0?elapsed(navigation.secureConnectionStart,navigation.connectEnd):'reused or unavailable'}`,
    `Request to first byte (network + server): ${elapsed(navigation.requestStart,navigation.responseStart)}`,
    `Page transfer: ${elapsed(navigation.responseStart,navigation.responseEnd)}`,
    `DOM ready: ${elapsed(0,navigation.domContentLoadedEventEnd)}`,
    `Page loaded: ${navigation.loadEventEnd>0?elapsed(0,navigation.loadEventEnd):'unavailable'}`,
  ];
  for(const path of ['/classroom/styles.css','/classroom/app.js']){
    const asset=performance.getEntriesByType('resource').find(entry=>{
      try{return new URL(entry.name).origin===location.origin&&new URL(entry.name).pathname===path}catch(_error){return false}
    });
    lines.push(`${path.split('/').pop()} transfer: ${asset?elapsed(asset.startTime,asset.responseEnd):'unavailable'}`);
  }
  deviceTimingOutput.textContent=lines.join('\n');
}
showDeviceTimings.addEventListener('click',displayDeviceTimings);
function showQaChecklist(){teacherDashboard.classList.add('hidden');qaChecklist.classList.remove('hidden');renderQaChecklist()}
function renderQaChecklist(){
  const saved=qaStorage();qaChecklistItems.replaceChildren();let total=0,completed=0,passed=0,blockers=0;
  Object.entries(qaChecks).forEach(([group,checks])=>{const section=document.createElement('section');section.className='qa-group';const heading=document.createElement('h4');heading.textContent=group;section.appendChild(heading);checks.forEach(check=>{total+=1;const key=`${group}:${check}`,record=saved[key]||{};if(record.status&&record.status!=='Not tested')completed+=1;if(record.status==='Pass')passed+=1;if(record.status==='Fail')blockers+=1;const row=document.createElement('div');row.className='qa-item';const label=document.createElement('label');label.textContent=check;const select=document.createElement('select');['Not tested','Pass','Fail','Needs improvement'].forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value;select.appendChild(option)});select.value=record.status||'Not tested';const note=document.createElement('input');note.placeholder='Optional test note';note.value=record.note||'';const save=()=>{const latest=qaStorage();latest[key]={status:select.value,note:note.value.trim(),updated:new Date().toISOString()};localStorage.setItem('roboTeacherQaChecklist',JSON.stringify(latest));renderQaChecklist()};select.addEventListener('change',save);note.addEventListener('change',save);row.append(label,select,note);section.appendChild(row)});qaChecklistItems.appendChild(section)});
  qaCompleted.textContent=`${completed}/${total}`;qaPassed.textContent=passed;qaBlockers.textContent=blockers;qaReleaseStatus.textContent=blockers?'Production release is blocked until every failed check is corrected.':completed===total?'All checks are complete with no release blockers. PR #9 can move to final approval.':'Complete every check before approving PR #9 for production.';
}
function downloadQaChecklistReport(){const saved=qaStorage();const rows=[['Robo-Teacher V2.5 Staging QA Report'],['Generated',new Date().toISOString()],[],['Test group','Check','Status','Note','Last updated']];Object.entries(qaChecks).forEach(([group,checks])=>checks.forEach(check=>{const record=saved[`${group}:${check}`]||{};rows.push([group,check,record.status||'Not tested',record.note||'',record.updated||''])}));const csv=rows.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=`robo-teacher-v25-qa-${new Date().toISOString().slice(0,10)}.csv`;link.click();URL.revokeObjectURL(url)}

function renderProgress(data){
  progressLoading.classList.add('hidden');progressLoading.classList.remove('error');setLearningStatus('Progress ready');
  if(!data.sessions&&!data.latest_diagnostic){progressEmpty.classList.remove('hidden');return}
  progressEmpty.classList.add('hidden');
  progressDashboard.classList.remove('hidden');progressSessions.textContent=data.sessions;progressQuestions.textContent=data.total_questions;
  progressAverage.textContent=`${data.average_percentage}%`;progressStrongest.textContent=data.strongest_topic||'—';progressRecommendation.textContent=learnerRecommendation(data)+(language.value==='English'&&data.misconception_focus?` ${data.misconception_focus.teaching_tip}`:'');document.querySelectorAll('[data-progress-label]').forEach(item=>{item.textContent=dcopy(item.dataset.progressLabel)});practiceRecommendation.textContent=dcopy('continue');
  const week=data.weekly_summary;weeklySessions.textContent=`${week.sessions} ${dcopy('sessions').toLowerCase()}`;weeklyQuestions.textContent=`${week.questions} ${dcopy('questions').toLowerCase()}`;weeklyScore.textContent=`${week.percentage}%`;
  weeklyImprovement.textContent=weeklyImprovementText(week);
  weeklyStrongest.textContent=week.strongest_topic||'—';weeklyFocus.textContent=week.focus_topic||'—';weeklyNextAction.textContent=weeklyAction(week);
  progressStorageNotice.classList.toggle('hidden',data.storage_synced);progressTopics.replaceChildren();recentSessions.replaceChildren();renderLearningPath(data.learning_path||[]);
  data.topics.forEach(item=>{
    const row=document.createElement('article');const label=document.createElement('div');const name=document.createElement('strong');const score=document.createElement('span');
    const labels=pathCopy[language.value]||pathCopy.English;const confidence=item.confidence&&item.confidence!=='none'?` · ${item.confidence} ${labels.confidence}`:'';
    name.textContent=item.topic;score.textContent=`${labels.mastery} ${item.mastery_estimate}%${confidence} · ${item.correct}/${item.attempted} ${labels.correct}`;label.append(name,score);
    const track=document.createElement('div');track.className='progress-track';const fill=document.createElement('i');fill.style.width=`${item.mastery_estimate}%`;track.appendChild(fill);row.append(label,track);progressTopics.appendChild(row);
  });
  data.recent_sessions.forEach(item=>{
    const row=document.createElement('article');const detail=document.createElement('div');const topic=document.createElement('strong');const meta=document.createElement('span');const score=document.createElement('b');
    topic.textContent=item.topic;meta.textContent=`${item.difficulty} · ${formatProgressDate(item.timestamp)}`;score.textContent=`${item.percentage}%`;detail.append(topic,meta);row.append(detail,score);recentSessions.appendChild(row);
  });
}

function formatProgressDate(value){
  const date=new Date(value);return Number.isNaN(date.getTime())?'Completed':date.toLocaleDateString(undefined,{day:'numeric',month:'short'});
}

function closeProgress(){
  progressArea.classList.add('hidden');if(canvasAnswer.textContent.trim())canvasWork.classList.remove('hidden');else canvasEmpty.classList.remove('hidden');setActiveMode(chatButton);setLearningStatus('Ready to learn');
}

function openPracticeFromProgress(){resetPracticeSetup();openPractice()}

function openRecommendedPractice(){
  resetPracticeSetup();practiceClass.value=learnerClass.value;updatePracticeTopics();
  if(currentProgress&&classTopics[learnerClass.value].includes(currentProgress.recommended_topic)){
    const selectedTerm=currentProgress.recommended_term||Object.entries(practiceCurriculum[learnerClass.value]).find(([,topics])=>topics.includes(currentProgress.recommended_topic))?.[0];
    if(selectedTerm){practiceTerm.value=selectedTerm;updatePracticeTopics();practiceTopic.value=currentProgress.recommended_topic}practiceDifficulty.value='Auto'
  }
  openPractice();
}

function openLearningPathTopic(term,topic){
  resetPracticeSetup();practiceClass.value=learnerClass.value;practiceTerm.value=term;updatePracticeTopics();practiceTopic.value=topic;
  practiceDifficulty.value='Auto';openPractice();
}

function renderLearningPath(terms){
  learningPath.replaceChildren();const labels=pathCopy[language.value]||pathCopy.English;
  terms.forEach(term=>{const section=document.createElement('section');const heading=document.createElement('h5');heading.textContent=term.term;const topics=document.createElement('div');topics.className='learning-path-topics';
    term.topics.forEach(item=>{const card=document.createElement('article');card.className=`learning-path-topic ${item.status.replace('_','-')}`;const copy=document.createElement('div');const name=document.createElement('strong');name.textContent=item.topic;const detail=document.createElement('span');detail.textContent=item.mastery_estimate===null?labels[item.status]:`${labels[item.status]} · ${labels.mastery} ${item.mastery_estimate}% · ${item.confidence} ${labels.confidence}`;copy.append(name,detail);const button=document.createElement('button');button.type='button';button.dataset.term=term.term;button.dataset.topic=item.topic;button.textContent=item.status==='recommended'?labels.continue:item.status==='not_started'?labels.start:labels.practise;button.setAttribute('aria-label',`${button.textContent.replace(' →','')} ${item.topic}`);card.append(copy,button);topics.appendChild(card)});
    section.append(heading,topics);learningPath.appendChild(section)});
}

function clearWhiteboard(){
  boardContext.save();boardContext.fillStyle='#ffffff';boardContext.fillRect(0,0,whiteboard.width,whiteboard.height);boardContext.restore();
  boardHasInk=false;
}

function openWhiteboard(){
  dismissLessonOverlays();restoreTeacherPanel();
  canvasEmpty.classList.add('hidden');canvasWork.classList.add('hidden');practiceArea.classList.add('hidden');progressArea.classList.add('hidden');whiteboardArea.classList.remove('hidden');setActiveMode(whiteboardButton);setLearningStatus('Whiteboard ready');
  if(!whiteboard.dataset.ready){clearWhiteboard();whiteboard.dataset.ready='true'}
}

function closeWhiteboard(){
  whiteboardArea.classList.add('hidden');
  if(canvasAnswer.textContent.trim())canvasWork.classList.remove('hidden');else canvasEmpty.classList.remove('hidden');setActiveMode(chatButton);setLearningStatus('Ready to learn');
}

function selectDrawingTool(tool){
  drawingTool=tool;penTool.classList.toggle('active',tool==='pen');eraserTool.classList.toggle('active',tool==='eraser');
}

function boardPoint(event){
  const rect=whiteboard.getBoundingClientRect();
  return {x:(event.clientX-rect.left)*whiteboard.width/rect.width,y:(event.clientY-rect.top)*whiteboard.height/rect.height};
}

function startDrawing(event){
  drawing=true;whiteboard.setPointerCapture(event.pointerId);const point=boardPoint(event);
  boardContext.beginPath();boardContext.moveTo(point.x,point.y);event.preventDefault();
}

function drawOnWhiteboard(event){
  if(!drawing)return;const point=boardPoint(event);
  boardContext.lineCap='round';boardContext.lineJoin='round';
  boardContext.strokeStyle=drawingTool==='eraser'?'#ffffff':'#10203a';
  boardContext.lineWidth=drawingTool==='eraser'?34:6;
  boardContext.lineTo(point.x,point.y);boardContext.stroke();event.preventDefault();
  if(drawingTool==='pen')boardHasInk=true;
}

function stopDrawing(event){
  if(!drawing)return;drawOnWhiteboard(event);drawing=false;boardContext.closePath();
}

async function submitWhiteboard(){
  if(!boardHasInk){addMessage('Please write a Maths problem or show some working on the whiteboard first.','teacher');return;}
  // This runs inside the learner's tap. Keep the audio session active while
  // the server reads the board so mobile browsers permit automatic playback.
  stopTeacherAudio();
  try{await startAudioKeepAlive()}catch(_error){/* The written answer still works without audio. */}
  submitBoardButton.disabled=true;submitBoardButton.textContent='Preparing…';
  const imageData=whiteboard.toDataURL('image/png');
  problemPreview.src=imageData;canvasWork.classList.remove('text-only');problemPreview.hidden=false;
  backToWhiteboard.classList.remove('hidden');whiteboardArea.classList.add('hidden');
  canvasEmpty.classList.add('hidden');canvasWork.classList.remove('hidden');
  canvasStatus.textContent='Robo-Teacher is reading your whiteboard…';canvasAnswer.textContent='';
  const thinking=addMessage('I’m reading the Maths work on your whiteboard…','teacher');
  try{
    const token=await ensureSession();
    const response=await fetch('/api/classroom/whiteboard',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({session_token:token,image_data:imageData,caption:question.value.trim(),language:language.value})});
    const data=await response.json();
    if(response.status===401){sessionToken=null;throw new Error('session');}
    if(!response.ok)throw new Error(data.detail||'request');
    showCanvasAnswer(data.reply,'Whiteboard solution ready',true);
    void speakText(data.reply,true);
    thinking.textContent='I’ve placed the complete whiteboard explanation on the Teaching Canvas.';question.value='';
  }catch(err){
    stopTeacherAudio();
    const detail=err.message||'';
    thinking.textContent=detail&&!['request','session','Failed to fetch'].includes(detail)?detail:'I could not send that whiteboard. Please return to it and try again.';
    canvasStatus.textContent='Whiteboard needs attention';
  }finally{submitBoardButton.disabled=false;submitBoardButton.textContent='Ask Teacher →';}
}

function setRecordingState(recording){
  micButton.classList.toggle('recording',recording);
  micButton.textContent=recording?'Stop':'Voice';setLearningStatus(recording?'Listening':'Preparing your answer',recording?'listening':'thinking');
  micButton.setAttribute('aria-label',recording?'Stop voice question':'Start voice question');
}

async function toggleRecording(){
  if(mediaRecorder&&mediaRecorder.state==='recording'){mediaRecorder.stop();return;}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
    addMessage('Voice recording is not supported in this browser. Please type your question instead.','teacher');return;
  }
  try{
    if(currentLesson)pauseLessonForQuestion('voice');
    // A learner starting a new question always interrupts the current answer.
    stopTeacherAudio();
    // Unlock audio during the learner's click so the later automatic spoken
    // answer is not blocked after transcription and tutoring have completed.
    await startAudioKeepAlive();
    await ensureSession();
    micStream=await navigator.mediaDevices.getUserMedia({audio:true});recordedChunks=[];
    const preferred=['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4'];
    const mimeType=preferred.find(type=>MediaRecorder.isTypeSupported(type));
    mediaRecorder=mimeType?new MediaRecorder(micStream,{mimeType}):new MediaRecorder(micStream);
    mediaRecorder.addEventListener('dataavailable',event=>{if(event.data.size)recordedChunks.push(event.data)});
    mediaRecorder.addEventListener('stop',finishRecording,{once:true});
    mediaRecorder.start();setRecordingState(true);
    addMessage('Listening… Tap Stop when you finish your Maths question.','teacher');
  }catch(_){
    stopTeacherAudio();stopMicTracks();setRecordingState(false);
    addMessage('I could not access the microphone. Please allow microphone access or type your question.','teacher');
  }
}

function stopMicTracks(){if(micStream){micStream.getTracks().forEach(track=>track.stop());micStream=null}}

async function finishRecording(){
  setRecordingState(false);stopMicTracks();
  const type=(mediaRecorder?.mimeType||recordedChunks[0]?.type||'audio/webm').split(';',1)[0];
  const blob=new Blob(recordedChunks,{type});mediaRecorder=null;recordedChunks=[];
  if(!blob.size){stopTeacherAudio();addMessage('I did not receive any audio. Please try recording again.','teacher');return;}
  if(blob.size>12*1024*1024){stopTeacherAudio();addMessage('That recording is too large. Please keep it shorter and try again.','teacher');return;}
  const thinking=addMessage('I’m listening carefully to your Maths question…','teacher');
  micButton.disabled=true;
  try{
    const token=await ensureSession();const body=new FormData();body.append('session_token',token);body.append('language',language.value);
    const checkpoint=lessonInterruption||captureLessonCheckpoint();
    const videoContext=checkpoint?.video;
    if(window.RoboTeacherVideos?.validCheckpoint(videoContext)){
      body.append('video_id',videoContext.id);
      body.append('video_time',String(videoContext.time));
    }
    const lessonStep=checkpoint?.step?.trim();
    if(lessonStep)body.append('lesson_step',Array.from(lessonStep).slice(0,1000).join(''));
    body.append('audio',blob,`maths-question.${type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm'}`);
    const response=await fetch('/api/classroom/audio',{method:'POST',headers:{'Accept':'application/json'},body});
    const data=await response.json();
    if(response.status===401){sessionToken=null;throw new Error('session');}
    if(!response.ok)throw new Error(data.detail||'request');
    if(lessonInterruption){
      recordedVoiceCheckpoints.add(lessonInterruption);
      lessonHistory.push(lessonInterruption);
      lessonInterruption=null;
      lessonDirector.classList.remove('lesson-paused');
    }
    canvasWork.classList.add('text-only');problemPreview.hidden=true;
    backToWhiteboard.classList.add('hidden');
    showCanvasAnswer(data.reply,'Voice question explained',true);
    // Start reading as soon as the written voice answer reaches the canvas.
    void speakText(data.reply,true,true);
    thinking.textContent='I’ve placed the complete answer to your voice question on the Teaching Canvas.';
  }catch(err){
    stopTeacherAudio();
    const detail=err.message||'';
    thinking.textContent=detail&&!['request','session','Failed to fetch'].includes(detail)?detail:'I could not process that recording. Please try again or type your question.';
  }finally{micButton.disabled=false;}
}

async function simplifyCurrentAnswer(){
  const currentAnswer=canvasAnswer.textContent.trim();
  if(!currentAnswer){addMessage('Ask a Maths question first, then I can explain the answer more simply.','teacher');return;}
  stopTeacherAudio();
  try{await startAudioKeepAlive()}catch(_error){/* The simpler written answer still works without audio. */}
  simplifyButton.disabled=true;simplifyButton.textContent='Simplifying…';
  setLearningStatus('Preparing a simpler explanation','thinking');
  const thinking=addMessage('I’m rewriting that explanation in a simpler way…','teacher');
  try{
    const token=await ensureSession();
    const response=await fetch('/api/classroom/simplify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:currentAnswer,session_token:token,language:language.value})});
    const data=await response.json();
    if(response.status===401){sessionToken=null;throw new Error('session')}
    if(!response.ok)throw new Error(data.detail||'simplify');
    recordLearningSignal('simplifications');showCanvasAnswer(data.explanation,'Simpler explanation',true);
    void speakText(data.explanation,true);
    thinking.textContent='I’ve simplified the explanation and added a familiar example.';
  }catch(error){
    stopTeacherAudio();
    thinking.textContent=error.message&&!['simplify','session'].includes(error.message)?error.message:'I could not simplify that explanation right now. Please try again.';
    setLearningStatus('Simpler explanation needs another try','attention');
  }finally{simplifyButton.disabled=false;simplifyButton.textContent='Explain Simpler';}
}

async function startUnderstandingCheck(){
  const currentAnswer=canvasAnswer.textContent.trim();
  if(!currentAnswer){addMessage('Ask a Maths question first, then I can check your understanding.','teacher');return;}
  stopTeacherAudio();understandingButton.disabled=true;understandingButton.textContent='Preparing…';
  setLearningStatus('Preparing one understanding question','thinking');
  try{
    const token=await ensureSession();
    const response=await fetch('/api/classroom/understanding/start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:currentAnswer,session_token:token,language:language.value})});
    const data=await response.json();
    if(response.status===401){sessionToken=null;throw new Error('session')}
    if(!response.ok)throw new Error(data.detail||'understanding');
    dismissLessonOverlays();understandingCheckId=data.check_id;understandingQuestion.textContent=data.question;understandingChoices.replaceChildren();
    data.choices.forEach((choice,index)=>{
      const label=document.createElement('label');const input=document.createElement('input');const span=document.createElement('span');
      input.type='radio';input.name='understandingChoice';input.value=String(index);input.required=true;span.textContent=choice;label.append(input,span);understandingChoices.appendChild(label);
    });
    understandingFeedback.className='practice-feedback hidden';understandingFeedback.textContent='';
    canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');understandingArea.classList.remove('hidden');enterTeachingStage('check');
    setLearningStatus('Choose the best answer');
  }catch(error){
    addMessage(error.message&&!['understanding','session'].includes(error.message)?error.message:'I could not prepare the question right now. Please try again.','teacher');
    setLearningStatus('Understanding check needs another try','attention');
  }finally{understandingButton.disabled=false;understandingButton.textContent='Check Understanding';}
}

async function submitUnderstandingAnswer(event){
  event.preventDefault();const selected=understandingForm.querySelector('input[name="understandingChoice"]:checked');
  if(!selected||!understandingCheckId)return;
  const submitButton=understandingForm.querySelector('button[type="submit"]');submitButton.disabled=true;submitButton.textContent='Checking…';
  try{
    const token=await ensureSession();
    const response=await fetch('/api/classroom/understanding/answer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({session_token:token,check_id:understandingCheckId,choice_index:Number(selected.value)})});
    const data=await response.json();if(!response.ok)throw new Error(data.detail||'answer');
    recordLearningSignal(data.correct?'correct':'incorrect');
    understandingChoices.querySelectorAll('label').forEach((label,index)=>{label.classList.toggle('correct-choice',index===data.correct_index);label.querySelector('input').disabled=true});
    understandingFeedback.textContent=`${data.correct?'Correct!':'Not quite.'} ${data.feedback}`;
    understandingFeedback.className=`practice-feedback ${data.correct?'correct':'incorrect'}`;
    setLearningStatus(data.correct?'You understood it':'Review the explanation and try another check',data.correct?'success':'attention');
    submitButton.textContent=data.correct?'Correct':'Checked';
  }catch(error){understandingFeedback.textContent=error.message||'I could not check that answer. Please try again.';understandingFeedback.className='practice-feedback incorrect';submitButton.disabled=false;submitButton.textContent='Check my answer';}
}

function closeUnderstandingCheck(){
  understandingArea.classList.add('hidden');understandingCheckId=null;
  restoreTeachingStage();
}

let visualPreparationRequest=0;
async function showVisualExplanation(){
  const lesson=(currentLesson?.text||canvasAnswer.textContent).trim();if(!lesson){addMessage('Ask a Maths question first, then I can show a visual explanation.','teacher');return;}
  const visualTicket=lessonController.begin('media-loading');
  const preparationRequest=++visualPreparationRequest;
  stopTeacherAudio();visualButton.disabled=true;visualButton.textContent='Preparing…';setLearningStatus('Drawing a lesson visual','thinking');
  try{
    const token=await ensureSession();let response;let data;
    for(let attempt=1;attempt<=3;attempt++){
      if(!lessonController.owns(visualTicket))return;
      response=await fetch('/api/classroom/visual',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:lesson,session_token:token,language:language.value})});data=await response.json();
      if(!lessonController.owns(visualTicket))return;
      if(response.ok)break;
      if(![429,503].includes(response.status)||attempt===3)throw new Error(data.detail||'visual');
      setLearningStatus(`Visual busy — retrying (${attempt}/2)`,'thinking');
      await new Promise(resolve=>setTimeout(resolve,attempt*450));
    }
    if(!response.ok)throw new Error(data.detail||'visual');dismissLessonOverlays();renderVisualAid(data);canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');visualArea.classList.remove('hidden');
    enterTeachingStage('visual');setLearningStatus('Visual explanation ready','success');
  }catch(error){if(!lessonController.owns(visualTicket))return;addMessage(error.message&&!['visual'].includes(error.message)?error.message:'I could not prepare the visual right now. Please try again.','teacher');setLearningStatus('Visual needs another try','attention');}
  finally{if(preparationRequest===visualPreparationRequest){visualButton.disabled=false;visualButton.textContent='Show Visual';}}
}

function renderVisualAid(data,savedGraph){
  activeCoordinateGraph=null;
  visualTitle.textContent=data.title;visualCaption.textContent=data.caption;visualGraphic.replaceChildren();visualGraphic.dataset.kind=data.kind;
  if(data.kind==='square_grid'){const total=Math.round(data.items[0].value),side=Math.round(Math.sqrt(total)),grid=document.createElement('div');grid.className='square-grid';grid.style.setProperty('--grid-side',String(side));for(let index=0;index<total;index++){const cell=document.createElement('span');cell.setAttribute('aria-hidden','true');grid.appendChild(cell)}const label=document.createElement('strong');label.textContent=`${side} × ${side} = ${total}`;visualGraphic.append(grid,label);return;}
  if(data.kind==='fraction'){const numerator=Math.round(data.items[0].value),denominator=Math.round(data.items[1].value),model=document.createElement('div');model.className='fraction-model';model.style.setProperty('--fraction-parts',String(denominator));for(let index=0;index<denominator;index++){const part=document.createElement('span');if(index<numerator)part.className='shaded';model.appendChild(part)}const label=document.createElement('strong');label.textContent=`${numerator}/${denominator}`;visualGraphic.append(model,label);return;}
  if(data.kind==='balance'){const beam=document.createElement('div');beam.className='balance-model';data.items.slice(0,2).forEach(item=>{const side=document.createElement('div'),value=document.createElement('strong'),label=document.createElement('span');value.textContent=String(item.value);label.textContent=item.label;side.append(value,label);beam.appendChild(side)});visualGraphic.appendChild(beam);return;}
  if(data.kind==='geometry'){window.RoboTeacherGeometry.renderGeometry(visualGraphic,data.items?.[0]?.label);return;}
  if(data.kind==='inequality_number_line'){
    const namespace='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(namespace,'svg');
    svg.setAttribute('viewBox','0 0 320 96');
    svg.setAttribute('width','100%');
    svg.style.maxWidth='420px';
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label',data.title+'. '+data.caption);
    const add=(tag,attributes)=>{
      const node=document.createElementNS(namespace,tag);
      for(const [name,value] of Object.entries(attributes))node.setAttribute(name,value);
      svg.appendChild(node);
      return node;
    };
    const left=data.direction==='left';
    const tip=left?20:300;
    const tail=left?34:286;
    add('path',{d:'M20 42H300 M20 42l9 -5 M20 42l9 5 M300 42l-9 -5 M300 42l-9 5',fill:'none',stroke:'currentColor'});
    add('path',{d:`M160 42H${tip} M${tail} 34L${tip} 42L${tail} 50`,fill:'none',stroke:'#0284c7','stroke-width':4,'stroke-linejoin':'round'});
    add('circle',{cx:160,cy:42,r:7,fill:data.included?'#0284c7':'Canvas',stroke:'#0284c7','stroke-width':4});
    add('text',{x:160,y:72,'text-anchor':'middle',fill:'currentColor'}).textContent=data.items[0].label;
    visualGraphic.appendChild(svg);
    return;
  }
  if(data.kind==='coordinate'){
    const items=data.items.slice(0,8).map(item=>({label:String(item.label).slice(0,160)}));
    const graph=window.RoboTeacherGraphs.renderCoordinateGraph(visualGraphic,items,data.title,{saved:savedGraph,onChange:saveClassroomSnapshot});
    if(graph)activeCoordinateGraph={checkpoint:()=>({title:data.title,caption:data.caption,items,state:graph.checkpoint()})};
    return;
  }
  const max=Math.max(...data.items.map(item=>Math.abs(item.value)),1);
  data.items.forEach((item,index)=>{const node=document.createElement('div');node.className='visual-item';const mark=document.createElement('strong');const label=document.createElement('span');label.textContent=item.label;if(data.kind==='steps')mark.textContent=String(index+1);else if(data.kind==='bars'){mark.style.width=`${Math.max(12,Math.abs(item.value)/max*100)}%`;mark.textContent=String(item.value)}else mark.textContent=String(item.value);node.append(mark,label);visualGraphic.appendChild(node);});
}

function restoreTeacherPanel(){setTeacherPanelMinimized(false)}

function stopLessonMedia(){currentWorkedExample=null;if(mediaReplayPlayer){mediaReplayPlayer.dispose();mediaReplayPlayer=null}mediaFrame.removeAttribute('src');mediaArea.classList.add('hidden')}

function dismissLessonOverlays(){stopLessonMedia();visualArea.classList.add('hidden');understandingArea.classList.add('hidden')}

function restoreCoordinateVisual(saved){
  if(!saved||typeof saved.title!=='string'||saved.title.length>300||typeof saved.caption!=='string'||saved.caption.length>1000||
     !Array.isArray(saved.items)||saved.items.length>8||!saved.items.every(item=>typeof item?.label==='string'&&item.label.length<=160)||
     !window.RoboTeacherGraphs.coordinateLayout(saved.items))return false;
  clearTimeout(lessonChoreography.timer);
  dismissLessonOverlays();
  renderVisualAid({...saved,kind:'coordinate'},saved.state);
  canvasWork.classList.add('hidden');
  canvasEmpty.classList.add('hidden');
  visualArea.classList.remove('hidden');
  enterTeachingStage('visual');
  return true;
}

function restoreLessonVisual(checkpoint){
  if(checkpoint.coordinateGraph&&restoreCoordinateVisual(checkpoint.coordinateGraph))return;
  const visual=lessonVisualCheckpoints.get(checkpoint);
  if(!visual)return;
  clearTimeout(lessonChoreography.timer);
  dismissLessonOverlays();
  visualTitle.textContent=visual.title;
  visualCaption.textContent=visual.caption;
  visualGraphic.dataset.kind=visual.kind;
  activeCoordinateGraph=null;
  visualGraphic.replaceChildren(...visual.nodes);
  canvasWork.classList.add('hidden');
  canvasEmpty.classList.add('hidden');
  visualArea.classList.remove('hidden');
  enterTeachingStage('visual');
}

function closeVisualExplanation(){visualArea.classList.add('hidden');restoreTeachingStage()}

let mediaPreparationRequest=0;
let videoCatalogueRefresh=null;
async function ensureTopicVideoCatalogue(id){
  if(typeof id!=='string'||!/^[a-z0-9-]{1,80}$/.test(id))return false;
  if(window.RoboTeacherVideos?.getTopicVideo(id))return true;
  if(!videoCatalogueRefresh){
    videoCatalogueRefresh=new Promise(resolve=>{
      const script=document.createElement('script');let finished=false;
      const finish=loaded=>{if(finished)return;finished=true;clearTimeout(timer);script.remove();resolve(loaded)};
      const timer=setTimeout(()=>finish(false),8000);
      script.src='/classroom/topic_video.js?refresh='+Date.now();
      script.onload=()=>finish(true);script.onerror=()=>finish(false);
      document.head.appendChild(script);
    }).finally(()=>{videoCatalogueRefresh=null});
  }
  return await videoCatalogueRefresh&&Boolean(window.RoboTeacherVideos?.getTopicVideo(id));
}
async function openLessonMedia(){
  const lesson=(currentLesson?.text||Array.from(canvasAnswer.querySelectorAll('p')).map(item=>item.innerText.trim()).filter(Boolean).join('\n')||canvasAnswer.innerText).trim();if(!lesson){addMessage('Ask a Maths question first, then I can show an example.','teacher');return;}
  const mediaTicket=lessonController.begin('media-loading');
  const preparationRequest=++mediaPreparationRequest;
  stopTeacherAudio();mediaButton.disabled=true;mediaButton.textContent='Preparing…';setLearningStatus('Preparing a learning example','thinking');
  try{
    let response;
    for(let attempt=0;attempt<2;attempt++){
      const token=await ensureSession();if(!lessonController.owns(mediaTicket))return;
      response=await fetch('/api/classroom/media',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:lesson,session_token:token,language:language.value})});
      if(!lessonController.owns(mediaTicket))return;
      if(response.status!==401||attempt===1)break;
      if(sessionToken===token)sessionToken=null;
    }
    const data=await response.json();if(!lessonController.owns(mediaTicket))return;
    if(!response.ok)throw new Error(data.detail||'I could not prepare that example. Please try again.');
    if(data.kind==='video'){
      const available=await ensureTopicVideoCatalogue(data.video_id);
      if(!lessonController.owns(mediaTicket))return;
      if(!available)throw new Error('The video could not load. Your explanation is still here; please try the example again.');
    }
    dismissLessonOverlays();renderLessonMedia(data);canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');mediaArea.classList.remove('hidden');enterTeachingStage('example');setLearningStatus('Learning example ready','success');
  }
  catch(error){if(!lessonController.owns(mediaTicket))return;addMessage(error.message||'I could not prepare that example. Please try again.','teacher');setLearningStatus('Example needs another try','attention');}
  finally{if(preparationRequest===mediaPreparationRequest){mediaButton.disabled=false;mediaButton.textContent='Watch or Explore';}}
}

function renderLessonMedia(data,exampleIndex=0){
  currentWorkedExample=null;
  if(mediaReplayPlayer){mediaReplayPlayer.dispose();mediaReplayPlayer=null}mediaTitle.textContent=data.title;mediaSource.textContent=`Source: ${data.source}`;mediaFrame.classList.add('hidden');mediaReplay.classList.add('hidden');mediaFrame.removeAttribute('src');mediaReplay.replaceChildren();
  closeMediaButton.textContent=data.kind==='simulation'?'← Exit simulation':data.kind==='video'?'← Exit video':'← Exit example';closeMediaButton.setAttribute('aria-label',`Exit ${data.kind==='simulation'?'simulation':data.kind==='video'?'video':'example'} and return to the lesson`);if(data.kind==='simulation'){if(window.RoboTeacherPrivacy&&!window.RoboTeacherPrivacy.externalContentAllowed()){window.RoboTeacherPrivacy.requestExternalContent(data.url,data.title);return}mediaFrame.src=data.url;mediaFrame.classList.remove('hidden');return;}
  if(data.kind==='video'){
    mediaReplay.classList.remove('hidden');
    mediaReplayPlayer=window.RoboTeacherVideos.renderTopicVideo(mediaReplay,data.video_id,{ask:askTopicVideo,continueTeacher:continueTeacherAfterVideo,onCheckpoint:()=>saveClassroomSnapshot()},data.startTime||0);
    if(!mediaReplayPlayer)mediaReplay.textContent='This video is unavailable. Return to the explanation.';
    return;
  }
  currentWorkedExample={title:data.title,source:data.source,steps:data.steps.slice()};
  mediaReplay.classList.remove('hidden');mediaReplayPlayer=window.RoboTeacherExamples.renderExampleReplay(mediaReplay,data.steps,window,{read:text=>{if(teachingStage.mode==='example')void speakText(text,false,false,true)},readToEnd:text=>teachingStage.mode==='example'?speakText(text,false,false,true,true):Promise.resolve(false),stop:()=>stopTeacherAudio(),ask:askWorkedExampleStep,pause:()=>void pauseTeacherAudio(),resume:()=>void resumeTeacherAudio(),onStep:()=>saveClassroomSnapshot()},exampleIndex);
}

function askWorkedExampleStep(text,index){
  if(teachingStage.mode!=='example'||!currentWorkedExample)return;
  const base=teachingStage.checkpoint||captureLessonCheckpoint();if(!base)return;
  const checkpoint={...base,steps:base.steps.slice(),step:text,example:{...currentWorkedExample,steps:currentWorkedExample.steps.slice(),index}};
  closeLessonMedia();pauseLessonForQuestion();lessonInterruption=checkpoint;
  question.placeholder='Ask a question about this example step…';question.focus();saveClassroomSnapshot();
}

function restoreWorkedExample(example){
  if(!example||typeof example.title!=='string'||example.title.length>300||typeof example.source!=='string'||example.source.length>300||!Array.isArray(example.steps)||!example.steps.length||example.steps.length>8||!example.steps.every(t=>typeof t==='string'&&t.trim()&&t.length<=4000)||!Number.isInteger(example.index)||example.index<0||example.index>=example.steps.length)return;
  clearTimeout(lessonChoreography.timer);
  dismissLessonOverlays();renderLessonMedia({kind:'replay',title:example.title,source:example.source,steps:example.steps.slice()},example.index);
  canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');mediaArea.classList.remove('hidden');enterTeachingStage('example');
}

function askTopicVideo(){
  const checkpoint=captureLessonCheckpoint();
  closeLessonMedia();pauseLessonForQuestion();lessonInterruption=checkpoint;
  question.placeholder='Ask a question about this video…';question.focus();saveClassroomSnapshot();
}

function continueTeacherAfterVideo(){
  if(teachingStage.mode!=='example'||!mediaReplayPlayer?.getCheckpoint||!currentLesson)return;
  closeLessonMedia();
  const step=currentLesson?.steps[currentLesson.index];
  if(step)void speakText(step,false,true);
}

function restoreTopicVideo(video){
  if(!window.RoboTeacherVideos.validCheckpoint(video))return;
  const data=window.RoboTeacherVideos.getTopicVideo(video.id);
  clearTimeout(lessonChoreography.timer);dismissLessonOverlays();
  renderLessonMedia({kind:'video',video_id:video.id,title:data.title,source:'Robo-Teacher',startTime:video.time});
  canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');mediaArea.classList.remove('hidden');enterTeachingStage('example');
}

function closeLessonMedia(){stopLessonMedia();restoreTeachingStage()}

async function handleImage(file,source='upload'){
  if(!file)return;
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)){
    addMessage('Please choose a JPEG, PNG, or WebP image.','teacher');return;
  }
  if(file.size>8*1024*1024){addMessage('Please choose an image no larger than 8 MB.','teacher');return;}
  if(previewUrl)URL.revokeObjectURL(previewUrl);
  previewUrl=URL.createObjectURL(file);problemPreview.src=previewUrl;
  canvasWork.classList.remove('text-only');problemPreview.hidden=false;
  backToWhiteboard.classList.toggle('hidden',source!=='whiteboard');
  whiteboardArea.classList.add('hidden');
  canvasEmpty.classList.add('hidden');canvasWork.classList.remove('hidden');
  canvasStatus.textContent='Robo-Teacher is reading your image…';canvasAnswer.textContent='';setLearningStatus('Reading your image','thinking');
  const thinking=addMessage('I’m reading the Maths problem in your image…','teacher');
  uploadButton.disabled=true;cameraButton.disabled=true;
  try{
    const token=await ensureSession();
    const body=new FormData();body.append('session_token',token);body.append('language',language.value);body.append('image',file);
    const caption=question.value.trim();if(caption)body.append('caption',caption);
    const response=await fetch('/api/classroom/image',{method:'POST',headers:{'Accept':'application/json'},body});
    const data=await response.json();
    if(response.status===401){sessionToken=null;throw new Error('session');}
    if(!response.ok)throw new Error(data.detail||'request');
    showCanvasAnswer(data.reply,'Teaching response ready');
    thinking.textContent='I’ve placed the complete image explanation on the Teaching Canvas.';
    question.value='';
  }catch(err){
    const message=err.message&&!['request','session','Failed to fetch'].includes(err.message)?err.message:'I could not read that image. Please try a clearer photo.';
    thinking.textContent=message;canvasStatus.textContent='Image needs attention';
  }finally{uploadButton.disabled=false;cameraButton.disabled=false;imageUpload.value='';cameraCapture.value='';}
}

let activeChatTurn=null;
function ownsClassroomQuestion(turn){
  return activeChatTurn===turn&&lessonController.owns(turn.ticket)&&currentLesson===turn.lesson&&
    currentLesson?.index===turn.index&&language.value===turn.language&&
    learnerClass.value===turn.classLevel&&learnerCode.value===turn.code&&learnerNickname.value===turn.nickname&&
    !classroom.classList.contains('hidden')&&!subjectClassroom?.isOpen()&&document.querySelector('.class-tools [data-mode].active')===turn.mode&&classroomModeRevision===turn.modeRevision&&
    (!turn.session||sessionToken===turn.session);
}
async function submitClassroomQuestion(e){
  e.preventDefault();const text=question.value.trim();if(!text||sendButton.disabled)return;
  const recovery=pendingChatRecovery?.text===text?pendingChatRecovery:null;
  const interruptedLesson=recovery?.interruptedLesson||lessonInterruption||captureLessonCheckpoint(true);
  const interruptedStep=interruptedLesson?.step||currentLesson?.steps?.[interruptedLesson?.index]||interruptedLesson?.text||'';
  const lessonQuestion=interruptedLesson?`The learner paused this lesson step: "${interruptedStep}"\n\nTheir question is: ${text}`:text;
  const requestText=`${adaptivePromptContext()}\n\n${lessonQuestion}`;
  stopTeacherAudio();clearTimeout(lessonChoreography.timer);stopLessonMedia();
  const turn={ticket:lessonController.begin('question'),lesson:currentLesson,index:currentLesson?.index,language:language.value,
    classLevel:learnerClass.value,code:learnerCode.value,nickname:learnerNickname.value,session:sessionToken,recognition:handsFree.recognition,mode:document.querySelector('.class-tools [data-mode].active'),modeRevision:classroomModeRevision};
  activeChatTurn=turn;let accepted=false;
  if(!recovery)addMessage(text,'student');sendButton.disabled=true;sendButton.textContent='Thinking…';setLearningStatus(recovery?'Connection restored — continuing your question':'Working through your question','thinking');
  const thinking=addMessage(recovery?'Your connection is back. I’m continuing from where we stopped…':'Let me work through that with you…','teacher');
  try{
    const token=await ensureSession();
    if(!ownsClassroomQuestion(turn))return;
    turn.session=token;
    const response=await fetch('/api/classroom/chat',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({message:requestText,session_token:token,language:recovery?.language||language.value,video_context:window.RoboTeacherVideos?.validCheckpoint(interruptedLesson?.video)?{id:interruptedLesson.video.id,time:interruptedLesson.video.time}:undefined})});
    const data=await response.json();
    if(!ownsClassroomQuestion(turn))return;
    if(response.status===401){sessionToken=null;turn.session=null;throw new Error('session');}
    if(!response.ok)throw new Error(data.detail||'request');
    if(typeof data.reply!=='string'||!data.reply.trim()||isServiceFailureReply(data.reply))throw new Error('Please wait and try again.');
    if(interruptedLesson){lessonHistory.push(interruptedLesson);lessonInterruption=null;lessonDirector.classList.remove('lesson-paused')}
    canvasWork.classList.add('text-only');problemPreview.hidden=true;
    backToWhiteboard.classList.add('hidden');
    const spokenFollowUp=handsFree.processing&&Boolean(interruptedLesson);
    showCanvasAnswer(data.reply,'Worked solution',handsFree.enabled);
    accepted=true;
    if(handsFree.enabled){
      const answer=currentLesson;
      const recognition=handsFree.recognition;
      const playback=speakText(data.reply,true,true,false,spokenFollowUp);
      const context={spokenFollowUp,recognition,answer,answerIndex:answer?.index,interruptedLesson,learnerSession:sessionToken,spokenLanguage:language.value,speechRequest:teacherSpeechRequest};
      void playback.then(played=>finishHandsFreeFollowUp(played,context));
    }
    thinking.textContent='I’ve placed the complete worked solution on the Teaching Canvas.';if(question.value.trim()===text)question.value='';clearPendingChatRecovery();
  }catch(err){
    if(!accepted&&!ownsClassroomQuestion(turn))return;
    if(isConnectionFailure(err)){
      savePendingChatRecovery({text,interruptedLesson,language:recovery?.language||language.value});thinking.textContent='Connection lost. Your question and lesson position are saved. I’ll continue automatically when the internet returns.';setLearningStatus('Waiting for internet — lesson saved','paused');
    }else{clearPendingChatRecovery();thinking.textContent=err.message&&/wait|waking/.test(err.message)?err.message:'I could not finish that answer. Your question is still in the box; please try again.';setLearningStatus('Question kept — please try again','paused');}
  }finally{
    if(activeChatTurn===turn){
      const stillHere=accepted||ownsClassroomQuestion(turn);activeChatTurn=null;
      sendButton.disabled=false;sendButton.textContent='Send';
      if(stillHere){
        if(!pendingChatRecovery&&!question.value.trim())setLearningStatus('Answer ready');
        else if(pendingChatRecovery&&navigator.onLine&&!recovery)setTimeout(retryPendingChat,1000);
        keepTeachingCanvasVisible();
      }
      if(handsFree.recognition===turn.recognition){handsFree.processing=false;if(stillHere&&handsFree.enabled){handsFree.restartAttempts=0;scheduleHandsFreeRecovery('answer-complete')}}
    }
  }
}
form.addEventListener('submit',submitClassroomQuestion);

// Separate early-subject workspace shares the teacher, not Maths lesson state.
subjectClassroom=window.RoboTeacherSubjects.createSubjectClassroom(subjectLearning,{
  session:ensureSession,invalidSession:()=>{sessionToken=null;},language:()=>language.value,classLevel:()=>learnerClass.value,prepareAudio:prepareTeacherAudio,
  stop:()=>stopTeacherAudio(),speak:text=>{if(subjectClassroom?.isOpen())void speakText(text,false,false,true);},
  status:setLearningStatus,listening:value=>{subjectRecording=value;syncTeacherPresence();},
  answer:text=>{if(subjectClassroom?.isOpen())readAnswerButton.disabled=!text;},
});
subjectsButton.addEventListener('click',()=>{
  if(subjectClassroom.isOpen()){openChat();return;}
  if(pendingChatRecovery||sendButton.disabled||micButton.disabled||uploadButton.disabled||mediaRecorder?.state==='recording'){setLearningStatus('Finish the current question before changing workspace','attention');return;}
  stopTeacherAudio();if(handsFreeAutoResume)handsFreeAutoResume.checked=false;handsFree.enabled=false;stopHandsFreeListening();updateHandsFreeStatus();languageSwitchRequest++;
  subjectMathsLanguage=language.value;if(subjectTeachingLanguage)language.value=subjectTeachingLanguage;
  if(teachingStage.mode!=='lesson')restoreTeachingStage();clearTimeout(lessonChoreography.timer);lessonController.begin('subjects');
  openChat();canvasWork.classList.add('hidden');canvasEmpty.classList.add('hidden');setActiveMode(subjectsButton);restoreTeacherPanel();
  subjectClassroom.open(`${learnerClass.value}:${learnerCode.value.trim().toUpperCase()}:${learnerNickname.value.trim()}`);
});
document.getElementById('subjectBack').addEventListener('click',openChat);
