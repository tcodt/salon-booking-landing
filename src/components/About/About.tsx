const About = () => {
  return (
    <section id="about" className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <img
              src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Salon Interior"
              className="rounded-xl shadow-lg"
            />
          </div>
          <div className="md:w-1/2 md:pr-12">
            <h2
              className="text-3xl font-bold mb-4"
              style={{ color: "#19705D" }}
            >
              درباره آرایشگاه ما
            </h2>
            <p className="text-gray-600 mb-4">
              آرایشگاه ما با بیش از ۱۰ سال سابقه در ارائه خدمات حرفه‌ای به
              آقایان، همواره در تلاش است تا با استفاده از بهترین مواد و تجهیزات
              روز دنیا، رضایت کامل مشتریان را جلب نماید.
            </p>
            <p className="text-gray-600 mb-6">
              تیم ما متشکل از آرایشگران حرفه‌ای و خلاق است که با آخرین متدهای
              روز دنیا آشنا هستند و همواره بهترین خدمات را به شما ارائه می‌دهند.
            </p>
            <div className="flex items-center mb-6">
              <div className="mr-4">
                <div
                  className="text-3xl font-bold"
                  style={{ color: "#19705D" }}
                >
                  ۱۰+
                </div>
                <div className="text-gray-600">سال سابقه</div>
              </div>
              <div className="mr-8">
                <div
                  className="text-3xl font-bold"
                  style={{ color: "#19705D" }}
                >
                  ۵۰۰۰+
                </div>
                <div className="text-gray-600">مشتری راضی</div>
              </div>
              <div>
                <div
                  className="text-3xl font-bold"
                  style={{ color: "#19705D" }}
                >
                  ۱۵+
                </div>
                <div className="text-gray-600">آرایشگر حرفه‌ای</div>
              </div>
            </div>
            <a
              href="https://your-main-website.com"
              className="inline-block px-6 py-3 rounded-lg text-white font-medium transition hover:opacity-90"
              style={{ backgroundColor: "#19705D" }}
            >
              درباره بیشتر بدانید
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
