/*
Copyright © BalaM314, 2026. All Rights Reserved.
This file contains a custom polyfill for promises with slightly different behavior.
*/
/* eslint-disable @typescript-eslint/no-floating-promises */


export function queueMicrotask(callback:() => unknown, errorHandler:(err:unknown) => unknown = (err) => {
	Log.err("Uncaught (in promise)");
	Log.err(err);
}){
	Core.app.post(() => {
		try {
			callback();
		} catch(err){
			errorHandler(err);
		}
	});
}

export class Promise<TResolve, TReject> {
	private state: ["resolved", TResolve] | ["rejected", TReject] | ["pending"] = ["pending"];
	private resolveHandlers: Array<(value:TResolve) => unknown> = [];
	private rejectHandlers: Array<(value:TReject) => unknown> = [];
	constructor(initializer:(
		resolve: (value:TResolve) => void,
		reject: (error:TReject) => void,
	) => void, skipMicrotask = false){
		initializer(
			(value) => {
				this.state = ["resolved", value];
				if(skipMicrotask) this.resolve();
				else queueMicrotask(() => this.resolve());
			},
			(error) => {
				this.state = ["rejected", error];
				if(skipMicrotask) this.reject();
				else queueMicrotask(() => this.reject());
			}
		);
	}
	private resolve(){
		const state = this.state as ["resolved", TResolve];
		this.resolveHandlers.forEach(h => h(state[1]));
	}
	private reject(){
		const state = this.state as ["rejected", TReject];
		this.rejectHandlers.forEach(h => h(state[1]));
	}
	then<UResolve, UReject>(
		onFulfilled:((value:TResolve) => (UResolve | Promise<UResolve, UReject>)),
	):Promise<UResolve, TReject | UReject>;
	then<UResolve1, UResolve2, UReject1, UReject2>(
		onFulfilled?:((value:TResolve) => (UResolve1 | Promise<UResolve1, UReject1>)) | null,
		onRejected?:((error:TReject) => (UResolve2 | Promise<UResolve2, UReject2>)) | null,
	):Promise<TResolve | UResolve1 | UResolve2, TReject | UReject1 | UReject2>;
	then<UResolve1, UResolve2, UReject1, UReject2>(
		onFulfilled?:((value:TResolve) => (UResolve1 | Promise<UResolve1, UReject1>)) | null,
		onRejected?:((error:TReject) => (UResolve2 | Promise<UResolve2, UReject2>)) | null
	){
		const {promise, resolve, reject} = Promise.withResolvers<TResolve | UResolve1 | UResolve2, TReject | UReject1 | UReject2>();
		if(onFulfilled){
			this.resolveHandlers.push(value => {
				try {
					const result = onFulfilled(value);
					if(result instanceof Promise){
						result.then(nextResult => resolve(nextResult));
					} else {
						resolve(result);
					}
				} catch(err){
					reject(err as never); //unsound!
				}
			});
		}
		if(onRejected){
			this.rejectHandlers.push(
				value => {
					try {
						const result = onRejected(value);
						if(result instanceof Promise){
							result.then(nextResult => resolve(nextResult));
						} else {
							resolve(result);
						}
					} catch(err){
						reject(err as never); //unsound!
					}
				}
			);
		} else {
			this.rejectHandlers.push(
				value => {
					reject(value);
				}
			);
		}
		return promise;
	}
	catch<UResolve, UReject>(onRejected:(error:TReject) => (UResolve | Promise<UResolve, UReject>)){
		const {promise, resolve, reject} = Promise.withResolvers<TResolve | UResolve, UReject>();
		this.rejectHandlers.push(
			value => {
				try {
					const result = onRejected(value);
					if(result instanceof Promise){
						result.then(nextResult => resolve(nextResult));
					} else {
						resolve(result);
					}
				} catch(err){
					reject(err as never); //unsound!
				}
			}
		);
		//If the original promise resolves successfully, the new one also needs to resolve
		this.resolveHandlers.push(
			value => resolve(value)
		);
		return promise;
	}
	static withResolvers<TResolve, TReject>(skipMicrotask = false){
		let resolve!:(value:TResolve) => void;
		let reject!:(error:TReject) => void;
		const promise = new Promise<TResolve, TReject>((r, j) => {
			resolve = r;
			reject = j;
		}, skipMicrotask);
		return {
			promise, resolve, reject
		};
	}
	static all<TResolves extends unknown[], TReject>(
		promises:{
			[K in keyof TResolves]: Promise<TResolves[K], TReject>;
		}
	):Promise<TResolves, TReject> {
		const {promise, resolve, reject} = Promise.withResolvers<TResolves, TReject>();
		const outputs = new Array(promises.length);
		let resolutions = 0;
		promises.map((p, i) => {
			p.then(v => {
				outputs[i] = v;
				resolutions ++;
				if(resolutions == promises.length) resolve(outputs as TResolves);
			});
			p.catch(err => {
				resolutions = -Infinity;
				reject(err);
			});
		});
		return promise;
	}
	static resolve<TResolve>(value:TResolve):Promise<TResolve, any> {
		return new Promise((resolve) => resolve(value));
	}
}
