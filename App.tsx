
import React, { useState, useEffect, useRef } from 'react';
import { AppStatus, UserInfo, InspectionFailure, InspectionResult } from './types';
import { FAILURE_REASONS } from './constants';
import { generateCorrectionReport } from './services/geminiService';
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { Clipboard } from '@capacitor/clipboard';
import { 
  ClipboardCheck, 
  User, 
  Phone, 
  AlertTriangle, 
  Send, 
  CheckCircle, 
  RotateCcw,
  Radio,
  Share2,
  FileText,
  ArrowRight,
  Hash,
  LayoutGrid,
  Zap
} from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [userInfo, setUserInfo] = useState<UserInfo>({ name: '', phone: '', licenseNumber: '' });
  const [selectedFailureIds, setSelectedFailureIds] = useState<string[]>([]);
  const [result, setResult] = useState<InspectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const formatLicenseNumber = (value: string) => {
    const digits = value.replace(/[^\d]/g, '').slice(0, 15);
    let formatted = '';
    if (digits.length > 0) {
      formatted += digits.slice(0, 2);
      if (digits.length > 2) {
        formatted += '-' + digits.slice(2, 6);
        if (digits.length > 6) {
          formatted += '-' + digits.slice(6, 8);
          if (digits.length > 8) {
            formatted += '-' + digits.slice(8, 15);
          }
        }
      }
    }
    return formatted;
  };

  const formatPhoneNumber = (value: string) => {
    const num = value.replace(/[^\d]/g, '').slice(0, 11);
    const len = num.length;
    if (len <= 3) return num;
    if (len <= 7) return `${num.slice(0, 3)}-${num.slice(3)}`;
    return `${num.slice(0, 3)}-${num.slice(3, 7)}-${num.slice(7, 11)}`;
  };

  const categories = ['대조', '성능'];
  const groupedFailures = categories.reduce((acc, category) => {
    acc[category] = FAILURE_REASONS.filter(f => f.category === category);
    return acc;
  }, {} as Record<string, InspectionFailure[]>);

  useEffect(() => {
    if (textareaRef.current && status === AppStatus.RESULT) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [status, result]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;
    if (name === 'phone') {
      formattedValue = formatPhoneNumber(value);
    } else if (name === 'licenseNumber') {
      formattedValue = formatLicenseNumber(value);
    }
    setUserInfo(prev => ({ ...prev, [name]: formattedValue }));
  };

  const handleToggleFailure = (id: string) => {
    setSelectedFailureIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInfo.name || !userInfo.phone || !userInfo.licenseNumber || selectedFailureIds.length === 0) {
      setError('모든 정보와 최소 하나 이상의 불합격 사유를 선택해주세요.');
      return;
    }
    setError(null);
    setStatus(AppStatus.LOADING);
    const selectedFailures = FAILURE_REASONS.filter(f => selectedFailureIds.includes(f.id));
    try {
      const aiAdvice = await generateCorrectionReport(userInfo, selectedFailures);
      const newResult: InspectionResult = {
        userInfo: { ...userInfo },
        failures: selectedFailures,
        aiAdvice,
        timestamp: new Date().toLocaleString('ko-KR')
      };
      setResult(newResult);
      setStatus(AppStatus.RESULT);
      window.scrollTo(0, 0);
    } catch (err) {
      setError('결과를 생성하는 도중 오류가 발생했습니다.');
      setStatus(AppStatus.IDLE);
    }
  };

  const handleSend = async () => {
    if (!result) return;
    const finalMessage = result.aiAdvice;
    
    try {
      // Capacitor Share를 통해 안드로이드 시스템 공유 (메시지 선택 가능)
      const canShare = await Share.canShare();
      if (canShare.value) {
        await Share.share({
          title: '무선국 검사 조치 방법',
          text: finalMessage,
          dialogTitle: '안내 메시지 전송',
        });
        setStatus(AppStatus.SENT);
        return;
      }
    } catch (err) {
      console.log('Share failed, falling back to direct SMS');
    }

    // Direct SMS fallback (안드로이드 최적화)
    const phone = result.userInfo.phone.replace(/-/g, '');
    const smsUrl = `sms:${phone}?body=${encodeURIComponent(finalMessage)}`;
    window.location.href = smsUrl;
    setStatus(AppStatus.SENT);
  };

  const handleReset = () => {
    setStatus(AppStatus.IDLE);
    setUserInfo({ name: '', phone: '', licenseNumber: '' });
    setSelectedFailureIds([]);
    setResult(null);
    setError(null);
    window.scrollTo(0, 0);
  };

  const copyToClipboard = async () => {
    if (!result) return;
    try {
      await Clipboard.write({ string: result.aiAdvice });
      alert('내용이 클립보드에 복사되었습니다.');
    } catch (e) {
      navigator.clipboard.writeText(result.aiAdvice);
      alert('내용이 클립보드에 복사되었습니다.');
    }
  };

  const renderStepIndicator = () => {
    const steps = [
      { id: AppStatus.IDLE, label: '정보 입력' },
      { id: AppStatus.LOADING, label: '분석 중' },
      { id: AppStatus.RESULT, label: '가이드 확인' },
      { id: AppStatus.SENT, label: '전송 완료' }
    ];
    return (
      <div className="flex items-center justify-center gap-2 mb-8 px-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
        {steps.map((step, index) => {
          const isActive = status === step.id;
          const isCompleted = steps.findIndex(s => s.id === status) > index;
          return (
            <React.Fragment key={step.id}>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  isActive ? 'bg-blue-600 text-white ring-4 ring-blue-100 scale-110' : 
                  isCompleted ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-500'
                }`}>
                  {isCompleted ? <CheckCircle className="w-4 h-4" /> : index + 1}
                </div>
                <span className={`text-xs font-bold ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && <div className={`w-4 h-px ${isCompleted ? 'bg-green-300' : 'bg-slate-200'}`} />}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12 transition-colors duration-500 font-sans">
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Radio className="text-white w-5 h-5" />
            </div>
            <h1 className="text-lg font-black tracking-tight text-slate-800 uppercase">Wireless Admin</h1>
          </div>
          {(status === AppStatus.RESULT || status === AppStatus.SENT) && (
            <button onClick={handleReset} className="text-slate-500 hover:text-slate-800 flex items-center gap-1 text-sm font-bold transition-colors p-2 rounded-lg hover:bg-slate-100">
              <RotateCcw className="w-4 h-4" />초음으로
            </button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-6">
        {renderStepIndicator()}

        {status === AppStatus.IDLE && (
          <section className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-6 md:p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-3xl">
                  <ClipboardCheck className="text-blue-600 w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-800">시설자 정보 입력</h2>
                  <p className="text-slate-400 text-sm font-medium">불합격 통보를 위한 기본 정보를 작성해 주세요.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-500 ml-1 uppercase">시설자명</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input type="text" name="name" placeholder="시설자 성함/법인명" value={userInfo.name} onChange={handleInputChange} className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-transparent focus:border-blue-500 focus:outline-none bg-white transition-all font-bold text-slate-700" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-500 ml-1 uppercase">연락처</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input type="tel" name="phone" placeholder="010-0000-0000" value={userInfo.phone} onChange={handleInputChange} maxLength={13} className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-transparent focus:border-blue-500 focus:outline-none bg-white transition-all font-bold text-slate-700" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 ml-1 uppercase">허가번호</label>
                    <div className="relative">
                      <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="text" 
                        name="licenseNumber" 
                        placeholder="허가번호 입력" 
                        value={userInfo.licenseNumber} 
                        onChange={handleInputChange} 
                        maxLength={18}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-transparent focus:border-blue-500 focus:outline-none bg-white transition-all font-bold text-slate-700" 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  {categories.map((category) => (
                    <div key={category} className="space-y-4">
                      <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-2 text-slate-800">
                          {category === '대조' ? <LayoutGrid className="w-5 h-5 text-blue-600" /> : <Zap className="w-5 h-5 text-amber-500" />}
                          <span className="text-lg font-black">{category} 항목</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {groupedFailures[category].map((failure) => {
                          const isSelected = selectedFailureIds.includes(failure.id);
                          return (
                            <div 
                              key={failure.id}
                              onClick={() => handleToggleFailure(failure.id)}
                              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-center text-center h-16 ${
                                isSelected
                                  ? 'border-blue-600 bg-blue-600 text-white shadow-lg'
                                  : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <span className="font-bold text-[13px] leading-tight">
                                {failure.title}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {error && <div className="flex items-center gap-3 text-red-600 bg-red-50 p-4 rounded-2xl text-sm font-bold border border-red-100"><AlertTriangle className="w-5 h-5 flex-shrink-0" />{error}</div>}

                <div className="sticky bottom-6 pt-4">
                  <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-black active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-xl">
                    조치 방법 생성하기 ({selectedFailureIds.length}개)<ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {status === AppStatus.LOADING && (
          <section className="flex flex-col items-center justify-center py-32 animate-in fade-in zoom-in-95 duration-500 text-center">
            <div className="relative w-20 h-20 mb-8">
              <div className="absolute inset-0 border-4 border-blue-50 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-3 bg-white rounded-full flex items-center justify-center shadow-inner text-blue-600"><Radio className="w-6 h-6 animate-pulse" /></div>
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-3">안내문 생성 중</h2>
            <p className="text-slate-500 font-medium px-10 text-sm leading-relaxed">선택하신 불합격 사유를 분석하여<br/>최적의 조치 가이드를 작성하고 있습니다.</p>
          </section>
        )}

        {status === AppStatus.RESULT && result && (
          <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20 max-w-2xl mx-auto">
            <div className="bg-white rounded-[2.5rem] shadow-2xl border-0 overflow-hidden">
              <div className="bg-slate-900 p-8 text-white">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Wireless Inspection Result</span>
                </div>
                <h3 className="text-3xl font-black mb-6">{result.userInfo.name} 님</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-slate-400 text-sm"><Hash className="w-4 h-4 text-blue-500" /><span className="font-bold">{result.userInfo.licenseNumber}</span></div>
                  <div className="flex items-center gap-2 text-slate-400 text-sm"><Phone className="w-4 h-4 text-blue-500" /><span className="font-bold">{result.userInfo.phone}</span></div>
                </div>
              </div>
              <div className="p-8 space-y-8">
                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-2"><div className="bg-blue-600 p-1.5 rounded-lg"><FileText className="text-white w-4 h-4" /></div><h4 className="text-lg font-black text-slate-800">조치 방법 안내 (읽기 전용)</h4></div>
                  <textarea 
                    ref={textareaRef} 
                    value={result.aiAdvice} 
                    readOnly={true}
                    className="w-full bg-slate-50 p-6 rounded-2xl border-2 border-slate-100 text-slate-700 leading-relaxed font-mono text-sm focus:outline-none transition-all resize-none min-h-[400px] cursor-default" 
                  />
                </div>
              </div>
              <div className="p-8 bg-slate-50 border-t space-y-3">
                <button onClick={handleSend} className="w-full flex items-center justify-center gap-3 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-[0.97] animate-pulse"><Send className="w-5 h-5" />안내 문자로 전송하기</button>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={copyToClipboard} className="flex items-center justify-center gap-2 py-4 bg-white text-slate-600 font-bold border border-slate-200 hover:bg-slate-50 rounded-xl transition-all"><Share2 className="w-4 h-4" />내용 복사</button>
                  <button onClick={handleReset} className="flex items-center justify-center gap-2 py-4 bg-white text-slate-600 font-bold border border-slate-200 hover:bg-slate-50 rounded-xl transition-all"><RotateCcw className="w-4 h-4" />새로 작성</button>
                </div>
              </div>
            </div>
          </section>
        )}

        {status === AppStatus.SENT && (
          <section className="text-center py-24 animate-in fade-in zoom-in-95 duration-700">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-100"><CheckCircle className="w-12 h-12" /></div>
            <h2 className="text-3xl font-black text-slate-900 mb-3">전송 프로세스 완료</h2>
            <p className="text-slate-500 font-bold mb-10 text-base">문자 메시지 앱으로 내용이 전달되었습니다.<br/>최종 전송 버튼을 눌러 발송을 완료해 주세요.</p>
            <button onClick={handleReset} className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl">다음 안내문 작성</button>
          </section>
        )}
      </main>

      <footer className="mt-auto py-10 text-center border-t border-slate-100 bg-white/50">
        <p className="text-slate-400 text-[10px] font-black tracking-widest uppercase mb-1">Wireless Inspection Admin Support</p>
        <div className="flex justify-center gap-4 text-[9px] text-slate-300 font-bold"><span>Ver. 5.0.0 (Native Optimized)</span><span>•</span><span>Capacitor APK Ready</span></div>
      </footer>
    </div>
  );
};

export default App;
