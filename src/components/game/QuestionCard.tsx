'use client';

import { motion, AnimatePresence } from 'framer-motion';
import ArcadeButton from '@/components/ui/ArcadeButton';
import type { GameQuestion } from '@/types/game';

interface QuestionCardProps {
    question: GameQuestion;
    selectedAnswer: string | null;
    correctAnswer?: string | null; // Shown during feedback phase
    onSelectAnswer: (answer: string) => void;
    disabled?: boolean;
}

export default function QuestionCard({
    question,
    selectedAnswer,
    correctAnswer,
    onSelectAnswer,
    disabled = false,
}: QuestionCardProps) {
    const showFeedback = correctAnswer !== undefined && correctAnswer !== null;

    const getChoiceVariant = (choice: string) => {
        if (!showFeedback) {
            return choice === selectedAnswer ? 'primary' : 'ghost';
        }
        if (choice === correctAnswer) return 'success';
        if (choice === selectedAnswer && choice !== correctAnswer) return 'danger';
        return 'ghost';
    };

    const getChoiceAnimation = (choice: string) => {
        if (!showFeedback) return {};
        if (choice === correctAnswer) {
            return { scale: [1, 1.05, 1], transition: { duration: 0.3 } };
        }
        if (choice === selectedAnswer && choice !== correctAnswer) {
            return { x: [0, -5, 5, -5, 5, 0], transition: { duration: 0.4 } };
        }
        return {};
    };

    return (
        <motion.div
            className="w-full max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
        >
            {/* Question prompt */}
            <div className="text-center mb-8">
                {question.type === 'flags' && question.imageUrl && (
                    <div className="text-7xl mb-4">{question.prompt}</div>
                )}
                <h2 className="text-xl md:text-2xl font-display font-bold text-white">
                    {question.type === 'flags' ? 'Which country does this flag belong to?' :
                        question.type === 'capitals' ? question.prompt :
                            'Pin the location on the map'}
                </h2>
                {question.type === 'flags' && (
                    <div className="text-8xl mt-6 mb-2 filter drop-shadow-lg">
                        {question.prompt}
                    </div>
                )}
                {question.type === 'capitals' && (
                    <p className="text-white/60 mt-2 text-lg">{question.prompt}</p>
                )}
            </div>

            {/* Answer choices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <AnimatePresence mode="wait">
                    {question.choices.map((choice, index) => (
                        <motion.div
                            key={choice}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            animate={{ opacity: 1, x: 0, ...getChoiceAnimation(choice) }}
                            transition={{ delay: index * 0.08, duration: 0.3 }}
                        >
                            <ArcadeButton
                                variant={getChoiceVariant(choice)}
                                size="lg"
                                fullWidth
                                disabled={disabled || showFeedback}
                                onClick={() => onSelectAnswer(choice)}
                                className="text-left justify-start"
                            >
                                <span className="mr-3 text-white/40 font-mono">
                                    {String.fromCharCode(65 + index)}
                                </span>
                                {choice}
                            </ArcadeButton>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Feedback overlay */}
            <AnimatePresence>
                {showFeedback && selectedAnswer && (
                    <motion.div
                        className="mt-6 text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        {selectedAnswer === correctAnswer ? (
                            <div className="text-neon-green font-display text-xl font-bold">
                                ✓ Correct!
                            </div>
                        ) : (
                            <div className="text-neon-red font-display text-xl font-bold">
                                ✗ Wrong! Answer: {correctAnswer}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
