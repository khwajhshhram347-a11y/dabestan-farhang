// question-generator.js — تولید خودکار سوالات برای دبستان فرهنگ

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeChoices(correct, wrongs) {
  const all = [String(correct), ...wrongs.map(String)];
  const unique = [...new Set(all)];
  while (unique.length < 4) {
    const n = Number(correct) + randInt(-5, 5);
    if (!unique.includes(String(n))) unique.push(String(n));
  }
  const four = unique.slice(0, 4);
  const shuffled = shuffle(four);
  const answerIndex = shuffled.indexOf(String(correct));
  const letters = ["A", "B", "C", "D"];
  return { choices: shuffled, answer: letters[answerIndex] };
}

// ============ ریاضی ============
function generateMathQuestions(grade, bookName, chapter, level, count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    let q = null;

    if (chapter.includes("جمع") || chapter.includes("تفریق")) {
      const max = grade === 1 ? 10 : grade === 2 ? 50 : grade === 3 ? 100 : grade === 4 ? 500 : grade === 5 ? 1000 : 5000;
      const a = randInt(1, max);
      const b = randInt(1, max);
      const isAdd = Math.random() > 0.5;
      const result = isAdd ? a + b : Math.abs(a - b);
      const op = isAdd ? "+" : "−";
      const { choices, answer } = makeChoices(result, [result + 1, result - 1, result + 2, result - 2]);
      q = { question: `${a} ${op} ${b} = ?`, choices, answer, explanation: isAdd ? `${a} بعلاوه ${b} می‌شود ${result}.` : `${a} منهای ${b} می‌شود ${result}.` };
    }
    else if (chapter.includes("ضرب")) {
      const max = grade <= 2 ? 5 : grade <= 4 ? 10 : 15;
      const a = randInt(2, max);
      const b = randInt(2, max);
      const result = a * b;
      const { choices, answer } = makeChoices(result, [result + a, result - a, result + 1, result - 1]);
      q = { question: `${a} × ${b} = ?`, choices, answer, explanation: `${a} ضربدر ${b} می‌شود ${result}.` };
    }
    else if (chapter.includes("تقسیم")) {
      const max = grade <= 2 ? 5 : grade <= 4 ? 10 : 15;
      const b = randInt(2, max);
      const result = randInt(2, max);
      const a = b * result;
      const { choices, answer } = makeChoices(result, [result + 1, result - 1, result + 2, result - 2]);
      q = { question: `${a} ÷ ${b} = ?`, choices, answer, explanation: `${a} تقسیم بر ${b} می‌شود ${result}.` };
    }
    else if (chapter.includes("کسر")) {
      const den = randInt(2, 12);
      const num1 = randInt(1, den - 1);
      const num2 = randInt(1, den - 1);
      const sumNum = num1 + num2;
      const correct = `[${sumNum}/${den}]`;
      const choices = [correct, `[${Math.max(1, sumNum - 1)}/${den}]`, `[${sumNum + 1}/${den}]`, `[${sumNum}/${den + 1}]`];
      const shuffled = shuffle(choices);
      const answer = ["A", "B", "C", "D"][shuffled.indexOf(correct)];
      q = { question: `[${num1}/${den}] + [${num2}/${den}] = ?`, choices: shuffled, answer, explanation: `مخرج‌ها برابر است؛ صورت‌ها را جمع می‌کنیم: ${num1} + ${num2} = ${sumNum}.` };
    }
    else if (chapter.includes("درصد")) {
      const percents = [5, 10, 20, 25, 50, 75];
      const percent = percents[randInt(0, percents.length - 1)];
      const bases = [100, 200, 400, 500, 800, 1000];
      const base = bases[randInt(0, bases.length - 1)];
      const result = (percent * base) / 100;
      const { choices, answer } = makeChoices(result, [result + 10, result - 10, result + 5, result - 5]);
      q = { question: `${percent}٪ از ${base} چند است؟`, choices, answer, explanation: `${percent}٪ یعنی ${percent} تقسیم بر ۱۰۰ ضربدر ${base} که می‌شود ${result}.` };
    }
    else if (chapter.includes("مساحت") || chapter.includes("محیط")) {
      const isArea = chapter.includes("مساحت");
      const a = randInt(2, 20);
      const b = randInt(2, 20);
      const result = isArea ? a * b : 2 * (a + b);
      const op = isArea ? "مساحت" : "محیط";
      const { choices, answer } = makeChoices(result, [result + 2, result - 2, result + 5, result - 5]);
      q = { question: `${op} مستطیلی به ابعاد ${a} و ${b} چند است؟`, choices, answer, explanation: isArea ? `مساحت = طول × عرض = ${a} × ${b} = ${result}` : `محیط = ۲ × (طول + عرض) = ۲ × (${a} + ${b}) = ${result}` };
    }
    else if (chapter.includes("معادله")) {
      const x = randInt(1, 20);
      const a = randInt(2, 10);
      const b = randInt(1, 30);
      const result = a * x + b;
      const { choices, answer } = makeChoices(x, [x + 1, x - 1, x + 2, x - 2]);
      q = { question: `اگر ${a}x + ${b} = ${result} باشد، x چند است؟`, choices, answer, explanation: `ابتدا ${b} را از دو طرف کم می‌کنیم: ${a}x = ${result - b}، سپس تقسیم بر ${a}: x = ${x}.` };
    }
    else if (chapter.includes("الگو")) {
      const start = randInt(1, 10);
      const step = randInt(2, 6);
      const seq = [start, start + step, start + 2*step, start + 3*step];
      const next = start + 4*step;
      const { choices, answer } = makeChoices(next, [next + step, next - step, next + 1, next - 1]);
      q = { question: `الگو را کامل کن: ${seq.join("، ")}، ...؟`, choices, answer, explanation: `هر عدد ${step} واحد بیشتر از عدد قبلی است. پس عدد بعدی ${next} است.` };
    }
    else if (chapter.includes("کلامی") || chapter.includes("مسئله")) {
      const scenarios = [
        { text: "علی {a} سیب داشت. {b} سیب به او دادند. حالا چند سیب دارد؟", op: "add", exp: "باید تعداد سیب‌ها را با هم جمع کنیم." },
        { text: "در یک کلاس {a} دانش‌آموز است. {b} نفر غایب هستند. چند نفر حاضرند؟", op: "sub", exp: "باید تعداد غایب‌ها را از کل کم کنیم." },
        { text: "یک باغبان {a} درخت کاشت. هر درخت {b} میوه داد. چند میوه برداشت کرد؟", op: "mul", exp: "باید تعداد درخت‌ها را در تعداد میوه هر درخت ضرب کنیم." },
        { text: "{a} شکلات بین {b} نفر تقسیم می‌شود. هر نفر چند شکلات می‌گیرد؟", op: "div", exp: "باید کل شکلات‌ها را بر تعداد نفرات تقسیم کنیم." }
      ];
      const sc = scenarios[randInt(0, scenarios.length - 1)];
      let a, b, result;
      if (sc.op === "add") { a = randInt(5, 50); b = randInt(1, 20); result = a + b; }
      else if (sc.op === "sub") { a = randInt(20, 100); b = randInt(1, a - 1); result = a - b; }
      else if (sc.op === "mul") { a = randInt(2, 12); b = randInt(2, 12); result = a * b; }
      else { b = randInt(2, 10); result = randInt(2, 12); a = b * result; }
      const qText = sc.text.replace("{a}", a).replace("{b}", b);
      const { choices, answer } = makeChoices(result, [result + 1, result - 1, result + 2, result - 2]);
      q = { question: qText, choices, answer, explanation: sc.exp };
    }
    else {
      const a = randInt(1, 100);
      const b = randInt(1, 100);
      const result = a + b;
      const { choices, answer } = makeChoices(result, [result + 1, result - 1, result + 10, result - 10]);
      q = { question: `${a} + ${b} = ?`, choices, answer, explanation: `${a} بعلاوه ${b} می‌شود ${result}.` };
    }

    if (q) {
      questions.push({
        grade, book_name: bookName, chapter, category: bookName,
        level, difficulty: level,
        question: q.question, choices: q.choices, answer: q.answer,
        explanation: q.explanation || ""
      });
    }
  }
  return questions;
}

// ============ فارسی ============
function generatePersianQuestions(grade, bookName, chapter, level, count) {
  const pairs = [
    { word: "بزرگ", syn: "عظیم", ant: "کوچک" },
    { word: "زیبا", syn: "قشنگ", ant: "زشت" },
    { word: "شجاع", syn: "دلیر", ant: "ترسو" },
    { word: "کوشش", syn: "تلاش", ant: "تنبلی" },
    { word: "قدرت", syn: "توانایی", ant: "ضعف" },
    { word: "تعهد", syn: "پیمان", ant: "بی‌تعهدی" },
    { word: "سخاوت", syn: "بخشش", ant: "بخل" },
    { word: "ایثار", syn: "فداکاری", ant: "خودخواهی" },
    { word: "شاد", syn: "خوشحال", ant: "غمگین" },
    { word: "سرد", syn: "خنک", ant: "گرم" },
    { word: "آسان", syn: "ساده", ant: "سخت" },
    { word: "ظاهر", syn: "صورت", ant: "باطن" },
    { word: "دوست", syn: "رفیق", ant: "دشمن" },
    { word: "سوال", syn: "پرسش", ant: "پاسخ" },
    { word: "سکوت", syn: "خاموشی", ant: "فریاد" }
  ];

  const questions = [];
  for (let i = 0; i < count; i++) {
    const p = pairs[randInt(0, pairs.length - 1)];
    let q;
    if (chapter.includes("مترادف")) {
      const { choices, answer } = makeChoices(p.syn, [p.ant, "سرگردانی", "کوشش", p.word]);
      q = { question: `مترادف «${p.word}» کدام است؟`, choices, answer, explanation: `«${p.word}» و «${p.syn}» معنی یکسانی دارند.` };
    } else if (chapter.includes("متضاد")) {
      const { choices, answer } = makeChoices(p.ant, [p.syn, "هم‌معنی", p.word, "نامعلوم"]);
      q = { question: `متضاد «${p.word}» کدام است؟`, choices, answer, explanation: `«${p.word}» و «${p.ant}» معنی مخالف دارند.` };
    } else {
      const { choices, answer } = makeChoices(p.syn, [p.ant, "هیچ‌کدام", p.word, "نامعلوم"]);
      q = { question: `معنی «${p.word}» کدام است؟`, choices, answer, explanation: `«${p.word}» به معنای «${p.syn}» است.` };
    }
    questions.push({
      grade, book_name: bookName, chapter, category: bookName,
      level, difficulty: level,
      question: q.question, choices: q.choices, answer: q.answer,
      explanation: q.explanation
    });
  }
  return questions;
}

// ============ علوم ============
function generateScienceQuestions(grade, bookName, chapter, level, count) {
  const facts = [
    { q: "واحد سازنده بدن موجودات زنده چیست؟", a: "سلول", w: ["بافت", "اندام", "دستگاه"], exp: "سلول کوچک‌ترین واحد ساختاری و عملکردی موجودات زنده است." },
    { q: "آب در چه دمایی می‌جوشد؟", a: "۱۰۰ درجه", w: ["۵۰ درجه", "۱۵۰ درجه", "۲۰۰ درجه"], exp: "آب خالص در فشار یک اتمسفر در دمای ۱۰۰ درجه سانتی‌گراد می‌جوشد." },
    { q: "کدام یک جامد است؟", a: "سنگ", w: ["آب", "شیر", "بخار"], exp: "سنگ حالت جامد دارد؛ آب و شیر مایع و بخار گاز هستند." },
    { q: "کدام حیوان پرواز می‌کند؟", a: "گنجشک", w: ["گربه", "سگ", "ماهی"], exp: "گنجشک پرنده است و پرواز می‌کند." },
    { q: "منبع اصلی انرژی زمین کدام است؟", a: "خورشید", w: ["ماه", "باد", "آب"], exp: "خورشید منبع اصلی انرژی برای زمین است." },
    { q: "کدام اندام خون را تصفیه می‌کند؟", a: "کلیه", w: ["قلب", "ریه", "معده"], exp: "کلیه‌ها خون را تصفیه می‌کنند و مواد زائد را دفع می‌کنند." },
    { q: "کدام لایه زمین مذاب است؟", a: "گوشته", w: ["پوسته", "هسته داخلی", "هسته خارجی"], exp: "گوشته لایه‌ای است که بخشی از آن مذاب است." },
    { q: "آهنربا چه چیزهایی را جذب می‌کند؟", a: "آهن", w: ["چوب", "پلاستیک", "کاغذ"], exp: "آهنربا فقط مواد مغناطیسی مثل آهن را جذب می‌کند." },
    { q: "واحد اندازه‌گیری انرژی چیست؟", a: "ژول", w: ["نیوتن", "وات", "آمپر"], exp: "واحد انرژی در SI ژول است." },
    { q: "کدام تغییر شیمیایی است؟", a: "سوختن کاغذ", w: ["ذوب یخ", "جوشیدن آب", "خرد شدن شیشه"], exp: "سوختن کاغذ یک تغییر شیمیایی است چون ماده جدید تولید می‌شود." },
    { q: "کدام منبع انرژی تجدیدپذیر است؟", a: "خورشید", w: ["نفت", "زغال‌سنگ", "گازوئیل"], exp: "انرژی خورشیدی تجدیدپذیر است و تمام نمی‌شود." },
    { q: "کدام اندامک در سلول گیاهی هست ولی در جانوری نیست؟", a: "کلروپلاست", w: ["هسته", "میتوکندری", "ریبوزوم"], exp: "کلروپلاست فقط در سلول گیاهی وجود دارد و برای فتوسنتز لازم است." },
    { q: "نیروی جاذبه زمین چه نام دارد؟", a: "گرانش", w: ["اصطکاک", "مغناطیس", "فشار"], exp: "نیروی جاذبه زمین را گرانش می‌نامند." },
    { q: "کدام دستگاه اکسیژن به خون می‌رساند؟", a: "تنفس", w: ["گوارش", "گردش خون", "عصبی"], exp: "دستگاه تنفس اکسیژن را به خون می‌رساند." }
  ];

  const questions = [];
  for (let i = 0; i < count; i++) {
    const f = facts[randInt(0, facts.length - 1)];
    const { choices, answer } = makeChoices(f.a, f.w);
    questions.push({
      grade, book_name: bookName, chapter, category: bookName,
      level, difficulty: level,
      question: f.q, choices, answer,
      explanation: f.exp
    });
  }
  return questions;
}

// ============ اجتماعی ============
function generateSocialQuestions(grade, bookName, chapter, level, count) {
  const facts = [
    { q: "پایتخت ایران کدام شهر است؟", a: "تهران", w: ["اصفهان", "شیراز", "تبریز"], exp: "تهران پایتخت ایران است." },
    { q: "بزرگ‌ترین دریاچه ایران کدام است؟", a: "دریای خزر", w: ["دریاچه ارومیه", "دریاچه نمک", "دریاچه هامون"], exp: "دریای خزر بزرگ‌ترین دریاچه ایران است." },
    { q: "کدام کشور همسایه ایران در شمال است؟", a: "ترکمنستان", w: ["عراق", "افغانستان", "پاکستان"], exp: "ترکمنستان در شمال ایران قرار دارد." },
    { q: "کوروش کبیر بنیان‌گذار کدام سلسله بود؟", a: "هخامنشیان", w: ["ساسانیان", "اشکانیان", "صفویان"], exp: "کوروش کبیر بنیان‌گذار سلسله هخامنشیان بود." },
    { q: "کدام یک از استان‌های ایران است؟", a: "سیستان و بلوچستان", w: ["بغداد", "هرات", "باکو"], exp: "سیستان و بلوچستان یکی از استان‌های ایران است." },
    { q: "خلیج فارس در کدام سمت ایران قرار دارد؟", a: "جنوب", w: ["شمال", "شرق", "غرب"], exp: "خلیج فارس در جنوب ایران قرار دارد." },
    { q: "کدام یک از منابع طبیعی است؟", a: "نفت", w: ["پلاستیک", "شیشه", "کاغذ"], exp: "نفت یک منبع طبیعی است که در طبیعت یافت می‌شود." },
    { q: "رئیس دولت در ایران چه نام دارد؟", a: "رئیس‌جمهور", w: ["رهبر", "وزیر", "نماینده"], exp: "رئیس‌جمهور رئیس دولت است." }
  ];

  const questions = [];
  for (let i = 0; i < count; i++) {
    const f = facts[randInt(0, facts.length - 1)];
    const { choices, answer } = makeChoices(f.a, f.w);
    questions.push({
      grade, book_name: bookName, chapter, category: bookName,
      level, difficulty: level,
      question: f.q, choices, answer,
      explanation: f.exp
    });
  }
  return questions;
}

// ============ قرآن ============
function generateQuranQuestions(grade, bookName, chapter, level, count) {
  const facts = [
    { q: "سوره حمد چند آیه دارد؟", a: "۷ آیه", w: ["۵ آیه", "۱۰ آیه", "۱۲ آیه"], exp: "سوره حمد ۷ آیه دارد." },
    { q: "اولین سوره قرآن کدام است؟", a: "حمد", w: ["بقره", "ناس", "توحید"], exp: "اولین سوره قرآن، سوره حمد است." },
    { q: "کدام سوره درباره توحید است؟", a: "توحید", w: ["ناس", "فلق", "مسد"], exp: "سوره توحید درباره یگانگی خداوند است." },
    { q: "قرآن به چه زبانی نازل شده است؟", a: "عربی", w: ["فارسی", "انگلیسی", "ترکی"], exp: "قرآن به زبان عربی نازل شده است." }
  ];

  const questions = [];
  for (let i = 0; i < count; i++) {
    const f = facts[randInt(0, facts.length - 1)];
    const { choices, answer } = makeChoices(f.a, f.w);
    questions.push({
      grade, book_name: bookName, chapter, category: bookName,
      level, difficulty: level,
      question: f.q, choices, answer,
      explanation: f.exp
    });
  }
  return questions;
}

// ============ هدیه‌های آسمان ============
function generateHedayehQuestions(grade, bookName, chapter, level, count) {
  const facts = [
    { q: "نماز صبح چند رکعت است؟", a: "۲ رکعت", w: ["۳ رکعت", "۴ رکعت", "۱ رکعت"], exp: "نماز صبح ۲ رکعت است." },
    { q: "ماه روزه‌داری مسلمانان چه نام دارد؟", a: "رمضان", w: ["شعبان", "رجب", "محرم"], exp: "ماه رمضان ماه روزه‌داری است." },
    { q: "کتاب آسمانی مسلمانان چه نام دارد؟", a: "قرآن", w: ["تورات", "انجیل", "زبور"], exp: "قرآن کتاب آسمانی مسلمانان است." },
    { q: "کعبه در کدام شهر است؟", a: "مکه", w: ["مدینه", "قدس", "قم"], exp: "کعبه در شهر مکه قرار دارد." }
  ];

  const questions = [];
  for (let i = 0; i < count; i++) {
    const f = facts[randInt(0, facts.length - 1)];
    const { choices, answer } = makeChoices(f.a, f.w);
    questions.push({
      grade, book_name: bookName, chapter, category: bookName,
      level, difficulty: level,
      question: f.q, choices, answer,
      explanation: f.exp
    });
  }
  return questions;
}

// ============ تولید کامل برای یک کتاب ============
function generateFullBankForBook(grade, bookName, chapters, levels) {
  const all = [];
  for (const chapter of chapters) {
    for (const level of levels) {
      let qs = [];
      if (bookName === "ریاضی") qs = generateMathQuestions(grade, bookName, chapter, level, 100);
      else if (bookName === "فارسی") qs = generatePersianQuestions(grade, bookName, chapter, level, 100);
      else if (bookName === "علوم") qs = generateScienceQuestions(grade, bookName, chapter, level, 100);
      else if (bookName === "اجتماعی") qs = generateSocialQuestions(grade, bookName, chapter, level, 100);
      else if (bookName === "قرآن") qs = generateQuranQuestions(grade, bookName, chapter, level, 100);
      else if (bookName === "هدیه‌های آسمان") qs = generateHedayehQuestions(grade, bookName, chapter, level, 100);
      else qs = generateMathQuestions(grade, bookName, chapter, level, 100);
      all.push(...qs);
    }
  }
  return all;
}

async function saveBatchToSupabase(questions, onProgress) {
  if (!window.sbClient) throw new Error("Supabase client ready نیست.");
  const BATCH = 50;
  let inserted = 0, failed = 0;

  for (let i = 0; i < questions.length; i += BATCH) {
    const batch = questions.slice(i, i + BATCH);
    const { error } = await window.sbClient.from('questions').insert(batch);
    if (error) { console.error("خطا در دسته:", error.message); failed += batch.length; }
    else inserted += batch.length;
    if (onProgress) onProgress(inserted, failed, questions.length);
  }
  return { inserted, failed };
}

async function generateCompleteBank(onProgress) {
  const chaptersMap = {
    "ریاضی": ["جمع", "تفریق", "ضرب", "تقسیم", "کسر", "درصد", "مساحت", "محیط", "معادله", "الگو", "کلامی"],
    "فارسی": ["مترادف", "متضاد", "درک متن", "دستور"],
    "علوم": ["سلول", "انرژی", "ماده", "زمین", "بدن", "حیوانات"],
    "اجتماعی": ["جغرافیا", "تاریخ", "مدنی"],
    "قرآن": ["روخوانی", "معنی"],
    "هدیه‌های آسمان": ["داستان", "احکام"]
  };

  const levels = ["ساده", "متوسط", "سخت", "خیلی سخت", "المپیادی"];
  const allQuestions = [];

  for (let grade = 1; grade <= 6; grade++) {
    for (const book of Object.keys(chaptersMap)) {
      const qs = generateFullBankForBook(grade, book, chaptersMap[book], levels);
      allQuestions.push(...qs);
      console.log(`✅ پایه ${grade} - ${book}: ${qs.length} سوال`);
    }
  }

  console.log(`📊 مجموع: ${allQuestions.length}`);
  return await saveBatchToSupabase(allQuestions, onProgress);
}

window.generateCompleteBank = generateCompleteBank;
window.generateFullBankForBook = generateFullBankForBook;