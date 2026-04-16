import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { JURUSAN } from '../constants';
import { motion } from 'motion/react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="font-extrabold text-2xl tracking-tighter text-brand-primary">SMK PRIMA UNGGUL</span>
        </div>
        <div className="flex items-center gap-8">
          <Link to="/login" className="font-bold text-xs uppercase tracking-widest text-text-muted hover:text-brand-primary transition-colors">Masuk</Link>
          <Link to="/login" className="bg-brand-primary text-white px-6 py-2.5 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-brand-dark transition-all shadow-lg shadow-red-600/20">
            Mulai Ujian
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 bg-brand-soft text-brand-primary px-4 py-2 rounded-md font-bold text-[10px] uppercase tracking-widest mb-6 border border-brand-primary/10"
          >
            <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse"></span>
            Sistem Informasi Ujian Sekolah Online
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl font-extrabold text-text-main leading-[1.1] mb-8 tracking-tight"
          >
            Membangun Masa Depan di <span className="text-brand-primary">SMK Prima Unggul</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-text-muted leading-relaxed mb-10"
          >
            Platform ujian digital yang modern, aman, dan terintegrasi untuk mendukung proses belajar mengajar yang lebih efektif dan efisien.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/login" className="bg-brand-primary text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-brand-dark transition-all shadow-xl shadow-red-600/20 flex items-center gap-3 group">
              Masuk ke Dashboard
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="bg-white text-text-main border border-border-color px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-gray-50 transition-all">
              Pelajari Lebih Lanjut
            </button>
          </motion.div>
        </div>
      </section>

      {/* Jurusan Section */}
      <section className="bg-bg-main py-24 border-t border-border-color">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-main mb-4 tracking-tight">Program Keahlian Kami</h2>
            <p className="text-text-muted max-w-2xl mx-auto text-sm">Kami menyediakan berbagai program keahlian yang relevan dengan kebutuhan industri masa kini.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {JURUSAN.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl border border-border-color hover:border-brand-primary/30 transition-all group shadow-sm"
              >
                <div className="w-12 h-12 bg-brand-soft text-brand-primary rounded-lg flex items-center justify-center font-bold text-lg mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  {item.name}
                </div>
                <h3 className="text-lg font-bold text-text-main mb-3">{item.fullName}</h3>
                <p className="text-text-muted text-xs leading-relaxed mb-6">
                  Mempersiapkan siswa menjadi tenaga profesional yang kompeten di bidang {item.fullName.toLowerCase()}.
                </p>
                <div className="flex items-center gap-2 text-brand-primary font-bold text-[10px] uppercase tracking-widest">
                  <CheckCircle2 size={14} />
                  <span>Terakreditasi A</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar-bg text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <span className="font-extrabold text-xl tracking-tighter text-brand-primary">SMK PRIMA UNGGUL</span>
          </div>
          <p className="text-gray-500 text-[11px] uppercase tracking-widest font-medium">© 2024 SMK Prima Unggul • Exam System</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-[11px] uppercase tracking-widest font-bold">Instagram</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-[11px] uppercase tracking-widest font-bold">Facebook</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-[11px] uppercase tracking-widest font-bold">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
