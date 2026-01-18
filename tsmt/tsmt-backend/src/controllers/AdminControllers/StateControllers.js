// import State from '';
const State = require('../../models/AdminModels/StateModel')

exports.createState = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name || typeof name !== 'string') {
            return res.status(400).json({ message: 'State name is required and must be a string.' });
        }

        const newState = new State({ name });
        await newState.save();
        res.status(201).json(newState);
    } catch (err) {
        console.error('Error creating state:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * Controller to get all states
 */
exports.getAllStates = async (req, res) => {
    try {
        const states = await State.find({});
        res.status(200).json(states);
    } catch (err) {
        console.error('Error getting states:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * Controller to get a single state by ID
 */
exports.getStateById = async (req, res) => {
    try {
        const state = await State.findById(req.params.id);
        if (!state) {
            return res.status(404).json({ message: 'State not found' });
        }
        res.status(200).json(state);
    } catch (err) {
        console.error('Error getting state by ID:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * Controller to update a state's name
 */
exports.updateState = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name || typeof name !== 'string') {
            return res.status(400).json({ message: 'State name is required and must be a string.' });
        }

        const state = await State.findByIdAndUpdate(
            req.params.id,
            { name },
            { new: true, runValidators: true }
        );
        if (!state) {
            return res.status(404).json({ message: 'State not found' });
        }
        res.status(200).json(state);
    } catch (err) {
        console.error('Error updating state:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * Controller to delete a state
 */
exports.deleteState = async (req, res) => {
    try {
        const state = await State.findByIdAndDelete(req.params.id);
        if (!state) {
            return res.status(404).json({ message: 'State not found' });
        }
        res.status(200).json({ message: 'State deleted successfully' });
    } catch (err) {
        console.error('Error deleting state:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * Controller to add a city to a state
 */
exports.addCityToState = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name || typeof name !== 'string') {
            return res.status(400).json({ message: 'City name is required and must be a string.' });
        }

        const state = await State.findById(req.params.stateId);
        if (!state) {
            return res.status(404).json({ message: 'State not found' });
        }

        state.cities.push({ name });
        await state.save();
        res.status(201).json(state);
    } catch (err) {
        console.error('Error adding city:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * Controller to update a city's name within a state
 */
exports.updateCityInState = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name || typeof name !== 'string') {
            return res.status(400).json({ message: 'City name is required and must be a string.' });
        }

        const state = await State.findOneAndUpdate(
            { _id: req.params.stateId, 'cities._id': req.params.cityId },
            { $set: { 'cities.$.name': name } },
            { new: true, runValidators: true }
        );
        if (!state) {
            return res.status(404).json({ message: 'State or city not found' });
        }
        res.status(200).json(state);
    } catch (err) {
        console.error('Error updating city:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * Controller to delete a city from a state
 */
exports.deleteCityFromState = async (req, res) => {
    try {
        const state = await State.findByIdAndUpdate(
            req.params.stateId,
            { $pull: { cities: { _id: req.params.cityId } } },
            { new: true }
        );
        if (!state) {
            return res.status(404).json({ message: 'State or city not found' });
        }
        res.status(200).json({ message: 'City deleted successfully', state });
    } catch (err) {
        console.error('Error deleting city:', err);
        res.status(500).json({ message: 'Server Error' });
    }
};

