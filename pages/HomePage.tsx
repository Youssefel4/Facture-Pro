import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslations } from '../hooks/useTranslations';

export const HomePage: React.FC = () => {
  const t = useTranslations();

  const features = [
    { title: t.feature1Title, text: t.feature1Text },
    { title: t.feature2Title, text: t.feature2Text },
    { title: t.feature3Title, text: t.feature3Text },
    { title: t.feature4Title, text: t.feature4Text },
    { title: t.feature5Title, text: t.feature5Text },
  ];

  return (
    <>
      <div className="bg-white">
        <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block">{t.heroTitle}</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-500">
            {t.heroSubtitle}
          </p>
          <div className="mt-10">
            <Link
              to="/create"
              className="inline-block bg-primary-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-primary-700 transition duration-300 transform hover:scale-105"
            >
              {t.getStarted}
            </Link>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">{t.featuresTitle}</h2>
          </div>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg text-primary-600">{feature.title}</h3>
                <p className="text-gray-600 mt-2">{feature.text}</p>
              </div>
            ))}
            {/* AdSense Placeholder */}
            <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col justify-center items-center">
                <h3 className="font-bold text-lg text-gray-800">AdSense Ready</h3>
                <p className="text-gray-600 mt-2 text-center text-sm">Support our free service by enabling ads.</p>
                <div className="mt-4 bg-gray-200 h-24 w-full flex items-center justify-center text-gray-500 rounded">Ad Placeholder</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};