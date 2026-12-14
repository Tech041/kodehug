"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashRefreshToken = hashRefreshToken;
exports.findUserByEmail = findUserByEmail;
exports.findUserById = findUserById;
exports.findUserWithPassword = findUserWithPassword;
exports.findUserForRefresh = findUserForRefresh;
exports.listUsers = listUsers;
exports.saveRefreshToken = saveRefreshToken;
exports.clearRefreshToken = clearRefreshToken;
exports.updateUserApproval = updateUserApproval;
exports.createUser = createUser;
const node_crypto_1 = require("node:crypto");
const auth_model_1 = require("./auth.model");
function hashRefreshToken(token) {
    return (0, node_crypto_1.createHash)("sha256").update(token).digest("hex");
}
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
    return auth_model_1.User.updateOne({ _id: userId }, { $set: { refreshToken: hashRefreshToken(token) } });
}
async function clearRefreshToken(token) {
    return auth_model_1.User.updateOne({
        $or: [
            { refreshToken: hashRefreshToken(token) },
            { refreshToken: token },
        ],
    }, { $set: { refreshToken: null } });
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
