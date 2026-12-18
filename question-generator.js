// question-generator.js — تولید سوالات سخت‌تر و مفهومی

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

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

// ==================== ریاضی ====================
function generateMathQuestions(grade, chapter, lesson, level, count) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    let q = null;
    const lvl = level || "متوسط";

    if (chapter.includes("عدد") || chapter.includes("الگو")) {
      const a = randInt(10, 100), b = randInt(2, 10), c = randInt(2, 10);
      const result = (a + b) * c;
      const { choices, answer } = makeChoices(result, [result + 5, result - 5, result + 10, result - 10]);
      q = { question: `(${a} + ${b}) × ${c} = ?`, choices, answer, explanation: `اول ${a}+${b}=${a+b}، سپس × ${c} = ${result}` };
    } else if (chapter.includes("کسر")) {
      const den1 = randInt(2, 8), den2 = randInt(2, 8);
      const num1 = randInt(1, den1 - 1), num2 = randInt(1, den2 - 1);
      if (lvl === "سخت" || lvl === "خیلی سخت") {
        const lcm = den1 * den2 / gcd(den1, den2);
        const sumNum = num1 * (lcm / den1) + num2 * (lcm / den2);
        const correct = `[${sumNum}/${lcm}]`;
        const choices = [correct, `[${sumNum + 1}/${lcm}]`, `[${sumNum}/${lcm + 1}]`, `[${sumNum - 1}/${lcm}]`];
        const shuffled = shuffle(choices);
        const answer = ["A", "B", "C", "D"][shuffled.indexOf(correct)];
        q = { question: `[${num1}/${den1}] + [${num2}/${den2}] = ?`, choices: shuffled, answer, explanation: `مخرج مشترک ${lcm}؛ صورت‌ها: ${num1*(lcm/den1)} + ${num2*(lcm/den2)} = ${sumNum}` };
      } else {
        const sumNum = num1 + num2;
        const correct = `[${sumNum}/${den1}]`;
        const choices = [correct, `[${sumNum + 1}/${den1}]`, `[${sumNum - 1}/${den1}]`, `[${sumNum}/${den1 + 1}]`];
        const shuffled = shuffle(choices);
        const answer = ["A", "B", "C", "D"][shuffled.indexOf(correct)];
        q = { question: `[${num1}/${den1}] + [${num2}/${den1}] = ?`, choices: shuffled, answer, explanation: `مخرج برابر؛ صورت‌ها: ${num1} + ${num2} = ${sumNum}` };
      }
    } else if (chapter.includes("درصد")) {
      const percent = randInt(5, 75);
      const base = randInt(100, 1000);
      const result = (percent * base) / 100;
      const { choices, answer } = makeChoices(result, [result + 10, result - 10, result + 5, result - 5]);
      q = { question: `${percent}٪ از ${base} چند است؟`, choices, answer, explanation: `${percent}٪ × ${base} = ${result}` };
    } else if (chapter.includes("هندسه") || chapter.includes("مساحت") || chapter.includes("محیط")) {
      const a = randInt(5, 20), b = randInt(5, 20);
      if (chapter.includes("مساحت")) {
        const result = a * b;
        const { choices, answer } = makeChoices(result, [result + 2, result - 2, result + 5, result - 5]);
        q = { question: `مساحت مستطیلی به ابعاد ${a} و ${b} چند است؟`, choices, answer, explanation: `مساحت = ${a} × ${b} = ${result}` };
      } else {
        const result = 2 * (a + b);
        const { choices, answer } = makeChoices(result, [result + 2, result - 2, result + 5, result - 5]);
        q = { question: `محیط مستطیلی به ابعاد ${a} و ${b} چند است؟`, choices, answer, explanation: `محیط = ۲×(${a}+${b}) = ${result}` };
      }
    } else if (chapter.includes("معادله")) {
      const x = randInt(1, 20), a = randInt(2, 10), b = randInt(1, 30);
      const result = a * x + b;
      const { choices, answer } = makeChoices(x, [x + 1, x - 1, x + 2, x - 2]);
      q = { question: `اگر ${a}x + ${b} = ${result} باشد، x چند است؟`, choices, answer, explanation: `${a}x = ${result - b} → x = ${x}` };
    } else if (chapter.includes("آمار")) {
      const nums = [randInt(1, 10), randInt(1, 10), randInt(1, 10), randInt(1, 10)];
      const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
      const { choices, answer } = makeChoices(avg.toFixed(1), [(avg + 1).toFixed(1), (avg - 1).toFixed(1), (avg + 2).toFixed(1), (avg - 2).toFixed(1)]);
      q = { question: `میانگین اعداد ${nums.join("، ")} چند است؟`, choices, answer, explanation: `مجموع = ${nums.reduce((a,b)=>a+b,0)}، تقسیم بر ۴ = ${avg.toFixed(1)}` };
    } else {
      const a = randInt(2, 10), b = randInt(2, 10);
      const result = a * b;
      const { choices, answer } = makeChoices(result, [result + a, result - a, result + 1, result - 1]);
      q = { question: `${a} × ${b} = ?`, choices, answer, explanation: `${a} × ${b} = ${result}` };
    }

    if (q) questions.push({
      grade, book_name: "ریاضی", chapter, lesson, category: "ریاضی",
      level, difficulty: level, question: q.question, choices: q.choices, answer: q.answer, explanation: q.explanation || ""
    });
  }
  return questions;
}

// ==================== فارسی ====================
function generatePersianQuestions(grade, chapter, lesson, level, count) {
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
      grade, book_name: "فارسی", chapter, lesson, category: "فارسی",
      level, difficulty: level, question: q.question, choices: q.choices, answer: q.answer, explanation: q.explanation
    });
  }
  return questions;
}

// ==================== علوم ====================
function generateScienceQuestions(grade, chapter, lesson, level, count) {
  const facts = [
    { q: "واحد سازنده بدن موجودات زنده چیست؟", a: "سلول", w: ["بافت", "اندام", "دستگاه"], exp: "سلول کوچک‌ترین واحد ساختاری و عملکردی موجودات زنده است." },
    { q: "آب در چه دمایی می‌جوشد؟", a: "۱۰۰ درجه", w: ["۵۰ درجه", "۱۵۰ درجه", "۲۰۰ درجه"], exp: "آب خالص در فشار یک اتمسفر در دمای ۱۰۰ درجه سانتی‌گراد می‌جوشد." },
    { q: "کدام یک جامد است؟", a: "سنگ", w: ["آب", "شیر", "بخار"], exp: "سنگ حالت جامد دارد." },
    { q: "کدام حیوان پرواز می‌کند؟", a: "گنجشک", w: ["گربه", "سگ", "ماهی"], exp: "گنجشک پرنده است و پرواز می‌کند." },
    { q: "منبع اصلی انرژی زمین کدام است؟", a: "خورشید", w: ["ماه", "باد", "آب"], exp: "خورشید منبع اصلی انرژی برای زمین است." },
    { q: "کدام اندام خون را تصفیه می‌کند؟", a: "کلیه", w: ["قلب", "ریه", "معده"], exp: "کلیه‌ها خون را تصفیه می‌کنند." },
    { q: "کدام لایه زمین مذاب است؟", a: "گوشته", w: ["پوسته", "هسته داخلی", "هسته خارجی"], exp: "گوشته لایه‌ای است که بخشی از آن مذاب است." },
    { q: "آهنربا چه چیزهایی را جذب می‌کند؟", a: "آهن", w: ["چوب", "پلاستیک", "کاغذ"], exp: "آهنربا فقط مواد مغناطیسی مثل آهن را جذب می‌کند." },
    { q: "واحد اندازه‌گیری انرژی چیست؟", a: "ژول", w: ["نیوتن", "وات", "آمپر"], exp: "واحد انرژی در SI ژول است." },
    { q: "کدام تغییر شیمیایی است؟", a: "سوختن کاغذ", w: ["ذوب یخ", "جوشیدن آب", "خرد شدن شیشه"], exp: "سوختن کاغذ یک تغییر شیمیایی است." },
    { q: "کدام منبع انرژی تجدیدپذیر است؟", a: "خورشید", w: ["نفت", "زغال‌سنگ", "گازوئیل"], exp: "انرژی خورشیدی تجدیدپذیر است." },
    { q: "کدام اندامک در سلول گیاهی هست ولی در جانوری نیست؟", a: "کلروپلاست", w: ["هسته", "میتوکندری", "ریبوزوم"], exp: "کلروپلاست فقط در سلول گیاهی وجود دارد." },
    { q: "نیروی جاذبه زمین چه نام دارد؟", a: "گرانش", w: ["اصطکاک", "مغناطیس", "فشار"], exp: "نیروی جاذبه زمین را گرانش می‌نامند." },
    { q: "کدام دستگاه اکسیژن به خون می‌رساند؟", a: "تنفس", w: ["گوارش", "گردش خون", "عصبی"], exp: "دستگاه تنفس اکسیژن را به خون می‌رساند." }
  ];
  const questions = [];
  for (let i = 0; i < count; i++) {
    const f = facts[randInt(0, facts.length - 1)];
    const { choices, answer } = makeChoices(f.a, f.w);
    questions.push({
      grade, book_name: "علوم", chapter, lesson, category: "علوم",
      level, difficulty: level, question: f.q, choices, answer, explanation: f.exp
    });
  }
  return questions;
}

// ==================== اجتماعی ====================
function generateSocialQuestions(grade, chapter, lesson, level, count) {
  const facts = [
    { q: "پایتخت ایران کدام شهر است؟", a: "تهران", w: ["اصفهان", "شیراز", "تبریز"], exp: "تهران پایتخت ایران است." },
    { q: "بزرگ‌ترین دریاچه ایران کدام است؟", a: "دریای خزر", w: ["دریاچه ارومیه", "دریاچه نمک", "دریاچه هامون"], exp: "دریای خزر بزرگ‌ترین دریاچه ایران است." },
    { q: "کدام کشور همسایه ایران در شمال است؟", a: "ترکمنستان", w: ["عراق", "افغانستان", "پاکستان"], exp: "ترکمنستان در شمال ایران قرار دارد." },
    { q: "کوروش کبیر بنیان‌گذار کدام سلسله بود؟", a: "هخامنشیان", w: ["ساسانیان", "اشکانیان", "صفویان"], exp: "کوروش کبیر بنیان‌گذار سلسله هخامنشیان بود." },
    { q: "کدام یک از استان‌های ایران است؟", a: "سیستان و بلوچستان", w: ["بغداد", "هرات", "باکو"], exp: "سیستان و بلوچستان یکی از استان‌های ایران است." },
    { q: "خلیج فارس در کدام سمت ایران قرار دارد؟", a: "جنوب", w: ["شمال", "شرق", "غرب"], exp: "خلیج فارس در جنوب ایران قرار دارد." },
    { q: "کدام یک از منابع طبیعی است؟", a: "نفت", w: ["پلاستیک", "شیشه", "کاغذ"], exp: "نفت یک منبع طبیعی است." },
    { q: "رئیس دولت در ایران چه نام دارد؟", a: "رئیس‌جمهور", w: ["رهبر", "وزیر", "نماینده"], exp: "رئیس‌جمهور رئیس دولت است." }
  ];
  const questions = [];
  for (let i = 0; i < count; i++) {
    const f = facts[randInt(0, facts.length - 1)];
    const { choices, answer } = makeChoices(f.a, f.w);
    questions.push({
      grade, book_name: "اجتماعی", chapter, lesson, category: "اجتماعی",
      level, difficulty: level, question: f.q, choices, answer, explanation: f.exp
    });
  }
  return questions;
}

// ==================== قرآن ====================
function generateQuranQuestions(grade, chapter, lesson, level, count) {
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
      grade, book_name: "قرآن", chapter, lesson, category: "قرآن",
      level, difficulty: level, question: f.q, choices, answer, explanation: f.exp
    });
  }
  return questions;
}

// ==================== هدیه‌های آسمان ====================
function generateHedayehQuestions(grade, chapter, lesson, level, count) {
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
      grade, book_name: "هدیه‌های آسمان", chapter, lesson, category: "هدیه‌های آسمان",
      level, difficulty: level, question: f.q, choices, answer, explanation: f.exp
    });
  }
  return questions;
}

// ==================== ذخیره و اجرا ====================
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
  const allQuestions = [];
  const cur = window.CURRICULUM;

  for (let grade = 1; grade <= 6; grade++) {
    for (const book of Object.keys(cur)) {
      const gradeChapters = cur[book][grade];
      if (!gradeChapters) continue;
      for (const chObj of gradeChapters) {
        for (const lesson of chObj.lessons) {
          const levels = ["ساده", "متوسط", "سخت", "خیلی سخت"];
          for (const level of levels) {
            let qs = [];
            if (book === "ریاضی") qs = generateMathQuestions(grade, chObj.chapter, lesson, level, 20);
            else if (book === "فارسی") qs = generatePersianQuestions(grade, chObj.chapter, lesson, level, 20);
            else if (book === "علوم") qs = generateScienceQuestions(grade, chObj.chapter, lesson, level, 20);
            else if (book === "اجتماعی") qs = generateSocialQuestions(grade, chObj.chapter, lesson, level, 20);
            else if (book === "قرآن") qs = generateQuranQuestions(grade, chObj.chapter, lesson, level, 20);
            else if (book === "هدیه‌های آسمان") qs = generateHedayehQuestions(grade, chObj.chapter, lesson, level, 20);
            allQuestions.push(...qs);
          }
        }
      }
      console.log(`✅ پایه ${grade} - ${book}`);
    }
  }
  console.log(`📊 مجموع: ${allQuestions.length}`);
  return await saveBatchToSupabase(allQuestions, onProgress);
}

window.generateCompleteBank = generateCompleteBank;