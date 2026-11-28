import React from 'react';
import { X, ShieldAlert, Scale, FileText } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'disclaimer' | null;
  onClose: () => void;
  lang: 'bn' | 'en';
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose, lang }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0d0910] border border-red-900/60 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.35)] overflow-hidden my-6">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#14090e] border-b border-red-950 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {type === 'privacy' && <ShieldAlert className="w-5 h-5 text-red-500" />}
            {type === 'terms' && <Scale className="w-5 h-5 text-red-500" />}
            {type === 'disclaimer' && <FileText className="w-5 h-5 text-red-500" />}
            <h3 className="font-bengali text-lg sm:text-xl font-bold text-white">
              {type === 'privacy' && (lang === 'bn' ? 'গোপনীয়তা নীতি (Privacy Policy)' : 'Privacy Policy')}
              {type === 'terms' && (lang === 'bn' ? 'নিয়ম ও শর্তাবলী (Terms & Conditions)' : 'Terms & Conditions')}
              {type === 'disclaimer' && (lang === 'bn' ? 'আইনি দাবিত্যাগ (Disclaimer)' : 'Legal Disclaimer')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/60 hover:bg-red-950 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-4 max-h-[65vh] overflow-y-auto text-xs sm:text-sm text-zinc-300 font-bengali leading-relaxed">
          {type === 'privacy' && (
            <>
              <p>
                <strong>১. তথ্যের গোপনীয়তা:</strong> কালা জাদু (KALAA JADU) ওয়েবসাইটে প্রেরিত সকল ব্যক্তিগত তথ্য, ফোন নম্বর, জন্মতারিখ ও সমস্যার বিবরণ সম্পূর্ণ বিশ্বস্ততার সাথে সংরক্ষিত হয়।
              </p>
              <p>
                <strong>২. তথ্য আদান-প্রদান:</strong> কোনো ভক্ত বা সেবাগ্রহীতার তথ্য তৃতীয় কোনো ব্যক্তি, বাণিজ্যিক প্রতিষ্ঠান বা বিজ্ঞাপনী সংস্থার সাথে ভাগ করা হয় না।
              </p>
              <p>
                <strong>৩. ডেটা নিরাপত্তা:</strong> হোয়াটসঅ্যাপ ও ডিজিটাল যোগাযোগের তথ্য তান্ত্রিক পরামর্শ শেষ হওয়ার পর ভক্তের অনুরোধ সাপেক্ষে মুছে ফেলা হয়।
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p>
                <strong>১. সেবার প্রকৃতি:</strong> এই ওয়েবসাইটের যাবতীয় তন্ত্র, মন্ত্র, যজ্ঞ ও জ্যোতিষীয় পরামর্শ প্রাচীন ভারতীয় আধ্যাত্মিক সাধনা ও বিশ্বাসের ওপর প্রতিষ্ঠিত।
              </p>
              <p>
                <strong>২. সম্মতি ও বয়স:</strong> পরামর্শ গ্রহণের জন্য সেবাগ্রহীতাকে ১৮ বছর বা তার বেশি বয়সী হতে হবে।
              </p>
              <p>
                <strong>৩. আচরণবিধি:</strong> গুরুজি বা আমাদের সেবা দলের সাথে যোগাযোগের সময় শালীনতা ও পারস্পরিক শ্রদ্ধা বজায় রাখা বাধ্যতামূলক।
              </p>
            </>
          )}

          {type === 'disclaimer' && (
            <>
              <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-800/60 text-red-200 mb-3">
                <strong>বিশেষ সতর্কতা ও আধ্যাত্মিক দিকনির্দেশনা:</strong>
              </div>
              <p>
                ১. এই ওয়েবসাইটে উল্লেখিত তন্ত্র, মন্ত্র ও কালাজাদু সংক্রান্ত সেবাগুলো সম্পূর্ণভাবে সনাতন ধর্মীয় বিশ্বাস, ঐতিহ্যবাহী তান্ত্রিক শাস্ত্র এবং আধ্যাত্মিক দর্শনের ওপর ভিত্তি করে পরিচালিত হয়।
              </p>
              <p>
                ২. এই সেবা কোনো চিকিৎসকের আধুনিক চিকিৎসাব্যবস্থা, ওষুধ, মানসিক কাউন্সেলিং, আইনি উপদেষ্টা বা আর্থিক উপদেষ্টার বিকল্প নয়। শারীরিক বা গুরুতর মানসিক অসুস্থতার ক্ষেত্রে অবিলম্বে রেজিস্টার্ড চিকিৎসকের পরামর্শ গ্রহণ করুন।
              </p>
              <p>
                ৩. তন্ত্র ক্রিয়া ও আধ্যাত্মিক ফলাফলের সময়সীমা বা প্রত্যক্ষ রূপ ব্যক্তির কর্ম, গ্রহগত স্থিতি ও গভীর বিশ্বাসের ওপর নির্ভরশীল। অন্ধবিশ্বাস পরিহার করে অন্তরের ভক্তি সহযোগে পরামর্শ গ্রহণ করুন।
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0a060d] border-t border-red-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white"
          >
            {lang === 'bn' ? 'সম্মত আছি' : 'Understood & Accept'}
          </button>
        </div>

      </div>
    </div>
  );
};
