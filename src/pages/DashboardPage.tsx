import React, { useEffect, useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ArrowUpRight,
  TrendingUp,
  Calendar,
  Bell
} from 'lucide-react';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user } = useAuth();
  const [exams, setExams] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch active exams
        const { data: examsData } = await supabase
          .from('exams')
          .select('*')
          .limit(5);
        
        // Fetch user results
        const { data: resultsData } = await supabase
          .from('user_exams')
          .select('*, exams(title, subject)')
          .eq('user_id', user?.id)
          .order('submitted_at', { ascending: false });

        if (examsData && examsData.length > 0) setExams(examsData);
        if (resultsData && resultsData.length > 0) setResults(resultsData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchData();
  }, [user]);

  // Fallback dummy data if Supabase is empty or not configured
  const displayResults = results.length > 0 ? results.map(r => ({
    id: r.id,
    name: r.exams?.title || 'Ujian',
    date: new Date(r.submitted_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
    score: r.score,
    status: r.score >= 75 ? 'Lulus' : 'Remedial'
  })) : [
    { id: 1, name: 'Matematika Dasar', date: '15 Apr 2024', score: 95, status: 'Lulus' },
    { id: 2, name: 'Bahasa Indonesia', date: '14 Apr 2024', score: 88, status: 'Lulus' },
    { id: 3, name: 'Dasar Kejuruan TKJ', date: '12 Apr 2024', score: 92, status: 'Lulus' },
    { id: 4, name: 'Pendidikan Agama', date: '10 Apr 2024', score: 85, status: 'Lulus' },
  ];

  const stats = [
    { label: 'Ujian Selesai', value: results.length > 0 ? results.length.toString() : '12', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Ujian Aktif', value: exams.length > 0 ? exams.length.toString() : '2', icon: BookOpen, color: 'text-brand-primary', bg: 'bg-brand-light' },
    { label: 'Rata-rata Nilai', value: results.length > 0 ? (results.reduce((acc, curr) => acc + curr.score, 0) / results.length).toFixed(1) : '88.5', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Jam Belajar', value: '45j', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const recentExams = [
    { id: 1, name: 'Matematika Dasar', date: '15 Apr 2024', score: 95, status: 'Lulus' },
    { id: 2, name: 'Bahasa Indonesia', date: '14 Apr 2024', score: 88, status: 'Lulus' },
    { id: 3, name: 'Dasar Kejuruan TKJ', date: '12 Apr 2024', score: 92, status: 'Lulus' },
    { id: 4, name: 'Pendidikan Agama', date: '10 Apr 2024', score: 85, status: 'Lulus' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-main">Dashboard Utama</h1>
          <p className="text-text-muted text-sm font-medium mt-0.5">Selamat datang kembali, Sigma Farizzy!</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-border-color shadow-sm">
          <Calendar className="text-text-muted" size={16} />
          <span className="text-xs font-semibold text-text-main uppercase tracking-wider">16 April 2024</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white p-5 rounded-xl border border-border-color shadow-sm hover:border-brand-primary transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                <stat.icon size={20} />
              </div>
              <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                <ArrowUpRight size={12} />
                <span>12%</span>
              </div>
            </div>
            <p className="text-text-muted text-[11px] font-bold uppercase tracking-widest mb-0.5">{stat.label}</p>
            <h3 className="text-2xl font-bold text-text-main">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_300px] gap-6">
        {/* Recent Exams Table */}
        <div className="bg-white rounded-xl border border-border-color shadow-sm overflow-hidden">
          <div className="p-5 border-b border-border-color flex items-center justify-between">
            <h3 className="text-sm font-bold text-text-main uppercase tracking-wider">Riwayat Ujian</h3>
            <button className="text-xs font-bold text-brand-primary hover:underline">LIHAT SEMUA</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-[10px] font-bold text-text-muted uppercase tracking-widest">Mata Pelajaran</th>
                  <th className="px-6 py-3 text-[10px] font-bold text-text-muted uppercase tracking-widest text-center">Nilai</th>
                  <th className="px-6 py-3 text-[10px] font-bold text-text-muted uppercase tracking-widest text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-color">
                {displayResults.map((exam) => (
                  <tr key={exam.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-text-main">{exam.name}</p>
                      <p className="text-[10px] text-text-muted font-medium uppercase mt-0.5">{exam.date}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded bg-gray-100 text-text-main font-bold text-xs">
                        {exam.score}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold border uppercase tracking-tighter ${
                        exam.status === 'Lulus' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'
                      }`}>
                        {exam.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="flex flex-col gap-4">
          <div className="bg-brand-primary p-6 rounded-xl text-white shadow-lg shadow-red-600/10 relative overflow-hidden">
            <div className="relative z-10">
              <div className="bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                <AlertCircle size={20} />
              </div>
              <h3 className="text-base font-bold mb-1">Ujian Aktif!</h3>
              <p className="text-white/80 text-[11px] leading-relaxed mb-4">
                Anda memiliki 2 ujian yang sedang berlangsung. Segera selesaikan sebelum batas waktu berakhir.
              </p>
              <button className="w-full bg-white text-brand-primary py-2.5 rounded-lg font-bold text-xs hover:bg-gray-50 transition-all uppercase tracking-wider">
                Mulai Ujian
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border-color shadow-sm">
            <h3 className="text-xs font-bold text-text-main mb-4 flex items-center gap-2 uppercase tracking-wider">
              <Bell className="text-brand-primary" size={16} />
              Pengumuman
            </h3>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-1.5 shrink-0"></div>
                  <div>
                    <p className="text-xs font-bold text-text-main mb-0.5">Jadwal Remedial UAS</p>
                    <p className="text-[10px] text-text-muted leading-relaxed">
                      Remedial akan dilaksanakan pada hari Senin depan di Lab Komputer...
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
