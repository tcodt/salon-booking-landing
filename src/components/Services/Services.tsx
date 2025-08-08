const Services = () => {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" style={{ color: "#19705D" }}>
            خدمات ما
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            ما با ارائه خدمات حرفه‌ای و استفاده از بهترین مواد، تجربه‌ای بی‌نظیر
            برای شما فراهم می‌کنیم
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "کوتاهی مو",
              desc: "کوتاهی مدرن و حرفه‌ای با جدیدترین تکنیک‌ها",
              icon: "✂️",
            },
            {
              title: "رنگ مو",
              desc: "رنگ‌های با کیفیت و ماندگار با کمترین آسیب به مو",
              icon: "🎨",
            },
            {
              title: "اصلاح صورت",
              desc: "اصلاح حرفه‌ی صورت با تیغ و مواد مرغوب",
              icon: "🧔",
            },
            {
              title: "ماساژ سر",
              desc: "ماساژ آرامش‌بخش سر برای کاهش استرس",
              icon: "💆‍♂️",
            },
            {
              title: "شستشوی مو",
              desc: "شستشوی حرفه‌ای با شامپوهای مخصوص",
              icon: "🚿",
            },
            {
              title: "درمان مو",
              desc: "درمان‌های تخصصی برای سلامت و زیبایی مو",
              icon: "💊",
            },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: "#19705D" }}
              >
                {service.title}
              </h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
