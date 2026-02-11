const Quiz = require('../models/Quiz');
const Group = require('../models/Group');

exports.createQuiz = async (req, res) => {
    const { title, groupId, questions } = req.body;

    try {
        const group = await Group.findById(groupId);
        if (!group) {
            return res.status(404).json({ msg: 'Group not found' });
        }

        if (!group.members.includes(req.user.id)) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const newQuiz = new Quiz({
            title,
            group: groupId,
            questions,
        });

        const quiz = await newQuiz.save();
        res.json(quiz);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getGroupQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz.find({ group: req.params.groupId }).sort({ createdAt: -1 });
        res.json(quizzes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) return res.status(404).json({ msg: 'Quiz not found' });
        res.json(quiz);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.submitScore = async (req, res) => {
    const { score } = req.body;

    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) return res.status(404).json({ msg: 'Quiz not found' });

        const newScore = {
            user: req.user.id,
            score,
        };

        quiz.scores.unshift(newScore);
        await quiz.save();

        res.json(quiz.scores);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
