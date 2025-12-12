import Tutorial from '../models/Tutorial.js';

export const getTutorials = async (req, res) => {
    try {
        const tutorials = await Tutorial.find();
        res.json(tutorials);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const createTutorial = async (req, res) => {
    try {
        const tutorial = await Tutorial.create(req.body);
        res.status(201).json(tutorial);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
