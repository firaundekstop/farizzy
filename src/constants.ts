import { Exam, Question } from './types';

export const JURUSAN = [
  { id: 'tkj', name: 'TKJ', fullName: 'Teknik Komputer & Jaringan' },
  { id: 'dkv', name: 'DKV', fullName: 'Desain Komunikasi Visual' },
  { id: 'ak', name: 'AK', fullName: 'Akuntansi' },
  { id: 'bc', name: 'BC', fullName: 'Broadcasting' },
  { id: 'mplb', name: 'MPLB', fullName: 'Manajemen Perkantoran & Layanan Bisnis' },
  { id: 'bd', name: 'BD', fullName: 'Bisnis Digital' },
];

export const DUMMY_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Apa kepanjangan dari HTTP?",
    options: [
      "Hypertext Transfer Protocol",
      "Hypertext Transmission Protocol",
      "High Transfer Text Protocol",
      "Hyperlink Transfer Text Protocol"
    ],
    correctAnswer: 0
  },
  {
    id: 2,
    text: "Manakah yang merupakan perangkat output?",
    options: [
      "Keyboard",
      "Mouse",
      "Monitor",
      "Scanner"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    text: "Bahasa pemrograman yang digunakan untuk pengembangan web sisi klien adalah?",
    options: [
      "PHP",
      "Python",
      "JavaScript",
      "Java"
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    text: "Siapakah penemu World Wide Web (WWW)?",
    options: [
      "Bill Gates",
      "Steve Jobs",
      "Tim Berners-Lee",
      "Mark Zuckerberg"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    text: "Apa fungsi utama dari RAM dalam komputer?",
    options: [
      "Penyimpanan jangka panjang",
      "Penyimpanan data sementara saat aplikasi berjalan",
      "Mengolah grafis",
      "Menghubungkan ke internet"
    ],
    correctAnswer: 1
  }
];

export const DUMMY_EXAM: Exam = {
  id: 'exam-01',
  title: 'Ujian Akhir Semester Ganjil',
  subject: 'Dasar-Dasar Kejuruan TKJ',
  durationMinutes: 60,
  questions: DUMMY_QUESTIONS
};
