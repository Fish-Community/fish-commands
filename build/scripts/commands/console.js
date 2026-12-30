"use strict";
/*
Copyright © BalaM314, 2026. All Rights Reserved.
This file contains all the console commands, which can be run through the server console.
*/
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commands = void 0;
var api = __importStar(require("/api"));
var automod_1 = require("/automod");
var config_1 = require("/config");
var files_1 = require("/files");
var fjsContext = __importStar(require("/fjsContext"));
var commands_1 = require("/frameworks/commands");
var funcs_1 = require("/funcs");
var globals_1 = require("/globals");
var players_1 = require("/players");
var ranks_1 = require("/ranks");
var tilelog_1 = require("/tilelog");
var utils_1 = require("/utils");
exports.commands = (0, commands_1.consoleCommandList)({
    setrank: {
        args: ["player:player", "rank:rank"],
        description: "Set a player's rank.",
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var args = _b.args, outputSuccess = _b.outputSuccess, f = _b.f;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            if (args.rank == ranks_1.Rank.pi && !config_1.Mode.localDebug)
                                (0, commands_1.fail)(f(templateObject_1 || (templateObject_1 = __makeTemplateObject(["Rank ", " is immutable."], ["Rank ", " is immutable."])), args.rank));
                            if (args.player.immutable() && !config_1.Mode.localDebug)
                                (0, commands_1.fail)(f(templateObject_2 || (templateObject_2 = __makeTemplateObject(["Player ", " is immutable."], ["Player ", " is immutable."])), args.player));
                            return [4 /*yield*/, args.player.setRank(args.rank)];
                        case 1:
                            _c.sent();
                            (0, utils_1.logAction)("set rank to ".concat(args.rank.name, " for"), "console", args.player);
                            outputSuccess(f(templateObject_3 || (templateObject_3 = __makeTemplateObject(["Set rank of player ", " to ", ""], ["Set rank of player ", " to ", ""])), args.player, args.rank));
                            args.player.sendMessage("[royal]Your rank has been set to ".concat(args.rank.coloredName(), "."));
                            return [2 /*return*/];
                    }
                });
            });
        }
    },
    admin: {
        args: ["nothing:string?"],
        description: "Use the setrank command instead.",
        handler: function () {
            (0, commands_1.fail)("Use the \"setrank\" command instead. Hint: \"setrank player admin\"");
        }
    },
    setflag: {
        args: ["player:player", "flag:roleflag", "value:boolean"],
        description: "Set a player's role flags.",
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var args = _b.args, outputSuccess = _b.outputSuccess, f = _b.f;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0: return [4 /*yield*/, args.player.setFlag(args.flag, args.value)];
                        case 1:
                            _c.sent();
                            (0, utils_1.logAction)("set roleflag ".concat(args.flag.name, " to ").concat(args.value, " for"), "console", args.player);
                            outputSuccess(f(templateObject_4 || (templateObject_4 = __makeTemplateObject(["Set role flag ", " of player ", " to ", ""], ["Set role flag ", " of player ", " to ", ""])), args.flag, args.player, args.value));
                            return [2 /*return*/];
                    }
                });
            });
        }
    },
    savePlayers: {
        args: [],
        description: "Runs FishPlayer.save()",
        handler: function (_a) {
            var outputSuccess = _a.outputSuccess;
            players_1.FishPlayer.saveAll();
            outputSuccess("Successfully wrote fish player data.");
        }
    },
    info: {
        args: ["player:string"],
        description: "Find player info(s). Displays all names and ips of a player.",
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                function display(infoList) {
                    var e_2, _a;
                    var outputString = [""];
                    var _loop_1 = function (playerInfo, fishP) {
                        var flagsText = [
                            (fishP === null || fishP === void 0 ? void 0 : fishP.marked()) && (globals_1.maxTime - fishP.unmarkTime < 20000 ?
                                "&lris marked forever&fr"
                                : "&lris marked&fr until ".concat((0, utils_1.formatTimeRelative)(fishP.unmarkTime))),
                            (fishP === null || fishP === void 0 ? void 0 : fishP.muted()) && (globals_1.maxTime - fishP.unmuteTime < 20000 ?
                                "&lris muted forever&fr"
                                : "&lris muted&fr until ".concat((0, utils_1.formatTimeRelative)(fishP.unmuteTime))),
                            (fishP === null || fishP === void 0 ? void 0 : fishP.hasFlag("member")) && "&lmis member&fr",
                            (fishP === null || fishP === void 0 ? void 0 : fishP.autoflagged) && "&lris autoflagged&fr",
                            playerInfo.banned && "&bris UUID banned&fr",
                        ].filter(Boolean).join(", ");
                        var lastJoinedColor = (fishP === null || fishP === void 0 ? void 0 : fishP.lastJoined) && fishP.lastJoined !== -1 ? (function () {
                            var timeSinceLastJoin = (Date.now() - fishP.lastJoined) / 1000;
                            if (timeSinceLastJoin < 3600)
                                return "&br";
                            if (timeSinceLastJoin < 24 * 3600)
                                return "&by";
                            if (timeSinceLastJoin < 7 * 24 * 3600)
                                return "&lw";
                            return "&lk";
                        })() : "&fr";
                        outputString.push([
                            "".concat(lastJoinedColor, "Trace info for player &fr&y").concat(playerInfo.id, "&fr").concat(lastJoinedColor, " / &c\"").concat((0, funcs_1.escapeStringColorsServer)(Strings.stripColors(playerInfo.lastName)), "\" &lk(").concat((0, funcs_1.escapeStringColorsServer)(playerInfo.lastName), ")&fr"),
                            playerInfo.names.size > 1 && "all names used: ".concat(playerInfo.names.map(funcs_1.escapeStringColorsServer).map(function (n) { return "&c\"".concat(n, "\"&fr"); }).items.join(', ')),
                            "all IPs used: ".concat(playerInfo.ips.map(function (n) { return (n == playerInfo.lastIP ? '&c' : '&w') + n + '&fr'; }).items.join(", ")),
                            "joined &c".concat(playerInfo.timesJoined, "&fr times, kicked &c").concat(playerInfo.timesKicked, "&fr times"),
                            fishP && fishP.lastJoined !== -1 && "Last joined: ".concat((0, utils_1.formatTimeRelative)(fishP.lastJoined)),
                            fishP && fishP.firstJoined !== -1 && "First joined: ".concat((0, utils_1.formatTimeRelative)(fishP.firstJoined)),
                            fishP && "USID: &c".concat(fishP.usid, "&fr"),
                            fishP && fishP.rank !== ranks_1.Rank.player && "Rank: &c".concat(fishP.rank.name, "&fr"),
                            flagsText,
                        ].filter(Boolean).map(function (l, i) { return i == 0 ? l : '\t' + l; }).join("\n"));
                    };
                    try {
                        for (var infoList_1 = __values(infoList), infoList_1_1 = infoList_1.next(); !infoList_1_1.done; infoList_1_1 = infoList_1.next()) {
                            var _b = __read(infoList_1_1.value, 2), playerInfo = _b[0], fishP = _b[1];
                            _loop_1(playerInfo, fishP);
                        }
                    }
                    catch (e_2_1) { e_2 = { error: e_2_1 }; }
                    finally {
                        try {
                            if (infoList_1_1 && !infoList_1_1.done && (_a = infoList_1.return)) _a.call(infoList_1);
                        }
                        finally { if (e_2) throw e_2.error; }
                    }
                    output(outputString.join("\n"));
                }
                var infoList, playersToFetch, _c, _d, batch, e_1_1, err_1;
                var e_1, _e;
                var _this = this;
                var args = _b.args, output = _b.output, admins = _b.admins;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            infoList = admins.findByName(args.player)
                                .toSeq().toArray()
                                .map(function (p) { return [p, players_1.FishPlayer.getById(p.id)]; });
                            if (infoList.length == 0)
                                (0, commands_1.fail)("No players found.");
                            playersToFetch = infoList.filter(function (_a) {
                                var _b = __read(_a, 2), a = _b[0], b = _b[1];
                                return !b;
                            }).map(function (_a) {
                                var _b = __read(_a, 2), a = _b[0], b = _b[1];
                                return a;
                            });
                            if (!(playersToFetch.length == 0)) return [3 /*break*/, 1];
                            display(infoList);
                            return [3 /*break*/, 13];
                        case 1:
                            //Attempt to fetch data
                            //If there are too many players, give up
                            if (playersToFetch.length > 50)
                                display(infoList);
                            output("Fetching data...");
                            _f.label = 2;
                        case 2:
                            _f.trys.push([2, 11, , 12]);
                            _f.label = 3;
                        case 3:
                            _f.trys.push([3, 8, 9, 10]);
                            _c = __values((0, funcs_1.to2DArray)(playersToFetch, 10)), _d = _c.next();
                            _f.label = 4;
                        case 4:
                            if (!!_d.done) return [3 /*break*/, 7];
                            batch = _d.value;
                            return [4 /*yield*/, Promise.all(batch.map(function (info) { return __awaiter(_this, void 0, void 0, function () {
                                    var data, fishP;
                                    return __generator(this, function (_a) {
                                        switch (_a.label) {
                                            case 0: return [4 /*yield*/, api.getFishPlayerData(info.id)];
                                            case 1:
                                                data = _a.sent();
                                                if (data) {
                                                    fishP = players_1.FishPlayer.createFromInfo(info);
                                                    fishP.updateData(data);
                                                    players_1.FishPlayer.cachedPlayers[info.id] = fishP;
                                                }
                                                return [2 /*return*/];
                                        }
                                    });
                                }); }))];
                        case 5:
                            _f.sent();
                            _f.label = 6;
                        case 6:
                            _d = _c.next();
                            return [3 /*break*/, 4];
                        case 7: return [3 /*break*/, 10];
                        case 8:
                            e_1_1 = _f.sent();
                            e_1 = { error: e_1_1 };
                            return [3 /*break*/, 10];
                        case 9:
                            try {
                                if (_d && !_d.done && (_e = _c.return)) _e.call(_c);
                            }
                            finally { if (e_1) throw e_1.error; }
                            return [7 /*endfinally*/];
                        case 10: return [3 /*break*/, 12];
                        case 11:
                            err_1 = _f.sent();
                            Log.err(err_1);
                            return [3 /*break*/, 12];
                        case 12:
                            infoList = admins.findByName(args.player)
                                .toSeq().toArray()
                                .map(function (p) { return [p, players_1.FishPlayer.getById(p.id)]; });
                            display(infoList);
                            _f.label = 13;
                        case 13: return [2 /*return*/];
                    }
                });
            });
        }
    },
    infoonline: {
        args: ["player:string"],
        description: "Display information about an online player.",
        handler: function (_a) {
            var e_3, _b;
            var args = _a.args, output = _a.output, admins = _a.admins;
            var infoList = args.player == "*" ? players_1.FishPlayer.getAllOnline() : players_1.FishPlayer.getAllByName(args.player, false);
            if (infoList.length == 0)
                (0, commands_1.fail)("Nobody with that name could be found.");
            var outputString = [""];
            var _loop_2 = function (player) {
                var playerInfo = admins.getInfo(player.uuid);
                outputString.push("Info for player &c\"".concat(Strings.stripColors(player.name), "\" &lk(").concat(player.name, ")&fr\n\tUUID: &c\"").concat(playerInfo.id, "\"&fr\n\tUSID: &c").concat(player.usid ? "\"".concat(player.usid, "\"") : "unknown", "&fr\n\tall names used: ").concat(playerInfo.names.map(function (n) { return "&c\"".concat(n, "\"&fr"); }).items.join(', '), "\n\tall IPs used: ").concat(playerInfo.ips.map(function (n) { return (n == playerInfo.lastIP ? '&c' : '&w') + n + '&fr'; }).items.join(", "), "\n\tjoined &c").concat(playerInfo.timesJoined, "&fr times, kicked &c").concat(playerInfo.timesKicked, "&fr times\n\trank: &c").concat(player.rank.name, "&fr").concat((player.marked() ? ", &lris marked&fr" : "") + (player.muted() ? ", &lris muted&fr" : "") + (player.hasFlag("member") ? ", &lmis member&fr" : "") + (player.autoflagged ? ", &lris autoflagged&fr" : "")));
            };
            try {
                for (var infoList_2 = __values(infoList), infoList_2_1 = infoList_2.next(); !infoList_2_1.done; infoList_2_1 = infoList_2.next()) {
                    var player = infoList_2_1.value;
                    _loop_2(player);
                }
            }
            catch (e_3_1) { e_3 = { error: e_3_1 }; }
            finally {
                try {
                    if (infoList_2_1 && !infoList_2_1.done && (_b = infoList_2.return)) _b.call(infoList_2);
                }
                finally { if (e_3) throw e_3.error; }
            }
            output(outputString.join("\n"));
        }
    },
    unblacklist: {
        args: ["ip:string"],
        description: "Unblacklists an ip from the DOS blacklist.",
        handler: function (_a) {
            var args = _a.args, output = _a.output, admins = _a.admins;
            if (args.ip === '*') {
                var size = admins.dosBlacklist.size;
                if (size == 0)
                    (0, commands_1.fail)('DOS blacklist is already empty.');
                admins.dosBlacklist.clear();
                output("Cleared ".concat(size, " IPs from the DOS blacklist."));
            }
            else {
                if ((0, utils_1.unblacklist)(args.ip)) {
                    output("Removed ".concat(args.ip, " from the DOS blacklist."));
                }
                else
                    (0, commands_1.fail)("IP address ".concat(args.ip, " is not DOS blacklisted."));
            }
        }
    },
    blacklist: {
        args: ["verbose:boolean?"],
        description: "Allows you to view the DOS blacklist.",
        handler: function (_a) {
            var args = _a.args, output = _a.output, admins = _a.admins;
            var blacklist = admins.dosBlacklist;
            if (blacklist.isEmpty())
                (0, commands_1.fail)("The blacklist is empty");
            if (args.verbose) {
                var outputString_1 = ["DOS Blacklist:"];
                var missing_1 = 0;
                blacklist.each(function (ip) {
                    var info = admins.findByIP(ip);
                    if (info) {
                        outputString_1.push("IP: &c".concat(ip, "&fr UUID: &c\"").concat(info.id, "\"&fr Last name used: &c\"").concat((0, funcs_1.escapeStringColorsServer)(info.plainLastName()), "\"&fr"));
                    }
                    else
                        missing_1++;
                });
                output(outputString_1.join("\n"));
                output("".concat(blacklist.size, " blacklisted IPs. ").concat(missing_1, " not shown because no player info was found on this server. (Try other servers)"));
            }
            else {
                output(blacklist.toString());
                output("".concat(blacklist.size, " blacklisted IPs"));
            }
        }
    },
    whack: {
        args: ["target:string"],
        description: "Whacks (ipbans) a player.",
        handler: function (_a) {
            var args = _a.args, output = _a.output, outputFail = _a.outputFail, admins = _a.admins;
            var range;
            if (globals_1.ipPattern.test(args.target)) {
                //target is an ip
                api.ban({ ip: args.target });
                var info = admins.findByIP(args.target);
                if (info)
                    (0, utils_1.logAction)("whacked", "console", info);
                else
                    (0, utils_1.logAction)("console ip-whacked ".concat(args.target));
                if (admins.bannedIPs.contains(args.target)) {
                    output("IP &c\"".concat(args.target, "\"&fr is already banned. Ban was synced to other servers."));
                }
                else {
                    admins.banPlayerIP(args.target);
                    output("&lrIP &c\"".concat(args.target, "\"&lr was banned. Ban was synced to other servers."));
                }
            }
            else if ((range = (0, utils_1.getIPRange)(args.target)) != null) {
                if (admins.subnetBans.contains(boolf(function (ip) { return ip.replace(/\.$/, "") == range; }))) {
                    output("Subnet &c\"".concat(range, "\"&fr is already banned."));
                }
                else {
                    admins.subnetBans.add(range);
                    output("&lrIP range &c\"".concat(range, "\"&lr was banned. Subnet bans are not synced."));
                }
            }
            else if (globals_1.uuidPattern.test(args.target)) {
                var info = admins.getInfoOptional(args.target);
                if (info)
                    (0, utils_1.logAction)("whacked", "console", info);
                else
                    (0, utils_1.logAction)("console ip-whacked ".concat(args.target));
                if (admins.isIDBanned(args.target)) {
                    api.ban({ uuid: args.target });
                    output("UUID &c\"".concat(args.target, "\"&fr is already banned. Ban was synced to other servers."));
                }
                else {
                    admins.banPlayerID(args.target);
                    if (info) {
                        admins.bannedIPs.add(info.lastIP);
                        api.ban({ uuid: args.target, ip: info.lastIP });
                        output("&lrUUID &c\"".concat(args.target, "\" &lrwas banned. IP &c\"").concat(info.lastIP, "\"&lr was banned. Ban was synced to other servers."));
                    }
                    else {
                        api.ban({ uuid: args.target });
                        output("&lrUUID &c\"".concat(args.target, "\" &lrwas banned. Ban was synced to other servers. Warning: no stored info for this UUID, player may not exist. Unable to determine IP."));
                    }
                }
            }
            else {
                var player = players_1.FishPlayer.getOneMindustryPlayerByName(args.target);
                if (player === "none") {
                    outputFail("Could not find a player name matching &c\"".concat(args.target, "\""));
                }
                else if (player === "multiple") {
                    outputFail("Name &c\"".concat(args.target, "\"&fr could refer to more than one player."));
                }
                else {
                    if (player.admin)
                        (0, commands_1.fail)("Player &c\"".concat(player.name, "\"&fr is an admin, you probably don't want to ban them."));
                    var ip = player.ip();
                    var uuid = player.uuid();
                    admins.banPlayerID(uuid);
                    admins.banPlayerIP(ip);
                    (0, utils_1.logAction)("console whacked ".concat(Strings.stripColors(player.name), " (`").concat(uuid, "`/`").concat(ip, "`)"));
                    api.ban({ uuid: uuid, ip: ip });
                    output("&lrIP &c\"".concat(ip, "\"&lr was banned. UUID &c\"").concat(uuid, "\"&lr was banned. Ban was synced to other servers."));
                }
            }
            automod_1.Automod.setAutoflagTime(config_1.banAntiEvadeTime);
            (0, utils_1.updateBans)(function (player) { return "[scarlet]Player [yellow]".concat(player.name, "[scarlet] has been whacked."); });
        }
    },
    unwhack: {
        args: ["target:string"],
        description: "Unbans a player.",
        handler: function (_a) {
            var args = _a.args, output = _a.output, admins = _a.admins;
            var range;
            if (globals_1.ipPattern.test(args.target)) {
                //target is an ip
                if (automod_1.Automod.removePunishedIP(args.target)) {
                    output("Removed IP &c\"".concat(args.target, "\"&fr from the anti-evasion list."));
                }
                if (admins.kickedIPs.remove(args.target)) {
                    output("Removed temporary kick for IP &c\"".concat(args.target, "\"&fr."));
                }
                if (admins.isDosBlacklisted(args.target)) {
                    output("Removed IP &c\"".concat(args.target, "\"&fr from the DOS blacklist."));
                    (0, utils_1.unblacklist)(args.target);
                }
                output("Checking ban status...");
                api.getBanned({ ip: args.target }, function (banned) {
                    if (banned) {
                        api.unban({ ip: args.target });
                        (0, utils_1.logAction)("console unbanned ip `".concat(args.target, "`"));
                        output("IP &c\"".concat(args.target, "\"&fr has been globally unbanned."));
                    }
                    else {
                        output("IP &c\"".concat(args.target, "\"&fr is not globally banned."));
                    }
                    if (admins.bannedIPs.contains(args.target)) {
                        admins.bannedIPs.remove(args.target);
                        output("IP &c\"".concat(args.target, "\"&fr has been locally unbanned."));
                    }
                    else {
                        output("IP &c\"".concat(args.target, "\"&fr was not locally banned."));
                    }
                    var size = admins.subnetBans.size;
                    admins.subnetBans.removeAll(function (r) { return args.target.startsWith(r); });
                    if (admins.subnetBans.size < size) {
                        output("Unbanned IP ranges affecting this IP.");
                    }
                });
            }
            else if ((range = (0, utils_1.getIPRange)(args.target)) != null) {
                if (admins.subnetBans.remove(boolf(function (b) { return b.replace(/\.$/, ".") == range.replace(/\.$/, "."); }))) {
                    output("IP range &c\"".concat(range, "\"&fr was unbanned."));
                }
                else {
                    output("IP range &c\"".concat(range, "\"&fr was not banned."));
                }
            }
            else if (globals_1.uuidPattern.test(args.target)) {
                if (automod_1.Automod.removePunishedUUID(args.target)) {
                    output("Removed UUID &c\"".concat(args.target, "\"&fr from the anti-evasion list."));
                }
                output("Checking ban status...");
                var info_1 = admins.findByIP(args.target);
                api.getBanned({ uuid: args.target }, function (banned) {
                    if (banned) {
                        api.unban({ uuid: args.target });
                        (0, utils_1.logAction)("console unbanned uuid `".concat(args.target, "`"));
                        output("UUID &c\"".concat(args.target, "\"&fr has been globally unbanned."));
                    }
                    else {
                        output("UUID &c\"".concat(args.target, "\"&fr is not globally banned."));
                    }
                    if (admins.isIDBanned(args.target)) {
                        admins.unbanPlayerID(args.target);
                        output("UUID &c\"".concat(args.target, "\"&fr has been locally unbanned."));
                    }
                    else {
                        output("UUID &c\"".concat(args.target, "\"&fr was not locally banned."));
                    }
                    if (info_1) {
                        if (info_1.lastKicked > 0) {
                            info_1.lastKicked = 0;
                            output("Removed temporary kick for UUID &c\"".concat(args.target, "\"&fr."));
                        }
                        output("You may also want to consider unbanning the IP \"".concat(info_1.lastIP, "\"."));
                    }
                });
            }
            else {
                (0, commands_1.fail)("Cannot unban by name; please use the info or search commands to find the IP and UUID of the player you are looking for.");
            }
        }
    },
    ban: {
        args: ["any:string"],
        description: "Please use the whack command instead.",
        handler: function () {
            (0, commands_1.fail)("Use the whack command instead.");
        }
    },
    unban: {
        args: ["any:string"],
        description: "Please use the unwhack command instead.",
        handler: function () {
            (0, commands_1.fail)("Use the unwhack command instead.");
        }
    },
    "subnet-ban": {
        args: ["any:string?", "anyb:string?"],
        description: "Please use the whack and unwhack commands instead.",
        handler: function (_a) {
            var args = _a.args, output = _a.output, admins = _a.admins;
            if (args.any && args.any != "list")
                (0, commands_1.fail)("Use the whack and unwhack commands instead.");
            output("List of all subnet bans:");
            output(admins.subnetBans.toString("\n"));
        }
    },
    joinbell: {
        args: ["on:boolean?"],
        description: "Toggles the join bell function.",
        handler: function (_a) {
            var _b = _a.args.on, on = _b === void 0 ? !globals_1.fishState.joinBell : _b;
            globals_1.fishState.joinBell = on;
            if (!on)
                globals_1.fishState.joinBellName = null;
            if (globals_1.fishState.joinBell) {
                Log.info("Enabled sound on new player join. Run \"joinbell\" again to turn it off.");
            }
            else {
                Log.info("Disabled sound on new player join.");
            }
        }
    },
    joinbellname: {
        args: ["name:string?"],
        description: "Toggles the join bell on name function.",
        handler: function (_a) {
            var name = _a.args.name, outputSuccess = _a.outputSuccess, f = _a.f;
            if (!name) {
                if (!globals_1.fishState.joinBellName)
                    (0, commands_1.fail)("Sound on new player join is already disabled.");
                globals_1.fishState.joinBellName = null;
                outputSuccess("Disabled sound on new player joins.");
            }
            else {
                globals_1.fishState.joinBellName = name;
                outputSuccess(f(templateObject_5 || (templateObject_5 = __makeTemplateObject(["Enabled sound on new player joins with name ", "."], ["Enabled sound on new player joins with name ", "."])), name));
            }
        }
    },
    loadfishplayerdata: {
        args: ["areyousure:boolean", "fishplayerdata:string"],
        description: "Overwrites current fish player data.",
        handler: function (_a) {
            var args = _a.args, output = _a.output;
            if (args.areyousure) {
                var before = Object.keys(players_1.FishPlayer.cachedPlayers).length;
                players_1.FishPlayer.loadAll(args.fishplayerdata);
                output("Loaded fish player data. before:".concat(before, ", after:").concat(Object.keys(players_1.FishPlayer.cachedPlayers).length));
            }
        }
    },
    resetauth: {
        args: ["player:string"],
        description: "Removes the USID of the player provided, use this if they are getting kicked with the message \"Authorization failure!\". Specify \"last\" to use the last player that got kicked.",
        handler: function (_a) {
            var _b, _c;
            var args = _a.args, outputSuccess = _a.outputSuccess, outputFail = _a.outputFail, admins = _a.admins;
            var player = args.player == "last" ? ((_b = players_1.FishPlayer.lastAuthKicked) !== null && _b !== void 0 ? _b : (0, commands_1.fail)("Nobody has been kicked for authorization failure since the last restart.")) :
                (_c = players_1.FishPlayer.getById(args.player)) !== null && _c !== void 0 ? _c : (0, commands_1.fail)(admins.getInfoOptional(args.player)
                    ? "Player ".concat(args.player, " has joined the server, but their info was not cached, most likely because they have no rank, so there is no stored USID.")
                    : "Unknown player ".concat(args.player));
            if (player.ranksAtLeast("admin"))
                (0, commands_1.fail)("Please use the setusid command instead.");
            var oldusid = player.usid;
            player.usid = null;
            api.setFishPlayerData(player.getData(), 1, true).then(function () {
                outputSuccess("Removed the usid of player ".concat(player.name, "/").concat(player.uuid, " (was ").concat(oldusid, ")"));
            }).catch(function (err) {
                Log.err(err);
                outputFail("Failed to remove the usid, please try running the command again.");
            });
        }
    },
    setusid: {
        args: ["uuid:string", "usid:string"],
        description: "Sets the USID of a player.",
        handler: function (_a) {
            var _b;
            var args = _a.args, outputSuccess = _a.outputSuccess, outputFail = _a.outputFail, f = _a.f;
            if (args.usid.length !== 12)
                (0, commands_1.fail)("Invalid USID: should be 12 characters ending with an equal sign");
            var player = (_b = players_1.FishPlayer.getById(args.uuid)) !== null && _b !== void 0 ? _b : (0, commands_1.fail)("Unknown UUID ".concat(args.uuid));
            var oldusid = player.usid;
            player.usid = args.usid;
            api.setFishPlayerData(player.getData(), 1, true).then(function () {
                outputSuccess("Set the usid of player ".concat(player.name, "/").concat(player.uuid, " to ").concat(args.usid, " (was ").concat(oldusid, ")"));
            }).catch(function (err) {
                Log.err(err);
                outputFail("Failed to remove the usid, please try running the command again.");
            });
        }
    },
    clearallstoredusids: {
        args: ["areyousure:boolean?", "areyoureallysure:boolean?", "areyoureallyreallysure:boolean?"],
        description: "Removes every stored USID from the fish player data cache. Only use for server setup.",
        handler: function (_a) {
            var e_4, _b;
            var args = _a.args, output = _a.output;
            if (args.areyousure && args.areyoureallysure && args.areyoureallyreallysure) {
                var total = 0;
                try {
                    for (var _c = __values(Object.entries(players_1.FishPlayer.cachedPlayers)), _d = _c.next(); !_d.done; _d = _c.next()) {
                        var _e = __read(_d.value, 2), uuid = _e[0], fishP = _e[1];
                        if (fishP.usid != null) {
                            total++;
                            fishP.usid = null;
                        }
                    }
                }
                catch (e_4_1) { e_4 = { error: e_4_1 }; }
                finally {
                    try {
                        if (_d && !_d.done && (_b = _c.return)) _b.call(_c);
                    }
                    finally { if (e_4) throw e_4.error; }
                }
                players_1.FishPlayer.saveAll();
                output("Removed ".concat(total, " stored USIDs."));
            }
            else {
                output("Are you sure?!?!?!?!?!!");
            }
        }
    },
    update: {
        args: ["branch:string?"],
        description: "Updates the plugin.",
        handler: function (_a) {
            var args = _a.args, output = _a.output, outputSuccess = _a.outputSuccess, outputFail = _a.outputFail;
            if (config_1.Mode.localDebug)
                (0, commands_1.fail)("Cannot update in local debug mode.");
            output("Updating...");
            var path = (0, utils_1.fishCommandsRootDirPath)().toString();
            Threads.thread(function () {
                var _a, _b;
                try {
                    var initialVersion = OS.exec("git", "-C", path, "rev-parse", "HEAD");
                    var gitFetch = new ProcessBuilder("git", "-C", path, "fetch", "origin")
                        .redirectErrorStream(true)
                        .redirectOutput(ProcessBuilder.Redirect.INHERIT)
                        .start();
                    gitFetch.waitFor();
                    if (gitFetch.exitValue() == 0) {
                        outputSuccess("Fetched data, updating files...");
                    }
                    else {
                        outputFail("Update failed!");
                        return;
                    }
                    var newVersion = OS.exec("git", "-C", path, "rev-parse", "origin/".concat((_a = args.branch) !== null && _a !== void 0 ? _a : "master"));
                    if (initialVersion == newVersion) {
                        outputSuccess("Already up to date.");
                        return;
                    }
                    var gitCheckout = new ProcessBuilder("git", "-C", path, "checkout", "-q", "-f", "origin/".concat((_b = args.branch) !== null && _b !== void 0 ? _b : "master"))
                        .redirectErrorStream(true)
                        .redirectOutput(ProcessBuilder.Redirect.INHERIT)
                        .start();
                    gitCheckout.waitFor();
                    if (gitCheckout.exitValue() == 0) {
                        outputSuccess("Updated successfully from ".concat(initialVersion, " to ").concat(newVersion, ". Restart to apply changes."));
                    }
                    else {
                        outputFail("Update failed!");
                        return;
                    }
                }
                catch (err) {
                    Log.err(err);
                    outputFail("Update failed!");
                }
            });
        }
    },
    restart: {
        args: ["time:number?"],
        description: "Restarts the server.",
        handler: function (_a) {
            var _b;
            var time = _a.args.time;
            (_b = globals_1.fishState.restartLoopTask) === null || _b === void 0 ? void 0 : _b.cancel();
            var timeInferred = time == undefined;
            if (Groups.player.isEmpty()) {
                if (time == undefined) {
                    Log.info("Restarting immediately as no players are online.");
                    time !== null && time !== void 0 ? time : (time = 0);
                }
            }
            else if (config_1.Gamemode.pvp()) {
                time !== null && time !== void 0 ? time : (time = -1);
            }
            else {
                time !== null && time !== void 0 ? time : (time = 60);
            }
            if (time == -1) {
                Call.sendMessage("[accent]---[[[coral]+++[]]---\n[accent]Server restart queued. The server will restart after the current match is over.[]\n[accent]---[[[coral]+++[]]---");
                if (config_1.Gamemode.pvp() && timeInferred)
                    Log.info("PVP: restart will occur at the end of the current game. Specify a time to override, but &rthat would interrupt the current pvp match, and players would lose their teams.&fr");
                else
                    Log.info("Restarting once the current game ends.");
                globals_1.fishState.restartQueued = true;
            }
            else {
                if (time < 0 || time > 100)
                    (0, commands_1.fail)("Invalid time: out of valid range.");
                (0, utils_1.serverRestartLoop)(time);
                if (time == 0)
                    Log.info("Restarting now.");
                else
                    Log.info("Restarting in ".concat(time, " second").concat(time == 1 ? "" : "s", "."));
                if (config_1.Gamemode.pvp()) {
                    Call.sendMessage("[accent]---[[[coral]+++[]]---\n[accent]Server restart imminent. [green]We'll be back after 20 seconds.[]\n[accent]---[[[coral]+++[]]---");
                }
                else {
                    Call.sendMessage("[accent]---[[[coral]+++[]]---\n[accent]Server restart imminent. [green]We'll be back after 20 seconds, and all progress will be saved.[]\n[accent]---[[[coral]+++[]]---");
                }
            }
        }
    },
    restartcancel: {
        args: [],
        description: "Cancels a planned server restart.",
        handler: function (_a) {
            var outputSuccess = _a.outputSuccess;
            if (globals_1.fishState.restartQueued) {
                globals_1.fishState.restartQueued = false;
                Call.sendMessage("[scarlet]Server restart canceled.");
                outputSuccess("Canceled restart.");
            }
            else if (globals_1.fishState.restartLoopTask) {
                Call.sendMessage("[scarlet]Aborting...");
                globals_1.fishState.restartLoopTask.cancel();
                Call.sendMessage("[scarlet]Server restart canceled.");
                outputSuccess("Canceled restart.");
                globals_1.fishState.restartImminent = false;
            }
            else
                (0, commands_1.fail)("No restart scheduled.");
        }
    },
    rename: {
        args: ["player:player", "newname:string"],
        description: "Changes the name of a player.",
        handler: function (_a) {
            var args = _a.args, f = _a.f, outputSuccess = _a.outputSuccess;
            (0, commands_1.fail)("No.");
            if (args.player.hasPerm("blockTrolling"))
                (0, commands_1.fail)(f(templateObject_6 || (templateObject_6 = __makeTemplateObject(["Operation aborted: Player ", " is insufficiently trollable."], ["Operation aborted: Player ", " is insufficiently trollable."])), args.player));
            var oldName = args.player.name;
            if (args.player.ranksAtLeast("active")) {
                //Joke
                args.player.setJokeName(args.newname);
                outputSuccess("Temporarily renamed ".concat(oldName, " to ").concat(args.newname, "."));
            }
            else {
                //Real
                args.player.setName(args.newname);
                outputSuccess("Renamed ".concat(oldName, " to ").concat(args.newname, "."));
            }
        }
    },
    fjs: {
        args: ["js:string"],
        description: "Executes arbitrary javascript code, but has access to fish-commands's variables.",
        handler: function (_a) {
            var args = _a.args;
            fjsContext.runJS(args.js);
        }
    },
    checkmem: {
        args: [],
        description: "Checks memory usage of various objects.",
        handler: function (_a) {
            var output = _a.output;
            output("Memory usage:\nTotal: ".concat(Math.round(Core.app.getJavaHeap() / (Math.pow(2, 10))), " KB\nNumber of cached fish players: ").concat(Object.keys(players_1.FishPlayer.cachedPlayers).length, " (stored locally: ").concat(Object.values(players_1.FishPlayer.cachedPlayers).filter(function (p) { return p.shouldCache(); }).length, ")\nFish player data string length: ").concat(players_1.FishPlayer.getFishPlayersString.length, " (").concat(Core.settings.getInt("fish-subkeys"), " subkeys)\nLength of tilelog entries: ").concat(Math.round(tilelog_1.tileHistory.values().toArray().sum(function (a) { return a.length; }) / 1000), " KB"));
        }
    },
    stopplayer: {
        args: ['player:player', "time:time?", "message:string?"],
        description: 'Stops a player.',
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var previousTime, time;
                var _c, _d, _e;
                var args = _b.args, f = _b.f, outputSuccess = _b.outputSuccess;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            if (!args.player.marked()) return [3 /*break*/, 2];
                            //overload: overwrite stoptime
                            if (!args.time)
                                (0, commands_1.fail)(f(templateObject_7 || (templateObject_7 = __makeTemplateObject(["Player ", " is already marked."], ["Player ", " is already marked."])), args.player));
                            previousTime = (0, utils_1.formatTime)(args.player.unmarkTime - Date.now());
                            return [4 /*yield*/, args.player.updateStopTime(args.time)];
                        case 1:
                            _f.sent();
                            outputSuccess(f(templateObject_8 || (templateObject_8 = __makeTemplateObject(["Player ", "'s stop time has been updated to ", " (was ", ")."], ["Player ", "'s stop time has been updated to ", " (was ", ")."])), args.player, (0, utils_1.formatTime)(args.time), previousTime));
                            return [2 /*return*/];
                        case 2:
                            time = (_c = args.time) !== null && _c !== void 0 ? _c : funcs_1.Duration.days(7);
                            if (time + Date.now() > globals_1.maxTime)
                                (0, commands_1.fail)("Error: time too high.");
                            return [4 /*yield*/, args.player.stop("console", time, (_d = args.message) !== null && _d !== void 0 ? _d : undefined)];
                        case 3:
                            _f.sent();
                            (0, utils_1.logAction)('stopped', "console", args.player, (_e = args.message) !== null && _e !== void 0 ? _e : undefined, time);
                            Call.sendMessage("[scarlet]Player \"".concat(args.player.prefixedName, "[scarlet]\" has been marked for ").concat((0, utils_1.formatTime)(time)).concat(args.message ? " with reason: [white]".concat(args.message, "[]") : "", "."));
                            return [2 /*return*/];
                    }
                });
            });
        }
    },
    stopoffline: {
        args: ["uuid:uuid", "time:time?"],
        description: "Stops a player by uuid.",
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var stopTime, info, fishP;
                var _c = _b.args, uuid = _c.uuid, time = _c.time, outputSuccess = _b.outputSuccess, admins = _b.admins;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            stopTime = time !== null && time !== void 0 ? time : (globals_1.maxTime - Date.now() - 10000);
                            info = admins.getInfoOptional(uuid);
                            if (info == null)
                                (0, commands_1.fail)("Unknown player ".concat(uuid));
                            fishP = players_1.FishPlayer.getFromInfo(info);
                            return [4 /*yield*/, fishP.stop("console", stopTime)];
                        case 1:
                            _d.sent();
                            (0, utils_1.logAction)('stopped', "console", info, undefined, stopTime);
                            outputSuccess("Player \"".concat(info.lastName, "\" was marked for ").concat((0, utils_1.formatTime)(stopTime), "."));
                            return [2 /*return*/];
                    }
                });
            });
        }
    },
    clearfire: {
        args: [],
        description: "Clears all the fires.",
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var totalRemoved;
                var output = _b.output, outputSuccess = _b.outputSuccess;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            output("Removing fires...");
                            return [4 /*yield*/, (0, utils_1.clearFires)()];
                        case 1:
                            totalRemoved = _c.sent();
                            outputSuccess("Removed ".concat(totalRemoved, " fires."));
                            return [2 /*return*/];
                    }
                });
            });
        }
    },
    status: {
        args: [],
        description: "Displays server status.",
        handler: function (_a) {
            var output = _a.output;
            if (Vars.state.isMenu())
                (0, commands_1.fail)("Status: Server closed.");
            var uptime = Packages.java.lang.management.ManagementFactory.getRuntimeMXBean().getUptime();
            var numStaff = 0;
            players_1.FishPlayer.forEachPlayer(function (p) {
                if (p.ranksAtLeast("mod"))
                    numStaff++;
            });
            var uptimeColor = uptime < funcs_1.Duration.days(2) ? "" :
                uptime < funcs_1.Duration.days(5) ? "&ly" :
                    uptime < funcs_1.Duration.days(9) ? "&y" :
                        "&br";
            output("\nStatus:\n".concat(Vars.state.isPaused() ? "Playing" : "Paused", " on map &fi").concat(Vars.state.map.plainName(), "&fr for ").concat((0, utils_1.formatTime)(1000 * Vars.state.tick / 60), "\n").concat(Vars.state.rules.waves ? "Wave &c".concat(Vars.state.wave, "&fr, &c").concat(Math.ceil(Vars.state.wavetime / 60), "&fr seconds until next wave.\n") : "", "&c").concat(Groups.unit.size(), "&fr units, &c").concat(Vars.state.enemies, "&fr enemies, &c").concat(Groups.build.size(), "&fr buildings\nTPS: ").concat((0, utils_1.colorNumber)(Core.graphics.getFramesPerSecond(), function (f) { return f > 58 ? "&g" : f > 30 ? "&y" : f > 10 ? "&r" : "&br&w"; }, "server"), ", Memory: &c").concat(Math.round(Core.app.getJavaHeap() / 1048576), "&fr MB\nServer uptime: ").concat(uptimeColor).concat((0, utils_1.formatTime)(uptime), "&fr (since ").concat((0, utils_1.formatTimestampFull)(Date.now() - uptime), ")\n").concat([
                globals_1.fishState.restartQueued ? "&by&lwRestart queued&fr" : "",
                globals_1.fishState.restartLoopTask ? "&by&lwRestarting now&fr" : "",
                automod_1.Antibot.antiBotMode() ? "&br&wANTIBOT ACTIVE!&fr" + (0, utils_1.getAntiBotInfo)("server") : "",
            ].filter(function (l) { return l.length > 0; }).join("\n"), "\n").concat((0, utils_1.colorNumber)(Groups.player.size(), function (n) { return n > 0 ? "&c" : "&lr"; }, "server"), " players online, ").concat((0, utils_1.colorNumber)(numStaff, function (n) { return n > 0 ? "&c" : "&lr"; }, "server"), " staff members.\n").concat(players_1.FishPlayer.players().map(function (p) { var _a; return "\t".concat(p.rank.shortPrefix, " &c").concat(p.uuid, "&fr &c").concat((0, funcs_1.escapeStringColorsServer)((_a = p.overrideName) !== null && _a !== void 0 ? _a : p.cleanedName), "&fr"); }).join("\n") || "&lrNo players connected.&fr", "\n"));
        }
    },
    tmux: {
        args: ["attach:string"],
        description: "Oopsie",
        handler: function () {
            (0, commands_1.fail)("You are already in the Mindustry server console. Please regain situational awareness before running any further commands.");
        }
    },
    BEGIN: {
        args: ["transaction:string"],
        description: "Oopsie",
        handler: function (_a) {
            var args = _a.args;
            if (args.transaction == "TRANSACTION")
                (0, commands_1.fail)("Not possible :( please download and run locally, and make a backup");
            else
                (0, commands_1.fail)("Command not found. Did you mean \"BEGIN TRANSACTION\"?");
        }
    },
    prune: {
        args: ["confirm:boolean?"],
        description: "Prunes fish player data",
        handler: function (_a) {
            var args = _a.args, admins = _a.admins, outputSuccess = _a.outputSuccess, outputFail = _a.outputFail;
            var playersToPrune = Object.values(players_1.FishPlayer.cachedPlayers)
                .filter(function (player) {
                if (player.hasData())
                    return false;
                var data = admins.getInfoOptional(player.uuid);
                return (!data ||
                    data.timesJoined == 1 ||
                    (data.timesJoined < 10 &&
                        (Date.now() - player.lastJoined) > funcs_1.Duration.months(1)));
            });
            if (args.confirm) {
                outputSuccess("Creating backup...");
                var backupScript = Core.settings.getDataDirectory().child("backup.sh");
                if (!backupScript.exists())
                    (0, commands_1.fail)("./backup.sh does not exist! aborting");
                var backupProcess_1 = new ProcessBuilder(backupScript.absolutePath())
                    .directory(Core.settings.getDataDirectory().file())
                    .redirectErrorStream(true)
                    .redirectOutput(ProcessBuilder.Redirect.INHERIT)
                    .start();
                Threads.daemon(function () {
                    backupProcess_1.waitFor();
                    if (backupProcess_1.exitValue() == 0) {
                        outputSuccess("Successfully created a backup.");
                        Core.app.post(function () {
                            playersToPrune.forEach(function (u) { delete players_1.FishPlayer.cachedPlayers[u.uuid]; });
                            outputSuccess("Pruned ".concat(playersToPrune.length, " players."));
                        });
                    }
                    else {
                        outputFail("Backup failed!");
                    }
                });
            }
            else {
                outputSuccess("Pruning would remove fish data for ".concat(playersToPrune.length, " players with no data and (1 join or inactive with <10 joins). (Mindustry data will remain.)\nRun \"prune y\" to prune data."));
            }
        }
    },
    backup: {
        args: [],
        description: "Creates a backup of the settings.bin file.",
        handler: function (_a) {
            var output = _a.output, outputFail = _a.outputFail, outputSuccess = _a.outputSuccess;
            output("Creating backup...");
            var backupScript = Core.settings.getDataDirectory().child("backup.sh");
            if (!backupScript.exists())
                (0, commands_1.fail)("./backup.sh does not exist! aborting");
            var backupProcess = new ProcessBuilder(backupScript.absolutePath())
                .directory(Core.settings.getDataDirectory().file())
                .redirectErrorStream(true)
                .redirectOutput(ProcessBuilder.Redirect.INHERIT)
                .start();
            Threads.daemon(function () {
                backupProcess.waitFor();
                if (backupProcess.exitValue() == 0)
                    outputSuccess("Successfully created a backup.");
                else
                    outputFail("Backup failed!");
            });
        }
    },
    updateMaps: {
        args: [],
        description: 'Attempt to fetch and update all map files',
        handler: function (_a) {
            var output = _a.output, outputSuccess = _a.outputSuccess, outputFail = _a.outputFail;
            output("Updating maps... (this may take a while)");
            (0, files_1.updateMaps)()
                .then(function (changed) { return outputSuccess(changed ? "Maps were updated." : "Map update completed, already up to date."); })
                .catch(function (message) { return outputFail("Map update failed: ".concat(String(message))); });
        },
    },
    switchall: {
        args: ["server:string"],
        description: "Forces all currently online players to another server.",
        handler: function (_a) {
            var _b;
            var args = _a.args;
            if (globals_1.ipPortPattern.test(args.server)) {
                Groups.player.each(function (target) {
                    //direct connect
                    Call.connect.apply(Call, __spreadArray([target.con], __read(args.server.split(":")), false));
                });
            }
            else {
                var server_1 = (_b = config_1.FishServer.byName(args.server)) !== null && _b !== void 0 ? _b : (0, commands_1.fail)("Unknown server ".concat(args.server, ". Valid options: ").concat(config_1.FishServer.all.map(function (s) { return s.name; }).join(", ")));
                Groups.player.each(function (target) {
                    Call.connect(target.con, server_1.ip, server_1.port);
                });
            }
        }
    },
    mute: {
        args: ['player:player', 'duration:time?'],
        description: 'Stops a player from chatting.',
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var _c;
                var args = _b.args, outputSuccess = _b.outputSuccess, f = _b.f;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            (_c = args.duration) !== null && _c !== void 0 ? _c : (args.duration = globals_1.maxTime);
                            if (args.player.muted())
                                (0, commands_1.fail)(f(templateObject_9 || (templateObject_9 = __makeTemplateObject(["Player ", " is already muted."], ["Player ", " is already muted."])), args.player));
                            return [4 /*yield*/, args.player.mute("console", args.duration)];
                        case 1:
                            _d.sent();
                            (0, utils_1.logAction)('muted', "console", args.player);
                            outputSuccess(f(templateObject_10 || (templateObject_10 = __makeTemplateObject(["Muted player ", " for ", "."], ["Muted player ", " for ", "."])), args.player, (0, utils_1.formatTime)(args.duration)));
                            return [2 /*return*/];
                    }
                });
            });
        }
    },
    unmute: {
        args: ['player:player'],
        description: 'Unmutes a player',
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var args = _b.args, outputSuccess = _b.outputSuccess, f = _b.f;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            if (!args.player.muted() && args.player.autoflagged)
                                (0, commands_1.fail)(f(templateObject_11 || (templateObject_11 = __makeTemplateObject(["Player ", " is not muted, but they are autoflagged. You probably want to free them with /free."], ["Player ", " is not muted, but they are autoflagged. You probably want to free them with /free."])), args.player));
                            if (!args.player.muted())
                                (0, commands_1.fail)(f(templateObject_12 || (templateObject_12 = __makeTemplateObject(["Player ", " is not muted."], ["Player ", " is not muted."])), args.player));
                            return [4 /*yield*/, args.player.unmute("console")];
                        case 1:
                            _c.sent();
                            (0, utils_1.logAction)('unmuted', "console", args.player);
                            outputSuccess(f(templateObject_13 || (templateObject_13 = __makeTemplateObject(["Unmuted player ", "."], ["Unmuted player ", "."])), args.player));
                            return [2 /*return*/];
                    }
                });
            });
        }
    },
    free: {
        args: ['player:player'],
        description: 'Frees a player.',
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var args = _b.args, outputSuccess = _b.outputSuccess, outputFail = _b.outputFail, f = _b.f;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            if (!args.player.marked()) return [3 /*break*/, 2];
                            return [4 /*yield*/, args.player.free("console")];
                        case 1:
                            _c.sent();
                            (0, utils_1.logAction)('freed', "console", args.player);
                            outputSuccess(f(templateObject_14 || (templateObject_14 = __makeTemplateObject(["Player ", " has been unmarked."], ["Player ", " has been unmarked."])), args.player));
                            return [3 /*break*/, 3];
                        case 2:
                            if (args.player.autoflagged) {
                                args.player.autoflagged = false;
                                if (args.player.connected()) {
                                    args.player.sendMessage("[yellow]You have been unflagged.");
                                    args.player.updateName();
                                    args.player.forceRespawn();
                                }
                                outputSuccess(f(templateObject_15 || (templateObject_15 = __makeTemplateObject(["Player ", " has been unflagged."], ["Player ", " has been unflagged."])), args.player));
                            }
                            else {
                                outputFail(f(templateObject_16 || (templateObject_16 = __makeTemplateObject(["Player ", " is not marked or autoflagged."], ["Player ", " is not marked or autoflagged."])), args.player));
                            }
                            _c.label = 3;
                        case 3: return [2 /*return*/];
                    }
                });
            });
        }
    },
    say: {
        args: ["message:string"],
        description: "Sends a message to the in-game chat.",
        handler: function (_a) {
            var message = _a.args.message;
            Call.sendMessage("[scarlet][[Server]:[] ".concat(message));
            Log.info("&fi&lcServer: &fr&lw".concat(message));
            globals_1.FishEvents.fire("serverSays", []);
        }
    },
    whitelist: {
        args: ["_:string?"],
        description: "Disabled to prevent accidental lag",
        handler: function () {
            (0, commands_1.fail)("This command has been disabled to prevent lag. Fish servers do not use a whitelist.");
        }
    },
    loglevel: {
        args: ["duration:time?"],
        description: "Sets log level to debug",
        handler: function (_a) {
            var _b = _a.args.duration, duration = _b === void 0 ? funcs_1.Duration.minutes(5) : _b, outputSuccess = _a.outputSuccess;
            Log.level = Log.LogLevel.debug;
            Timer.schedule(function () {
                Log.level = Log.LogLevel.info;
            }, duration / 1000);
            outputSuccess("Set log level to debug for ".concat((0, utils_1.formatTime)(duration)));
        }
    },
    antibot: {
        args: ["timeout:time?"],
        description: "Checks anti bot stats, or force enables anti bot mode.",
        handler: function (_a) {
            var args = _a.args, outputSuccess = _a.outputSuccess, output = _a.output, f = _a.f;
            if (args.timeout == 0) {
                automod_1.Antibot.antibotExpires = Date.now() - 1;
                automod_1.Antibot.kickNewPlayersExpires = Date.now() - 1;
                outputSuccess("Disabled antibot mode.");
            }
            else if (args.timeout != undefined) {
                automod_1.Antibot.triggerAntibot(args.timeout, "Manually triggered by console", "manual", false);
                outputSuccess("Set antibot mode override for ".concat((0, utils_1.formatTime)(args.timeout), "."));
            }
            else {
                output("[acid]Antibot status:\n[acid]Enabled: ".concat(f.boolBad(automod_1.Antibot.antiBotMode()), "\n").concat((0, utils_1.getAntiBotInfo)("server")));
            }
        }
    },
    kick: {
        args: ["player:player", "duration:time?", "reason:string?"],
        description: 'Kick a player with optional reason.',
        handler: function (_a) {
            var _b, _c, _d;
            var args = _a.args, outputSuccess = _a.outputSuccess, f = _a.f;
            var reason = (_b = args.reason) !== null && _b !== void 0 ? _b : "A staff member did not like your actions.";
            var duration = (_c = args.duration) !== null && _c !== void 0 ? _c : 60000;
            args.player.kick(reason, duration);
            (0, utils_1.logAction)("kicked", "console", args.player, (_d = args.reason) !== null && _d !== void 0 ? _d : undefined, duration);
            if (duration > 60000)
                args.player.setPunishedIP(config_1.stopAntiEvadeTime);
            outputSuccess(f(templateObject_17 || (templateObject_17 = __makeTemplateObject(["Kicked player ", " for ", " with reason \"", "\""], ["Kicked player ", " for ", " with reason \"", "\""])), args.player, (0, utils_1.formatTime)(duration), reason));
        }
    },
});
var templateObject_1, templateObject_2, templateObject_3, templateObject_4, templateObject_5, templateObject_6, templateObject_7, templateObject_8, templateObject_9, templateObject_10, templateObject_11, templateObject_12, templateObject_13, templateObject_14, templateObject_15, templateObject_16, templateObject_17;
