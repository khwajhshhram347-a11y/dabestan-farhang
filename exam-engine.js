// exam-engine.js - موتور آزمون ابری و محلی یکپارچه
const FarhangEngine = {
  normalizePin(pin) {
    return String(pin || "")
      .replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
      .replace(/\D/g, "");
  },

  async createExam(config) {
    const pin = String(Math.floor(10000 + Math.random() * 90000));
    const examData = {
      pin: pin,
      title: config.title,
      grade: Number(config.grade),
      category: config.category || "عمومی",
      question_count: Number(config.count || 5),
      start_time: config.startTime || null,
      end_time: config.endTime || null,
      shuffle: !!config.shuffle,
      status: "active",
      created_at: new Date().toISOString()
    };

    try {
      const localExams = JSON.parse(localStorage.getItem("farhang_exams_list") || "[]");
      localExams.unshift(examData);
      localStorage.setItem("farhang_exams_list", JSON.stringify(localExams));
    } catch(e) {}

    if (window.sbClient) {
      try {
        const { error } = await window.sbClient.from("exams").insert([examData]);
        if (error) console.warn("ذخیره ابری با هشدار روبرو شد:", error.message);
      } catch (err) {
        console.warn("استفاده از بستر محلی به دلیل خطای شبکه");
      }
    }

    return { success: true, pin: pin, exam: examData };
  }
};

window.FarhangEngine = FarhangEngine;