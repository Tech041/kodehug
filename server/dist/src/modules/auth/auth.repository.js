"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findUserByEmail = findUserByEmail;
exports.findUserById = findUserById;
exports.findUserWithPassword = findUserWithPassword;
exports.createUser = createUser;
const auth_model_1 = require("./auth.model");
function findUserByEmail(email) {
    return auth_model_1.User.findOne({ email }).select("_id").lean();
}
function findUserById(id) {
    return auth_model_1.User.findById(id).select("_id username email role").lean();
}
function findUserWithPassword(email) {
    return auth_model_1.User.findOne({ email }).select("+password");
}
async function createUser(input) {
    const user = new auth_model_1.User(input);
    return user.save();
}
