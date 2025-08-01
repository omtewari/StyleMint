import users from './data/users.json' assert { type: 'json' };

export const authMiddleware = (req, res, next) => {
    const userId = req.headers['userid'];
    const user = users.find(u => u.id === Number(userId));

    if (!user) {
        return res.status(401).json({ message: "Unauthorized: Invalid User" });
    }

    req.user = user;
    next();
};