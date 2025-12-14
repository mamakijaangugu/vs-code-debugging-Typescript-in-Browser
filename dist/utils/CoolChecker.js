"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoolChecker = void 0;
var crypto_1 = require("crypto");
var BaseClass = /** @class */ (function () {
    function BaseClass() {
    }
    return BaseClass;
}());
var CoolChecker = /** @class */ (function (_super) {
    __extends(CoolChecker, _super);
    function CoolChecker() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    CoolChecker.prototype.generateId = function () {
        var id = (0, crypto_1.randomUUID)();
        return id;
    };
    return CoolChecker;
}(BaseClass));
exports.CoolChecker = CoolChecker;
//# sourceMappingURL=CoolChecker.js.map