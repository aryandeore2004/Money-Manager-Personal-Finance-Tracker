import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="text-center py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Take Control of Your Finances
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-gray-500">
            Your foundation for secure, intelligent financial management.
            Effortlessly track your income and expenses to achieve your
            financial goals.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/signup"
              className="w-full sm:w-auto bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-purple-700 transition-all shadow-md"
            >
              Start Tracking for Free
            </Link>
            <Link
              to="/signup"
              className="w-full sm:w-auto bg-gray-100 text-gray-800 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
            >
              Learn More <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Me Section on Next Page (Lower on scroll) */}
      <section id="about-me" className="pt-40 pb-32 bg-gray-50">
        {" "}
        {/* ✅ pt-40 moves it lower */}
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-purple-600 mb-6 text-center">
            About Me
          </h2>
          <p className="text-gray-700 mb-4 text-lg">
            Hi! I'm Aryan, the developer behind Money Manager. I created this
            platform to help people track their income and expenses easily and
            make smarter financial decisions.
          </p>
          <p className="text-gray-700 mb-6 text-lg">
            This website allows you to manage your finances, categorize
            expenses, and monitor your spending trends in a simple and intuitive
            way.
          </p>

          {/* Website Preview / Description */}
          <div className="mt-6 p-6 bg-white rounded-lg border border-gray-200">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3 text-center">
              WebApp Summary
            </h3>
            <p className="text-gray-700 text-lg text-center">
              Explore dashboards, track your daily expenses, categorize income
              and expenses, and gain insights into your financial habits. Money
              Manager makes budgeting simple and effective.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
