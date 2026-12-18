// question-bank.js — بانک سوالات دبستان فرهنگ (۶ پایه، ۵ سطح)

const LEVELS = ["ساده", "متوسط", "سخت", "خیلی سخت", "المپیادی"];

async function getQuestionBank() {
  if (!window.sbClient) return [];
  const { data, error } = await window.sbClient.from('questions').select('*');
  if (error) { console.error("خطا:", error.message); return []; }
  return data || [];
}

async function addQuestion(q) {
  if (!window.sbClient) return false;
  const payload = {
    grade: Number(q.grade),
    book_name: q.book_name || 'عمومی',
    chapter: q.chapter || '',
    lesson: q.lesson || '',
    page_number: q.page_number || null,
    category: q.category || 'عمومی',
    level: q.level || 'متوسط',
    question: q.question,
    choices: q.choices,
    answer: q.answer,
    explanation: q.explanation || '',
    difficulty: q.level || 'متوسط',
    fraction_data: q.fraction_data || null,
    source: q.source || 'bank',
    is_gifted: q.is_gifted || false,
    gifted_category: q.gifted_category || null
  };
  const { error } = await window.sbClient.from('questions').insert([payload]);
  if (error) { console.error("خطا در ذخیره سوال:", error.message); return false; }
  return true;
}

async function getQuestionsByGrade(grade) {
  if (!window.sbClient) return [];
  const { data, error } = await window.sbClient.from('questions').select('*').eq('grade', Number(grade));
  if (error) return [];
  return data || [];
}

async function getQuestionsByBookChapter(grade, book, chapter, lesson) {
  if (!window.sbClient) return [];
  let query = window.sbClient.from('questions').select('*').eq('grade', Number(grade));
  if (book) query = query.eq('book_name', book);
  if (chapter) query = query.eq('chapter', chapter);
  if (lesson) query = query.eq('lesson', lesson);
  const { data, error } = await query;
  if (error) return [];
  return data || [];
}

window.getQuestionBank = getQuestionBank;
window.addQuestion = addQuestion;
window.getQuestionsByGrade = getQuestionsByGrade;
window.getQuestionsByBookChapter = getQuestionsByBookChapter;
window.LEVELS = LEVELS;