(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,612,1200,200],[0,0,560,580],[562,0,403,610]]},
		{name:"storage_atlas_5", frames: [[865,0,420,420],[443,0,420,420],[0,0,441,519],[634,891,500,300],[965,422,330,438],[0,521,325,700],[327,521,305,563],[634,422,329,467]]},
		{name:"storage_atlas_6", frames: [[317,509,440,300],[317,811,307,377],[626,970,340,320],[759,0,226,529],[759,531,273,437],[0,414,315,443],[0,0,346,412],[348,0,279,507],[1034,0,206,534],[1034,536,217,499],[0,859,280,409]]},
		{name:"storage_atlas_7", frames: [[0,0,441,242],[677,810,480,180],[677,628,480,180],[782,446,480,180],[588,0,192,492],[0,789,249,420],[782,0,208,444],[470,807,205,482],[992,0,206,419],[251,807,217,458],[205,244,195,543],[0,244,203,524],[402,244,184,561]]},
		{name:"storage_atlas_8", frames: [[163,646,243,326],[637,553,214,291],[485,986,251,296],[637,371,380,180],[485,484,150,500],[263,0,320,240],[263,242,320,240],[163,974,320,240],[738,863,400,160],[789,0,230,318],[1021,0,177,412],[585,0,202,369],[0,0,261,321],[738,1025,200,261],[1019,414,150,447],[0,323,261,321],[0,646,161,496],[1140,863,157,400]]},
		{name:"storage_atlas_9", frames: [[894,412,149,176],[1103,272,149,166],[365,1052,240,120],[137,336,209,168],[562,1218,400,60],[964,1190,240,100],[712,585,180,180],[348,304,180,180],[298,506,180,180],[154,897,180,180],[712,403,180,180],[315,688,180,180],[518,846,180,180],[336,870,180,180],[530,482,180,180],[717,221,180,180],[530,300,180,180],[497,664,180,180],[154,1079,209,140],[899,272,202,138],[888,782,240,100],[888,884,240,100],[883,986,240,100],[883,1088,240,100],[1055,680,240,100],[1055,578,240,100],[133,715,180,180],[1045,440,181,136],[0,1240,560,60],[607,1116,240,100],[894,590,159,164],[433,0,142,298],[146,0,141,306],[577,0,138,296],[289,0,142,302],[1054,0,133,270],[700,942,181,172],[700,767,186,173],[0,666,131,313],[0,336,135,328],[717,0,180,219],[137,506,159,207],[899,0,153,236],[0,0,144,334],[0,981,152,257]]},
		{name:"storage_atlas_10", frames: [[0,102,180,100],[1149,584,80,100],[959,551,80,100],[742,775,71,69],[1114,754,73,71],[481,333,120,120],[309,670,54,110],[1019,701,51,107],[116,728,50,106],[603,418,300,27],[548,555,300,27],[548,584,300,27],[236,603,300,27],[965,449,100,100],[780,339,151,77],[118,204,61,125],[1113,894,59,33],[886,483,71,117],[0,0,240,100],[929,0,138,131],[154,882,86,38],[960,884,82,38],[1123,339,87,39],[346,885,81,37],[1178,888,82,28],[0,693,188,33],[205,632,189,36],[655,613,198,37],[420,483,205,43],[0,621,203,35],[504,691,219,29],[655,652,180,37],[933,339,188,39],[893,281,183,24],[454,847,195,22],[1067,449,160,60],[182,104,224,80],[598,775,70,70],[670,775,70,70],[469,0,73,307],[651,847,78,47],[731,847,78,47],[268,186,89,175],[933,381,360,32],[603,449,360,32],[933,415,360,32],[135,922,40,40],[276,890,68,30],[66,779,25,172],[0,658,198,33],[256,755,18,239],[725,691,203,31],[736,724,114,49],[504,722,114,49],[1078,281,106,20],[472,455,106,20],[0,728,114,49],[620,724,114,49],[1214,201,77,178],[0,339,77,178],[948,738,34,144],[1189,754,35,127],[208,386,51,146],[893,249,30,30],[855,602,84,86],[1072,701,40,134],[1067,511,80,106],[309,782,35,106],[24,852,12,142],[242,817,12,165],[318,431,100,100],[762,896,40,40],[1044,897,40,40],[93,902,40,40],[518,918,40,40],[1258,918,40,40],[804,915,40,40],[593,915,40,40],[846,915,40,40],[1174,918,40,40],[1216,918,40,40],[425,632,27,238],[0,852,22,158],[396,632,27,238],[268,363,48,238],[929,133,131,136],[359,186,98,115],[242,0,225,102],[544,169,106,162],[359,309,120,120],[200,670,76,83],[941,653,76,83],[603,339,175,74],[811,870,82,43],[852,738,94,57],[1229,449,71,52],[593,871,42,42],[454,773,70,70],[526,773,70,70],[278,670,29,215],[365,670,26,213],[652,307,560,30],[791,193,100,100],[1197,0,90,199],[893,193,34,54],[168,817,66,63],[0,204,116,133],[538,613,115,64],[93,836,59,64],[119,547,115,72],[408,104,59,72],[0,547,117,71],[882,797,62,71],[1149,511,119,71],[0,779,64,71],[1129,697,111,55],[675,0,141,151],[1069,0,126,143],[1062,145,132,134],[79,339,90,135],[818,0,109,191],[675,153,114,152],[637,896,61,28],[700,896,60,27],[79,476,127,69],[815,797,65,69],[420,528,126,67],[1226,819,62,67],[761,483,123,70],[984,810,62,70],[627,483,132,66],[544,0,129,167],[454,632,48,133],[1242,697,49,120],[1231,584,60,111],[318,363,26,26],[318,533,85,66],[518,871,73,45],[0,519,63,26],[420,431,50,50],[454,871,62,56],[1048,837,63,58],[1114,827,62,65],[895,884,63,51],[1041,619,86,80],[182,186,84,198],[168,755,86,60]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.animation_rubbing_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_rubbing_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.animation_rubbing_3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_4_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_5_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.band2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.band_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.body_back_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.body_pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.br1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.br34_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.br3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.brsh012_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.brsh1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.brushshadws3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.brushshadws40_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.brushshadws6_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.brusshades_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.cancel_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.check_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.cr1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.cr2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.cr3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.cr4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.credits_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.creme_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.curtain_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.eye13_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.eye14_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.eye15_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.eye1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.eye2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.eye2blink1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.eye2blink2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.eye3_1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.eye3_2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.eye3_3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.eyebr_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.eyes01 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.eyes02 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.eyes03 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.eyesbl2_3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.face0 = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.face3_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.free_games_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.fringe2 = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.hairbase1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hairbrush_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.hanger2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.hanger_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.hb2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.headb_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hf1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hf36_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.hr3f2_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_0_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.instruction_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.lash1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.lasher_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.linedeyes_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.liner = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.lineradd1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.lips14_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.lips1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.lips23_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.lips2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.lips2b_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.lips66_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.lipstic3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.lipstic4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.lipswet1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.lipswet12 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.location_0_4_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.location_0_5_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.location_0_6_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.location_1_5_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.location_1_6_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.logo_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.mekebody_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.more_games_10_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.more_games_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.next_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.next_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.photo_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.play_again_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.play_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.play_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.ploy1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.ploy23_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.ploy25_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.ploy26_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.pudr1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.puff_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.rastr2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.rastr3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.redirect_3_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.rouge13_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.rouge1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.sciss = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.shad12_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(93);
}).prototype = p = new cjs.Sprite();



(lib.shad55_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(94);
}).prototype = p = new cjs.Sprite();



(lib.shadadd1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(95);
}).prototype = p = new cjs.Sprite();



(lib.shadow_decor_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.shadows_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.shelf_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.signal_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(96);
}).prototype = p = new cjs.Sprite();



(lib.skip_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(97);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(98);
}).prototype = p = new cjs.Sprite();



(lib.srick12_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(99);
}).prototype = p = new cjs.Sprite();



(lib.srick1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(100);
}).prototype = p = new cjs.Sprite();



(lib.stick_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(101);
}).prototype = p = new cjs.Sprite();



(lib.title_1_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.title_2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.title_3_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(102);
}).prototype = p = new cjs.Sprite();



(lib.uzel_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.zat_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bag1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(103);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bag2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(104);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bag3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(105);
}).prototype = p = new cjs.Sprite();



(lib.zen1_body = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bot1 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bot2 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bot3 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bot4 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bot5 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(106);
}).prototype = p = new cjs.Sprite();



(lib.zen1_bot6 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.zen1_sh1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(107);
}).prototype = p = new cjs.Sprite();



(lib.zen1_sh1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(108);
}).prototype = p = new cjs.Sprite();



(lib.zen1_sh2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(109);
}).prototype = p = new cjs.Sprite();



(lib.zen1_sh2_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(110);
}).prototype = p = new cjs.Sprite();



(lib.zen1_sh3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(111);
}).prototype = p = new cjs.Sprite();



(lib.zen1_sh3_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(112);
}).prototype = p = new cjs.Sprite();



(lib.zen1_sh4 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(113);
}).prototype = p = new cjs.Sprite();



(lib.zen1_sh4_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(114);
}).prototype = p = new cjs.Sprite();



(lib.zen1_shad1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(115);
}).prototype = p = new cjs.Sprite();



(lib.zen1_top1 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.zen1_top2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(116);
}).prototype = p = new cjs.Sprite();



(lib.zen1_top3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(117);
}).prototype = p = new cjs.Sprite();



(lib.zen1_top4 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.zen1_top5 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(118);
}).prototype = p = new cjs.Sprite();



(lib.zen1_top6 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(119);
}).prototype = p = new cjs.Sprite();



(lib.zen2_body = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.zen2_bot1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(120);
}).prototype = p = new cjs.Sprite();



(lib.zen2_bot2 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.zen2_bot3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(121);
}).prototype = p = new cjs.Sprite();



(lib.zen2_dr1 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.zen2_dr2 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.zen2_dr3 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.zen2_dr4 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.zen2_dr5 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.zen2_dr6 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.zen2_glasses1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(122);
}).prototype = p = new cjs.Sprite();



(lib.zen2_glasses2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(123);
}).prototype = p = new cjs.Sprite();



(lib.zen2_head = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.zen2_sh1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(124);
}).prototype = p = new cjs.Sprite();



(lib.zen2_sh1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(125);
}).prototype = p = new cjs.Sprite();



(lib.zen2_sh2 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(126);
}).prototype = p = new cjs.Sprite();



(lib.zen2_sh2_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(127);
}).prototype = p = new cjs.Sprite();



(lib.zen2_sh3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(128);
}).prototype = p = new cjs.Sprite();



(lib.zen2_sh3_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(129);
}).prototype = p = new cjs.Sprite();



(lib.zen2_shad1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(130);
}).prototype = p = new cjs.Sprite();



(lib.zen2_top1 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.zen2_top2 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.zen2_top3 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.zen2hb = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(131);
}).prototype = p = new cjs.Sprite();



(lib.zen3_bag1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(132);
}).prototype = p = new cjs.Sprite();



(lib.zen3_bag2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(133);
}).prototype = p = new cjs.Sprite();



(lib.zen3_bag3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(134);
}).prototype = p = new cjs.Sprite();



(lib.zen3_brace1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(135);
}).prototype = p = new cjs.Sprite();



(lib.zen3_crown1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(136);
}).prototype = p = new cjs.Sprite();



(lib.zen3_crown2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(137);
}).prototype = p = new cjs.Sprite();



(lib.zen3_dr1 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.zen3_dr2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.zen3_dr3_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.zen3_dr4_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.zen3_dr5_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.zen3_dr6_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.zen3_dr7_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.zen3_dr8_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.zen3_earr1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(138);
}).prototype = p = new cjs.Sprite();



(lib.zen3_hb = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.zen3_head = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.zen3_hf = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.zen3_jw1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(139);
}).prototype = p = new cjs.Sprite();



(lib.zen3_sh1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(140);
}).prototype = p = new cjs.Sprite();



(lib.zen3_sh2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(141);
}).prototype = p = new cjs.Sprite();



(lib.zen3_sh3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(142);
}).prototype = p = new cjs.Sprite();



(lib.zen3_sh4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(143);
}).prototype = p = new cjs.Sprite();



(lib.zen3_shadow1 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(144);
}).prototype = p = new cjs.Sprite();



(lib.zen_body3 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.zenh13_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.zenh1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.zenh25_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.zenh26_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.zenh27_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.zenh28_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(145);
}).prototype = p = new cjs.Sprite();



(lib.zenh29_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.zenh2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.zenh30_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.zenhead1 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.zenshad01_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(146);
}).prototype = p = new cjs.Sprite();



(lib.redirect_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A4/SvMAAAgldMAx/AAAMAAAAldg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_3_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.play_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_redirect_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.cancel_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cancel_redirect_img();
	this.instance.setTransform(-120,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-60,240,120);
p.frameBounds = [rect];


(lib.preloader_32_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().p("AgQARQgIgIAAgJQAAgJAIgHQAHgIAJAAQAKAAAHAIQAIAHAAAJQAAAJgIAIQgHAIgKAAQgJAAgHgIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-2.5,-2.5,5,5);
p.frameBounds = [rect];


(lib.preloader_30_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().p("AGNBOQgUgLgNgWQgMgVAAgYQAAghAXgaQAbgeAqAAQAXABASAIQARAHAQARIgXAWQgWgWgdAAQgZAAgRAQQgSARABAXQgBAYATARQARARAbABQAQgBAMgGQALgIAIgPIgyAAIAAgdIBWAAIAAAGQAAAWgMAUQgLAVgTAKQgSAKgZABQgbAAgVgMgAmXA/QgagaAAglQAAgXALgVQAMgUAWgMQAUgNAZAAQAjAAAbAbQAaAaAAAkQAAAmgaAZQgaAagkABQgoAAgYgbgAmAgoQgRAQAAAYQABAdAUAQQAQANAVAAQAWAAARgRQAQgRAAgYQAAgWgQgSQgRgQgXAAQgYAAgQAQgAEhBWIhJhvIAABvIghAAIAAirIAgAAIBJBwIAAhwIAhAAIAACrgABzBWIAAirIAgAAIAACrgAgwBWIAAirIAnAAQAjAAASAKQASAJAMAWQAMAUAAAaQAAATgHARQgGARgMALQgMALgNAEQgOAEgeABgAgQA2IAQAAQAUAAAKgGQALgEAFgNQAHgMAAgSQgBgZgPgPQgNgOgdAAIgLAAgAhrBWIgOgkIhFAAIgPAkIgiAAIBDirIAhAAIBCCrgAizASIAuAAIgWg4gAoRBWIAAirIAgAAIAACLIAwAAIAAAgg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-9,106.1,18);
p.frameBounds = [rect];


(lib.preloader_27_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0.686)","rgba(255,255,255,0)"],[0,0.525,1],0,0,0,0,0,13).s().p("AgCAIIhwAzIBrg9Ig0hwIA9BrIBxg0IhrA9IAzBxg");
	this.shape.setTransform(11.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,23,23);
p.frameBounds = [rect];


(lib.preloader_25_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0.686)","rgba(255,255,255,0)"],[0,0.525,1],0,-0.1,0,0,-0.1,18.2).s().p("AgHAIIisgIICsgHIAHisIAICsICsAHIisAIIgICsg");
	this.shape.setTransform(18,18);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36,36);
p.frameBounds = [rect];


(lib.preloader_23_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgdAeQgMgNAAgRQAAgQAMgNQANgMAQAAQARAAANAMQAMANAAAQQAAARgMANQgNAMgRAAQgQAAgNgMg");
	this.shape.setTransform(4.3,4.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,8.5,8.5);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgD5Au4MAAAhdvIHzAAMAAABdvg");
	this.shape.setTransform(25,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,600);
p.frameBounds = [rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FCB9D5","#FEF5F9"],[0,1],5.7,-217.9,-4.2,159.7).s().p("Eg+fAu4MAAAhdvMB8/AAAMAAABdvg");
	this.shape.setTransform(400,300,1.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0,0.467,1],-49.9,0,50,0).s().p("AnzPnIAA/NIPnAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-100,100,200);
p.frameBounds = [rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().rr(-90,-40,180,80,40);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-40,180,80);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DE0044").s().p("ADkDHQgMAAgKgEQgKgEgHgJQgFgIgBgNQABgRAKgMQAJgLAPgIQAPgIAQgEIAEgWQgNAOgMAFQgMAEgKgBQgTABgMgMQgJgJgCgPIgIAKQgOAQgPAFQgOAFgLgBQgRAAgKgJQgKgJgDgSQgFAJgJAIQgJAJgLAFQgLAFgOAAQgMABgLgHQgNgGgHgOIgEgKIgJALQgPAPgPAGQgQAFgKgBQgTABgMgMQgMgMAAgYIAAgNIACgNIAsjHIA7gIIguDWIgCAHIAAAGQAAAIAEAEQAFADAHAAQAMgBAKgJQAFgFAEgHIAAgDQAAgVAGgWQAGgYANgWQANgWASgOQASgNAbAAQAQAAAJAFQAHAGABAJIAAADIAEgWIA5AAIgdCGIgBAHIAAAGQAAAJADAEQAFAEAIAAQAMAAAIgLQAIgLAFgPIAAAAIAbh/IA6AAIgdCGIgBAFIAAAFQAAAHACAGQADAFAHAAQAKAAAIgKQAJgJAEgOIAciBIA6AAIgpC4QANgEAJgHQAJgHAIgLQAGgLAGgRIARAAQgHAagNAPQgMAPgNAHQgNAIgNADIgGAdQgGAcgMAPQgMAPgOAFQgNAGgMAAIgDgBgADhCCQgJAEgFAHQgFAGAAAIQAAAEADAFQADAEAHAAQAGAAAHgJQAGgJAEgSIACgLQgKADgJAGgAAqhAQgKALgHASQgIARgEASQgEARAAAPQAAAPADAHQAEAGAEABQAGACADAAQAHAAAGgEQAHgEAFgIQAFgIADgLIAUhYQAAgDgCgEQgBgDgEgDQgDgDgHAAQgNAAgKAMgAlVBjIA2j8IA8gIIgdCGQAQgCANgJQAMgJAJgPQAKgOAFgRQAFgRAAgQQAAgPgEgMQgGgNgKgHQgMgHgRAAQgxAAgbAaQgbAZgBAtQAAALABAFIADAIIACAEQgVAAgLgIQgLgKAAgVQABgUAMgTQAMgSAUgPQAVgOAYgJQAZgJAZAAQAhABAVALQAVAKAJASQALASgBAVQABAUgJASQgHATgPAQQgPAPgVAKQgWAJgbAAIgCAAIgYBwg");
	this.shape.setTransform(0,3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.7,-17,75.5,40);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FC7FA6","#FFFFFF"],[0,1],20,25,20,-25).s().rr(-75,-25,150,50,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-25,150,50);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().rr(-80,-30,160,60,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-30,160,60);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().rr(-160,-25,320,50,25);
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,320,50);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.2)","rgba(255,255,255,0)"],[0,1],0,15,0,-14.9).s().p("A3bCVIAAkqMAu2AAAIAAEqg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_5_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.682)").s().p("EgnoAnpQwbwbAA3OQAA3NQbwbQQbwbXNAAQXOAAQbQbQQbQbAAXNQAAXOwbQbQwbQb3OAAQ3NAAwbwbg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-358.8,-358.8,717.6,717.6);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A3bCVIAAkqMAu2AAAIAAEqg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_4_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AQRZHQjYBFjTg0Qjjg4hTirQgsBJhZA0QhTAwhmAUQhmAUhggMQhjgLhCgrQg/AchfAYQiJAjhZgMQh+gQgxhrQgjApg6AkQg4AjhEAYQizA/iugfQjEgkg9iQQgkhPAUhTQA9j6Adj1QAjkvgejEQhKAXhBgCQh3gDhHhTQjjDOkWBZQktBhkQhJQl+hlgJjlQgEgwARhaQAYh0A2j9QiZg5hkiDQhxiVALi3IABAAQAGilB9iZQCPitEQiAQCwhTDNguQDhgzDLAHQHxARC1FZQDvhkCgBaQB2hPCBAAQCOAABVBlQCehuCwgeQB/gWB0AbQCBAeBSBUQBLg9BsgpQBugqBugKQEGgYBvCcQBVg1BtgeQBwgfBrADIAkhkQDEiXBLgkQCPhGC2AUQCTARBUBbQBVBcACCSQBsiID8AiQCRAUBbBAQBrBLAQB/QDAABBuB8QCbgvClA4QCYA0BUCLQBNCAAFCyQAFCshACtQhCCyh8CCIAAABQjIDvktBEIAeBjIhfBbIguAPQi9A9hJAOQiXAdhtgmQhYgfhChLIhDBIIghAAQAnDOhGDXQhIDaicCOQgxA4g4ArQidB2i+AOQgaACgZAAQijAAiQhSg");
	this.shape.setTransform(0,17.5,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.008)").s().p("EgiWAPnIAA/NMBEtAAAIAAfNg");
	this.shape_1.setTransform(0,17.6);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-82.4,440,200);
p.frameBounds = [rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#BD255E").s().p("AAUCVIgUgUIgSAUI0yAAQg/ABgrgtQgsgsgBg9QABg9AsgrQArgsA/gBIUxAAIATAUIAUgUIUyAAQA9ABAsAsQAtArgBA9QABA9gtAsQgsAtg9gBg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_3_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#323232","#4C4C4C"],[0,1],0,-5.7,0,5.1).s().p("Ailg4QAcgEA7APQA/AQAPgBQAQABA/gQQA7gPAcAEQgHAsghBEQhGgnhMAIQg1AGgzAbQgihIgHgqg");
	this.shape.setTransform(-287,-75.6,0.595,0.595);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#313131","#4B4B4B"],[0,1],-8.4,-21,1.1,12).s().p("Ai4BeQAPh+ADgTQAViiAdgZQgNECASDDQgsAPgxAJQAJg1ALhcgAhMhHQgIh7AHgNQAOABAMgIQAKgFAFgKQATB6AXBOQAcBTAsAvQg0Avg5AgQgjhlgKiWgAA1g7QgghIgGhrQAJAHAcBDQAcBDAfAWQAkAZA6gUQgfA8gmAvQgzgagghGg");
	this.shape_1.setTransform(-281,-39.5,0.923,0.923);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#323232").s().p("AlcE+QAjjXAKgzQAmjGBQhKQAeAJARAFQAZAGAYAAQAAAQAFAYQALAAATgKQAZgNAAgQIANgBQAAASAWANQASAJANAAQAFgbAAgYIAegJQAjAhAVAlQALAUAXA3QAmBZBFAVQA/ATA/gsQhxEPjPCTQjGCPkPAOQAOhDAgjIgAgxkCQgQgOgTgFQgGAbAAAcQgogBgrgPIg8iFQgfhLgHgzQAkgGBNAVQBRAWAVgCQAWACBPgWQBMgVAkAGQgHAzgfBLIg8CFIgRAFQAAgVgFgXQgTAFgRAOQgRARAAATIgNABQAAgUgUgRgAh+oMQgjgVgZgbIAhgMQBhBXBfhXIAhAMQgZAbgiAVQgkAVghAGQghgGglgVg");
	this.shape_2.setTransform(-283.6,-51.5,0.595,0.595);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CC9933").s().p("AlcE/QAjjXAKg0QAmjGBQhKQAeAKARAEQAZAGAYAAQAAARAFAYQALAAATgLQAZgMAAgRIANgBQAAATAWAMQASAKANAAQAFgbAAgYIAegJQAjAgAVAmQALATAXA4QAmBYBFAUQA/ATA/grQhxEPjPCUQjGCOkPAOQAOhDAgjHgAgxkBQgQgOgTgFQgGAbAAAbQgpAAgqgQIg8iFQgfhLgHgzQAkgFBNAUQBRAWAVgCQAWACBPgWQBMgUAkAFQgHAzgfBLIg8CGIgRAFQAAgVgFgXQgTAEgRAOQgRARAAATIgNABQAAgUgUgQgAh+oMQgjgVgZgaIAhgNQBhBYBfhYIAhANQgZAagiAVQgjAWgiAGQghgGglgWg");
	this.shape_3.setTransform(-283.6,-51.8,0.595,0.595);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFCC").s().p("AlcE/QAjjYAKgzQAmjGBQhJQA5ASAnABQAAARAFAXQAKABAUgLQAZgNAAgQIANgBQAAASAWANQASAKANgBQAFgaAAgYIAegJQAjAgAVAmQALATAXA4QAmBYBFAUQA/AUA/gsQhxEPjPCTQjHCQkOANQAOhDAgjHgAgxkBQgQgOgTgFQgGAbAAAbQgpgBgqgPIg8iFQgfhLgHgzQAkgFBNAUQBRAWAVgCQAVACBQgWQBMgUAkAFQgHAygfBMIg8CGIgRAEQAAgUgFgXQgTAEgRAOQgRAQAAAUIgNABQAAgUgUgQgAh+oMQgjgVgZgaIAhgNQBhBYBfhYIAhANQgZAagiAVQgjAWgiAGQghgGglgWg");
	this.shape_4.setTransform(-283.6,-50.8,0.595,0.595);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-307.2,-86.6,47.1,70.7);
p.frameBounds = [rect];


(lib.preloader_2_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgNIkQgPgPgHgTIAAAAQgLgcAGgpIAHgdIAShPIABgBIABgFIgTAJIAAAAQgbALgaABIgDAAIgYAAQgPgCgSgEIgogRQgMgJgIgNIgEgHQgGgLgEgOQgcAkgjAYIgPAKQgSASgWAOQg0AkgyAEQhhAGhCg6QhHg+AAh2QABg7AyjWQA9j/AGgoQAHgvgFgWQgGgXgYgQIA2grQAkgcApgJQApgKAxAGQBIAHAKA9QAGAogXBmQgMAyg2DOQgxDAgBA+QAAAmAPASQAOARAZAAQAPAAATgJQApgrAVgqQAfhBAoiUQAmiQALhUQgDgeAEgXQAGgsAigOQAKgEAWgEQAXgDAPABIAAAAQAXgCAgAEQBCAJAZAXQAhAfgWA9QgQAqgPAsIAfgYQA/gTAqgCQBEgDAiAkQASATAEAbQADAVgGAcQAxgtAugPQA4gTA/AWQA3ATAeA9QAYAyAAA9QgBBTgjBSQgjBSg7A4IgBABQgjAgglATIg8ArIgLAEQgYAIgXAFIhNAGIgrgHIgOgEQgDAPAAALQAAAjAQA2Ig2AqQg5ATgpACIgIAAQg3AAgegfgAFjArQhIBngUA2QANAUAdAJQAXAHASgFQAIgLAIgNIAPgdIAPgrIAFgQQAMgtACgqQADgigHgMIgBgCIgBAAIgCgBQgVAXgbAlgAA6hpQgfB0gNBhQgHAzABATQAAAXAGARIAKghIAdhqIACgGIABgCIAgiEQAIgnABgZQACgqgLgVIgEgGQgOArgMAug");
	this.shape.setTransform(139.2,-6.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AzUG+QgLgFACgVIAGgiIAEgUIA6kQQAqi8AZiWQg7AZgcAQQgwAegQAnQgQAjAMAfIADAHIAGAKQAOAWAeAMQgiALgkgGQgkgGgcgVQhBguARhOQADgPAHgPIAVgnQANgUATgUIASgTIAHgGIAZgUICHhSQAWgLAYgJICCgqIADgBIATgEIASgEIATgEIB+gOIANAAIAJgBIAPAAQAnABAjAEIBiAZIAhAQQAcAPAXAUQANALALAOIAyBcQAMAoACAyQAHCThNCTQhJCPh9BpQiBBqiPAgQg1ALgyAAQhjAAhagsgAnWE4IAUg3QAth8AbhqQAThHAJg8IAFgiIABgMIAAgOIABgOQAAgSgCgKIAAgCIAAgBQgEgOgIgSIgIgPIAYgMIAOgHIANgGIAGgDIABAAQAggPAbgGQAqgLAcAKIACABQAHACAFAEIAQAPQAGAIADAMIABADIABADIABASIAAAOIgBANQBShwBGgGQAagCASAJIAKAHIADACIAGAGIANAjIABAOQgBAzghA3QgUAhgwA6QgIgPgHgJQgMgSgIABQg3AEhBCSIgvBwQgXA8gNAQQgkAxhTAgQgpAPgaAAQgbAAgJgSgADCEOQhfgLgrg+Qgmg4AHhZIAAgKQADgaAGgbQAbh7BchiQBhhmB5gVQBFgMAxAUIAFACIAFADIAMAGIARANQAWAUAJAeIAEAOIABAQIAAACIAAANQgBA7g6A9QguAwhDAjQgRAJg0AUQgsATgYAPQgUAMgDAHQgDAEABAKIABAOQAFAYAZANQAZANAZgEQBjgOBDg1QAogfAhgxQAaA3ASAcQAgAuAkANQAMAEAKAAIAFAAIAHgBQAPgDAKgKIAGgKQAHgNgBgSQAAgVgSgXQgGgIgigiQg8g/gHhBQgBgUABgTQABgRAFgQQAGgVALgTIAFgHIAEgHQAPgVAUgSIAVgQQAagTAhgNIAsgNIAOgDIBpgDIAJACIAHADIAZAMQAPAMAEARIAAAEQADARgKATQgNAdghAVIgTANIgZgZQgRgNgPAAQgTAAgHAIQgIAJAAATIABAFIACAHQADAKALAQIAEAFQAMARAgAmIAPAUIAGALQAnBBgHA9QAKgIAQgJIAdgOQAUA3ANAWQAZAqAkAOIAEABIAAABIATADQAIABAIgCIADgBIAJgFQAUgOAAghQAAgVgSgYQgGgIgigjQg8hCgHhBQgCgVACgTQACgPADgOQAGgXANgVIACgCIAPgWQAMgOAPgMIAXgRQAMgIAOgGIA1gVIAjgHIBpACQAJACAHADQAeAMAKAVIACAEIAAABQAIAVgNAaQgOAbggAVIgSAMIgagbQgRgOgPgBQgSgBgIAIQgHAIAAAUQAAAIALAUIAdAqIACACIAGAIIACADIAFAHIAvBKQAHASAFASIACAKQANBDglBCQgvBUheAfQg6ATg1gFQg8gFgughQgZgUgSgaQgSgbgFgdQgeA0g3AkQg1Ajg9AJQg+AKg0gTQg4gVgggyQgtAvhZAdQhHAYhCAAQgTAAgTgCgAFLjfQgpAkgdBbIAmgVQAXgOANgMQAKgKAJgOIAKgRIAFgMIABgDIABgEQADgMgCgJQgCgMgLAAQgMAAgQANg");
	this.shape_1.setTransform(-65.9,-5.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AuhGtQgnAAgVgLQgZgLAGgYQAkiXARiRQAViugQh7QgQh5gtgWQA0goBdAAQApAAAdALQAgAKAIATQAeBGgBCrQgBCYgXBmQAphFAshcQA0huAOg4QADgMgFgMQgEgMgJgBQA2gaA9gJQBKgKASAdQASAdADCUQABBBgBCEQAnhUAbhkQARhEAXh6QAIgqAAgJQAAgXgPgbQgUgkgigOQAngRAsgJQAzgLAlAFQA7AHAIAxQAEASgEAeIgFA1QgDAqgZBbQgaBbgkBhQhZDyg8AtQgbAVhXATQhbATABgbQAKh5AFhGQAIh/gLhRQg3CdhWCHQgfAzgmAiQgVAUglAbQgOAMgkAIQghAIgiAAIgEAAgAKQGjQgogJgjgTQgkgUgcgcQg1A+heADQgjABgigIQgegHgRgMQgtgfgVg2QgVg2AKg8QAHgrATg+QAVhEAIglQAEgUAAgIQAAgLgIgGQgVAMgsA8QgSAYg4BUQgcArgiA/IgrBWQgbA3h0AQQgsAFgegEQgegFAJgMQBIhiBJjpQBGjaAHiDQABgTgEgPIgOghQA4gbApgHQA8gJAkAeQASAQgCAiQgBANgNA+QgKA0gOA2QgOA1gKAbQBAg+BGghQBCgeA3ACQA2ADAYAlQAbAogRBHQgLAtglBqQggBkgCA+QgDA8AmAOQAjAMA5gfQg7hfAeiHQAdh/BZhUQBMhFBhgCQBcgBBHA6QhMAHg2AqQgwAmglBGQgdA5gQBFQgMA2ABApQADBCAqABQAtABApheQAchBAOhHQAHgogGgPQgIgQgjgBQAQgaAdgXQAggaAggJQBSgaAgBYQAbBIgMBYQgMBXgtBIQgwBNhJAjQg1Aag7AAQgfAAgggHg");
	this.shape_2.setTransform(8,64.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205.8,-63.9,412.4,171.1);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().rr(-155,-20,310,40,20);
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-5,-5,310,40);
p.frameBounds = [rect];


(lib.preloader_1_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AuvEhQBujGAAjDIAAgOQgKjtigh1QiNhmj4gEIgZAAQieACivApQiqAoiSBEQh/A8hkBOQBuhhCdhKQCShECrgpQCugpCfgBIAZAAQD4ADCNBmQCfB1ALDuIAAANQAADQh7DRQhvC8i1CSQCmiRBiizgAooH6QANgQARgiIAYg2QAyhyAag5QAohUAggzQA1hTA2gjQgpAngoBGQgYApghBGQgbA4gxBzIgZA1QgQAjgNAPQgSAWghAXgAFZHgQg6ghgMg6QgJguAWgLQAVgLAHAhQALA7A7AhQA3AgA9gJQCwgaB6hcQiFB6jOAeQgNACgOAAQguAAgrgZgAbRHUQhUg1gphlQgKgRAWgOQAVgPALAWQAcBCAgAoQApAzA5AXQAeALAdAAQAeABAYgMIABAAQguAdgvAAQgxAAgxgfgAP7HNQhYgxguhVQgMgYASgVQASgWAMAYQAjBBAlAoQAuAyA1ATQBAAVAwgYQgpAigxAAQgsAAgzgcgEAizAD1QgGgqgRgoQgQgogxhCIg6hLQgkgygNggQgWg0AJgwQAJg0AsgQQgPAZAAAmQABAkAPAkQANAgAkAxQAUAcAmAvQAxBDAQAnQARAnAGArQgKA8gkA3QgiAyg2AnQBPhMAOhegAW3FMQAYghAMgtQAMgxgag5QgQgjgug/IhFhUQgtg5gLghQgSg3AJgrQAKgyArgRQgPAZgBAkQAAAiAMAkQALAiAtA4IBGBUQApA4ARApQAYA3gHA0QgJBIgjApQggAkhEAcQAsgeAYgjgAFehBQAghpBXg/QgxA9gZA+QgnBjALBzIBAgnIAygdQAdgSATgNIgFAGQgZAXgoAYIhFApIhAAnQABiDAXhIgEgkkAAqIACgLQgJgzAYg2QAag3A/gtQgfAfgRAkQgZA1AJA1QgEAdAEAcQgUgEgWgKgAlwiOQAEgwgFgYQgKgrgwgIQgigHgxAMQghAIgnAQQgcANgEgNQBVgrA7gOQAxgMAjAFQAvAJAKArQAFAYgEAwIgLB8IgrA3gANVjAQAChohlgmQhQgfhtATQiLAYh/BiQCPiACkgcQBsgTBRAfQBkAlgBBpQAAAmgVAJQgGADgEAAQgKAAAAgQgAAljmQgGgEAAgFQAAgmgagQQgVgNgnADQgwAEg1AnQBNhHBBgGQAlgDAWAOQAaAPAAAlQABAsgVAEIgDAAQgGAAgFgEgAe7laQA8gaBDgLQB8gQBCAZQAWAKAOAMQAVAWgYAQQgYAPgNgSQgNgOgXgJQhFgbh5ATQhxAQhUA7QAtgsBBgdgATklrQA7gbBBgMQB9gXBCAYQAdAKALAQQANASgYALQgYAMgGgJQgNgPgbgJQhEgZh6AYQhsAThUA8QAugsA+geg");
	this.shape.setTransform(-63.6,-18.2,0.576,0.576);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#FFFF66","#FFCC00"],[0,1],0,-9.7,0,20.3).s().p("Ay/gHIAbiPQg0ASgZAKQhHAagoAaQg4AjgVAqQgRAlAGAmIgCATQgXgJgPgPQgSgQgFgWQANhFBZhJQBDg4BYgpQBggtB4gbQCKgfByAHQCHAJBOA/QBaBIAGCLQADBWgkBdQmUAulaBWQAgiVAdicgAUNCkIgrgsQgagagMgVQgig5Ang+QAxhTB8gUQAxgIAoAGQAnAGAKAQQgIARgQAEQgPAEgQgJQg2ghgrAdQgrAdANA/QAIAlA3BCQA4BEAKAqQhagNhcgLgAldg9QAugXAmgJQA/gPAIAkQADANgHBKIgJBgIBVhyQBShvA9gGQAqgDAAAfQAAAegXAlQgRAZgeAjQgVgVgZACQhHAFhDByQhKAFhiAJQAbiLgNhHgAMNB8QgsgugKgjQgOgyAng4QA3hOB3gWQAvgJAlAFQAmAEAJAOQgKAYgSACQgNABgWgKQg0gZgnAcQgpAeAMA+QAIAlAvA0QA5A+AMAXQhggHh5gGgADrg1QBXhNBlgSQBFgMAvAUQAuATAIAnQAHApgnAtQgsA0heAtIgdAOIgqAAQAmgZANgMQAVgUAQgbQAPgbAEgkQAFgqgRgXQgZgigwAUQg2AWgoBTQgRAggGAeQgEAYAAAkIiSADQAthlBThHg");
	this.shape_1.setTransform(-66.9,-26.3,0.893,0.893);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFBE0E").s().p("EghrALHQAdiRBIlJQBJlIAtkHIAJgnIgxASQiGA0g3A5QgXAXgNAcQgzBtA9BZQhhAAhPhFQhUhJAchSQAjhuB9hqQBtheCahIQCOhDCqgqQC6gtCpgCIAaAAQECADCYBuQCzCAALEEIAAAOQgHDkiKDgQiFDajXCbQjdCfjyAsQhVAQhRAAQirAAibhFgAsUIJQBNjVAxi8QA2jNAFiBQADgygFgWQgGgigcg1IApgVQBjgyA/gQQBHgRAyARQA4ASAOA7QADAOAAAdQABAYgCASQCQjDB7gLQA7gFAiAcQAjAbAEA3QgFBMg5BTQgiAzhRBYQgPgYgLgPQgVgbgOABQhhAHhxDoQgMAYhFCbQgpBegWAbQgzA/h2AyQhbAmg7AAQgSAAgPgDgAChF2QhshFgNiOQAEg1ANg6QAvjVCgiqQCoizDSgkQCFgXBbAtQBoAyAJB7QgIBbhkBcQhPBJhxA2QhvAzhuA9QgnAWgPArQgNAmAJAvQAIAqAtAYQAqAWAsgHQCrgZB1hbQBHg3A5hYQAtBjAgAwQA2BRA/AWQAhALAbgFQAagFARgTQAggmgIhFQgGhBghgqQgPgVgkgjQgnglgQgTQhAhNgLheQgEgjATg1QARgtAYgjQAwhEBRgwQBOgtBdgSQCHgYBNAbQBEAXAIA3QgFAegYAdQgYAfgnAXIghAUIgsgnQgdgVgbAAQgzAAgLApQgIAeAQAvQAPAtBpB4QBeCDgNCCQASgQAcgQIAxgYQAkBhAWAmQArBJA/AYQAmAPAegIQAdgJAPgbQAUgmgCg8QgBg8gWgjQgLgRhShTQhGhHgXhCQgLgfgDgfQgDgdAOgtQAMgoASgeQAuhMBWgyQBSgwBlgPQCGgSBNAeQBDAaAJA3QgFAdgYAdQgYAdgnAWIggATQgkgjgJgHQgcgWgbgCQg2gCgJArQgIAhATAtQALAdBGBdQBHBfAUAvQAUAuAGAzQgNBnhSBVQhQBThzAjQhkAehdgHQhngIhQg2QgtgfgfgpQgggsgIgvQg1BVhgA5QhbA3hqAPQhsAQhbgfQhighg3hRQhEBCiEAuQiIAviFABIgIAAQiQAAhbg7gAJcl1QgaAJgdAfQgiAlgdA6QgaA3gGAhQgBAJAAAvIBBgmQAngYAWgVQATgSAQgXQASgbAIgZQANgogCggQgDgjgZAAQgIAAgLAEg");
	this.shape_2.setTransform(-66.1,-9.6,0.576,0.576);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#E68525","#FFCC00"],[0,1],0,14.2,0,31.2).s().p("A1sH1QgNgGACgYIAHglQAUhjAyjmQAvjTAdipQhDAcgfATQg3AigSArQgRAnANAkQAPAmAsASQgmANgogHQgogHgggXQhJg0AThXQAQhMBThLQBJhBBrgyQBvg0CDgbQCUgeB6ANQCNAPBRBHQBdBSAGCXQAHClhVCmQhSCgiNB1QiRB4ihAjQg6ANg5AAQhvAAhlgxgAoRFfQBCivAmiSQAWhQAKhDQAQhqgTglIgOgbIBAggQAlgRAegHQA1gNAiAQQAnASAAA1IgCAeQBdh+BPgHQApgDAXAVQAWAVAAApQgBA5glA+QgWAlg2BBQgKgRgHgKQgOgUgJABQg+AFhJCjIg0B/QgbBCgOATQgpA3hdAjQguASgcAAQgfAAgLgUgADZEvQhqgMgxhGQg5hTAhiWQAeiKBohuQBsh0CIgXQBagQA8AhQBFAlgCBYQgBBDhBBEQg0A2hLAnQgUALg6AXQgxAVgbARQgWANgEAIQgFAIAEAXQAFAbAdAPQAbAPAdgFQBvgQBLg7QAtgjAlg3QAdA+AVAfQAjA0ApAOQAjAMAXgQQAWgQAAglQAAgXgUgaQgHgJgmgmQhEhIgHhJQgKhjBHhIQBAhCBogUQBNgNAwAMQAqAKAOAcQAMAagPAfQgPAgglAYIgVAOIgcgcQgTgOgRgBQgVAAgJAKQgIAKAAAVQAAATAXAeQAOASAkArQBFBagJBXQALgKASgKIAggPQAXA+AOAYQAcAwAoAPQAjAOAXgQQAWgQAAgkQAAgYgUgbQgGgJgngoQhDhKgIhJQgKhkBIhGQBAg/BogQQBMgKAwAOQArAMAOAdQAMAagPAgQgQAfgkAXIgVANQgXgZgGgEQgSgQgRgBQgVgBgJAJQgIAJAAAVQABATAuA+QA3BJANAfQAsBmg4BjQg0BehqAjQhAAVg8gFQhDgFg0gmQgdgWgTgdQgVgfgFghQgiA7g+ApQg7AmhEALQhGALg7gVQg/gYgjg4QgzA0hkAiQhQAbhJAAQgWAAgWgDgAFzj6QguAnggBnIArgYQAZgPAOgOQATgSANgYQAOgcgDgVQgDgNgNAAQgNAAgSAPg");
	this.shape_3.setTransform(-65.9,-5.2,0.893,0.893);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["#82FFAC","#FFFFFF"],[0,1],-11.4,35.7,8.1,-35.8).s().p("ABXH+QAAgZAThPIAkiQQApiSAVhOQAliLAEhBQAFg+gjgYQA8gSApACQA7ACAnAqQgggYgwgDQgpgDgqAMQAgAoguDFQgPA+gaBaIggByQgSA+gXBiQgRBLgBATQgEA6AgAjQgvgiABhAgApsC9QAAhDA6jwQBDkeAHguQAHgugDgVQgFghgfgVQAtghBFgDQBLgCAjApQglgYg5ABQg5AAglAXQAXAfgFBEQgFA6hDEXQhAEJAABHQgBBBAUAsQATArAqAjQhig1AAiVgAGxE4QglgBgPgSQAQAKAfgEQAYgEAVgLQBIglAlhyQAkhygbhhQAXAcAEAjQALBegjBbQglBfhCAiQgYANgfAAIgDAAgAl/EYQAuAXBShGQBFg8Abg1QAjhIAridQApiYALhdQACgKgHgdQgGgYAHgKQAIgNAcgFQAdgEAlAEQBZAKAWAnQgZgZhOgMQhRgNgLAfQgDAKAEAeIADAkQgMBdgpCZQgrCcgjBIQgKAVgbAfQgeAjghAaQg5AtgqAAQgXAAgTgNg");
	this.shape_4.setTransform(136.1,-8.5,0.893,0.893);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#82FFAC","#FFFFFF"],[0,1],-62.3,9.2,-55.1,36.1).s().p("AicAmQA/hOBTgZQBigfBMBOQhWhDhmArQhXAkg0BRg");
	this.shape_5.setTransform(186.9,-18.6,0.893,0.893);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.lf(["#19FE68","#FFFFCC"],[0,1],-5,23.6,14.5,-35.4).s().p("AHcFhQAXhAAFhAQAFg9gPgWIgFgJIgLgDQgggHg3A7QgsAvgzBSQhegThmgRQAfhvAKgzQAVhvgVgrQB7gfAsAwQAWAXgFAxQgDAdgOA9IA7g4QAigeAbgPQBHgnBRAZQA1ASAbA7QAYAzAAA9QAABggqBbQhOgYhYgWgAjZDmQAghfAdh9QAdh0AIhGQgFgkAIgOQAOgXBRALQA/AIAUASQAbAYgUA1QhIDDglDBQhWgMhbgLgAqrDEIA6jyQAiiRAKg7QAGgqgBgYQgDghgRgXQAtgYBAgBQBFgCAVAfQARAZgIA+QgDAbgOA+QgPBBgkCDQgjCCgPBHQhTgGhegDg");
	this.shape_6.setTransform(145.3,-27.5,0.893,0.893);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#19FE68","#FFFFCC"],[0,1],-8.3,21.2,-21.7,67.7).s().p("AAOJOQgigjAEg7QABgTAQhMIANg1QgkASggAEQgiAEgsgKQgugKgVghQgTgcgFgyQguBnhOA2Qg7Apg4ADQhuAHhJhAQhQhHAAiEQABhCA5jxQBDkdAHgvQAJg0gHgZQgGgZgbgTQAogeAvgLQAtgMA3AHQBRAJALBEQAHAsgaBzQgNA4g9DnQg3DZgBBFQAAAqARAVQAPATAcAAQAmAAA5g2QAygyAYgyQAkhIAsinQArihAMheQgGgoALgVQAWgnBkAOQBJAKAcAaQAlAigaBFQgpBsghB8QgjCDgNBtQgIA5ABAVQADBDAnAXIAFgTIBCjtQArifAEhGQAEg/gigXQBHgVAvgCQBNgEAmApQAUAVAFAfQADAXgHAgQA3gzAzgRQA/gVBHAZQA+AVAhBEQAbA4AABDQAABfgoBcQgnBdhEA/QhIBDhWAQQhfAShigwQgPBAAAAfQgBAoASA8QhBAVgsACIgKAAQg+AAgjgkgAFxBJQhSBzgWA9QAPAWAgAKQAhAKAYgMQBHglAkiFQAOgzADgtQACgqgIgNIgEgBQgeAAhUB0g");
	this.shape_7.setTransform(142.4,-8,0.893,0.893);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#004E40","#00DC72"],[0,1],0.1,-3.6,-0.9,8.4).s().p("AgqAwQABgIAQhAIAMg1IA7gwIgZBoQgNBCAPAkIg8AtQgMgfAHgvg");
	this.shape_8.setTransform(139.5,34.4,0.893,0.893);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["#004E40","#00DC72"],[0,1],2.6,-13.6,-6.4,19.4).s().p("AhAEIQgLgPgBgJIAih4QAVhLAMgwQAShRAEgkQAJhJgWgeQALggACgDIAhgbQAnAagKBZQgFApgaBnIhUE4QgMgHgMgPg");
	this.shape_9.setTransform(148.1,-5.5,0.893,0.893);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.lf(["#004E40","#00DC72"],[0,1],1.5,-8.2,-1.5,14.3).s().p("AgBABQAQhbgPgYIgBgBQArg0ASAFQAEAFACAMQAIA+gfBfQgkByg/AhIgLAFQAug8AUhng");
	this.shape_10.setTransform(180.5,2.7,0.893,0.893);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["#004E40","#00AA61"],[0,1],-2.9,5.1,6,-3.8).s().p("AkaBTQAEgdARhIQCYBJCSgcQCHgZBvhoQhhB0iaA3QhbAihaAAQhEAAhBgUg");
	this.shape_11.setTransform(177.6,29.4,0.576,0.576);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.lf(["#004E40","#00DC72"],[0,1],-4.1,0.4,7.4,6.9).s().p("AgiBQQgjgIgUgVQgTgTgJgfQAfgkAWg0QAEAjAKAYQAMAcAYAPQAXARAqAFQAmAFAdgGIgbAlQgeANgdABIgJABQgYAAghgIg");
	this.shape_12.setTransform(128.2,21.6,0.893,0.893);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.lf(["#00AA61","#00C148"],[0,1],-7,-33.5,7.5,29.7).s().p("AAWOgQg1g3AFhcQACgfAah1IAThSQg5AdgwAGQg1AHhFgQQhHgQgig0QgcgqgIhOQhHCfh6BUQhaA/hXAFQiqALhyhkQh9htABjNQABhnBYl2QBom7AMhHQANhSgKgmQgKgogqgcIBehKQDShGBOB7QBFBrgwDQQgTBXhgFnQhVFRgBBrQAABBAbAhQAXAdArAAQA8ABBXhVQBOhNAmhOQA2hwBGkEQBCj6ASiSQgEg1AGgoQALhMA7gZQAQgHAngGQApgGAZABIAFBPQBxAQAsAoQA5A1goBrQhACpgzDAQg2DMgVCoQgMBXABAiQAFBpA9AjIAIgeQBBjoAkiHQBEj5AHhrQAGhig2gkIBfhKIBJAnQCDgLA/BDQAgAiAGAvQAEAjgJAzQBVhPBQgbQBhggBuAmQBgAhAzBpQAqBYAABoQgBChgUBVQgcB5hSBZQhvCGiwAyQi/A3ijhRQgSBKgEAkQgGAwAIAwIB2AXIhfBKQhkAghFADIgQABQhfAAg3g3gAI8B9Qh+CygiBeQAXAkAyAPQAyAPAlgSQBvg5A4jPQAVhOAEhIQAEhCgNgUIgFAAQgwAAiCC0g");
	this.shape_13.setTransform(136.6,-4.6,0.576,0.576);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("A7AKSIAGgXQAdAcBygIQBxgJAmgfQBlhSAOgOQAxgvAyhPQBhibBDibQAvhpBJjXQAfDtgCCEQgBh5gcjNQhJDUgvBrQhDCchhCbQgyBOgxAvQgQAQhjBQQgtAmiEADIgVABQhvAAAJgpgAR7KqQhPgRg7glQg0ggg7g+Qg5BCg0AcQg8AghWADQguABgxgJQg7gLgegVQhCgtghhNQgfhJAFhTQAEBIAfA8QAhBAA5AoQAeAVA7ALQAxAJAugCQBDgCAxgTQAvgSAqgmIAgggQgXgqgKgWQgqhfAEh3QAFB+A6BdQAWAlAEADQACAEAjAgQAvAsAvAZQAzAcBDAOQD5A2Cri5QBKhQArhuQAqhsADhxQAEB1gmBzQgnB2hLBXQhQBehpAnQhGAahMAAQgyAAg1gLgAukJ4IADgqQAmAJB1geQBzgdAhgZQBQg9B9k5QBukSA9j2QAiiIAEh4QAHBGgYCFQgkDQiCFTQiNF2haBEQgiAZh0AeQhZAXgrAAQgPAAgJgDgAmVJYQAPgXAKgRQBVAFBfggQBqgkAcg4QBBiBBeiZQB5jBBdhmQApgtAqgEQAvgFABA6QgDgPgQgRQgIgIgQACQgOABgKAIQhfBMiSDsQhjChhZC0QgeA7h8AhQhNAUhAAAQgbAAgZgEgAKJBbQBGjPARhDQAHgeADgdQAEAsgOA5QgPA+hAC7Qg6C4gFBmQgGhnA9jIgA09C1QARhMAMh2QAJheADhfQgBBogJBqQgMCFgTBTIgbB7IgPAagARaB2QAehuAmhIQAzhjA+g/QBEhFBWggQAbAKAcAPQhsAahRBKQhKBDg7BxQghA/gcBhQgjBzgEBZQgEhbAkiFgAColGQAbhZAdiMIALgyQAIgjADgYQAEAcgKAzQgFAcgLAsQgaB+gWBOQgVBKgmBpIgYAXQA2iTAVhIgA5amEQgWiug9hEIAXgKQArBIARCKQALBZABBgQgDhKgJhFgAnQpVQgZg4gpgjIAfgKQAUAbAPAfQAWAygGAxQgDgbgNgdgAgvqtIAOgGQAJAdgDAlIAAAHQgDgcgRgng");
	this.shape_14.setTransform(7.8,65.3,0.576,0.576);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.lf(["#FF7FE5","#FFCBFF"],[0,1],0.8,-23.8,-0.7,25.7).s().p("AOZEAIAEgSQAIgqgFgWQgGgcgbgKQAzg3A1gKQBAgMAbBJQAbBLgLBcQhVgWhkgVgAwehMQgPhwgngsQA3gbBSABQBTACANAeQAbA/AECMQADB3gOB8QhiANhpASQAVi+gRiJgAIcDEQASg0AdgtQAdguAkghQBCg7BVgMQBVgMBLArQhFAQg1AuQgvArgmBJQgNAZgOAnQhWgOhngMgAqWgoQAFgUgHgTQAsgSA0gIQBHgMAOAXQAWAjAADuIiBAKQgEg8gLhSQgfBZgXA8IhsANQBRibAYhegAEICsIAJglQAGgjgDgMQgDgOgVgTQgqAXhABZQh+gFh4ACQAghqAUhfQAVhiAEhCQABgVgDgPQgDgMgIgSQB7g4A2AuQAQANgGArQgDAYgKAoQgTBbgRA5QgOAtgiBfIA/g+QA9g7BHgiQBFgjA4gCQA6gCAaAiQAcAlgSBJQgHAegZBKQhggJhMgEgAlOA0QALgxAThlIAKg4QACgcgNgdQgQgkgagXQAlgNAkgFQAqgHAeAFQA2AHAFAsQADARgEAeIgFA4QgDAngXBVQgWBRgiBiQhMACg7AEQARg2APhDg");
	this.shape_15.setTransform(8.8,50,0.893,0.893);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF7FE5").s().p("A7AKkQBCkOAdj7QAjkwgcjdQgXivg9hDQBWgrB/ADQCBADAUAvQA0B5gEEoQgEEEglCmIgrDAQCIjnBIiKQB7jrAjiQQAHgfgLgeQBGgbBQgNQBugSAWAjQAeAxADE8QABBkgFE+QByj1AuiTQAmh9AykPIAQhYQADgqgVguQgYg3gpgkQA6gUA4gIQBAgKAwAGQBSALAJBFQAEAagFAvIgJBXQgFBFgsCdQgrCbg+CmQiYGhhiBKQghAZh1AeQh3AegkgKQAFhzALh/QALiAACglQAIiagjkKQhKDVguBrQhDCbhiCbQgxBPgxAvQgQAPhkBRQgtAliDAEIgVAAQhwAAAKgogAR7K7QhQgRg7gkQgzggg8g/Qg4BCg1AdQg7AfhWADQguACgxgJQg7gLgfgVQhKgzgghZQgehUAPhcQAMhDAih1QAmiAALg2QALg1gFgUQgFgVghgdQheA0ifD8QhrCqhiDHQgfA8h8AgQhvAdhSgNQB9i5B7mJQB1l2AOjmQACgfgGgYQgEgTgNgcQDBhXBUBIQAYAUgJBDQgFAlgQA/QgdCMgaBZQgWBIg1CTIBhhfQBghcBug4QBrg2BXgDQBagDAoA1QArA7gcBzQgJAmgsCCQgsCFgTBNQhAEDBeA+QAxAgBJgSQArgLBLgnIgSgcQhiifA1jiQAxjUCRiGQBnheCDgSQCFgTB0BCQhsAahRBJQhKBDg6ByQgcA0gbBUQgfBigKBTQgcDgCEAEQBgACBOiqQA1h0AbiMQAMhBgHgiQgJgpgqgQQBPhVBRgPQBkgTApByQAsB2gTCSQgTCQhKB3QhPB/h2A6QhWAqhiAAQgyAAg1gLg");
	this.shape_16.setTransform(7.9,64.3,0.576,0.576);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FF63DD").s().p("A5SLrQhEAAglgSQgrgVAKgoQBAkHAdj9QAjkwgbjXQgbjThQgmQBbhGCiABQBIABAzARQA3ATAOAhQA0B6gCEoQgCELgoCyQBHh4BOijQBai+AYhiQAFgVgHgUQgIgVgQgDQBfgtBqgPQB/gTAgAzQAfAzAGECQADBxgEDoQBFiTAviwQAeh2AojUQANhKABgPQAAgogbgwQgjg9g7gYQBEgfBNgQQBZgTBBAJQBmANAOBVQAGAfgFA0IgJBcQgFBJgtCfQgtCfg+CpQicGmhnBOQgxAliWAhQifAiADgvQAQjTAIh6QAOjegTiPQhfETiWDsQg3BYhBA8QglAig/AwQgaAVg+AOQg7ANg8AAIgEAAgAR2LZQhFgPg+ghQg+gigwgyQhdBsiiAGQg+ACg8gPQg0gMgdgUQhPg3glheQgjheARhoQAMhKAhhsQAkh3AOhBQAHgkAAgOQgBgTgMgKQglAUhMBqQggAqhhCSQgyBMg6BtIhNCWQgwBgjJAbQhNAKgzgIQg1gIAQgVQB8iqCAmWQB5l/AOjjQACghgIgZQgEgMgVguQBjgwBHgLQBqgRA+A1QAgAbgEA9QgBAVgWBsQgTBbgYBdQgZBegRAuQBvhrB6g5QB0g2BeAFQBgAFAqBBQAtBFgdB7QgUBPhAC5Qg3CvgDBsQgGBpBCAXQA9AVBkg1QhnimA1jrQAyjgCaiQQCGh5CngDQCggDB9BnQiFALhfBKQhTBChBB7QgyBigbB6QgWBeADBGQAEBzBKACQBPACBHikQAxhxAXh7QAOhHgMgaQgNgeg9gBQAcgsAygpQA4gsA3gSQCPgtA4CaQAuB+gUCaQgVCYhPB9QhTCGh+A9QhcAshnAAQg2AAg5gMg");
	this.shape_17.setTransform(7.8,64.3,0.576,0.576);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-206.2,-63.9,413.5,171.4);
p.frameBounds = [rect];


(lib.orientation_lock_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhUD6ICdAAIAAj6QAAjIiMiLQiNiIjIAAQhJAAhCAUIAAlMQBEgMBHAAQFQABDpDoQDoDpAAFNIAAD6ICbAAIk7Img");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.8,-80,109.7,160);
p.frameBounds = [rect];


(lib.orientation_lock_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AhFBHQgegfABgoQgBgoAegdQAegdAnAAQApAAAeAdQAcAdAAAoQAAAogcAfQgeAdgpAAQgnAAgegdg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,20,20);
p.frameBounds = [rect];


(lib.orientation_lock_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("Am3A8QgZAAgRgSQgRgRgBgZQABgYARgRQARgSAZAAINvAAQAZAAARASQARARABAYQgBAZgRARQgRASgZAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-6,100,12);
p.frameBounds = [rect];


(lib.orientation_lock_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AiwCwQhIhJgBhnQAAgWAFgWQAMhLA4g5QA5g4BLgMQAQgEASAAIAKgBIAOABQBeAEBEBEQBKBKAABmQAABnhKBJQhJBKhnAAQhmAAhKhKgAgKikQg+ADgsAtQgxAxAABDQAAATAEASQAJAuAkAiQAxAxBDAAQBEAAAxgxQAxgxAAhEQAAhDgxgxQgigkgugJQgLgDgMAAIgOgBIgKABg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.orientation_lock_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EgVFAgzMAAAhBlMAqLAAAMAAABBlg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135,-210,270,420);
p.frameBounds = [rect];


(lib.orientation_lock_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgSaArvQiFABheheQheheAAiEMAAAhNeQAAiFBeheQBeheCFAAMAk1AAAQCFAABdBeQBfBeAACFMAAABNeQAACEhfBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-280,300,560);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.zenshad01 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.zenshad01_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,86,60);
p.frameBounds = [rect];


(lib.zenh30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zenh30_img();
	this.instance.setTransform(-25.5,4.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.5,4.1,217,499);
p.frameBounds = [rect];


(lib.zenh29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.zenh29_img();
	this.instance.setTransform(34.3,-3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(34.3,-3,157,400);
p.frameBounds = [rect];


(lib.zenh28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.zenh28_img();
	this.instance.setTransform(12.1,332.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(12.1,332.9,84,198);
p.frameBounds = [rect];


(lib.zenh27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zenh27_img();
	this.instance.setTransform(-37.2,-16.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.2,-16.4,184,561);
p.frameBounds = [rect];


(lib.zenh26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zenh26_img();
	this.instance.setTransform(-42.1,-6.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.1,-6.7,203,524);
p.frameBounds = [rect];


(lib.zenh25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.zenh25_img();
	this.instance.setTransform(13,-13);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13,-13,195,543);
p.frameBounds = [rect];


(lib.zenh13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.zenh13_img();
	this.instance.setTransform(7.3,-3.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(7.3,-3.5,144,334);
p.frameBounds = [rect];


(lib.zenh2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zenh2_img();
	this.instance.setTransform(0.8,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.8,0.2,206,534);
p.frameBounds = [rect];


(lib.zenh1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zenh1_img();
	this.instance.setTransform(0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0,152,257);
p.frameBounds = [rect];


(lib.zen3_sh = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.zen3_sh1_img();
	this.instance.setTransform(31.8,29.5);

	this.instance_1 = new lib.zen3_sh2_img();
	this.instance_1.setTransform(31.2,28.2);

	this.instance_2 = new lib.zen3_sh3_img();
	this.instance_2.setTransform(31.5,19.1);

	this.instance_3 = new lib.zen3_sh4_img();
	this.instance_3.setTransform(31.4,34.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(31.8,29.5,62,56);
p.frameBounds = [rect, new cjs.Rectangle(31.2,28.2,63,58), new cjs.Rectangle(31.5,19.1,62,65), new cjs.Rectangle(31.4,34.3,63,51), null];


(lib.zen3_jw_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_jw1();
	this.instance.setTransform(-25,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect, null];


(lib.zen3_eyes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.eye3_1();

	this.instance_1 = new lib.eye3_2();
	this.instance_1.setTransform(-3.8,0);

	this.instance_2 = new lib.eye3_3();
	this.instance_2.setTransform(-4.3,6.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},33).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,198,37);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-3.8,0,205,43), rect, rect=new cjs.Rectangle(-4.3,6.3,203,35), rect, rect=new cjs.Rectangle(-3.8,0,205,43), rect];


(lib.zen3_earr_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_earr1_img();
	this.instance.setTransform(-31.5,-13);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-31.5,-13,63,26);
p.frameBounds = [rect, null];


(lib.zen3_dr_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgXOAiiIm2p1MAHqg5zIA3AAIAAhbMAsoAAAMAHAA5IIocL7gAgZAeIAQEhIARDxIgCASQgFAtAAAhQAABPAQAmIATAlIAKATQgECLgEA7QgFA7gDBUQgCBTAXDDQAXDDAABRQAAA9gMBBIgKAsIgEAUIgMAfIAKA+QADATABAYICVAAIgBgNQAAgQAGgmQAFgfAHgRQAIgrAKgqIAHgdIA4jqQAfiEArkIIAHhOQAChMgKg5QgIgvgUhEQgXhKgHgjQgOhEAAhKIADg5IAfiDQAhh+AiimQAWhxAPhgQjcBbjxAOgApCgXIANAzIA8D+QAlB2AVBVIAcBwIAAA1IAAACQgKCVgRBEQgSBLgJAbQgKAZgEA7QgEA6AXA8QAXA7A0DVQApCrAqDqIAHAlIgNAjQgGAPAAAMQAAAUAFATIAPA+ICRAAIAMgiQAFgSAAgSQAAgKgFgYIgLg7IgFglQgLhWAAhvIAIiZIAIiPIAAgCIABgRIAAgCQATkugfjDQABgiAGgQQALgTAHgTQAYhKAHkTIAJjEQAJhEAGh2Qj9gBj9hrQAHAgAIAhgAKyhTQgKANgJATQgLAWAAAMQAAAIAGAKQAHAMAGAAQACAAARgZIAcgvIAGgsQACAEAEAEQAHAFAFAAQAQAAADgdQACgdADgOQgHgOgGgUQgMgqgBgfIiEifIgUgNIgCgFQgSgxgFgSQgLgfgEgeQgHg2gCjHIAAgGIgEgtIAAgDQgTimgdh9Ii2APIgCAKQgFAoAAAhQAAB+BjEYQAYBIAcBHIAtBzIACAXIADAPQAGAdAHANIAVAjQAOAWAfAVQAGADAeALIADARIgHAKQgMAWgBANQgoAPgOAKQgSAMAEAQIBXgcIgIASQgZAQgQARQgUAYAAAVQAAAGACAGIABADIAAABIAEAFQACADADAAQAEAAAJgHIAHgGIgBAIQAAAOALAAQAJAAAWgYIAigkIAcg3g");
	mask.setTransform(173.1,425.9);

	// Layer 1 copy
	this.instance = new lib.zen3_dr8_img();
	this.instance.setTransform(-10.5,218.8);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10.5,218.8,346,412);
p.frameBounds = [rect];


(lib.zen3_dr = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EgVAAllMAAAhJuIBNAAIAAhbMAo0AAAMAAABLJgAFMk+IiWEGIAKC+IAUDxIgCASQgGAtAAAhQAABPARAmIATAlIAJATQgDCLgFA7QgFA7gCBUQgDBTAXDDQAXDDAABRQABBSgWBYIgFAUIgLAfIAJA+QADATACAYICUAAIAAgNQAAgQAGgmQAFgfAGgRQALg7APg3IA4jqQAfiEAqkIIAHhOQADhMgKg5QgIgvgVhEQgWhKgIgjQgNhEAAhKIACg5IATlzQAFlkhgilQgvBpg1BhgAi5NeIgDAKIgoDuQARA+AVBYQAtC4AtECIgNAjQgGAPAAAMQAAAUAFATIAPA+ICPAAIAMgiQAGgSAAgSQAAgKgFgYIgLg7QgRhjAAiHIAIiZIAJiPIAAgCIABgRIAAgCQASkugejDQAAgiAHgQQALgTAGgTQAZhKAHkTIAFh2QimEYhzHjgAN+kMQgKANgKATQgLAWAAAMQAAAIAHAMQAHAMAGAAQACAAARgbIAbgvIAHgsQACAEAEAEQAGAFAFAAQAQAAADgdQADgdACgOQgGgOgHgUQgMgqgBgfIiDifIgVgNQgTg1gHgcQgHgdgFgpQgGgqgChiIgDhlIgDgtIAAgDQgPiBgOhRQgOhRgIgeIiyAjIgDAUQgGAoAAAhQAABsBJDeIAaBMQAZBIAbBHQAUAzAVA1IAEAXIAAADIAFAXQAGAdAIANIAVAjQANAWAgAVQAFADAeALIAEARIgHAKQgMAWgCANQgnAPgOAKQgTAMAFAQIBXgcIgIASQgaAQgPARQgVAYAAAVQAAAGACAGIABADIABABIADAFQADADACAAQAFAAAJgHIAHgGIgCAIQAAAOALAAQAJAAAXgYIAigkIAcg3g");
	var mask_graphics_1 = new cjs.Graphics().p("EgVAAllMAAAhJuIBXAAIAAhbMAoqAAAMAAABLJgAGSdJIAAgNQAAgQAGgmQAFgfAGgRQALg7APg3IA4jqQAfiEAqkIIAFgyIjLkLQgmgugcglQgbglgSgeQgQgagJgVQgMgbgJglIgJglIAAAQIAAAzIACA0QABATAFAeQAGAdAKAXIAPAhIgBAoQgDBtgEAxQgFA7gCBUQgDBTAXDDQAXDDAABRQABBSgWBYIgFAUIgLAfIAJA+QADATACAYICUAAIAAAAgAhvcVIAMA0ICPAAIAMgiQAGgSAAgSQAAgKgFgYIgLg7QgNhOgDhmgAN+kMQgKANgKATQgLAWAAAMQAAAIAHAMQAHAMAGAAQACAAARgbIAbgvIAHgsQACAEAEAEQAGAFAFAAQAQAAADgdQADgdACgOQgGgOgHgUQgMgqgBgfIiDifIgVgNQgTg1gHgcQgHgdgFgpQgGgqgChiIgDhlIgDgtIAAgDQgPiBgOhRQgOhRgIgeIiyAjIgDAUQgGAoAAAhQAABsBJDeIAaBMQAZBIAbBHQAUAzAVA1IAEAXIAAADIAFAXQAGAdAIANIAVAjQANAWAgAVQAFADAeALIAEARIgHAKQgMAWgCANQgnAPgOAKQgTAMAFAQIBXgcIgIASQgaAQgPARQgVAYAAAVQAAAGACAGIABADIABABIADAFQADADACAAQAFAAAJgHIAHgGIgCAIQAAAOALAAQAJAAAXgYIAigkIAcg3g");
	var mask_graphics_2 = new cjs.Graphics().p("EgVAAllMAAAhJ4IBNAAIAAhRMAo0AAAMAAABLJgAN+kMQgKANgKATQgLAWAAAMQAAAIAHAMQAHAMAGAAQACAAARgbIAbgvIAHgsQACAEAEAEQAGAFAFAAQAQAAADgdQADgdACgOQgGgOgHgUQgMgqgBgfIiDifIgVgNQgTg1gHgcQgHgdgFgpQgGgqgChiIgDhlIgDgtIAAgDQgPiBgOhRQgOhRgIgeIiyAjIgDAUQgGAoAAAhQAABsBJDeIAaBMQAZBIAbBHQAUAzAVA1IAEAXIAAADIAFAXQAGAdAIANIAVAjQANAWAgAVQAFADAeALIAEARIgHAKQgMAWgCANQgnAPgOAKQgTAMAFAQIBXgcIgIASQgaAQgPARQgVAYAAAVQAAAGACAGIABADIABABIADAFQADADACAAQAFAAAJgHIAHgGIgCAIQAAAOALAAQAJAAAXgYIAigkIAcg3g");
	var mask_graphics_3 = new cjs.Graphics().p("EgZdAkBMAAAhJ7IBDAAIAAhOMAo9AAAMAI7BORgAJglvQgKANgJARQgLAYAAALQAAAIAHAMQAHANAFAAQADAAAQgbIAcgwIAHgsQABAFAFADQAGAFAFAAQAQAAADgcQADgdACgPQgGgOgHgVQgMgpgBgfIiEifIgUgNQgTg1gHgcQgHgcgGgqQgFgqgChiIgDhlIgDgtIAAgDQgPiBgOhRQgOhRgIgeIizAjIgDAUQgFAoAAAiQAABrBJDdIAaBOQAZBHAbBHQAUA0AVAzIADAZIABACIAFAXQAGAdAHANIAWAiQANAYAgAUQAFAEAeAKIAEAQIgIALQgMAWgBANQgoAPgNAJQgTANAEAPIBYgbIgJASQgZAQgQASQgUAWAAAXQAAAEACAHIABADIABACIADAEQADADACAAQAEAAAKgHIAHgGIgCAIQAAAOALAAQAJAAAWgXIAiglIAcg2g");
	var mask_graphics_4 = new cjs.Graphics().p("Egi1AllMAAAhJaIBXAAIAAhvMAopAAAMAbrBLJgAnWeBQgMg+ABgHQAAgQAFgmQAGgfAGgRQALg7AOg3IA5jqQAfiEAqkIIAHhOIABghQgBg4gHgsQgIgvgVhEQgXhKgHgjIgEgaQgJg4AAg8IACg5IASlzQAChugJheIikErIguE0IgXDcIgPDiIgDH9IABABQAMB3AAA8QAABSgWBYIgDCDIAFAwICcAhIAAAAgAAIkMQgIANgJATQgLAWAAAMQAAAIAHAMQAHAMAFAAQABAAAQgbIAcgvIAHgsQABAEAFAEQAGAFAFAAQAQAAADgdQADgdACgOQgGgOgHgUQgMgqgBgfIiCifIgUgNQgTg1gHgcQgHgdgGgpQgFgqgChiIgDhlIgDgtIAAgDQgPiBgOhRQgLg/gHgfIAAgEIgQhgIgBg3IAJifIhrAeIg/DEIgFBqIgDAUQgEAiAAAdIgBAKQAABsBJDeIAaBMQAZBIAbBHQAUAzAVA1IADAXIABADIAFAXQAGAdAHANIAWAjQANAWAgAVQAFADAeALIAEARIgIAKQgMAWgBANQgoAPgNAKQgTAMAEAQIBYgcIgJASQgZAQgQARQgUAYAAAVQAAAGACAGIABADIABABIADAFQADADACAAQAEAAAKgHIAHgGIgCAIQAAAOALAAQAJAAAWgYIAigkIAag3g");
	var mask_graphics_6 = new cjs.Graphics().p("EgZsAllMAAAhJQIBXAAIAAh5MAopAAAMAJZBLJgAJRkMQgKANgJATQgLAWAAAMQAAAIAHAMQAHAMAFAAQADAAAQgbIAcgvIAHgsQABAEAFAEQAGAFAFAAQAQAAADgdQADgdACgOQgGgOgHgUQgMgqgBgfIiEifIgUgNQgTg1gHgcQgHgdgGgpQgFgqgChiIgDhlIgDgtIAAgDQgPiBgOhRQgOhRgIgeIizAjIgDAUQgFAoAAAhQAABsBJDeIAaBMQAZBIAbBHQAUAzAVA1IADAXIABADIAFAXQAGAdAHANIAWAjQANAWAgAVQAFADAeALIAEARIgIAKQgMAWgBANQgoAPgNAKQgTAMAEAQIBYgcIgJASQgZAQgQARQgUAYAAAVQAAAGACAGIABADIABABIADAFQADADACAAQAEAAAKgHIAHgGIgCAIQAAAOALAAQAJAAAWgYIAigkIAcg3g");
	var mask_graphics_7 = new cjs.Graphics().p("EgXOAiiIm2p1MAHqg5zIA3AAIAAhbMAsoAAAMAHAA5IIocL7gAgZAeIAQEhIARDxIgCASQgFAtAAAhQAABPAQAmIATAlIAKATQgECLgEA7QgFA7gDBUQgCBTAXDDQAXDDAABRQAAA9gMBBIgKAsIgEAUIgMAfIAKA+QADATABAYICVAAIgBgNQAAgQAGgmQAFgfAHgRQAIgrAKgqIAHgdIA4jqQAfiEArkIIAHhOQAChMgKg5QgIgvgUhEQgXhKgHgjQgOhEAAhKIADg5IAfiDQAhh+AiimQAWhxAPhgQjcBbjxAOgApCgXIANAzIA8D+QAlB2AVBVIAcBwIAAA1IAAACQgKCVgRBEQgSBLgJAbQgKAZgEA7QgEA6AXA8QAXA7A0DVQApCrAqDqIAHAlIgNAjQgGAPAAAMQAAAUAFATIAPA+ICRAAIAMgiQAFgSAAgSQAAgKgFgYIgLg7IgFglQgLhWAAhvIAIiZIAIiPIAAgCIABgRIAAgCQATkugfjDQABgiAGgQQALgTAHgTQAYhKAHkTIAJjEQAJhEAGh2Qj9gBj9hrQAHAgAIAhgAKyhTQgKANgJATQgLAWAAAMQAAAIAGAKQAHAMAGAAQACAAARgZIAcgvIAGgsQACAEAEAEQAHAFAFAAQAQAAADgdQACgdADgOQgHgOgGgUQgMgqgBgfIiEifIgUgNIgCgFQgSgxgFgSQgLgfgEgeQgHg2gCjHIAAgGIgEgtIAAgDQgTimgdh9Ii2APIgCAKQgFAoAAAhQAAB+BjEYQAYBIAcBHIAtBzIACAXIADAPQAGAdAHANIAVAjQAOAWAfAVQAGADAeALIADARIgHAKQgMAWgBANQgoAPgOAKQgSAMAEAQIBXgcIgIASQgZAQgQARQgUAYAAAVQAAAGACAGIABADIAAABIAEAFQACADADAAQAEAAAJgHIAHgGIgBAIQAAAOALAAQAJAAAWgYIAigkIAcg3g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:152.9,y:444.4}).wait(1).to({graphics:mask_graphics_1,x:152.9,y:444.4}).wait(1).to({graphics:mask_graphics_2,x:152.9,y:444.4}).wait(1).to({graphics:mask_graphics_3,x:181.4,y:453.8}).wait(1).to({graphics:mask_graphics_4,x:241.4,y:444.4}).wait(1).to({graphics:null,x:0,y:0}).wait(1).to({graphics:mask_graphics_6,x:182.9,y:444.4}).wait(1).to({graphics:mask_graphics_7,x:173.1,y:425.9}).wait(1).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1 copy
	this.instance = new lib.zen3_dr1();
	this.instance.setTransform(75.4,226.1);

	this.instance_1 = new lib.zen3_dr2_img();
	this.instance_1.setTransform(76.1,254.6);

	this.instance_2 = new lib.zen3_dr3_img();
	this.instance_2.setTransform(61.6,214);

	this.instance_3 = new lib.zen3_dr4_img();
	this.instance_3.setTransform(39.1,251.4);

	this.instance_4 = new lib.zen3_dr5_img();
	this.instance_4.setTransform(104.4,210.1);

	this.instance_5 = new lib.zen3_dr6_img();
	this.instance_5.setTransform(92.6,216.7);

	this.instance_6 = new lib.zen3_dr7_img();
	this.instance_6.setTransform(24,226.2);

	this.instance_7 = new lib.zen3_dr8_img();
	this.instance_7.setTransform(-10.5,218.8);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = this.instance_5.mask = this.instance_6.mask = this.instance_7.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(75.4,226.1,150,447);
p.frameBounds = [rect, new cjs.Rectangle(76.1,254.6,206,419), new cjs.Rectangle(61.6,214,217,458), new cjs.Rectangle(39.1,251.4,273,437), new cjs.Rectangle(104.4,210.1,329,467), new cjs.Rectangle(92.6,216.7,153,236), new cjs.Rectangle(24,226.2,315,443), new cjs.Rectangle(-10.5,218.8,346,412), null];


(lib.zen3_crown = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.zen3_crown1_img();
	this.instance.setTransform(55.8,35.1);

	this.instance_1 = new lib.zen3_crown2_img();
	this.instance_1.setTransform(59.5,47.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(55.8,35.1,85,66);
p.frameBounds = [rect, new cjs.Rectangle(59.5,47.9,73,45), null];


(lib.zen3_brace_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_brace1_img();
	this.instance.setTransform(-13,-13);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-13,-13,26,26);
p.frameBounds = [rect, null];


(lib.zen2_sh = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.zen2_sh1();
	this.instance.setTransform(66.9,37);

	this.instance_1 = new lib.zen2_sh2();
	this.instance_1.setTransform(68.7,42.8);

	this.instance_2 = new lib.zen2_sh3();
	this.instance_2.setTransform(69.7,39.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(66.9,37,127,69);
p.frameBounds = [rect, new cjs.Rectangle(68.7,42.8,126,67), new cjs.Rectangle(69.7,39.6,123,70), null];


(lib.zen2_glasses = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.zen2_glasses1();
	this.instance.setTransform(30,14.6,1,1,2.5);

	this.instance_1 = new lib.zen2_glasses2();
	this.instance_1.setTransform(31.5,14.4,1,1,3.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(28.8,14.6,62.2,30.6);
p.frameBounds = [rect, new cjs.Rectangle(29.9,14.4,61.6,30.6), null];


(lib.zen_bag = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AmEL8IAA3xIGMAAIASAUIAaAZQgDAdAAANQAAAZAHAMQAIANARAAQAOAAAEgbQACgQgBgrQgGgNgIgiIgDgKIEyAAIAAX3g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:49.2,y:138.6}).wait(3).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1 copy
	this.instance = new lib.zen3_bag1_img();
	this.instance.setTransform(28.1,63.7);

	this.instance_1 = new lib.zen3_bag2_img();
	this.instance_1.setTransform(26,63.9);

	this.instance_2 = new lib.zen3_bag3_img();
	this.instance_2.setTransform(21.4,64.8);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(28.1,63.7,48,133);
p.frameBounds = [rect, new cjs.Rectangle(26,63.9,49,120), new cjs.Rectangle(21.4,64.8,60,111), null];


(lib.zat = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.zat_img();
	this.instance.setTransform(15.3,13);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(15.3,13,230,318);
p.frameBounds = [rect];


(lib.wardrobe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_img();
	this.instance.setTransform(-280,-290);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-290,560,580);
p.frameBounds = [rect];


(lib.uzel = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.uzel_img();
	this.instance.setTransform(49.8,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(49.8,38.9,159,164);
p.frameBounds = [rect];


(lib.title_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_3_img();
	this.instance.setTransform(-240,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-240,-90,480,180);
p.frameBounds = [rect];


(lib.title_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_2_img();
	this.instance.setTransform(-240,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-240,-90,480,180);
p.frameBounds = [rect];


(lib.title_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_1_img();
	this.instance.setTransform(-240,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-240,-90,480,180);
p.frameBounds = [rect];


(lib.stick_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.stick_img();
	this.instance.setTransform(-280,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-15,560,30);
p.frameBounds = [rect];


(lib.srick12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.srick12_img();
	this.instance.setTransform(-2.1,-2.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-2.1,-2.2,29,215);
p.frameBounds = [rect];


(lib.srick1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.srick1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,26,213);
p.frameBounds = [rect];


(lib.sport_top_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AxrQLIBm+2IBIAAIAAhfMAgpAAAMAAAAgVgAJsA0QgWAVgdAfIgrAsQglAkg+AkQgkAYgaAUQgZAVACAYIABAOQAGAiARAxQAZBGAKA6QAHAJAKAIQAMAIALAEQAOAFAsAaIAHAEQAKABANAAQA4AAAWgDQgDgOgNgIQgMgHgRAAIgWABIgQABIgOgPIgKgKIAHgBIAVgBQAQAAADABIgBABIACAAIAPgBIADgCIABgCQABgeAIglIAIghIAAgGQgBgCgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgOIgEAAQgRAAgKANQgKAOgEAYIgDgNIAAgsQAAgMgFAAQgHAAgIAOQgDAGgCAHQgCgLgEgMIgFgQQgQgogJgJQAcgXBcgpIClhJQAYgLAWgMIiJiUIgXAWg");
	mask.setTransform(174.2,176.3);

	// Layer 1
	this.instance = new lib.zen1_top3();
	this.instance.setTransform(120.6,90.1);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(120.6,90.1,126,143);
p.frameBounds = [rect];


(lib.sport_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AxrQLIBk+YIByAAIAAh9MAgBAAAMAAAAgVgAFWE1IABAOQAGAiARAxQAZBGAKA6QAHAJAKAIQAMAIALAEQAOAFAsAaIAHAEQAKABANAAQA4AAAWgDQgDgOgNgIQgMgHgRAAIgWABIgQABIgOgPIgKgKIAHgBIAVgBQAQAAADABIgBABIACAAIAPgBIADgCIABgCQABgeAIglIAIghIAAgGQgBgCgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgOIgEAAQgRAAgKANQgKAOgEAYIgDgNIAAgsQAAgMgFAAQgHAAgIAOQgDAGgCAHQgCgLgEgMIgFgQQgQgogJgJIADgCQgQgNgYgMIg/gdQgIANABAOg");
	var mask_graphics_1 = new cjs.Graphics().p("AxrQLIBn/KIA9AAIAAhLMAgzAAAMAAAAgVgAJsA0QgWAVgdAfIgrAsQglAkg+AkQgkAYgaAUQgZAVACAYIABAOQAGAiARAxQAZBGAKA6QAHAJAKAIQAMAIALAEQAOAFAsAaIAHAEQAKABANAAQA4AAAWgDQgDgOgNgIQgMgHgRAAIgWABIgQABIgOgPIgKgKIAHgBIAVgBQAQAAADABIgBABIACAAIAPgBIADgCIABgCQABgeAIglIAIghIAAgGQgBgCgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgOIgEAAQgRAAgKANQgKAOgEAYIgDgNIAAgsQAAgMgFAAQgHAAgIAOQgDAGgCAHQgCgLgEgMIgFgQQgQgogJgJQAcgXBcgpIClhJQAYgLAWgMIiJiUIgXAWg");
	var mask_graphics_2 = new cjs.Graphics().p("AxrQLIBm+2IBIAAIAAhfMAgpAAAMAAAAgVgAJsA0QgWAVgdAfIgrAsQglAkg+AkQgkAYgaAUQgZAVACAYIABAOQAGAiARAxQAZBGAKA6QAHAJAKAIQAMAIALAEQAOAFAsAaIAHAEQAKABANAAQA4AAAWgDQgDgOgNgIQgMgHgRAAIgWABIgQABIgOgPIgKgKIAHgBIAVgBQAQAAADABIgBABIACAAIAPgBIADgCIABgCQABgeAIglIAIghIAAgGQgBgCgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgOIgEAAQgRAAgKANQgKAOgEAYIgDgNIAAgsQAAgMgFAAQgHAAgIAOQgDAGgCAHQgCgLgEgMIgFgQQgQgogJgJQAcgXBcgpIClhJQAYgLAWgMIiJiUIgXAWg");
	var mask_graphics_3 = new cjs.Graphics().p("AxrQLIBo/oIAyAAIAAgtMAg9AAAMAAAAgVgAFtEIQgZAVACAYIABAOQAGAiARAxQAZBGAKA6QAHAJAKAIQAMAIALAEQAOAFAsAaIAHAEQAKABANAAQA4AAAWgDQgDgOgNgIQgMgHgRAAIgWABIgQABIgOgPIgKgKIAHgBIAVgBQAQAAADABIgBABIACAAIAPgBIADgCIABgCQABgeAIglIAIghIAAgGQgBgCgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgOIgEAAQgRAAgKANQgKAOgEAYIgDgNIAAgsQAAgMgFAAQgHAAgIAOQgDAGgCAHQgCgLgEgMIgFgQQgQgogJgJIAPgLQgTgUgagUQgdgWgSgGIgHAFg");
	var mask_graphics_4 = new cjs.Graphics().p("AxrQLIBn/KIA9AAIAAhLMAgzAAAMAAAAgVgAJsA0QgWAVgdAfIgrAsQglAkg+AkQgkAYgaAUQgZAVACAYIABAOQAGAiARAxQAZBGAKA6QAHAJAKAIQAMAIALAEQAOAFAsAaIAHAEQAKABANAAQA4AAAWgDQgDgOgNgIQgMgHgRAAIgWABIgQABIgOgPIgKgKIAHgBIAVgBQAQAAADABIgBABIACAAIAPgBIADgCIABgCQABgeAIglIAIghIAAgGQgBgCgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgOIgEAAQgRAAgKANQgKAOgEAYIgDgNIAAgsQAAgMgFAAQgHAAgIAOQgDAGgCAHQgCgLgEgMIgFgQQgQgogJgJQAcgXBcgpIClhJQAYgLAWgMIiJiUIgXAWg");
	var mask_graphics_5 = new cjs.Graphics().p("AxrQLIBn/KIA9AAIAAhLMAgzAAAMAAAAgVgAJsA0QgWAVgdAfIgrAsQglAkg+AkQgkAYgaAUQgZAVACAYIABAOQAGAiARAxQAZBGAKA6QAHAJAKAIQAMAIALAEQAOAFAsAaIAHAEQAKABANAAQA4AAAWgDQgDgOgNgIQgMgHgRAAIgWABIgQABIgOgPIgKgKIAHgBIAVgBQAQAAADABIgBABIACAAIAPgBIADgCIABgCQABgeAIglIAIghIAAgGQgBgCgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgOIgEAAQgRAAgKANQgKAOgEAYIgDgNIAAgsQAAgMgFAAQgHAAgIAOQgDAGgCAHQgCgLgEgMIgFgQQgQgogJgJQAcgXBcgpIClhJQAYgLAWgMIiJiUIgXAWg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:174.2,y:176.3}).wait(1).to({graphics:mask_graphics_1,x:174.2,y:176.3}).wait(1).to({graphics:mask_graphics_2,x:174.2,y:176.3}).wait(1).to({graphics:mask_graphics_3,x:174.2,y:176.3}).wait(1).to({graphics:mask_graphics_4,x:174.2,y:176.3}).wait(1).to({graphics:mask_graphics_5,x:174.2,y:176.3}).wait(1));

	// Layer 1
	this.instance = new lib.zen1_top1();
	this.instance.setTransform(89.2,83.6);

	this.instance_1 = new lib.zen1_top2();
	this.instance_1.setTransform(111.4,92.8);

	this.instance_2 = new lib.zen1_top3();
	this.instance_2.setTransform(120.6,90.1);

	this.instance_3 = new lib.zen1_top4();
	this.instance_3.setTransform(87.7,85.4);

	this.instance_4 = new lib.zen1_top5();
	this.instance_4.setTransform(116.3,93.5);

	this.instance_5 = new lib.zen1_top6();
	this.instance_5.setTransform(131.9,94.3);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(89.2,83.6,181,172);
p.frameBounds = [rect, new cjs.Rectangle(111.4,92.8,141,151), new cjs.Rectangle(120.6,90.1,126,143), new cjs.Rectangle(87.7,85.4,186,173), new cjs.Rectangle(116.3,93.5,132,134), new cjs.Rectangle(131.9,94.3,90,135)];


(lib.sport_sh = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.zen1_sh1();
	this.instance.setTransform(61.2,37);

	this.instance_1 = new lib.zen1_sh2();
	this.instance_1.setTransform(61.7,34.7);

	this.instance_2 = new lib.zen1_sh3();
	this.instance_2.setTransform(61.5,33.8);

	this.instance_3 = new lib.zen1_sh4();
	this.instance_3.setTransform(61.8,34.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(61.2,37,115,64);
p.frameBounds = [rect, new cjs.Rectangle(61.7,34.7,115,72), new cjs.Rectangle(61.5,33.8,117,71), new cjs.Rectangle(61.8,34.3,119,71), null];


(lib.sport_bot_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgVBAl9IAAg2Ii5AAMAIPhLDMAhtAAAMAF5BL5gAKC08QgWAWgdAeIgrAsQglAlg+AjQgkAYgaAVQgZAUACAYIABAPQAGAhARAyQAZBGAKA5QAHAJAKAIQAMAJALAEQAOAEAsAaIAHAEQAJACAOgBQA3AAAXgCQgDgPgNgIQgMgHgRAAIgWABIgQACIgOgQIgKgJIAHgCIAVAAQAQAAADABIgCAAIADAAIAPAAIACgCIACgCQABgeAIglIAIgiIAAgFQgBgDgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgNIgEgBQgRAAgKAOQgLANgDAZIgDgOIAAgrQAAgMgFAAQgHAAgIANQgDAHgCAGQgCgLgEgMIgFgPQgQgogJgKQAcgXBcgoIClhKQAYgKAWgNIiJiUIgXAWg");
	mask.setTransform(172,315.6);

	// Layer 1
	this.instance = new lib.zen1_bot6();
	this.instance.setTransform(101.6,199.9);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(101.6,199.9,133,270);
p.frameBounds = [rect];


(lib.sport_bot = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EgVBAl9IAAg2Ii5AAMAIPhLDMAhtAAAMAF5BL5gAKC08QgWAWgdAeIgrAsQglAlg+AjQgkAYgaAVQgZAUACAYIABAPQAGAhARAyQAZBGAKA5QAHAJAKAIQAMAJALAEQAOAEAsAaIAHAEQAJACAOgBQA3AAAXgCQgDgPgNgIQgMgHgRAAIgWABIgQACIgOgQIgKgJIAHgCIAVAAQAQAAADABIgCAAIADAAIAPAAIACgCIACgCQABgeAIglIAIgiIAAgFQgBgDgEAAQgGAAgHAEQgGAEgFAGIADgOIAAgNIgEgBQgRAAgKAOQgLANgDAZIgDgOIAAgrQAAgMgFAAQgHAAgIANQgDAHgCAGQgCgLgEgMIgFgPQgQgogJgKQAcgXBcgoIClhKQAYgKAWgNIiJiUIgXAWg");
	mask.setTransform(172,315.6);

	// Layer 1
	this.instance = new lib.zen1_bot1();
	this.instance.setTransform(94.6,201.9);

	this.instance_1 = new lib.zen1_bot2();
	this.instance_1.setTransform(93.8,199.4);

	this.instance_2 = new lib.zen1_bot3();
	this.instance_2.setTransform(96.4,208.1);

	this.instance_3 = new lib.zen1_bot4();
	this.instance_3.setTransform(92.6,201.5);

	this.instance_4 = new lib.zen1_bot5();
	this.instance_4.setTransform(119.7,197.9);

	this.instance_5 = new lib.zen1_bot6();
	this.instance_5.setTransform(101.6,199.9);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(94.6,201.9,142,298);
p.frameBounds = [rect, new cjs.Rectangle(93.8,199.4,141,306), new cjs.Rectangle(96.4,208.1,138,296), new cjs.Rectangle(92.6,201.5,142,302), new cjs.Rectangle(119.7,197.9,116,133), new cjs.Rectangle(101.6,199.9,133,270)];


(lib.sport_acc_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Aq9U3IAAzNIGxxXIBelJIEHD0IgdBVIgCAlQAABOAjAAQASAAABgKQgFgggBglIABgLIACgPIADAAIAthxIIiBxMAAAAkag");
	mask.setTransform(118.1,199);

	// Layer 1
	this.instance = new lib.zen1_bag1();
	this.instance.setTransform(75.4,101.4);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(75.4,101.4,90,199);
p.frameBounds = [rect];


(lib.sport_acc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("Aq9U3IAAzNIGxxXIBelJIEHD0IgdBVIgCAlQAABOAjAAQASAAABgKQgFgggBglIABgLIACgPIADAAIAthxIIiBxMAAAAkag");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:118.1,y:199}).wait(3).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1
	this.instance = new lib.zen1_bag1();
	this.instance.setTransform(75.4,101.4);

	this.instance_1 = new lib.zen1_bag2();
	this.instance_1.setTransform(101.8,78.2);

	this.instance_2 = new lib.zen1_bag3();
	this.instance_2.setTransform(91.9,96.2);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(75.4,101.4,90,199);
p.frameBounds = [rect, new cjs.Rectangle(101.8,78.2,34,54), new cjs.Rectangle(91.9,96.2,66,63), null];


(lib.signal_arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.signal_arrow_1_img();
	this.instance.setTransform(-15,-15,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-15,-15,30.3,30.3);
p.frameBounds = [rect];


(lib.shoes_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen1_sh4_2_img();
	this.instance.setTransform(-32,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_sh4_img();
	this.instance.setTransform(-31.5,-25.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen1_sh3_2_img();
	this.instance.setTransform(-31,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_sh3_img();
	this.instance.setTransform(-31,-32.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen2_sh3_2_img();
	this.instance.setTransform(-31,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shoes_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen1_sh2_2_img();
	this.instance.setTransform(-30,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_sh2_img();
	this.instance.setTransform(-31.5,-29);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen2_sh2_2_img();
	this.instance.setTransform(-31,-34);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shoes_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen1_sh1_2_img();
	this.instance.setTransform(-30,-32);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_sh1_img();
	this.instance.setTransform(-31,-28);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuDIODAAIAAODg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen2_sh1_2_img();
	this.instance.setTransform(-33,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.shelf1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rastr2();
	this.instance.setTransform(-18.1,-29.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18.1,-29.4,225,102);
p.frameBounds = [rect];


(lib.shelf_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shelf_img();
	this.instance.setTransform(-280,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-30,560,60);
p.frameBounds = [rect];


(lib.shadows1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shadows_img();
	this.instance.setTransform(0,0,1.208,1.208);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,218.7,164.3);
p.frameBounds = [rect];


(lib.shadow_decor_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shadow_decor_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.shadadd1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.shadadd1_img();
	this.instance.setTransform(-5.7,6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-5.7,6,71,52);
p.frameBounds = [rect];


(lib.shad55 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shad55_img();
	this.instance.setTransform(101.6,-26.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(101.6,-26.4,94,57);
p.frameBounds = [rect];


(lib.shad12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shad12_img();
	this.instance.setTransform(105.7,-12.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(105.7,-12.5,82,43);
p.frameBounds = [rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFhQiTiTAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCTQiTCTjOAAQjNAAiTiTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sc1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.sciss();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,175,74);
p.frameBounds = [rect];


(lib.rouge13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rouge13_img();
	this.instance.setTransform(0,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.3,76,83);
p.frameBounds = [rect];


(lib.rouge1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rouge1_img();
	this.instance.setTransform(0,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.3,76,83);
p.frameBounds = [rect];


(lib.puff = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.puff_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,98,115);
p.frameBounds = [rect];


(lib.powder = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.pudr1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,131,136);
p.frameBounds = [rect];


(lib.ploy26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.ploy26_img();
	this.instance.setTransform(-3,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-3,0.1,48,238);
p.frameBounds = [rect];


(lib.ploy23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ploy23_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,22,158);
p.frameBounds = [rect];


(lib.object_23_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBO2IAA9rIODAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-95,90,190);
p.frameBounds = [rect];


(lib.object_22_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBQaMAAAggzIODAAMAAAAgzg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-105,90,210);
p.frameBounds = [rect];


(lib.object_20_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOQaMAAAggzIMdAAMAAAAgzg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-105,80,210);
p.frameBounds = [rect];


(lib.object_19_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBO2IAA9rIODAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-95,90,190);
p.frameBounds = [rect];


(lib.object_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBQZMAAAggxIODAAMAAAAgxg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-105,90,210);
p.frameBounds = [rect];


(lib.object_17_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOVGMAAAgqLIMdAAMAAAAqLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-135,80,270);
p.frameBounds = [rect];


(lib.object_16_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlClCAAnHQAAnGFClCQFBlCHHAAQHHAAFCFCQFDFCgBHGQABHHlDFCQlCFCnHAAQnHAAlBlCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_15_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlClCAAnHQAAnGFClCQFClCHGAAQHHAAFCFCQFDFCgBHGQABHHlDFCQlCFDnHgBQnGABlClDg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_15_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkIQEHkGF0gBQF1ABEHEGQEHEIABF0QgBF1kHEHQkHEHl1ABQl0gBkHkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfKfQkVkWgBmJQABmIEVkXQEXkVGIgBQGJABEWEVQEXEXAAGIQAAGJkXEWQkWEXmJAAQmIAAkXkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_14_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF1AAEHEIQEIEHAAF0QAAF1kIEHQkHEIl1AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_13_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlClCAAnHQAAnGFClCQFClCHGAAQHGAAFCFCQFDFCAAHGQAAHHlDFCQlCFDnGgBQnGABlClDg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_13_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAlzEIkIQEHkHF0gBQF1ABEHEHQEIEIAAFzQAAF1kIEHQkHEIl1AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect];


(lib.object_12_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoSISQjajcAAk2QAAk1DajcQDcjcE2ABQE2gBDcDcQDbDcAAE1QAAE2jbDcQjcDck2gBQk2ABjcjcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AwjQkQm4m3AAptQAApsG4m4QG3m2JsgBQJtABG4G2QG2G4ABJsQgBJtm2G3Qm4G4ptAAQpsAAm3m4g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.object_11_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoRISQjcjcABk2QgBk1DcjcQDcjcE1ABQE2gBDcDcQDbDcAAE1QAAE2jbDcQjcDck2gBQk1ABjcjcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_11_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao1I1QjpjrgBlKQABlKDpjrQDsjpFJgBQFLABDqDpQDrDrAAFKQAAFKjrDrQjqDqlLABQlJgBjsjqg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoRISQjcjcABk2QgBk1DcjcQDcjcE1ABQE2gBDcDcQDcDcgBE1QABE2jcDcQjcDck2gBQk1ABjcjcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_10_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkIAAl0QAAl0EIkHQEIkIFzAAQF1AAEHEIQEHEHABF0QgBF0kHEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokQaMAAAggzIRJAAMAAAAgzg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-105,110,210);
p.frameBounds = [rect];


(lib.object_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokZxMAAAgzhIRJAAMAAAAzhg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-165,110,330);
p.frameBounds = [rect];


(lib.object_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBVGMAAAgqLIODAAMAAAAqLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-135,90,270);
p.frameBounds = [rect];


(lib.lipstic4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.lipstic4_img();
	this.instance.setTransform(-8.8,-30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-8.8,-30.6,77,178);
p.frameBounds = [rect];


(lib.lipstic3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.lipstic3_img();
	this.instance.setTransform(-8.8,-30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-8.8,-30.6,77,178);
p.frameBounds = [rect];


(lib.lipst2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lipswet1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,34,144);
p.frameBounds = [rect];


(lib.lipst1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lipswet12();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,35,127);
p.frameBounds = [rect];


(lib.lips66 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 4
	this.instance = new lib.lips66_img();
	this.instance.setTransform(-47.2,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.2,6.5,114,49);
p.frameBounds = [rect];


(lib.lips23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lips23_img();
	this.instance.setTransform(-42.6,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.6,6.5,106,20);
p.frameBounds = [rect];


(lib.lips14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 4
	this.instance = new lib.lips14_img();
	this.instance.setTransform(-47.2,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.2,6.5,114,49);
p.frameBounds = [rect];


(lib.lips2b = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 7
	this.instance = new lib.lips2b_img();
	this.instance.setTransform(-47.2,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.2,6.5,114,49);
p.frameBounds = [rect];


(lib.lips2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 6
	this.instance = new lib.lips2_img();
	this.instance.setTransform(-42.6,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-42.6,6.5,106,20);
p.frameBounds = [rect];


(lib.lips1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 4
	this.instance = new lib.lips1_img();
	this.instance.setTransform(-47.2,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.2,6.5,114,49);
p.frameBounds = [rect];


(lib.lineradd1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lineradd1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,203,31);
p.frameBounds = [rect];


(lib.linedeyes = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.linedeyes_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,198,33);
p.frameBounds = [rect];


(lib.lasher = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lasher_img();
	this.instance.setTransform(-1.2,-110.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1.2,-110.5,25,172);
p.frameBounds = [rect];


(lib.lash1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lash1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,68,30);
p.frameBounds = [rect];


(lib.jewelry_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_jw1();
	this.instance.setTransform(-25,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.indicator_part_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_0_img();
	this.instance.setTransform(-200,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-30,400,60);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_part_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_3_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.indicator_part_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.indicator_part_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.hr3f2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.hr3f2_img();
	this.instance.setTransform(-46,-7.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-7.9,305,563);
p.frameBounds = [rect];


(lib.hf36 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 4
	this.instance = new lib.hf36_img();
	this.instance.setTransform(-9.8,-9.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-9.8,-9.8,89,175);
p.frameBounds = [rect];


(lib.hf1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.hf1_img();
	this.instance.setTransform(-8.5,-15.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-8.5,-15.5,251,296);
p.frameBounds = [rect];


(lib.headdress_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_crown2_img();
	this.instance.setTransform(-36.5,-22.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzGQIAAsfIPnAAIAAMfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect];


(lib.headdress_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_crown1_img();
	this.instance.setTransform(-42.5,-33);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzGQIAAsfIPnAAIAAMfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect];


(lib.headb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.headb_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,214,291);
p.frameBounds = [rect];


(lib.hb2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.hb2_img();
	this.instance.setTransform(-17.3,4.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-17.3,4.5,243,326);
p.frameBounds = [rect];


(lib.hanger2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.hanger2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,78,47);
p.frameBounds = [rect];


(lib.hanger = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.hanger_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,78,47);
p.frameBounds = [rect];


(lib.hairbrush = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.hairbrush_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,73,307);
p.frameBounds = [rect];


(lib.hairbase1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.hairbase1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,209,168);
p.frameBounds = [rect];


(lib.eyesblink2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.eye2blink1();
	this.instance.setTransform(-1.7,-0.1);

	this.instance_1 = new lib.eye2blink2();
	this.instance_1.setTransform(-2,0);

	this.instance_2 = new lib.eyesbl2_3();
	this.instance_2.setTransform(-2,11.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},32).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1.7,-0.1,188,33);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2,0,189,36), rect, rect=new cjs.Rectangle(-2,11.3,195,22), rect, rect=new cjs.Rectangle(-2,0,189,36), rect];


(lib.eyes1_blink = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.eyes01();

	this.instance_1 = new lib.eyes02();
	this.instance_1.setTransform(-3.2,4.3);

	this.instance_2 = new lib.eyes03();
	this.instance_2.setTransform(-4,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},34).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,180,37);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-3.2,4.3,188,39), rect, rect=new cjs.Rectangle(-4,17.3,183,24), rect, rect=new cjs.Rectangle(-3.2,4.3,188,39), rect];


(lib.eyeliner = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.liner();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,18,239);
p.frameBounds = [rect];


(lib.eyebr = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.eyebr_img();
	this.instance.setTransform(-32.2,-8.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-32.2,-8.4,219,29);
p.frameBounds = [rect];


(lib.eye15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eye15_img();
	this.instance.setTransform(16.4,-76);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.4,-76,87,39);
p.frameBounds = [rect];


(lib.eye14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eye14_img();
	this.instance.setTransform(16.6,-74.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(16.6,-74.7,82,38);
p.frameBounds = [rect];


(lib.eye13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eye13_img();
	this.instance.setTransform(21.8,-77.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(21.8,-77.5,86,38);
p.frameBounds = [rect];


(lib.eye2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 5
	this.instance = new lib.eye2_img();
	this.instance.setTransform(21.8,-61.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(21.8,-61.6,82,28);
p.frameBounds = [rect];


(lib.eye1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eye1_img();
	this.instance.setTransform(22.4,-76.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(22.4,-76.9,81,37);
p.frameBounds = [rect];


(lib.earrings_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_earr1_img();
	this.instance.setTransform(-31.5,-13);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBErIAApVIODAAIAAJVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-30,90,60);
p.frameBounds = [rect];


(lib.crem1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.creme_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,138,131);
p.frameBounds = [rect];


(lib.cr4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.cr4_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,71,117);
p.frameBounds = [rect];


(lib.cr3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.cr3_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,59,33);
p.frameBounds = [rect];


(lib.cr2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.cr2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,61,125);
p.frameBounds = [rect];


(lib.cr1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.cr1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,151,77);
p.frameBounds = [rect];


(lib.checkpoint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AmOPnIAA/NIMdAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-100,80,200);
p.frameBounds = [rect];


(lib.casual_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.zen2_top1();
	this.instance.setTransform(96.4,111.1);

	this.instance_1 = new lib.zen2_top2();
	this.instance_1.setTransform(113.2,147.2);

	this.instance_2 = new lib.zen2_top3();
	this.instance_2.setTransform(76.8,106.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(96.4,111.1,180,219);
p.frameBounds = [rect, new cjs.Rectangle(113.2,147.2,159,207), new cjs.Rectangle(76.8,106.5,200,261), null];


(lib.casual_dr = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.zen2_dr1();
	this.instance.setTransform(52.6,174.3);

	this.instance_1 = new lib.zen2_dr2();
	this.instance_1.setTransform(77.6,178.6);

	this.instance_2 = new lib.zen2_dr3();
	this.instance_2.setTransform(65.8,177.4);

	this.instance_3 = new lib.zen2_dr4();
	this.instance_3.setTransform(120.5,153.8);

	this.instance_4 = new lib.zen2_dr5();
	this.instance_4.setTransform(69.4,105.2);

	this.instance_5 = new lib.zen2_dr6();
	this.instance_5.setTransform(76.4,103.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(52.6,174.3,249,420);
p.frameBounds = [rect, new cjs.Rectangle(77.6,178.6,177,412), new cjs.Rectangle(65.8,177.4,202,369), new cjs.Rectangle(120.5,153.8,135,328), new cjs.Rectangle(69.4,105.2,208,444), new cjs.Rectangle(76.4,103.4,205,482), null];


(lib.casual_bot = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.zen2_bot1();
	this.instance.setTransform(129.8,273.9);

	this.instance_1 = new lib.zen2_bot2();
	this.instance_1.setTransform(125.7,284.6);

	this.instance_2 = new lib.zen2_bot3();
	this.instance_2.setTransform(125.9,279.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(129.8,273.9,109,191);
p.frameBounds = [rect, new cjs.Rectangle(125.7,284.6,131,313), new cjs.Rectangle(125.9,279.1,114,152), null];


(lib.brushshadws40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.brushshadws40_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,27);
p.frameBounds = [rect];


(lib.brushshadws6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.brushshadws6_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,27);
p.frameBounds = [rect];


(lib.brushshadws3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.brushshadws3_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,27);
p.frameBounds = [rect];


(lib.brushshadws = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.brusshades_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,27);
p.frameBounds = [rect];


(lib.brsh012 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.brsh012_img();
	this.instance.setTransform(0,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-0.5,51,107);
p.frameBounds = [rect];


(lib.brsh01 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.brsh1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,106);
p.frameBounds = [rect];


(lib.bracelet_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_brace1_img();
	this.instance.setTransform(-13,-13);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGQIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.br34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.br34_img();
	this.instance.setTransform(-3.2,-14.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-3.2,-14.6,149,166);
p.frameBounds = [rect];


(lib.br3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.br3_img();
	this.instance.setTransform(0.6,12.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.6,12.3,54,110);
p.frameBounds = [rect];


(lib.br1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.br1_img();
	this.instance.setTransform(-3.4,-17.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-3.4,-17.3,149,176);
p.frameBounds = [rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.body_pointer_img();
	this.instance.setTransform(-55,-55,0.916,0.916);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.body_check_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.band2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.band2_img();
	this.instance.setTransform(2.5,-0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.5,-0.2,71,69);
p.frameBounds = [rect];


(lib.band = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.band_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,73,71);
p.frameBounds = [rect];


(lib.animation_rubbing_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_rubbing_2_img();
	this.instance.setTransform(-40,-50);

	this.instance_1 = new lib.animation_rubbing_3_img();
	this.instance_1.setTransform(-40,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},5).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_rubbing_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.animation_rubbing_1_img();
	this.instance.setTransform(-90,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-50,180,100);
p.frameBounds = [rect];


(lib.accessory_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen1_bag3();
	this.instance.setTransform(-33,-31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.accessory_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_bag3_img();
	this.instance.setTransform(-30,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOKJIAA0RIMdAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-65,80,130);
p.frameBounds = [rect];


(lib.accessory_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen1_bag2();
	this.instance.setTransform(-17,-27);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.accessory_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_bag2_img();
	this.instance.setTransform(-24.5,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AldK8IAA13IK7AAIAAV3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-70,70,140);
p.frameBounds = [rect];


(lib.accessory_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen2_glasses2();
	this.instance.setTransform(-30,-13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.accessory_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen1_bag1();
	this.instance.setTransform(-45,-99.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AogPdIAy2jIGbqAIElgBIFPH1IgLIpIqyRxg");
	this.shape.setTransform(0.5,0.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-54.1,-109.2,109.2,219.3);
p.frameBounds = [rect];


(lib.accessory_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen3_bag1_img();
	this.instance.setTransform(-24,-66.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AldLuIAA3bIK7AAIAAXbg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-75,70,150);
p.frameBounds = [rect];


(lib.accessory_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.zen2_glasses1();
	this.instance.setTransform(-30.5,-14);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.curtain_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();
	this.instance.setTransform(-220,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-150,440,300);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-35,-35);

	this.instance_1 = new lib.sound_2_img();
	this.instance_1.setTransform(-35,-35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, rect];


(lib.skip_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.skip_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-35,-35,0.583,0.583);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0000").ss(5,2,0,3).p("AAAAAIBQBQABQhPIhQBPIhPhPAhPBQIBPhQ");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, null];


(lib.play_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.play_again_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_again_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.photo_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.next_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_2_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.more_games_11_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_10_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,51,146);
p.frameBounds = [rect];


(lib.more_games_10_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_9_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,12,165);
p.frameBounds = [rect];


(lib.more_games_9_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_8_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,12,142);
p.frameBounds = [rect];


(lib.more_games_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_7_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,35,106);
p.frameBounds = [rect];


(lib.more_games_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_6_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,80,106);
p.frameBounds = [rect];


(lib.more_games_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_5_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,40,134);
p.frameBounds = [rect];


(lib.more_games_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_4_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,84,86);
p.frameBounds = [rect];


(lib.more_games_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.more_games_3_2_img();
	this.instance.setTransform(-4.9,-11);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-4.9,-11,30,30);
p.frameBounds = [rect];


(lib.more_games_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_1_2_img();
	this.instance.setTransform(-104.5,-70);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-104.5,-70,209,140);
p.frameBounds = [rect];


(lib.more_games_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_2_2_img();
	this.instance.setTransform(0,-7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-7,202,138);
p.frameBounds = [rect];


(lib.logo_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.logo_2_img();
	this.instance.setTransform(-75,-250);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-190,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect];


(lib.instruction_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-35,-35);

	this.instance_1 = new lib.full_screen_2_img();
	this.instance_1.setTransform(-35,-35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, rect];


(lib.free_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_img();
	this.instance.setTransform(0,0,0.893,0.893);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,200,71.5);
p.frameBounds = [rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-80,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-30,160,60);
p.frameBounds = [rect, rect, rect, rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,153,0,0.008)").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_img();
	this.instance.setTransform(-120,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.banner_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pic
	this.instance = new lib.banner_2_img();
	this.instance.setTransform(-210,-210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,420);
p.frameBounds = [rect];


(lib.banner_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pic
	this.instance = new lib.banner_1_img();
	this.instance.setTransform(-210,-210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,420);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// image_1
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({alpha:0},10).wait(70).to({alpha:1},10).wait(1));

	// image_2
	this.instance_1 = new lib.redirect_2_mc();
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29).to({alpha:1},10).wait(30).to({alpha:0},10).wait(41));

	// image_3
	this.instance_2 = new lib.redirect_3_mc();
	this.instance_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(69).to({alpha:1},10).wait(30).to({alpha:0},10).wait(1));

	// area
	this.instance_3 = new lib.redirect_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// shadow
	this.instance_4 = new lib.redirect_6_mc();
	this.instance_4.setTransform(5,5);
	this.instance_4.alpha = 0.199;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,325,245);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.play_redirect_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_redirect_mc();
	this.instance.setTransform(0,0,0.778,0.778);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.83,scaleY:0.83},0).wait(1).to({scaleX:0.78,scaleY:0.78,alpha:0.801},0).wait(1).to({scaleX:0.83,scaleY:0.83,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect, new cjs.Rectangle(-75,-75,150,150), new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-75,-75,150,150)];


(lib.cancel_redirect_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cancel_redirect_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.88,scaleY:0.88},0).wait(1).to({scaleX:0.83,scaleY:0.83,alpha:0.801},0).wait(1).to({scaleX:0.88,scaleY:0.88,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-50,200,100);
p.frameBounds = [rect, new cjs.Rectangle(-105,-52.5,210,105), new cjs.Rectangle(-100,-50,200,100), new cjs.Rectangle(-105,-52.5,210,105)];


(lib.preloader_33_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_32_mc();

	this.instance_1 = new lib.preloader_32_mc();

	this.instance_2 = new lib.preloader_32_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance,p:{x:0}}]},9).to({state:[{t:this.instance_1,p:{x:0}},{t:this.instance,p:{x:8}}]},10).to({state:[{t:this.instance_2},{t:this.instance_1,p:{x:8}},{t:this.instance,p:{x:16}}]},10).wait(11));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,5,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,13,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,21,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_31_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.instance = new lib.preloader_30_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// animation
	this.instance_1 = new lib.preloader_33_mc();
	this.instance_1.setTransform(62,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-9,106.1,18);
p.frameBounds = [rect];


(lib.preloader_29_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 15
	this.instance = new lib.preloader_5_tween("synched",0);
	this.instance.setTransform(10.8,0,0.011,0.011);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(74).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).wait(1));

	// Layer 14
	this.instance_1 = new lib.preloader_5_tween("synched",0);
	this.instance_1.setTransform(10.8,0,0.011,0.011);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(50).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(24));

	// Layer 13
	this.instance_2 = new lib.preloader_5_tween("synched",0);
	this.instance_2.setTransform(10.8,0,0.011,0.011);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(23).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(51));

	// Layer 1
	this.instance_3 = new lib.preloader_5_tween("synched",0);
	this.instance_3.setTransform(10.8,0,0.011,0.011);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(74));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(6.8,-4,8,8);
p.frameBounds = [rect, new cjs.Rectangle(6.8,-4,8.1,8.1), new cjs.Rectangle(6.5,-4.3,8.6,8.6), new cjs.Rectangle(6.1,-4.7,9.4,9.4), new cjs.Rectangle(5.5,-5.3,10.6,10.6), new cjs.Rectangle(4.8,-6,12.1,12.1), new cjs.Rectangle(3.9,-6.9,13.9,13.9), new cjs.Rectangle(2.9,-8,16,16), new cjs.Rectangle(1.6,-9.2,18.5,18.5), new cjs.Rectangle(0.2,-10.6,21.3,21.3), new cjs.Rectangle(-1.3,-12.2,24.4,24.4), new cjs.Rectangle(-3,-13.9,27.9,27.9), new cjs.Rectangle(-4.8,-15.8,31.7,31.7), new cjs.Rectangle(-6.9,-17.9,35.8,35.8), new cjs.Rectangle(-9.1,-20.1,40.2,40.2), new cjs.Rectangle(-11.5,-22.5,45,45), new cjs.Rectangle(-14,-25,50.1,50.1), new cjs.Rectangle(-16.7,-27.7,55.5,55.5), new cjs.Rectangle(-19.5,-30.6,61.3,61.3), new cjs.Rectangle(-22.6,-33.7,67.4,67.4), new cjs.Rectangle(-25.7,-36.9,73.8,73.8), new cjs.Rectangle(-29,-40.2,80.5,80.5), new cjs.Rectangle(-32.5,-43.8,87.6,87.6), new cjs.Rectangle(-36.2,-47.5,95,95), new cjs.Rectangle(-40.1,-51.4,102.8,102.8), new cjs.Rectangle(-44,-55.4,110.8,110.8), new cjs.Rectangle(-48.2,-59.6,119.2,119.2), new cjs.Rectangle(-52.5,-63.9,127.9,127.9), new cjs.Rectangle(-57,-68.5,137,137), new cjs.Rectangle(-61.6,-73.1,146.3,146.3), new cjs.Rectangle(-66.3,-78,156,156), new cjs.Rectangle(-71.4,-83,166.1,166.1), new cjs.Rectangle(-76.5,-88.2,176.5,176.5), new cjs.Rectangle(-81.8,-93.6,187.2,187.2), new cjs.Rectangle(-87.2,-99.1,198.2,198.2), new cjs.Rectangle(-92.8,-104.7,209.5,209.5), new cjs.Rectangle(-98.6,-110.6,221.2,221.2), new cjs.Rectangle(-104.5,-116.6,233.2,233.2), new cjs.Rectangle(-110.7,-122.8,245.6,245.6), new cjs.Rectangle(-116.9,-129.1,258.2,258.2), new cjs.Rectangle(-123.3,-135.6,271.2,271.2), new cjs.Rectangle(-130,-142.3,284.6,284.6), new cjs.Rectangle(-136.7,-149.1,298.2,298.2), new cjs.Rectangle(-143.6,-156.1,312.2,312.2), new cjs.Rectangle(-150.7,-163.2,326.5,326.5), new cjs.Rectangle(-157.9,-170.5,341.1,341.1), new cjs.Rectangle(-165.3,-178,356.1,356.1), new cjs.Rectangle(-172.8,-185.7,371.4,371.4), new cjs.Rectangle(-180.6,-193.5,387.1,387.1), new cjs.Rectangle(-188.5,-201.5,403,403), new cjs.Rectangle(-196.6,-209.6,419.3,419.3), new cjs.Rectangle(-204.8,-217.9,435.9,435.9), new cjs.Rectangle(-213.2,-226.4,452.9,452.9), new cjs.Rectangle(-221.7,-235,470.1,470.1), new cjs.Rectangle(-230.4,-243.8,487.7,487.7), new cjs.Rectangle(-239.3,-252.8,505.7,505.7), new cjs.Rectangle(-248.3,-261.9,523.9,523.9), new cjs.Rectangle(-257.5,-271.2,542.5,542.5), new cjs.Rectangle(-266.8,-280.7,561.4,561.4), new cjs.Rectangle(-276.4,-290.3,580.7,580.7), new cjs.Rectangle(-286.1,-300.1,600.3,600.3), new cjs.Rectangle(-295.9,-310.1,620.2,620.2), new cjs.Rectangle(-305.9,-320.2,640.4,640.4), new cjs.Rectangle(-316.1,-330.5,661,661), new cjs.Rectangle(-326.4,-340.9,681.9,681.9), new cjs.Rectangle(-336.9,-351.5,703.1,703.1), new cjs.Rectangle(-347.6,-362.3,724.7,724.7), new cjs.Rectangle(-358.5,-373.3,746.6,746.6), new cjs.Rectangle(-369.4,-384.3,768.7,768.7), new cjs.Rectangle(-380.6,-395.6,791.3,791.3), new cjs.Rectangle(-391.9,-407.1,814.2,814.2), new cjs.Rectangle(-403.4,-418.7,837.4,837.4), new cjs.Rectangle(-414.9,-430.4,860.9,860.9), new cjs.Rectangle(-426.7,-442.3,884.7,884.7), new cjs.Rectangle(-438.7,-454.4,908.9,908.9), new cjs.Rectangle(-450.8,-466.7,933.5,933.5), new cjs.Rectangle(-463.1,-479.1,958.3,958.3), new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-438.7,-454.4,908.9,908.9), new cjs.Rectangle(-450.8,-466.7,933.5,933.5), new cjs.Rectangle(-463.1,-479.1,958.3,958.3), new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_28_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_27_mc();
	this.instance.setTransform(11.5,11.5,1,1,0,0,0,11.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.39,scaleY:0.39},19).to({alpha:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,23,23);
p.frameBounds = [rect, new cjs.Rectangle(0.4,0.4,22.3,22.3), new cjs.Rectangle(0.8,0.8,21.6,21.6), new cjs.Rectangle(1.2,1.2,20.8,20.8), new cjs.Rectangle(1.5,1.5,20.1,20.1), new cjs.Rectangle(1.9,1.9,19.3,19.3), new cjs.Rectangle(2.3,2.3,18.6,18.6), new cjs.Rectangle(2.6,2.6,17.8,17.8), new cjs.Rectangle(3,3,17.1,17.1), new cjs.Rectangle(3.4,3.4,16.3,16.3), new cjs.Rectangle(3.7,3.7,15.7,15.7), new cjs.Rectangle(4.1,4.1,14.9,14.9), new cjs.Rectangle(4.5,4.5,14.2,14.2), new cjs.Rectangle(4.8,4.8,13.4,13.4), new cjs.Rectangle(5.2,5.2,12.7,12.7), new cjs.Rectangle(5.6,5.6,12,12), new cjs.Rectangle(5.9,5.9,11.2,11.2), new cjs.Rectangle(6.3,6.3,10.5,10.5), new cjs.Rectangle(6.7,6.7,9.7,9.7), rect=new cjs.Rectangle(7,7,9,9), rect, rect, rect, rect, rect];


(lib.preloader_26_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_25_mc();
	this.instance.setTransform(18,18,1,1,0,0,0,18,18);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:18.6,regY:19.1,rotation:174,x:17.3,y:17,alpha:0},24).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36,36);
p.frameBounds = [rect, new cjs.Rectangle(0.2,0.2,35.7,35.7), new cjs.Rectangle(0.6,0.6,34.9,34.9), new cjs.Rectangle(1.3,1.3,33.5,33.5), new cjs.Rectangle(2.2,2.3,31.5,31.5), new cjs.Rectangle(3.4,3.4,29.1,29.1), new cjs.Rectangle(4.8,4.8,26.1,26.1), new cjs.Rectangle(3.9,3.9,27.8,27.8), new cjs.Rectangle(2.5,2.5,30.5,30.5), new cjs.Rectangle(1.4,1.5,32.7,32.7), new cjs.Rectangle(0.5,0.6,34.3,34.3), new cjs.Rectangle(0,0,35.4,35.4), rect=new cjs.Rectangle(-0.4,-0.4,35.9,35.9), rect, new cjs.Rectangle(-0.1,-0.2,35.3,35.3), new cjs.Rectangle(0.4,0.4,34.1,34.1), new cjs.Rectangle(1.3,1.2,32.4,32.3), new cjs.Rectangle(2.4,2.3,30.1,30.1), new cjs.Rectangle(3.8,3.6,27.4,27.4), new cjs.Rectangle(4.1,3.9,26.6,26.6), new cjs.Rectangle(2.7,2.4,29.4,29.4), new cjs.Rectangle(1.4,1.3,31.8,31.8), new cjs.Rectangle(0.5,0.3,33.7,33.7), new cjs.Rectangle(-0.2,-0.5,35,35), new cjs.Rectangle(-1.7,-1.8,39.6,39.6)];


(lib.preloader_22_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_23_mc();
	this.instance.setTransform(1.6,2.6,0.235,0.235,0,0,0,4.3,4.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:4.2,scaleX:0.87,scaleY:0.87,rotation:157.5,x:2.3,y:3.3,alpha:0.607},0).wait(1).to({scaleX:1.32,scaleY:1.32,rotation:270,x:2.8,y:3.9,alpha:0.326},0).wait(1).to({scaleX:1.59,scaleY:1.59,rotation:337.5,x:3,y:4.2,alpha:0.158},0).wait(1).to({regX:4.3,scaleX:1.68,scaleY:1.68,rotation:360,x:3.2,y:4.4,alpha:0.102},0).wait(1).to({regX:4.2,scaleX:1.05,scaleY:1.05,x:2.8,y:4.1,alpha:0.079},0).wait(1).to({scaleX:0.6,scaleY:0.6,x:2.6,y:3.8,alpha:0.063},0).wait(1).to({scaleX:0.33,scaleY:0.33,x:2.5,y:3.7,alpha:0.054},0).wait(1).to({regX:4.3,scaleX:0.24,scaleY:0.24,y:3.6,alpha:0.051},0).wait(17));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.6,1.6,2,2);
p.frameBounds = [rect, new cjs.Rectangle(-1.5,-0.5,7.4,7.5), new cjs.Rectangle(-2.8,-1.8,11.2,11.3), new cjs.Rectangle(-3.7,-2.6,13.6,13.6), new cjs.Rectangle(-4.1,-2.9,14.3,14.3), new cjs.Rectangle(-1.6,-0.5,8.9,9), new cjs.Rectangle(0.2,1.2,5.1,5.1), new cjs.Rectangle(1.3,2.3,2.8,2.8), rect=new cjs.Rectangle(1.5,2.6,2,2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_19_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(976,300,0.96,1,0,0,0,25,300);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(880,300,0.96,1,0,0,0,25,300);

	this.instance_2 = new lib.preloader_18_mc();
	this.instance_2.setTransform(784,300,0.96,1,0,0,0,25,300);

	this.instance_3 = new lib.preloader_18_mc();
	this.instance_3.setTransform(688,300,0.96,1,0,0,0,25,300);

	this.instance_4 = new lib.preloader_18_mc();
	this.instance_4.setTransform(592,300,0.96,1,0,0,0,25,300);

	this.instance_5 = new lib.preloader_18_mc();
	this.instance_5.setTransform(496,300,0.96,1,0,0,0,25,300);

	this.instance_6 = new lib.preloader_18_mc();
	this.instance_6.setTransform(400,300,0.96,1,0,0,0,25,300);

	this.instance_7 = new lib.preloader_18_mc();
	this.instance_7.setTransform(304,300,0.96,1,0,0,0,25,300);

	this.instance_8 = new lib.preloader_18_mc();
	this.instance_8.setTransform(208,300,0.96,1,0,0,0,25,300);

	this.instance_9 = new lib.preloader_18_mc();
	this.instance_9.setTransform(112,300,0.96,1,0,0,0,25,300);

	this.instance_10 = new lib.preloader_18_mc();
	this.instance_10.setTransform(16,300,0.96,1,0,0,0,25,300);

	this.instance_11 = new lib.preloader_18_mc();
	this.instance_11.setTransform(-80,300,0.96,1,0,0,0,25,300);

	this.instance_12 = new lib.preloader_18_mc();
	this.instance_12.setTransform(-176,300,0.96,1,0,0,0,25,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_19_mc();
	this.instance.setTransform(25,300,1,1,0,0,0,25,300);
	this.instance.alpha = 0.25;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.preloader_16_mc();
	this.instance_1.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AnzkrIPnAAQApABAmAKQAmALAiATQAhAUAcAbQAbAcAUAhQATAiALAmQAKAmABAoIAAAAQgBApgKAmQgLAmgTAiQgUAhgbAcQgcAbghAUQgiATgmALQgmAKgpABIvnAAQg+gBg2gXQg3gXgpgpQgpgpgXg3QgXg2gBg+IAAAAQABgoAKgmQALgmATgiQAUghAbgcQAcgbAhgUQAigTAmgLQAmgKApgBg");

	// animation
	this.instance = new lib.preloader_15_mc();
	this.instance.setTransform(-200,0,1,1,45);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:200},29).wait(71));

	// graph
	this.instance_1 = new lib.preloader_11_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// graph
	this.instance_2 = new lib.preloader_9_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// shadow
	this.instance_3 = new lib.preloader_14_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-40,180,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.instance = new lib.preloader_31_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},98).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAUCWIgUgVIgSAVI0zAAQg+AAgsgsQgsgsAAg+QAAg9AsgsQAsgsA+AAIUzAAIASAVIATgVIUzAAQA+AAAsAsQAsAsAAA9QAAA+gsAsQgsAsg+AAg");

	// shadow
	this.instance_1 = new lib.preloader_6_mc();
	this.instance_1.setTransform(0,0,1,1,0,0,0,150,15);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// band
	this.instance_2 = new lib.preloader_5_mc();
	this.instance_2.setTransform(-300,0,1,1,0,0,0,150,15);

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:0},99).wait(1));

	// bg
	this.instance_3 = new lib.preloader_4_mc();
	this.instance_3.setTransform(-4,-4,1,1,0,0,0,146,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

	// bg
	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(0,0,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// bg
	this.instance_5 = new lib.preloader_7_mc();
	this.instance_5.setTransform(0,0,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-25,320,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.orientation_lock_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_8_mc();
	this.instance.setTransform(70,0);

	this.instance_1 = new lib.orientation_lock_6_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-10,130,20);
p.frameBounds = [rect];


(lib.zen3_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// crown
	this.instance = new lib.zen3_crown1_img();
	this.instance.setTransform(49.6,2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// brace
	this.instance_1 = new lib.zen3_brace1_img();
	this.instance_1.setTransform(143,261);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bag
	this.instance_2 = new lib.zen3_bag1_img();
	this.instance_2.setTransform(143.3,303);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// hf
	this.instance_3 = new lib.zen3_hf();
	this.instance_3.setTransform(18.8,9.9,0.259,0.259);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// eyes
	this.instance_4 = new lib.zen3_eyes();
	this.instance_4.setTransform(92.3,73.8,0.259,0.259,0,0,0,98.9,42.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// earr
	this.instance_5 = new lib.zen3_earr1_img();
	this.instance_5.setTransform(59.9,83.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// head
	this.instance_6 = new lib.zen3_head();
	this.instance_6.setTransform(57.5,26.3,0.259,0.259);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// jw
	this.instance_7 = new lib.zen3_jw1();
	this.instance_7.setTransform(67.1,115.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// dr
	this.instance_8 = new lib.zen3_dr_main();
	this.instance_8.setTransform(67.7,348.2,1,1,0,0,0,143.7,449.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// sh
	this.instance_9 = new lib.zen3_sh1_img();
	this.instance_9.setTransform(62.2,537.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// Layer 8
	this.instance_10 = new lib.face3_img();
	this.instance_10.setTransform(57.8,26.7,0.219,0.219);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// body
	this.instance_11 = new lib.zen_body3();
	this.instance_11.setTransform(13.5,85.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// hb
	this.instance_12 = new lib.zen3_hb();
	this.instance_12.setTransform(48.9,21.5,0.259,0.259);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// shadow
	this.instance_13 = new lib.zen3_shadow1();
	this.instance_13.setTransform(57.1,514.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95.5,2.3,385.2,592.4);
p.frameBounds = [rect];


(lib.zen3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// headdress
	this.headdress = new lib.zen3_crown();
	this.headdress.setTransform(91.8,32.9,1,1,0,0,0,98,65.7);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// bracelet
	this.bracelet = new lib.zen3_brace_all();
	this.bracelet.setTransform(156,274);

	this.timeline.addTween(cjs.Tween.get(this.bracelet).wait(1));

	// accessory
	this.accessory = new lib.zen_bag();
	this.accessory.setTransform(169.9,375.5,1,1,0,0,0,54.6,136.1);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// body
	this.instance = new lib.zen3_hf();
	this.instance.setTransform(18.8,9.9,0.259,0.259);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.zen3_eyes();
	this.instance_1.setTransform(92.3,73.8,0.259,0.259,0,0,0,98.9,42.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// earrings
	this.earrings = new lib.zen3_earr_all();
	this.earrings.setTransform(91.4,96.8);

	this.timeline.addTween(cjs.Tween.get(this.earrings).wait(1));

	// body
	this.instance_2 = new lib.zen3_head();
	this.instance_2.setTransform(57.5,26.3,0.259,0.259);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// jewelry
	this.jewelry = new lib.zen3_jw_all();
	this.jewelry.setTransform(92.1,140.7);

	this.timeline.addTween(cjs.Tween.get(this.jewelry).wait(1));

	// dress
	this.dress = new lib.zen3_dr();
	this.dress.setTransform(67.7,348.2,1,1,0,0,0,143.7,449.1);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// shoes
	this.shoes = new lib.zen3_sh();
	this.shoes.setTransform(92.8,566.6,1,1,0,0,0,62.4,58.7);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// body
	this.instance_3 = new lib.face3_img();
	this.instance_3.setTransform(57.8,26.7,0.219,0.219);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// body
	this.instance_4 = new lib.zen_body3();
	this.instance_4.setTransform(13.5,85.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// body
	this.instance_5 = new lib.zen3_hb();
	this.instance_5.setTransform(48.9,21.5,0.259,0.259);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// body
	this.instance_6 = new lib.zen3_shadow1();
	this.instance_6.setTransform(57.1,514.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.7,2.3,269.1,592.4);
p.frameBounds = [rect];


(lib.zen2_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// glasses
	this.instance = new lib.zen2_glasses1();
	this.instance.setTransform(91.7,39.9,1,1,2.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hf
	this.instance_1 = new lib.fringe2();
	this.instance_1.setTransform(76.7,10.1,0.248,0.248,-5.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// eyes
	this.instance_2 = new lib.eyesblink2();
	this.instance_2.setTransform(122.9,59.3,0.248,0.248,-5.1,0,0,93.2,39.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// head
	this.instance_3 = new lib.zen2_head();
	this.instance_3.setTransform(86.3,16.5,0.248,0.248,-5.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// dr
	this.instance_4 = new lib.zen2_dr5();
	this.instance_4.setTransform(21,31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// sh
	this.instance_5 = new lib.zen2_sh2();
	this.instance_5.setTransform(89.2,507.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// body
	this.instance_6 = new lib.zen2_body();
	this.instance_6.setTransform(0,35.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// hb
	this.instance_7 = new lib.zen2hb();
	this.instance_7.setTransform(88.2,60.1,0.248,0.248,-5.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// shadow
	this.instance_8 = new lib.zen2_shad1();
	this.instance_8.setTransform(81.8,510.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,2.9,229,573.5);
p.frameBounds = [rect];


(lib.zen2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// accessory
	this.accessory = new lib.zen2_glasses();
	this.accessory.setTransform(124.7,55.7,1,1,0,0,0,63,30.4);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// body
	this.instance = new lib.fringe2();
	this.instance.setTransform(76.7,10.1,0.248,0.248,-5.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.eyesblink2();
	this.instance_1.setTransform(122.9,59.3,0.248,0.248,-5.1,0,0,93.2,39.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// body
	this.instance_2 = new lib.zen2_head();
	this.instance_2.setTransform(86.3,16.5,0.248,0.248,-5.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// dress
	this.dress = new lib.casual_dr();
	this.dress.setTransform(145.6,148.3,1,1,0,0,0,194,222);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// top
	this.top = new lib.casual_top();
	this.top.setTransform(145.6,148.3,1,1,0,0,0,194,222);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.casual_bot();
	this.bottom.setTransform(145.6,148.3,1,1,0,0,0,194,222);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.zen2_sh();
	this.shoes.setTransform(153.2,535.7,1,1,0,0,0,132.7,71);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// body
	this.instance_3 = new lib.zen2_body();
	this.instance_3.setTransform(0,35.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// body
	this.instance_4 = new lib.zen2hb();
	this.instance_4.setTransform(88.2,60.1,0.248,0.248,-5.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// body
	this.instance_5 = new lib.zen2_shad1();
	this.instance_5.setTransform(81.8,510.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,2.9,253.2,573.5);
p.frameBounds = [rect];


(lib.zen_sport_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bag
	this.instance = new lib.sport_acc_main();
	this.instance.setTransform(73.7,370.6,1,1,0,0,0,147.4,199);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// top
	this.instance_1 = new lib.sport_top_main();
	this.instance_1.setTransform(140.3,170.3,1,1,0,0,0,180.6,169.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bot
	this.instance_2 = new lib.sport_bot_main();
	this.instance_2.setTransform(140.3,170.3,1,1,0,0,0,180.6,169.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// sh
	this.instance_3 = new lib.zen1_sh1();
	this.instance_3.setTransform(49.6,488.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// eyes
	this.instance_4 = new lib.eyes1_blink();
	this.instance_4.setTransform(135.6,51.2,0.26,0.26,0,0,0,90.5,42.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// head
	this.instance_5 = new lib.zenhead1();
	this.instance_5.setTransform(98.8,-13.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// body
	this.instance_6 = new lib.zen1_body();
	this.instance_6.setTransform(37.1,60.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// shad
	this.instance_7 = new lib.zen1_shad1();
	this.instance_7.setTransform(55.7,499.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.9,-13.2,310.8,572.6);
p.frameBounds = [rect];


(lib.zen_sport = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// accessory
	this.accessory = new lib.sport_acc();
	this.accessory.setTransform(73.7,370.6,1,1,0,0,0,147.4,199);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// top
	this.top = new lib.sport_top();
	this.top.setTransform(140.3,170.3,1,1,0,0,0,180.6,169.5);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.sport_bot();
	this.bottom.setTransform(140.3,170.3,1,1,0,0,0,180.6,169.5);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.sport_sh();
	this.shoes.setTransform(112.6,527,1,1,0,0,0,124.2,75.2);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// body
	this.instance = new lib.eyes1_blink();
	this.instance.setTransform(135.6,51.2,0.26,0.26,0,0,0,90.5,42.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.zenhead1();
	this.instance_1.setTransform(98.8,-13.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// body
	this.instance_2 = new lib.zen1_body();
	this.instance_2.setTransform(37.1,60.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.zen1_shad1();
	this.instance_3.setTransform(55.7,499.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.9,-13.2,310.8,572.6);
p.frameBounds = [rect];


(lib.tween3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.eye14();
	this.instance.setTransform(-41.8,64.1,0.848,0.848,0,0,180,40.1,16.9);

	this.instance_1 = new lib.eye13();
	this.instance_1.setTransform(33.2,64.1,0.848,0.848,0,0,0,40.1,16.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91.4,-16,181.9,34.6);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.title_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({alpha:0.5},5).to({alpha:1},5).to({alpha:0.5},5).to({alpha:1},5).wait(21));

	// animation
	this.instance_1 = new lib.title_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({alpha:0.5},5).to({alpha:1},5).to({alpha:0.5},5).to({alpha:1},5).wait(41));

	// bg
	this.instance_2 = new lib.title_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-240,-90,480,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.shoes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.457,0.457,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16,-16,32,32);
p.frameBounds = [rect];


(lib.shelf2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.shelf1();
	this.instance.setTransform(141.5,-23.7,1,1,0,0,0,114.3,36.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 5
	this.instance_1 = new lib.rastr3();
	this.instance_1.setTransform(67,-44.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(9.1,-89.7,225,206.9);
p.frameBounds = [rect];


(lib.shad2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shad55();
	this.instance.setTransform(71,37.3,0.848,0.848,0,0,180,103.8,31.1);

	this.instance_1 = new lib.shad55();
	this.instance_1.setTransform(103.9,37,0.848,0.848,0,0,0,103.8,31.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-6.8,-11.8,188.5,48.7);
p.frameBounds = [rect];


(lib.shad1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shad12();
	this.instance.setTransform(71,37.3,0.848,0.848,0,0,180,103.8,31.1);

	this.instance_1 = new lib.shad12();
	this.instance_1.setTransform(103.9,37,0.848,0.848,0,0,0,103.8,31.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,175,36.8);
p.frameBounds = [rect];


(lib.semicircular_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.signal_arrow_1_mc();
	this.instance.setTransform(123.3,-1.9,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_1 = new lib.signal_arrow_1_mc();
	this.instance_1.setTransform(-146.7,22.6,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_2 = new lib.signal_arrow_1_mc();
	this.instance_2.setTransform(-127.2,2.6,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_3 = new lib.signal_arrow_1_mc();
	this.instance_3.setTransform(-105.7,-14.9,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_4 = new lib.signal_arrow_1_mc();
	this.instance_4.setTransform(-82.2,-28.4,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_5 = new lib.signal_arrow_1_mc();
	this.instance_5.setTransform(-56.7,-38.9,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_6 = new lib.signal_arrow_1_mc();
	this.instance_6.setTransform(-29.7,-45,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_7 = new lib.signal_arrow_1_mc();
	this.instance_7.setTransform(101.3,-18.4,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_8 = new lib.signal_arrow_1_mc();
	this.instance_8.setTransform(77.3,-31.9,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_9 = new lib.signal_arrow_1_mc();
	this.instance_9.setTransform(51.3,-40.9,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_10 = new lib.signal_arrow_1_mc();
	this.instance_10.setTransform(24.5,-46,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_11 = new lib.signal_arrow_1_mc();
	this.instance_11.setTransform(-2.5,-47.5,0.793,0.793,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:1}},{t:this.instance_1,p:{alpha:1}},{t:this.instance,p:{alpha:1}}]}).to({state:[{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:1}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:1}}]},3).to({state:[{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:1}},{t:this.instance_1,p:{alpha:1}},{t:this.instance,p:{alpha:1}}]},3).wait(1));

	// graph
	this.instance_12 = new lib.semicircular_arrow_0_img();
	this.instance_12.setTransform(-203,-77);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-203,-77,400,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.scissicon = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.sc1();
	this.instance.setTransform(89.1,95.1,1,1,-81.7,0,0,87.5,36.9);

	this.instance_1 = new lib.sc1();
	this.instance_1.setTransform(58.4,94.2,1,1,0,75,-105,87.5,37);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,138.5,188.2);
p.frameBounds = [rect];


(lib.round_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.signal_arrow_1_mc();
	this.instance.setTransform(99.3,28.6,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_1 = new lib.signal_arrow_1_mc();
	this.instance_1.setTransform(87.8,54.1,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_2 = new lib.signal_arrow_1_mc();
	this.instance_2.setTransform(70.3,75.1,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_3 = new lib.signal_arrow_1_mc();
	this.instance_3.setTransform(47.8,91.6,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_4 = new lib.signal_arrow_1_mc();
	this.instance_4.setTransform(21.5,101.1,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_5 = new lib.signal_arrow_1_mc();
	this.instance_5.setTransform(-5.7,103.1,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_6 = new lib.signal_arrow_1_mc();
	this.instance_6.setTransform(-33.2,97.1,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_7 = new lib.signal_arrow_1_mc();
	this.instance_7.setTransform(-58.2,84.6,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_8 = new lib.signal_arrow_1_mc();
	this.instance_8.setTransform(-77.7,65.6,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_9 = new lib.signal_arrow_1_mc();
	this.instance_9.setTransform(-92.7,42.1,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_10 = new lib.signal_arrow_1_mc();
	this.instance_10.setTransform(-100.2,16.1,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_11 = new lib.signal_arrow_1_mc();
	this.instance_11.setTransform(-100.7,-11.4,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_12 = new lib.signal_arrow_1_mc();
	this.instance_12.setTransform(-93.7,-38.4,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_13 = new lib.signal_arrow_1_mc();
	this.instance_13.setTransform(-79.7,-62.4,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_14 = new lib.signal_arrow_1_mc();
	this.instance_14.setTransform(-60.2,-81.4,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_15 = new lib.signal_arrow_1_mc();
	this.instance_15.setTransform(-36.2,-94.4,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_16 = new lib.signal_arrow_1_mc();
	this.instance_16.setTransform(-9.2,-100.9,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_17 = new lib.signal_arrow_1_mc();
	this.instance_17.setTransform(18.3,-99.9,0.793,0.793,0,0,0,0.1,0.1);

	this.instance_18 = new lib.signal_arrow_1_mc();
	this.instance_18.setTransform(44.5,-91.5,0.793,0.793,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:1}},{t:this.instance_1,p:{alpha:1}},{t:this.instance,p:{alpha:1}}]}).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:1}},{t:this.instance_1,p:{alpha:1}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:1}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:0.5}},{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:0.5}},{t:this.instance_12,p:{alpha:0.5}},{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:0.5}},{t:this.instance_13,p:{alpha:0.5}},{t:this.instance_12,p:{alpha:0.5}},{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:0.5}},{t:this.instance_14,p:{alpha:0.5}},{t:this.instance_13,p:{alpha:0.5}},{t:this.instance_12,p:{alpha:0.5}},{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:0.5}},{t:this.instance_15,p:{alpha:0.5}},{t:this.instance_14,p:{alpha:0.5}},{t:this.instance_13,p:{alpha:0.5}},{t:this.instance_12,p:{alpha:0.5}},{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:0.5}},{t:this.instance_16,p:{alpha:0.5}},{t:this.instance_15,p:{alpha:0.5}},{t:this.instance_14,p:{alpha:0.5}},{t:this.instance_13,p:{alpha:0.5}},{t:this.instance_12,p:{alpha:0.5}},{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:0.5}},{t:this.instance_17,p:{alpha:0.5}},{t:this.instance_16,p:{alpha:0.5}},{t:this.instance_15,p:{alpha:0.5}},{t:this.instance_14,p:{alpha:0.5}},{t:this.instance_13,p:{alpha:0.5}},{t:this.instance_12,p:{alpha:0.5}},{t:this.instance_11,p:{alpha:0.5}},{t:this.instance_10,p:{alpha:0.5}},{t:this.instance_9,p:{alpha:0.5}},{t:this.instance_8,p:{alpha:0.5}},{t:this.instance_7,p:{alpha:0.5}},{t:this.instance_6,p:{alpha:0.5}},{t:this.instance_5,p:{alpha:0.5}},{t:this.instance_4,p:{alpha:0.5}},{t:this.instance_3,p:{alpha:0.5}},{t:this.instance_2,p:{alpha:0.5}},{t:this.instance_1,p:{alpha:0.5}},{t:this.instance,p:{alpha:0.5}}]},3).to({state:[{t:this.instance_18,p:{alpha:1}},{t:this.instance_17,p:{alpha:1}},{t:this.instance_16,p:{alpha:1}},{t:this.instance_15,p:{alpha:1}},{t:this.instance_14,p:{alpha:1}},{t:this.instance_13,p:{alpha:1}},{t:this.instance_12,p:{alpha:1}},{t:this.instance_11,p:{alpha:1}},{t:this.instance_10,p:{alpha:1}},{t:this.instance_9,p:{alpha:1}},{t:this.instance_8,p:{alpha:1}},{t:this.instance_7,p:{alpha:1}},{t:this.instance_6,p:{alpha:1}},{t:this.instance_5,p:{alpha:1}},{t:this.instance_4,p:{alpha:1}},{t:this.instance_3,p:{alpha:1}},{t:this.instance_2,p:{alpha:1}},{t:this.instance_1,p:{alpha:1}},{t:this.instance,p:{alpha:1}}]},3).wait(1));

	// graph
	this.instance_19 = new lib.round_arrow_0_img();
	this.instance_19.setTransform(-130,-121,0.765,0.765);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(61));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-121,260,244.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();
	this.instance.cache(-57,-57,114,114);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.14,scaleY:1.14,x:10},9).to({scaleX:1,scaleY:1,x:0},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-54.7,-55.8,111.7,111.7), new cjs.Rectangle(-54.4,-56.7,113.5,113.5), new cjs.Rectangle(-54.2,-57.6,115.2,115.2), new cjs.Rectangle(-54,-58.4,117,117), new cjs.Rectangle(-53.7,-59.3,118.7,118.7), new cjs.Rectangle(-53.5,-60.2,120.5,120.5), new cjs.Rectangle(-53.3,-61.1,122.2,122.2), new cjs.Rectangle(-53,-61.9,124,124), new cjs.Rectangle(-52.8,-62.8,125.7,125.7), new cjs.Rectangle(-52.9,-62.3,124.7,124.7), new cjs.Rectangle(-53.1,-61.8,123.6,123.6), new cjs.Rectangle(-53.3,-61.2,122.6,122.6), new cjs.Rectangle(-53.4,-60.7,121.5,121.5), new cjs.Rectangle(-53.5,-60.2,120.5,120.5), new cjs.Rectangle(-53.7,-59.7,119.4,119.4), new cjs.Rectangle(-53.8,-59.1,118.4,118.4), new cjs.Rectangle(-54,-58.6,117.3,117.3), new cjs.Rectangle(-54.2,-58.1,116.3,116.3), new cjs.Rectangle(-54.3,-57.6,115.2,115.2), new cjs.Rectangle(-54.4,-57,114.2,114.2), new cjs.Rectangle(-54.6,-56.5,113.1,113.1), new cjs.Rectangle(-54.7,-56,112.1,112.1), new cjs.Rectangle(-54.9,-55.5,111,111), new cjs.Rectangle(-55,-55,110,110)];


(lib.ploy25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.ploy23();
	this.instance.setTransform(37.4,105.7,1.311,1.311,15,0,0,10.8,79.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 1
	this.instance_1 = new lib.ploy25_img();
	this.instance_1.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-3.1,0.1,81.4,238);
p.frameBounds = [rect];


(lib.ploy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.ploy23();
	this.instance.setTransform(27.9,106.1,1.311,1.311,0,0,0,10.8,79.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 1
	this.instance_1 = new lib.ploy1_img();
	this.instance_1.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.1,42.6,238);
p.frameBounds = [rect];


(lib.jewelry_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.457,0.457,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16,-16,32,32);
p.frameBounds = [rect];


(lib.icorouge = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.brsh01();
	this.instance.setTransform(103,80.5,1,1,0,0,0,25,53);

	this.instance_1 = new lib.powder();
	this.instance_1.setTransform(65.5,68,1,1,0,0,0,65.5,68);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,131,136);
p.frameBounds = [rect];


(lib.icolips = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lipst2();
	this.instance.setTransform(16.9,77,1,1,0,0,0,16.9,72);

	this.instance_1 = new lib.lipst1();
	this.instance_1.setTransform(45.6,63.5,1,1,0,0,0,17.5,63.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,63.1,149);
p.frameBounds = [rect];


(lib.hf3_f = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.zenh30();
	this.instance.setTransform(165.9,327.7,0.905,1.007,0,12.7,9,103.1,266.9);
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.zenh30();
	this.instance_1.setTransform(161.7,303,0.877,1.121,0,13.8,9.9,103.1,266.8);
	this.instance_1.alpha = 0.012;

	this.instance_2 = new lib.zenh30();
	this.instance_2.setTransform(174.2,362.5,1.138,1.047,0,4.1,0,102.9,266.9);

	this.instance_3 = new lib.hf36();
	this.instance_3.setTransform(341.7,127.3,1,1,0,0,0,36.1,51.1);

	this.instance_4 = new lib.hr3f2();
	this.instance_4.setTransform(197.7,322.4,1,1,0,0,0,113.1,283.1);

	this.instance_5 = new lib.hairbase1();
	this.instance_5.setTransform(267.1,145.4,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12.7,-2.3,397.5,611.6);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.hero_3 = new lib.zen3();
	this.hero_3.setTransform(388.5,277.4,1,1,0,0,0,80.5,277.4);

	this.hero_2 = new lib.zen2();
	this.hero_2.setTransform(565.1,298.3,1,1,0,0,0,113.1,281.3);

	this.hero_1 = new lib.zen_sport();
	this.hero_1.setTransform(182.2,308.9,1,1,0,0,0,96.2,274.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hero_1,p:{x:182.2,y:308.9}},{t:this.hero_2,p:{x:565.1,y:298.3}},{t:this.hero_3,p:{y:277.4}}]}).to({state:[{t:this.hero_1,p:{x:361.2,y:310.9}}]},1).to({state:[{t:this.hero_2,p:{x:386.1,y:299.3}}]},1).to({state:[{t:this.hero_3,p:{y:281.4}}]},1).to({state:[{t:this.hero_1,p:{x:182.2,y:308.9}},{t:this.hero_2,p:{x:565.1,y:298.3}},{t:this.hero_3,p:{y:277.4}}]},1).to({state:[{t:this.hero_1,p:{x:361.2,y:310.9}}]},1).to({state:[{t:this.hero_2,p:{x:386.1,y:299.3}}]},1).to({state:[{t:this.hero_3,p:{y:281.4}}]},1).to({state:[{t:this.hero_1,p:{x:182.2,y:308.9}},{t:this.hero_2,p:{x:565.1,y:298.3}},{t:this.hero_3,p:{y:277.4}}]},1).to({state:[{t:this.hero_1,p:{x:361.2,y:310.9}}]},1).to({state:[{t:this.hero_2,p:{x:386.1,y:299.3}}]},1).to({state:[{t:this.hero_3,p:{y:281.4}}]},1).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.instance_1 = new lib.background_4_img();
	this.instance_1.setTransform(-200,0);

	this.instance_2 = new lib.background_5_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},4).to({state:[{t:this.instance_2}]},4).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.instance = new lib.zen3_main();
	this.instance.setTransform(387.5,289.4,1,1,0,0,0,80.5,277.4);

	this.instance_1 = new lib.zen2_main();
	this.instance_1.setTransform(567.1,311.3,1,1,0,0,0,113.1,281.3);

	this.instance_2 = new lib.zen_sport_main();
	this.instance_2.setTransform(182.2,321.9,1,1,0,0,0,96.2,274.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(60.1,14.3,623,592.4);
p.frameBounds = [rect];


(lib.hero3_dress8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen3_dr8_img();
	this.instance.setTransform(-179.5,-193.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-179.5,-221.7,346,440.4);
p.frameBounds = [rect];


(lib.hero3_dress7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen3_dr7_img();
	this.instance.setTransform(-143.5,-186.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143.5,-221.7,315,478.4);
p.frameBounds = [rect];


(lib.hero3_dress6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen3_dr6_img();
	this.instance.setTransform(-75.5,-201.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.5,-221.7,153,256.4);
p.frameBounds = [rect];


(lib.hero3_dress5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen3_dr5_img();
	this.instance.setTransform(-65.5,-201.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.5,-221.7,329,487.4);
p.frameBounds = [rect];


(lib.hero3_dress4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen3_dr4_img();
	this.instance.setTransform(-134.5,-190.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-134.5,-221.7,273,468.4);
p.frameBounds = [rect];


(lib.hero3_dress3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen3_dr3_img();
	this.instance.setTransform(-104.5,-202.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-104.5,-221.7,217,477.4);
p.frameBounds = [rect];


(lib.hero3_dress2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen3_dr2_img();
	this.instance.setTransform(-94.5,-188.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94.5,-221.7,206,452.4);
p.frameBounds = [rect];


(lib.hero3_dress1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen3_dr1();
	this.instance.setTransform(-99.5,-188.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-221.7,150,480.4);
p.frameBounds = [rect];


(lib.hero2_top3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_top3();
	this.instance.setTransform(-99.5,-262.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-262.3,200,261);
p.frameBounds = [rect];


(lib.hero2_top2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_top2();
	this.instance.setTransform(-65.5,-222.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.5,-222.7,159,207);
p.frameBounds = [rect];


(lib.hero2_top1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_top1();
	this.instance.setTransform(-79.5,-255.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.5,-255.3,180,219);
p.frameBounds = [rect];


(lib.hero2_dress6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_dr6();
	this.instance.setTransform(-98.5,-263.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.5,-263.3,205,482);
p.frameBounds = [rect];


(lib.hero2_dress5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_dr5();
	this.instance.setTransform(-109.5,-264.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-109.5,-264.3,208,444);
p.frameBounds = [rect];


(lib.hero2_dress4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_dr4();
	this.instance.setTransform(-61.5,-221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61.5,-221.7,135,328);
p.frameBounds = [rect];


(lib.hero2_dress3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_dr3();
	this.instance.setTransform(-117.5,-190.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-117.5,-221.7,202,400.4);
p.frameBounds = [rect];


(lib.hero2_dress2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_dr2();
	this.instance.setTransform(-98.5,-193.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.5,-221.7,177,440.4);
p.frameBounds = [rect];


(lib.hero2_dress1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_dr1();
	this.instance.setTransform(-124.5,-198.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.5,-221.7,249,443.4);
p.frameBounds = [rect];


(lib.hero2_bottom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_bot3();
	this.instance.setTransform(-63.5,-192.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-221.7,114,181.4);
p.frameBounds = [rect];


(lib.hero2_bottom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_bot2();
	this.instance.setTransform(-62.5,-194.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62.5,-221.7,131,340.4);
p.frameBounds = [rect];


(lib.hero2_bottom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen2_bot1();
	this.instance.setTransform(-58.5,-194.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(0.4,-198.1,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-221.7,109,218.4);
p.frameBounds = [rect];


(lib.hero1_top6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_top6();
	this.instance.setTransform(-46.5,-67.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.5,-96.9,90,164.8);
p.frameBounds = [rect];


(lib.hero1_top5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_top5();
	this.instance.setTransform(-67.5,-66.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-96.9,132,164.8);
p.frameBounds = [rect];


(lib.hero1_top4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_top4();
	this.instance.setTransform(-90.5,-75.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90.5,-96.9,186,194.8);
p.frameBounds = [rect];


(lib.hero1_top3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_top3();
	this.instance.setTransform(-58.5,-68.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-96.9,126,171.8);
p.frameBounds = [rect];


(lib.hero1_top2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_top2();
	this.instance.setTransform(-67.5,-66.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-96.9,141,181.8);
p.frameBounds = [rect];


(lib.hero1_top1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_top1();
	this.instance.setTransform(-90.5,-75.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90.5,-96.9,181,193.8);
p.frameBounds = [rect];


(lib.hero1_bottom6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_bot6();
	this.instance.setTransform(-80.5,-74.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80.5,-96.9,133,292.8);
p.frameBounds = [rect];


(lib.hero1_bottom5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_bot5();
	this.instance.setTransform(-63.5,-74.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-96.9,116,155.8);
p.frameBounds = [rect];


(lib.hero1_bottom4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_bot4();
	this.instance.setTransform(-88.5,-75.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-88.5,-96.9,142,323.8);
p.frameBounds = [rect];


(lib.hero1_bottom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_bot3();
	this.instance.setTransform(-86.5,-75.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86.5,-96.9,138,317.8);
p.frameBounds = [rect];


(lib.hero1_bottom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_bot2();
	this.instance.setTransform(-86.5,-75.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86.5,-96.9,141,327.8);
p.frameBounds = [rect];


(lib.hero1_bottom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.zen1_bot1();
	this.instance.setTransform(-86.5,-75.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(-2.1,-73.3,1,1,0,0,0,39.1,23.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86.5,-96.9,142,319.8);
p.frameBounds = [rect];


(lib.headdress_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.457,0.457,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16,-16,32,32);
p.frameBounds = [rect];


(lib.hb3f = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.zenh26();
	this.instance.setTransform(161.8,249.7,1,1,0,1.2,-178.8,103,267);

	this.instance_1 = new lib.zenh26();
	this.instance_1.setTransform(71.8,255.6,1,1,0,5.5,-174.5,103,266.9);

	this.instance_2 = new lib.zenh26();
	this.instance_2.setTransform(125.8,255.6,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-9.7,-25.2,322.3,544);
p.frameBounds = [rect];


(lib.eyes2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.eye2();
	this.instance.setTransform(49.3,78.7,0.848,0.848,0,0,180,40.1,16.9);

	this.instance_1 = new lib.eye2();
	this.instance_1.setTransform(124.3,78.7,0.848,0.848,0,0,0,40.1,16.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-4.7,12.2,183,23.8);
p.frameBounds = [rect];


(lib.eyes1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.eye14();
	this.instance.setTransform(49.3,78.7,0.848,0.848,0,0,180,40.1,16.9);

	this.instance_1 = new lib.eye1();
	this.instance_1.setTransform(124.3,78.7,0.848,0.848,0,0,0,40.1,16.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,-0.8,178.2,34.1);
p.frameBounds = [rect];


(lib.earrings_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.457,0.457,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16,-16,32,32);
p.frameBounds = [rect];


(lib.dress_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_dress8();
	this.instance.setTransform(1,221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmDMuIiUywIFpnMIElAEIGhJOIk+RLg");
	this.shape.setTransform(4.8,81.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-3.4,346,443.9);
p.frameBounds = [rect];


(lib.dress_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_dress7();
	this.instance.setTransform(1.5,221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoLlqIFCo7IEigBIGzKoIk6SiIoSADg");
	this.shape.setTransform(6.3,89.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-142,-3.7,315,482.2);
p.frameBounds = [rect];


(lib.dress_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_dress6();
	this.instance.setTransform(1,221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsXI3ICZ2vIHCmuIGNACIGsGxICbWAIjkL+IykAcg");
	this.shape.setTransform(2.3,128.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.9,-3.3,158.5,264);
p.frameBounds = [rect];


(lib.dress_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_dress6();
	this.instance.setTransform(-0.5,221.8,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An7L5Iog8DIDUjVILqjWIJiOEIIXbFIpiEig");
	this.shape.setTransform(-5.9,98.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-111.1,-47.9,210.5,488.5);
p.frameBounds = [rect];


(lib.dress_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_dress5();
	this.instance.setTransform(0.5,221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AloNaIh8zIIFnn/IDcAAIFDGYIBDVDg");
	this.shape.setTransform(1.7,83.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-4,329,491.5);
p.frameBounds = [rect];


(lib.dress_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_dress5();
	this.instance.setTransform(-1.5,221.8,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AozRUMgHjgiMIBQiOINlkQIJwRZIIIYIIrbFMg");
	this.shape.setTransform(2.6,102.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-102.1,-46.8,210.1,448.3);
p.frameBounds = [rect];


(lib.dress_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_dress4();
	this.instance.setTransform(1.5,221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlVKgIiMtWIGEoSIC9AAIGCH9IisOUg");
	this.shape.setTransform(0.2,65.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-133,-5.7,273,474.1);
p.frameBounds = [rect];


(lib.dress_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_dress4();
	this.instance.setTransform(-1.5,221.7,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am7Q5IkK+pIDmjdIK2gCIHvGcIjHcDg");
	this.shape.setTransform(-6.6,105.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.6,-4.8,142.1,332.8);
p.frameBounds = [rect];


(lib.dress_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_dress3();
	this.instance.setTransform(0,221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Al4MzIh/zuIFNmMIDjABIG/IOIiaSAg");
	this.shape.setTransform(4.8,79.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-104.5,-4.7,217,482.2);
p.frameBounds = [rect];


(lib.dress_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_dress3();
	this.instance.setTransform(-1.5,221.7,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ak/OUIjJzdIGxpNIEFAAIFbHTIkQVag");
	this.shape.setTransform(-6,87.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-4.5,202,405);
p.frameBounds = [rect];


(lib.dress_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_dress2();
	this.instance.setTransform(1.5,221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkoKSIi5tQIFgn3ID/ACIFkILIjoNeg");
	this.shape.setTransform(2,65.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-93,-3.8,206,456.2);
p.frameBounds = [rect];


(lib.dress_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_dress2();
	this.instance.setTransform(-1.5,221.7,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap+A3IGOuMIGIAAIFVIgICSSEIxvAHg");
	this.shape.setTransform(-3.3,80.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-5,177,445.5);
p.frameBounds = [rect];


(lib.dress_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_dress1();
	this.instance.setTransform(1.5,221.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmHNlIhtzVIGWn7IDcAAIF3HQIiNUHg");
	this.shape.setTransform(-0.4,84.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98,-3.5,150,484);
p.frameBounds = [rect];


(lib.dress_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_dress1();
	this.instance.setTransform(-1.5,221.7,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoCjMIFxsaIFXgDIE9GLIilZDIqkAFg");
	this.shape.setTransform(-10.6,95.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-5.1,249,448.5);
p.frameBounds = [rect];


(lib.bracelet_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.457,0.457,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16,-16,32,32);
p.frameBounds = [rect];


(lib.bottom_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom6();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqKTHMAEugiYIEmlCICeACIFHE4IDcHjIiIcKg");
	this.shape.setTransform(-6.6,125.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77,-4.4,135.7,297.2);
p.frameBounds = [rect];


(lib.bottom_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom5();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApgMZIDR0fIFMlLIEJAAIGbMMIgGOXg");
	this.shape.setTransform(-3.2,76.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.1,-8.5,121.9,170.2);
p.frameBounds = [rect];


(lib.bottom_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom4();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqZSuMAFVghYIE7lCIC1AAIGBGfIBtDbIhadfg");
	this.shape.setTransform(-9.3,121.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-4.7,142.4,328.5);
p.frameBounds = [rect];


(lib.bottom_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom3();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqUS1MAEbghCIFClCIC8gCIFgENICwG+Ih/bYg");
	this.shape.setTransform(-7.5,119.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83,-3.6,141.6,321.4);
p.frameBounds = [rect];


(lib.bottom_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom3();
	this.instance.setTransform(-1,221.7,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AppO6IAGrTIDryrIG/ABIIjPZIgjOvg");
	this.shape.setTransform(6.6,93.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.2,-3.4,123.7,193.1);
p.frameBounds = [rect];


(lib.bottom_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom2();
	this.instance.setTransform(4,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqiTPMAF8gjBID1kkIFoAAIFrLgIhDdNg");
	this.shape.setTransform(-8.1,127.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.5,-3.2,141.9,331);
p.frameBounds = [rect];


(lib.bottom_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom2();
	this.instance.setTransform(-1,221.7,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am1PcIiMwoICBpQIEolOID9AAIHdNbIiZR6g");
	this.shape.setTransform(4.5,96.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.5,-4,131.9,344.4);
p.frameBounds = [rect];


(lib.bottom_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom1();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7S4MAEYgh/IElk0IC7AAIErEoIDUHfIiAbwg");
	this.shape.setTransform(-4.8,122.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83,-5.2,142,325);
p.frameBounds = [rect];


(lib.bottom_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom1();
	this.instance.setTransform(-1,221.7,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am4RDIiSv3IC4ttIEJlPIDpgBIGtMKIA+GvIh6Qqg");
	this.shape.setTransform(2.3,110.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.4,-2.9,117.6,227.7);
p.frameBounds = [rect];


(lib.body_check_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.body_check_1_mc();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.5,scaleY:0.5,alpha:0.121},0).to({scaleX:1,scaleY:1,alpha:1},8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-25,-25,50,50), new cjs.Rectangle(-28.1,-28.1,56.3,56.3), new cjs.Rectangle(-31.2,-31.2,62.5,62.5), new cjs.Rectangle(-34.3,-34.3,68.8,68.8), new cjs.Rectangle(-37.4,-37.4,75,75), new cjs.Rectangle(-40.6,-40.6,81.3,81.3), new cjs.Rectangle(-43.7,-43.7,87.5,87.5), new cjs.Rectangle(-46.8,-46.8,93.8,93.8), new cjs.Rectangle(-50,-50,100,100)];


(lib.animation_rubbing_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_rubbing_2_mc();
	this.instance.setTransform(0,25,0.8,0.8,-45,0,0,0,62.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:45},19).to({rotation:-45},20).wait(1));

	// bg
	this.instance_1 = new lib.animation_rubbing_1_mc();
	this.instance_1.cache(-92,-52,184,104);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect, new cjs.Rectangle(-90,-64.1,180,114.1), new cjs.Rectangle(-90,-66.5,180,116.6), new cjs.Rectangle(-90,-68.5,180,118.5), new cjs.Rectangle(-90,-69.7,180,119.8), new cjs.Rectangle(-90,-70.3,180,120.3), new cjs.Rectangle(-90,-70.2,180,120.3), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-68.2,180,118.2), rect=new cjs.Rectangle(-90,-66.1,180,116.2), rect, new cjs.Rectangle(-90,-68.1,180,118.2), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-70.2,180,120.3), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-69.7,180,119.8), new cjs.Rectangle(-90,-68.5,180,118.6), new cjs.Rectangle(-90,-66.6,180,116.7), new cjs.Rectangle(-90,-64.1,180,114.2), new cjs.Rectangle(-90,-61.3,180,111.4), new cjs.Rectangle(-90,-63.9,180,114), new cjs.Rectangle(-90,-66.3,180,116.4), new cjs.Rectangle(-90,-68.2,180,118.3), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-70.2,180,120.2), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-69.8,180,119.9), new cjs.Rectangle(-90,-68.8,180,118.8), new cjs.Rectangle(-90,-67.1,180,117.2), new cjs.Rectangle(-90,-64.9,180,115), new cjs.Rectangle(-90,-67.1,180,117.1), new cjs.Rectangle(-90,-68.7,180,118.8), new cjs.Rectangle(-90,-69.8,180,119.9), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-70.3,180,120.3), new cjs.Rectangle(-90,-69.6,180,119.6), new cjs.Rectangle(-90,-68.3,180,118.3), new cjs.Rectangle(-90,-66.5,180,116.5), new cjs.Rectangle(-90,-64.1,180,114.2), new cjs.Rectangle(-90,-61.3,180,111.4)];


(lib.anim3_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_66 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(66).call(this.frame_66).wait(1));

	// Layer 15
	this.instance = new lib.lipstic3();
	this.instance.setTransform(581.7,310.6,1,1,0,0,0,29.1,63.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-30,x:435.2,y:402.6},11).to({regX:29,scaleX:1,scaleY:1,rotation:-16.3,x:430,y:400.6},5).to({regX:29.1,rotation:-2.5,x:425,y:410.6},5).to({regY:63.8,rotation:30.1,x:417.8,y:402.6},12).to({scaleX:1,scaleY:1,rotation:13.3,x:423,y:421.8},7).to({regX:29.3,regY:63.9,scaleX:1,scaleY:1,rotation:-5.8,x:429.1,y:424.6},8).to({regX:29.2,rotation:-17.8,x:428.6,y:423.6},5).to({regX:29.1,scaleX:1,scaleY:1,rotation:-30,x:428.2,y:402.6},5).to({regX:29,rotation:-75,x:428.1,y:656.8},7).to({_off:true},1).wait(1));

	// hairbase1
	this.instance_1 = new lib.hf3_f();
	this.instance_1.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(67));

	// Layer 15
	this.instance_2 = new lib.lash1();
	this.instance_2.setTransform(365.6,242.4,1,1,0,0,180,34.1,15.1);

	this.instance_3 = new lib.lash1();
	this.instance_3.setTransform(478.1,242.4,1,1,0,0,0,34.1,15.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(67));

	// sle_head copy 4
	this.instance_4 = new lib.eyebr();
	this.instance_4.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(67));

	// Layer 8
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(67));

	// Layer 9
	this.instance_6 = new lib.linedeyes();
	this.instance_6.setTransform(422.6,247.7,1,1,0,0,0,98.8,16.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(67));

	// Layer 4
	this.instance_7 = new lib.lips66();
	this.instance_7.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11).to({_off:false},0).to({alpha:1},42).wait(14));

	// Layer 6
	this.instance_8 = new lib.lips1();
	this.instance_8.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(26).to({alpha:0.012},14).to({_off:true},1).wait(26));

	// Layer 3
	this.instance_9 = new lib.shadadd1();
	this.instance_9.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.instance_10 = new lib.shadadd1();
	this.instance_10.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.instance_11 = new lib.shad2();
	this.instance_11.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(67));

	// Layer 2
	this.instance_12 = new lib.rouge13();
	this.instance_12.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_12.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(67));

	// Layer 10
	this.instance_13 = new lib.rouge13();
	this.instance_13.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_13.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(67));

	// Bitmap 11
	this.instance_14 = new lib.face0();
	this.instance_14.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(67));

	// Layer 11
	this.instance_15 = new lib.mekebody_img();
	this.instance_15.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(67));

	// Symbol 66
	this.instance_16 = new lib.hb3f();
	this.instance_16.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(67));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(138.8,20.4,495.5,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(138.8,20.4,495.5,636.1), new cjs.Rectangle(138.8,20.4,495.5,665.6), new cjs.Rectangle(138.8,20.4,495.5,694.5), new cjs.Rectangle(138.8,20.4,495.5,611.6)];


(lib.anim3_24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 3
	this.instance = new lib.lipstic3();
	this.instance.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(11));

	// Layer 15
	this.instance_1 = new lib.lipstic3();
	this.instance_1.setTransform(576.4,638.8,1,1,-90,0,0,29.1,64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:63.9,rotation:0,x:581.7,y:310.6},11).wait(1));

	// hairbase1
	this.instance_2 = new lib.hf3_f();
	this.instance_2.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12));

	// Layer 15
	this.instance_3 = new lib.lash1();
	this.instance_3.setTransform(365.6,242.4,1,1,0,0,180,34.1,15.1);

	this.instance_4 = new lib.lash1();
	this.instance_4.setTransform(478.1,242.4,1,1,0,0,0,34.1,15.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(12));

	// sle_head copy 4
	this.instance_5 = new lib.eyebr();
	this.instance_5.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12));

	// Layer 8
	this.instance_6 = new lib.eyes1();
	this.instance_6.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12));

	// Layer 9
	this.instance_7 = new lib.linedeyes();
	this.instance_7.setTransform(422.6,247.7,1,1,0,0,0,98.8,16.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12));

	// Layer 6
	this.instance_8 = new lib.lips1();
	this.instance_8.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12));

	// Layer 3
	this.instance_9 = new lib.shadadd1();
	this.instance_9.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.instance_10 = new lib.shadadd1();
	this.instance_10.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.instance_11 = new lib.shad2();
	this.instance_11.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(12));

	// Layer 2
	this.instance_12 = new lib.rouge13();
	this.instance_12.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_12.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(12));

	// Layer 10
	this.instance_13 = new lib.rouge13();
	this.instance_13.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_13.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(12));

	// Bitmap 11
	this.instance_14 = new lib.face0();
	this.instance_14.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(12));

	// Layer 11
	this.instance_15 = new lib.mekebody_img();
	this.instance_15.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(12));

	// Symbol 66
	this.instance_16 = new lib.hb3f();
	this.instance_16.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(12));

	// Layer 5
	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).to({y:777.4},11).wait(1));

	// Layer 4
	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).to({y:777.4},11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,20.4,838.8,656.4);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,20.4,838.8,637.8), new cjs.Rectangle(-19.5,20.4,838.8,629.8), new cjs.Rectangle(-19.5,20.4,838.8,648.9), new cjs.Rectangle(-19.5,20.4,838.8,668), new cjs.Rectangle(-19.5,20.4,838.8,687.1), new cjs.Rectangle(-19.5,20.4,838.8,706.1), new cjs.Rectangle(-19.5,20.4,838.8,725.2), new cjs.Rectangle(-19.5,20.4,838.8,744.3), new cjs.Rectangle(-19.5,20.4,838.8,763.4), new cjs.Rectangle(-19.5,20.4,838.8,782.5), new cjs.Rectangle(-19.5,20.4,838.8,801.6)];


(lib.anim3_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 6
	this.instance = new lib.lasher();
	this.instance.setTransform(242.7,315.3,1,1,4,0,0,11.4,30.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:11.5,regY:30.6,rotation:106.7,x:271.5,y:214.4},9).to({scaleX:1,scaleY:1,rotation:93,x:265.3,y:210.1},4).to({rotation:109,x:260.7,y:207.1},3).to({scaleX:1,rotation:95.3,x:254.4,y:202.8},4).to({scaleX:1,scaleY:1,rotation:112,x:246.7,y:197.5},5).to({regY:30.4,scaleX:1,scaleY:1,rotation:98.6,x:239.2,y:192.3},5).to({regX:11.4,regY:30.5,scaleX:1,scaleY:1,rotation:115.3,x:231.4,y:187},5).to({regX:11.5,regY:30.4,scaleX:1,rotation:101.3,x:226.8,y:183.9},3).to({regX:11.4,regY:30.5,scaleX:1,scaleY:1,rotation:118,x:219,y:178.4},5).to({regY:30.8,rotation:94,x:242.7,y:625.4},10).wait(1));

	// hairbase1
	this.instance_1 = new lib.hf3_f();
	this.instance_1.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(54));

	// Layer 16 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_1 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_2 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_3 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_4 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_5 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_6 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_7 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_8 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_9 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_10 = new cjs.Graphics().p("AWVZ5IAA0nIAPAAIAAiiISKAAIAAXJg");
	var mask_graphics_11 = new cjs.Graphics().p("AV5Z5IAA0nIAPAAIAAiiISmAAIAAXJg");
	var mask_graphics_12 = new cjs.Graphics().p("AVcZ5IAA0nIAQAAIAAiiITCAAIAAXJg");
	var mask_graphics_13 = new cjs.Graphics().p("AVAZ5IAA0nIAQAAIAAiiITeAAIAAXJg");
	var mask_graphics_14 = new cjs.Graphics().p("AUjZ5IAA0nIARAAIAAiiIT6AAIAAXJg");
	var mask_graphics_15 = new cjs.Graphics().p("AUGZ5IAA0nIARAAIAAiiIUXAAIAAXJg");
	var mask_graphics_16 = new cjs.Graphics().p("ATqZ5IAA0nIARAAIAAiiIUzAAIAAXJg");
	var mask_graphics_17 = new cjs.Graphics().p("ATNZ5IAA0nIASAAIAAiiIVPAAIAAXJg");
	var mask_graphics_18 = new cjs.Graphics().p("ASxZ5IAA0nIASAAIAAiiIVrAAIAAXJg");
	var mask_graphics_19 = new cjs.Graphics().p("ASUZ5IAA0nIATAAIAAiiIWHAAIAAXJg");
	var mask_graphics_20 = new cjs.Graphics().p("AR4Z5IAA0nIATAAIAAiiIWjAAIAAXJg");
	var mask_graphics_21 = new cjs.Graphics().p("ARbZ5IAA0nIATAAIAAiiIXAAAIAAXJg");
	var mask_graphics_22 = new cjs.Graphics().p("AQ/Z5IAA0nIATAAIAAiiIXcAAIAAXJg");
	var mask_graphics_23 = new cjs.Graphics().p("AQiZ5IAA0nIAUAAIAAiiIX4AAIAAXJg");
	var mask_graphics_24 = new cjs.Graphics().p("AQGZ5IAA0nIAUAAIAAiiIYUAAIAAXJg");
	var mask_graphics_25 = new cjs.Graphics().p("APpZ5IAA0nIAVAAIAAiiIYwAAIAAXJg");
	var mask_graphics_26 = new cjs.Graphics().p("APMZ5IAA0nIAVAAIAAiiIZNAAIAAXJg");
	var mask_graphics_27 = new cjs.Graphics().p("AOwZ5IAA0nIAVAAIAAiiIZpAAIAAXJg");
	var mask_graphics_28 = new cjs.Graphics().p("AOTZ5IAA0nIAWAAIAAiiIaFAAIAAXJg");
	var mask_graphics_29 = new cjs.Graphics().p("AN3Z5IAA0nIAWAAIAAiiIahAAIAAXJg");
	var mask_graphics_30 = new cjs.Graphics().p("ANaZ5IAA0nIAXAAIAAiiIa9AAIAAXJg");
	var mask_graphics_31 = new cjs.Graphics().p("AM+Z5IAA0nIAXAAIAAiiIbZAAIAAXJg");
	var mask_graphics_32 = new cjs.Graphics().p("AMhZ5IAA0nIAXAAIAAiiIb2AAIAAXJg");
	var mask_graphics_33 = new cjs.Graphics().p("AMFZ5IAA0nIAXAAIAAiiIcSAAIAAXJg");
	var mask_graphics_34 = new cjs.Graphics().p("ALoZ5IAA0nIAYAAIAAiiIcuAAIAAXJg");
	var mask_graphics_35 = new cjs.Graphics().p("ALMZ5IAA0nIAYAAIAAiiIdKAAIAAXJg");
	var mask_graphics_36 = new cjs.Graphics().p("AKvZ5IAA0nIAZAAIAAiiIdmAAIAAXJg");
	var mask_graphics_37 = new cjs.Graphics().p("AKSZ5IAA0nIAZAAIAAiiIeDAAIAAXJg");
	var mask_graphics_38 = new cjs.Graphics().p("AJ2Z5IAA0nIAZAAIAAiiIefAAIAAXJg");
	var mask_graphics_39 = new cjs.Graphics().p("AJZZ5IAA0nIAaAAIAAiiIe7AAIAAXJg");
	var mask_graphics_40 = new cjs.Graphics().p("AI9Z5IAA0nIAaAAIAAiiIfXAAIAAXJg");
	var mask_graphics_41 = new cjs.Graphics().p("AIgZ5IAA0nIAbAAIAAiiIfzAAIAAXJg");
	var mask_graphics_42 = new cjs.Graphics().p("AIEZ5IAA0nIAbAAIAAiiMAgPAAAIAAXJg");
	var mask_graphics_43 = new cjs.Graphics().p("AHnZ5IAA0nIAbAAIAAiiMAgsAAAIAAXJg");
	var mask_graphics_44 = new cjs.Graphics().p("AHnZ5IAA0nIAbAAIAAiiMAgsAAAIAAXJg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_1,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_2,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_3,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_4,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_5,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_6,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_7,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_8,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_9,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_10,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_11,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_12,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_13,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_14,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_15,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_16,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_17,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_18,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_19,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_20,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_21,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_22,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_23,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_24,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_25,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_26,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_27,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_28,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_29,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_30,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_31,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_32,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_33,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_34,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_35,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_36,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_37,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_38,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_39,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_40,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_41,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_42,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_43,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_44,x:260.7,y:165.7}).wait(10));

	// Layer 15
	this.instance_2 = new lib.lash1();
	this.instance_2.setTransform(365.6,242.4,1,1,0,0,180,34.1,15.1);

	this.instance_3 = new lib.lash1();
	this.instance_3.setTransform(478.1,242.4,1,1,0,0,0,34.1,15.1);

	this.instance_2.mask = this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(54));

	// sle_head copy 4
	this.instance_4 = new lib.eyebr();
	this.instance_4.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(54));

	// Layer 8
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(54));

	// Layer 9
	this.instance_6 = new lib.linedeyes();
	this.instance_6.setTransform(422.6,247.7,1,1,0,0,0,98.8,16.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(54));

	// Layer 6
	this.instance_7 = new lib.lips1();
	this.instance_7.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(54));

	// Layer 3
	this.instance_8 = new lib.shadadd1();
	this.instance_8.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.instance_9 = new lib.shadadd1();
	this.instance_9.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.instance_10 = new lib.shad2();
	this.instance_10.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(54));

	// Layer 2
	this.instance_11 = new lib.rouge13();
	this.instance_11.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_11.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(54));

	// Layer 10
	this.instance_12 = new lib.rouge13();
	this.instance_12.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_12.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(54));

	// Bitmap 11
	this.instance_13 = new lib.face0();
	this.instance_13.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(54));

	// Layer 11
	this.instance_14 = new lib.mekebody_img();
	this.instance_14.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(54));

	// Symbol 66
	this.instance_15 = new lib.hb3f();
	this.instance_15.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(54));

	// Layer 4
	this.instance_16 = new lib.lipstic3();
	this.instance_16.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,20.4,838.8,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,20.4,838.8,627.3)];


(lib.anim3_22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 6
	this.instance = new lib.lasher();
	this.instance.setTransform(584.2,283,1,1,0,0,0,11.5,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:30.5,rotation:-105,x:566.8,y:226.9},9).to({regY:30.6,scaleX:1,scaleY:1,rotation:-86.3,x:573.8,y:229.8},4).to({scaleX:1,scaleY:1,rotation:-97.5,x:580.6,y:232.9},4).to({regX:11.4,scaleX:1,rotation:-78.8,x:587.3,y:236},4).to({regX:11.5,scaleX:1,rotation:-90.3,x:594.2,y:238.9},4).to({scaleX:1,scaleY:1,rotation:-70,x:599.7,y:253},5).to({rotation:-80.7,x:604.1,y:264.2},4).to({regY:30.5,rotation:-61.5,x:608.3,y:275.4},4).to({scaleX:1,scaleY:1,rotation:-71,x:613.9,y:289.5},5).to({regX:11.4,regY:30.8,rotation:4,x:242.7,y:315.3},10).wait(1));

	// hairbase1
	this.instance_1 = new lib.hf3_f();
	this.instance_1.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(54));

	// Layer 16 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_1 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_2 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_3 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_4 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_5 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_6 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_7 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_8 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_9 = new cjs.Graphics().p("AdaZ5IAA0nIAEAAIAAiiIEoAAIAAXJg");
	var mask_graphics_10 = new cjs.Graphics().p("AdOZ5IAA0nIAEAAIAAiiIFAAAIAAXJg");
	var mask_graphics_11 = new cjs.Graphics().p("AdBZ5IAA0nIAFAAIAAiiIFZAAIAAXJg");
	var mask_graphics_12 = new cjs.Graphics().p("Ac1Z5IAA0nIAEAAIAAiiIFyAAIAAXJg");
	var mask_graphics_13 = new cjs.Graphics().p("AcoZ5IAA0nIAFAAIAAiiIGLAAIAAXJg");
	var mask_graphics_14 = new cjs.Graphics().p("AccZ5IAA0nIAFAAIAAiiIGjAAIAAXJg");
	var mask_graphics_15 = new cjs.Graphics().p("AcPZ5IAA0nIAGAAIAAiiIG8AAIAAXJg");
	var mask_graphics_16 = new cjs.Graphics().p("AcDZ5IAA0nIAGAAIAAiiIHUAAIAAXJg");
	var mask_graphics_17 = new cjs.Graphics().p("Ab2Z5IAA0nIAHAAIAAiiIHtAAIAAXJg");
	var mask_graphics_18 = new cjs.Graphics().p("AbqZ5IAA0nIAGAAIAAiiIIGAAIAAXJg");
	var mask_graphics_19 = new cjs.Graphics().p("AbdZ5IAA0nIAHAAIAAiiIIfAAIAAXJg");
	var mask_graphics_20 = new cjs.Graphics().p("AbRZ5IAA0nIAHAAIAAiiII3AAIAAXJg");
	var mask_graphics_21 = new cjs.Graphics().p("AbEZ5IAA0nIAIAAIAAiiIJQAAIAAXJg");
	var mask_graphics_22 = new cjs.Graphics().p("Aa4Z5IAA0nIAIAAIAAiiIJoAAIAAXJg");
	var mask_graphics_23 = new cjs.Graphics().p("AarZ5IAA0nIAJAAIAAiiIKBAAIAAXJg");
	var mask_graphics_24 = new cjs.Graphics().p("AafZ5IAA0nIAJAAIAAiiIKZAAIAAXJg");
	var mask_graphics_25 = new cjs.Graphics().p("AaSZ5IAA0nIAJAAIAAiiIKzAAIAAXJg");
	var mask_graphics_26 = new cjs.Graphics().p("AaGZ5IAA0nIAJAAIAAiiILLAAIAAXJg");
	var mask_graphics_27 = new cjs.Graphics().p("AZ5Z5IAA0nIAKAAIAAiiILkAAIAAXJg");
	var mask_graphics_28 = new cjs.Graphics().p("AZtZ5IAA0nIAKAAIAAiiIL8AAIAAXJg");
	var mask_graphics_29 = new cjs.Graphics().p("AZhZ5IAA0nIAKAAIAAiiIMVAAIAAXJg");
	var mask_graphics_30 = new cjs.Graphics().p("AZUZ5IAA0nIALAAIAAiiIMtAAIAAXJg");
	var mask_graphics_31 = new cjs.Graphics().p("AZIZ5IAA0nIAKAAIAAiiINHAAIAAXJg");
	var mask_graphics_32 = new cjs.Graphics().p("AY7Z5IAA0nIALAAIAAiiINfAAIAAXJg");
	var mask_graphics_33 = new cjs.Graphics().p("AYvZ5IAA0nIALAAIAAiiIN4AAIAAXJg");
	var mask_graphics_34 = new cjs.Graphics().p("AYiZ5IAA0nIAMAAIAAiiIOQAAIAAXJg");
	var mask_graphics_35 = new cjs.Graphics().p("AYWZ5IAA0nIAMAAIAAiiIOpAAIAAXJg");
	var mask_graphics_36 = new cjs.Graphics().p("AYJZ5IAA0nIANAAIAAiiIPBAAIAAXJg");
	var mask_graphics_37 = new cjs.Graphics().p("AX9Z5IAA0nIANAAIAAiiIPaAAIAAXJg");
	var mask_graphics_38 = new cjs.Graphics().p("AXwZ5IAA0nIANAAIAAiiIPzAAIAAXJg");
	var mask_graphics_39 = new cjs.Graphics().p("AXkZ5IAA0nIANAAIAAiiIQMAAIAAXJg");
	var mask_graphics_40 = new cjs.Graphics().p("AXXZ5IAA0nIAOAAIAAiiIQkAAIAAXJg");
	var mask_graphics_41 = new cjs.Graphics().p("AXLZ5IAA0nIAOAAIAAiiIQ9AAIAAXJg");
	var mask_graphics_42 = new cjs.Graphics().p("AW+Z5IAA0nIAPAAIAAiiIRVAAIAAXJg");
	var mask_graphics_43 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");
	var mask_graphics_44 = new cjs.Graphics().p("AWyZ5IAA0nIAOAAIAAiiIRuAAIAAXJg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_1,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_2,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_3,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_4,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_5,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_6,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_7,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_8,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_9,x:218.3,y:165.7}).wait(1).to({graphics:mask_graphics_10,x:219.5,y:165.7}).wait(1).to({graphics:mask_graphics_11,x:220.7,y:165.7}).wait(1).to({graphics:mask_graphics_12,x:222,y:165.7}).wait(1).to({graphics:mask_graphics_13,x:223.2,y:165.7}).wait(1).to({graphics:mask_graphics_14,x:224.5,y:165.7}).wait(1).to({graphics:mask_graphics_15,x:225.7,y:165.7}).wait(1).to({graphics:mask_graphics_16,x:227,y:165.7}).wait(1).to({graphics:mask_graphics_17,x:228.2,y:165.7}).wait(1).to({graphics:mask_graphics_18,x:229.5,y:165.7}).wait(1).to({graphics:mask_graphics_19,x:230.7,y:165.7}).wait(1).to({graphics:mask_graphics_20,x:232,y:165.7}).wait(1).to({graphics:mask_graphics_21,x:233.2,y:165.7}).wait(1).to({graphics:mask_graphics_22,x:234.5,y:165.7}).wait(1).to({graphics:mask_graphics_23,x:235.7,y:165.7}).wait(1).to({graphics:mask_graphics_24,x:237,y:165.7}).wait(1).to({graphics:mask_graphics_25,x:238.2,y:165.7}).wait(1).to({graphics:mask_graphics_26,x:239.5,y:165.7}).wait(1).to({graphics:mask_graphics_27,x:240.7,y:165.7}).wait(1).to({graphics:mask_graphics_28,x:242,y:165.7}).wait(1).to({graphics:mask_graphics_29,x:243.2,y:165.7}).wait(1).to({graphics:mask_graphics_30,x:244.5,y:165.7}).wait(1).to({graphics:mask_graphics_31,x:245.7,y:165.7}).wait(1).to({graphics:mask_graphics_32,x:247,y:165.7}).wait(1).to({graphics:mask_graphics_33,x:248.2,y:165.7}).wait(1).to({graphics:mask_graphics_34,x:249.5,y:165.7}).wait(1).to({graphics:mask_graphics_35,x:250.7,y:165.7}).wait(1).to({graphics:mask_graphics_36,x:252,y:165.7}).wait(1).to({graphics:mask_graphics_37,x:253.2,y:165.7}).wait(1).to({graphics:mask_graphics_38,x:254.5,y:165.7}).wait(1).to({graphics:mask_graphics_39,x:255.7,y:165.7}).wait(1).to({graphics:mask_graphics_40,x:257,y:165.7}).wait(1).to({graphics:mask_graphics_41,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_42,x:259.4,y:165.7}).wait(1).to({graphics:mask_graphics_43,x:260.7,y:165.7}).wait(1).to({graphics:mask_graphics_44,x:260.7,y:165.7}).wait(10));

	// Layer 15
	this.instance_2 = new lib.lash1();
	this.instance_2.setTransform(365.6,242.4,1,1,0,0,180,34.1,15.1);

	this.instance_3 = new lib.lash1();
	this.instance_3.setTransform(478.1,242.4,1,1,0,0,0,34.1,15.1);

	this.instance_2.mask = this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(54));

	// sle_head copy 4
	this.instance_4 = new lib.eyebr();
	this.instance_4.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(54));

	// Layer 8
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(54));

	// Layer 9
	this.instance_6 = new lib.linedeyes();
	this.instance_6.setTransform(422.6,247.7,1,1,0,0,0,98.8,16.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(54));

	// Layer 6
	this.instance_7 = new lib.lips1();
	this.instance_7.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(54));

	// Layer 3
	this.instance_8 = new lib.shadadd1();
	this.instance_8.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.instance_9 = new lib.shadadd1();
	this.instance_9.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.instance_10 = new lib.shad2();
	this.instance_10.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(54));

	// Layer 2
	this.instance_11 = new lib.rouge13();
	this.instance_11.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_11.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(54));

	// Layer 10
	this.instance_12 = new lib.rouge13();
	this.instance_12.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_12.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(54));

	// Bitmap 11
	this.instance_13 = new lib.face0();
	this.instance_13.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(54));

	// Layer 11
	this.instance_14 = new lib.mekebody_img();
	this.instance_14.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(54));

	// Symbol 66
	this.instance_15 = new lib.hb3f();
	this.instance_15.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(54));

	// Layer 4
	this.instance_16 = new lib.lipstic3();
	this.instance_16.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,20.4,838.8,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim3_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 3
	this.instance = new lib.lasher();
	this.instance.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(11));

	// Layer 6
	this.instance_1 = new lib.lasher();
	this.instance_1.setTransform(561.9,779.1,1,1,0,0,0,11.5,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:584.2,y:283},11).wait(1));

	// hairbase1
	this.instance_2 = new lib.hf3_f();
	this.instance_2.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12));

	// sle_head copy 4
	this.instance_3 = new lib.eyebr();
	this.instance_3.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12));

	// Layer 8
	this.instance_4 = new lib.eyes1();
	this.instance_4.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12));

	// Layer 9
	this.instance_5 = new lib.linedeyes();
	this.instance_5.setTransform(422.6,247.7,1,1,0,0,0,98.8,16.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12));

	// Layer 6
	this.instance_6 = new lib.lips1();
	this.instance_6.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12));

	// Layer 3
	this.instance_7 = new lib.shadadd1();
	this.instance_7.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.instance_8 = new lib.shadadd1();
	this.instance_8.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.instance_9 = new lib.shad2();
	this.instance_9.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(12));

	// Layer 2
	this.instance_10 = new lib.rouge13();
	this.instance_10.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_10.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(12));

	// Layer 10
	this.instance_11 = new lib.rouge13();
	this.instance_11.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_11.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(12));

	// Bitmap 11
	this.instance_12 = new lib.face0();
	this.instance_12.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(12));

	// Layer 11
	this.instance_13 = new lib.mekebody_img();
	this.instance_13.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(12));

	// Symbol 66
	this.instance_14 = new lib.hb3f();
	this.instance_14.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(12));

	// Layer 12
	this.instance_15 = new lib.lipstic3();
	this.instance_15.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_16 = new lib.shelf2();
	this.instance_16.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,20.4,838.8,789.6);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,20.4,838.8,744.5), new cjs.Rectangle(-19.5,20.4,838.8,699.4), new cjs.Rectangle(-19.5,20.4,838.8,654.3), rect=new cjs.Rectangle(-19.5,20.4,838.8,611.6), rect, rect, rect, rect, rect, rect, rect];


(lib.anim3_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_45 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(45).call(this.frame_45).wait(1));

	// Layer 5
	this.instance = new lib.eyeliner();
	this.instance.setTransform(575.4,265.9,1,1,0,0,0,9,119.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-15,x:475,y:372.1},12).to({scaleX:1,scaleY:1,rotation:-22.8,x:512.6,y:366.3},6).to({rotation:-31.9,x:541.2,y:348.5},7).to({scaleX:1,scaleY:1,rotation:-45,x:602.8,y:323.1},10).to({rotation:-90,x:547.4,y:612.2},9).to({_off:true},1).wait(1));

	// hairbase1
	this.instance_1 = new lib.hf3_f();
	this.instance_1.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(46));

	// sle_head copy 4
	this.instance_2 = new lib.eyebr();
	this.instance_2.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(46));

	// Layer 7 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_1 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_2 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_3 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_4 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_5 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_6 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_7 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_8 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_9 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_10 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_11 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_12 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_13 = new cjs.Graphics().p("AO0YYIAAzFIAQAAIAAiWITjAAIAAVbg");
	var mask_graphics_14 = new cjs.Graphics().p("AOiYYIAAzFIARAAIAAiWIUGAAIAAVbg");
	var mask_graphics_15 = new cjs.Graphics().p("AOQYYIAAzFIARAAIAAiWIUqAAIAAVbg");
	var mask_graphics_16 = new cjs.Graphics().p("AN+YYIAAzFIASAAIAAiWIVNAAIAAVbg");
	var mask_graphics_17 = new cjs.Graphics().p("ANsYYIAAzFIASAAIAAiWIVwAAIAAVbg");
	var mask_graphics_18 = new cjs.Graphics().p("ANaYYIAAzFIATAAIAAiWIWTAAIAAVbg");
	var mask_graphics_19 = new cjs.Graphics().p("ANIYYIAAzFIATAAIAAiWIW3AAIAAVbg");
	var mask_graphics_20 = new cjs.Graphics().p("AM2YYIAAzFIAUAAIAAiWIXaAAIAAVbg");
	var mask_graphics_21 = new cjs.Graphics().p("AMkYYIAAzFIAUAAIAAiWIX+AAIAAVbg");
	var mask_graphics_22 = new cjs.Graphics().p("AMSYYIAAzFIAVAAIAAiWIYhAAIAAVbg");
	var mask_graphics_23 = new cjs.Graphics().p("AMAYYIAAzFIAVAAIAAiWIZFAAIAAVbg");
	var mask_graphics_24 = new cjs.Graphics().p("ALvYYIAAzFIAVAAIAAiWIZoAAIAAVbg");
	var mask_graphics_25 = new cjs.Graphics().p("ALdYYIAAzFIAVAAIAAiWIaMAAIAAVbg");
	var mask_graphics_26 = new cjs.Graphics().p("ALLYYIAAzFIAWAAIAAiWIavAAIAAVbg");
	var mask_graphics_27 = new cjs.Graphics().p("AK5YYIAAzFIAWAAIAAiWIbTAAIAAVbg");
	var mask_graphics_28 = new cjs.Graphics().p("AKnYYIAAzFIAXAAIAAiWIb2AAIAAVbg");
	var mask_graphics_29 = new cjs.Graphics().p("AKVYYIAAzFIAYAAIAAiWIcZAAIAAVbg");
	var mask_graphics_30 = new cjs.Graphics().p("AKDYYIAAzFIAYAAIAAiWIc9AAIAAVbg");
	var mask_graphics_31 = new cjs.Graphics().p("AJxYYIAAzFIAZAAIAAiWIdfAAIAAVbg");
	var mask_graphics_32 = new cjs.Graphics().p("AJfYYIAAzFIAZAAIAAiWIeDAAIAAVbg");
	var mask_graphics_33 = new cjs.Graphics().p("AJNYYIAAzFIAaAAIAAiWIemAAIAAVbg");
	var mask_graphics_34 = new cjs.Graphics().p("AI7YYIAAzFIAaAAIAAiWIfKAAIAAVbg");
	var mask_graphics_35 = new cjs.Graphics().p("AIpYYIAAzFIAbAAIAAiWIftAAIAAVbg");
	var mask_graphics_36 = new cjs.Graphics().p("AIpYYIAAzFIAbAAIAAiWIftAAIAAVbg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_1,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_2,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_3,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_4,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_5,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_6,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_7,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_8,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_9,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_10,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_11,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_12,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_13,x:221.5,y:156}).wait(1).to({graphics:mask_graphics_14,x:223.3,y:156}).wait(1).to({graphics:mask_graphics_15,x:225.1,y:156}).wait(1).to({graphics:mask_graphics_16,x:226.9,y:156}).wait(1).to({graphics:mask_graphics_17,x:228.7,y:156}).wait(1).to({graphics:mask_graphics_18,x:230.5,y:156}).wait(1).to({graphics:mask_graphics_19,x:232.3,y:156}).wait(1).to({graphics:mask_graphics_20,x:234.1,y:156}).wait(1).to({graphics:mask_graphics_21,x:235.9,y:156}).wait(1).to({graphics:mask_graphics_22,x:237.7,y:156}).wait(1).to({graphics:mask_graphics_23,x:239.5,y:156}).wait(1).to({graphics:mask_graphics_24,x:241.2,y:156}).wait(1).to({graphics:mask_graphics_25,x:243,y:156}).wait(1).to({graphics:mask_graphics_26,x:244.8,y:156}).wait(1).to({graphics:mask_graphics_27,x:246.6,y:156}).wait(1).to({graphics:mask_graphics_28,x:248.4,y:156}).wait(1).to({graphics:mask_graphics_29,x:250.2,y:156}).wait(1).to({graphics:mask_graphics_30,x:252,y:156}).wait(1).to({graphics:mask_graphics_31,x:253.8,y:156}).wait(1).to({graphics:mask_graphics_32,x:255.6,y:156}).wait(1).to({graphics:mask_graphics_33,x:257.4,y:156}).wait(1).to({graphics:mask_graphics_34,x:259.2,y:156}).wait(1).to({graphics:mask_graphics_35,x:261,y:156}).wait(1).to({graphics:mask_graphics_36,x:261,y:156}).wait(8).to({graphics:null,x:0,y:0}).wait(2));

	// Layer 4
	this.instance_3 = new lib.lineradd1();
	this.instance_3.setTransform(419.4,247.7,1,1,0,0,0,101.5,15.5);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},44).wait(2));

	// Layer 8
	this.instance_4 = new lib.eyes2();
	this.instance_4.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_5}]},44).wait(2));

	// Layer 9
	this.instance_6 = new lib.linedeyes();
	this.instance_6.setTransform(422.6,247.7,1,1,0,0,0,98.8,16.4);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(44).to({_off:false},0).wait(2));

	// Layer 6
	this.instance_7 = new lib.lips1();
	this.instance_7.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(46));

	// Layer 3
	this.instance_8 = new lib.shadadd1();
	this.instance_8.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.instance_9 = new lib.shadadd1();
	this.instance_9.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.instance_10 = new lib.shad2();
	this.instance_10.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(46));

	// Layer 2
	this.instance_11 = new lib.rouge13();
	this.instance_11.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_11.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(46));

	// Layer 10
	this.instance_12 = new lib.rouge13();
	this.instance_12.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_12.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(46));

	// Bitmap 11
	this.instance_13 = new lib.face0();
	this.instance_13.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(46));

	// Layer 11
	this.instance_14 = new lib.mekebody_img();
	this.instance_14.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(46));

	// Symbol 66
	this.instance_15 = new lib.hb3f();
	this.instance_15.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(46));

	// Layer 12
	this.instance_16 = new lib.lipstic3();
	this.instance_16.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_17 = new lib.lasher();
	this.instance_17.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(46));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,20.4,838.8,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim3_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_45 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(45).call(this.frame_45).wait(1));

	// Layer 5
	this.instance = new lib.eyeliner();
	this.instance.setTransform(575.4,265.9,1,1,0,0,0,9,119.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:30,x:334.2,y:359.1},12).to({regX:9.1,scaleX:1,scaleY:1,rotation:29.9,x:299.1,y:352.5},13).to({regX:9,scaleX:1,scaleY:1,rotation:30,x:280.5,y:334.1},10).to({rotation:0,x:575.4,y:265.9},10).wait(1));

	// hairbase1
	this.instance_1 = new lib.hf3_f();
	this.instance_1.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(46));

	// sle_head copy 4
	this.instance_2 = new lib.eyebr();
	this.instance_2.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(46));

	// Layer 7 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_1 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_2 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_3 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_4 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_5 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_6 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_7 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_8 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_9 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_10 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_11 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_12 = new cjs.Graphics().p("AciYYIAAzFIAFAAIAAiWIFuAAIAAVbg");
	var mask_graphics_13 = new cjs.Graphics().p("Ab1YYIAAzFIAFAAIAAiWIGbAAIAAVbg");
	var mask_graphics_14 = new cjs.Graphics().p("AbIYYIAAzFIAFAAIAAiWIHIAAIAAVbg");
	var mask_graphics_15 = new cjs.Graphics().p("AaaYYIAAzFIAHAAIAAiWIH0AAIAAVbg");
	var mask_graphics_16 = new cjs.Graphics().p("AZtYYIAAzFIAHAAIAAiWIIhAAIAAVbg");
	var mask_graphics_17 = new cjs.Graphics().p("AZAYYIAAzFIAHAAIAAiWIJOAAIAAVbg");
	var mask_graphics_18 = new cjs.Graphics().p("AYSYYIAAzFIAJAAIAAiWIJ6AAIAAVbg");
	var mask_graphics_19 = new cjs.Graphics().p("AXyYYIAAzFIAIAAIAAiWIKbAAIAAVbg");
	var mask_graphics_20 = new cjs.Graphics().p("AXRYYIAAzFIAJAAIAAiWIK7AAIAAVbg");
	var mask_graphics_21 = new cjs.Graphics().p("AWwYYIAAzFIAJAAIAAiWILcAAIAAVbg");
	var mask_graphics_22 = new cjs.Graphics().p("AWPYYIAAzFIAKAAIAAiWIL8AAIAAVbg");
	var mask_graphics_23 = new cjs.Graphics().p("AVuYYIAAzFIALAAIAAiWIMcAAIAAVbg");
	var mask_graphics_24 = new cjs.Graphics().p("AVOYYIAAzFIAKAAIAAiWIM9AAIAAVbg");
	var mask_graphics_25 = new cjs.Graphics().p("AUtYYIAAzFIALAAIAAiWINdAAIAAVbg");
	var mask_graphics_26 = new cjs.Graphics().p("AUbYYIAAzFIALAAIAAiWINvAAIAAVbg");
	var mask_graphics_27 = new cjs.Graphics().p("AUJYYIAAzFIAMAAIAAiWIOAAAIAAVbg");
	var mask_graphics_28 = new cjs.Graphics().p("AT3YYIAAzFIAMAAIAAiWIOSAAIAAVbg");
	var mask_graphics_29 = new cjs.Graphics().p("ATmYYIAAzFIAMAAIAAiWIOjAAIAAVbg");
	var mask_graphics_30 = new cjs.Graphics().p("ATUYYIAAzFIAMAAIAAiWIO1AAIAAVbg");
	var mask_graphics_31 = new cjs.Graphics().p("ASeYYIAAzFIANAAIAAiWIPqAAIAAVbg");
	var mask_graphics_32 = new cjs.Graphics().p("ARoYYIAAzFIANAAIAAiWIQgAAIAAVbg");
	var mask_graphics_33 = new cjs.Graphics().p("AQyYYIAAzFIAOAAIAAiWIRVAAIAAVbg");
	var mask_graphics_34 = new cjs.Graphics().p("AP8YYIAAzFIAPAAIAAiWISKAAIAAVbg");
	var mask_graphics_35 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");
	var mask_graphics_36 = new cjs.Graphics().p("APGYYIAAzFIAQAAIAAiWIS/AAIAAVbg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_1,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_2,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_3,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_4,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_5,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_6,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_7,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_8,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_9,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_10,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_11,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_12,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_13,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_14,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_15,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_16,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_17,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_18,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_19,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_20,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_21,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_22,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_23,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_24,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_25,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_26,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_27,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_28,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_29,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_30,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_31,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_32,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_33,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_34,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_35,x:219.7,y:156}).wait(1).to({graphics:mask_graphics_36,x:219.7,y:156}).wait(10));

	// Layer 4
	this.instance_3 = new lib.lineradd1();
	this.instance_3.setTransform(419.4,247.7,1,1,0,0,0,101.5,15.5);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(46));

	// Layer 8
	this.instance_4 = new lib.eyes1();
	this.instance_4.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.instance_5 = new lib.eyes2();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_5}]},3).wait(43));

	// Layer 6
	this.instance_6 = new lib.lips1();
	this.instance_6.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(46));

	// Layer 3
	this.instance_7 = new lib.shadadd1();
	this.instance_7.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.instance_8 = new lib.shadadd1();
	this.instance_8.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.instance_9 = new lib.shad2();
	this.instance_9.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(46));

	// Layer 2
	this.instance_10 = new lib.rouge13();
	this.instance_10.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_10.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(46));

	// Layer 10
	this.instance_11 = new lib.rouge13();
	this.instance_11.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_11.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(46));

	// Bitmap 11
	this.instance_12 = new lib.face0();
	this.instance_12.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(46));

	// Layer 11
	this.instance_13 = new lib.mekebody_img();
	this.instance_13.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(46));

	// Symbol 66
	this.instance_14 = new lib.hb3f();
	this.instance_14.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(46));

	// Layer 9
	this.instance_15 = new lib.lipstic3();
	this.instance_15.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_16 = new lib.lasher();
	this.instance_16.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(46));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,20.4,838.8,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim3_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 3
	this.instance = new lib.eyeliner();
	this.instance.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(11));

	// Layer 5
	this.instance_1 = new lib.eyeliner();
	this.instance_1.setTransform(530.8,635.2,1,1,90,0,0,9,119.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:0,x:575.4,y:265.9},11).wait(1));

	// hairbase1
	this.instance_2 = new lib.hf3_f();
	this.instance_2.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12));

	// sle_head copy 4
	this.instance_3 = new lib.eyebr();
	this.instance_3.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12));

	// Layer 8
	this.instance_4 = new lib.eyes1();
	this.instance_4.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12));

	// Layer 6
	this.instance_5 = new lib.lips1();
	this.instance_5.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12));

	// Layer 3
	this.instance_6 = new lib.shadadd1();
	this.instance_6.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.instance_7 = new lib.shadadd1();
	this.instance_7.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.instance_8 = new lib.shad2();
	this.instance_8.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(12));

	// Layer 2
	this.instance_9 = new lib.rouge13();
	this.instance_9.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_9.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(12));

	// Layer 10
	this.instance_10 = new lib.rouge13();
	this.instance_10.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_10.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(12));

	// Bitmap 11
	this.instance_11 = new lib.face0();
	this.instance_11.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(12));

	// Layer 11
	this.instance_12 = new lib.mekebody_img();
	this.instance_12.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(12));

	// Symbol 66
	this.instance_13 = new lib.hb3f();
	this.instance_13.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(12));

	// Layer 7
	this.instance_14 = new lib.lipstic3();
	this.instance_14.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_15 = new lib.lasher();
	this.instance_15.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_16 = new lib.shelf2();
	this.instance_16.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,20.4,838.8,623.8);
p.frameBounds = [rect, rect=new cjs.Rectangle(-19.5,20.4,838.8,611.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim3_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_63 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(63).call(this.frame_63).wait(1));

	// Layer 15
	this.instance = new lib.brushshadws40();
	this.instance.setTransform(245,239.6,1,1,81.4,0,0,150,13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:149.9,rotation:252.7,x:413.7,y:378.4},10).to({regX:150,scaleX:1,scaleY:1,rotation:261.9,x:409.8,y:376.7},4).to({regX:150.1,scaleX:1,scaleY:1,rotation:248.5,x:405,y:374.8},5).to({regX:150,regY:13.6,scaleX:1,scaleY:1,rotation:263.9,x:401.4,y:373.4},4).to({regY:13.5,scaleX:1,scaleY:1,rotation:243.7,x:395.6,y:371.1},6).to({regX:149.9,rotation:267.8,x:462.8,y:388.6},11).to({regY:13.4,scaleX:1,scaleY:1,rotation:282.2,x:463.7,y:386.5},3).to({regY:13.6,rotation:266.8,x:465.3,y:383.8},4).to({rotation:281.3,x:466.2,y:381.8},3).to({regX:150,regY:13.5,scaleX:1,scaleY:1,rotation:284.5,x:467.7,y:379.1},4).to({rotation:359.5,y:655.3},9).wait(1));

	// Layer 9
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(485.4,266.7,1,1,-30,0,0,49,57.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(64));

	// hairbase1
	this.instance_2 = new lib.hf3_f();
	this.instance_2.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(64));

	// sle_head copy 4
	this.instance_3 = new lib.eyebr();
	this.instance_3.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(64));

	// Layer 8
	this.instance_4 = new lib.eyes1();
	this.instance_4.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.instance_5 = new lib.eyes2();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_5}]},3).to({state:[{t:this.instance_4}]},57).wait(4));

	// Layer 13
	this.instance_6 = new lib.shadadd1();
	this.instance_6.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(64));

	// Layer 12
	this.instance_7 = new lib.shadadd1();
	this.instance_7.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(64));

	// Layer 6
	this.instance_8 = new lib.lips1();
	this.instance_8.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(64));

	// Layer 4 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_1 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_2 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_3 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_4 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_5 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_6 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_7 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_8 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_9 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_10 = new cjs.Graphics().p("AfaYpIAA0mIACAAIAAiiIB2AAIAAXIg");
	var mask_graphics_11 = new cjs.Graphics().p("AekYpIAA0mIACAAIAAiiICsAAIAAXIg");
	var mask_graphics_12 = new cjs.Graphics().p("AdtYpIAA0mIADAAIAAiiIDiAAIAAXIg");
	var mask_graphics_13 = new cjs.Graphics().p("Ac3YpIAA0mIAEAAIAAiiIEXAAIAAXIg");
	var mask_graphics_14 = new cjs.Graphics().p("AcBYpIAA0mIAEAAIAAiiIFNAAIAAXIg");
	var mask_graphics_15 = new cjs.Graphics().p("AbKYpIAA0mIAFAAIAAiiIGDAAIAAXIg");
	var mask_graphics_16 = new cjs.Graphics().p("AaUYpIAA0mIAFAAIAAiiIG5AAIAAXIg");
	var mask_graphics_17 = new cjs.Graphics().p("AZdYpIAA0mIAHAAIAAiiIHuAAIAAXIg");
	var mask_graphics_18 = new cjs.Graphics().p("AYnYpIAA0mIAHAAIAAiiIIkAAIAAXIg");
	var mask_graphics_19 = new cjs.Graphics().p("AXwYpIAA0mIAIAAIAAiiIJaAAIAAXIg");
	var mask_graphics_20 = new cjs.Graphics().p("AW6YpIAA0mIAIAAIAAiiIKQAAIAAXIg");
	var mask_graphics_21 = new cjs.Graphics().p("AWDYpIAA0mIAKAAIAAiiILFAAIAAXIg");
	var mask_graphics_22 = new cjs.Graphics().p("AVNYpIAA0mIAKAAIAAiiIL7AAIAAXIg");
	var mask_graphics_23 = new cjs.Graphics().p("AUXYpIAA0mIAKAAIAAiiIMxAAIAAXIg");
	var mask_graphics_24 = new cjs.Graphics().p("ATgYpIAA0mIALAAIAAiiINnAAIAAXIg");
	var mask_graphics_25 = new cjs.Graphics().p("ASqYpIAA0mIAMAAIAAiiIOcAAIAAXIg");
	var mask_graphics_26 = new cjs.Graphics().p("ARzYpIAA0mIANAAIAAiiIPSAAIAAXIg");
	var mask_graphics_27 = new cjs.Graphics().p("AQ9YpIAA0mIANAAIAAiiIQIAAIAAXIg");
	var mask_graphics_28 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_29 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_30 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_31 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_32 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_33 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_34 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_35 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_36 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_37 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_38 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_39 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_40 = new cjs.Graphics().p("AQGYpIAA0mIAPAAIAAiiIQ9AAIAAXIg");
	var mask_graphics_41 = new cjs.Graphics().p("APmYpIAA0mIAPAAIAAiiIR+AAIAAXIg");
	var mask_graphics_42 = new cjs.Graphics().p("APFYpIAA0mIAPAAIAAiiITAAAIAAXIg");
	var mask_graphics_43 = new cjs.Graphics().p("AOkYpIAA0mIAQAAIAAiiIUBAAIAAXIg");
	var mask_graphics_44 = new cjs.Graphics().p("AODYpIAA0mIARAAIAAiiIVCAAIAAXIg");
	var mask_graphics_45 = new cjs.Graphics().p("ANiYpIAA0mIASAAIAAiiIWCAAIAAXIg");
	var mask_graphics_46 = new cjs.Graphics().p("ANBYpIAA0mIATAAIAAiiIXDAAIAAXIg");
	var mask_graphics_47 = new cjs.Graphics().p("AMgYpIAA0mIAUAAIAAiiIYEAAIAAXIg");
	var mask_graphics_48 = new cjs.Graphics().p("AL/YpIAA0mIAVAAIAAiiIZFAAIAAXIg");
	var mask_graphics_49 = new cjs.Graphics().p("ALfYpIAA0mIAVAAIAAiiIaGAAIAAXIg");
	var mask_graphics_50 = new cjs.Graphics().p("AK+YpIAA0mIAWAAIAAiiIbHAAIAAXIg");
	var mask_graphics_51 = new cjs.Graphics().p("AKdYpIAA0mIAXAAIAAiiIcIAAIAAXIg");
	var mask_graphics_52 = new cjs.Graphics().p("AJ8YpIAA0mIAYAAIAAiiIdIAAIAAXIg");
	var mask_graphics_53 = new cjs.Graphics().p("AJbYpIAA0mIAZAAIAAiiIeJAAIAAXIg");
	var mask_graphics_54 = new cjs.Graphics().p("AI6YpIAA0mIAaAAIAAiiIfKAAIAAXIg");
	var mask_graphics_55 = new cjs.Graphics().p("AI6YpIAA0mIAaAAIAAiiIfKAAIAAXIg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_1,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_2,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_3,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_4,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_5,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_6,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_7,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_8,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_9,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_10,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_11,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_12,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_13,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_14,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_15,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_16,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_17,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_18,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_19,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_20,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_21,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_22,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_23,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_24,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_25,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_26,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_27,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_28,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_29,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_30,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_31,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_32,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_33,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_34,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_35,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_36,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_37,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_38,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_39,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_40,x:213.1,y:157.8}).wait(1).to({graphics:mask_graphics_41,x:216.3,y:157.8}).wait(1).to({graphics:mask_graphics_42,x:219.6,y:157.8}).wait(1).to({graphics:mask_graphics_43,x:222.9,y:157.8}).wait(1).to({graphics:mask_graphics_44,x:226.2,y:157.8}).wait(1).to({graphics:mask_graphics_45,x:229.5,y:157.8}).wait(1).to({graphics:mask_graphics_46,x:232.8,y:157.8}).wait(1).to({graphics:mask_graphics_47,x:236.1,y:157.8}).wait(1).to({graphics:mask_graphics_48,x:239.4,y:157.8}).wait(1).to({graphics:mask_graphics_49,x:242.6,y:157.8}).wait(1).to({graphics:mask_graphics_50,x:245.9,y:157.8}).wait(1).to({graphics:mask_graphics_51,x:249.2,y:157.8}).wait(1).to({graphics:mask_graphics_52,x:252.5,y:157.8}).wait(1).to({graphics:mask_graphics_53,x:255.8,y:157.8}).wait(1).to({graphics:mask_graphics_54,x:259.1,y:157.8}).wait(1).to({graphics:mask_graphics_55,x:259.1,y:157.8}).wait(9));

	// Layer 3
	this.instance_9 = new lib.shad2();
	this.instance_9.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_9.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(64));

	// Layer 7
	this.instance_10 = new lib.shad1();
	this.instance_10.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(64));

	// Layer 2
	this.instance_11 = new lib.rouge13();
	this.instance_11.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_11.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(64));

	// Layer 10
	this.instance_12 = new lib.rouge13();
	this.instance_12.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_12.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(64));

	// Bitmap 11
	this.instance_13 = new lib.face0();
	this.instance_13.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(64));

	// Layer 11
	this.instance_14 = new lib.mekebody_img();
	this.instance_14.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(64));

	// Symbol 66
	this.instance_15 = new lib.hb3f();
	this.instance_15.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(64));

	// Layer 5
	this.instance_16 = new lib.lipstic3();
	this.instance_16.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_17 = new lib.eyeliner();
	this.instance_17.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_18 = new lib.lasher();
	this.instance_18.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(64));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,20.4,838.8,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,20.4,838.8,619.7), new cjs.Rectangle(-19.5,20.4,838.8,630.4), new cjs.Rectangle(-19.5,20.4,838.8,640.4), new cjs.Rectangle(-19.5,20.4,838.8,649.8)];


(lib.anim3_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_43 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(43).call(this.frame_43).wait(1));

	// Layer 15
	this.instance = new lib.brushshadws();
	this.instance.setTransform(304.7,769.1,1,1,75,0,0,150,13.6);

	this.instance_1 = new lib.brushshadws40();
	this.instance_1.setTransform(93.2,199.3,1,1,81.5,0,0,150,13.6);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:162.9,y:102.2},13).to({regY:13.5,rotation:81.4,x:107.3,y:197.3},7).to({regY:13.6,scaleX:1,scaleY:1,rotation:71,x:84.2,y:209.3},2).to({_off:true,scaleX:1,scaleY:1,rotation:81.5,x:93.2,y:199.3},2).wait(20));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(22).to({_off:false},2).to({scaleX:1,scaleY:1,rotation:66.5,x:72.2,y:208.4},2).to({regY:13.5,scaleX:1,scaleY:1,rotation:81.4,x:120.3,y:204.3},2).to({x:245,y:239.6},7).wait(9));

	// Layer 14
	this.instance_2 = new lib.shadows1();
	this.instance_2.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:1,scaleY:1,rotation:0,x:188.3,y:410.8},13).wait(13).to({x:213.6,y:577},9).to({x:164.6,y:803},7).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_3 = new lib.puff();
	this.instance_3.setTransform(485.4,266.7,1,1,-30,0,0,49,57.6);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(44));

	// hairbase1
	this.instance_4 = new lib.hf3_f();
	this.instance_4.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(44));

	// Layer 8
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(44));

	// Layer 13
	this.instance_6 = new lib.shadadd1();
	this.instance_6.setTransform(370,242.4,1,1,0,0,180,35.6,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(44));

	// Layer 12
	this.instance_7 = new lib.shadadd1();
	this.instance_7.setTransform(464.9,242.4,1,1,0,0,0,35.6,25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(44));

	// sle_head copy 4
	this.instance_8 = new lib.eyebr();
	this.instance_8.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(44));

	// Layer 6
	this.instance_9 = new lib.lips1();
	this.instance_9.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(44));

	// Layer 7
	this.instance_10 = new lib.shad1();
	this.instance_10.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(44));

	// Layer 2
	this.instance_11 = new lib.rouge13();
	this.instance_11.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_11.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(44));

	// Layer 10
	this.instance_12 = new lib.rouge13();
	this.instance_12.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_12.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(44));

	// Bitmap 11
	this.instance_13 = new lib.face0();
	this.instance_13.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(44));

	// Layer 11
	this.instance_14 = new lib.mekebody_img();
	this.instance_14.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(44));

	// Symbol 66
	this.instance_15 = new lib.hb3f();
	this.instance_15.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(44));

	// Layer 3
	this.instance_16 = new lib.lipstic3();
	this.instance_16.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_17 = new lib.eyeliner();
	this.instance_17.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_18 = new lib.lasher();
	this.instance_18.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(44));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,20.4,843.5,897);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,20.4,838.8,845.6), new cjs.Rectangle(-19.5,20.4,838.8,794.3), new cjs.Rectangle(-19.5,20.4,838.8,743), new cjs.Rectangle(-19.5,20.4,838.8,691.7), new cjs.Rectangle(-19.5,20.4,838.8,640.4), rect=new cjs.Rectangle(-19.5,20.4,838.8,611.6), rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,5.3,838.8,626.7), new cjs.Rectangle(-19.5,-46.2,838.8,678.2), new cjs.Rectangle(-19.5,-32.8,838.8,664.8), new cjs.Rectangle(-19.5,-19.6,838.8,651.6), new cjs.Rectangle(-19.5,-6.3,838.8,638.3), new cjs.Rectangle(-19.5,6.9,838.8,625.1), new cjs.Rectangle(-19.5,20.2,838.8,611.8), rect=new cjs.Rectangle(-19.5,20.4,838.8,611.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,20.4,838.8,634.4), new cjs.Rectangle(-19.5,20.4,838.8,666.7), new cjs.Rectangle(-19.5,20.4,838.8,699), new cjs.Rectangle(-19.5,20.4,838.8,731.3), new cjs.Rectangle(-19.5,20.4,838.8,763.6), new cjs.Rectangle(-19.5,20.4,838.8,795.9), new cjs.Rectangle(-19.5,20.4,838.8,611.6)];


(lib.anim3_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_66 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(66).call(this.frame_66).wait(1));

	// Layer 15
	this.instance = new lib.brushshadws6();
	this.instance.setTransform(245,239.6,1,1,81.4,0,0,150,13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:13.6,rotation:-59.3,x:330,y:371},8).to({regX:150.1,rotation:-81.8,x:346.9,y:380.8},6).to({regX:150,rotation:-59.3,x:330,y:371},6).to({regX:150.1,rotation:-81.8,x:346.9,y:380.8},6).to({rotation:-111.8,x:495,y:380.7},10).to({regX:150,regY:13.5,scaleX:1,scaleY:1,rotation:-103.5,x:494.9,y:380.8},4).to({regY:13.6,scaleX:1,scaleY:1,rotation:-111.8,x:495},5).to({scaleX:1,scaleY:1,rotation:-100.6,x:494.9,y:380.9},5).to({regX:150.1,scaleX:1,scaleY:1,rotation:-111.8,x:495,y:380.7},5).to({rotation:-171.8,x:483.4,y:650.9},10).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(485.4,266.7,1,1,-30,0,0,49,57.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(67));

	// hairbase1
	this.instance_2 = new lib.hf3_f();
	this.instance_2.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(67));

	// Layer 8
	this.instance_3 = new lib.eyes1();
	this.instance_3.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.instance_4 = new lib.eyes2();
	this.instance_4.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3}]}).to({state:[{t:this.instance_4}]},2).to({state:[{t:this.instance_3}]},62).wait(3));

	// Layer 13
	this.instance_5 = new lib.shadadd1();
	this.instance_5.setTransform(376,242.4,1,1,0,0,180,35.6,25.9);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(8).to({_off:false},0).to({x:370,alpha:1},18).wait(41));

	// Layer 12
	this.instance_6 = new lib.shadadd1();
	this.instance_6.setTransform(459.9,242.4,1,1,0,0,0,35.6,25.9);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(36).to({_off:false},0).to({x:464.9,alpha:1},14).wait(17));

	// sle_head copy 4
	this.instance_7 = new lib.eyebr();
	this.instance_7.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(67));

	// Layer 6
	this.instance_8 = new lib.lips1();
	this.instance_8.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(67));

	// Layer 7
	this.instance_9 = new lib.shad1();
	this.instance_9.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(67));

	// Layer 2
	this.instance_10 = new lib.rouge13();
	this.instance_10.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_10.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(67));

	// Layer 10
	this.instance_11 = new lib.rouge13();
	this.instance_11.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_11.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(67));

	// Bitmap 11
	this.instance_12 = new lib.face0();
	this.instance_12.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(67));

	// Layer 11
	this.instance_13 = new lib.mekebody_img();
	this.instance_13.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(67));

	// Symbol 66
	this.instance_14 = new lib.hb3f();
	this.instance_14.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(67));

	// Layer 14
	this.instance_15 = new lib.lipstic3();
	this.instance_15.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_16 = new lib.eyeliner();
	this.instance_16.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_17 = new lib.shadows1();
	this.instance_17.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_18 = new lib.lasher();
	this.instance_18.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(67));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,20.4,843.5,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,20.4,843.5,613.6), new cjs.Rectangle(-24.2,20.4,843.5,627.4), new cjs.Rectangle(-24.2,20.4,843.5,640.6), new cjs.Rectangle(-24.2,20.4,843.5,652.9), new cjs.Rectangle(-24.2,20.4,843.5,665.4), new cjs.Rectangle(-24.2,20.4,843.5,611.6)];


(lib.anim3_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_43 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(43).call(this.frame_43).wait(1));

	// Layer 15
	this.instance = new lib.brushshadws();
	this.instance.setTransform(304.7,769.1,1,1,75,0,0,150,13.6);

	this.instance_1 = new lib.brushshadws6();
	this.instance_1.setTransform(173.1,145.3,1,1,81.5,0,0,150,13.6);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:162.9,y:102.2},13).to({regY:13.5,rotation:81.4,x:187.2,y:143.3},7).to({regY:13.6,scaleX:1,scaleY:1,rotation:71,x:164.1,y:155.3},2).to({_off:true,scaleX:1,scaleY:1,rotation:81.5,x:173.1,y:145.3},2).wait(20));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(22).to({_off:false},2).to({scaleX:1,scaleY:1,rotation:66.5,x:152.1,y:154.4},2).to({regY:13.5,scaleX:1,scaleY:1,rotation:81.4,x:200.2,y:150.3},2).to({x:245,y:239.6},7).wait(9));

	// Layer 14
	this.instance_2 = new lib.shadows1();
	this.instance_2.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:1,scaleY:1,rotation:0,x:188.3,y:410.8},13).wait(13).to({x:213.6,y:577},9).to({scaleX:0.9,scaleY:0.9,rotation:6.8,x:82.7,y:420},8).wait(1));

	// Layer 9
	this.instance_3 = new lib.puff();
	this.instance_3.setTransform(485.4,266.7,1,1,-30,0,0,49,57.6);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(44));

	// hairbase1
	this.instance_4 = new lib.hf3_f();
	this.instance_4.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(44));

	// Layer 8
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(44));

	// sle_head copy 4
	this.instance_6 = new lib.shad1();
	this.instance_6.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_7 = new lib.lips1();
	this.instance_7.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_8 = new lib.eyebr();
	this.instance_8.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(44));

	// Layer 2
	this.instance_9 = new lib.rouge13();
	this.instance_9.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_9.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(44));

	// Layer 10
	this.instance_10 = new lib.rouge13();
	this.instance_10.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_10.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(44));

	// Bitmap 11
	this.instance_11 = new lib.face0();
	this.instance_11.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(44));

	// Layer 11
	this.instance_12 = new lib.mekebody_img();
	this.instance_12.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(44));

	// Symbol 66
	this.instance_13 = new lib.hb3f();
	this.instance_13.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(44));

	// Layer 3
	this.instance_14 = new lib.lipstic3();
	this.instance_14.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_15 = new lib.eyeliner();
	this.instance_15.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_16 = new lib.lasher();
	this.instance_16.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(44));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,20.4,843.5,897);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,20.4,838.8,845.6), new cjs.Rectangle(-19.5,20.4,838.8,794.3), new cjs.Rectangle(-19.5,20.4,838.8,743), new cjs.Rectangle(-19.5,20.4,838.8,691.7), new cjs.Rectangle(-19.5,20.4,838.8,640.4), rect=new cjs.Rectangle(-19.5,20.4,838.8,611.6), rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,5.3,838.8,626.7), new cjs.Rectangle(-19.5,-46.2,838.8,678.2), new cjs.Rectangle(-19.5,-40.5,838.8,672.5), new cjs.Rectangle(-19.5,-35,838.8,667), new cjs.Rectangle(-19.5,-29.5,838.8,661.5), new cjs.Rectangle(-19.5,-23.9,838.8,655.9), new cjs.Rectangle(-19.5,-18.3,838.8,650.3), new cjs.Rectangle(-19.5,-12.6,838.8,644.6), new cjs.Rectangle(-19.5,-7,838.8,639), new cjs.Rectangle(-19.5,0.6,838.8,631.4), new cjs.Rectangle(-19.5,9.2,838.8,622.8), new cjs.Rectangle(-19.5,1.6,838.8,630.4), new cjs.Rectangle(-19.5,-5,838.8,637), new cjs.Rectangle(-19.5,2.2,838.8,629.8), new cjs.Rectangle(-19.5,11.5,838.8,620.5), new cjs.Rectangle(-19.5,4.6,838.8,627.4), new cjs.Rectangle(-19.5,0,838.8,632), new cjs.Rectangle(-19.5,12.7,838.8,619.3), rect=new cjs.Rectangle(-19.5,20.4,838.8,611.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,20.4,843.5,611.6)];


(lib.anim3_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_56 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(56).call(this.frame_56).wait(1));

	// Layer 9
	this.instance = new lib.puff();
	this.instance.setTransform(461.2,280.7,0.436,0.436,-30,0,0,49.1,57.6);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({_off:false},0).to({scaleX:0.77,scaleY:0.77,x:461.1,y:280.6,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,x:461.2,y:280.7,alpha:0.012},5).to({regX:49.1,scaleX:0.44,scaleY:0.44,x:474.2,y:273.2},1).to({scaleX:0.77,scaleY:0.77,x:474.1,y:273.1,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,x:474.2,y:273.2,alpha:0.012},5).to({regX:49.1,scaleX:0.44,scaleY:0.44,x:485.4,y:266.7},1).to({scaleX:0.77,scaleY:0.77,y:266.6,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,y:266.7,alpha:0.012},5).wait(8));

	// Layer 5
	this.instance_1 = new lib.brsh012();
	this.instance_1.setTransform(225,231.9,1,1,135,0,0,25.1,53.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:25,regY:53,rotation:0,x:457.4,y:330.5},11).to({regY:53.1,scaleX:1,scaleY:1,rotation:-5.7,x:466.6,y:348.3},4).to({scaleX:1,scaleY:1,rotation:-9.7,x:468.1,y:324.4},3).to({regX:25.1,scaleX:1,scaleY:1,rotation:-16.7,x:482.9,y:342.3},5).to({regX:25,scaleX:1,scaleY:1,rotation:-24.7,x:484.8,y:314.7},6).to({regX:25.1,regY:53,scaleX:1,rotation:-30,x:502.4,y:331},4).to({regX:24.9,regY:53.1,scaleY:1,rotation:-35.5,x:496.9,y:307.7},4).to({rotation:-39.5,x:508.5,y:317.2},3).to({regX:25,scaleX:1,scaleY:1,rotation:-45,x:507.7,y:301.5},4).to({regX:25.1,x:522.5,y:313.7},3).to({regX:25,regY:53,rotation:90,x:537.1,y:658.3},9).wait(1));

	// hairbase1
	this.instance_2 = new lib.hf3_f();
	this.instance_2.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(57));

	// Layer 8
	this.instance_3 = new lib.eyes1();
	this.instance_3.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(57));

	// sle_head copy 4
	this.instance_4 = new lib.shad1();
	this.instance_4.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_5 = new lib.lips1();
	this.instance_5.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_6 = new lib.eyebr();
	this.instance_6.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(57));

	// Layer 2
	this.instance_7 = new lib.rouge13();
	this.instance_7.setTransform(483.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11).to({_off:false},0).to({alpha:0.68},36).wait(10));

	// Layer 10
	this.instance_8 = new lib.rouge13();
	this.instance_8.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_8.alpha = 0.68;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(57));

	// Bitmap 11
	this.instance_9 = new lib.face0();
	this.instance_9.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(57));

	// Layer 11
	this.instance_10 = new lib.mekebody_img();
	this.instance_10.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(57));

	// Symbol 66
	this.instance_11 = new lib.hb3f();
	this.instance_11.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(57));

	// Layer 3
	this.instance_12 = new lib.lipstic3();
	this.instance_12.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_13 = new lib.eyeliner();
	this.instance_13.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_14 = new lib.shadows1();
	this.instance_14.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_15 = new lib.lasher();
	this.instance_15.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_16 = new lib.shelf2();
	this.instance_16.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(57));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,20.4,843.5,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,20.4,843.5,638.6), new cjs.Rectangle(-24.2,20.4,843.5,663.9)];


(lib.anim3_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_54 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(54).call(this.frame_54).wait(1));

	// Layer 9
	this.instance = new lib.puff();
	this.instance.setTransform(349.5,288.1,0.436,0.436,0,0,0,49,57.6);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({_off:false},0).to({regX:49.1,scaleX:0.77,scaleY:0.77,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).to({scaleX:0.44,scaleY:0.44,x:364.5},1).to({regX:49.1,scaleX:0.77,scaleY:0.77,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).to({scaleX:0.44,scaleY:0.44,x:377.5},1).to({regX:49.1,scaleX:0.77,scaleY:0.77,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).wait(6));

	// Layer 5
	this.instance_1 = new lib.brsh012();
	this.instance_1.setTransform(225,231.9,1,1,135,0,0,25.1,53.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:25,regY:53,rotation:30,x:321.4,y:329.4},11).to({regY:53.1,scaleX:1,scaleY:1,rotation:24.3,x:320.4,y:349.4},4).to({regY:53,scaleX:1,scaleY:1,rotation:20.3,x:333.7,y:329.3},3).to({scaleX:1,scaleY:1,rotation:13.3,x:337.5,y:352.3},5).to({regY:53.1,scaleX:1,scaleY:1,rotation:5.3,x:353,y:329.4},6).to({regX:25.1,scaleX:1,rotation:0,x:360.1,y:352.5},4).to({regX:25,regY:53,scaleY:1,rotation:-5.5,x:367.1,y:329.4},4).to({regY:53.1,rotation:-9.5,x:372.4,y:343.4},3).to({regX:25.1,scaleX:1,scaleY:1,rotation:-15,x:379.5,y:329.4},4).to({x:386.2,y:347.4},3).to({rotation:135,x:225,y:231.9},7).wait(1));

	// hairbase1
	this.instance_2 = new lib.hf3_f();
	this.instance_2.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(55));

	// Layer 8
	this.instance_3 = new lib.eyes1();
	this.instance_3.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(55));

	// sle_head copy 4
	this.instance_4 = new lib.shad1();
	this.instance_4.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_5 = new lib.lips1();
	this.instance_5.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_6 = new lib.eyebr();
	this.instance_6.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(55));

	// Layer 10
	this.instance_7 = new lib.rouge13();
	this.instance_7.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11).to({_off:false},0).to({alpha:0.68},36).wait(8));

	// Bitmap 11
	this.instance_8 = new lib.face0();
	this.instance_8.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(55));

	// Layer 11
	this.instance_9 = new lib.mekebody_img();
	this.instance_9.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(55));

	// Symbol 66
	this.instance_10 = new lib.hb3f();
	this.instance_10.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(55));

	// Layer 3
	this.instance_11 = new lib.lipstic3();
	this.instance_11.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_12 = new lib.eyeliner();
	this.instance_12.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_13 = new lib.shadows1();
	this.instance_13.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_14 = new lib.lasher();
	this.instance_14.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_15 = new lib.shelf2();
	this.instance_15.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_16 = new lib.shelf2();
	this.instance_16.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(55));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,20.4,843.5,611.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim3_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_51 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(51).call(this.frame_51).wait(1));

	// Слой 3
	this.instance = new lib.icorouge();
	this.instance.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(51));

	// Layer 6
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(129.1,240.7,0.809,0.809,0,0,0,49,57.6);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(23).to({_off:false},0).to({scaleX:1.1,scaleY:1.1,alpha:0.391},4).to({scaleX:1.38,scaleY:1.38,alpha:0.012},4).to({scaleX:0.81,scaleY:0.81},1).to({scaleX:1.1,scaleY:1.1,alpha:0.391},4).to({scaleX:1.38,scaleY:1.38,alpha:0.012},4).to({_off:true},1).wait(11));

	// Layer 5
	this.instance_2 = new lib.brsh01();
	this.instance_2.setTransform(190.7,708.6,1,1,0,0,0,25,53);

	this.instance_3 = new lib.brsh012();
	this.instance_3.setTransform(167.7,221.8,0.999,0.999,-119.9,0,0,25.1,53);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:188.7,y:239.5},11).to({regX:25.1,regY:53.1,rotation:-120,x:244.8,y:214.7},6).to({x:167.8,y:221.7},5).to({regX:25,scaleX:1,scaleY:1,rotation:-89.8,y:221.9},4).to({_off:true,regX:25.1,regY:53,scaleX:1,scaleY:1,rotation:-119.9,x:167.7,y:221.8},5).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(26).to({_off:false},5).to({regX:25,regY:53.1,scaleX:1,scaleY:1,rotation:-89.8,x:167.9},4).to({regX:25.1,scaleX:1,scaleY:1,rotation:-120,x:167.8,y:221.7},5).to({rotation:-225,x:225,y:231.9},10).wait(2));

	// Layer 2
	this.instance_4 = new lib.powder();
	this.instance_4.setTransform(153.2,696.1,1,1,0,0,0,65.5,68);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:151.2,y:227},11).wait(29).to({y:701.2},10).to({_off:true},1).wait(1));

	// hairbase1
	this.instance_5 = new lib.hf3_f();
	this.instance_5.setTransform(340,326,1,1,0,0,0,188.5,303.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(52));

	// Layer 8
	this.instance_6 = new lib.eyes1();
	this.instance_6.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(52));

	// sle_head copy 4
	this.instance_7 = new lib.shad1();
	this.instance_7.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_8 = new lib.lips1();
	this.instance_8.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_9 = new lib.eyebr();
	this.instance_9.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(52));

	// Bitmap 11
	this.instance_10 = new lib.face0();
	this.instance_10.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(52));

	// Layer 11
	this.instance_11 = new lib.mekebody_img();
	this.instance_11.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(52));

	// Symbol 66
	this.instance_12 = new lib.hb3f();
	this.instance_12.setTransform(383.5,339.5,1,1,0,0,0,151.7,246.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(52));

	// Layer 7
	this.instance_13 = new lib.lipstic3();
	this.instance_13.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_14 = new lib.eyeliner();
	this.instance_14.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_15 = new lib.shadows1();
	this.instance_15.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_16 = new lib.lasher();
	this.instance_16.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(52));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,20.4,843.5,743.7);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,20.4,843.5,701.1), new cjs.Rectangle(-24.2,20.4,843.5,658.4), new cjs.Rectangle(-24.2,20.4,843.5,615.8), rect=new cjs.Rectangle(-24.2,20.4,843.5,611.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,20.4,843.5,653.9), new cjs.Rectangle(-24.2,20.4,843.5,701.4), new cjs.Rectangle(-24.2,20.4,843.5,748.8), new cjs.Rectangle(-24.2,20.4,843.5,611.6)];


(lib.anim3_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// zenh2 copy
	this.instance = new lib.zenh30();
	this.instance.setTransform(506.1,373.7,1,1,0,0,180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.52,x:442.1},8).to({rotation:-15,skewY:0,x:475.1,y:364.6},1).to({scaleX:0.91,scaleY:1.01,rotation:0,skewX:12.7,skewY:9,x:317.4,y:350.4,alpha:0.012},10).wait(1));

	// zenh2 copy
	this.instance_1 = new lib.zenh30();
	this.instance_1.setTransform(529.5,344.3,1,1.093,0,-7,173,103.2,266.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.66,scaleY:1.11,skewX:-1,skewY:179,x:465,y:350.2},8).to({regX:103.1,rotation:-14,skewX:0,skewY:0,x:446.9,y:347.9},1).to({scaleX:0.88,scaleY:1.12,rotation:0,skewX:13.8,skewY:9.9,x:313.2,y:325.8,alpha:0.012},10).wait(1));

	// zenh2
	this.instance_2 = new lib.zenh30();
	this.instance_2.setTransform(339.4,373.5,1,1,0,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15).to({regX:102.9,scaleX:1.14,scaleY:1.05,skewX:4.1,x:325.7,y:385.2},4).wait(1));

	// Layer 3
	this.instance_3 = new lib.hf36();
	this.instance_3.setTransform(493.2,150.1,1,1,0,0,0,36.1,51.1);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({alpha:1},8).wait(12));

	// Layer 2
	this.instance_4 = new lib.hr3f2();
	this.instance_4.setTransform(461.1,347.2,0.582,0.973,-20,0,0,113.1,283.2);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(9).to({_off:false},0).to({regY:283.1,scaleX:1,scaleY:1,rotation:0,x:349.2,y:345.1,alpha:1},10).wait(1));

	// zenh2
	this.instance_5 = new lib.zenh30();
	this.instance_5.setTransform(327.9,327.4,1,1.012,5.3,0,0,102.9,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({alpha:0.012},9).to({_off:true},1).wait(1));

	// hairbase1
	this.instance_6 = new lib.hairbase1();
	this.instance_6.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(20));

	// Layer 8
	this.instance_7 = new lib.eyes1();
	this.instance_7.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(20));

	// sle_head copy 4
	this.instance_8 = new lib.shad1();
	this.instance_8.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_9 = new lib.lips1();
	this.instance_9.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_10 = new lib.eyebr();
	this.instance_10.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(20));

	// Bitmap 11
	this.instance_11 = new lib.face0();
	this.instance_11.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(20));

	// Layer 11
	this.instance_12 = new lib.mekebody_img();
	this.instance_12.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(20));

	// Layer 4
	this.instance_13 = new lib.zenh26();
	this.instance_13.setTransform(425.5,342.9,1,1,0,-9.5,170.5,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({regY:267,skewX:1.2,skewY:181.2,x:393.6,y:343},19).wait(1));

	// Symbol 66
	this.instance_14 = new lib.zenh26();
	this.instance_14.setTransform(303.5,348.9,1,1,0,5.5,-174.5,103,266.9);

	this.instance_15 = new lib.zenh26();
	this.instance_15.setTransform(357.6,348.9,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14}]}).wait(20));

	// Layer 5
	this.instance_16 = new lib.lipstic3();
	this.instance_16.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_17 = new lib.eyeliner();
	this.instance_17.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_18 = new lib.icorouge();
	this.instance_18.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_19 = new lib.shadows1();
	this.instance_19.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_20 = new lib.lasher();
	this.instance_20.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_21 = new lib.shelf2();
	this.instance_21.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_22 = new lib.shelf2();
	this.instance_22.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(20));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,43.7,843.5,568.4);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,45.9,843.5,566.1), new cjs.Rectangle(-24.2,47.8,843.5,564.2), new cjs.Rectangle(-24.2,49.5,843.5,562.5), new cjs.Rectangle(-24.2,50.9,843.5,561.2), new cjs.Rectangle(-24.2,50.9,843.5,561.4), new cjs.Rectangle(-24.2,50.9,843.5,561.8), new cjs.Rectangle(-24.2,50.9,843.5,562.3), new cjs.Rectangle(-24.2,50.9,843.5,563), new cjs.Rectangle(-24.2,50.3,843.5,577.3), new cjs.Rectangle(-24.2,46.9,843.5,582.8), new cjs.Rectangle(-24.2,44.3,843.5,587.1), new cjs.Rectangle(-24.2,42.3,843.5,590), new cjs.Rectangle(-24.2,41.4,843.5,591.1), new cjs.Rectangle(-24.2,41.1,843.5,590.7), new cjs.Rectangle(-24.2,41,843.5,589.3), new cjs.Rectangle(-24.2,35.3,843.5,592.8), new cjs.Rectangle(-24.2,30,843.5,595.1), new cjs.Rectangle(-24.2,25.3,843.5,601.3), new cjs.Rectangle(-24.2,20.4,843.5,611.6)];


(lib.anim3_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_1 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(1));

	// zenh2 copy
	this.instance = new lib.zenh30();
	this.instance.setTransform(506.1,373.7,1,1,0,0,180,103.1,266.9);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// zenh2 copy
	this.instance_1 = new lib.zenh30();
	this.instance_1.setTransform(529.5,344.3,1,1.093,0,-7,173,103.2,266.8);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(1));

	// zenh2
	this.instance_2 = new lib.zenh30();
	this.instance_2.setTransform(339.4,373.5,1,1,0,0,0,103.1,266.9);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).wait(1));

	// zenh2
	this.instance_3 = new lib.zenh30();
	this.instance_3.setTransform(327.9,327.4,1,1.012,5.3,0,0,102.9,266.9);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).wait(1));

	// hairbase1
	this.instance_4 = new lib.hairbase1();
	this.instance_4.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({_off:false},0).wait(1));

	// Layer 8
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).wait(1));

	// sle_head copy 4
	this.instance_6 = new lib.shad1();
	this.instance_6.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_7 = new lib.lips1();
	this.instance_7.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_8 = new lib.eyebr();
	this.instance_8.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]},1).wait(1));

	// Bitmap 11
	this.instance_9 = new lib.face0();
	this.instance_9.setTransform(280.7,60,0.848,0.848);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1).to({_off:false},0).wait(1));

	// Layer 11
	this.instance_10 = new lib.mekebody_img();
	this.instance_10.setTransform(193.3,361.2);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1).to({_off:false},0).wait(1));

	// Symbol 66
	this.instance_11 = new lib.zenh26();
	this.instance_11.setTransform(425.5,342.9,1,1,0,-9.5,170.5,103,266.9);

	this.instance_12 = new lib.zenh26();
	this.instance_12.setTransform(303.5,348.9,1,1,0,5.5,-174.5,103,266.9);

	this.instance_13 = new lib.zenh26();
	this.instance_13.setTransform(357.6,348.9,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]},1).wait(1));

	// zenh2 copy 2
	this.instance_14 = new lib.zenh26();
	this.instance_14.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({_off:true},1).wait(1));

	// zenh2
	this.instance_15 = new lib.zenh30();
	this.instance_15.setTransform(400.2,343.6,0.981,0.981,-4.5,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({_off:true},1).wait(1));

	// zenh2
	this.instance_16 = new lib.zenh30();
	this.instance_16.setTransform(363.1,339.2,0.981,0.981,0.7,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).to({_off:true},1).wait(1));

	// zenh2
	this.instance_17 = new lib.zenh30();
	this.instance_17.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).to({_off:true},1).wait(1));

	// zenh2
	this.instance_18 = new lib.zenh30();
	this.instance_18.setTransform(480.4,335.1,0.981,0.981,0,3.7,-176.3,103.1,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).to({_off:true},1).wait(1));

	// Layer 13
	this.instance_19 = new lib.headb();
	this.instance_19.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).to({_off:true},1).wait(1));

	// Layer 14
	this.instance_20 = new lib.body_back_img();
	this.instance_20.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).to({_off:true},1).wait(1));

	// Layer 15
	this.instance_21 = new lib.zenh30();
	this.instance_21.setTransform(341.7,331,1,1,3.8,0,0,103,266.9);

	this.instance_22 = new lib.zenh30();
	this.instance_22.setTransform(515.4,330.6,1,1,0,-3.5,176.5,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21}]}).to({state:[]},1).wait(1));

	// Layer 16
	this.instance_23 = new lib.lipstic3();
	this.instance_23.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_24 = new lib.eyeliner();
	this.instance_24.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_25 = new lib.icorouge();
	this.instance_25.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_26 = new lib.shadows1();
	this.instance_26.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_27 = new lib.lasher();
	this.instance_27.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_29 = new lib.shelf2();
	this.instance_29.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23}]}).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,60.3,843.5,551.7);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,43.7,843.5,568.4)];


(lib.anim3_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_84 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(84).call(this.frame_84).wait(1));

	// Layer 2
	this.instance = new lib.ploy25();
	this.instance.setTransform(646.8,247.8,1.381,1.381,-11.8,0,0,21.2,119.2);

	this.instance_1 = new lib.ploy26();
	this.instance_1.setTransform(719.4,447.6,1.381,1.381,-116.8,0,0,21.2,119.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,regY:119.1,rotation:-116.8,x:719.4,y:447.6},9).wait(30).to({_off:false,x:722.1,y:505.6},0).to({_off:true,rotation:-101.8,x:605.6,y:483.7},8).wait(30).to({_off:false,x:593.2,y:540.5},0).to({y:668.5},6).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},9).to({regY:119.2,scaleX:1.38,scaleY:1.38,rotation:-98.8,x:708.8,y:417.5},2).to({regX:21.1,regY:119.1,scaleX:1.38,scaleY:1.38,rotation:-109.3,x:692.7,y:372.5},3).to({scaleX:1.38,scaleY:1.38,rotation:-91.3,x:681.8,y:342.5},2).to({regX:21.2,regY:119.2,scaleX:1.38,scaleY:1.38,rotation:-101.8,x:665.8,y:297.4},3).to({scaleX:1.38,scaleY:1.38,rotation:-83.8,x:655.1,y:267.4},2).to({scaleX:1.38,scaleY:1.38,rotation:-94.3,x:638.9,y:222.5},3).to({regX:21.1,rotation:-76.3,x:628.1,y:192.6},2).to({regX:21.2,regY:119.1,scaleX:1.38,scaleY:1.38,rotation:-86.8,x:611.8,y:147.5},3).wait(1).to({regX:21,rotation:-92.5,x:632.8,y:215.8},0).wait(1).to({rotation:-97.6,x:651.5,y:276.7},0).wait(1).to({rotation:-102.1,x:668.1,y:330.3},0).wait(1).to({rotation:-106,x:682.5,y:376.9},0).wait(1).to({rotation:-109.3,x:694.6,y:416.3},0).wait(1).to({rotation:-112,x:704.6,y:448.5},0).wait(1).to({rotation:-114.1,x:712.2,y:473.6},0).wait(1).to({rotation:-115.6,x:717.7,y:491.4},0).wait(1).to({rotation:-116.5,x:721,y:502.2},0).to({_off:true},1).to({_off:false,regX:21.2,rotation:-101.8,x:605.6,y:483.7},8).to({scaleX:1.38,scaleY:1.38,rotation:-83.8,x:603,y:451.9},2).to({regX:21.1,scaleX:1.38,scaleY:1.38,rotation:-94.3,x:599.2,y:404.3},3).to({scaleX:1.38,scaleY:1.38,rotation:-76.3,x:596.5,y:372.5},2).to({regX:21.2,scaleX:1.38,scaleY:1.38,rotation:-86.8,x:592.5,y:324.8},3).to({regY:119.2,scaleX:1.38,scaleY:1.38,rotation:-68.8,x:590,y:293},2).to({regX:21.1,scaleX:1.38,scaleY:1.38,rotation:-79.3,x:586,y:245.6},3).to({rotation:-61.3,x:583.4,y:213.8},2).to({regX:21.2,regY:119.1,scaleX:1.38,scaleY:1.38,rotation:-71.8,x:579.3,y:166.1},3).wait(1).to({regX:21,rotation:-77.5,x:581.9,y:237.5},0).wait(1).to({rotation:-82.6,x:584.2,y:301.1},0).wait(1).to({rotation:-87.1,x:586.3,y:357.3},0).wait(1).to({rotation:-91,x:588.2,y:405.9},0).wait(1).to({rotation:-94.3,x:589.7,y:447.1},0).wait(1).to({rotation:-97,x:591,y:480.9},0).wait(1).to({rotation:-99.1,x:591.9,y:507.1},0).wait(1).to({rotation:-100.6,x:592.6,y:525.8},0).wait(1).to({rotation:-101.5,x:593,y:537},0).to({_off:true},1).wait(8));

	// zenh2 copy 2
	this.instance_2 = new lib.zenh26();
	this.instance_2.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(85));

	// zenh2
	this.instance_3 = new lib.zenh30();
	this.instance_3.setTransform(400.2,343.6,0.981,0.981,-4.5,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(85));

	// zenh2
	this.instance_4 = new lib.zenh30();
	this.instance_4.setTransform(363.1,339.2,0.981,0.981,0.7,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(85));

	// zenh2
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);

	this.instance_6 = new lib.zenh30();
	this.instance_6.setTransform(462.2,386.2,1.032,1.14,0,1.8,-178.2,103.1,266.9);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(47).to({regX:103.1,scaleY:0.26,x:469.5,y:149.4},20).wait(1).to({regX:110.5,regY:258.5,scaleY:0.43,x:460.6,y:190.6},0).wait(1).to({scaleY:0.57,x:459.4,y:229.5},0).wait(1).to({scaleY:0.71,x:458.3,y:263.9},0).wait(1).to({scaleY:0.82,x:457.4,y:293.8},0).wait(1).to({scaleY:0.92,x:456.6,y:319},0).wait(1).to({scaleY:1,x:456,y:339.6},0).wait(1).to({scaleY:1.06,x:455.5,y:355.7},0).wait(1).to({scaleY:1.1,x:455.1,y:367.1},0).wait(1).to({scaleY:1.13,x:454.9,y:374},0).to({_off:true},1).wait(8));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(77).to({_off:false},0).to({regX:103,scaleY:0.98,x:463.6,y:344.7},6).wait(2));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(522.3,337.1,0.981,0.981,0,-9.5,170.5,103.1,267);

	this.instance_8 = new lib.zenh30();
	this.instance_8.setTransform(495.2,146.9,0.981,0.244,0,-15.5,164.5,103,267.1);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regX:103,skewX:-15.5,skewY:164.5,x:548.4,y:322.6},9).to({_off:true,regY:267.1,scaleY:0.24,x:495.2,y:146.9},20).wait(56));
	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9).to({_off:false},20).wait(1).to({regX:83,regY:253.6,scaleY:0.42,x:524.8,y:177.3},0).wait(1).to({scaleY:0.57,x:535.2,y:212.1},0).wait(1).to({scaleY:0.7,x:544.4,y:242.7},0).wait(1).to({scaleY:0.82,x:552.3,y:269.3},0).wait(1).to({scaleY:0.92,x:559,y:291.8},0).wait(1).to({scaleY:1,x:564.5,y:310.2},0).wait(1).to({scaleY:1.06,x:568.8,y:324.5},0).wait(1).to({scaleY:1.11,x:571.9,y:334.7},0).wait(1).to({scaleY:1.13,x:573.7,y:340.8},0).wait(1).to({regX:103,regY:267.1,scaleY:1.14,x:559.6,y:363},0).to({regX:103.1,regY:267,scaleY:0.98,skewX:3.7,skewY:183.7,x:480.4,y:335.1},5).to({skewX:3.7},1).wait(40));

	// Layer 13
	this.instance_9 = new lib.headb();
	this.instance_9.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(85));

	// Layer 14
	this.instance_10 = new lib.body_back_img();
	this.instance_10.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(85));

	// Layer 15
	this.instance_11 = new lib.zenh30();
	this.instance_11.setTransform(341.7,331,1,1,3.8,0,0,103,266.9);

	this.instance_12 = new lib.zenh30();
	this.instance_12.setTransform(515.4,330.6,1,1,0,-3.5,176.5,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(85));

	// Layer 3
	this.instance_13 = new lib.lipstic3();
	this.instance_13.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_14 = new lib.eyeliner();
	this.instance_14.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_15 = new lib.icorouge();
	this.instance_15.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_16 = new lib.shadows1();
	this.instance_16.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_17 = new lib.lasher();
	this.instance_17.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(85));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,51.5,843.5,560.5);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,49.7,843.5,562.3), new cjs.Rectangle(-24.2,47.7,843.5,564.3), new cjs.Rectangle(-24.2,45.6,843.5,566.4), new cjs.Rectangle(-24.2,43.7,847.2,568.3), new cjs.Rectangle(-24.2,41.8,868.3,570.2), new cjs.Rectangle(-24.2,39.9,883,572.1), new cjs.Rectangle(-24.2,38.1,893,573.9), new cjs.Rectangle(-24.2,36.3,901.5,575.7), new cjs.Rectangle(-24.2,34.2,905.3,577.8), new cjs.Rectangle(-24.2,35.6,904.5,576.4), new cjs.Rectangle(-24.2,36.8,900,575.2), new cjs.Rectangle(-24.2,38,894.7,574), new cjs.Rectangle(-24.2,39.1,888.9,572.9), new cjs.Rectangle(-24.2,40.3,882.7,571.7), new cjs.Rectangle(-24.2,41.4,878.6,570.6), new cjs.Rectangle(-24.2,42.6,870.6,569.4), new cjs.Rectangle(-24.2,43.7,866.8,568.3), new cjs.Rectangle(-24.2,44.9,862.3,567.1), new cjs.Rectangle(-24.2,46,857.3,566), new cjs.Rectangle(-24.2,47.2,850,564.8), new cjs.Rectangle(-24.2,48.4,845.8,563.6), new cjs.Rectangle(-24.2,49.6,843.5,562.4), new cjs.Rectangle(-24.2,50.6,843.5,561.4), new cjs.Rectangle(-24.2,51.9,843.5,560.1), new cjs.Rectangle(-24.2,53,843.5,559), new cjs.Rectangle(-24.2,54.2,843.5,557.8), new cjs.Rectangle(-24.2,55.3,843.5,556.7), new cjs.Rectangle(-24.2,56.5,843.5,555.5), new cjs.Rectangle(-24.2,51.3,843.5,560.7), new cjs.Rectangle(-24.2,49.6,843.5,562.4), new cjs.Rectangle(-24.2,47.7,843.5,564.3), new cjs.Rectangle(-24.2,46.1,859.8,565.9), new cjs.Rectangle(-24.2,44.6,873.5,567.4), new cjs.Rectangle(-24.2,43.4,884.6,568.6), new cjs.Rectangle(-24.2,42.5,893.3,569.5), new cjs.Rectangle(-24.2,41.6,899.8,570.4), new cjs.Rectangle(-24.2,41.1,904.3,587.4), new cjs.Rectangle(-24.2,40.8,906.9,600.3), new cjs.Rectangle(-24.2,40.3,906.1,605.3), new cjs.Rectangle(-24.2,46.7,892.9,584.2), new cjs.Rectangle(-24.2,54.4,879.6,560.9), new cjs.Rectangle(-24.2,60.3,866.2,551.7), new cjs.Rectangle(-24.2,60.3,852.6,551.7), rect=new cjs.Rectangle(-24.2,60.3,843.5,551.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,60.3,843.5,553.4), new cjs.Rectangle(-24.2,60.3,843.5,586.2), new cjs.Rectangle(-24.2,60.3,843.5,609.7), new cjs.Rectangle(-24.2,60.3,843.5,623.7), new cjs.Rectangle(-24.2,60.3,843.5,599), new cjs.Rectangle(-24.2,60.3,843.5,585.8), new cjs.Rectangle(-24.2,60.3,843.5,585), new cjs.Rectangle(-24.2,60.3,843.5,606.4), new cjs.Rectangle(-24.2,60.3,843.5,627.7), new cjs.Rectangle(-24.2,60.3,843.5,649), new cjs.Rectangle(-24.2,60.3,843.5,670.6), new cjs.Rectangle(-24.2,60.3,843.5,551.7)];


(lib.anim3_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_43 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(43).call(this.frame_43).wait(1));

	// Layer 2
	this.instance = new lib.ploy2();
	this.instance.setTransform(184.5,247.8,1.381,1.381,0,19.3,-160.7,21.2,119.2);

	this.instance_1 = new lib.ploy26();
	this.instance_1.setTransform(370.1,485.7,1.381,1.381,0,121.5,-58.5,21.2,119.1);
	this.instance_1._off = true;

	this.instance_2 = new lib.ploy25();
	this.instance_2.setTransform(347.5,523.8,1.381,1.381,0,91.5,-88.5,21.1,119.2);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,regY:119.1,skewX:121.5,skewY:-58.5,x:370.1,y:485.7},5).wait(28).to({_off:false,regY:119.2,skewX:-18.2,skewY:-198.2,x:646.7,y:247.9},9).to({rotation:-11.8,skewX:0,skewY:-360,x:646.8,y:247.8},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},5).to({regX:21.1,regY:119.2,scaleX:1.38,scaleY:1.38,skewX:86.4,skewY:-93.6,x:367.6,y:450.4},2).to({regX:21.2,regY:119.1,scaleX:1.38,scaleY:1.38,skewX:111.4,skewY:-68.6,x:365.2,y:415},2).to({regY:119.2,scaleX:1.38,scaleY:1.38,skewX:88.9,skewY:-91.1,x:361.4,y:362.2},3).to({regX:21.1,scaleX:1.38,scaleY:1.38,skewX:98.9,skewY:-81.1,x:359.1,y:326.8},2).to({regY:119.1,scaleX:1.38,scaleY:1.38,skewX:76.3,skewY:-103.7,x:355.4,y:274},3).to({scaleX:1.38,scaleY:1.38,skewX:86.3,skewY:-93.7,x:353.1,y:238.6},2).to({regY:119.2,skewX:66.3,skewY:-113.7,x:350.5,y:203.4},2).to({scaleX:1.38,scaleY:1.38,skewX:76.5,skewY:-103.5,x:348.1,y:168.1},2).wait(1).to({regX:21,regY:119.1,skewX:79.3,skewY:-100.7,y:235.7},0).wait(1).to({skewX:81.9,skewY:-98.1,x:348,y:296.2},0).wait(1).to({skewX:84.1,skewY:-95.9,x:347.9,y:349.6},0).wait(1).to({skewX:86.1,skewY:-93.9,x:347.8,y:395.8},0).wait(1).to({skewX:87.7,skewY:-92.3,x:347.7,y:435},0).wait(1).to({skewX:89.1,skewY:-90.9,y:467},0).wait(1).to({skewX:90.1,skewY:-89.9,x:347.6,y:491.9},0).wait(1).to({skewX:90.9,skewY:-89.1,y:509.7},0).wait(1).to({skewX:91.3,skewY:-88.7,x:347.5,y:520.3},0).to({_off:true},1).wait(11));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(33).to({_off:false},0).to({_off:true,regX:21.2,skewX:-18.2,skewY:-198.2,x:646.7,y:247.9},9).wait(2));

	// zenh2 copy 2
	this.instance_3 = new lib.zenh27();
	this.instance_3.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);

	this.instance_4 = new lib.zenh26();
	this.instance_4.setTransform(485.6,141.1,1.032,0.163,0,0,0,103,266.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(5).to({_off:true,scaleY:0.16,y:141.1},18).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(5).to({_off:false},18).wait(1).to({regX:59.3,regY:255.3,scaleY:0.34,x:440.5,y:182},0).wait(1).to({scaleY:0.51,y:220.4},0).wait(1).to({scaleY:0.65,y:254.2},0).wait(1).to({scaleY:0.77,y:283.5},0).wait(1).to({scaleY:0.88,y:308.3},0).wait(1).to({scaleY:0.96,y:328.6},0).wait(1).to({scaleY:1.03,y:344.4},0).wait(1).to({scaleY:1.08,y:355.6},0).wait(1).to({scaleY:1.1,y:362.4},0).wait(1).to({regX:103,regY:266.9,scaleY:1.11,x:485.6,y:377.6},0).to({scaleY:0.98,y:344.7},7).wait(4));

	// zenh2
	this.instance_5 = new lib.zenh30();
	this.instance_5.setTransform(400.2,343.6,0.981,0.981,-4.5,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(44));

	// zenh2
	this.instance_6 = new lib.zenh30();
	this.instance_6.setTransform(363.1,339.2,0.981,0.981,0.7,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(44));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(44));

	// zenh2
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(522.3,337.1,0.981,0.981,0,-9.5,170.5,103.1,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(44));

	// Layer 13
	this.instance_9 = new lib.headb();
	this.instance_9.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(44));

	// Layer 14
	this.instance_10 = new lib.body_back_img();
	this.instance_10.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(44));

	// Layer 15
	this.instance_11 = new lib.zenh30();
	this.instance_11.setTransform(341.7,331,1,1,3.8,0,0,103,266.9);

	this.instance_12 = new lib.zenh30();
	this.instance_12.setTransform(515.4,330.6,1,1,0,-3.5,176.5,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(44));

	// Layer 3
	this.instance_13 = new lib.lipstic3();
	this.instance_13.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_14 = new lib.eyeliner();
	this.instance_14.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_15 = new lib.icorouge();
	this.instance_15.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_16 = new lib.shadows1();
	this.instance_16.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_17 = new lib.lasher();
	this.instance_17.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(44));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,51.5,843.5,565.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-24.2,51.5,843.5,560.5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,51.5,843.5,562.1), new cjs.Rectangle(-24.2,51.5,843.5,585.9), new cjs.Rectangle(-24.2,51.5,843.5,600.1), new cjs.Rectangle(-24.2,51.5,843.5,605), new cjs.Rectangle(-24.2,51.5,843.5,595.5), new cjs.Rectangle(-24.2,51.5,843.5,586.1), new cjs.Rectangle(-24.2,51.5,843.5,576.7), new cjs.Rectangle(-24.2,51.5,843.5,567.2), rect=new cjs.Rectangle(-24.2,51.5,843.5,560.5), rect, rect, rect, rect, rect];


(lib.anim3_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_77 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(77).call(this.frame_77).wait(1));

	// Layer 2
	this.instance = new lib.ploy25();
	this.instance.setTransform(160.7,262.9,1.381,1.381,0,21.4,-158.6,21.1,119.2);

	this.instance_1 = new lib.ploy26();
	this.instance_1.setTransform(190.8,434.7,1.381,1.381,0,141.4,-38.6,21.1,119.2);
	this.instance_1._off = true;

	this.instance_2 = new lib.ploy2();
	this.instance_2.setTransform(184.5,247.8,1.381,1.381,0,19.3,-160.7,21.2,119.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},10).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},6).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_2}]},5).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,skewX:141.4,skewY:-38.6,x:190.8,y:434.7},10).wait(28).to({_off:false,skewX:111.4,skewY:-68.6,x:156.7,y:462.8},0).to({_off:true,skewX:130.7,skewY:-49.3,x:264.5,y:470.4},6).wait(28).to({_off:false,scaleX:1.38,scaleY:1.38,skewX:131.6,skewY:-48.4,x:246.9,y:501.5},0).to({_off:true,regX:21.2,scaleX:1.38,scaleY:1.38,skewX:19.3,skewY:-160.7,x:184.5,y:247.8},5).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},10).to({scaleX:1.38,scaleY:1.38,skewX:106.4,skewY:-73.6,x:200.6,y:400.8},2).to({regX:21.2,scaleX:1.38,scaleY:1.38,skewX:131.4,skewY:-48.6,x:210.4,y:366.7},2).to({scaleX:1.38,scaleY:1.38,skewX:108.8,skewY:-71.2,x:225,y:315.7},3).to({regX:21.1,scaleX:1.38,scaleY:1.38,skewX:118.8,skewY:-61.2,x:234.8,y:281.7},2).to({regY:119.1,scaleX:1.38,scaleY:1.38,skewX:96.3,skewY:-83.7,x:249.5,y:230.8},3).to({regY:119.2,scaleX:1.38,scaleY:1.38,skewX:106.3,skewY:-73.7,x:259.2,y:196.7},2).to({skewX:86.3,skewY:-93.7,x:268.9,y:162.8},2).to({scaleX:1.38,scaleY:1.38,skewX:96.4,skewY:-83.6,x:278.7,y:128.8},2).wait(1).to({regX:21,regY:119.1,skewX:99.3,skewY:-80.7,x:255.7,y:192.4},0).wait(1).to({skewX:101.8,skewY:-78.2,x:234.9,y:249.1},0).wait(1).to({skewX:104.1,skewY:-75.9,x:216.6,y:299.3},0).wait(1).to({skewX:106,skewY:-74,x:200.7,y:342.7},0).wait(1).to({skewX:107.7,skewY:-72.3,x:187.3,y:379.5},0).wait(1).to({skewX:109,skewY:-71,x:176.3,y:409.6},0).wait(1).to({skewX:110.1,skewY:-69.9,x:167.7,y:432.9},0).wait(1).to({skewX:110.8,skewY:-69.2,x:161.6,y:449.7},0).wait(1).to({skewX:111.3,skewY:-68.7,x:158,y:459.7},0).to({_off:true},1).to({_off:false,regX:21.1,regY:119.2,skewX:130.7,skewY:-49.3,x:264.5,y:470.4},6).to({scaleX:1.38,scaleY:1.38,skewX:95.7,skewY:-84.3,x:267.9,y:435.2},2).to({regX:21.2,regY:119.1,scaleX:1.38,scaleY:1.38,skewX:120.7,skewY:-59.3,x:271.3,y:399.9},2).to({scaleX:1.38,scaleY:1.38,skewX:98.1,skewY:-81.9,x:276.2,y:347.1},3).to({regX:21.1,regY:119.2,scaleX:1.38,scaleY:1.38,skewX:108.1,skewY:-71.9,x:279.4,y:311.9},2).to({scaleX:1.38,scaleY:1.38,skewX:85.6,skewY:-94.4,x:284.2,y:259.1},3).to({scaleX:1.38,scaleY:1.38,skewX:95.6,skewY:-84.4,x:287.6,y:223.8},2).to({regY:119.1,skewX:75.6,skewY:-104.4,x:291,y:188.6},2).to({regX:21.2,regY:119.2,scaleX:1.38,scaleY:1.38,skewX:85.7,skewY:-94.3,x:294.3,y:153.3},2).wait(1).to({regX:21,regY:119.1,scaleX:1.38,scaleY:1.38,skewX:94.5,skewY:-85.5,x:285.3,y:219.7},0).wait(1).to({skewX:102.2,skewY:-77.8,x:277.3,y:278.9},0).wait(1).to({skewX:109.1,skewY:-70.9,x:270.1,y:331.1},0).wait(1).to({scaleX:1.38,scaleY:1.38,skewX:115.1,skewY:-64.9,x:263.9,y:376.3},0).wait(1).to({skewX:120.1,skewY:-59.9,x:258.7,y:414.6},0).wait(1).to({skewX:124.2,skewY:-55.8,x:254.4,y:445.9},0).wait(1).to({skewX:127.5,skewY:-52.5,x:251.1,y:470.3},0).wait(1).to({skewX:129.8,skewY:-50.2,x:248.7,y:487.8},0).wait(1).to({skewX:131.1,skewY:-48.9,x:247.3,y:498.2},0).to({_off:true},1).wait(6));

	// zenh2 copy 2
	this.instance_3 = new lib.zenh27();
	this.instance_3.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(78));

	// zenh2
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(390.2,343.6,0.981,0.981,1,0,0,103.1,266.9);

	this.instance_5 = new lib.zenh30();
	this.instance_5.setTransform(393.6,148.7,0.981,0.259,1,0,0,103,267.1);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(44).to({_off:true,regX:103,regY:267.1,scaleY:0.26,x:393.6,y:148.7},18).wait(16));
	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(44).to({_off:false},18).wait(1).to({regX:83,regY:253.6,scaleY:0.42,x:373.3,y:185.3},0).wait(1).to({scaleY:0.56,x:372.6,y:221.4},0).wait(1).to({scaleY:0.68,x:372.1,y:253.3},0).wait(1).to({scaleY:0.79,x:371.6,y:280.9},0).wait(1).to({scaleY:0.88,x:371.2,y:304.2},0).wait(1).to({scaleY:0.96,x:370.9,y:323.4},0).wait(1).to({scaleY:1.02,x:370.6,y:338.3},0).wait(1).to({scaleY:1.06,x:370.4,y:348.9},0).wait(1).to({scaleY:1.08,x:370.3,y:355.2},0).wait(1).to({regX:103,regY:267,scaleY:1.09,x:389.6,y:372.4},0).to({regX:103.1,regY:266.9,scaleY:0.98,rotation:-4.5,x:400.2,y:343.6},5).wait(1));

	// zenh2
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(341,331.2,0.981,0.981,8.2,0,0,103,266.9);

	this.instance_7 = new lib.zenh30();
	this.instance_7.setTransform(298.9,357.9,0.981,1.126,15.4,0,0,103.1,266.9);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({rotation:15.4,x:309,y:321.2},10).to({regX:103.1,scaleY:0.27,x:349.8,y:161.3},18).wait(1).to({regX:110.5,regY:258.5,scaleY:0.44,x:348.2,y:197},0).wait(1).to({scaleY:0.58,x:339.9,y:229.3},0).wait(1).to({scaleY:0.71,x:332.5,y:257.7},0).wait(1).to({scaleY:0.82,x:326.2,y:282.3},0).wait(1).to({scaleY:0.91,x:320.8,y:303.2},0).wait(1).to({scaleY:0.99,x:316.3,y:320.3},0).wait(1).to({scaleY:1.05,x:312.9,y:333.6},0).wait(1).to({scaleY:1.09,x:310.5,y:343},0).wait(1).to({scaleY:1.12,x:309,y:348.7},0).to({_off:true},1).wait(40));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(38).to({_off:false},0).to({scaleY:0.98,rotation:0.7,x:363.1,y:339.2},9).to({rotation:0.7},1).wait(30));

	// zenh2
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(78));

	// zenh2
	this.instance_9 = new lib.zenh25();
	this.instance_9.setTransform(522.3,337.1,0.981,0.981,0,-9.5,170.5,103.1,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(78));

	// Layer 13
	this.instance_10 = new lib.headb();
	this.instance_10.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(78));

	// Layer 14
	this.instance_11 = new lib.body_back_img();
	this.instance_11.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(78));

	// Layer 15
	this.instance_12 = new lib.zenh30();
	this.instance_12.setTransform(341.7,331,1,1,3.8,0,0,103,266.9);

	this.instance_13 = new lib.zenh30();
	this.instance_13.setTransform(515.4,330.6,1,1,0,-3.5,176.5,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(78));

	// Layer 3
	this.instance_14 = new lib.lipstic3();
	this.instance_14.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_15 = new lib.eyeliner();
	this.instance_15.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_16 = new lib.icorouge();
	this.instance_16.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_17 = new lib.shadows1();
	this.instance_17.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_18 = new lib.lasher();
	this.instance_18.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(78));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,46.7,843.5,570.5);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,45.3,843.5,571.9), new cjs.Rectangle(-24.2,43.8,843.5,573.4), new cjs.Rectangle(-24.2,42.3,843.5,574.9), new cjs.Rectangle(-24.2,40.9,843.5,576.3), new cjs.Rectangle(-24.2,39.5,843.5,577.7), new cjs.Rectangle(-24.2,38.1,843.5,579.1), new cjs.Rectangle(-24.2,36.8,843.5,580.4), new cjs.Rectangle(-24.2,35.6,843.5,581.6), new cjs.Rectangle(-24.2,34.3,843.5,582.9), new cjs.Rectangle(-24.2,32.9,843.5,584.3), new cjs.Rectangle(-24.2,34.9,843.5,582.3), new cjs.Rectangle(-24.2,36.7,843.5,580.5), new cjs.Rectangle(-24.2,38.3,843.5,578.9), new cjs.Rectangle(-24.2,40,843.5,577.2), new cjs.Rectangle(-24.2,41.7,843.5,575.4), new cjs.Rectangle(-24.2,43.5,843.5,573.7), new cjs.Rectangle(-24.2,45.2,843.5,572), new cjs.Rectangle(-24.2,46.9,843.5,570.3), new cjs.Rectangle(-24.2,48.6,843.5,568.6), new cjs.Rectangle(-24.2,50.3,843.5,566.9), rect=new cjs.Rectangle(-24.2,51.5,843.5,565.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,47,843.5,570.2), new cjs.Rectangle(-24.2,42.7,843.5,574.4), new cjs.Rectangle(-24.2,39.1,843.5,578.1), new cjs.Rectangle(-24.2,36.1,843.5,581.1), new cjs.Rectangle(-24.2,33.8,843.5,599.7), new cjs.Rectangle(-24.2,32.2,843.5,622), new cjs.Rectangle(-24.2,31.1,843.5,635.4), new cjs.Rectangle(-24.2,39,843.5,598.4), new cjs.Rectangle(-24.2,42.7,843.5,588.3), new cjs.Rectangle(-24.2,46.4,843.5,577.9), new cjs.Rectangle(-24.2,50.3,843.5,567.4), rect=new cjs.Rectangle(-24.2,51.5,843.5,565.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,51.5,843.5,566.3), new cjs.Rectangle(-24.2,51.5,843.5,579.4), new cjs.Rectangle(-24.2,51.5,843.5,580.8), new cjs.Rectangle(-24.2,51.5,843.5,567.5), rect=new cjs.Rectangle(-24.2,51.5,843.5,565.7), rect, rect, rect];


(lib.anim3_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_1 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(1));

	// Layer 2
	this.instance = new lib.ploy2();
	this.instance.setTransform(160.7,262.9,1.381,1.381,0,21.4,-158.6,21.1,119.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2));

	// zenh2 copy 2
	this.instance_1 = new lib.zenh27();
	this.instance_1.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(1));

	// zenh2
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(390.2,343.6,0.981,0.981,1,0,0,103.1,266.9);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).wait(1));

	// zenh2
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(341,331.2,0.981,0.981,8.2,0,0,103,266.9);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).wait(1));

	// zenh2
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({_off:false},0).wait(1));

	// zenh2
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(522.3,337.1,0.981,0.981,0,-9.5,170.5,103.1,267);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).wait(1));

	// Layer 13
	this.instance_6 = new lib.headb();
	this.instance_6.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).wait(1));

	// Layer 14
	this.instance_7 = new lib.body_back_img();
	this.instance_7.setTransform(200.5,84);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({_off:false},0).wait(1));

	// Layer 15
	this.instance_8 = new lib.zenh30();
	this.instance_8.setTransform(341.7,331,1,1,3.8,0,0,103,266.9);

	this.instance_9 = new lib.zenh30();
	this.instance_9.setTransform(515.4,330.6,1,1,0,-3.5,176.5,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_9},{t:this.instance_8}]},1).wait(1));

	// zenh2 copy
	this.instance_10 = new lib.zenh30();
	this.instance_10.setTransform(506.1,373.7,1,1,0,0,180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({_off:true},1).wait(1));

	// zenh2 copy
	this.instance_11 = new lib.zenh30();
	this.instance_11.setTransform(529.5,344.3,1,1.093,0,-7,173,103.2,266.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({_off:true},1).wait(1));

	// zenh2
	this.instance_12 = new lib.zenh30();
	this.instance_12.setTransform(339.4,373.5,1,1,0,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({_off:true},1).wait(1));

	// zenh2
	this.instance_13 = new lib.zenh30();
	this.instance_13.setTransform(327.9,327.4,1,1.012,5.3,0,0,102.9,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({_off:true},1).wait(1));

	// hairbase1
	this.instance_14 = new lib.hairbase1();
	this.instance_14.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_15 = new lib.eyes1();
	this.instance_15.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({_off:true},1).wait(1));

	// sle_head copy 4
	this.instance_16 = new lib.shad1();
	this.instance_16.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_17 = new lib.lips1();
	this.instance_17.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_18 = new lib.eyebr();
	this.instance_18.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).to({state:[]},1).wait(1));

	// Bitmap 11
	this.instance_19 = new lib.face0();
	this.instance_19.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).to({_off:true},1).wait(1));

	// Layer 6
	this.instance_20 = new lib.mekebody_img();
	this.instance_20.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).to({_off:true},1).wait(1));

	// Symbol 66
	this.instance_21 = new lib.zenh25();
	this.instance_21.setTransform(428.4,368.4,1,1,0,0,180,103,266.9);

	this.instance_22 = new lib.zenh25();
	this.instance_22.setTransform(398.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_23 = new lib.zenh25();
	this.instance_23.setTransform(366.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_24 = new lib.zenh25();
	this.instance_24.setTransform(478.4,368.4,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21}]}).to({state:[]},1).wait(1));

	// Layer 16
	this.instance_25 = new lib.lipstic3();
	this.instance_25.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_26 = new lib.eyeliner();
	this.instance_26.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_27 = new lib.icorouge();
	this.instance_27.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_28 = new lib.shadows1();
	this.instance_28.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_29 = new lib.lasher();
	this.instance_29.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_30 = new lib.shelf2();
	this.instance_30.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_31 = new lib.shelf2();
	this.instance_31.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25}]}).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,43.7,843.5,587.9);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,46.7,843.5,570.5)];


(lib.anim3_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_90 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(90).call(this.frame_90).wait(1));

	// Layer 2
	this.instance = new lib.ploy25();
	this.instance.setTransform(203.7,272.1,1.381,1.381,0,14.5,-165.5,20.9,119.2);

	this.instance_1 = new lib.ploy26();
	this.instance_1.setTransform(65.7,458.2,1.38,1.38,0,104.3,-75.7,20.9,119.2);
	this.instance_1._off = true;

	this.instance_2 = new lib.ploy2();
	this.instance_2.setTransform(160.7,262.9,1.381,1.381,0,21.4,-158.6,21.1,119.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},10).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},9).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_2}]},11).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,scaleX:1.38,scaleY:1.38,skewX:104.3,skewY:-75.7,x:65.7,y:458.2},10).wait(30).to({_off:false,scaleX:1.38,scaleY:1.38,skewX:104.5,skewY:-75.5,x:76.7,y:442.3},0).to({_off:true,x:229.5,y:518.4},9).wait(30).to({_off:false,skewX:111.4,skewY:-68.6,x:205.8,y:504.5},0).to({_off:true,regX:21.1,skewX:21.4,skewY:-158.6,x:160.7,y:262.9},11).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},10).to({scaleX:1.38,scaleY:1.38,skewX:123,skewY:-57,x:78.8,y:428.4},2).to({skewX:97,skewY:-83,x:98.5,y:383.6},3).to({regY:119.3,scaleX:1.38,scaleY:1.38,skewX:107.8,skewY:-72.2,x:118.1,y:338.6},3).to({regY:119.2,skewX:90,skewY:-90,x:131.3,y:308.6},2).to({skewX:116,skewY:-64,x:150.9,y:263.8},3).to({skewX:81.7,skewY:-98.3,x:170.7,y:218.8},3).to({regX:20.8,scaleX:1.38,scaleY:1.38,skewX:107.5,skewY:-72.5,x:190.3,y:174},3).to({regX:20.9,scaleX:1.38,scaleY:1.38,skewX:74.5,skewY:-105.5,x:203.6,y:144.1},2).wait(1).to({regX:21,regY:119.1,skewX:80.8,skewY:-99.2,x:177,y:206.5},0).wait(1).to({skewX:86.3,skewY:-93.7,x:153.6,y:261.7},0).wait(1).to({skewX:91.2,skewY:-88.8,x:133.3,y:309.6},0).wait(1).to({skewX:95.2,skewY:-84.8,x:116,y:350.1},0).wait(1).to({skewX:98.6,skewY:-81.4,x:101.9,y:383.3},0).wait(1).to({skewX:101.2,skewY:-78.8,x:91,y:409.1},0).wait(1).to({skewX:103,skewY:-77,x:83.2,y:427.5},0).wait(1).to({skewX:104.1,skewY:-75.9,x:78.4,y:438.5},0).to({_off:true},1).to({_off:false,regX:20.9,regY:119.2,skewX:104.5,skewY:-75.5,x:229.5,y:518.4},9).to({scaleX:1.38,scaleY:1.38,skewX:71.3,skewY:-108.7,x:231.9,y:488.7},2).to({skewX:98.3,skewY:-81.7,x:234.3,y:458.8},2).to({skewX:63.8,skewY:-116.2,x:238,y:414.1},3).to({scaleX:1.38,scaleY:1.38,skewX:89.5,skewY:-90.5,x:241.6,y:369.5},3).to({scaleX:1.38,scaleY:1.38,skewX:70,skewY:-110,x:245.3,y:324.6},3).to({skewX:82,skewY:-98,x:247.7,y:294.9},2).to({regX:21,scaleX:1.38,scaleY:1.38,skewX:64,skewY:-116,x:250.1,y:265},2).to({regX:20.9,scaleX:1.38,scaleY:1.38,skewX:74.5,skewY:-105.5,x:253.6,y:220.4},3).wait(1).to({regX:21,regY:119.1,skewX:81.5,skewY:-98.5,x:244.6,y:274.2},0).wait(1).to({skewX:87.8,skewY:-92.2,x:236.5,y:322.6},0).wait(1).to({skewX:93.3,skewY:-86.7,x:229.4,y:365.2},0).wait(1).to({skewX:98.1,skewY:-81.9,x:223.2,y:402.1},0).wait(1).to({skewX:102.2,skewY:-77.8,x:218,y:433.4},0).wait(1).to({skewX:105.5,skewY:-74.5,x:213.6,y:459},0).wait(1).to({skewX:108.1,skewY:-71.9,x:210.3,y:478.9},0).wait(1).to({skewX:110,skewY:-70,x:208,y:493.1},0).wait(1).to({skewX:111.1,skewY:-68.9,x:206.5,y:501.6},0).to({_off:true},1).wait(12));

	// zenh2 copy
	this.instance_3 = new lib.zenh30();
	this.instance_3.setTransform(506.1,373.7,1,1,0,0,180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(91));

	// zenh2 copy
	this.instance_4 = new lib.zenh30();
	this.instance_4.setTransform(529.5,344.3,1,1.093,0,-7,173,103.2,266.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(91));

	// zenh2
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(336.4,369.1,1,1,0,0,0,103.1,266.9);

	this.instance_6 = new lib.zenh30();
	this.instance_6.setTransform(354.8,206.2,1,0.279,0,0,0,103.1,266.9);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(49).to({_off:true,scaleY:0.28,x:354.8,y:206.2},20).wait(22));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(49).to({_off:false},20).wait(1).to({regX:83,regY:253.6,scaleY:0.42,x:331.2,y:231.6},0).wait(1).to({scaleY:0.54,x:328.1,y:257.7},0).wait(1).to({scaleY:0.65,x:325.3,y:280.7},0).wait(1).to({scaleY:0.74,x:322.9,y:300.7},0).wait(1).to({scaleY:0.82,x:320.9,y:317.5},0).wait(1).to({scaleY:0.89,x:319.2,y:331.3},0).wait(1).to({scaleY:0.94,x:317.9,y:342.1},0).wait(1).to({scaleY:0.97,x:317,y:349.7},0).wait(1).to({scaleY:0.99,x:316.4,y:354.3},0).wait(1).to({regX:103.1,regY:266.9,scaleY:1,x:336.4,y:369.1},0).to({scaleY:0.79,x:342.4,y:324.7},5).to({scaleY:1,x:339.4,y:373.5},6).wait(1));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(319.2,339.4,1,1.012,7.2,0,0,103,266.9);

	this.instance_8 = new lib.zenh30();
	this.instance_8.setTransform(352.2,141.9,1,0.265,15.9,0,0,103,266.8);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({rotation:15.9,x:279.9,y:302.6},10).to({_off:true,regY:266.8,scaleY:0.27,rotation:15.9,x:352.2,y:141.9},21).wait(60));
	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10).to({_off:false},21).wait(1).to({regX:83,regY:253.6,scaleY:0.44,x:318.3,y:168.3},0).wait(1).to({scaleY:0.59,x:304.6,y:199.4},0).wait(1).to({scaleY:0.72,x:292.6,y:226.3},0).wait(1).to({scaleY:0.83,x:282.5,y:249.2},0).wait(1).to({scaleY:0.92,x:274.3,y:267.8},0).wait(1).to({scaleY:0.99,x:267.9,y:282.3},0).wait(1).to({scaleY:1.04,x:263.3,y:292.7},0).wait(1).to({scaleY:1.07,x:260.5,y:298.9},0).wait(1).to({regX:103,regY:266.8,scaleY:1.08,x:274.9,y:320.2},0).to({regX:102.9,regY:266.9,scaleX:1,scaleY:0.84,rotation:15.8,x:292.4,y:258.2},3).to({scaleX:1,scaleY:1.01,rotation:5.3,x:327.9,y:327.4},6).to({rotation:5.3},20).wait(22));

	// hairbase1
	this.instance_9 = new lib.hairbase1();
	this.instance_9.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(91));

	// Layer 9
	this.instance_10 = new lib.eyes1();
	this.instance_10.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(91));

	// sle_head copy 4
	this.instance_11 = new lib.shad1();
	this.instance_11.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_12 = new lib.lips1();
	this.instance_12.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_13 = new lib.eyebr();
	this.instance_13.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(91));

	// Bitmap 11
	this.instance_14 = new lib.face0();
	this.instance_14.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(91));

	// Layer 6
	this.instance_15 = new lib.mekebody_img();
	this.instance_15.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(91));

	// Symbol 66
	this.instance_16 = new lib.zenh25();
	this.instance_16.setTransform(428.4,368.4,1,1,0,0,180,103,266.9);

	this.instance_17 = new lib.zenh25();
	this.instance_17.setTransform(398.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_18 = new lib.zenh25();
	this.instance_18.setTransform(366.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_19 = new lib.zenh25();
	this.instance_19.setTransform(478.4,368.4,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(91));

	// Layer 3
	this.instance_20 = new lib.lipstic3();
	this.instance_20.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_21 = new lib.eyeliner();
	this.instance_21.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_22 = new lib.icorouge();
	this.instance_22.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_23 = new lib.shadows1();
	this.instance_23.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_24 = new lib.lasher();
	this.instance_24.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_25 = new lib.shelf2();
	this.instance_25.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_26 = new lib.shelf2();
	this.instance_26.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20}]}).wait(91));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,43.7,843.5,588.6);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,42.8,843.5,589.4), new cjs.Rectangle(-24.2,38.5,843.5,593.7), new cjs.Rectangle(-24.2,34.1,843.5,598.2), new cjs.Rectangle(-24.2,30,843.5,602.3), new cjs.Rectangle(-24.2,25.7,843.5,606.5), new cjs.Rectangle(-34.6,21.6,853.9,610.7), new cjs.Rectangle(-54.8,17.5,874.1,614.8), new cjs.Rectangle(-71,13.5,890.3,618.7), new cjs.Rectangle(-86.5,9.7,905.8,622.6), new cjs.Rectangle(-101.4,5.5,920.7,626.7), new cjs.Rectangle(-91.1,7.7,910.4,624.6), new cjs.Rectangle(-76.6,9.6,895.9,622.6), new cjs.Rectangle(-77.3,11.5,896.6,620.7), new cjs.Rectangle(-74.6,13.5,893.9,618.7), new cjs.Rectangle(-68.3,15.5,887.6,616.8), new cjs.Rectangle(-62,17.4,881.3,614.9), new cjs.Rectangle(-55.3,19.3,874.6,613), new cjs.Rectangle(-48,21.1,867.3,611.1), new cjs.Rectangle(-42.3,23.1,861.6,609.2), new cjs.Rectangle(-32.7,25.1,852,607.2), new cjs.Rectangle(-29.1,27,848.4,605.3), new cjs.Rectangle(-24.2,28.9,843.5,603.4), new cjs.Rectangle(-24.2,30.8,843.5,601.5), new cjs.Rectangle(-24.2,32.7,843.5,599.6), new cjs.Rectangle(-24.2,34.7,843.5,597.6), new cjs.Rectangle(-24.2,36.6,843.5,595.7), new cjs.Rectangle(-24.2,38.5,843.5,593.8), new cjs.Rectangle(-24.2,40.4,843.5,591.9), new cjs.Rectangle(-24.2,42.3,843.5,589.9), new cjs.Rectangle(-24.2,43.7,843.5,588.6), new cjs.Rectangle(-24.2,39.9,843.5,592.4), new cjs.Rectangle(-24.2,34.2,843.5,598.1), new cjs.Rectangle(-24.2,29,843.5,603.3), new cjs.Rectangle(-31.6,24.4,850.9,607.8), new cjs.Rectangle(-50.5,20.6,869.8,611.6), new cjs.Rectangle(-65.4,17.5,884.7,614.8), new cjs.Rectangle(-76.5,15.1,895.8,617.1), new cjs.Rectangle(-84.3,13.4,903.6,618.9), new cjs.Rectangle(-88.8,12.3,908.1,620), new cjs.Rectangle(-89.4,11.6,908.7,620.6), new cjs.Rectangle(-72.3,12.1,891.6,620.2), new cjs.Rectangle(-55.4,12.1,874.7,620.1), new cjs.Rectangle(-38.4,12,857.7,620.3), new cjs.Rectangle(-24.2,18.3,843.5,614), new cjs.Rectangle(-24.2,24.5,843.5,607.7), new cjs.Rectangle(-24.2,30.8,843.5,601.5), new cjs.Rectangle(-24.2,37.3,843.5,594.9), rect=new cjs.Rectangle(-24.2,43.7,843.5,588.6), rect, rect=new cjs.Rectangle(-24.2,43.7,843.5,587.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim3_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_90 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(90).call(this.frame_90).wait(1));

	// Layer 2
	this.instance = new lib.ploy25();
	this.instance.setTransform(602.7,282.6,1.381,1.381,-15,0,0,21,119.1);

	this.instance_1 = new lib.ploy26();
	this.instance_1.setTransform(629.7,566.8,1.381,1.381,-60,0,0,20.9,119.1);
	this.instance_1._off = true;

	this.instance_2 = new lib.ploy2();
	this.instance_2.setTransform(203.7,272.1,1.381,1.381,0,14.5,-165.5,20.9,119.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},10).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},8).to({state:[{t:this.instance_1}]},23).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},12).to({state:[{t:this.instance_2}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,regX:20.9,rotation:-60,x:629.7,y:566.8},10).wait(27).to({_off:false,rotation:-75,x:597.7,y:556.4},0).to({_off:true,x:771.8,y:504.5},8).wait(32).to({_off:false,y:492},0).to({regY:119.2,rotation:7.5,x:203.7,y:272.1},12).to({_off:true,rotation:0,skewX:14.5,skewY:-165.5},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},10).to({scaleX:1.38,scaleY:1.38,rotation:-98.1,x:625.1,y:529.3},2).to({regX:21,scaleX:1.38,scaleY:1.38,rotation:-59.9,x:620.5,y:491.4},2).to({scaleX:1.38,scaleY:1.38,rotation:-89.9,x:615.8,y:453.6},2).to({regX:20.9,regY:119.2,scaleX:1.38,scaleY:1.38,rotation:-60,x:608.9,y:397.1},3).to({regY:119.1,scaleX:1.38,scaleY:1.38,rotation:-96.8,x:604.1,y:359.4},2).to({scaleX:1.38,scaleY:1.38,rotation:-59.9,x:597,y:302.7},3).to({regY:119.2,scaleX:1.38,scaleY:1.38,rotation:-104.9,x:592.6,y:265},2).to({regY:119.1,scaleX:1.38,scaleY:1.38,rotation:-60,x:587.7,y:227.2},2).wait(1).to({regX:21,rotation:-63.1,x:589.8,y:296.2},0).wait(1).to({rotation:-65.9,x:591.7,y:357.1},0).wait(1).to({rotation:-68.3,x:593.3,y:409.9},0).wait(1).to({rotation:-70.4,x:594.7,y:454.7},0).wait(1).to({rotation:-72,x:595.8,y:491.2},0).wait(1).to({rotation:-73.3,x:596.6,y:519.6},0).wait(1).to({rotation:-74.3,x:597.3,y:540},0).wait(1).to({rotation:-74.8,x:597.6,y:552.2},0).to({_off:true},1).to({_off:false,regX:20.9,rotation:-75,x:771.8,y:504.5},8).to({x:643.7,y:156},23).wait(1).to({regX:21,x:670.6,y:226.4},0).wait(1).to({x:694.3,y:288.6},0).wait(1).to({x:714.9,y:342.5},0).wait(1).to({x:732.3,y:388.2},0).wait(1).to({x:746.5,y:425.5},0).wait(1).to({x:757.6,y:454.6},0).wait(1).to({x:765.5,y:475.3},0).wait(1).to({x:770.2,y:487.8},0).to({_off:true},1).wait(14));

	// zenh2 copy
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(506.1,369.7,1,1,0,0,180,103.1,266.9);

	this.instance_4 = new lib.zenh30();
	this.instance_4.setTransform(479.7,228.2,0.776,0.368,0,0,180,103.1,266.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10).to({_off:true,scaleX:0.78,scaleY:0.37,x:479.7,y:228.2},18).wait(63));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10).to({_off:false},18).wait(1).to({regX:83,regY:253.6,scaleX:0.82,scaleY:0.54,x:501.8,y:260.6},0).wait(1).to({scaleX:0.86,scaleY:0.69,x:507.5,y:293.4},0).wait(1).to({scaleX:0.9,scaleY:0.82,x:512.5,y:321.9},0).wait(1).to({scaleX:0.93,scaleY:0.93,x:516.7,y:346},0).wait(1).to({scaleX:0.96,scaleY:1.02,x:520.1,y:365.8},0).wait(1).to({scaleX:0.98,scaleY:1.09,x:522.8,y:381.1},0).wait(1).to({scaleX:0.99,scaleY:1.14,x:524.7,y:392.1},0).wait(1).to({scaleX:1,scaleY:1.17,x:525.8,y:398.6},0).wait(1).to({regX:103.1,regY:266.9,scaleX:1,scaleY:1.18,x:506.1,y:416.6},0).wait(1).to({regX:83,regY:253.6,scaleY:1.16,x:526,y:396.3},0).wait(1).to({scaleY:1.1,x:525.2,y:382.7},0).wait(1).to({scaleY:1,x:524,y:359.9},0).wait(1).to({regX:103.1,regY:266.9,scaleY:0.85,x:502.1,y:339.4},0).to({scaleY:1,x:506.1,y:369.7},4).to({y:373.7},23).wait(23));

	// zenh2 copy
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(518.9,334.9,1,0.973,0,-3,177,103.1,266.9);

	this.instance_6 = new lib.zenh30();
	this.instance_6.setTransform(521.1,171.2,1,0.352,0,-18,162,103.1,267);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(37).to({regX:103.2,skewX:-18,skewY:162,x:572.9,y:308.9},8).to({_off:true,regX:103.1,regY:267,scaleY:0.35,x:521.1,y:171.2},23).wait(23));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(45).to({_off:false},23).wait(1).to({regX:83,regY:253.6,scaleY:0.52,x:552,y:196.7},0).wait(1).to({scaleY:0.67,x:563.7,y:228.7},0).wait(1).to({scaleY:0.8,x:573.8,y:256.4},0).wait(1).to({scaleY:0.91,x:582.4,y:279.8},0).wait(1).to({scaleY:1,x:589.5,y:299},0).wait(1).to({scaleY:1.07,x:594.9,y:313.9},0).wait(1).to({scaleY:1.12,x:598.8,y:324.5},0).wait(1).to({scaleY:1.14,x:601.1,y:330.9},0).wait(1).to({regX:103.1,regY:266.9,scaleY:1.15,x:587.6,y:353.9},0).to({regY:267,scaleY:0.79,x:558.4,y:263.9},6).to({regX:103.2,regY:266.8,scaleY:1.09,skewX:-7,skewY:173,x:529.5,y:344.3},7).wait(1));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(336.4,369.1,1,1,0,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(91));

	// zenh2
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(319.2,339.4,1,1.012,7.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(91));

	// hairbase1
	this.instance_9 = new lib.hairbase1();
	this.instance_9.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(91));

	// Layer 9
	this.instance_10 = new lib.eyes1();
	this.instance_10.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(91));

	// sle_head copy 4
	this.instance_11 = new lib.shad1();
	this.instance_11.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_12 = new lib.lips1();
	this.instance_12.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_13 = new lib.eyebr();
	this.instance_13.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(91));

	// Bitmap 11
	this.instance_14 = new lib.face0();
	this.instance_14.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(91));

	// Layer 6
	this.instance_15 = new lib.mekebody_img();
	this.instance_15.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(91));

	// Symbol 66
	this.instance_16 = new lib.zenh25();
	this.instance_16.setTransform(428.4,368.4,1,1,0,0,180,103,266.9);

	this.instance_17 = new lib.zenh25();
	this.instance_17.setTransform(398.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_18 = new lib.zenh25();
	this.instance_18.setTransform(366.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_19 = new lib.zenh25();
	this.instance_19.setTransform(478.4,368.4,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(91));

	// Layer 3
	this.instance_20 = new lib.lipstic3();
	this.instance_20.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_21 = new lib.eyeliner();
	this.instance_21.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_22 = new lib.icorouge();
	this.instance_22.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_23 = new lib.shadows1();
	this.instance_23.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_24 = new lib.lasher();
	this.instance_24.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_25 = new lib.shelf2();
	this.instance_25.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_26 = new lib.shelf2();
	this.instance_26.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20}]}).wait(91));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,47.1,843.5,585.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,47.1,843.5,588.6), new cjs.Rectangle(-24.2,47.1,843.5,608.1), new cjs.Rectangle(-24.2,47.1,843.5,630.4), rect=new cjs.Rectangle(-24.2,47.1,843.5,585.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,47.1,843.5,605.6), new cjs.Rectangle(-24.2,47.1,843.5,629), new cjs.Rectangle(-24.2,47.1,843.5,643.1), new cjs.Rectangle(-24.2,47.1,843.5,647.8), new cjs.Rectangle(-24.2,47.1,843.5,638.1), new cjs.Rectangle(-24.2,47.1,843.5,609.3), new cjs.Rectangle(-24.2,42.5,847.8,589.8), new cjs.Rectangle(-24.2,37.9,869.6,594.4), new cjs.Rectangle(-24.2,33.5,891.4,598.8), new cjs.Rectangle(-24.2,29.4,913.1,602.8), new cjs.Rectangle(-24.2,25.6,934.9,606.6), new cjs.Rectangle(-24.2,21.9,963.2,610.4), new cjs.Rectangle(-24.2,23.4,957.5,608.9), new cjs.Rectangle(-24.2,24.6,951.9,607.6), new cjs.Rectangle(-24.2,25.8,946.3,606.5), new cjs.Rectangle(-24.2,27,940.8,605.2), new cjs.Rectangle(-24.2,28.3,935.2,604), new cjs.Rectangle(-24.2,29.4,929.6,602.9), new cjs.Rectangle(-24.2,30.6,924.1,601.6), new cjs.Rectangle(-24.2,31.9,918.5,600.4), new cjs.Rectangle(-24.2,33.1,912.9,599.2), new cjs.Rectangle(-24.2,34.3,907.4,598), new cjs.Rectangle(-24.2,35.5,901.8,596.7), new cjs.Rectangle(-24.2,36.7,896.2,595.5), new cjs.Rectangle(-24.2,38,890.6,594.3), new cjs.Rectangle(-24.2,39.1,885.1,593.1), new cjs.Rectangle(-24.2,40.4,879.5,591.9), new cjs.Rectangle(-24.2,41.6,873.9,590.7), new cjs.Rectangle(-24.2,42.7,868.4,589.5), new cjs.Rectangle(-24.2,44,862.8,588.2), new cjs.Rectangle(-24.2,45.2,857.2,587), new cjs.Rectangle(-24.2,46.4,851.7,585.8), new cjs.Rectangle(-24.2,47.1,846.1,585.1), new cjs.Rectangle(-24.2,47.1,843.5,585.1), new cjs.Rectangle(-24.2,43.6,843.5,588.6), new cjs.Rectangle(-24.2,40.2,861.9,592), new cjs.Rectangle(-24.2,36.9,885.7,595.3), new cjs.Rectangle(-24.2,34.1,906.2,598.2), new cjs.Rectangle(-24.2,31.6,923.6,600.6), new cjs.Rectangle(-24.2,29.7,937.8,602.6), new cjs.Rectangle(-24.2,28.1,948.9,604.1), new cjs.Rectangle(-24.2,27,956.8,605.3), new cjs.Rectangle(-24.2,26.4,961.5,609.4), new cjs.Rectangle(-24.2,25.8,956.8,614.8), new cjs.Rectangle(-24.2,26.2,904,606.1), new cjs.Rectangle(-24.2,26.3,849.2,606), new cjs.Rectangle(-24.2,26.2,843.5,606), new cjs.Rectangle(-24.2,26.3,843.5,605.9), new cjs.Rectangle(-24.2,26.4,843.5,605.9), new cjs.Rectangle(-24.2,26,843.5,606.3), new cjs.Rectangle(-24.2,28.6,843.5,603.6), new cjs.Rectangle(-24.2,30.9,843.5,601.3), new cjs.Rectangle(-24.2,33.3,843.5,599), new cjs.Rectangle(-24.2,35.9,843.5,596.3), new cjs.Rectangle(-24.2,38.4,843.5,593.9), new cjs.Rectangle(-24.2,40.9,843.5,591.4), new cjs.Rectangle(-24.2,43.7,843.5,588.6)];


(lib.anim3_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_10 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(10).call(this.frame_10).wait(1));

	// Слой 3
	this.instance = new lib.ploy25();
	this.instance.setTransform(797.6,349.1,1,1,0,0,0,37.6,119.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(10));

	// Layer 2
	this.instance_1 = new lib.ploy2();
	this.instance_1.setTransform(602.8,726.3,1,1,-45,0,0,20.9,119.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:21,regY:119.1,scaleX:1.38,scaleY:1.38,rotation:-15,x:602.7,y:282.6},10).wait(1));

	// zenh2 copy
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(506.1,369.7,1,1,0,0,180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(11));

	// zenh2 copy
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(518.9,334.9,1,0.973,0,-3,177,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(11));

	// zenh2
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(336.4,369.1,1,1,0,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(11));

	// zenh2
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(319.2,339.4,1,1.012,7.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(11));

	// hairbase1
	this.instance_6 = new lib.hairbase1();
	this.instance_6.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(11));

	// Layer 9
	this.instance_7 = new lib.eyes1();
	this.instance_7.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11));

	// sle_head copy 4
	this.instance_8 = new lib.shad1();
	this.instance_8.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_9 = new lib.lips1();
	this.instance_9.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_10 = new lib.eyebr();
	this.instance_10.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(11));

	// Bitmap 11
	this.instance_11 = new lib.face0();
	this.instance_11.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(11));

	// Layer 6
	this.instance_12 = new lib.mekebody_img();
	this.instance_12.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(11));

	// Symbol 66
	this.instance_13 = new lib.zenh25();
	this.instance_13.setTransform(428.4,368.4,1,1,0,0,180,103,266.9);

	this.instance_14 = new lib.zenh25();
	this.instance_14.setTransform(398.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_15 = new lib.zenh25();
	this.instance_15.setTransform(366.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_16 = new lib.zenh25();
	this.instance_16.setTransform(478.4,368.4,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(11));

	// Layer 3
	this.instance_17 = new lib.lipstic3();
	this.instance_17.setTransform(646.7,394.6,1,1,0,0,0,29.1,63.9);

	this.instance_18 = new lib.eyeliner();
	this.instance_18.setTransform(727.5,353.1,1,1,0,0,0,9,119.5);

	this.instance_19 = new lib.icorouge();
	this.instance_19.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_20 = new lib.shadows1();
	this.instance_20.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_21 = new lib.lasher();
	this.instance_21.setTransform(685.9,434.5,1,1,0,0,0,11.5,30.6);

	this.instance_22 = new lib.shelf2();
	this.instance_22.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_23 = new lib.shelf2();
	this.instance_23.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(11));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,47.1,862.6,778.1);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,47.1,843.5,740.9), new cjs.Rectangle(-24.2,47.1,843.5,703.9), new cjs.Rectangle(-24.2,47.1,843.5,666.8), new cjs.Rectangle(-24.2,47.1,843.5,629.6), new cjs.Rectangle(-24.2,47.1,843.5,592.3), rect=new cjs.Rectangle(-24.2,47.1,843.5,585.7), rect, rect, rect, rect];


(lib.anim2_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 6
	this.instance = new lib.lasher();
	this.instance.setTransform(242.7,315.3,1,1,4,0,0,11.4,30.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:11.5,regY:30.7,rotation:109,x:268.6,y:209.6},9).to({regY:30.8,scaleX:1,scaleY:1,rotation:90.3,x:262.9,y:214.1},4).to({regY:30.7,rotation:101.8,x:257.1,y:218.5},4).to({regX:11.4,rotation:83.3,x:251.3,y:223},4).to({regX:11.5,scaleX:1,scaleY:1,rotation:94,x:244.1,y:228.5},5).to({rotation:74.7,x:236.9,y:239.4},5).to({rotation:86.2,x:231.2,y:248.1},4).to({regX:11.4,scaleX:1,scaleY:1,rotation:73.5,x:225.4,y:256.7},4).to({regY:30.8,scaleX:1,scaleY:1,rotation:79,x:219.6,y:265.5},4).to({rotation:94,x:219.7,y:635.6},9).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(54));

	// Layer 8
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(54));

	// Layer 2
	this.instance_7 = new lib.rouge1();
	this.instance_7.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(54));

	// Layer 10
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(54));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(54));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(54));

	// Layer 17 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_1 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_2 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_3 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_4 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_5 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_6 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_7 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_8 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_9 = new cjs.Graphics().p("AXTZ5IAA0nIAOAAIAAiiIQ1AAIAAXJg");
	var mask_graphics_10 = new cjs.Graphics().p("AW4Z5IAA0nIAOAAIAAiiIRQAAIAAXJg");
	var mask_graphics_11 = new cjs.Graphics().p("AWcZ5IAA0nIAPAAIAAiiIRrAAIAAXJg");
	var mask_graphics_12 = new cjs.Graphics().p("AWAZ5IAA0nIAPAAIAAiiISHAAIAAXJg");
	var mask_graphics_13 = new cjs.Graphics().p("AVlZ5IAA0nIAPAAIAAiiISiAAIAAXJg");
	var mask_graphics_14 = new cjs.Graphics().p("AVJZ5IAA0nIAQAAIAAiiIS9AAIAAXJg");
	var mask_graphics_15 = new cjs.Graphics().p("AUtZ5IAA0nIARAAIAAiiITYAAIAAXJg");
	var mask_graphics_16 = new cjs.Graphics().p("AUSZ5IAA0nIAQAAIAAiiIT0AAIAAXJg");
	var mask_graphics_17 = new cjs.Graphics().p("AT2Z5IAA0nIARAAIAAiiIUPAAIAAXJg");
	var mask_graphics_18 = new cjs.Graphics().p("ATaZ5IAA0nIASAAIAAiiIUqAAIAAXJg");
	var mask_graphics_19 = new cjs.Graphics().p("AS/Z5IAA0nIARAAIAAiiIVGAAIAAXJg");
	var mask_graphics_20 = new cjs.Graphics().p("ASjZ5IAA0nIASAAIAAiiIVhAAIAAXJg");
	var mask_graphics_21 = new cjs.Graphics().p("ASHZ5IAA0nIATAAIAAiiIV8AAIAAXJg");
	var mask_graphics_22 = new cjs.Graphics().p("ARsZ5IAA0nIASAAIAAiiIWYAAIAAXJg");
	var mask_graphics_23 = new cjs.Graphics().p("ARQZ5IAA0nIATAAIAAiiIWzAAIAAXJg");
	var mask_graphics_24 = new cjs.Graphics().p("AQ0Z5IAA0nIAUAAIAAiiIXOAAIAAXJg");
	var mask_graphics_25 = new cjs.Graphics().p("AQZZ5IAA0nIAUAAIAAiiIXpAAIAAXJg");
	var mask_graphics_26 = new cjs.Graphics().p("AP9Z5IAA0nIAUAAIAAiiIYFAAIAAXJg");
	var mask_graphics_27 = new cjs.Graphics().p("APiZ5IAA0nIAUAAIAAiiIYgAAIAAXJg");
	var mask_graphics_28 = new cjs.Graphics().p("APGZ5IAA0nIAVAAIAAiiIY7AAIAAXJg");
	var mask_graphics_29 = new cjs.Graphics().p("AOqZ5IAA0nIAVAAIAAiiIZXAAIAAXJg");
	var mask_graphics_30 = new cjs.Graphics().p("AOPZ5IAA0nIAVAAIAAiiIZyAAIAAXJg");
	var mask_graphics_31 = new cjs.Graphics().p("ANzZ5IAA0nIAWAAIAAiiIaNAAIAAXJg");
	var mask_graphics_32 = new cjs.Graphics().p("ANXZ5IAA0nIAWAAIAAiiIapAAIAAXJg");
	var mask_graphics_33 = new cjs.Graphics().p("AM8Z5IAA0nIAWAAIAAiiIbEAAIAAXJg");
	var mask_graphics_34 = new cjs.Graphics().p("AMgZ5IAA0nIAXAAIAAiiIbfAAIAAXJg");
	var mask_graphics_35 = new cjs.Graphics().p("AMEZ5IAA0nIAXAAIAAiiIb7AAIAAXJg");
	var mask_graphics_36 = new cjs.Graphics().p("ALpZ5IAA0nIAXAAIAAiiIcWAAIAAXJg");
	var mask_graphics_37 = new cjs.Graphics().p("ALNZ5IAA0nIAYAAIAAiiIcxAAIAAXJg");
	var mask_graphics_38 = new cjs.Graphics().p("AKxZ5IAA0nIAZAAIAAiiIdMAAIAAXJg");
	var mask_graphics_39 = new cjs.Graphics().p("AKWZ5IAA0nIAYAAIAAiiIdoAAIAAXJg");
	var mask_graphics_40 = new cjs.Graphics().p("AJ6Z5IAA0nIAZAAIAAiiIeDAAIAAXJg");
	var mask_graphics_41 = new cjs.Graphics().p("AJeZ5IAA0nIAaAAIAAiiIeeAAIAAXJg");
	var mask_graphics_42 = new cjs.Graphics().p("AJDZ5IAA0nIAZAAIAAiiIe6AAIAAXJg");
	var mask_graphics_43 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_44 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_45 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_46 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_47 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_48 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_49 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_50 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_51 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_52 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");
	var mask_graphics_53 = new cjs.Graphics().p("AInZ5IAA0nIAaAAIAAiiIfVAAIAAXJg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_1,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_2,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_3,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_4,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_5,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_6,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_7,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_8,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_9,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_10,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_11,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_12,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_13,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_14,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_15,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_16,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_17,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_18,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_19,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_20,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_21,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_22,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_23,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_24,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_25,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_26,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_27,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_28,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_29,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_30,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_31,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_32,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_33,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_34,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_35,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_36,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_37,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_38,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_39,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_40,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_41,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_42,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_43,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_44,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_45,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_46,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_47,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_48,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_49,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_50,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_51,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_52,x:258.3,y:165.7}).wait(1).to({graphics:mask_graphics_53,x:258.3,y:165.7}).wait(1));

	// Layer 15
	this.instance_16 = new lib.eye15();
	this.instance_16.setTransform(382,311.1,0.848,0.848,0,0,180,40.1,16.9);

	this.instance_17 = new lib.eye13();
	this.instance_17.setTransform(457,311.1,0.848,0.848,0,0,0,40.1,16.9);

	this.instance_16.mask = this.instance_17.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16}]}).wait(54));

	// Layer 3
	this.instance_18 = new lib.eyes1();
	this.instance_18.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(54));

	// Layer 5
	this.instance_19 = new lib.eyebr();
	this.instance_19.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(54));

	// Layer 11
	this.instance_20 = new lib.zenshad01();
	this.instance_20.setTransform(473.1,246.8,1,1,0,0,180,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(54));

	// Layer 6
	this.instance_21 = new lib.zenshad01();
	this.instance_21.setTransform(367.1,246.8,1,1,0,0,0,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(54));

	// Layer 12
	this.instance_22 = new lib.lips23();
	this.instance_22.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(54));

	// Layer 13
	this.instance_23 = new lib.lips14();
	this.instance_23.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(54));

	// Layer 14
	this.instance_24 = new lib.lips1();
	this.instance_24.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);
	this.instance_24.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(54));

	// sle_head copy 4
	this.instance_25 = new lib.shad1();
	this.instance_25.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(54));

	// Bitmap 11
	this.instance_26 = new lib.face0();
	this.instance_26.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(54));

	// Layer 7
	this.instance_27 = new lib.mekebody_img();
	this.instance_27.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(54));

	// Layer 4
	this.instance_28 = new lib.br34();
	this.instance_28.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(199.3,52.7,441,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(197.7,52.7,442.6,709.2), new cjs.Rectangle(195.8,52.7,444.5,709.2), new cjs.Rectangle(194,52.7,446.3,709.2), new cjs.Rectangle(192.3,52.7,448,709.2), new cjs.Rectangle(191,52.7,449.3,709.2), new cjs.Rectangle(189.7,52.7,450.6,709.2), new cjs.Rectangle(188.4,52.7,451.9,709.2), new cjs.Rectangle(187.1,52.7,453.2,709.2), new cjs.Rectangle(187.3,52.7,453,709.2), new cjs.Rectangle(187.6,52.7,452.7,709.2), new cjs.Rectangle(187.9,52.7,452.4,709.2), new cjs.Rectangle(188.2,52.7,452.1,709.2), new cjs.Rectangle(188.5,52.7,451.8,709.2), new cjs.Rectangle(188.8,52.7,451.5,709.2), new cjs.Rectangle(188.9,52.7,451.4,709.2), new cjs.Rectangle(188.5,52.7,451.8,709.2), new cjs.Rectangle(188.2,52.7,452.1,709.2), new cjs.Rectangle(199.3,52.7,441,709.2)];


(lib.anim2_22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 6
	this.instance = new lib.lasher();
	this.instance.setTransform(584.2,283,1,1,0,0,0,11.5,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:30.5,rotation:-105,x:566.8,y:226.9},9).to({regY:30.6,scaleX:1,scaleY:1,rotation:-86.3,x:573.8,y:229.8},4).to({scaleX:1,scaleY:1,rotation:-97.5,x:580.6,y:232.9},4).to({regX:11.4,scaleX:1,rotation:-78.8,x:587.3,y:236},4).to({regX:11.5,scaleX:1,rotation:-90.3,x:594.2,y:238.9},4).to({scaleX:1,scaleY:1,rotation:-70,x:599.7,y:253},5).to({rotation:-80.7,x:604.1,y:264.2},4).to({regY:30.5,rotation:-61.5,x:608.3,y:275.4},4).to({scaleX:1,scaleY:1,rotation:-71,x:613.9,y:289.5},5).to({regX:11.4,regY:30.8,rotation:4,x:242.7,y:315.3},10).wait(1));

	// Layer 9
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(54));

	// Layer 8
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(54));

	// Layer 2
	this.instance_7 = new lib.rouge1();
	this.instance_7.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(54));

	// Layer 10
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(54));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(54));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(54));

	// Layer 16 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_1 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_2 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_3 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_4 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_5 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_6 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_7 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_8 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_9 = new cjs.Graphics().p("ALhZ5IAA0nIATAAIAAiiIW1AAIAAXJg");
	var mask_graphics_10 = new cjs.Graphics().p("ALWZ5IAA0nIATAAIAAiiIXLAAIAAXJg");
	var mask_graphics_11 = new cjs.Graphics().p("ALLZ5IAA0nIAUAAIAAiiIXfAAIAAXJg");
	var mask_graphics_12 = new cjs.Graphics().p("ALAZ5IAA0nIAUAAIAAiiIX1AAIAAXJg");
	var mask_graphics_13 = new cjs.Graphics().p("AK2Z5IAA0nIAUAAIAAiiIYKAAIAAXJg");
	var mask_graphics_14 = new cjs.Graphics().p("AKrZ5IAA0nIAUAAIAAiiIYgAAIAAXJg");
	var mask_graphics_15 = new cjs.Graphics().p("AKgZ5IAA0nIAVAAIAAiiIY0AAIAAXJg");
	var mask_graphics_16 = new cjs.Graphics().p("AKVZ5IAA0nIAVAAIAAiiIZKAAIAAXJg");
	var mask_graphics_17 = new cjs.Graphics().p("AKLZ5IAA0nIAVAAIAAiiIZfAAIAAXJg");
	var mask_graphics_18 = new cjs.Graphics().p("AKAZ5IAA0nIAVAAIAAiiIZ1AAIAAXJg");
	var mask_graphics_19 = new cjs.Graphics().p("AJ1Z5IAA0nIAWAAIAAiiIaJAAIAAXJg");
	var mask_graphics_20 = new cjs.Graphics().p("AJqZ5IAA0nIAWAAIAAiiIafAAIAAXJg");
	var mask_graphics_21 = new cjs.Graphics().p("AJgZ5IAA0nIAWAAIAAiiIa0AAIAAXJg");
	var mask_graphics_22 = new cjs.Graphics().p("AJVZ5IAA0nIAXAAIAAiiIbJAAIAAXJg");
	var mask_graphics_23 = new cjs.Graphics().p("AJKZ5IAA0nIAXAAIAAiiIbeAAIAAXJg");
	var mask_graphics_24 = new cjs.Graphics().p("AI/Z5IAA0nIAYAAIAAiiIbzAAIAAXJg");
	var mask_graphics_25 = new cjs.Graphics().p("AI1Z5IAA0nIAXAAIAAiiIcJAAIAAXJg");
	var mask_graphics_26 = new cjs.Graphics().p("AIqZ5IAA0nIAYAAIAAiiIcdAAIAAXJg");
	var mask_graphics_27 = new cjs.Graphics().p("AIfZ5IAA0nIAYAAIAAiiIczAAIAAXJg");
	var mask_graphics_28 = new cjs.Graphics().p("AIVZ5IAA0nIAYAAIAAiiIdIAAIAAXJg");
	var mask_graphics_29 = new cjs.Graphics().p("AIKZ5IAA0nIAYAAIAAiiIdeAAIAAXJg");
	var mask_graphics_30 = new cjs.Graphics().p("AH/Z5IAA0nIAZAAIAAiiIdyAAIAAXJg");
	var mask_graphics_31 = new cjs.Graphics().p("AH0Z5IAA0nIAZAAIAAiiIeIAAIAAXJg");
	var mask_graphics_32 = new cjs.Graphics().p("AHqZ5IAA0nIAZAAIAAiiIedAAIAAXJg");
	var mask_graphics_33 = new cjs.Graphics().p("AHfZ5IAA0nIAZAAIAAiiIezAAIAAXJg");
	var mask_graphics_34 = new cjs.Graphics().p("AHUZ5IAA0nIAaAAIAAiiIfHAAIAAXJg");
	var mask_graphics_35 = new cjs.Graphics().p("AHJZ5IAA0nIAbAAIAAiiIfcAAIAAXJg");
	var mask_graphics_36 = new cjs.Graphics().p("AG/Z5IAA0nIAaAAIAAiiIfyAAIAAXJg");
	var mask_graphics_37 = new cjs.Graphics().p("AG0Z5IAA0nIAbAAIAAiiMAgHAAAIAAXJg");
	var mask_graphics_38 = new cjs.Graphics().p("AGpZ5IAA0nIAbAAIAAiiMAgcAAAIAAXJg");
	var mask_graphics_39 = new cjs.Graphics().p("AGeZ5IAA0nIAcAAIAAiiMAgxAAAIAAXJg");
	var mask_graphics_40 = new cjs.Graphics().p("AGUZ5IAA0nIAbAAIAAiiMAhHAAAIAAXJg");
	var mask_graphics_41 = new cjs.Graphics().p("AGJZ5IAA0nIAcAAIAAiiMAhcAAAIAAXJg");
	var mask_graphics_42 = new cjs.Graphics().p("AF+Z5IAA0nIAcAAIAAiiMAhxAAAIAAXJg");
	var mask_graphics_43 = new cjs.Graphics().p("AF0Z5IAA0nIAcAAIAAiiMAiGAAAIAAXJg");
	var mask_graphics_44 = new cjs.Graphics().p("AF0Z5IAA0nIAcAAIAAiiMAiGAAAIAAXJg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_1,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_2,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_3,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_4,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_5,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_6,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_7,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_8,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_9,x:221.8,y:165.7}).wait(1).to({graphics:mask_graphics_10,x:222.8,y:165.7}).wait(1).to({graphics:mask_graphics_11,x:223.9,y:165.7}).wait(1).to({graphics:mask_graphics_12,x:225,y:165.7}).wait(1).to({graphics:mask_graphics_13,x:226,y:165.7}).wait(1).to({graphics:mask_graphics_14,x:227.1,y:165.7}).wait(1).to({graphics:mask_graphics_15,x:228.2,y:165.7}).wait(1).to({graphics:mask_graphics_16,x:229.3,y:165.7}).wait(1).to({graphics:mask_graphics_17,x:230.3,y:165.7}).wait(1).to({graphics:mask_graphics_18,x:231.4,y:165.7}).wait(1).to({graphics:mask_graphics_19,x:232.5,y:165.7}).wait(1).to({graphics:mask_graphics_20,x:233.6,y:165.7}).wait(1).to({graphics:mask_graphics_21,x:234.6,y:165.7}).wait(1).to({graphics:mask_graphics_22,x:235.7,y:165.7}).wait(1).to({graphics:mask_graphics_23,x:236.8,y:165.7}).wait(1).to({graphics:mask_graphics_24,x:237.9,y:165.7}).wait(1).to({graphics:mask_graphics_25,x:238.9,y:165.7}).wait(1).to({graphics:mask_graphics_26,x:240,y:165.7}).wait(1).to({graphics:mask_graphics_27,x:241.1,y:165.7}).wait(1).to({graphics:mask_graphics_28,x:242.1,y:165.7}).wait(1).to({graphics:mask_graphics_29,x:243.2,y:165.7}).wait(1).to({graphics:mask_graphics_30,x:244.3,y:165.7}).wait(1).to({graphics:mask_graphics_31,x:245.4,y:165.7}).wait(1).to({graphics:mask_graphics_32,x:246.4,y:165.7}).wait(1).to({graphics:mask_graphics_33,x:247.5,y:165.7}).wait(1).to({graphics:mask_graphics_34,x:248.6,y:165.7}).wait(1).to({graphics:mask_graphics_35,x:249.7,y:165.7}).wait(1).to({graphics:mask_graphics_36,x:250.7,y:165.7}).wait(1).to({graphics:mask_graphics_37,x:251.8,y:165.7}).wait(1).to({graphics:mask_graphics_38,x:252.9,y:165.7}).wait(1).to({graphics:mask_graphics_39,x:254,y:165.7}).wait(1).to({graphics:mask_graphics_40,x:255,y:165.7}).wait(1).to({graphics:mask_graphics_41,x:256.1,y:165.7}).wait(1).to({graphics:mask_graphics_42,x:257.2,y:165.7}).wait(1).to({graphics:mask_graphics_43,x:258.2,y:165.7}).wait(1).to({graphics:mask_graphics_44,x:258.2,y:165.7}).wait(10));

	// Layer 15
	this.instance_16 = new lib.tween3();
	this.instance_16.setTransform(423.9,247);

	this.instance_16.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(54));

	// Layer 3
	this.instance_17 = new lib.eyes1();
	this.instance_17.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(54));

	// Layer 5
	this.instance_18 = new lib.eyebr();
	this.instance_18.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(54));

	// Layer 11
	this.instance_19 = new lib.zenshad01();
	this.instance_19.setTransform(473.1,246.8,1,1,0,0,180,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(54));

	// Layer 6
	this.instance_20 = new lib.zenshad01();
	this.instance_20.setTransform(367.1,246.8,1,1,0,0,0,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(54));

	// Layer 12
	this.instance_21 = new lib.lips23();
	this.instance_21.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(54));

	// Layer 13
	this.instance_22 = new lib.lips14();
	this.instance_22.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(54));

	// Layer 14
	this.instance_23 = new lib.lips1();
	this.instance_23.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);
	this.instance_23.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(54));

	// sle_head copy 4
	this.instance_24 = new lib.shad1();
	this.instance_24.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(54));

	// Bitmap 11
	this.instance_25 = new lib.face0();
	this.instance_25.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(54));

	// Layer 7
	this.instance_26 = new lib.mekebody_img();
	this.instance_26.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(54));

	// Layer 4
	this.instance_27 = new lib.br34();
	this.instance_27.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(199.3,52.7,441,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(199.3,52.7,441.2,709.2), new cjs.Rectangle(199.3,52.7,442.1,709.2), new cjs.Rectangle(199.3,52.7,443.2,709.2), new cjs.Rectangle(199.3,52.7,444.5,709.2), new cjs.Rectangle(199.3,52.7,445.6,709.2), new cjs.Rectangle(199.3,52.7,446.7,709.2), new cjs.Rectangle(199.3,52.7,447.9,709.2), rect=new cjs.Rectangle(199.3,52.7,441,709.2), rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 3
	this.instance = new lib.lasher();
	this.instance.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(11));

	// Layer 6
	this.instance_1 = new lib.lasher();
	this.instance_1.setTransform(561.9,779.1,1,1,0,0,0,11.5,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:584.2,y:283},11).wait(1));

	// Layer 9
	this.instance_2 = new lib.puff();
	this.instance_2.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12));

	// Layer 8
	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_4 = new lib.zenh13();
	this.instance_4.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_7 = new lib.zenh29();
	this.instance_7.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(12));

	// Layer 2
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12));

	// Layer 10
	this.instance_9 = new lib.rouge1();
	this.instance_9.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(12));

	// hairbase1
	this.instance_10 = new lib.br34();
	this.instance_10.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_11 = new lib.br1();
	this.instance_11.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_12 = new lib.br34();
	this.instance_12.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_14 = new lib.br1();
	this.instance_14.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_15 = new lib.br3();
	this.instance_15.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(12));

	// hairbase1
	this.instance_16 = new lib.hairbase1();
	this.instance_16.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(12));

	// Layer 3
	this.instance_17 = new lib.eyes1();
	this.instance_17.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(12));

	// Layer 5
	this.instance_18 = new lib.eyebr();
	this.instance_18.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(12));

	// Layer 11
	this.instance_19 = new lib.zenshad01();
	this.instance_19.setTransform(473.1,246.8,1,1,0,0,180,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(12));

	// Layer 6
	this.instance_20 = new lib.zenshad01();
	this.instance_20.setTransform(367.1,246.8,1,1,0,0,0,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(12));

	// Layer 12
	this.instance_21 = new lib.lips23();
	this.instance_21.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(12));

	// Layer 13
	this.instance_22 = new lib.lips14();
	this.instance_22.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(12));

	// Layer 14
	this.instance_23 = new lib.lips1();
	this.instance_23.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);
	this.instance_23.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(12));

	// sle_head copy 4
	this.instance_24 = new lib.shad1();
	this.instance_24.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(12));

	// Bitmap 11
	this.instance_25 = new lib.face0();
	this.instance_25.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(12));

	// Layer 7
	this.instance_26 = new lib.mekebody_img();
	this.instance_26.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(12));

	// Layer 4
	this.instance_27 = new lib.br34();
	this.instance_27.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(12));

	// Layer 16
	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_28).to({y:769.4},11).wait(1));

	// Layer 15
	this.instance_29 = new lib.shelf2();
	this.instance_29.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_29).to({y:769.4},11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,52.7,838.8,757.3);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,52.7,838.8,712.2), rect=new cjs.Rectangle(-19.5,52.7,838.8,709.2), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,52.7,838.8,724.6), new cjs.Rectangle(-19.5,52.7,838.8,742.9), new cjs.Rectangle(-19.5,52.7,838.8,761.3)];


(lib.anim2_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Layer 15
	this.instance = new lib.lipstic4();
	this.instance.setTransform(612.6,239.6,1,1,-165,0,0,29.1,63.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:15,x:382.5,y:424.8},12).to({regY:64,rotation:-0.3,x:422.7,y:429.8},19).to({rotation:-15,x:460.8,y:424.8},18).to({regX:28.9,rotation:-75,x:550.7,y:638.9},9).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

	// Layer 8
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(60));

	// Layer 2
	this.instance_7 = new lib.rouge1();
	this.instance_7.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(60));

	// Layer 10
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(60));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(60));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(60));

	// Layer 3
	this.instance_16 = new lib.eyes1();
	this.instance_16.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(60));

	// Layer 5
	this.instance_17 = new lib.eyebr();
	this.instance_17.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(60));

	// Layer 11
	this.instance_18 = new lib.zenshad01();
	this.instance_18.setTransform(473.1,246.8,1,1,0,0,180,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(60));

	// Layer 6
	this.instance_19 = new lib.zenshad01();
	this.instance_19.setTransform(367.1,246.8,1,1,0,0,0,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(60));

	// Layer 12
	this.instance_20 = new lib.lips23();
	this.instance_20.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(60));

	// Layer 13
	this.instance_21 = new lib.lips14();
	this.instance_21.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);
	this.instance_21.alpha = 0.012;
	this.instance_21._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(16).to({_off:false},0).to({alpha:1},31).wait(13));

	// Layer 14
	this.instance_22 = new lib.lips1();
	this.instance_22.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(31).to({alpha:0.012},13).wait(16));

	// sle_head copy 4
	this.instance_23 = new lib.shad1();
	this.instance_23.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(60));

	// Bitmap 11
	this.instance_24 = new lib.face0();
	this.instance_24.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(60));

	// Layer 7
	this.instance_25 = new lib.mekebody_img();
	this.instance_25.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(60));

	// Layer 4
	this.instance_26 = new lib.br34();
	this.instance_26.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(60));

	// Layer 16
	this.instance_27 = new lib.lasher();
	this.instance_27.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_29 = new lib.shelf2();
	this.instance_29.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27}]}).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,52.7,838.8,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_50 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(50).call(this.frame_50).wait(1));

	// Layer 15
	this.instance = new lib.lipstic4();
	this.instance.setTransform(612.6,239.6,1,1,-165,0,0,29.1,63.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-30,x:421.8,y:409.5},10).to({regX:29,scaleX:1,scaleY:1,rotation:-26.3,x:435.2,y:399},7).to({scaleX:1,scaleY:1,rotation:-22.6,x:448.7,y:404.6},7).to({regX:29.1,scaleX:1,scaleY:1,rotation:-18.5,x:459.4,y:399.3},7).to({regX:29,scaleX:1,scaleY:1,rotation:-15,x:468.8,y:409.6},8).to({regX:29.1,rotation:-165,x:612.6,y:239.6},11).wait(1));

	// Layer 9
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(51));

	// Layer 8
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(51));

	// Layer 2
	this.instance_7 = new lib.rouge1();
	this.instance_7.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(51));

	// Layer 10
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(51));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(51));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(51));

	// Layer 3
	this.instance_16 = new lib.eyes1();
	this.instance_16.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(51));

	// Layer 5
	this.instance_17 = new lib.eyebr();
	this.instance_17.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(51));

	// Layer 11
	this.instance_18 = new lib.zenshad01();
	this.instance_18.setTransform(473.1,246.8,1,1,0,0,180,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(51));

	// Layer 6
	this.instance_19 = new lib.zenshad01();
	this.instance_19.setTransform(367.1,246.8,1,1,0,0,0,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(51));

	// Layer 12
	this.instance_20 = new lib.lips23();
	this.instance_20.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);
	this.instance_20.alpha = 0.012;
	this.instance_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(11).to({_off:false},0).to({alpha:1},28).wait(12));

	// sle_head copy 4
	this.instance_21 = new lib.shad1();
	this.instance_21.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_22 = new lib.lips1();
	this.instance_22.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21}]}).wait(51));

	// Bitmap 11
	this.instance_23 = new lib.face0();
	this.instance_23.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(51));

	// Layer 7
	this.instance_24 = new lib.mekebody_img();
	this.instance_24.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(51));

	// Layer 4
	this.instance_25 = new lib.br34();
	this.instance_25.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(51));

	// Layer 13
	this.instance_26 = new lib.lasher();
	this.instance_26.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_27 = new lib.shelf2();
	this.instance_27.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,52.7,838.8,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 3
	this.instance = new lib.lipstic4();
	this.instance.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(11));

	// Layer 15
	this.instance_1 = new lib.lipstic4();
	this.instance_1.setTransform(576.4,638.8,1,1,-90,0,0,29.1,64);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:63.9,rotation:-165,x:612.6,y:239.6},11).wait(1));

	// Layer 9
	this.instance_2 = new lib.puff();
	this.instance_2.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12));

	// Layer 8
	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_4 = new lib.zenh13();
	this.instance_4.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_7 = new lib.zenh29();
	this.instance_7.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(12));

	// Layer 2
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12));

	// Layer 10
	this.instance_9 = new lib.rouge1();
	this.instance_9.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(12));

	// hairbase1
	this.instance_10 = new lib.br34();
	this.instance_10.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_11 = new lib.br1();
	this.instance_11.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_12 = new lib.br34();
	this.instance_12.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_14 = new lib.br1();
	this.instance_14.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_15 = new lib.br3();
	this.instance_15.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(12));

	// hairbase1
	this.instance_16 = new lib.hairbase1();
	this.instance_16.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(12));

	// Layer 3
	this.instance_17 = new lib.eyes1();
	this.instance_17.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(12));

	// Layer 5
	this.instance_18 = new lib.eyebr();
	this.instance_18.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(12));

	// Layer 11
	this.instance_19 = new lib.zenshad01();
	this.instance_19.setTransform(473.1,246.8,1,1,0,0,180,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(12));

	// Layer 6
	this.instance_20 = new lib.zenshad01();
	this.instance_20.setTransform(367.1,246.8,1,1,0,0,0,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(12));

	// sle_head copy 4
	this.instance_21 = new lib.shad1();
	this.instance_21.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_22 = new lib.lips1();
	this.instance_22.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21}]}).wait(12));

	// Bitmap 11
	this.instance_23 = new lib.face0();
	this.instance_23.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(12));

	// Layer 7
	this.instance_24 = new lib.mekebody_img();
	this.instance_24.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(12));

	// Layer 4
	this.instance_25 = new lib.br34();
	this.instance_25.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(12));

	// Layer 12
	this.instance_26 = new lib.lasher();
	this.instance_26.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_27 = new lib.shelf2();
	this.instance_27.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,52.7,838.8,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 15
	this.instance = new lib.brushshadws3();
	this.instance.setTransform(232.5,299.6,1,1,81.4,0,0,150,13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:150.1,regY:13.6,rotation:239.8,x:512.1,y:375},14).to({rotation:253,x:510.8,y:374},4).to({rotation:247.3,x:509.7,y:373.4},3).to({regY:13.7,rotation:258.3,x:508.7,y:372.8},3).to({regY:13.6,rotation:255.8,x:507,y:371.5},5).to({regX:150,regY:13.5,scaleX:1,scaleY:1,rotation:265.9,y:373.7},3).to({regX:150.1,regY:13.6,rotation:263.3,x:507.3,y:376.4},4).to({regY:13.7,scaleX:1,scaleY:1,rotation:271.6,y:378.5},3).to({regY:13.6,scaleX:1,scaleY:1,rotation:269.8,y:380.5},3).to({regY:13.5,rotation:164.8,x:500.1,y:700.5},10).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(54));

	// Layer 8
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(54));

	// Layer 2
	this.instance_7 = new lib.rouge1();
	this.instance_7.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(54));

	// Layer 10
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(54));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(54));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(54));

	// Layer 3
	this.instance_16 = new lib.eyes2();
	this.instance_16.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.instance_17 = new lib.eyes1();
	this.instance_17.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16}]}).to({state:[{t:this.instance_17}]},50).wait(4));

	// Layer 5
	this.instance_18 = new lib.eyebr();
	this.instance_18.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(54));

	// Layer 11
	this.instance_19 = new lib.zenshad01();
	this.instance_19.setTransform(473.1,246.8,1,1,0,0,180,43,30);
	this.instance_19.alpha = 0.012;
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(14).to({_off:false},0).to({alpha:1},28).wait(12));

	// Layer 6
	this.instance_20 = new lib.zenshad01();
	this.instance_20.setTransform(367.1,246.8,1,1,0,0,0,43,30);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(54));

	// sle_head copy 4
	this.instance_21 = new lib.shad1();
	this.instance_21.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_22 = new lib.lips1();
	this.instance_22.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21}]}).wait(54));

	// Bitmap 11
	this.instance_23 = new lib.face0();
	this.instance_23.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(54));

	// Layer 7
	this.instance_24 = new lib.mekebody_img();
	this.instance_24.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(54));

	// Layer 4
	this.instance_25 = new lib.br34();
	this.instance_25.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(54));

	// Layer 12
	this.instance_26 = new lib.lipstic4();
	this.instance_26.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_27 = new lib.lasher();
	this.instance_27.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_29 = new lib.shelf2();
	this.instance_29.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,52.7,838.8,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// Layer 15
	this.instance = new lib.brushshadws3();
	this.instance.setTransform(232.5,299.6,1,1,81.4,0,0,150,13.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:150.1,regY:13.6,rotation:-98.6,x:354.9,y:379.2},10).to({regX:150,rotation:-85.4,x:354.1,y:377.8},4).to({regX:150.1,rotation:-91,x:353.3,y:376.8},3).to({rotation:-80,x:352.6,y:375.8},3).to({regX:150.2,rotation:-82.5,x:351.5,y:374},5).to({regX:150.1,regY:13.5,scaleX:1,scaleY:1,rotation:-72.5,x:350.7,y:375.9},3).to({regY:13.6,rotation:-75,x:349.9,y:378.7},4).to({scaleX:1,scaleY:1,rotation:-66.7,x:349.2,y:380.6},3).to({scaleX:1,scaleY:1,rotation:-68.6,x:348.5,y:382.4},3).to({regX:150,regY:13.5,rotation:81.4,x:232.5,y:299.6},11).wait(1));

	// Layer 9
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(50));

	// Layer 8
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(50));

	// Layer 2
	this.instance_7 = new lib.rouge1();
	this.instance_7.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(50));

	// Layer 10
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(50));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(50));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(50));

	// Layer 3
	this.instance_16 = new lib.eyes1();
	this.instance_16.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.instance_17 = new lib.eyes2();
	this.instance_17.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16}]}).to({state:[{t:this.instance_17}]},2).wait(48));

	// Layer 5
	this.instance_18 = new lib.eyebr();
	this.instance_18.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(50));

	// Layer 6
	this.instance_19 = new lib.zenshad01();
	this.instance_19.setTransform(367.1,246.8,1,1,0,0,0,43,30);
	this.instance_19.alpha = 0.012;
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(10).to({_off:false},0).to({alpha:1},28).wait(12));

	// sle_head copy 4
	this.instance_20 = new lib.shad1();
	this.instance_20.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_21 = new lib.lips1();
	this.instance_21.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20}]}).wait(50));

	// Bitmap 11
	this.instance_22 = new lib.face0();
	this.instance_22.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(50));

	// Layer 7
	this.instance_23 = new lib.mekebody_img();
	this.instance_23.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(50));

	// Layer 4
	this.instance_24 = new lib.br34();
	this.instance_24.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(50));

	// Layer 11
	this.instance_25 = new lib.lipstic4();
	this.instance_25.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_26 = new lib.lasher();
	this.instance_26.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_27 = new lib.shelf2();
	this.instance_27.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25}]}).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,52.7,838.8,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_43 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(43).call(this.frame_43).wait(1));

	// Слой 3
	this.instance = new lib.shadows1();
	this.instance.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(43));

	// Layer 15
	this.instance_1 = new lib.brushshadws();
	this.instance_1.setTransform(304.7,769.1,1,1,75,0,0,150,13.6);

	this.instance_2 = new lib.brushshadws3();
	this.instance_2.setTransform(160.1,229.3,1,1,81.5,0,0,150,13.6);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:78.9,y:102.2},13).to({regY:13.5,rotation:81.4,x:174.2,y:227.4},7).to({regY:13.6,scaleX:1,scaleY:1,rotation:71,x:151.1,y:239.4},2).to({_off:true,scaleX:1,scaleY:1,rotation:81.5,x:160.1,y:229.3},2).wait(20));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(22).to({_off:false},2).to({scaleX:1,scaleY:1,rotation:66.5,x:139.1,y:238.4},2).to({regY:13.5,scaleX:1,scaleY:1,rotation:81.4,x:187.2,y:234.4},2).to({x:232.5,y:299.6},7).wait(9));

	// Layer 14
	this.instance_3 = new lib.shadows1();
	this.instance_3.setTransform(188.6,761,1,1,0,0,0,117.8,151);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:188.3,y:410.8},13).wait(13).to({x:213.6,y:577},9).to({x:164.6,y:803},7).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_4 = new lib.puff();
	this.instance_4.setTransform(489.6,288.1,1,1,0,0,0,49,57.6);
	this.instance_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(44));

	// Layer 8
	this.instance_5 = new lib.zenh13();
	this.instance_5.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_6 = new lib.zenh13();
	this.instance_6.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_7 = new lib.zenh29();
	this.instance_7.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_8 = new lib.zenh29();
	this.instance_8.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_9 = new lib.zenh29();
	this.instance_9.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(44));

	// Layer 2
	this.instance_10 = new lib.rouge1();
	this.instance_10.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(44));

	// Layer 10
	this.instance_11 = new lib.rouge1();
	this.instance_11.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(44));

	// hairbase1
	this.instance_12 = new lib.br34();
	this.instance_12.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_14 = new lib.br34();
	this.instance_14.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_15 = new lib.br1();
	this.instance_15.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_16 = new lib.br1();
	this.instance_16.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_17 = new lib.br3();
	this.instance_17.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(44));

	// hairbase1
	this.instance_18 = new lib.hairbase1();
	this.instance_18.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(44));

	// Layer 3
	this.instance_19 = new lib.eyes1();
	this.instance_19.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(44));

	// sle_head copy 4
	this.instance_20 = new lib.shad1();
	this.instance_20.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_21 = new lib.lips1();
	this.instance_21.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_22 = new lib.eyebr();
	this.instance_22.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21},{t:this.instance_20}]}).wait(44));

	// Bitmap 11
	this.instance_23 = new lib.face0();
	this.instance_23.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(44));

	// Layer 7
	this.instance_24 = new lib.mekebody_img();
	this.instance_24.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(44));

	// Layer 4
	this.instance_25 = new lib.br34();
	this.instance_25.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(44));

	// Layer 5
	this.instance_26 = new lib.lipstic4();
	this.instance_26.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_27 = new lib.lasher();
	this.instance_27.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_29 = new lib.shelf2();
	this.instance_29.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(44));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,52.7,843.5,864.7);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,52.7,838.8,813.3), new cjs.Rectangle(-19.5,52.7,838.8,762), new cjs.Rectangle(-19.5,52.7,838.8,710.7), rect=new cjs.Rectangle(-19.5,52.7,838.8,709.2), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,5.3,838.8,756.6), new cjs.Rectangle(-19.5,-46.2,838.8,808.1), new cjs.Rectangle(-19.5,-28.5,838.8,790.4), new cjs.Rectangle(-19.5,-11,838.8,772.9), new cjs.Rectangle(-19.5,6.5,838.8,755.4), new cjs.Rectangle(-19.5,24.1,838.8,737.8), new cjs.Rectangle(-19.5,41.7,838.8,720.2), rect=new cjs.Rectangle(-19.5,52.7,838.8,709.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,52.7,838.8,731.3), new cjs.Rectangle(-19.5,52.7,838.8,763.6), new cjs.Rectangle(-19.5,52.7,838.8,709.2)];


(lib.anim2_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_56 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(56).call(this.frame_56).wait(1));

	// Layer 9
	this.instance = new lib.puff();
	this.instance.setTransform(461.5,288.1,0.436,0.436,0,0,0,49,57.6);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({_off:false},0).to({regX:49.1,scaleX:0.77,scaleY:0.77,x:461.6,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).to({scaleX:0.44,scaleY:0.44,x:476.5},1).to({regX:49.1,scaleX:0.77,scaleY:0.77,x:476.6,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).to({scaleX:0.44,scaleY:0.44,x:489.5},1).to({regX:49.1,scaleX:0.77,scaleY:0.77,x:489.6,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).wait(8));

	// Layer 5
	this.instance_1 = new lib.brsh012();
	this.instance_1.setTransform(225,231.9,1,1,135,0,0,25.1,53.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:25,regY:53,rotation:8,x:477.5,y:334.3},11).to({regY:53.1,scaleX:1,scaleY:1,rotation:2.3,x:484,y:353.1},4).to({regX:25.1,regY:53,scaleX:1,scaleY:1,rotation:-1.7,x:489,y:329.5},3).to({regX:25,scaleX:1,scaleY:1,rotation:-8.7,x:500.9,y:349.5},5).to({regX:25.1,regY:53.1,scaleX:1,scaleY:1,rotation:-16.7,x:506.9,y:322.4},6).to({regY:53,scaleX:1,rotation:-22,x:522,y:341.1},4).to({regX:24.9,regY:53.1,scaleY:1,rotation:-27.5,x:519.8,y:317.2},4).to({regX:25.1,rotation:-31.5,x:530.1,y:328.1},3).to({regX:25,scaleX:1,scaleY:1,rotation:-37,x:531.2,y:312.5},4).to({regX:25.1,x:544.3,y:326.7},3).to({rotation:135,x:589,y:658.3},9).wait(1));

	// Layer 8
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(57));

	// Layer 2
	this.instance_7 = new lib.rouge1();
	this.instance_7.setTransform(481.8,291.9,1,1,0,0,180,38.1,41.6);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11).to({_off:false},0).to({alpha:1},36).wait(10));

	// Layer 10
	this.instance_8 = new lib.rouge1();
	this.instance_8.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(57));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(57));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(57));

	// Layer 3
	this.instance_16 = new lib.eyes1();
	this.instance_16.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(57));

	// sle_head copy 4
	this.instance_17 = new lib.shad1();
	this.instance_17.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_18 = new lib.lips1();
	this.instance_18.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_19 = new lib.eyebr();
	this.instance_19.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(57));

	// Bitmap 11
	this.instance_20 = new lib.face0();
	this.instance_20.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(57));

	// Layer 7
	this.instance_21 = new lib.mekebody_img();
	this.instance_21.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(57));

	// Layer 4
	this.instance_22 = new lib.br34();
	this.instance_22.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(57));

	// Layer 6
	this.instance_23 = new lib.lipstic4();
	this.instance_23.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_24 = new lib.shadows1();
	this.instance_24.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_25 = new lib.lasher();
	this.instance_25.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_26 = new lib.shelf2();
	this.instance_26.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_27 = new lib.shelf2();
	this.instance_27.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23}]}).wait(57));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,52.7,843.5,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_54 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(54).call(this.frame_54).wait(1));

	// Layer 9
	this.instance = new lib.puff();
	this.instance.setTransform(349.5,288.1,0.436,0.436,0,0,0,49,57.6);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({_off:false},0).to({regX:49.1,scaleX:0.77,scaleY:0.77,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).to({scaleX:0.44,scaleY:0.44,x:364.5},1).to({regX:49.1,scaleX:0.77,scaleY:0.77,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).to({scaleX:0.44,scaleY:0.44,x:377.5},1).to({regX:49.1,scaleX:0.77,scaleY:0.77,alpha:0.512},7).to({regX:49,scaleX:1,scaleY:1,alpha:0.012},5).wait(6));

	// Layer 5
	this.instance_1 = new lib.brsh012();
	this.instance_1.setTransform(225,231.9,1,1,135,0,0,25.1,53.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:25,regY:53,rotation:30,x:321.4,y:329.4},11).to({regY:53.1,scaleX:1,scaleY:1,rotation:24.3,x:320.4,y:349.4},4).to({regY:53,scaleX:1,scaleY:1,rotation:20.3,x:333.7,y:329.3},3).to({scaleX:1,scaleY:1,rotation:13.3,x:337.5,y:352.3},5).to({regY:53.1,scaleX:1,scaleY:1,rotation:5.3,x:353,y:329.4},6).to({regX:25.1,scaleX:1,rotation:0,x:360.1,y:352.5},4).to({regX:25,regY:53,scaleY:1,rotation:-5.5,x:367.1,y:329.4},4).to({regY:53.1,rotation:-9.5,x:372.4,y:343.4},3).to({regX:25.1,scaleX:1,scaleY:1,rotation:-15,x:379.5,y:329.4},4).to({x:386.2,y:347.4},3).to({rotation:135,x:225,y:231.9},7).wait(1));

	// Layer 8
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(55));

	// Layer 10
	this.instance_7 = new lib.rouge1();
	this.instance_7.setTransform(351.7,291.9,1,1,0,0,0,38.1,41.6);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11).to({_off:false},0).to({alpha:1},36).wait(8));

	// hairbase1
	this.instance_8 = new lib.br34();
	this.instance_8.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_9 = new lib.br1();
	this.instance_9.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_10 = new lib.br34();
	this.instance_10.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_11 = new lib.br1();
	this.instance_11.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_13 = new lib.br3();
	this.instance_13.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(55));

	// hairbase1
	this.instance_14 = new lib.hairbase1();
	this.instance_14.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(55));

	// Layer 3
	this.instance_15 = new lib.eyes1();
	this.instance_15.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(55));

	// sle_head copy 4
	this.instance_16 = new lib.shad1();
	this.instance_16.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_17 = new lib.lips1();
	this.instance_17.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_18 = new lib.eyebr();
	this.instance_18.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(55));

	// Bitmap 11
	this.instance_19 = new lib.face0();
	this.instance_19.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(55));

	// Layer 7
	this.instance_20 = new lib.mekebody_img();
	this.instance_20.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(55));

	// Layer 4
	this.instance_21 = new lib.br34();
	this.instance_21.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(55));

	// Layer 2
	this.instance_22 = new lib.lipstic4();
	this.instance_22.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_23 = new lib.shadows1();
	this.instance_23.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_24 = new lib.lasher();
	this.instance_24.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_25 = new lib.shelf2();
	this.instance_25.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_26 = new lib.shelf2();
	this.instance_26.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22}]}).wait(55));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,52.7,843.5,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_51 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(51).call(this.frame_51).wait(1));

	// Слой 3
	this.instance = new lib.icorouge();
	this.instance.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(51));

	// Layer 6
	this.instance_1 = new lib.puff();
	this.instance_1.setTransform(129.1,240.7,0.809,0.809,0,0,0,49,57.6);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(23).to({_off:false},0).to({scaleX:1.1,scaleY:1.1,alpha:0.391},4).to({scaleX:1.38,scaleY:1.38,alpha:0.012},4).to({scaleX:0.81,scaleY:0.81},1).to({scaleX:1.1,scaleY:1.1,alpha:0.391},4).to({scaleX:1.38,scaleY:1.38,alpha:0.012},4).to({_off:true},1).wait(11));

	// Layer 5
	this.instance_2 = new lib.brsh01();
	this.instance_2.setTransform(190.7,708.6,1,1,0,0,0,25,53);

	this.instance_3 = new lib.brsh012();
	this.instance_3.setTransform(167.7,221.8,0.999,0.999,-119.9,0,0,25.1,53);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:188.7,y:239.5},11).to({regX:25.1,regY:53.1,rotation:-120,x:244.8,y:214.7},6).to({x:167.8,y:221.7},5).to({regX:25,scaleX:1,scaleY:1,rotation:-89.8,y:221.9},4).to({_off:true,regX:25.1,regY:53,scaleX:1,scaleY:1,rotation:-119.9,x:167.7,y:221.8},5).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(26).to({_off:false},5).to({regX:25,regY:53.1,scaleX:1,scaleY:1,rotation:-89.8,x:167.9},4).to({regX:25.1,scaleX:1,scaleY:1,rotation:-120,x:167.8,y:221.7},5).to({rotation:-225,x:225,y:231.9},10).wait(2));

	// Layer 2
	this.instance_4 = new lib.powder();
	this.instance_4.setTransform(153.2,696.1,1,1,0,0,0,65.5,68);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:151.2,y:227},11).wait(29).to({y:701.2},10).to({_off:true},1).wait(1));

	// Layer 8
	this.instance_5 = new lib.zenh13();
	this.instance_5.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_6 = new lib.zenh13();
	this.instance_6.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_7 = new lib.zenh29();
	this.instance_7.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_8 = new lib.zenh29();
	this.instance_8.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_9 = new lib.zenh29();
	this.instance_9.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(52));

	// hairbase1
	this.instance_10 = new lib.br34();
	this.instance_10.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_11 = new lib.br1();
	this.instance_11.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_12 = new lib.br34();
	this.instance_12.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_14 = new lib.br1();
	this.instance_14.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_15 = new lib.br3();
	this.instance_15.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(52));

	// hairbase1
	this.instance_16 = new lib.hairbase1();
	this.instance_16.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(52));

	// Layer 3
	this.instance_17 = new lib.eyes1();
	this.instance_17.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(52));

	// sle_head copy 4
	this.instance_18 = new lib.shad1();
	this.instance_18.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_19 = new lib.lips1();
	this.instance_19.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_20 = new lib.eyebr();
	this.instance_20.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(52));

	// Bitmap 11
	this.instance_21 = new lib.face0();
	this.instance_21.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(52));

	// Layer 7
	this.instance_22 = new lib.mekebody_img();
	this.instance_22.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(52));

	// Layer 4
	this.instance_23 = new lib.br34();
	this.instance_23.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(52));

	// Layer 9
	this.instance_24 = new lib.lipstic4();
	this.instance_24.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_25 = new lib.shadows1();
	this.instance_25.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_26 = new lib.lasher();
	this.instance_26.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_27 = new lib.shelf2();
	this.instance_27.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24}]}).wait(52));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,52.7,843.5,711.4);
p.frameBounds = [rect, rect=new cjs.Rectangle(-24.2,52.7,843.5,709.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,52.7,843.5,716.4), new cjs.Rectangle(-24.2,52.7,843.5,709.2)];


(lib.anim2_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(104).call(this.frame_104).wait(1));

	// Layer 10
	this.instance = new lib.srick12();
	this.instance.setTransform(241,232.3,1,1,10.5,0,0,12.8,106.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:106.1,rotation:55.5,x:319,y:217.2},11).to({regY:106.2,scaleX:1,scaleY:1,rotation:55.7,x:392,y:233.4},10).to({regY:106.1,rotation:55.6,x:416.4,y:333},10).to({rotation:55.7,x:399,y:395.5},14).to({scaleX:1,scaleY:1,rotation:55.5,x:344,y:437.3},11).to({scaleX:1,scaleY:1,rotation:55.6,x:291.1,y:397.8},6).to({scaleX:1,scaleY:1,rotation:55.5,x:299,y:333.2},11).to({rotation:85.5,x:352.6,y:639.4},18).to({_off:true},1).wait(13));

	// Layer 8
	this.instance_1 = new lib.zenh13();
	this.instance_1.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_3 = new lib.zenh29();
	this.instance_3.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_4 = new lib.zenh29();
	this.instance_4.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_5 = new lib.zenh29();
	this.instance_5.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(105));

	// cr4
	this.instance_6 = new lib.cr4();
	this.instance_6.setTransform(361.9,318.5,1,1,0,0,0,35.3,58.5);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(60).to({_off:false},0).to({alpha:1},11).wait(20).to({alpha:0.012},13).wait(1));

	// cr3
	this.instance_7 = new lib.cr3();
	this.instance_7.setTransform(416.2,385.8,1,1,0,0,0,29.6,16.7);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(48).to({_off:false},0).to({alpha:1},11).wait(32).to({alpha:0.012},13).wait(1));

	// cr2
	this.instance_8 = new lib.cr2();
	this.instance_8.setTransform(477.9,324.8,1,1,0,0,0,30.3,62.3);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(31).to({_off:false},0).to({alpha:1},11).wait(49).to({alpha:0.012},13).wait(1));

	// cr1
	this.instance_9 = new lib.cr1();
	this.instance_9.setTransform(418.9,183.8,1,1,0,0,0,75.3,38.3);
	this.instance_9.alpha = 0.012;
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(11).to({_off:false},0).to({alpha:1},11).wait(69).to({alpha:0.012},13).wait(1));

	// hairbase1
	this.instance_10 = new lib.br34();
	this.instance_10.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_11 = new lib.br1();
	this.instance_11.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_12 = new lib.br34();
	this.instance_12.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_14 = new lib.br1();
	this.instance_14.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_15 = new lib.br3();
	this.instance_15.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(105));

	// hairbase1
	this.instance_16 = new lib.hairbase1();
	this.instance_16.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(105));

	// Layer 3
	this.instance_17 = new lib.eyes1();
	this.instance_17.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(105));

	// sle_head copy 4
	this.instance_18 = new lib.shad1();
	this.instance_18.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_19 = new lib.lips1();
	this.instance_19.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_20 = new lib.eyebr();
	this.instance_20.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(105));

	// Bitmap 11
	this.instance_21 = new lib.face0();
	this.instance_21.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(105));

	// Layer 7
	this.instance_22 = new lib.mekebody_img();
	this.instance_22.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(105));

	// Layer 4
	this.instance_23 = new lib.br34();
	this.instance_23.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(105));

	// Layer 2
	this.instance_24 = new lib.lipstic4();
	this.instance_24.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_25 = new lib.icorouge();
	this.instance_25.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_26 = new lib.shadows1();
	this.instance_26.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_27 = new lib.lasher();
	this.instance_27.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_29 = new lib.shelf2();
	this.instance_29.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24}]}).wait(105));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,52.7,843.5,709.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_47 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(47).call(this.frame_47).wait(1));

	// Слой 3
	this.instance = new lib.crem1();
	this.instance.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(47));

	// Layer 10
	this.instance_1 = new lib.srick1();
	this.instance_1.setTransform(291,732.5,1,1,0,0,0,12.8,106.3);

	this.instance_2 = new lib.srick12();
	this.instance_2.setTransform(240.9,215.2,1,1,-135,0,0,12.8,106.2);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:106.2,rotation:-135,x:254.9,y:194.2},14).to({x:234.9,y:215.2},8).to({regX:12.7,scaleX:1,scaleY:1,rotation:-135.1,x:263.5,y:215.3},7).to({_off:true,regX:12.8,scaleX:1,scaleY:1,rotation:-135,x:240.9,y:215.2},6).wait(13));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(29).to({_off:false},6).to({rotation:10.5,x:241,y:232.3},12).wait(1));

	// Layer 8
	this.instance_3 = new lib.crem1();
	this.instance_3.setTransform(184.2,753.9,1,1,0,0,0,69,65.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({y:319.8},14).wait(21).to({y:694.9},12).wait(1));

	// Layer 8
	this.instance_4 = new lib.zenh13();
	this.instance_4.setTransform(366.2,355.3,1,0.93,5.9,0,0,103,267.1);

	this.instance_5 = new lib.zenh13();
	this.instance_5.setTransform(483,352.6,1,0.923,0,-6.6,173.4,103.1,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(335.4,310.3,1,0.852,0,-0.5,0.5,103.2,267.1);

	this.instance_7 = new lib.zenh29();
	this.instance_7.setTransform(328.6,293.4,1.07,0.868,0,4.4,5.5,103.1,267.1);

	this.instance_8 = new lib.zenh29();
	this.instance_8.setTransform(507,307.6,1.032,0.923,0,-3,177,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(48));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(48));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(48));

	// Layer 3
	this.instance_16 = new lib.eyes1();
	this.instance_16.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(48));

	// sle_head copy 4
	this.instance_17 = new lib.shad1();
	this.instance_17.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_18 = new lib.lips1();
	this.instance_18.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_19 = new lib.eyebr();
	this.instance_19.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(48));

	// Bitmap 11
	this.instance_20 = new lib.face0();
	this.instance_20.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(48));

	// Layer 7
	this.instance_21 = new lib.mekebody_img();
	this.instance_21.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(48));

	// Layer 4
	this.instance_22 = new lib.br34();
	this.instance_22.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(48));

	// Layer 12
	this.instance_23 = new lib.lipstic4();
	this.instance_23.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_24 = new lib.icorouge();
	this.instance_24.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_25 = new lib.shadows1();
	this.instance_25.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_26 = new lib.lasher();
	this.instance_26.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_27 = new lib.shelf2();
	this.instance_27.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23}]}).wait(48));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,52.7,843.5,786.5);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,52.7,843.5,748.7), rect=new cjs.Rectangle(-24.2,52.7,843.5,709.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_46 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(46).call(this.frame_46).wait(1));

	// Layer 7
	this.instance = new lib.sc1();
	this.instance.setTransform(646.5,185.7,1,1,-135,0,0,87.5,37);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:433.2,y:431.7},12).wait(1).to({regY:37.1,scaleX:1,scaleY:1,rotation:-135.1,x:388.7,y:404.2},4).to({regY:37,scaleX:1,scaleY:1,x:344.1,y:376.8},4).to({regY:36.9,scaleX:1,scaleY:1,x:299.7,y:349.2},4).to({regY:37,scaleX:1,scaleY:1,rotation:-135,x:255.2,y:321.7},4).to({rotation:-105,x:127,y:718.8},10).to({_off:true},1).wait(7));

	// Layer 6
	this.instance_1 = new lib.sc1();
	this.instance_1.setTransform(624,206.9,1,1,0,45,-135,87.5,37.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:410.7,y:452.9},12).to({_off:true},1).wait(34));

	// zenh1 copy
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(388.2,370.3,1,1,0,0,0,103,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({scaleY:0.93,rotation:5.9,x:366.2,y:355.3},7).wait(1));

	// zenh1 copy
	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(448,352.5,1,0.923,0,0.8,-179.2,103,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(39).to({regX:103.1,skewX:-6.6,skewY:-186.6,x:483,y:352.6},7).wait(1));

	// Layer 10
	this.instance_4 = new lib.zenh28();
	this.instance_4.setTransform(341.5,316.9,1,0.852,0,-1.8,-0.7,103.3,267.1);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(20).to({_off:false},0).to({y:553},12).to({_off:true},1).wait(14));

	// Layer 11
	this.instance_5 = new lib.zenh28();
	this.instance_5.setTransform(327.9,286.2,1,0.868,0,4.7,5.7,103.2,267.1);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(26).to({_off:false},0).to({y:560.2},12).to({_off:true},1).wait(8));

	// Layer 9
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(342.1,336.5,1,0.925,0,-1.8,-0.7,103.3,267.1);

	this.instance_7 = new lib.zenh29();
	this.instance_7.setTransform(341.5,316.9,1,0.852,0,-1.8,-0.7,103.3,267.1);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({_off:true,scaleY:0.85,x:341.5,y:316.9},20).wait(27));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({_off:false},20).wait(19).to({regX:103.2,skewX:-0.5,skewY:0.5,x:335.4,y:310.3},7).wait(1));

	// Layer 5
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(326.8,301.6,1,0.925,0,4.7,5.7,103.3,267.1);

	this.instance_9 = new lib.zenh29();
	this.instance_9.setTransform(327.9,286.2,1,0.868,0,4.7,5.7,103.2,267.1);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:103.2,scaleY:0.87,x:327.9,y:286.2},10).to({_off:true},16).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(10).to({_off:false},16).wait(13).to({regX:103.1,scaleX:1.07,skewX:4.4,skewY:5.5,x:328.6,y:293.4},7).wait(1));

	// Layer 2
	this.instance_10 = new lib.sc1();
	this.instance_10.setTransform(410.7,452.9,1,1,0,45,-135,87.5,37.1);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(13).to({_off:false},0).to({regX:87.6,scaleX:1,scaleY:1,skewX:23.4,skewY:-156.6,x:366.2,y:425.4},4).to({regX:87.5,scaleX:1,scaleY:1,skewX:44.9,skewY:-135.1,x:321.7,y:398},4).to({regY:37,scaleX:1,scaleY:1,skewX:22.9,skewY:-157.1,x:277.2,y:370.4},4).to({regY:37.1,scaleX:1,scaleY:1,skewX:45,skewY:-135,x:232.7,y:342.9},4).to({skewX:75,skewY:-105,x:96.9,y:725.9},10).to({_off:true},1).wait(7));

	// Layer 8
	this.instance_11 = new lib.zenh29();
	this.instance_11.setTransform(504.5,306.9,1,0.923,0,-0.4,179.6,102.9,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(39).to({scaleX:1.03,skewX:-3,skewY:177,x:507,y:307.6},7).wait(1));

	// hairbase1
	this.instance_12 = new lib.br34();
	this.instance_12.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_14 = new lib.br34();
	this.instance_14.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_15 = new lib.br1();
	this.instance_15.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_16 = new lib.br1();
	this.instance_16.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_17 = new lib.br3();
	this.instance_17.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(47));

	// hairbase1
	this.instance_18 = new lib.hairbase1();
	this.instance_18.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(47));

	// Layer 3
	this.instance_19 = new lib.eyes1();
	this.instance_19.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(47));

	// sle_head copy 4
	this.instance_20 = new lib.shad1();
	this.instance_20.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_21 = new lib.lips1();
	this.instance_21.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_22 = new lib.eyebr();
	this.instance_22.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21},{t:this.instance_20}]}).wait(47));

	// Bitmap 11
	this.instance_23 = new lib.face0();
	this.instance_23.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(47));

	// Layer 7
	this.instance_24 = new lib.mekebody_img();
	this.instance_24.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(47));

	// Layer 4
	this.instance_25 = new lib.br34();
	this.instance_25.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(47));

	// Layer 12
	this.instance_26 = new lib.lipstic4();
	this.instance_26.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_27 = new lib.icorouge();
	this.instance_27.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_28 = new lib.shadows1();
	this.instance_28.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_29 = new lib.lasher();
	this.instance_29.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_30 = new lib.crem1();
	this.instance_30.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_31 = new lib.shelf2();
	this.instance_31.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_32 = new lib.shelf2();
	this.instance_32.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26}]}).wait(47));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,34.4,843.5,727.5);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,34.7,843.5,727.2), new cjs.Rectangle(-24.2,34.8,843.5,727.1), rect=new cjs.Rectangle(-24.2,34.9,843.5,727), rect, rect, rect=new cjs.Rectangle(-24.2,35,843.5,726.9), rect, new cjs.Rectangle(-24.2,35.1,843.5,726.8), new cjs.Rectangle(-24.2,35.2,843.5,726.7), new cjs.Rectangle(-24.2,34.9,843.5,727), rect=new cjs.Rectangle(-24.2,35.3,843.5,726.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,45.7,843.5,716.2), rect=new cjs.Rectangle(-24.2,46,843.5,715.9), rect, rect, rect, rect, new cjs.Rectangle(-24.2,46,843.5,732.9), rect=new cjs.Rectangle(-24.2,46,843.5,715.9), rect, rect, rect, new cjs.Rectangle(-24.2,46,843.5,718.8), new cjs.Rectangle(-24.2,46,843.5,741.7), new cjs.Rectangle(-24.2,45.7,843.5,774.3), new cjs.Rectangle(-24.2,47,843.5,714.9), new cjs.Rectangle(-24.2,47.9,843.5,714), new cjs.Rectangle(-24.2,48.9,843.5,713), new cjs.Rectangle(-24.2,49.9,843.5,712), new cjs.Rectangle(-24.2,50.8,843.5,711.1), new cjs.Rectangle(-24.2,51.7,843.5,710.2), new cjs.Rectangle(-24.2,52.7,843.5,709.2)];


(lib.anim2_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_46 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(46).call(this.frame_46).wait(1));

	// Layer 7
	this.instance = new lib.sc1();
	this.instance.setTransform(646.5,185.7,1,1,-135,0,0,87.5,37);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:87.4,rotation:-225,x:690.9,y:248.5},13).to({scaleX:1,scaleY:1,rotation:-215.4,x:664.1,y:279.7},5).to({regX:87.5,regY:37.1,scaleX:1,scaleY:1,rotation:-224.9,x:631.7,y:317.1},6).to({scaleX:1,scaleY:1,rotation:-217.4,x:610.3,y:341.9},4).to({regY:37,scaleX:1,scaleY:1,rotation:-225,x:583.5,y:373.2},5).to({rotation:-135,x:646.5,y:185.7},9).wait(5));

	// Layer 3
	this.instance_1 = new lib.zenh13();
	this.instance_1.setTransform(388.2,370.3,1,1,0,0,0,103,267.1);

	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(342.1,336.5,1,0.925,0,-1.8,-0.7,103.3,267.1);

	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(448,352.5,1,0.923,0,0.8,-179.2,103,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(47));

	// Layer 8 copy
	this.instance_4 = new lib.zenh28();
	this.instance_4.setTransform(545.5,286.6,1,0.923,0,-15.4,164.6,102.9,267.1);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(28).to({_off:false},0).wait(1).to({regX:54.1,regY:431.9,skewX:-15.2,skewY:164.8,x:632.9,y:423.1},0).wait(1).to({skewX:-14.8,skewY:165.2,x:633.5,y:431.6},0).wait(1).to({skewX:-14,skewY:166,x:634.3,y:445.8},0).wait(1).to({skewX:-13,skewY:167,x:635.5,y:465.6},0).wait(1).to({skewX:-11.6,skewY:168.4,x:636.9,y:490.9},0).wait(1).to({skewX:-10,skewY:170,x:638.6,y:521.8},0).wait(1).to({skewX:-8,skewY:172,x:640.5,y:558.2},0).wait(1).to({skewX:-5.8,skewY:174.2,x:642.6,y:599.9},0).wait(1).to({skewX:-3.2,skewY:176.8,x:645,y:647},0).wait(1).to({regX:103,regY:267.1,skewX:-0.4,skewY:179.6,x:597.6,y:547.4},0).to({_off:true},1).wait(8));

	// Layer 8
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(545.5,286.6,1,0.923,0,-15.4,164.6,102.9,267.1);

	this.instance_6 = new lib.zenh29();
	this.instance_6.setTransform(545.5,286.6,1,0.923,0,-15.4,164.6,102.9,267.1);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({_off:true},28).wait(19));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({_off:false},28).to({skewX:-0.4,skewY:179.6,x:504.5,y:306.9},14).to({skewX:-0.4},1).wait(4));

	// Layer 6
	this.instance_7 = new lib.sc1();
	this.instance_7.setTransform(624,206.9,1,1,0,45,-135,87.5,37.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({skewX:-45,skewY:-225,x:712.1,y:271},13).to({regX:87.6,scaleX:1,scaleY:1,skewX:-54.3,skewY:-234.3,x:685.1,y:302.2},5).to({regX:87.5,scaleX:1,scaleY:1,skewX:-44.9,skewY:-224.9,x:653,y:339.5},6).to({regY:37,scaleX:1,scaleY:1,skewX:-54.6,skewY:-234.6,x:631.5,y:364.4},4).to({regY:37.1,scaleX:1,scaleY:1,skewX:-45,skewY:-225,x:604.7,y:395.6},5).to({skewX:45,skewY:-135,x:624,y:206.9},9).wait(5));

	// Layer 5
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(326.8,301.6,1,0.925,0,4.7,5.7,103.3,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(47));

	// hairbase1
	this.instance_9 = new lib.br34();
	this.instance_9.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_11 = new lib.br34();
	this.instance_11.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_13 = new lib.br1();
	this.instance_13.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_14 = new lib.br3();
	this.instance_14.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(47));

	// hairbase1
	this.instance_15 = new lib.hairbase1();
	this.instance_15.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(47));

	// Layer 3
	this.instance_16 = new lib.eyes1();
	this.instance_16.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(47));

	// sle_head copy 4
	this.instance_17 = new lib.shad1();
	this.instance_17.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_18 = new lib.lips1();
	this.instance_18.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_19 = new lib.eyebr();
	this.instance_19.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(47));

	// Bitmap 11
	this.instance_20 = new lib.face0();
	this.instance_20.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(47));

	// Layer 7
	this.instance_21 = new lib.mekebody_img();
	this.instance_21.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(47));

	// Layer 4
	this.instance_22 = new lib.br34();
	this.instance_22.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(47));

	// Layer 2
	this.instance_23 = new lib.lipstic4();
	this.instance_23.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_24 = new lib.icorouge();
	this.instance_24.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_25 = new lib.shadows1();
	this.instance_25.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_26 = new lib.lasher();
	this.instance_26.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_27 = new lib.crem1();
	this.instance_27.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_29 = new lib.shelf2();
	this.instance_29.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23}]}).wait(47));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,13.6,843.5,748.3);
p.frameBounds = [rect, rect=new cjs.Rectangle(-24.2,13.9,843.5,748), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,28.1,843.5,733.8), new cjs.Rectangle(-24.2,29.9,843.5,732), new cjs.Rectangle(-24.2,31.4,843.5,730.5), new cjs.Rectangle(-24.2,33.1,843.5,728.8), rect=new cjs.Rectangle(-24.2,34.4,843.5,727.5), rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,34.4,843.5,756.4), rect=new cjs.Rectangle(-24.2,34.4,843.5,727.5), rect, rect, rect, rect, rect, rect, rect];


(lib.anim2_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 3
	this.instance = new lib.scissicon();
	this.instance.setTransform(726.6,389,1,1,0,0,0,69.2,94.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(11));

	// Layer 7
	this.instance_1 = new lib.sc1();
	this.instance_1.setTransform(673.3,698.7,1,1,0,0,0,87.5,37);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-135,x:646.5,y:185.7},11).wait(1));

	// Layer 6
	this.instance_2 = new lib.sc1();
	this.instance_2.setTransform(674.2,667.9,1,1,0,180,0,87.5,37);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:37.1,skewX:45,skewY:-135,x:624,y:206.9},11).wait(1));

	// Layer 3
	this.instance_3 = new lib.zenh13();
	this.instance_3.setTransform(388.2,370.3,1,1,0,0,0,103,267.1);

	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(342.1,336.5,1,0.925,0,-1.8,-0.7,103.3,267.1);

	this.instance_5 = new lib.zenh13();
	this.instance_5.setTransform(448,352.5,1,0.923,0,0.8,-179.2,103,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(12));

	// Layer 8
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(511.7,300.6,1,0.923,0,-5.6,174.4,103,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regX:102.9,skewX:-15.4,skewY:164.6,x:545.5,y:286.6},11).wait(1));

	// Layer 5
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(326.8,301.6,1,0.925,0,4.7,5.7,103.3,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12));

	// hairbase1
	this.instance_8 = new lib.br34();
	this.instance_8.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_9 = new lib.br1();
	this.instance_9.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_10 = new lib.br34();
	this.instance_10.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_11 = new lib.br1();
	this.instance_11.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_12 = new lib.br1();
	this.instance_12.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_13 = new lib.br3();
	this.instance_13.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(12));

	// hairbase1
	this.instance_14 = new lib.hairbase1();
	this.instance_14.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(12));

	// Layer 3
	this.instance_15 = new lib.eyes1();
	this.instance_15.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(12));

	// sle_head copy 4
	this.instance_16 = new lib.shad1();
	this.instance_16.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_17 = new lib.lips1();
	this.instance_17.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_18 = new lib.eyebr();
	this.instance_18.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(12));

	// Bitmap 11
	this.instance_19 = new lib.face0();
	this.instance_19.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(12));

	// Layer 7
	this.instance_20 = new lib.mekebody_img();
	this.instance_20.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(12));

	// Layer 4
	this.instance_21 = new lib.br34();
	this.instance_21.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(12));

	// Layer 2
	this.instance_22 = new lib.lipstic4();
	this.instance_22.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_23 = new lib.icorouge();
	this.instance_23.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_24 = new lib.shadows1();
	this.instance_24.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_25 = new lib.lasher();
	this.instance_25.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_26 = new lib.crem1();
	this.instance_26.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_27 = new lib.shelf2();
	this.instance_27.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_28 = new lib.shelf2();
	this.instance_28.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22}]}).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,34.4,843.5,727.5);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,32.6,843.5,729.3), new cjs.Rectangle(-24.2,30.5,843.5,731.4), new cjs.Rectangle(-24.2,28.3,843.5,733.6), new cjs.Rectangle(-24.2,26.3,843.5,735.6), new cjs.Rectangle(-24.2,24.3,843.5,737.6), new cjs.Rectangle(-24.2,22.5,843.5,739.4), new cjs.Rectangle(-24.2,20.6,843.5,741.3), new cjs.Rectangle(-24.2,18.8,843.5,743.1), new cjs.Rectangle(-24.2,17.1,843.5,744.8), new cjs.Rectangle(-24.2,15.4,843.5,746.5), new cjs.Rectangle(-24.2,13.6,843.5,748.3)];


(lib.anim2_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_4 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(4).call(this.frame_4).wait(1));

	// Layer 3
	this.instance = new lib.zenh13();
	this.instance.setTransform(388.2,370.3,1,1,0,0,0,103,267.1);

	this.instance_1 = new lib.zenh25();
	this.instance_1.setTransform(342.1,336.5,1,0.925,0,-1.8,-0.7,103.3,267.1);

	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(448,352.5,1,0.923,0,0.8,-179.2,103,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]},1).wait(4));

	// Layer 5
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(326.8,301.6,1,0.925,0,4.7,5.7,103.3,267.1);

	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(511.7,300.6,1,0.923,0,-5.6,174.4,103,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_4},{t:this.instance_3}]},1).wait(4));

	// hairbase1
	this.instance_5 = new lib.br34();
	this.instance_5.setTransform(331.6,440.8,0.776,0.776,0,8.2,-171.8,70,79.2);

	this.instance_6 = new lib.br1();
	this.instance_6.setTransform(298.6,637.8,0.33,0.401,0,6,-174,70.1,79);

	this.instance_7 = new lib.br34();
	this.instance_7.setTransform(319.9,502.9,0.717,0.717,0,15,-165,70,79.2);

	this.instance_8 = new lib.br1();
	this.instance_8.setTransform(309.9,556.6,0.511,0.511,0,8,-172,69.9,79);

	this.instance_9 = new lib.br1();
	this.instance_9.setTransform(303.8,599.1,0.402,0.438,0,6,-174,70,79);

	this.instance_10 = new lib.br3();
	this.instance_10.setTransform(295.7,700.9,1,1,0,0,180,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]},1).wait(4));

	// hairbase1
	this.instance_11 = new lib.hairbase1();
	this.instance_11.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1).to({_off:false},0).wait(4));

	// Layer 3
	this.instance_12 = new lib.eyes1();
	this.instance_12.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1).to({_off:false},0).wait(4));

	// sle_head copy 4
	this.instance_13 = new lib.shad1();
	this.instance_13.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_14 = new lib.lips1();
	this.instance_14.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_15 = new lib.eyebr();
	this.instance_15.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]},1).wait(4));

	// Bitmap 11
	this.instance_16 = new lib.face0();
	this.instance_16.setTransform(280.7,60,0.848,0.848);
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1).to({_off:false},0).wait(4));

	// Layer 7
	this.instance_17 = new lib.mekebody_img();
	this.instance_17.setTransform(199.3,361.2);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(1).to({_off:false},0).wait(4));

	// Layer 4
	this.instance_18 = new lib.br34();
	this.instance_18.setTransform(342.8,362.6,0.999,0.999,0,15.3,-164.7,69.9,79.3);
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(1).to({_off:false},0).wait(4));

	// Layer 14
	this.instance_19 = new lib.hb2();
	this.instance_19.setTransform(426.6,238,1,1,0,0,0,112.6,171);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).to({_off:true},1).wait(4));

	// Layer 10
	this.instance_20 = new lib.br1();
	this.instance_20.setTransform(446.8,379,1,1.001,0,-27.3,-30,70,79);

	this.timeline.addTween(cjs.Tween.get(this.instance_20).to({_off:true},1).wait(4));

	// Layer 15
	this.instance_21 = new lib.headb();
	this.instance_21.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_21).to({_off:true},1).wait(4));

	// Layer 16
	this.instance_22 = new lib.body_back_img();
	this.instance_22.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).to({_off:true},1).wait(4));

	// Layer 17
	this.instance_23 = new lib.br1();
	this.instance_23.setTransform(492.2,426.2,0.717,0.717,-45,0,0,70,79.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).to({_off:true},1).wait(4));

	// Layer 18
	this.instance_24 = new lib.br1();
	this.instance_24.setTransform(521.2,470.5,0.511,0.511,-30,0,0,69.9,79);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).to({_off:true},1).wait(4));

	// Layer 19
	this.instance_25 = new lib.br1();
	this.instance_25.setTransform(532.9,506.1,0.438,0.438,-15,0,0,70.1,79);

	this.timeline.addTween(cjs.Tween.get(this.instance_25).to({_off:true},1).wait(4));

	// br3
	this.instance_26 = new lib.br3();
	this.instance_26.setTransform(545.1,580.2,1,1,0,0,0,27.1,61.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_26).to({_off:true},1).wait(4));

	// Layer 2
	this.instance_27 = new lib.zenh25();
	this.instance_27.setTransform(345.1,308.5,1,0.925,0,4.7,5.7,103.3,267.1);

	this.instance_28 = new lib.zenh25();
	this.instance_28.setTransform(506.9,307.3,1,0.923,0,-5.5,174.5,103,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27}]}).to({state:[]},1).wait(4));

	// Layer 6
	this.instance_29 = new lib.scissicon();
	this.instance_29.setTransform(726.6,389,1,1,0,0,0,69.2,94.1);

	this.instance_30 = new lib.lipstic4();
	this.instance_30.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_31 = new lib.icorouge();
	this.instance_31.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_32 = new lib.shadows1();
	this.instance_32.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_33 = new lib.lasher();
	this.instance_33.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_34 = new lib.crem1();
	this.instance_34.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_35 = new lib.shelf2();
	this.instance_35.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_36 = new lib.shelf2();
	this.instance_36.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29}]}).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,41.3,843.5,599.9);
p.frameBounds = [rect, rect=new cjs.Rectangle(-24.2,34.4,843.5,727.5), rect, rect, rect];


(lib.anim2_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_28 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(28).call(this.frame_28).wait(1));

	// Layer 14
	this.instance = new lib.hb2();
	this.instance.setTransform(426.6,238,1,1,0,0,0,112.6,171);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleY:1,skewX:-2.1,x:432.8},17).to({scaleY:1,skewX:0,x:426.6},11).wait(1));

	// Layer 10
	this.instance_1 = new lib.br1();
	this.instance_1.setTransform(419.6,413,1,1,0,0,0,70,79);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-30,x:452.2,y:376.8},17).wait(1).to({scaleY:1,rotation:0,skewX:-27.3,skewY:-30,x:446.8,y:379},10).wait(1));

	// Layer 11
	this.instance_2 = new lib.br1();
	this.instance_2.setTransform(419.6,494.6,0.717,0.717,0,0,0,70,79);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:79.1,rotation:-60,x:496.2,y:412.2},17).to({_off:true},1).wait(11));

	// Layer 12
	this.instance_3 = new lib.br1();
	this.instance_3.setTransform(418.8,555.5,0.511,0.511,0,0,0,70,79);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:69.9,rotation:-75,x:549.2,y:435.5},17).to({_off:true},1).wait(11));

	// Layer 13
	this.instance_4 = new lib.br1();
	this.instance_4.setTransform(418.8,596.5,0.438,0.438,0,0,0,70,79.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:70.1,regY:79,rotation:-75,x:588.8,y:446.1},17).to({_off:true},1).wait(11));

	// br3
	this.instance_5 = new lib.br3();
	this.instance_5.setTransform(423.1,658.9,1,1,0,0,0,27,61.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regX:27.1,rotation:-75,x:649.1,y:459.1},17).to({_off:true},1).wait(11));

	// Layer 15
	this.instance_6 = new lib.headb();
	this.instance_6.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(29));

	// Layer 16
	this.instance_7 = new lib.body_back_img();
	this.instance_7.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(29));

	// Layer 17
	this.instance_8 = new lib.br1();
	this.instance_8.setTransform(496.2,412.2,0.717,0.717,-60,0,0,70,79.1);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(18).to({_off:false},0).to({rotation:-45,x:492.2,y:426.2},10).wait(1));

	// Layer 18
	this.instance_9 = new lib.br1();
	this.instance_9.setTransform(549.2,435.5,0.511,0.511,-75,0,0,69.9,79);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(18).to({_off:false},0).to({rotation:-30,x:521.2,y:470.5},10).wait(1));

	// Layer 19
	this.instance_10 = new lib.br1();
	this.instance_10.setTransform(588.8,446.1,0.438,0.438,-75,0,0,70.1,79);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(18).to({_off:false},0).to({rotation:-15,x:532.9,y:506.1},10).wait(1));

	// br3
	this.instance_11 = new lib.br3();
	this.instance_11.setTransform(649.1,459.1,1,1,-75,0,0,27.1,61.3);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(18).to({_off:false},0).to({rotation:0,x:545.1,y:580.2},10).wait(1));

	// Layer 2
	this.instance_12 = new lib.zenh25();
	this.instance_12.setTransform(345.1,308.5,1,0.925,0,4.7,5.7,103.3,267.1);

	this.instance_13 = new lib.zenh25();
	this.instance_13.setTransform(506.9,307.3,1,0.923,0,-5.5,174.5,103,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(29));

	// Layer 3
	this.instance_14 = new lib.scissicon();
	this.instance_14.setTransform(726.6,389,1,1,0,0,0,69.2,94.1);

	this.instance_15 = new lib.lipstic4();
	this.instance_15.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_16 = new lib.icorouge();
	this.instance_16.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_17 = new lib.shadows1();
	this.instance_17.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_18 = new lib.lasher();
	this.instance_18.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_19 = new lib.crem1();
	this.instance_19.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_21 = new lib.shelf2();
	this.instance_21.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(29));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,41.3,843.5,678.6);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,41.3,843.5,668.6), new cjs.Rectangle(-24.2,41.3,843.5,658.3), new cjs.Rectangle(-24.2,41.3,843.5,647.7), new cjs.Rectangle(-24.2,41.3,843.5,636.7), new cjs.Rectangle(-24.2,41.3,843.5,625.2), new cjs.Rectangle(-24.2,41.3,843.5,613.4), new cjs.Rectangle(-24.2,41.3,843.5,601.2), new cjs.Rectangle(-24.2,41.3,843.5,588.5), new cjs.Rectangle(-24.2,41.3,843.5,575.7), rect=new cjs.Rectangle(-24.2,41.3,843.5,570.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,41.3,843.5,580.4), new cjs.Rectangle(-24.2,41.3,843.5,590.7), new cjs.Rectangle(-24.2,41.3,843.5,599.9)];


(lib.anim2_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_45 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(45).call(this.frame_45).wait(1));

	// Layer 13 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EgleAFnIAAp+IBOAAIAAhPMBdwAAAIAALNg");
	var mask_graphics_1 = new cjs.Graphics().p("EgleAHyIAAt2IBOAAIAAhtMBdwAAAIAAPjg");
	var mask_graphics_2 = new cjs.Graphics().p("EgleAJ+IAAxvIBOAAIAAiMMBdwAAAIAAT7g");
	var mask_graphics_3 = new cjs.Graphics().p("EgleAMJIAA1nIBOAAIAAiqMBdwAAAIAAYRg");
	var mask_graphics_4 = new cjs.Graphics().p("EgldAOUIAA5fIBOAAIAAjIMBdvAAAIAAcng");
	var mask_graphics_5 = new cjs.Graphics().p("EgldAQgIAA9YIBOAAIAAjnMBdvAAAMAAAAg/g");
	var mask_graphics_6 = new cjs.Graphics().p("EgldAQ/IAA+PIBOAAIAAjuMBdvAAAMAAAAh9g");
	var mask_graphics_7 = new cjs.Graphics().p("EgleAReIAA/HIBOAAIAAj0MBdwAAAMAAAAi7g");
	var mask_graphics_8 = new cjs.Graphics().p("EgleAR+IAA//IBOAAIAAj8MBdwAAAMAAAAj7g");
	var mask_graphics_9 = new cjs.Graphics().p("EgleASdMAAAgg2IBOAAIAAkDMBdwAAAMAAAAk5g");
	var mask_graphics_10 = new cjs.Graphics().p("EgleAS8MAAAghuIBOAAIAAkJMBdwAAAMAAAAl3g");
	var mask_graphics_11 = new cjs.Graphics().p("EgleATwMAAAgjLIBOAAIAAkUMBdwAAAMAAAAnfg");
	var mask_graphics_12 = new cjs.Graphics().p("EgleAUlMAAAgkoIBOAAIAAkhMBdwAAAMAAAApJg");
	var mask_graphics_13 = new cjs.Graphics().p("EgleAVZMAAAgmFIBPAAIAAksMBdvAAAMAAAAqxg");
	var mask_graphics_14 = new cjs.Graphics().p("EgldAWNMAAAgniIBOAAIAAk3MBdvAAAMAAAAsZg");
	var mask_graphics_15 = new cjs.Graphics().p("EgldAXBMAAAgo/IBOAAIAAlCMBdvAAAMAAAAuBg");
	var mask_graphics_16 = new cjs.Graphics().p("EgldAX1MAAAgqbIBOAAIAAlOMBdwAAAMAAAAvpg");
	var mask_graphics_17 = new cjs.Graphics().p("EgldAYpMAAAgr4IBOAAIAAlZMBdwAAAMAAAAxRg");
	var mask_graphics_18 = new cjs.Graphics().p("EgldAZeMAAAgtWIBOAAIAAllMBdwAAAMAAAAy7g");
	var mask_graphics_19 = new cjs.Graphics().p("EgldAZ5MAAAguGIBOAAIAAlrMBdwAAAMAAAAzxg");
	var mask_graphics_20 = new cjs.Graphics().p("EgldAaUMAAAgu2IBOAAIAAlxMBdwAAAMAAAA0ng");
	var mask_graphics_21 = new cjs.Graphics().p("EgldAavMAAAgvnIBOAAIAAl2MBdwAAAMAAAA1dg");
	var mask_graphics_22 = new cjs.Graphics().p("EgldAbKMAAAgwXIBOAAIAAl8MBdwAAAMAAAA2Tg");
	var mask_graphics_23 = new cjs.Graphics().p("EgldAbmMAAAgxIIBOAAIAAmDMBdwAAAMAAAA3Lg");
	var mask_graphics_24 = new cjs.Graphics().p("EgldAcBMAAAgx4IBOAAIAAmJMBdvAAAMAAAA4Bg");
	var mask_graphics_25 = new cjs.Graphics().p("EgldAccMAAAgypIBOAAIAAmOMBdvAAAMAAAA43g");
	var mask_graphics_26 = new cjs.Graphics().p("EgldAc3MAAAgzZIBOAAIAAmUMBdvAAAMAAAA5tg");
	var mask_graphics_27 = new cjs.Graphics().p("EgldAdUMAAAg0MIBOAAIAAmbMBdvAAAMAAAA6ng");
	var mask_graphics_28 = new cjs.Graphics().p("EgldAdxMAAAg1AIBOAAIAAmhMBdvAAAMAAAA7hg");
	var mask_graphics_29 = new cjs.Graphics().p("EgldAeOMAAAg10IBOAAIAAmnMBdvAAAMAAAA8bg");
	var mask_graphics_30 = new cjs.Graphics().p("EgleAerMAAAg2nIBPAAIAAmuMBdvAAAMAAAA9Vg");
	var mask_graphics_31 = new cjs.Graphics().p("EgleAfIMAAAg3bIBOAAIAAm0MBdwAAAMAAAA+Pg");
	var mask_graphics_32 = new cjs.Graphics().p("EgleAflMAAAg4PIBOAAIAAm6MBdwAAAMAAAA/Jg");
	var mask_graphics_33 = new cjs.Graphics().p("EgleAgCMAAAg5CIBOAAIAAnBMBdwAAAMAAABADg");
	var mask_graphics_34 = new cjs.Graphics().p("EgleAgfMAAAg52IBOAAIAAnHMBdwAAAMAAABA9g");
	var mask_graphics_35 = new cjs.Graphics().p("EgleAg8MAAAg6pIBOAAIAAnOMBdwAAAMAAABB3g");
	var mask_graphics_36 = new cjs.Graphics().p("EgleAhZMAAAg7dIBOAAIAAnUMBdwAAAMAAABCxg");
	var mask_graphics_37 = new cjs.Graphics().p("EgleAh2MAAAg8RIBOAAIAAnaMBdwAAAMAAABDrg");
	var mask_graphics_38 = new cjs.Graphics().p("EgleAiTMAAAg9EIBOAAIAAnhMBdwAAAMAAABElg");
	var mask_graphics_39 = new cjs.Graphics().p("EgleAiwMAAAg94IBOAAIAAnnMBdwAAAMAAABFfg");
	var mask_graphics_40 = new cjs.Graphics().p("EgleAjNMAAAg+sIBOAAIAAntMBdwAAAMAAABGZg");
	var mask_graphics_41 = new cjs.Graphics().p("EgleAmxMAAAhFCIBOAAIAAofMBdwAAAMAAABNhg");
	var mask_graphics_42 = new cjs.Graphics().p("EgleAqVMAAAhLYIBOAAIAApRMBdwAAAMAAABUpg");
	var mask_graphics_43 = new cjs.Graphics().p("EgleAt5MAAAhRuIBOAAIAAqDMBdwAAAMAAABbxg");
	var mask_graphics_44 = new cjs.Graphics().p("EgleAxdMAAAhYEIBOAAIAAq1MBdwAAAMAAABi5g");
	var mask_graphics_45 = new cjs.Graphics().p("EgleA1AMAAAheZIBOAAIAArmMBdwAAAMAAABp/g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:368.1,y:22.1}).wait(1).to({graphics:mask_graphics_1,x:368.1,y:36}).wait(1).to({graphics:mask_graphics_2,x:368.1,y:50}).wait(1).to({graphics:mask_graphics_3,x:368.1,y:64}).wait(1).to({graphics:mask_graphics_4,x:368.1,y:77.9}).wait(1).to({graphics:mask_graphics_5,x:368.1,y:91.8}).wait(1).to({graphics:mask_graphics_6,x:368.1,y:94.9}).wait(1).to({graphics:mask_graphics_7,x:368.1,y:98.1}).wait(1).to({graphics:mask_graphics_8,x:368.1,y:101.2}).wait(1).to({graphics:mask_graphics_9,x:368.1,y:104.3}).wait(1).to({graphics:mask_graphics_10,x:368.1,y:107.4}).wait(1).to({graphics:mask_graphics_11,x:368.1,y:112.6}).wait(1).to({graphics:mask_graphics_12,x:368.1,y:117.8}).wait(1).to({graphics:mask_graphics_13,x:368.1,y:123.1}).wait(1).to({graphics:mask_graphics_14,x:368.1,y:128.3}).wait(1).to({graphics:mask_graphics_15,x:368.1,y:133.5}).wait(1).to({graphics:mask_graphics_16,x:368.1,y:138.7}).wait(1).to({graphics:mask_graphics_17,x:368.1,y:143.9}).wait(1).to({graphics:mask_graphics_18,x:368.1,y:149.1}).wait(1).to({graphics:mask_graphics_19,x:368.1,y:151.8}).wait(1).to({graphics:mask_graphics_20,x:368.1,y:154.5}).wait(1).to({graphics:mask_graphics_21,x:368.1,y:157.3}).wait(1).to({graphics:mask_graphics_22,x:368.1,y:160}).wait(1).to({graphics:mask_graphics_23,x:368.1,y:162.7}).wait(1).to({graphics:mask_graphics_24,x:368.1,y:165.4}).wait(1).to({graphics:mask_graphics_25,x:368.1,y:168.1}).wait(1).to({graphics:mask_graphics_26,x:368.1,y:170.9}).wait(1).to({graphics:mask_graphics_27,x:368.1,y:173.8}).wait(1).to({graphics:mask_graphics_28,x:368.1,y:176.7}).wait(1).to({graphics:mask_graphics_29,x:368.1,y:179.6}).wait(1).to({graphics:mask_graphics_30,x:368.1,y:182.5}).wait(1).to({graphics:mask_graphics_31,x:368.1,y:185.4}).wait(1).to({graphics:mask_graphics_32,x:368.1,y:188.3}).wait(1).to({graphics:mask_graphics_33,x:368.1,y:191.2}).wait(1).to({graphics:mask_graphics_34,x:368.1,y:194.1}).wait(1).to({graphics:mask_graphics_35,x:368.1,y:197}).wait(1).to({graphics:mask_graphics_36,x:368.1,y:199.9}).wait(1).to({graphics:mask_graphics_37,x:368.1,y:202.8}).wait(1).to({graphics:mask_graphics_38,x:368.1,y:205.7}).wait(1).to({graphics:mask_graphics_39,x:368.1,y:208.6}).wait(1).to({graphics:mask_graphics_40,x:368.1,y:211.5}).wait(1).to({graphics:mask_graphics_41,x:368.1,y:234.3}).wait(1).to({graphics:mask_graphics_42,x:368.1,y:257.1}).wait(1).to({graphics:mask_graphics_43,x:368.1,y:279.9}).wait(1).to({graphics:mask_graphics_44,x:368.1,y:302.7}).wait(1).to({graphics:mask_graphics_45,x:368.1,y:325.4}).wait(1));

	// br3
	this.instance = new lib.br1();
	this.instance.setTransform(418.8,555.5,0.511,0.511,0,0,0,70,79);

	this.instance_1 = new lib.br1();
	this.instance_1.setTransform(419.6,413,1,1,0,0,0,70,79);

	this.instance_2 = new lib.br1();
	this.instance_2.setTransform(419.6,494.6,0.717,0.717,0,0,0,70,79);

	this.instance_3 = new lib.br1();
	this.instance_3.setTransform(418.8,555.5,0.511,0.511,0,0,0,70,79);

	this.instance_4 = new lib.br1();
	this.instance_4.setTransform(418.8,596.5,0.438,0.438,0,0,0,70,79.1);

	this.instance_5 = new lib.br3();
	this.instance_5.setTransform(423.1,658.9,1,1,0,0,0,27,61.3);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(46));

	// Layer 14
	this.instance_6 = new lib.hb2();
	this.instance_6.setTransform(426.6,238,1,1,0,0,0,112.6,171);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({alpha:1},18).wait(28));

	// Layer 3 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_0 = new cjs.Graphics().p("EgleAvrMAAAhN6IBOAAIAAplMBdwAAAMAAABXfg");
	var mask_1_graphics_1 = new cjs.Graphics().p("EgleAvrMAAAhKEIBOAAIAApHMBdwAAAMAAABTLg");
	var mask_1_graphics_2 = new cjs.Graphics().p("EgleAvrMAAAhGOIBOAAIAAooMBdwAAAMAAABO2g");
	var mask_1_graphics_3 = new cjs.Graphics().p("EgleAvrMAAAhCYIBOAAIAAoKMBdwAAAMAAABKig");
	var mask_1_graphics_4 = new cjs.Graphics().p("EgleAvrMAAAg+iIBOAAIAAnsMBdwAAAMAAABGOg");
	var mask_1_graphics_5 = new cjs.Graphics().p("EgleAvrMAAAg6sIBOAAIAAnOMBdwAAAMAAABB6g");
	var mask_1_graphics_6 = new cjs.Graphics().p("EgleAvrMAAAg5lIBOAAIAAnFMBdwAAAMAAABAqg");
	var mask_1_graphics_7 = new cjs.Graphics().p("EgleAvrMAAAg4dIBOAAIAAm8MBdwAAAMAAAA/Zg");
	var mask_1_graphics_8 = new cjs.Graphics().p("EgleAvrMAAAg3VIBPAAIAAmzMBdvAAAMAAAA+Ig");
	var mask_1_graphics_9 = new cjs.Graphics().p("EgldAvrMAAAg2NIBOAAIAAmrMBdvAAAMAAAA84g");
	var mask_1_graphics_10 = new cjs.Graphics().p("EgldAvrMAAAg1FIBOAAIAAmiMBdvAAAMAAAA7ng");
	var mask_1_graphics_11 = new cjs.Graphics().p("EgldAvrMAAAgz2IBOAAIAAmYMBdvAAAMAAAA6Og");
	var mask_1_graphics_12 = new cjs.Graphics().p("EgldAvrMAAAgynIBOAAIAAmOMBdvAAAMAAAA41g");
	var mask_1_graphics_13 = new cjs.Graphics().p("EgldAvrMAAAgxYIBOAAIAAmEMBdvAAAMAAAA3cg");
	var mask_1_graphics_14 = new cjs.Graphics().p("EgldAvrMAAAgwJIBOAAIAAl6MBdvAAAMAAAA2Dg");
	var mask_1_graphics_15 = new cjs.Graphics().p("EgldAvrMAAAgu8IBOAAIAAlvMBdvAAAMAAAA0rg");
	var mask_1_graphics_16 = new cjs.Graphics().p("EgldAvrMAAAgtsIBOAAIAAlmMBdvAAAMAAAAzSg");
	var mask_1_graphics_17 = new cjs.Graphics().p("EgldAvrMAAAgsdIBOAAIAAlcMBdvAAAMAAAAx5g");
	var mask_1_graphics_18 = new cjs.Graphics().p("EgldAvrMAAAgrOIBOAAIAAlSMBdvAAAMAAAAwgg");
	var mask_1_graphics_19 = new cjs.Graphics().p("EgldAvrMAAAgp/IBOAAIAAlKMBdvAAAMAAAAvJg");
	var mask_1_graphics_20 = new cjs.Graphics().p("EgldAvrMAAAgowIBOAAIAAlAMBdvAAAMAAAAtwg");
	var mask_1_graphics_21 = new cjs.Graphics().p("EgldAvrMAAAgn+IBOAAIAAk6MBdvAAAMAAAAs4g");
	var mask_1_graphics_22 = new cjs.Graphics().p("EgldAvrMAAAgnLIBOAAIAAk0MBdvAAAMAAAAr/g");
	var mask_1_graphics_23 = new cjs.Graphics().p("EgldAvrMAAAgmZIBOAAIAAkuMBdvAAAMAAAArHg");
	var mask_1_graphics_24 = new cjs.Graphics().p("EgldAvrMAAAglnIBOAAIAAknMBdvAAAMAAAAqOg");
	var mask_1_graphics_25 = new cjs.Graphics().p("EgleAvrMAAAgk0IBPAAIAAkiMBdvAAAMAAAApWg");
	var mask_1_graphics_26 = new cjs.Graphics().p("EgleAvrMAAAgkCIBPAAIAAkbMBdvAAAMAAAAodg");
	var mask_1_graphics_27 = new cjs.Graphics().p("EgleAvrMAAAgjQIBOAAIAAkVMBdwAAAMAAAAnlg");
	var mask_1_graphics_28 = new cjs.Graphics().p("EgleAvrMAAAgieIBOAAIAAkPMBdwAAAMAAAAmtg");
	var mask_1_graphics_29 = new cjs.Graphics().p("EgleAvrMAAAghrIBOAAIAAkJMBdwAAAMAAAAl0g");
	var mask_1_graphics_30 = new cjs.Graphics().p("EgleAvrMAAAgg5IBOAAIAAkDMBdwAAAMAAAAk8g");
	var mask_1_graphics_31 = new cjs.Graphics().p("EgleAvrMAAAggHIBOAAIAAj8MBdwAAAMAAAAkDg");
	var mask_1_graphics_32 = new cjs.Graphics().p("EgleAvrIAA/VIBOAAIAAj2MBdwAAAMAAAAjLg");
	var mask_1_graphics_33 = new cjs.Graphics().p("EgleAvrIAA+iIBOAAIAAjwMBdwAAAMAAAAiSg");
	var mask_1_graphics_34 = new cjs.Graphics().p("EgleAvrIAA9wIBOAAIAAjqMBdwAAAMAAAAhag");
	var mask_1_graphics_35 = new cjs.Graphics().p("EgleAvrIAA8+IBOAAIAAjjMBdwAAAMAAAAghg");
	var mask_1_graphics_36 = new cjs.Graphics().p("EgleAvrIAA8LIBOAAIAAjeMBdwAAAIAAfpg");
	var mask_1_graphics_37 = new cjs.Graphics().p("EgleAvrIAA7ZIBOAAIAAjYMBdwAAAIAAexg");
	var mask_1_graphics_38 = new cjs.Graphics().p("EgleAvrIAA6nIBOAAIAAjRMBdwAAAIAAd4g");
	var mask_1_graphics_39 = new cjs.Graphics().p("EgleAvrIAA51IBOAAIAAjLMBdwAAAIAAdAg");
	var mask_1_graphics_40 = new cjs.Graphics().p("EgleAvrIAA5CIBOAAIAAjFMBdwAAAIAAcHg");
	var mask_1_graphics_41 = new cjs.Graphics().p("EgleAyrIAA5CIBOAAIAAjFMBdwAAAIAAcHg");
	var mask_1_graphics_42 = new cjs.Graphics().p("EgleA1rIAA5CIBOAAIAAjFMBdwAAAIAAcHg");
	var mask_1_graphics_43 = new cjs.Graphics().p("EgleA4rIAA5CIBOAAIAAjFMBdwAAAIAAcHg");
	var mask_1_graphics_44 = new cjs.Graphics().p("EgleA7rIAA5CIBOAAIAAjFMBdwAAAIAAcHg");
	var mask_1_graphics_45 = new cjs.Graphics().p("EgleA+rIAA5CIBOAAIAAjFMBdwAAAIAAcHg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:mask_1_graphics_0,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_1,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_2,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_3,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_4,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_5,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_6,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_7,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_8,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_9,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_10,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_11,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_12,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_13,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_14,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_15,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_16,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_17,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_18,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_19,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_20,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_21,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_22,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_23,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_24,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_25,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_26,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_27,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_28,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_29,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_30,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_31,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_32,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_33,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_34,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_35,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_36,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_37,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_38,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_39,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_40,x:368.1,y:305.1}).wait(1).to({graphics:mask_1_graphics_41,x:368.1,y:324.3}).wait(1).to({graphics:mask_1_graphics_42,x:368.1,y:343.5}).wait(1).to({graphics:mask_1_graphics_43,x:368.1,y:362.7}).wait(1).to({graphics:mask_1_graphics_44,x:368.1,y:381.9}).wait(1).to({graphics:mask_1_graphics_45,x:368.1,y:401.1}).wait(1));

	// zenh2 copy 2
	this.instance_7 = new lib.zenh27();
	this.instance_7.setTransform(456.4,354.6,0.694,0.981,0,0,0,103,266.8);

	this.instance_7.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regX:103.1,regY:266.9,scaleX:0.28,scaleY:0.92,x:428.8,y:371},5).to({regX:103.4,scaleX:0.27,scaleY:0.85,rotation:-7.2,x:442.9,y:389},5).to({regX:103,scaleX:0.25,scaleY:0.79,rotation:0,x:428.9,y:407},5).to({scaleX:0.23,scaleY:0.72,y:424.9},5).to({regX:103.1,scaleX:0.21,scaleY:0.63,x:429,y:446.4},6).to({regX:103.3,scaleX:0.2,scaleY:0.56,rotation:-15,x:419,y:464.4},5).to({scaleX:0.18,scaleY:0.5,rotation:0,x:429.1,y:482.4},5).to({regX:103.5,regY:266.8,scaleX:0.16,scaleY:0.44,y:496.8},4).to({regX:103.2,regY:266.9,scaleX:0.15,scaleY:0.37,y:514.7},5).wait(1));

	// zenh2
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(374.2,343.4,0.981,0.981,1,0,0,103,267);

	this.instance_8.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:102.9,regY:267.1,scaleX:0.59,scaleY:0.92,rotation:0,skewX:-14.2,skewY:-14,x:445,y:356.1},5).to({regX:102.8,scaleX:0.55,scaleY:0.85,skewX:7.4,skewY:8.4,x:410,y:375.2},5).to({regX:102.9,scaleX:0.52,scaleY:0.79,skewX:-15.1,skewY:-13.1,x:467.4,y:393.2},5).to({scaleX:0.48,scaleY:0.72,skewX:14.5,skewY:17.4,x:386.2,y:413.4},5).to({regX:103,scaleX:0.44,scaleY:0.64,skewX:-16.3,skewY:-12.3,x:475.2,y:436.3},6).to({regX:102.9,regY:267.2,scaleX:0.4,scaleY:0.57,skewX:13.2,skewY:18.2,x:436.9,y:471},5).to({regY:266.9,scaleX:0.37,scaleY:0.5,skewX:-17.3,skewY:-11.5,x:479.6,y:475.2},5).to({regX:103,scaleX:0.34,scaleY:0.45,skewX:12.4,skewY:18.9,x:438.5,y:489.6},4).to({scaleX:0.3,scaleY:0.38,skewX:-18.2,skewY:-10.9,x:437.6,y:508.7},5).wait(1));

	// zenh2
	this.instance_9 = new lib.zenh25();
	this.instance_9.setTransform(360.9,325.9,0.981,0.981,3.9,0,0,103,266.9);

	this.instance_9.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regY:266.8,scaleX:0.5,scaleY:0.92,rotation:0,skewX:3.6,skewY:4.1,x:426,y:343.9,alpha:0.012},5).to({_off:true},1).wait(40));

	// zenh2
	this.instance_10 = new lib.zenh25();
	this.instance_10.setTransform(441.4,344.6,1.032,0.981,0,-5.9,174.1,103.1,266.9);

	this.instance_10.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({regX:103.2,scaleX:0.8,scaleY:0.92,skewX:14.4,skewY:193.7,x:374,y:361.6},5).to({regY:267,scaleX:0.75,scaleY:0.85,skewX:-15.2,skewY:163.1,x:425.3,y:376.8},5).to({regY:266.9,scaleX:0.7,scaleY:0.79,skewX:15.3,skewY:192.8,x:362.6,y:398.9},5).to({regX:103.3,scaleX:0.65,scaleY:0.72,skewX:-14.2,skewY:162.3,x:437.4,y:409.7},5).to({scaleX:0.6,scaleY:0.64,skewX:16.5,skewY:192,x:343.8,y:440},6).to({scaleX:0.55,scaleY:0.57,skewX:-13,skewY:161.5,x:419.2,y:458.7},5).to({regX:103.2,scaleX:0.5,scaleY:0.5,skewX:17.5,skewY:191.3,x:360.6,y:477.3},5).to({regX:103.1,scaleX:0.46,scaleY:0.45,skewX:-12.2,skewY:160.8,x:397.2,y:492.2},4).to({regX:103.2,scaleX:0.41,scaleY:0.38,skewX:18.5,skewY:190.6,x:400.5,y:511},5).wait(1));

	// zenh2
	this.instance_11 = new lib.zenh25();
	this.instance_11.setTransform(490.1,332.3,0.981,0.944,0,0,-180,103.1,266.9);

	this.instance_11.mask = mask_1;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({regX:103,scaleX:0.48,scaleY:0.78,x:408.7,y:350,alpha:0.012},5).to({_off:true},1).wait(40));

	// Layer 15
	this.instance_12 = new lib.headb();
	this.instance_12.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(46));

	// Layer 16
	this.instance_13 = new lib.body_back_img();
	this.instance_13.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(46));

	// Layer 2
	this.instance_14 = new lib.zenh25();
	this.instance_14.setTransform(345.1,308.5,1,0.925,0,4.7,5.7,103.3,267.1);

	this.instance_15 = new lib.zenh25();
	this.instance_15.setTransform(506.9,307.3,1,0.923,0,-5.5,174.5,103,267.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14}]}).wait(46));

	// Layer 4
	this.instance_16 = new lib.scissicon();
	this.instance_16.setTransform(726.6,389,1,1,0,0,0,69.2,94.1);

	this.instance_17 = new lib.lipstic4();
	this.instance_17.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_18 = new lib.icorouge();
	this.instance_18.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_19 = new lib.shadows1();
	this.instance_19.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_20 = new lib.lasher();
	this.instance_20.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_21 = new lib.crem1();
	this.instance_21.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_22 = new lib.shelf2();
	this.instance_22.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_23 = new lib.shelf2();
	this.instance_23.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(46));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,41.3,843.5,570.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-24.2,41.3,843.5,578.2), new cjs.Rectangle(-24.2,41.3,843.5,577.1), new cjs.Rectangle(-24.2,41.3,843.5,576.8), new cjs.Rectangle(-24.2,41.3,843.5,577.9), new cjs.Rectangle(-24.2,41.3,843.5,623.5)];


(lib.anim2_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_20 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(20).call(this.frame_20).wait(1));

	// zenh2 copy
	this.instance = new lib.zenh25();
	this.instance.setTransform(322.4,299,1,0.925,0,10.5,11.5,103.2,267);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:103.3,skewX:19.7,skewY:20.7,x:252.5,y:256.9},10).to({_off:true},1).wait(10));

	// zenh2 copy
	this.instance_1 = new lib.zenh25();
	this.instance_1.setTransform(341.2,328.6,1,0.888,4.4,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:267,rotation:19.4,x:283.3,y:274.6},10).to({_off:true},1).wait(10));

	// zenh2 copy 2
	this.instance_2 = new lib.zenh27();
	this.instance_2.setTransform(456.4,354.6,0.694,0.981,0,0,0,103,266.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(21));

	// zenh2
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(374.2,343.4,0.981,0.981,1,0,0,103,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(21));

	// zenh2
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(360.9,325.9,0.981,0.981,3.9,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(21));

	// zenh2
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(441.4,344.6,1.032,0.981,0,-5.9,174.1,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(21));

	// zenh2
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(490.1,332.3,0.981,0.944,0,0,-180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(21));

	// Layer 14
	this.instance_7 = new lib.zat();
	this.instance_7.setTransform(426.6,236,1,1,0,0,0,139.6,178);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(21));

	// Layer 15
	this.instance_8 = new lib.headb();
	this.instance_8.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(21));

	// Layer 16
	this.instance_9 = new lib.body_back_img();
	this.instance_9.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(21));

	// zenh2 copy
	this.instance_10 = new lib.zenh25();
	this.instance_10.setTransform(252.5,256.9,1,0.925,0,19.7,20.7,103.3,267);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(11).to({_off:false},0).to({regY:267.1,skewX:4.7,skewY:5.7,x:345.1,y:308.5},9).wait(1));

	// zenh2 copy
	this.instance_11 = new lib.zenh25();
	this.instance_11.setTransform(283.3,274.6,1,0.888,19.4,0,0,103.1,267);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(11).to({_off:false},0).to({rotation:4.4,x:379.5,y:317.5},9).wait(1));

	// zenh2 copy
	this.instance_12 = new lib.zenh25();
	this.instance_12.setTransform(506.9,307.3,1,0.923,0,-5.5,174.5,103,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(21));

	// zenh2 copy
	this.instance_13 = new lib.zenh25();
	this.instance_13.setTransform(445.9,347.7,1,0.906,0,5.6,-174.4,102.9,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(21));

	// Layer 2
	this.instance_14 = new lib.scissicon();
	this.instance_14.setTransform(726.6,389,1,1,0,0,0,69.2,94.1);

	this.instance_15 = new lib.lipstic4();
	this.instance_15.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_16 = new lib.icorouge();
	this.instance_16.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_17 = new lib.shadows1();
	this.instance_17.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_18 = new lib.lasher();
	this.instance_18.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_19 = new lib.crem1();
	this.instance_19.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_21 = new lib.shelf2();
	this.instance_21.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,26.4,843.5,600.8);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,21.8,843.5,605.4), new cjs.Rectangle(-24.2,17,843.5,610.2), new cjs.Rectangle(-24.2,12.1,843.5,615.1), new cjs.Rectangle(-24.2,7.8,843.5,619.4), new cjs.Rectangle(-24.2,3.2,843.5,623.9), new cjs.Rectangle(-24.2,-1.5,843.5,628.7), new cjs.Rectangle(-24.2,-5.6,843.5,632.8), new cjs.Rectangle(-24.2,-9.9,843.5,637.1), new cjs.Rectangle(-24.2,-14.2,843.5,641.4), rect=new cjs.Rectangle(-24.2,-18.8,843.5,646), rect, new cjs.Rectangle(-24.2,-12.7,843.5,639.9), new cjs.Rectangle(-24.2,-6.7,843.5,633.9), new cjs.Rectangle(-24.2,-0.5,843.5,627.7), new cjs.Rectangle(-24.2,5.8,843.5,621.4), new cjs.Rectangle(-24.2,12.5,843.5,614.7), new cjs.Rectangle(-24.2,19.5,843.5,607.7), new cjs.Rectangle(-24.2,26.5,843.5,600.7), new cjs.Rectangle(-24.2,34,843.5,593.2), new cjs.Rectangle(-24.2,41.3,843.5,585.9)];


(lib.anim2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_20 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(20).call(this.frame_20).wait(1));

	// zenh2 copy
	this.instance = new lib.zenh25();
	this.instance.setTransform(322.4,299,1,0.925,0,10.5,11.5,103.2,267);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(21));

	// zenh2 copy
	this.instance_1 = new lib.zenh25();
	this.instance_1.setTransform(341.2,328.6,1,0.888,4.4,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(21));

	// zenh2 copy
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(528.9,305,1,0.923,0,-6.2,173.8,103,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({skewX:-30.9,skewY:149.1,x:615,y:221},9).to({_off:true},1).wait(11));

	// zenh2 copy
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(490.8,333.6,1,0.906,0,-4.8,175.2,103,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regY:266.9,skewX:-19.8,skewY:160.2,x:577.2,y:283.6},9).to({_off:true},1).wait(11));

	// zenh2 copy 2
	this.instance_4 = new lib.zenh27();
	this.instance_4.setTransform(456.4,354.6,0.694,0.981,0,0,0,103,266.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(21));

	// zenh2
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(374.2,343.4,0.981,0.981,1,0,0,103,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(21));

	// zenh2
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(360.9,325.9,0.981,0.981,3.9,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(21));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(441.4,344.6,1.032,0.981,0,-5.9,174.1,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(21));

	// zenh2
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(490.1,332.3,0.981,0.944,0,0,-180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(21));

	// Layer 14
	this.instance_9 = new lib.zat();
	this.instance_9.setTransform(426.6,236,1,1,0,0,0,139.6,178);
	this.instance_9.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(21));

	// Layer 15
	this.instance_10 = new lib.headb();
	this.instance_10.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(21));

	// Layer 16
	this.instance_11 = new lib.body_back_img();
	this.instance_11.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(21));

	// zenh2 copy
	this.instance_12 = new lib.zenh25();
	this.instance_12.setTransform(611,231,1,0.923,0,-30.9,149.1,103,267.1);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(10).to({_off:false},0).to({skewX:-5.5,skewY:174.5,x:506.9,y:307.3},10).wait(1));

	// zenh2 copy
	this.instance_13 = new lib.zenh25();
	this.instance_13.setTransform(573.2,293.6,1,0.906,0,-19.8,160.2,103,266.9);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(10).to({_off:false},0).to({regX:102.9,regY:267,skewX:5.6,skewY:185.6,x:445.9,y:347.7},10).wait(1));

	// Layer 2
	this.instance_14 = new lib.scissicon();
	this.instance_14.setTransform(726.6,389,1,1,0,0,0,69.2,94.1);

	this.instance_15 = new lib.lipstic4();
	this.instance_15.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_16 = new lib.icorouge();
	this.instance_16.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_17 = new lib.shadows1();
	this.instance_17.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_18 = new lib.lasher();
	this.instance_18.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_19 = new lib.crem1();
	this.instance_19.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_21 = new lib.shelf2();
	this.instance_21.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,26.4,843.5,600.8);
p.frameBounds = [rect, rect, new cjs.Rectangle(-24.2,15.3,843.5,611.9), new cjs.Rectangle(-24.2,4.6,843.5,622.6), new cjs.Rectangle(-24.2,-5.5,843.5,632.7), new cjs.Rectangle(-24.2,-14.9,843.5,642.1), new cjs.Rectangle(-24.2,-23.7,843.5,650.9), new cjs.Rectangle(-24.2,-32,843.5,659.2), new cjs.Rectangle(-24.2,-39.6,843.5,666.8), new cjs.Rectangle(-24.2,-47,843.5,674.2), new cjs.Rectangle(-24.2,-37,843.5,664.2), new cjs.Rectangle(-24.2,-31.1,843.5,658.3), new cjs.Rectangle(-24.2,-25.2,843.5,652.4), new cjs.Rectangle(-24.2,-18.7,843.5,645.9), new cjs.Rectangle(-24.2,-11.7,843.5,638.9), new cjs.Rectangle(-24.2,-4.2,843.5,631.4), new cjs.Rectangle(-24.2,3.9,843.5,623.3), new cjs.Rectangle(-24.2,12.5,843.5,614.7), new cjs.Rectangle(-24.2,21.6,843.5,605.6), rect=new cjs.Rectangle(-24.2,26.4,843.5,600.8), rect];


(lib.anim2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_36 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(36).call(this.frame_36).wait(1));

	// Layer 5
	this.instance = new lib.uzel();
	this.instance.setTransform(414.6,170,1,1,0,0,0,127.6,112);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:127.5,regY:111.9,scaleX:1.05,scaleY:1.05,rotation:58.7,x:421.2,y:193.9},14).wait(1).to({regX:129.3,regY:120.8,scaleX:1.05,scaleY:1.05,rotation:59.8,x:414.1,y:200.7,alpha:0.988},0).wait(1).to({scaleX:1.06,scaleY:1.06,rotation:63.2,y:201.7,alpha:0.951},0).wait(1).to({scaleX:1.06,scaleY:1.06,rotation:68.8,y:203.3,alpha:0.89},0).wait(1).to({scaleX:1.07,scaleY:1.07,rotation:76.7,x:414.3,y:205.4,alpha:0.805},0).wait(1).to({scaleX:1.08,scaleY:1.08,rotation:86.9,x:414.7,y:207.9,alpha:0.695},0).wait(1).to({scaleX:1.09,scaleY:1.09,rotation:99.3,x:415.7,y:210.9,alpha:0.561},0).wait(1).to({scaleX:1.11,scaleY:1.11,rotation:113.9,x:417.4,y:214.3,alpha:0.402},0).wait(1).to({scaleX:1.12,scaleY:1.12,rotation:130.8,x:420.2,y:218.4,alpha:0.219},0).wait(1).to({regX:127.5,regY:112,scaleX:1.14,scaleY:1.14,rotation:150,x:431.2,y:231.2,alpha:0.012},0).to({_off:true},12).wait(2));

	// zenh2 copy
	this.instance_1 = new lib.zenh25();
	this.instance_1.setTransform(413.7,191.1,0.731,0.291,0,-154.5,-153.5,103.2,266.9);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({scaleX:1,scaleY:0.4,skewX:-109.5,skewY:-108.5,x:422.9,y:192.3,alpha:1},8).to({scaleY:0.93,skewX:-19.5,skewY:-18.5,x:404.4,y:342.4},12).to({regY:267,skewX:10.5,skewY:11.5,x:322.4,y:299},12).wait(4));

	// zenh2 copy
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(422.9,206,0.731,0.339,-110.3,0,0,103,266.9);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({scaleX:1,scaleY:0.46,rotation:-65.3,x:417.4,y:215.5,alpha:1},8).to({regX:103.1,scaleY:0.89,rotation:-20.3,y:311.2},12).to({rotation:4.4,x:341.2,y:328.6},12).to({rotation:4.4},1).wait(3));

	// zenh2 copy
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(397.2,190.7,0.731,0.242,0,-121.1,44.5,103.2,266.8);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({regX:103.1,regY:266.9,scaleX:1,scaleY:0.33,skewX:-76.1,skewY:89.5,x:407.3,y:175.8,alpha:1},8).to({regX:103,regY:267.1,scaleY:0.92,skewX:14.5,skewY:194.5,x:418.9,y:319.3},12).to({skewX:-6.2,skewY:173.8,x:528.9,y:305},12).to({skewX:-6.2},1).wait(3));

	// zenh2 copy
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(411.5,175,0.731,0.23,0,-70.6,109.4,103,266.8);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({_off:false},0).to({regX:102.9,regY:266.9,scaleX:1,scaleY:0.32,skewX:-25.6,skewY:154.4,x:436.4,y:174.5,alpha:1},8).to({regX:103,regY:267,scaleY:0.91,skewX:19.4,skewY:199.4,x:434.9,y:333.5},12).to({skewX:-4.8,skewY:175.2,x:490.8,y:333.6},12).to({skewX:-4.8},1).wait(3));

	// zenh2 copy 2
	this.instance_5 = new lib.zenh27();
	this.instance_5.setTransform(435.7,177.9,0.427,0.294,-45,0,0,103.1,266.9);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).to({regY:266.7,scaleX:0.58,scaleY:0.4,rotation:0,x:457,y:200.7,alpha:1},8).to({regX:103,regY:266.8,scaleY:0.98,y:344.6},12).to({scaleX:0.69,x:456.4,y:354.6},12).wait(4));

	// zenh2
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(422.2,209.1,0.604,0.236,-179,0,0,103.1,266.7);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).to({regY:266.8,scaleX:0.83,scaleY:0.32,rotation:-134,x:413.8,y:217.9,alpha:1},8).to({regY:266.9,scaleX:0.98,scaleY:0.98,rotation:-14,x:416.2,y:339.3},12).to({regX:103,regY:267,rotation:1,x:374.2,y:343.4},12).wait(4));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(430.4,202.9,0.717,0.241,-141.8,0,0,103,266.6);
	this.instance_7.alpha = 0.012;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({_off:false},0).to({regY:266.9,scaleX:0.98,scaleY:0.33,rotation:-96.8,x:427.6,y:219.8,alpha:1},8).to({scaleY:0.98,rotation:-21.8,x:413.6,y:357.1},12).to({rotation:3.9,x:360.9,y:325.9},12).to({rotation:3.9},1).wait(3));

	// zenh2
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(396.9,199.3,0.754,0.288,0,-163.2,16.8,103.1,266.8);
	this.instance_8.alpha = 0.012;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1).to({_off:false},0).to({scaleX:1.03,scaleY:0.4,skewX:-118.2,skewY:61.8,x:398.8,y:184,alpha:1},8).to({regX:103.2,regY:266.9,scaleX:1.03,scaleY:0.47,skewX:-50.7,skewY:129.3,x:427.8,y:203.1},6).to({regX:103.1,scaleX:1.03,scaleY:0.98,skewX:16.8,skewY:196.8,x:423.5,y:344.7},6).to({skewX:-5.9,skewY:174.1,x:441.4,y:344.6},12).to({skewX:-5.9},1).wait(3));

	// zenh2
	this.instance_9 = new lib.zenh25();
	this.instance_9.setTransform(423.4,195.4,0.717,0.216,0,-24.5,155.5,103.1,266.9);
	this.instance_9.alpha = 0.012;
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1).to({_off:false},0).to({regY:267.1,scaleX:0.98,scaleY:0.3,skewX:20.5,skewY:200.5,x:428.2,y:205.8,alpha:1},8).to({regY:266.9,scaleY:0.98,x:432.1,y:361.1},12).to({skewX:0,skewY:180,x:508.1,y:320.4},12).wait(4));

	// Layer 14
	this.instance_10 = new lib.zat();
	this.instance_10.setTransform(426.6,236,1,1,0,0,0,139.6,178);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({alpha:0.012},12).wait(25));

	// Layer 15
	this.instance_11 = new lib.headb();
	this.instance_11.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(37));

	// Layer 16
	this.instance_12 = new lib.body_back_img();
	this.instance_12.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(37));

	// Layer 2
	this.instance_13 = new lib.scissicon();
	this.instance_13.setTransform(726.6,389,1,1,0,0,0,69.2,94.1);

	this.instance_14 = new lib.lipstic4();
	this.instance_14.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_15 = new lib.icorouge();
	this.instance_15.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_16 = new lib.shadows1();
	this.instance_16.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_17 = new lib.lasher();
	this.instance_17.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_18 = new lib.crem1();
	this.instance_18.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(37));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,71,843.5,541);
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-24.2,67.5,843.5,544.5), new cjs.Rectangle(-24.2,62.6,843.5,549.4), new cjs.Rectangle(-24.2,59.4,843.5,552.6), new cjs.Rectangle(-24.2,57.2,843.5,554.8), new cjs.Rectangle(-24.2,55.5,843.5,556.5), new cjs.Rectangle(-24.2,52.9,843.5,559.1), new cjs.Rectangle(-24.2,59.8,843.5,552.2), new cjs.Rectangle(-24.2,55.2,843.5,556.8), new cjs.Rectangle(-24.2,50.8,843.5,561.2), new cjs.Rectangle(-24.2,46.6,843.5,565.4), new cjs.Rectangle(-24.2,43.3,843.5,568.7), new cjs.Rectangle(-24.2,41.6,843.5,570.4), new cjs.Rectangle(-24.2,41.5,843.5,570.5), new cjs.Rectangle(-24.2,44.4,843.5,567.6), new cjs.Rectangle(-24.2,46.3,843.5,565.7), new cjs.Rectangle(-24.2,44.3,843.5,567.7), new cjs.Rectangle(-24.2,42.9,843.5,569.1), new cjs.Rectangle(-24.2,41.8,843.5,592.2), new cjs.Rectangle(-24.2,43,843.5,587.4), new cjs.Rectangle(-24.2,43.3,843.5,583.5), new cjs.Rectangle(-24.2,43.9,843.5,579.2), new cjs.Rectangle(-24.2,44.7,843.5,575.8), new cjs.Rectangle(-24.2,45.8,843.5,575.6), new cjs.Rectangle(-24.2,47,843.5,575.2), new cjs.Rectangle(-24.2,48.5,843.5,574.5), new cjs.Rectangle(-24.2,49.2,843.5,574.6), new cjs.Rectangle(-24.2,45,843.5,579.7), new cjs.Rectangle(-24.2,38.4,843.5,587.2), new cjs.Rectangle(-24.2,32.1,843.5,594.2), rect=new cjs.Rectangle(-24.2,26.4,843.5,600.8), rect, rect, rect];


(lib.anim2_01 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_3 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(3).call(this.frame_3).wait(1));

	// Symbol 66
	this.instance = new lib.uzel();
	this.instance.setTransform(414.6,170,1,1,0,0,0,127.6,112);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	// Layer 20
	this.instance_1 = new lib.zat();
	this.instance_1.setTransform(426.6,236,1,1,0,0,0,139.6,178);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(3).to({_off:false},0).wait(1));

	// Layer 21
	this.instance_2 = new lib.headb();
	this.instance_2.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(3).to({_off:false},0).wait(1));

	// Layer 22
	this.instance_3 = new lib.body_back_img();
	this.instance_3.setTransform(200.5,84);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(3).to({_off:false},0).wait(1));

	// hairbase1
	this.instance_4 = new lib.hf1();
	this.instance_4.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({_off:true},3).wait(1));

	// hairbase1
	this.instance_5 = new lib.hairbase1();
	this.instance_5.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({_off:true},3).wait(1));

	// Layer 3
	this.instance_6 = new lib.eyes1();
	this.instance_6.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({_off:true},3).wait(1));

	// sle_head copy 4
	this.instance_7 = new lib.shad1();
	this.instance_7.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_8 = new lib.lips1();
	this.instance_8.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_9 = new lib.eyebr();
	this.instance_9.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).to({state:[]},3).wait(1));

	// Bitmap 11
	this.instance_10 = new lib.face0();
	this.instance_10.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({_off:true},3).wait(1));

	// Layer 7
	this.instance_11 = new lib.uzel();
	this.instance_11.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_12 = new lib.mekebody_img();
	this.instance_12.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).to({state:[]},3).wait(1));

	// Layer 2
	this.instance_13 = new lib.scissicon();
	this.instance_13.setTransform(726.6,389,1,1,0,0,0,69.2,94.1);

	this.instance_14 = new lib.lipstic4();
	this.instance_14.setTransform(771.2,350.4,1,1,0,0,0,29,64);

	this.instance_15 = new lib.icorouge();
	this.instance_15.setTransform(123,432,0.817,0.817,0,0,0,65.5,68);

	this.instance_16 = new lib.shadows1();
	this.instance_16.setTransform(82.7,420,0.901,0.901,6.8,0,0,117.8,151);

	this.instance_17 = new lib.lasher();
	this.instance_17.setTransform(695.9,389.5,1,1,0,0,0,11.5,30.6);

	this.instance_18 = new lib.crem1();
	this.instance_18.setTransform(643.2,436.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,21.9,843.5,590.1);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-24.2,71,843.5,541)];


(lib.anim1_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 6
	this.instance = new lib.lasher();
	this.instance.setTransform(242.7,315.3,1,1,4,0,0,11.4,30.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:30.5,rotation:109,x:270.7,y:205.8},9).to({regY:30.4,scaleX:1,scaleY:1,rotation:99,x:264.8,y:209},4).to({regY:30.6,scaleX:1,scaleY:1,rotation:104,x:258.7,y:212},4).to({regY:30.4,scaleX:1,scaleY:1,rotation:95,x:252.8,y:215.1},4).to({regY:30.5,scaleX:1,scaleY:1,rotation:98.5,x:245.2,y:218.9},5).to({regY:30.6,rotation:87.6,x:239.1,y:225.7},4).to({regY:30.5,rotation:92.8,x:231.7,y:234.2},5).to({regY:30.6,scaleX:1,scaleY:1,rotation:81.6,x:225.5,y:241},4).to({regY:30.5,rotation:88.1,x:219.6,y:247.9},4).to({y:626},9).to({_off:true},1).wait(1));

	// Layer 4
	this.instance_1 = new lib.lash1();
	this.instance_1.setTransform(366.1,242.4,0.604,0.503,0,0,180,34.1,15.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:1,scaleY:1},34).wait(11));

	// Layer 3
	this.instance_2 = new lib.lash1();
	this.instance_2.setTransform(478.1,242.4,1,1,0,0,0,34.1,15.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(54));

	// Symbol 66
	this.instance_3 = new lib.hf1();
	this.instance_3.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(54));

	// hairbase1
	this.instance_4 = new lib.hairbase1();
	this.instance_4.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(54));

	// Layer 9
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(54));

	// Layer 2
	this.instance_6 = new lib.lips2b();
	this.instance_6.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(54));

	// sle_head copy 4
	this.instance_7 = new lib.shad1();
	this.instance_7.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_8 = new lib.eyebr();
	this.instance_8.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(54));

	// Bitmap 11
	this.instance_9 = new lib.face0();
	this.instance_9.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(54));

	// Layer 12
	this.instance_10 = new lib.uzel();
	this.instance_10.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_11 = new lib.mekebody_img();
	this.instance_11.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(199.3,21.9,441,581.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(199.2,21.9,441.1,581.3), new cjs.Rectangle(197,21.9,443.3,581.3), new cjs.Rectangle(195,21.9,445.3,581.3), new cjs.Rectangle(193.2,21.9,447.1,581.3), new cjs.Rectangle(191.9,21.9,448.4,581.3), new cjs.Rectangle(190.7,21.9,449.6,581.3), new cjs.Rectangle(189.5,21.9,450.8,581.3), rect=new cjs.Rectangle(188.3,21.9,452,581.3), rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(188.3,21.9,452,617.5), new cjs.Rectangle(199.3,21.9,441,581.3)];


(lib.anim1_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 6
	this.instance = new lib.lasher();
	this.instance.setTransform(584.2,283,1,1,0,0,0,11.5,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:30.5,rotation:-105,x:566.8,y:226.9},9).to({regY:30.6,scaleX:1,scaleY:1,rotation:-86.3,x:573.8,y:229.8},4).to({scaleX:1,scaleY:1,rotation:-97.5,x:580.6,y:232.9},4).to({regX:11.4,scaleX:1,rotation:-78.8,x:587.3,y:236},4).to({regX:11.5,scaleX:1,rotation:-90.3,x:594.2,y:238.9},4).to({scaleX:1,scaleY:1,rotation:-70,x:599.7,y:253},5).to({rotation:-80.7,x:604.1,y:264.2},4).to({regY:30.5,rotation:-61.5,x:608.3,y:275.4},4).to({scaleX:1,scaleY:1,rotation:-71,x:613.9,y:289.5},5).to({regX:11.4,regY:30.8,rotation:4,x:242.7,y:315.3},10).wait(1));

	// Layer 3
	this.instance_1 = new lib.lash1();
	this.instance_1.setTransform(475,244.4,0.531,0.52,0,0,0,34.1,15.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:1,scaleY:1,x:478.1,y:242.4},34).wait(11));

	// Symbol 66
	this.instance_2 = new lib.hf1();
	this.instance_2.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(54));

	// hairbase1
	this.instance_3 = new lib.hairbase1();
	this.instance_3.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(54));

	// Layer 9
	this.instance_4 = new lib.eyes1();
	this.instance_4.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(54));

	// Layer 2
	this.instance_5 = new lib.lips2b();
	this.instance_5.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(54));

	// sle_head copy 4
	this.instance_6 = new lib.shad1();
	this.instance_6.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_7 = new lib.eyebr();
	this.instance_7.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6}]}).wait(54));

	// Bitmap 11
	this.instance_8 = new lib.face0();
	this.instance_8.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(54));

	// Layer 12
	this.instance_9 = new lib.uzel();
	this.instance_9.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_10 = new lib.mekebody_img();
	this.instance_10.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(199.3,21.9,441,581.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(199.3,21.9,441.2,581.3), new cjs.Rectangle(199.3,21.9,442.1,581.3), new cjs.Rectangle(199.3,21.9,443.2,581.3), new cjs.Rectangle(199.3,21.9,444.5,581.3), new cjs.Rectangle(199.3,21.9,445.6,581.3), new cjs.Rectangle(199.3,21.9,446.7,581.3), new cjs.Rectangle(199.3,21.9,447.9,581.3), rect=new cjs.Rectangle(199.3,21.9,441,581.3), rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim1_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Layer 6
	this.instance = new lib.lasher();
	this.instance.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({x:563.9,y:760.6},0).to({x:584.2,y:283},10).wait(1));

	// Symbol 66
	this.instance_1 = new lib.hf1();
	this.instance_1.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(12));

	// hairbase1
	this.instance_2 = new lib.hairbase1();
	this.instance_2.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12));

	// Layer 9
	this.instance_3 = new lib.eyes1();
	this.instance_3.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12));

	// Layer 2
	this.instance_4 = new lib.lips2b();
	this.instance_4.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12));

	// sle_head copy 4
	this.instance_5 = new lib.shad1();
	this.instance_5.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_6 = new lib.eyebr();
	this.instance_6.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(12));

	// Bitmap 11
	this.instance_7 = new lib.face0();
	this.instance_7.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12));

	// Layer 12
	this.instance_8 = new lib.uzel();
	this.instance_8.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_9 = new lib.mekebody_img();
	this.instance_9.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(12));

	// Layer 4
	this.instance_10 = new lib.shelf2();
	this.instance_10.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({y:779.4},11).wait(1));

	// Layer 3
	this.instance_11 = new lib.shelf2();
	this.instance_11.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({y:779.4},11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,21.9,838.8,590.1);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,21.9,838.8,769.6), new cjs.Rectangle(-19.5,21.9,838.8,721.9), new cjs.Rectangle(-19.5,21.9,838.8,674.1), new cjs.Rectangle(-19.5,21.9,838.8,667.2), new cjs.Rectangle(-19.5,21.9,838.8,686.5), new cjs.Rectangle(-19.5,21.9,838.8,705.8), new cjs.Rectangle(-19.5,21.9,838.8,725.1), new cjs.Rectangle(-19.5,21.9,838.8,744.3), new cjs.Rectangle(-19.5,21.9,838.8,763.6), new cjs.Rectangle(-19.5,21.9,838.8,782.9), new cjs.Rectangle(-19.5,21.9,838.8,802.2)];


(lib.anim1_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 3
	this.instance = new lib.lipst2();
	this.instance.setTransform(584.7,304.5,1,1,0,0,0,16.9,72);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:15,x:383.1,y:413.6},14).to({rotation:0.5,x:420.7,y:423.6},13).to({rotation:-15,x:461.2,y:413.7},14).to({regX:17,rotation:-90,x:453.2,y:625.6},11).to({_off:true},1).wait(1));

	// Symbol 66
	this.instance_1 = new lib.hf1();
	this.instance_1.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(54));

	// hairbase1
	this.instance_2 = new lib.hairbase1();
	this.instance_2.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(54));

	// Layer 9
	this.instance_3 = new lib.eyes1();
	this.instance_3.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(54));

	// Layer 2
	this.instance_4 = new lib.lips2b();
	this.instance_4.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(14).to({_off:false},0).to({alpha:1},27).wait(13));

	// Layer 4
	this.instance_5 = new lib.lips2();
	this.instance_5.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(54));

	// Layer 5
	this.instance_6 = new lib.lips1();
	this.instance_6.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(28).to({alpha:0.012},13).to({_off:true},1).wait(12));

	// sle_head copy 4
	this.instance_7 = new lib.shad1();
	this.instance_7.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_8 = new lib.eyebr();
	this.instance_8.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7}]}).wait(54));

	// Bitmap 11
	this.instance_9 = new lib.face0();
	this.instance_9.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(54));

	// Layer 12
	this.instance_10 = new lib.uzel();
	this.instance_10.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_11 = new lib.mekebody_img();
	this.instance_11.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(54));

	// Layer 6
	this.instance_12 = new lib.lasher();
	this.instance_12.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_13 = new lib.shelf2();
	this.instance_13.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_14 = new lib.shelf2();
	this.instance_14.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,21.9,838.8,590.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,21.9,838.8,598.4), new cjs.Rectangle(-19.5,21.9,838.8,609.7), new cjs.Rectangle(-19.5,21.9,838.8,620.7), new cjs.Rectangle(-19.5,21.9,838.8,590.1)];


(lib.anim1_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_52 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(52).call(this.frame_52).wait(1));

	// Layer 3
	this.instance = new lib.lipst2();
	this.instance.setTransform(591.6,165.1,1,1,180,0,0,16.9,72);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:330,x:421.6,y:403.9},14).to({regY:72.2,scaleX:1,scaleY:1,rotation:337.7,x:444.6,y:391.5},13).to({regX:16.8,regY:72,scaleX:1,scaleY:1,rotation:345,x:467.6,y:408.9},13).to({regX:16.9,rotation:360,x:584.7,y:304.5},12).wait(1));

	// Symbol 66
	this.instance_1 = new lib.hf1();
	this.instance_1.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(53));

	// hairbase1
	this.instance_2 = new lib.hairbase1();
	this.instance_2.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(53));

	// Layer 9
	this.instance_3 = new lib.eyes1();
	this.instance_3.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(53));

	// Layer 4
	this.instance_4 = new lib.lips2();
	this.instance_4.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(14).to({_off:false},0).to({alpha:1},26).wait(13));

	// sle_head copy 4
	this.instance_5 = new lib.shad1();
	this.instance_5.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_6 = new lib.lips1();
	this.instance_6.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_7 = new lib.eyebr();
	this.instance_7.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(53));

	// Bitmap 11
	this.instance_8 = new lib.face0();
	this.instance_8.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(53));

	// Layer 12
	this.instance_9 = new lib.uzel();
	this.instance_9.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_10 = new lib.mekebody_img();
	this.instance_10.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(53));

	// Layer 2
	this.instance_11 = new lib.lasher();
	this.instance_11.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_12 = new lib.shelf2();
	this.instance_12.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_13 = new lib.shelf2();
	this.instance_13.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(53));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,21.9,838.8,590.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim1_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_47 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(47).call(this.frame_47).wait(1));

	// Layer 2
	this.instance = new lib.icolips();
	this.instance.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_1 = new lib.lipst1();
	this.instance_1.setTransform(557.7,673.5,1,1,0,0,0,17.5,63.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_1}]},20).to({state:[{t:this.instance_1}]},13).to({state:[{t:this.instance_1}]},12).to({state:[]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({x:588.9,y:238.2},20).wait(13).to({y:676.3},12).to({_off:true},1).wait(1));

	// Layer 3
	this.instance_2 = new lib.lipst2();
	this.instance_2.setTransform(599.3,703.9,1,1,180,0,0,16.9,72);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:623.4,y:330.7},13).to({x:589.3,y:81.7},8).to({x:591.6,y:154.1},8).to({y:105.1},5).to({y:165.1},13).wait(1));

	// Symbol 66
	this.instance_3 = new lib.hf1();
	this.instance_3.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(48));

	// hairbase1
	this.instance_4 = new lib.hairbase1();
	this.instance_4.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(48));

	// Layer 9
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(48));

	// sle_head copy 4
	this.instance_6 = new lib.shad1();
	this.instance_6.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_7 = new lib.lips1();
	this.instance_7.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_8 = new lib.eyebr();
	this.instance_8.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(48));

	// Bitmap 11
	this.instance_9 = new lib.face0();
	this.instance_9.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(48));

	// Layer 12
	this.instance_10 = new lib.uzel();
	this.instance_10.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_11 = new lib.mekebody_img();
	this.instance_11.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(48));

	// Layer 4
	this.instance_12 = new lib.lasher();
	this.instance_12.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_13 = new lib.shelf2();
	this.instance_13.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_14 = new lib.shelf2();
	this.instance_14.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(48));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,21.9,838.8,754);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,21.9,838.8,725.3), new cjs.Rectangle(-19.5,21.9,838.8,696.6), new cjs.Rectangle(-19.5,21.9,838.8,671.6), new cjs.Rectangle(-19.5,21.9,838.8,649.8), new cjs.Rectangle(-19.5,21.9,838.8,628.1), new cjs.Rectangle(-19.5,21.9,838.8,606.3), rect=new cjs.Rectangle(-19.5,21.9,838.8,590.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,9.7,838.8,602.3), new cjs.Rectangle(-19.5,18.8,838.8,593.2), rect=new cjs.Rectangle(-19.5,21.9,838.8,590.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,21.9,838.8,608.4), new cjs.Rectangle(-19.5,21.9,838.8,644.9), new cjs.Rectangle(-19.5,21.9,838.8,681.4), new cjs.Rectangle(-19.5,21.9,838.8,717.9), new cjs.Rectangle(-19.5,21.9,838.8,590.1)];


(lib.anim1_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_104 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(104).call(this.frame_104).wait(1));

	// Layer 10
	this.instance = new lib.srick12();
	this.instance.setTransform(241,232.3,1,1,10.5,0,0,12.8,106.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:106.1,rotation:55.5,x:319,y:217.2},11).to({regY:106.2,scaleX:1,scaleY:1,rotation:55.7,x:392,y:233.4},10).to({regY:106.1,rotation:55.6,x:416.4,y:333},10).to({rotation:55.7,x:399,y:395.5},14).to({scaleX:1,scaleY:1,rotation:55.5,x:344,y:437.3},11).to({scaleX:1,scaleY:1,rotation:55.6,x:291.1,y:397.8},6).to({scaleX:1,scaleY:1,rotation:55.5,x:299,y:333.2},11).to({rotation:85.5,x:352.6,y:639.4},18).to({_off:true},1).wait(13));

	// cr4
	this.instance_1 = new lib.cr4();
	this.instance_1.setTransform(361.9,318.5,1,1,0,0,0,35.3,58.5);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60).to({_off:false},0).to({alpha:1},11).wait(20).to({alpha:0.012},13).wait(1));

	// cr3
	this.instance_2 = new lib.cr3();
	this.instance_2.setTransform(416.2,385.8,1,1,0,0,0,29.6,16.7);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(48).to({_off:false},0).to({alpha:1},11).wait(32).to({alpha:0.012},13).wait(1));

	// cr2
	this.instance_3 = new lib.cr2();
	this.instance_3.setTransform(477.9,324.8,1,1,0,0,0,30.3,62.3);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(31).to({_off:false},0).to({alpha:1},11).wait(49).to({alpha:0.012},13).wait(1));

	// cr1
	this.instance_4 = new lib.cr1();
	this.instance_4.setTransform(418.9,183.8,1,1,0,0,0,75.3,38.3);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(11).to({_off:false},0).to({alpha:1},11).wait(69).to({alpha:0.012},13).wait(1));

	// Symbol 66
	this.instance_5 = new lib.hf1();
	this.instance_5.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(105));

	// hairbase1
	this.instance_6 = new lib.hairbase1();
	this.instance_6.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(105));

	// Layer 9
	this.instance_7 = new lib.eyes1();
	this.instance_7.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.instance_8 = new lib.eyes2();
	this.instance_8.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7}]}).to({state:[{t:this.instance_8}]},5).to({state:[{t:this.instance_7}]},85).wait(15));

	// sle_head copy 4
	this.instance_9 = new lib.shad1();
	this.instance_9.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_10 = new lib.lips1();
	this.instance_10.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_11 = new lib.eyebr();
	this.instance_11.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(105));

	// Bitmap 11
	this.instance_12 = new lib.face0();
	this.instance_12.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(105));

	// Layer 12
	this.instance_13 = new lib.uzel();
	this.instance_13.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_14 = new lib.mekebody_img();
	this.instance_14.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13}]}).wait(105));

	// Layer 2
	this.instance_15 = new lib.lasher();
	this.instance_15.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_16 = new lib.icolips();
	this.instance_16.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(105));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,21.9,838.8,590.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,21.9,838.8,597.6), new cjs.Rectangle(-19.5,21.9,838.8,611.8), new cjs.Rectangle(-19.5,21.9,838.8,625.7), new cjs.Rectangle(-19.5,21.9,838.8,639.8), rect=new cjs.Rectangle(-19.5,21.9,838.8,590.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim1_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_47 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(47).call(this.frame_47).wait(1));

	// Layer 10
	this.instance = new lib.srick1();
	this.instance.setTransform(291,732.5,1,1,0,0,0,12.8,106.3);

	this.instance_1 = new lib.srick12();
	this.instance_1.setTransform(240.9,215.2,1,1,-135,0,0,12.8,106.2);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:106.2,rotation:-135,x:254.9,y:194.2},14).to({x:234.9,y:215.2},8).to({regX:12.7,scaleX:1,scaleY:1,rotation:-135.1,x:263.5,y:215.3},7).to({_off:true,regX:12.8,scaleX:1,scaleY:1,rotation:-135,x:240.9,y:215.2},6).wait(13));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29).to({_off:false},6).to({rotation:10.5,x:241,y:232.3},12).wait(1));

	// Layer 8
	this.instance_2 = new lib.crem1();
	this.instance_2.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({scaleX:1,scaleY:1,x:184.2,y:722.9},0).to({y:319.8},13).wait(21).to({y:694.9},12).wait(1));

	// Symbol 66
	this.instance_3 = new lib.hf1();
	this.instance_3.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(48));

	// hairbase1
	this.instance_4 = new lib.hairbase1();
	this.instance_4.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(48));

	// Layer 9
	this.instance_5 = new lib.eyes1();
	this.instance_5.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(48));

	// sle_head copy 4
	this.instance_6 = new lib.shad1();
	this.instance_6.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_7 = new lib.lips1();
	this.instance_7.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_8 = new lib.eyebr();
	this.instance_8.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(48));

	// Bitmap 11
	this.instance_9 = new lib.face0();
	this.instance_9.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(48));

	// Layer 12
	this.instance_10 = new lib.uzel();
	this.instance_10.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_11 = new lib.mekebody_img();
	this.instance_11.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(48));

	// Layer 2
	this.instance_12 = new lib.lasher();
	this.instance_12.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_13 = new lib.icolips();
	this.instance_13.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_14 = new lib.shelf2();
	this.instance_14.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_15 = new lib.shelf2();
	this.instance_15.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(48));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,21.9,838.8,817.4);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,21.9,838.8,779.5), new cjs.Rectangle(-19.5,21.9,838.8,738.6), new cjs.Rectangle(-19.5,21.9,838.8,704.6), new cjs.Rectangle(-19.5,21.9,838.8,673.5), new cjs.Rectangle(-19.5,21.9,838.8,642.5), new cjs.Rectangle(-19.5,21.9,838.8,611.5), rect=new cjs.Rectangle(-19.5,21.9,838.8,590.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,21.9,838.8,613.5), new cjs.Rectangle(-19.5,21.9,838.8,644.8), new cjs.Rectangle(-19.5,21.9,838.8,676.1), new cjs.Rectangle(-19.5,21.9,838.8,707.3), new cjs.Rectangle(-19.5,21.9,838.8,738.6)];


(lib.anim1_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Symbol 66
	this.instance = new lib.hf1();
	this.instance.setTransform(421.9,152.1,1,1,0,0,0,119.7,85.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({_off:false},0).wait(1));

	// hairbase1
	this.instance_1 = new lib.hairbase1();
	this.instance_1.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({_off:false},0).wait(1));

	// Layer 9
	this.instance_2 = new lib.eyes1();
	this.instance_2.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).wait(1));

	// sle_head copy 4
	this.instance_3 = new lib.shad1();
	this.instance_3.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_4 = new lib.lips1();
	this.instance_4.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_5 = new lib.eyebr();
	this.instance_5.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]},39).wait(1));

	// Bitmap 11
	this.instance_6 = new lib.face0();
	this.instance_6.setTransform(280.7,60,0.848,0.848);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(39).to({_off:false},0).wait(1));

	// Layer 12
	this.instance_7 = new lib.uzel();
	this.instance_7.setTransform(414.5,95,1,1,0,0,180,127.6,112);

	this.instance_8 = new lib.mekebody_img();
	this.instance_8.setTransform(199.3,361.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8},{t:this.instance_7}]},39).wait(1));

	// Layer 5
	this.instance_9 = new lib.band();
	this.instance_9.setTransform(596,280.5,1,1,0,0,0,36.6,35.3);

	this.instance_10 = new lib.band2();
	this.instance_10.setTransform(515.1,230.7,1.934,1.934,0,0,0,36.6,35.3);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({_off:true,scaleX:1.93,scaleY:1.93,x:515.1,y:230.7},4).wait(36));
	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({_off:false},4).to({scaleX:3.1,scaleY:3.1,x:413.9,y:168.5},5).to({scaleX:2.49,scaleY:2.74,y:186.6},5).to({_off:true},1).wait(25));

	// Layer 4
	this.instance_11 = new lib.uzel();
	this.instance_11.setTransform(414.6,170,1,1,0,0,0,127.6,112);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(15).to({y:188},7).to({y:152},8).wait(8).to({_off:true},1).wait(1));

	// Layer 6
	this.instance_12 = new lib.band2();
	this.instance_12.setTransform(413.9,186.5,2.377,2.377,0,0,0,36.6,35.3);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(15).to({_off:false},0).to({scaleX:1.25,scaleY:1.25,x:413.8},6).to({_off:true},1).wait(18));

	// Layer 3
	this.instance_13 = new lib.zat();
	this.instance_13.setTransform(426.6,236,1,1,0,0,0,139.6,178);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({_off:true},39).wait(1));

	// Layer 7
	this.instance_14 = new lib.headb();
	this.instance_14.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({_off:true},39).wait(1));

	// Layer 2
	this.instance_15 = new lib.body_back_img();
	this.instance_15.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({_off:true},39).wait(1));

	// Layer 8
	this.instance_16 = new lib.lasher();
	this.instance_16.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_17 = new lib.crem1();
	this.instance_17.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_18 = new lib.icolips();
	this.instance_18.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16}]}).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,71,838.8,541);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,58.4,838.8,553.6), new cjs.Rectangle(-19.5,64.6,838.8,547.4), new cjs.Rectangle(-19.5,70.8,838.8,541.2), rect=new cjs.Rectangle(-19.5,71,838.8,541), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,21.9,838.8,590.1)];


(lib.anim1_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 3
	this.instance = new lib.band();
	this.instance.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(11));

	// Layer 5
	this.instance_1 = new lib.band();
	this.instance_1.setTransform(542.6,660.3,1,1,0,0,0,36.6,35.3);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).to({x:596,y:280.5},10).wait(1));

	// Layer 4
	this.instance_2 = new lib.uzel();
	this.instance_2.setTransform(414.6,170,1,1,0,0,0,127.6,112);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12));

	// Layer 3
	this.instance_3 = new lib.zat();
	this.instance_3.setTransform(426.6,236,1,1,0,0,0,139.6,178);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12));

	// Layer 7
	this.instance_4 = new lib.headb();
	this.instance_4.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12));

	// Layer 2
	this.instance_5 = new lib.body_back_img();
	this.instance_5.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12));

	// Layer 6
	this.instance_6 = new lib.lasher();
	this.instance_6.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_7 = new lib.crem1();
	this.instance_7.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_8 = new lib.icolips();
	this.instance_8.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_9 = new lib.shelf2();
	this.instance_9.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_10 = new lib.shelf2();
	this.instance_10.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,71,838.8,541);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,71,838.8,625), new cjs.Rectangle(-19.5,71,838.8,587), new cjs.Rectangle(-19.5,71,838.8,549.1), rect=new cjs.Rectangle(-19.5,71,838.8,541), rect, rect, rect, rect, rect, rect, rect];


(lib.anim1_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_36 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(36).call(this.frame_36).wait(1));

	// Layer 4
	this.instance = new lib.uzel();
	this.instance.setTransform(431.2,231.2,1.14,1.14,150,0,0,127.5,112);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(12).to({_off:false},0).wait(1).to({regX:129.3,regY:120.8,scaleX:1.12,scaleY:1.12,rotation:130.8,x:420.3,y:218.4,alpha:0.219},0).wait(1).to({scaleX:1.11,scaleY:1.11,rotation:113.9,x:417.5,y:214.3,alpha:0.402},0).wait(1).to({scaleX:1.09,scaleY:1.09,rotation:99.3,x:415.7,y:210.9,alpha:0.561},0).wait(1).to({scaleX:1.08,scaleY:1.08,rotation:86.9,x:414.8,y:207.8,alpha:0.695},0).wait(1).to({scaleX:1.07,scaleY:1.07,rotation:76.7,x:414.3,y:205.3,alpha:0.805},0).wait(1).to({scaleX:1.06,scaleY:1.06,rotation:68.8,x:414.1,y:203.2,alpha:0.89},0).wait(1).to({scaleX:1.06,scaleY:1.06,rotation:63.2,y:201.6,alpha:0.951},0).wait(1).to({scaleX:1.05,scaleY:1.05,rotation:59.8,y:200.7,alpha:0.988},0).wait(1).to({regX:127.5,regY:111.9,scaleX:1.05,scaleY:1.05,rotation:58.7,x:421.2,y:193.9,alpha:1},0).to({regX:127.6,regY:112,scaleX:1,scaleY:1,rotation:0,x:414.6,y:170},14).wait(2));

	// zenh2 copy
	this.instance_1 = new lib.zenh25();
	this.instance_1.setTransform(404.4,342.4,1,0.925,0,-19.5,-18.5,103.2,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleY:0.4,skewX:-109.5,skewY:-108.5,x:422.9,y:192.3},12).to({scaleX:0.73,scaleY:0.29,skewX:-154.5,skewY:-153.5,x:413.7,y:191.1,alpha:0.012},8).to({_off:true},1).wait(16));

	// zenh2 copy
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(417.4,311.2,1,0.888,-20.3,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regX:103,scaleY:0.46,rotation:-65.3,y:215.5},12).to({scaleX:0.73,scaleY:0.34,rotation:-110.3,x:422.9,y:206,alpha:0.012},8).to({_off:true},1).wait(16));

	// zenh2 copy
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(418.9,319.3,1,0.923,0,14.5,-165.5,103,267.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:103.1,regY:266.9,scaleY:0.33,skewX:-76.1,skewY:-270.5,x:407.3,y:175.8},12).to({regX:103.2,regY:266.8,scaleX:0.73,scaleY:0.24,skewX:-121.1,skewY:-315.5,x:397.2,y:190.7,alpha:0.012},8).to({_off:true},1).wait(16));

	// zenh2 copy
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(434.9,333.5,1,0.906,0,19.4,-160.6,103,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:102.9,regY:266.9,scaleY:0.32,skewX:-25.6,skewY:-205.6,x:436.4,y:174.5},12).to({regX:103,regY:266.8,scaleX:0.73,scaleY:0.23,skewX:-70.6,skewY:-250.6,x:411.5,y:175,alpha:0.012},8).to({_off:true},1).wait(16));

	// zenh2 copy 2
	this.instance_5 = new lib.zenh27();
	this.instance_5.setTransform(457,344.6,0.584,0.981,0,0,0,103,266.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regX:103.1,regY:266.7,scaleY:0.4,y:200.7},12).to({regY:266.9,scaleX:0.43,scaleY:0.29,rotation:-45,x:435.7,y:177.9,alpha:0.012},8).to({_off:true},1).wait(16));

	// zenh2
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(416.2,339.3,0.981,0.981,-14,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regY:266.8,scaleX:0.83,scaleY:0.32,rotation:-134,x:413.8,y:217.9},12).to({regY:266.7,scaleX:0.6,scaleY:0.24,rotation:-179,x:422.2,y:209.1,alpha:0.012},8).to({_off:true},1).wait(16));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(413.6,357.1,0.981,0.981,-21.8,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({scaleY:0.33,rotation:-96.8,x:427.6,y:219.8},12).to({regY:266.6,scaleX:0.72,scaleY:0.24,rotation:-141.8,x:430.4,y:202.9,alpha:0.012},8).to({_off:true},1).wait(16));

	// zenh2
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(423.5,344.7,1.032,0.981,0,16.8,-163.2,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regX:103.2,scaleX:1.03,scaleY:0.47,skewX:-50.7,skewY:-230.7,x:427.8,y:203.1},6).to({regX:103.1,regY:266.8,scaleX:1.03,scaleY:0.4,skewX:-118.2,skewY:-298.2,x:398.8,y:184},6).to({scaleX:0.75,scaleY:0.29,skewX:-163.2,skewY:-343.2,x:396.9,y:199.3,alpha:0.012},8).to({_off:true},1).wait(16));

	// zenh2
	this.instance_9 = new lib.zenh25();
	this.instance_9.setTransform(432.1,361.1,0.981,0.981,0,20.5,-159.5,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regY:267.1,scaleY:0.3,x:428.2,y:205.8},12).to({regY:266.9,scaleX:0.72,scaleY:0.22,skewX:-24.5,skewY:-204.5,x:423.4,y:195.4,alpha:0.012},8).to({_off:true},1).wait(16));

	// Layer 3
	this.instance_10 = new lib.zat();
	this.instance_10.setTransform(426.6,236,1,1,0,0,0,139.6,178);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({alpha:1},12).wait(25));

	// Layer 7
	this.instance_11 = new lib.headb();
	this.instance_11.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(37));

	// Layer 2
	this.instance_12 = new lib.body_back_img();
	this.instance_12.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(37));

	// Layer 5
	this.instance_13 = new lib.lasher();
	this.instance_13.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_14 = new lib.crem1();
	this.instance_14.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_15 = new lib.icolips();
	this.instance_15.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_16 = new lib.band();
	this.instance_16.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_17 = new lib.shelf2();
	this.instance_17.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(37));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,41.8,838.8,592.2);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,42.8,838.8,569.2), new cjs.Rectangle(-19.5,44.3,838.8,567.7), new cjs.Rectangle(-19.5,46.2,838.8,565.8), new cjs.Rectangle(-19.5,44.2,838.8,567.8), new cjs.Rectangle(-19.5,41.4,838.8,570.6), new cjs.Rectangle(-19.5,41.5,838.8,570.5), new cjs.Rectangle(-19.5,43.2,838.8,568.8), new cjs.Rectangle(-19.5,46.5,838.8,565.5), new cjs.Rectangle(-19.5,50.7,838.8,561.3), new cjs.Rectangle(-19.5,55.2,838.8,556.8), new cjs.Rectangle(-19.5,59.7,838.8,552.3), new cjs.Rectangle(-19.5,52.9,838.8,559.1), new cjs.Rectangle(-19.5,55.5,838.8,556.5), new cjs.Rectangle(-19.5,57.2,838.8,554.8), new cjs.Rectangle(-19.5,59.4,838.8,552.6), new cjs.Rectangle(-19.5,62.7,838.8,549.3), new cjs.Rectangle(-19.5,67.5,838.8,544.5), rect=new cjs.Rectangle(-19.5,71,838.8,541), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim1_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_20 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(20).call(this.frame_20).wait(1));

	// zenh2 copy
	this.instance = new lib.zenh25();
	this.instance.setTransform(279.3,297.6,1,0.925,0,25.5,26.5,103.1,266.9);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10).to({_off:false},0).to({regX:103.2,skewX:-19.5,skewY:-18.5,x:404.4,y:342.4},10).wait(1));

	// zenh2 copy
	this.instance_1 = new lib.zenh25();
	this.instance_1.setTransform(269.4,278.7,1,0.888,19,0,0,103.1,266.9);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10).to({_off:false},0).to({rotation:-20.3,x:417.4,y:311.2},10).wait(1));

	// zenh2 copy
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(574.8,291.3,1,0.923,0,-24.5,155.5,103,267);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10).to({_off:false},0).to({regY:267.1,skewX:14.5,skewY:194.5,x:418.9,y:319.3},10).wait(1));

	// zenh2 copy
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(596.5,267.5,1,0.906,0,-25.6,154.4,103,266.9);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10).to({_off:false},0).to({regY:267,skewX:19.4,skewY:199.4,x:434.9,y:333.5},10).wait(1));

	// zenh2 copy 2
	this.instance_4 = new lib.zenh27();
	this.instance_4.setTransform(457,344.6,0.584,0.981,0,0,0,103,266.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(21));

	// zenh2
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(416.2,339.3,0.981,0.981,-14,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(21));

	// zenh2
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(413.6,357.1,0.981,0.981,-21.8,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(21));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(423.5,344.7,1.032,0.981,0,16.8,-163.2,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(21));

	// zenh2
	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(432.1,361.1,0.981,0.981,0,20.5,-159.5,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(21));

	// Layer 7
	this.instance_9 = new lib.headb();
	this.instance_9.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(21));

	// Layer 2
	this.instance_10 = new lib.body_back_img();
	this.instance_10.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(21));

	// zenh2 copy
	this.instance_11 = new lib.zenh25();
	this.instance_11.setTransform(348,357.8,1,1,-3.5,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({scaleY:0.93,rotation:0,skewX:25.5,skewY:26.5,x:279.3,y:297.6},9).to({_off:true},1).wait(11));

	// zenh2 copy
	this.instance_12 = new lib.zenh25();
	this.instance_12.setTransform(327.4,306.6,1,0.888,4,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({rotation:19,x:269.4,y:278.7},9).to({_off:true},1).wait(11));

	// zenh2 copy
	this.instance_13 = new lib.zenh25();
	this.instance_13.setTransform(527.4,344.3,1,1,0,-3.5,176.5,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({regX:103,regY:267,scaleY:0.92,skewX:-24.5,skewY:155.5,x:574.8,y:291.3},9).to({_off:true},1).wait(11));

	// zenh2 copy
	this.instance_14 = new lib.zenh25();
	this.instance_14.setTransform(532.4,302.8,1,0.906,0,-10.6,169.4,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({skewX:-25.6,skewY:154.4,x:596.5,y:267.5},9).to({_off:true},1).wait(11));

	// Layer 3
	this.instance_15 = new lib.lasher();
	this.instance_15.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_16 = new lib.crem1();
	this.instance_16.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_17 = new lib.icolips();
	this.instance_17.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_18 = new lib.band();
	this.instance_18.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,37.1,838.8,596.9);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,32.2,838.8,601.7), new cjs.Rectangle(-19.5,27.5,838.8,606.4), new cjs.Rectangle(-19.5,22.9,838.8,611), new cjs.Rectangle(-19.5,18.6,838.8,615.3), new cjs.Rectangle(-19.5,14.5,838.8,619.4), new cjs.Rectangle(-19.5,10.6,838.8,623.3), new cjs.Rectangle(-19.5,7,838.8,626.9), new cjs.Rectangle(-19.5,3.5,838.8,630.4), rect=new cjs.Rectangle(-19.5,0.1,838.8,633.9), rect, new cjs.Rectangle(-19.5,5.5,838.8,628.4), new cjs.Rectangle(-19.5,12.3,838.8,621.6), new cjs.Rectangle(-19.5,20.8,838.8,613.2), new cjs.Rectangle(-19.5,30.9,838.8,603.1), new cjs.Rectangle(-19.5,40.4,838.8,593.6), new cjs.Rectangle(-19.5,42.3,838.8,591.6), new cjs.Rectangle(-19.5,40.4,838.8,593.6), new cjs.Rectangle(-19.5,39.9,838.8,594.1), new cjs.Rectangle(-19.5,40.3,838.8,593.7), new cjs.Rectangle(-19.5,41.8,838.8,592.2)];


(lib.anim1_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// zenh2 copy 2
	this.instance = new lib.zenh27();
	this.instance.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:266.8,scaleX:0.58,x:457,y:344.6},9).wait(1));

	// zenh2
	this.instance_1 = new lib.zenh25();
	this.instance_1.setTransform(390.2,343.6,0.981,0.981,1,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-14,x:416.2,y:339.3},9).wait(1));

	// zenh2
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(341,331.2,0.981,0.981,8.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:-21.8,x:413.6,y:357.1},9).wait(1));

	// zenh2
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:103.1,skewX:16.8,skewY:-163.2,x:423.5},9).wait(1));

	// zenh2
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(522.3,337.1,0.981,0.981,0,-9.5,170.5,103.1,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regY:266.9,skewX:20.5,skewY:200.5,x:432.1,y:361.1},9).wait(1));

	// Layer 7
	this.instance_5 = new lib.headb();
	this.instance_5.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Layer 2
	this.instance_6 = new lib.body_back_img();
	this.instance_6.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Layer 4
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(348,357.8,1,1,-3.5,0,0,103.1,266.9);

	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(327.4,306.6,1,0.888,4,0,0,103.1,266.9);

	this.instance_9 = new lib.zenh25();
	this.instance_9.setTransform(527.4,344.3,1,1,0,-3.5,176.5,103.1,266.9);

	this.instance_10 = new lib.zenh25();
	this.instance_10.setTransform(532.4,302.8,1,0.906,0,-10.6,169.4,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(10));

	// Layer 3
	this.instance_11 = new lib.lasher();
	this.instance_11.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_12 = new lib.crem1();
	this.instance_12.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_13 = new lib.icolips();
	this.instance_13.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_14 = new lib.band();
	this.instance_14.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_15 = new lib.shelf2();
	this.instance_15.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_16 = new lib.shelf2();
	this.instance_16.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,37.1,838.8,588.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,37.1,838.8,590.3), new cjs.Rectangle(-19.5,37.1,838.8,593.9), new cjs.Rectangle(-19.5,37.1,838.8,596.9)];


(lib.anim1_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_76 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(76).call(this.frame_76).wait(1));

	// Layer 5
	this.instance = new lib.hairbrush();
	this.instance.setTransform(200.2,219.9,1,1,0,0,0,47.6,127.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:128,rotation:60,x:454.3,y:133.9},9).to({x:631,y:491.5},14).to({rotation:105,x:630.9},6).to({rotation:60,x:454.3,y:133.9},15).to({x:631,y:491.5},16).to({rotation:90,y:523.5},6).to({y:717.6},10).wait(1));

	// zenh2 copy 2
	this.instance_1 = new lib.zenh27();
	this.instance_1.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(77));

	// zenh2
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(390.2,343.6,0.981,0.981,1,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(77));

	// zenh2
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(341,331.2,0.981,0.981,8.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(77));

	// zenh2
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(538,335.6,1.032,0.981,0,-7.7,172.3,103.1,266.9);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(64).to({_off:false},0).to({regX:103,skewX:1.8,skewY:181.8,x:463.6,y:344.7,alpha:1},12).wait(1));

	// zenh2
	this.instance_5 = new lib.zenh25();
	this.instance_5.setTransform(594.8,318.5,0.981,0.981,0,-18.9,161.1,103.1,267);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(64).to({_off:false},0).to({skewX:-9.5,skewY:170.5,x:522.3,y:337.1,alpha:1},12).wait(1));

	// zenh2
	this.instance_6 = new lib.zenh2();
	this.instance_6.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regX:103.1,skewX:-13.2,skewY:-193.2,x:537.6,y:327.8},9).to({scaleY:1.06,x:542.2,y:347.4},14).to({scaleY:0.98,x:537.6,y:327.8},13).wait(8).to({scaleY:1.06,x:542.2,y:347.4},16).to({alpha:0.012},9).to({_off:true},1).wait(7));

	// zenh2
	this.instance_7 = new lib.zenh2();
	this.instance_7.setTransform(522.3,337.1,0.981,0.981,0,-9.5,170.5,103.1,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regX:103,skewX:-17.3,skewY:162.7,x:592.6,y:321.3},9).to({scaleY:1.07,x:599.2,y:342.3},14).to({scaleY:0.98,x:592.6,y:321.3},13).wait(8).to({scaleY:1.07,x:599.2,y:342.3},16).to({alpha:0.012},9).to({_off:true},1).wait(7));

	// Layer 7
	this.instance_8 = new lib.headb();
	this.instance_8.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(77));

	// Layer 2
	this.instance_9 = new lib.body_back_img();
	this.instance_9.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(77));

	// Layer 4
	this.instance_10 = new lib.zenh25();
	this.instance_10.setTransform(348,357.8,1,1,-3.5,0,0,103.1,266.9);

	this.instance_11 = new lib.zenh25();
	this.instance_11.setTransform(327.4,306.6,1,0.888,4,0,0,103.1,266.9);

	this.instance_12 = new lib.zenh25();
	this.instance_12.setTransform(527.4,344.3,1,1,0,-3.5,176.5,103.1,266.9);

	this.instance_13 = new lib.zenh25();
	this.instance_13.setTransform(532.4,302.8,1,0.906,0,-10.6,169.4,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(77));

	// Layer 3
	this.instance_14 = new lib.lasher();
	this.instance_14.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_15 = new lib.crem1();
	this.instance_15.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_16 = new lib.icolips();
	this.instance_16.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_17 = new lib.band();
	this.instance_17.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_18 = new lib.shelf2();
	this.instance_18.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(77));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,37.1,838.8,588.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,34.4,838.8,591.5), new cjs.Rectangle(-19.5,30.8,838.8,595.1), new cjs.Rectangle(-19.5,29.2,838.8,596.7), new cjs.Rectangle(-19.5,28.7,838.8,597.2), rect=new cjs.Rectangle(-19.5,37.1,838.8,588.8), rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,37.1,838.8,589.9), new cjs.Rectangle(-19.5,37.1,838.8,592.7), new cjs.Rectangle(-19.5,37.1,838.8,595.6), new cjs.Rectangle(-19.5,37.1,838.8,598.4), new cjs.Rectangle(-19.5,37.1,838.8,601.2), new cjs.Rectangle(-19.5,37.1,838.8,604), new cjs.Rectangle(-19.5,37.1,838.8,606.9), new cjs.Rectangle(-19.5,37.1,838.8,610.1), new cjs.Rectangle(-19.5,37.1,838.8,606.7), new cjs.Rectangle(-19.5,37.1,838.8,603.7), new cjs.Rectangle(-19.5,37.1,838.8,600.6), new cjs.Rectangle(-19.5,37.1,838.8,597.5), new cjs.Rectangle(-19.5,37.1,838.8,594.5), new cjs.Rectangle(-19.5,37.1,838.8,591.5), rect=new cjs.Rectangle(-19.5,37.1,838.8,588.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,28.7,838.8,597.2), rect=new cjs.Rectangle(-19.5,37.1,838.8,588.8), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,37.1,838.8,589.9), new cjs.Rectangle(-19.5,37.1,838.8,592.4), new cjs.Rectangle(-19.5,37.1,838.8,594.9), new cjs.Rectangle(-19.5,37.1,838.8,597.4), new cjs.Rectangle(-19.5,37.1,838.8,599.8), new cjs.Rectangle(-19.5,37.1,838.8,602.3), new cjs.Rectangle(-19.5,37.1,838.8,604.8), new cjs.Rectangle(-19.5,37.1,838.8,607.3), new cjs.Rectangle(-19.5,37.1,838.8,610.1), rect=new cjs.Rectangle(-19.5,37.1,838.8,609.7), rect, rect, new cjs.Rectangle(-19.5,29.9,838.8,616.9), new cjs.Rectangle(-19.5,31.7,838.8,615.1), new cjs.Rectangle(-19.5,33.2,838.8,613.6), new cjs.Rectangle(-19.5,34.8,838.8,612), new cjs.Rectangle(-19.5,36.5,838.8,610.3), new cjs.Rectangle(-19.5,37.1,838.8,610.1), new cjs.Rectangle(-19.5,37.1,838.8,589.5), new cjs.Rectangle(-19.5,37.1,838.8,608.9), new cjs.Rectangle(-19.5,37.1,838.8,628.4), new cjs.Rectangle(-19.5,37.1,838.8,647.8), new cjs.Rectangle(-19.5,37.1,838.8,667.2), new cjs.Rectangle(-19.5,37.1,838.8,686.6), new cjs.Rectangle(-19.5,37.1,838.8,705.9)];


(lib.anim1_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_76 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(76).call(this.frame_76).wait(1));

	// Layer 5
	this.instance = new lib.hairbrush();
	this.instance.setTransform(200.2,219.9,1,1,0,0,0,47.6,127.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:97,x:296.3,y:153.9},12).to({x:267.6,y:544},19).to({regX:47.5,rotation:112},4).to({regX:47.6,rotation:97,x:296.3,y:153.9},13).to({y:514},13).to({regX:47.5,rotation:112,x:267.6,y:544},4).to({regX:47.6,rotation:0,x:200.2,y:219.9},11).wait(1));

	// zenh2 copy 2
	this.instance_1 = new lib.zenh27();
	this.instance_1.setTransform(485.6,361.6,1.032,1.039,0,0,0,103,266.9);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(61).to({_off:false},0).to({scaleY:0.98,y:344.7,alpha:1},8).wait(8));

	// zenh2
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(390.2,360.4,0.981,1.039,0,1,1.1,103.1,266.9);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(61).to({_off:false},0).to({scaleY:0.98,rotation:1,skewX:0,skewY:0,y:343.6,alpha:1},8).wait(8));

	// zenh2
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(341,347.3,0.983,1.038,0,7.7,8.7,103,267);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(61).to({_off:false},0).to({regY:266.9,scaleX:0.98,scaleY:0.98,rotation:8.2,skewX:0,skewY:0,y:331.2,alpha:1},8).wait(8));

	// zenh2 copy 2
	this.instance_4 = new lib.zenh26();
	this.instance_4.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12).to({scaleY:1.07,y:365.7},19).to({scaleY:0.98,y:344.7},10).wait(7).to({scaleY:1.07,y:365.7},13).to({scaleY:0.98,y:344.7,alpha:0.012},8).to({_off:true},1).wait(7));

	// zenh2
	this.instance_5 = new lib.zenh2();
	this.instance_5.setTransform(390.2,343.6,0.981,0.981,1,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12).to({regX:103,scaleY:1.06,x:389.7,y:364.7},19).to({regX:103.1,scaleY:0.98,x:390.2,y:343.6},10).wait(7).to({regX:103,scaleY:1.06,x:389.7,y:364.7},13).to({regX:103.1,scaleY:0.98,x:390.2,y:343.6,alpha:0.012},8).to({_off:true},1).wait(7));

	// zenh2
	this.instance_6 = new lib.zenh2();
	this.instance_6.setTransform(341,331.2,0.981,0.981,8.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12).to({regX:103.1,scaleY:1.07,x:337.9,y:353.6},19).to({regX:103,scaleY:0.98,x:341,y:331.2},10).wait(7).to({regX:103.1,scaleY:1.07,x:337.9,y:353.6},13).to({regX:103,scaleY:0.98,x:341,y:331.2,alpha:0.012},8).to({_off:true},1).wait(7));

	// zenh2
	this.instance_7 = new lib.zenh2();
	this.instance_7.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(77));

	// zenh2
	this.instance_8 = new lib.zenh2();
	this.instance_8.setTransform(522.3,337.1,0.981,0.981,0,-9.5,170.5,103.1,267);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(77));

	// Layer 7
	this.instance_9 = new lib.headb();
	this.instance_9.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(77));

	// Layer 2
	this.instance_10 = new lib.body_back_img();
	this.instance_10.setTransform(200.5,84);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(77));

	// Layer 4
	this.instance_11 = new lib.zenh25();
	this.instance_11.setTransform(348,357.8,1,1,-3.5,0,0,103.1,266.9);

	this.instance_12 = new lib.zenh25();
	this.instance_12.setTransform(327.4,306.6,1,0.888,4,0,0,103.1,266.9);

	this.instance_13 = new lib.zenh25();
	this.instance_13.setTransform(527.4,344.3,1,1,0,-3.5,176.5,103.1,266.9);

	this.instance_14 = new lib.zenh25();
	this.instance_14.setTransform(532.4,302.8,1,0.906,0,-10.6,169.4,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(77));

	// Layer 3
	this.instance_15 = new lib.lasher();
	this.instance_15.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_16 = new lib.crem1();
	this.instance_16.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_17 = new lib.icolips();
	this.instance_17.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_18 = new lib.band();
	this.instance_18.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_19 = new lib.shelf2();
	this.instance_19.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_20 = new lib.shelf2();
	this.instance_20.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(77));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,37.1,838.8,588.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,37.1,838.8,590.7), new cjs.Rectangle(-19.5,37.1,838.8,593), new cjs.Rectangle(-19.5,37.1,838.8,595.2), new cjs.Rectangle(-19.5,37.1,838.8,597.5), new cjs.Rectangle(-19.5,37.1,838.8,599.7), new cjs.Rectangle(-19.5,37.1,838.8,602), new cjs.Rectangle(-19.5,37.1,838.8,604.3), new cjs.Rectangle(-19.5,37.1,838.8,606.4), new cjs.Rectangle(-19.5,37.1,838.8,608.7), new cjs.Rectangle(-19.5,37.1,838.8,610.9), new cjs.Rectangle(-19.5,37.1,838.8,613.4), new cjs.Rectangle(-19.5,37.1,838.8,609), new cjs.Rectangle(-19.5,37.1,838.8,604.6), new cjs.Rectangle(-19.5,37.1,838.8,600.4), new cjs.Rectangle(-19.5,37.1,838.8,596.1), new cjs.Rectangle(-19.5,37.1,838.8,591.9), rect=new cjs.Rectangle(-19.5,37.1,838.8,588.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-19.5,37.1,838.8,590.2), new cjs.Rectangle(-19.5,37.1,838.8,593.5), new cjs.Rectangle(-19.5,37.1,838.8,596.7), new cjs.Rectangle(-19.5,37.1,838.8,600), new cjs.Rectangle(-19.5,37.1,838.8,603.3), new cjs.Rectangle(-19.5,37.1,838.8,606.6), new cjs.Rectangle(-19.5,37.1,838.8,609.9), new cjs.Rectangle(-19.5,37.1,838.8,613.4), new cjs.Rectangle(-19.5,37.1,838.8,608.9), new cjs.Rectangle(-19.5,37.1,838.8,604.8), new cjs.Rectangle(-19.5,37.1,838.8,600.6), new cjs.Rectangle(-19.5,37.1,838.8,596.5), new cjs.Rectangle(-19.5,37.1,838.8,592.5), rect=new cjs.Rectangle(-19.5,37.1,838.8,588.8), rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim1_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_2 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(2).call(this.frame_2).wait(1));

	// zenh2 copy 2
	this.instance = new lib.zenh26();
	this.instance.setTransform(485.6,344.7,1.032,0.981,0,0,0,103,266.9);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// zenh2
	this.instance_1 = new lib.zenh2();
	this.instance_1.setTransform(463.6,344.7,1.032,0.981,0,1.8,-178.2,103,266.9);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({_off:false},0).wait(1));

	// zenh2
	this.instance_2 = new lib.zenh2();
	this.instance_2.setTransform(390.2,343.6,0.981,0.981,1,0,0,103.1,266.9);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2).to({_off:false},0).wait(1));

	// zenh2
	this.instance_3 = new lib.zenh2();
	this.instance_3.setTransform(341,331.2,0.981,0.981,8.2,0,0,103,266.9);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(2).to({_off:false},0).wait(1));

	// zenh2
	this.instance_4 = new lib.zenh2();
	this.instance_4.setTransform(522.3,337.1,0.981,0.981,0,-9.5,170.5,103.1,267);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(2).to({_off:false},0).wait(1));

	// Layer 7
	this.instance_5 = new lib.headb();
	this.instance_5.setTransform(417.1,228.7,1,1,0,0,0,107.1,145.7);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(2).to({_off:false},0).wait(1));

	// Layer 2
	this.instance_6 = new lib.body_back_img();
	this.instance_6.setTransform(200.5,84);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(2).to({_off:false},0).wait(1));

	// Layer 4
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(348,357.8,1,1,-3.5,0,0,103.1,266.9);

	this.instance_8 = new lib.zenh25();
	this.instance_8.setTransform(327.4,306.6,1,0.888,4,0,0,103.1,266.9);

	this.instance_9 = new lib.zenh25();
	this.instance_9.setTransform(527.4,344.3,1,1,0,-3.5,176.5,103.1,266.9);

	this.instance_10 = new lib.zenh25();
	this.instance_10.setTransform(532.4,302.8,1,0.906,0,-10.6,169.4,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]},2).wait(1));

	// Layer 5
	this.instance_11 = new lib.hairbrush();
	this.instance_11.setTransform(200.2,219.9,1,1,0,0,0,47.6,127.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(3));

	// zenh1 copy
	this.instance_12 = new lib.zenh13();
	this.instance_12.setTransform(495.6,228.8,1,1,0,0,180,64,123.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({_off:true},2).wait(1));

	// zenh2 copy
	this.instance_13 = new lib.zenh25();
	this.instance_13.setTransform(512.2,352.7,1,1,0,0,180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({_off:true},2).wait(1));

	// zenh2 copy
	this.instance_14 = new lib.zenh25();
	this.instance_14.setTransform(529.6,300.4,1,0.888,0,-7.4,172.6,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).to({_off:true},2).wait(1));

	// zenh1
	this.instance_15 = new lib.zenh13();
	this.instance_15.setTransform(413.7,242.8,1,1,0,0,0,134,137.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({_off:true},2).wait(1));

	// zenh2
	this.instance_16 = new lib.zenh25();
	this.instance_16.setTransform(332.4,350.1,1,1,0,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).to({_off:true},2).wait(1));

	// zenh2
	this.instance_17 = new lib.zenh25();
	this.instance_17.setTransform(324.8,308.9,1,0.906,7.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).to({_off:true},2).wait(1));

	// hairbase1
	this.instance_18 = new lib.hairbase1();
	this.instance_18.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).to({_off:true},2).wait(1));

	// Layer 9
	this.instance_19 = new lib.eyes1();
	this.instance_19.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).to({_off:true},2).wait(1));

	// sle_head copy 4
	this.instance_20 = new lib.shad1();
	this.instance_20.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_21 = new lib.lips1();
	this.instance_21.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_22 = new lib.eyebr();
	this.instance_22.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22},{t:this.instance_21},{t:this.instance_20}]}).to({state:[]},2).wait(1));

	// Bitmap 11
	this.instance_23 = new lib.face0();
	this.instance_23.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_23).to({_off:true},2).wait(1));

	// Layer 6
	this.instance_24 = new lib.mekebody_img();
	this.instance_24.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_24).to({_off:true},2).wait(1));

	// Symbol 66
	this.instance_25 = new lib.zenh2();
	this.instance_25.setTransform(428.4,368.4,1,1,0,0,180,103,266.9);

	this.instance_26 = new lib.zenh2();
	this.instance_26.setTransform(398.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_27 = new lib.zenh2();
	this.instance_27.setTransform(366.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_28 = new lib.zenh2();
	this.instance_28.setTransform(478.4,368.4,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25}]}).to({state:[]},2).wait(1));

	// Layer 8
	this.instance_29 = new lib.lasher();
	this.instance_29.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_30 = new lib.crem1();
	this.instance_30.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_31 = new lib.icolips();
	this.instance_31.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_32 = new lib.band();
	this.instance_32.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_33 = new lib.shelf2();
	this.instance_33.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_34 = new lib.shelf2();
	this.instance_34.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29}]}).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,42.4,838.8,593.3);
p.frameBounds = [rect, rect, new cjs.Rectangle(-19.5,37.1,838.8,588.8)];


(lib.anim1_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_77 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(77).call(this.frame_77).wait(1));

	// Layer 5
	this.instance = new lib.hairbrush();
	this.instance.setTransform(200.2,219.9,1,1,0,0,0,47.6,127.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:47.5,rotation:45,x:474.3,y:148},10).to({regY:128,rotation:75,x:652.8,y:482.1},18).to({rotation:105,x:634.8,y:498},6).to({regY:127.9,rotation:45,x:474.3,y:148},12).to({regY:128,rotation:75,x:652.8,y:482.1},13).to({rotation:105,x:626.8,y:498},6).to({regX:47.6,regY:127.9,rotation:0,x:200.2,y:219.9},12).wait(1));

	// zenh1 copy
	this.instance_1 = new lib.zenh13();
	this.instance_1.setTransform(521.2,230,1,1.197,0,-15,165,64,123.6);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({_off:false},0).to({alpha:1},6).to({scaleY:1,skewX:0,skewY:180,x:495.6,y:228.8},12).wait(1));

	// zenh2 copy
	this.instance_2 = new lib.zenh25();
	this.instance_2.setTransform(582.9,339.5,1,1.102,0,-17.2,162.8,103.1,267);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(59).to({_off:false},0).to({alpha:1},6).to({regY:266.9,scaleY:1,skewX:0,skewY:180,x:512.2,y:352.7},12).wait(1));

	// zenh2 copy
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(590.2,309.3,1,1.053,0,-19.7,160.3,103.2,266.9);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(59).to({_off:false},0).to({alpha:1},6).to({regX:103.1,scaleY:0.89,skewX:-7.4,skewY:172.6,x:529.6,y:300.4},12).wait(1));

	// zenh1
	this.instance_4 = new lib.zenh1();
	this.instance_4.setTransform(495.6,228.8,1,1,0,0,180,64,123.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({skewX:-15,skewY:165,x:514.9,y:212.6},10).to({scaleY:1.2,x:521.2,y:230},18).to({scaleY:1,x:514.9,y:212.6},18).to({scaleY:1.2,x:521.2,y:230},13).to({alpha:0.012},6).wait(13));

	// zenh1
	this.instance_5 = new lib.zenh13();
	this.instance_5.setTransform(413.7,242.8,1,1,0,0,0,134,137.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(78));

	// zenh2
	this.instance_6 = new lib.zenh25();
	this.instance_6.setTransform(332.4,350.1,1,1,0,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(78));

	// zenh2
	this.instance_7 = new lib.zenh25();
	this.instance_7.setTransform(324.8,308.9,1,0.906,7.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(78));

	// zenh2
	this.instance_8 = new lib.zenh2();
	this.instance_8.setTransform(514.2,347.7,1,1,0,0,180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({regY:267,skewX:-17.2,skewY:162.8,x:575,y:323},10).to({scaleY:1.1,x:582.9,y:339.5},18).to({scaleY:1,x:575,y:323},18).to({scaleY:1.1,x:582.9,y:339.5},13).to({alpha:0.012},6).wait(13));

	// zenh2
	this.instance_9 = new lib.zenh2();
	this.instance_9.setTransform(525.6,297.4,1,0.888,0,-7.4,172.6,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({skewX:-19.7,skewY:160.3,x:575.7,y:268.4},10).to({regX:103.2,scaleY:1.05,x:590.2,y:309.3},18).to({regX:103.1,scaleY:0.89,x:575.7,y:268.4},18).to({regX:103.2,scaleY:1.05,x:590.2,y:309.3},13).to({alpha:0.012},6).wait(13));

	// hairbase1
	this.instance_10 = new lib.hairbase1();
	this.instance_10.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(78));

	// Layer 9
	this.instance_11 = new lib.eyes1();
	this.instance_11.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(78));

	// sle_head copy 4
	this.instance_12 = new lib.shad1();
	this.instance_12.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_13 = new lib.lips1();
	this.instance_13.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_14 = new lib.eyebr();
	this.instance_14.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(78));

	// Bitmap 11
	this.instance_15 = new lib.face0();
	this.instance_15.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(78));

	// Layer 6
	this.instance_16 = new lib.mekebody_img();
	this.instance_16.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(78));

	// Symbol 66
	this.instance_17 = new lib.zenh2();
	this.instance_17.setTransform(428.4,368.4,1,1,0,0,180,103,266.9);

	this.instance_18 = new lib.zenh2();
	this.instance_18.setTransform(398.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_19 = new lib.zenh2();
	this.instance_19.setTransform(366.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_20 = new lib.zenh2();
	this.instance_20.setTransform(478.4,368.4,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(78));

	// Layer 2
	this.instance_21 = new lib.lasher();
	this.instance_21.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_22 = new lib.crem1();
	this.instance_22.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_23 = new lib.icolips();
	this.instance_23.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_24 = new lib.band();
	this.instance_24.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_25 = new lib.shelf2();
	this.instance_25.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_26 = new lib.shelf2();
	this.instance_26.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21}]}).wait(78));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,46.2,838.8,589.5);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,45.2,838.8,590.4), new cjs.Rectangle(-19.5,41,838.8,594.7), new cjs.Rectangle(-19.5,36.9,838.8,598.8), new cjs.Rectangle(-19.5,32.8,838.8,602.9), new cjs.Rectangle(-19.5,28.9,838.8,606.8), new cjs.Rectangle(-19.5,25.1,838.8,610.6), new cjs.Rectangle(-19.5,21.6,838.8,614.1), new cjs.Rectangle(-19.5,18,838.8,617.7), new cjs.Rectangle(-19.5,14.6,838.8,621.1), new cjs.Rectangle(-19.5,11,838.8,624.7), new cjs.Rectangle(-19.5,11.2,838.8,624.4), new cjs.Rectangle(-19.5,11.2,838.8,624.5), rect=new cjs.Rectangle(-19.5,11.1,838.8,624.6), rect, rect=new cjs.Rectangle(-19.5,11,838.8,624.7), rect, rect, rect, rect=new cjs.Rectangle(-19.5,10.9,838.8,624.8), rect, rect, new cjs.Rectangle(-19.5,10.9,838.8,626), new cjs.Rectangle(-19.5,10.8,838.8,628.5), new cjs.Rectangle(-19.5,10.7,838.8,630.8), new cjs.Rectangle(-19.5,10.8,838.8,633.2), new cjs.Rectangle(-19.5,10.7,838.8,635.6), new cjs.Rectangle(-19.5,10.7,838.8,638), new cjs.Rectangle(-19.5,10.3,838.8,641.1), new cjs.Rectangle(-19.5,10.7,838.8,638), new cjs.Rectangle(-19.5,10.7,838.8,635.6), new cjs.Rectangle(-19.5,10.7,838.8,633.2), new cjs.Rectangle(-19.5,10.7,838.8,630.9), new cjs.Rectangle(-19.5,10.8,838.8,628.4), new cjs.Rectangle(-19.5,10.9,838.8,626), new cjs.Rectangle(-19.5,10.8,838.8,624.9), new cjs.Rectangle(-19.5,10.9,838.8,624.8), rect=new cjs.Rectangle(-19.5,11,838.8,624.7), rect, rect, rect, rect=new cjs.Rectangle(-19.5,11.1,838.8,624.6), rect, rect=new cjs.Rectangle(-19.5,11.2,838.8,624.5), rect, rect, new cjs.Rectangle(-19.5,11,838.8,624.7), rect=new cjs.Rectangle(-19.5,11.2,838.8,624.5), rect, new cjs.Rectangle(-19.5,11.1,838.8,624.6), rect=new cjs.Rectangle(-19.5,11,838.8,624.7), rect, rect=new cjs.Rectangle(-19.5,10.9,838.8,624.8), rect, rect, new cjs.Rectangle(-19.5,10.8,838.8,627.2), new cjs.Rectangle(-19.5,10.7,838.8,630.6), new cjs.Rectangle(-19.5,10.7,838.8,633.8), new cjs.Rectangle(-19.5,10.6,838.8,637.2), new cjs.Rectangle(-19.5,1.4,838.8,650), rect=new cjs.Rectangle(-19.5,1.7,838.8,649.3), rect, rect, rect, rect, new cjs.Rectangle(-19.5,1.4,838.8,650), new cjs.Rectangle(-19.5,4.4,838.8,647), new cjs.Rectangle(-19.5,7.3,838.8,644.1), rect=new cjs.Rectangle(-19.5,10.3,838.8,641.1), rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim1_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_62 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(62).call(this.frame_62).wait(1));

	// Layer 5
	this.instance = new lib.hairbrush();
	this.instance.setTransform(577.4,276,1,1,-15,0,0,47.5,128);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-45,x:373.5,y:138.3},10).to({rotation:-60,x:188.1,y:484.3},16).to({regX:47.6,regY:127.9,rotation:-90,x:178.1,y:510.9},4).to({regX:47.5,regY:128,rotation:-45,x:373.5,y:138.3},11).to({rotation:-60,x:188.1,y:484.3},9).to({regX:47.6,regY:127.9,rotation:-90,x:178.1,y:510.9},4).to({rotation:0,x:200.2,y:219.9},8).wait(1));

	// zenh1
	this.instance_1 = new lib.zenh1();
	this.instance_1.setTransform(495.6,228.8,1,1,0,0,180,64,123.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(63));

	// zenh1
	this.instance_2 = new lib.zenh13();
	this.instance_2.setTransform(391,256.9,0.999,1.043,14.8,0,0,133.9,137.5);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(49).to({_off:false},0).to({regY:137.6,scaleX:1,scaleY:1.07,rotation:15,x:390,y:260.8,alpha:1},5).to({regX:134,scaleY:1,rotation:0,x:413.7,y:242.8},8).wait(1));

	// zenh2
	this.instance_3 = new lib.zenh25();
	this.instance_3.setTransform(283,345.9,0.999,1.062,11.8,0,0,102.9,266.9);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(49).to({_off:false},0).to({regX:103,scaleX:1,scaleY:1.1,rotation:12,x:281,y:356.1,alpha:1},5).to({regX:103.1,scaleY:1,rotation:0,x:332.4,y:350.1},8).wait(1));

	// zenh2
	this.instance_4 = new lib.zenh25();
	this.instance_4.setTransform(254.4,295.7,0.999,0.967,21.8,0,0,103,266.9);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(49).to({_off:false},0).to({scaleX:1,scaleY:1.01,rotation:21.9,x:250.5,y:305.5,alpha:1},5).to({scaleY:0.91,rotation:7.2,x:324.8,y:308.9},8).wait(1));

	// zenh1
	this.instance_5 = new lib.zenh1();
	this.instance_5.setTransform(413.7,242.8,1,1,0,0,0,134,137.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({regX:133.9,regY:137.5,rotation:15,x:392.6,y:251},10).to({regX:134,scaleX:1,scaleY:1.2,rotation:14.8,x:385.8,y:267.3},16).to({regX:133.9,scaleX:1,scaleY:1,rotation:15,x:392.6,y:251},15).to({regY:137.6,scaleY:1.3,x:382,y:272.6},8).to({alpha:0.012},5).to({_off:true},1).wait(8));

	// zenh2
	this.instance_6 = new lib.zenh2();
	this.instance_6.setTransform(332.4,350.1,1,1,0,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regX:103,rotation:12,x:286.6,y:329.4},10).to({regX:102.9,scaleX:1,scaleY:1.1,rotation:11.8,x:281.1,y:355.5},16).to({regX:103,scaleX:1,scaleY:1,rotation:12,x:286.6,y:329.4},15).to({scaleY:1.1,x:281.1,y:355.3},8).to({alpha:0.012},5).to({_off:true},1).wait(8));

	// zenh2
	this.instance_7 = new lib.zenh2();
	this.instance_7.setTransform(514.2,347.7,1,1,0,0,180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(63));

	// zenh2
	this.instance_8 = new lib.zenh2();
	this.instance_8.setTransform(324.8,308.9,1,0.906,7.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({rotation:21.9,x:260.8,y:280},10).to({regX:102.9,scaleX:1,scaleY:1.09,rotation:21.8,x:243.1,y:324},16).to({regX:103,scaleX:1,scaleY:0.91,rotation:21.9,x:260.8,y:280},15).to({scaleY:1.06,x:245.9,y:317.1},8).to({alpha:0.012},5).to({_off:true},1).wait(8));

	// zenh2
	this.instance_9 = new lib.zenh2();
	this.instance_9.setTransform(525.6,297.4,1,0.888,0,-7.4,172.6,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(63));

	// hairbase1
	this.instance_10 = new lib.hairbase1();
	this.instance_10.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(63));

	// Layer 9
	this.instance_11 = new lib.eyes1();
	this.instance_11.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(63));

	// sle_head copy 4
	this.instance_12 = new lib.shad1();
	this.instance_12.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_13 = new lib.lips1();
	this.instance_13.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_14 = new lib.eyebr();
	this.instance_14.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(63));

	// Bitmap 11
	this.instance_15 = new lib.face0();
	this.instance_15.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(63));

	// Layer 6
	this.instance_16 = new lib.mekebody_img();
	this.instance_16.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(63));

	// Symbol 66
	this.instance_17 = new lib.zenh2();
	this.instance_17.setTransform(428.4,368.4,1,1,0,0,180,103,266.9);

	this.instance_18 = new lib.zenh2();
	this.instance_18.setTransform(398.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_19 = new lib.zenh2();
	this.instance_19.setTransform(366.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_20 = new lib.zenh2();
	this.instance_20.setTransform(478.4,368.4,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(63));

	// Layer 2
	this.instance_21 = new lib.lasher();
	this.instance_21.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_22 = new lib.crem1();
	this.instance_22.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_23 = new lib.icolips();
	this.instance_23.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_24 = new lib.band();
	this.instance_24.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_25 = new lib.shelf2();
	this.instance_25.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_26 = new lib.shelf2();
	this.instance_26.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21}]}).wait(63));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,49.4,838.8,586.3);
p.frameBounds = [rect, rect, new cjs.Rectangle(-19.5,47.6,838.8,588.1), new cjs.Rectangle(-19.5,43.3,838.8,592.4), new cjs.Rectangle(-19.5,39.2,838.8,596.5), new cjs.Rectangle(-19.5,35.2,838.8,600.5), new cjs.Rectangle(-19.5,31.4,838.8,604.3), new cjs.Rectangle(-19.5,27.9,838.8,607.8), new cjs.Rectangle(-19.5,24.4,838.8,611.3), new cjs.Rectangle(-19.5,21.1,838.8,614.6), new cjs.Rectangle(-19.5,17.8,838.8,617.9), rect=new cjs.Rectangle(-19.5,18,838.8,617.7), rect, rect, rect, rect, rect=new cjs.Rectangle(-19.5,17.9,838.8,617.8), rect, new cjs.Rectangle(-19.5,17.9,838.8,620.4), new cjs.Rectangle(-19.5,17.9,838.8,623.7), new cjs.Rectangle(-19.5,17.8,838.8,627), new cjs.Rectangle(-19.5,17.8,838.8,630.3), new cjs.Rectangle(-19.5,17.8,838.8,633.6), new cjs.Rectangle(-19.5,17.8,838.8,636.8), new cjs.Rectangle(-19.5,17.8,838.8,640.2), new cjs.Rectangle(-19.5,17.7,838.8,643.4), new cjs.Rectangle(-19.5,17.4,838.8,647.4), new cjs.Rectangle(-19.5,17.7,838.8,643.3), new cjs.Rectangle(-19.5,17.7,838.8,639.9), new cjs.Rectangle(-19.5,17.8,838.8,636.3), new cjs.Rectangle(-19.5,17.8,838.8,632.8), new cjs.Rectangle(-19.5,17.8,838.8,629.3), new cjs.Rectangle(-19.5,17.8,838.8,625.9), new cjs.Rectangle(-19.5,17.9,838.8,622.2), new cjs.Rectangle(-19.5,17.9,838.8,618.7), new cjs.Rectangle(-19.5,18,838.8,617.7), new cjs.Rectangle(-19.5,17.9,838.8,617.8), new cjs.Rectangle(-19.5,18,838.8,617.7), new cjs.Rectangle(-19.5,17.9,838.8,617.8), rect=new cjs.Rectangle(-19.5,18,838.8,617.7), rect, new cjs.Rectangle(-19.5,17.8,838.8,617.9), new cjs.Rectangle(-19.5,18,838.8,617.7), rect=new cjs.Rectangle(-19.5,17.9,838.8,617.8), rect, new cjs.Rectangle(-19.5,17.8,838.8,620.5), new cjs.Rectangle(-19.5,17.7,838.8,627.1), new cjs.Rectangle(-19.5,17.7,838.8,633.7), new cjs.Rectangle(-19.5,17.5,838.8,640.3), new cjs.Rectangle(-19.5,11,838.8,653.7), new cjs.Rectangle(-19.5,11.2,838.8,653.2), rect=new cjs.Rectangle(-19.5,11,838.8,653.3), rect, new cjs.Rectangle(-19.5,10.8,838.8,653.6), new cjs.Rectangle(-19.5,10.3,838.8,654.3), new cjs.Rectangle(-19.5,14,838.8,641.8), new cjs.Rectangle(-19.5,17.6,838.8,632.8), new cjs.Rectangle(-19.5,21.5,838.8,623.1), new cjs.Rectangle(-19.5,25.8,838.8,612.9), new cjs.Rectangle(-19.5,30.6,838.8,605.1), new cjs.Rectangle(-19.5,35.5,838.8,600.2), new cjs.Rectangle(-19.5,40.8,838.8,594.9), new cjs.Rectangle(-19.5,46.2,838.8,589.5)];


(lib.anim1_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_15 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(15).call(this.frame_15).wait(1));

	// Layer 5
	this.instance = new lib.hairbrush();
	this.instance.setTransform(761.5,313.5,1,1,0,0,0,36.5,153.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:47.5,regY:128,rotation:-89.5,x:554.8,y:645.2},0).wait(1).to({regX:36.5,regY:153.5,rotation:-75.3,x:580.9,y:588.3},0).wait(1).to({rotation:-62.7,x:580.4,y:526.5},0).wait(1).to({rotation:-51.5,x:579.4,y:471.1},0).wait(1).to({rotation:-41.8,x:578,y:422.4},0).wait(1).to({rotation:-33.6,x:576.6,y:380.6},0).wait(1).to({rotation:-26.9,x:575.5,y:346},0).wait(1).to({rotation:-21.7,x:574.5,y:318.8},0).wait(1).to({rotation:-18,x:573.8,y:299.2},0).wait(1).to({rotation:-15.7,x:573.4,y:287.4},0).wait(1).to({regX:47.5,regY:128,rotation:-15,x:577.4,y:256},0).to({y:276},4).wait(1));

	// Symbol 66 copy
	this.instance_1 = new lib.zenh1();
	this.instance_1.setTransform(495.6,228.8,1,1,0,0,180,64,123.6);

	this.instance_2 = new lib.zenh1();
	this.instance_2.setTransform(413.7,242.8,1,1,0,0,0,134,137.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(16));

	// zenh2
	this.instance_3 = new lib.zenh2();
	this.instance_3.setTransform(332.4,350.1,1,1,0,0,0,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(16));

	// zenh2
	this.instance_4 = new lib.zenh2();
	this.instance_4.setTransform(514.2,347.7,1,1,0,0,180,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(16));

	// zenh2
	this.instance_5 = new lib.zenh2();
	this.instance_5.setTransform(324.8,308.9,1,0.906,7.2,0,0,103,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(16));

	// zenh2
	this.instance_6 = new lib.zenh2();
	this.instance_6.setTransform(525.6,297.4,1,0.888,0,-7.4,172.6,103.1,266.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(16));

	// hairbase1
	this.instance_7 = new lib.hairbase1();
	this.instance_7.setTransform(418.6,168.1,1,1,0,0,0,104.5,84.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(16));

	// Layer 9
	this.instance_8 = new lib.eyes1();
	this.instance_8.setTransform(421.8,271.3,1,1,0,0,0,89,38.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(16));

	// sle_head copy 4
	this.instance_9 = new lib.shad1();
	this.instance_9.setTransform(420.5,249.1,1,1,0,0,0,87.4,18.6);

	this.instance_10 = new lib.lips1();
	this.instance_10.setTransform(431.9,331.7,0.848,0.848,0,0,0,24.6,9.7);

	this.instance_11 = new lib.eyebr();
	this.instance_11.setTransform(447.9,229,0.848,0.848,0,0,0,109.7,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(16));

	// Bitmap 11
	this.instance_12 = new lib.face0();
	this.instance_12.setTransform(280.7,60,0.848,0.848);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(16));

	// Layer 6
	this.instance_13 = new lib.mekebody_img();
	this.instance_13.setTransform(193.3,361.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(16));

	// Symbol 66
	this.instance_14 = new lib.zenh2();
	this.instance_14.setTransform(428.4,368.4,1,1,0,0,180,103,266.9);

	this.instance_15 = new lib.zenh2();
	this.instance_15.setTransform(398.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_16 = new lib.zenh2();
	this.instance_16.setTransform(352.4,368.4,1,1,0,0,0,103,266.9);

	this.instance_17 = new lib.zenh2();
	this.instance_17.setTransform(478.4,368.4,1,1,0,0,180,103,266.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(16));

	// Layer 2
	this.instance_18 = new lib.lasher();
	this.instance_18.setTransform(24.5,435,1,1,0,0,0,11.5,30.6);

	this.instance_19 = new lib.crem1();
	this.instance_19.setTransform(112,444.9,0.652,0.652,0,0,0,69,65.5);

	this.instance_20 = new lib.icolips();
	this.instance_20.setTransform(79.6,368.3,1,1,0,0,0,31.5,74.5);

	this.instance_21 = new lib.band();
	this.instance_21.setTransform(689.6,452.3,1,1,0,0,0,36.6,35.3);

	this.instance_22 = new lib.shelf2();
	this.instance_22.setTransform(755.8,567.3,1,1,0,0,180,72.5,72.5);

	this.instance_23 = new lib.shelf2();
	this.instance_23.setTransform(43.9,567.3,1,1,0,0,0,72.5,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(16));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,49.4,838.8,586.3);
p.frameBounds = [rect, new cjs.Rectangle(-19.5,49.4,838.8,644.9), new cjs.Rectangle(-19.5,49.4,838.8,612.8), rect=new cjs.Rectangle(-19.5,49.4,838.8,586.3), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.accessory_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.457,0.457,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16,-16,32,32);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// decor
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600.1,299.7,0.333,0.333,0,0,0,0.1,-0.9);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({regX:-0.1,regY:-1,scaleX:1,scaleY:1,x:599.9,y:299,alpha:1},10).wait(10).to({regX:0.1,regY:-0.9,scaleX:0.33,scaleY:0.33,x:600.1,y:299.7,alpha:0.012},20).to({_off:true},1).wait(10));

	// decor
	this.instance_1 = new lib.curtain_5_mc();
	this.instance_1.setTransform(600,300);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(4).to({_off:false},0).to({alpha:1},10).wait(20).to({alpha:0.012},15).to({_off:true},1).wait(10));

	// animation
	this.instance_2 = new lib.curtain_2_mc();
	this.instance_2.setTransform(-1200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({x:0,alpha:0.012},0).to({alpha:1},8).wait(25).to({alpha:0.012},24).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1200,0,1200,600);
p.frameBounds = [rect, rect=new cjs.Rectangle(0,0,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, null];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_2_mc();
	this.instance.setTransform(0,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(-151.2,106.8,302.5,181.5), new cjs.Rectangle(-154.9,97.1,309.9,186), new cjs.Rectangle(-161.1,81.1,322.2,193.4), new cjs.Rectangle(-169.7,58.6,339.5,203.7), new cjs.Rectangle(-180.8,29.7,361.7,217.1), new cjs.Rectangle(-194.4,-5.5,388.9,233.4), new cjs.Rectangle(-210.4,-47.2,421,252.6), new cjs.Rectangle(-229,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.skip_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.skip_mc();
	this.instance.setTransform(0,0,0.958,0.958);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuHzIAAvmMAldAAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-47.9,230,95.8);
p.frameBounds = [rect, new cjs.Rectangle(-120,-50,240,100), new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-120,-50,240,100)];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40.8,-40.8,81.7,81.7), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40.8,-40.8,81.7,81.7)];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_mc();
	this.instance.setTransform(0,0,0.958,0.958);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuHzIAAvmMAldAAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-47.9,230,95.8);
p.frameBounds = [rect, new cjs.Rectangle(-120,-50,240,100), new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-120,-50,240,100)];


(lib.play_again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_again_mc();
	this.instance.setTransform(0,0,0.958,0.958);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuHzIAAvmMAldAAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-47.9,230,95.8);
p.frameBounds = [rect, new cjs.Rectangle(-120,-50,240,100), new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-120,-50,240,100)];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_mc();
	this.instance.setTransform(0,0,0.958,0.958);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuHzIAAvmMAldAAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-47.9,230,95.8);
p.frameBounds = [rect, new cjs.Rectangle(-120,-50,240,100), new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-120,-50,240,100)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_mc();
	this.instance.setTransform(0,0,0.958,0.958);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuH0IAAvnMAldAAAIAAPng");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.947,scaleY:0.947,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-47.9,230,95.8);
p.frameBounds = [rect, new cjs.Rectangle(-120,-50,240,100), new cjs.Rectangle(-113.7,-47.3,227.4,94.7), new cjs.Rectangle(-120,-50,240,100)];


(lib.next_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.next_1_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.92,scaleY:0.92},14).to({scaleX:1,scaleY:1},20).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect, new cjs.Rectangle(-119.2,-49.7,238.6,99.4), new cjs.Rectangle(-118.5,-49.4,237.2,98.8), new cjs.Rectangle(-117.8,-49.1,235.7,98.2), new cjs.Rectangle(-117.1,-48.8,234.3,97.6), new cjs.Rectangle(-116.4,-48.5,232.9,97), new cjs.Rectangle(-115.7,-48.2,231.5,96.4), new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-114.2,-47.6,228.6,95.2), new cjs.Rectangle(-113.5,-47.3,227.2,94.6), new cjs.Rectangle(-112.8,-47,225.7,94), new cjs.Rectangle(-112.1,-46.7,224.3,93.4), new cjs.Rectangle(-111.4,-46.4,222.9,92.8), new cjs.Rectangle(-110.7,-46.1,221.5,92.2), new cjs.Rectangle(-110,-45.8,220,91.6), new cjs.Rectangle(-110.4,-46,221,92.1), new cjs.Rectangle(-110.9,-46.2,222,92.5), new cjs.Rectangle(-111.4,-46.4,223,92.9), new cjs.Rectangle(-111.9,-46.6,224,93.3), new cjs.Rectangle(-112.4,-46.8,225,93.7), new cjs.Rectangle(-112.9,-47,226,94.2), new cjs.Rectangle(-113.4,-47.2,227,94.6), new cjs.Rectangle(-113.9,-47.4,228,95), new cjs.Rectangle(-114.4,-47.6,229,95.4), new cjs.Rectangle(-114.9,-47.9,230,95.8), new cjs.Rectangle(-115.4,-48.1,231,96.3), new cjs.Rectangle(-115.9,-48.3,232,96.7), new cjs.Rectangle(-116.4,-48.5,233,97.1), new cjs.Rectangle(-116.9,-48.7,234,97.5), new cjs.Rectangle(-117.4,-48.9,235,97.9), new cjs.Rectangle(-117.9,-49.1,236,98.3), new cjs.Rectangle(-118.4,-49.3,237,98.8), new cjs.Rectangle(-118.9,-49.5,238,99.2), new cjs.Rectangle(-119.4,-49.7,239,99.6), new cjs.Rectangle(-120,-50,240,100)];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AiOFnQgQgRAAgWQAAgYAQgQIEWkYIkWkXQgQgQAAgXQAAgXAQgRQAQgQAXAAQAXAAAQAQIE+FAQAQAQAAAWQAAAWgQAQIk+FBQgQAQgXAAQgXAAgQgQgAj9DRQgQgQAAgWQAAgYAQgQICEiDIiEiCQgPgQAAgXQAAgXAPgQQARgRAXABQAXgBAQARICqCqQAPAQAAAWQAAAWgPAQIirCrQgQARgXgBQgXABgQgRg");

	// animation
	this.instance = new lib.logo_4_mc();
	this.instance.setTransform(0.1,-90,0.4,0.4,90,0,0,0,-0.1);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(49).to({y:90},30).wait(1));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am5JYQhBAAguguQgvguAAhCIAAtzQAAhBAvgvQAuguBBAAINzAAQBBAAAvAuQAtAvABBBIAANzQgBBCgtAuQgvAuhBAAg");
	this.shape.setTransform(10,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();
	this.instance.setTransform(0,0,0.958,0.958);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuHzIAAvmMAldAAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-47.9,230,95.8);
p.frameBounds = [rect, new cjs.Rectangle(-120,-50,240,100), new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-120,-50,240,100)];


(lib.more_games_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_4_2_mc();
	this.instance.setTransform(155.4,60,1.733,1.733,0,0,0,10.2,4);

	this.instance_1 = new lib.more_games_4_2_mc();
	this.instance_1.setTransform(258.5,30,2.329,2.329,0,0,0,10.2,4);

	this.instance_2 = new lib.more_games_4_2_mc();
	this.instance_2.setTransform(206.4,65.1,2.329,2.329,0,0,0,10.2,4);

	this.instance_3 = new lib.more_games_4_2_mc();
	this.instance_3.setTransform(172.4,6,2.329,2.329,0,0,0,10.2,4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3,p:{scaleX:2.329,scaleY:2.329,x:172.4,y:6}},{t:this.instance_2,p:{scaleX:2.329,scaleY:2.329,x:206.4,y:65.1}},{t:this.instance_1,p:{x:258.5,y:30,scaleX:2.329,scaleY:2.329}},{t:this.instance,p:{scaleX:1.733,scaleY:1.733,x:155.4,y:60}}]}).to({state:[{t:this.instance_3,p:{scaleX:1.524,scaleY:1.524,x:177.3,y:3}},{t:this.instance_2,p:{scaleX:1.927,scaleY:1.927,x:235.5,y:9}},{t:this.instance_1,p:{x:245.5,y:79,scaleX:2.329,scaleY:2.329}},{t:this.instance,p:{scaleX:2.464,scaleY:2.464,x:144.4,y:-7.1}}]},2).to({state:[{t:this.instance_3,p:{scaleX:1.99,scaleY:1.99,x:145.3,y:67.1}},{t:this.instance_2,p:{scaleX:1.663,scaleY:1.663,x:258.5,y:-22.1}},{t:this.instance_1,p:{x:293.5,y:35,scaleX:1.532,scaleY:1.532}},{t:this.instance,p:{scaleX:1.335,scaleY:1.335,x:111.4,y:40}}]},2).to({state:[{t:this.instance_3,p:{scaleX:1.99,scaleY:1.99,x:242.4,y:38}},{t:this.instance_2,p:{scaleX:1.663,scaleY:1.663,x:274.5,y:59.1}},{t:this.instance_1,p:{x:207.4,y:-7.1,scaleX:1.532,scaleY:1.532}},{t:this.instance,p:{scaleX:1.335,scaleY:1.335,x:169.5,y:95.1}}]},2).to({state:[]},3).to({state:[{t:this.instance_3,p:{scaleX:2.329,scaleY:2.329,x:172.4,y:6}},{t:this.instance_2,p:{scaleX:2.329,scaleY:2.329,x:206.4,y:65.1}},{t:this.instance_1,p:{x:258.5,y:30,scaleX:2.329,scaleY:2.329}},{t:this.instance,p:{scaleX:1.733,scaleY:1.733,x:155.4,y:60}}]},18).to({state:[{t:this.instance_3,p:{scaleX:1.524,scaleY:1.524,x:177.3,y:3}},{t:this.instance_2,p:{scaleX:1.927,scaleY:1.927,x:235.5,y:9}},{t:this.instance_1,p:{x:245.5,y:79,scaleX:2.329,scaleY:2.329}},{t:this.instance,p:{scaleX:2.464,scaleY:2.464,x:144.4,y:-7.1}}]},2).to({state:[{t:this.instance_3,p:{scaleX:1.99,scaleY:1.99,x:145.3,y:67.1}},{t:this.instance_2,p:{scaleX:1.663,scaleY:1.663,x:258.5,y:-22.1}},{t:this.instance_1,p:{x:293.5,y:35,scaleX:1.532,scaleY:1.532}},{t:this.instance,p:{scaleX:1.335,scaleY:1.335,x:111.4,y:40}}]},2).to({state:[{t:this.instance_3,p:{scaleX:1.99,scaleY:1.99,x:242.4,y:38}},{t:this.instance_2,p:{scaleX:1.663,scaleY:1.663,x:274.5,y:59.1}},{t:this.instance_1,p:{x:207.4,y:-7.1,scaleX:1.532,scaleY:1.532}},{t:this.instance,p:{scaleX:1.335,scaleY:1.335,x:169.5,y:95.1}}]},2).to({state:[]},3).wait(73));

	// animation
	this.instance_4 = new lib.more_games_2_2_mc();
	this.instance_4.setTransform(205.2,33.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(11).to({rotation:4.7},3).to({rotation:0},3).to({rotation:3.8},3).to({rotation:0},2).wait(21).to({rotation:4.7},3).to({rotation:0},3).to({rotation:3.8},3).to({rotation:0},2).to({scaleY:0.69,y:55.5},9).to({scaleY:1,y:33.4},3).to({scaleX:1.01,scaleY:0.5,y:72.2},8).wait(31).to({scaleX:1.01,scaleY:0.54,y:69.7},0).wait(1).to({scaleX:1.01,scaleY:0.63,y:62.5},0).wait(1).to({scaleX:1.01,scaleY:0.78,y:50.4},0).wait(1).to({scaleX:1,scaleY:1,y:33.4},0).wait(1));

	// animation
	this.instance_5 = new lib.more_games_11_2_mc();
	this.instance_5.setTransform(261,41.9,0.609,0.548,0,35.5,25.1,25.6,72.9);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(66).to({_off:false},0).wait(1).to({regX:25.5,regY:73,scaleX:0.66,scaleY:0.61,skewX:34.2,skewY:26.2,x:264.1,y:35.8},0).wait(1).to({scaleX:0.7,scaleY:0.67,skewX:33.1,skewY:27.2,x:266.9,y:30.4},0).wait(1).to({scaleX:0.73,scaleY:0.71,skewX:32.1,skewY:28.1,x:269.3,y:25.9},0).wait(1).to({scaleX:0.76,scaleY:0.75,skewX:31.4,skewY:28.8,x:271.2,y:22.2},0).wait(1).to({scaleX:0.79,scaleY:0.78,skewX:30.8,skewY:29.3,x:272.7,y:19.4},0).wait(1).to({scaleX:0.8,scaleY:0.8,skewX:30.3,skewY:29.7,x:273.8,y:17.3},0).wait(1).to({scaleX:0.81,scaleY:0.81,skewX:30.1,skewY:29.9,x:274.4,y:16.1},0).wait(1).to({regX:25.6,scaleX:0.81,scaleY:0.81,rotation:30,skewX:0,skewY:0,x:274.8,y:15.6},0).to({scaleX:0.84,scaleY:0.84,x:285,y:2.9},30).wait(1).to({regX:25.5,scaleX:0.82,scaleY:0.82,rotation:0,skewX:30.3,skewY:29.7,x:283.4,y:5.3},0).wait(1).to({scaleX:0.78,scaleY:0.77,skewX:31.4,skewY:28.8,x:278.9,y:12.6},0).wait(1).to({scaleX:0.71,scaleY:0.68,skewX:33.1,skewY:27.2,x:271.4,y:24.8},0).wait(1).to({regX:25.6,regY:72.9,scaleX:0.61,scaleY:0.55,skewX:35.5,skewY:25.1,x:261,y:41.9},0).wait(1));

	// animation
	this.instance_6 = new lib.more_games_10_2_mc();
	this.instance_6.setTransform(240.9,29.9,0.629,0.525,0,18.3,12.2,6,82.5);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(66).to({_off:false},0).wait(1).to({scaleX:0.67,scaleY:0.59,skewX:17.5,skewY:12.9,x:242.9,y:22.2},0).wait(1).to({scaleX:0.71,scaleY:0.65,skewX:16.9,skewY:13.4,x:244.5,y:15.4},0).wait(1).to({scaleX:0.74,scaleY:0.7,skewX:16.3,skewY:13.9,x:245.9,y:9.7},0).wait(1).to({scaleX:0.77,scaleY:0.74,skewX:15.8,skewY:14.3,x:247,y:5.1},0).wait(1).to({scaleX:0.79,scaleY:0.77,skewX:15.5,skewY:14.6,x:248,y:1.4},0).wait(1).to({scaleX:0.8,scaleY:0.8,skewX:15.2,skewY:14.8,x:248.6,y:-1.1},0).wait(1).to({scaleX:0.81,scaleY:0.81,skewX:15.1,skewY:15,x:249,y:-2.7},0).wait(1).to({scaleX:0.81,scaleY:0.81,rotation:15,skewX:0,skewY:0,x:249.2,y:-3.3},0).to({scaleX:0.84,scaleY:0.84,rotation:30,x:261,y:-4.1},30).wait(1).to({scaleX:0.83,scaleY:0.82,rotation:0,skewX:29.3,skewY:28.9,x:259.8,y:-1.9},0).wait(1).to({scaleX:0.79,scaleY:0.76,skewX:27.1,skewY:25.6,x:256,y:4.5},0).wait(1).to({scaleX:0.72,scaleY:0.66,skewX:23.4,skewY:20,x:249.7,y:15.1},0).wait(1).to({scaleX:0.63,scaleY:0.53,skewX:18.3,skewY:12.2,x:240.9,y:29.9},0).wait(1));

	// animation
	this.instance_7 = new lib.more_games_9_2_mc();
	this.instance_7.setTransform(245.1,26,0.609,0.548,0,35.5,25.1,6,71);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(66).to({_off:false},0).wait(1).to({scaleX:0.66,scaleY:0.61,skewX:34.2,skewY:26.2,x:247.3,y:17.8},0).wait(1).to({scaleX:0.7,scaleY:0.67,skewX:33.1,skewY:27.2,x:249.2,y:10.6},0).wait(1).to({scaleX:0.73,scaleY:0.71,skewX:32.1,skewY:28.1,x:250.9,y:4.5},0).wait(1).to({scaleX:0.76,scaleY:0.75,skewX:31.4,skewY:28.8,x:252.2,y:-0.5},0).wait(1).to({scaleX:0.79,scaleY:0.78,skewX:30.8,skewY:29.3,x:253.2,y:-4.4},0).wait(1).to({scaleX:0.8,scaleY:0.8,skewX:30.3,skewY:29.7,x:253.9,y:-7.1},0).wait(1).to({scaleX:0.81,scaleY:0.81,skewX:30.1,skewY:29.9,x:254.3,y:-8.8},0).wait(1).to({scaleX:0.81,scaleY:0.81,rotation:30,skewX:0,skewY:0,x:254.5,y:-9.4},0).to({scaleX:0.84,scaleY:0.84,rotation:15,x:261.2,y:-14.6},30).wait(1).to({scaleX:0.82,scaleY:0.82,rotation:0,skewX:16.3,skewY:15.6,x:260.1,y:-12},0).wait(1).to({scaleX:0.78,scaleY:0.77,skewX:20.1,skewY:17.5,x:257.1,y:-4.5},0).wait(1).to({scaleX:0.71,scaleY:0.68,skewX:26.5,skewY:20.7,x:252.1,y:8.3},0).wait(1).to({scaleX:0.61,scaleY:0.55,skewX:35.5,skewY:25.1,x:245.1,y:26},0).wait(1));

	// animation
	this.instance_8 = new lib.more_games_8_2_mc();
	this.instance_8.setTransform(168.7,42.3,0.609,0.548,0,-35.5,-25.1,17.5,53);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(66).to({_off:false},0).wait(1).to({scaleX:0.66,scaleY:0.61,skewX:-34.2,skewY:-26.2,x:165.9,y:36.2},0).wait(1).to({scaleX:0.7,scaleY:0.67,skewX:-33.1,skewY:-27.2,x:163.5,y:30.9},0).wait(1).to({scaleX:0.73,scaleY:0.71,skewX:-32.1,skewY:-28.1,x:161.5,y:26.5},0).wait(1).to({scaleX:0.76,scaleY:0.75,skewX:-31.4,skewY:-28.8,x:159.8,y:22.9},0).wait(1).to({scaleX:0.79,scaleY:0.78,skewX:-30.8,skewY:-29.3,x:158.5,y:20},0).wait(1).to({scaleX:0.8,scaleY:0.8,skewX:-30.3,skewY:-29.7,x:157.6,y:18},0).wait(1).to({scaleX:0.81,scaleY:0.81,skewX:-30.1,skewY:-29.9,x:157,y:16.8},0).wait(1).to({scaleX:0.81,scaleY:0.81,rotation:-30,skewX:0,skewY:0,x:156.9,y:16.4},0).to({regX:17.4,scaleX:0.84,scaleY:0.84,x:149.1,y:5.2},30).wait(1).to({regX:17.5,scaleX:0.82,scaleY:0.82,rotation:0,skewX:-30.3,skewY:-29.7,x:150.4,y:7.5},0).wait(1).to({scaleX:0.78,scaleY:0.77,skewX:-31.4,skewY:-28.8,x:154.1,y:14.4},0).wait(1).to({scaleX:0.71,scaleY:0.68,skewX:-33.1,skewY:-27.2,x:160.2,y:26},0).wait(1).to({scaleX:0.61,scaleY:0.55,skewX:-35.5,skewY:-25.1,x:168.7,y:42.3},0).wait(1));

	// animation
	this.instance_9 = new lib.more_games_7_2_mc();
	this.instance_9.setTransform(213,33.7,0.637,0.516,0,0,0,40,53.1);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(66).to({_off:false},0).wait(1).to({regY:53,scaleX:0.68,scaleY:0.59,x:213.1,y:26.4},0).wait(1).to({scaleX:0.71,scaleY:0.65,x:213.2,y:20.1},0).wait(1).to({scaleX:0.75,scaleY:0.7,x:213.3,y:14.7},0).wait(1).to({scaleX:0.77,scaleY:0.74,y:10.4},0).wait(1).to({scaleX:0.79,scaleY:0.77,x:213.4,y:6.9},0).wait(1).to({scaleX:0.8,scaleY:0.8,y:4.5},0).wait(1).to({scaleX:0.81,scaleY:0.81,y:3.1},0).wait(1).to({regY:53.1,scaleX:0.81,scaleY:0.81,y:2.6},0).to({regY:53,scaleX:0.84,scaleY:0.84,x:225.9,y:-9.3},30).wait(1).to({scaleX:0.83,scaleY:0.82,x:225.1,y:-6.5},0).wait(1).to({scaleX:0.79,scaleY:0.76,x:222.7,y:1.5},0).wait(1).to({scaleX:0.73,scaleY:0.66,x:218.6,y:14.9},0).wait(1).to({regY:53.1,scaleX:0.64,scaleY:0.52,x:213,y:33.7},0).wait(1));

	// animation
	this.instance_10 = new lib.more_games_6_2_mc();
	this.instance_10.setTransform(184,29.5,0.629,0.525,0,-18.3,-12.2,20,67);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(66).to({_off:false},0).wait(1).to({scaleX:0.67,scaleY:0.59,skewX:-17.5,skewY:-12.9,x:182.1,y:21.7},0).wait(1).to({scaleX:0.71,scaleY:0.65,skewX:-16.9,skewY:-13.4,x:180.6,y:14.9},0).wait(1).to({scaleX:0.74,scaleY:0.7,skewX:-16.3,skewY:-13.9,x:179.3,y:9.2},0).wait(1).to({scaleX:0.77,scaleY:0.74,skewX:-15.8,skewY:-14.3,x:178.2,y:4.5},0).wait(1).to({scaleX:0.79,scaleY:0.77,skewX:-15.5,skewY:-14.6,x:177.4,y:0.9},0).wait(1).to({scaleX:0.8,scaleY:0.8,skewX:-15.2,skewY:-14.8,x:176.8,y:-1.7},0).wait(1).to({scaleX:0.81,scaleY:0.81,skewX:-15.1,skewY:-15,x:176.4,y:-3.3},0).wait(1).to({regX:19.9,scaleX:0.81,scaleY:0.81,rotation:-15,skewX:0,skewY:0,x:176.3,y:-3.9},0).to({regY:67.1,scaleX:0.84,scaleY:0.84,rotation:0,x:175.9,y:-20.7},30).wait(1).to({regX:20,regY:67,scaleX:0.83,scaleY:0.82,skewX:-1.1,skewY:-0.8,x:176.4,y:-17.6},0).wait(1).to({scaleX:0.79,scaleY:0.76,skewX:-4.6,skewY:-3.1,x:177.9,y:-8.2},0).wait(1).to({scaleX:0.72,scaleY:0.66,skewX:-10.3,skewY:-6.9,x:180.4,y:7.5},0).wait(1).to({scaleX:0.63,scaleY:0.53,skewX:-18.3,skewY:-12.2,x:184,y:29.5},0).wait(1));

	// animation
	this.instance_11 = new lib.more_games_5_2_mc();
	this.instance_11.setTransform(153.8,49.6,0.629,0.525,0,-18.3,-12.2,41.9,43);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(66).to({_off:false},0).wait(1).to({regX:42,scaleX:0.67,scaleY:0.59,skewX:-17.5,skewY:-12.9,x:150.1,y:44.5},0).wait(1).to({scaleX:0.71,scaleY:0.65,skewX:-16.9,skewY:-13.4,x:146.9,y:40.1},0).wait(1).to({scaleX:0.74,scaleY:0.7,skewX:-16.3,skewY:-13.9,x:144.1,y:36.3},0).wait(1).to({scaleX:0.77,scaleY:0.74,skewX:-15.8,skewY:-14.3,x:141.9,y:33.3},0).wait(1).to({scaleX:0.79,scaleY:0.77,skewX:-15.5,skewY:-14.6,x:140.1,y:30.9},0).wait(1).to({scaleX:0.8,scaleY:0.8,skewX:-15.2,skewY:-14.8,x:138.9,y:29.2},0).wait(1).to({scaleX:0.81,scaleY:0.81,skewX:-15.1,skewY:-15,x:138.2,y:28.1},0).wait(1).to({regY:42.9,scaleX:0.81,scaleY:0.81,rotation:-15,skewX:0,skewY:0,x:137.9,y:27.8},0).to({regX:41.9,regY:43,scaleX:0.84,scaleY:0.84,rotation:0,x:127,y:22.6},30).wait(1).to({regX:42,scaleX:0.83,scaleY:0.82,skewX:-1.1,skewY:-0.8,x:128.7,y:24.3},0).wait(1).to({scaleX:0.79,scaleY:0.76,skewX:-4.6,skewY:-3.1,x:133.8,y:29.4},0).wait(1).to({scaleX:0.72,scaleY:0.66,skewX:-10.3,skewY:-6.9,x:142.1,y:37.8},0).wait(1).to({regX:41.9,scaleX:0.63,scaleY:0.53,skewX:-18.3,skewY:-12.2,x:153.8,y:49.6},0).wait(1));

	// animation
	this.instance_12 = new lib.more_games_1_2_mc();
	this.instance_12.setTransform(208.8,39.4,1,1,0,0,0,101,64.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(11).to({rotation:4.7,x:208.3,y:39.7},3).to({rotation:0,x:208.8,y:39.4},3).to({regX:101.1,rotation:3.8,x:208.5,y:39.6},3).to({regX:101,rotation:0,x:208.8,y:39.4},2).wait(21).to({rotation:4.7,x:208.3,y:39.7},3).to({rotation:0,x:208.8,y:39.4},3).to({regX:101.1,rotation:3.8,x:208.5,y:39.6},3).to({regX:101,rotation:0,x:208.8,y:39.4},2).to({scaleY:0.69,y:59.6},9).to({scaleY:1,y:39.4},3).to({scaleX:0.81,scaleY:0.81,x:208.9,y:33.8},8).to({scaleX:0.84,scaleY:0.84,x:209.5,y:34.1},30).wait(1).to({regY:62,scaleX:0.85,scaleY:0.85,x:209.4,y:32.3},0).wait(1).to({scaleX:0.88,scaleY:0.88,x:209.3,y:33.3},0).wait(1).to({scaleX:0.93,scaleY:0.93,x:209.1,y:34.8},0).wait(1).to({regY:64.5,scaleX:1,scaleY:1,x:208.8,y:39.4},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(100.7,-36.6,209.1,142.5);
p.frameBounds = [rect, rect, rect=new cjs.Rectangle(100.7,-44.2,209.1,158.1), rect, rect=new cjs.Rectangle(91.2,-47.1,225.1,153.1), rect, rect=new cjs.Rectangle(100.7,-36.6,209.1,151.6), rect, rect, rect=new cjs.Rectangle(100.7,-36.6,209.1,142.5), rect, rect, new cjs.Rectangle(98.9,-39.3,212.6,148.1), new cjs.Rectangle(97.2,-42,216.1,153.4), new cjs.Rectangle(95.3,-44.9,219.8,159.1), new cjs.Rectangle(97.2,-42,216.1,153.4), new cjs.Rectangle(98.9,-39.3,212.6,148.1), new cjs.Rectangle(100.7,-36.6,209.1,142.5), new cjs.Rectangle(99.2,-38.8,212,147.2), new cjs.Rectangle(97.8,-41,214.9,151.5), new cjs.Rectangle(96.3,-43.3,217.8,155.9), new cjs.Rectangle(98.6,-39.8,213.2,149.1), rect=new cjs.Rectangle(100.7,-36.6,209.1,142.5), rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(100.7,-44.2,209.1,158.1), rect, rect=new cjs.Rectangle(91.2,-47.1,225.1,153.1), rect, rect=new cjs.Rectangle(100.7,-36.6,209.1,151.6), rect, rect, rect=new cjs.Rectangle(100.7,-36.6,209.1,142.5), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(98.9,-39.3,212.6,148.1), new cjs.Rectangle(97.2,-42,216.1,153.4), new cjs.Rectangle(95.3,-44.9,219.8,159.1), new cjs.Rectangle(97.2,-42,216.1,153.4), new cjs.Rectangle(98.9,-39.3,212.6,148.1), new cjs.Rectangle(100.7,-36.6,209.1,142.5), new cjs.Rectangle(99.2,-38.8,212,147.2), new cjs.Rectangle(97.8,-41,214.9,151.5), new cjs.Rectangle(96.3,-43.3,217.8,155.9), new cjs.Rectangle(98.6,-39.8,213.2,149.1), new cjs.Rectangle(100.7,-36.6,209.1,142.5), new cjs.Rectangle(100.7,-31.7,209.1,137.6), new cjs.Rectangle(100.7,-26.8,209.1,132.6), new cjs.Rectangle(100.7,-21.9,209.1,127.7), new cjs.Rectangle(100.7,-17,209.1,122.7), new cjs.Rectangle(100.7,-12.1,209.1,117.7), new cjs.Rectangle(100.7,-7.2,209.1,112.7), new cjs.Rectangle(100.7,-2.3,209.1,107.7), new cjs.Rectangle(100.7,2.6,209.1,102.8), new cjs.Rectangle(100.7,7.5,209.1,97.8), new cjs.Rectangle(100.7,-7.2,209.1,112.7), new cjs.Rectangle(100.7,-21.9,209.1,127.8), new cjs.Rectangle(100.7,-36.6,209.1,142.5), new cjs.Rectangle(100.5,-31,209.4,135), new cjs.Rectangle(100.3,-36.9,209.8,141.4), new cjs.Rectangle(100.1,-46.8,213.2,151.8), new cjs.Rectangle(100,-54.9,216.7,160.4), new cjs.Rectangle(99.4,-61.3,219.7,167.1), new cjs.Rectangle(97.6,-65.7,223.3,172.2), new cjs.Rectangle(96.3,-68.4,225.6,175.3), new cjs.Rectangle(95.8,-69.4,226.6,176.8), new cjs.Rectangle(95.8,-69.4,226.9,176.8), new cjs.Rectangle(95.7,-69.3,227.4,176.6), new cjs.Rectangle(95.4,-69.3,228,176.6), new cjs.Rectangle(95.2,-69.2,228.6,176.6), new cjs.Rectangle(95.1,-69.2,229.1,176.6), new cjs.Rectangle(95,-69.1,229.6,176.5), new cjs.Rectangle(94.8,-69.1,230.2,176.5), new cjs.Rectangle(94.6,-69,230.8,176.4), new cjs.Rectangle(94.5,-69,231.3,176.4), new cjs.Rectangle(94.3,-68.9,231.8,176.3), new cjs.Rectangle(94.2,-68.9,232.3,176.3), new cjs.Rectangle(94,-68.7,232.9,176.1), new cjs.Rectangle(93.9,-68.7,233.4,176.1), new cjs.Rectangle(93.7,-68.6,233.9,176), new cjs.Rectangle(93.6,-69.2,234.4,176.6), new cjs.Rectangle(93.5,-69.7,234.9,177.1), new cjs.Rectangle(93.4,-70.2,235.5,177.6), new cjs.Rectangle(93.2,-70.8,236,178.1), new cjs.Rectangle(93.1,-71.2,236.6,178.6), new cjs.Rectangle(93,-71.8,237,179.1), new cjs.Rectangle(92.9,-72.3,237.5,179.6), new cjs.Rectangle(92.8,-72.8,238,180.1), new cjs.Rectangle(92.6,-73.3,238.6,180.7), new cjs.Rectangle(92.5,-73.8,239,181.1), new cjs.Rectangle(92.5,-74.3,239.5,181.6), new cjs.Rectangle(92.4,-74.8,240,182.1), new cjs.Rectangle(92.3,-75.2,240.4,182.6), new cjs.Rectangle(92.2,-75.7,240.9,183.1), new cjs.Rectangle(91.9,-76.3,241.6,183.7), new cjs.Rectangle(91.9,-76.9,242.2,184.4), new cjs.Rectangle(93.5,-72.7,238.4,179.9), new cjs.Rectangle(98.3,-59.8,227.2,166.2), new cjs.Rectangle(100,-37.8,214.4,143.1), new cjs.Rectangle(100.7,-36.6,209.1,142.5)];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_3_2_mc();
	this.instance.setTransform(-62,5.2,0.7,0.7,0,0,0,116.6,42);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.1,-49.8,146.4,99.8);
p.frameBounds = [rect];


(lib.logo_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AH0MEQhoAhhlgZQhugbgnhSQgWAjgqAZQgoAXgwAKQgxAJgugFQgwgGgfgUQgeANguALQhCARgrgFQg8gIgYg0QgQAUgdASQgaAQghAMQhWAehTgPQhfgRgdhFQgRgmAKgoQAdh4ANh2QARiRgOhfQgjALggAAQg5gCgigoQhtBjiGArQiQAviDgjQi3gxgEhuQgDgXAJgrIAliwQhJgbgwhAQg3hHAGhYQADhPA8hKQBFhTCDg9QBUgoBigWQBsgZBiAEQDuAIBXClQBzgwBNAsQA5gnA+ABQBEAAApAwQBMg1BUgOQA9gLA4ANQA+APAnAoQAjgdA0gUQA1gUA1gFQB+gLA1BKQApgZA0gPQA2gOAzABIASgwQBehJAkgRQBEghBYAJQBHAIAoAsQApAsABBGQA0hBB5ARQBFAJAsAfQAzAkAIA9QBdAAA0A8QBKgXBQAbQBIAZApBDQAlA9ACBWQADBTgfBTQggBUg7A/QhgByiRAhIAPAwIguAsIgWAHQhbAdgjAHQhIAOg1gSQgqgQgggjIggAiIgQAAQATBjgiBnQgiBphLBFQgYAagbAVQhLA4hbAHIgZABQhOAAhFgng");

	// animation
	this.instance = new lib.logo_4_mc();
	this.instance.setTransform(-300,0,1,1,30);
	this.instance.cache(-77,-252,154,504);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:300},29).wait(71));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_mc();
	this.instance.setTransform(0,0,0.958,0.958);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuHzIAAvmMAldAAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-47.9,230,95.8);
p.frameBounds = [rect, new cjs.Rectangle(-120,-50,240,100), new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-120,-50,240,100)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_mc();
	this.instance.setTransform(0,0,0.958,0.958);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuHzIAAvmMAldAAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.958,scaleY:0.958,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-47.9,230,95.8);
p.frameBounds = [rect, new cjs.Rectangle(-120,-50,240,100), new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-120,-50,240,100)];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_body_2_mc();
	this.instance.setTransform(0,0,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_body_1_mc();
	this.instance.setTransform(0,0,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.cancelRedirect_btn = new lib.cancel_redirect_btn();
	this.cancelRedirect_btn.setTransform(400,510);
	new cjs.ButtonHelper(this.cancelRedirect_btn, 0, 1, 2, false, new lib.cancel_redirect_btn(), 3);

	this.playRedirect_btn = new lib.play_redirect_btn();
	this.playRedirect_btn.setTransform(400,380);
	new cjs.ButtonHelper(this.playRedirect_btn, 0, 1, 2, false, new lib.play_redirect_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.playRedirect_btn},{t:this.cancelRedirect_btn}]}).wait(1));

	// banner
	this.banner_mc = new lib.redirect_5_mc();
	this.banner_mc.setTransform(400,194);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_4_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_24_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_28_mc();
	this.instance.setTransform(-0.3,0.6,1,1,0,0,0,11.5,11.5);

	this.instance_1 = new lib.preloader_22_mc();
	this.instance_1.setTransform(-0.7,-0.8,1,1,0,0,0,1.6,2.6);

	this.instance_2 = new lib.preloader_26_mc();
	this.instance_2.setTransform(0,0,1,1,0,0,0,18,18);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.preloader_21_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_105 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(105).call(this.frame_105).wait(1));

	// graph
	this.instance = new lib.preloader_24_mc();
	this.instance.setTransform(-161.7,-27.6,0.466,0.466,132);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(102).to({_off:false},0).wait(4));

	// graph
	this.instance_1 = new lib.preloader_24_mc();
	this.instance_1.setTransform(-146.6,-10.4,0.717,0.717,132);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(92).to({_off:false},0).wait(14));

	// graph
	this.instance_2 = new lib.preloader_24_mc();
	this.instance_2.setTransform(-161.7,5.3,1.74,1.74,132);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(84).to({_off:false},0).wait(22));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhEFmQgjgbgaAAQgaAAgjAbQgVARg1A0QA0g1AQgUQAcgkAAgaQAAgagcgkQgQgUg0g1QA1A0AVARQAjAcAaAAQAaAAAjgcQAVgRAzg0QgyA1gRAUQgbAkAAAaQAAAaAbAkQARAUAyA1Qgzg0gVgRgADMgLQgQAAgrAoQAmglADgNQAEgSggghIgMALIAMgMIgOgNIAOANQAOgPgDgLQgDgHgUgVQAYAYAJAAQAJAAAYgYQgYAZAAAJQAAAIAYAZQgVgVgHgDQgKgDgQAOQAiAhARgEQAOgDAogmQgrArAAAPQAAAPAtAsQgugrgPAAgAhplcQgQgBgrArQAqgsAAgOQAAgQgtguQAuAtAQAAQAPAAAugtQgtAuAAAQQAAAOAqAsQgrgrgPABg");
	this.shape.setTransform(-156.1,-9.1,0.511,0.511);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(84).to({_off:false},0).wait(22));

	// graph
	this.instance_3 = new lib.preloader_3_tween("synched",0);
	this.instance_3.setTransform(1191.4,271.6,4.528,4.528);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(56).to({_off:false},0).to({scaleX:1,scaleY:1,x:134.8,y:49.4,alpha:1},23,cjs.Ease.get(1)).to({scaleX:0.94,scaleY:0.94,x:117.7,y:45.4},2,cjs.Ease.get(-1)).to({scaleX:1,scaleY:1,x:134.8,y:49.4},2).wait(23));

	// graph
	this.instance_4 = new lib.preloader_1_tween("synched",0);
	this.instance_4.setTransform(-0.3,1.6);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(22).to({_off:false},0).to({alpha:1},3).to({alpha:0},4).to({alpha:1},3).to({alpha:0.57},2).to({alpha:1},2).to({startPosition:0},30).wait(40));

	// graph
	this.instance_5 = new lib.preloader_2_tween("synched",0);
	this.instance_5.setTransform(-1.5,7.3,0.046,0.046);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).to({scaleX:1,scaleY:1,x:-0.3,y:1.6,alpha:1},13).to({scaleX:0.88,scaleY:0.88},4).to({scaleX:1,scaleY:1},4).to({startPosition:0},44).wait(40));

	// graph
	this.instance_6 = new lib.preloader_4_tween("synched",0);
	this.instance_6.setTransform(-1.5,7.6,0.046,0.046);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).to({scaleX:1,scaleY:1,alpha:1},13).to({scaleX:0.9,scaleY:0.9},4).to({scaleX:1,scaleY:1},4).to({startPosition:0},44).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, new cjs.Rectangle(-11.6,3.8,20.1,9.1), new cjs.Rectangle(-27.7,-2.2,52.4,23.8), new cjs.Rectangle(-43.9,-8.3,84.7,38.5), new cjs.Rectangle(-60,-14.3,117,53.2), new cjs.Rectangle(-76.2,-20.4,149.3,67.9), new cjs.Rectangle(-92.3,-26.5,181.6,82.6), new cjs.Rectangle(-108.4,-32.5,213.9,97.3), new cjs.Rectangle(-124.6,-38.6,246.2,111.9), new cjs.Rectangle(-140.8,-44.6,278.5,126.6), new cjs.Rectangle(-156.9,-50.7,310.8,141.3), new cjs.Rectangle(-173.1,-56.7,343.1,156), new cjs.Rectangle(-189.2,-62.7,375.4,170.7), new cjs.Rectangle(-205.3,-68.8,407.7,185.3), new cjs.Rectangle(-221.5,-74.9,440,200), new cjs.Rectangle(-215.8,-72.7,428.5,194.8), new cjs.Rectangle(-210,-70.6,417,189.6), new cjs.Rectangle(-204.3,-68.4,405.5,184.3), new cjs.Rectangle(-198.5,-66.2,393.9,179.1), new cjs.Rectangle(-204.2,-68.4,405.4,184.3), new cjs.Rectangle(-210,-70.6,417,189.6), new cjs.Rectangle(-215.7,-72.7,428.5,194.8), rect=new cjs.Rectangle(-221.5,-74.9,440,200), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-221.5,-120.7,440,320.1), new cjs.Rectangle(-221.5,-113.4,440,298.8), new cjs.Rectangle(-221.5,-106.7,440,278.5), new cjs.Rectangle(-221.5,-100.3,440,259.2), new cjs.Rectangle(-221.5,-94.1,440,240.9), new cjs.Rectangle(-221.5,-88.3,440,223.4), new cjs.Rectangle(-221.5,-82.7,440,207.9), new cjs.Rectangle(-221.5,-77.5,440,202.6), rect=new cjs.Rectangle(-221.5,-74.9,440,200), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"end":120});

	// timeline functions:
	this.frame_120 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(120).call(this.frame_120).wait(1));

	// logo
	this.logo_mc = new lib.preloader_21_mc();
	this.logo_mc.setTransform(-1.8,130.1,0.85,0.855,0,0,0,-2.1,152.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(121));

	// animation
	this.instance = new lib.preloader_29_mc();
	this.instance.alpha = 0.262;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(121));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(6.8,-4,8,8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.preloader_12_mc();
	this.instance.setTransform(0,0,1.25,1.25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_10_mc();
	this.instance_1.setTransform(0,0,1.333,1.333);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-408.1,-141.4,528.1,282.8);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_3_mc();
	this.indicator_mc.setTransform(150,15,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-450,-25,610,50);
p.frameBounds = [rect];


(lib.orientation_lock_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_7_mc();
	this.instance.setTransform(-15,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-10,130,20);
p.frameBounds = [rect];


(lib.orientation_lock_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_9_mc();
	this.instance.setTransform(0,-240);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.orientation_lock_5_mc();
	this.instance_1.setTransform(0,235);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.orientation_lock_4_mc();
	this.instance_2.setTransform(0,-10);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.orientation_lock_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-280,300,560);
p.frameBounds = [rect];


(lib.orientation_lock_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_10_mc();
	this.instance.setTransform(400,210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.orientation_lock_2_mc();
	this.instance_1.setTransform(200,280.1,0.833,0.833,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.orientation_lock_2_mc();
	this.instance_2.setTransform(520,430,0.833,0.833,90);
	this.instance_2.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(75,46.7,678.3,508.3);
p.frameBounds = [rect];


(lib.orientation_lock_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EhduAwcMAAAhg2MC7dAAAMAAABg2g");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-10,1200,620);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.text = new cjs.Text("instruction", "46px 'Lobster 1.4'", "#FF0000");
	this.text.lineHeight = 60;
	this.text.lineWidth = 278;
	this.text.setTransform(272,256);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// screen
	this.screen_mc = new lib.instruction_1_mc();
	this.screen_mc.setTransform(600,300,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.top_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top6();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnglBIFxoMIDfAAIFRHFIAgTHIuAAPg");
	this.shape.setTransform(0.7,81.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47.4,-3.5,96.3,169.4);
p.frameBounds = [rect];


(lib.top_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top5();
	this.instance.setTransform(4,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aqpg5IAyjZIG5o+IFKgBIIeKJIkBQSItvAIg");
	this.shape.setTransform(2,82.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.3,-2.7,136.6,170.1);
p.frameBounds = [rect];


(lib.top_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top4();
	this.instance.setTransform(4,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvKNhIGZ1UIG3npICmAAIGgF4IH/LJIgNCaInHG0InuECIsXAog");
	this.shape.setTransform(3.5,96.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-93.6,-2.7,194.4,198);
p.frameBounds = [rect];


(lib.top_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top3();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnpOCIivwGIA2jyIGLoQIEvgBIJBLOIiuRBg");
	this.shape.setTransform(6.8,85.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.8,-5.2,133.1,180.9);
p.frameBounds = [rect];


(lib.top_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top3();
	this.instance.setTransform(-1.5,222.3,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoWIqIn33WIBmiKINLkFIJUOBIIWasIi6BKg");
	this.shape.setTransform(-2.9,88.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-106.7,-45.5,207.7,268.1);
p.frameBounds = [rect];


(lib.top_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top2();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArIDEIEXxrIJ3gBIIDMoIkGOrIulB+g");
	this.shape.setTransform(5,90.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.4,-3.2,143.4,187.6);
p.frameBounds = [rect];


(lib.top_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top2();
	this.instance.setTransform(-1.5,221.7,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoMN0Ik16YIElkOIL2ARIHLHYICdKTIivNCIkOCeIr2AJg");
	this.shape.setTransform(-14.8,102.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.3,-4.8,167,215.1);
p.frameBounds = [rect];


(lib.top_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top1();
	this.instance.setTransform(3.5,96.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AufOfIHz97IJUgCIL4R7IAACRInmFrIzyFGg");
	this.shape.setTransform(3.1,93.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.7,-5.3,185.7,199.1);
p.frameBounds = [rect];


(lib.top_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top1();
	this.instance.setTransform(-1,221.8,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnSHfInZyCIAZjKIGwkYIL8HjIFPHSIFDTcIkIB6g");
	this.shape.setTransform(-11.7,71.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105.6,-44.2,188,231.8);
p.frameBounds = [rect];


(lib.semicircular_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(80,-12,1,1.5,180);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-80,-10,1,1.5,180);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(0,-35,1,1.5,180);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.semicircular_arrow_0_mc();
	this.instance.setTransform(0,0,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.round_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(0,-77.5);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(0,80,1,1,180);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-78.5,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.round_arrow_0_mc();
	this.instance.setTransform(0,0,0.769,0.769);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logo_1_mc();
	this.logo_btn.setTransform(90.1,50.2,0.421,0.421,0,0,0,0.1,0.4);
	this.logo_btn.cache(-192,-92,384,184);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();
	this.heroes_mc.setTransform(0.1,-1,1,1,0,0,0,0.1,-1);

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.location_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(70,65,0.889,0.889);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_6_img();
	this.instance_1.setTransform(-90,-90);

	this.instance_2 = new lib.location_1_6_img();
	this.instance_2.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au1O2IAA9rIdrAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, new cjs.Rectangle(-95,-95,209.5,204.5)];


(lib.location_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(70,65,0.889,0.889);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_5_img();
	this.instance_1.setTransform(-90,-90);

	this.instance_2 = new lib.location_1_5_img();
	this.instance_2.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au1O2IAA9rIdrAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, new cjs.Rectangle(-95,-95,209.5,204.5)];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(70,65,0.889,0.889);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_4_img();
	this.instance_1.setTransform(-90,-90);

	this.instance_2 = new lib.location_1_4_img();
	this.instance_2.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au1O2IAA9rIdrAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, new cjs.Rectangle(-95,-95,209.5,204.5)];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(70,65,0.889,0.889);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_3_img();
	this.instance_1.setTransform(-90,-90);

	this.instance_2 = new lib.location_1_3_img();
	this.instance_2.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au1O2IAA9rIdrAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, new cjs.Rectangle(-95,-95,209.5,204.5)];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(70,65,0.889,0.889);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_2_img();
	this.instance_1.setTransform(-90,-90);

	this.instance_2 = new lib.location_1_2_img();
	this.instance_2.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au1O2IAA9rIdrAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, new cjs.Rectangle(-95,-95,209.5,204.5)];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(70,65,0.889,0.889);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_1_img();
	this.instance_1.setTransform(-90,-90);

	this.instance_2 = new lib.location_1_1_img();
	this.instance_2.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Au1O2IAA9rIdrAAIAAdrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, new cjs.Rectangle(-95,-95,209.5,204.5)];


(lib.indicator_part_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// shadow
	this.instance = new lib.indicator_part_3_mc();
	this.instance.alpha = 0.5;
	this.instance.cache(-2,-2,364,36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A5mCgQhCAAgwgwQgugugBhCQABhAAugwQAwguBCgBIZbAAIALANIAMgNIZbAAQBCABAwAuQAuAwABBAQgBBCguAuQgwAwhCAAg");
	mask.setTransform(180,16);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(150.1,-39.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_part_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance_1 = new lib.indicator_part_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.hint_rub_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.animation_rubbing_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect, rect];


(lib.hint_rub_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		if(this.body_mc)
		{
			if(createjs.Touch.isSupported())
			{
				this.body_mc.gotoAndStop(1);
			}
			else
			{
				this.body_mc.gotoAndStop(0);
			}
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.hint_rub_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect];


(lib.closet3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.shoes_0 = new lib.shoes_0_mc();
	this.shoes_0.setTransform(-213,-200);

	this.bracelet_0 = new lib.bracelet_0_mc();
	this.bracelet_0.setTransform(0,70);

	this.jewelry_0 = new lib.jewelry_0_mc();
	this.jewelry_0.setTransform(60,-10);

	this.earrings_0 = new lib.earrings_0_mc();
	this.earrings_0.setTransform(-60,-10);

	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(0,-140);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-213,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shoes_0}]},3).to({state:[{t:this.headdress_0},{t:this.earrings_0},{t:this.jewelry_0},{t:this.bracelet_0}]},1).to({state:[{t:this.accessory_0}]},1).wait(1));

	// options
	this.dress_3 = new lib.dress_3_3_mc();
	this.dress_3.setTransform(90,-232);

	this.dress_2 = new lib.dress_2_3_mc();
	this.dress_2.setTransform(0,-232);

	this.dress_1 = new lib.dress_1_3_mc();
	this.dress_1.setTransform(-90,-232);

	this.dress_5 = new lib.dress_5_3_mc();
	this.dress_5.setTransform(-90,-232);

	this.dress_4 = new lib.dress_4_3_mc();
	this.dress_4.setTransform(0,-232);

	this.dress_6 = new lib.dress_6_3_mc();
	this.dress_6.setTransform(90,-232);

	this.dress_8 = new lib.dress_8_3_mc();
	this.dress_8.setTransform(60,-232);

	this.dress_7 = new lib.dress_7_3_mc();
	this.dress_7.setTransform(-60,-232);

	this.shoes_4 = new lib.shoes_4_3_mc();
	this.shoes_4.setTransform(-60,99);

	this.shoes_3 = new lib.shoes_3_3_mc();
	this.shoes_3.setTransform(-60,-87);

	this.shoes_2 = new lib.shoes_2_3_mc();
	this.shoes_2.setTransform(60,-84);

	this.shoes_1 = new lib.shoes_1_3_mc();
	this.shoes_1.setTransform(60,96);

	this.bracelet_1 = new lib.bracelet_1_3_mc();
	this.bracelet_1.setTransform(0,113);

	this.earrings_1 = new lib.earrings_1_3_mc();
	this.earrings_1.setTransform(-60,-3);

	this.jewelry_1 = new lib.jewelry_1_3_mc();
	this.jewelry_1.setTransform(61,6);

	this.headdress_2 = new lib.headdress_2_3_mc();
	this.headdress_2.setTransform(60,-82);

	this.headdress_1 = new lib.headdress_1_3_mc();
	this.headdress_1.setTransform(-60,-92);

	this.accessory_3 = new lib.accessory_3_3_mc();
	this.accessory_3.setTransform(0,67);

	this.accessory_2 = new lib.accessory_2_3_mc();
	this.accessory_2.setTransform(55,-112);

	this.accessory_1 = new lib.accessory_1_3_mc();
	this.accessory_1.setTransform(-55,-120);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress_1},{t:this.dress_2},{t:this.dress_3}]}).to({state:[{t:this.dress_6},{t:this.dress_4},{t:this.dress_5}]},1).to({state:[{t:this.dress_7},{t:this.dress_8}]},1).to({state:[{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4}]},1).to({state:[{t:this.headdress_1},{t:this.headdress_2},{t:this.jewelry_1},{t:this.earrings_1},{t:this.bracelet_1}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_3}]},1).wait(1));

	// decor
	this.instance = new lib.stick_mc();
	this.instance.setTransform(0,-220);

	this.instance_1 = new lib.shelf_mc();
	this.instance_1.setTransform(0,-60);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{y:-220}}]}).to({state:[{t:this.instance,p:{y:-220}}]},1).to({state:[{t:this.instance,p:{y:-220}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1}]},1).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance,p:{y:-10}}]},1).to({state:[{t:this.instance_2},{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-236.7,560,485.2);
p.frameBounds = [rect, new cjs.Rectangle(-280,-237.7,560,493.1), new cjs.Rectangle(-280,-235.7,560,482.2), new cjs.Rectangle(-280,-216,560,366), new cjs.Rectangle(-280,-156,560,309), new cjs.Rectangle(-280,-216,560,366)];


(lib.closet2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.shoes_0 = new lib.shoes_0_mc();
	this.shoes_0.setTransform(-213,-200);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-213,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shoes_0}]},3).to({state:[{t:this.accessory_0}]},1).wait(1));

	// options
	this.dress_3 = new lib.dress_3_2_mc();
	this.dress_3.setTransform(100,-232);

	this.dress_2 = new lib.dress_2_2_mc();
	this.dress_2.setTransform(0,-232);

	this.dress_1 = new lib.dress_1_2_mc();
	this.dress_1.setTransform(-100,-232);

	this.dress_6 = new lib.dress_6_2_mc();
	this.dress_6.setTransform(100,-232);

	this.dress_5 = new lib.dress_5_2_mc();
	this.dress_5.setTransform(0,-232);

	this.dress_4 = new lib.dress_4_2_mc();
	this.dress_4.setTransform(-100,-232);

	this.top_3 = new lib.top_3_2_mc();
	this.top_3.setTransform(100,-231.3,1,1,0,0,0,0,0.7);

	this.top_2 = new lib.top_2_2_mc();
	this.top_2.setTransform(0,-224.1,1,1,0,0,0,0,7.9);

	this.top_1 = new lib.top_1_2_mc();
	this.top_1.setTransform(-100,-213.8,1,1,0,0,0,0,18.2);

	this.bottom_3 = new lib.bottom_3_2_mc();
	this.bottom_3.setTransform(90,-61.8,1,1,0,0,0,0,20.2);

	this.bottom_2 = new lib.bottom_2_2_mc();
	this.bottom_2.setTransform(0,-82);

	this.bottom_1 = new lib.bottom_1_2_mc();
	this.bottom_1.setTransform(-90,-80.3,1,1,0,0,0,0,1.7);

	this.shoes_3 = new lib.shoes_3_2_mc();
	this.shoes_3.setTransform(-65,-88);

	this.shoes_2 = new lib.shoes_2_2_mc();
	this.shoes_2.setTransform(65,-86);

	this.shoes_1 = new lib.shoes_1_2_mc();
	this.shoes_1.setTransform(0,91);

	this.accessory_2 = new lib.accessory_2_2_mc();
	this.accessory_2.setTransform(0,100);

	this.accessory_1 = new lib.accessory_1_2_mc();
	this.accessory_1.setTransform(0,-70);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress_1},{t:this.dress_2},{t:this.dress_3}]}).to({state:[{t:this.dress_4},{t:this.dress_5},{t:this.dress_6}]},1).to({state:[{t:this.bottom_1},{t:this.bottom_2},{t:this.bottom_3},{t:this.top_1},{t:this.top_2},{t:this.top_3}]},1).to({state:[{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2}]},1).wait(1));

	// decor
	this.instance = new lib.stick_mc();
	this.instance.setTransform(0,-220);

	this.instance_1 = new lib.stick_mc();
	this.instance_1.setTransform(0,-220);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,-60);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{y:-220}}]}).to({state:[{t:this.instance,p:{y:-220}}]},1).to({state:[{t:this.instance_1},{t:this.instance,p:{y:-70}}]},1).to({state:[{t:this.instance_3,p:{y:120}},{t:this.instance_2}]},1).to({state:[{t:this.instance_3,p:{y:110}},{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-237.1,560,448.5);
p.frameBounds = [rect, new cjs.Rectangle(-280,-279.9,560,488.5), new cjs.Rectangle(-280,-277.5,560,535.9), rect=new cjs.Rectangle(-280,-216,560,366), rect];


(lib.closet1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(-213,-200);

	this.shoes_0 = new lib.shoes_0_mc();
	this.shoes_0.setTransform(-213,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.accessory_0}]},2).to({state:[{t:this.shoes_0}]},1).wait(1));

	// options
	this.top_6 = new lib.top_6_mc();
	this.top_6.setTransform(100,-232);

	this.top_2 = new lib.top_2_mc();
	this.top_2.setTransform(0,-232);

	this.top_1 = new lib.top_1_mc();
	this.top_1.setTransform(-100,-232);

	this.bottom_6 = new lib.bottom_6_mc();
	this.bottom_6.setTransform(90,-82);

	this.bottom_1 = new lib.bottom_1_mc();
	this.bottom_1.setTransform(0,-82);

	this.bottom_2 = new lib.bottom_2_mc();
	this.bottom_2.setTransform(-90,-82);

	this.top_3 = new lib.top_3_mc();
	this.top_3.setTransform(100,-232);

	this.top_5 = new lib.top_5_mc();
	this.top_5.setTransform(0,-232);

	this.top_4 = new lib.top_4_mc();
	this.top_4.setTransform(-100,-232);

	this.bottom_3 = new lib.bottom_3_mc();
	this.bottom_3.setTransform(90,-82);

	this.bottom_5 = new lib.bottom_5_mc();
	this.bottom_5.setTransform(0,-82);

	this.bottom_4 = new lib.bottom_4_mc();
	this.bottom_4.setTransform(-90,-82);

	this.accessory_3 = new lib.accessory_3_mc();
	this.accessory_3.setTransform(0,96);

	this.accessory_2 = new lib.accessory_2_mc();
	this.accessory_2.setTransform(65,-85);

	this.accessory_1 = new lib.accessory_1_mc();
	this.accessory_1.setTransform(-60,-65);

	this.shoes_4 = new lib.shoes_4_mc();
	this.shoes_4.setTransform(-60,91);

	this.shoes_3 = new lib.shoes_3_mc();
	this.shoes_3.setTransform(-60,-88);

	this.shoes_2 = new lib.shoes_2_mc();
	this.shoes_2.setTransform(60,-88);

	this.shoes_1 = new lib.shoes_1_mc();
	this.shoes_1.setTransform(60,94);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bottom_2},{t:this.bottom_1},{t:this.bottom_6},{t:this.top_1},{t:this.top_2},{t:this.top_6}]}).to({state:[{t:this.bottom_4},{t:this.bottom_5},{t:this.bottom_3},{t:this.top_4},{t:this.top_5},{t:this.top_3}]},1).to({state:[{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_3}]},1).to({state:[{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4}]},1).wait(1));

	// decor
	this.instance = new lib.stick_mc();
	this.instance.setTransform(0,-70);

	this.instance_1 = new lib.stick_mc();
	this.instance_1.setTransform(0,-220);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,-60);

	this.instance_3 = new lib.shelf_mc();
	this.instance_3.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_3},{t:this.instance_2}]},1).to({state:[{t:this.instance_3},{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-237.3,560,483.1);
p.frameBounds = [rect, new cjs.Rectangle(-280,-237.2,560,479), rect=new cjs.Rectangle(-280,-216,560,366), rect];


(lib.bodyDressupPanel_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_3
	this.hero_3 = new lib.closet3();

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-236.7,560,485.2);
p.frameBounds = [rect];


(lib.bodyDressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.closet2();

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-237.1,560,448.5);
p.frameBounds = [rect];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet1();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-237.3,560,483.1);
p.frameBounds = [rect];


(lib.arrow_44_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_43_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_42_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_41_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_40_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_39_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_38_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_37_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_36_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_35_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_34_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_33_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_32_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_31_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_30_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_29_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_28_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_27_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_26_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_25_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_24_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_23_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_22_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_21_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_19_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();
	this.body_mc.setTransform(-0.3,0.3,1,1,0,0,0,-0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-178.5,-177.5,278.5,357.5);
p.frameBounds = [rect];


(lib.arrow_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();
	this.body_mc.setTransform(-1,-0.5,1,1,0,0,0,-1,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-152.2,-185,300,325);
p.frameBounds = [rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_1_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1400,0,1200,600);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_1_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.prev_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(0,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-120,200,180);
p.frameBounds = [rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(0,0,0.909,0.909,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90.9,-109,181.8,163.6);
p.frameBounds = [rect];


(lib.next_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-120,200,180);
p.frameBounds = [rect];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90.9,-109,181.8,163.6);
p.frameBounds = [rect];


(lib.next_2_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_2_2_mc();

	this.instance_1 = new lib.next_1_2_mc();

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AyuHzIAAvmMAldAAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.958,scaleY:0.958,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-50,240,100);
p.frameBounds = [rect, rect, new cjs.Rectangle(-115,-47.9,230,95.8), new cjs.Rectangle(-120,-50,240,100)];


(lib.moreGames_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_2_mc();

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Ap7J8QkIkIAAl0QAAlzEIkIQEIkIFzAAQF0AAEIEIQEIEIAAFzQAAF0kIEIQkIEIl0AAQlzAAkIkIg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.shape}]},3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.1,-49.8,146.4,99.8);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-90,-90,180,180)];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(-82.9,0,0.553,0.553,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.58,scaleY:0.58,x:-86.8},0).wait(1).to({scaleX:0.55,scaleY:0.55,x:-82.9,alpha:0.801},0).wait(1).to({scaleX:0.58,scaleY:0.58,x:-86.8,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270.7,-140.3,375.8,280.6);
p.frameBounds = [rect, new cjs.Rectangle(-283.6,-146.9,393.6,293.9), new cjs.Rectangle(-270.7,-140.3,375.8,280.6), new cjs.Rectangle(-283.6,-146.9,393.6,293.9)];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.play_mc = new lib.preloader_13_mc();
	this.play_mc.setTransform(400,460);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_8_mc();
	this.indicator_mc.setTransform(400,460);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// animation
	this.animation_mc = new lib.preloader_20_mc();
	this.animation_mc.setTransform(400,250);

	this.timeline.addTween(cjs.Tween.get(this.animation_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_17_mc();
	this.bg_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,601.4);
p.frameBounds = [rect];


(lib.OrientationLockScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.orientation_lock_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-10,1200,620);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(680,425);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(680,520,0.87,0.869);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.credits_btn},{t:this.instruction_btn},{t:this._moreGames_btn},{t:this.play_btn},{t:this.moreGames_btn},{t:this.sound_mc},{t:this.fullScreen_mc}]}).wait(1));

	// title
	this.instance = new lib.title_mc();
	this.instance.setTransform(330,440);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.shadow_decor_mc();
	this.instance_1.setTransform(400,500,1,1,0,0,0,600,100);
	this.instance_1.alpha = 0.398;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// heroes
	this.instance_2 = new lib.heroes_0_mc();
	this.instance_2.setTransform(1.4,0,1,1,0,0,0,1.4,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bg
	this.instance_3 = new lib.background_5_img();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-76.9,1200,1026.8);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400,-200);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,-100);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(400,1000);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.playAgain_btn = new lib.play_again_btn();
	this.playAgain_btn.setTransform(120,540);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.play_again_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(680,540);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.freeGames_mc = new lib.free_games_mc();
	this.freeGames_mc.setTransform(300,620);

	this.prev_mc = new lib.prev_nav_mc();
	this.prev_mc.setTransform(350,540);

	this.next_mc = new lib.next_nav_mc();
	this.next_mc.setTransform(450,540);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100.2,50.1,0.905,0.904,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.next_mc},{t:this.prev_mc},{t:this.freeGames_mc},{t:this.photo_btn},{t:this.playAgain_btn},{t:this.moreGames_btn},{t:this.facebook_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.next_btn}]}).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(600,-300);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(200,-300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.shadow_decor_mc();
	this.instance.setTransform(400,500,1,1,0,0,0,600,100);
	this.instance.alpha = 0.199;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-490,1200,1520);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// location_6
	this.location_6 = new lib.location_6_mc();
	this.location_6.setTransform(200,100);
	this.location_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_6).wait(44).to({regY:0.1,scaleX:0.53,scaleY:0.53,y:100.1},0).to({regX:0.1,regY:0.2,scaleX:1.11,scaleY:1.11,x:200.1,y:100.2,alpha:0.801},12).to({regX:0,regY:0,scaleX:1,scaleY:1,x:200,y:100,alpha:1},3).wait(1));

	// location_5
	this.location_5 = new lib.location_5_mc();
	this.location_5.setTransform(200,-100);
	this.location_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_5).wait(39).to({regY:-0.1,scaleX:0.53,scaleY:0.53},0).to({regX:0.1,regY:-0.3,scaleX:1.11,scaleY:1.11,x:200.1,y:-100.3,alpha:0.801},12).to({regX:0,regY:0,scaleX:1,scaleY:1,x:200,y:-100,alpha:1},3).wait(6));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(0,100);
	this.location_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(34).to({regY:0.1,scaleX:0.53,scaleY:0.53,y:100.1},0).to({regY:0.2,scaleX:1.11,scaleY:1.11,y:100.2,alpha:0.801},12).to({regY:0,scaleX:1,scaleY:1,y:100,alpha:1},3).wait(11));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(0,-100);
	this.location_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(29).to({regY:-0.1,scaleX:0.53,scaleY:0.53},0).to({regY:-0.2,scaleX:1.11,scaleY:1.11,y:-100.2,alpha:0.801},12).to({regY:0,scaleX:1,scaleY:1,y:-100,alpha:1},3).wait(16));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(-200,100);
	this.location_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(24).to({regY:0.1,scaleX:0.53,scaleY:0.53,y:100.1},0).to({regX:-0.1,regY:0.2,scaleX:1.11,scaleY:1.11,x:-200.1,y:100.2,alpha:0.801},12).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-200,y:100,alpha:1},3).wait(21));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-200,-100);
	this.location_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(19).to({regY:-0.1,scaleX:0.53,scaleY:0.53},0).to({regX:-0.1,regY:-0.2,scaleX:1.11,scaleY:1.11,x:-200.1,y:-100.2,alpha:0.801},12).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-200,y:-100,alpha:1},3).wait(26));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-295,-195,590,390);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-272.9,-195,568,390), new cjs.Rectangle(-277.5,-195,572.6,390), new cjs.Rectangle(-282.1,-195,577.2,390), new cjs.Rectangle(-286.7,-195,581.7,390), new cjs.Rectangle(-291.3,-195,586.3,390), new cjs.Rectangle(-295.9,-195.9,591,390.9), new cjs.Rectangle(-300.5,-200.5,595.5,395.5), new cjs.Rectangle(-305,-205,600,400), new cjs.Rectangle(-301.6,-201.6,596.6,396.6), new cjs.Rectangle(-298.3,-198.2,593.3,393.3), new cjs.Rectangle(-295.9,-195,591,391), new cjs.Rectangle(-300.5,-195,595.5,395.5), new cjs.Rectangle(-305,-195,600,400), new cjs.Rectangle(-301.6,-195,596.6,396.6), new cjs.Rectangle(-298.3,-195,593.3,393.3), new cjs.Rectangle(-295,-195.9,590,390.9), new cjs.Rectangle(-295,-200.5,590,395.5), new cjs.Rectangle(-295,-205,590,400), new cjs.Rectangle(-295,-201.6,590,396.6), new cjs.Rectangle(-295,-198.2,590,393.3), new cjs.Rectangle(-295,-195,568,391), new cjs.Rectangle(-295,-195,572.6,395.5), new cjs.Rectangle(-295,-195,577.2,400), new cjs.Rectangle(-295,-195,581.7,396.6), new cjs.Rectangle(-295,-195,586.4,393.3), new cjs.Rectangle(-295,-196,591,391), new cjs.Rectangle(-295,-200.6,595.5,395.6), new cjs.Rectangle(-295,-205,600,400), new cjs.Rectangle(-295,-201.5,596.6,396.6), new cjs.Rectangle(-295,-198.2,593.3,393.2), new cjs.Rectangle(-295,-195,591,391), new cjs.Rectangle(-295,-195,595.5,395.5), new cjs.Rectangle(-295,-195,600,400), new cjs.Rectangle(-295,-195,596.6,396.6), new cjs.Rectangle(-295,-195,593.3,393.3), new cjs.Rectangle(-295,-195,590,390)];


(lib.indicator_part_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_part_1_mc();
	this.indicator_mc.setTransform(-180,-16);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_6_mc();
	this.instance.cache(-202,-32,404,64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-68,400,98);
p.frameBounds = [rect];


(lib.dressupPanel_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-400);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(200,-20);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-200,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_1}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290.9,-450,581.8,740);
p.frameBounds = [rect];


(lib.dressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-400);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(200,-20);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-200,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_1}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290.9,-450,581.8,740);
p.frameBounds = [rect];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-400);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(200,-20);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(-200,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_1}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290.9,-450,581.8,740);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,-50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.moreGames_btn}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,280);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.shadow_decor_mc();
	this.instance.setTransform(400,500,1,1,0,0,0,600,100);
	this.instance.alpha = 0.199;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-176.9,1200,1126.8);
p.frameBounds = [rect];


(lib.quest_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// objects
	this.hero_3 = new lib.zen3();
	this.hero_3.setTransform(210.5,285.4,1,1,0,0,0,80.5,277.4);

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_6_mc();
	this.dressupPanel_1_mc.setTransform(550,310);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(72.3,-261.3,768.6,864);
p.frameBounds = [rect];


(lib.quest_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(441,-65);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(707,360,1,1,12.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:12.9,x:707,y:360,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:441,y:-65}}]}).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:190,y:363,skewX:-45,skewY:135}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:-45,x:320,y:322,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:520,y:325,skewX:45,skewY:-135}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:125,y:305,skewX:-45,skewY:135}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:125,y:305,skewX:-45,skewY:135}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:662,y:365,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:20.5,x:626,y:373,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:19.7,x:575,y:387,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_30_mc();
	this.object_2.setTransform(538.5,318.2,1,1,0,90,-90,1.8,1.5);

	this.object_3 = new lib.arrow_31_mc();
	this.object_3.setTransform(321.5,318.2,1,1,-90,0,0,1.8,1.5);

	this.object_4 = new lib.arrow_32_mc();
	this.object_4.setTransform(420.8,320.3,1,1,0,0,0,0.8,0.3);

	this.object_5 = new lib.arrow_33_mc();
	this.object_5.setTransform(331.5,298.2,1,1,-90,0,0,1.8,1.5);

	this.object_6 = new lib.arrow_34_mc();
	this.object_6.setTransform(416.5,298.2,1,1,-90,0,0,1.8,1.5);

	this.object_7 = new lib.arrow_35_mc();
	this.object_7.setTransform(528.5,303.2,1,1,0,90,-90,1.8,1.5);

	this.object_8 = new lib.arrow_36_mc();
	this.object_8.setTransform(420.8,315.3,1,1,0,0,0,0.8,0.3);

	this.object_9 = new lib.arrow_37_mc();
	this.object_9.setTransform(418.2,358.5,1,1,180,0,0,1.8,1.5);

	this.object_14 = new lib.arrow_38_mc();
	this.object_14.setTransform(421.8,203.5,1,1,0,180,0,1.8,1.5);

	this.object_16 = new lib.arrow_39_mc();
	this.object_16.setTransform(421.8,246.5,1,1,0,0,0,1.8,1.5);

	this.object_18 = new lib.arrow_40_mc();
	this.object_18.setTransform(368.9,259,0.667,0.667,180,0,0,1.7,1.5);

	this.object_19 = new lib.arrow_41_mc();
	this.object_19.setTransform(471.2,259,0.667,0.667,0,180,0,1.8,1.5);

	this.object_21 = new lib.arrow_42_mc();
	this.object_21.setTransform(462.3,249.8,1,1,-45,0,0,1.8,1.5);

	this.object_22 = new lib.arrow_43_mc();
	this.object_22.setTransform(367.7,249.8,1,1,0,45,-135,1.8,1.5);

	this.object_24 = new lib.arrow_44_mc();
	this.object_24.setTransform(419.5,336.9,0.718,0.718,180,0,0,0.8,0.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).to({state:[{t:this.object_14}]},4).to({state:[]},1).to({state:[{t:this.object_16}]},1).to({state:[]},1).to({state:[{t:this.object_18}]},1).to({state:[{t:this.object_19}]},1).to({state:[]},1).to({state:[{t:this.object_21}]},1).to({state:[{t:this.object_22}]},1).to({state:[]},1).to({state:[{t:this.object_24}]},1).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_3_mc();
	this.object_1.setTransform(790,347);

	this.object_10 = new lib.object_10_3_mc();
	this.object_10.setTransform(121,430);

	this.object_11 = new lib.object_11_3_mc();
	this.object_11.setTransform(365,290);

	this.object_12 = new lib.object_12_3_mc();
	this.object_12.setTransform(480,290);

	this.object_13 = new lib.object_13_3_mc();
	this.object_13.setTransform(84,350);

	this.object_15 = new lib.object_15_3_mc();
	this.object_15.setTransform(82,350);

	this.object_17 = new lib.object_17_3_mc();
	this.object_17.setTransform(727,350);

	this.object_20 = new lib.object_20_3_mc();
	this.object_20.setTransform(687,377);

	this.object_23 = new lib.object_23_3_mc();
	this.object_23.setTransform(647,392);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_10}]},8).to({state:[{t:this.object_11}]},1).to({state:[{t:this.object_12}]},1).to({state:[{t:this.object_13}]},1).to({state:[]},1).to({state:[{t:this.object_15}]},1).to({state:[]},1).to({state:[{t:this.object_17}]},1).to({state:[]},1).to({state:[{t:this.object_20}]},2).to({state:[]},1).to({state:[{t:this.object_23}]},2).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.anim3_2();
	this.subject_1.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_2 = new lib.anim3_3();
	this.subject_2.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_3 = new lib.anim3_4();
	this.subject_3.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_4 = new lib.anim3_5();
	this.subject_4.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_5 = new lib.anim3_6();
	this.subject_5.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_6 = new lib.anim3_7();
	this.subject_6.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_7 = new lib.anim3_8();
	this.subject_7.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_8 = new lib.anim3_9();
	this.subject_8.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_9 = new lib.anim3_10();
	this.subject_9.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_10 = new lib.anim3_11();
	this.subject_10.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_11 = new lib.anim3_12();
	this.subject_11.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_12 = new lib.anim3_13();
	this.subject_12.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_13 = new lib.anim3_14();
	this.subject_13.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_14 = new lib.anim3_15();
	this.subject_14.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_15 = new lib.anim3_16();
	this.subject_15.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_16 = new lib.anim3_17();
	this.subject_16.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_17 = new lib.anim3_18();
	this.subject_17.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_18 = new lib.anim3_19();
	this.subject_18.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_19 = new lib.anim3_20();
	this.subject_19.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_20 = new lib.anim3_21();
	this.subject_20.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_21 = new lib.anim3_22();
	this.subject_21.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_22 = new lib.anim3_23();
	this.subject_22.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_23 = new lib.anim3_24();
	this.subject_23.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_24 = new lib.anim3_25();
	this.subject_24.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.subject_23}]},1).to({state:[{t:this.subject_24}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,-261.3,862.6,1086.5);
p.frameBounds = [rect, new cjs.Rectangle(-24.2,-261.3,843.5,894.2), new cjs.Rectangle(-24.2,-261.3,843.5,893.6), new cjs.Rectangle(-24.2,-261.3,843.5,892.9), rect=new cjs.Rectangle(-24.2,-261.3,843.5,878.5), rect, rect=new cjs.Rectangle(-24.2,-261.3,843.5,873.3), rect, new cjs.Rectangle(-24.2,-261.3,843.5,873.4), new cjs.Rectangle(-24.2,-261.3,843.5,1025.5), rect=new cjs.Rectangle(-24.2,-261.3,843.5,893.3), rect, new cjs.Rectangle(-26,-261.3,845.3,1178.8), new cjs.Rectangle(-24.2,-261.3,843.5,893.3), new cjs.Rectangle(-28,-261.3,847.3,1178.8), new cjs.Rectangle(-19.5,-261.3,838.8,893.3), new cjs.Rectangle(-19.5,-261.3,838.8,905.5), rect=new cjs.Rectangle(-19.5,-261.3,838.8,893.3), rect, new cjs.Rectangle(-19.5,-261.3,838.8,1071.3), rect=new cjs.Rectangle(-19.5,-261.3,838.8,893.3), rect, new cjs.Rectangle(-19.5,-261.3,838.8,938.1), new cjs.Rectangle(138.8,-261.3,495.5,893.3)];


(lib.quest_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// objects
	this.hero_2 = new lib.zen2();
	this.hero_2.setTransform(203.1,306.3,1,1,0,0,0,113.1,281.3);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_4_mc();
	this.dressupPanel_1_mc.setTransform(550,310);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(90,-261.3,750.9,862.8);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]}).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:13.5,x:672,y:382,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,x:597,y:370,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:447,y:-70}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:193,y:355,skewX:-45,skewY:135}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:-45,x:320,y:320,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:517,y:320,skewX:45,skewY:-135}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:165,y:305,skewX:-45,skewY:135}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:705,y:355,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:16,x:630,y:340,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0}},{t:this.pointer_2,p:{x:450,y:-60}}]},1).wait(1));

	// arrows
	this.object_1 = new lib.arrow_14_mc();
	this.object_1.setTransform(420.8,275.3,1,1,0,0,0,0.8,0.3);

	this.object_2 = new lib.arrow_15_mc();
	this.object_2.setTransform(419.2,184.7,1,1,180,0,0,0.8,0.3);

	this.object_3 = new lib.arrow_16_mc();
	this.object_3.setTransform(560.2,282.7,1,1,0,135,-45,1.8,1.5);

	this.object_4 = new lib.arrow_17_mc();
	this.object_4.setTransform(289.8,282.7,1,1,-135,0,0,1.8,1.5);

	this.object_5 = new lib.arrow_18_mc();
	this.object_5.setTransform(425.3,299.2,1,1,-90,0,0,0.8,0.3);

	this.object_6 = new lib.arrow_19_mc();
	this.object_6.setTransform(432.3,370.2,1,1,0,-135,45,1.8,1.5);

	this.object_7 = new lib.arrow_20_mc();
	this.object_7.setTransform(425.8,285.3,1,1,0,0,0,0.8,0.3);

	this.object_9 = new lib.arrow_21_mc();
	this.object_9.setTransform(577.7,333.2,1,1,135,0,0,1.8,1.5);

	this.object_10 = new lib.arrow_22_mc();
	this.object_10.setTransform(299.9,347.8,1,1,-135,0,0,1.7,1.5);

	this.object_12 = new lib.arrow_23_mc();
	this.object_12.setTransform(419.7,279.4,1,1,-135,0,0,0.7,0.2);

	this.object_17 = new lib.arrow_24_mc();
	this.object_17.setTransform(361.8,261.5,1,1,0,0,0,1.8,1.5);

	this.object_18 = new lib.arrow_25_mc();
	this.object_18.setTransform(481.8,261.5,1,1,0,0,0,1.8,1.5);

	this.object_20 = new lib.arrow_26_mc();
	this.object_20.setTransform(421.6,351.3,0.867,0.867,0,0,0,1.8,1.5);

	this.object_21 = new lib.arrow_27_mc();
	this.object_21.setTransform(421.2,349,0.667,0.667,0,180,0,1.7,1.5);

	this.object_23 = new lib.arrow_28_mc();
	this.object_23.setTransform(472.3,239.9,1,1,-45,0,0,1.7,1.5);

	this.object_24 = new lib.arrow_29_mc();
	this.object_24.setTransform(367.8,239.9,1,1,0,45,-135,1.7,1.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[]},1).to({state:[{t:this.object_12}]},1).to({state:[]},1).to({state:[{t:this.object_17}]},4).to({state:[{t:this.object_18}]},1).to({state:[]},1).to({state:[{t:this.object_20}]},1).to({state:[{t:this.object_21}]},1).to({state:[]},1).to({state:[{t:this.object_23}]},1).to({state:[{t:this.object_24}]},1).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).wait(1));

	// objects
	this.object_8 = new lib.object_8_2_mc();
	this.object_8.setTransform(734,381);

	this.object_11 = new lib.object_11_2_mc();
	this.object_11.setTransform(644,420);

	this.object_13 = new lib.object_13_2_mc();
	this.object_13.setTransform(125,430);

	this.object_14 = new lib.object_14_2_mc();
	this.object_14.setTransform(365,300);

	this.object_15 = new lib.object_15_2_mc();
	this.object_15.setTransform(485,300);

	this.object_16 = new lib.object_16_2_mc();
	this.object_16.setTransform(84,350);

	this.object_19 = new lib.object_19_2_mc();
	this.object_19.setTransform(770,350);

	this.object_22 = new lib.object_22_2_mc();
	this.object_22.setTransform(696,335);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_8}]},7).to({state:[]},1).to({state:[{t:this.object_11}]},2).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.object_14}]},1).to({state:[{t:this.object_15}]},1).to({state:[{t:this.object_16}]},1).to({state:[]},1).to({state:[{t:this.object_19}]},2).to({state:[]},1).to({state:[{t:this.object_22}]},2).to({state:[]},1).wait(2));

	// objects
	this.subject_1 = new lib.anim2_01();
	this.subject_1.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_2 = new lib.anim2_1();
	this.subject_2.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_3 = new lib.anim2_2();
	this.subject_3.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_4 = new lib.anim2_3();
	this.subject_4.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_5 = new lib.anim2_4();
	this.subject_5.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_6 = new lib.anim2_5();
	this.subject_6.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_7 = new lib.anim2_6();
	this.subject_7.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_8 = new lib.anim2_7();
	this.subject_8.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_9 = new lib.anim2_8();
	this.subject_9.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_10 = new lib.anim2_9();
	this.subject_10.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_11 = new lib.anim2_10();
	this.subject_11.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_12 = new lib.anim2_11();
	this.subject_12.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_13 = new lib.anim2_12();
	this.subject_13.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_14 = new lib.anim2_13();
	this.subject_14.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_15 = new lib.anim2_14();
	this.subject_15.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_16 = new lib.anim2_15();
	this.subject_16.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_17 = new lib.anim2_16();
	this.subject_17.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_18 = new lib.anim2_17();
	this.subject_18.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_19 = new lib.anim2_18();
	this.subject_19.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_20 = new lib.anim2_19();
	this.subject_20.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_21 = new lib.anim2_20();
	this.subject_21.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_22 = new lib.anim2_21();
	this.subject_22.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_23 = new lib.anim2_22();
	this.subject_23.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_24 = new lib.anim2_23();
	this.subject_24.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.subject_23}]},1).to({state:[{t:this.subject_24}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.2,-261.3,843.5,873.3);
p.frameBounds = [rect, rect, rect=new cjs.Rectangle(-24.2,-261.3,843.5,888.5), rect, rect=new cjs.Rectangle(-24.2,-261.3,843.5,981.2), rect, new cjs.Rectangle(-24.2,-261.3,843.5,902.5), rect=new cjs.Rectangle(-24.2,-261.3,843.5,1023.2), rect, rect, new cjs.Rectangle(-24.2,-261.3,843.5,1100.6), new cjs.Rectangle(-24.2,-261.3,843.5,1023.2), new cjs.Rectangle(-24.2,-261.3,843.5,1025.5), rect=new cjs.Rectangle(-24.2,-261.3,843.5,1023.2), rect, new cjs.Rectangle(-26,-261.3,845.3,1178.8), rect=new cjs.Rectangle(-19.5,-261.3,838.8,1023.2), rect, rect, rect, rect, new cjs.Rectangle(-19.5,-261.3,838.8,1071.3), new cjs.Rectangle(199.3,-261.3,453.2,1023.2), new cjs.Rectangle(187.6,-261.3,452.7,1023.2)];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// objects
	this.hero_1 = new lib.zen_sport();
	this.hero_1.setTransform(181.2,314.9,1,1,0,0,0,96.2,274.9);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_1_mc.setTransform(550,310);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(59.1,-261.3,781.9,861.4);
p.frameBounds = [rect];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(706,352,1,1,17.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{rotation:17.7,x:706,y:352,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:45,x:640,y:400,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:-45,x:388,y:225,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:160,y:377,skewX:-45,skewY:135,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:154.2,y:352.1,skewX:-17.3,skewY:162.7,regX:-0.1,regY:0.1}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:86,y:380,skewX:0,skewY:180,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{rotation:0,x:350,y:-60,skewX:0,skewY:0,regX:0,regY:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_1_mc();
	this.object_2.setTransform(354.8,192.3,1,1,0,-45,135,1.8,1.5);

	this.object_3 = new lib.arrow_2_mc();
	this.object_3.setTransform(495.1,182.4,1,1,45,0,0,1.8,1.6);

	this.object_4 = new lib.arrow_3_mc();
	this.object_4.setTransform(420.8,279.7,1,1,0,180,0,0.8,0.3);

	this.object_5 = new lib.arrow_4_mc();
	this.object_5.setTransform(419.9,222.4,1,1,0,-45,135,1.8,1.6);

	this.object_6 = new lib.arrow_5_mc();
	this.object_6.setTransform(480.1,222.4,1,1,45,0,0,1.8,1.6);

	this.object_7 = new lib.arrow_6_mc();
	this.object_7.setTransform(418.2,388.5,1,1,180,0,0,1.8,1.5);

	this.object_8 = new lib.arrow_7_mc();
	this.object_8.setTransform(497.7,325.2,1,1,135,0,0,1.8,1.5);

	this.object_9 = new lib.arrow_8_mc();
	this.object_9.setTransform(420.8,284.7,1,1,0,180,0,0.8,0.3);

	this.object_13 = new lib.arrow_9_mc();
	this.object_13.setTransform(419.2,284.7,1,1,180,0,0,0.8,0.3);

	this.object_15 = new lib.arrow_10_mc();
	this.object_15.setTransform(421.6,346.3,0.867,0.867,0,0,0,1.8,1.5);

	this.object_16 = new lib.arrow_11_mc();
	this.object_16.setTransform(421.3,353.9,0.733,0.733,0,180,0,1.8,1.5);

	this.object_18 = new lib.arrow_12_mc();
	this.object_18.setTransform(477.3,239.8,1,1,-45,0,0,1.8,1.5);

	this.object_19 = new lib.arrow_13_mc();
	this.object_19.setTransform(362.8,239.9,1,1,0,45,-135,1.7,1.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[{t:this.object_4}]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).to({state:[{t:this.object_13}]},3).to({state:[]},1).to({state:[{t:this.object_15}]},1).to({state:[{t:this.object_16}]},1).to({state:[]},1).to({state:[{t:this.object_18}]},1).to({state:[{t:this.object_19}]},1).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_mc();
	this.object_1.setTransform(762,311);

	this.object_10 = new lib.object_10_mc();
	this.object_10.setTransform(690,452);

	this.object_11 = new lib.object_11_mc();
	this.object_11.setTransform(420,180);

	this.object_12 = new lib.object_12_mc();
	this.object_12.setTransform(115,442);

	this.object_14 = new lib.object_14_mc();
	this.object_14.setTransform(79,360);

	this.object_17 = new lib.object_17_mc();
	this.object_17.setTransform(24,377);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_10}]},8).to({state:[{t:this.object_11}]},1).to({state:[{t:this.object_12}]},1).to({state:[]},1).to({state:[{t:this.object_14}]},1).to({state:[]},1).to({state:[{t:this.object_17}]},2).to({state:[]},1).wait(2));

	// objects
	this.subject_1 = new lib.anim1_2();
	this.subject_1.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_2 = new lib.anim1_3();
	this.subject_2.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_3 = new lib.anim1_4();
	this.subject_3.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_4 = new lib.anim1_5();
	this.subject_4.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_5 = new lib.anim1_6();
	this.subject_5.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_6 = new lib.anim1_7();
	this.subject_6.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_7 = new lib.anim1_8();
	this.subject_7.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_8 = new lib.anim1_9();
	this.subject_8.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_9 = new lib.anim1_10();
	this.subject_9.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_10 = new lib.anim1_11();
	this.subject_10.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_11 = new lib.anim1_12();
	this.subject_11.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_12 = new lib.anim1_13();
	this.subject_12.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_13 = new lib.anim1_14();
	this.subject_13.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_14 = new lib.anim1_15();
	this.subject_14.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_15 = new lib.anim1_16();
	this.subject_15.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_16 = new lib.anim1_17();
	this.subject_16.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_17 = new lib.anim1_18();
	this.subject_17.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_18 = new lib.anim1_19();
	this.subject_18.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.subject_19 = new lib.anim1_20();
	this.subject_19.setTransform(191.7,203.6,1,1,0,0,0,191.7,203.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19.5,-261.3,838.8,897);
p.frameBounds = [rect, rect, rect, rect, rect=new cjs.Rectangle(-19.5,-261.3,838.8,887.2), rect, rect, rect=new cjs.Rectangle(-19.5,-261.3,838.8,895.3), rect, rect=new cjs.Rectangle(-19.5,-261.3,838.8,873.3), rect, new cjs.Rectangle(-19.5,-261.3,838.8,1100.6), new cjs.Rectangle(-19.5,-261.3,838.8,873.3), new cjs.Rectangle(-19.5,-261.3,838.8,1037.2), rect=new cjs.Rectangle(-19.5,-261.3,838.8,873.3), rect, new cjs.Rectangle(-21,-261.3,840.3,873.3), new cjs.Rectangle(199.3,-261.3,458.2,864.5), new cjs.Rectangle(182.6,-261.3,457.7,864.5)];


(lib.LocationScreen_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(550,530);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.skip_btn},{t:this.next_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_6_mc();
	this.body_mc.setTransform(0.1,1,1,1,0,0,0,0.1,1);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_3_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1211.2);
p.frameBounds = [rect];


(lib.LocationScreen_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(670,550);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.skip_btn},{t:this.next_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_5_mc();
	this.body_mc.setTransform(-1.2,-1.6,1,1,0,0,0,-1.2,-1.6);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1211.2);
p.frameBounds = [rect];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(550,530);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.skip_btn},{t:this.next_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_4_mc();
	this.body_mc.setTransform(-1,-1,1,1,0,0,0,-1,-1);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_3_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1211.2);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(670,550);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.skip_btn},{t:this.next_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();
	this.body_mc.setTransform(0.8,-2.6,1,1,0,0,0,0.8,-2.6);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1211.2);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(550,530);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.skip_btn},{t:this.next_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(0.1,-1,1,1,0,0,0,0.1,-1);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_3_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1211.2);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690,40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(670,550);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.skip_btn},{t:this.next_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.moreGames_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();
	this.body_mc.setTransform(231.8,289.4,1,1,0,0,0,231.8,289.4);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1211.2);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.visible = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "32px 'Arial'", "#FF0000");
	this.text.lineHeight = 38;
	this.text.lineWidth = 123;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();
	this.instance.setTransform(-2,0.1,1,1,0,0,0,-2,0.1);

	this.instance_1 = new lib.CopyrightScreen();
	this.instance_1.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_2 = new lib.WelcomeScreen();
	this.instance_2.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.instance_3 = new lib.SelectionScreen();

	this.instance_4 = new lib.LocationScreen_1();
	this.instance_4.setTransform(-1,1,1,1,0,0,0,-1,1);

	this.instance_5 = new lib.LocationScreen_2();
	this.instance_5.setTransform(-400.9,-300,1,1,0,0,0,-400.9,-300);

	this.instance_6 = new lib.LocationScreen_3();
	this.instance_6.setTransform(0.1,-1,1,1,0,0,0,0.1,-1);

	this.instance_7 = new lib.LocationScreen_4();
	this.instance_7.setTransform(-399.9,-300,1,1,0,0,0,-399.9,-300);

	this.instance_8 = new lib.LocationScreen_5();
	this.instance_8.setTransform(-1,-1,1,1,0,0,0,-1,-1);

	this.body_mc = new lib.LocationScreen_6();
	this.body_mc.setTransform(-399.9,-300,1,1,0,0,0,-399.9,-300);

	this.redirect_mc = new lib.RedirectScreen();

	this.instance_9 = new lib.ResultScreen();

	this.instance_10 = new lib.InstructionScreen();
	this.instance_10.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_11 = new lib.TrackMove();
	this.instance_11.setTransform(361.4,68.4);

	this.instance_12 = new lib.Cursor();
	this.instance_12.setTransform(257.2,68.7);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(158.7,69.2);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(65.7,69.2);

	this.instance_13 = new lib.OrientationLockScreen();

	this.instance_14 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.body_mc}]},1).to({state:[{t:this.redirect_mc}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_12},{t:this.instance_11}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[]},1).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,127,39.8);
p.frameBounds = [rect, new cjs.Rectangle(-200,0,1200,601.4), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,-76.9,1200,1026.8), new cjs.Rectangle(-200,-176.9,1200,1126.8), rect=new cjs.Rectangle(-200,-261.3,1200,1211.2), rect, rect, rect, rect, rect, new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,-490,1200,1520), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(30.7,18.4,380.7,100), new cjs.Rectangle(-200,-10,1200,620), new cjs.Rectangle(-1400,0,1200,600), rect=null, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,127,39.8);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;