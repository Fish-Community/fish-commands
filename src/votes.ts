/*
Copyright © BalaM314, 2026. All Rights Reserved.
This file contains the voting system.
Some contributions: @author Jurorno9
*/

import { fail } from "/frameworks/commands";
import { crash, EventEmitter } from "/funcs";
import { fishState } from "/globals";
import { FishPlayer } from "/players";

/** Manages a vote. */
export class VoteManager<SessionData extends {}> extends EventEmitter<{
	/** Use this to run business logic */
	"success": [data:SessionData, forced:boolean];
	/** Use this to run business logic */
	"fail": [data:SessionData, forced:boolean];
	/** Use this to print messages */
	"vote passed": [data:SessionData, votes:number, required:number];
	/** Use this to print messages */
	"vote failed": [data:SessionData, votes:number, required:number];
	"player vote": [data:SessionData, player:FishPlayer, current:number];
	"player vote change": [data:SessionData, player:FishPlayer, previous:number, current:number];
	"player vote removed": [data:SessionData, player:FishPlayer, previous:number];
}> {

	/** The ongoing voting session, if there is one. */
	session: {
		data: SessionData;
		votes: Map<string, number>;
		timer: TimerTask;
	} | null = null;

	constructor(
		public voteTime:number,
		public goal:["fractionOfVoters", number] | ["custom", () => number] = ["fractionOfVoters", 0.50001],
		public isEligible:(fishP:FishPlayer<true>, data: SessionData) => boolean = () => true,
		public isCounted:(fishP:FishPlayer<true>, data: SessionData) => boolean = (fishP) => !fishP.afk(),
		public endImmediately = true,
	){
		super();
		if(goal[0] == "fractionOfVoters"){
			if(goal[1] < 0 || goal[1] > 1) crash(`Invalid goal: fractionOfVoters must be between 0 and 1 inclusive`);
		}
		Events.on(EventType.PlayerLeave, ({player}) => {
			//Run once the player has been removed, but resolve the player first in case the connection gets nulled
			const fishP = FishPlayer.get(player);
			Core.app.post(() => this.unvote(fishP));
		});
		Events.on(EventType.GameOverEvent, () => this.resetVote());
	}

	/** @throws CommandError */
	start(player:FishPlayer<true>, newVote:number, data:SessionData){
		if(data === null) crash(`Cannot start vote: data not provided`);
		if(!this.isEligible(player, data)) fail(`You are not eligible for this vote.`);
		this.session = {
			timer: Timer.schedule(() => this._checkVote(true), this.voteTime / 1000),
			votes: new Map(),
			data,
		};
		this.vote(player, newVote, data);
	}

	/** @throws CommandError */
	vote(player:FishPlayer<true>, newVote:number, data:SessionData | null){
		if(!this.session) return this.start(player, newVote, data!);
		if(!this.isEligible(player, this.session.data)) fail(`You are not eligible for this vote.`);
		const oldVote = this.session.votes.get(player.uuid);
		this.session.votes.set(player.uuid, newVote);
		if(oldVote == null) this.fire("player vote", [this.session.data, player, newVote]);
		this.fire("player vote change", [this.session.data, player, oldVote ?? 0, newVote]);
		if(Date.now() - fishState.startTime < 3000) Timer.schedule(() => this._checkVote(false), 3);
		else this._checkVote(false);
	}

	/**
	 * Adds the specified vote, but isn't tied to a player. Requires an ongoing vote session.
	 * @argument key can be anything that isn't a UUID
	 */
	voteCustom(newVote:number, key = "__custom"){
		if(!this.session) return;
		this.session.votes.set(key, newVote);
		if(Date.now() - fishState.startTime < 3000) Timer.schedule(() => this._checkVote(false), 3);
		else this._checkVote(false);
	}

	unvote(fishP:FishPlayer<boolean>){
		if(!this.session) return;
		const vote = this.session.votes.get(fishP.uuid);
		if(vote){
			this.session.votes.delete(fishP.uuid);
			this.fire("player vote removed", [this.session.data, fishP, vote]);
			this._checkVote(false);
		}
	}

	/** Does not fire the events used to display messages, please print one before calling this */
	forceVote(outcome:boolean, data:SessionData | null){
		if(!this.session){
			const task = Timer.schedule(() => {}, 60);
			task.cancel();
			this.session = {
				data: data!,
				timer: task,
				votes: new Map()
			};
		}
		if(outcome){
			this.fire("success", [this.session.data, true]);
		} else {
			this.fire("fail", [this.session.data, true]);
		}
		this.resetVote();
	}
	
	resetVote(){
		if(this.session == null) return;
		this.session.timer.cancel();
		this.session = null;
	}
	
	requiredVotes():number {
		if(this.goal[0] == "custom"){
			return this.goal[1]();
		} else {
			if(!this.session) return 1;
			const numVoters = FishPlayer.getAllOnline().filter(p =>
				this.isEligible(p, this.session!.data) && (this.isCounted(p, this.session!.data) || this.session!.votes.has(p.uuid))
			).length;
			return Math.max(Math.ceil(this.goal[1] * numVoters), 1);
		}
	}

	currentVotes():number {
		if(this.session){
			for(const key of this.session.votes.keys()){
				const fishP = FishPlayer.getById(key);
				if(fishP && (!fishP.connected() || !this.isEligible(fishP, this.session.data))) this.session.votes.delete(key);
			}
			return [...this.session.votes].reduce((acc, [k, v]) => acc + v, 0);
		} else return 0;
	}

	getEligibleVoters():FishPlayer[] {
		if(!this.session) return [];
		return FishPlayer.getAllOnline().filter(p =>
			this.isEligible(p, this.session!.data)
		);
	}
	messageEligibleVoters(message:string){
		this.getEligibleVoters().forEach(p => p.sendMessage(message));
	}
	_checkVote(end:boolean){
		if(!this.session) return;
		const votes = this.currentVotes();
		const required = this.requiredVotes();
		if(votes >= required && (this.endImmediately || end)){
			this.fire("success", [this.session.data, false]);
			this.fire("vote passed", [this.session.data, votes, required]);
			this.resetVote();
		} else if(end){
			this.fire("fail", [this.session.data, false]);
			this.fire("vote failed", [this.session.data, votes, required]);
			this.resetVote();
		}
	}
}