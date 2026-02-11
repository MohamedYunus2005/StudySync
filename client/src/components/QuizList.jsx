import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { CheckCircle, XCircle, ArrowLeft, Award, HelpCircle } from 'lucide-react';

const QuizList = ({ groupId }) => {
    const [quizzes, setQuizzes] = useState([]);

    // Modes: 'list', 'create', 'taking', 'result'
    const [mode, setMode] = useState('list');

    // Creation State
    const [newQuiz, setNewQuiz] = useState({ title: '', questions: [] });
    const [tempQuestion, setTempQuestion] = useState({ questionText: '', options: ['', '', '', ''], correctOption: 0 });

    // Taking/Result State
    const [selectedQuiz, setSelectedQuiz] = useState(null);
    const [userAnswers, setUserAnswers] = useState({}); // { questionIdx: optionIdx }
    const [score, setScore] = useState(0);

    useEffect(() => {
        fetchQuizzes();
    }, [groupId]);

    const fetchQuizzes = async () => {
        try {
            const res = await api.get(`/quizzes/group/${groupId}`);
            setQuizzes(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    // --- Creation Handlers ---
    const addQuestion = () => {
        setNewQuiz({ ...newQuiz, questions: [...newQuiz.questions, tempQuestion] });
        setTempQuestion({ questionText: '', options: ['', '', '', ''], correctOption: 0 });
    };

    const handleCreate = async () => {
        try {
            await api.post('/quizzes', { ...newQuiz, groupId });
            setMode('list');
            setNewQuiz({ title: '', questions: [] });
            fetchQuizzes();
        } catch (err) {
            console.error(err);
        }
    };

    // --- Taking Handlers ---
    const startQuiz = (quiz) => {
        setSelectedQuiz(quiz);
        setUserAnswers({});
        setScore(0);
        setMode('taking');
    };

    const handleAnswer = (qIdx, oIdx) => {
        setUserAnswers(prev => ({
            ...prev,
            [qIdx]: oIdx
        }));
    };

    const submitQuiz = () => {
        let calcScore = 0;
        selectedQuiz.questions.forEach((q, idx) => {
            if (userAnswers[idx] === q.correctOption) {
                calcScore++;
            }
        });
        setScore(calcScore);
        setMode('result');
        // Future: Save score to backend here
    };

    const goBack = () => {
        setMode('list');
        setSelectedQuiz(null);
        setUserAnswers({});
    };

    // --- Renderers ---

    if (mode === 'create') {
        return (
            <div className="glass-panel p-6 rounded-xl shadow-lg mt-6 animate-in fade-in slide-in-from-right-4">
                <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                    <h3 className="text-xl font-bold text-slate-100">Create New Quiz</h3>
                    <button onClick={() => setMode('list')} className="text-slate-400 hover:text-white transition-colors">
                        Cancel
                    </button>
                </div>

                <input
                    type="text"
                    placeholder="Quiz Title"
                    value={newQuiz.title}
                    onChange={(e) => setNewQuiz({ ...newQuiz, title: e.target.value })}
                    className="w-full p-3 mb-6 input-dark rounded-lg focus:ring-2 focus:ring-sky-500 text-lg font-medium"
                />

                <div className="mb-6 p-6 border border-white/10 bg-slate-950/30 rounded-xl">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-sm font-bold text-slate-300">Question {newQuiz.questions.length + 1}</p>
                    </div>

                    <input
                        type="text"
                        placeholder="Enter your question here..."
                        value={tempQuestion.questionText}
                        onChange={(e) => setTempQuestion({ ...tempQuestion, questionText: e.target.value })}
                        className="w-full p-3 mb-4 input-dark rounded-lg focus:ring-1 focus:ring-sky-500"
                    />

                    <div className="space-y-3">
                        {tempQuestion.options.map((opt, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${tempQuestion.correctOption === idx ? 'border-emerald-500 bg-emerald-500/20 text-emerald-500' : 'border-slate-600 text-slate-600'}`}>
                                    <span className="text-xs font-bold">{String.fromCharCode(65 + idx)}</span>
                                </div>
                                <input
                                    type="text"
                                    placeholder={`Option ${idx + 1}`}
                                    value={opt}
                                    onChange={(e) => {
                                        const newOpts = [...tempQuestion.options];
                                        newOpts[idx] = e.target.value;
                                        setTempQuestion({ ...tempQuestion, options: newOpts });
                                    }}
                                    className="flex-1 p-2 input-dark rounded-lg text-sm bg-slate-800/50"
                                />
                                <input
                                    type="radio"
                                    name="correctOption"
                                    checked={tempQuestion.correctOption === idx}
                                    onChange={() => setTempQuestion({ ...tempQuestion, correctOption: idx })}
                                    className="accent-emerald-500 w-4 h-4 cursor-pointer"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 flex justify-end">
                        <button
                            onClick={addQuestion}
                            disabled={!tempQuestion.questionText}
                            className="px-4 py-2 bg-slate-800 text-slate-200 rounded-lg hover:bg-slate-700 text-sm border border-white/10 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Add Question to Quiz
                        </button>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                    <span className="text-slate-400 text-sm">{newQuiz.questions.length} questions added</span>
                    <button
                        onClick={handleCreate}
                        disabled={newQuiz.questions.length === 0 || !newQuiz.title}
                        className="px-8 py-3 bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold rounded-lg hover:from-sky-500 hover:to-indigo-500 shadow-lg shadow-sky-900/40 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Publish Quiz
                    </button>
                </div>
            </div>
        );
    }

    if (mode === 'taking' && selectedQuiz) {
        return (
            <div className="glass-panel p-6 rounded-xl shadow-lg mt-6 animate-in fade-in zoom-in-95">
                <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                    <button onClick={goBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5 text-slate-400" />
                    </button>
                    <div>
                        <h3 className="text-xl font-bold text-slate-100">{selectedQuiz.title}</h3>
                        <p className="text-sm text-slate-400">{selectedQuiz.questions.length} Questions</p>
                    </div>
                </div>

                <div className="space-y-8">
                    {selectedQuiz.questions.map((q, qIdx) => (
                        <div key={qIdx} className="bg-slate-950/30 p-6 rounded-xl border border-white/5">
                            <h4 className="text-lg font-medium text-slate-200 mb-4 flex gap-3">
                                <span className="text-sky-500 font-bold">{qIdx + 1}.</span>
                                {q.questionText}
                            </h4>
                            <div className="space-y-3 pl-4">
                                {q.options.map((opt, oIdx) => (
                                    <label key={oIdx} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${userAnswers[qIdx] === oIdx ? 'border-sky-500 bg-sky-500' : 'border-slate-600 group-hover:border-slate-400'}`}>
                                            {userAnswers[qIdx] === oIdx && <div className="w-2 h-2 bg-white rounded-full" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name={`q-${qIdx}`}
                                            className="hidden"
                                            onChange={() => handleAnswer(qIdx, oIdx)}
                                            checked={userAnswers[qIdx] === oIdx}
                                        />
                                        <span className={`text-sm ${userAnswers[qIdx] === oIdx ? 'text-sky-100' : 'text-slate-400 group-hover:text-slate-300'}`}>{opt}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={submitQuiz}
                        className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-lg hover:from-emerald-500 hover:to-teal-500 shadow-lg shadow-emerald-900/40 transition transform hover:-translate-y-0.5"
                    >
                        Submit Answers
                    </button>
                </div>
            </div>
        );
    }

    if (mode === 'result' && selectedQuiz) {
        const percentage = Math.round((score / selectedQuiz.questions.length) * 100);

        return (
            <div className="glass-panel p-8 rounded-xl shadow-lg mt-6 animate-in fade-in zoom-in-95 text-center">
                <div className="mb-8">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl shadow-orange-900/40 mb-4">
                        <Award className="w-12 h-12 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h2>
                    <p className="text-slate-400">You scored</p>
                    <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400 my-2">
                        {score} / {selectedQuiz.questions.length}
                    </div>
                    <p className="text-lg text-slate-300 font-medium">{percentage}% Correct</p>
                </div>

                <div className="text-left space-y-6 max-w-2xl mx-auto border-t border-white/10 pt-8">
                    <h3 className="text-xl font-bold text-slate-200 mb-4">Review Answers</h3>
                    {selectedQuiz.questions.map((q, qIdx) => {
                        const isCorrect = userAnswers[qIdx] === q.correctOption;
                        return (
                            <div key={qIdx} className={`p-4 rounded-xl border ${isCorrect ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
                                <h4 className="font-medium text-slate-200 flex justify-between">
                                    <span>{qIdx + 1}. {q.questionText}</span>
                                    {isCorrect ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-red-500" />}
                                </h4>
                                <div className="mt-2 text-sm pl-4 border-l-2 border-slate-700 ml-1">
                                    <p className="text-slate-400">Your Answer: <span className={isCorrect ? 'text-emerald-400' : 'text-red-400'}>{q.options[userAnswers[qIdx]] || 'Not Answered'}</span></p>
                                    {!isCorrect && <p className="text-emerald-400 mt-1">Correct Answer: {q.options[q.correctOption]}</p>}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <button
                    onClick={goBack}
                    className="mt-10 px-8 py-3 bg-slate-800 text-white font-bold rounded-lg hover:bg-slate-700 border border-white/10 transition"
                >
                    Back to Quiz List
                </button>
            </div>
        );
    }

    // Default: List View
    return (
        <div className="glass-panel p-6 rounded-xl shadow-lg mt-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6 shrink-0">
                <div>
                    <h3 className="text-xl font-bold text-slate-100">Quizzes</h3>
                    <p className="text-sm text-slate-400">Test your knowledge</p>
                </div>
                <button
                    onClick={() => setMode('create')}
                    className="px-4 py-2 bg-sky-600/20 text-sky-400 border border-sky-500/30 rounded-lg hover:bg-sky-600/30 transition text-sm font-medium"
                >
                    + Create Quiz
                </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <ul className="space-y-3">
                    {quizzes.map((quiz) => (
                        <li
                            key={quiz._id}
                            onClick={() => startQuiz(quiz)}
                            className="group p-4 border border-white/5 rounded-xl bg-slate-800/30 hover:bg-slate-800/60 hover:border-sky-500/30 cursor-pointer transition-all duration-200 flex justify-between items-center"
                        >
                            <div>
                                <h4 className="font-semibold text-slate-200 group-hover:text-sky-400 transition-colors">{quiz.title}</h4>
                                <div className="flex items-center gap-4 mt-1">
                                    <span className="text-xs text-slate-500 flex items-center gap-1">
                                        <HelpCircle className="w-3 h-3" />
                                        {quiz.questions.length} Questions
                                    </span>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-0 translate-x-2">
                                <ArrowLeft className="w-4 h-4 text-sky-400 rotate-180" />
                            </div>
                        </li>
                    ))}
                    {quizzes.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-48 text-slate-500">
                            <HelpCircle className="w-12 h-12 mb-3 opacity-20" />
                            <p>No quizzes available yet.</p>
                            <button onClick={() => setMode('create')} className="mt-2 text-sky-500 text-sm hover:underline">Be the first to create one!</button>
                        </div>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default QuizList;
