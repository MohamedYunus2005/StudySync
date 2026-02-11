const Tutor = require('../models/Tutor');
const User = require('../models/User');

exports.createProfile = async (req, res) => {
    const { subjects, pricePerHour, availability } = req.body;

    try {
        let tutor = await Tutor.findOne({ user: req.user.id });

        if (tutor) {
            // Update
            tutor.subjects = subjects;
            tutor.pricePerHour = pricePerHour;
            tutor.availability = availability;
        } else {
            // Create
            tutor = new Tutor({
                user: req.user.id,
                subjects,
                pricePerHour,
                availability,
            });
        }

        await tutor.save();
        res.json(tutor);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getAllTutors = async (req, res) => {
    try {
        const tutors = await Tutor.find().populate('user', 'username email');
        res.json(tutors);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.bookTutor = async (req, res) => {
    const { tutorId, date } = req.body;

    try {
        const tutor = await Tutor.findById(tutorId);
        if (!tutor) return res.status(404).json({ msg: 'Tutor not found' });

        // Check availability (Mock: prevent if already booked same time)
        // Simple check: if any booking exists for that date (exact match for simplicity)
        const isBooked = tutor.bookings.some(booking => new Date(booking.date).getTime() === new Date(date).getTime());

        if (isBooked) {
            return res.status(400).json({ msg: 'Tutor already booked for this time' });
        }

        tutor.bookings.push({
            student: req.user.id,
            date,
        });

        await tutor.save();
        res.json(tutor);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
