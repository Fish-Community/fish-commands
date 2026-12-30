"use strict";
/*
Copyright © BalaM314, 2026. All Rights Reserved.
This file contains configurable constants.
*/
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.automaticNames = exports.rules = exports.tips = exports.FColor = exports.text = exports.prefixes = exports.Gamemode = exports.GamemodeNames = exports.FishServer = exports.mapRepoURLs = exports.Mode = exports.translationApiToken = exports.translationApiUrl = exports.backendIP = exports.banAntiEvadeTime = exports.stopAntiEvadeTime = exports.heuristics = exports.sneakybannedNames = exports.adminNames = exports.multiCharSubstitutions = exports.substitutions = exports.bannedWords = void 0;
var globals_1 = require("/globals");
var ranks_1 = require("/ranks");
var funcs_1 = require("/funcs");
function processBannedWordList(words) {
    return words.map(function (word) {
        return (typeof word == "string" || word instanceof RegExp) ?
            [word, []]
            : [word[0], word.slice(1)];
    });
}
exports.bannedWords = {
    // README: Information on how to update this list
    // All words must be in *lowercase*.
    // Words need to be separated by commas, even if they are on a new line.
    // If a word can be contained in another word that should be allowed (the scunthorpe problem),
    // surround the entire thing in square brackets, then list out the words after
    // like this: ["badw", "goodbadw"]
    /** Chat: banned only in chat, but not in names. */
    chat: processBannedWordList([
        "fanum tax", "gyatt", ["rizz", "grizzly", "frizz", "horizzon", "drizzle"], "skibidi", //With love, DarthScion
        //>:( -dart
        // "uwu", //lol
    ]),
    /** Normal: banned always. */
    normal: processBannedWordList([
        "nig" + "ger", "nig" + "ga", "niger", "ni8" + "8er", "nig" + "gre", "негр", "ниг" + "гер", "нигер", "нігер", "ніг" + "гер", /\bnegr\b/, //our apologies to citizens of the Republic of Niger
        ["ni" + "ga", "anniga", "inniga", "unniga", "aniga", "iniga", "eniga", "oniga"],
        /\bnig\b/,
        "chigga", "zigga", "digga",
        "re" + "tard",
        'kill yourself', 'kill urself', /\bkys\b/,
        "kill blacks", "heil hitler", "heil nazis", "heil the nazis", "sieg heil", "hail hitler", "hail nazis", "hail the nazis", "sieg hail", /\b1488\b/, //nazi-related words
        ["co" + "ck", "cockroach", "poppycock", "cocktail", "cocky"], "suck dick", "sucking dick",
        "iamasussyimposter",
        ["cu" + "nt", "scunthorpe"],
        ["penis", "peniston"],
        "hawk tuah",
        ["rape", "grape", "therap", "drape", "scrape", "trapez", "earrape", "atrape", "traped"],
        ["raping", "draping", "graping", "scraping", "craping"],
        /\bf(a)g\b/, "fa" + "gg" + "ot",
        /\bc(u)m\b/, ["semen", "sement", "horsemen", "housemen", "defensemen", "those", "menders"],
        ["porn", "maporn"],
        "futa" + "nari", /\bfuta\b/,
        "ur gay", "your gay", "youre gay", "you're gay",
        "gooning", "gooner", "dildo", /\bloli/, /\banal\b/, "cunny"
    ]),
    /** Strict: banned in names and for players with a chat strictness level of 'strict'. */
    strict: processBannedWordList([
        "fu" + "ck", "bi" + "tch", ["sh" + "it", "harshit"], /\ba(s)s\b/, "as" + "shole", ["dick", "medick", "dickens"],
    ]),
    /** Names: banned only in names. */
    names: processBannedWordList([
        "sex", /\bgoldberg\b/, "hitler", "stalin", "putin", "lenin", /^something$/, "[something]", "[[something]", "卐", "diddy", "epstein", "nazi",
        globals_1.uuidPattern, globals_1.ipPattern, globals_1.ipPortPattern
    ]),
    /** autoWhack: new players saying one of these words will be automatically stopped and muted. Comes with \b so no need to add it. */
    autoWhack: [
        "nig" + "ger", "nig" + "ga", "ni8" + "8er", "nig" + "g3r", "hit" + "ler", "fa" + "gg" + "ot", "nazis", "негр", "ниг" + "гер", "нигер", "нігер", "ніг" + "гер", "negr"
    ],
};
//for some reason the external mindustry server does not read the files correctly, so we can only use ASCII
exports.substitutions = Object.fromEntries(Object.entries({
    "a": "\u0430\u1E9A\u1EA1\u1E01\u00E4\u03B1@\u0101\u0103\u0105\u03AC",
    "b": "\u1E03\u1E07\u1E03\u0253\u0185",
    "c": "\u0441\u217D\u00E7\u03C2\u010B",
    "d": "\u217E\u1E0B\u1E11\u010F\u1E13\u1E0D\u1E0F\u0257\u20AB\u0256\u056A",
    "e": "\u0435\u1E1B\u0113\u1E17\u0229\u0451\u011B\u0205\u03F5\u03B5\u025B3",
    "f": "\u1E1F\u0493\u0192",
    "g": "\u0581\u0123\u01F5\u0260\u011F\u011D\u01E5\u1E21",
    "h": "\u1E23\u021F\u1E25\u1E2B\u0570\u056B\u1E29\u0266\u1E27\u1E23\u0266\u1E96\u0127",
    "i": "\u0456\u012F\u03B9\u1EC9\u1F31\u1F77\u012B1\u00A1\u0457\u0390\u03CA",
    "j": "\u0458\u029D\u0575\u025F\u0135\u0237\u01F0",
    "k": "\u049F\u1E31\u0137\u0138\u043A\u0199\u049D",
    "l": "\u217C\u1E3D\u1E3B\u013E\u0140\u013C\u1E39\u0142\u038A\u00CC\u00CD\u00CE\u00CF\u0128\u012A\u012C\u012E\u0130\u0196\u0208\u020A\u0399\u03AA\u0406\u0407\u04C0\u04CF\u1E2C\u1EC8\u1F38\u1F39\u1FD8\u1FD9\u1FDA\u01D0\u03B9",
    "m": "\u217F\u1E43\u0271\u1E41\u1E3F",
    "n": "\u00F1\u0144\u0146\u0148\u0149\u01F9\u03AE\u03B7\u0578\u057C\u0580\u1E45\u1E47\u03A0",
    "o": "\u00F2\u1ED9\u1EDB\u1EDD\u1EDF\u1EE1\u1EE3\u1F40\u1F41\u1F42\u1F43\u1F44\u1F45\u1F78\u1F79\u03C3\u0E50\u00F6\u014D\u014F\u0151\u01A1\u01D2\u03BF\u03CC0",
    "p": "\u03C1\u0440\u048F\u1E55\u1E57\u1FE4\u1FE5\u2374",
    "q": "\u051B\u0563\u0566\u0563\u0566",
    "r": "\u0155\u0157\u0159\u0211\u0213\u027C\u027D\u0433\u0453\u0491\u04F7\u1E59\u1E5B\u1E5D",
    "s": "\u015B\u015D\u015F\u0161\u0219\u0282\u0455\u1E61\u1E63\u1E65\u1E67\u1E69\u03C2",
    "t": "\u0163\u0165\u01AB\u021B\u0288\u1E6B\u1E6D\u1E6F\u1E71\u1E97\u0236\u2020\u04AD",
    "u": "\u00B5\u03BC\u00F9\u00FA\u00FB\u00FC\u0169\u016B\u016D\u016F\u0171\u0173\u01B0\u01D4\u0215\u0217\u0265\u1EE9\u1EEB\u1EED\u1EEF\u1EF1\u03BC\u03C5\u03CB\u03CD",
    "v": "\u03BD\u0475\u0477\u1E7D\u1E7F\u2174\u2228\u03C5\u03CB\u03CD",
    "w": "\u0175\u051D\u1E81\u1E83\u1E85\u1E87\u1E89\u1E98\u03C9\u03CE",
    "x": "\u0445\u04B3\u1E8B\u1E8D\u03C7",
    "y": "\u00FD\u00FF\u0177\u01B4\u0233\u03B3\u0443\u045E\u04EF\u04F1\u04F3\u1E8F\u1E99\u1EF3\u1EF5\u1EF7\u1EF9\u04AF\u04B1",
    "z": "\u017A\u017C\u017E\u01B6\u0225\u0290\u1E91\u1E93\u1E95",
    "A": "\u1E00\u1EA0\u1EA2\u1EA4\u1EA6\u1EA8\u1EAC\u1F08\u1F09\u1F88\u1F89\u1FB8\u1FB9\u1FBA\u1FBC\u212B\u0100\u0102\u0104\u0386\u0391\u0410",
    "B": "\u0181\u0392\u0412\u1E02\u1E04\u1E06",
    "C": "\u00C7\u0106\u0108\u010A\u010C\u0187\u0421\u04AA\u1E08\u216D\u03F9",
    "D": "\u00D0\u010E\u0110\u0189\u018A\u1E0A\u1E0C\u1E0E\u216E",
    "E": "\u00C8\u00C9\u00CA\u00CB\u0112\u0114\u0116\u0118\u011A\u0204\u0206\u0228\u0395\u0400\u0415\u04D6\u1E18\u0510\u2107\u0190\u1F19\u1FC8\u0404\u0388\u03AD\u03B5\u03B7\u0415",
    "F": "\u03DC\u1E1E\u0492\u0191\u0492\u0493",
    "G": "\u011C\u011E\u0120\u0122\u0193\u01E6\u01F4\u1E20",
    "H": "\u0124\u021E\u0397\u041D\u04A2\u04A4\u04C7\u04C9\u1E22\u1E24\u1E26\u1E28\u1E2A\u1FCC\uA726\u0389",
    "I": "\u038A\u00CC\u00CD\u00CE\u00CF\u0128\u012A\u012C\u012E\u0130\u0196\u0208\u020A\u0399\u03AA\u0406\u0407\u04C0\u04CF\u1E2C\u1EC8\u1F38\u1F39\u1FD8\u1FD9\u1FDA\u01D0\u217C\u1E3D\u1E3B\u026B\u013E\u0140\u013C\u1E39\u038A",
    "J": "\u0134\u0408\u037F",
    "K": "\u0136\u0198\u01E8\u039A\u040C\u041A\u051E\u1E30\u1E32\u1E34\u20AD\u212A\u03BA",
    "L": "\u0139\u013B\u013D\u013F\u0141\u053C\u1E36\u1E38\u1E3A\u1E3C\u216C",
    "M": "\u039C\u041C\u04CD\u1E3E\u1E40\u1E42\u216F",
    "N": "\u00D1\u0143\u0145\u0147\u01F8\u039D\u1E44\u1E46\u1E48\u1E4A\u019D",
    "O": "\u03B8\u236C\u00D2\u00D3\u00D4\u00D5\u00D6\u014C\u014E\u0150\u019F\u01A0\u01D1\u020E\u022E\u0230\u0398\u039F\u041E\u04E6\u0555\u1ECC\u1ECE\u1ED4\u1FF9\u038C",
    "P": "\u01A4\u03A1\u0420\u048E\u1E54\u1E56\u1FEC",
    "Q": "\u051A",
    "R": "\u0154\u0156\u0158\u0210\u0212\u1E58\u1E5A\u1E5C\u1E5E\u211E\u024C\u2C64",
    "S": "\u015A\u015C\u015E\u0160\u0218\u0405\u054F\u1E60\u1E62\u1E68\u1E64\u1E66",
    "T": "\u0162\u0164\u0166\u01AE\u021A\u03A4\u0422\u04AC\u1E6A\u1E6C\u1E6E\u1E70\u038A\u1FDB\uA68C\u0372\u0373\u03C4",
    "U": "\u016A\u016C\u016E\u0170\u0172\u01AF\u01D3\u1EE8\u1EEA\u1EEC\u1EEE\u0544",
    "V": "\u0474\u0476\u1E7C\u1E7E\u22C1\u2164",
    "W": "\u051C\u1E80\u1E82\u1E84\u1E86\u1E88\u019C",
    "X": "\u03A7\u0425\u04B2\u1E8A\u1E8C\u2169",
    "Y": "\u01B3\u0232\u03A5\u03AB\u03D3\u0423\u04AE\u04B0\u1E8E\u1EF2\u1EF4\u038E",
    "Z": "\u0179\u017B\u017D\u0224\u0396\u1E90\u1E92\u1E94",
    "": "\u200B\u200C\u200D",
}).map(function (_a) {
    var _b = __read(_a, 2), char = _b[0], alts = _b[1];
    return alts.split("").map(function (alt) { return [alt, char]; });
}).flat(1));
exports.multiCharSubstitutions = [
    [/\|-\|/g, "H"]
];
//#endregion
//#region misc
/** Used for anti-impersonation. Make sure to replace numbers with letters, for example, balam314 -> balamei4. */
exports.adminNames = ["fish", "balamei4", "clashgone", "darthscion", "aricia", "rawsewage", "skeledragon", "edh8e", "everydayhuman8e", "benjamonsrl", "eradicator", "yapirona", "cudspent", "drexium", "vini2eo9"];
exports.sneakybannedNames = ["idiot"];
exports.heuristics = {
    /** Will trip if more than this many blocks are broken within 25 seconds of joining. */
    blocksBrokenAfterJoin: 40,
};
exports.stopAntiEvadeTime = funcs_1.Duration.minutes(30);
exports.banAntiEvadeTime = funcs_1.Duration.minutes(105);
exports.backendIP = '127.0.0.1:5082';
exports.translationApiUrl = "https://translate.eradication.industries";
exports.translationApiToken = new Administration.Config("translationApiToken", "Token to use with the translation API.", "unset");
exports.Mode = {
    localDebug: new Fi("config/.debug").exists(),
    noBackend: new Fi("config/.debug").exists() && !exports.backendIP.endsWith(":5083"),
    isChristmas: function () { return new Date().getMonth() == 11; },
    isAprilFools: function () { return new Date().getMonth() == 3 && new Date().getDate() == 1; },
};
//#endregion
//#region servers
/** Stores the repository url for the maps for each gamemode. */
exports.mapRepoURLs = {
    attack: "https://api.github.com/repos/Fish-Community/fish-maps/contents/attack",
    survival: "https://api.github.com/repos/Fish-Community/fish-maps/contents/survival",
    pvp: "https://api.github.com/repos/Fish-Community/fish-maps/contents/pvp",
    hexed: "https://api.github.com/repos/Fish-Community/fish-maps/contents/hexed",
    sandbox: "https://api.github.com/repos/Fish-Community/fish-maps/contents/sandbox",
    hardcore: "https://api.github.com/repos/Fish-Community/fish-maps/contents/hardcore",
    testsrv: "https://api.github.com/repos/Fish-Community/fish-maps/contents/testsrv",
    minigame: "https://api.github.com/repos/Fish-Community/fish-maps/contents/minigame",
};
/** Stores the names and addresses of each active server. */
var FishServer = /** @class */ (function () {
    function FishServer(name, ip, port, aliases, 
    /** If set, this permission is required to switch to or get information about this server. */
    requiredPerm, 
    /** If set, this permission is required to see switch messages about this server. */
    messagePerm) {
        this.name = name;
        this.ip = ip;
        this.port = port;
        this.aliases = aliases;
        this.requiredPerm = requiredPerm;
        this.messagePerm = messagePerm;
        FishServer.all.push(this);
    }
    FishServer.byName = function (input) {
        var _a;
        input = input.toLowerCase();
        return (_a = FishServer.all.find(function (s) { return s.aliases.concat(s.name).includes(input); })) !== null && _a !== void 0 ? _a : null;
    };
    FishServer.all = [];
    FishServer.attack = new FishServer("attack", "51.81.48.124", "6567", ["attac", "atack", "atak", "atck", "atk", "a"]);
    FishServer.survival = new FishServer("survival", "51.81.48.124", "6570", ["surviv", "surv", "sur", "su", "s", "sl"]);
    FishServer.pvp = new FishServer("pvp", "51.81.48.124", "6569", ["pv", "p", "v", "playerversusplayer"]);
    FishServer.sandbox = new FishServer("sandbox", "51.81.48.124", "6568", ["sand", "box", "sa", "sb"]);
    FishServer.hexed = new FishServer("hexed", "51.81.48.124", "6572", ["h", "hx", "hxd", "hpvp", "hxpvp", "hexpvp"]);
    FishServer.minigame = new FishServer("minigame", "51.81.48.124", "6571", ["m", "mg", "mini", "minig", "mgame", "mng", "minigame", "mpvp"]);
    FishServer.testing = new FishServer("testing", "51.81.48.124", "6573", ["test", "testsrv", "t", "testingserver", "testserver"], undefined, "active");
    FishServer.local = new FishServer("local", "127.0.0.1", "6567", ["l", "lc"], "developer", "never");
    return FishServer;
}());
exports.FishServer = FishServer;
exports.GamemodeNames = ["attack", "survival", "pvp", "sandbox", "hexed", "minigame", "testsrv", "hardcore"];
/** Stores functions that return whether the specified gamemode is the current gamemode. */
exports.Gamemode = {
    attack: function () { return exports.Gamemode.name() == "attack"; },
    survival: function () { return exports.Gamemode.name() == "survival"; },
    pvp: function () { return exports.Gamemode.name() == "pvp" || exports.Gamemode.name() == "hexed" || exports.Gamemode.name() == "minigame"; },
    sandbox: function () { return exports.Gamemode.name() == "sandbox"; },
    cheatsOk: function () { return exports.Gamemode.name() == "sandbox" || exports.Gamemode.name() == "testsrv"; },
    hexed: function () { return exports.Gamemode.name() == "hexed"; },
    hardcore: function () { return exports.Gamemode.name() == "hardcore"; },
    testsrv: function () { return exports.Gamemode.name() == "testsrv"; },
    minigame: function () { return exports.Gamemode.name() == "minigame"; },
    name: function () { return Core.settings.get("mode", Vars.state.rules.mode().name()); },
};
//#endregion
//#region text content
exports.prefixes = {
    marked: '[yellow]\u26A0[scarlet]Marked Griefer[]\u26A0[]',
    flagged: '[yellow]\u26A0[orange]Flagged[]\u26A0[]',
    muted: '[white](muted)',
    impersonator: "[scarlet]SUSSY IMPOSTOR[]",
};
exports.text = {
    discordURL: "https://discord.gg/VpzcYSQ33Y",
    membershipURL: "https://patreon.com/FishServers",
    reportsPing: "<@&1040193678817378305>",
    welcomeMessage: function () { return (0, funcs_1.random)(exports.Mode.isChristmas() ? [
        "[#22AA22]Merry [#EC4444]Christmas!",
        "[gold]Happy Holidays! [white]\u2022*\u2022\u2603*\u2022",
        "[gold]Happy Hanukkah!",
        "[#EC4444]May your days be merry and bright!",
        "[gold]Merry Fishmas! >|||> [white]\u2603",
        "[gold]Deck the halls with lots of fun!",
        "[gold]>|||> Fish wishes you [#22AA22]a merry Christmas!",
    ] : [
        "[gold]Welcome![]"
    ]); },
    chatFilterReplacement: {
        message: function () { return exports.Mode.isChristmas() ? (0, funcs_1.random)([
            "Have a holly jolly Christmas :) <3",
            "I really hope everyone is jolly for the season! :D",
            "All I want for Christmaaaaaaas is everyone having a fun time! :)",
            "Remember to be nice in chat: Santa is watching! <3",
            "All I want for Christmas is Fish! >|||>",
        ]) : "I really hope everyone is having a fun time :) <3"; },
        messageShort: function () { return "I hope we're all having a fun time :) <3"; },
        highlight: function () { return exports.Mode.isChristmas() ?
            (0, funcs_1.random)(["[#22AA22]", "[#EC4444]", "[#FFFFFF]"])
            : "[#f456f]"; },
    },
    dataFetchFailed: "[scarlet]\u26A0 Data fetch failed!\n[white]Please disconnect and rejoin the server if you encounter further issues, such as missing rank or statistics.",
    selectorsHelp: "[coral]-- General selectors --\nThese selectors can be used for any command.\n[accent]@[]: Placeholder. You will be asked to enter the value later.\n[accent]@0[]: Negative placeholder. This specifies that you want to leave the argument empty.\n\n[coral]-- Player selectors --\nPlayer selectors can be used instead of a player name when specifying a player in a command.\n\n[accent]@cyrillic, @russian[]: Names containing Cyrillic letters\n[accent]@chinese, @cny[]: Names containing Chinese letters\n[accent]@japanese, @jpy[]: Names containing Japanese letters\n[accent]@korean, @kor[]: Names containing Korean letters\n[accent]@nonenglish, @noneng[]: Names containing any non-English characters\n[accent]@short[]: Short names\n\n[accent]@stopped, @marked[]: Marked griefers\n[accent]@muted[]: Muted players\n[accent]@=rank, @-rank, @+rank[]: Players with exactly, no more than, or at least the specified rank. Example: [accent]@+trusted[] selects all players with trusted rank or higher.\n\n[accent]@rand[]: Selects a random player.\n[accent]@s[]: Yourself.\n[accent]@cursor, @c[]: The closest player to your cursor.\n[accent]@h, @p[]: The closest player to your unit, except yourself.\n\n[accent]@offline, @off, @o[]: An offline player. Search by name with [accent]@offline[]:[gray]<NAME>[]\n[accent]@create[]: Creates a player data entry by UUID.\n[accent]@click[]: Run the command, then click a player's unit to select them.\n[accent]@recent[]: Selects players that were printed by the most recent command you run. For example, you can run /tilelog, click a tile, then use @recent."
};
//TODO use this
exports.FColor = (function (data) {
    return Object.fromEntries(Object.entries(data).map(function (_a) {
        var _b = __read(_a, 2), k = _b[0], c = _b[1];
        return [k, function (str) {
                var varChunks = [];
                for (var _i = 1; _i < arguments.length; _i++) {
                    varChunks[_i - 1] = arguments[_i];
                }
                return str != null ?
                    "".concat(c).concat(Array.isArray(str) ? String.raw.apply(String, __spreadArray([{ raw: str }], __read(varChunks.map(function (v) { return String(v) + c; })), false)) : str, "[]")
                    : c;
            }
        ];
    }));
})({
    discord: "[#7289DA]",
    /** Used for tips and welcome messages. */
    tip: "[gold]",
    member: "[pink]",
    achievement: "[lime]",
    mapStats: "[#CCFFCC]",
});
/** Tips that are shown to players randomly. */
exports.tips = {
    ads: [
        "".concat(exports.FColor.member(templateObject_1 || (templateObject_1 = __makeTemplateObject(["Fish Membership"], ["Fish Membership"]))), " subscribers can access the ").concat(exports.FColor.member(templateObject_2 || (templateObject_2 = __makeTemplateObject(["/pet"], ["/pet"]))), " command, which spawns a merui that follows you around. Get a Fish Membership at[sky] ").concat(exports.text.membershipURL, " []"),
        "".concat(exports.FColor.member(templateObject_3 || (templateObject_3 = __makeTemplateObject(["Fish Membership"], ["Fish Membership"]))), " subscribers can use the ").concat(exports.FColor.member(templateObject_4 || (templateObject_4 = __makeTemplateObject(["/highlight"], ["/highlight"]))), " command, which turns your chat messages to a color of your choice. Get a Fish Membership at[sky] ").concat(exports.text.membershipURL, " []"),
        "".concat(exports.FColor.member(templateObject_5 || (templateObject_5 = __makeTemplateObject(["Fish Membership"], ["Fish Membership"]))), " subscribers can use the ").concat(exports.FColor.member(templateObject_6 || (templateObject_6 = __makeTemplateObject(["/rainbow"], ["/rainbow"]))), " command, which makes your name flash different colors. Get a Fish Membership at[sky] ").concat(exports.text.membershipURL, " []"),
        "Want to support the server and get some perks? Get a ".concat(exports.FColor.member(templateObject_7 || (templateObject_7 = __makeTemplateObject(["Fish Membership"], ["Fish Membership"]))), " at[sky] ").concat(exports.text.membershipURL, " []"),
        "Join our ".concat(exports.FColor.discord(templateObject_8 || (templateObject_8 = __makeTemplateObject(["Discord server"], ["Discord server"]))), "[]! ").concat(exports.FColor.discord(exports.text.discordURL), " or type ").concat(exports.FColor.discord(templateObject_9 || (templateObject_9 = __makeTemplateObject(["/discord"], ["/discord"])))),
    ],
    normal: [
        //commands
        "You can spawn an [scarlet]Ohno[] with the [scarlet]/ohno[] command. Ohnos are harmless creatures that were created by fusing an alpha and an atrax.",
        "Ohnos cannot be spawned near enemy buildings, because they are peaceful and do not want to be used for attacks.",
        "You can use [white]/tp[] to teleport directly to any other player! (But only when you're in a core unit)",
        "You can unload bulk conveyors (\uF819 or \uF732) with unloaders (\uF864 or \uF731).",
        "Hate boulders? You can remove them with [white]/clean[].",
        "You can check our rules at any time by running [white]/rules[].",
        // `You can kill your unit by running [white]/die[].`,
        "We have a tilelog system to help catch griefers. Run [white]/tilelog[], then click a tile to see what's happened there.",
        "Run [white]/tilelog 1[] to check the tile history of multiple tiles.",
        "Tilelog stores when a building is placed, broken, rotated, configured, and picked up/dropped by a payload unit. Access it with [white]/tilelog[]",
        "Tilelog doesn't just log tile actions, it also logs unit deaths! Access it with [white]/tilelog[]",
        "Did someone kill a T5 with commands? Run [white]/aoelog 0 15 killed[] to check tilelogs for unit deaths in a large area.",
        "Aoelog can show the history of tiles in an area. Select the opposite corners of a rectangle to view the history of its tiles.",
        "Aoelog is the plural version of tilelog, access it via [white]/aoelog[]",
        "You can run [white]/language[] to change your translation language.",
        "You can mark yourself as AFK(away from keyboard) with [white]/afk[].",
        "Run /survival, /attack, /pvp, /sandbox, /hexed or /minigame to quickly change to another server.",
        "Need to get rid of an active griefer? Use [#6FFC7C]/s[] to send a message to all staff members across all servers.",
        "Use [white]/help to get more information about a specific command.",
        "If you want to send a message to just one player, you can use the [white]/msg[] command.",
        "Use [white]/r[] to reply to a message sent by another player.",
        "[white]/trail[] can be used to give your unit a trail of particle effects.",
        "Run [white]/ranks[] to see all the ranks on our server.",
        "Is someone impersonating a staff member? Run [white]/rank[] to see their real rank.",
        "Don't like the map? Vote to change it with [white]/rtv[].",
        "If you want to end the current map, DO NOT BREAK DEFENCES! Vote to change the map with [white]/rtv[].",
        //misc
        "Anyone attempting to impersonate a ranked player, or the server, will have ".concat(exports.prefixes.impersonator, " prepended to their name. Beware!"),
        "Griefers will often be found with the text ".concat(exports.prefixes.marked, " prepended to their name: they are harmless and cannot grief again."),
        "Don't votekick ".concat(exports.prefixes.marked.slice(0, -3), "[][scarlet]s [gold]if they aren't breaking the rules: they are incapable of griefing more."),
        "Players marked as ".concat(exports.prefixes.flagged, " have been flagged as suspicious by our detection systems, but they may not be griefers."),
        "Need to appeal a moderation action? Join the discord at ".concat(exports.FColor.discord(exports.text.discordURL), " or type /discord"),
        "Want to send the phrase [white]\"/command\"[] in chat? Type [white]\"./command\"[] and the [white].[] will be removed.",
        "All commands with a player as an argument support using a menu to specify the player. Just run the command leaving the argument blank (using two spaces if necessary), and a menu will show up.",
        "Players with a ".concat(ranks_1.Rank.trusted.prefix, " in front of their name aren't staff members, but they do have extra powers."),
        "Staff members will have the following prefixes in front of their name: ".concat(ranks_1.Rank.manager.prefix, ", ").concat(ranks_1.Rank.console.prefix, ", ").concat(ranks_1.Rank.admin.prefix, ", ").concat(ranks_1.Rank.mod.prefix),
        "Wave cooldown too long? Skip the wait with [white]/vnw[]",
        "You can tell new players not to break power voids with [white]/void[]",
        "You can add [pink]color[] to things with color tags! Try typing \"[[".concat(["pink", "green", "cyan", "acid", "royal", "coral"][Math.floor(Math.random() * 6)], "]Hello\" in chat, and see what happens!")
    ],
    christmas: [
        "Remember to be nice in-game, Santa is watching!",
        "Santa's checking his list, so be nice!",
        "Have a merry christmas and a happy new year!",
        "Fish becomes a bit more jolly around Christmastime!",
        "Many server maps have been changed for the season.",
    ],
    staff: [],
};
exports.rules = [
    "# 1: [#FF3F3F]No griefing. This refers to intentionally hurting your own team in any way.",
    "# 2: [orange]False votekicking isn't allowed. Avoid votekicking if there's an active staff member in the server.",
    "# 3: [yellow]Treat beginners with politeness, this is not a ranked server.",
    "# 4: [#3FFF3F]Gore and sexual content are not allowed here. You can't send pornography, act horny or make suggestive references.",
    "# 5: [#3FFFBF]Do not discriminate, harass, insult, ragebait or spam ping people. If someone tells you to stop, then stop. Bigoted slurs are banned.",
    "# 6: [#3FBFFF]Spamming and doxxing are forbidden. Be reasonable with messaging staff in-game.",
    "# 7: [#3F3FFF]Impersonating people or ranks is prohibited.",
    "# 8: [#BF3FFF]Controversial and sensitive topics are allowed as long as you remain civilized. Hate speech and symbols such as swastikas are not allowed.",
    "# 9: [#FF3FBF]DO NOT joke about suicide or self-harm.",
    "Failure to follow these rules may result in a ".concat(exports.prefixes.marked, " tag blocking you from playing, a mute for broken chat rules, and bans for repeated offenses or bypasses.")
].map(function (r) { return "[white]".concat(r); });
exports.automaticNames = {
    nouns: ["Tuna", "Trout", "Anglerfish", "Pufferfish", "Barracuda", "Snapper", "Carp", "Catfish", "Koi", "Blobfish", "Pollock", "Salmon", "Mullet", "Halibut", "Flounder", "Marlin", "Sailfish", "Swordfish", "Sardine", "Mackerel", "Sunfish", "SeaBass", "Goldfish", "Whale", "MakoShark", "WhiteShark", "BlueShark", "ReefShark", "WhaleShark"],
    adjectives: ["Happy", "Sad", "Angry", "Zealous", "Cheerful", "Grumpy", "Stoic", "Witty", "Chatty", "Speedy", "Brave", "Pensive", "Lazy", "Fierce", "Honorable", "Jealous", "Skeptical", "Anxious", "Timid", "Jovial", "Unjust", "Lethargic", "Saline", "Brackish", "Prefixed", "Thalassophobic"],
};
var templateObject_1, templateObject_2, templateObject_3, templateObject_4, templateObject_5, templateObject_6, templateObject_7, templateObject_8, templateObject_9;
//#endregion
