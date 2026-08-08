"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_1 = __importDefault(require("../models/user"));
const router = (0, express_1.Router)();
router.get('/', async (req, res) => {
    const users = await user_1.default.find().populate('team');
    res.json({ users });
});
router.post('/', async (req, res) => {
    const payload = req.body;
    const created = await user_1.default.create(payload);
    res.status(201).json({ message: 'User created', user: created });
});
exports.default = router;
