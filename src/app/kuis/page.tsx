"use client";

import { useState, useMemo } from "react";
import { ChevronUp, ChevronDown, ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import sirahData from "@/data/sirahData.json";
import { SirahEvent, SirahPeriod } from "@/types/sirah";

type QuizMode = "timeline" | "pilihan" | null;

const PERIOD_COLORS: Record<SirahPeriod, string> = {
  Mekah: "#10B981",
  Hijrah: "#F59E0B",
  Madinah: "#3B82F6",
  "Khulafaur Rasyidin": "#8B5CF6",
};

interface TimelineSortState {
  events: SirahEvent[];
  submitted: boolean;
  score: number | null;
  correctOrder: SirahEvent[];
}

interface MultiChoiceQuestion {
  id: string;
  eventId: string;
  eventTitle: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: "lokasi" | "karakter";
}

function generateMultiChoiceQuestions(): MultiChoiceQuestion[] {
  const events = (sirahData as SirahEvent[])
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  return events.map((event, idx) => {
    const isLokasiQuestion = idx % 2 === 0;

    if (isLokasiQuestion) {
      // Pertanyaan tentang lokasi geografis
      const correctLocation = event.locationName;
      const wrongLocations = (sirahData as SirahEvent[])
        .filter((e) => e.id !== event.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((e) => e.locationName);

      const options = [correctLocation, ...wrongLocations].sort(
        () => Math.random() - 0.5
      );
      const correctIndex = options.indexOf(correctLocation);

      return {
        id: `q-${event.id}-lokasi`,
        eventId: event.id,
        eventTitle: event.title,
        question: `Peristiwa "${event.title}" terjadi di lokasi mana?`,
        options,
        correctAnswer: correctIndex,
        category: "lokasi",
      };
    } else {
      // Pertanyaan tentang nilai karakter untuk siswa SD
      const correctValue = event.pgsdPedagogy.characterValue;
      const wrongValues = (sirahData as SirahEvent[])
        .filter((e) => e.id !== event.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((e) => e.pgsdPedagogy.characterValue);

      const options = [correctValue, ...wrongValues].sort(
        () => Math.random() - 0.5
      );
      const correctIndex = options.indexOf(correctValue);

      return {
        id: `q-${event.id}-karakter`,
        eventId: event.id,
        eventTitle: event.title,
        question: `Nilai karakter utama yang dapat diajarkan dari peristiwa "${event.title}" adalah?`,
        options,
        correctAnswer: correctIndex,
        category: "karakter",
      };
    }
  });
}

export default function KuisPage() {
  const [quizMode, setQuizMode] = useState<QuizMode>(null);
  const [timelineState, setTimelineState] = useState<TimelineSortState>({
    events: [],
    submitted: false,
    score: null,
    correctOrder: [],
  });

  const [multiChoiceQuestions, setMultiChoiceQuestions] = useState<
    MultiChoiceQuestion[]
  >([]);
  const [multiChoiceAnswers, setMultiChoiceAnswers] = useState<
    (number | null)[]
  >([]);
  const [multiChoiceSubmitted, setMultiChoiceSubmitted] = useState(false);
  const [multiChoiceScore, setMultiChoiceScore] = useState<number | null>(null);

  // === Timeline Sorting Mode ===
  const initTimelineMode = () => {
    const selectedEvents = (sirahData as SirahEvent[])
      .sort(() => Math.random() - 0.5)
      .slice(0, 5)
      .sort((a, b) => a.order - b.order);

    const shuffled = [...selectedEvents].sort(() => Math.random() - 0.5);

    setTimelineState({
      events: shuffled,
      submitted: false,
      score: null,
      correctOrder: selectedEvents,
    });
    setQuizMode("timeline");
  };

  const moveEventUp = (index: number) => {
    if (index === 0) return;
    const newEvents = [...timelineState.events];
    [newEvents[index - 1], newEvents[index]] = [
      newEvents[index],
      newEvents[index - 1],
    ];
    setTimelineState({ ...timelineState, events: newEvents });
  };

  const moveEventDown = (index: number) => {
    if (index === timelineState.events.length - 1) return;
    const newEvents = [...timelineState.events];
    [newEvents[index], newEvents[index + 1]] = [
      newEvents[index + 1],
      newEvents[index],
    ];
    setTimelineState({ ...timelineState, events: newEvents });
  };

  const submitTimelineAnswers = () => {
    const correct = timelineState.events.every(
      (event, idx) => event.id === timelineState.correctOrder[idx].id
    );

    const score = correct
      ? 100
      : Math.round(
          ((timelineState.events.filter((event, idx) => 
            event.id === timelineState.correctOrder[idx].id
          ).length) / timelineState.events.length) * 100
        );

    setTimelineState({
      ...timelineState,
      submitted: true,
      score,
    });
  };

  // === Multi Choice Mode ===
  const initMultiChoiceMode = () => {
    const questions = generateMultiChoiceQuestions();
    setMultiChoiceQuestions(questions);
    setMultiChoiceAnswers(new Array(questions.length).fill(null));
    setMultiChoiceSubmitted(false);
    setMultiChoiceScore(null);
    setQuizMode("pilihan");
  };

  const selectAnswer = (questionIdx: number, optionIdx: number) => {
    const newAnswers = [...multiChoiceAnswers];
    newAnswers[questionIdx] = optionIdx;
    setMultiChoiceAnswers(newAnswers);
  };

  const submitMultiChoice = () => {
    let correctCount = 0;
    multiChoiceQuestions.forEach((q, idx) => {
      if (multiChoiceAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / multiChoiceQuestions.length) * 100);
    setMultiChoiceScore(score);
    setMultiChoiceSubmitted(true);
  };

  // === Render Timeline Mode ===
  if (quizMode === "timeline") {
    const isCorrect = timelineState.submitted &&
      timelineState.events.every(
        (event, idx) => event.id === timelineState.correctOrder[idx].id
      );

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Peta
            </Link>
            <h1 className="text-4xl font-bold text-white mb-2">
              Mode 1: Urutkan Peristiwa
            </h1>
            <p className="text-slate-300">
              Susun kelima peristiwa di bawah ini sesuai urutan kronologisnya.
            </p>
          </div>

          {/* Task */}
          {!timelineState.submitted ? (
            <div className="bg-white rounded-xl p-6 shadow-2xl space-y-4">
              {timelineState.events.map((event, idx) => (
                <div
                  key={event.id}
                  className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
                >
                  <span className="text-lg font-bold text-slate-500">
                    {idx + 1}.
                  </span>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">
                      {event.title}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {event.yearGregorian} M ({event.yearHijri})
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => moveEventUp(idx)}
                      disabled={idx === 0}
                      className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveEventDown(idx)}
                      disabled={idx === timelineState.events.length - 1}
                      className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                onClick={submitTimelineAnswers}
                className="w-full mt-6 bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition"
              >
                Periksa Jawaban
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-2xl space-y-4">
              {/* Score Badge */}
              <div className={`text-center p-4 rounded-lg ${
                isCorrect ? "bg-green-100" : "bg-yellow-100"
              }`}>
                <p className={`text-3xl font-bold ${
                  isCorrect ? "text-green-800" : "text-yellow-800"
                }`}>
                  {timelineState.score}%
                </p>
                <p className={`text-sm ${
                  isCorrect ? "text-green-700" : "text-yellow-700"
                }`}>
                  {isCorrect
                    ? "Sempurna! Semua urutan benar."
                    : "Sebagian urutan masih kurang tepat."}
                </p>
              </div>

              {/* Result */}
              <div className="space-y-2">
                <h3 className="font-semibold text-slate-900 mb-3">Urutan Yang Benar:</h3>
                {timelineState.correctOrder.map((event, idx) => (
                  <div
                    key={event.id}
                    className={`p-3 rounded-lg border-2 ${
                      timelineState.events[idx].id === event.id
                        ? "border-green-300 bg-green-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {timelineState.events[idx].id === event.id ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600" />
                      )}
                      <span className="text-sm font-semibold text-slate-900">
                        {idx + 1}. {event.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 ml-6">
                      {event.yearGregorian} M
                    </p>
                  </div>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setQuizMode(null);
                    setTimelineState({
                      events: [],
                      submitted: false,
                      score: null,
                      correctOrder: [],
                    });
                  }}
                  className="flex-1 bg-slate-900 text-white py-2 rounded-lg font-semibold hover:bg-slate-800 transition"
                >
                  Kembali ke Menu
                </button>
                <button
                  onClick={initTimelineMode}
                  className="flex-1 bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
                >
                  Coba Lagi
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // === Render Multi Choice Mode ===
  if (quizMode === "pilihan") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Peta
            </Link>
            <h1 className="text-4xl font-bold text-white mb-2">
              Mode 2: Tebak Lokasi & Nilai Karakter
            </h1>
            <p className="text-slate-300">
              Jawab pertanyaan di bawah dengan memilih opsi yang paling tepat.
            </p>
          </div>

          {!multiChoiceSubmitted ? (
            <div className="space-y-4">
              {multiChoiceQuestions.map((question, qIdx) => (
                <div
                  key={question.id}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-slate-500 uppercase">
                      Pertanyaan {qIdx + 1} dari {multiChoiceQuestions.length}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1">
                      {question.question}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2">
                      Kategori:{" "}
                      <span className="font-semibold">
                        {question.category === "lokasi"
                          ? "Lokasi Geografis"
                          : "Nilai Karakter"}
                      </span>
                    </p>
                  </div>

                  <div className="space-y-2">
                    {question.options.map((option, optIdx) => (
                      <button
                        key={optIdx}
                        onClick={() => selectAnswer(qIdx, optIdx)}
                        className={`w-full text-left p-3 rounded-lg border-2 transition ${
                          multiChoiceAnswers[qIdx] === optIdx
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 bg-slate-50 hover:border-slate-300"
                        }`}
                      >
                        <span className="font-semibold text-slate-900">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>{" "}
                        <span className="text-slate-800">{option}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <button
                onClick={submitMultiChoice}
                disabled={multiChoiceAnswers.some((ans) => ans === null)}
                className="w-full mt-6 bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed transition"
              >
                Periksa Semua Jawaban
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Score Badge */}
              <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                <p className="text-5xl font-bold text-slate-900 mb-2">
                  {multiChoiceScore}%
                </p>
                <p className="text-slate-600">
                  Anda menjawab {multiChoiceAnswers.filter((ans, idx) => 
                    ans === multiChoiceQuestions[idx].correctAnswer
                  ).length} dari {multiChoiceQuestions.length} soal dengan benar.
                </p>
              </div>

              {/* Results */}
              {multiChoiceQuestions.map((question, qIdx) => {
                const isCorrect =
                  multiChoiceAnswers[qIdx] === question.correctAnswer;
                return (
                  <div
                    key={question.id}
                    className={`bg-white rounded-xl p-6 shadow-lg border-l-4 ${
                      isCorrect ? "border-green-500" : "border-red-500"
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900">
                          {question.question}
                        </h4>
                        <p className="text-sm text-slate-600 mt-1">
                          Jawaban Anda:{" "}
                          <span className="font-semibold">
                            {question.options[multiChoiceAnswers[qIdx] || 0]}
                          </span>
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-slate-600 mt-1">
                            Jawaban Benar:{" "}
                            <span className="font-semibold">
                              {question.options[question.correctAnswer]}
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Navigation */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setQuizMode(null);
                    setMultiChoiceQuestions([]);
                    setMultiChoiceAnswers([]);
                    setMultiChoiceSubmitted(false);
                    setMultiChoiceScore(null);
                  }}
                  className="flex-1 bg-slate-900 text-white py-2 rounded-lg font-semibold hover:bg-slate-800 transition"
                >
                  Kembali ke Menu
                </button>
                <button
                  onClick={initMultiChoiceMode}
                  className="flex-1 bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
                >
                  Coba Lagi
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // === Main Menu ===
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-6">
            <span className="text-sm font-semibold text-slate-300 hover:text-white transition">
              ← Kembali ke Peta
            </span>
          </Link>
          <h1 className="text-5xl font-bold text-white mb-3">
            SirahMap PGSD - Evaluasi
          </h1>
          <p className="text-lg text-slate-300">
            Pilih mode evaluasi untuk menguji pemahaman Anda tentang sirah Nabawiyah.
          </p>
        </div>

        {/* Mode Selection Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Mode 1: Timeline Sorting */}
          <button
            onClick={initTimelineMode}
            className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl p-8 shadow-xl transition transform hover:scale-105 text-left"
          >
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-2">Mode 1</h2>
              <h3 className="text-xl font-semibold mb-4">
                Urutkan Peristiwa
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Susun 5 peristiwa secara kronologis sesuai urutan waktu terjadinya. Gunakan tombol naik/turun untuk mengatur urutan.
              </p>
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-xs text-blue-100 font-semibold mb-1">
                  Apa yang diuji?
                </p>
                <ul className="text-sm space-y-1 text-blue-50">
                  <li>✓ Pemahaman kronologi sirah</li>
                  <li>✓ Urutan peristiwa sejarah</li>
                  <li>✓ Koneksi sebab-akibat</li>
                </ul>
              </div>
            </div>
          </button>

          {/* Mode 2: Multi Choice */}
          <button
            onClick={initMultiChoiceMode}
            className="bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 rounded-xl p-8 shadow-xl transition transform hover:scale-105 text-left"
          >
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-2">Mode 2</h2>
              <h3 className="text-xl font-semibold mb-4">
                Tebak Lokasi & Karakter
              </h3>
              <p className="text-purple-100 text-sm leading-relaxed mb-6">
                Jawab 5 soal pilihan ganda tentang lokasi geografis dan nilai karakter yang dapat diajarkan kepada siswa SD.
              </p>
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-xs text-purple-100 font-semibold mb-1">
                  Apa yang diuji?
                </p>
                <ul className="text-sm space-y-1 text-purple-50">
                  <li>✓ Lokasi geografis peristiwa</li>
                  <li>✓ Nilai karakter untuk SD</li>
                  <li>✓ Jembatan pedagogis</li>
                </ul>
              </div>
            </div>
          </button>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-sm">
            Kedua mode dapat diulang berkali-kali untuk meningkatkan pemahaman Anda.
          </p>
        </div>
      </div>
    </div>
  );
}
