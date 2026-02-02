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
(lib.ufo2 = function(mode,startPosition,loop,reversed) {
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
	this.instance.setTransform(63,90.05,1,1,0,0,0,4,4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({scaleX:1.0938,scaleY:1.0938},0).wait(1).to({scaleX:1.1875,scaleY:1.1875},0).wait(1).to({scaleX:1.2813,scaleY:1.2813},0).wait(1).to({scaleX:1.375,scaleY:1.375},0).wait(1).to({scaleX:1.4688,scaleY:1.4688},0).wait(1).to({scaleX:1.5625,scaleY:1.5625},0).wait(1).to({scaleX:1.6563,scaleY:1.6563},0).wait(1).to({scaleX:1.75,scaleY:1.75},0).wait(1).to({scaleX:1.8438,scaleY:1.8438},0).wait(1).to({scaleX:1.9375,scaleY:1.9375},0).wait(1).to({scaleX:1.7031,scaleY:1.7031,x:62.95,y:90},0).wait(1).to({scaleX:1.4688,scaleY:1.4688,x:63,y:90.05},0).wait(1).to({scaleX:1.2344,scaleY:1.2344},0).wait(1).to({scaleX:1,scaleY:1},0).wait(2).to({scaleX:1.0781,scaleY:1.0781,x:62.95,y:90},0).wait(1).to({scaleX:1.1563,scaleY:1.1563,x:63,y:90.05},0).wait(1).to({scaleX:1.2344,scaleY:1.2344},0).wait(1).to({scaleX:1.3125,scaleY:1.3125},0).wait(1).to({scaleX:1.3906,scaleY:1.3906,x:62.95,y:90},0).wait(1).to({scaleX:1.4688,scaleY:1.4688,x:63,y:90.05},0).wait(1).to({scaleX:1.5469,scaleY:1.5469},0).wait(1).to({scaleX:1.625,scaleY:1.625},0).wait(1).to({scaleX:1.7031,scaleY:1.7031,x:62.95,y:90},0).wait(1).to({scaleX:1.7813,scaleY:1.7813,x:63,y:90.05},0).wait(1).to({scaleX:1.8594,scaleY:1.8594},0).wait(1).to({scaleX:1.9375,scaleY:1.9375},0).wait(1).to({scaleX:1.7031,scaleY:1.7031,x:62.95,y:90},0).wait(1).to({scaleX:1.4688,scaleY:1.4688,x:63,y:90.05},0).wait(1).to({scaleX:1.2344,scaleY:1.2344},0).wait(1).to({scaleX:1,scaleY:1},0).wait(2).to({scaleX:1.0781,scaleY:1.0781,x:62.95,y:90},0).wait(1).to({scaleX:1.1563,scaleY:1.1563,x:63,y:90.05},0).wait(1).to({scaleX:1.2344,scaleY:1.2344},0).wait(1).to({scaleX:1.3125,scaleY:1.3125},0).wait(1).to({scaleX:1.3906,scaleY:1.3906,x:62.95,y:90},0).wait(1).to({scaleX:1.4688,scaleY:1.4688,x:63,y:90.05},0).wait(1).to({scaleX:1.5469,scaleY:1.5469},0).wait(1).to({scaleX:1.625,scaleY:1.625},0).wait(1).to({scaleX:1.7031,scaleY:1.7031,x:62.95,y:90},0).wait(1).to({scaleX:1.7813,scaleY:1.7813,x:63,y:90.05},0).wait(1).to({scaleX:1.8594,scaleY:1.8594},0).wait(1).to({scaleX:1.9375,scaleY:1.9375},0).wait(1).to({scaleX:1.7031,scaleY:1.7031,x:62.95,y:90},0).wait(1).to({scaleX:1.4688,scaleY:1.4688,x:63,y:90.05},0).wait(1).to({scaleX:1.2344,scaleY:1.2344},0).wait(1).to({scaleX:1,scaleY:1},0).wait(2).to({x:88.3,y:87.35},0).wait(1).to({x:113.6,y:84.65},0).wait(1).to({x:138.9,y:81.95},0).wait(1).to({x:164.2,y:79.25},0).wait(1).to({x:189.5,y:76.55},0).wait(1).to({x:214.8,y:73.85},0).wait(1).to({x:240.1,y:71.15},0).wait(1).to({x:265.4,y:68.45},0).wait(1).to({x:290.7,y:65.75},0).wait(1).to({x:316,y:63.05},0).wait(1).to({x:344.05,y:66.45},0).wait(1).to({x:368.7,y:72.2},0).wait(1).to({x:379.95,y:81.7},0).wait(1).to({x:368.7,y:93.6},0).wait(1).to({x:344.05,y:104.6},0).wait(1).to({x:316,y:114.05},0).wait(1).to({x:288.1,y:117.3},0).wait(1).to({x:260.25,y:120.55},0).wait(1).to({x:232.35,y:123.8},0).wait(1).to({x:204.5,y:127.05},0).wait(1).to({x:176.6,y:130.3},0).wait(1).to({x:148.75,y:133.55},0).wait(1).to({x:120.85,y:136.8},0).wait(1).to({x:93,y:140.05},0).wait(1).to({x:54.85,y:155.45},0).wait(1).to({x:42.15,y:167.9},0).wait(1).to({x:54.85,y:177.4},0).wait(1).to({x:93,y:184.05},0).wait(1).to({x:123.2,y:183.85},0).wait(1).to({x:153.4,y:183.65},0).wait(1).to({x:183.6,y:183.45},0).wait(1).to({x:213.8,y:183.25},0).wait(1).to({x:244,y:183.05},0).wait(1).to({x:222.5,y:190.5},0).wait(1).to({x:201,y:198},0).wait(1).to({x:179.5,y:205.5},0).wait(1).to({x:158,y:213},0).wait(1).to({x:194.25,y:214.75},0).wait(1).to({x:230.5,y:216.5},0).wait(1).to({x:266.75,y:218.25},0).wait(1).to({x:303,y:220},0).wait(1).to({x:244,y:236.65},0).wait(1).to({x:185,y:253.3},0).wait(1).to({x:126,y:270},0).wait(1).to({x:206.75,y:203.5},0).wait(1).to({x:287.5,y:137},0).wait(1).to({x:368.25,y:70.5},0).wait(1).to({x:449,y:4.05},0).wait(1).to({_off:true},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,453,274);
// library properties:
lib.properties = {
	id: '885959F58F47494D9DBC88BFDE41AE69',
	width: 500,
	height: 281,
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
		var container1W = document.getElementById('container1').clientWidth;
		var container1H = document.getElementById('container1').clientHeight;
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = container1W, ih=container1H;			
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