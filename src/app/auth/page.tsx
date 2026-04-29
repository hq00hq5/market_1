'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, ChevronLeft, Eye, EyeOff, ArrowRight } from 'lucide-react';

type Step = 'method' | 'otp' | 'email' | 'done';

export default function AuthPage() {
  const [method, setMethod] = useState<'phone' | 'email'>('phone');
  const [step, setStep] = useState<Step>('method');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleOtpChange = (i: number, val: string) => {
    if (val.length > 1) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 3) {
      const nextInput = document.getElementById(`otp-${i + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }} />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }} />
        {/* Cuneiform characters */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <span className="text-gold-antique font-display text-9xl">𒀭</span>
        </div>
      </div>

      <div className="w-full max-w-md relative z-10">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-3xl bg-gold-gradient mx-auto flex items-center justify-center shadow-gold mb-4">
            <span className="font-display text-royal-black text-4xl">𒀭</span>
          </div>
          <h1 className="font-display text-4xl gold-shimmer font-bold">نيپور</h1>
          <p className="text-clay-dark text-sm mt-1">متجر الكتاب الفاخر</p>
          <div className="cuneiform-divider mt-3 max-w-48 mx-auto">
            <span className="text-gold-dim text-xs">𒀭 𒈗 𒂗</span>
          </div>
        </div>

        {/* Card */}
        <div className="glass-dark rounded-3xl p-8 border border-gold-border shadow-float">

          {/* Step: Method */}
          {step === 'method' && (
            <div className="animate-fadeUp">
              <h2 className="font-display text-2xl text-clay-light text-center mb-6">
                أهلاً بك
              </h2>

              {/* Method Tabs */}
              <div className="flex gap-2 glass rounded-2xl p-1 mb-6 border border-gold-border/30">
                <button
                  onClick={() => setMethod('phone')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    method === 'phone' ? 'btn-gold' : 'text-clay-dark'
                  }`}
                >
                  <Phone size={15} /> رقم الهاتف
                </button>
                <button
                  onClick={() => setMethod('email')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    method === 'email' ? 'btn-gold' : 'text-clay-dark'
                  }`}
                >
                  <Mail size={15} /> الإيميل
                </button>
              </div>

              {method === 'phone' ? (
                <div>
                  <label className="text-clay-dark text-xs mb-2 block">رقم الهاتف</label>
                  <div className="flex gap-2 mb-4">
                    <div className="glass border border-gold-border/30 rounded-xl px-3 flex items-center text-clay-dark text-sm flex-shrink-0">
                      🇮🇶 +964
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="07XX XXX XXXX"
                      className="input-nippur flex-1 rounded-xl py-3 px-4 text-sm"
                    />
                  </div>
                  <button
                    onClick={() => setStep('otp')}
                    disabled={phone.length < 10}
                    className="btn-gold w-full py-4 rounded-2xl text-base font-bold shadow-gold disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    إرسال رمز التحقق
                  </button>
                </div>
              ) : (
                <div>
                  <label className="text-clay-dark text-xs mb-2 block">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="example@email.com"
                    className="input-nippur w-full rounded-xl py-3 px-4 text-sm mb-4"
                    dir="ltr"
                  />
                  <label className="text-clay-dark text-xs mb-2 block">كلمة المرور</label>
                  <div className="relative mb-4">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="input-nippur w-full rounded-xl py-3 pr-4 pl-10 text-sm"
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-dark hover:text-gold-antique transition-colors"
                    >
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <button
                    onClick={() => setStep('done')}
                    className="btn-gold w-full py-4 rounded-2xl text-base font-bold shadow-gold"
                  >
                    تسجيل الدخول
                  </button>
                </div>
              )}

              <p className="text-clay-dark text-xs text-center mt-5">
                بالمتابعة، أنت توافق على{' '}
                <span className="text-gold-antique cursor-pointer hover:underline">شروط الاستخدام</span>
                {' '}و{' '}
                <span className="text-gold-antique cursor-pointer hover:underline">سياسة الخصوصية</span>
              </p>
            </div>
          )}

          {/* Step: OTP */}
          {step === 'otp' && (
            <div className="animate-fadeUp">
              <button onClick={() => setStep('method')}
                className="flex items-center gap-1 text-clay-dark hover:text-gold-antique transition-colors text-sm mb-6">
                <ArrowRight size={14} /> رجوع
              </button>
              <h2 className="font-display text-2xl text-clay-light text-center mb-2">رمز التحقق</h2>
              <p className="text-clay-dark text-sm text-center mb-6">
                تم إرسال رمز مكون من 4 أرقام إلى
                <span className="text-gold-antique font-bold"> {phone}</span>
              </p>

              {/* OTP Inputs */}
              <div className="flex gap-3 justify-center mb-6" dir="ltr">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    className={`
                      w-14 h-14 text-center text-2xl font-black rounded-2xl transition-all
                      input-nippur focus:ring-2 focus:ring-gold-antique
                      ${digit ? 'text-gold-antique border-gold-antique' : ''}
                    `}
                  />
                ))}
              </div>

              <button
                onClick={() => setStep('done')}
                className="btn-gold w-full py-4 rounded-2xl text-base font-bold shadow-gold"
              >
                تأكيد
              </button>
              <p className="text-clay-dark text-xs text-center mt-4">
                لم يصلك الرمز؟{' '}
                <button className="text-gold-antique hover:underline">إعادة الإرسال</button>
              </p>
            </div>
          )}

          {/* Step: Done */}
          {step === 'done' && (
            <div className="text-center animate-scaleIn py-4">
              <div className="text-6xl mb-4 animate-float">🎉</div>
              <h2 className="font-display text-3xl text-clay-light mb-2">أهلاً بك!</h2>
              <p className="text-clay-dark text-sm mb-8">تم تسجيل دخولك بنجاح في نيپور</p>
              <Link href="/" className="btn-gold px-8 py-3.5 rounded-2xl font-bold shadow-gold inline-block">
                ابدأ التسوق ✨
              </Link>
            </div>
          )}
        </div>

        {/* Back to home */}
        {step !== 'done' && (
          <div className="text-center mt-6">
            <Link href="/"
              className="flex items-center justify-center gap-2 text-clay-dark hover:text-gold-antique transition-colors text-sm">
              <ChevronLeft size={14} />
              العودة للرئيسية
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
