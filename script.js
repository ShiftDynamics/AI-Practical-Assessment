/* SHIFT DYNAMICS · Supabase-connected MVP
 * Only PUBLIC project URL and PUBLISHABLE key may appear here.
 * Never put secret/service_role keys or candidate answers in GitHub source.
 */
(() => {
'use strict';
const PROJECT_URL = 'https://htqoiegerivtlgmewwwt.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_6235lirtp6IvcMogMPvGSA_z5EAO_Hb';
const FILE_LIMIT = 50 * 1024 * 1024;
const I18N_STORAGE_KEY = 'sd_assessment_language';
const I18N = {
 ko: {
  heroTitle:'AI 활용 역량 검사',step1:'01 · 로그인',step2:'02 · 실무 과제 수행',step3:'03 · 결과물 제출',
  loginTitle:'시험 로그인',loginHelp:'담당자로부터 발급받은 아이디와 비밀번호로 로그인하세요.',
  loginIdLabel:'아이디',passwordLabel:'비밀번호',signIn:'로그인 →',signOut:'로그아웃',
  loginPlaceholder:'아이디',passwordPlaceholder:'비밀번호',
  assignedTitle:'배정된 시험',securityTitle:'시험 문제 보안 안내',
  securityBody:'시험 문제와 첨부자료를 외부에 유출하거나 복사·촬영·배포·공유하는 행위를 금지합니다.',
  supportPrefix:'오류 또는 문의사항이 있으신 경우,',supportSuffix:'로 메일을 남겨주세요.',
  leaveWarning:'시험 진행 중 새로고침·로그아웃·페이지 이탈 시 재접속할 수 없습니다.',
  timeRemaining:'남은 시간',examHelp:'AI 도구를 활용하여 실무 문제를 해결하고, 과정과 결과물을 제출하세요.',
  questionList:'문항 목록',answerLabel:'답안 작성',questionUnit:'문항',chooseFiles:'파일 선택',
  answerPlaceholder:'답안을 작성하세요.',fileLabel:'결과물 첨부',
  savePending:'자동저장 대기',previous:'← 이전',saveDraft:'임시저장',next:'다음 →',submit:'시험 최종 제출 →',
  finishedTitle:'시험이 종료되었습니다.\n좋은 결과 있으시길 바랍니다.',
  finishedHelp:'제출된 시험 문제와 답안은 다시 열람할 수 없습니다.',finishedList:'시험 목록 보기',
  candidateRole:'후보자',welcome:'{name}님, 배정된 시험을 확인하세요.',noAssigned:'배정된 시험이 없습니다.',
  period:'응시 기간',duration:'제한시간',startExam:'시험 시작',question:'문항',characters:'자',
  statusActive:'진행 중',statusSubmitted:'제출 완료',statusTimedOut:'시간 만료',statusTerminated:'응시 이탈 종료',
  statusWaiting:'응시 대기',statusExpired:'응시기간 종료',statusAvailable:'응시 가능',
  signOutConfirm:'시험 도중 로그아웃하면 제출 및 종료 처리되어 다시 응시할 수 없습니다. 계속하시겠습니까?',
  logoutFail:'답안을 종료 저장하지 못했습니다. 다시 시도하세요.',
  loginFail:'로그인에 실패했습니다. 아이디와 비밀번호를 확인하세요.',
  sessionFail:'로그인 상태 확인 실패',startConfirm:'시험을 시작하면 제한시간이 진행됩니다. 새로고침·로그아웃·이탈 시 재접속이 차단됩니다. 시작하시겠습니까?',
  questionLoadFail:'시험 문제를 불러오지 못했습니다. 관리자에게 문의하세요.',
  saveWaiting:'저장 대기',saveError:'저장 오류',saveDone:'서버 저장 완료',saveAvailable:'자동저장 사용',
  savedNotice:'현재 문항을 서버에 저장했습니다.',saveClosed:'시험이 이미 종료되어 답안을 저장할 수 없습니다.',
  switchError:'답안을 저장하지 못해 문항을 이동하지 않았습니다.',
  maxFiles:'한 문항에 파일은 최대 10개까지 첨부할 수 있습니다.',uploading:'첨부파일 업로드 중',
  candidateUploadLimit:'파일당 최대 50MB',overSize:'50MB를 초과했습니다.',uploadFail:'첨부파일 업로드/저장 실패',
  attachmentLink:'파일 다운로드',previewFail:'미리보기 불가',removeFile:'첨부 목록에서 제거',
  submitConfirm:'최종 제출하면 답안을 다시 확인하거나 수정할 수 없습니다. 제출하시겠습니까?',finishFail:'시험 종료에 실패했습니다.',
  instructionsEyebrow:'BEFORE YOU BEGIN',instructionsTitle:'시험 안내 확인',instructionsSubtitle:'안내사항을 충분히 읽은 후 시험을 시작하세요. 안내 확인 중에는 시험 제한시간이 시작되지 않습니다.',
  instructionsHeading:'시험별 안내사항',instructionsWarningTitle:'시험 시작 전 반드시 확인하세요',instructionsWarningBody:'시험을 시작하면 제한시간이 진행됩니다. 시험 중 새로고침·로그아웃·페이지 이탈 시 재입장할 수 없습니다.',
  instructionsAgree:'시험 안내 및 응시 유의사항을 모두 확인했습니다.',instructionsBack:'시험 목록으로',instructionsStart:'동의하고 시험 시작 →',
  instructionsDefault:'시험 안내가 별도로 등록되지 않았습니다. 문제를 확인한 뒤 안내된 제한시간 안에 답안을 작성하고 최종 제출해 주세요.',instructionsStartFail:'시험을 시작하지 못했습니다.',
 },
 en: {
  heroTitle:'AI Practical Assessment',step1:'01 · Sign in',step2:'02 · Complete the task',step3:'03 · Submit your work',
  loginTitle:'Assessment Sign-in',loginHelp:'Sign in with the user ID and password provided by the recruitment team.',
  loginIdLabel:'User ID',passwordLabel:'Password',signIn:'Sign in →',signOut:'Sign out',
  loginPlaceholder:'User ID',passwordPlaceholder:'Password',
  assignedTitle:'Assigned Assessments',securityTitle:'Assessment Confidentiality',
  securityBody:'Copying, photographing, distributing, sharing, or disclosing assessment questions and reference materials externally is prohibited.',
  supportPrefix:'For technical issues or inquiries, contact',supportSuffix:'.',
  leaveWarning:'Refreshing, signing out, or leaving this page during the assessment will prevent re-entry.',
  timeRemaining:'Time remaining',examHelp:'Use AI tools to solve the practical task, and submit your approach and final deliverables.',
  questionList:'Questions',answerLabel:'Your Answer',questionUnit:'questions',chooseFiles:'Choose files',
  answerPlaceholder:'Write your answer.',fileLabel:'Attach deliverables',
  savePending:'Waiting to save',previous:'← Previous',saveDraft:'Save draft',next:'Next →',submit:'Submit assessment →',
  finishedTitle:'Your assessment has ended.\nWe wish you the best.',
  finishedHelp:'The submitted questions and answers are no longer available for review.',finishedList:'View assessments',
  candidateRole:'Candidate',welcome:'{name}, please review your assigned assessments.',noAssigned:'No assessments have been assigned.',
  period:'Available',duration:'Time limit',startExam:'Start assessment',question:'Question',characters:'characters',
  statusActive:'In progress',statusSubmitted:'Submitted',statusTimedOut:'Time expired',statusTerminated:'Ended due to interruption',
  statusWaiting:'Not yet available',statusExpired:'Availability ended',statusAvailable:'Available now',
  signOutConfirm:'Signing out during an assessment will close it and prevent re-entry. Continue?',
  logoutFail:'Could not save and end your assessment. Please try again.',
  loginFail:'Sign-in failed. Check your user ID and password.',
  sessionFail:'Could not verify your sign-in session',startConfirm:'Starting the assessment will begin the time limit. You cannot re-enter after refreshing, signing out, or leaving. Start now?',
  questionLoadFail:'Could not load assessment questions. Contact the recruitment team.',
  saveWaiting:'Pending save',saveError:'Save error',saveDone:'Saved to server',saveAvailable:'Autosave enabled',
  savedNotice:'This answer has been saved to the server.',saveClosed:'The assessment has ended. Your answer can no longer be saved.',
  switchError:'Unable to move to the next question because your answer could not be saved.',
  maxFiles:'You can attach up to 10 files per question.',uploading:'Uploading attachments',
  candidateUploadLimit:'Maximum 50 MB per file',overSize:'exceeds 50 MB.',uploadFail:'File upload or save failed',
  attachmentLink:'Download file',previewFail:'Preview unavailable',removeFile:'Remove attachment',
  submitConfirm:'Once submitted, you cannot view or edit your answers. Submit now?',finishFail:'Could not finalize the assessment.',
  instructionsEyebrow:'BEFORE YOU BEGIN',instructionsTitle:'Review assessment instructions',instructionsSubtitle:'Read the instructions before starting. The assessment timer does not run while reviewing this page.',
  instructionsHeading:'Assessment instructions',instructionsWarningTitle:'Important information before you begin',instructionsWarningBody:'Once you start, the time limit begins. Refreshing, signing out, or leaving the page will prevent re-entry.',
  instructionsAgree:'I have read and understood the instructions and assessment rules.',instructionsBack:'Back to assessments',instructionsStart:'Agree and start assessment →',
  instructionsDefault:'No additional instructions have been provided. Complete and submit your work within the assessment time limit.',instructionsStartFail:'Could not start the assessment.',
 }
};
let selectedLanguage = (() => { try { return localStorage.getItem(I18N_STORAGE_KEY) === 'en' ? 'en' : 'ko'; } catch { return 'ko'; } })();
function language(){ return profile?.role === 'admin' ? 'ko' : selectedLanguage; }
function tr(key, values={}){
 let msg=I18N[language()][key] ?? I18N.ko[key] ?? key;
 return Object.entries(values).reduce((v,[k,val])=>v.replaceAll(`{${k}}`,String(val)),msg);
}
function translateSaveIndicator(){
 const el=$('autosave-state');if(!el)return;
 const old=el.textContent || '';
 const prefix={
  '자동저장 대기':'savePending','Waiting to save':'savePending',
  '저장 대기':'saveWaiting','Pending save':'saveWaiting',
  '자동저장 사용':'saveAvailable','Autosave enabled':'saveAvailable',
  '첨부파일 업로드 중':'uploading','Uploading attachments':'uploading'
 };
 if(prefix[old])el.textContent=tr(prefix[old]);
 else if(/^(서버 저장 완료|Saved to server) · /.test(old))el.textContent=tr('saveDone')+old.slice(old.indexOf(' · '));
 else if(/^(저장 오류|Save error): /.test(old))el.textContent=tr('saveError')+old.slice(old.indexOf(':'));
}
function applyLanguage(){
 const current=language(); document.documentElement.lang=current;
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=tr(el.dataset.i18n).replace(/\\n/g,'\n');});
 document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{el.placeholder=tr(el.dataset.i18nPlaceholder);});
 document.querySelectorAll('.language-choice').forEach(btn=>{btn.setAttribute('aria-pressed',String(btn.dataset.lang===current));});
 translateSaveIndicator();
 if(active&& !$('exam-view').hidden)$('progress-label').textContent=`${currentIndex+1} / ${activeQuestions.length} ${tr('questionUnit')}`;
 if(pendingAssignment && !$('instructions-view').hidden)renderInstructions();
 const switcher=$('language-switch');
 if(switcher)switcher.hidden=profile?.role==='admin'||!['login','candidate','instructions','exam','finished'].some(v=>!$(v+'-view').hidden);
 const user=$('header-user');if(user&&profile)user.textContent=`${profile.display_name} · ${profile.role==='admin'?'관리자':tr('candidateRole')}`;
 if(profile?.role==='candidate'&&!$('candidate-view').hidden){
   $('candidate-welcome').textContent=tr('welcome',{name:profile.display_name});renderCandidateList();
 }
 if(active&&!$('exam-view').hidden){
   const q=activeQuestions[currentIndex];if(q){
     $('answer-count').textContent=`${$('answer-input').value.length} ${tr('characters')}`;
     $('question-index-label').textContent=`${tr('question').toUpperCase()} ${String(currentIndex+1).padStart(2,'0')}`;
     const nav=$('question-nav');blank(nav);
     activeQuestions.forEach((item,i)=>nav.append(action(`${tr('question')} ${i+1}${activeAnswers[item.id]?.content?' ✓':''}`,()=>switchQuestion(i),'question-button'+(currentIndex===i?' active':''))));
   }
 }
 // Changing a display language never starts, saves, submits, or resets an attempt.
}
function selectLanguage(v){
 if(!['ko','en'].includes(v)||profile?.role==='admin')return;
 selectedLanguage=v;
 try{localStorage.setItem(I18N_STORAGE_KEY,v);}catch{}
 applyLanguage();
}

// V26: UI-only admin filters; Supabase RLS continues to enforce data authorization.
function searchTerm(id){return String($(id)?.value||'').trim().toLocaleLowerCase();}
function includesQuery(values,term){return !term||values.some(v=>String(v??'').toLocaleLowerCase().includes(term));}
function showFilterCount(id,shown,total,unit='건'){const node=$(id);if(node)node.textContent=`${shown} / ${total}${unit} 표시`;}
function currentExamStatus(a,t){
 if(t?.status)return t.status;
 if(now()<Date.parse(a.available_from))return 'waiting';
 if(now()>=Date.parse(a.available_until))return 'expired';
 return 'available';
}
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => d ? new Date(d).toLocaleString(language()==='en'?'en-US':'ko-KR',{hour12:false}) : '—';
const now = () => Date.now();
const uuid = () => crypto.randomUUID();
const slug = s => String(s).replace(/[^a-zA-Z0-9가-힣_.-]/g,'_').slice(0,65);
const errorMessage = err => err?.message || String(err || '알 수 없는 오류');
let api, profile=null, session=null, all={profiles:[],templates:[],questions:[],assignments:[],attempts:[],answers:[],bank:[]};
let currentTab='candidates', active=null, activeQuestions=[], activeAnswers={}, currentIndex=0;
let pendingAssignment=null, startingAssessment=false;
let saveTimer=null,tickTimer=null,epoch=0, saving=Promise.resolve(), changedSeq=0, savedSeq=0;
let timerExpired=false;
let showClosedList=false;
const finishMarkerKey = () => profile?.id ? `sd_assessment_finished_${profile.id}` : null;
function pinFinishedScreen(){ const key=finishMarkerKey(); if(key){try{sessionStorage.setItem(key,'1');}catch{}} showClosedList=false; }
function hasPinnedFinishedScreen(){ const key=finishMarkerKey();if(!key)return false;try{return sessionStorage.getItem(key)==='1';}catch{return false;} }
function clearFinishedScreenPin(){ const key=finishMarkerKey();if(key){try{sessionStorage.removeItem(key);}catch{}} }

// V24: selections are independent and persist while filtering the question bank.
const selectedCandidateIds=new Set();
const selectedBankIds=new Set();
let bulkDeleteRunning=false;
let editingTemplate=null;
let editingBank=null;
let bankSavedAttachments=[];
let bankReady=true;
let bankDetailRequest=0;
let pdfObjectUrls=new WeakMap();
const closedStatuses = ['submitted','timed_out','terminated'];
function notice(msg, bad=false){ const e=$('notice');e.textContent=msg;e.className='notice'+(bad?' error':'');e.hidden=false;window.scrollTo({top:0,behavior:'smooth'}); }
// Lightweight, non-scrolling confirmation for adding a question from the bank.
let bankToastTimer=null;
function bankToast(message){
 const toast=$('bank-action-toast');
 clearTimeout(bankToastTimer);
 toast.textContent=message;
 toast.hidden=false;
 bankToastTimer=setTimeout(()=>{toast.hidden=true;},3200);
}
// Numbering reflects the actual DOM order, which is also the saved sort_order.
function updateQuestionNumbers(){
 const editors=[...$('question-editors').querySelectorAll(':scope > .question-editor')];
 editors.forEach((box,index)=>{
  const n=index+1;
  const heading=box.querySelector('.question-editor-heading');
  if(heading)heading.textContent=`문항 ${n}`;
  const description=box.querySelector('.question-editor-source');
  if(description)description.textContent=box._bankSourceTitle?`문제은행: ${box._bankSourceTitle}`:'직접 작성 문항';
  box.dataset.questionNumber=String(n);
  box.setAttribute('aria-label',`문항 ${n}`);
  const textarea=box.querySelector('.question-text');
  if(textarea)textarea.setAttribute('aria-label',`문항 ${n} 문제 설명`);
 });
 const counter=$('template-question-count');
 if(counter)counter.textContent=`총 ${editors.length}개 문항`;
}

function clearNotice(){ $('notice').hidden=true; }
function view(name){['setup','login','admin','candidate','instructions','exam','finished'].forEach(k=>$(k+'-view').hidden=k!==name); $('header-actions').hidden=['setup','login'].includes(name);applyLanguage();clearNotice();window.scrollTo(0,0);}
function check({data,error}) {if(error) throw error;return data;}
function bool(v){return !!v;}
function ensureAdmin(){if(profile?.role!=='admin') throw Error('관리자 전용 기능입니다.');}
function setBusy(form,b){form?.classList.toggle('loading',b);}
function labelStatus(a,t){if(t){return ({active:'statusActive',submitted:'statusSubmitted',timed_out:'statusTimedOut',terminated:'statusTerminated'})[t.status]?tr(({active:'statusActive',submitted:'statusSubmitted',timed_out:'statusTimedOut',terminated:'statusTerminated'})[t.status]):t.status;} if(now()<new Date(a.available_from).getTime())return tr('statusWaiting');if(now()>=new Date(a.available_until).getTime())return tr('statusExpired');return tr('statusAvailable');}
function getAttempt(id){return all.attempts.find(t=>t.assignment_id===id);}
function getTemplate(id){return all.templates.find(t=>t.id===id);}
function getCandidate(id){return all.profiles.find(p=>p.id===id);}
function newEl(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=String(text);return e;}
function action(text,fn,cls='button button-outline button-small'){const e=newEl('button',cls,text);e.type='button';e.addEventListener('click',()=>Promise.resolve(fn()).catch(err=>notice(errorMessage(err),true)));return e;}
function blank(el){el.replaceChildren();}
function formatLocal(d){const x = new Date(d), pad=n=>String(n).padStart(2,'0');return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}T${pad(x.getHours())}:${pad(x.getMinutes())}`;}
function fields(){return $('candidate-form')}
async function init(){
 if(PROJECT_URL.includes('YOUR_PROJECT_REF') || PUBLISHABLE_KEY.includes('YOUR_SUPABASE_')){view('setup');return;}
 if(!window.supabase?.createClient){view('setup');notice('Supabase JavaScript 라이브러리를 불러오지 못했습니다. 인터넷 연결과 CDN 접근을 확인하세요.',true);return;}
 api=window.supabase.createClient(PROJECT_URL,PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 bindEvents();
 try{const {data:{session:s}}=await api.auth.getSession();if(s)await afterAuth(s);else view('login');}
 catch(err){view('login');notice(`${tr('sessionFail')}: ${errorMessage(err)}`,true);}
}
function bindEvents(){
 document.querySelectorAll('.language-choice').forEach(b=>b.addEventListener('click',()=>selectLanguage(b.dataset.lang)));
 $('login-form').addEventListener('submit',login);
 $('logout-btn').addEventListener('click',logout);$('finished-logout').addEventListener('click',logout);
 $('finished-exams').addEventListener('click',async()=>{ if(active)return; clearFinishedScreenPin();showClosedList=true; try{await refreshCandidate();}catch(err){notice(errorMessage(err),true);} });
 document.querySelectorAll('.admin-tab').forEach(b=>b.addEventListener('click',()=>selectTab(b.dataset.tab)));
 document.querySelectorAll('[data-refresh]').forEach(b=>b.addEventListener('click',async()=>{await refreshAdmin();notice('현재 데이터를 불러왔습니다.')}));
 $('candidate-form').addEventListener('submit',createCandidate);
 $('template-form').addEventListener('submit',saveTemplate);
 $('template-cancel').addEventListener('click',resetTemplateEditor);
 $('bank-form').addEventListener('submit',saveBankQuestion);
 $('bank-cancel').addEventListener('click',resetBankForm);
 $('bank-body').addEventListener('input',renderBankPreview);
 keepTextSelectionOnToolbarClick($('bank-bold'));
 $('bank-bold').addEventListener('click',()=>boldSelectedText($('bank-body')));
 // V30: Korean and English exam-instruction emphasis controls.
 for(const lang of ['ko','en']){
  const textarea=$(`template-instructions-${lang}`);
  const button=$(`instructions-bold-${lang}`);
  keepTextSelectionOnToolbarClick(button);
  button.addEventListener('click',()=>boldSelectedText(textarea));
  textarea.addEventListener('input',()=>renderInstructionPreview(lang));
 }

 $('bank-search').addEventListener('input',renderBankList);
 $('bank-category-filter').addEventListener('change',renderBankList);
 $('candidate-search').addEventListener('input',renderCandidates);
 $('template-search').addEventListener('input',renderTemplates);
 $('progress-search').addEventListener('input',renderProgress);
 $('progress-status').addEventListener('change',renderProgress);
 $('submission-search').addEventListener('input',renderSubmissions);
 $('submission-status').addEventListener('change',renderSubmissions);
 $('candidate-select-all').addEventListener('change',ev=>{
  const visible=all.profiles.filter(p=>includesQuery([p.display_name,p.username],searchTerm('candidate-search')));
  for(const p of visible)ev.target.checked?selectedCandidateIds.add(p.id):selectedCandidateIds.delete(p.id);
  renderCandidates();
 });
 $('candidate-delete-selected').addEventListener('click',()=>bulkDeleteCandidates().catch(err=>notice(errorMessage(err),true)));
 $('bank-select-all').addEventListener('change',ev=>{
  for(const b of filteredBank($('bank-search').value))ev.target.checked?selectedBankIds.add(b.id):selectedBankIds.delete(b.id);
  renderBankList();
 });
 $('bank-delete-selected').addEventListener('click',()=>bulkDeleteBankQuestions().catch(err=>notice(errorMessage(err),true)));

 $('bank-picker-search').addEventListener('input',renderBankPicker);
 $('open-bank-picker').addEventListener('click',()=>{if(!bankReady){notice('먼저 question_bank.sql을 실행하세요.',true);return;} $('bank-picker').hidden=false;renderBankPicker();$('bank-picker').scrollIntoView({behavior:'smooth',block:'nearest'});});
 $('close-bank-picker').addEventListener('click',()=>{$('bank-picker').hidden=true;});
 $('add-question').addEventListener('click',()=>addQuestionEditor());
 $('assignment-form').addEventListener('submit',createAssignment);
 $('instructions-confirm').addEventListener('change',()=>{$('instructions-start').disabled=!$('instructions-confirm').checked||startingAssessment;});
 $('instructions-back').addEventListener('click',()=>{if(startingAssessment)return;pendingAssignment=null;$('instructions-confirm').checked=false;view('candidate');});
 $('instructions-start').addEventListener('click',()=>beginAssessment().catch(err=>{startingAssessment=false;$('instructions-start').disabled=!$('instructions-confirm').checked;notice(tr('instructionsStartFail')+' '+errorMessage(err),true);}));
 $('save-answer').addEventListener('click',()=>saveDraft(true));
 $('prev-question').addEventListener('click',()=>switchQuestion(currentIndex-1));
 $('next-question').addEventListener('click',()=>switchQuestion(currentIndex+1));
 $('answer-input').addEventListener('input',()=>{if(!active)return;const q=activeQuestions[currentIndex];if(!q)return;activeAnswers[q.id]??={content:'',attachments:[]};activeAnswers[q.id].content=$('answer-input').value;changedSeq++;$('autosave-state').textContent=tr('saveWaiting');$('answer-count').textContent=`${$('answer-input').value.length} ${tr('characters')}`;scheduleSave();});
 $('answer-files').addEventListener('change',uploadAnswerFiles);
 $('submit-exam').addEventListener('click',()=>finishExam('submitted'));
 const t=new Date();$('assign-start').value=formatLocal(t);$('assign-end').value=formatLocal(new Date(t.getTime()+48*3600000));
 document.addEventListener('visibilitychange',()=>{if(active && document.visibilityState==='hidden')saveDraft(false).catch(()=>{});});
 // Page reload destroys in-memory exam instance. On next login, close_interrupted_exams
 // marks any leftover attempt as terminated. This does not claim instant crash detection.
}
async function login(ev){
 ev.preventDefault();const f=ev.currentTarget;setBusy(f,true);
 try{const raw=$('login-id').value.trim();const email=raw.includes('@')?raw:raw.toLowerCase()+'@login.shiftdynamics.ai';
 const {data,error}=await api.auth.signInWithPassword({email,password:$('login-password').value});if(error)throw error;
 $('login-password').value='';await afterAuth(data.session);
 }catch(err){notice(tr('loginFail')+' '+errorMessage(err),true);}finally{setBusy(f,false);}
}
async function afterAuth(s){
 session=s;const data=check(await api.from('profiles').select('id,username,display_name,role').eq('id',s.user.id).single());profile=data;
 if(profile.role==='admin'){await refreshAdmin();view('admin');selectTab(currentTab);}else{
  // IMPORTANT: a reload/new browser session cannot resume an already-started exam.
  check(await api.rpc('close_interrupted_exams'));
  await refreshCandidate();
 }
}
async function logout(){
 if(active){if(!confirm(tr('signOutConfirm')))return;
  try{await finishExam('logout',true);}catch(err){notice(tr('logoutFail')+' '+errorMessage(err),true);return;}
 }
 await api.auth.signOut();clearFinishedScreenPin();showClosedList=false;profile=null;session=null;active=null;pendingAssignment=null;clearInterval(tickTimer);clearTimeout(saveTimer);view('login');
}
function selectTab(name){currentTab=name;document.querySelectorAll('.admin-tab').forEach(e=>e.classList.toggle('active',e.dataset.tab===name));
 ['candidates','templates','assignments','progress','submissions'].forEach(k=>$('admin-'+k).hidden=k!==name);
 if(name==='submissions')$('answer-detail').hidden=true;
}
async function edge(action,payload){
 ensureAdmin();const {data:{session:s}}=await api.auth.getSession();if(!s)throw Error('세션이 만료되었습니다.');
 const resp=await fetch(`${PROJECT_URL}/functions/v1/manage-candidates`,{
  method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${s.access_token}`,'apikey':PUBLISHABLE_KEY},body:JSON.stringify({action,...payload})
 });let result;try{result=await resp.json();}catch{throw Error('서버 함수 응답 오류: Edge Function 및 APP_ORIGIN 설정 확인');}
 if(!resp.ok)throw Error(result.error||'요청이 실패했습니다.');return result;
}
async function refreshAdmin(){
 ensureAdmin();check(await api.rpc('admin_expire_exams'));
 const names=['profiles','exam_templates','questions','assignments','attempts','answers'];
 const results=await Promise.all(names.map(n=>api.from(n).select('*')));
 results.forEach(check);
 [all.profiles,all.templates,all.questions,all.assignments,all.attempts,all.answers]=results.map(r=>r.data||[]);
 all.profiles=all.profiles.filter(p=>p.role==='candidate');
 // The original assessment remains usable if the question-bank migration was not run yet.
 const br=await api.from('question_bank').select('*').order('created_at',{ascending:false});
 bankReady=!br.error;
 all.bank=br.error?[]:(br.data||[]);
 $('bank-setup-warning').hidden=bankReady;
 for(const el of $('bank-form').querySelectorAll('input,textarea,button'))el.disabled=!bankReady;
 $('open-bank-picker').disabled=!bankReady;
 renderBankList();renderBankPicker();
 renderCandidates();renderTemplates();renderSelectors();renderProgress();renderSubmissions();
}
async function createCandidate(ev){ev.preventDefault();const f=ev.currentTarget;setBusy(f,true);
 try{await edge('create',{username:$('candidate-id').value.trim(),name:$('candidate-name').value.trim(),password:$('candidate-password').value});f.reset();await refreshAdmin();notice('후보자 계정을 생성했습니다. 아이디와 초기 비밀번호를 안전하게 전달하세요.');}
 catch(err){notice(errorMessage(err),true);}finally{setBusy(f,false);}
}
function updateCandidateBulkControls(){
 const selectable=new Set(all.profiles.map(p=>p.id));
 for(const id of selectedCandidateIds)if(!selectable.has(id))selectedCandidateIds.delete(id);
 const allCheckbox=$('candidate-select-all');
 const visible=all.profiles.filter(p=>includesQuery([p.display_name,p.username],searchTerm('candidate-search')));
 allCheckbox.checked=visible.length>0&&visible.every(p=>selectedCandidateIds.has(p.id));
 allCheckbox.indeterminate=!allCheckbox.checked&&visible.some(p=>selectedCandidateIds.has(p.id));
 allCheckbox.disabled=bulkDeleteRunning||!visible.length;
 $('candidate-selected-count').textContent=`${selectedCandidateIds.size}명 선택됨`;
 $('candidate-delete-selected').disabled=bulkDeleteRunning||selectedCandidateIds.size===0;
}
function renderCandidates(){const list=$('candidate-list');blank(list);
 updateCandidateBulkControls();
 const matches=all.profiles.filter(p=>includesQuery([p.display_name,p.username],searchTerm('candidate-search')));
 showFilterCount('candidate-filter-count',matches.length,all.profiles.length,'명');
 if(!matches.length){list.append(newEl('p','empty',all.profiles.length?'검색 결과가 없습니다.':'등록된 후보자가 없습니다.'));return;}
 for(const p of matches){
  const row=newEl('div','manage-item bulk-row candidate-manage-row');
  const details=newEl('div','candidate-select-details');
  const checkbox=newEl('input','bulk-row-select');checkbox.type='checkbox';checkbox.checked=selectedCandidateIds.has(p.id);
  checkbox.disabled=bulkDeleteRunning;checkbox.setAttribute('aria-label',`${p.display_name} (${p.username}) 선택`);
  checkbox.addEventListener('change',()=>{checkbox.checked?selectedCandidateIds.add(p.id):selectedCandidateIds.delete(p.id);updateCandidateBulkControls();});
  const info=newEl('div','manage-item-info');info.append(newEl('strong','',p.display_name),newEl('small','',p.username));
  details.append(checkbox,info);
  row.append(details,action('삭제',()=>deleteCandidate(p),'button button-danger button-small'));list.append(row);
 }
}
async function bulkDeleteCandidates(){
 ensureAdmin();if(bulkDeleteRunning)return;
 const targets=all.profiles.filter(p=>selectedCandidateIds.has(p.id));if(!targets.length)return;
 const preview=targets.slice(0,8).map(p=>`${p.display_name} (${p.username})`).join('\n');
 if(!confirm(`후보자 ${targets.length}명을 삭제하시겠습니까?\n\n${preview}${targets.length>8?`\n외 ${targets.length-8}명`:''}\n\n연결된 시험 배정·제출 답안도 삭제될 수 있습니다. 백업을 먼저 확인하세요. 이 작업은 되돌릴 수 없습니다.`))return;
 if(prompt(`최종 확인: 선택한 후보자 ${targets.length}명을 삭제하려면 '선택 삭제'를 정확히 입력하세요.`)!=='선택 삭제')return;
 bulkDeleteRunning=true;updateCandidateBulkControls();let success=0;const errors=[];
 try{
  for(const p of targets){
   try{await edge('delete',{id:p.id});selectedCandidateIds.delete(p.id);success++;}
   catch(err){errors.push(`${p.username}: ${errorMessage(err)}`);}
  }
 }finally{
  bulkDeleteRunning=false;
  try{await refreshAdmin();}catch(err){errors.push(`목록 새로고침: ${errorMessage(err)}`);}
  const msg=`후보자 일괄 삭제: 성공 ${success}명 / 실패 ${errors.length}건.${success?' 저장소에 첨부파일이 남아 있을 수 있습니다.':''}`;
  notice(msg+(errors.length?`\n${errors.join('\n')}`:''),errors.length>0);
 }
}
async function deleteCandidate(p){if(!confirm(`${p.display_name} 후보자와 모든 시험 배정·답안이 삭제됩니다. 먼저 결과를 백업하세요. 계속하시겠습니까?`))return;
 if(prompt('삭제할 후보자의 아이디를 정확히 입력하세요.')!==p.username)return;
 await edge('delete',{id:p.id});await refreshAdmin();notice('후보자를 삭제했습니다. 저장소에 남은 첨부파일은 별도 정리할 수 있습니다.');
}
// V19: Escape-safe selective emphasis. Supports bold spanning multiple lines and
// adjacent marked spans; unmatched markers remain literal. Never use innerHTML.
function formattedQuestion(textValue){
 const fragment=document.createDocumentFragment();
 const text=String(textValue??'');
 let cursor=0;
 while(cursor<text.length){
  const open=text.indexOf('**',cursor);
  if(open===-1){fragment.append(document.createTextNode(text.slice(cursor)));break;}
  const close=text.indexOf('**',open+2);
  if(close===-1){fragment.append(document.createTextNode(text.slice(cursor)));break;}
  if(open>cursor)fragment.append(document.createTextNode(text.slice(cursor,open)));
  const content=text.slice(open+2,close);
  if(content.trim()){
   const strong=document.createElement('strong');strong.textContent=content;fragment.append(strong);
  }else fragment.append(document.createTextNode('**'+content+'**'));
  cursor=close+2;
 }
 return fragment;
}
function renderStoredFiles(box){
 const area=box.querySelector('.stored-attachments');blank(area);
 for(const f of box._attachments){
  const row=newEl('div','stored-file');row.append(newEl('span','',f.name));
  row.append(action('첨부 제거',()=>{
   box._attachments=box._attachments.filter(x=>x.path!==f.path);
   box._removedPaths.push(f.path);renderStoredFiles(box);
  },'button button-danger button-small'));
  area.append(row);
 }
}
// Bold button works as a toggle: select plain text to bold it, or select an
// already-marked span to remove bold. Preserve the textarea selection when
// clicking the toolbar button (mousedown normally moves focus to the button).
function boldSelectedText(textarea){
 const from=textarea.selectionStart,to=textarea.selectionEnd;
 if(from===to){notice('먼저 굵게 표시할 문장을 드래그하여 선택하세요.',true);textarea.focus();return;}
 const source=textarea.value,chosen=source.slice(from,to);
 let replacement,selectionFrom=from,selectionTo=to;
 if(chosen.startsWith('**')&&chosen.endsWith('**')&&chosen.length>4){
  replacement=chosen.slice(2,-2);selectionTo=from+replacement.length;
 }else if(source.slice(Math.max(0,from-2),from)==='**'&&source.slice(to,to+2)==='**'){
  // Selection contains the content only, but its surrounding markers exist.
  textarea.setRangeText(chosen,from-2,to+2,'select');
  textarea.setSelectionRange(from-2,to);textarea.dispatchEvent(new Event('input',{bubbles:true}));textarea.focus();return;
 }else{
  replacement=`**${chosen}**`;selectionFrom=from+2;selectionTo=selectionFrom+chosen.length;
 }
 textarea.setRangeText(replacement,from,to,'preserve');
 textarea.setSelectionRange(selectionFrom,selectionTo);
 textarea.dispatchEvent(new Event('input',{bubbles:true}));textarea.focus();
}
function keepTextSelectionOnToolbarClick(button){
 button.addEventListener('mousedown',event=>event.preventDefault());
}
function renderBankPreview(){const box=$('bank-preview');blank(box);box.append(formattedQuestion($('bank-body').value));}
function renderInstructionPreview(lang){
 const preview=$(`instructions-preview-${lang}`);
 if(!preview)return;
 blank(preview);
 preview.append(formattedQuestion($(`template-instructions-${lang}`).value));
}
function renderInstructionPreviews(){renderInstructionPreview('ko');renderInstructionPreview('en');}

function renderBankStoredFiles(){
 const host=$('bank-stored-files');blank(host);
 if(!bankSavedAttachments.length){host.append(newEl('p','file-hint','등록된 참고자료가 없습니다.'));return;}
 for(const f of bankSavedAttachments){
  const row=newEl('div','stored-file');row.append(newEl('span','',f.name));
  row.append(action('목록에서 제거',()=>{bankSavedAttachments=bankSavedAttachments.filter(x=>x.path!==f.path);renderBankStoredFiles();},'button button-danger button-small'));
  host.append(row);
 }
}
function resetBankForm(){
 editingBank=null;bankSavedAttachments=[];$('bank-form').reset();
 $('bank-form-heading').textContent='문제은행에 새 문제 등록';$('bank-save').textContent='문제은행에 저장';$('bank-cancel').hidden=true;
 renderBankPreview();renderBankStoredFiles();
}
function editBankQuestion(b){
 editingBank=b;bankSavedAttachments=Array.isArray(b.attachments)?[...b.attachments]:[];
 $('bank-title').value=b.title;$('bank-category').value=b.category||'';$('bank-body').value=b.body;
 $('bank-form-heading').textContent='문제은행 문제 수정';$('bank-save').textContent='문제 수정 저장';$('bank-cancel').hidden=false;
 renderBankPreview();renderBankStoredFiles();$('bank-form-heading').scrollIntoView({behavior:'smooth',block:'start'});
}
async function saveBankQuestion(ev){
 ev.preventDefault();ensureAdmin();if(!bankReady)throw Error('문제은행 SQL 설치가 필요합니다.');
 const form=ev.currentTarget;setBusy(form,true);
 try{
  const data={title:$('bank-title').value.trim(),category:$('bank-category').value.trim(),body:$('bank-body').value.trim()};
  if(!data.title||!data.body)throw Error('문제 이름과 본문을 입력하세요.');
  let b=editingBank;
  if(!b)b=check(await api.from('question_bank').insert({...data,attachments:[]}).select().single());
  const stored=await uploadMaterialFiles('bank',b.id,[...$('bank-files').files]);
  check(await api.from('question_bank').update({...data,attachments:[...bankSavedAttachments,...stored],updated_at:new Date().toISOString()}).eq('id',b.id));
  resetBankForm();await refreshAdmin();notice('문제은행에 저장했습니다. 기존 템플릿에 복사된 문제는 변경되지 않습니다.');
 }catch(err){notice('문제은행 저장 오류: '+errorMessage(err)+' 일부 파일이 저장되었을 수 있으므로 목록을 확인하세요.',true);}
 finally{setBusy(form,false);}
}
async function deleteBankQuestion(b){
 if(!confirm(`문제은행에서 "${b.title}" 문제를 삭제하시겠습니까? 이미 템플릿에 복사된 문제는 그대로 남습니다. 연결되지 않은 Storage 파일은 별도로 정리해야 합니다.`))return;
 check(await api.from('question_bank').delete().eq('id',b.id));
 if(editingBank?.id===b.id)resetBankForm();
 await refreshAdmin();notice('문제은행에서 삭제했습니다. 기존 템플릿 및 해당 답안에는 영향을 주지 않습니다.');
}
function refreshBankCategoryOptions(){
 const sel=$('bank-category-filter');if(!sel)return;
 const prev=sel.value;
 const categories=[...new Set(all.bank.map(b=>String(b.category||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ko'));
 sel.replaceChildren(new Option('전체 분류',''),...categories.map(v=>new Option(v,v)));
 if(!categories.includes(prev)&&prev)sel.value='';else sel.value=prev;
}
function filteredBank(term){
 const q=String(term||'').trim().toLocaleLowerCase();
 const category=$('bank-category-filter')?.value||'';
 return all.bank.filter(b=>(!category||b.category===category)&&(!q||[b.title,b.category,b.body].some(s=>String(s||'').toLocaleLowerCase().includes(q))));
}
function updateBankBulkControls(){
 const allIds=new Set(all.bank.map(b=>b.id));
 for(const id of selectedBankIds)if(!allIds.has(id))selectedBankIds.delete(id);
 const visible=filteredBank($('bank-search').value);
 const checkbox=$('bank-select-all');
 checkbox.checked=visible.length>0&&visible.every(b=>selectedBankIds.has(b.id));
 checkbox.indeterminate=!checkbox.checked&&visible.some(b=>selectedBankIds.has(b.id));
 checkbox.disabled=bulkDeleteRunning||!visible.length||!bankReady;
 $('bank-selected-count').textContent=`${selectedBankIds.size}개 선택됨`;
 $('bank-delete-selected').disabled=bulkDeleteRunning||!bankReady||selectedBankIds.size===0;
}
function renderBankList(){
 const host=$('bank-list');blank(host);refreshBankCategoryOptions();updateBankBulkControls();
 if(!bankReady)return;
 const items=filteredBank($('bank-search').value);
 showFilterCount('bank-filter-count',items.length,all.bank.length,'개');
 if(!items.length){host.append(newEl('p','empty',all.bank.length?'검색 결과가 없습니다.':'등록된 문제가 없습니다. 위에서 먼저 문제를 등록하세요.'));return;}
 for(const b of items){
  const row=newEl('div','manage-item bulk-row'),info=newEl('div','manage-item-info'),actions=newEl('div','manage-actions');
  const checkbox=newEl('input','bulk-row-select');checkbox.type='checkbox';checkbox.checked=selectedBankIds.has(b.id);
  checkbox.disabled=bulkDeleteRunning;checkbox.setAttribute('aria-label',`${b.title} 선택`);
  checkbox.addEventListener('change',()=>{checkbox.checked?selectedBankIds.add(b.id):selectedBankIds.delete(b.id);updateBankBulkControls();});
  const title=action(b.title,()=>showBankQuestion(b),'template-title-button');
  const n=Array.isArray(b.attachments)?b.attachments.length:0;
  info.append(title,newEl('small','',`${b.category||'미분류'} · 첨부 ${n}개 · ${b.body.length}자`));
  actions.append(action('템플릿에 추가',()=>addBankToTemplate(b),'button button-outline button-small'),action('수정',()=>editBankQuestion(b),'button button-outline button-small'),action('삭제',()=>deleteBankQuestion(b),'button button-danger button-small'));
  row.append(checkbox,info,actions);host.append(row);
 }
}
async function bulkDeleteBankQuestions(){
 ensureAdmin();if(!bankReady||bulkDeleteRunning)return;
 const targets=all.bank.filter(b=>selectedBankIds.has(b.id));if(!targets.length)return;
 const preview=targets.slice(0,8).map(b=>b.title).join('\n');
 if(!confirm(`문제은행 문제 ${targets.length}개를 삭제하시겠습니까?\n\n${preview}${targets.length>8?`\n외 ${targets.length-8}개`:''}\n\n기존 템플릿으로 복사된 문제는 그대로 유지됩니다. Storage에 파일이 남을 수 있습니다.`))return;
 if(prompt(`최종 확인: 선택한 문제 ${targets.length}개를 삭제하려면 '선택 삭제'를 정확히 입력하세요.`)!=='선택 삭제')return;
 bulkDeleteRunning=true;updateBankBulkControls();let success=0;const errors=[];
 try{
  for(const b of targets){
   try{
    check(await api.from('question_bank').delete().eq('id',b.id));
    if(editingBank?.id===b.id)resetBankForm();
    selectedBankIds.delete(b.id);success++;
   }catch(err){errors.push(`${b.title}: ${errorMessage(err)}`);}
  }
 }finally{
  bulkDeleteRunning=false;
  try{await refreshAdmin();}catch(err){errors.push(`목록 새로고침: ${errorMessage(err)}`);}
  const msg=`문제은행 일괄 삭제: 성공 ${success}개 / 실패 ${errors.length}건. 기존 템플릿은 유지됩니다.${success?' Storage 원본 파일은 별도 정리가 필요할 수 있습니다.':''}`;
  notice(msg+(errors.length?`\n${errors.join('\n')}`:''),errors.length>0);
 }
}
async function showBankQuestion(b){
 const host=$('bank-detail'),request=++bankDetailRequest;blank(host);host.hidden=false;
 host.append(newEl('h3','',b.title),newEl('p','muted small',b.category||'미분류'));
 const text=newEl('p','template-question-body');text.append(formattedQuestion(b.body));host.append(text);
 const attachments=newEl('div','attachments');host.append(attachments);
 if((b.attachments||[]).length){await appendAttachmentViews(attachments,'exam-materials',b.attachments);if(request!==bankDetailRequest)return;}
 else attachments.append(newEl('p','file-hint','첨부자료 없음'));
}
function renderBankPicker(){
 const host=$('bank-picker-list');blank(host);if(!bankReady)return;
 const items=filteredBank($('bank-picker-search').value);
 if(!items.length){host.append(newEl('p','empty','일치하는 문제가 없습니다.'));return;}
 for(const b of items){
  const row=newEl('div','bank-picker-item'),info=newEl('div','manage-item-info');
  info.append(newEl('strong','',b.title),newEl('small','',`${b.category||'미분류'} · ${(b.attachments||[]).length}개 첨부`),newEl('p','bank-preview-excerpt',b.body.replace(/\*\*/g,'').slice(0,160)));
  const already=[...document.querySelectorAll('.question-editor')].some(el=>el._bankSourceId===b.id);
  const btn=action(already?'추가됨':'추가',()=>addBankToTemplate(b),'button button-primary button-small');btn.disabled=already;
  row.append(info,btn);host.append(row);
 }
}
function addBankToTemplate(b){
 if(!bankReady){notice('문제은행 설치가 필요합니다.',true);return;}
 const duplicate=[...document.querySelectorAll('.question-editor')].some(el=>el._bankSourceId===b.id);
 if(duplicate){notice('이 템플릿 초안에 이미 추가한 문제입니다.',true);return;}
 const editors=[...document.querySelectorAll('.question-editor')];
 // Replace only a pristine blank editor; never overwrite a draft the admin wrote.
 if(editors.length===1&&!editors[0]._questionId&&!editors[0]._bankSourceId&&!editors[0].querySelector('.question-text').value.trim()&&!editors[0].querySelector('.question-files').files.length)editors[0].remove();
 const box=addQuestionEditor(b.body,null,b);renderBankPicker();
 bankToast(`문항 ${box.dataset.questionNumber}: 템플릿에 추가되었습니다.`);
}
async function cloneBankFiles(templateId,questionId,files){
 const cloned=[];
 for(const f of files){
  const ext=String(f.path||'').match(/\.[a-zA-Z0-9]{1,12}$/)?.[0]||'';
  const path=`${templateId}/${questionId}/${uuid()}${ext}`;
  const result=await api.storage.from('exam-materials').copy(f.path,path);
  if(result.error)throw Error(`문제은행 첨부자료 "${f.name}" 복사 실패: ${errorMessage(result.error)}. Storage 읽기·쓰기 권한을 확인하세요.`);
  cloned.push({...f,path});
 }
 return cloned;
}
function addQuestionEditor(text='',q=null,bank=null){
 const box=newEl('div','question-editor');box._questionId=q?.id||null;
 box._bankSourceTitle=bank?.title||null;
 const heading=newEl('div','question-editor-header');
 heading.append(newEl('strong','question-editor-heading','문항'),newEl('span','question-editor-source',''));
 box.append(heading);
 box._attachments=Array.isArray(q?.attachments)?[...q.attachments]:Array.isArray(bank?.attachments)?[...bank.attachments]:[];
 box._bankSourceId=bank?.id||null;
 box._removedPaths=[];
 const title=newEl('label','', bank ? `문제은행에서 추가: ${bank.title}` : '실무 문제 설명');
 const textarea=newEl('textarea','question-text');textarea.required=true;textarea.placeholder='문제 설명을 입력하세요. 일부 문장을 선택하여 굵게 표시할 수 있습니다.';textarea.value=text;
 const toolbar=newEl('div','question-toolbar');
 const boldButton=action('선택 영역 굵게 / 해제',()=>boldSelectedText(textarea),'button button-outline button-small');
 keepTextSelectionOnToolbarClick(boldButton);
 toolbar.append(boldButton,newEl('span','file-hint','문장을 드래그하여 선택한 뒤 누르세요. 다시 누르면 해제됩니다. 여러 줄 선택도 지원합니다.'));
 const previewTitle=newEl('label','','문항 미리보기');
 const preview=newEl('div','question-preview template-question-body');
 const refreshPreview=()=>{blank(preview);preview.append(formattedQuestion(textarea.value));};
 textarea.addEventListener('input',refreshPreview);
 const filesLabel=newEl('label','','문제 참고자료 (이미지, PDF, 텍스트 등)');
 const stored=newEl('div','stored-attachments');
 const fileInput=newEl('input','question-files');fileInput.type='file';fileInput.multiple=true;fileInput.accept='image/*,.pdf,.txt,.csv,.json,.md,.docx,.xlsx,.pptx';
 box.append(title,textarea,toolbar,previewTitle,preview,filesLabel,stored,fileInput,newEl('p','file-hint','파일당 최대 50MB · 기존 첨부파일 유지 또는 제거 가능'));
 const orderControls=newEl('div','question-order-controls');
 orderControls.append(action('↑ 위로',()=>{const prior=box.previousElementSibling;if(prior?.classList.contains('question-editor')){$('question-editors').insertBefore(box,prior);updateQuestionNumbers();}},'button button-outline button-small'));
 orderControls.append(action('↓ 아래로',()=>{const next=box.nextElementSibling;if(next?.classList.contains('question-editor')){$('question-editors').insertBefore(next,box);updateQuestionNumbers();}},'button button-outline button-small'));
 box.append(orderControls);
 box.append(action('문항 제거',()=>{
  if(document.querySelectorAll('.question-editor').length>1){box.remove();updateQuestionNumbers();renderBankPicker();}
  else notice('최소 1개 문항이 필요합니다.',true);
 },'button button-danger button-small'));
 $('question-editors').append(box);refreshPreview();renderStoredFiles(box);updateQuestionNumbers();
 return box;
}
function resetTemplateEditor(){
 editingTemplate=null;$('template-form').reset();$('question-editors').replaceChildren();addQuestionEditor();renderInstructionPreviews();
 $('template-form-heading').textContent='시험 템플릿 생성';$('template-save').textContent='시험 템플릿 저장 +';$('template-cancel').hidden=true;
}
async function editTemplate(t){
 ensureAdmin();
 // Avoid changing already-assigned assessments or cascading deletion of existing answers.
 const {data:assigned,error:assignError}=await api.from('assignments').select('id').eq('template_id',t.id).limit(1);
 if(assignError)throw assignError;
 if(assigned?.length){notice('이미 후보자에게 배정된 템플릿은 수정할 수 없습니다. 시험 기록을 보호하려면 신규 템플릿을 생성하세요.',true);return;}
 const {data:qs,error}=await api.from('questions').select('*').eq('template_id',t.id).order('sort_order');
 if(error)throw error;
 editingTemplate=t;$('template-title').value=t.title;$('template-position').value=t.position;
 $('template-instructions-ko').value=t.instructions_ko||'';$('template-instructions-en').value=t.instructions_en||'';renderInstructionPreviews();
 $('question-editors').replaceChildren();if(qs?.length)qs.forEach(q=>addQuestionEditor(q.body,q));else addQuestionEditor();
 $('template-form-heading').textContent='시험 템플릿 수정';$('template-save').textContent='변경사항 저장';$('template-cancel').hidden=false;
 $('template-form-heading').scrollIntoView({behavior:'smooth',block:'start'});
}
async function uploadMaterialFiles(templateId,questionId,files){
 const attachments=[];
 for(const file of files){
  if(file.size>FILE_LIMIT)throw Error(`${file.name}: 파일당 50MB 초과`);
  const extension=file.name.includes('.')?file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g,''):'';
  const path=`${templateId}/${questionId}/${uuid()}${extension?'.'+extension:''}`;
  check(await api.storage.from('exam-materials').upload(path,file,{contentType:file.type||'application/octet-stream',upsert:false}));
  attachments.push({name:file.name,path,type:file.type,size:file.size});
 }
 return attachments;
}
async function saveTemplate(ev){
 ev.preventDefault();ensureAdmin();const form=ev.currentTarget;setBusy(form,true);
 try{
  const editors=[...document.querySelectorAll('.question-editor')];if(!editors.length)throw Error('최소 1개 문항이 필요합니다.');
  const rows=editors.map((box,i)=>({box,id:box._questionId,body:box.querySelector('.question-text').value.trim(),order:i+1,files:[...box.querySelector('.question-files').files],keep:box._attachments,removed:box._removedPaths,bank:box._bankSourceId}));
  if(rows.some(x=>!x.body))throw Error('내용이 비어 있는 문항이 있습니다.');
  const instructions={instructions_ko:$('template-instructions-ko').value.trim(),instructions_en:$('template-instructions-en').value.trim()};
  let t=editingTemplate;
  if(t){
   // Query live assignments, not the cached list: this protects concurrent admins.
   const {data:assigned,error}=await api.from('assignments').select('id').eq('template_id',t.id).limit(1);
   if(error)throw error;
   if(assigned?.length)throw Error('템플릿 수정 중 시험 배정이 생성되었습니다. 데이터 보호를 위해 수정을 중단했습니다.');
   check(await api.from('exam_templates').update({title:$('template-title').value.trim(),position:$('template-position').value.trim(),...instructions}).eq('id',t.id));
  }else{
   t=check(await api.from('exam_templates').insert({title:$('template-title').value.trim(),position:$('template-position').value.trim(),...instructions}).select().single());
  }
  const oldQs=editingTemplate?check(await api.from('questions').select('id,attachments').eq('template_id',t.id)):[];
  const retainedIds=new Set();const pathsToRemove=[];
  for(const x of rows){
   let questionId=x.id;
   if(questionId){
    retainedIds.add(questionId);
    const uploaded=await uploadMaterialFiles(t.id,questionId,x.files);
    check(await api.from('questions').update({sort_order:x.order,body:x.body,attachments:[...x.keep,...uploaded]}).eq('id',questionId).eq('template_id',t.id));
    pathsToRemove.push(...x.removed);
   }else{
    const q=check(await api.from('questions').insert({template_id:t.id,sort_order:x.order,body:x.body}).select().single());
    questionId=q.id;
    const copied=x.bank?await cloneBankFiles(t.id,questionId,x.keep):[];
    const uploaded=await uploadMaterialFiles(t.id,questionId,x.files);
    if(copied.length||uploaded.length)check(await api.from('questions').update({attachments:[...copied,...uploaded]}).eq('id',questionId));
   }
  }
  for(const old of oldQs||[]){
   if(!retainedIds.has(old.id)){
    check(await api.from('questions').delete().eq('id',old.id).eq('template_id',t.id));
    pathsToRemove.push(...(Array.isArray(old.attachments)?old.attachments:[]).map(f=>f.path));
   }
  }
  let cleanupWarning='';
  const targets=[...new Set(pathsToRemove.filter(Boolean))];
  if(targets.length){const {error}=await api.storage.from('exam-materials').remove(targets);if(error)cleanupWarning=` 일부 제거한 첨부파일이 Storage에 남았을 수 있습니다: ${errorMessage(error)}`;}
  resetTemplateEditor();await refreshAdmin();notice('시험 템플릿이 저장되었습니다.'+cleanupWarning,!!cleanupWarning);
 }catch(err){notice('템플릿 저장 오류: '+errorMessage(err)+' 일부 변경사항이 저장되었을 수 있으니 템플릿 상세에서 확인하세요.',true);}finally{setBusy(form,false);}
}
function renderTemplates(){const list=$('template-list');blank(list);$('template-detail').hidden=true;
 const templates=all.templates.filter(t=>includesQuery([t.title,t.position],searchTerm('template-search')));
 showFilterCount('template-filter-count',templates.length,all.templates.length,'개');
 if(!templates.length){list.append(newEl('p','empty',all.templates.length?'검색 결과가 없습니다.':'등록된 시험 템플릿이 없습니다.'));return;}
 for(const t of templates){
  const row=newEl('div','manage-item'),info=newEl('div','manage-item-info');
  info.append(action(t.title,()=>showTemplate(t),'template-title-button'),newEl('small','',`${t.position} · ${all.questions.filter(q=>q.template_id===t.id).length}문항`));
  const buttons=newEl('div','manage-actions');
  buttons.append(action('수정',()=>editTemplate(t),'button button-outline button-small'),action('삭제',()=>deleteTemplate(t),'button button-danger button-small'));
  row.append(info,buttons);list.append(row);
 }
}
let templateDetailRequest = 0;
async function showTemplate(t){
 const box=$('template-detail');
 const requestId=++templateDetailRequest;
 blank(box);
 box.hidden=false;
 box.setAttribute('aria-busy','true');
 box.append(newEl('h3','',t.title),newEl('p','muted small',`지원 포지션: ${t.position}`));
 const guide=newEl('div','template-instructions-preview');guide.append(newEl('strong','','시험별 응시 안내'));
 for(const [label,value] of [['한국어',t.instructions_ko],['English',t.instructions_en]]){
  const line=newEl('p');line.append(newEl('span','instruction-lang-label',`${label}: `));line.append(formattedQuestion(value?.trim()||'(미등록)'));guide.append(line);
 }
 box.append(guide);
 const status=newEl('p','muted small','문항을 불러오는 중입니다…');
 box.append(status);
 try{
  // 상세보기는 관리자 권한으로 해당 템플릿의 문항을 새로 조회합니다.
  // 전체 목록 조회의 건수 제한이나 오래된 캐시에 의존하지 않습니다.
  const {data,error}=await api.from('questions')
    .select('id, template_id, sort_order, body, attachments')
    .eq('template_id',t.id)
    .order('sort_order',{ascending:true});
  if(error)throw error;
  if(requestId!==templateDetailRequest)return;
  status.remove();
  const qs=data||[];
  box.append(newEl('p','template-detail-count',`총 ${qs.length}개 문항`));
  if(!qs.length){
   box.append(newEl('p','empty','저장된 문항이 없습니다. 템플릿 생성 과정에서 오류가 발생했는지 확인해 주세요.'));
   return;
  }
  for(const [i,q] of qs.entries()){
   if(requestId!==templateDetailRequest)return;
   const section=newEl('section','template-question');
   section.append(newEl('strong','template-question-number',`문항 ${i+1}`));
   const questionText=newEl('p','template-question-body');questionText.append(formattedQuestion(q.body||'(문항 내용 없음)'));section.append(questionText);
   const files=Array.isArray(q.attachments)?q.attachments:[];
   if(files.length){
    section.append(newEl('p','template-attachment-heading',`첨부자료 (${files.length}개)`));
    const attachments=newEl('div','attachments');
    section.append(attachments);
    box.append(section);
    // 중요: 첨부파일 함수는 대상 요소의 자식들을 지우므로
    // 문항 본문(section)이 아닌 전용 컨테이너(attachments)를 전달합니다.
    await appendAttachmentViews(attachments,'exam-materials',files);
   }else{
    section.append(newEl('p','file-hint','첨부자료 없음'));
    box.append(section);
   }
  }
 }catch(err){
  if(requestId!==templateDetailRequest)return;
  status.textContent=`문항을 불러오지 못했습니다: ${errorMessage(err)}`;
  status.className='notice error';
 }finally{
  if(requestId===templateDetailRequest)box.removeAttribute('aria-busy');
 }
}

async function deleteTemplate(t){const count=all.assignments.filter(a=>a.template_id===t.id).length;
 if(!confirm(`${t.title} 템플릿을 삭제하면 연결된 시험 ${count}건과 답안도 삭제됩니다. 계속하시겠습니까?`))return;
 if(prompt('삭제할 시험 템플릿 이름을 정확히 입력하세요.')!==t.title)return;
 check(await api.from('exam_templates').delete().eq('id',t.id));await refreshAdmin();notice('시험 템플릿을 삭제했습니다. 스토리지의 고아 파일은 별도로 정리하세요.');
}
function renderSelectors(){for(const [id,items,map] of [['assign-candidate',all.profiles,p=>[p.id,`${p.display_name} (${p.username})`]],['assign-template',all.templates,t=>[t.id,`${t.title} · ${t.position}`]]]){
 const sel=$(id),old=sel.value;blank(sel);sel.append(new Option('선택하세요',''));
 for(const item of items){const [value,name]=map(item);sel.append(new Option(name,value));}sel.value=old&&items.some(i=>i.id===old)?old:'';
 }}
async function createAssignment(ev){ev.preventDefault();ensureAdmin();const form=ev.currentTarget;setBusy(form,true);
 try{const start=new Date($('assign-start').value),end=new Date($('assign-end').value);
 if(!Number.isFinite(start.getTime())||!Number.isFinite(end.getTime())||start>=end)throw Error('응시 시작·종료 시각을 확인하세요.');
 const template=getTemplate($('assign-template').value);if(!template)throw Error('시험 템플릿을 선택하세요.');
 check(await api.from('assignments').insert({candidate_id:$('assign-candidate').value,template_id:template.id,exam_title:template.title,available_from:start.toISOString(),available_until:end.toISOString(),duration_minutes:Number($('assign-duration').value),instructions_ko:template.instructions_ko||'',instructions_en:template.instructions_en||''}));
 await refreshAdmin();notice('시험 배정이 완료되었습니다.');
 }catch(err){notice(errorMessage(err),true);}finally{setBusy(form,false);}
}
function renderProgress(){
 const tbody=$('progress-rows');blank(tbody);
 const query=searchTerm('progress-search'),status=$('progress-status').value;
 const visible=all.assignments.filter(a=>{
  const t=getAttempt(a.id),p=getCandidate(a.candidate_id);
  return (!status||currentExamStatus(a,t)===status)&&includesQuery([p?.display_name,p?.username,a.exam_title],query);
 }).sort((x,y)=>new Date(y.created_at)-new Date(x.created_at));
 showFilterCount('progress-filter-count',visible.length,all.assignments.length,'건');
 for(const a of visible){const t=getAttempt(a.id),p=getCandidate(a.candidate_id),tr=document.createElement('tr');
  for(const val of [`${p?.display_name||'삭제됨'} (${p?.username||''})`,a.exam_title,`${fmt(a.available_from)} ~ ${fmt(a.available_until)} / ${a.duration_minutes}분`,labelStatus(a,t)])tr.append(newEl('td','',val));
  const td=newEl('td');td.append(action('배정 삭제',()=>deleteAssignment(a),'button button-danger button-small'));tr.append(td);tbody.append(tr);
 }
 if(!visible.length)tbody.append(emptyRow(5,all.assignments.length?'필터 조건에 맞는 시험이 없습니다.':'배정된 시험이 없습니다.'));
}
function emptyRow(n,text){const tr=document.createElement('tr'),td=newEl('td','empty',text);td.colSpan=n;tr.append(td);return tr;}
async function deleteAssignment(a){if(!confirm(`해당 시험 배정과 답안을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.`))return;
 check(await api.from('assignments').delete().eq('id',a.id));await refreshAdmin();notice('시험 배정을 삭제했습니다.');
}
function renderSubmissions(){
 const tbody=$('submission-rows');blank(tbody);
 const query=searchTerm('submission-search'),status=$('submission-status').value;
 const closed=all.assignments.filter(a=>{const t=getAttempt(a.id);return t&&closedStatuses.includes(t.status);});
 const visible=closed.filter(a=>{
  const t=getAttempt(a.id),p=getCandidate(a.candidate_id);
  if(status&&t.status!==status)return false;
  // Answer content is already present in the admin's authorized result set.
  const contents=all.answers.filter(ans=>ans.assignment_id===a.id).map(ans=>ans.content);
  return includesQuery([p?.display_name,p?.username,a.exam_title,...contents],query);
 });
 showFilterCount('submission-filter-count',visible.length,closed.length,'건');
 for(const a of visible){const t=getAttempt(a.id),p=getCandidate(a.candidate_id),tr=document.createElement('tr');
  for(const val of [`${p?.display_name||''} (${p?.username||''})`,a.exam_title,`${labelStatus(a,t)} · ${fmt(t.finished_at)}`])tr.append(newEl('td','',val));
  const td=newEl('td');td.append(action('답안 보기',()=>showSubmission(a)),action('PDF 다운로드',()=>exportPDF(a)));tr.append(td);tbody.append(tr);
 }
 if(!visible.length)tbody.append(emptyRow(4,closed.length?'필터 조건에 맞는 답안이 없습니다.':'제출된 답안이 없습니다.'));
}
async function showSubmission(a){const box=$('answer-detail');blank(box);box.hidden=false;const p=getCandidate(a.candidate_id);
 box.append(newEl('h2','',`${p?.display_name||''} · ${a.exam_title}`));
 const qs=all.questions.filter(q=>q.template_id===a.template_id).sort((x,y)=>x.sort_order-y.sort_order);
 for(const [i,q] of qs.entries()){const ans=all.answers.find(x=>x.assignment_id===a.id&&x.question_id===q.id),d=newEl('div','detail-block');d.append(newEl('strong','',`문항 ${i+1}`),newEl('p','',q.body.replace(/\*\*/g,'')),newEl('strong','', '후보자 답안'),newEl('p','',ans?.content||'(답안 없음)'));box.append(d);if((ans?.attachments||[]).length){const attachments=newEl('div','attachments');d.append(attachments);await appendAttachmentViews(attachments,'answer-files',ans.attachments);}}
 box.scrollIntoView({behavior:'smooth'});
}
async function refreshCandidate(){
 const [ar,attemptsResult]=await Promise.all([api.from('assignments').select('*').eq('candidate_id',profile.id).order('created_at',{ascending:false}),api.from('attempts').select('*').eq('candidate_id',profile.id)]);
 all.assignments=check(ar)||[];all.attempts=check(attemptsResult)||[];
 $('candidate-welcome').textContent=tr('welcome',{name:profile.display_name});renderCandidateList();
 const hasPending=all.assignments.some(a=>!getAttempt(a.id)&&now()>=new Date(a.available_from).getTime()&&now()<new Date(a.available_until).getTime());
 const allClosed=all.assignments.length>0 && all.assignments.every(a=>!!getAttempt(a.id)&&getAttempt(a.id).status!=='active');
 if(hasPinnedFinishedScreen() || (allClosed && !showClosedList)) view('finished');else view('candidate');
}
function renderCandidateList(){const list=$('candidate-exams');blank(list);
 if(!all.assignments.length){list.append(newEl('div','card empty',tr('noAssigned')));return;}
 for(const a of all.assignments){const t=getAttempt(a.id),row=newEl('div','exam-list-item'),text=newEl('div');text.append(newEl('h2','',a.exam_title),newEl('p','',`${tr('period')}: ${fmt(a.available_from)} ~ ${fmt(a.available_until)}\n${tr('duration')}: ${a.duration_minutes} ${language()==='en'?'min':'분'} · ${labelStatus(a,t)}`));
 row.append(text);if(!t&&now()>=Date.parse(a.available_from)&&now()<Date.parse(a.available_until)){row.append(action(tr('startExam'),()=>startExam(a),'button button-primary'));}
 else row.append(newEl('span','muted small',labelStatus(a,t)));
 list.append(row);
 }
}
// V29: displaying instructions does NOT create an attempt or start the server timer.
function renderInstructions(){
 const a=pendingAssignment;if(!a)return;
 $('instructions-exam-title').textContent=a.exam_title;
 $('instructions-exam-meta').textContent=`${tr('period')}: ${fmt(a.available_from)} ~ ${fmt(a.available_until)} · ${tr('duration')}: ${a.duration_minutes} ${language()==='en'?'min':'분'}`;
 const primary=language()==='en'?(a.instructions_en||a.instructions_ko):(a.instructions_ko||a.instructions_en);
 const instructionsContent=$('instructions-content');blank(instructionsContent);instructionsContent.append(formattedQuestion(String(primary||'').trim()||tr('instructionsDefault')));
 $('instructions-start').disabled=!$('instructions-confirm').checked||startingAssessment;
}
function startExam(a){
 if(active||startingAssessment||!a||getAttempt(a.id))return;
 if(now()<Date.parse(a.available_from)||now()>=Date.parse(a.available_until)){notice(tr('statusExpired'),true);return;}
 pendingAssignment=a;$('instructions-confirm').checked=false;renderInstructions();view('instructions');
}
async function beginAssessment(){
 if(active||startingAssessment||!pendingAssignment||!$('instructions-confirm').checked)return;
 const a=pendingAssignment;
 if(now()<Date.parse(a.available_from)||now()>=Date.parse(a.available_until)){
  notice(tr('statusExpired'),true);return;
 }
 startingAssessment=true;$('instructions-start').disabled=true;$('instructions-back').disabled=true;
 let started=false;
 try{
  // After the RPC succeeds, a server-side attempt exists. Do NOT allow return to instructions.
  const t=check(await api.rpc('start_exam',{p_assignment:a.id}));started=true;
  active={...a,...t};pendingAssignment=null;timerExpired=false;epoch++;changedSeq=0;savedSeq=0;activeAnswers={};
  const qs=check(await api.from('questions').select('*').eq('template_id',a.template_id).order('sort_order'));
  activeQuestions=qs||[];if(!activeQuestions.length)throw Error(tr('questionLoadFail'));
  const exam=check(await api.from('exam_templates').select('position').eq('id',a.template_id).single());
  $('exam-position-label').textContent=exam.position;$('active-exam-title').textContent=a.exam_title;
  currentIndex=0;renderQuestion();view('exam');tick();tickTimer=setInterval(tick,1000);
 }catch(err){
  if(started){
   // Timer has already started. Never imply it is safe to return to the pre-start screen.
   if(active){$('active-exam-title').textContent=a.exam_title;view('exam');tick();tickTimer=setInterval(tick,1000);}
   notice(tr('questionLoadFail')+' '+errorMessage(err),true);
  }else{
   notice(tr('instructionsStartFail')+' '+errorMessage(err),true);
  }
 }finally{
  startingAssessment=false;$('instructions-back').disabled=false;
  $('instructions-start').disabled=!$('instructions-confirm').checked;
 }
}
function draftFor(q){return activeAnswers[q.id]??(activeAnswers[q.id]={content:'',attachments:[]});}
function scheduleSave(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>saveDraft(false).catch(err=>{$('autosave-state').textContent=tr('saveError')+': '+errorMessage(err);}),900);}
function saveDraft(showSuccess=false){if(!active)return Promise.resolve();clearTimeout(saveTimer);
 const q=activeQuestions[currentIndex];if(!q)return Promise.resolve();
 const value={...draftFor(q),attachments:[...draftFor(q).attachments]};const revision=changedSeq,assignment=active.id;
 saving=saving.catch(()=>{}).then(async()=>{
  const result=check(await api.rpc('save_exam_answer',{p_assignment:assignment,p_question:q.id,p_content:value.content,p_attachments:value.attachments}));
  if(!result.ok){await onClosed();throw Error(tr('saveClosed'));}
  savedSeq=Math.max(savedSeq,revision);if(active && active.id===assignment){$('autosave-state').textContent=`${tr('saveDone')} · ${fmt(result.saved_at)}`;}
 });
 if(showSuccess)return saving.then(()=>notice(tr('savedNotice')));
 return saving;
}
async function switchQuestion(index){if(!active||index<0||index>=activeQuestions.length)return;
 try{await saveDraft();currentIndex=index;renderQuestion();}catch(err){notice(tr('switchError')+' '+errorMessage(err),true);}
}
async function renderQuestion(){const q=activeQuestions[currentIndex];if(!q)return;
 $('question-index-label').textContent=`${tr('question').toUpperCase()} ${String(currentIndex+1).padStart(2,'0')}`;
 blank($('question-title'));$('question-title').append(formattedQuestion(q.body));$('progress-label').textContent=`${currentIndex+1} / ${activeQuestions.length} ${tr('questionUnit')}`;
 const draft=draftFor(q);$('answer-input').value=draft.content;$('answer-count').textContent=`${draft.content.length} ${tr('characters')}`;$('autosave-state').textContent=tr('saveAvailable');
 $('answer-files').value='';$('prev-question').disabled=currentIndex===0;$('next-question').disabled=currentIndex===activeQuestions.length-1;
 const nav=$('question-nav');blank(nav);for(const [i,item] of activeQuestions.entries())nav.append(action(`${tr('question')} ${i+1}${activeAnswers[item.id]?.content?' ✓':''}`,()=>switchQuestion(i),'question-button'+(currentIndex===i?' active':'')));
 await appendAttachmentViews($('question-attachments'),'exam-materials',q.attachments||[]);
 await appendAttachmentViews($('answer-attachments'),'answer-files',draft.attachments||[],true);
}
async function uploadAnswerFiles(ev){if(!active)return;const q=activeQuestions[currentIndex],draft=draftFor(q);const files=[...ev.target.files];if(files.length+draft.attachments.length>10){notice(tr('maxFiles'),true);return;}
 $('autosave-state').textContent=tr('uploading');$('answer-files').disabled=true;
 try{for(const f of files){if(f.size>FILE_LIMIT)throw Error(`${f.name}: ${tr('overSize')}`);

const extension = f.name.includes('.')
  ? f.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '')
  : '';

const path = `${active.id}/${profile.id}/${uuid()}${extension ? '.' + extension : ''}`;

 check(await api.storage.from('answer-files').upload(path,f,{contentType:f.type||'application/octet-stream'}));
 draft.attachments.push({path,name:f.name,type:f.type,size:f.size});changedSeq++;
 }
 await saveDraft();await appendAttachmentViews($('answer-attachments'),'answer-files',draft.attachments,true);
 }catch(err){notice(tr('uploadFail')+': '+errorMessage(err),true);}finally{$('answer-files').disabled=false;$('answer-files').value='';}
}
async function appendAttachmentViews(host,bucket,files,allowRemove=false){
 for(const oldUrl of pdfObjectUrls.get(host)||[])URL.revokeObjectURL(oldUrl);pdfObjectUrls.delete(host);blank(host);
 for(const f of files){const d=newEl('div','attachment-item'),name=newEl('strong','',f.name);d.append(name);
 try{const {data,error}=await api.storage.from(bucket).createSignedUrl(f.path,120);if(error)throw error;
 const url=data.signedUrl,dlink=newEl('a','',tr('attachmentLink'));dlink.dataset.i18n='attachmentLink';dlink.href=url;dlink.target='_blank';dlink.rel='noopener noreferrer';dlink.download=f.name;d.append(dlink);
 if(/^image\//.test(f.type||'')){const img=newEl('img');img.src=url;img.alt=f.name;d.append(img);}
 else if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){
  const response=await fetch(url);if(!response.ok)throw Error('PDF 파일을 가져오지 못했습니다.');
  const blob=await response.blob();const pdfUrl=URL.createObjectURL(new Blob([blob],{type:'application/pdf'}));
  let pdfs=pdfObjectUrls.get(host);if(!pdfs){pdfs=[];pdfObjectUrls.set(host,pdfs);}pdfs.push(pdfUrl);
  const iframe=newEl('iframe','pdf-preview');iframe.src=pdfUrl+'#toolbar=1&navpanes=0';iframe.title=f.name;iframe.loading='lazy';d.append(iframe);
 }
 else if(/^text\//.test(f.type||'')||/\.(txt|csv|json|md)$/i.test(f.name)){
  // Text is fetched via signed URL; HTML is never injected into the document.
  const text=await fetch(url).then(r=>r.ok?r.text():Promise.reject(Error('미리보기 불가')));
  d.append(newEl('pre','',text.slice(0,20000)));
 }
 }catch(err){d.append(newEl('p','file-hint',`${tr('previewFail')}: ${errorMessage(err)}`));}
 if(allowRemove){const removeButton=action(tr('removeFile'),async()=>{if(!active)return;
  const arr=draftFor(activeQuestions[currentIndex]).attachments;const idx=arr.findIndex(x=>x.path===f.path);if(idx>=0)arr.splice(idx,1);changedSeq++;await saveDraft();await renderQuestion();
 },'button button-danger button-small');removeButton.dataset.i18n='removeFile';d.append(removeButton);}
 host.append(d);
 }
}
function tick(){if(!active)return;const diff=Date.parse(active.deadline_at)-now();
 if(diff<=0){$('countdown').textContent='00:00';if(!timerExpired){timerExpired=true;finishExam('time_limit',true).catch(err=>notice(errorMessage(err),true));}return;}
 const s=Math.ceil(diff/1000);$('countdown').textContent=`${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor(s%3600/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
}
async function finishExam(reason='submitted',skipConfirm=false){if(!active)return;
 if(!skipConfirm&&!confirm(tr('submitConfirm')))return;
 clearTimeout(saveTimer);await saving;
 const q=activeQuestions[currentIndex],a=draftFor(q);
 const result=check(await api.rpc('finish_exam',{p_assignment:active.id,p_question:q.id,p_content:a.content,p_attachments:a.attachments,p_reason:reason}));
 if(!closedStatuses.includes(result.status))throw Error(tr('finishFail'));
 clearInterval(tickTimer);active=null;activeQuestions=[];activeAnswers={};pinFinishedScreen();view('finished');
}
async function onClosed(){clearInterval(tickTimer);clearTimeout(saveTimer);active=null;activeQuestions=[];activeAnswers={};pinFinishedScreen();view('finished');}

// Browser-only Korean PDF generator, no extra dependency. Text is rasterized (not searchable).
function blobDownload(name,blob){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),15000);}
function makePdf(jpegs,W=595.28,H=841.89){const enc=new TextEncoder(),parts=[],offsets=[0];let pos=0;const push=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);pos+=b.length;};
 const obj=(id,str)=>{offsets[id]=pos;push(`${id} 0 obj\n${str}\nendobj\n`);};push('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');const ids=jpegs.map((_,i)=>3+i*3);obj(2,`<< /Type /Pages /Kids [${ids.map(n=>`${n} 0 R`).join(' ')}] /Count ${ids.length} >>`);
 jpegs.forEach((im,i)=>{const p=ids[i],img=p+1,content=p+2;obj(p,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /I${i} ${img} 0 R >> >> /Contents ${content} 0 R >>`);offsets[img]=pos;push(`${img} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`);push(im.bytes);push('\nendstream\nendobj\n');const draw=`q\n${W} 0 0 ${H} 0 0 cm\n/I${i} Do\nQ\n`;obj(content,`<< /Length ${enc.encode(draw).length} >>\nstream\n${draw}endstream`);});const xref=pos,max=2+jpegs.length*3;push(`xref\n0 ${max+1}\n0000000000 65535 f \n`);for(let i=1;i<=max;i++)push(`${String(offsets[i]).padStart(10,'0')} 00000 n \n`);push(`trailer\n<< /Size ${max+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);return new Blob(parts,{type:'application/pdf'});}
function bytesFromDataUrl(u){const v=atob(u.split(',')[1]),b=new Uint8Array(v.length);for(let i=0;i<v.length;i++)b[i]=v.charCodeAt(i);return b;}
async function exportPDF(a){
 ensureAdmin();
 const p=getCandidate(a.candidate_id),t=getAttempt(a.id);
 // Fetch directly to avoid missing questions/answers when the admin list grows.
 const [questionResult,answerResult]=await Promise.all([
  api.from('questions').select('id,body,sort_order').eq('template_id',a.template_id).order('sort_order'),
  api.from('answers').select('question_id,content,attachments').eq('assignment_id',a.id)
 ]);
 const qs=check(questionResult)||[],answers=check(answerResult)||[];
 const answerByQuestion=new Map(answers.map(v=>[v.question_id,v]));
 const W=1240,H=1754,M=82,RIGHT=W-M,BOTTOM=H-118,pg=[];
 const COLOR={ink:'#20242a',secondary:'#647081',line:'#dce2e9',surface:'#f2f5f8',navy:'#182638',white:'#ffffff',accent:'#3e647e',answer:'#e8eff5'};
 let canvas,ctx,y=0,pageNumber=0;
 function setFont(size=23,weight=400){ctx.font=`${weight} ${size}px "Noto Sans KR", "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`;ctx.textBaseline='top';}
 function nextPage(){
  if(canvas)finishPage();
  pageNumber++;
  canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
  ctx=canvas.getContext('2d');if(!ctx)throw Error('PDF 출력용 Canvas를 생성하지 못했습니다.');
  ctx.fillStyle=COLOR.white;ctx.fillRect(0,0,W,H);
  ctx.fillStyle=COLOR.navy;ctx.fillRect(0,0,W,13);
  setFont(20,700);ctx.fillStyle=COLOR.navy;ctx.fillText('SHIFT DYNAMICS  /  AI ASSESSMENT',M,48);
  ctx.strokeStyle=COLOR.line;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(M,90);ctx.lineTo(RIGHT,90);ctx.stroke();
  y=125;
 }
 function finishPage(){
  ctx.strokeStyle=COLOR.line;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(M,H-88);ctx.lineTo(RIGHT,H-88);ctx.stroke();
  setFont(17,400);ctx.fillStyle=COLOR.secondary;
  ctx.fillText('CONFIDENTIAL  ·  SHIFT DYNAMICS',M,H-70);
  ctx.textAlign='right';ctx.fillText(`Page ${pageNumber}`,RIGHT,H-70);ctx.textAlign='left';
  pg.push({w:W,h:H,bytes:bytesFromDataUrl(canvas.toDataURL('image/jpeg',0.92))});
 }
 function room(height){if(y+height>BOTTOM)nextPage();}
 function rule(){room(26);ctx.strokeStyle=COLOR.line;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(M,y+11);ctx.lineTo(RIGHT,y+11);ctx.stroke();y+=27;}
 function textLines(raw,{size=23,color=COLOR.ink,left=M+16,right=RIGHT-16,lineHeight=37,emptyText='(내용 없음)',rowFill=null,bar=null}={}){
  const value=String(raw??'').replace(/\r\n?/g,'\n')||emptyText;
  // Always set font on EVERY measurement/draw, including immediately after a page break.
  // This prevents bold page headers from leaking into normal question/answer text.
  const innerWidth=right-left;
  const writeRow=row=>{
   room(lineHeight+7);setFont(size,400);
   if(rowFill){ctx.fillStyle=rowFill;ctx.fillRect(left-16,y-4,innerWidth+32,lineHeight+9);}
   if(bar){ctx.fillStyle=bar;ctx.fillRect(left-16,y-4,5,lineHeight+9);}
   ctx.fillStyle=color;ctx.fillText(row,left,y+4);y+=lineHeight+7;
  };
  for(const paragraph of value.split('\n')){
   if(!paragraph){writeRow('');continue;}
   let line='';
   for(const ch of paragraph){
    setFont(size,400);
    if(line&&ctx.measureText(line+ch).width>innerWidth){writeRow(line);line=ch;}
    else line+=ch;
   }
   writeRow(line);
  }
 }
 function sectionHeading(label,kind){
  room(94);
  const bg=kind==='question'?COLOR.surface:COLOR.navy;
  ctx.fillStyle=bg;ctx.fillRect(M,y,RIGHT-M,62);
  ctx.fillStyle=kind==='question'?COLOR.accent:COLOR.white;
  setFont(24,700);ctx.fillText(label,M+24,y+16);
  y+=79;
 }
 function meta(label,value){
  room(44);setFont(20,400);ctx.fillStyle=COLOR.secondary;ctx.fillText(label,M+8,y);
  textInline(String(value??'—'),M+190,y,22,COLOR.ink);y+=42;
 }
 function textInline(value,x,baseline,size=22,color=COLOR.ink){
  setFont(size,400);ctx.fillStyle=color;
  // Metadata can be long; truncate here, the complete exam title is also in the DB.
  const max=RIGHT-x-10;while(value.length>1&&ctx.measureText(value).width>max)value=value.slice(0,-2)+'…';
  ctx.fillText(value,x,baseline);
 }
 async function attachments(files){
  if(!files?.length)return;
  y+=10;room(50);setFont(19,700);ctx.fillStyle=COLOR.secondary;ctx.fillText(`첨부파일 ${files.length}개`,M+16,y);y+=38;
  for(const f of files){
   textLines(`• ${f.name}`,{size:19,lineHeight:28,left:M+24,right:RIGHT-20,color:COLOR.secondary});
   if(!/^image\//.test(f.type||''))continue;
   try{
    const {data,error}=await api.storage.from('answer-files').createSignedUrl(f.path,120);
    if(error)throw error;
    const image=new Image();image.crossOrigin='anonymous';
    await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=data.signedUrl;});
    const scale=Math.min((RIGHT-M-48)/image.width,390/image.height,1);
    const w=Math.round(image.width*scale),h=Math.round(image.height*scale);
    room(h+24);ctx.drawImage(image,M+24,y,w,h);y+=h+24;
   }catch{ textLines('(이미지 미리보기를 포함하지 못했습니다. 관리자 화면에서 원본을 확인하세요.)',{size:17,color:COLOR.secondary,lineHeight:25}); }
  }
 }
 try{
  nextPage();
  room(90);setFont(38,700);ctx.fillStyle=COLOR.navy;ctx.fillText('후보자 시험 답안',M,y);y+=72;
  ctx.fillStyle=COLOR.surface;ctx.fillRect(M,y,RIGHT-M,199);y+=22;
  meta('후보자',`${p?.display_name||''} (${p?.username||''})`);
  meta('시험명',a.exam_title);
  meta('응시 상태',labelStatus(a,t));
  meta('응시 일시',`${fmt(t?.started_at)} ~ ${fmt(t?.finished_at)}`);
  y+=38;
  for(const [i,q] of qs.entries()){
   room(190);rule();room(65);
   setFont(26,700);ctx.fillStyle=COLOR.navy;ctx.fillText(`QUESTION ${String(i+1).padStart(2,'0')}`,M+6,y);y+=57;
   sectionHeading('문제','question');
   // Markdown emphasis markers are formatting syntax, not part of the plain-text PDF.
   // The problem body and the candidate answer are ALWAYS drawn at normal font weight.
   textLines(String(q.body||'').replace(/\*\*/g,''),{size:23,lineHeight:36,rowFill:COLOR.surface,bar:COLOR.accent});
   y+=32;
   room(100);sectionHeading('후보자 답안','answer');
   const ans=answerByQuestion.get(q.id);
   textLines(ans?.content||'(작성된 답안 없음)',{size:23,lineHeight:38});
   await attachments(ans?.attachments||[]);
   y+=38;
  }
  finishPage();
  blobDownload(`SD_답안_${slug(p?.username||a.candidate_id)}_${slug(a.exam_title)}.pdf`,makePdf(pg));
  notice('PDF 다운로드를 시작했습니다. Word·Excel 등 비이미지 첨부파일은 파일명만 포함됩니다. 원본은 답안 보기에서 확인하세요.');
 }catch(err){notice('PDF 생성 실패: '+errorMessage(err),true);}
}

addQuestionEditor();
resetBankForm();
init();
})();
