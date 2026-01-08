"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gender = exports.PaymentStatus = exports.AppointmentStatus = exports.Role = void 0;
var Role;
(function (Role) {
    Role["ADMIN"] = "ROLE_ADMIN";
    Role["DOCTOR"] = "ROLE_DOCTOR";
    Role["RECEPTIONIST"] = "ROLE_RECEPTIONIST";
    Role["PATIENT"] = "ROLE_PATIENT";
})(Role || (exports.Role = Role = {}));
var AppointmentStatus;
(function (AppointmentStatus) {
    AppointmentStatus["PENDING"] = "PENDING";
    AppointmentStatus["CONFIRMED"] = "CONFIRMED";
    AppointmentStatus["CANCELLED"] = "CANCELLED";
    AppointmentStatus["COMPLETED"] = "COMPLETED";
    AppointmentStatus["NOSHOW"] = "NOSHOW";
})(AppointmentStatus || (exports.AppointmentStatus = AppointmentStatus = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "PENDING";
    PaymentStatus["PAID"] = "PAID";
    PaymentStatus["PARTIALLY_PAID"] = "PARTIALLY_PAID";
    PaymentStatus["OVERDUE"] = "OVERDUE";
    PaymentStatus["CANCELLED"] = "CANCELLED";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var Gender;
(function (Gender) {
    Gender["MALE"] = "MALE";
    Gender["FEMALE"] = "FEMALE";
    Gender["OTHER"] = "OTHER";
})(Gender || (exports.Gender = Gender = {}));
