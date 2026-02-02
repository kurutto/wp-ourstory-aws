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
	(lib.ufo8 = function(mode,startPosition,loop,reversed) {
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
		this.instance.setTransform(62.75,90.7,1,1,0,0,0,4,4);
	
		this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({scaleX:1.0403,scaleY:1.0403,x:62.7,y:90.65},0).wait(1).to({scaleX:1.0806,scaleY:1.0806},0).wait(1).to({scaleX:1.1208,scaleY:1.1208,x:62.75,y:90.7},0).wait(1).to({scaleX:1.1611,scaleY:1.1611},0).wait(1).to({scaleX:1.2014,scaleY:1.2014,x:62.7},0).wait(1).to({scaleX:1.2417,scaleY:1.2417},0).wait(1).to({scaleX:1.2819,scaleY:1.2819,x:62.75,y:90.75},0).wait(1).to({scaleX:1.3222,scaleY:1.3222},0).wait(1).to({scaleX:1.3625,scaleY:1.3625},0).wait(7).to({scaleX:1.1813,scaleY:1.1813,x:62.7,y:90.7},0).wait(1).to({scaleX:1,scaleY:1,x:62.75},0).wait(1).to({scaleX:1.0403,scaleY:1.0403,x:62.7,y:90.65},0).wait(1).to({scaleX:1.0806,scaleY:1.0806},0).wait(1).to({scaleX:1.1208,scaleY:1.1208,x:62.75,y:90.7},0).wait(1).to({scaleX:1.1611,scaleY:1.1611},0).wait(1).to({scaleX:1.2014,scaleY:1.2014,x:62.7},0).wait(1).to({scaleX:1.2417,scaleY:1.2417},0).wait(1).to({scaleX:1.2819,scaleY:1.2819,x:62.75,y:90.75},0).wait(1).to({scaleX:1.3222,scaleY:1.3222},0).wait(1).to({scaleX:1.3625,scaleY:1.3625},0).wait(3).to({scaleX:1.1813,scaleY:1.1813,x:62.7,y:90.7},0).wait(1).to({scaleX:1,scaleY:1,x:62.75},0).wait(16).to({x:64.75},0).wait(1).to({x:66.75},0).wait(1).to({x:62.75},0).wait(1).to({x:58.75},0).wait(1).to({x:62.75},0).wait(1).to({x:66.75},0).wait(1).to({x:56.05,y:82.5},0).wait(1).to({x:45.4,y:74.3},0).wait(1).to({x:45.65,y:93},0).wait(1).to({x:45.9,y:111.7},0).wait(1).to({x:67.4,y:90.85},0).wait(1).to({x:88.9,y:70.05},0).wait(1).to({x:75.8,y:80.35},0).wait(1).to({x:62.75,y:90.7},0).wait(40).to({x:77.05,y:91.8},0).wait(1).to({x:85.75,y:92.6},0).wait(1).to({x:92.95,y:93.25},0).wait(1).to({x:99.55,y:93.9},0).wait(1).to({x:105.95,y:94.5},0).wait(1).to({x:112.6,y:95.1},0).wait(1).to({x:120.05,y:95.7},0).wait(1).to({x:131.35,y:96.5},0).wait(1).to({x:148.7,y:97},0).wait(1).to({x:163.3,y:96.6},0).wait(1).to({x:177,y:95.35},0).wait(1).to({x:190.6,y:93.3},0).wait(1).to({x:204.7,y:90.4},0).wait(1).to({x:219.85,y:86.4},0).wait(1).to({x:236.75,y:81.1},0).wait(1).to({x:256.4,y:74.05},0).wait(1).to({x:280.5,y:64.35},0).wait(1).to({x:313.25,y:49.85},0).wait(1).to({x:330.15,y:45.25},0).wait(1).to({x:343.2,y:46.25},0).wait(1).to({x:353.55,y:50.3},0).wait(1).to({x:361.65,y:56.25},0).wait(1).to({x:367.8,y:63.4},0).wait(1).to({x:372,y:71.3},0).wait(1).to({x:374.2,y:79.6},0).wait(1).to({x:374.15,y:88},0).wait(1).to({x:371.6,y:96.15},0).wait(1).to({x:366,y:103.75},0).wait(1).to({x:356.4,y:110.15},0).wait(1).to({x:341.1,y:114.5},0).wait(1).to({x:316.25,y:114.85},0).wait(1).to({x:292.55,y:112.55},0).wait(1).to({x:273.9,y:110.7},0).wait(1).to({x:257.65,y:109.2},0).wait(1).to({x:242.75,y:108.15},0).wait(1).to({x:228.65,y:107.45},0).wait(1).to({x:214.85,y:107.15},0).wait(1).to({x:201.1,y:107.4},0).wait(1).to({x:186.95,y:108.2},0).wait(1).to({x:172.05,y:109.8},0).wait(1).to({x:155.75,y:112.45},0).wait(1).to({x:137,y:116.7},0).wait(1).to({x:113.25,y:123.85},0).wait(1).to({x:94.45,y:135.8},0).wait(1).to({x:87.85,y:149.75},0).wait(1).to({x:89.3,y:164.05},0).wait(1).to({x:98.5,y:177.4},0).wait(1).to({x:118.25,y:187.85},0).wait(9).to({x:160.25,y:186.5},0).wait(1).to({x:202.25,y:185.15},0).wait(1).to({x:244.25,y:183.85},0).wait(5).to({x:183.4,y:119.95},0).wait(1).to({x:122.55,y:56.05},0).wait(5).to({x:182.75,y:110.95},0).wait(1).to({x:243,y:165.85},0).wait(1).to({x:303.25,y:220.8},0).wait(5).to({x:214.75,y:245.8},0).wait(1).to({x:126.25,y:270.8},0).wait(1).to({x:233.9,y:182.1},0).wait(1).to({x:341.55,y:93.45},0).wait(1).to({x:449.25,y:4.8},0).to({_off:true},1).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = p = new lib.AnMovieClip();
	p.nominalBounds = new cjs.Rectangle(0,0,453.3,274.8);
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