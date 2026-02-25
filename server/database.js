
const util = require("util");
// NeDB relies on deprecated util functions removed in Node‑20+.
if (!util.isDate) util.isDate = d => d instanceof Date;
if (!util.isArray) util.isArray = Array.isArray;
if (!util.isRegExp) util.isRegExp = r => r instanceof RegExp;

const Datastore = require("nedb");
const path = require("path");

const tasks = new Datastore({
    filename: path.join(__dirname, "data", "tasks.db"),
    autoload: true,
    timestampData: true, // auto-adds createdAt & updatedAt
});

module.exports = { tasks };