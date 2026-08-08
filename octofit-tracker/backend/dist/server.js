"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = __importDefault(require("./routes"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/octofit_db';
// Codespaces-aware API URL support
const CODESPACE_NAME = process.env.CODESPACE_NAME;
const codespaceApiUrl = CODESPACE_NAME ? `https://${CODESPACE_NAME}-8000.app.github.dev` : `http://localhost:${PORT}`;
const computedApiUrl = process.env.API_URL || codespaceApiUrl;
process.env.API_URL = computedApiUrl;
app.use(express_1.default.json());
const allowedOrigins = [computedApiUrl, `http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`];
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        if (!origin)
            return callback(null, true);
        if (allowedOrigins.includes(origin))
            return callback(null, true);
        return callback(new Error('CORS not allowed'));
    },
    credentials: true
}));
app.get('/', (req, res) => {
    res.send('OctoFit Tracker API');
});
app.use('/api', routes_1.default);
mongoose_1.default.connect(MONGO_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error', err));
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API URL: ${computedApiUrl}`);
});
