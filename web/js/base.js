let audio = null;
let playPauseBtn = null;
let playIcon = null;
let backBtn = null;
let forwardBtn = null;
let timeline = null;
let currentTimeDisplay = null;
let durationTimeDisplay = null;
let trackTitle = null;
let loopButton = null;
const iTimeJumpSec = 8;
const LOOP_NONE = 0;
const LOOP_ONCE = 1;
const LOOP_ALL = 2;

function doOnLoad() {
    customAudio = document.getElementById('custom-audio');
    playPauseBtn = document.getElementById('btn-play-pause');
    playIcon = document.getElementById('play-icon');
    backBtn = document.getElementById('btn-back');
    forwardBtn = document.getElementById('btn-forward');
    timeline = document.getElementById('timeline');
    currentTimeDisplay = document.getElementById('current-time');
    durationTimeDisplay = document.getElementById('duration-time');
    trackTitle = document.getElementById('track-title');
    loopButton = document.getElementById('loopButton');

    playPauseBtn.addEventListener('click', togglePlay);

    customAudio.addEventListener('loadedmetadata', () => {
        timeline.max = customAudio.duration;
        durationTimeDisplay.textContent = formatTime(customAudio.duration);
    });

    if (customAudio.readyState >= 1) {
        timeline.max = customAudio.duration;
        durationTimeDisplay.textContent = formatTime(customAudio.duration);
    }
    // Update timeline as the audio plays. If it has ended, play the ting.
    customAudio.addEventListener('timeupdate', () => {
        timeline.value = customAudio.currentTime;
        currentTimeDisplay.textContent = formatTime(customAudio.currentTime);
        //if (Math.floor(customAudio.duration) === Math.floor(customAudio.currentTime)) {
        //    // Not 100% sure about this. The test above runs hundreds of times.
        //    ting();
        //}
    });
    // Do next thing after playing. Depends on loop mode setting.
    customAudio.addEventListener('ended', () => {
        // Create and configure the new audio instance
        // ting();
        //console.log(audioPlayer.sFileUrlBase + "oof.mov ");
        if (userPrefs.data.iLoopMode === LOOP_ALL) {
            trackList.doGoNextRow();
            playPauseBtn.click();
        }
    }),
    // Show current time.
    timeline.addEventListener('input', () => {
        customAudio.currentTime = timeline.value;
        currentTimeDisplay.textContent = formatTime(timeline.value);
    });
    // React to back button click.
    backBtn.addEventListener('click', () => {
        customAudio.currentTime = Math.max(0, customAudio.currentTime - 10);
    });
    // React to forward button click.
    forwardBtn.addEventListener('click', () => {
        customAudio.currentTime = Math.min(customAudio.duration, customAudio.currentTime + 10);
    });
    // Set up keyboard controls.
    window.addEventListener('keydown', (event) => {
        if ([' ', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
            event.preventDefault();
        }
        switch (event.key) {
        case ' ':
            togglePlay();
            break;
        case 'ArrowLeft':
            customAudio.currentTime = Math.max(0, customAudio.currentTime - iTimeJumpSec);
            break;
        case 'ArrowRight':
            customAudio.currentTime = Math.min(customAudio.duration, customAudio.currentTime + iTimeJumpSec);
            break;
        case 'ArrowDown':
            trackList.doGoNextRow(1);
            break;
        case 'ArrowUp':
            trackList.doGoNextRow(-1);
            break;
        }
    });
    userPrefs.init();
    trackList.init().drawTable();
    audioPlayer.init();
    helpModal.init();
}
function ting() {
    if (window.isBeepPlayed) {
        return;
    }
    const completionSound = new Audio(audioPlayer.sFileUrlBase + "ting.mp3");
    completionSound.play();
    window.isBeepPlayed = true;
    setTimeout(function() {window.isBeepPlayed = false}, 2000);
}
function formatTime(seconds) {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
function togglePlay() {
//    if (iCurrentTime !== null) {
//        try {
//            customAudio.currentTime = iCurrentTime;
//        } catch (e) {}
//    }
    if (customAudio.paused) {
        customAudio.loop = userPrefs.data.iLoopMode === LOOP_ONCE;
        let iSecsReal = Math.round(customAudio.duration);
        if (trackCurr.secs != iSecsReal) {
            console.log(trackCurr.sName + " is " + iSecsReal + " secs in length not " + trackCurr.secs);
        }
        customAudio.play();
        playIcon.innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
        playPauseBtn.classList.add('stop-main');
        timeline.style.backgroundColor = "var(--color-accent)";
    } else {
        customAudio.pause();
        playIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
        playPauseBtn.classList.remove('stop-main');
        timeline.style.backgroundColor = "var(--color-bad)";
    }
    setTimeout(function(){timeline.style.backgroundColor = "var(--color-grey-muted-full)";}, 100);
}
const audioPlayer = {
    sFileUrlBase: "audio/",
    init: function() {
        let trCurrent = null;
        if ((typeof userPrefs.data.iLoopMode === "undefined") || (userPrefs.data.iLoopMode === null)) {
            userPrefs.set("iLoopMode", 2);
        }
        // Assume you can find the target tr. It may not exist...
        trCurrent = document.querySelector("#tr_" + userPrefs.data.sCurrentId); // tr_
        if (
        (typeof userPrefs.data.sCurrentId === "undefined")
        || (userPrefs.data.sCurrentId === null)
        || (trCurrent === null)
        ) {
            trCurrent = document.querySelectorAll("#trackList table tr")[0];
            trackList.setCurrentId(trCurrent.id);
        }
        trCurrent.click(); // Change to go direct from trackList.doRowClick();
        return this;
    },
    setTrack: function(sId) {
        if (!customAudio.paused) {
            togglePlay();
        }
//        trackCurr = trackList.dict[sId];
        trackCurr = trackList.dict[removeTr(sId)];
        trackTitle.innerHTML = "<i>Act:</i>" + trackCurr.sAct + " <i>Scene:</i>" + trackCurr.sScene + " <i>-</i> <b>" + trackCurr.sName + "</b>";
        customAudio.src = this.sFileUrlBase + trackCurr.sFile;
        customAudio.currentTime = 0;
    },
    doClickLoopButton: function(uiSrc) {
        userPrefs.set("iLoopMode", (++userPrefs.data.iLoopMode % 3));
        customAudio.loop = (userPrefs.data.iLoopMode === LOOP_ONCE);
        this.updateLoopButtonUi();
    },
    updateLoopButtonUi: function() {
        loopButton.className = "loopMode" + userPrefs.data.iLoopMode;
    }
}
let x = [];
const trackList = {
    uiWrapper: null,
    dict: { /* built during init() from data */ },
    data: [],
    init: function() {
        this.data = trackListData;
        this.uiWrapper = document.querySelector("#trackList");
        for (let ixAF = 0; ixAF < this.data.length; ixAF++) {
            let oAF = this.data[ixAF];
//            let aMeta = aaMeta[ixAF];
            //oAF.id = oAF.sFile.split(".").join("_")
//            oAF.sName = oAF.sFile.substring(0, oAF.sFile.lastIndexOf("."))
//                .replace(/[_\-\.]/g, ' ')
//                .replace(/[ ]{2,}/g, ' ');
//            oAF.sName = aMeta[0];
//            oAF.sVoices = aMeta[1];
//            oAF.secs = aMeta[2];

            oAF.sAct = Math.floor(oAF.id / 100);
            oAF.sScene = String(oAF.id % 100).padStart(2, '0');
            oAF.ix = ixAF;
            this.dict[oAF.id] = oAF;
            x.push(oAF.sVoices);
        }
        x = JSON.stringify(x, null, 2);
        return this;
    },
    drawTable: function() {
        let sOut = "<table>";
        for (let ixAF = 0; ixAF < this.data.length; ixAF++) {
            let oAF = this.data[ixAF];
            let sRankPretty = "&nbsp;";
            asRank = ["&nbsp;", "<i>&starf;</i>", "<b>&starf;</b>"];
            if (oAF.iRank !== null) {
                sRankPretty = asRank[oAF.iRank];
            }
            let sActScene = oAF.sAct + "<i>/</i>" + oAF.sScene;
            sOut += "<tr onclick=\"trackList.doRowClick(this);\" ondblclick=\"trackList.doRowClick(this);togglePlay();\" id=\"tr_" + oAF.id + "\">";
            sOut += "<td>" + sActScene + "</td>";
            sOut += "<td>" + oAF.sVoices + "</td>";
            sOut += "<td>" + oAF.sName + "</td>";
            sOut += "<td>" + oAF.sContext + "</td>";
            sOut += "<td>" + sRankPretty + "</td>";
            sOut += "<td>" + oAF.secs + "</td>";
            sOut += "</tr>"
        }
        sOut += "</table>";
        this.uiWrapper.innerHTML = sOut;
    },
    state: {
        uiTrCurr: null
    },
    setCurrentId: function(sId) {
        userPrefs.set("sCurrentId", removeTr(sId));
    },
    getCurrentId: function() {
        if (!userPrefs.data.hasOwnProperty("sCurrentId")) {
            return null;
        }
        return userPrefs.data.sCurrentId;
    },
    doRowClick: function(uiTrClicked) {
        if (this.state.uiTrCurr === uiTrClicked) {
            return;
        }
        if (this.state.uiTrCurr != null) {
            this.state.uiTrCurr.className = "";
        }
        uiTrClicked.className = "on";
        this.state.uiTrCurr = uiTrClicked;
        audioPlayer.setTrack(uiTrClicked.id);
        this.setCurrentId(uiTrClicked.id);
    },
    doGoNextRow: function(iDirection=1) {
        let oTrackNext = null;
        if (userPrefs.data.sCurrentId === null) {
            oTrackNext = trackListData[0];
        } else {
            try {
                let vId = removeTr(userPrefs.data.sCurrentId);
                let ixTrackNext = ((this.dict[vId].ix + iDirection) % trackListData.length);
                oTrackNext = trackListData[ixTrackNext];
            } catch (e) {
                oTrackNext = trackListData[0];
            }
        }
        // Get the new one.
        let isWasPlaying = !customAudio.paused;
        uiNext = document.querySelector("#tr_" + oTrackNext.id)
        this.doRowClick(uiNext);
        if (isWasPlaying) {
            togglePlay(); // Will only start play. Newly set track is always stopped when selected.
        }
    }
}
function removeTr(sRaw) {
    if (!sRaw.startsWith("tr_")) {
        return sRaw;
    }
    return sRaw.split("_")[1];
}
const userPrefs = {
    data: {
        iLoopMode: 2,
        sCurrentId: null
    },
    init: function() {
        this.data = localStorageManager.get("localStoreAudioImpl", this.data);
        audioPlayer.updateLoopButtonUi();
    },
    set: function(sAttr, vSetting) {
        this.data[sAttr] = vSetting;
        localStorageManager.set("localStoreAudioImpl", this.data);
    }
}
const helpModal = {
    ui: null,
    uiScrim: null,
    init: function() {
        this.ui = document.querySelector("#helpModal");
        this.uiScrim = document.querySelector("#helpModalScrim");
    },
    open: function() {
debugger;
        this.ui.classList.add("float");
        this.uiScrim.classList.add("float");
    },
    close: function() {
        this.ui.classList.remove("float");
        this.uiScrim.classList.remove("float");
    }
}