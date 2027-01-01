/*
Copyright © BalaM314, 2026. All Rights Reserved.
This file contains the code for automated map syncing.
Original contributor: @author Jurorno9
Maintenance: @author BalaM314
*/

import { Gamemode, mapRepoURLs } from "/config";
import { crash, Duration, DurationSecs } from "/funcs";
import { fishState } from "/globals";
import { Promise } from "/promise";
import { getHash } from "/utils";




type GitHubFile = {
	name: string;
	path: string;
	sha: string;
	size: number;
	// url: string;
	// html_url: string;
	// git_url: string;
	download_url: string | null;
	type: 'file' | 'dir';
}

//if we switch to a self-hosted setup, just make it respond with the githubfile object for a drop-in replacement
function fetchGithubContents(){
	return new Promise<GitHubFile[], string>((resolve, reject) => {
		const url = mapRepoURLs[Gamemode.name()];
		if(!url) return reject(`No recognized gamemode detected. please enter "host <map> <gamemode>" and try again`);
		const res = Http.get(url);
		res.timeout = 30_000;
		res.error((err) => reject(`Network error while fetching github repository contents: ` + err));
		res.submit((res) => {
			try {
				//Trust github to return valid JSON data
				resolve(JSON.parse(res.getResultAsString()));
			} catch(e){
				reject(`Failed to parse GitHub repository contents: ${String(e)}`);
			}
		});
	});
}

function downloadFile(address:string, filename:string):Promise<void, string> {
	if(!/^https?:\/\//i.test(address)){
		crash(`Invalid address, please start with 'http://' or 'https://'`);
	}

	return new Promise((resolve, reject) => {
		let instream:InputStream | null = null;
		let outstream:OutputStream | null = null;
		Log.info(`Downloading ${filename}...`);
		Http.get(address, (res) => {
			try {
				instream = res.getResultAsStream();
				outstream = new Fi(filename).write();
				instream.transferTo(outstream);
				resolve();
			} finally {
				instream?.close();
				outstream?.close();
			}
		},
		() => {
			Log.err(`Download failed.`);
			reject(`Network error while downloading a map file: ${address}`);
		});
	});
}


function downloadMaps(githubListing:GitHubFile[]):Promise<void, string> {
	return Promise.all<void[], string>(githubListing.map(fileEntry => {
		if(!(typeof fileEntry.download_url == "string")){
			Log.warn(`Map ${fileEntry.name} has no valid download link, skipped.`);
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
			return Promise.resolve(null! as void);
		}
		return downloadFile(fileEntry.download_url, Vars.customMapDirectory.child(fileEntry.name).absolutePath());
	})).then(v => {});
}

/**
 * @returns whether any maps were changed
 */
export function updateMaps():Promise<boolean, string> {
	//get github map listing
	return fetchGithubContents().then((listing) => {
		//filter only valid mindustry maps
		const mapList = listing
			.filter(entry => entry.type == 'file')
			.filter(entry => entry.name.endsWith(".msav"));

		const mapFiles:Fi[] = Vars.customMapDirectory.list();
		const mapsToDelete = mapFiles.filter(localFile =>
			!mapList.some(remoteFile =>
				remoteFile.name === localFile.name()
			)
			&& !localFile.name().startsWith("$$")
		);
		mapsToDelete.forEach((map) => map.delete());

		const mapsToDownload = mapList
			.filter(entry => {
				const file = Vars.customMapDirectory.child(entry.name);
				return !file.exists() || entry.sha !== getHash(file); //sha'd
			});
		
		if(mapsToDownload.length == 0){
			return mapsToDelete.length > 0 ? true : false;
		}
		return downloadMaps(mapsToDownload).then(() => {
			fishState.lastSuccessfulMapUpdate = Date.now();
			Vars.maps.reload();
			return true;
		});
	});
}

Timer.schedule(() => {
	updateMaps()
		.then((result) => {
			if(result){
				Call.sendMessage(`[orange]Maps have been updated. Run [white]/maps[] to view available maps.`);
				Log.info(`Updated maps.`);
			}
		})
		.catch((message) => {
			if(Date.now() - fishState.lastSuccessfulMapUpdate >= Duration.hours(1))
				Call.sendMessage(`[scarlet]Automated maps update failed too many times, please report this to a staff member.`);
			Log.err(`Automated map update failed: ${String(message)}`);
		});
}, DurationSecs.minutes(1), DurationSecs.minutes(10));
