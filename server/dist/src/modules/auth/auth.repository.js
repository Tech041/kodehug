"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.findUserByEmail = findUserByEmail;
exports.findUserById = findUserById;
exports.findUserWithPassword = findUserWithPassword;
exports.findUserForRefresh = findUserForRefresh;
exports.listUsers = listUsers;
exports.saveRefreshToken = saveRefreshToken;
exports.clearRefreshToken = clearRefreshToken;
exports.updateUserApproval = updateUserApproval;
exports.createUser = createUser;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const auth_model_1 = require("./auth.model");
function findUserByEmail(email) {
    return auth_model_1.User.findOne({ email }).select("_id").lean();
}
function findUserById(id) {
    return auth_model_1.User.findById(id)
        .select("_id username email role isApproved")
        .lean();
}
function findUserWithPassword(email) {
    return auth_model_1.User.findOne({ email }).select("+password");
}
function findUserForRefresh(id) {
    return auth_model_1.User.findById(id)
        .select("_id username email role isApproved +refreshToken")
        .lean();
}
function listUsers() {
    return auth_model_1.User.find()
        .select("_id username email role isApproved")
        .sort({ username: 1 })
        .lean();
}
async function saveRefreshToken(userId, token) {
    const tokenHash = await bcryptjs_1.default.hash(token, 10);
    return auth_model_1.User.updateOne({ _id: userId }, { $set: { refreshToken: tokenHash } });
}
async function clearRefreshToken(userId) {
    return auth_model_1.User.updateOne({ _id: userId }, { $set: { refreshToken: null } });
}
async function updateUserApproval(id, isApproved) {
    return auth_model_1.User.findByIdAndUpdate(id, { $set: { isApproved } }, { new: true, runValidators: true })
        .select("_id username email role isApproved")
        .lean();
}
async function createUser(input) {
    const user = new auth_model_1.User(input);
    return user.save();
}
