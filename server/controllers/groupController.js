const Group = require('../models/Group');
const User = require('../models/User');
const { v4: uuidv4 } = require('uuid');

exports.createGroup = async (req, res) => {
    const { name, description } = req.body;

    try {
        const inviteCode = uuidv4().slice(0, 8); // Simple unique code

        const newGroup = new Group({
            name,
            description,
            inviteCode,
            members: [req.user.id],
            createdBy: req.user.id,
        });

        const group = await newGroup.save();

        res.json(group);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.joinGroup = async (req, res) => {
    const { inviteCode } = req.body;

    try {
        const group = await Group.findOne({ inviteCode });

        if (!group) {
            return res.status(404).json({ msg: 'Group not found' });
        }

        if (group.members.includes(req.user.id)) {
            return res.status(400).json({ msg: 'Already a member of this group' });
        }

        group.members.push(req.user.id);
        await group.save();

        res.json(group);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getUserGroups = async (req, res) => {
    try {
        const groups = await Group.find({ members: req.user.id }).sort({ createdAt: -1 });
        res.json(groups);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getGroupById = async (req, res) => {
    try {
        const group = await Group.findById(req.params.id).populate('members', 'username email');

        if (!group) {
            return res.status(404).json({ msg: 'Group not found' });
        }

        // Check if user is a member
        if (!group.members.some(member => member._id.toString() === req.user.id)) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        res.json(group);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
