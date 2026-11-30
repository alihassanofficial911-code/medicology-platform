'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Lock, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { getFromStorage, saveToStorage, formatDate } from '@/lib/utils';

interface Report {
  id: string;
  questionId: string;
  description: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: string;
}

const demoReports: Report[] = [
  {
    id: 'rep-1',
    questionId: 'anat-003',
    description: 'الشرح محتاج توضيح أكتر عن الفرق بين Wrist drop و Claw hand',
    status: 'pending',
    createdAt: '2024-12-15T10:00:00Z',
  },
  {
    id: 'rep-2',
    questionId: 'pharm-006',
    description: 'في اختلاف بين المراجع عن تأثير الأدرينالين على الضغط الانبساطي',
    status: 'reviewed',
    createdAt: '2024-12-10T14:30:00Z',
  },
  {
    id: 'rep-3',
    questionId: 'anat-010',
    description: 'الإجابة الصحيحة محتاجة مراجعة - بعض المراجع بتقول ترتيب مختلف',
    status: 'resolved',
    createdAt: '2024-12-05T09:15:00Z',
  },
];

import { useAuth } from '@/context/AuthContext';

export default function AdminReportsPage() {
  const { user, login } = useAuth();
  const isAdmin = user?.role === 'admin' || Boolean(user?.isAdmin);
  const [isAuthenticated, setIsAuthenticated] = useState(isAdmin);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [reports, setReports] = useState<Report[]>(demoReports);

  React.useEffect(() => {
    if (isAdmin) {
      setIsAuthenticated(true);
    }
  }, [isAdmin]);

  const handleLogin = async () => {
    if (!email.trim() || !password) return;
    const res = await login(email.trim(), password, true);
    if (res.success) {
      setIsAuthenticated(true);
    } else {
      alert('بيانات الدخول غير صحيحة أو ليس لديك صلاحية مدير.');
    }
  };

  const updateStatus = (reportId: string, status: 'reviewed' | 'resolved') => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status } : r))
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300">
            <Clock className="w-3 h-3" /> قيد الانتظار
          </span>
        );
      case 'reviewed':
        return (
          <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
            <AlertTriangle className="w-3 h-3" /> تمت المراجعة
          </span>
        );
      case 'resolved':
        return (
          <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
            <CheckCircle className="w-3 h-3" /> تم الحل
          </span>
        );
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="card p-8 text-center">
          <Lock className="w-12 h-12 text-primary-600 mx-auto mb-4" />
          <h1 className="text-xl font-bold mb-4">مراجعة البلاغات</h1>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="البريد الإلكتروني للمدير"
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 mb-3 text-center focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="كلمة المرور"
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 mb-3 text-center focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button onClick={handleLogin} className="btn-primary w-full">دخول</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin" className="btn-ghost p-2">
          <ArrowRight className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">📨 بلاغات الأخطاء</h1>
          <p className="text-slate-500 text-sm">{reports.filter((r) => r.status === 'pending').length} بلاغ قيد الانتظار</p>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-4xl mb-3">✅</div>
          <p className="text-slate-500">لا توجد بلاغات حالياً</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
            <div key={report.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-mono text-slate-400 ltr-text">{report.questionId}</span>
                  {getStatusBadge(report.status)}
                </div>
                <span className="text-xs text-slate-400">{new Date(report.createdAt).toLocaleDateString('ar-EG')}</span>
              </div>
              <p className="text-sm mb-4">{report.description}</p>
              {report.status !== 'resolved' && (
                <div className="flex gap-2">
                  {report.status === 'pending' && (
                    <button
                      onClick={() => updateStatus(report.id, 'reviewed')}
                      className="text-xs px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 hover:bg-blue-100 transition-colors"
                    >
                      تمت المراجعة
                    </button>
                  )}
                  <button
                    onClick={() => updateStatus(report.id, 'resolved')}
                    className="text-xs px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-600 hover:bg-green-100 transition-colors"
                  >
                    تم الحل
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
