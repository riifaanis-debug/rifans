
import React, { useState } from 'react';
import { Logo, StampIcon } from './constants';
import SignaturePad from './components/SignaturePad';
import { SignatureData } from './types';
import { CheckCircle, PenTool, Printer, Send, Loader2, PartyPopper } from 'lucide-react';

const App: React.FC = () => {
  const [signature, setSignature] = useState<SignatureData | null>(null);
  const [showSignModal, setShowSignModal] = useState(false);
  const [isFinalized, setIsFinalized] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const secondPartyName = "محمد بن مسفر ذيب آل عبدان";
  const secondPartyID = "1102926704";
  
  // Updated Rifanis Signature URL
  const rifanisSignatureUrl = "https://k.top4top.io/p_36516mouh1.jpg";

  const handleSaveSignature = (dataUrl: string) => {
    setSignature({
      dataUrl,
      timestamp: new Date().toLocaleDateString('ar-SA'),
      name: secondPartyName
    });
    setShowSignModal(false);
  };

  const handleConfirmAndSend = async () => {
    setIsSending(true);
    
    // محاكاة عملية توثيق العقد نهائياً
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsSending(false);
      setIsFinalized(true);
      setShowSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("خطأ في توثيق العقد", error);
      setIsSending(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`min-h-screen pt-24 pb-10 px-4 md:px-0 ${showSuccess ? 'overflow-hidden' : ''}`}>
      {/* Fixed Top Header */}
      <header className="fixed top-0 left-0 right-0 z-50 no-print bg-white/90 backdrop-blur-md border-b border-gray-300 shadow-md h-20 flex items-center">
        <div className="max-w-[1200px] mx-auto w-full px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="scale-75 origin-right">
              <Logo />
            </div>
            <div className="hidden md:block h-8 w-[1px] bg-gray-300"></div>
            <h2 className="hidden md:block text-gray-600 font-bold text-sm">نظام ريفانس للتوقيع الإلكتروني</h2>
          </div>

          <div className="flex gap-3">
            {!isFinalized ? (
              <button 
                onClick={() => setShowSignModal(true)}
                className="flex items-center gap-2 bg-[#8B734B] hover:bg-[#705d3d] text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all transform hover:scale-105 shadow-md active:scale-95"
              >
                <PenTool size={18} />
                <span>{signature ? 'تغيير التوقيع' : 'توقيع العقد والتفويض'}</span>
              </button>
            ) : (
              <div className="flex gap-2">
                 <button 
                  onClick={handlePrint}
                  className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all transform hover:scale-105 shadow-md"
                >
                  <Printer size={18} />
                  <span>طباعة (PDF)</span>
                </button>
                <button 
                  onClick={() => window.location.reload()}
                  className="flex items-center gap-2 border border-gray-400 text-gray-700 px-4 py-2.5 rounded-lg text-sm font-bold hover:bg-white transition-all"
                >
                  إعادة
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Container for multi-page contract */}
      <div className={`max-w-[800px] mx-auto space-y-4 ${isSending ? 'opacity-50 pointer-events-none' : ''}`}>
        
        {/* PAGE 1: Main Contract */}
        <div className="contract-page p-10 md:p-14 text-[13px]">
          <div className="flex justify-between items-start mb-8">
            <Logo />
            <div className="text-center">
              <h1 className="text-xl font-bold text-gray-900 mb-1">عقد إتفاق</h1>
              <p className="text-xs text-gray-500">بسم الله الرحمن الرحيم</p>
            </div>
          </div>

          <div className="space-y-4 text-justify leading-relaxed flex-1">
            <section>
              <h3 className="font-bold text-sm mb-2 border-r-4 border-[#8B734B] pr-2">التمهيد :</h3>
              <ul className="list-disc list-inside space-y-1.5 text-gray-800">
                <li>حيث إن الطرف الثاني قد تقدم وأفاد بأن لديه عجزاً طبياً مثبتاً بموجب تقارير رسمية صادرة من الجهات الطبية المختصة.</li>
                <li>وحيث إن الطرف الأول يعد من الجهات المتخصصة ذات الخبرة والكفاءة العالية والقدرة المهنية في مجال المنازعات المصرفية والتمويلية، ويضم نخبة من اللجان القانونيين القادرين على دراسة الطلبات، وتدقيق المستندات والتقارير الطبية ومتابعة الإجراءات بشكل رسمي وقانوني مع الجهات التمويلية والهيئات الطبية وجميع الجهات التنظيمية ذات العلاقة.</li>
                <li>وحيث إن الطرف الثاني قد أبدى رغبته الصريحة للتقدم بطلب إعفاء من جميع التزاماته التمويلية لدى البنوك والمصارف.</li>
                <li>وحيث إن الطرف الأول قد أثبت جدارته من خلال ما يملكه من لجان متخصصة على إدارة طلبات العملاء المقدمة لدى البنوك والمصارف، وما حققه من أعلى النتائج التي تضمن وتحفظ للعملاء حقوقهم وتحقق مصالحهم.</li>
              </ul>
              <p className="font-bold text-center mt-4 text-sm bg-gray-50 py-2 border border-gray-100">فقد اتفق الطرفان وهما بكامل الأهلية المعتبرة شرعاً ونظاماً، على إبرام هذا العقد وفقاً للشروط والأحكام الموضحة فيما بعد</p>
            </section>

            <div className="bg-gray-50 p-4 rounded border border-gray-200 text-xs leading-6">
              <p><span className="font-bold">الطرف الأول :</span> ريفانس المالية ، ويُشار إليها في هذا العقد بالطرف الأول</p>
              <p><span className="font-bold">الطرف الثاني :</span> ويُشار إليه في هذا العقد بالطرف الثاني</p>
              <p><span className="font-bold">الإسم :</span> {secondPartyName}</p>
              <p><span className="font-bold">رقم الهوية الوطنية :</span> {secondPartyID}</p>
            </div>

            <section>
              <h3 className="font-bold text-sm border-b border-gray-200 pb-1 mb-2">المادة (1): موضوع العقد والتفويض</h3>
              <p>اتفق الطرفان على أن يقوم الطرف الثاني بتفويض صريح ومباشر إلى الطرف الأول في استلام وتقديم ومتابعة طلب الإعفاء المقدم من الطرف الثاني لدى البنك الأهلي السعودي، وذلك فيما يتعلق بمنتجات التمويل الموضحة أدناه :</p>
              <div className="mt-3 space-y-2 bg-white border border-gray-300 p-3 rounded shadow-sm text-xs">
                <div className="flex flex-col md:flex-row justify-between border-b border-gray-100 pb-1.5 gap-2">
                  <p>• نوع التمويل : <span className="font-bold">التمويل الشخصي</span></p>
                  <p>رقم حساب التمويل : <span className="font-mono bg-gray-50 px-1">1600041313159101</span></p>
                  <p>المبلغ المتبقي : <span className="font-bold">103,200.75 ريال</span></p>
                </div>
                <div className="flex flex-col md:flex-row justify-between gap-2">
                  <p>• نوع التمويل : <span className="font-bold">التمويل العقاري</span></p>
                  <p>رقم حساب التمويل : <span className="font-mono bg-gray-50 px-1">16000299600403</span></p>
                  <p>المبلغ المتبقي : <span className="font-bold">1,222,136.34 ريال</span></p>
                </div>
                <div className="pt-1.5 text-center border-t border-[#8B734B]">
                  <p className="text-sm">إجمالي مبالغ المنتجات التمويلية هو : <span className="font-bold text-[#8B734B]">1,325,337.09 ريال</span></p>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-gray-600 underline">يشمل هذا التفويض استلام الطلبات والوثائق وتدقيقها والاطلاع على التقارير الطبية، ورفع الطلبات بشكل رسمي وقانوني.</p>
            </section>

            <section>
              <h3 className="font-bold text-sm border-b border-gray-200 pb-1 mb-2">المادة (2): نطاق التفويض</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>الاطلاع على جميع التقارير الطبية والمستندات الرسمية الخاصة بالطرف الثاني.</li>
                <li>التواصل مع البنوك والجهات ذات العلاقة نيابة عن الطرف الثاني.</li>
                <li>رفع الطلبات ومتابعتها لدى اللجان المختصة.</li>
                <li>إعداد المذكرات القانونية والترافع أمام الجهات ذات العلاقة عند الحاجة.</li>
              </ul>
            </section>
          </div>
          
          <div className="mt-auto text-[9px] text-gray-400 border-t pt-2 flex justify-between">
            <span>صفحة 1 من 3</span>
            <span>ريفانس المالية - عقد إتفاق إلكتروني</span>
          </div>
        </div>

        {/* PAGE 2: Contract Completion & Signatures */}
        <div className="contract-page p-10 md:p-14 text-[13px]">
          <div className="mb-6 opacity-30 scale-75 origin-right">
            <Logo />
          </div>

          <div className="space-y-4 text-justify leading-relaxed flex-1">
            <section>
              <h3 className="font-bold text-sm border-b border-gray-200 pb-1 mb-2">المادة (3): التزامات الطرف الأول</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>المحافظة على سرية بيانات ومعلومات الطرف الثاني.</li>
                <li>بذل أقصى درجات العناية المهنية في متابعة الطلبات.</li>
                <li>رفع الطلبات بصيغة رسميّة وقانونيّة بما يضمن قبولها.</li>
                <li>إبلاغ الطرف الثاني بمستجدات الطلب بشكل دوري.</li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold text-sm border-b border-gray-200 pb-1 mb-2">المادة (4): التزامات الطرف الثاني</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>تقديم كافة المستندات والبيانات الصحيحة والمطلوبة.</li>
                <li>التعاون مع الطرف الأول في استكمال النواقص.</li>
                <li>الالتزام بسداد الأتعاب المستحقة في حال تحقق شرط الإعفاء.</li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2 border-r-4 border-[#8B734B] pr-2">المادة (5): المستحقات المالية والأتعاب</h3>
              <div className="space-y-2">
                <p>1- لا يحق للطرف الأول استلام أي مبالغ أو رسوم مقدمة أثناء فترة المتابعة.</p>
                <p>2- لا تستحق الأتعاب إلا بعد صدور قرار الإعفاء وإصدار خطاب المخالصة المالية وإبراء ذمة الطرف الثاني.</p>
                <p>3- في حال صدور قرار الإعفاء، يستحق الطرف الأول أتعاباً بنسبة <span className="font-bold text-red-700">7.5%</span> من إجمالي مبالغ المنتجات التمويلية التي تم الإعفاء منها.</p>
                
                <div className="bg-[#8B734B]/5 p-4 rounded border border-[#8B734B]/20 text-center font-bold text-[#705d3d] text-[12px]">
                   ( تُعتبر هذه النسبة مبلغاً رمزياً مقابل ما تقوم به اللجان من متابعة دقيقة وتدقيق للمستندات والتواصل مع اللجان الطبية والهيئات المختصة وتنفيذ ما يلزم نظامياً وقانونياً )
                </div>

                <p>4- في حال لم يتم قبول طلب الإعفاء لأي سبب من الأسباب، لا يحق للطرف الأول مطالبة الطرف الثاني بأي مبالغ مالية، ويُعتبر ما تم من خدمات مقدماً للطرف الثاني <span className="underline font-bold">مجاناً</span>.</p>
              </div>
            </section>

            <section>
              <h3 className="font-bold text-sm border-b border-gray-200 pb-1 mb-2">المادة (7): سند الأمر</h3>
              <p>اتفق الطرفان على أن هذا العقد يُعتبر بمثابة "سند أمر واجب النفاذ"، وبموجبه يلتزم الطرف الثاني بسداد أتعاب الطرف الأول بنسبة (7.5%) من إجمالي مبالغ المنتجات التمويلية التي تم الإعفاء منها فور صدور قرار الإعفاء وخطاب المخالصة المالية، ويحق للطرف الأول تنفيذ هذا السند مباشرة أمام الجهات القضائية المختصة.</p>
            </section>

            {/* Contract Signatures */}
            <div className="grid grid-cols-2 gap-8 mt-8 pt-6 border-t border-gray-200">
              <div className="space-y-1">
                <p className="font-bold text-xs">الطرف الأول :</p>
                <p className="text-xs text-gray-700 pb-1">ريفانس المالية</p>
                <div className="h-32 border border-gray-200 rounded flex items-center justify-center relative bg-white overflow-hidden p-2">
                  <img 
                    src={rifanisSignatureUrl} 
                    alt="ختم وتوقيع ريفانس المالية" 
                    className="max-h-full max-w-full object-contain mix-blend-multiply opacity-100"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-xs text-gray-900">الطرف الثاني :</p>
                <p className="text-xs text-gray-700 pb-1 whitespace-nowrap overflow-hidden text-ellipsis">{secondPartyName}</p>
                <div 
                  className={`h-32 border border-gray-300 rounded flex flex-col items-center justify-center relative bg-white group overflow-hidden transition-all ${!signature && !isFinalized ? 'cursor-pointer hover:border-[#8B734B]' : ''}`} 
                  onClick={() => !signature && !isFinalized && setShowSignModal(true)}
                >
                  {signature ? (
                    <img src={signature.dataUrl} alt="توقيع" className="max-h-24 object-contain mix-blend-multiply transition-transform hover:scale-110" />
                  ) : (
                    <div className="text-gray-300 flex flex-col items-center no-print group-hover:text-[#8B734B] transition-colors">
                      <PenTool size={24} />
                      <span className="text-[10px] mt-1 font-bold">توقيع الطرف الثاني</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-auto text-[9px] text-gray-400 border-t pt-2 flex justify-between">
            <span>صفحة 2 من 3</span>
            <span>ريفانس المالية - مراجعة قانونية</span>
          </div>
        </div>

        {/* PAGE 3: Authorization Letter (خطاب تفويض) */}
        <div className="contract-page p-10 md:p-14 text-[13px]">
          <div className="flex justify-between items-center mb-6">
            <Logo />
            <h1 className="text-xl font-bold text-[#8B734B]">خطاب تفويض واستلام</h1>
          </div>

          <div className="max-w-[700px] mx-auto leading-relaxed space-y-4 text-right mb-8 flex-1">
            <p className="font-bold text-sm border-r-4 border-[#8B734B] pr-2">أنا الموقع أدناه</p>
            <p>أفوض مجموعة ريفانس المالية (المجموعة) ومن تفوضه المجموعة رسمياً على أي معلومات ووثائق تخصني وملحقة بتقديم طلب الإعفاء من الجهات المصدرة لهذه الوثائق.</p>
            <p>واعتماد ذلك على سبيل المثال لا الحصر (المعلومات الشخصية، المعلومات المصرفية، التقارير الطبية، مشهد تقييم إعاقة، خطاب إنهاء الخدمة) وأي معلومات أخرى ضرورية وأنها من المعلومات والوثائق المقدمة مني.</p>
            <p>كما أفوض المجموعة بالإفصاح عن هذه المعلومات حسب ما تراه مناسباً لأي أطراف ذات علاقة.</p>
            <p>أوافق على أن أخلي مسؤولية المجموعة وممثليها والجهات المصدرة لهذه الوثائق من أي مسؤولية قانونية قد تنشأ عن ذلك وأوافق على أن أمتلك نسخة من هذه المستندات وأن يمكن اعتبارها نسخة أصلية.</p>
            <p>أوافق على أن يتم جمع ونقل واستخدام البيانات التي تخصني وفقاً لسياسة الخصوصية المتعلقة بمقدمي الطلبات المتاحة في موقع ريفانس المالية والتي راجعتها بدقة.</p>
            <p>وأتعهد بإحضار وتسليم أي مستندات إضافية تطلبها المجموعة أو الجهات التمويلية أو الجهات ذات العلاقة ولها الحق في اتخاذ الإجراء الذي تراه مناسباً في حالة عدم التعاون من جانبي خلال 30 يوماً من تاريخ تقديم الطلب.</p>
            <p className="font-bold text-sm py-2 px-4 bg-gray-50 border-r-4 border-gray-300">وأقر بأنني قرأت وفهمت كل ما جاء في هذه الورقة وعلى ذلك أوقع.</p>
          </div>

          {/* Authorization Signatures */}
          <div className="mt-auto border-t border-gray-200 pt-6 grid grid-cols-2 gap-8">
            <div className="flex flex-col items-center justify-center space-y-1">
               <p className="font-bold text-xs w-full text-right">الطرف الأول :</p>
               <p className="text-xs text-gray-700 w-full text-right pb-2">ريفانس المالية</p>
               <div className="opacity-100 flex justify-center items-center h-24 w-full">
                  <img 
                    src={rifanisSignatureUrl} 
                    alt="ختم وتوقيع ريفانس المالية" 
                    className="max-h-full object-contain mix-blend-multiply"
                  />
               </div>
            </div>
            <div className="space-y-3">
              <div className="flex flex-col border-b border-gray-100 pb-1">
                <span className="font-bold text-xs mb-1">الطرف الثاني :</span>
                <span className="text-xs">{secondPartyName}</span>
              </div>
              <div className="flex justify-between items-end border-b border-gray-100 pb-1 min-h-[60px]">
                <span className="font-bold text-xs pb-1">التوقيع :</span>
                <div className="flex-1 flex justify-center no-print cursor-pointer" onClick={() => !signature && !isFinalized && setShowSignModal(true)}>
                  {signature ? (
                    <img src={signature.dataUrl} alt="توقيع" className="max-h-16 object-contain mix-blend-multiply" />
                  ) : (
                    <span className="text-gray-300 text-[10px] italic">بإنتظار التوقيع...</span>
                  )}
                </div>
                <div className="hidden print:flex flex-1 justify-center">
                   {signature && <img src={signature.dataUrl} alt="توقيع" className="max-h-16 object-contain mix-blend-multiply" />}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-[9px] text-gray-400 border-t pt-2 flex justify-between">
            <span>صفحة 3 من 3</span>
            <span>ريفانس المالية - تفويض رسمي</span>
          </div>
        </div>

      </div>

      {/* Floating Confirm and Send Button - REDUCED SIZE */}
      {signature && !isFinalized && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 no-print">
          <button 
            onClick={handleConfirmAndSend}
            disabled={isSending}
            className={`bg-[#8B734B] hover:bg-[#705d3d] text-white px-8 py-3.5 rounded-full font-bold shadow-lg flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed`}
          >
            {isSending ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span className="text-sm">جاري التوثيق النهائي...</span>
              </>
            ) : (
              <>
                <Send size={18} className="rtl:-rotate-45" />
                <span className="text-base">تأكيد وتوثيق العقد</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Success Notification Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 z-[150] bg-white/95 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500 no-print">
          <div className="bg-green-100 p-6 rounded-full mb-6 animate-bounce">
            <CheckCircle size={80} className="text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-3">
            تم التوثيق بنجاح!
            <PartyPopper className="text-yellow-500" />
          </h2>
          <p className="text-gray-600 max-w-md text-lg leading-relaxed mb-8">
            عزيزي {secondPartyName}، تم اعتماد توقيعك وتوثيق العقد والتفويض بنجاح. يمكنك الآن طباعة المستندات أو حفظها كملف PDF.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
             <button 
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all transform hover:scale-105 shadow-lg"
            >
              <Printer size={22} />
              <span>تحميل العقد PDF</span>
            </button>
            <button 
              onClick={() => setShowSuccess(false)}
              className="flex-1 border border-gray-300 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-all"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* Signature Modal */}
      {showSignModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm no-print">
          <div className="animate-in zoom-in duration-200 w-full max-w-md">
            <SignaturePad 
              onSave={handleSaveSignature}
              onCancel={() => setShowSignModal(false)}
            />
          </div>
        </div>
      )}

      {/* Footer Branding for screen */}
      <footer className="mt-6 text-center text-gray-400 pb-10 no-print">
        <p className="text-xs">© 2025 ريفانس المالية. مستند إلكتروني موثق رقمياً.</p>
      </footer>
    </div>
  );
};

export default App;
