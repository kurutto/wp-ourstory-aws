(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.シンボル1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0.533)","rgba(50,50,50,0)","#000000","#000000","#000000","#252525","#252525","#252525","#252525","rgba(37,37,37,0)"],[0,0.714,1,1,1,1,1,1,1,1,1],0,0,0,0,0,4.1).s().p("AgbAcQgMgLAAgRQAAgPAMgMQAMgMAPAAQARAAALAMQAMAMAAAPQAAARgMALQgLAMgRAAQgPAAgMgMg");
	this.shape.setTransform(4,4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.シンボル1, new cjs.Rectangle(0,0,8,8), null);


// stage content:
(lib.ufo3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.シンボル1();
	this.instance.setTransform(252,360.2,4,4,0,0,0,4,4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({scaleX:4.375,scaleY:4.375},0).wait(1).to({scaleX:4.75,scaleY:4.75},0).wait(1).to({scaleX:5.125,scaleY:5.125},0).wait(1).to({scaleX:5.5,scaleY:5.5},0).wait(1).to({scaleX:5.875,scaleY:5.875},0).wait(1).to({scaleX:6.25,scaleY:6.25},0).wait(1).to({scaleX:6.625,scaleY:6.625},0).wait(1).to({scaleX:7,scaleY:7},0).wait(1).to({scaleX:7.375,scaleY:7.375},0).wait(1).to({scaleX:7.75,scaleY:7.75},0).wait(1).to({scaleX:6.8125,scaleY:6.8125},0).wait(1).to({scaleX:5.875,scaleY:5.875},0).wait(1).to({scaleX:4.9375,scaleY:4.9375},0).wait(1).to({scaleX:4,scaleY:4},0).wait(2).to({scaleX:4.3125,scaleY:4.3125},0).wait(1).to({scaleX:4.625,scaleY:4.625},0).wait(1).to({scaleX:4.9375,scaleY:4.9375},0).wait(1).to({scaleX:5.25,scaleY:5.25},0).wait(1).to({scaleX:5.5625,scaleY:5.5625},0).wait(1).to({scaleX:5.875,scaleY:5.875},0).wait(1).to({scaleX:6.1875,scaleY:6.1875},0).wait(1).to({scaleX:6.5,scaleY:6.5},0).wait(1).to({scaleX:6.8125,scaleY:6.8125},0).wait(1).to({scaleX:7.125,scaleY:7.125},0).wait(1).to({scaleX:7.4375,scaleY:7.4375},0).wait(1).to({scaleX:7.75,scaleY:7.75},0).wait(1).to({scaleX:6.8125,scaleY:6.8125},0).wait(1).to({scaleX:5.875,scaleY:5.875},0).wait(1).to({scaleX:4.9375,scaleY:4.9375},0).wait(1).to({scaleX:4,scaleY:4},0).wait(2).to({scaleX:4.3125,scaleY:4.3125},0).wait(1).to({scaleX:4.625,scaleY:4.625},0).wait(1).to({scaleX:4.9375,scaleY:4.9375},0).wait(1).to({scaleX:5.25,scaleY:5.25},0).wait(1).to({scaleX:5.5625,scaleY:5.5625},0).wait(1).to({scaleX:5.875,scaleY:5.875},0).wait(1).to({scaleX:6.1875,scaleY:6.1875},0).wait(1).to({scaleX:6.5,scaleY:6.5},0).wait(1).to({scaleX:6.8125,scaleY:6.8125},0).wait(1).to({scaleX:7.125,scaleY:7.125},0).wait(1).to({scaleX:7.4375,scaleY:7.4375},0).wait(1).to({scaleX:7.75,scaleY:7.75},0).wait(1).to({scaleX:6.8125,scaleY:6.8125},0).wait(1).to({scaleX:5.875,scaleY:5.875},0).wait(1).to({scaleX:4.9375,scaleY:4.9375},0).wait(1).to({scaleX:4,scaleY:4},0).wait(2).to({x:353.2,y:349.4},0).wait(1).to({x:454.4,y:338.6},0).wait(1).to({x:555.6,y:327.8},0).wait(1).to({x:656.8,y:317},0).wait(1).to({x:758,y:306.2},0).wait(1).to({x:859.2,y:295.4},0).wait(1).to({x:960.4,y:284.6},0).wait(1).to({x:1061.6,y:273.8},0).wait(1).to({x:1162.8,y:263},0).wait(1).to({x:1264,y:252.2},0).wait(1).to({x:1376.35,y:265.75},0).wait(1).to({x:1474.8,y:288.75},0).wait(1).to({x:1519.9,y:326.75},0).wait(1).to({x:1474.8,y:374.4},0).wait(1).to({x:1376.35,y:418.5},0).wait(1).to({x:1264,y:456.2},0).wait(1).to({x:1152.5,y:469.2},0).wait(1).to({x:1041,y:482.2},0).wait(1).to({x:929.5,y:495.2},0).wait(1).to({x:818,y:508.2},0).wait(1).to({x:706.5,y:521.2},0).wait(1).to({x:595,y:534.2},0).wait(1).to({x:483.5,y:547.2},0).wait(1).to({x:372,y:560.2},0).wait(1).to({x:219.5,y:621.8},0).wait(1).to({x:168.75,y:671.65},0).wait(1).to({x:219.45,y:709.75},0).wait(1).to({x:372,y:736.2},0).wait(1).to({x:492.8,y:735.4},0).wait(1).to({x:613.6,y:734.6},0).wait(1).to({x:734.4,y:733.8},0).wait(1).to({x:855.2,y:733},0).wait(1).to({x:976,y:732.2},0).wait(1).to({x:890,y:762.15},0).wait(1).to({x:804,y:792.1},0).wait(1).to({x:718,y:822.05},0).wait(1).to({x:632,y:852},0).wait(1).to({x:777,y:859},0).wait(1).to({x:922,y:866},0).wait(1).to({x:1067,y:873},0).wait(1).to({x:1212,y:880},0).wait(1).to({x:976,y:946.65},0).wait(1).to({x:740,y:1013.3},0).wait(1).to({x:504,y:1080},0).wait(1).to({x:827,y:814.05},0).wait(1).to({x:1150,y:548.1},0).wait(1).to({x:1473,y:282.15},0).wait(1).to({x:1796,y:16.2},0).wait(1).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1812,1096);
// library properties:
lib.properties = {
	id: '885959F58F47494D9DBC88BFDE41AE69',
	width: 2000,
	height: 1124,
	fps: 30,
	color: "#252525",
	opacity: 0.00,
	manifest: [],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['885959F58F47494D9DBC88BFDE41AE69'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;