const Resource = require('../models/Resource');
const Group = require('../models/Group');

exports.addResource = async (req, res) => {
    const { filename, url, groupId } = req.body;

    try {
        const group = await Group.findById(groupId);
        if (!group) {
            return res.status(404).json({ msg: 'Group not found' });
        }

        // Check if user is member
        if (!group.members.includes(req.user.id)) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const newResource = new Resource({
            filename,
            url,
            uploader: req.user.id,
            group: groupId,
        });

        const resource = await newResource.save();
        res.json(resource);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getGroupResources = async (req, res) => {
    try {
        const group = await Group.findById(req.params.groupId);
        if (!group) {
            return res.status(404).json({ msg: 'Group not found' });
        }

        if (!group.members.includes(req.user.id)) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const resources = await Resource.find({ group: req.params.groupId })
            .populate('uploader', 'username')
            .sort({ createdAt: -1 });

        res.json(resources);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
