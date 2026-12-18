// cloud-store.js
// Storage adapter v1 (localStorage now, cloud later)

(function () {
  const KEYS = {
    exams: "farhang_exams_list",
    sessions: "farhang_live_sessions",
    retakes: "farhang_retake_permits",
  };

  function safeJsonParse(str, fallback) {
    try {
      const v = JSON.parse(str);
      return (v === null || v === undefined) ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  async function read(key, fallback) {
    return safeJsonParse(localStorage.getItem(key), fallback);
  }

  async function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  window.FarhangStore = {
    KEYS,
    read,
    write,
  };
})();