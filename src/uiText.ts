import type { LocalizedText } from './content/types'

// All interface text, typed in lowercase. Use it like this: uiText.gallery[locale]
export const uiText = {
  teaHouse: { az: 'çayxana', en: 'tea house' },
  gallery: { az: 'qalereya', en: 'gallery' },
  settings: { az: 'ayarlar', en: 'settings' },
  mainMenu: { az: 'əsas menyu', en: 'main menu' },
  siteLanguage: { az: 'saytın dili', en: 'site language' },
  noEndingsYet: { az: 'hələ heç bir sonluq açılmayıb.', en: 'no endings unlocked yet.' },

  // the tea house and its floors
  welcome: { az: 'xoş gəldin!', en: 'welcome!' },
  aboutTheHouse: {
    az: '404: heç kimin tapa bilmədiyi çayxana. sən isə tapdın. bir mərtəbəyə bas, içəri keç.',
    en: '404: the tea house nobody can find. but you did. press a floor and step inside.',
  },
  floor: { az: 'mərtəbə', en: 'floor' },
  lessons: { az: 'dərs', en: 'lessons' },
  startHere: { az: 'buradan başla', en: 'start here' },
  stampHere: { az: 'iş bağlandı', en: 'case closed' },
  finishedLesson: { az: 'bitirdin', en: 'finished' },
  goOnHere: { az: 'buradan davam et', en: 'go on here' },
  comingSoon: { az: 'hazırlanır', en: 'coming soon' },
  ready: { az: 'hazırdır', en: 'ready' },
  upstairs: { az: 'yuxarı', en: 'up' },
  downstairs: { az: 'aşağı', en: 'down' },
  backToTeaHouse: { az: 'çayxanaya qayıt', en: 'back to the tea house' },

  // lesson page
  skip: { az: 'keç', en: 'skip' },
  watchAgain: { az: 'bir də bax', en: 'watch again' },
  nextShot: { az: 'davam', en: 'next' },
  mainIdea: { az: 'əsas fikir', en: 'the main idea' },
  browserShows: { az: 'brauzer bunu göstərir', en: 'the browser shows this' },
  pageWidth: { az: 'səhifənin eni', en: 'the width of the page' },
  shownSmaller: { az: 'burada kiçildilib', en: 'shown smaller here' },
  runAgain: { az: 'yenidən işə sal', en: 'run it again' },
  console: { az: 'konsol', en: 'console' },
  wholeFile: { az: 'bütün fayl', en: 'the whole file' },
  stepByStep: { az: 'addım-addım göstər', en: 'show me step by step' },
  hideSteps: { az: 'addımları gizlət', en: 'hide the steps' },
  less: { az: 'azalt', en: 'less' },
  more: { az: 'artır', en: 'more' },

  // x-ray
  previousStep: { az: 'əvvəlki addım', en: 'previous step' },
  nextStep: { az: 'növbəti addım', en: 'next step' },
  step: { az: 'addım', en: 'step' },
  startXRay: { az: 'başlamaq üçün → bas.', en: 'press → to start.' },
  variables: { az: 'dəyişənlər', en: 'variables' },
  printsNothing: { az: 'ekrana heç nə çıxmır', en: 'nothing is printed' },
  printed: { az: 'ekrana çıxan', en: 'printed' },

  compilerSays: { az: 'C# bu kodu işə salmır', en: "C# won't run this code" },

  // questions
  whatDoesItPrint: { az: 'bu kod nə çap edir?', en: 'what does this code print?' },
  whatDoCommandsPrint: { az: 'bu əmrlərdən sonra ekrana nə çıxır?', en: 'what do these commands print?' },
  line: { az: 'sətir', en: 'line' },
  check: { az: 'yoxla', en: 'check' },
  right: { az: 'düzdür', en: 'right' },
  wrong: { az: 'yox, belə deyil', en: 'not quite' },
  yourAnswer: { az: 'sənin cavabın', en: 'your answer' },
  whatItPrints: { az: 'ekrana çıxan', en: 'what it prints' },
  capitalLetter: {
    az: 'bir xırdalıq: C# bunu böyük hərflə yazır, True və False.',
    en: 'one small thing: C# prints it with a capital letter, True and False.',
  },
  question: { az: 'sual', en: 'question' },
  nextQuestion: { az: 'növbəti sual', en: 'next question' },
  finish: { az: 'bitir', en: 'finish' },
  goOn: { az: 'davam', en: 'go on' },

  // the rest of a lesson
  commonMistakes: { az: 'çox buraxılan səhvlər', en: 'common mistakes' },
  wrongWay: { az: 'belə yox', en: 'not like this' },
  rightWay: { az: 'belə', en: 'like this' },
  rememberThis: { az: 'yadda saxla', en: 'remember this' },
  miniGame: { az: 'mini-oyun', en: 'mini-game' },
  gameDone: { az: 'oyun bitdi. indi quiz-ə keçə bilərsən.', en: "that's the game done. the quiz is next." },
  playAgain: { az: 'bir də oyna', en: 'play again' },
  quiz: { az: 'quiz', en: 'quiz' },
  aboutTheQuiz: {
    az: '8 sual. hər cavabdan sonra qısa izah var. nəticə necə olsa da, sonda hədiyyə səni gözləyir.',
    en: '8 questions, with a short explanation after every answer. you get a reward at the end, whatever the score.',
  },
  startQuiz: { az: 'quiz-ə başla', en: 'start the quiz' },
  classMode: { az: 'sinif rejimi', en: 'class mode' },
  aboutClassMode: {
    az: '15 dəqiqə, köməksiz. cavabların düz olub-olmadığını yalnız sonda görürsən.',
    en: '15 minutes, no help. you only see what was right at the end.',
  },
  readMore: { az: 'mənbələr və əlavə oxu', en: 'sources and further reading' },

  // class mode
  answered: { az: 'cavablanıb', en: 'answered' },
  timeLeft: { az: 'qalan vaxt', en: 'time left' },
  handIn: { az: 'təhvil ver', en: 'hand it in' },
  result: { az: 'nəticə', en: 'result' },

  // reward
  newThing: { az: 'çayxanana yeni əşya gəldi', en: 'something new for your tea house' },
  yourScore: { az: 'düz cavablar', en: 'right answers' },
  missedReturn: {
    az: 'səhv getdiyin suallar sabah təkrar siyahısında səni gözləyəcək.',
    en: 'the questions you missed will be waiting for you in the comeback list tomorrow.',
  },
  seeEnding: { az: 'sonluğa bax', en: 'watch the ending' },
  toMyRoom: { az: 'otağıma apar', en: 'put it in my room' },

  stopped: { az: 'proqram dayandı', en: 'the program stopped' },
  newEnding: { az: 'yeni sonluq', en: 'new ending' },
  locked: { az: 'hələ açılmayıb', en: 'still locked' },

  // your room
  myRoom: { az: 'otağım', en: 'my room' },
  roomIsEmpty: {
    az: 'hələlik boşdur. hər bitirdiyin dərs bura bir əşya gətirir.',
    en: 'still empty. every lesson you finish brings something here.',
  },
  thingsHere: { az: 'əşya', en: 'things' },

  // mini-games
  greenLinesFit: { az: 'yaşıl sətirlər yerindədir. qalanları dəyiş.', en: 'the green lines are in the right place. move the others.' },
  lineUp: { az: 'yuxarı apar', en: 'move up' },
  lineDown: { az: 'aşağı apar', en: 'move down' },
  lineIsFine: { az: '{line} nömrəli sətirdə problem yoxdur. başqasına bax.', en: 'line {line} is fine. look at another line.' },
  chooseLeft: { az: 'əvvəlcə soldan birini seç.', en: 'choose one on the left first.' },
  chooseRight: { az: 'indi sağdan ona uyğun olanı tap.', en: 'now find the one on the right that belongs to it.' },
  notAPair: { az: 'bu ikisi cüt deyil. sağdan başqasını yoxla.', en: "these two don't belong together. try another one on the right." },
  allPairs: { az: 'hamısı cütləndi!', en: 'all matched!' },
  solved: { az: 'həll olundu', en: 'solved' },
  newPuzzle: { az: 'yeni tapmaca', en: 'new puzzle' },
  customer: { az: 'müştəri', en: 'customer' },
  newTea: { az: 'çay soyudu, samo təzəsini süzdü. tələsmə.', en: 'the tea got cold, so samo poured a new one. take your time.' },
  notMyOrder: { az: 'mən bunu istəməmişdim...', en: "that's not what i ordered..." },
  everyoneServed: { az: 'hamı istədiyini aldı. sağ ol!', en: 'everyone got what they wanted. thank you!' },

  // kamran
  interrogation: { az: 'kamranın istintaqı', en: "kamran's interrogation" },
  aboutInterrogation: {
    az: 'bu mövzudan 12 sual. 9-una düz cavab versən, iş bağlanır.',
    en: '12 questions about this topic. get 9 right and the case is closed.',
  },
  startInterrogation: { az: 'hazıram, soruş', en: "i'm ready, ask" },
  caseClosed: { az: 'iş bağlandı', en: 'case closed' },
  caseOpen: {
    az: 'iş hələ açıqdır. dərslərə bir də bax, istədiyin vaxt qayıt.',
    en: 'the case is still open. look at the lessons again and come back whenever you like.',
  },

  // comeback list
  comeback: { az: 'təkrar siyahısı', en: 'comeback list' },
  waitingQuestions: { az: 'sual səni gözləyir', en: 'questions waiting for you' },
  nothingWaiting: { az: 'bu gün təkrar üçün sual yoxdur. çayını iç.', en: 'nothing to repeat today. drink your tea.' },
  comebackDone: { az: 'bu günlük bu qədər!', en: "that's all for today!" },

  // the three quizzes of the course
  courseQuiz: { az: 'kurs quiz-i', en: 'course quiz' },
  courseQuizzes: { az: 'kurs quiz-ləri', en: 'course quizzes' },
  aboutCourseQuiz: {
    az: 'hazır olan dərslərdən 15 qarışıq sual, 15 dəqiqə, sinif rejimində.',
    en: '15 mixed questions from the lessons that are ready, 15 minutes, in class mode.',
  },
  start: { az: 'başla', en: 'start' },
  loading: { az: 'çay dəmlənir...', en: 'the tea is brewing...' },

  // settings
  reactions: { az: 'cavab verəndə personajlar reaksiya versin', en: 'characters react when you answer' },
  on: { az: 'açıq', en: 'on' },
  off: { az: 'bağlı', en: 'off' },
} satisfies Record<string, LocalizedText>
