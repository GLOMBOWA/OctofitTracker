"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const activity_1 = __importDefault(require("../models/activity"));
const router = (0, express_1.Router)();
router.get('/', async (req, res) => {
    const activities = await activity_1.default.find().populate('user');
    res.json({ activities });
});
router.post('/', async (req, res) => {
    const payload = req.body;
    const created = await activity_1.default.create(payload);
    res.status(201).json({ message: 'Activity logged', activity: created });
});
exports.default = router;
