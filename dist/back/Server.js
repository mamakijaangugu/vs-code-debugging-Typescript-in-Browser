"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var http_1 = require("http");
var CoolChecker_js_1 = require("../utils/CoolChecker.js");
var hostname = 'localhost';
var port = 8080;
var checker = new CoolChecker_js_1.CoolChecker();
var server = (0, http_1.createServer)(function (req, res) {
    console.log("Got connection from ".concat(req.url));
    res.statusCode = 200;
    res.end('Hello from dump server!\n');
    checker.generateId();
});
server.listen(port, function () {
    console.log("Server running at http://".concat(hostname, ":").concat(port, "/"));
});
//# sourceMappingURL=Server.js.map