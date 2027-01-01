/* eslint-disable @typescript-eslint/consistent-type-definitions */

/*
Copyright © BalaM314, 2026. All Rights Reserved.
This file contains TypeScript type definitions for Mindustry's code.
Mindustry is written in Java, which has strong types.
Mindustry supports loading Javascript, which does not have types.
Javascript will have access to Mindustry's functions, which have types.
We are writing Typescript, which does have types. We are able to call Mindustry's functions, but because those are written in Java we cannot directly use those types.
This file contains some of those type definitions, ported over from the Java definitions.
*/
//this is fine

declare global {

/** Helper function to produce an arc.func.Floatf from a rhino function. */
function floatf<T>(func:(input:T) => number):Floatf<T>;

type Floatf<T> = ((input:T) => number) & {__brand: "floatf"};

const Call: {
	menu(target: NetConnection, menuId: number, title: string, message: string, options: string[][]): void;
	/**
	 * @param allowEmpty {boolean} Default false
	 */
	textInput(target: NetConnection, textInputId: number, title:string, message:string, textLength:number, def:string, numeric:boolean, allowEmpty?:boolean): void;
	label(message:string | null, id:number, duration:number, worldx:number, worldy:number, flags:number):void;
	label(message:string | null, id:number, duration:number, worldx:number, worldy:number):void;
	label(message:string, duration:number, worldx:number, worldy:number):void;
	labelReliable(message:string | null, id:number, duration:number, worldx:number, worldy:number, flags:number):void;
	labelReliable(message:string | null, id:number, duration:number, worldx:number, worldy:number):void;
	labelReliable(message:string | null, duration:number, worldx:number, worldy:number):void;
	sendMessage(con:NetConnection, message:string):void;
	sendMessage(con:NetConnection, message:string, unformatted:string, sender:Player | null):void;
	sendMessage(message:string):void;
	sendMessage(message:string, unformatted:string, sender:Player | null):void;
	[index: string]: any;
};
const Log: {
	debug(this:void, message:string, ...extra:unknown[]):void;
	info(this:void, message:string, ...extra:unknown[]):void;
	warn(this:void, message:string, ...extra:unknown[]):void;
	err(this:void, message:string, ...extra:unknown[]):void;
	err(this:void, error:unknown):void;
	level: LogLevel;
	LogLevel: {
		debug: LogLevel;
		info: LogLevel;
		warn: LogLevel;
		err: LogLevel;
		none: LogLevel;
	};
	formatter: Log_DefaultLogFormatter;
	DefaultLogFormatter: typeof Log_DefaultLogFormatter;
};
class Log_DefaultLogFormatter {}
type LogLevel = { readonly _brand: unique symbol };
type LogLevelName = Exclude<keyof (typeof Log)["LogLevel"], "none">;
const Strings: {
	stripColors(string:string):string;
	stripGlyphs(string: string): string;
	sanitizeFilename(name:string):string;
};
const NetServer: {
	kickDuration: number;
};
const NetClient: {
	sendChatMessage(player:mindustryPlayer, message:string):void;
};
class Rules {
	constructor();
	mode(): Gamemode;
	defaultTeam: Team;
	waveTeam: Team;
	waves: boolean;
	winWave: number;
	waitEnemies: boolean;
	env: number;
	fog: boolean;
	pvpAutoPause: boolean;
	placeRangeCheck: boolean;
	onlyDepositCore: boolean;
	infiniteResources: boolean;
	getClass(): typeof Rules;
	attackMode: boolean;
	pvp: boolean;
	editor: boolean;
	copy(): Rules;
	dynamicColor: Color;
	planetBackground: any;
	backgroundOffsetX: number;
}

const Vars: {
	logic: {
		skipWave():void;
	}
	netServer: {
		invalidHandler: any;
		chatFormatter: any
		admins: Administration;
		clientCommands: CommandHandler;
		kickAll(kickReason:any):void;
		addPacketHandler(name:string, handler:(player:mindustryPlayer, content:string) => unknown):void;
		addBinaryPacketHandler(name:string, handler:(player:mindustryPlayer, content:number[]) => unknown):void;
		currentlyKicking: VoteSession | null;
		votesRequired():number;
		assigner: (player:Player, players:MIterable<Player>) => Team;
	}
	net: {
		send(packet:any, reliable:boolean):void;
		closeServer():void;
		handleServer<T>(packetType: new (...args:any[]) => T, handler:(connection: NetConnection, packet: T) => void): void;
	}
	mods: {
		getScripts(): Scripts;
	}
	maps: Maps;
	state: {
		rules: Rules;
		mapLocales: any;
		planet: Planet | null;
		set(state:State):void;
		gameOver:boolean;
		wave:number;
		map: MMap;
		isMenu():boolean;
		isPlaying():boolean;
		isPaused():boolean;
		wavetime:number;
		enemies:number;
		/** Time in ticks, 60/s */
		tick:number;
		teams: Teams;
	};
	indexer: BlockIndexer;
	saveExtension: string;
	dataDirectory: Fi;
	saveDirectory: Fi;
	modDirectory: Fi;
	customMapDirectory: Fi;
	content: Content;
	tilesize: 8;
	world: World;
	maxPingTextLength: number;
	maxTextLength: number;
	fogControl: {
		isVisible(team:Team, x:number, y:number):boolean;
		isDiscovered(team:Team, x:number, y:number):boolean;
	}
};
const GlobalVars: any;
class Teams {
	active: Seq<TeamData>;
	present: Seq<TeamData>;
	getActive(): Seq<TeamData>;
	updateTeamStats(): void;
}
class BlockIndexer {
	getFlagged(team: Team, flag: BlockFlag): Seq<Building>;
}
class BlockFlag {
	static storage: BlockFlag;
}
type State = {__state: ""};
class Planet {
	name: string;
}
type Scripts = any;
type CommandHandler = any;
const CommandHandler: CommandHandler;
type Content = {
	items(): Seq<Item>;
	units(): Seq<UnitType>;
	blocks(): Seq<Block>;
	item(id:string | number): Item;
	unit(id:string | number): UnitType;
	block(id:string | number): Block;
	statusEffects(): Seq<StatusEffect>;
};
class World {
	build(x:number, y:number):Building | null;
	tile(x:number, y:number):Tile | null;
	width(): number;
	height(): number;
	static conv(x:number):number;
	static unconv(x:number):number;
	tiles: {
		eachTile(func:(tile:Tile) => unknown):void;
	};
}
class Gamemode {
	static survival:Gamemode;
	static attack:Gamemode;
	static pvp:Gamemode;
	static sandbox:Gamemode;
	static editor:Gamemode;
	name():string;
	valid(map:MMap):boolean;
}
type Throwable = any;
class Administration {
	dosBlacklist: ObjectSet<string>;
	kickedIPs: ObjectMap<string, number>;
	bannedIPs: Seq<string>;
	subnetBans: Seq<string>;
	playerInfo: ObjectMap<string, PlayerInfo>;
	findByName(info:string):ObjectSet<PlayerInfo>;
	searchNames(name:string):ObjectSet<PlayerInfo>;
	getInfo(uuid:string):PlayerInfo;
	getInfoOptional(uuid:string):PlayerInfo | null;
	findByIP(ip:string):PlayerInfo | null;
	findByIPs(ip:string):Seq<PlayerInfo>;
	/** @deprecated do not use this, it iterates over all playerinfo unnecessarily */
	isIPBanned(ip:string):boolean;
	isIDBanned(uuid:string):boolean;
	/** @deprecated do not use this, it iterates over all playerinfo unnecessarily */
	banPlayerIP(ip:string):boolean;
	banPlayerID(uuid:string):boolean;
	banPlayer(uuid:string):boolean;
	/** @deprecated do not use this, it iterates over all playerinfo unnecessarily */
	unbanPlayerIP(ip:string):boolean;
	unbanPlayerID(uuid:string):boolean;
	adminPlayer(uuid:string, usid:string):boolean;
	unAdminPlayer(uuid:string):boolean;
	blacklistDos(ip:string):void;
	isDosBlacklisted(ip:string):boolean;
	save():void;
	addChatFilter(filter:(player:mindustryPlayer, message:string) => string | null):void;
	addActionFilter(filter:(action:PlayerAction) => boolean):void;
	filterMessage(player: Player, message: string): string;

	static ActionType: ActionType;
	static PlayerInfo: typeof PlayerInfo;
	static Config: typeof Config;
}

class Config {
	constructor(name: string, description: string, defaultValue: any);
	defaultValue: any;
	name: string;
	key: string;
	description: string;
	changed(): void;
	isNum(): boolean;
	isBool(): boolean;
	isString(): boolean;
	get(): any;
	bool(): boolean;
	num(): number;
	string(): string;
	set(value: any): void;
	isDefault(): boolean;

	static port: Config;
}

const Events: {
	on(event:EventType, handler:(e:any) => void):void;
	run(trigger:Trigger, handler:() => void):void;
	runid(trigger:Trigger, handler:() => void):number;
	fire(event:MEvent):void;
};
type MEvent = any;
class Tile {
	x:number; y:number;
	build: Building | null;
	breakable():boolean;
	block():Block;
	blockID():number;
	floor():Block;
	remove():void;
	removeNet():void;
	pos():number;
	setNet(block:Block, team:Team, rotation:number):void;
	getLinkedTiles(callback:(t:Tile) => void):void;
}
const Menus: {
	registerMenu(listener:BuiltinMenuListener):number;
	registerTextInput(listener:BuiltinTextInputListener):number;
};
type BuiltinMenuListener = (player:mindustryPlayer, option:number) => unknown;
type BuiltinTextInputListener = (player:mindustryPlayer, text:string | null) => unknown;
const UnitTypes: Record<string, UnitType>;
const Sounds: Record<string, Sound>;
type Sound = any;
const Blocks: Record<string, Block>;
class Block {
	name: string;
	buildType: Building;
	id: number;
	localizedName: string;
	privileged: boolean;
	emoji(): string;
}
class Building {
	id: number;
	block: Block;
	tile: Tile;
	items: ItemModule;
	power: PowerModule;
	liquids: LiquidModule;
	team: Team;
	changeTeam: Team;
	enabled: boolean;
	health: number;
	ammo?: Seq<{item: Item}>;
	range?: () => number;
	warmup?: number;
	storageCapacity?: number;
	dead: boolean;
	linkedCore: Building | null;
	rotation: 0 | 1 | 2 | 3;
	timeScale(): number;
	kill():void;
	tileX():number;
	tileY():number;
	unit?: Unit;
}
const Items: Record<"scrap" | "copper" | "lead" | "graphite" | "coal" | "titanium" | "thorium" | "silicon" | "plastanium" | "phaseFabric" | "surgeAlloy" | "sporePod" | "sand" | "blastCompound" | "pyratite" | "metaglass" | "beryllium" | "tungsten" | "oxide" | "carbide" | "fissileMatter" | "dormantCyst", Item> & {
	serpuloItems: Seq<Item>;
	erekirItems: Seq<Item>;
};
class Item {
	name: string;
	localizedName: string;
	hidden: boolean;
	emoji(): string;
}
const Liquids: Record<string, Liquid>;
class Liquid {
	name: string;
	gas: boolean;
}
class LiquidModule {
	current(): Liquid;
}
class ItemModule {
	get(item: Item):number;
	set(item: Item, value: number):void;
	add(item: Item, value: number):void;
	has(item: Item, amount: number): boolean;
	has(stacks: ItemStack[]): boolean;
}
class PowerModule {
	graph: PowerGraph;
}
class PowerGraph {
	lastPowerProduced: number;
	lastPowerNeeded: number;
	producers: Seq<Building>;
	consumers: Seq<Building>;
}
class ItemStack {
	constructor(item: Item, amount: number);
}
class Team {
	static derelict:Team;
	static sharded:Team;
	static crux:Team;
	static malis:Team;
	static green:Team;
	static blue:Team;
	static neoplastic:Team;
	static all:Team[];
	static baseTeams:Team[];
	name:string;
	emoji:string;
	color: Color;
	localized():string;
	active():boolean;
	isAlive():boolean;
	data():TeamData;
	core():Building | null;
	items():ItemModule;
	coloredName():string;
	id:number;
	static get(index:number):Team;
	cores(): Seq<Building>;
	rules(): TeamRules;
}
type TeamData = {
	team: Team;
	units: Seq<Unit>;
	players: Seq<Player>;
	buildings: Seq<Building>;
	cores: Seq<Building>;
	countType(type:UnitType):number;
	hasCore(): boolean;
};
type TeamRules = {
	protectCores: boolean;
}
const Units: {
	getCap(team:Team):number;
};
const StatusEffects: Record<string, StatusEffect>;
class StatusEffect {
	name: string;
	show: boolean;
	color: Color;
	emoji(): string;
}
const Fx: Record<string, Effect>;
type Effect = any;
const Align: Record<string, any>;
const Groups: {
	all: EntityGroup<unknown>;
	player: EntityGroup<mindustryPlayer>;
	unit: EntityGroup<Unit>;
	build: EntityGroup<Building>;
	powerGraph: EntityGroup<{graph: PowerGraph}>;
};
type Fire = any;
class Vec2 {
	constructor(x:number, y:number);
	set(v:Vec2):Vec2;
	set(x:number, y:number):Vec2;
	len():number;
}
/* mindustry.gen.Player */
class Player {
	id:number;
	name:string;
	admin:boolean;
	x:number; y:number;
	con:NetConnection;
	mouseX:number; mouseY:number;
	shooting:boolean;
	locale:string;
	pingX: number;
	pingY: number;
	pingTime: number;
	pingText: string | null;
	color: Color;
	ip():string;
	kick(kickReason?:KickReason | string, duration?:number):void;
	uuid():string;
	usid():string;
	sendMessage(message:string):void;
	unit():Unit | null;
	unit(unit:Unit):void;
	team():Team;
	team(team:Team):void;
	dead():boolean;
	clearUnit():void;
	checkSpawn():void;
	getInfo():PlayerInfo;
	isAdded():boolean;
	plainName():string;
	write(writes: Writes):void;
	read(read: Reads):void;
	static create():Player;
}
type mindustryPlayer = Player;
class Color {
	constructor();
	constructor(rgba8888:number);
	constructor(r:number, g:number, b:number);
	constructor(r:number, g:number, b:number, a:number);
	constructor(color:Color);
	static white: Color; static lightGray: Color; static gray: Color; static darkGray: Color; static black: Color; static clear: Color; static blue: Color; static navy: Color; static royal: Color; static slate: Color; static sky: Color; static cyan: Color; static teal: Color; static green: Color; static acid: Color; static lime: Color; static forest: Color; static olive: Color; static yellow: Color; static gold: Color; static goldenrod: Color; static orange: Color; static brown: Color; static tan: Color; static brick: Color; static red: Color; static scarlet: Color; static crimson: Color; static coral: Color; static salmon: Color; static pink: Color; static magenta: Color; static purple: Color; static violet: Color; static maroon: Color;
	static valueOf(string:string):Color;
	static valueOf(color:Color, hex:string):Color;
	static HSVtoRGB(hue:number, saturation:number, value:number):Color;
	r: number;
	g: number;
	b: number;
	a: number;
	cpy():Color;
	rand():Color;
	toString():string;
}
const Version: {
	type: string;
	modifier: string;
	number: number;
	build: number;
	revision: number;
};
const Pal: Record<"orangeSpark" | "adminChat" | "logicBlocks" | "vent" | "lightishGray" | "darkishGray" | "thoriumPink" | "shadow" | "boostFrom" | "sapBullet" | "darkestGray" | "lightishOrange" | "placing" | "unitBack" | "lightFlame" | "bar" | "freeze" | "plastanium" | "plastaniumFront" | "breakInvalid" | "boostTo" | "logicControl" | "surge" | "redLight" | "darkMetal" | "powerLight" | "meltdownHit" | "reactorPurple" | "darkerMetal" | "logicUnits" | "plastaniumBack" | "vent2" | "techBlue" | "darkPyraFlame" | "turretHeat" | "logicOperations" | "bulletYellow" | "negativeStat" | "accentBack" | "items" | "plasticBurn" | "shield" | "missileYellowBack" | "logicIo" | "darkerGray" | "lightPyraFlame" | "regen" | "range" | "redSpark" | "logicWorld" | "lighterOrange" | "remove" | "noplace" | "gray" | "engine" | "lightOrange" | "heal" | "freezeBack" | "rubble" | "place" | "power" | "coalBlack" | "missileYellow" | "metalGrayDark" | "neoplasmOutline" | "slagOrange" | "plasticSmoke" | "berylShot" | "sapBulletBack" | "stat" | "powerBar" | "redDust" | "sap" | "ammo" | "placeRotate" | "darkOutline" | "lightTrail" | "muddy" | "stoneGray" | "health" | "darkestMetal" | "darkFlame" | "suppress" | "redderDust" | "spore" | "accent" | "command" | "reactorPurple2" | "lancerLaser" | "bulletYellowBack" | "removeBack" | "neoplasm1" | "tungstenShot" | "neoplasm2" | "unitFront" | "neoplasmMid", Color>;
type ApplicationListener = Partial<{
	init(): void;
	update(): void;
	pause(): void;
	resume(): void;
	dispose(): void;
	exit(): void;
}>;

const Core: {
	settings: {
		get<T = unknown>(key:string, defaultValue?:T):T;
		getBytes(key:string):number[];
		getString(key:string):string | null;
		getDataDirectory():Fi;
		getInt(key:string, defaultValue?:number):number;
		put(key:string, value:any):void;
		has(key:string):boolean;
		remove(key:string):void;
		manualSave():void;
	}
	app: {
		post(func:() => unknown):void;
		exit():void;
		getJavaHeap():number;
		listeners: any[];
		addListener(listener:ApplicationListener):void;
	}
	graphics: {
		getFramesPerSecond():number;
		getDeltaTime():number;
	}
};
const Damage: {
	damage(team:Team, x:number, y:number, radius:number, damage:number, pierce:boolean, air:boolean, ground:boolean):void;
};
const Mathf: {
	halfPi: number;
	PI2: number;

	ceil(val:number):number;
	round(val:number, step?:number):number;
	random(min:number, max:number):number;
	len(x:number, y:number):number;
	atan2(x:number, y:number):number;
	dst(x1:number, y1:number, x2:number, y2:number):number;
	dst2(x1:number, y1:number, x2:number, y2:number):number;
};
const SaveIO: {
	save(file:Fi):void;
	getSaveWriter():any;
};
const Timer: {
	schedule(func:() => unknown, delaySeconds:number, intervalSeconds?:number, repeatCount?:number):TimerTask;
};
class TimerTask {
	cancel():void;
}
const Time: {
	millis(): number;
	nanos(): number;
	elapsed(): number;
	mark(): void;
	delta: number;
	timeSinceMillis(millis: number): number;
	setDeltaProvider(provider: () => number):void;
};
const GameState: {
	State: Record<"playing" | "paused" | "menu", any>;
};
const Http: {
	post(url:string, content:string):HttpRequest;
	get(url:string):HttpRequest;
	get(url:string, callback:(res:HttpResponse) => unknown, error:(err:any) => unknown):void;
	request(method:HttpMethod, url:string):HttpRequest;
	HttpMethod: Record<"GET" | "POST" | "PUT" | "PATCH" | "DELETE", HttpMethod>;
};
type HttpMethod = {_HttpMethod: true};
class HttpRequest {
	submit(func:(response:HttpResponse) => void):void;
	block(func:(response:HttpResponse) => void):void;

	error(func:(exception:any) => void):void;
	header(name:string, value:string):HttpRequest;
	content: string;
	timeout: number;
}
class HttpResponse {
	getResultAsString():string;
	getResultAsStream():InputStream
	getResult():number[];
	getStatus():any;
}
class InputStream {
	close():void;
	transferTo(outputsteam:OutputStream):number;
	mark(readlimit:number):void;
	reset():void;
}
class OutputStream {
	close():void;
}
class DataOutputStream extends OutputStream {
	constructor(stream:OutputStream);
	write(b:number[]):void;
	write(b:number[], offset:number, length:number):void;
	write(b:number):void;
	writeBoolean(v:boolean):void;
	writeByte(v:number):void;
	writeBytes(s:string):void;
	writeChar(v:number):void;
	writeChars(s:string):void;
	writeDouble(v:number):void;
	writeFloat(v:number):void;
	writeInt(v:number):void;
	writeLong(v:number):void;
	writeShort(v:number):void;
	writeUTF(s:string):void;
}
class FastDeflaterOutputStream extends OutputStream {
	constructor(stream: OutputStream);
}
class DataInputStream extends InputStream {
	constructor(stream:InputStream);
	read(b:number[]):number;
	read(b:number[], off:number, len:number):number;
	readBoolean():boolean;
	readByte():number;
	readChar():number;
	readDouble():number;
	readFloat():number;
	readFully(b:number[]):void;
	readFully(b:number[], off:number, len:number):void;
	readInt():number;
	readLine():string;
	readLong():number;
	readShort():number;
	readUnsignedByte():number;
	readUnsignedShort():number;
	readUTF():string;
	skipBytes(n:number):number;
}
class ByteArrayOutputStream extends OutputStream {
	constructor(capacity?: number);
	toByteArray():number[];
	size():number;
	reset():void;
}
class ByteArrayInputStream extends InputStream {
	constructor(bytes:number[]);
}

class Writes {
	constructor(output: DataOutputStream);
	b(value:number):void;
	b(bytes:number[]):void;
	bool(value:boolean):void;
	s(value:number):void;
	i(value:number):void;
	l(value:number):void;
	f(value:number):void;
	d(value:number):void;
	str(value:string | null):void;
}
class Reads {
	constructor(input: DataInputStream);
	input: DataInputStream;
	b():number;
	b(length:number):number[];
	bool():boolean;
	s():number;
	i():number;
	l():number;
	f():number;
	d():number;
	str():string | null;
}

class Seq<T> {
	items: Array<T | null>;
	size: number;
	constructor();
	constructor(ordered:boolean);
	constructor(capacity:number);
	static with<T>(items:T[]):Seq<T>;
	static with<T>(items:MIterable<T>):Seq<T>;
	static with<T>(...items:T[]):Seq<T>;
	add(item:T):this;
	addAll(item:Seq<T> | T[]):this;
	addUnique(item:T):this;
	contains(item:T):boolean;
	contains(pred:Boolf<T>):boolean;
	count(pred:(item:T) => boolean):number;
	allMatch(pred:(item:T) => boolean):boolean;
	/** @deprecated Use select() or retainAll() */
	filter(pred:(item:T) => boolean):Seq<T>;
	retainAll(pred:(item:T) => boolean):Seq<T>;
	/** @returns whether an item was removed */
	remove(item: T):boolean;
	remove(pred:Boolf<T>):boolean;
	removeAll(pred:(item:T) => boolean):Seq<T>;
	removeAll(array:Seq<T>):Seq<T>;
	select(pred:(item:T) => boolean):Seq<T>;
	find(pred:(item:T) => boolean):T | null;
	each(func:(item:T) => unknown):void;
	each(pred:(item:T) => boolean, func:(item:T) => unknown):void;
	isEmpty():boolean;
	any():boolean;
	pop(): T;
	insert(index: number, value: T):void;
	map<R>(mapFunc:(item:T) => R):Seq<R>;
	sum(summer:(item:T) => number):number;
	flatMap<R>(mapFunc:(item:T) => Seq<R>):Seq<R>;
	toString(separator?:string, stringifier?:(item:T) => string):string;
	toArray():T[];
	copy():Seq<T>;
	sort(comparator?:(item:T) => number):Seq<T>;
	min(comparator?:Floatf<T>):T;
	max(comparator?:Floatf<T>):T;
	random():T | null;
	get(index:number):T;
	first():T;
	peek():T;
	firstOpt():T | null;
	clear():void;
}

class ObjectSet<T> {
	size:number;
	static with<T>(items:Seq<T> | T[]):ObjectSet<T>;
	select(predicate:(item:T) => boolean):ObjectSet<T>;
	each(func:(item:T) => unknown):void;
	add(item:T):boolean;
	addAll(items:T[]):boolean;
	remove(item:T):boolean;
	isEmpty():boolean;
	contains(item:T):boolean;
	toSeq():Seq<T>;
	get(key:T):T;
	first():T;
	clear():void;
	toString():string;
}
class IntSet {
	size:number;
	each(func:(item:number) => unknown):void;
	add(item:number):boolean;
	remove(item:number):boolean;
	isEmpty():boolean;
	contains(item:number):boolean;
	toSeq():Seq<number>;
	first():number;
	clear():void;
	toString():string;
}
class ObjectMap<K, V> {
	put(key:K, value:V):void;
	get(key:K):V | null;
	get(key:K, defaultValue:V):V;
	get(key:K, prov:(key:K)=>V):V;
	containsKey(key:K):boolean;
	remove(key:K):V | null;
	clear():void;
	size:number;
	entries():any;
	values():{ toSeq(): Seq<V>; };
	each(param: (k: K, v: V) => void):void;
	isEmpty():boolean;
}
class ObjectIntMap<K> {
	put(key:K, value:number):void;
	get(key:K):number;
	increment(key:K):void;
	clear():void;
	remove(key:K):number | null;
	size:number;
	forEach(func:(_:{key:K, value:number}) => void):void;
	entries(): {
		toArray():Seq<ObjectIntMapEntry<K>>;
	};
}
class ObjectIntMapEntry<K> {
	key:K;
	value:number;
}
class IntMap<V> {
	constructor(initialCapacity?:number);
	put(key:number, value:V):void;
	putAll(map:IntMap<V>):void;
	get(key:number):V | null;
	clear():void;
	remove(key:number):number | null;
	size:number;
	forEach(func:(_:IntMapEntry<V>) => void):void;
	values(): {
		toArray():Seq<V>;
	};
}
class IntMapEntry<V> {
	key:number;
	value:V;
}
class StringMap {
	getFloat(key:string):number;
}
class EntityGroup<T> {
	add(type:T):void
	copy():Seq<T>;
	copy(seq:Seq<T>):Seq<T>;
	each(func:(item:T) => unknown):void;
	each(predicate:(item:T) => boolean, func:(item:T) => unknown):void;
	each<S extends T>(predicate:(item:T) => item is S, func:(item:S) => unknown):void;
	getByID(id:number):T;
	isEmpty():boolean;
	size():number;
	contains(pred:(item:T) => boolean):boolean;
	find(pred:(item:T) => boolean):T;
	first():T;
	index(index:number):T;
	clear():void;
	count(pred: (item: T) => boolean): number;
	//iterator():Iterator<T>
}

function importPackage(package:any):void;
const Packages: Record<string, any>;
const EventType: Record<string, EventType>;
type EventType = any;
type PlayerAction = {
	player:mindustryPlayer;
	pingText:string | null;
	pingX:number;
	pingY:number;
	type:ActionType;
	tile:Tile | null;
	unit:Unit | null;
}
type ActionType = any;
const ActionType:Record<string, ActionType>;
type Unit = {
	health: number;
	shield: number;
	maxHealth: number;
	type: UnitType;
	x: number;
	y: number;
	team: Team;
	dead: boolean;
	spawnedByCore: boolean;
	added: boolean;
	id: number;
	hitSize: number;
	lastCommanded: string | null;
	tileOn():Tile | null;
	tile?: () => Building;
	kill():void;
	remove():void;
	add():void;
	isAdded():boolean;
	isPlayer():boolean;
	set(x: number, y:number):void;
	tileX():number;
	tileY():number;
	canPass(tileX: number, tileY: number):boolean;
	approach(vec: Vec2):void;
	hasPayload: undefined | (() => boolean);
	getPlayer():Player | null;
	resetController():void;
	apply(effect:StatusEffect, ticks:number):void;
	clearStatuses():void;
	within(pos: Building | Unit, distance: number):boolean;
};
class NetConnection {
	player: Player;
	connection: any;
	address: string;
	hasDisconnected: boolean;
	hasBegunConnecting: boolean;
	mobile: boolean;
	kicked: boolean;
	localEntities: Seq<Syncc>;
	kick(reason:string, duration?:number):void;
	kick(reason:KickReason, duration?:number):void;
	sendStream(data:any):void;
	send(data:any, reliable:boolean):void;
	blacklist():void;
	isConnected(): boolean;
}
class Command {
	text:string;
	paramText:string;
	description:string;
	params:any[];
}
enum DcReason {
	timeout, closed, error
}
type Syncc = any;
class Firec {
	remove():void;
}
/** java.io.File */
class JavaFile {
	path: string;
}
class Fi {
	constructor(path:string);
	file(): JavaFile;
	child(path:string): Fi;
	exists(): boolean;
	absolutePath():string;
	writeBytes(bytes:number[], append?:boolean):void;
	static tempFile(prefix:string):Fi;
	delete():boolean;
	length():number;
	lastModified():number;
	write():OutputStream;
	read(bufferSize:number):InputStream;
	list():Fi[];
	name():string;
	readBytes():number[];
	writeString(string:string):void;
}
class Bullet {
	owner: Unit | Building | null;
}
class Pattern {
	static matches(regex:string, target:string):boolean;
	static compile(regex:string):Pattern;
	matcher(input:string):Matcher;
}
class Matcher {
	replaceAll(replacement:string):string;
	matches():boolean;
	find():boolean;
	group(index:number):string;
}
class Runtime {
	static getRuntime():Runtime;
	exec(command:string, envp:string[] | null, dir:JavaFile):Process;
	addShutdownHook(callback: Thread):void;
}
class Thread {
	constructor(runnable: () => void);
	run(): void;
}
class ProcessBuilder {
	constructor(...args:string[]);
	directory(file?:JavaFile):ProcessBuilder;
	redirectErrorStream(value:boolean):ProcessBuilder;
	redirectOutput(value:any):ProcessBuilder;
	start():Process;

	static Redirect: {
		PIPE: any;
		INHERIT: any;
	};
}
class Process {
	waitFor():void;
	exitValue():number;
}

const Packets: {
	KickReason: Record<"kick" | "clientOutdated" | "serverOutdated" | "banned" | "gameover" | "recentKick" | "nameInUse" | "idInUse" | "nameEmpty" | "customClient" | "serverClose" | "vote" | "typeMismatch" | "whitelist" | "playerLimit" | "serverRestarting", KickReason>;
	WorldStream: any;
	AdminAction: Record<"kick" | "ban" | "trace" | "wave" | "switchTeam", AdminAction>;
};

type KickReason = { quiet: boolean };
type AdminAction = {};

class ConstructBlock {
	static ConstructBuild: any;
}
class MassDriver {
	static MassDriverBuild: any;
}
class CoreBlock {

}
const Prop: any;

function print(message:string):void;

class PlayerInfo {
	/** uuid */
	id: string;
	lastName: string;
	lastIP: string;
	ips: Seq<string>;
	names: Seq<string>;
	adminUsid: string | null;
	timesKicked: number;
	timesJoined: number;
	admin: boolean;
	banned: boolean;
	lastKicked: number;
	plainLastName(): string;
}

class UnitType {
	spawn(team:Team, x:number, y:number):Unit;
	create(team:Team):Unit;
	supportsEnv(env:number):boolean;
	emoji():string;
	health: number;
	hidden: boolean;
	internal: boolean;
	name: string;
	localizedName: string;
}
class MissileUnitType extends UnitType {}
class LogicAI {
	controller: Building | null;
}
class CommandAI {
	currentCommand(): UnitCommand;
}
class UnitCommand {}
type MapTags = {
	name:string;
	description?:string;
	author?:string;
	steamid?:string;
	/** JSON rules */
	rules?:string;
	build?:number;
	genfilters?:string;
}
class Maps {
	setNextMapOverride(map:MMap | null):void;
	all():Seq<MMap>;
	customMaps():Seq<MMap>;
	byName(name:string):MMap | null;
	reload():void;
	saveMap(baseTags:MapTags):MMap;
}
class MMap {
	readonly custom:boolean;
	readonly file:Fi;
	width:number;
	height:number;
	build:number;
	tags:StringMap;
	name():string;
	author():string;
	description():string;
	plainName():string;
	plainAuthor():string;
	plainDescription():string;
	rules():Rules;
}

class Sort {
	static instance():Sort;
	sort(input:Seq<unknown> | unknown[]):void;
	sort(input:Seq<unknown> | unknown[], fromIndex:number, toIndex:number):void;
}
class ServerControl {
	static instance: ServerControl;
	handler: CommandHandler;
}

class VoteSession {
	private target: mindustryPlayer;
	private task: TimerTask;
	private voted: ObjectIntMap<string>;
	private votes: number;
}

interface Array<T> {
	filter(predicate: BooleanConstructor, thisArg?: any): Array<T extends (false | 0 | "" | null | undefined) ? never : T>;
}
interface ReadonlyArray<T> {
	map<TThis extends ReadonlyArray<T>, U>(this:TThis, fn:(v:T, i:number, a:TThis) => U): number extends TThis["length"] ? U[] : { [K in keyof TThis]: U };
}
interface ObjectConstructor {
	entries<const K extends PropertyKey, V>(input:Record<K, V>):Array<[K, V]>;
	fromEntries<const K extends PropertyKey, V>(input:Array<[K, V]>):Record<K, V>;
}
interface SymbolConstructor {
	readonly metadata: unique symbol;
}

const Threads: {
	daemon(callback:() => unknown):void;
	thread(callback:() => unknown):void;
};
const Tmp: {
	//not full
	v1:Vec2;
	v2:Vec2;
	v3:Vec2;
	v4:Vec2;
	v5:Vec2;
	v6:Vec2;
	
	v31:Vec2;
	v32:Vec2;
	v33:Vec2;
	v34:Vec2;

	c1:Color;
	c2:Color;
	c3:Color;
	c4:Color;
};
class EffectCallPacket2 {
	effect:Effect;
	x:number;
	y:number;
	rotation:number;
	color:Color;
	data:any;
}
class LabelReliableCallPacket {
	message:string;
	duration:number;
	worldx:number;
	worldy:number;
}

class SendChatMessageCallPacket {
	message: string;
}

class ConnectPacket {
	version: number;
	versionType: string;
	mods: Seq<string>;
	name: string;
	locale: string;
	uuid: string;
	usid: string;
	mobile: boolean;
	color: number;
}
class ClientBinaryPacketReliableCallPacket {
	type: string | null;
	contents: number[];
}

type ByteBuffer = {
	put(bytes:number[]):void;
	flip():void;
};
type MessageDigest = {
	update(buffer:ByteBuffer):void;
	digest():number[];
};

/** java.nio.file.Paths */
const Paths: {
	get(path:string):Path;
};
/** java.nio.file.Path */
type Path = {
	toRealPath():Path;
	toString():string;
	getParent():Path;
}

/** arc.util.OS */
const OS: {
	/**
	 * Blocking, please run this in a thread
	 * @throws RuntimeException
	 */
	exec(...command:string[]):string;
};
const Trigger: Record<'shock'|'cannotUpgrade'|'openConsole'|'blastFreeze'|'impactPower'|'blastGenerator'|'shockwaveTowerUse'|'forceProjectorBreak'|'thoriumReactorOverheat'|'neoplasmReact'|'fireExtinguish'|'acceleratorUse'|'newGame'|'tutorialComplete'|'flameAmmo'|'resupplyTurret'|'turretCool'|'enablePixelation'|'exclusionDeath'|'suicideBomb'|'openWiki'|'teamCoreDamage'|'socketConfigChanged'|'update'|'beforeGameUpdate'|'afterGameUpdate'|'unitCommandChange'|'unitCommandPosition'|'unitCommandAttack'|'importMod'|'draw'|'drawOver'|'preDraw'|'postDraw'|'uiDrawBegin'|'uiDrawEnd'|'universeDrawBegin'|'universeDraw'|'universeDrawEnd', Trigger>;
type Trigger = {
	__brand: 'trigger';
};
class CommandRunner<T> {
	accept: (args:string[], parameter: T) => void;
	constructor(_: {accept: (args:string[], parameter: T) => void});
}

class WorldReloader {
	begin():void;
	end():void;
}

class Bits {
	constructor(capacity?: number);
	get(index:number):boolean;
	/**
	 * @param value Default true
	 */
	set(index:number, value?:boolean):void;
	set(index:number, value:number):void;
}

type JavaClass<T> = any;

const JsonIO: {
	write(object:{}): string;
	read<T>(clazz: JavaClass<T>, data: string): T;
};

class Boolf<T> {
	constructor(_: {get: (value: T) => boolean});
}
function boolf<T>(func: (value: T) => boolean): Boolf<T>;

const Iconc: Record<"rotate" | "modeSurvival" | "power" | "left" | "redditAlien" | "edit" | "downOpen" | "pencil" | "file" | "lockOpen" | "right" | "infoCircle" | "pick" | "settings" | "spray1" | "terrain" | "exit" | "wrench" | "lock" | "discord" | "eye" | "none" | "play" | "diagonal" | "eraser" | "trash" | "liquid" | "fileImage" | "defense" | "layers" | "grid" | "admin" | "steam" | "star" | "chartBar" | "chat" | "android" | "image" | "map" | "logic" | "menu" | "commandRally" | "editor" | "folder" | "units" | "commandAttack" | "copy" | "filter" | "cancel" | "terminal" | "upload" | "eyeOff" | "save" | "planeOutline" | "fill" | "distribution" | "upOpen" | "rightOpen" | "modePvp" | "download" | "list" | "flipX" | "flipY" | "effect" | "paste" | "planet" | "waves" | "up" | "warning" | "tree" | "add" | "down" | "host" | "spray" | "info" | "players" | "resize" | "refresh1" | "production" | "crafting" | "pause" | "googleplay" | "hammer" | "fileText" | "modeAttack" | "move" | "zoom" | "bookOpen" | "refresh" | "ok" | "home" | "githubSquare" | "powerOld" | "github" | "undo" | "box" | "trello" | "book" | "export" | "fileTextFill" | "rightOpenOut" | "turret" | "leftOpen" | "line" | "itchio" | "link" | "filters" | "redo", number>;

const ArcReflect: {
	get(thing:any, key:string):any;
	get(clazz:any, thing:any, key:string):any;
	set(thing:any, key:string, value:any):void;
};
class Ratekeeper {
	occurences:number;
	lastTime:number;
	allow(spacingMS:number, cap:number):boolean;
}

interface MIterable<T> {
	iterator(): Iterator<T>;
	forEach(_:(item:T) => void):void;
}

class AtomicInteger {
	constructor(value?:number);
	decrementAndGet():number;
	getAndIncrement():number;
	get():number;
	set(int:number):void;
}
class ValidateException extends Error {
	constructor(player:Player, s: string);
}

interface QuadTreeObject {
	hitbox(out:Rect):void;
}
class Rect {
	x: number;
	y: number;
	width: number;
	height: number;
	constructor(x: number, y: number, width: number, height: number);
}
class QuadTree<T extends QuadTreeObject>{
	bounds: Rect;
	totalObjects: number;
	objects: Seq<T>;
	constructor(bounds: Rect);
	insert(obj:T):void;
	remove(obj:T):void;
	clear():void;
	intersect(x:number, y:number, width:number, height:number, callback:(item:T) => void):void;
	intersect(rect:Rect, callback:(item:T) => void):void;
	intersect(x:number, y:number, width:number, height:number, out:Seq<T>):void;
	getObjects(out:Seq<T>):void;
	find(x:number, y:number, width:number, height:number, predicate:(item:T) => boolean):T | null;
}

class Point2 {
	x: number;
	y: number;
	constructor();
	constructor(x: number, y: number);
	static pack(x: number, y: number):number;
	static x(packed: number):number;
	static y(packed: number):number;
	static unpack(packed: number):Point2;
}

const TypeIO: {
	readObject(read: Reads, boxBuildings?: boolean):unknown;
	writeObject(write: Writes, object: unknown):void;
	writeBlock(write: Writes, block: Block | null):void;
	writeUnitType(write: Writes, block: UnitType | null):void;
};

const ByteBuffer: any;

}