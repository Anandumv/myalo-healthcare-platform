import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  items: FAQItem[];
}

const FAQSection: React.FC = () => {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

  const toggleItem = (categoryIndex: number, itemIndex: number) => {
    const key = `${categoryIndex}-${itemIndex}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const faqCategories: FAQCategory[] = [
    {
      title: "About Myalo",
      items: [
        {
          question: "What is Myalo?",
          answer: "Myalo Behavioural Health is an innovative AI-powered mental health platform that provides fast, compassionate behavioral health care. We connect you with Canadian-licensed doctors through our secure platform, offering same-day medication delivery and comprehensive mental health services including ADHD, Depression, Anxiety, Addiction treatment, and safe Tapering of Antidepressants and Benzodiazepines."
        },
        {
          question: "How does Myalo work?",
          answer: "Myalo's 3-Step Process: 1) Call 1-888-251-4488 or click Get Started for a free AI-powered evidenced-based screening, 2) Our clinical team reviews for ADHD, Depression, Anxiety, Addiction, or tapering needs, and 3) If treatment's needed, care begins fast—with most services active in 24 hours. OHIP covers any required labs."
        },
        {
          question: "Where is Myalo available?",
          answer: "Myalo is currently available in Ontario, Canada with free medication delivery specifically offered throughout the Greater Toronto Area. Our services are designed to comply with Canadian healthcare regulations and we work with Canadian-licensed physicians to provide care nationwide."
        },
        {
          question: "Is Myalo right for me?",
          answer: "Myalo is ideal for busy professionals and individuals seeking fast, efficient mental health care. If you're experiencing symptoms of ADHD, Depression, Anxiety, struggling with Addiction, or need support with safely tapering Antidepressants or Benzodiazepines, and want to avoid long wait times for traditional healthcare, Myalo may be right for you. Our AI-powered platform is particularly suited for those who value convenience, privacy, and rapid access to treatment. Call 1-888-251-4488 for a free screening to determine if our services meet your needs."
        }
      ]
    },
    {
      title: "How It Works",
      items: [
        {
          question: "How do I get started?",
          answer: "Getting started is simple and free. Call 1-888-251-4488 to begin your FREE health screening. Our AI-powered assessment takes just minutes and will guide you through a confidential behavioral health evaluation. No referral is needed, and your first appointment, diagnosis, and prescription are completely free."
        },
        {
          question: "What can I expect during my appointment, and how should I prepare?",
          answer: "Your appointment will be conducted via secure video session with a Canadian-licensed physician. To prepare: ensure you have a quiet, private space with good internet connection, have your health card ready, prepare a list of current medications and symptoms, and be ready to discuss your mental health concerns openly. The appointment typically lasts 30-45 minutes and focuses on understanding your symptoms and developing a personalized treatment plan."
        },
        {
          question: "What occurs if I'm diagnosed with a mental health condition?",
          answer: "If you're diagnosed with a condition like ADHD, anxiety, or depression, we'll immediately begin developing your personalized treatment plan. This may include medication management, Cognitive Behavioral Therapy (CBT)-based counseling, and ongoing support. Medications can be delivered to your door the same day in the Greater Toronto Area. You'll have access to regular follow-ups, medication adjustments, and continuous care through our platform."
        }
      ]
    },
    {
      title: "Pricing And Costs",
      items: [
        {
          question: "How much does Myalo cost?",
          answer: "Myalo Behavioural Health offers transparent pricing starting with an initial assessment for $99, followed by ongoing monthly care at $79/month. We also offer an annual plan for $799 (saving $149/year). All plans include physician consultations, AI-powered assessments, medication prescribing and delivery, and behavioral counseling. The initial assessment includes your comprehensive evaluation, diagnosis, and treatment plan."
        },
        {
          question: "Can I use insurance for Myalo services?",
          answer: "Many private insurance plans may cover portions of our services, particularly the physician consultations and therapy sessions. We recommend checking with your insurance provider about coverage for telehealth mental health services. We can provide you with the necessary documentation for insurance claims. However, coverage varies by provider and plan. For questions about insurance, contact support@myalo.ca."
        },
        {
          question: "Will these services be covered by OHIP or any other public health plan?",
          answer: "Currently, our services are not directly covered by OHIP or other provincial health plans as we operate as a private healthcare service. However, some aspects of care may be eligible for reimbursement through private insurance or health spending accounts. We're working toward integration with public health systems to improve accessibility in the future."
        },
        {
          question: "What is the cancellation fee for missed appointments?",
          answer: "We require 48 hours notice for appointment cancellations to receive a full refund. Appointments canceled within 48 hours are non-refundable, but you'll receive a $50 service credit toward future sessions. We understand that emergencies happen and review each situation individually. You can manage appointments through our platform or contact support@myalo.ca."
        },
        {
          question: "What medical documents can I request from Myalo, and what are the associated costs and processing times?",
          answer: "You can request various medical documents including treatment summaries, prescription records, therapy session notes, and medical letters for employers or other healthcare providers. Most standard documents are provided free of charge within 5-7 business days. Specialized reports or urgent requests (24-48 hours) may incur a $25-50 processing fee. Legal documents or detailed medical reports for court proceedings have custom pricing based on complexity. Contact support@myalo.ca for document requests."
        }
      ]
    }
  ];

  return (
    <AnimatedSection id="faq" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-logo-purple">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Find answers to common questions about Myalo's services, process, and pricing. Can't find what you're looking for? Use our "Get Answers" feature below.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-center text-logo-blue">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.items.map((item, itemIndex) => {
                  const isOpen = openItems[`${categoryIndex}-${itemIndex}`];
                  return (
                    <div key={itemIndex} className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleItem(categoryIndex, itemIndex)}
                        className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                      >
                        <span className="font-medium text-gray-800 text-sm sm:text-base pr-4">{item.question}</span>
                        {isOpen ? (
                          <ChevronUp className="text-logo-purple flex-shrink-0" size={20} />
                        ) : (
                          <ChevronDown className="text-logo-purple flex-shrink-0" size={20} />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 sm:px-6 py-4 sm:py-5 bg-white border-t border-gray-200">
                          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <p className="text-gray-600 mb-4 text-sm sm:text-base">
            Still have questions? We're here to help!
          </p>
          <p className="text-sm text-gray-500">
            Use the "Get Answers" tab on the right side of your screen to submit a support ticket, or call us directly at{' '}
            <span className="text-logo-red font-semibold">
              1-888-251-4488
            </span>
            {' '}or email{' '}
            <a href="mailto:support@myalo.ca" className="text-logo-purple font-semibold hover:underline">
              support@myalo.ca
            </a>
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default FAQSection;