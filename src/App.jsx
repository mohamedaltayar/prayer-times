import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [timings, setTimings] = useState(null);
  const [dateInfo, setDateInfo] = useState(null);
  const [city, setCity] = useState("Cairo");
  const [timeFormat, setTimeFormat] = useState("12");

  const cities = [
    { en: "Cairo", ar: "القاهرة" },
    { en: "Alexandria", ar: "الإسكندرية" },
    { en: "Giza", ar: "الجيزة" },
    { en: "Qalyubia", ar: "القليوبية" },
    { en: "Sharqia", ar: "الشرقية" },
    { en: "Gharbia", ar: "الغربية" },
    { en: "Dakahlia", ar: "الدقهلية" },
    { en: "Beheira", ar: "البحيرة" },
    { en: "Kafr El Sheikh", ar: "كفر الشيخ" },
    { en: "Monufia", ar: "المنوفية" },
    { en: "Fayoum", ar: "الفيوم" },
    { en: "Beni Suef", ar: "بني سويف" },
    { en: "Minya", ar: "المنيا" },
    { en: "Asyut", ar: "أسيوط" },
    { en: "Sohag", ar: "سوهاج" },
    { en: "Qena", ar: "قنا" },
    { en: "Luxor", ar: "الأقصر" },
    { en: "Aswan", ar: "أسوان" },
    { en: "Red Sea", ar: "البحر الأحمر" },
    { en: "New Valley", ar: "الوادي الجديد" },
    { en: "Matrouh", ar: "مطروح" },
    { en: "North Sinai", ar: "شمال سيناء" },
    { en: "South Sinai", ar: "جنوب سيناء" },
    { en: "Ismailia", ar: "الإسماعيلية" },
    { en: "Suez", ar: "السويس" },
    { en: "Port Said", ar: "بورسعيد" },
    { en: "Damietta", ar: "دمياط" },
  ];

  const prayerIcons = {
    Fajr: "🌅",
    Sunrise: "🌄",
    Dhuhr: "☀️",
    Asr: "🌤️",
    Maghrib: "🌇",
    Isha: "🌙",
  };

  const prayerNamesAr = {
    Fajr: "الفجر",
    Sunrise: "الشروق",
    Dhuhr: "الظهر",
    Asr: "العصر",
    Maghrib: "المغرب",
    Isha: "العشاء",
  };

  useEffect(() => {
    axios
      .get(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`)
      .then((res) => {
        setTimings(res.data.data.timings);
        setDateInfo(res.data.data.date);
        console.log(res.data);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, [city]);

  function formatTime(time) {
    if (!time) return "";
    let cleanTime = time.split(" ")[0];
    if (timeFormat === "24") {
      return cleanTime;
    }
    let [hour, minute] = cleanTime.split(":");
    hour = parseInt(hour);
    const period = hour >= 12 ? "م" : "ص";
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${period}`;
  }

  return (
    <div className="app-container">
      <div className="glass-panel">
        <header className="app-header">
          <h1>مواقيت الصلاة</h1>
          {dateInfo && (
            <div className="date-info">
              <span className="date-item">
                <i className="icon">🕌</i> {dateInfo.hijri.weekday.ar}، {dateInfo.hijri.day} {dateInfo.hijri.month.ar} {dateInfo.hijri.year}
              </span>
              <span className="date-separator">|</span>
              <span className="date-item">
                <i className="icon">📅</i> {dateInfo.gregorian.day} {dateInfo.gregorian.month.en} {dateInfo.gregorian.year}
              </span>
            </div>
          )}
        </header>

        <div className="controls-container">
          <div className="control-group">
            <label htmlFor="city-select">المدينة</label>
            <div className="select-wrapper">
              <select id="city-select" value={city} onChange={(e) => setCity(e.target.value)}>
                {cities.map((c) => (
                  <option key={c.en} value={c.en}>
                    {c.ar}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="control-group">
            <label htmlFor="time-format">نظام الوقت</label>
            <div className="select-wrapper">
              <select id="time-format" value={timeFormat} onChange={(e) => setTimeFormat(e.target.value)}>
                <option value="12">12 ساعة</option>
                <option value="24">24 ساعة</option>
              </select>
            </div>
          </div>
        </div>

        {timings ? (
          <div className="prayers-grid">
            {["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"].map((prayer) => (
              <div key={prayer} className="prayer-card">
                <div className="prayer-icon">{prayerIcons[prayer]}</div>
                <h3 className="prayer-name">{prayerNamesAr[prayer]}</h3>
                <p className="prayer-time">{formatTime(timings[prayer])}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="loading-state">جاري تحميل المواقيت...</div>
        )}
      </div>
    </div>
  );
};

export default App;
