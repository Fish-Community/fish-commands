"use strict";
/*
Copyright © BalaM314, 2026. All Rights Reserved.
This file contains most in-game chat commands that can be run by untrusted players.
*/
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.commands = void 0;
var achievements_1 = require("/achievements");
var api = __importStar(require("/api"));
var automod_1 = require("/automod");
var config_1 = require("/config");
var commands_1 = require("/frameworks/commands");
var menus_1 = require("/frameworks/menus");
var funcs_1 = require("/funcs");
var globals_1 = require("/globals");
var maps_1 = require("/maps");
var players_1 = require("/players");
var ranks_1 = require("/ranks");
var tilelog_1 = require("/tilelog");
var translation_1 = require("/translation");
var utils_1 = require("/utils");
var votes_1 = require("/votes");
exports.commands = (0, commands_1.commandList)(__assign(__assign({ about: {
        args: [],
        description: 'Prints information about the plugin.',
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var _b, _c;
            var output = _a.output, copy = _a.copy;
            output("[accent][cyan]fish-commands[] is the monolithic plugin used for the Fish servers' features.\n[accent]==========\n[accent]Source code available at: [cyan]https://github.com/Fish-Community/fish-commands/\n[accent]Current plugin version: [cyan]".concat(copy((_c = (_b = globals_1.fishPlugin.version) === null || _b === void 0 ? void 0 : _b.slice(0, 8)) !== null && _c !== void 0 ? _c : "[scarlet]null[]"), "[]"));
        }
    }, unpause: (0, commands_1.command)({
        args: [],
        description: 'Unpauses the game.',
        perm: commands_1.Perm.trusted,
        requirements: [commands_1.Req.mode('pvp')],
        init: function () {
            var data = { unpaused: false };
            Events.on(EventType.PlayEvent, function () {
                if (data.unpaused) {
                    data.unpaused = false;
                    Vars.state.rules.pvpAutoPause = true;
                }
            });
            return data;
        },
        handler: function (_a) {
            var data = _a.data, outputSuccess = _a.outputSuccess;
            Vars.state.rules.pvpAutoPause = false;
            data.unpaused = true;
            Core.app.post(function () { return Vars.state.set(GameState.State.playing); });
            outputSuccess("Unpaused.");
        }
    }), tp: {
        args: ['player:playerOn'],
        description: 'Teleport to another player.',
        perm: commands_1.Perm.play,
        requirements: [commands_1.Req.modeNot("pvp")],
        handler: function (_a) {
            var _b, _c, _d;
            var args = _a.args, sender = _a.sender, f = _a.f, outputSuccess = _a.outputSuccess;
            if (!sender.hasPerm("admin")) {
                if (!((_b = sender.unit()) === null || _b === void 0 ? void 0 : _b.spawnedByCore))
                    (0, commands_1.fail)("Can only teleport while in a core unit.");
                if (sender.team() !== args.player.team())
                    (0, commands_1.fail)("Cannot teleport to players on another team.");
                if ((_d = (_c = sender.unit()) === null || _c === void 0 ? void 0 : _c.hasPayload) === null || _d === void 0 ? void 0 : _d.call(_c))
                    (0, commands_1.fail)("Cannot teleport to players while holding a payload.");
            }
            (0, utils_1.teleportPlayer)(sender.player, args.player.player);
            outputSuccess(f(templateObject_1 || (templateObject_1 = __makeTemplateObject(["Teleported to ", ""], ["Teleported to ", ""])), args.player));
        }
    }, language: {
        args: ['language:string?'],
        description: 'Change your target translation language.',
        perm: commands_1.Perm.none,
        requirements: [],
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var _c, _d, targetLanguage;
                var _e;
                var args = _b.args, sender = _b.sender, outputSuccess = _b.outputSuccess;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            if (!((_e = args.language) !== null && _e !== void 0)) return [3 /*break*/, 1];
                            _c = _e;
                            return [3 /*break*/, 3];
                        case 1:
                            _d = args;
                            return [4 /*yield*/, menus_1.Menu.menu("Translation Language", "Select a language. Messages will be translated to this language.", translation_1.languageCache.values().toSeq()
                                    .sort(Packages.java.util.Comparator({ compare: function (a, b) {
                                        return Packages.java.lang.String(a.code).compareTo(Packages.java.lang.String(b));
                                    } }))
                                    .sort(floatf(function (l) { return l.code == "en" ? -2 : l.code == "ru" ? -1 : 0; }))
                                    .toArray(), sender, {
                                    optionStringifier: function (l) { return "".concat(l.name, " (").concat(l.code, ")"); },
                                    includeCancel: true,
                                    columns: 2,
                                })];
                        case 2:
                            _c = (_d.language = (_f.sent()).code);
                            _f.label = 3;
                        case 3:
                            _c;
                            if (!((0, translation_1.isLanguageAvailable)(args.language) || ["off", "none"].includes(args.language.toLowerCase()))) {
                                (0, commands_1.fail)("Invalid language \"".concat(args.language, "\"."));
                            }
                            targetLanguage = (0, translation_1.getLanguageFromCache)(args.language);
                            sender.language = targetLanguage.code;
                            (0, translation_1.setPlayerLanguageEntry)(sender.player, targetLanguage.code);
                            outputSuccess("Your translation language is now set to ".concat(targetLanguage.name, "."));
                            return [2 /*return*/];
                    }
                });
            });
        }
    }, clean: (0, commands_1.command)({
        args: [],
        description: 'Removes all boulders from the map.',
        perm: commands_1.Perm.play,
        requirements: [],
        data: { lastRanMapStartTime: (_a = maps_1.PartialMapRun.current) === null || _a === void 0 ? void 0 : _a.startTime },
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var array, removed, i, t;
                var sender = _b.sender, outputSuccess = _b.outputSuccess, data = _b.data;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            if (!maps_1.PartialMapRun.current)
                                (0, commands_1.fail)("This game is already over.");
                            if (data.lastRanMapStartTime == maps_1.PartialMapRun.current.startTime)
                                (0, commands_1.fail)("This command was already run on this map.");
                            data.lastRanMapStartTime = maps_1.PartialMapRun.current.startTime;
                            Timer.schedule(function () { return Call.sound(sender.con(), Sounds.rockBreak, 1, 1, 0); }, 0, 0.05, 10);
                            array = ArcReflect.get(Vars.world.tiles, "array");
                            removed = 0;
                            i = 0;
                            _c.label = 1;
                        case 1:
                            if (!(i < array.length)) return [3 /*break*/, 4];
                            t = array[i];
                            if (!(t.breakable() && t.block() instanceof Prop)) return [3 /*break*/, 3];
                            t.removeNet();
                            removed++;
                            if (!(removed % 500 == 0)) return [3 /*break*/, 3];
                            return [4 /*yield*/, (0, funcs_1.delay)(100)];
                        case 2:
                            _c.sent();
                            _c.label = 3;
                        case 3:
                            i++;
                            return [3 /*break*/, 1];
                        case 4:
                            outputSuccess("Cleared the map of boulders.");
                            return [2 /*return*/];
                    }
                });
            });
        }
    }), die: {
        args: ["nodeatheffects:boolean?"],
        description: 'Kills your unit.',
        perm: commands_1.Perm.mod.exceptModes({
            sandbox: commands_1.Perm.play
        }, "You do not have permission to die."),
        handler: function (_a) {
            var _b;
            var sender = _a.sender, nodeatheffects = _a.args.nodeatheffects;
            var unit = (_b = sender.unit()) !== null && _b !== void 0 ? _b : (0, commands_1.fail)(Math.random() > 0.9 ? "[cyan]omae wa mou shindeiru" : "You are already dead.");
            if (nodeatheffects)
                Call.unitSafeDeath(unit);
            else
                unit.kill();
        },
    }, discord: {
        args: [],
        description: 'Takes you to our discord.',
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var sender = _a.sender;
            Call.openURI(sender.con(), config_1.text.discordURL);
        },
    }, tilelog: (0, commands_1.command)({
        args: ['persist:boolean?', 'showUUID:boolean?'],
        description: 'Checks the history of a tile.',
        perm: commands_1.Perm.none,
        data: { showUUID: true },
        handler: function (_a) {
            var args = _a.args, output = _a.output, outputSuccess = _a.outputSuccess, currentTapMode = _a.currentTapMode, handleTaps = _a.handleTaps, sender = _a.sender, data = _a.data;
            var changed = args.showUUID !== undefined && args.showUUID != data.showUUID;
            if (args.showUUID !== undefined) {
                if (!sender.hasPerm("viewUUIDs"))
                    (0, commands_1.fail)("You do not have permission to show UUIDs.");
                data.showUUID = args.showUUID;
            }
            if (args.persist && currentTapMode !== "on") {
                outputSuccess("Tilelog mode enabled. Click tiles to check their recent history. Run /tilelog to disable.");
                handleTaps("on");
            }
            else if (args.persist && changed) {
                outputSuccess("".concat(data.showUUID ? "Now showing UUIDs." : "No longer showing UUIDs.", " Click tiles to check their recent history. Run /tilelog to disable."));
                handleTaps("on");
            }
            else if (currentTapMode == "off" || changed) {
                handleTaps("once");
                output("Click on a tile to check its recent history...");
            }
            else {
                handleTaps("off");
                outputSuccess("Tilelog disabled.");
            }
        },
        tapped: function (_a) {
            var e_1, _b;
            var _c;
            var tile = _a.tile, x = _a.x, y = _a.y, output = _a.output, copy = _a.copy, player = _a.player, sender = _a.sender, data = _a.data;
            var history = (_c = (0, tilelog_1.getTileHistory)(x, y)) !== null && _c !== void 0 ? _c : (0, commands_1.fail)("There is no recorded history for the selected tile (".concat(x, ", ").concat(y, ")."));
            try {
                for (var history_1 = __values(history), history_1_1 = history_1.next(); !history_1_1.done; history_1_1 = history_1.next()) {
                    var entry = history_1_1.value;
                    player(entry.info);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (history_1_1 && !history_1_1.done && (_b = history_1.return)) _b.call(history_1);
                }
                finally { if (e_1) throw e_1.error; }
            }
            output("[yellow]Tile history for tile (".concat(tile.x, ", ").concat(tile.y, "):\n") + history.map(function (e) {
                return e.info ?
                    (sender.hasPerm("viewUUIDs") && data.showUUID ?
                        "[yellow]".concat(copy(e.info.plainLastName()), "[lightgray](").concat(copy(e.uuid), ")[yellow] ").concat(e.action, " a [cyan]").concat(e.type, "[] ").concat((0, utils_1.formatTimeRelative)(e.time))
                        : "[yellow]".concat(copy(e.info.plainLastName()), " ").concat(e.action, " a [cyan]").concat(e.type, "[] ").concat((0, utils_1.formatTimeRelative)(e.time)))
                    : "[yellow]".concat(e.uuid, "[yellow] ").concat(e.action, " a [cyan]").concat(e.type, "[] ").concat((0, utils_1.formatTimeRelative)(e.time));
            }).join('\n'));
        }
    }), aoelog: (0, commands_1.command)(function () {
        var allowedActions = [
            "built", "broke", "rotated", "killed", "configured", "pay-dropped", "picked up", "controlled"
        ];
        var cachedPointMap = Object.create(null);
        return {
            args: ['persist:boolean?', 'amount:number?', 'action:string?'],
            description: 'Checks the history of all tiles in the selected region. Can be filtered by action.',
            perm: commands_1.Perm.none,
            handler: function (_a) {
                var args = _a.args, sender = _a.sender, outputSuccess = _a.outputSuccess, currentTapMode = _a.currentTapMode, handleTaps = _a.handleTaps;
                if (currentTapMode === "off" || args.action || args.amount) {
                    if (args.action && !allowedActions.includes(args.action))
                        (0, commands_1.fail)("Invalid action. Allowed actions: ".concat(allowedActions.join(", ")));
                    if (args.amount && args.amount > 100)
                        (0, commands_1.fail)("Limit cannot be greater than 100.");
                    cachedPointMap[sender.uuid] = undefined;
                    handleTaps("on");
                    outputSuccess("Aoelog mode enabled. To see the recent history of all tiles in a rectangular region, tap opposite corners of the rectangle. Run /aoelog with no arguments to disable.");
                }
                else {
                    handleTaps("off");
                    outputSuccess("Aoelog disabled.");
                }
            },
            tapped: function (_a) {
                var x = _a.x, y = _a.y, output = _a.output, outputFail = _a.outputFail, copy = _a.copy, player = _a.player, sender = _a.sender, admins = _a.admins, handleTaps = _a.handleTaps, args = _a.args;
                function handleArea(p1, p2) {
                    var e_2, _a;
                    var minX = Math.min(p1[0], p2[0]);
                    var maxX = Math.max(p1[0], p2[0]);
                    var minY = Math.min(p1[1], p2[1]);
                    var maxY = Math.max(p1[1], p2[1]);
                    var limitTiles = 0;
                    var amount = args.amount != null ? Math.floor(Math.abs(args.amount)) : 10;
                    outer: for (var i = minX; i <= maxX; i++) {
                        for (var j = minY; j <= maxY; j++) {
                            var history = (0, tilelog_1.getTileHistory)(i, j);
                            if (!history)
                                continue;
                            if (args.action)
                                history = history.filter(function (e) { return e.action === args.action; });
                            if (history.length == 0)
                                continue;
                            try {
                                for (var history_2 = (e_2 = void 0, __values(history)), history_2_1 = history_2.next(); !history_2_1.done; history_2_1 = history_2.next()) {
                                    var entry = history_2_1.value;
                                    player(entry.info);
                                }
                            }
                            catch (e_2_1) { e_2 = { error: e_2_1 }; }
                            finally {
                                try {
                                    if (history_2_1 && !history_2_1.done && (_a = history_2.return)) _a.call(history_2);
                                }
                                finally { if (e_2) throw e_2.error; }
                            }
                            output("[yellow]Tile history for tile (".concat(i, ", ").concat(j, "):\n") + history.map(function (e) {
                                return e.info ?
                                    (sender.hasPerm("viewUUIDs") ?
                                        "[yellow]".concat(copy(e.info.plainLastName()), "[lightgray](").concat(copy(e.uuid), ")[yellow] ").concat(e.action, " a [cyan]").concat(e.type, "[] ").concat((0, utils_1.formatTimeRelative)(e.time))
                                        : "[yellow]".concat(copy(e.info.plainLastName()), " ").concat(e.action, " a [cyan]").concat(e.type, "[] ").concat((0, utils_1.formatTimeRelative)(e.time)))
                                    : "[yellow]".concat(e.uuid, "[yellow] ").concat(e.action, " a [cyan]").concat(e.type, "[] ").concat((0, utils_1.formatTimeRelative)(e.time));
                            }).join('\n'));
                            limitTiles++;
                            if (limitTiles === amount)
                                break outer;
                        }
                    }
                    if (limitTiles == 0) {
                        if (args.action)
                            outputFail("There is no recorded history for the selected region matching the provided filters.");
                        else
                            outputFail("There is no recorded history for the selected region.");
                    }
                    if (limitTiles == amount)
                        output("Displaying first ".concat(limitTiles, " entries. To show other entries, increase the limit or select a smaller area."));
                }
                var p1 = cachedPointMap[sender.uuid];
                if (!p1) {
                    cachedPointMap[sender.uuid] = [x, y];
                    output("1st point set at (".concat(x, ",").concat(y, ")"));
                }
                else {
                    var p2 = [x, y];
                    output("2nd point set at (".concat(x, ", ").concat(y, ")"));
                    var width = Math.abs(p1[0] - p2[0]);
                    var height = Math.abs(p1[1] - p2[1]);
                    if (width > 50 || height > 50)
                        (0, commands_1.fail)("Selection too large: width/height cannot be more than 50.");
                    handleArea(p1, p2);
                    cachedPointMap[sender.uuid] = undefined;
                    if (!args.persist)
                        handleTaps("off");
                }
            },
        };
    }), afk: {
        args: [],
        description: 'Toggles your afk status.',
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var sender = _a.sender, outputSuccess = _a.outputSuccess;
            sender.manualAfk = !sender.manualAfk;
            sender.updateName();
            if (sender.manualAfk)
                outputSuccess("You are now marked as AFK.");
            else
                outputSuccess("You are no longer marked as AFK.");
        },
    }, vanish: {
        args: ['target:player?'],
        description: "Toggles visibility of your rank and flags.",
        perm: commands_1.Perm.vanish,
        requirements: [commands_1.Req.troll("target")],
        handler: function (_a) {
            var sender = _a.sender, _b = _a.args.target, target = _b === void 0 ? sender : _b, outputSuccess = _a.outputSuccess, f = _a.f;
            if (sender.stelled())
                (0, commands_1.fail)("Marked players may not hide flags.");
            if (sender.muted())
                (0, commands_1.fail)("Muted players may not hide flags.");
            if (sender != target && !sender.ranksAtLeast("mod"))
                (0, commands_1.fail)("You do not have permission to vanish other players.");
            target.showRankPrefix = !target.showRankPrefix;
            outputSuccess(f(templateObject_2 || (templateObject_2 = __makeTemplateObject(["", " rank prefix is now ", "."], ["\\\n", " rank prefix is now ", "."])), target == sender ? "Your" : "".concat(target.cleanedName, "'s"), target.showRankPrefix ? "visible" : "hidden"));
        },
    }, tileid: {
        args: [],
        description: 'Checks id of a tile.',
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var output = _a.output, handleTaps = _a.handleTaps;
            handleTaps("once");
            output("Click a tile to see its id...");
        },
        tapped: function (_a) {
            var output = _a.output, f = _a.f, tile = _a.tile, copy = _a.copy;
            output(f(templateObject_3 || (templateObject_3 = __makeTemplateObject(["ID is ", ""], ["ID is ", ""])), copy(tile.block().id)));
        }
    } }, Object.fromEntries(config_1.FishServer.all.map(function (server) { return [
    server.name,
    {
        args: [],
        description: "Switches to the ".concat(server.name, " server."),
        perm: server.requiredPerm ? commands_1.Perm.getByName(server.requiredPerm) : commands_1.Perm.none,
        isHidden: true,
        handler: function (_a) {
            var sender = _a.sender, lastUsedSuccessfullySender = _a.lastUsedSuccessfullySender;
            if (Date.now() - lastUsedSuccessfullySender > funcs_1.Duration.minutes(1))
                players_1.FishPlayer.messageAllWithPerm(server.messagePerm, "".concat(sender.name, "[magenta] has gone to the ").concat(server.name, " server. Use [cyan]/").concat(server.name, " [magenta]to join them!"));
            Call.connect(sender.con(), server.ip, server.port);
        },
    },
]; }))), { switch: {
        args: ["server:string", "target:playerOn?"],
        description: "Switches to another server.",
        perm: commands_1.Perm.play,
        handler: function (_a) {
            var _b, _c;
            var args = _a.args, sender = _a.sender, f = _a.f, lastUsedSuccessfullySender = _a.lastUsedSuccessfullySender;
            if (args.target != null && args.target != sender && !sender.canModerate(args.target, true, "admin", true))
                (0, commands_1.fail)(f(templateObject_4 || (templateObject_4 = __makeTemplateObject(["You do not have permission to switch player ", "."], ["You do not have permission to switch player ", "."])), args.target));
            var target = (_b = args.target) !== null && _b !== void 0 ? _b : sender;
            if (globals_1.ipPortPattern.test(args.server) && sender.hasPerm("admin")) {
                //direct connect
                Call.connect.apply(Call, __spreadArray([target.con()], __read(args.server.split(":")), false));
            }
            else {
                var unknownServerMessage = "Unknown server ".concat(args.server, ". Valid options: ").concat(config_1.FishServer.all.filter(function (s) { return !s.requiredPerm || sender.hasPerm(s.requiredPerm); }).map(function (s) { return s.name; }).join(", "));
                var server = (_c = config_1.FishServer.byName(args.server)) !== null && _c !== void 0 ? _c : (0, commands_1.fail)(unknownServerMessage);
                //Pretend the server doesn't exist
                if (server.requiredPerm && !sender.hasPerm(server.requiredPerm))
                    (0, commands_1.fail)(unknownServerMessage);
                if (target == sender && Date.now() - lastUsedSuccessfullySender > funcs_1.Duration.minutes(1))
                    players_1.FishPlayer.messageAllWithPerm(server.messagePerm, "".concat(sender.name, "[magenta] has gone to the ").concat(server.name, " server. Use [cyan]/").concat(server.name, " [magenta]to join them!"));
                Call.connect(target.con(), server.ip, server.port);
            }
        }
    }, s: {
        args: ['message:string'],
        description: "Sends a message to staff only.",
        perm: commands_1.Perm.chat,
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var _c;
                var _d, _e;
                var sender = _b.sender, args = _b.args, outputSuccess = _b.outputSuccess, outputFail = _b.outputFail, lastUsedSender = _b.lastUsedSender;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            if (!sender.hasPerm("mod")) {
                                if (Date.now() - lastUsedSender < 4000)
                                    (0, commands_1.fail)("This command was used recently and is on cooldown. [orange]Misuse of this command may result in a mute.");
                            }
                            players_1.FishPlayer.messageStaff((_d = sender.overrideName) !== null && _d !== void 0 ? _d : sender.prefixedName, args.message, sender.hasPerm("mod"));
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, api.sendStaffMessage(args.message, (_e = sender.overrideName) !== null && _e !== void 0 ? _e : sender.name, sender.hasPerm("mod"))];
                        case 2:
                            _f.sent();
                            if (!sender.hasPerm("mod")) {
                                outputSuccess("Message sent to [orange]all online staff.");
                            }
                            return [3 /*break*/, 4];
                        case 3:
                            _c = _f.sent();
                            outputFail("Failed to send message to other servers.");
                            return [3 /*break*/, 4];
                        case 4: return [2 /*return*/];
                    }
                });
            });
        },
    }, 
    /**
     * This command is mostly for mobile (or players without foos).
     *
     * Since the player's unit follows the camera and we are moving the
     * camera, we need to keep setting the players real position to the
     * spot the command was made. This is pretty buggy but otherwise the
     * player will be up the target player's butt
     */
    watch: (0, commands_1.command)({
        args: ['player:playerOn?'],
        description: "Watch/unwatch a player.",
        perm: commands_1.Perm.none,
        data: new Set,
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var senderUnit_1, stayX_1, stayY_1, target_1;
                var _c;
                var args = _b.args, data = _b.data, sender = _b.sender, outputSuccess = _b.outputSuccess, outputFail = _b.outputFail;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (!!sender.con().mobile) return [3 /*break*/, 2];
                            return [4 /*yield*/, menus_1.Menu.confirmDangerous(sender, "This command only works on mobile and may cause severe flashing lights on desktop.")];
                        case 1:
                            _d.sent();
                            _d.label = 2;
                        case 2:
                            if (data.has(sender.uuid)) {
                                outputSuccess("No longer watching a player.");
                                data.delete(sender.uuid);
                            }
                            else if (args.player) {
                                data.add(sender.uuid);
                                senderUnit_1 = (_c = sender.unit()) !== null && _c !== void 0 ? _c : (0, commands_1.fail)("You do not have a unit.");
                                stayX_1 = senderUnit_1.x;
                                stayY_1 = senderUnit_1.y;
                                target_1 = args.player.player;
                                (function watch() {
                                    var unit = target_1.unit();
                                    if (data.has(sender.uuid) && unit) {
                                        // Self.X+(172.5-Self.X)/10
                                        Call.setCameraPosition(sender.con(), unit.x, unit.y);
                                        if (senderUnit_1)
                                            senderUnit_1.set(stayX_1, stayY_1);
                                        Timer.schedule(function () { return watch(); }, 0.1, 0.1, 0);
                                    }
                                    else {
                                        Call.setCameraPosition(sender.con(), stayX_1, stayY_1);
                                    }
                                })();
                            }
                            else {
                                outputFail("No player to unwatch.");
                            }
                            return [2 /*return*/];
                    }
                });
            });
        },
    }), spectate: (0, commands_1.command)(function () {
        /** Mapping between player and original team */
        var spectators = new Map();
        function spectate(target) {
            spectators.set(target, target.team());
            target.forceRespawn();
            target.setTeam(Team.derelict);
            target.forceRespawn();
        }
        function resume(target) {
            if (spectators.get(target) == null)
                return; // this state is possible for a person who left not in spectate
            target.setTeam(spectators.get(target));
            spectators.delete(target);
            target.forceRespawn();
        }
        Events.on(EventType.GameOverEvent, function () { return spectators.clear(); });
        Events.on(EventType.PlayerLeave, function (_a) {
            var player = _a.player;
            return resume(players_1.FishPlayer.get(player));
        });
        return {
            args: ["target:playerOn?"],
            description: "Toggles spectator mode in PVP games.",
            perm: commands_1.Perm.play,
            requirements: [commands_1.Req.gameRunning, commands_1.Req.troll("target")],
            handler: function (_a) {
                var sender = _a.sender, _b = _a.args.target, target = _b === void 0 ? sender : _b, outputSuccess = _a.outputSuccess, f = _a.f;
                if (!config_1.Gamemode.pvp() && !sender.hasPerm("mod"))
                    (0, commands_1.fail)("You do not have permission to spectate on a non-pvp server.");
                if (target !== sender && !sender.ranksAtLeast("admin"))
                    (0, commands_1.fail)("You do not have permission to force other players to spectate.");
                if (spectators.has(target)) {
                    resume(target);
                    outputSuccess(target == sender
                        ? f(templateObject_5 || (templateObject_5 = __makeTemplateObject(["Rejoining game as team ", "."], ["Rejoining game as team ", "."])), target.team()) : f(templateObject_6 || (templateObject_6 = __makeTemplateObject(["Forced ", " out of spectator mode."], ["Forced ", " out of spectator mode."])), target));
                }
                else {
                    spectate(target);
                    outputSuccess(target == sender
                        ? f(templateObject_7 || (templateObject_7 = __makeTemplateObject(["Now spectating. Run /spectate again to resume gameplay."], ["Now spectating. Run /spectate again to resume gameplay."]))) : f(templateObject_8 || (templateObject_8 = __makeTemplateObject(["Forced ", " into spectator mode."], ["Forced ", " into spectator mode."])), target));
                }
            }
        };
    }), help: {
        args: ['name:string?'],
        description: 'Displays a list of all commands under the specified category, or, displays information about one command.',
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var _b;
            var args = _a.args, output = _a.output, sender = _a.sender, allCommands = _a.allCommands;
            var formatCommand = function (name, color) {
                return new funcs_1.StringBuilder()
                    .add("".concat(color, "/").concat(name))
                    .chunk("[white]".concat(allCommands[name].args.map(commands_1.formatArg).join(' ')))
                    .chunk("[lightgray]- ".concat(allCommands[name].description)).str;
            };
            var formatList = function (commandList, color) { return commandList.map(function (c) { return formatCommand(c, color); }).join('\n'); };
            if (args.name && ["selectors", "select", "selector", "@help", "@?"].includes(args.name)) {
                output(config_1.text.selectorsHelp);
            }
            else if (args.name && isNaN(parseInt(args.name)) && !['mod', 'admin', 'member', 'manager', 'trusted'].includes(args.name)) {
                //name is not a number or a category, therefore it is probably a command name
                if (args.name in allCommands && (!allCommands[args.name].isHidden || allCommands[args.name].perm.check(sender))) {
                    if (args.name == "help")
                        achievements_1.Achievements.help_help.grantTo(sender, false);
                    output("Help for command ".concat(args.name, ":\n\t").concat(allCommands[args.name].description, "\n\tUsage: [sky]/").concat(args.name, " [white]").concat(allCommands[args.name].args.map(commands_1.formatArg).join(' '), "\n\tPermission required: ").concat(allCommands[args.name].perm.name));
                }
                else
                    (0, commands_1.fail)("Command \"".concat(args.name, "\" does not exist."));
            }
            else {
                var commands_2 = Object.entries(allCommands).reduce(function (acc, _a) {
                    var _b;
                    var _c;
                    var _d = __read(_a, 2), name = _d[0], data = _d[1];
                    ((_b = acc[_c = data.perm.category()]) !== null && _b !== void 0 ? _b : (acc[_c] = [])).push(name);
                    return acc;
                }, {});
                var chunkedPlayerCommands = (0, funcs_1.to2DArray)(commands_2.player, 15);
                switch (args.name) {
                    case "trusted":
                    case "mod":
                    case "admin":
                    case "manager":
                    case 'member': {
                        var perm = commands_1.Perm.perms[args.name];
                        if (!perm)
                            (0, funcs_1.crash)("Cannot find a color for ".concat(args.name));
                        output("".concat(perm.color, "-- ").concat((0, funcs_1.capitalizeText)(args.name), " commands --\n") + formatList(commands_2[args.name], perm.color));
                        break;
                    }
                    default: {
                        var pageNumber = args.name != undefined ? parseInt(args.name) : 1;
                        var page = (_b = chunkedPlayerCommands[pageNumber - 1]) !== null && _b !== void 0 ? _b : (0, commands_1.fail)("\"".concat(args.name, "\" is an invalid page number."));
                        if (args.name == undefined)
                            output("[sky]For other categories, run [accent]/help [lightgray]<[]trusted[lightgray]|[]mod[lightgray]|[]admin[lightgray]|[]member[lightgray]>[][].");
                        output("[sky]-- Commands page [lightgrey]".concat(pageNumber, "/").concat(chunkedPlayerCommands.length, "[sky] --\n") + formatList(page, '[sky]'));
                    }
                }
            }
        },
    }, msg: {
        args: ['player:playerOn', 'message:string'],
        description: 'Send a message to only one player.',
        perm: commands_1.Perm.chat,
        handler: function (_a) {
            var args = _a.args, sender = _a.sender, output = _a.output, f = _a.f;
            globals_1.recentWhispers[args.player.uuid] = sender.uuid;
            args.player.recentPlayers.clear();
            args.player.recentPlayers.add(sender);
            args.player.sendMessage("".concat(sender.prefixedName, "[lightgray] whispered:[#BBBBBB] ").concat(args.message));
            output(f(templateObject_9 || (templateObject_9 = __makeTemplateObject(["[lightgray]Whispered to ", "[lightgray]:[#BBBBBB] ", ""], ["[lightgray]Whispered to ", "[lightgray]:[#BBBBBB] ", ""])), args.player, args.message));
        },
    }, r: {
        args: ['message:string'],
        description: 'Reply to the most recent message.',
        perm: commands_1.Perm.chat,
        handler: function (_a) {
            var _b;
            var args = _a.args, sender = _a.sender, output = _a.output, f = _a.f;
            var recipient = players_1.FishPlayer.getById((_b = globals_1.recentWhispers[sender.uuid]) !== null && _b !== void 0 ? _b : (0, commands_1.fail)("It doesn't look like someone has messaged you recently. Try whispering to them with [white]\"/msg <player> <message>\""));
            if (!(recipient === null || recipient === void 0 ? void 0 : recipient.connected()))
                (0, commands_1.fail)("The person who last messaged you doesn't seem to exist anymore. Try whispering to someone with [white]\"/msg <player> <message>\"");
            globals_1.recentWhispers[globals_1.recentWhispers[sender.uuid]] = sender.uuid;
            recipient.sendMessage("".concat(sender.name, "[lightgray] whispered:[#BBBBBB] ").concat(args.message));
            output(f(templateObject_10 || (templateObject_10 = __makeTemplateObject(["[lightgray]Whispered to ", "[lightgray]:[#BBBBBB] ", ""], ["[lightgray]Whispered to ", "[lightgray]:[#BBBBBB] ", ""])), recipient, args.message));
        },
    }, trail: {
        args: ['type:string?', 'color:string?'],
        description: 'Use command to see options and toggle trail on/off.',
        perm: commands_1.Perm.none,
        init: function () {
            Timer.schedule(function () {
                return players_1.FishPlayer.forEachPlayer(function (p) { return p.displayTrail(); });
            }, 5, 0.15);
        },
        handler: function (_a) {
            var args = _a.args, sender = _a.sender, output = _a.output, outputFail = _a.outputFail, outputSuccess = _a.outputSuccess;
            //overload 1: type not specified
            if (!args.type) {
                if (sender.trail != null) {
                    sender.trail = null;
                    outputSuccess("Trail turned off.");
                }
                else {
                    output("Available types:[yellow]\n1 - fluxVapor (flowing smoke, long lasting)\n2 - overclocked (diamonds)\n3 - overdriven (squares)\n4 - shieldBreak (smol)\n5 - upgradeCoreBloom (square, long lasting, only orange)\n6 - electrified (tiny spiratic diamonds, but only green)\n7 - unitDust (same as above but round, and can change colors)\n[white]Usage: [orange]/trail [lightgrey]<type> [color/#hex/r,g,b]");
                }
                return;
            }
            //overload 2: type specified
            var trailTypes = {
                "1": 'fluxVapor',
                "2": 'overclocked',
                "3": 'overdriven',
                "4": 'shieldBreak',
                "5": 'upgradeCoreBloom',
                "6": 'electrified',
                "7": 'unitDust',
            };
            var selectedType = trailTypes[args.type];
            if (!selectedType) {
                if (Object.values(trailTypes).includes(args.type))
                    (0, commands_1.fail)("Please use the numeric id to refer to a trail type.");
                else
                    (0, commands_1.fail)("\"".concat(args.type, "\" is not an available type."));
            }
            var color = args.color ? (0, utils_1.getColor)(args.color) : Color.white;
            if (color instanceof Color) {
                sender.trail = {
                    type: selectedType,
                    color: color,
                };
            }
            else {
                outputFail("[scarlet]Sorry, \"".concat(args.color, "\" is not a valid color.\n[yellow]Color can be in the following formats:\n[pink]pink [white]| [gray]#696969 [white]| 255,0,0."));
            }
        },
    }, ohno: (0, commands_1.command)({
        args: [],
        description: 'Spawns an ohno.',
        perm: commands_1.Perm.play,
        init: function () {
            var Ohnos = {
                enabled: true,
                ohnos: new Array(),
                makeOhno: function (team, x, y) {
                    var ohnoType = Vars.content.unit("dp-ohno");
                    if (ohnoType) {
                        var ohno = ohnoType.spawn(team, x, y);
                        this.ohnos.push(ohno);
                        return ohno;
                    }
                    else {
                        var ohno = UnitTypes.atrax.create(team);
                        ohno.set(x, y);
                        ohno.type = UnitTypes.alpha;
                        ohno.apply(StatusEffects.disarmed, Number.MAX_SAFE_INTEGER);
                        ohno.resetController(); //does this work?
                        ohno.add();
                        this.ohnos.push(ohno);
                        return ohno;
                    }
                },
                updateLength: function () {
                    this.ohnos = this.ohnos.filter(function (o) { return o && o.isAdded() && !o.dead; });
                },
                checkAchievement: function () {
                    var e_3, _a;
                    try {
                        for (var _b = __values(this.ohnos), _c = _b.next(); !_c.done; _c = _b.next()) {
                            var ohno = _c.value;
                            var player = ohno.getPlayer();
                            if (player)
                                achievements_1.Achievements.ohno.grantTo(players_1.FishPlayer.get(player), false);
                        }
                    }
                    catch (e_3_1) { e_3 = { error: e_3_1 }; }
                    finally {
                        try {
                            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                        }
                        finally { if (e_3) throw e_3.error; }
                    }
                },
                killAll: function () {
                    this.ohnos.forEach(function (ohno) { var _a; return (_a = ohno === null || ohno === void 0 ? void 0 : ohno.kill) === null || _a === void 0 ? void 0 : _a.call(ohno); });
                    this.ohnos = [];
                },
                amount: function () {
                    return this.ohnos.length;
                },
            };
            Events.on(EventType.GameOverEvent, function (_) {
                Ohnos.killAll();
            });
            Timer.schedule(function () { return Ohnos.checkAchievement(); }, 1, 2);
            return Ohnos;
        },
        requirements: [
            commands_1.Req.gameRunning, commands_1.Req.modeNot("pvp"),
            commands_1.Req.unitExists("You cannot spawn ohnos while dead.")
        ],
        handler: function (_a) {
            var sender = _a.sender, Ohnos = _a.data;
            if (!Ohnos.enabled)
                (0, commands_1.fail)("Ohnos have been temporarily disabled.");
            Ohnos.updateLength();
            if (Ohnos.ohnos.length >= (Groups.player.size() + 1) ||
                sender.team().data().countType(UnitTypes.alpha) >= Units.getCap(sender.team()))
                (0, commands_1.fail)("Sorry, the max number of ohno units has been reached.");
            if ((0, utils_1.nearbyEnemyTile)((sender.unit()), 6) != null)
                (0, commands_1.fail)("Too close to an enemy building!");
            if (!Vars.fogControl.isDiscovered(sender.team(), World.conv(sender.player.x), World.conv(sender.player.y)))
                (0, commands_1.fail)("Cannot spawn ohnos in fog.");
            if (!UnitTypes.alpha.supportsEnv(Vars.state.rules.env))
                (0, commands_1.fail)("Ohnos cannot survive in this map.");
            Ohnos.makeOhno(sender.team(), sender.player.x, sender.player.y);
        },
    }), ranks: {
        args: [],
        description: 'Displays information about all ranks.',
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var output = _a.output, copy = _a.copy;
            output("List of ranks:\n" +
                Object.values(ranks_1.Rank.ranks)
                    .map(function (rank) { return "".concat(copy(rank.prefix), " ").concat(rank.color).concat((0, funcs_1.capitalizeText)(rank.name), "[]: ").concat(rank.color).concat(rank.description, "[]\n"); })
                    .join("") +
                "List of flags:\n" +
                Object.values(ranks_1.RoleFlag.flags)
                    .map(function (flag) { return "".concat(copy(flag.prefix), " ").concat(flag.color).concat((0, funcs_1.capitalizeText)(flag.name), "[]: ").concat(flag.color).concat(flag.description, "[]\n"); })
                    .join(""));
        },
    }, rules: {
        args: ['player:playerOn?'],
        description: 'Displays the server rules.',
        perm: commands_1.Perm.none,
        requirements: [commands_1.Req.troll("player")],
        handler: function (_a) {
            var _b;
            var args = _a.args, sender = _a.sender, output = _a.output, outputSuccess = _a.outputSuccess, f = _a.f, lastUsedSuccessfullySender = _a.lastUsedSuccessfullySender;
            var target = (_b = args.player) !== null && _b !== void 0 ? _b : sender;
            if (target !== sender) {
                if (!sender.hasPerm("warn"))
                    (0, commands_1.fail)("You do not have permission to show rules to other players.");
                if (!sender.canModerate(target))
                    commands_1.Req.cooldown(funcs_1.Duration.minutes(10))({ lastUsedSuccessfullySender: lastUsedSuccessfullySender });
            }
            void target.showRules(["No"]).then(function (option) {
                if (option == "No") {
                    target.kick("You must agree to the rules to play on this server. Rejoin to agree to the rules.", 1);
                    if (target !== sender)
                        outputSuccess('Player rejected the rules and was kicked.');
                }
                else if (option == null) {
                    if (target !== sender)
                        output('Player closed the menu.');
                }
                else {
                    if (target !== sender)
                        outputSuccess('Player acknowledged the rules.');
                }
            });
            if (target !== sender)
                outputSuccess(f(templateObject_11 || (templateObject_11 = __makeTemplateObject(["Reminded ", " of the rules."], ["Reminded ", " of the rules."])), target));
        },
    }, void: {
        args: ["player:playerOn?"],
        description: 'Warns other players about power voids.',
        perm: commands_1.Perm.play,
        requirements: function (_a) {
            var args = _a.args;
            return [
                commands_1.Req.mode("attack"),
                args.player ? commands_1.Req.cooldown(20000) : commands_1.Req.cooldownGlobal(10000),
                commands_1.Req.troll("player"),
            ];
        },
        handler: function (_a) {
            var args = _a.args, sender = _a.sender, outputSuccess = _a.outputSuccess, f = _a.f;
            if (args.player) {
                if (!sender.hasPerm("trusted"))
                    (0, commands_1.fail)("You do not have permission to show popups to other players, please run /void with no arguments to send a chat message to everyone.");
                void menus_1.Menu.menu("\uf83f [scarlet]WARNING[] \uf83f", "[white]Don't break the Power Void (\uF83F), it's a trap!\nPower voids disable anything they are connected to.\nIf you break it, [scarlet]you will get attacked[] by enemy units.\nPlease stop attacking and [lime]build defenses[] first!", ["I understand"], args.player, { onCancel: 'null' }).then(function () { return outputSuccess(f(templateObject_12 || (templateObject_12 = __makeTemplateObject(["Player ", " acknowledged the warning."], ["Player ", " acknowledged the warning."])), args.player)); });
                (0, utils_1.logAction)("showed void warning", sender, args.player);
                outputSuccess(f(templateObject_13 || (templateObject_13 = __makeTemplateObject(["Warned ", " about power voids with a popup message."], ["Warned ", " about power voids with a popup message."])), args.player));
            }
            else {
                Call.sendMessage("[white]Don't break the Power Void (\uF83F), it's a trap!\nPower voids disable anything they are connected to. If you break it, [scarlet]you will get attacked[] by enemy units.\nPlease stop attacking and [lime]build defenses[] first!");
            }
        },
    }, team: {
        args: ['team:team', 'reason:string?'],
        description: 'Changes your team.',
        perm: commands_1.Perm.changeTeam,
        handler: function (_a) {
            var _b;
            var sender = _a.sender, _c = _a.args, team = _c.team, reason = _c.reason, outputSuccess = _a.outputSuccess, f = _a.f;
            if (config_1.Gamemode.sandbox() && globals_1.fishState.peacefulMode && !sender.hasPerm("admin"))
                (0, commands_1.fail)("You do not have permission to change teams because peaceful mode is on.");
            if (config_1.Gamemode.sandbox() && team === Vars.state.rules.waveTeam && !sender.hasPerm("admin"))
                (0, commands_1.fail)("You do not have permission to change to the wave team on sandbox.");
            if (!config_1.Gamemode.cheatsOk() && !sender.hasPerm("mod") && !reason)
                (0, commands_1.fail)("Please specify a reason for changing teams.");
            if (!sender.hasPerm("changeTeamExternal")) {
                if (team.data().cores.size <= 0)
                    (0, commands_1.fail)("You do not have permission to change to a team with no cores.");
                if (!sender.player.dead() && !((_b = sender.unit()) === null || _b === void 0 ? void 0 : _b.spawnedByCore))
                    sender.forceRespawn();
            }
            if (!sender.hasPerm("mod"))
                sender.changedTeam = true;
            sender.setTeam(team);
            outputSuccess(f(templateObject_14 || (templateObject_14 = __makeTemplateObject(["Changed your team to ", "."], ["Changed your team to ", "."])), team));
            if (reason && !config_1.Gamemode.cheatsOk())
                (0, utils_1.logAction)("changed team to ".concat(team.name, " on ").concat((0, funcs_1.escapeTextDiscord)(Vars.state.map.plainName()), " with reason ").concat((0, funcs_1.escapeTextDiscord)(reason)), sender);
        },
    }, teamp: {
        args: ['team:team', 'target:playerOn'],
        description: 'Changes the team of a player.',
        perm: commands_1.Perm.changeTeam,
        handler: function (_a) {
            var _b;
            var sender = _a.sender, _c = _a.args, team = _c.team, target = _c.target, outputSuccess = _a.outputSuccess, f = _a.f;
            if (!sender.canModerate(target, true, "mod", true))
                (0, commands_1.fail)(f(templateObject_15 || (templateObject_15 = __makeTemplateObject(["You do not have permission to change the team of ", ""], ["You do not have permission to change the team of ", ""])), target));
            if (config_1.Gamemode.sandbox() && globals_1.fishState.peacefulMode && !sender.hasPerm("admin"))
                (0, commands_1.fail)("You do not have permission to change teams because peaceful mode is on.");
            if (!sender.hasPerm("changeTeamExternal")) {
                if (team.data().cores.size <= 0)
                    (0, commands_1.fail)("You do not have permission to change to a team with no cores.");
                if (!target.player.dead() && !((_b = target.unit()) === null || _b === void 0 ? void 0 : _b.spawnedByCore))
                    target.forceRespawn();
            }
            target.setTeam(team);
            outputSuccess(f(templateObject_16 || (templateObject_16 = __makeTemplateObject(["Changed team of player ", " to ", "."], ["Changed team of player ", " to ", "."])), target, team));
        },
    }, rank: {
        args: ['player:player'],
        description: 'Displays the rank of a player.',
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var args = _a.args, output = _a.output, f = _a.f;
            output(f(templateObject_17 || (templateObject_17 = __makeTemplateObject(["Player ", "'s rank is ", "."], ["Player ", "'s rank is ", "."])), args.player, args.player.rank));
        },
    }, forcevnw: {
        args: ["force:boolean?"],
        description: 'Force skip to the next wave.',
        perm: commands_1.Perm.admin,
        handler: function (_a) {
            var allCommands = _a.allCommands, sender = _a.sender, _b = _a.args.force, force = _b === void 0 ? true : _b;
            if (allCommands.vnw.data.manager.session == null) {
                if (!force)
                    (0, commands_1.fail)("Cannot clear votes for VNW because no vote is currently ongoing.");
                (0, utils_1.skipWaves)(1, true);
            }
            else {
                if (force)
                    Call.sendMessage("VNW: [green]Vote was forced by admin [yellow]".concat(sender.name, "[green], skipping wave."));
                else
                    Call.sendMessage("VNW: [red]Votes cleared by admin [yellow]".concat(sender.name, "[red]."));
                allCommands.vnw.data.manager.forceVote(force, null);
            }
        },
    }, vnw: (0, commands_1.command)({
        args: ["waves:number?"],
        description: "Vote to start the next wave.",
        perm: commands_1.Perm.play,
        init: function () {
            var waveUnits = new Seq();
            Events.on(EventType.WaveEvent, function () {
                if (Vars.state.rules.mode().name() === "survival") {
                    waveUnits = Groups.unit.copy().retainAll(function (u) { return u.team == Vars.state.rules.waveTeam; });
                }
            });
            return {
                waveUnitsAlive: function () {
                    return waveUnits.contains(boolf(function (u) { return !u.dead && u.team == Vars.state.rules.waveTeam; }));
                },
                manager: new votes_1.VoteManager(funcs_1.Duration.minutes(1.5))
                    .on("success", function (_, data) { return (0, utils_1.skipWaves)(data, true); })
                    .on("vote passed", function () { return Call.sendMessage('VNW: [green]Vote passed, skipping to next wave.'); })
                    .on("vote failed", function () { return Call.sendMessage('VNW: [red]Vote failed.'); })
                    .on("player vote change", function (t, data, player) { return Call.sendMessage("VNW: ".concat(player.name, " [white] has voted on skipping [accent]").concat(data, "[white] wave(s). [green]").concat(t.currentVotes(), "[white] votes, [green]").concat(t.requiredVotes(), "[white] required.")); })
                    .on("player vote removed", function (t, data, player) { return Call.sendMessage("VNW: ".concat(player.name, " [white] has left. [green]").concat(t.currentVotes(), "[white] votes, [green]").concat(t.requiredVotes(), "[white] required.")); }),
            };
        },
        requirements: [commands_1.Req.cooldown(3000), commands_1.Req.integerRange("waves", 1, 15), commands_1.Req.mode("survival", "testsrv"), commands_1.Req.gameRunning],
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var _c;
                var sender = _b.sender, waves = _b.args.waves, _d = _b.data, manager = _d.manager, waveUnitsAlive = _d.waveUnitsAlive;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            if (waveUnitsAlive())
                                (0, commands_1.fail)("You can only run /vnw when all units from previous waves are dead.");
                            if (!!manager.session) return [3 /*break*/, 4];
                            if (!(waves !== null && waves !== void 0)) return [3 /*break*/, 1];
                            _c = waves;
                            return [3 /*break*/, 3];
                        case 1: return [4 /*yield*/, menus_1.Menu.menu("Start a Next Wave Vote", "Select the amount of waves you would like to skip.", [1, 5, 10], sender, {
                                includeCancel: true,
                                optionStringifier: function (n) { return "".concat(n, " waves"); }
                            })];
                        case 2:
                            _c = (waves = _e.sent());
                            _e.label = 3;
                        case 3:
                            _c;
                            if (manager.session) {
                                //Someone else started a vote
                                if (manager.session.data != waves)
                                    (0, commands_1.fail)("Someone else started a vote with a different number of waves to skip.");
                                else
                                    manager.vote(sender, sender.voteWeight(), waves);
                            }
                            else {
                                manager.start(sender, sender.voteWeight(), waves);
                            }
                            return [3 /*break*/, 5];
                        case 4:
                            manager.vote(sender, sender.voteWeight(), null);
                            _e.label = 5;
                        case 5: return [2 /*return*/];
                    }
                });
            });
        }
    }), forcertv: {
        args: ["force:boolean?"],
        description: 'Force skip to the next map.',
        perm: commands_1.Perm.admin,
        handler: function (_a) {
            var _b = _a.args.force, force = _b === void 0 ? true : _b, sender = _a.sender, allCommands = _a.allCommands;
            if (allCommands.rtv.data.manager.session == null) {
                if (!force)
                    (0, commands_1.fail)("Cannot clear votes for RTV because no vote is currently ongoing.");
                allCommands.rtv.data.manager.forceVote(true, {});
            }
            else {
                if (force)
                    Call.sendMessage("RTV: [green]Vote was forced by admin [yellow]".concat(sender.name, "[green]."));
                else
                    Call.sendMessage("RTV: [red]Votes cleared by admin [yellow]".concat(sender.name, "[red]."));
                allCommands.rtv.data.manager.forceVote(force, null);
            }
        }
    }, rtv: (0, commands_1.command)({
        args: [],
        description: 'Rock the vote to change map.',
        perm: commands_1.Perm.play,
        init: function () { return ({
            manager: new votes_1.VoteManager(funcs_1.Duration.minutes(5), config_1.Gamemode.hexed() ? ["fractionOfVoters", 1] : undefined) //Require unanimity in Hexed, as it is often 1 v everyone
                .on("success", function () { return (0, utils_1.neutralGameover)(); })
                .on("vote passed", function () { return Call.sendMessage("RTV: [green]Vote has passed, changing map."); })
                .on("vote failed", function () { return Call.sendMessage("RTV: [red]Vote failed."); })
                .on("player vote change", function (t, _, player, oldVote, newVote) {
                var overrideIsSame = Reflect.get(Vars.maps, "nextMapOverride") == Vars.state.map;
                Call.sendMessage("RTV: ".concat(player.name, "[white] ").concat(oldVote == newVote ? "still " : "", "wants to ").concat(overrideIsSame ? "restart" : "change", " the map. [green]").concat(t.currentVotes(), "[white] votes, [green]").concat(t.requiredVotes(), "[white] required."));
            })
                .on("player vote removed", function (t, _, player) { return Call.sendMessage("RTV: ".concat(player.name, "[white] has left the game. [green]").concat(t.currentVotes(), "[white] votes, [green]").concat(t.requiredVotes(), "[white] required.")); })
        }); },
        requirements: [commands_1.Req.cooldown(10000), commands_1.Req.gameRunning],
        handler: function (_a) {
            var sender = _a.sender, manager = _a.data.manager;
            manager.vote(sender, 1, 0); //No weighting for RTV except for removing AFK players
        }
    }), votekick: (0, commands_1.command)(function () {
        function voteChangeMessage(player, target, votes, requiredVotes) {
            return "[lightgray]".concat(player, "[lightgray] has voted on kicking[orange] ").concat(target.prefixedName, "[lightgray].[accent] (").concat(votes, "/").concat(requiredVotes, ")\n[lightgray]Type[orange] /vote <y/n>[] to agree.");
        }
        var votekickmanager = new votes_1.VoteManager(funcs_1.Duration.seconds(22), ["custom", function () { return Groups.player.size() <= 4 ? 2 : Groups.player.size() <= 12 ? 3 : 4; }], 
        //this line is still necessary to count votes correctly if a player changes team
        function (fishP, _a) {
            var _b = __read(_a, 1), target = _b[0];
            return (fishP.team() == target.team() || fishP.hasPerm("voteOtherTeams")) && fishP != target;
        })
            //these messages should be kept identical to vanilla so that mods that add buttons and stuff still work
            .on("success", function (t, _a) {
            var _b = __read(_a, 1), target = _b[0];
            return target.kick(Packets.KickReason.vote, NetServer.kickDuration * 1000);
        })
            .on("vote failed", function (t) { return Call.sendMessage("[lightgray]Vote failed. Not enough votes to kick[orange] ".concat(t.session.data[0].name, "[lightgray].")); })
            //use "success" to print the message so that it also fires on forced votes
            .on("success", function (t, _a) {
            var _b = __read(_a, 1), target = _b[0];
            return Call.sendMessage("[orange]Vote passed.[scarlet] ".concat(target.name, "[orange] will be banned from the server for ").concat(NetServer.kickDuration / 60, " minutes."));
        })
            .on("player vote change", function (t, _a, player) {
            var _b = __read(_a, 1), target = _b[0];
            return Call.sendMessage(voteChangeMessage(player.prefixedName, target, t.currentVotes(), t.requiredVotes()));
        });
        Events.on(EventType.PlayerLeave, function (e) {
            var _a;
            var player = e.player;
            var fishP = players_1.FishPlayer.get(player);
            if (((_a = votekickmanager.session) === null || _a === void 0 ? void 0 : _a.data[0]) == fishP) {
                //Anti votekick evasion
                var votes_2 = votekickmanager.currentVotes();
                var shouldPass = function () {
                    if (fishP.hasPerm("bypassVotekick"))
                        return false;
                    if (fishP.hasPerm("bypassVoteFreeze"))
                        return votes_2 >= votekickmanager.requiredVotes();
                    if (fishP.suspicionLevel() < 2)
                        return votes_2 >= 2;
                    return votes_2 >= 1;
                };
                if (shouldPass()) {
                    votekickmanager.forceVote(true, null);
                }
                //otherwise, wait till the timer ends
            }
        });
        return {
            args: ["target:playerOn", "reason:string"],
            description: "Starts a vote to kick a player.",
            perm: commands_1.Perm.none,
            data: votekickmanager,
            handler: function (_a) {
                var _b = _a.args, target = _b.target, reason = _b.reason, sender = _a.sender, f = _a.f;
                if (sender.team() != target.team() && !sender.hasPerm("voteOtherTeams"))
                    (0, commands_1.fail)("You do not have permission to votekick players on other teams.");
                if (sender == target)
                    (0, commands_1.fail)("You can't vote to kick yourself.");
                if (Groups.player.size() < 3)
                    (0, commands_1.fail)("At least 3 players are needed to start a votekick.");
                if (target.hasPerm("bypassVotekick"))
                    (0, commands_1.fail)(f(templateObject_18 || (templateObject_18 = __makeTemplateObject(["Player ", " cannot be votekicked."], ["Player ", " cannot be votekicked."])), target));
                if (votekickmanager.session) {
                    if (target != votekickmanager.session.data[0])
                        (0, commands_1.fail)("A vote is already in progress.");
                    else
                        votekickmanager.vote(sender, 1, null);
                }
                else {
                    //Start a new votekick
                    if ((0, utils_1.filterMessage)(sender, reason, true, "strict")) {
                        reason = config_1.text.chatFilterReplacement.highlight() + config_1.text.chatFilterReplacement.message();
                        if (!sender.hasPerm("votekick"))
                            return; //the filterMessage() call may cause automod to stop the player, if this happens abort
                    }
                    if ((0, automod_1.checkVotekickAction)(sender, [target, sender], true) != "allow")
                        return;
                    votekickmanager.start(sender, 1, [target, sender]);
                    var message = "[lightgray]Reason:[orange] ".concat(reason, "[lightgray].");
                    if (sender.hasPerm("chat"))
                        Call.sendMessage(message);
                    else
                        players_1.FishPlayer.messageMuted(message);
                    //These conditions could be implemented in a simpler way
                    //but I want to keep the funny "server has voted on" messages
                    if (sender.stelled()) {
                        if (sender.hasPerm("bypassVotekick")) {
                            //Easter egg
                            Call.sendMessage(voteChangeMessage("[scarlet]Server", sender, "\u221E", votekickmanager.requiredVotes()));
                            Call.sendMessage("[scarlet]Error: failed to kick player ".concat(sender.prefixedName, "[scarlet]\n\t\tat rhino.gen.fish_commands_js_15._c_initialize_106(fish/commands.js:1139)\n\t[scarlet]Error: failed to cancel votekick\n\t\tat rhino.gen.fish_commands_js_15._c_initialize_106(fish/commands.js:1139)"));
                        }
                        else {
                            Call.sendMessage(voteChangeMessage("[scarlet]Server", sender, "\u221E", votekickmanager.requiredVotes()));
                            sender.kick("You are not allowed to votekick other players while marked.", 2);
                            votekickmanager.forceVote(false, null);
                        }
                    }
                    else if (sender.hasPerm("immediatelyVotekickNewPlayers") && target.isSuspicious("high")) {
                        Call.sendMessage(voteChangeMessage("[scarlet]Server", target, votekickmanager.requiredVotes(), votekickmanager.requiredVotes()));
                        votekickmanager.forceVote(true, null);
                    }
                    else if (target.isSuspicious("high")) {
                        votekickmanager.voteCustom(1);
                        Call.sendMessage(voteChangeMessage("[scarlet]Server", target, votekickmanager.currentVotes(), votekickmanager.requiredVotes()));
                    }
                    else if (target.hasPerm("trusted")) {
                        votekickmanager.voteCustom(-2);
                        Call.sendMessage(voteChangeMessage("[scarlet]Server", target, votekickmanager.currentVotes(), votekickmanager.requiredVotes()));
                    }
                }
            }
        };
    }), vote: {
        args: ["vote:string"],
        description: "Vote on an active votekick.",
        perm: commands_1.Perm.votekick,
        handler: function (_a) {
            var sender = _a.sender, vote = _a.args.vote, allCommands = _a.allCommands, output = _a.output;
            var votekickmanager = allCommands.votekick.data;
            if (!votekickmanager.session)
                (0, commands_1.fail)("Nobody is being voted on. To start a votekick, use [accent]/votekick <target> <reason>[]");
            var canCancelBecauseInitiator = sender == votekickmanager.session.data[1] && sender.suspicionLevel() == 0;
            var boolVote = (0, utils_1.getBool)(vote);
            if (boolVote != null) {
                var result = (0, automod_1.checkVotekickAction)(sender, votekickmanager.session.data, false);
                if (result == "block")
                    return;
                else if (result == "cancel")
                    votekickmanager.forceVote(false, null);
                votekickmanager.vote(sender, boolVote ? 1 : -1, null);
                if ((sender.hasPerm("cancelVotekick") || canCancelBecauseInitiator) && boolVote == false) {
                    output("Voted no. You have permission to immediately end this votekick: run [accent]/vote c[] to cancel the vote.");
                }
                if (sender.hasPerm("kick") && boolVote == true) {
                    output("Voted yes. You have permission to use [accent]/kick[], consider using that instead unless you are kicking a player for unintentionally harming the team.");
                }
            }
            else {
                switch (vote.toLowerCase()) {
                    case "cancel":
                    case "c":
                        if (canCancelBecauseInitiator) {
                            Call.sendMessage("[lightgray]Vote canceled by initiator[orange] ".concat(sender.prefixedName, "[lightgray]."));
                        }
                        else {
                            if (!sender.hasPerm("cancelVotekick"))
                                (0, commands_1.fail)("You do not have permission to cancel votekicks.");
                            Call.sendMessage("[lightgray]Vote canceled by staff member[orange] ".concat(sender.prefixedName, "[lightgray]."));
                        }
                        votekickmanager.forceVote(false, null);
                        break;
                    case "force":
                    case "f":
                        if (!sender.hasPerm("kick"))
                            (0, commands_1.fail)("You do not have permission to force votekicks.");
                        Call.sendMessage("[lightgray]Vote forced by staff member[orange] ".concat(sender.prefixedName, "[lightgray]."));
                        votekickmanager.forceVote(true, null);
                        break;
                }
            }
        }
    }, forcenextmap: {
        args: ["map:mapOrRandom"],
        description: 'Override the next map in queue.',
        perm: commands_1.Perm.admin.exceptModes({
            testsrv: commands_1.Perm.play
        }),
        handler: function (_a) {
            var allCommands = _a.allCommands, args = _a.args, sender = _a.sender, outputSuccess = _a.outputSuccess, f = _a.f;
            Vars.maps.setNextMapOverride(args.map == "random" ? null : args.map);
            if (allCommands.nextmap.data.voteEndTime() > -1) {
                //Cancel /nextmap vote if it's ongoing
                allCommands.nextmap.data.resetVotes();
                Call.sendMessage("[red]Admin ".concat(sender.name, "[red] has cancelled the vote. The next map will be ").concat(args.map == "random" ? "random" : "[yellow]".concat(args.map.name()), "."));
            }
            else {
                outputSuccess(f(templateObject_19 || (templateObject_19 = __makeTemplateObject(["Forced the next map to be ", "."], ["Forced the next map to be ", "."])), args.map == "random" ? "random" : "\"".concat(args.map.name(), "\" by ").concat(args.map.author())));
            }
        },
    }, maps: {
        args: [],
        description: 'Lists the available maps.',
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var output = _a.output, copy = _a.copy;
            output("[yellow]Use [white]/nextmap [lightgray]<map name> [yellow]to vote on a map.\n\n[blue]Available maps:\n_________________________\n".concat(Vars.maps.customMaps().toArray().map(function (map) {
                return "[yellow]".concat(copy(map.name()));
            }).join("\n")));
        }
    }, nextmap: (0, commands_1.command)(function () {
        var random = {
            name: function () { return "[lightgray]Random"; },
            plainName: function () { return "random"; }
        };
        var votes = new Map();
        var lastVoteCount = 0;
        var lastVoteTime = 0;
        var voteEndTime = -1;
        var voteDuration = funcs_1.Duration.minutes(1.5);
        var task = null;
        function resetVotes(clearPreviousTurnoutData) {
            if (clearPreviousTurnoutData === void 0) { clearPreviousTurnoutData = false; }
            votes.clear();
            voteEndTime = -1;
            if (clearPreviousTurnoutData)
                lastVoteTime = 0;
            task === null || task === void 0 ? void 0 : task.cancel();
        }
        function getMapData() {
            var map = __spreadArray([], __read(votes.values()), false).reduce(function (acc, map) { return (acc.increment(map), acc); }, new ObjectIntMap());
            var out = new Seq(map.size);
            map.forEach(function (_a) {
                var key = _a.key, value = _a.value;
                return out.add({ key: key, value: value });
            });
            return out;
        }
        function showVotes() {
            Call.sendMessage("[green]Current votes:\n------------------------------\n".concat(getMapData().map(function (_a) {
                var map = _a.key, votes = _a.value;
                return "[cyan]".concat(map.name(), "[yellow]: ").concat(votes);
            }).toString("\n")));
        }
        function startVote() {
            voteEndTime = Date.now() + voteDuration;
            task = Timer.schedule(endVote, voteDuration / 1000);
        }
        function endVote() {
            if (voteEndTime == -1)
                return; //aborted somehow
            if (votes.size == 0)
                return; //no votes?
            if (votes.size + 2 <= lastVoteCount && (Date.now() - lastVoteTime) < funcs_1.Duration.minutes(10)) {
                //If the number of votes is 2 less than the previous number of votes for a vote in the past 10 minutes, abor
                Call.sendMessage("[cyan]Next Map Vote: [scarlet]Vote aborted because a previous vote had significantly higher turnout");
                resetVotes();
                return;
            }
            else {
                lastVoteTime = Date.now();
                lastVoteCount = votes.size;
            }
            var mapData = getMapData();
            var highestVoteCount = mapData.max(floatf(function (e) { return e.value; })).value;
            var highestVotedMaps = mapData.select(function (e) { return e.value == highestVoteCount; });
            var winner;
            if (highestVotedMaps.size > 1) {
                winner = highestVotedMaps.random().key;
                Call.sendMessage("[green]There was a tie between the following maps:\n".concat(highestVotedMaps.map(function (_a) {
                    var map = _a.key, votes = _a.value;
                    return "[cyan]".concat(map.name(), "[yellow]: ").concat(votes);
                }).toString("\n"), "\n[green]Picking random winner: [yellow]").concat(winner.name()));
            }
            else {
                winner = highestVotedMaps.get(0).key;
                Call.sendMessage("[green]Map voting complete! The next map will be [yellow]".concat(winner.name(), " [green]with [yellow]").concat(highestVoteCount, "[green] votes."));
            }
            Vars.maps.setNextMapOverride(winner == random ? null : winner);
            resetVotes();
        }
        (0, utils_1.registerEventListenerFirst)(EventType.GameOverEvent, function () {
            //Only count the vote if it's been ongoing for at least 10 seconds OR has at least 3 votes
            if (voteEndTime - voteDuration + funcs_1.Duration.seconds(10) < Date.now() || votes.size >= 3)
                endVote();
            else
                resetVotes(true);
        });
        Events.on(EventType.PlayerLeave, function (e) {
            votes.delete(players_1.FishPlayer.get(e.player));
        });
        return {
            args: ['map:mapOrRandom'],
            description: 'Allows you to vote for the next map. Use /maps to see all available maps.',
            perm: commands_1.Perm.play,
            data: { votes: votes, voteEndTime: function () { return voteEndTime; }, resetVotes: resetVotes, endVote: endVote },
            requirements: [commands_1.Req.cooldown(10000)],
            handler: function (_a) {
                var args = _a.args, sender = _a.sender;
                var map = args.map === "random" ? random : args.map;
                if (config_1.Gamemode.testsrv())
                    (0, commands_1.fail)("Please use /forcenextmap instead.");
                if (votes.get(sender) == map)
                    (0, commands_1.fail)("You have already voted for this map.");
                if (voteEndTime == -1) {
                    if ((Date.now() - lastVoteTime) < funcs_1.Duration.minutes(1))
                        (0, commands_1.fail)("Please wait 1 minute before starting a new map vote.");
                    startVote();
                    votes.set(sender, map);
                    Call.sendMessage("[cyan]Next Map Vote: ".concat(sender.name, "[cyan] started a map vote, and voted for [yellow]").concat(map.name(), "[cyan]. Use [white]/nextmap ").concat(map.plainName(), "[] to add your vote, or run [white]/maps[] to see other available maps."));
                }
                else {
                    votes.set(sender, map);
                    Call.sendMessage("[cyan]Next Map Vote: ".concat(sender.name, "[cyan] voted for [yellow]").concat(map.name(), "[cyan]. Time left: [scarlet]").concat((0, utils_1.formatTimeRelative)(voteEndTime, true)));
                    showVotes();
                }
            }
        };
    }), surrender: (0, commands_1.command)(function () {
        var prefix = "[orange]Surrender[white]: ";
        var managers = Team.all.map(function (team) {
            return new votes_1.VoteManager(funcs_1.Duration.minutes(1.5), ["fractionOfVoters", config_1.Gamemode.hexed() ? 1 : 3 / 4], function (p) { return p.team() == team; })
                .on("success", function () { return team.cores().copy().each(function (c) { return c.kill(); }); })
                .on("vote passed", function () { return Call.sendMessage(prefix + "Team ".concat(team.coloredName(), " has voted to forfeit this match.")); })
                .on("vote failed", function (t) { return t.messageEligibleVoters(prefix + "Team ".concat(team.coloredName(), " has chosen not to forfeit this match.")); })
                .on("player vote change", function (t, _, player, oldVote, newVote) { return t.messageEligibleVoters(prefix + "".concat(player.name, "[white] ").concat(oldVote == newVote ? "still " : "", "wants to forfeit this match. [orange]").concat(t.currentVotes(), "[white] votes, [orange]").concat(t.requiredVotes(), "[white] required.")); })
                .on("player vote removed", function (t, _, player) { return t.messageEligibleVoters(prefix + "Player ".concat(player.name, "[white] has left the game. [orange]").concat(t.currentVotes(), "[white] votes, [orange]").concat(t.requiredVotes(), "[white] required.")); });
        });
        globals_1.FishEvents.on("playerTeamChange", function (_, fishP, previous) {
            managers[previous.id].unvote(fishP);
        });
        return {
            args: ["force:boolean?", "team:team?"],
            description: "Vote to surrender to the enemy team.",
            perm: commands_1.Perm.play,
            requirements: function (_a) {
                var sender = _a.sender;
                return [
                    commands_1.Req.mode("pvp"), commands_1.Req.teamAlive,
                    commands_1.Req.cooldown(sender.ranksAtLeast("mod") ? 5000 : 20000)
                ];
            },
            data: { managers: managers },
            handler: function (_a) {
                return __awaiter(this, arguments, void 0, function (_b) {
                    var t, manager;
                    var sender = _b.sender, _c = _b.args, force = _c.force, team = _c.team;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                t = sender.hasPerm("admin") && team ? team : sender.team();
                                manager = managers[t.id];
                                if (!(sender.hasPerm("admin") && force != undefined)) return [3 /*break*/, 4];
                                if (!force) return [3 /*break*/, 2];
                                return [4 /*yield*/, menus_1.Menu.confirmDangerous(sender, "Are you sure you want to force team ".concat(t.coloredName(), "[] to lose?"))];
                            case 1:
                                _d.sent();
                                manager.messageEligibleVoters(prefix + "Vote forced by admin ".concat(sender.name, "[white]."));
                                Call.sendMessage(prefix + "Team ".concat(t.coloredName(), " has voted to forfeit this match."));
                                return [3 /*break*/, 3];
                            case 2:
                                manager.messageEligibleVoters(prefix + "Votes cleared by admin ".concat(sender.name, "[white]."));
                                _d.label = 3;
                            case 3:
                                manager.forceVote(force, {});
                                return [2 /*return*/];
                            case 4:
                                if (!(manager.getEligibleVoters().length == 1)) return [3 /*break*/, 6];
                                return [4 /*yield*/, menus_1.Menu.confirmDangerous(sender, "Are you really sure you want to surrender? All of your buildings will be destroyed and the enemy team will win.")];
                            case 5:
                                _d.sent();
                                _d.label = 6;
                            case 6:
                                manager.vote(sender, 1, {});
                                return [2 /*return*/];
                        }
                    });
                });
            },
        };
    }), stats: {
        args: ["target:player", "global:boolean?"],
        perm: commands_1.Perm.none,
        description: "Views a player's stats.",
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var _c, stats;
                var _d = _b.args, target = _d.target, _e = _d.global, global = _e === void 0 ? false : _e, output = _b.output, player = _b.player, f = _b.f;
                return __generator(this, function (_f) {
                    switch (_f.label) {
                        case 0:
                            player(target);
                            if (!!target.dataSynced) return [3 /*break*/, 5];
                            _f.label = 1;
                        case 1:
                            _f.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, target.downloadData()];
                        case 2:
                            _f.sent();
                            return [3 /*break*/, 4];
                        case 3:
                            _c = _f.sent();
                            (0, commands_1.fail)("Error fetching data.");
                            return [3 /*break*/, 4];
                        case 4:
                            target.dataSynced = true;
                            _f.label = 5;
                        case 5:
                            stats = global ? target.globalStats : target.stats;
                            output(f(templateObject_20 || (templateObject_20 = __makeTemplateObject(["[accent]Statistics for player ", " ", ":\n(note: we started recording statistics on 22 Jan 2024)\n[white]--------------[]\nBlocks broken: ", "\nBlocks placed: ", "\nChat messages sent: ", "\nGames finished: ", "\nTime in-game: ", "\nWin rate: ", ""], ["[accent]\\\nStatistics for player ", " ", ":\n(note: we started recording statistics on 22 Jan 2024)\n[white]--------------[]\nBlocks broken: ", "\nBlocks placed: ", "\nChat messages sent: ", "\nGames finished: ", "\nTime in-game: ", "\nWin rate: ", ""])), target, global ? "across all servers" : "on this server", stats.blocksBroken, stats.blocksPlaced, stats.chatMessagesSent, stats.gamesFinished, (0, utils_1.formatTime)(stats.timeInGame), stats.gamesWon / stats.gamesFinished));
                            return [2 /*return*/];
                    }
                });
            });
        }
    }, showworld: {
        args: ["x:number?", "y:number?", "size:number?"],
        perm: commands_1.Perm.none,
        description: "Views the world as a 2D scrollable menu.",
        requirements: [commands_1.Req.cooldown(4000), commands_1.Req.integerRange("size", 1, 10)],
        handler: function (_a) {
            var sender = _a.sender, _b = _a.args, _c = _b.size, size = _c === void 0 ? 7 : _c, x = _b.x, y = _b.y;
            if (Vars.state.rules.fog)
                (0, commands_1.fail)("This command is disabled when fog is enabled.");
            var options = (0, funcs_1.to2DArray)(Reflect.get(Vars.world.tiles, "array").map(function (tile) { return ({
                text: tile.block().emoji(),
                data: null,
            }); }), Vars.world.width()).reverse();
            var height = Vars.world.height();
            void menus_1.Menu.scroll2D(sender, "The World", "Use the arrow keys to navigate around the world. Click a blank square to exit.", options, {
                columns: size,
                rows: size,
                x: x ? x - Math.trunc(size / 2) : 0,
                y: height - (y ? y + 1 + Math.trunc(size / 2) : size),
                getCenterText: function (x, y) { return "".concat(x, ",").concat(height - y - size); }
            });
        }
    }, mapinfo: {
        args: ["map:map?"],
        perm: commands_1.Perm.none,
        description: "Displays information about a map.",
        handler: function (_a) {
            var _b;
            var output = _a.output, map = _a.args.map, f = _a.f, sender = _a.sender;
            if (map) {
                var fmap = (_b = maps_1.FMap.getCreate(map)) !== null && _b !== void 0 ? _b : (0, commands_1.fail)("Map data is still being loaded, try again later.");
                output(fmap.displayStats(f));
            }
            else {
                void menus_1.Menu.textPages(sender, Vars.maps.customMaps().map(function (m) {
                    return ["Map information", function () { var _a, _b; return (_b = (_a = maps_1.FMap.getCreate(m)) === null || _a === void 0 ? void 0 : _a.displayStats(f)) !== null && _b !== void 0 ? _b : (0, commands_1.fail)("Map data is still being loaded, try again later."); }];
                }).toArray(), [], {
                    startPage: Vars.maps.customMaps().toArray().indexOf(Vars.state.map),
                });
            }
        }
    }, gamemode: {
        args: ["mode:string"],
        perm: commands_1.Perm.console.exceptModes({
            testsrv: commands_1.Perm.play,
        }),
        description: "Sets the gamemode.",
        requirements: function (_a) {
            var sender = _a.sender;
            return [commands_1.Req.cooldownGlobal(sender.hasPerm('trusted') ? 10000 : 30000)];
        },
        handler: function (_a) {
            var args = _a.args, sender = _a.sender, outputSuccess = _a.outputSuccess;
            //Unpause
            Vars.state.set(GameState.State.playing);
            switch (args.mode) {
                case "attack":
                    Vars.state.rules.attackMode = true;
                    Vars.state.rules.pvp = false;
                    Vars.state.rules.infiniteResources = false;
                    break;
                case "survival":
                    Vars.state.rules.attackMode = false;
                    Vars.state.rules.waves = true;
                    Vars.state.rules.pvp = false;
                    Vars.state.rules.infiniteResources = false;
                    break;
                case "pvp":
                    Vars.state.rules.attackMode = true;
                    Vars.state.rules.pvp = true;
                    Vars.state.rules.waves = false;
                    Vars.state.rules.infiniteResources = false;
                    break;
                case "sandbox":
                    Vars.state.rules.attackMode = false;
                    Vars.state.rules.pvp = false;
                    Vars.state.rules.waves = false;
                    Vars.state.rules.infiniteResources = true;
                    break;
                default: (0, commands_1.fail)("Invalid mode, valid modes are: attack, survival, pvp");
            }
            Call.sendMessage("[orange]Player ".concat(sender.prefixedName, "[orange] changed the gamemode to ").concat(args.mode, "."));
            outputSuccess("Changed mode to ".concat(args.mode));
            Call.setRules(Vars.state.rules);
        }
    }, mixunit: {
        args: ["type:unittype", "base:unittype"],
        description: "Spawns a unit that is made of two unit types mixed together.",
        perm: commands_1.Perm.admin.exceptModes({
            sandbox: commands_1.Perm.play
        }),
        requirements: function (_a) {
            var sender = _a.sender;
            return [!sender.hasPerm("admin") && commands_1.Req.cooldown(1500), commands_1.Req.unitExists()].filter(Boolean);
        },
        handler: function (_a) {
            var args = _a.args, sender = _a.sender, f = _a.f, outputSuccess = _a.outputSuccess;
            var _b = sender.unit(), team = _b.team, x = _b.x, y = _b.y;
            var unit = args.base.create(team);
            unit.type = args.type;
            unit.maxHealth = args.type.health; //because half-dead units aren't fun
            unit.set(x, y);
            unit.add();
            outputSuccess(f(templateObject_21 || (templateObject_21 = __makeTemplateObject(["Spawned a ", " that is partly a ", "."], ["Spawned a ", " that is partly a ", "."])), args.type, args.base));
        }
    }, achievement: {
        args: ["name:string?", "verbose:boolean?"],
        description: "Displays information on a specific achievement.",
        perm: commands_1.Perm.none,
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var matching, achievement, _c;
                var _d = _b.args, _e = _d.name, name = _e === void 0 ? "" : _e, _f = _d.verbose, verbose = _f === void 0 ? false : _f, sender = _b.sender, f = _b.f, output = _b.output, copy = _b.copy;
                return __generator(this, function (_g) {
                    switch (_g.label) {
                        case 0:
                            name = Strings.stripColors(name.toLowerCase());
                            matching = achievements_1.Achievement.all.filter(function (a) { return Strings.stripColors(a.name).toLowerCase().includes(name); });
                            if (matching.length == 0)
                                matching = achievements_1.Achievement.all.filter(function (a) { return Strings.stripColors(a.description).toLowerCase().includes(name); });
                            if (matching.length == 0)
                                (0, commands_1.fail)(f(templateObject_22 || (templateObject_22 = __makeTemplateObject(["No achievements found with name ", ". To view all achievements, run [accent]/achievements[]."], ["No achievements found with name ", ". To view all achievements, run [accent]/achievements[]."])), name));
                            if (!(matching.length > 2)) return [3 /*break*/, 2];
                            return [4 /*yield*/, menus_1.Menu.pagedList(sender, "Achievement", "Select an achievement to view", matching, {
                                    columns: 2,
                                    optionStringifier: function (a) { return "".concat(a.icon, "[] ").concat(a.name); }
                                })];
                        case 1:
                            _c = _g.sent();
                            return [3 /*break*/, 3];
                        case 2:
                            _c = matching[0];
                            _g.label = 3;
                        case 3:
                            achievement = _c;
                            output(config_1.FColor.achievement(templateObject_23 || (templateObject_23 = __makeTemplateObject(["Achievement ", " ", "\n[white]--------------[]\n", "\nAllowed modes: ", "\nUnlocked: ", "\n", "", "", ""], ["\\\nAchievement ", " ", "\n[white]--------------[]\n", "\nAllowed modes: ", "\nUnlocked: ", "\n", "\\\n", "\\\n", "\\\n"])), achievement.icon, copy(achievement.name), copy(achievement.description + (achievement.extendedDescription ? ("\n" + "[gray]".concat(achievement.extendedDescription)) : "")), achievement.modesText, f.boolGood(achievement.has(sender)), verbose ? "[gray]ID: (".concat(achievement.nid, ")").concat(achievement.sid, "\n") : "", verbose ? "[gray]Notifies: ".concat(achievement.notify, "\n") : "", achievement.hidden ? "This achievement is secret." : ""));
                            return [2 /*return*/];
                    }
                });
            });
        }
    }, achievementlist: {
        args: ["target:player?"],
        description: "Shows all achievements in a paged menu.",
        perm: commands_1.Perm.none,
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var sender = _b.sender, _c = _b.args.target, target = _c === void 0 ? sender : _c, f = _b.f;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0: return [4 /*yield*/, menus_1.Menu.textPages(sender, achievements_1.Achievement.all.filter(function (a) { return !a.hidden || a.has(target); })
                                .map(function (a) { return [
                                "".concat(a.icon, "[] ").concat(a.name),
                                function () { return config_1.FColor.achievement(templateObject_24 || (templateObject_24 = __makeTemplateObject(["", "\nAllowed modes: ", "\nUnlocked: ", "\n", ""], ["\\\n", "\nAllowed modes: ", "\nUnlocked: ", "\n", "\\\n"])), a.description + (a.extendedDescription ? ("\n" + "[gray]".concat(a.extendedDescription)) : ""), a.modesText, f.boolGood(a.has(target)), a.hidden ? "This achievement is secret." : ""); }
                            ]; }))];
                        case 1:
                            _d.sent();
                            return [2 /*return*/];
                    }
                });
            });
        }
    }, achievementgrid: {
        args: ["target:player?"],
        description: "Shows all achievements in a 2D scrolling menu.",
        perm: commands_1.Perm.none,
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var visibleAchievements, options, numberAchievements, totalAchievements, x, y, a;
                var _c;
                var sender = _b.sender, _d = _b.args.target, target = _d === void 0 ? sender : _d, f = _b.f;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            visibleAchievements = achievements_1.Achievement.all.filter(function (a) { return !a.hidden || a.has(target); });
                            options = (0, funcs_1.to2DArray)(visibleAchievements, 7).map(function (row) { return row.map(function (a) { return ({
                                data: a,
                                text: a.has(target) ? a.icon : "[gray]".concat(Strings.stripColors(a.icon)),
                            }); }); });
                            numberAchievements = achievements_1.Achievement.all.filter(function (a) { return a.has(target); }).length;
                            totalAchievements = visibleAchievements.length;
                            x = 0, y = 0;
                            a = null;
                            _e.label = 1;
                        case 1:
                            if (!true) return [3 /*break*/, 3];
                            return [4 /*yield*/, menus_1.Menu.scroll2D(sender, "Achievements", a ? config_1.FColor.achievement(templateObject_25 || (templateObject_25 = __makeTemplateObject(["", " ", "\n\n", "\n\nAllowed modes: ", "\nUnlocked: ", "\n", ""], ["\\\n", " ", "\n\n", "\n\nAllowed modes: ", "\nUnlocked: ", "\n", "\\\n"])), a.icon, a.name, a.description + (a.extendedDescription ? ("\n" + "[gray]".concat(a.extendedDescription)) : ""), a.modesText, f.boolGood(a.has(target)), a.hidden ? "This achievement is secret." : "") :
                                    (target == sender ? "You have ".concat(numberAchievements, "/").concat(totalAchievements, " achievements.")
                                        : config_1.FColor.achievement(templateObject_26 || (templateObject_26 = __makeTemplateObject(["Player ", " has ", "/", " achievements."], ["Player ", " has ", "/", " achievements."])), target.prefixedName, numberAchievements, totalAchievements))
                                        + "\nClick an achievement icon to show more information.", options, { onCancel: "reject", columns: 5, rows: 4, getCenterText: function () { return String.fromCharCode(Iconc.settings); }, x: x, y: y })];
                        case 2:
                            //the loop will be aborted if the menu is cancelled (promise will reject)
                            _c = __read.apply(void 0, [_e.sent(), 3]), a = _c[0], x = _c[1], y = _c[2];
                            if (a == achievements_1.Achievements.click_me && target == sender)
                                a.grantTo(sender);
                            return [3 /*break*/, 1];
                        case 3: return [2 /*return*/];
                    }
                });
            });
        }
    }, skipconfirm: {
        args: ["duration:time?"],
        description: "Disables confirm popups for the specified duration.",
        perm: commands_1.Perm.none,
        handler: function (_a) {
            var duration = _a.args.duration, sender = _a.sender, output = _a.output, outputSuccess = _a.outputSuccess;
            if (Date.now() < sender.skipConfirm) {
                duration !== null && duration !== void 0 ? duration : (duration = 0);
            }
            else {
                duration !== null && duration !== void 0 ? duration : (duration = funcs_1.Duration.minutes(2));
            }
            if (duration > funcs_1.Duration.hours(8))
                (0, commands_1.fail)("Maximum duration is 8 hours.");
            sender.skipConfirm = Date.now() + duration;
            if (Date.now() < sender.skipConfirm)
                outputSuccess("Disabled confirm popups for ".concat((0, utils_1.formatTime)(duration), "."));
            else
                outputSuccess("Re-enabled confirm popups.");
            if (duration > funcs_1.Duration.hours(1))
                output("Warning: this does not sync between servers, and does not persist after a server restart.");
        }
    }, copy: {
        args: [],
        description: "Copies relevant text from the previous command to your clipboard.",
        perm: commands_1.Perm.none,
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var response, _c;
                var sender = _b.sender, outputSuccess = _b.outputSuccess;
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            if (!sender.copyOptions || sender.copyOptions.length == 0)
                                (0, commands_1.fail)("There is nothing to copy.");
                            if (!(sender.copyOptions.length == 1)) return [3 /*break*/, 1];
                            _c = sender.copyOptions[0];
                            return [3 /*break*/, 3];
                        case 1: return [4 /*yield*/, menus_1.Menu.pagedList(sender, "Copy", "Select a text to copy it", sender.copyOptions, { optionStringifier: funcs_1.escapeStringColorsClient, columns: 1 })];
                        case 2:
                            _c = _d.sent();
                            _d.label = 3;
                        case 3:
                            response = _c;
                            Call.copyToClipboard(sender.con(), response);
                            outputSuccess("Copied.");
                            return [2 /*return*/];
                    }
                });
            });
        }
    }, copyTo: {
        args: ["target:playerOn", "string:string"],
        description: "Copies the specified text to someone else's clipboard.",
        perm: commands_1.Perm.mod,
        requirements: [commands_1.Req.cooldown(5000)],
        handler: function (_a) {
            var _b = _a.args, target = _b.target, string = _b.string, sender = _a.sender, f = _a.f, outputSuccess = _a.outputSuccess;
            Call.copyToClipboard(target.con(), string);
            target.sendMessage("[accent]Copy: ".concat(sender.prefixedName, "[accent] sent you some text to copy."));
            outputSuccess(f(templateObject_27 || (templateObject_27 = __makeTemplateObject(["Sent text to ", ""], ["Sent text to ", ""])), target));
        }
    }, noteam: {
        args: [],
        description: 'Sets the team assigner mode to play 1 vs all matches.',
        perm: commands_1.Perm.trusted,
        handler: function (_a) {
            return __awaiter(this, arguments, void 0, function (_b) {
                var sender = _b.sender, f = _b.f, outputSuccess = _b.outputSuccess;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            if (globals_1.fishState.teamAssignerMode instanceof Team) {
                                (0, commands_1.fail)(f(templateObject_28 || (templateObject_28 = __makeTemplateObject(["Team ", " is already playing 1 v all."], ["Team ", " is already playing 1 v all."])), globals_1.fishState.teamAssignerMode));
                            }
                            return [4 /*yield*/, menus_1.Menu.confirm(sender, "Are you sure you want to play 1 vs all? All other players will be assigned to the other teams.")];
                        case 1:
                            _c.sent();
                            globals_1.fishState.teamAssignerMode = sender.team();
                            outputSuccess('Enabled 1 vs all mode.');
                            return [2 /*return*/];
                    }
                });
            });
        }
    } }));
var templateObject_1, templateObject_2, templateObject_3, templateObject_4, templateObject_5, templateObject_6, templateObject_7, templateObject_8, templateObject_9, templateObject_10, templateObject_11, templateObject_12, templateObject_13, templateObject_14, templateObject_15, templateObject_16, templateObject_17, templateObject_18, templateObject_19, templateObject_20, templateObject_21, templateObject_22, templateObject_23, templateObject_24, templateObject_25, templateObject_26, templateObject_27, templateObject_28;
