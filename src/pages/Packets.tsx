import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { QUIZ_LEVELS, QuizLevel } from '../data/quizData';

export const Packets = () => {
  const { fcPoints, addFcPoints, completeQuizLevel } = useAppStore();
  const [activeQuiz, setActiveQuiz] = useState<QuizLevel | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const startQuiz = (level: QuizLevel) => {
    setActiveQuiz(level);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setShowResults(false);
  };

  const handleAnswer = (answerIndex: number) => {
    if (isAnswered || !activeQuiz) return;
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    
    const currentQuestion = activeQuiz.questions[currentQuestionIndex];
    if (answerIndex === currentQuestion.correctAnswer) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (!activeQuiz) return;
    
    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      // Quiz finished
      setShowResults(true);
      const isCorrect = correctCount + (selectedAnswer === activeQuiz.questions[currentQuestionIndex].correctAnswer ? 1 : 0) >= 6;
      if (isCorrect) {
        // Need at least 6/10 correct to earn points
        addFcPoints(activeQuiz.reward);
        completeQuizLevel(activeQuiz.id);
      }
    }
  };

  const exitQuiz = () => {
    setActiveQuiz(null);
    setShowResults(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'from-emerald-500 to-green-600';
      case 'normal': return 'from-amber-500 to-orange-600';
      case 'hard': return 'from-red-500 to-rose-700';
      default: return 'from-blue-500 to-blue-600';
    }
  };

  const getDifficultyBorder = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'border-emerald-500/40';
      case 'normal': return 'border-amber-500/40';
      case 'hard': return 'border-red-500/40';
      default: return 'border-blue-500/40';
    }
  };

  const getDifficultyGlow = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '0 0 30px rgba(16, 185, 129, 0.3)';
      case 'normal': return '0 0 30px rgba(245, 158, 11, 0.3)';
      case 'hard': return '0 0 30px rgba(239, 68, 68, 0.3)';
      default: return 'none';
    }
  };

  // Quiz view
  if (activeQuiz && !showResults) {
    const currentQuestion = activeQuiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100;

    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 sm:p-8">
        {/* Header */}
        <div className="w-full max-w-2xl mb-8">
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={exitQuiz}
              className="glass-button px-4 py-2 rounded-lg text-sm hover:text-red-400 transition-colors"
            >
              ✕ Chiqish
            </button>
            <div className="flex items-center gap-2 bg-premium-darker/80 px-4 py-2 rounded-full border border-purple-500/30">
              <span className="text-purple-400 font-bold">⚡ {fcPoints}</span>
              <span className="text-sm text-gray-400">FC Points</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${getDifficultyColor(activeQuiz.difficulty)}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <p className="text-center text-gray-400 text-sm mt-2">
            Savol {currentQuestionIndex + 1} / {activeQuiz.questions.length}
          </p>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-2xl"
          >
            <div className={`glass-panel rounded-2xl p-8 border ${getDifficultyBorder(activeQuiz.difficulty)}`}>
              {/* Question number badge */}
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-bold mb-4 bg-gradient-to-r ${getDifficultyColor(activeQuiz.difficulty)} text-white`}>
                #{currentQuestion.id}
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8 leading-relaxed">
                {currentQuestion.question}
              </h3>

              {/* Options */}
              <div className="flex flex-col gap-3">
                {currentQuestion.options.map((option, index) => {
                  let btnClass = 'glass-button w-full text-left px-6 py-4 rounded-xl text-lg font-medium transition-all duration-300 border ';
                  
                  if (isAnswered) {
                    if (index === currentQuestion.correctAnswer) {
                      btnClass += 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
                    } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                      btnClass += 'bg-red-500/20 border-red-500 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.3)]';
                    } else {
                      btnClass += 'border-white/5 opacity-40';
                    }
                  } else {
                    btnClass += 'border-white/10 hover:border-white/30 hover:bg-white/10 hover:scale-[1.02] cursor-pointer';
                  }

                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      disabled={isAnswered}
                      className={btnClass}
                      whileTap={!isAnswered ? { scale: 0.98 } : {}}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="inline-block w-8 h-8 rounded-full bg-white/10 text-center leading-8 mr-3 text-sm font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                      {isAnswered && index === currentQuestion.correctAnswer && (
                        <span className="float-right text-emerald-400 text-xl">✓</span>
                      )}
                      {isAnswered && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                        <span className="float-right text-red-400 text-xl">✕</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Next button */}
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 text-center"
                >
                  <button
                    onClick={nextQuestion}
                    className={`px-8 py-3 rounded-xl font-bold text-lg text-white bg-gradient-to-r ${getDifficultyColor(activeQuiz.difficulty)} hover:opacity-90 transition-opacity`}
                  >
                    {currentQuestionIndex < activeQuiz.questions.length - 1 ? 'Keyingisi →' : 'Natijani ko\'rish'}
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Score tracker */}
        <div className="mt-6 flex items-center gap-2">
          <span className="text-emerald-400 font-bold">✓ {correctCount}</span>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400">{currentQuestionIndex + (isAnswered ? 1 : 0)}</span>
        </div>
      </div>
    );
  }

  // Results view
  if (showResults && activeQuiz) {
    const totalCorrect = correctCount;
    const passed = totalCorrect >= 6;

    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 sm:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', bounce: 0.4 }}
          className="glass-panel rounded-2xl p-10 max-w-lg w-full text-center border border-white/10"
        >
          {/* Result icon */}
          <div className="text-7xl mb-4">
            {passed ? '🏆' : '😔'}
          </div>

          <h2 className="text-3xl font-bold mb-2">
            {passed ? 'Tabriklaymiz!' : 'Qayta urinib ko\'ring!'}
          </h2>

          <p className="text-gray-400 mb-6 text-lg">
            {activeQuiz.nameUz}
          </p>

          {/* Score */}
          <div className={`inline-block px-6 py-3 rounded-xl text-2xl font-bold mb-6 ${passed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
            {totalCorrect} / {activeQuiz.questions.length} to'g'ri
          </div>

          {/* Reward */}
          {passed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-6"
            >
              <div className="px-6 py-3 rounded-xl bg-purple-500/20 border border-purple-500/40">
                <span className="text-purple-300 font-bold text-xl">⚡ +{activeQuiz.reward} FC Points qo'shildi!</span>
              </div>
            </motion.div>
          )}

          {!passed && (
            <p className="text-amber-400 text-sm mb-6">
              FC Points olish uchun kamida 6/10 to'g'ri javob kerak
            </p>
          )}

          <div className="flex gap-4 justify-center">
            <button
              onClick={exitQuiz}
              className="glass-button px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              ← Orqaga
            </button>
            <button
              onClick={() => startQuiz(activeQuiz)}
              className={`px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r ${getDifficultyColor(activeQuiz.difficulty)} hover:opacity-90 transition-opacity`}
            >
              Qayta urinish
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Main level selection view
  return (
    <div className="min-h-[80vh] p-4 sm:p-8">
      {/* Header */}
      <div className="text-center mb-10">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent"
        >
          📦 Paketlar
        </motion.h1>
        <p className="text-gray-400 text-lg">Testlarni yechib FC Points ishlab toping!</p>
        <div className="flex items-center justify-center gap-2 mt-4 bg-premium-darker/80 px-5 py-2.5 rounded-full border border-purple-500/30 inline-flex">
          <span className="text-purple-400 font-bold text-xl">⚡ {fcPoints}</span>
          <span className="text-gray-400">FC Points</span>
        </div>
      </div>

      {/* Quiz Level Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {QUIZ_LEVELS.map((level, index) => {
          return (
            <motion.div
              key={level.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className={`glass-panel rounded-2xl overflow-hidden border ${getDifficultyBorder(level.difficulty)} hover:scale-[1.03] transition-transform duration-300 cursor-pointer group`}
              style={{ boxShadow: getDifficultyGlow(level.difficulty) }}
              onClick={() => startQuiz(level)}
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-r ${getDifficultyColor(level.difficulty)} p-6 relative overflow-hidden`}>
                {/* Decorative circles */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full" />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/5 rounded-full" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-3xl">
                      {'⭐'.repeat(level.stars)}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {level.nameUz}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gray-300">
                    <span className="text-lg">📝</span>
                    <span>{level.questions.length} savol</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-purple-400 font-bold text-lg">⚡ +{level.reward}</span>
                    <span className="text-gray-500 text-sm">FC Points</span>
                  </div>
                </div>

                <div className="text-sm text-gray-500 mb-4">
                  Kamida 6/10 to'g'ri javob kerak
                </div>

                <button
                  className={`w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r ${getDifficultyColor(level.difficulty)} group-hover:opacity-90 transition-opacity text-lg`}
                >
                  🚀 Boshlash
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Info */}
      <div className="text-center mt-10 text-gray-500 text-sm max-w-lg mx-auto">
        <p>💡 FC Points faqat ruletka uchun ishlatiladi. Har bir spin uchun 1 FC Point kerak bo'ladi.</p>
      </div>
    </div>
  );
};
