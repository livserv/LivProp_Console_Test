import{o as Fm,j as He,R as Rt,r as Sa,$ as _r,W as Vm}from"./AlertSnackbar-j0k0nPb2.js";import{H as Hh,J as jh,K as qm}from"./index-uQ_5pq2X.js";import{f as Wm,g as Gm,r as Hm,h as jm,M as Km,s as Zm}from"./svg-icons-D6DSKL_9.js";import{I as Xm}from"./env-DWkyVZs8.js";var Qm="2.0.10",Ef=500,Kh="user-agent",Ca="",Zh="?",Et={FUNCTION:"function",OBJECT:"object",STRING:"string",UNDEFINED:"undefined"},nr="browser",ai="cpu",Nr="device",zr="engine",pr="os",Aa="result",K="name",q="type",Q="vendor",Z="version",Ht="architecture",Dn="major",j="model",cs="console",Pe="mobile",at="tablet",Ot="smarttv",Lr="wearable",us="xr",Bn="embedded",Ym="fetcher",Jr="inapp",ru="brands",ra="formFactors",iu="fullVersionList",za="platform",au="platformVersion",gs="bitness",bi="sec-ch-ua",Jm=bi+"-full-version-list",eg=bi+"-arch",tg=bi+"-"+gs,rg=bi+"-form-factors",ig=bi+"-"+Pe,ag=bi+"-"+j,If=bi+"-"+za,ng=If+"-version",Cf=[ru,iu,Pe,j,za,au,Ht,ra,gs],ls="Amazon",Ta="Apple",Xh="ASUS",Qh="BlackBerry",Ji="Google",Bo="Huawei",Do="Lenovo",Yh="Honor",ds="LG",Po="Microsoft",Uo="Motorola",Jh="Nvidia",ef="OnePlus",Lo="OPPO",Sn="Samsung",tf="Sharp",Tn="Sony",No="Xiaomi",Fo="Zebra",rf="Chrome",af="Chromium",mi="Chromecast",hs="Edge",kn="Firefox",ka="Opera",Vo="Facebook",nf="Sogou",Ea="Mobile ",ea=" Browser",Xo="Windows",sg=typeof window!==Et.UNDEFINED,ar=sg&&window.navigator?window.navigator:void 0,ia=ar&&ar.userAgentData?ar.userAgentData:void 0,og=function(x,O){var R={},F=O;if(!ms(O)){F={};for(var Y in O)for(var J in O[Y])F[J]=O[Y][J].concat(F[J]?F[J]:[])}for(var P in x)R[P]=F[P]&&F[P].length%2===0?F[P].concat(x[P]):x[P];return R},ws=function(x){for(var O={},R=0;R<x.length;R++)O[x[R].toUpperCase()]=x[R];return O},Qo=function(x,O){if(typeof x===Et.OBJECT&&x.length>0){for(var R in x)if(wi(O)==wi(x[R]))return!0;return!1}return Oa(x)?wi(O)==wi(x):!1},ms=function(x,O){for(var R in x)return/^(browser|cpu|device|engine|os)$/.test(R)||(O?ms(x[R]):!1)},Oa=function(x){return typeof x===Et.STRING},qo=function(x){if(x){for(var O=[],R=Ia(x).split(","),F=0;F<R.length;F++)if(R[F].indexOf(";")>-1){var Y=Un(R[F]).split(";v=");O[F]={brand:Y[0],version:Y[1]}}else O[F]=Un(R[F]);return O}},wi=function(x){return Oa(x)?x.toLowerCase():x},Yo=function(x){return Oa(x)?Pn(/[^\d\.]/g,x).split(".")[0]:void 0},Ia=function(x){return Oa(x)?Un(Pn(/\\?\"/g,x),Ef):void 0},ii=function(x){for(var O in x)if(x.hasOwnProperty(O)){var R=x[O];typeof R==Et.OBJECT&&R.length==2?this[R[0]]=R[1]:this[R]=void 0}return this},Pn=function(x,O){return Oa(O)?O.replace(x,Ca):O},Un=function(x,O){return x=Pn(/^\s\s*/,String(x)),typeof O===Et.UNDEFINED?x:x.substring(0,O)},Jo=function(x,O){if(!(!x||!O))for(var R=0,F,Y,J,P,V,S;R<O.length&&!V;){var H=O[R],N=O[R+1];for(F=Y=0;F<H.length&&!V&&H[F];)if(V=H[F++].exec(x),V)for(J=0;J<N.length;J++)S=V[++Y],P=N[J],typeof P===Et.OBJECT&&P.length>0?P.length===2?typeof P[1]==Et.FUNCTION?this[P[0]]=P[1].call(this,S):this[P[0]]=P[1]:P.length>=3&&(typeof P[1]===Et.FUNCTION&&!(P[1].exec&&P[1].test)?P.length>3?this[P[0]]=S?P[1].apply(this,P.slice(2)):void 0:this[P[0]]=S?P[1].call(this,S,P[2]):void 0:P.length==3?this[P[0]]=S?S.replace(P[1],P[2]):void 0:P.length==4?this[P[0]]=S?P[3].call(this,S.replace(P[1],P[2])):void 0:P.length>4&&(this[P[0]]=S?P[3].apply(this,[S.replace(P[1],P[2])].concat(P.slice(4))):void 0)):this[P]=S||void 0;R+=2}},ug=function(x,O){return O.test.test(x)?O.ifTrue:O.ifFalse},Ar=function(x,O){for(var R in O)if(typeof O[R]===Et.OBJECT&&O[R].length>0){for(var F=0;F<O[R].length;F++)if(Qo(O[R][F],x))return R===Zh?void 0:R}else if(Qo(O[R],x))return R===Zh?void 0:R;return O.hasOwnProperty("*")?O["*"]:x},sf={ME:"4.90","NT 3.51":"3.51","NT 4.0":"4.0",2e3:["5.0","5.01"],XP:["5.1","5.2"],Vista:"6.0",7:"6.1",8:"6.2","8.1":"6.3",10:["6.4","10.0"],NT:""},of={embedded:"Automotive",mobile:"Mobile",tablet:["Tablet","EInk"],smarttv:"TV",wearable:"Watch",xr:["VR","XR"],"?":["Desktop","Unknown"],"*":void 0},lg={Chrome:"Google Chrome",Edge:"Microsoft Edge","Edge WebView2":"Microsoft Edge WebView2","Chrome WebView":"Android WebView","Chrome Headless":"HeadlessChrome","Huawei Browser":"HuaweiBrowser","MIUI Browser":"Miui Browser","Opera Mobi":"OperaMobile",Yandex:"YaBrowser"},dg={browser:[[/\b(?:crmo|crios)\/([\w\.]+)/i],[Z,[K,Ea+"Chrome"]],[/webview.+edge\/([\w\.]+)/i],[Z,[K,hs+" WebView"],[q,Jr]],[/edg(?:e|ios|a)?\/([\w\.]+)/i],[Z,[K,"Edge"]],[/(opera mini)\/([-\w\.]+)/i,/(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,/(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],[K,Z],[/opios[\/ ]+([\w\.]+)/i],[Z,[K,ka+" Mini"]],[/\bop(?:rg)?x\/([\w\.]+)/i],[Z,[K,ka+" GX"]],[/\bopr\/([\w\.]+)/i],[Z,[K,ka]],[/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],[Z,[K,"Baidu"]],[/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],[Z,[K,"Maxthon"]],[/(kindle)\/([\w\.]+)/i,/(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,/(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,/(?:ms|\()(ie) ([\w\.]+)/i,/(atlas|flock|rockmelt|midori|epiphany|silk|skyfire|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon|otter|dooble|(?:hi|lg |ovi|qute)browser|palemoon)\/v?([-\w\.]+)/i,/(brave)(?: chrome)?\/([\d\.]+)/i,/(aloha|heytap|ovi|115|surf|qwant)browser\/([\d\.]+)/i,/(qwant)(?:ios|mobile)\/([\d\.]+)/i,/(ecosia|weibo)(?:__| \w+@)([\d\.]+)/i],[K,Z],[/quark(?:pc)?\/([-\w\.]+)/i],[Z,[K,"Quark"]],[/\bddg\/([\w\.]+)/i],[Z,[K,"DuckDuckGo"]],[/(?:\buc? ?browser|(?:juc.+)ucweb| ucpc)[\/ ]?([\w\.]+)/i],[Z,[K,"UCBrowser"]],[/microm.+\bqbcore\/([\w\.]+)/i,/\bqbcore\/([\w\.]+).+microm/i,/micromessenger\/([\w\.]+)/i],[Z,[K,"WeChat"]],[/konqueror\/([\w\.]+)/i],[Z,[K,"Konqueror"]],[/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],[Z,[K,"IE"]],[/ya(?:search)?browser\/([\w\.]+)/i],[Z,[K,"Yandex"]],[/slbrowser\/([\w\.]+)/i],[Z,[K,"Smart "+Do+ea]],[/(av(?:ast|g|ira))\/([\w\.]+)/i],[[K,/(.+)/,"$1 Secure"+ea],Z],[/norton\/([\w\.]+)/i],[Z,[K,"Norton Private"+ea]],[/\bfocus\/([\w\.]+)/i],[Z,[K,kn+" Focus"]],[/ mms\/([\w\.]+)$/i],[Z,[K,ka+" Neon"]],[/ opt\/([\w\.]+)$/i],[Z,[K,ka+" Touch"]],[/coc_coc\w+\/([\w\.]+)/i],[Z,[K,"Coc Coc"]],[/dolfin\/([\w\.]+)/i],[Z,[K,"Dolphin"]],[/coast\/([\w\.]+)/i],[Z,[K,ka+" Coast"]],[/miuibrowser\/([\w\.]+)/i],[Z,[K,"MIUI"+ea]],[/fxios\/([\w\.-]+)/i],[Z,[K,Ea+kn]],[/\bqihoobrowser\/?([\w\.]*)/i],[Z,[K,"360"]],[/\b(qq)\/([\w\.]+)/i],[[K,/(.+)/,"$1Browser"],Z],[/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],[[K,/(.+)/,"$1"+ea],Z],[/ HBPC\/([\w\.]+)/],[Z,[K,Bo+ea]],[/samsungbrowser\/([\w\.]+)/i],[Z,[K,Sn+" Internet"]],[/metasr[\/ ]?([\d\.]+)/i],[Z,[K,nf+" Explorer"]],[/(sogou)mo\w+\/([\d\.]+)/i],[[K,nf+" Mobile"],Z],[/(electron)\/([\w\.]+) safari/i,/(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,/m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],[K,Z],[/(lbbrowser|luakit|rekonq|steam(?= (clie|tenf|gameo)))/i],[K],[/ome\/([\w\.]+).+(iron(?= saf)|360(?=[es]e$))/i],[Z,K],[/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],[[K,Vo],Z,[q,Jr]],[/(kakao(?:talk|story))[\/ ]([\w\.]+)/i,/(naver)\(.*?(\d+\.[\w\.]+).*\)/i,/(daum)apps[\/ ]([\w\.]+)/i,/safari (line)\/([\w\.]+)/i,/\b(line)\/([\w\.]+)\/iab/i,/(alipay)client\/([\w\.]+)/i,/(twitter)(?:and| f.+e\/([\w\.]+))/i,/(bing)(?:web|sapphire)\/([\w\.]+)/i,/(instagram|snapchat|klarna)[\/ ]([-\w\.]+)/i],[K,Z,[q,Jr]],[/\bgsa\/([\w\.]+) .*safari\//i],[Z,[K,"GSA"],[q,Jr]],[/(?:musical_ly|trill)(?:.+app_?version\/|_)([\w\.]+)/i],[Z,[K,"TikTok"],[q,Jr]],[/\[(linkedin)app\]/i],[K,[q,Jr]],[/(zalo(?:app)?)[\/\sa-z]*([\w\.-]+)/i],[[K,/(.+)/,"Zalo"],Z,[q,Jr]],[/(chromium)[\/ ]([-\w\.]+)/i],[K,Z],[/ome-(lighthouse)$/i],[K,[q,Ym]],[/headlesschrome(?:\/([\w\.]+)| )/i],[Z,[K,rf+" Headless"]],[/wv\).+chrome\/([\w\.]+).+edgw\//i],[Z,[K,hs+" WebView2"],[q,Jr]],[/; wv\).+(chrome)\/([\w\.]+)/i],[[K,rf+" WebView"],Z,[q,Jr]],[/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],[Z,[K,"Android"+ea]],[/chrome\/([\w\.]+) mobile/i],[Z,[K,Ea+"Chrome"]],[/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],[K,Z],[/version\/([\w\.\,]+) .*mobile(?:\/\w+ | ?)safari/i],[Z,[K,Ea+"Safari"]],[/iphone .*mobile(?:\/\w+ | ?)safari/i],[[K,Ea+"Safari"]],[/version\/([\w\.\,]+) .*(safari)/i],[Z,K],[/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],[K,[Z,"1"]],[/(webkit|khtml)\/([\w\.]+)/i],[K,Z],[/(?:mobile|tablet);.*(firefox)\/([\w\.-]+)/i],[[K,Ea+kn],Z],[/(navigator|netscape\d?)\/([-\w\.]+)/i],[[K,"Netscape"],Z],[/(wolvic|librewolf)\/([\w\.]+)/i],[K,Z],[/mobile vr; rv:([\w\.]+)\).+firefox/i],[Z,[K,kn+" Reality"]],[/ekiohf.+(flow)\/([\w\.]+)/i,/(swiftfox)/i,/(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,/(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|basilisk|waterfox)\/([-\w\.]+)$/i,/(firefox)\/([\w\.]+)/i,/(mozilla)\/([\w\.]+(?= .+rv\:.+gecko\/\d+)|[0-4][\w\.]+(?!.+compatible))/i,/(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,/\b(links) \(([\w\.]+)/i],[K,[Z,/_/g,"."]],[/(cobalt)\/([\w\.]+)/i],[K,[Z,/[^\d\.]+./,Ca]]],cpu:[[/\b((amd|x|x86[-_]?|wow|win)64)\b/i],[[Ht,"amd64"]],[/(ia32(?=;))/i,/\b((i[346]|x)86)(pc)?\b/i],[[Ht,"ia32"]],[/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],[[Ht,"arm64"]],[/\b(arm(v[67])?ht?n?[fl]p?)\b/i],[[Ht,"armhf"]],[/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],[[Ht,"arm"]],[/ sun4\w[;\)]/i],[[Ht,"sparc"]],[/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i,/((ppc|powerpc)(64)?)( mac|;|\))/i,/(?:osf1|[freopnt]{3,4}bsd) (alpha)/i],[[Ht,/ower/,Ca,wi]],[/mc680.0/i],[[Ht,"68k"]],[/winnt.+\[axp/i],[[Ht,"alpha"]]],device:[[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],[j,[Q,Sn],[q,at]],[/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,/samsung[- ]((?!sm-[lr]|browser)[-\w]+)/i,/sec-(sgh\w+)/i],[j,[Q,Sn],[q,Pe]],[/(?:\/|\()(ip(?:hone|od)[\w, ]*)[\/\);]/i],[j,[Q,Ta],[q,Pe]],[/\b(?:ios|apple\w+)\/.+[\(\/](ipad)/i,/\b(ipad)[\d,]*[;\] ].+(mac |i(pad)?)os/i],[j,[Q,Ta],[q,at]],[/(macintosh);/i],[j,[Q,Ta]],[/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],[j,[Q,tf],[q,Pe]],[/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],[j,[Q,Yh],[q,at]],[/honor([-\w ]+)[;\)]/i],[j,[Q,Yh],[q,Pe]],[/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],[j,[Q,Bo],[q,at]],[/(?:huawei) ?([-\w ]+)[;\)]/i,/\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][\dc][adnt]?)\b(?!.+d\/s)/i],[j,[Q,Bo],[q,Pe]],[/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,/\b(?:xiao)?((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],[[j,/_/g," "],[Q,No],[q,at]],[/\b; (\w+) build\/hm\1/i,/\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,/oid[^\)]+; (redmi[\-_ ]?(?:note|k)?[\w_ ]+|m?[12]\d[01]\d\w{3,6}|poco[\w ]+|(shark )?\w{3}-[ah]0|qin ?[1-3](s\+|ultra| pro)?)( bui|; wv|\))/i,/\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note|max|cc)?[_ ]?(?:\d{0,2}\w?)[_ ]?(?:plus|se|lite|pro)?( 5g|lte)?)(?: bui|\))/i,/; ([\w ]+) miui\/v?\d/i],[[j,/_/g," "],[Q,No],[q,Pe]],[/droid.+; (cph2[3-6]\d[13579]|((gm|hd)19|(ac|be|in|kb)20|(d[en]|eb|le|mt)21|ne22)[0-2]\d|p[g-l]\w[1m]10)\b/i,/(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],[j,[Q,ef],[q,Pe]],[/; (\w+) bui.+ oppo/i,/\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],[j,[Q,Lo],[q,Pe]],[/\b(opd2(\d{3}a?))(?: bui|\))/i],[j,[Q,Ar,{OnePlus:["203","304","403","404","413","415"],"*":Lo}],[q,at]],[/(vivo (5r?|6|8l?|go|one|s|x[il]?[2-4]?)[\w\+ ]*)(?: bui|\))/i],[j,[Q,"BLU"],[q,Pe]],[/; vivo (\w+)(?: bui|\))/i,/\b(v[12]\d{3}\w?[at])(?: bui|;)/i],[j,[Q,"Vivo"],[q,Pe]],[/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],[j,[Q,"Realme"],[q,Pe]],[/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,/lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],[j,[Q,Do],[q,at]],[/lenovo[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i],[j,[Q,Do],[q,Pe]],[/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,/\bmot(?:orola)?[- ]([\w\s]+)(\)| bui)/i,/((?:moto(?! 360)[-\w\(\) ]+|xt\d{3,4}[cgkosw\+]?[-\d]*|nexus 6)(?= bui|\)))/i],[j,[Q,Uo],[q,Pe]],[/\b(mz60\d|xoom[2 ]{0,2}) build\//i],[j,[Q,Uo],[q,at]],[/\b(?:lg)?([vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],[j,[Q,ds],[q,at]],[/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,/\blg[-e;\/ ]+(?!.*(?:browser|netcast|android tv|watch|webos))(\w+)/i,/\blg-?([\d\w]+) bui/i],[j,[Q,ds],[q,Pe]],[/(nokia) (t[12][01])/i],[Q,j,[q,at]],[/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,/nokia[-_ ]?(([-\w\. ]*?))( bui|\)|;|\/)/i],[[j,/_/g," "],[q,Pe],[Q,"Nokia"]],[/(pixel (c|tablet))\b/i],[j,[Q,Ji],[q,at]],[/droid.+;(?: google)? (g(01[13]a|020[aem]|025[jn]|1b60|1f8f|2ybb|4s1m|576d|5nz6|8hhn|8vou|a02099|c15s|d1yq|e2ae|ec77|gh2x|kv4x|p4bc|pj41|r83y|tt9q|ur25|wvk6)|pixel[\d ]*a?( pro)?( xl)?( fold)?( \(5g\))?)( bui|\))/i],[j,[Q,Ji],[q,Pe]],[/(google) (pixelbook( go)?)/i],[Q,j],[/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-\w\w\d\d)(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],[j,[Q,Tn],[q,Pe]],[/sony tablet [ps]/i,/\b(?:sony)?sgp\w+(?: bui|\))/i],[[j,"Xperia Tablet"],[Q,Tn],[q,at]],[/(alexa)webm/i,/(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,/(kf[a-z]+)( bui|\)).+silk\//i],[j,[Q,ls],[q,at]],[/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],[[j,/(.+)/g,"Fire Phone $1"],[Q,ls],[q,Pe]],[/(playbook);[-\w\),; ]+(rim)/i],[j,Q,[q,at]],[/\b((?:bb[a-f]|st[hv])100-\d)/i,/(?:blackberry|\(bb10;) (\w+)/i],[j,[Q,Qh],[q,Pe]],[/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],[j,[Q,Xh],[q,at]],[/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],[j,[Q,Xh],[q,Pe]],[/(nexus 9)/i],[j,[Q,"HTC"],[q,at]],[/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,/(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,/(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],[Q,[j,/_/g," "],[q,Pe]],[/tcl (xess p17aa)/i,/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])(_\w(\w|\w\w))?(\)| bui)/i],[j,[Q,"TCL"],[q,at]],[/droid [\w\.]+; (418(?:7d|8v)|5087z|5102l|61(?:02[dh]|25[adfh]|27[ai]|56[dh]|59k|65[ah])|a509dl|t(?:43(?:0w|1[adepqu])|50(?:6d|7[adju])|6(?:09dl|10k|12b|71[efho]|76[hjk])|7(?:66[ahju]|67[hw]|7[045][bh]|71[hk]|73o|76[ho]|79w|81[hks]?|82h|90[bhsy]|99b)|810[hs]))(_\w(\w|\w\w))?(\)| bui)/i],[j,[Q,"TCL"],[q,Pe]],[/(itel) ((\w+))/i],[[Q,wi],j,[q,Ar,{tablet:["p10001l","w7001"],"*":"mobile"}]],[/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],[j,[Q,"Acer"],[q,at]],[/droid.+; (m[1-5] note) bui/i,/\bmz-([-\w]{2,})/i],[j,[Q,"Meizu"],[q,Pe]],[/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],[j,[Q,"Ulefone"],[q,Pe]],[/; (energy ?\w+)(?: bui|\))/i,/; energizer ([\w ]+)(?: bui|\))/i],[j,[Q,"Energizer"],[q,Pe]],[/; cat (b35);/i,/; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],[j,[Q,"Cat"],[q,Pe]],[/((?:new )?andromax[\w- ]+)(?: bui|\))/i],[j,[Q,"Smartfren"],[q,Pe]],[/droid.+; (a(in)?(0(15|59|6[35])|142)p?)/i],[j,[Q,"Nothing"],[q,Pe]],[/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,/archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],[j,[Q,"Archos"],[q,at]],[/archos ([\w ]+)( b|\))/i,/; (ac[3-6]\d\w{2,8})( b|\))/i],[j,[Q,"Archos"],[q,Pe]],[/blackview ([-\w ]+)( b|\))/i,/; (bv\d{4}[-\w ]*)( b|\))/i],[j,[Q,"Blackview"],[q,Pe]],[/; (n159v)/i],[j,[Q,"HMD"],[q,Pe]],[/((revvl[ \w\+]+|tm(?:rv|af)\w*[45]g(?:tb)?))( b|\))/i],[j,[q,ug,{test:/ta?b/i,ifTrue:at,ifFalse:Pe}],[Q,"T-Mobile"]],[/(imo) (tab \w+)/i,/(infinix|tecno) (x1101b?|p904|dp(7c|8d|10a)( pro)?|p70[1-3]a?|p904|t1101)/i],[Q,j,[q,at]],[/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|tecno|micromax|advan)[-_ ]?([-\w]*)/i,/; (blu|coolpad|cubot|hmd|imo|infinix|lava|oneplus|tcl|wiko)[_ ]([-\w\+ ]+?)(?: bui|\)|; r)/i,/(hp) ([\w ]+\w)/i,/(microsoft); (lumia[\w ]+)/i,/(oppo) ?([\w ]+) bui/i,/(hisense) ([ehv][\w ]+)\)/i,/droid[^;]+; (philips)[_ ]([sv-x][\d]{3,4}[xz]?)/i],[Q,j,[q,Pe]],[/(kobo)\s(ereader|touch)/i,/(hp).+(touchpad(?!.+tablet)|tablet)/i,/(kindle)\/([\w\.]+)/i],[Q,j,[q,at]],[/(surface duo)/i],[j,[Q,Po],[q,at]],[/droid [\d\.]+; (fp\du?)(?: b|\))/i],[j,[Q,"Fairphone"],[q,Pe]],[/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],[j,[Q,Jh],[q,at]],[/(sprint) (\w+)/i],[Q,j,[q,Pe]],[/(kin\.[onetw]{3})/i],[[j,/\./g," "],[Q,Po],[q,Pe]],[/droid.+; ([c6]+|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],[j,[Q,Fo],[q,at]],[/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],[j,[Q,Fo],[q,Pe]],[/(philips)[\w ]+tv/i,/smart-tv.+(samsung)/i],[Q,[q,Ot]],[/hbbtv.+maple;(\d+)/i],[[j,/^/,"SmartTV"],[Q,Sn],[q,Ot]],[/(vizio)(?: |.+model\/)(\w+-\w+)/i,/tcast.+(lg)e?. ([-\w]+)/i],[Q,j,[q,Ot]],[/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],[[Q,ds],[q,Ot]],[/(apple) ?tv/i],[Q,[j,Ta+" TV"],[q,Ot]],[/crkey.*devicetype\/chromecast/i],[[j,mi+" Third Generation"],[Q,Ji],[q,Ot]],[/crkey.*devicetype\/([^/]*)/i],[[j,/^/,"Chromecast "],[Q,Ji],[q,Ot]],[/fuchsia.*crkey/i],[[j,mi+" Nest Hub"],[Q,Ji],[q,Ot]],[/crkey/i],[[j,mi],[Q,Ji],[q,Ot]],[/(portaltv)/i],[j,[Q,Vo],[q,Ot]],[/droid.+aft(\w+)( bui|\))/i],[j,[Q,ls],[q,Ot]],[/(shield \w+ tv)/i],[j,[Q,Jh],[q,Ot]],[/\(dtv[\);].+(aquos)/i,/(aquos-tv[\w ]+)\)/i],[j,[Q,tf],[q,Ot]],[/(bravia[\w ]+)( bui|\))/i],[j,[Q,Tn],[q,Ot]],[/(mi(tv|box)-?\w+) bui/i],[j,[Q,No],[q,Ot]],[/Hbbtv.*(technisat) (.*);/i],[Q,j,[q,Ot]],[/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,/hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],[[Q,/.+\/(\w+)/,"$1",Ar,{LG:"lge"}],[j,Un],[q,Ot]],[/(playstation \w+)/i],[j,[Q,Tn],[q,cs]],[/\b(xbox(?: one)?(?!; xbox))[\); ]/i],[j,[Q,Po],[q,cs]],[/(ouya)/i,/(nintendo) (\w+)/i,/(retroid) (pocket ([^\)]+))/i,/(valve).+(steam deck)/i,/droid.+; ((shield|rgcube|gr0006))( bui|\))/i],[[Q,Ar,{Nvidia:"Shield",Anbernic:"RGCUBE",Logitech:"GR0006"}],j,[q,cs]],[/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],[j,[Q,Sn],[q,Lr]],[/((pebble))app/i,/(asus|google|lg|oppo|xiaomi) ((pixel |zen)?watch[\w ]*)( bui|\))/i],[Q,j,[q,Lr]],[/(ow(?:19|20)?we?[1-3]{1,3})/i],[j,[Q,Lo],[q,Lr]],[/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],[j,[Q,Ta],[q,Lr]],[/(opwwe\d{3})/i],[j,[Q,ef],[q,Lr]],[/(moto 360)/i],[j,[Q,Uo],[q,Lr]],[/(smartwatch 3)/i],[j,[Q,Tn],[q,Lr]],[/(g watch r)/i],[j,[Q,ds],[q,Lr]],[/droid.+; (wt63?0{2,3})\)/i],[j,[Q,Fo],[q,Lr]],[/droid.+; (glass) \d/i],[j,[Q,Ji],[q,us]],[/(pico) ([\w ]+) os\d/i],[Q,j,[q,us]],[/(quest( \d| pro)?s?).+vr/i],[j,[Q,Vo],[q,us]],[/mobile vr; rv.+firefox/i],[[q,us]],[/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],[Q,[q,Bn]],[/(aeobc)\b/i],[j,[Q,ls],[q,Bn]],[/(homepod).+mac os/i],[j,[Q,Ta],[q,Bn]],[/windows iot/i],[[q,Bn]],[/droid.+; ([\w- ]+) (4k|android|smart|google)[- ]?tv/i],[j,[q,Ot]],[/\b((4k|android|smart|opera)[- ]?tv|tv; rv:|large screen[\w ]+safari)\b/i],[[q,Ot]],[/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew|; hmsc).+?(mobile|vr|\d) safari/i],[j,[q,Ar,{mobile:"Mobile",xr:"VR","*":at}]],[/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],[[q,at]],[/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],[[q,Pe]],[/droid .+?; ([\w\. -]+)( bui|\))/i],[j,[Q,"Generic"]]],engine:[[/windows.+ edge\/([\w\.]+)/i],[Z,[K,hs+"HTML"]],[/(arkweb)\/([\w\.]+)/i],[K,Z],[/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],[Z,[K,"Blink"]],[/(presto)\/([\w\.]+)/i,/(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,/ekioh(flow)\/([\w\.]+)/i,/(khtml|tasman|links|dillo)[\/ ]\(?([\w\.]+)/i,/(icab)[\/ ]([23]\.[\d\.]+)/i,/\b(libweb)/i],[K,Z],[/ladybird\//i],[[K,"LibWeb"]],[/rv\:([\w\.]{1,9})\b.+(gecko)/i],[Z,K]],os:[[/(windows nt) (6\.[23]); arm/i],[[K,/N/,"R"],[Z,Ar,sf]],[/(windows (?:phone|mobile|iot))(?: os)?[\/ ]?([\d\.]*( se)?)/i,/(windows)[\/ ](1[01]|2000|3\.1|7|8(\.1)?|9[58]|me|server 20\d\d( r2)?|vista|xp)/i],[K,Z],[/windows nt ?([\d\.\)]*)(?!.+xbox)/i,/\bwin(?=3| ?9|n)(?:nt| 9x )?([\d\.;]*)/i],[[Z,/(;|\))/g,"",Ar,sf],[K,Xo]],[/(windows ce)\/?([\d\.]*)/i],[K,Z],[/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,/(?:ios;fbsv|ios(?=.+ip(?:ad|hone)|.+apple ?tv)|ip(?:ad|hone)(?: |.+i(?:pad)?)os|apple ?tv.+ios)[\/ ]([\w\.]+)/i,/\btvos ?([\w\.]+)/i,/cfnetwork\/.+darwin/i],[[Z,/_/g,"."],[K,"iOS"]],[/(mac os x) ?([\w\. ]*)/i,/(macintosh|mac_powerpc\b)(?!.+(haiku|morphos))/i],[[K,"macOS"],[Z,/_/g,"."]],[/android ([\d\.]+).*crkey/i],[Z,[K,mi+" Android"]],[/fuchsia.*crkey\/([\d\.]+)/i],[Z,[K,mi+" Fuchsia"]],[/crkey\/([\d\.]+).*devicetype\/smartspeaker/i],[Z,[K,mi+" SmartSpeaker"]],[/linux.*crkey\/([\d\.]+)/i],[Z,[K,mi+" Linux"]],[/crkey\/([\d\.]+)/i],[Z,[K,mi]],[/droid ([\w\.]+)\b.+(android[- ]x86)/i],[Z,K],[/(ubuntu) ([\w\.]+) like android/i],[[K,/(.+)/,"$1 Touch"],Z],[/(harmonyos)[\/ ]?([\d\.]*)/i,/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen)\w*[-\/\.; ]?([\d\.]*)/i],[K,Z],[/\(bb(10);/i],[Z,[K,Qh]],[/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],[Z,[K,"Symbian"]],[/mozilla\/[\d\.]+ \((?:mobile[;\w ]*|tablet|tv|[^\)]*(?:viera|lg(?:l25|-d300)|alcatel ?o.+|y300-f1)); rv:([\w\.]+)\).+gecko\//i],[Z,[K,kn+" OS"]],[/\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i,/webos(?:[ \/]?|\.tv-20(?=2[2-9]))(\d[\d\.]*)/i],[Z,[K,"webOS"]],[/web0s;.+?(?:chr[o0]me|safari)\/(\d+)/i],[[Z,Ar,{25:"120",24:"108",23:"94",22:"87",6:"79",5:"68",4:"53",3:"38",2:"538",1:"537","*":"TV"}],[K,"webOS"]],[/watch(?: ?os[,\/ ]|\d,\d\/)([\d\.]+)/i],[Z,[K,"watchOS"]],[/cros [\w]+(?:\)| ([\w\.]+)\b)/i],[Z,[K,"Chrome OS"]],[/kepler ([\w\.]+); (aft|aeo)/i],[Z,[K,"Vega OS"]],[/(netrange)mmh/i,/(nettv)\/(\d+\.[\w\.]+)/i,/(nintendo|playstation) (\w+)/i,/(xbox); +xbox ([^\);]+)/i,/(pico) .+os([\w\.]+)/i,/\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,/linux.+(mint)[\/\(\) ]?([\w\.]*)/i,/(mageia|vectorlinux|fuchsia|arcaos|arch(?= ?linux))[;l ]([\d\.]*)/i,/([kxln]?ubuntu|debian|suse|opensuse|gentoo|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire|knoppix)(?: gnu[\/ ]linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,/((?:open)?solaris)[-\/ ]?([\w\.]*)/i,/\b(aix)[; ]([1-9\.]{0,4})/i,/(hurd|linux|morphos)(?: (?:arm|x86|ppc)\w*| ?)([\w\.]*)/i,/(gnu) ?([\w\.]*)/i,/\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,/(haiku) ?(r\d)?/i],[K,Z],[/(sunos) ?([\d\.]*)/i],[[K,"Solaris"],Z],[/\b(beos|os\/2|amigaos|openvms|hp-ux|serenityos)/i,/(unix) ?([\w\.]*)/i],[K,Z]]},ps=(function(){var x={init:{},isIgnore:{},isIgnoreRgx:{},toString:{}};return ii.call(x.init,[[nr,[K,Z,Dn,q]],[ai,[Ht]],[Nr,[q,j,Q]],[zr,[K,Z]],[pr,[K,Z]]]),ii.call(x.isIgnore,[[nr,[Z,Dn]],[zr,[Z]],[pr,[Z]]]),ii.call(x.isIgnoreRgx,[[nr,/ ?browser$/i],[pr,/ ?os$/i]]),ii.call(x.toString,[[nr,[K,Z]],[ai,[Ht]],[Nr,[Q,j]],[zr,[K,Z]],[pr,[K,Z]]]),x})(),pg=function(x,O){var R=ps.init[O],F=ps.isIgnore[O]||0,Y=ps.isIgnoreRgx[O]||0,J=ps.toString[O]||0;function P(){ii.call(this,R)}return P.prototype.getItem=function(){return x},P.prototype.withClientHints=function(){return ia?ia.getHighEntropyValues(Cf).then(function(V){return x.setCH(new Af(V,!1)).parseCH().get()}):x.parseCH().get()},P.prototype.withFeatureCheck=function(){return x.detectFeature().get()},O!=Aa&&(P.prototype.is=function(V){var S=!1;for(var H in this)if(this.hasOwnProperty(H)&&!Qo(F,H)&&wi(Y?Pn(Y,this[H]):this[H])==wi(Y?Pn(Y,V):V)){if(S=!0,V!=Et.UNDEFINED)break}else if(V==Et.UNDEFINED&&S){S=!S;break}return S},P.prototype.toString=function(){var V=Ca;for(var S in J)typeof this[J[S]]!==Et.UNDEFINED&&(V+=(V?" ":Ca)+this[J[S]]);return V||Et.UNDEFINED}),P.prototype.then=function(V){var S=this,H=function(){for(var pe in S)S.hasOwnProperty(pe)&&(this[pe]=S[pe])};H.prototype={is:P.prototype.is,toString:P.prototype.toString,withClientHints:P.prototype.withClientHints,withFeatureCheck:P.prototype.withFeatureCheck};var N=new H;return V(N),N},new P};function Af(x,O){if(x=x||{},ii.call(this,Cf),O)ii.call(this,[[ru,qo(x[bi])],[iu,qo(x[Jm])],[Pe,/\?1/.test(x[ig])],[j,Ia(x[ag])],[za,Ia(x[If])],[au,Ia(x[ng])],[Ht,Ia(x[eg])],[ra,qo(x[rg])],[gs,Ia(x[tg])]]);else for(var R in x)this.hasOwnProperty(R)&&typeof x[R]!==Et.UNDEFINED&&(this[R]=x[R])}function yi(x,O,R,F){return ii.call(this,[["itemType",x],["ua",O],["uaCH",F],["rgxMap",R],["data",pg(this,x)]]),this}yi.prototype.get=function(x){return x?this.data.hasOwnProperty(x)?this.data[x]:void 0:this.data};yi.prototype.set=function(x,O){return this.data[x]=O,this};yi.prototype.setCH=function(x){return this.uaCH=x,this};yi.prototype.detectFeature=function(){if(ar&&ar.userAgent==this.ua)switch(this.itemType){case nr:ar.brave&&typeof ar.brave.isBrave==Et.FUNCTION&&this.set(K,"Brave");break;case Nr:!this.get(q)&&ia&&ia[Pe]&&this.set(q,Pe),this.get(j)=="Macintosh"&&ar&&typeof ar.standalone!==Et.UNDEFINED&&ar.maxTouchPoints&&ar.maxTouchPoints>2&&this.set(j,"iPad").set(q,at);break;case pr:!this.get(K)&&ia&&ia[za]&&this.set(K,ia[za]);break;case Aa:var x=this.data,O=function(R){return x[R].getItem().detectFeature().get()};this.set(nr,O(nr)).set(ai,O(ai)).set(Nr,O(Nr)).set(zr,O(zr)).set(pr,O(pr))}return this};yi.prototype.parseUA=function(){switch(this.itemType!=Aa&&Jo.call(this.data,this.ua,this.rgxMap),this.itemType){case nr:this.set(Dn,Yo(this.get(Z)));break;case pr:if(this.get(K)=="iOS"&&this.get(Z)&&/^1[89][^\d]/.exec(this.get(Z))){var x=/\) Version\/((\d+)[\d\.]*)/.exec(this.ua);x&&parseInt(x[2],10)>=26&&this.set(Z,x[1])}break}return this};yi.prototype.parseCH=function(){var x=this.uaCH,O=this.rgxMap;switch(this.itemType){case nr:case zr:var R=x[iu]||x[ru],F;if(R)for(var Y=0;Y<R.length;Y++){var J=R[Y].brand||R[Y],P=R[Y].version;this.itemType==nr&&!/not.a.brand/i.test(J)&&(!F||/Chrom/.test(F)&&J!=af||F==hs&&/WebView2/.test(J))&&(J=Ar(J,lg),F=this.get(K),F&&!/Chrom/.test(F)&&/Chrom/.test(J)||this.set(K,J).set(Z,P).set(Dn,Yo(P)),F=J),this.itemType==zr&&J==af&&this.set(Z,P)}break;case ai:var V=x[Ht];V&&(V&&x[gs]=="64"&&(V+="64"),Jo.call(this.data,V+";",O));break;case Nr:if(x[Pe]&&this.set(q,Pe),x[j]&&(this.set(j,x[j]),!this.get(q)||!this.get(Q))){var S={};Jo.call(S,"droid 9; "+x[j]+")",O),!this.get(q)&&S.type&&this.set(q,S.type),!this.get(Q)&&S.vendor&&this.set(Q,S.vendor)}if(x[ra]){var H;if(typeof x[ra]!="string")for(var N=0;!H&&N<x[ra].length;)H=Ar(x[ra][N++],of);else H=Ar(x[ra],of);this.set(q,H)}break;case pr:var pe=x[za];if(pe){var oe=x[au];pe==Xo&&(oe=parseInt(Yo(oe),10)>=13?"11":"10"),this.set(K,pe).set(Z,oe)}this.get(K)==Xo&&x[j]=="Xbox"&&this.set(K,"Xbox").set(Z,void 0);break;case Aa:var le=this.data,ne=function(X){return le[X].getItem().setCH(x).parseCH().get()};this.set(nr,ne(nr)).set(ai,ne(ai)).set(Nr,ne(Nr)).set(zr,ne(zr)).set(pr,ne(pr))}return this};function ni(x,O,R){if(typeof x===Et.OBJECT?(ms(x,!0)?(typeof O===Et.OBJECT&&(R=O),O=x):(R=x,O=void 0),x=void 0):typeof x===Et.STRING&&!ms(O,!0)&&(R=O,O=void 0),R)if(typeof R.append===Et.FUNCTION){var F={};R.forEach(function(N,pe){F[String(pe).toLowerCase()]=N}),R=F}else{var Y={};for(var J in R)R.hasOwnProperty(J)&&(Y[String(J).toLowerCase()]=R[J]);R=Y}if(!(this instanceof ni))return new ni(x,O,R).getResult();var P=typeof x===Et.STRING?x:R&&R[Kh]?R[Kh]:ar&&ar.userAgent?ar.userAgent:Ca,V=new Af(R,!0),S=dg,H=function(N){return N==Aa?function(){return new yi(N,P,S,V).set("ua",P).set(nr,this.getBrowser()).set(ai,this.getCPU()).set(Nr,this.getDevice()).set(zr,this.getEngine()).set(pr,this.getOS()).get()}:function(){return new yi(N,P,S[N],V).parseUA().get()}};return ii.call(this,[["getBrowser",H(nr)],["getCPU",H(ai)],["getDevice",H(Nr)],["getEngine",H(zr)],["getOS",H(pr)],["getResult",H(Aa)],["getUA",function(){return P}],["setUA",function(N){return Oa(N)&&(P=Un(N,Ef)),this}],["useExtension",function(N){return N&&(S=og(S,N)),this}]]).setUA(P).useExtension(O),this}ni.VERSION=Qm;ni.BROWSER=ws([K,Z,Dn,q]);ni.CPU=ws([Ht]);ni.DEVICE=ws([j,Q,q,cs,Pe,Ot,at,Lr,Bn]);ni.ENGINE=ni.OS=ws([K,Z]);const En=new Map;function cg(x){const O=x.toString();if(En.has(O))return En.get(O);const R=new Promise((F,Y)=>{x().then(J=>{F(J),En.delete(O)}).catch(J=>{Y(J),En.delete(O)})});return En.set(O,R),R}const nu="lp-cid";let su;function Rg(){try{return sessionStorage.getItem(nu)}catch(x){return console.error("Unable to use browser cache",x),su}}function Mg(x){try{su=x,sessionStorage.setItem(nu,x)}catch(O){console.error("Unable to use browser cache",O)}}function Bg(){try{su=void 0,sessionStorage.removeItem(nu)}catch(x){console.error("Unable to use browser cache",x)}}async function zf(){const x=Xm;let O=null;const R=sessionStorage.getItem("locationDetails");if(!R)O=await cg(()=>Fm(`https://api.ipdata.co?api-key=${x}`)).catch(F=>({country:"Unavailable",city:"Unavailable",ip:"Unavailable",unavailable_reason:F.message})),sessionStorage.setItem("locationDetails",JSON.stringify(O));else try{O=JSON.parse(R)}catch{O={country:"Unavailable",city:"Unavailable",ip:"Unavailable",unavailable_reason:"Error parsing from sessionStorage"}}return O}async function Dg(){const x=await zf(),R=new ni().getResult()||{},{ip:F,is_eu:Y,city:J,region:P,region_code:V,region_type:S,country_name:H,country_code:N,continent_name:pe,continent_code:oe,latitude:le,longitude:ne,postal:X,calling_code:xe,time_zone:Fe,currency:Je}=x,be={ipAddress:F,deviceType:R.device?.type,browserName:R.browser?.name,osName:R.os?.name,...hg()};return be.locationDetails={is_eu:Y,city:J,region:P,region_code:V,region_type:S,country_name:H,country_code:N,continent_name:pe,continent_code:oe,latitude:le,longitude:ne,postal:X,calling_code:xe,time_zone:Fe,currency:Je},be}const Of={name:"English",native:"English",code:"en"},eu=[Of],Rf="lp_prefLang";function Mf(){let x=null;const O=localStorage.getItem(Rf);if(O)try{const{name:R,native:F,code:Y}=JSON.parse(O);R&&F&&Y&&(x={name:R,native:F,code:Y})}catch(R){console.log("Error parsing language preference:",R)}return x||Of}function Pg(x){x&&localStorage.setItem(Rf,JSON.stringify(x))}function hg(){const x=new URLSearchParams(window.location.search),O=x.get("sourceUrl")||void 0,R=x.get("referrerUrl")||void 0;return{utmParameters:Array.from(x.keys()).reduce((Y,J)=>{if(J.startsWith("utm_")){Y=Y||{};const P=x.get(J);P&&P!=="null"&&(Y[J]=P)}return Y},void 0),sourceUrl:O,referrerUrl:R}}function Ug(x,O={}){if(!x)return;const{chatWindowType:R,chatWindowWidth:F,chatWindowHeight:Y,mobileChatWindowWidth:J,mobileChatWindowHeight:P,chatDisclaimer:V,hideLivservBranding:S,windowAlign:H,minimizeOnClick:N,paddingLeft:pe,paddingBottom:oe,fontType:le,fontName:ne,remoteFontLink:X,externalCssLinks:xe,maximizeChatWindowAfter:Fe,multiLanguageChat:Je,translateLanguages:be,defaultLanguage:_e,launcherType:we,buttonOnMobile:Qe,barText:Ve,launcherSpacingCorner:ye,launcherSpacingBottom:Ue,showMinimizeButtonToolTip:se,titleText:mt,subTitleText:dt,bgColor:Xe,fontColor:qe,headerPadding:et,logoWidth:Oe,logoHeight:nt,headerLogoMargin:jt,headerFontSize:bt,botLogo:Kt,hideRefreshButton:vr,launcherTooltipText:$r,visitorBorderColor:xr,visitorBackgroundColor:It,visitorFontColor:Ft,visitorMessageLogo:cr,visitorBubbleBorderCurve:Zt,botBorderColor:Ct,botBackgroundColor:Ut,botFontColor:pt,botMessageLogo:ht,botBubbleBorderCurve:At,messageBubbleLogo:ot,fontSize:hr,botChatButton:aa,placeholder:Fr,domainSettings:Xt,activateVoiceBot:fr,openLinksInSameTab:je}=x,{url:sr}=Kt||{},{url:st}=cr||{},{url:Qt}=ht||{},{url:Sr}=aa||{},_i={launcherType:we,buttonLogoUrl:Sr,spacingCorner:ye,spacingBottom:Ue,showMinimizeButtonToolTip:se};we==="bar"&&(_i.buttonOnMobile=Qe&&window.outerWidth<=700,_i.barText=Ve);const Or=uf(Xe);let na=F||"380px",Rr=Y||"500px";return window.outerWidth<=700&&(na=J||F||"380px",Rr=P||Y||"500px"),{window:{width:na,height:Rr,align:H,minimizeOnClick:N,spacingCorner:pe||"5px",spacingBottom:oe||"5px",fontFamily:ne,disclaimer:V,hideLivservBranding:S,domainSettings:Xt,chatWindowType:R,maximizeChatWindowAfter:Fe,openLinksInSameTab:je,...O.window},remoteFontLink:le==="remote"?X:void 0,externalCssLinks:xe,launcher:{launcherTooltipText:$r,..._i,...O.launcher},header:{titleText:mt,subTitleText:dt,bgColor:Xe,secBgColor:Or,fontColor:qe,hideRefreshButton:vr,padding:et,fontSize:bt,logo:sr?{width:Oe,height:nt,margin:jt,url:sr}:void 0,...O.header},body:{visitorBlock:{borderColor:xr,backgroundColor:It,color:Ft,useLogo:!!st,logoUrl:st,borderRadius:Zt,showLogo:ot,fontSize:hr},assistantBlock:{borderColor:Ct,backgroundColor:Ut,color:pt,useLogo:!!Qt,logoUrl:Qt,borderRadius:At,showLogo:ot,fontSize:hr}},composer:{placeholder:Fr,pColor:Xe,bgColor:uf(Xe,25),secBgColor:Or,iconColor:qe,fontSize:hr,multiLanguageChat:Je,translateLanguages:be,defaultLanguage:_e,activateVoiceBot:fr}}}function uf(x,O=70){if(!x)return x;let R=parseInt(x.slice(1,3),16),F=parseInt(x.slice(3,5),16),Y=parseInt(x.slice(5,7),16);return R=Math.min(255,R+O),F=Math.min(255,F+O),Y=Math.min(255,Y+O),"#"+(1<<24|R<<16|F<<8|Y).toString(16).slice(1)}function fg({design:x,onClear:O,onHide:R,fullScreen:F}){const{logo:Y,bgColor:J,secBgColor:P,fontColor:V,titleText:S="Live Chat",subTitleText:H,padding:N,fontSize:pe,hideRefreshButton:oe}=x||{};return He.jsxs("div",{className:"header",style:{background:"linear-gradient(to right, "+J+", "+P+")",padding:N,height:N?"initial":void 0},children:[!Y&&He.jsx("div",{className:"icon-block",children:Wm}),Y&&He.jsx("div",{className:"image-block",children:He.jsx("img",{src:Y.url,alt:"",style:{width:Y.width,height:Y.height,margin:Y.margin}})}),He.jsxs("div",{className:"title-block",children:[He.jsx("span",{className:"title",style:{color:V,fontSize:pe},children:S}),H&&He.jsx("span",{className:"sub-title",style:{color:V,fontSize:pe},children:H})]}),(R||O)&&He.jsxs("div",{className:"controls-block",style:R&&O?{width:"110px"}:void 0,children:[R&&!F&&He.jsx("span",{tabIndex:0,className:"icon icon-close",title:"Hide chat",onClick:R,style:{color:V},children:Gm}),O&&oe!==!0&&He.jsx("span",{tabIndex:0,className:"icon icon-send",title:"Restart conversation",onClick:O,style:{color:V},children:Hm})]})]})}function mg({message:x,hideLivservBranding:O,domainSettings:R}){const[F,Y]=Rt.useState(!1),J=()=>{Y(!0)},P=()=>{Y(!1)};return He.jsxs("div",{className:"disclaimer-block",children:[F&&He.jsx("div",{className:"disclaimerMessage",children:x}),He.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",alignItems:"center",gap:"4px"},children:[!O&&He.jsxs("span",{className:"link",style:{display:"inline"},children:["Powered by"," ",R?.displayName?He.jsx("a",{href:R?.website,target:"_blank",rel:"noreferrer",children:R?.displayName}):He.jsx("a",{href:"https://livserv.ai",target:"_blank",rel:"noreferrer",children:"Livserv.ai"})]}),x&&He.jsx("span",{className:"message",style:{display:"inline",cursor:"pointer"},onMouseEnter:J,onMouseLeave:P,children:O?"Disclaimer":jm})]})]})}async function gg(x){x=x||[];const O=await zf();if(Array.isArray(O?.languages)){const R=tu(eu,O.languages);return tu(R,x)}else return eu}function tu(x,O){const R=[...x];return O.forEach(F=>{R.some(J=>F.name&&J.name===F.name||F.code&&J.code===F.code||F.native&&J.native===F.native)||R.push(F)}),R}function wg({value:x="en",onChange:O,translateLanguages:R,defaultSelectedLanguage:F,pColor:Y}){const[J,P]=Sa.useState(eu),[V,S]=Sa.useState(!1),H=Sa.useRef(null),[N,pe]=Sa.useState(()=>F&&F[0]?F[0].code.toLowerCase():(typeof x=="string"?x:x?.code||x?.name||"en").toLowerCase());Sa.useEffect(()=>{gg(R).then(X=>{F&&F.length>0&&(X=tu(X,F)),P(X),F&&F.length>0?pe(F[0].code.toLowerCase()):pe("en")})},[R,F]);const oe=J.find(X=>X.code?.toLowerCase()===N||X.name?.toLowerCase()===N),le=()=>S(!V),ne=X=>{pe(X.code.toLowerCase()),O(X),S(!1)};return Sa.useEffect(()=>{const X=xe=>{H.current&&!H.current.contains(xe.target)&&S(!1)};return document.addEventListener("mousedown",X),()=>document.removeEventListener("mousedown",X)},[]),He.jsxs("div",{ref:H,className:"language-dropdown",children:[He.jsx("button",{onClick:le,className:"language-button",style:{borderColor:Y},children:oe?.code?.toUpperCase()||"EN"}),V&&He.jsxs("div",{className:"language-dropdown-popover",children:[He.jsx("div",{className:"popover-header",children:"Choose Language"}),He.jsx("div",{className:"language-list",children:J.map((X,xe)=>He.jsx("div",{className:`language-item ${oe?.code===X.code?"selected":""}`,onClick:()=>ne(X),children:X.native},xe))})]})]})}var Wo={},Go={},In={},lf;function Bf(){if(lf)return In;lf=1,Object.defineProperty(In,"__esModule",{value:!0}),In.baseAssetPath=void 0;const O=typeof window<"u"&&typeof window.document<"u"?window.document.currentScript:null;let R="/";return O&&(R=O.src.replace(/#.*$/,"").replace(/\?.*$/,"").replace(/\/[^/]+$/,"/")),In.baseAssetPath=R,In}var Cn={},df;function ou(){if(df)return Cn;df=1,Object.defineProperty(Cn,"__esModule",{value:!0}),Cn.defaultModelFetcher=void 0;const x=O=>fetch(O).then(R=>R.arrayBuffer());return Cn.defaultModelFetcher=x,Cn}var ei={},An={},pf;function Ln(){if(pf)return An;pf=1,Object.defineProperty(An,"__esModule",{value:!0}),An.log=void 0;const x=O=>R=>{console.log(`VAD | ${O} >`,R)};return An.log={error:x("error"),debug:x("debug"),warn:x("warn")},An}var zn={},cf;function ys(){if(cf)return zn;cf=1,Object.defineProperty(zn,"__esModule",{value:!0}),zn.Message=void 0;var x;return(function(O){O.AudioFrame="AUDIO_FRAME",O.SpeechStart="SPEECH_START",O.VADMisfire="VAD_MISFIRE",O.SpeechEnd="SPEECH_END",O.SpeechStop="SPEECH_STOP",O.SpeechRealStart="SPEECH_REAL_START",O.FrameProcessed="FRAME_PROCESSED"})(x||(zn.Message=x={})),zn}var hf;function uu(){if(hf)return ei;hf=1,Object.defineProperty(ei,"__esModule",{value:!0}),ei.FrameProcessor=ei.validateOptions=ei.defaultFrameProcessorOptions=void 0;const x=Ln(),O=ys();ei.defaultFrameProcessorOptions={positiveSpeechThreshold:.3,negativeSpeechThreshold:.25,preSpeechPadMs:800,redemptionMs:1400,minSpeechMs:400,submitUserSpeechOnPause:!1};function R(P){(P.positiveSpeechThreshold<0||P.positiveSpeechThreshold>1)&&x.log.error("positiveSpeechThreshold should be a number between 0 and 1"),(P.negativeSpeechThreshold<0||P.negativeSpeechThreshold>P.positiveSpeechThreshold)&&x.log.error("negativeSpeechThreshold should be between 0 and positiveSpeechThreshold"),P.preSpeechPadMs<0&&x.log.error("preSpeechPadMs should be positive"),P.redemptionMs<0&&x.log.error("redemptionMs should be positive"),P.minSpeechMs<0&&x.log.error("minSpeechMs should be positive")}ei.validateOptions=R;const F=P=>{const V=P.reduce((H,N)=>(H.push(H.at(-1)+N.length),H),[0]),S=new Float32Array(V.at(-1));return P.forEach((H,N)=>{const pe=V[N];S.set(H,pe)}),S};function Y(P,V){const S=Math.floor(P.redemptionMs/V),H=Math.floor(P.preSpeechPadMs/V),N=Math.floor(P.minSpeechMs/V);return{redemptionFrames:S,preSpeechPadFrames:H,minSpeechFrames:N}}class J{constructor(V,S,H,N){this.modelProcessFunc=V,this.modelResetFunc=S,this.options=H,this.msPerFrame=N,this.speaking=!1,this.redemptionCounter=0,this.speechFrameCount=0,this.active=!1,this.speechRealStartFired=!1,this.setOptions=ne=>{this.options={...this.options,...ne};const{redemptionFrames:X,preSpeechPadFrames:xe,minSpeechFrames:Fe}=Y(this.options,this.msPerFrame);this.redemptionFrames=X,this.preSpeechPadFrames=xe,this.minSpeechFrames=Fe},this.reset=()=>{this.speaking=!1,this.speechRealStartFired=!1,this.audioBuffer=[],this.modelResetFunc(),this.redemptionCounter=0,this.speechFrameCount=0},this.pause=ne=>{this.active=!1,this.options.submitUserSpeechOnPause?this.endSegment(ne):this.reset()},this.resume=()=>{this.active=!0},this.endSegment=ne=>{const X=this.audioBuffer;this.audioBuffer=[];const xe=this.speaking;if(this.reset(),xe)if(X.reduce((Je,be)=>be.isSpeech?Je+1:Je,0)>=this.minSpeechFrames){const Je=F(X.map(be=>be.frame));ne({msg:O.Message.SpeechEnd,audio:Je})}else ne({msg:O.Message.VADMisfire});return{}},this.process=async(ne,X)=>{if(!this.active)return;const xe=await this.modelProcessFunc(ne),Fe=xe.isSpeech>=this.options.positiveSpeechThreshold;if(X({probs:xe,msg:O.Message.FrameProcessed,frame:ne}),this.audioBuffer.push({frame:ne,isSpeech:Fe}),Fe&&(this.speechFrameCount++,this.redemptionCounter=0),Fe&&!this.speaking&&(this.speaking=!0,X({msg:O.Message.SpeechStart})),this.speaking&&this.speechFrameCount===this.minSpeechFrames&&!this.speechRealStartFired&&(this.speechRealStartFired=!0,X({msg:O.Message.SpeechRealStart})),xe.isSpeech<this.options.negativeSpeechThreshold&&this.speaking&&++this.redemptionCounter>=this.redemptionFrames){this.redemptionCounter=0,this.speechFrameCount=0,this.speaking=!1,this.speechRealStartFired=!1;const Je=this.audioBuffer;if(this.audioBuffer=[],Je.reduce((_e,we)=>we.isSpeech?_e+1:_e,0)>=this.minSpeechFrames){const _e=F(Je.map(we=>we.frame));X({msg:O.Message.SpeechEnd,audio:_e})}else X({msg:O.Message.VADMisfire})}if(!this.speaking){for(;this.audioBuffer.length>this.preSpeechPadFrames;)this.audioBuffer.shift();this.speechFrameCount=0}},this.audioBuffer=[];const{redemptionFrames:pe,preSpeechPadFrames:oe,minSpeechFrames:le}=Y(this.options,this.msPerFrame);this.redemptionFrames=pe,this.preSpeechPadFrames=oe,this.minSpeechFrames=le,this.reset()}}return ei.FrameProcessor=J,ei}var ti={},Ho={exports:{}},ff;function yg(){return ff||(ff=1,(function(x,O){var R=(()=>{var F=Object.defineProperty,Y=Object.getOwnPropertyDescriptor,J=Object.getOwnPropertyNames,P=Object.prototype.hasOwnProperty,V=(e=>typeof _r<"u"?_r:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof _r<"u"?_r:t)[r]}):e)(function(e){if(typeof _r<"u")return _r.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),S=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(i){throw r=[i],i}},H=(e,t)=>{for(var r in t)F(e,r,{get:t[r],enumerable:!0})},N=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of J(t))!P.call(e,a)&&a!==r&&F(e,a,{get:()=>t[a],enumerable:!(i=Y(t,a))||i.enumerable});return e},pe=e=>N(F({},"__esModule",{value:!0}),e),oe,le,ne,X,xe,Fe,Je,be=S(()=>{"use strict";oe=new Map,le=[],ne=new WeakMap,X=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=oe.get(e);if(i===void 0)oe.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let a=le.indexOf(e);a!==-1&&le.splice(a,1);for(let n=0;n<le.length;n++)if(oe.get(le[n]).priority<=r){le.splice(n,0,e);return}le.push(e)}return}throw new TypeError("not a valid backend")},xe=async e=>{let t=oe.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let i=t.backend,a=ne.get(i);t.initPromise=a?a.then(async()=>i.init(e),async()=>i.init(e)):i.init(e),ne.set(i,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Fe=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),i=r.length===0?le:r,a,n=[],s=new Set;for(let u of i){let l=await xe(u);typeof l=="string"?n.push({name:u,err:l}):(a||(a=l),a===l&&s.add(u))}if(!a)throw new Error(`no available backend found. ERR: ${n.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:l}of n)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${l}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[a,new Proxy(e,{get:(u,l)=>l==="executionProviders"?o:Reflect.get(u,l)})]},Je=async()=>{let e=[];for(let r of le){if(typeof oe.get(r).backend.createLoraAdapterHandler!="function")continue;let i=await xe(r);if(typeof i!="string")return i;e.push({name:r,err:i})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),_e=S(()=>{"use strict";be()}),we,Qe=S(()=>{"use strict";we="1.31.1"}),Ve,ye,Ue=S(()=>{"use strict";Qe(),Ve="warning",ye={wasm:{},webgl:{},webgpu:{},versions:{common:we},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Ve=e}},get logLevel(){return Ve}},Object.defineProperty(ye,"logLevel",{enumerable:!0})}),se,mt=S(()=>{"use strict";Ue(),se=ye}),dt,Xe,qe,et,Oe,nt,jt=S(()=>{"use strict";Ue(),dt=(e,t)=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||console.timeStamp(`${e}::ORT::${t}`)},Xe=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let a=0;a<r.length;a++){if(i&&!r[a].includes("TRACE_FUNC")){let n=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(n+=`::${t}`),dt("CPU",n);return}r[a].includes("TRACE_FUNC")&&(i=!0)}},qe=e=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||Xe("BEGIN",e)},et=e=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||Xe("END",e)},Oe=e=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||console.time(`ORT::${e}`)},nt=e=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||console.timeEnd(`ORT::${e}`)}}),bt,Kt=S(()=>{"use strict";be(),jt(),bt=class Df{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(qe(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await Je(),i=await r.createLoraAdapterHandler(t);return et(),new Df(r,i)}async release(){return this.handler.dispose()}}}),vr,$r,xr=S(()=>{"use strict";vr=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let a,n;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],n=e.dims[3]):(a=e.dims[3],n=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",o=t?.norm,u,l;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?l=[0,0,0,0]:typeof o.bias=="number"?l=[o.bias,o.bias,o.bias,o.bias]:(l=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(l[3]=o.bias[3]));let d=n*a,c=0,h=d,m=d*2,f=-1;s==="RGBA"?(c=0,h=d,m=d*2,f=d*3):s==="RGB"?(c=0,h=d,m=d*2):s==="RBG"&&(c=0,m=d,h=d*2);for(let _=0;_<n;_++)for(let T=0;T<a;T++){let b=(e.data[c++]-l[0])*u[0],w=(e.data[h++]-l[1])*u[1],k=(e.data[m++]-l[2])*u[2],E=f===-1?255:(e.data[f++]-l[3])*u[3];i.fillStyle="rgba("+b+","+w+","+k+","+E+")",i.fillRect(T,_,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},$r=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let a,n,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],n=e.dims[1],s=e.dims[3]):(a=e.dims[3],n=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t?.norm,l,d;u===void 0||u.mean===void 0?l=[255,255,255,255]:typeof u.mean=="number"?l=[u.mean,u.mean,u.mean,u.mean]:(l=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(l[3]=u.mean[3])),u===void 0||u.bias===void 0?d=[0,0,0,0]:typeof u.bias=="number"?d=[u.bias,u.bias,u.bias,u.bias]:(d=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(d[3]=u.bias[3]));let c=n*a;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let h=4,m=0,f=1,_=2,T=3,b=0,w=c,k=c*2,E=-1;o==="RGBA"?(b=0,w=c,k=c*2,E=c*3):o==="RGB"?(b=0,w=c,k=c*2):o==="RBG"&&(b=0,k=c,w=c*2),i=r.createImageData(a,n);for(let I=0;I<n*a;m+=h,f+=h,_+=h,T+=h,I++)i.data[m]=(e.data[b++]-d[0])*l[0],i.data[f]=(e.data[w++]-d[1])*l[1],i.data[_]=(e.data[k++]-d[2])*l[2],i.data[T]=E===-1?255:(e.data[E++]-d[3])*l[3]}else throw new Error("Can not access image data");return i}}),It,Ft,cr,Zt,Ct,Ut,pt=S(()=>{"use strict";sr(),It=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,a=t.norm??{mean:255,bias:0},n,s;typeof a.mean=="number"?n=[a.mean,a.mean,a.mean,a.mean]:n=[a.mean[0],a.mean[1],a.mean[2],a.mean[3]??255],typeof a.bias=="number"?s=[a.bias,a.bias,a.bias,a.bias]:s=[a.bias[0],a.bias[1],a.bias[2],a.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",l=r*i,d=u==="RGBA"?new Float32Array(l*4):new Float32Array(l*3),c=4,h=0,m=1,f=2,_=3,T=0,b=l,w=l*2,k=-1;o==="RGB"&&(c=3,h=0,m=1,f=2,_=-1),u==="RGBA"?k=l*3:u==="RBG"?(T=0,w=l,b=l*2):u==="BGR"&&(w=0,b=l,T=l*2);for(let E=0;E<l;E++,h+=c,f+=c,m+=c,_+=c)d[T++]=(e[h]+s[0])/n[0],d[b++]=(e[m]+s[1])/n[1],d[w++]=(e[f]+s[2])/n[2],k!==-1&&_!==-1&&(d[k++]=(e[_]+s[3])/n[3]);return u==="RGBA"?new je("float32",d,[1,4,r,i]):new je("float32",d,[1,3,r,i])},Ft=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,a=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,n=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},l=d=>typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||d instanceof OffscreenCanvas?d.getContext("2d"):null;if(r){let d=u();d.width=e.width,d.height=e.height;let c=l(d);if(c!=null){let h=e.height,m=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(h=t.resizedHeight,m=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=h,o.width=m}else o.tensorFormat="RGBA",o.height=h,o.width=m;c.drawImage(e,0,0),s=c.getImageData(0,0,m,h).data}else throw new Error("Can not access image data")}else if(i){let d,c;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(d=t.resizedHeight,c=t.resizedWidth):(d=e.height,c=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=d,o.width=c,t!==void 0){let h=u();h.width=c,h.height=d;let m=l(h);if(m!=null)m.putImageData(e,0,0),s=m.getImageData(0,0,c,d).data;else throw new Error("Can not access image data")}else s=e.data}else if(a){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let d=u();d.width=e.width,d.height=e.height;let c=l(d);if(c!=null){let h=e.height,m=e.width;return c.drawImage(e,0,0,m,h),s=c.getImageData(0,0,m,h).data,o.height=h,o.width=m,It(s,o)}else throw new Error("Can not access image data")}else{if(n)return new Promise((d,c)=>{let h=u(),m=l(h);if(!e||!m)return c();let f=new Image;f.crossOrigin="Anonymous",f.src=e,f.onload=()=>{h.width=f.width,h.height=f.height,m.drawImage(f,0,0,h.width,h.height);let _=m.getImageData(0,0,h.width,h.height);o.height=h.height,o.width=h.width,d(It(_.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return It(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},cr=(e,t)=>{let{width:r,height:i,download:a,dispose:n}=t,s=[1,i,r,4];return new je({location:"texture",type:"float32",texture:e,dims:s,download:a,dispose:n})},Zt=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:n}=t;return new je({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:a,dispose:n})},Ct=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:n}=t;return new je({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:a,dispose:n})},Ut=(e,t,r)=>new je({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),ht,At,ot,hr,aa=S(()=>{"use strict";ht=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),At=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),ot=!1,hr=()=>{if(!ot){ot=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(ht.set("int64",BigInt64Array),At.set(BigInt64Array,"int64")),t&&(ht.set("uint64",BigUint64Array),At.set(BigUint64Array,"uint64")),i?(ht.set("float16",r),At.set(r,"float16")):ht.set("float16",Uint16Array)}}}),Fr,Xt,fr=S(()=>{"use strict";sr(),Fr=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},Xt=(e,t)=>{switch(e.location){case"cpu":return new je(e.type,e.data,t);case"cpu-pinned":return new je({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new je({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new je({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new je({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),je,sr=S(()=>{"use strict";xr(),pt(),aa(),fr(),je=class{constructor(e,t,r){hr();let i,a;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,a=e.dims,e.location){case"cpu-pinned":{let s=ht.get(i);if(!s)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(i=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=ht.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")i="string",s=e;else if(u==="boolean")i="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",s=Uint8Array.from(e);else{let u=At.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");a=o,this.cpuData=s,this.dataLocation="cpu"}let n=Fr(a);if(this.cpuData&&n!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(n/2)===this.cpuData.length))throw new Error(`Tensor's size(${n}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=a,this.size=n}static async fromImage(e,t){return Ft(e,t)}static fromTexture(e,t){return cr(e,t)}static fromGpuBuffer(e,t){return Zt(e,t)}static fromMLTensor(e,t){return Ct(e,t)}static fromPinnedBuffer(e,t,r){return Ut(e,t,r)}toDataURL(e){return vr(this,e)}toImageData(e){return $r(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Xt(this,e)}}}),st,Qt=S(()=>{"use strict";sr(),st=je}),Sr,_i=S(()=>{"use strict";be(),Kt(),Qt(),jt(),Sr=class Pf{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,i){qe(),Oe("InferenceSession.run");let a={},n={};if(typeof t!="object"||t===null||t instanceof st||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof st)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let d of r){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);a[d]=null}if(typeof i=="object"&&i!==null)n=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,c=Object.getOwnPropertyNames(r);for(let h of this.outputNames)if(c.indexOf(h)!==-1){let m=r[h];(m===null||m instanceof st)&&(d=!0,s=!1,a[h]=m)}if(d){if(typeof i=="object"&&i!==null)n=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else n=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof t[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(s)for(let d of this.outputNames)a[d]=null;let o;if(n.activeLoraAdapters!==void 0){if(!Array.isArray(n.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=n.activeLoraAdapters.map(d=>{if(!(d instanceof bt))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(d.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return d.handler})}let u=await this.handler.run(t,a,n,o),l={};for(let d in u)if(Object.hasOwnProperty.call(u,d)){let c=u[d];c instanceof st?l[d]=c:l[d]=new st(c.type,c.data,c.dims)}return nt("InferenceSession.run"),et(),l}async release(){return this.handler.dispose()}static async create(t,r,i,a){qe(),Oe("InferenceSession.create");let n,s={};if(typeof t=="string"){if(n=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(n=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let d=t,c=0,h=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(c=r,!Number.isSafeInteger(c))throw new RangeError("'byteOffset' must be an integer.");if(c<0||c>=d.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${d.byteLength}).`);if(h=t.byteLength-c,typeof i=="number"){if(h=i,!Number.isSafeInteger(h))throw new RangeError("'byteLength' must be an integer.");if(h<=0||c+h>d.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${d.byteLength-c}].`);if(typeof a=="object"&&a!==null)s=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");n=new Uint8Array(d,c,h)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await Fe(s),l=await o.createInferenceSessionHandler(n,u);return nt("InferenceSession.create"),et(),new Pf(l,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Or,na=S(()=>{"use strict";_i(),Or=Sr}),Rr,Nn=S(()=>{"use strict";Kt(),Rr=bt}),bs=S(()=>{"use strict"}),_s=S(()=>{"use strict"}),vs=S(()=>{"use strict"}),$s=S(()=>{"use strict"}),Ra={};H(Ra,{InferenceSession:()=>Or,LoraAdapter:()=>Rr,TRACE:()=>dt,TRACE_EVENT_BEGIN:()=>Oe,TRACE_EVENT_END:()=>nt,TRACE_FUNC_BEGIN:()=>qe,TRACE_FUNC_END:()=>et,Tensor:()=>st,env:()=>se,registerBackend:()=>X});var _t=S(()=>{"use strict";_e(),mt(),na(),Nn(),Qt(),bs(),_s(),jt(),vs(),$s()}),vi=S(()=>{"use strict"}),Ma={};H(Ma,{default:()=>Ba});var $i,xi,Ba,xs=S(()=>{"use strict";Ih(),Yt(),Ii(),$i="ort-wasm-proxy-worker",xi=globalThis.self?.name===$i,xi&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":zi(r.wasm).then(()=>{_o(r).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:a}=r;vo(a,i).then(()=>{postMessage({type:t})},n=>{postMessage({type:t,err:n})});break}case"copy-from":{let{buffer:i}=r,a=ns(i);postMessage({type:t,out:a});break}case"create":{let{model:i,options:a}=r;xo(i,a).then(n=>{postMessage({type:t,out:n})},n=>{postMessage({type:t,err:n})});break}case"release":So(r),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:a,inputs:n,outputIndices:s,options:o}=r;ko(i,a,n,s,new Array(s.length).fill(null),o).then(u=>{u.some(l=>l[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:u},Io([...n,...u]))},u=>{postMessage({type:t,err:u})});break}case"end-profiling":Eo(r),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),Ba=xi?null:e=>new Worker(e??ut,{type:"classic",name:$i})}),Da,Pa,ut,Si,Vr,Ua,La,Ti,Na,ki,Fa,Ei,Va,Ii=S(()=>{"use strict";vi(),Da=typeof location>"u"?void 0:location.origin,Pa=()=>typeof document<"u"?document.currentScript?.src:typeof self<"u"?self.location?.href:void 0,ut=Pa(),Si=()=>{if(ut&&!ut.startsWith("blob:"))return ut.substring(0,ut.lastIndexOf("/")+1)},Vr=(e,t)=>{try{let r=t??ut;return(r?new URL(e,r):new URL(e)).origin===Da}catch{return!1}},Ua=(e,t)=>{let r=t??ut;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},La=(e,t)=>`${t??"./"}${e}`,Ti=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Na=async e=>(await import(e)).default,ki=(xs(),pe(Ma)).default,Fa=async()=>{if(!ut)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Vr(ut))return[void 0,ki()];let e=await Ti(ut);return[e,ki(e)]},Ei=void 0,Va=async(e,t,r,i)=>{let a=Ei&&!(e||t);if(a)if(ut)a=Vr(ut)||i&&!r;else if(i&&!r)a=!0;else throw new Error("cannot determine the script source URL.");if(a)return[void 0,Ei];{let n="ort-wasm-simd-threaded.jsep.mjs",s=e??Ua(n,t),o=r&&s&&!Vr(s,t),u=o?await Ti(s):s??La(n,t);return[o?u:void 0,await Na(u)]}}}),Ci,qr,Tr,Ai,qa,Wa,Ga,zi,ve,Yt=S(()=>{"use strict";Ii(),qr=!1,Tr=!1,Ai=!1,qa=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Wa=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Ga=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},zi=async e=>{if(qr)return Promise.resolve();if(Tr)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Ai)throw new Error("previous call to 'initializeWebAssembly()' failed.");Tr=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Ga())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Wa())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=qa();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let a=e.wasmPaths,n=typeof a=="string"?a:void 0,s=a?.mjs,o=s?.href??s,u=a?.wasm,l=u?.href??u,d=e.wasmBinary,[c,h]=await Va(o,n,r>1,!!d||!!l),m=!1,f=[];if(t>0&&f.push(new Promise(_=>{setTimeout(()=>{m=!0,_()},t)})),f.push(new Promise((_,T)=>{let b={numThreads:r};if(d)b.wasmBinary=d,b.locateFile=w=>w;else if(l||n)b.locateFile=w=>l??n+w;else if(o&&o.indexOf("blob:")!==0)b.locateFile=w=>new URL(w,o).href;else if(c){let w=Si();w&&(b.locateFile=k=>w+k)}h(b).then(w=>{Tr=!1,qr=!0,Ci=w,_(),c&&URL.revokeObjectURL(c)},w=>{Tr=!1,Ai=!0,T(w)})})),await Promise.race(f),m)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ve=()=>{if(qr&&Ci)return Ci;throw new Error("WebAssembly is not initialized yet.")}}),gt,Wr,he,Oi=S(()=>{"use strict";Yt(),gt=(e,t)=>{let r=ve(),i=r.lengthBytesUTF8(e)+1,a=r._malloc(i);return r.stringToUTF8(e,a,i),t.push(a),a},Wr=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([a,n])=>{let s=t?t+a:a;if(typeof n=="object")Wr(n,s+".",r,i);else if(typeof n=="string"||typeof n=="number")i(s,n.toString());else if(typeof n=="boolean")i(s,n?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof n}`)})},he=e=>{let t=ve(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetLastError(a,a+i);let n=Number(t.getValue(a,i===4?"i32":"i64")),s=t.getValue(a+i,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${n}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),Ha,Ss=S(()=>{"use strict";Yt(),Oi(),Ha=(e,t)=>{let r=ve(),i=0,a=[],n=e||{};try{if(e?.logSeverityLevel===void 0)n.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)n.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(n.terminate=!1);let s=0;e?.tag!==void 0&&(s=gt(e.tag,a)),i=r._OrtCreateRunOptions(n.logSeverityLevel,n.logVerbosityLevel,!!n.terminate,s),i===0&&he("Can't create run options."),e?.extra!==void 0&&Wr(e.extra,"",new WeakSet,(o,u)=>{let l=gt(o,a),d=gt(u,a);r._OrtAddRunConfigEntry(i,l,d)!==0&&he(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(i,o)!==0&&he("Can't add an active LoRA adapter.");return[i,a]}catch(s){throw i!==0&&r._OrtReleaseRunOptions(i),a.forEach(o=>r._free(o)),s}}}),ja,Ka,Za,Wt,Xa,Qa,Ts=S(()=>{"use strict";Yt(),Oi(),ja=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Ka=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Za=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Wt=(e,t,r,i)=>{let a=gt(t,i),n=gt(r,i);ve()._OrtAddSessionConfigEntry(e,a,n)!==0&&he(`Can't set a session config entry: ${t} - ${r}.`)},Xa=async(e,t,r)=>{let i=t.executionProviders;for(let a of i){let n=typeof a=="string"?a:a.name,s=[],o;switch(n){case"webnn":if(n="WEBNN",Wt(e,"session.disable_quant_qdq","1",r),Wt(e,"session.disable_qdq_constant_folding","1",r),typeof a!="string"){let h=a?.deviceType;h&&Wt(e,"deviceType",h,r)}break;case"webgpu":if(n="JS",typeof a!="string"){let h=a;if(h?.preferredLayout){if(h.preferredLayout!=="NCHW"&&h.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${h.preferredLayout}`);Wt(e,"preferredLayout",h.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${n}`)}let u=s.length,l=0,d=0;if(u>0){l=ve()._malloc(u*ve().PTR_SIZE),r.push(l),d=ve()._malloc(u*ve().PTR_SIZE),r.push(d);for(let h=0;h<u;h++)ve().setValue(l+h*ve().PTR_SIZE,s[h][0],"*"),ve().setValue(d+h*ve().PTR_SIZE,s[h][1],"*")}let c;if(o===void 0){let h=gt(n,r);c=await ve()._OrtAppendExecutionProvider(e,h,l,d,u)}c!==0&&he(`Can't append execution provider: ${n}.`)}},Qa=async e=>{let t=ve(),r=0,i=[],a=e||{};Za(a);try{let n=ja(a.graphOptimizationLevel??"all"),s=Ka(a.executionMode??"sequential"),o=typeof a.logId=="string"?gt(a.logId,i):0,u=a.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let l=a.logVerbosityLevel??0;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log verbosity level is not valid: ${l}`);let d=typeof a.optimizedModelFilePath=="string"?gt(a.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(n,!!a.enableCpuMemArena,!!a.enableMemPattern,s,!!a.enableProfiling,0,o,u,l,d),r===0&&he("Can't create session options."),a.executionProviders&&await Xa(r,a,i),a.enableGraphCapture!==void 0){if(typeof a.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${a.enableGraphCapture}`);Wt(r,"enableGraphCapture",a.enableGraphCapture.toString(),i)}if(a.freeDimensionOverrides)for(let[c,h]of Object.entries(a.freeDimensionOverrides)){if(typeof c!="string")throw new Error(`free dimension override name must be a string: ${c}`);if(typeof h!="number"||!Number.isInteger(h)||h<0)throw new Error(`free dimension override value must be a non-negative integer: ${h}`);let m=gt(c,i);t._OrtAddFreeDimensionOverride(r,m,h)!==0&&he(`Can't set a free dimension override: ${c} - ${h}.`)}return a.extra!==void 0&&Wr(a.extra,"",new WeakSet,(c,h)=>{Wt(r,c,h,i)}),[r,i]}catch(n){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&he("Can't release session options."),i.forEach(s=>t._free(s)),n}}}),Jt,er,tr,Ri,Mi,Bi,Di,sa,$e=S(()=>{"use strict";Jt=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},er=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},tr=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((a,n)=>a*n,1);return r>0?Math.ceil(i*r):void 0},Ri=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Mi=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Bi=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Di=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",sa=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Gr,Pi=S(()=>{"use strict";vi(),Gr=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let a=t.body.getReader(),n;try{n=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let u=Math.ceil(i/65536);n=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await a.read();if(o)break;let l=u.byteLength;new Uint8Array(n,s,l).set(u),s+=l}return new Uint8Array(n,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Ya,oa,ua,Mr,la,da,We,or=S(()=>{"use strict";$e(),Ya=["V","I","W","E","F"],oa=(e,t)=>{console.log(`[${Ya[e]},${new Date().toISOString()}]${t}`)},la=(e,t)=>{ua=e,Mr=t},da=(e,t)=>{let r=Mi(e),i=Mi(ua);r>=i&&oa(r,typeof t=="function"?t():t)},We=(...e)=>{Mr&&da(...e)}}),pa,mr,D,gr,Ja,en,ca,Ee=S(()=>{"use strict";pa=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},mr=class{static calcShape(e,t,r=!1){let i=e.length,a=t.length;if(i===0)return t;if(a===0)return e;let n=Math.max(e.length,t.length),s=new Array(n);if(r){if(i<2||a<2)return;let o=pa.calcMatMulShape([e[i-2],e[i-1]],[t[a-2],t[a-1]]);if(o===void 0)return;[s[n-2],s[n-1]]=o}for(let o=r?3:1;o<=n;o++){let u=i-o<0?1:e[i-o],l=a-o<0?1:t[a-o];if(u!==l&&u>1&&l>1)return;let d=Math.max(u,l);if(u&&l)s[n-o]=Math.max(u,l);else{if(d>1)return;s[n-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let a=1;a<=r;a++)if(e[r-a]!==1&&e[r-a]!==t[i-a])return!1;return!0}},D=class fs{static size(t){return fs.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let a=new Array(i),n=i-1;for(;n>=0;){if(t[n]%r===0){a[n]=t[n]/r;break}if(r%t[n]!==0)throw new Error("cannot convert shape");a[n]=1,r/=t[n],n--}for(n--;n>=0;n--)a[n]=t[n];return a}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return fs.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return fs.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let a=1;for(let n=r;n<i;n++){if(t[n]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");a*=Number(t[n])}return a}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let a=r-3;a>=0;--a)i[a]=i[a+1]*t[a+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((a,n)=>a+r[n]+r[n+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,a)=>i===r[a])}},gr=class gi{static adjustPoolAttributes(t,r,i,a,n,s){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=i.length?i.push(r[o+2]):i[o]=r[o+2];for(let o=0;o<i.length;o++)if(o<a.length){if(a[o]<0)throw new Error("strides should be greater than or equal to 1")}else a.push(1);for(let o=0;o<i.length;o++)if(o<n.length){if(n[o]<0)throw new Error("dilations should be greater than or equal to 1")}else n.push(1);for(let o=0;o<i.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<i.length;o++){if(i[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=i[o]||s[o+i.length]>=i[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,a,n,s,o){if(o){if(n.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(a.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)gi.adjustPadAndReturnShape(t[u+(s?1:2)],r[u],i[u],a[u],n,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,i,a,n,s,o,u=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let l=[r[0],r[1]];return gi.computeShapeHelper(t,r,l,i,a,n,s,o,u),l}static computeConvOutputShape(t,r,i,a,n,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return gi.computeShapeHelper(!1,t,u,i,a,n,s,o),u}static computeShapeHelper(t,r,i,a,n,s,o,u,l=0){if(t)for(let d=0;d<r.length-2;d++)i.push(1);else for(let d=0;d<r.length-2;d++)i.push(gi.adjustPadAndReturnShape(r[d+2],a[d],n[d],s[d],o,d,d+r.length-2,u,l))}static computeOutputSize(t,r,i,a,n){let s=Math.floor(t/r)+1;return n===1&&(s=Math.ceil(t/r)+1,(s-1)*r>=i+a&&(s-=1)),s}static adjustPadAndReturnShape(t,r,i,a,n,s,o,u,l=0){let d=i*(a-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return n[s]=0,n[o]=0,gi.computeOutputSize(t-d,r,t,0,l);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let c=(Math.floor((t+r-1)/r)-1)*r+a-t;return n[s]=Math.floor(u==="SAME_LOWER"?(c+1)/2:c/2),n[o]=c-n[s],gi.computeOutputSize(t+n[s]+n[o]-d,r,t,n[s],l)}default:throw new Error("Unsupported AutoPad type")}else return gi.computeOutputSize(t+n[s]+n[o]-d,r,t,n[s],l)}},Ja=class{static getShapeOfGemmResult(e,t,r,i,a){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let n,s,o;t?(n=e[1],s=e[0]):(n=e[0],s=e[1]);let u=-1;if(i?(o=r[0],u=1):(o=r[1],u=0),r[u]!==s)throw new Error("dimension mismatch");if(n<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(a&&!mr.isValidBroadcast(a,[n,o]))throw new Error("gemm: invalid bias shape for broadcast");return[n,o,s]}},en=-34028234663852886e22,ca=34028234663852886e22}),Ui,ha=S(()=>{"use strict";$e(),Ui=(e,t)=>new(Ri(t))(e)}),fa,ur,Vt,Hr,jr,si,oi,Li,ui,Br,Dr,Fn=S(()=>{"use strict";$e(),or(),fa=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),ur=(e,t)=>{if(t==="int32")return e;let r=fa.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let a=e.byteLength/i,n=new(Ri(t))(e.buffer,e.byteOffset,a);switch(t){case"int64":case"uint64":{let s=new Int32Array(a);for(let o=0;o<a;o++){let u=n[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&n.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(n,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Vt=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let a=BigInt64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"uint64":{if(i.some(n=>n<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let a=BigUint64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"int8":{if(i.some(n=>n<-128||n>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let a=Int8Array.from(i,Number);return new Uint8Array(a.buffer)}case"uint8":{if(i.some(a=>a<0||a>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(n=>n<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let a=Uint32Array.from(i,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Hr=1,jr=()=>Hr++,si=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),oi=(e,t)=>{let r=fa.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,a)=>i*a)*r/8):0},Li=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:a,shape:n,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=a,this.tensorShape=n,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return oi(this.dataType,this.tensorShape)}destroy(){We("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Vt(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,a)=>i===r[a])}setIsDataConverted(e){this.isDataConverted=e}},ui=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let a=this.tensorManager.getMLContext(e),n=this.tensorManager.getMLOpSupportLimits(e),s;if(!n?.input.dataTypes.includes(t)){if(s=si.get(t),!s||!n?.input.dataTypes.includes(s))throw new Error(`WebNN backend does not support data type: ${t}`);We("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(a,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==oi(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=ur(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else We("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Vt(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Br=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=jr();return this.tensorTrackersById.set(e,new ui(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,a){We("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${a}}`);let n=this.tensorTrackersById.get(t);if(!n)throw new Error("Tensor not found.");return n.ensureTensor(e,r,i,a)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){We("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let a=this.getMLContext(e),n=jr(),s=new Li({sessionId:e,context:a,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(n,new ui(this,s)),this.externalTensors.add(s),n}async getCachedTensor(e,t,r,i,a,n,s){let o=this.getMLContext(e);for(let[l,d]of this.freeTensors.entries())if(d.canReuseTensor(o,t,r)){We("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let c=this.freeTensors.splice(l,1)[0];return c.sessionId=e,c}We("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:i,writable:a,readable:n});return new Li({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Dr=(...e)=>new Br(...e)}),li,tn,rn,Vn=S(()=>{"use strict";$e(),Yt(),ha(),Fn(),or(),li=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),tn=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((a,n)=>a===i[n]&&e[a]===t[a])},rn=class{constructor(e){this.tensorManager=Dr(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,la(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){We("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){We("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)We("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>tn(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(a=>a.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){We("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,a){let n=li.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,n,i,a)}async createTemporaryTensor(e,t,r){We("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=li.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let a=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,a,i,r,!1);let n=this.temporarySessionTensorIds.get(e);return n?n.push(a):this.temporarySessionTensorIds.set(e,[a]),a}uploadTensor(e,t){if(!ve().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");We("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Ui(r,t)}}registerMLTensor(e,t,r,i){let a=li.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);let n=this.tensorManager.registerTensor(e,t,a,i);return We("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${a}, dimensions: ${i}} -> {tensorId: ${n}}`),n}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=li.get(Jt(t)),a=this.mlOpSupportLimitsBySessionId.get(e);return typeof i>"u"?!1:r?!!a?.input.dataTypes.includes(i):!!a?.output.dataTypes.includes(i)}flush(){}}}),ma=S(()=>{"use strict"}),ga,Ni,Fi,an,wa,Vi,ya,ba,nn,qn=S(()=>{"use strict";or(),ma(),ga=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Ni=[],Fi=e=>Math.ceil(Number(e)/16)*16,an=e=>{for(let t=0;t<Ni.length;t++){let r=Ni[t];if(e<=r)return r}return Math.ceil(e/16)*16},wa=1,Vi=()=>wa++,ya=async(e,t,r,i)=>{let a=Fi(r),n=e.device.createBuffer({size:a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,n,0,a),e.flush(),await n.mapAsync(GPUMapMode.READ);let o=n.getMappedRange();if(i){let u=i();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{n.destroy()}},ba=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of ga)Ni.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,a=t.byteLength,n=Fi(a),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==a)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${a}`);if(n===a&&i%4===0)this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,r,i,a);else{let o=new Uint8Array(n);o.set(t),this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,o,0,n)}We("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let a=Fi(r.originalSize),n=this.backend.getCommandEncoder();this.backend.endComputePass(),n.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,a)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return We("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=Vi();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),We("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),We("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=an(e),i,a=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,n=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(a||n){let o=(a?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?i=o.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let s={id:Vi(),type:0,buffer:i};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),We("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return We("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await ya(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=ga.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(We("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},nn=(...e)=>new ba(...e)}),Wn,Ke,ct=S(()=>{"use strict";Wn=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Ke=e=>new Wn(e)}),Kr,di,wt,vt,ge,lt,sn,pi,p,g,$,y,v,B,W,A,M,U=S(()=>{"use strict";$e(),Ee(),Kr=64,di=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},wt=(e,t=1)=>{let r=di(e,t);return typeof r=="string"?r:r[0]},vt=(e,t=1)=>{let r=di(e,t);return typeof r=="string"?r:r[1]},ge=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:D.computeStrides(r)})}),t},lt=e=>e%4===0?4:e%2===0?2:1,sn=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,pi=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,p=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,g=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,$=(e,t,r,i,a)=>{let n=typeof r=="number",s=n?r:r.length,o=[...new Array(s).keys()],u=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,l=di(t,a),d=typeof l=="string"?l:l[1],c=typeof l=="string"?l:l[0],h={indices:u,value:d,storage:c,tensor:t},m=ie=>typeof ie=="string"?ie:`${ie}u`,f={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},_=n?"uniforms.":"",T=`${_}${e}_shape`,b=`${_}${e}_strides`,w="";for(let ie=0;ie<s-1;ie++)w+=`
    let dim${ie} = current / ${g(b,ie,s)};
    let rest${ie} = current % ${g(b,ie,s)};
    indices[${ie}] = dim${ie};
    current = rest${ie};
    `;w+=`indices[${s-1}] = current;`;let k=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${h.indices} {
    var indices: ${h.indices};
    var current = offset;
    ${w}
    return indices;
  }`,E=ie=>(f.offsetToIndices=!0,s<2?ie:`o2i_${e}(${ie})`),I=[];if(s>=2)for(let ie=s-1;ie>=0;ie--)I.push(`${g(b,ie,s)} * (indices[${ie}])`);let C=s<2?"":`
  fn i2o_${e}(indices: ${h.indices}) -> u32 {
    return ${I.join("+")};
  }`,z=ie=>(f.indicesToOffset=!0,s<2?ie:`i2o_${e}(${ie})`),L=(...ie)=>s===0?"0u":`${h.indices}(${ie.map(m).join(",")})`,ee=(ie,fe)=>s<2?`${ie}`:`${g(ie,fe,s)}`,de=(ie,fe,ce)=>s<2?`${ie}=${ce};`:`${g(ie,fe,s)}=${ce};`,De={},Te=(ie,fe)=>{f.broadcastedIndicesToOffset=!0;let ce=`${fe.name}broadcastedIndicesTo${e}Offset`;if(ce in De)return`${ce}(${ie})`;let me=[];for(let zt=s-1;zt>=0;zt--){let fi=fe.indicesGet("outputIndices",zt+fe.rank-s);me.push(`${ee(b,zt)} * (${fi} % ${ee(T,zt)})`)}return De[ce]=`fn ${ce}(outputIndices: ${fe.type.indices}) -> u32 {
             return ${me.length>0?me.join("+"):"0u"};
           }`,`${ce}(${ie})`},Ae=(ie,fe)=>(()=>{if(h.storage===h.value)return`${e}[${ie}]=${fe};`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`${e}[${ie}]=vec2<u32>(u32(${fe}), select(0u, 0xFFFFFFFFu, ${fe} < 0));`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`${e}[${ie}]=vec2<u32>(u32(${fe}), 0u);`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`${e}[${ie}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${fe}));`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),ze=ie=>(()=>{if(h.storage===h.value)return`${e}[${ie}]`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`i32(${e}[${ie}].x)`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`u32(${e}[${ie}].x)`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${ie}] & 0xFFu), bool(${e}[${ie}] & 0xFF00u), bool(${e}[${ie}] & 0xFF0000u), bool(${e}[${ie}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),Re=s<2?"":`
  fn get_${e}ByIndices(indices: ${h.indices}) -> ${d} {
    return ${ze(`i2o_${e}(indices)`)};
  }`,ke=s<2?"":(()=>{let ie=o.map(ce=>`d${ce}: u32`).join(", "),fe=o.map(ce=>`d${ce}`).join(", ");return`
  fn get_${e}(${ie}) -> ${d} {
    return get_${e}ByIndices(${L(fe)});
  }`})(),ae=(...ie)=>{if(ie.length!==s)throw new Error(`indices length must be ${s}`);let fe=ie.map(m).join(",");return s===0?ze("0u"):s===1?ze(fe[0]):(f.get=!0,f.getByIndices=!0,f.indicesToOffset=!0,`get_${e}(${fe})`)},tt=ie=>s<2?ze(ie):(f.getByIndices=!0,f.indicesToOffset=!0,`get_${e}ByIndices(${ie})`),Ne=s<2?"":`
  fn set_${e}ByIndices(indices: ${h.indices}, value: ${d}) {
    ${Ae(`i2o_${e}(indices)`,"value")}
  }`,Be=s<2?"":(()=>{let ie=o.map(ce=>`d${ce}: u32`).join(", "),fe=o.map(ce=>`d${ce}`).join(", ");return`
  fn set_${e}(${ie}, value: ${d}) {
    set_${e}ByIndices(${L(fe)}, value);
  }`})();return{impl:()=>{let ie=[],fe=!1;return f.offsetToIndices&&(ie.push(k),fe=!0),f.indicesToOffset&&(ie.push(C),fe=!0),f.broadcastedIndicesToOffset&&(Object.values(De).forEach(ce=>ie.push(ce)),fe=!0),f.set&&(ie.push(Be),fe=!0),f.setByIndices&&(ie.push(Ne),fe=!0),f.get&&(ie.push(ke),fe=!0),f.getByIndices&&(ie.push(Re),fe=!0),!n&&fe&&ie.unshift(`const ${T} = ${h.indices}(${r.join(",")});`,`const ${b} = ${h.indices}(${D.computeStrides(r).join(",")});`),ie.join(`
`)},type:h,offsetToIndices:E,indicesToOffset:z,broadcastedIndicesToOffset:Te,indices:L,indicesGet:ee,indicesSet:de,set:(...ie)=>{if(ie.length!==s+1)throw new Error(`indices length must be ${s}`);let fe=ie[s];if(typeof fe!="string")throw new Error("value must be string");let ce=ie.slice(0,s).map(m).join(",");return s===0?Ae("0u",fe):s===1?Ae(ce[0],fe):(f.set=!0,f.setByIndices=!0,f.indicesToOffset=!0,`set_${e}(${ce}, ${fe})`)},setByOffset:Ae,setByIndices:(ie,fe)=>s<2?Ae(ie,fe):(f.setByIndices=!0,f.indicesToOffset=!0,`set_${e}ByIndices(${ie}, ${fe});`),get:ae,getByOffset:ze,getByIndices:tt,usage:i,name:e,strides:b,shape:T,rank:s}},y=(e,t,r,i=1)=>$(e,t,r,"input",i),v=(e,t,r,i=1)=>$(e,t,r,"output",i),B=(e,t,r)=>$(e,t,r,"atomicOutput",1),W=(e,t,r,i=1)=>$(e,t,r,"internal",i),A=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Kr){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let a=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,n=a?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=a?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${n}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let a=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${a}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},M=(e,t)=>new A(e,t)}),G,re,te,ue,Se,rt,Ge,Ie,Ce,Me=S(()=>{"use strict";$e(),Ee(),ct(),U(),G=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},re=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),te=(e,t)=>D.sortBasedOnPerm(e,re(e.length,t)),ue=(e,t,r,i)=>{let a=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let n=0;n<t;++n)a+=`a[${e[n]}]=i[${n}];`;return a+="return a;}"},Se=(e,t)=>{let r=[],i=[];for(let a=0;a<e.length;++a)e[a]!==1&&r.push(e[a]),e[t[a]]!==1&&i.push(t[a]);return{newShape:r,newPerm:i}},rt=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},Ge=(e,t)=>{let r=e.dataType,i=e.dims.length,a=re(i,t),n=te(e.dims,a),s=e.dims,o=n,u=i<2||rt(a,e.dims),l;if(u)return l=f=>{let _=y("input",r,s,4),T=v("output",r,o,4);return`
  ${f.registerUniform("output_size","u32").declareVariables(_,T)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let f=D.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64/4)},programUniforms:[{type:12,data:Math.ceil(f/4)}]}},getShaderSource:l};let{newShape:d,newPerm:c}=Se(e.dims,a),h=D.areEqual(c,[2,3,1]),m=D.areEqual(c,[3,1,2]);if(d.length===2||h||m){s=h?[d[0],d[1]*d[2]]:m?[d[0]*d[1],d[2]]:d,o=[s[1],s[0]];let f=16;return l=_=>{let T=y("a",r,s.length),b=v("output",r,o.length);return`
  ${_.registerUniform("output_size","u32").declareVariables(T,b)}
  var<workgroup> tile : array<array<${b.type.value}, ${f+1}>, ${f}>;
  ${_.mainStart([f,f,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${f} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${f}u + local_id.x;
    let input_row = workgroup_id_x * ${f}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${T.getByIndices(`${T.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${f}u + local_id.x;
    let output_row = workgroup_id_y * ${f}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${b.setByIndices(`${b.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=D.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/f),y:Math.ceil(o[0]/f)},programUniforms:[{type:12,data:_},...ge(s,o)]}},getShaderSource:l}}return l=f=>{let _=y("a",r,s.length),T=v("output",r,o.length);return`
  ${f.registerUniform("output_size","u32").declareVariables(_,T)}

  ${ue(a,i,_,T)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${T.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${T.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let f=D.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...ge(s,o)]}},getShaderSource:l}},Ie=(e,t)=>{G(e.inputs,t.perm),e.compute(Ge(e.inputs[0],t.perm))},Ce=e=>Ke({perm:e.perm})}),Ze,yt,$t,xt,Zr,Gn,on,un,_a,ln,it,Mt,dn,Le,lr,Hn,kr,qi,St,qt,va,$a=S(()=>{"use strict";$e(),Ee(),U(),ks(),Me(),Ze={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},yt={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},$t={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},xt={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Zr=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},Gn=(e,t)=>{let r=[],i=e.length;for(let n=0;n<i;n++)t.indexOf(n)===-1&&r.push(e[n]);let a=t.map(n=>e[n]);return[r,a]},on=(e,t)=>{let r=e.length+t.length,i=[],a=0;for(let n=0;n<r;n++)t.indexOf(n)===-1?i.push(e[a++]):i.push(1);return i},un=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},_a=(e,t)=>{let r=[];if(!un(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},ln=(e,t,r,i,a,n,s)=>{let o=r[0].dims,u=D.size(n),l=D.size(s),d=y("_A",r[0].dataType,o),c=v("output",a,n),h=64;u===1&&(h=256);let m=`
          var<workgroup> aBestValues : array<f32, ${h}>;
       `,f=_=>`
        ${_.registerUniform("reduceSize","u32").declareVariables(d,c)}
        ${m}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${_.mainStart(h)}

          let outputIndex = global_idx / ${h};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${$t[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${h}) {
           let candidate = f32(${d.getByOffset("offset + k")});
           bestValue = ${Ze[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${h}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${yt[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${c.setByOffset("outputIndex",`${i==="mean"?`${c.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${c.type.storage}(${xt[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${h}`,inputDependencies:["type"]},getShaderSource:f,getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:u},programUniforms:[{type:12,data:l}]})}},it=(e,t,r,i)=>{let a=e.inputs.length===1?r:wr(e.inputs,r),n=a.axes;n.length===0&&!a.noopWithEmptyAxes&&(n=e.inputs[0].dims.map((m,f)=>f));let s=D.normalizeAxes(n,e.inputs[0].dims.length),o=s,u=e.inputs[0],l=_a(o,e.inputs[0].dims.length);l.length>0&&(u=e.compute(Ge(e.inputs[0],l),{inputs:[0],outputs:[-1]})[0],o=Zr(o.length,u.dims.length));let[d,c]=Gn(u.dims,o),h=d;a.keepDims&&(h=on(d,s)),e.compute(ln(t,a.cacheKey,[u],i,e.inputs[0].dataType,h,c),{inputs:[u]})},Mt=(e,t)=>{it(e,"ReduceMeanShared",t,"mean")},dn=(e,t)=>{it(e,"ReduceL1Shared",t,"l1")},Le=(e,t)=>{it(e,"ReduceL2Shared",t,"l2")},lr=(e,t)=>{it(e,"ReduceLogSumExpShared",t,"logSumExp")},Hn=(e,t)=>{it(e,"ReduceMaxShared",t,"max")},kr=(e,t)=>{it(e,"ReduceMinShared",t,"min")},qi=(e,t)=>{it(e,"ReduceProdShared",t,"prod")},St=(e,t)=>{it(e,"ReduceSumShared",t,"sum")},qt=(e,t)=>{it(e,"ReduceSumSquareShared",t,"sumSquare")},va=(e,t)=>{it(e,"ReduceLogSumShared",t,"logSum")}}),rr,jn,dr,wr,Lt,Tt,ft,yr,Kn,Zn,lu,du,pu,cu,hu,Er,fu,mu,gu,wu,yu,bu,_u,vu,$u,xu,ks=S(()=>{"use strict";$e(),Ee(),ct(),U(),$a(),rr=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},jn=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],dr=(e,t,r,i,a,n,s=!1,o=!1)=>{let u=[],l=r[0].dims,d=l.length,c=D.normalizeAxes(a,d),h=!o&&c.length===0;l.forEach((_,T)=>{h||c.indexOf(T)>=0?s&&u.push(1):u.push(_)});let m=u.length,f=D.size(u);return{name:e,shaderCache:t,getShaderSource:_=>{let T=[],b=y("_A",r[0].dataType,d),w=v("output",n,m),k=i(b,w,c),E=k[2];for(let I=0,C=0;I<d;I++)h||c.indexOf(I)>=0?(s&&C++,E=`for(var j${I}: u32 = 0; j${I} < ${l[I]}; j${I}++) {
                  ${k[2].includes("last_index")?`let last_index = j${I};`:""}
                  ${b.indicesSet("input_indices",I,`j${I}`)}
                  ${E}
                }`):(T.push(`${b.indicesSet("input_indices",I,w.indicesGet("output_indices",C))};`),C++);return`

        ${_.registerUniform("output_size","u32").declareVariables(b,w)}

        ${_.mainStart()}
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${b.type.indices};
          let output_indices = ${w.offsetToIndices("global_idx")};

          ${T.join(`
`)}
          ${k[0]}       // init ops for reduce max/min
          ${k[1]}
          ${E}
          ${k[3]}
          ${k.length===4?w.setByOffset("global_idx","value"):k.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:n}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...ge(l,u)]})}},wr=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),Ke({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Lt=(e,t,r,i)=>{let a=e.inputs,n=a.length===1?r:wr(a,r);e.compute(dr(t,{hint:n.cacheKey,inputDependencies:["rank"]},[a[0]],n.noopWithEmptyAxes&&n.axes.length===0?jn:i,n.axes,a[0].dataType,n.keepDims,n.noopWithEmptyAxes),{inputs:[0]})},Tt=(e,t)=>{rr(e.inputs),Lt(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},ft=(e,t)=>{rr(e.inputs),Lt(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},yr=(e,t)=>{rr(e.inputs),Lt(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Kn=(e,t)=>{rr(e.inputs),Lt(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Zn=(e,t)=>{rr(e.inputs),Lt(e,"ReduceMax",t,(r,i,a)=>{let n=[];for(let s=0;s<r.rank;s++)(a.indexOf(s)>=0||a.length===0)&&n.push(r.indicesSet("input_indices",s,0));return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},lu=(e,t)=>{rr(e.inputs),Lt(e,"ReduceMean",t,(r,i,a)=>{let n=1;for(let s=0;s<r.rank;s++)(a.indexOf(s)>=0||a.length===0)&&(n*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${n});`]})},du=(e,t)=>{rr(e.inputs),Lt(e,"ReduceMin",t,(r,i,a)=>{let n=[];for(let s=0;s<r.rank;s++)(a.indexOf(s)>=0||a.length===0)&&n.push(`input_indices[${s}] = 0;`);return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},pu=(e,t)=>{rr(e.inputs),Lt(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},cu=(e,t)=>{rr(e.inputs),Lt(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},hu=(e,t)=>{rr(e.inputs),Lt(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Er=(e,t,r)=>{if(t.length===0)return r;let i=1,a=1;for(let n=0;n<t.length;n++)t.indexOf(n)===-1?i*=e[n]:a*=e[n];return a<32&&i>1024},fu=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lu(e,t):Mt(e,t)},mu=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ft(e,t):dn(e,t)},gu=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?yr(e,t):Le(e,t)},wu=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Kn(e,t):lr(e,t)},yu=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Zn(e,t):Hn(e,t)},bu=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?du(e,t):kr(e,t)},_u=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?pu(e,t):qi(e,t)},vu=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?cu(e,t):St(e,t)},$u=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?hu(e,t):qt(e,t)},xu=(e,t)=>{Er(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Tt(e,t):va(e,t)}}),Es,Su,Tu,Is,qf=S(()=>{"use strict";$e(),ct(),ks(),Es=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Su=(e,t)=>{Es(e.inputs);let r=(i,a,n)=>{let s=[];for(let o=0;o<i.rank;o++)(n.indexOf(o)>=0||n.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(dr("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Tu=(e,t)=>{Es(e.inputs);let r=(i,a,n)=>{let s=[];for(let o=0;o<i.rank;o++)(n.indexOf(o)>=0||n.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(dr("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Is=e=>Ke(e)}),ku,Xn,Eu,Iu,Cu,pn,Au,zu,Cs=S(()=>{"use strict";$e(),Ee(),ma(),U(),ku=(e,t)=>{let r=e[0],i=e[1],a=e[2],n=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],l=r.dims[1],d=r.dims[2];if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==d)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(a.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let c=a.dims[0]/3,h=c,m=h;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let k of t.qkvHiddenSizes)if(k%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");c=t.qkvHiddenSizes[0],h=t.qkvHiddenSizes[1],m=t.qkvHiddenSizes[2]}let f=l;if(c!==h)throw new Error("qkv_hidden_sizes first element should be same as the second");if(a.dims[0]!==c+h+m)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let _=0;if(s){if(h!==m)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==h/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(_=s.dims[3])}let T=f+_,b=-1,w=0;if(n)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==l||o.dims[3]!==T)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:l,pastSequenceLength:_,kvSequenceLength:f,totalSequenceLength:T,maxSequenceLength:b,inputHiddenSize:d,hiddenSize:c,vHiddenSize:m,headSize:Math.floor(c/t.numHeads),vHeadSize:Math.floor(m/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Xn=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Eu=(e,t,r,i,a,n,s,o)=>{let u=lt(s?1:n),l=64,d=n/u;d<l&&(l=32);let c=Math.ceil(n/u/l),h=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:a},{type:12,data:d},{type:12,data:c}],m=wt(e.dataType,u),f=vt(1,u),_=["type"];s&&_.push("type"),o&&_.push("type");let T=b=>{let w=v("x",e.dataType,e.dims,u),k=[w],E=s?y("seq_lens",s.dataType,s.dims):void 0;E&&k.push(E);let I=o?y("total_sequence_length_input",o.dataType,o.dims):void 0;I&&k.push(I);let C=vt(e.dataType),z=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${l}>;
  var<workgroup> thread_sum: array<f32, ${l}>;
  ${b.registerUniforms(z).declareVariables(...k)}
  ${b.mainStart([l,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Xn(E,I,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${l}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${f}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${f}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${l}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${f}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${f}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${l}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${w.type.value}(${C}(1.0) / ${C}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${f}(x[offset + i]);
        x[offset + i] = ${w.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${w.type.value}(${C}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${l};${m};${u}`,inputDependencies:_},getShaderSource:T,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:a,z:t*r},programUniforms:h})}},Iu=(e,t,r,i,a,n,s,o,u)=>{let l=s+n.kvSequenceLength,d=[n.batchSize,n.numHeads,n.sequenceLength,l],c=e>1&&i,h=n.kvNumHeads?n.kvNumHeads:n.numHeads,m=c?[n.batchSize,h,l,n.headSize]:void 0,f=n.nReps?n.nReps:1,_=n.scale===0?1/Math.sqrt(n.headSize):n.scale,T=lt(n.headSize),b=n.headSize/T,w=12,k={x:Math.ceil(l/w),y:Math.ceil(n.sequenceLength/w),z:n.batchSize*n.numHeads},E=[{type:12,data:n.sequenceLength},{type:12,data:b},{type:12,data:l},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:1,data:_},{type:12,data:s},{type:12,data:n.kvSequenceLength},{type:12,data:f}],I=c&&i&&D.size(i.dims)>0,C=["type","type"];I&&C.push("type"),a&&C.push("type"),o&&C.push("type"),u&&C.push("type");let z=[{dims:d,dataType:t.dataType,gpuDataType:0}];c&&z.push({dims:m,dataType:t.dataType,gpuDataType:0});let L=ee=>{let de=y("q",t.dataType,t.dims,T),De=y("key",r.dataType,r.dims,T),Te=[de,De];if(I){let Ne=y("past_key",i.dataType,i.dims,T);Te.push(Ne)}a&&Te.push(y("attention_bias",a.dataType,a.dims));let Ae=o?y("seq_lens",o.dataType,o.dims):void 0;Ae&&Te.push(Ae);let ze=u?y("total_sequence_length_input",u.dataType,u.dims):void 0;ze&&Te.push(ze);let Re=v("output",t.dataType,d),ke=[Re];c&&ke.push(v("present_key",t.dataType,m,T));let ae=vt(1,T),tt=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${w}u;

  var<workgroup> tileQ: array<${de.type.storage}, ${w*w}>;
  var<workgroup> tileK: array<${de.type.storage}, ${w*w}>;
  ${ee.registerUniforms(tt).declareVariables(...Te,...ke)}
  ${ee.mainStart([w,w,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${f===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${f===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Xn(Ae,ze,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${I&&c?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${c?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${ae}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${I&&c?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${c?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${ae}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(T){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${T}`)}})()};
        output[outputIdx] = ${Re.type.value} (sum * uniforms.alpha) + ${a?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${T};${a!==void 0};${i!==void 0};${e}`,inputDependencies:C},getRunData:()=>({outputs:z,dispatchGroup:k,programUniforms:E}),getShaderSource:L}},Cu=(e,t,r,i,a,n,s=void 0,o=void 0)=>{let u=n+a.kvSequenceLength,l=a.nReps?a.nReps:1,d=a.vHiddenSize*l,c=e>1&&i,h=a.kvNumHeads?a.kvNumHeads:a.numHeads,m=c?[a.batchSize,h,u,a.headSize]:void 0,f=[a.batchSize,a.sequenceLength,d],_=12,T={x:Math.ceil(a.vHeadSize/_),y:Math.ceil(a.sequenceLength/_),z:a.batchSize*a.numHeads},b=[{type:12,data:a.sequenceLength},{type:12,data:u},{type:12,data:a.vHeadSize},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:12,data:d},{type:12,data:n},{type:12,data:a.kvSequenceLength},{type:12,data:l}],w=c&&i&&D.size(i.dims)>0,k=["type","type"];w&&k.push("type"),s&&k.push("type"),o&&k.push("type");let E=[{dims:f,dataType:t.dataType,gpuDataType:0}];c&&E.push({dims:m,dataType:t.dataType,gpuDataType:0});let I=C=>{let z=y("probs",t.dataType,t.dims),L=y("v",r.dataType,r.dims),ee=[z,L];w&&ee.push(y("past_value",i.dataType,i.dims));let de=s?y("seq_lens",s.dataType,s.dims):void 0;s&&ee.push(de);let De=o?y("total_sequence_length_input",o.dataType,o.dims):void 0;o&&ee.push(De);let Te=[v("output",t.dataType,f)];c&&Te.push(v("present_value",t.dataType,m));let Ae=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${_}u;
  var<workgroup> tileQ: array<${z.type.value}, ${_*_}>;
  var<workgroup> tileV: array<${z.type.value}, ${_*_}>;
  ${C.registerUniforms(Ae).declareVariables(...ee,...Te)}
  ${C.mainStart([_,_,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${l===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${l===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Xn(de,De,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${w&&c?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${c?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${z.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${w&&c?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${c?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:k},getRunData:()=>({outputs:E,dispatchGroup:T,programUniforms:b}),getShaderSource:I}},pn=(e,t,r,i,a,n,s,o,u,l,d=void 0,c=void 0)=>{let h=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),m=h>1?s:void 0,f=h>1?o:void 0,_=h>1?l.pastSequenceLength:0,T=_+l.kvSequenceLength,b=u&&D.size(u.dims)>0?u:void 0,w=[t,r];m&&D.size(m.dims)>0&&w.push(m),b&&w.push(b),d&&w.push(d),c&&w.push(c);let k=e.compute(Iu(h,t,r,m,b,l,_,d,c),{inputs:w,outputs:h>1?[-1,1]:[-1]})[0];e.compute(Eu(k,l.batchSize,l.numHeads,_,l.sequenceLength,T,d,c),{inputs:d&&c?[k,d,c]:[k],outputs:[]});let E=[k,i];f&&D.size(f.dims)>0&&E.push(f),d&&E.push(d),c&&E.push(c),e.compute(Cu(h,k,i,f,l,_,d,c),{inputs:E,outputs:h>1?[0,2]:[0]})},Au=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,a=t.inputHiddenSize,n=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],l=[{type:12,data:i},{type:12,data:a},{type:12,data:n},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],d=c=>{let h=v("output_q",u[0].dataType,r),m=v("output_k",u[0].dataType,r),f=v("output_v",u[0].dataType,r),_=y("input",u[0].dataType,u[0].dims),T=y("weight",u[1].dataType,u[1].dims),b=y("bias",u[2].dataType,u[2].dims),w=_.type.storage,k=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${w}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${w}, ${s*s}>;
  var<workgroup> tileWeightK: array<${w}, ${s*s}>;
  var<workgroup> tileWeightV: array<${w}, ${s*s}>;
  ${c.registerUniforms(k).declareVariables(_,T,b,h,m,f)}
  ${c.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${w}(0);
    var valueK = ${w}(0);
    var valueV = ${w}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:l}),getShaderSource:d},{inputs:u,outputs:[-1,-1,-1]})},zu=(e,t)=>{let r=ku(e.inputs,t),[i,a,n]=Au(e,r);return pn(e,i,a,n,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Ou,Ru,Mu,Bu,Wf=S(()=>{"use strict";_t(),$e(),Ee(),ct(),U(),Ou=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,a,n)=>{let s=a.length;if(s!==i.length)throw new Error(`${n}: num dimensions != ${s}`);a.forEach((o,u)=>{if(o!==i[u])throw new Error(`${n}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},Ru=(e,t)=>{let{epsilon:r,spatial:i,format:a}=t,n=e[0].dims,s=i?lt(n[n.length-1]):1,o=a==="NHWC"&&n.length>1?s:1,u=D.size(n)/s,l=i,d=l?n.length:n,c=y("x",e[0].dataType,e[0].dims,s),h=y("scale",e[1].dataType,e[1].dims,o),m=y("bias",e[2].dataType,e[2].dims,o),f=y("inputMean",e[3].dataType,e[3].dims,o),_=y("inputVar",e[4].dataType,e[4].dims,o),T=v("y",e[0].dataType,d,s),b=()=>{let k="";if(i)k=`let cOffset = ${n.length===1?"0u":a==="NHWC"?`outputIndices[${n.length-1}] / ${s}`:"outputIndices[1]"};`;else if(a==="NCHW")k=`
            ${T.indicesSet("outputIndices","0","0")}
            let cOffset = ${T.indicesToOffset("outputIndices")};`;else{k=`var cIndices = ${h.type.indices}(0);
                       cIndices[0] = outputIndices[${n.length-1}];`;for(let E=1;E<h.rank;E++)k+=`cIndices[${E}] = outputIndices[${E}];`;k+=`let cOffset = ${h.indicesToOffset("cIndices")};`}return k},w=k=>`
  const epsilon = ${r};
  ${k.registerUniform("outputSize","u32").declareVariables(c,h,m,f,_,T)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${T.offsetToIndices(`global_idx * ${s}`)};
    ${b()}
    let scale = ${h.getByOffset("cOffset")};
    let bias = ${m.getByOffset("cOffset")};
    let inputMean = ${f.getByOffset("cOffset")};
    let inputVar = ${_.getByOffset("cOffset")};
    let x = ${c.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${T.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${s}`,inputDependencies:l?["rank","type","type","type","type"]:void 0},getShaderSource:w,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:l?[{type:12,data:u},...ge(n)]:[{type:12,data:u}]})}},Mu=e=>Ke(e),Bu=(e,t)=>{let{inputs:r,outputCount:i}=e,a=Mu({...t,outputCount:i});if(se.webgpu.validateInputContent&&Ou(r,a),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Ru(r,a))}}),Du,Pu,Uu,Gf=S(()=>{"use strict";Ee(),U(),Du=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Pu=e=>{let t=e[0].dims,r=e[0].dims[2],i=D.size(t)/4,a=e[0].dataType,n=y("input",a,t,4),s=y("bias",a,[r],4),o=y("residual",a,t,4),u=v("output",a,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:l=>`
  const channels = ${r}u / 4;
  ${l.declareVariables(n,s,o,u)}

  ${l.mainStart()}
    ${l.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${n.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},Uu=e=>{Du(e.inputs),e.compute(Pu(e.inputs))}}),Lu,Ye,Nu,Fu,Vu,qu,Wu,Gu,Hu,ju,Ku,Zu,Xu,Qu,Yu,Ju,cn,el,Qn,tl,rl,il,al,nl,sl,ol,ul,ll,dl,pl,cl,hl,fl,ml,gl,wl,As,yl,zs,Os,bl,_l,vl,$l,xl,Sl,Rs=S(()=>{"use strict";$e(),Ee(),ct(),U(),Lu=(e,t,r,i,a,n,s)=>{let o=Math.ceil(t/4),u="";typeof a=="string"?u=`${a}(a)`:u=a("a");let l=y("inputData",r,[o],4),d=v("outputData",i,[o],4),c=[{name:"vec_size",type:"u32"}];return s&&c.push(...s),`
      ${e.registerUniforms(c).declareVariables(l,d)}

  ${n??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${l.getByOffset("global_idx")};
    ${d.setByOffset("global_idx",u)}
  }`},Ye=(e,t,r,i,a,n=e.dataType,s,o)=>{let u=[{type:12,data:Math.ceil(D.size(e.dims)/4)}];return s&&u.push(...s),{name:t,shaderCache:{hint:a,inputDependencies:["type"]},getShaderSource:l=>Lu(l,D.size(e.dims),e.dataType,n,r,i,o),getRunData:l=>({outputs:[{dims:e.dims,dataType:n}],dispatchGroup:{x:Math.ceil(D.size(l[0].dims)/64/4)},programUniforms:u})}},Nu=e=>{e.compute(Ye(e.inputs[0],"Abs","abs"))},Fu=e=>{e.compute(Ye(e.inputs[0],"Acos","acos"))},Vu=e=>{e.compute(Ye(e.inputs[0],"Acosh","acosh"))},qu=e=>{e.compute(Ye(e.inputs[0],"Asin","asin"))},Wu=e=>{e.compute(Ye(e.inputs[0],"Asinh","asinh"))},Gu=e=>{e.compute(Ye(e.inputs[0],"Atan","atan"))},Hu=e=>{e.compute(Ye(e.inputs[0],"Atanh","atanh"))},ju=e=>Ke(e),Ku=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Ye(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Zu=e=>{let t,r,i=e.length>=2&&e[1].data!==0,a=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=a?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=a?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Ke({min:t,max:r})},Xu=(e,t)=>{let r=t||Zu(e.inputs),i=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"Clip",a=>`clamp(${a}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},Qu=e=>{e.compute(Ye(e.inputs[0],"Ceil","ceil"))},Yu=e=>{e.compute(Ye(e.inputs[0],"Cos","cos"))},Ju=e=>{e.compute(Ye(e.inputs[0],"Cosh","cosh"))},cn=e=>Ke(e),el=(e,t)=>{let r=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Qn=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,tl=e=>{let t=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Qn(t)))},rl=e=>{e.compute(Ye(e.inputs[0],"Exp","exp"))},il=e=>{e.compute(Ye(e.inputs[0],"Floor","floor"))},al=e=>{let t=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Qn(t)))},nl=(e,t)=>{let r=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},sl=e=>{e.compute(Ye(e.inputs[0],"Not",t=>`!${t}`))},ol=e=>{e.compute(Ye(e.inputs[0],"Neg",t=>`-${t}`))},ul=e=>{e.compute(Ye(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},ll=e=>{let t=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},dl=e=>{e.compute(Ye(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},pl=e=>Ke(e),cl=(e,t)=>{let r=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},hl=e=>{let t=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},fl=e=>{e.compute(Ye(e.inputs[0],"Sin","sin"))},ml=e=>{e.compute(Ye(e.inputs[0],"Sinh","sinh"))},gl=e=>{e.compute(Ye(e.inputs[0],"Sqrt","sqrt"))},wl=e=>{e.compute(Ye(e.inputs[0],"Tan","tan"))},As=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,yl=e=>{e.compute(Ye(e.inputs[0],"Tanh",As))},zs=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${As("v")};
}
`,Os=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,bl=e=>{let t=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"FastGelu",Os,zs(t),void 0,e.inputs[0].dataType))},_l=(e,t)=>{let r=vt(e.inputs[0].dataType);return e.compute(Ye(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},vl=e=>{e.compute(Ye(e.inputs[0],"Log","log"))},$l=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,xl=e=>`quick_gelu_impl(${e})`,Sl=(e,t)=>{let r=vt(e.inputs[0].dataType);e.compute(Ye(e.inputs[0],"QuickGelu",xl,$l(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Tl,kl,El,Hf=S(()=>{"use strict";Ee(),U(),Rs(),Tl=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},kl=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=y("input",e[0].dataType,e[0].dims,4),i=y("bias",e[0].dataType,[e[0].dims[2]],4),a=v("output",e[0].dataType,t,4),n=D.size(t)/4,s=wt(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,i,a)}

  ${Qn(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${a.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},El=e=>{Tl(e.inputs),e.compute(kl(e.inputs))}}),Il,Cl,Ir,Al,zl,Ol,Rl,Ml,Bl,Dl,Pl,Ul,Ll,jf=S(()=>{"use strict";$e(),Ee(),U(),Il=(e,t,r,i,a,n,s,o,u,l,d,c)=>{let h,m;typeof o=="string"?h=m=(w,k)=>`${o}((${w}),(${k}))`:typeof o=="function"?h=m=o:(h=o.scalar,m=o.vector);let f=v("outputData",d,i.length,4),_=y("aData",u,t.length,4),T=y("bData",l,r.length,4),b;if(a)if(n){let w=D.size(t)===1,k=D.size(r)===1,E=t.length>0&&t[t.length-1]%4===0,I=r.length>0&&r[r.length-1]%4===0;w||k?b=f.setByOffset("global_idx",m(w?`${_.type.value}(${_.getByOffset("0")}.x)`:_.getByOffset("global_idx"),k?`${T.type.value}(${T.getByOffset("0")}.x)`:T.getByOffset("global_idx"))):b=`
            let outputIndices = ${f.offsetToIndices("global_idx * 4u")};
            let offsetA = ${_.broadcastedIndicesToOffset("outputIndices",f)};
            let offsetB = ${T.broadcastedIndicesToOffset("outputIndices",f)};
            ${f.setByOffset("global_idx",m(s||E?_.getByOffset("offsetA / 4u"):`${_.type.value}(${_.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||I?T.getByOffset("offsetB / 4u"):`${T.type.value}(${T.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else b=f.setByOffset("global_idx",m(_.getByOffset("global_idx"),T.getByOffset("global_idx")));else{if(!n)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let w=(k,E,I="")=>{let C=`aData[indexA${E}][componentA${E}]`,z=`bData[indexB${E}][componentB${E}]`;return`
            let outputIndices${E} = ${f.offsetToIndices(`global_idx * 4u + ${E}u`)};
            let offsetA${E} = ${_.broadcastedIndicesToOffset(`outputIndices${E}`,f)};
            let offsetB${E} = ${T.broadcastedIndicesToOffset(`outputIndices${E}`,f)};
            let indexA${E} = offsetA${E} / 4u;
            let indexB${E} = offsetB${E} / 4u;
            let componentA${E} = offsetA${E} % 4u;
            let componentB${E} = offsetB${E} % 4u;
            ${k}[${E}] = ${I}(${h(C,z)});
          `};d===9?b=`
            var data = vec4<u32>(0);
            ${w("data",0,"u32")}
            ${w("data",1,"u32")}
            ${w("data",2,"u32")}
            ${w("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:b=`
            ${w("outputData[global_idx]",0)}
            ${w("outputData[global_idx]",1)}
            ${w("outputData[global_idx]",2)}
            ${w("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(_,T,f)}

        ${c??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${b}
      }`},Cl=(e,t,r,i,a,n,s=r.dataType)=>{let o=r.dims.map(Number),u=i.dims.map(Number),l=!D.areEqual(o,u),d=o,c=D.size(o),h=!1,m=!1,f=[l];if(l){let _=mr.calcShape(o,u,!1);if(!_)throw new Error("Can't perform binary op on the given tensors");d=_.slice(),c=D.size(d);let T=D.size(o)===1,b=D.size(u)===1,w=o.length>0&&o[o.length-1]%4===0,k=u.length>0&&u[u.length-1]%4===0;f.push(T),f.push(b),f.push(w),f.push(k);let E=1;for(let I=1;I<d.length;I++){let C=o[o.length-I],z=u[u.length-I];if(C===z)E*=C;else break}E%4===0?(m=!0,h=!0):(T||b||w||k)&&(h=!0)}else h=!0;return f.push(h),{name:e,shaderCache:{hint:t+f.map(_=>_.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:_=>Il(_,o,u,d,h,l,m,a,r.dataType,i.dataType,s,n),getRunData:()=>({outputs:[{dims:d,dataType:s}],dispatchGroup:{x:Math.ceil(c/64/4)},programUniforms:[{type:12,data:Math.ceil(D.size(d)/4)},...ge(o,u,d)]})}},Ir=(e,t,r,i,a,n)=>{e.compute(Cl(t,a??"",e.inputs[0],e.inputs[1],r,i,n))},Al=e=>{Ir(e,"Add",(t,r)=>`${t}+${r}`)},zl=e=>{Ir(e,"Div",(t,r)=>`${t}/${r}`)},Ol=e=>{Ir(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},Rl=e=>{Ir(e,"Mul",(t,r)=>`${t}*${r}`)},Ml=e=>{let t=y("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Ir(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Bl=e=>{Ir(e,"Sub",(t,r)=>`${t}-${r}`)},Dl=e=>{Ir(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Pl=e=>{Ir(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Ul=e=>{Ir(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Ll=e=>{Ir(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Nl,Fl,Vl,ql,Kf=S(()=>{"use strict";$e(),Ee(),ct(),U(),Nl=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],a=i.dataType,n=i.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==a)throw new Error("input tensors should be one type");if(s.dims.length!==n)throw new Error("input tensors should have the same shape");s.dims.forEach((u,l)=>{if(l!==t&&u!==i.dims[l])throw new Error("non concat dimensions must match")})}})},Fl=(e,t,r,i,a=0)=>{let n=e.reduce((b,w)=>b+D.size(w.dims),0),s=new Array(e.length),o=new Array(e.length),u=new Array(e.length),l=0,d=a,c=[],h=[],m=[{type:12,data:n}];for(let b=0;b<e.length;++b)s[b]=l,o[b]=d,l+=D.size(e[b].dims),d+=e[b].dims[t],h.push(e[b].dims.length),u[b]=y(`input${b}`,i,h[b]),c.push("rank"),m.push({type:12,data:s[b]}),m.push({type:12,data:o[b]});for(let b=0;b<e.length;++b)m.push(...ge(e[b].dims));m.push(...ge(r));let f=v("output",i,r.length),_=u.map((b,w)=>{let k=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${w}`};
        var outputIndices = ${b.offsetToIndices("inputOffset")};
        ${f.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${w};
        ${f.setByIndices("outputIndices",b.getByOffset("inputOffset"))}`;return e.length===1?k:w===0?`if (inputIndex == 0u) {${k}}`:w===e.length-1?`else {${k}}`:`else if (inputIndex == ${w}u) {${k}}`}).join(`
`),T=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let w=0;w<e.length;w++)b.registerUniform(`inputOffset${w}`,"u32"),b.registerUniform(`outputAxisOffset${w}`,"u32");return b.declareVariables(...u,f)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${u.slice(1).map((w,k)=>`if (global_idx < uniforms.inputOffset${k+1}) {
      return ${k}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    let inputIndex = calculateInputIndex(global_idx);
    ${_}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:m}),getShaderSource:T}},Vl=(e,t)=>{let r=e.inputs,i=r[0].dims,a=D.normalizeAxis(t.axis,i.length);Nl(r,a);let n=i.slice();n[a]=r.reduce((l,d)=>l+(d.dims.length>a?d.dims[a]:0),0);let s=r.filter(l=>D.size(l.dims)>0);if(s.length===0){e.output(0,n);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let l=0;l<s.length;l+=o){let d=s.slice(l,l+o);e.compute(Fl(d,a,n,r[0].dataType,u),{inputs:d,outputs:[0]}),u+=d.reduce((c,h)=>c+h.dims[a],0)}},ql=e=>Ke({axis:e.axis})}),Wi,Gi,Hi,Ms,ji=S(()=>{"use strict";$e(),Ee(),Wi=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Gi=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Hi=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Ms=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=e?.activation_params||[en,ca];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Bt,Wl,Bs=S(()=>{"use strict";Bt=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Wl=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),Gl,Zf=S(()=>{"use strict";Gl=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),hn,Ds,Ps=S(()=>{"use strict";$e(),Ee(),U(),ji(),hn=(e,t,r,i,a)=>{let n=i-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${g(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,g(a,o+n,i))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},Ds=(e,t,r,i,a=!1,n)=>{let s=e[0].dims,o=e[1].dims,u=s[s.length-2],l=o[o.length-1],d=s[s.length-1],c=lt(l),h=lt(d),m=lt(u),f=D.size(r)/c/m,_=e.length>2,T=i?i.slice(0,-2):r.slice(0,-2),b=[D.size(T),u,l],w=[{type:12,data:f},{type:12,data:u},{type:12,data:l},{type:12,data:d}];Gi(t,w),w.push(...ge(T,s,o)),_&&w.push(...ge(e[2].dims)),w.push(...ge(b));let k=E=>{let I=W("batch_dims",e[0].dataType,T.length),C=y("a",e[0].dataType,s.length,h),z=y("b",e[1].dataType,o.length,c),L=v("output",e[0].dataType,b.length,c),ee=wt(L.type.tensor),de=Wi(t,L.type.value,ee),De=[C,z],Te="";if(_){let Re=a?c:1;De.push(y("bias",e[2].dataType,e[2].dims.length,Re)),Te=`${a?`value += bias[col / ${Re}];`:`value += ${L.type.value}(bias[row + i]);`}`}let Ae=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Hi(t,Ae);let ze=()=>{let Re=`var a_data: ${C.type.value};`;for(let ke=0;ke<h;ke++)Re+=`
              let b_data${ke} = b[(b_offset + (k + ${ke}) * uniforms.N + col) / ${c}];`;for(let ke=0;ke<m;ke++){Re+=`a_data = a[(a_offset + (row + ${ke}) * uniforms.K + k) / ${h}];`;for(let ae=0;ae<h;ae++)Re+=`
            values[${ke}] = fma(${z.type.value}(a_data${h===1?"":`[${ae}]`}), b_data${ae}, values[${ke}]);
`}return Re};return`
  ${E.registerUniforms(Ae).registerInternalVariables(I).declareVariables(...De,L)}
  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${c})) * ${c};
    var index1 = global_idx / (uniforms.N / ${c});
    let stride1 = uniforms.M / ${m};
    let row = (index1 % stride1) * ${m};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${I.offsetToIndices("batch")};`}

    var a_indices: ${C.type.indices};
    ${hn("a_indices",C,C.rank-2,I.rank,"batch_indices")}
    ${C.indicesSet("a_indices",C.rank-2,0)}
    ${C.indicesSet("a_indices",C.rank-1,0)}
    let a_offset = ${C.indicesToOffset("a_indices")};

    var b_indices: ${z.type.indices};
    ${hn("b_indices",z,z.rank-2,I.rank,"batch_indices")}
    ${z.indicesSet("b_indices",z.rank-2,0)}
    ${z.indicesSet("b_indices",z.rank-1,0)}
    let b_offset = ${z.indicesToOffset("b_indices")};
    var values: array<${L.type.value}, ${m}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${h}) {
      ${ze()}
    }
    for (var i = 0u; i < ${m}u; i++) {
      var value = values[i];
      ${Te}
      ${de}
      let cur_indices = ${L.type.indices}(batch, row + i, col);
      let offset = ${L.indicesToOffset("cur_indices")};
      ${L.setByOffset(`offset / ${c}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${c};${h};${m};${a}`,inputDependencies:_?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:w}),getShaderSource:k}}}),Hl,jl,Us,Ls,Kl,Ns,Zl,Yn,Fs=S(()=>{"use strict";$e(),Ee(),U(),ji(),Ps(),Bs(),Hl=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,jl=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Us=(e,t,r="f32",i,a=!1,n=32,s=!1,o=32)=>{let u=t[1]*e[1],l=t[0]*e[0],d=a?u:n,c=a?n:u,h=d/t[0],m=n/t[1];if(!((a&&h===4&&e[1]===4||!a&&(h===3||h===4))&&d%t[0]===0&&n%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${a} is true, innerElementSize ${h} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${h} must be 3 or 4.
  tileAWidth ${d} must be divisible by workgroupSize[0]${t[0]}. tileInner ${n} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${h}<${r}>, ${d/h}>, ${c}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${l/e[0]}>, ${n}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${h};
const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${s?`${Math.ceil(o/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${m};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Hl(a,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${m}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${h===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${jl(a,h)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Ls=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Kl=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Ns=(e,t,r="f32",i,a=!1,n=32,s=!1,o=32,u=!1)=>{let l=e[1]*t[1],d=e[0]*t[0],c=a?l:n,h=a?n:l;if(!(h%t[1]===0&&c%t[0]===0&&n%t[1]===0))throw new Error(`tileAHight ${h} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${c} must be divisible by workgroupSize[0]${t[0]}, tileInner ${n} must be divisible by workgroupSize[1]${t[1]}`);let m=h/t[1],f=c/t[0],_=n/t[1],T=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${l};
    let globalColStart = i32(workgroupId.x) * ${d};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${h}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${c}; inputCol = inputCol + ${t[0]}) {
          ${Ls(a,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${n}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${d}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${a?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${l};

let tileRowA = i32(localId.y) * ${m};
let tileColA = i32(localId.x) * ${f};
let tileRowB = i32(localId.y) * ${_};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${m}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${f}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Ls(a,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Kl(a)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${c}>, ${h}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${d}>, ${n}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${T}
  }
`},Zl=(e,t,r,i,a=!1)=>{let[n,s,o,u]=i,l=wt(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${Bt(e,l)} {
      var value = ${Bt(e,l)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${hn("aIndices",s,s.rank-2,n.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${Bt(e,l)} {
      var value = ${Bt(e,l)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${hn("bIndices",o,o.rank-2,n.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Bt(e,l)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${a?"bias[colIn]":`${Bt(e,l)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Yn=(e,t,r,i,a=!1,n)=>{let s=e[0].dims,o=e[1].dims,u=s.slice(0,-2),l=o.slice(0,-2),d=i?i.slice(0,-2):r.slice(0,-2),c=D.size(d),h=s[s.length-2],m=s[s.length-1],f=o[o.length-1],_=m%4===0&&f%4===0,T=h<=8?[4,1,1]:[4,4,1],b=[8,8,1],w=[Math.ceil(f/b[0]/T[0]),Math.ceil(h/b[1]/T[1]),Math.ceil(c/b[2]/T[2])],k=_?4:1,E=[...u,h,m/k],I=E.length,C=[...l,m,f/k],z=C.length,L=[c,h,f/k],ee=[{type:6,data:h},{type:6,data:f},{type:6,data:m}];Gi(t,ee),ee.push(...ge(d,E,C));let de=["rank","rank"],De=e.length>2;De&&(ee.push(...ge(e[2].dims)),de.push("rank")),ee.push(...ge(L));let Te=Ae=>{let ze=d.length,Re=W("batchDims",e[0].dataType,ze,1),ke=wt(e[0].dataType),ae=y("a",e[0].dataType,I,k),tt=y("b",e[1].dataType,z,k),Ne=v("result",e[0].dataType,L.length,k),Be=[ae,tt];if(De){let zt=a?k:1;Be.push(y("bias",e[2].dataType,e[2].dims.length,zt))}let ie=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Hi(t,ie);let fe=wt(Ne.type.tensor),ce=Wi(t,Ne.type.value,fe),me=Zl(k,De,ce,[Re,ae,tt,Ne],a);return`
  ${Ae.registerUniforms(ie).registerInternalVariables(Re).declareVariables(...Be,Ne)}
  ${me}
  ${_?Us(T,b,ke,Re):Ns(T,b,ke,Re)}
                   `};return{name:"MatMul",shaderCache:{hint:`${T};${t.activation};${_};${a}`,inputDependencies:de},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:w[0],y:w[1],z:w[2]},programUniforms:ee}),getShaderSource:Te}}}),Xl,Ql,Xf=S(()=>{"use strict";$e(),or(),U(),ji(),Bs(),Zf(),Fs(),Xl=(e,t,r,i,a=!1,n,s=4,o=4,u=4,l="f32")=>{let d=ee=>{switch(ee){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${l}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${ee} is not supported.`)}},c=ee=>{switch(ee){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${ee} is not supported.`)}},h=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,m=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,f=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",_=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",T=e?"row":"col",b=e?"col":"row",w=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${T} / outWidth;
    let outCol = ${T} % outWidth;

    let WRow = ${b} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${b} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${b} % inChannels;
    var resData = ${Bt(s,l)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${f} && xCol >= 0 && xCol < ${_}) {
      ${h}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${d(s)}
    }
    return resData;`,k=e?t&&i?`
    let col = colIn * ${s};
    ${w}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${w}
    }
    return ${Bt(s,l)}(0.0);`:i&&r?`
    let col = colIn * ${s};
    ${w}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${w}
    }
    return ${Bt(s,l)}(0.0);`,E=e?i&&r?c(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${c(o)}
    }
    return ${Bt(o,l)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${c(o)}
    }
    return ${Bt(o,l)}(0.0);`,I=Bt(u,l),C=Bt(e?s:o,l),z=Bt(e?o:s,l),L=Wi(n,I,l);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${C} {
      ${e?k:E}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${e?E:k}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${I}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${m}
      ${Wl(a)}
      ${L}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Ql=(e,t,r,i,a,n,s,o,u)=>{let l=t.format==="NHWC",d=l?e[0].dims[3]:e[0].dims[1],c=r[0],h=l?r[2]:r[3],m=l?r[1]:r[2],f=l?r[3]:r[1],_=l&&(d%4===0||d%3===0)&&f%4===0,T=l?f:h*m,b=l?h*m:f,w=[8,8,1],k=i<=8?[4,1,1]:[4,4,1],E=[Math.ceil(T/w[0]/k[0]),Math.ceil(b/w[1]/k[1]),Math.ceil(c/w[2]/k[2])];We("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${E}`);let I=_?l&&d%4!==0?3:4:1,C=w[1]*k[1],z=w[0]*k[0],L=Math.max(w[0]*I,w[1]),ee=i%C===0,de=a%z===0,De=n%L===0,Te=_?[I,4,4]:[1,1,1],Ae=[{type:6,data:i},{type:6,data:a},{type:6,data:n},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Gi(t,Ae),Ae.push(...ge(e[0].dims,e[1].dims));let ze=["rank","rank"];s&&(Ae.push(...ge(e[2].dims)),ze.push("rank")),Ae.push(...ge(r));let Re=ke=>{let ae=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Hi(t,ae);let tt=_?4:1,Ne=wt(e[0].dataType),Be=`
      fn setOutputAtIndex(flatIndex : i32, value : ${_?`vec4<${Ne}>`:Ne}) {
        result[flatIndex] = ${_?`vec4<${Ne}>`:Ne}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${_?`vec4<${Ne}>`:Ne}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${_?"/ 4":""}, value);
      }`,ie=y("x",e[0].dataType,e[0].dims.length,I===3?1:I),fe=y("w",e[1].dataType,e[1].dims.length,tt),ce=[ie,fe],me=v("result",e[0].dataType,r.length,tt);if(s){let zt=y("bias",e[2].dataType,e[2].dims.length,tt);ce.push(zt),Be+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${_?`vec4<${Ne}>`:Ne} {
          return bias[coords.${l?"w":"y"}${_?"/ 4":""}];
        }`}return`
        ${Gl("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${ke.registerUniforms(ae).declareVariables(...ce,me)}
        ${Be}
        ${Xl(l,ee,de,De,s,t,Te[0],Te[1],Te[2],Ne)}
        ${_?Us(k,w,Ne,void 0,!l,L):Ns(k,w,Ne,void 0,!l,L,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${I};${_};${ee};${de};${De};${C};${z};${L}`,inputDependencies:ze},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:E[0],y:E[1],z:E[2]},programUniforms:Ae}),getShaderSource:Re}}}),Yl,Vs,fn,Jl,qs,ed,td,rd,Qf=S(()=>{"use strict";$e(),or(),Ee(),U(),ji(),Bs(),Yl=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Vs=e=>typeof e=="number"?[e,e,e]:e,fn=(e,t)=>t<=1?e:e+(e-1)*(t-1),Jl=(e,t,r,i=1)=>{let a=fn(t,i);return Math.floor((e[0]*(r-1)-r+a)/2)},qs=(e,t,r,i,a)=>{a==null&&(a=Jl(e,t[0],i[0]));let n=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*a>=t[s]&&(n[s]=Math.trunc((e[s]-t[s]+2*a)/i[s]+1));return n},ed=(e,t,r,i,a,n,s,o,u,l)=>{let d,c,h,m;if(e==="VALID"&&(e=0),typeof e=="number"){d={top:e,bottom:e,left:e,right:e,front:e,back:e};let f=qs([t,r,i,1],[o,u,l],1,[a,n,s],e);c=f[0],h=f[1],m=f[2]}else if(Array.isArray(e)){if(!e.every((_,T,b)=>_===b[0]))throw Error(`Unsupported padding parameter: ${e}`);d={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let f=qs([t,r,i,1],[o,u,l],1,[a,n,s],e[0]);c=f[0],h=f[1],m=f[2]}else if(e==="SAME_UPPER"){c=Math.ceil(t/a),h=Math.ceil(r/n),m=Math.ceil(i/s);let f=(c-1)*a+o-t,_=(h-1)*n+u-r,T=(m-1)*s+l-i,b=Math.floor(f/2),w=f-b,k=Math.floor(_/2),E=_-k,I=Math.floor(T/2),C=T-I;d={top:k,bottom:E,left:I,right:C,front:b,back:w}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:d,outDepth:c,outHeight:h,outWidth:m}},td=(e,t,r,i,a,n=!1,s="channelsLast")=>{let o,u,l,d,c;if(s==="channelsLast")[o,u,l,d,c]=e;else if(s==="channelsFirst")[o,c,u,l,d]=e;else throw new Error(`Unknown dataFormat ${s}`);let[h,,m,f,_]=t,[T,b,w]=Vs(r),[k,E,I]=Vs(i),C=fn(m,k),z=fn(f,E),L=fn(_,I),{padInfo:ee,outDepth:de,outHeight:De,outWidth:Te}=ed(a,u,l,d,T,b,w,C,z,L),Ae=n?h*c:h,ze=[0,0,0,0,0];return s==="channelsFirst"?ze=[o,Ae,de,De,Te]:s==="channelsLast"&&(ze=[o,de,De,Te,Ae]),{batchSize:o,dataFormat:s,inDepth:u,inHeight:l,inWidth:d,inChannels:c,outDepth:de,outHeight:De,outWidth:Te,outChannels:Ae,padInfo:ee,strideDepth:T,strideHeight:b,strideWidth:w,filterDepth:m,filterHeight:f,filterWidth:_,effectiveFilterDepth:C,effectiveFilterHeight:z,effectiveFilterWidth:L,dilationDepth:k,dilationHeight:E,dilationWidth:I,inShape:e,outShape:ze,filterShape:t}},rd=(e,t,r,i,a,n)=>{let s=n==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],u=!1,l=[64,1,1],d={x:r.map((w,k)=>k)},c=[Math.ceil(Yl(d.x.map(w=>r[w]))/l[0]),1,1];We("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${c}`);let h=u?s&&o%4!==0?3:4:1,m=D.size(r),f=[{type:12,data:m},{type:12,data:i},{type:12,data:a},{type:12,data:t.strides},{type:12,data:t.dilations}];Gi(t,f),f.push(...ge(e[0].dims,e[1].dims));let _=["rank","rank"],T=e.length===3;T&&(f.push(...ge(e[2].dims)),_.push("rank")),f.push(...ge(r));let b=w=>{let k=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:a.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Hi(t,k);let E=u?4:1,I=wt(e[0].dataType),C=y("x",e[0].dataType,e[0].dims.length,h===3?1:h),z=y("W",e[1].dataType,e[1].dims.length,E),L=[C,z],ee=v("result",e[0].dataType,r.length,E),de="";if(T){let Ae=y("bias",e[2].dataType,e[2].dims.length,E);L.push(Ae),de+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${I}>`:I} {
          return bias[${s?g("coords",4,5):g("coords",1,5)}${u?"/ 4":""}];
        }`}let De=Bt(h,I),Te=Wi(t,De,I);return`
            ${de}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${I} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${C.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${I} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${z.getByIndices("aIndices")};
            }
          ${w.registerUniforms(k).declareVariables(...L,ee)}
          ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${ee.offsetToIndices("global_idx")};
              let batch = ${g("coords",0,C.rank)};
              let d2 = ${s?g("coords",C.rank-1,C.rank):g("coords",1,C.rank)};
              let xFRCCorner = vec3<u32>(${s?g("coords",1,C.rank):g("coords",2,C.rank)},
              ${s?g("coords",2,C.rank):g("coords",3,C.rank)},
              ${s?g("coords",3,C.rank):g("coords",4,C.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?g("uniforms.x_shape",1,C.rank):g("uniforms.x_shape",2,C.rank)};
              let xShapeZ = ${s?g("uniforms.x_shape",2,C.rank):g("uniforms.x_shape",3,C.rank)};
              let xShapeW = ${s?g("uniforms.x_shape",3,C.rank):g("uniforms.x_shape",4,C.rank)};
              let xShapeU = ${s?g("uniforms.x_shape",4,C.rank):g("uniforms.x_shape",1,C.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${I}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<${I}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${I}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${I}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<${I}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${I}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${I}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<${I}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${I}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${I}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${T?"value = value + getBiasByOutputCoords(coords)":""};
              ${Te}
              result[global_idx] = ${I}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${h};${T}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:c[0],y:c[1],z:c[2]},programUniforms:f}),getShaderSource:b}}}),id,ad,Yf=S(()=>{"use strict";$e(),Ee(),U(),ji(),id=(e,t,r,i)=>{let a=e.length>2,n=a?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,u=t.format==="NHWC",l=u?r[3]:r[1],d=l/t.group,c=u&&d>=4?lt(l):1,h=D.size(r)/c,m=[{type:12,data:h},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:d}];Gi(t,m),m.push(...ge(s,[o[0],o[1],o[2],o[3]/c]));let f=a?["rank","rank","rank"]:["rank","rank"];m.push(...ge([r[0],r[1],r[2],r[3]/c]));let _=T=>{let b=v("output",e[0].dataType,r.length,c),w=wt(b.type.tensor),k=Wi(t,b.type.value,w),E=y("x",e[0].dataType,s.length),I=y("w",e[1].dataType,o.length,c),C=[E,I];a&&C.push(y("b",e[2].dataType,e[2].dims,c));let z=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Hi(t,z);let L=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${E.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${I.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${E.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${I.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${T.registerUniforms(z).declareVariables(...C,b)}

  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${b.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${c} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${b.type.value} = ${b.type.value}(0);
    ${L}
    ${n}
    ${k}
    ${b.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${c}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:m}),getShaderSource:_}},ad=(e,t,r,i)=>{let a=e.length>2,n=lt(r[3]),s=lt(r[2]),o=D.size(r)/n/s,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/n],l=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/n],d=[r[0],r[1],r[2],r[3]/n],c=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Gi(t,c),c.push(...ge(u,l,d));let h=(s-1)*t.strides[1]+l[1],m=f=>{let _=v("output",e[0].dataType,d.length,n),T=wt(_.type.tensor),b=Wi(t,_.type.value,T),w=y("x",e[0].dataType,u.length,n),k=y("w",e[1].dataType,l.length,n),E=[w,k];a&&E.push(y("b",e[2].dataType,e[2].dims,n));let I=a?"value += b[output_channel];":"",C=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Hi(t,C),`
  ${f.registerUniforms(C).declareVariables(...E,_)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${w.type.value}, ${h}>;
    var values: array<${_.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${l[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${h}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${w.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${w.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${l[1]}; w_width++) {
          let w_val = ${k.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${I}
      ${b}
      ${_.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${n};${s};${h};${l[0]};${l[1]}`,inputDependencies:a?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:c}),getShaderSource:m}}}),nd,Jn,sd,es,Ws,Gs,od,ud,Hs,Jf=S(()=>{"use strict";Ee(),Xf(),Qf(),Fs(),Yf(),ji(),Ps(),Me(),nd=(e,t,r,i,a,n)=>{let s=e[0],o=e.slice(n?1:2,n?3:4),u=o.length,l=t[0],d=t.slice(2).map((h,m)=>h+(h-1)*(r[m]-1)),c=o.map((h,m)=>h+i[m]+i[m+u]).map((h,m)=>Math.floor((h-d[m]+a[m])/a[m]));return c.splice(0,0,s),c.splice(n?3:1,0,l),c},Jn=[2,3,1,0],sd=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},es=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let n=2;n<t[1].dims.length;++n)r[n-2]===0&&(r[n-2]=t[1].dims[n]);let i=e.pads.slice();gr.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let a=Object.assign({},e);return Object.assign(a,{kernelShape:r,pads:i}),a},Ws=e=>{let t=Ms(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],a=e.dilations,n=e.group,s=e.kernel_shape,o=e.pads,u=e.strides,l=e.w_is_const();return{autoPad:i,format:r,dilations:a,group:n,kernelShape:s,pads:o,strides:u,wIsConst:l,...t,cacheKey:`${e.format};${t.activation};`}},Gs=(e,t,r,i)=>{let a=r.format==="NHWC",n=nd(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,a);if(r.group!==1){let C=[t[0]];if(a){let z=e.kernelCustomData.wT??e.compute(Ge(t[1],Jn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=z),C.push(z)}else C.push(t[1]);t.length===3&&C.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&a&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(ad(C,r,n,i),{inputs:C}):e.compute(id(C,r,n,i),{inputs:C});return}let s=t.length===3,o=t[0].dims[a?1:2],u=t[0].dims[a?2:3],l=t[0].dims[a?3:1],d=t[1].dims[2],c=t[1].dims[3],h=n[a?1:2],m=n[a?2:3],f=n[a?3:1],_=a&&d===o&&c===u&&r.pads[0]===0&&r.pads[1]===0;if(_||d===1&&c===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let C=n[0],z,L,ee,de=[];if(a){let Ae=e.kernelCustomData.wT??e.compute(Ge(t[1],Jn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=Ae),_){let ze=o*u*l;z=t[0].reshape([1,C,ze]),L=Ae.reshape([1,ze,f]),ee=[1,C,f]}else z=t[0].reshape([C,o*u,l]),L=Ae.reshape([1,l,f]),ee=[C,h*m,f];de.push(z),de.push(L)}else z=t[0].reshape([C,l,o*u]),L=t[1].reshape([1,f,l]),ee=[C,f,h*m],de.push(L),de.push(z);s&&de.push(t[2]);let De=ee[2],Te=de[0].dims[de[0].dims.length-1];De<8&&Te<8?e.compute(Ds(de,r,n,ee,a,i),{inputs:de}):e.compute(Yn(de,r,n,ee,a,i),{inputs:de});return}let T=!0,b=e.kernelCustomData.wT??e.compute(Ge(t[1],Jn),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=b);let w=[t[0],b];s&&w.push(t[2]);let k=a?h*m:f,E=a?f:h*m,I=d*c*l;e.compute(Ql(w,r,n,k,E,I,s,T,i),{inputs:w})},od=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=[0,t.pads[0],0,t.pads[1]],n=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=es({...t,pads:a,strides:n,dilations:s,kernelShape:o},i);Gs(e,i,u,l=>r?[l[0],l[2],l[3]]:[l[0],l[1],l[3]])},ud=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",a=es(r,t),n=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=td(t[0].dims,t[1].dims,r.strides,r.dilations,n,!1,i);e.compute(rd(t,a,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],i))},Hs=(e,t)=>{if(sd(e.inputs,t),e.inputs[0].dims.length===3)od(e,t);else if(e.inputs[0].dims.length===5)ud(e,e.inputs,t);else{let r=es(t,e.inputs);Gs(e,e.inputs,r)}}}),ld,em=S(()=>{"use strict";$e(),or(),Ee(),U(),ld=(e,t,r)=>{let i=e.length>2,a=t.outputShape,n=t.format==="NHWC",s=t.group,o=e[1].dims,u=o[2]/s,l=o[3],d=n?lt(u):1,c=n&&l===1&&u>=4,h=c?Math.floor(u/4)*4:Math.floor(u/d)*d,m=u-h,f=n?lt(l):1,_=n?l===1?d:f:1,T=D.size(a)/f,b=[Math.ceil(T/64),1,1];We("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${b}`);let w=["rank","rank"],k=[t.strides[0],t.strides[1]],E=[t.kernelShape[n?1:2],t.kernelShape[n?2:3]],I=[t.dilations[0],t.dilations[1]],C=[E[0]+(t.dilations[0]<=1?0:(t.kernelShape[n?1:2]-1)*(t.dilations[0]-1)),E[1]+(t.dilations[1]<=1?0:(t.kernelShape[n?2:3]-1)*(t.dilations[1]-1))],z=[C[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),C[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],L=[{type:12,data:T},{type:12,data:k},{type:12,data:E},{type:12,data:I},{type:12,data:C},{type:6,data:z},{type:12,data:h},{type:12,data:u},{type:12,data:l},...ge(e[0].dims,e[1].dims)];i&&(L.push(...ge(e[2].dims)),w.push("rank")),L.push(...ge(a));let ee=de=>{let De=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:k.length},{name:"filter_dims",type:"u32",length:E.length},{name:"dilations",type:"u32",length:E.length},{name:"effective_filter_dims",type:"u32",length:C.length},{name:"pads",type:"i32",length:z.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],Te=wt(e[0].dataType),Ae=n?1:2,ze=n?2:3,Re=n?3:1,ke=y("W",e[1].dataType,e[1].dims.length,_),ae=y("Dy",e[0].dataType,e[0].dims.length,d),tt=[ae,ke];i&&tt.push(y("bias",e[2].dataType,[a[Re]].length,f));let Ne=v("result",e[0].dataType,a.length,f),Be=()=>{let ce="";if(c)d===4?ce+=`
        let xValue = ${ae.getByOffset("x_offset")};
        let wValue = ${ke.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:d===2?ce+=`
          dotProd = dotProd + dot(vec4<${Te}>(${ae.getByOffset("x_offset")}, ${ae.getByOffset("x_offset + 1u")}), vec4<${Te}>(${ke.getByOffset("w_offset")}, ${ke.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:d===1&&(ce+=`
          dotProd = dotProd + dot(vec4<${Te}>(${ae.getByOffset("x_offset")}, ${ae.getByOffset("x_offset + 1u")}, ${ae.getByOffset("x_offset + 2u")}, ${ae.getByOffset("x_offset + 3u")}), vec4<${Te}>(${ke.getByOffset("w_offset")}, ${ke.getByOffset("w_offset + 1u")}, ${ke.getByOffset("w_offset + 2u")}, ${ke.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(ce+=`
                  let xValue = ${n?ae.getByOffset(`${ae.indicesToOffset(`${ae.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${d}`):ae.get("batch","inputChannel","idyR","idyC")};
        `,d===1)ce+=`
          let w_offset = ${ke.indicesToOffset(`${ke.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${ke.getByOffset(`w_offset / ${_}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let me=0;me<d;me++)ce+=`
            let wValue${me} = ${ke.getByOffset(`${ke.indicesToOffset(`${ke.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${me}, wOutChannel)`)} / ${_}`)};
            dotProd = dotProd + xValue[${me}] * wValue${me};`;return ce},ie=()=>{if(m===0)return"";if(!c)throw new Error(`packInputAs4 ${c} is not true.`);let ce="";if(d===1){ce+="dotProd = dotProd";for(let me=0;me<m;me++)ce+=`
            + ${ae.getByOffset(`x_offset + ${me}`)} * ${ke.getByOffset(`w_offset + ${me}`)}`;ce+=";"}else if(d===2){if(m!==2)throw new Error(`Invalid inputChannelsRemainder ${m}.`);ce+=`
          let xValue = ${ae.getByOffset("x_offset")};
          let wValue = ${ke.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return ce},fe=`
            let outputIndices = ${Ne.offsetToIndices(`global_idx * ${f}`)};
            let batch = ${Ne.indicesGet("outputIndices",0)};
            let d1 = ${Ne.indicesGet("outputIndices",Re)};
            let r = ${Ne.indicesGet("outputIndices",Ae)};
            let c = ${Ne.indicesGet("outputIndices",ze)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${Ne.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${Te}(dyRCorner) + ${Te}(wR)) / ${Te}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${Te}(uniforms.Dy_shape[${Ae}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${Te}(dyCCorner) + ${Te}(wC)) / ${Te}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${Te}(uniforms.Dy_shape[${ze}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${c?`
                var x_offset = ${ae.indicesToOffset(`${ae.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${d};
                var w_offset = ${ke.indicesToOffset(`${ke.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${_};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${c?4:d}) {
                  ${Be()}
                  inputChannel = inputChannel + ${c?4:d};
                }
                ${ie()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${f}]`:""};
            ${Ne.setByOffset("global_idx","value")};
          `;return`
    ${de.registerUniforms(De).declareVariables(...tt,Ne)}
      ${de.mainStart()}
      ${de.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${fe}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${d}${_}${f}${c}${m}`,inputDependencies:w},getRunData:()=>({dispatchGroup:{x:b[0],y:b[1],z:b[2]},outputs:[{dims:r?r(a):a,dataType:e[0].dataType}],programUniforms:L}),getShaderSource:ee}}}),dd,pd,cd,js,hd,fd,Ks,md,gd,tm=S(()=>{"use strict";em(),ji(),Me(),dd=(e,t,r,i,a,n)=>(e-1)*t+r+(i-1)*a+1-n,pd=(e,t,r,i,a)=>{let n=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=n,r[a]=e-n):t==="SAME_LOWER"&&(r[i]=e-n,r[a]=n)},cd=(e,t,r,i,a,n,s,o,u,l)=>{let d=e.length-2,c=l.length===0;u.length<d&&u.push(...Array(d-u.length).fill(0));let h=e[0],m=t[o?3:1]*a;for(let f=0,_=e.length-d-(o?1:0);f<d;++f,++_){let T=e[_],b=c?T*s[f]:l[f],w=dd(T,s[f],n[f],t[_],r[f],b);pd(w,i,n,f,f+d),c&&l.push(s[f]*(T-1)+u[f]+(t[_]-1)*r[f]+1-n[f]-n[f+d])}l.splice(0,0,h),l.splice(o?3:1,0,m)},js=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((c,h)=>c*h,1)===0){r.length=0;for(let c=2;c<t[1].dims.length;++c)r.push(t[1].dims[c])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let a=e.pads.slice(),n=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((c,h)=>c+h,0)===0){let c=t[0].dims.length-2;u=new Array(c).fill(1)}let l=e.strides.slice();if(l.reduce((c,h)=>c+h,0)===0){let c=t[0].dims.length-2;l=new Array(c).fill(1)}cd(o,r,u,e.autoPad,e.group,a,l,i,s,n);let d=Object.assign({},e);return Object.assign(d,{kernelShape:r,pads:a,outputPadding:s,outputShape:n,dilations:u,strides:l}),d},hd=e=>{let t=Ms(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],a=e.dilations,n=e.group??1,s=e.kernelShape,o=e.pads,u=e.strides,l=e.wIsConst(),d=e.outputPadding,c=e.outputShape;return{autoPad:i,format:r,dilations:a,group:n,kernelShape:s,outputPadding:d,outputShape:c,pads:o,strides:u,wIsConst:l,...t,cacheKey:`${e.format};${t.activation};`}},fd=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let a=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==a))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.outputPadding.length!==n&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${n}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Ks=(e,t,r,i)=>{let a=e.kernelCustomData.wT??e.compute(Ge(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=a);let n=[t[0],a];t.length===3&&n.push(t[2]),e.compute(ld(n,r,i),{inputs:n})},md=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=t.kernelShape;(a.length===0||a[0]===0)&&(a=[e.inputs[1].dims[2]]);let n=t.dilations;(n.length===0||n[0]===0)&&(n=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),n=[1].concat(n),a=[1].concat(a);let u=t.outputPadding;u=[0].concat(u);let l=js({...t,pads:o,strides:s,dilations:n,kernelShape:a,outputPadding:u},i);Ks(e,i,l,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},gd=(e,t)=>{if(fd(e.inputs,t),e.inputs[0].dims.length===3)md(e,t);else{let r=js(t,e.inputs);Ks(e,e.inputs,r)}}}),wd,yd,bd,rm=S(()=>{"use strict";$e(),Ee(),ct(),U(),wd=(e,t,r,i)=>{let a=D.size(t),n=t.length,s=y("input",e,n),o=v("output",e,n),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),l=D.normalizeAxis(u,n),d=c=>{let h=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,m=g("uniforms.input_shape","uniforms.axis",n),f=i.reverse?h+(i.exclusive?" + 1":""):"0",_=i.reverse?m:h+(i.exclusive?"":" + 1");return`
                ${c.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${c.mainStart()}
                  ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${f};
                  let last : i32 = ${_};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},{type:12,data:l},...ge(t,t)]}),getShaderSource:d}},yd=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,a=e.inputs[1];e.compute(wd(i,r,a,t),{inputs:[0]})},bd=e=>{let t=e.exclusive===1,r=e.reverse===1;return Ke({exclusive:t,reverse:r})}}),_d,vd,$d,xd,Sd,im=S(()=>{"use strict";$e(),Ee(),ct(),U(),_d=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},vd=(e,t,r,i)=>{let a=[];a.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let n=0;n<t;++n)a.push(r.indicesSet("a",e[n],`i[${n}]`));return a.push("return a;}"),a.join(`
`)},$d=(e,t)=>{let r,i,a,n,s,o,u=t.format==="NHWC",l=t.blocksize,d=t.mode==="DCR";u?([r,i,a,n]=e.dims,s=d?[r,i,a,l,l,n/l**2]:[r,i,a,n/l**2,l,l],o=d?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,a,n]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=d?[r,l,l,n/l**2,i,a]:[r,n/l**2,l,l,i,a],o=d?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let c=e.reshape(s),h=c.dims.length,m=e.dataType,f=y("a",m,h),_=v("output",m,h),T=b=>`
  ${b.registerUniform("output_size","u32").declareVariables(f,_)}

  ${vd(o,h,f,_)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${_.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${_.setByOffset("global_idx",f.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:b=>{let w=u?[r,i*l,a*l,n/l**2]:[r,n/l**2,i*l,a*l],k=D.size(w),E=c.dims,I=D.sortBasedOnPerm(E,o);return{outputs:[{dims:w,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(k/64)},programUniforms:[{type:12,data:k},...ge(E,I)]}},getShaderSource:T}},xd=(e,t)=>{_d(e.inputs),e.compute($d(e.inputs[0],t))},Sd=e=>Ke({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Xr,mn,ts,Zs,ci,Td,kd,Ed,Xs,Qs,Ys,Id,Cd,Js,Ad,zd,Od,am=S(()=>{"use strict";$e(),Ee(),ct(),U(),Xr=256,mn=512,ts=2*Math.PI,Zs=e=>{let t=[],r=e;for(let i of[4,2,3,5])for(;r%i===0;)t.push(i),r/=i;return r===1?t:void 0},ci=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},Td=(e,t,r,i,a)=>{let n=r/e,s=mn-i,o=l=>`smem[${s}u + base + ${l*t}u]`,u=`  for (var t = local_idx; t < ${n}u; t += ${Xr}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let l=0;l<e;l++){let d=`${i}u + t + ${l*n}u`;if(l===0)u+=`    leg[0] = smem[${d}];
`;else{let c=a*ts*l/(e*t);u+=`    { let a = ${ci(c)} * angleUnit; leg[${l}] = cmul(smem[${d}], vec2<f32>(cos(a), sin(a))); }
`}}if(u+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)u+=`    ${o(0)} = leg[0] + leg[1];
    ${o(1)} = leg[0] - leg[1];
`;else if(e===4){let l=a<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";u+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,u+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,u+=`    let oddRot = ${l};
`,u+=`    ${o(0)} = evenSum + oddSum;
    ${o(1)} = evenDiff + oddRot;
`,u+=`    ${o(2)} = evenSum - oddSum;
    ${o(3)} = evenDiff - oddRot;
`}else for(let l=0;l<e;l++){let d=["leg[0]"];for(let c=1;c<e;c++){let h=a*ts*(c*l)/e,m=ci(Math.cos(h)),f=ci(Math.sin(h));d.push(`vec2<f32>(leg[${c}].x*${m} - leg[${c}].y*${f}, leg[${c}].x*${f} + leg[${c}].y*${m})`)}u+=`    ${o(l)} = ${d.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},kd=(e,t,r)=>{let i="",a=1,n=0;for(let s of e)i+=Td(s,a,t,n,r),a*=s,n=mn-n;return{code:i,resultOffset:n}},Ed=(e,t,r,i,a)=>{let n=e.dims,s=n.length,o=n[s-1],u=n[t],l=r&&i?(u-1)*2:u;a!==void 0&&(l=a);let d=r&&i?1:2,c=i&&!r?Math.floor(l/2)+1:l,h=n.slice();h[t]=c,h[s-1]=d;let m=1;for(let _=t+1;_<s-1;_++)m*=n[_];let f=D.size(n)/o/u;return{dataType:e.dataType,outputDims:h,length:l,signalLength:u,inner:m,batch:f,inputComponents:o,outputComponents:d,outputLength:c,inverse:r,onesided:i}},Xs=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),Qs=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Ys=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),Id=e=>{let{dataType:t,length:r,inputComponents:i,outputComponents:a,inverse:n,onesided:s}=e,o=vt(t),u=n?1:-1,l=n?1/r:1,d=Zs(r),c=h=>{let m=y("x",t,[1]),f=v("y",t,[1]),_=I=>{let C=`inBase + (${I}) * uniforms.inner * ${i}u`,z=`f32(${m.getByOffset(C)})`,L=i===2?`f32(${m.getByOffset(`${C} + 1u`)})`:"0.0";return`vec2<f32>(${z}, ${L})`},T;if(n&&s){let I=Math.floor(r/2)+1,C=r%2===0?`select(provided, provided - 1u, provided == ${I}u)`:"provided";T=`
    let provided = min(uniforms.signalLength, ${I}u);
    for (var i = local_idx; i < ${r}u; i += ${Xr}u) {
      if (i < provided) { smem[i] = ${_("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${C}; k += ${Xr}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else T=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${Xr}u) {
      if (i < loadCount) { smem[i] = ${_("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:b,resultOffset:w}=kd(d,r,u),k=l===1?`smem[${w}u + i]`:`smem[${w}u + i] * ${ci(l)}`,E=a===2?f.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${Ys(h,m,f)}
  var<workgroup> smem: array<vec2<f32>, ${2*mn}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${h.mainStart(Xr)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${a}u;
    ${T}
${b}    for (var i = local_idx; i < uniforms.outputLength; i += ${Xr}u) {
      let v = ${k};
      let off = outBase + i * uniforms.inner * ${a}u;
      ${f.setByOffset("off",`${o}(v.x)`)}
      ${E}
    }
  }`};return{name:"DFT",shaderCache:{hint:Xs(e,"fft"),inputDependencies:["type"]},getShaderSource:c,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Qs(e),dispatchGroup:{x:e.batch}})}},Cd=e=>{let{dataType:t,length:r,inputComponents:i,outputComponents:a,inverse:n,onesided:s}=e,o=vt(t),u=n?1:-1,l=n?1/r:1,d=c=>{let h=y("x",t,[1]),m=v("y",t,[1]),f=k=>{let E=`inBase + (${k}) * uniforms.inner * ${i}u`,I=`f32(${h.getByOffset(E)})`,C=i===2?`f32(${h.getByOffset(`${E} + 1u`)})`:"0.0";return`vec2<f32>(${I}, ${C})`},_=n&&s?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(r/2)+1}u);
    if (k < provided) { return ${f("k")}; }
    let m = ${r}u - k;
    if (m < provided) {
      let h = ${f("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${f("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,T=`
      let angle = ${ci(u*ts)} * f32(knMod) / ${ci(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,b=a===2?m.setByOffset("off + 1u",`${o}(v.y)`):"",w=l===1?"acc":`acc * ${ci(l)}`;return`
  ${Ys(c,h,m)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${_}
  ${c.mainStart(Xr)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${a}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Xr}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${T}
      }
      let v = ${w};
      let off = outBase + k * uniforms.inner * ${a}u;
      ${m.setByOffset("off",`${o}(v.x)`)}
      ${b}
    }
  }`};return{name:"DFT",shaderCache:{hint:Xs(e,"direct"),inputDependencies:["type"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Qs(e),dispatchGroup:{x:e.batch}})}},Js=e=>{if(!e||e.dataType===0)return;if(D.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},Ad=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},zd=(e,t)=>{Ad(e.inputs);let r=e.inputs[0],i=r.dims.length,a=t.inverse!==0,n=t.onesided!==0,s=Js(e.inputs[1]);if(s!==void 0&&s<=0)throw new Error("dft_length must be greater than zero.");let o=D.normalizeAxis(Js(e.inputs[2])??t.axis,i);if(o===i-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(a&&n&&r.dims[i-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=Ed(r,o,a,n,s);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let l=u.length<=mn&&Zs(u.length)!==void 0?Id(u):Cd(u);e.compute(l,{inputs:[0]})},Od=e=>Ke({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),rs,gn,eo,Rd,Md,Bd,Dd,to,Pd,Ud,Ld,nm=S(()=>{"use strict";$e(),Ee(),ct(),U(),rs="[a-zA-Z]|\\.\\.\\.",gn="("+rs+")+",eo="^"+gn+"$",Rd="("+gn+",)*"+gn,Md="^"+Rd+"$",Bd=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},Dd=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Md)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,n)=>{let s=e[n].dims.slice();if(!a.match(RegExp(eo)))throw new Error("Invalid LHS term");let o=this.processTerm(a,!0,s,n);this.lhs.push(o)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([a,n])=>n.count===1||a==="...").map(([a])=>a).join("");else if(!i.match(RegExp(gn)))throw new Error("Invalid RHS");i.match(RegExp(rs,"g"))?.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let n=this.symbolToInfo.get(a);if(n===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(n.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let a=r.length,n=!1,s=[],o=0;if(!e.match(RegExp(eo))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(rs,"g")),l=new Bd(i);return u?.forEach((d,c)=>{if(d==="..."){if(n)throw new Error("Only one ellipsis is allowed per input term");n=!0;let h=a-u.length+1;if(h<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+h),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let m=0;m<s.length;m++){let f=String.fromCharCode(48+m);l.addSymbol(f,c+m),this.addSymbol(f,r[o++],i)}}else l.addSymbol(d,c+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(d,r[o++],i)}),l}},to=e=>e+"_max",Pd=(e,t,r,i)=>{let a=e.map(l=>l.length).map((l,d)=>y(`input${d}`,t,l)),n=D.size(i),s=v("output",t,i.length),o=[...r.symbolToInfo.keys()].filter(l=>!r.rhs.symbolToIndices.has(l)),u=l=>{let d=[],c="var prod = 1.0;",h="var sum = 0.0;",m="sum += prod;",f=[],_=[],T=[],b=[],w=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((E,I)=>{if(r.rhs.symbolToIndices.has(I)){let C=r.rhs.symbolToIndices.get(I)?.[0];C!==void 0&&r.lhs.forEach((z,L)=>{if(E.inputIndices.includes(L)){let ee=z.symbolToIndices.get(I);if(ee===void 0)throw new Error("Invalid symbol error");ee.forEach(de=>{d.push(`${a[L].indicesSet(`input${L}Indices`,de,s.indicesGet("outputIndices",C))}`)})}})}else r.lhs.forEach((C,z)=>{if(E.inputIndices.includes(z)){let L=C.symbolToIndices.get(I);if(L===void 0)throw new Error("Invalid symbol error");L.forEach(ee=>{f.push(`${a[z].indicesSet(`input${z}Indices`,ee,`${I}`)}`)}),b.push(`prod *= ${a[z].getByIndices(`input${z}Indices`)};`)}}),_.push(`for(var ${I}: u32 = 0; ${I} < uniforms.${to(I)}; ${I}++) {`),T.push("}")});let k=w?[...d,`let sum = ${a.map((E,I)=>E.getByIndices(`input${I}Indices`)).join(" * ")};`]:[...d,h,..._,...f,c,...b,m,...T];return`
            ${l.registerUniforms(o.map(E=>({name:`${to(E)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...a,s)}

            ${l.mainStart()}
            ${l.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${a.map((E,I)=>`var input${I}Indices: ${a[I].type.indices};`).join(`
`)}
            ${k.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let l=o.filter(c=>r.symbolToInfo.has(c)).map(c=>({type:12,data:r.symbolToInfo.get(c)?.dimValue||0}));l.push({type:12,data:n});let d=e.map((c,h)=>[...ge(c)]).reduce((c,h)=>c.concat(h),l);return d.push(...ge(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:d}},getShaderSource:u}},Ud=(e,t)=>{let r=new Dd(e.inputs,t.equation),i=r.outputDims,a=e.inputs.map((n,s)=>n.dims);e.compute(Pd(a,e.inputs[0].dataType,r,i))},Ld=e=>{let t=e.equation.replace(/\s+/g,"");return Ke({equation:t})}}),Nd,ro,Fd,Vd,qd,sm=S(()=>{"use strict";$e(),Ee(),U(),Nd=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,a=t.length<r.length?0:t.length-r.length;for(;i<r.length&&a<t.length;++i,++a)if(r[i]!==t[a]&&r[i]!==1&&t[a]!==1)throw new Error("Expand requires shape to be broadcastable to input")},ro=(e,t)=>{let r=e.length-t.length,i=[];for(let a=0;a<r;++a)i.push(e[a]);for(let a=0;a<t.length;++a)i.push(t[a]===1?e[a+r]:t[a]);return i},Fd=(e,t)=>e.length>t.length?ro(e,t):ro(t,e),Vd=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=Fd(t,r),a=e[0].dataType,n=a===9||D.size(t)===1,s=a===9||t.length>0&&t[t.length-1]%4===0?4:1,o=n||i.length>0&&i[i.length-1]%4===0?4:1,u=Math.ceil(D.size(i)/o),l=c=>{let h=y("input",a,t.length,s),m=v("output",a,i.length,o),f;if(a===9){let _=(T,b,w="")=>`
          let outputIndices${b} = ${m.offsetToIndices(`outputOffset + ${b}u`)};
          let offset${b} = ${h.broadcastedIndicesToOffset(`outputIndices${b}`,m)};
          let index${b} = offset${b} / 4u;
          let component${b} = offset${b} % 4u;
          ${T}[${b}] = ${w}(${h.getByOffset(`index${b}`)}[component${b}]);
        `;f=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${_("data",0,"u32")}
        ${_("data",1,"u32")}
        ${_("data",2,"u32")}
        ${_("data",3,"u32")}
        ${m.setByOffset("global_idx","data")}
      }`}else f=`
        let outputIndices = ${m.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${h.broadcastedIndicesToOffset("outputIndices",m)};
        let data = ${m.type.value}(${h.getByOffset(`inputOffset / ${s}`)});
        ${m.setByOffset("global_idx","data")}
      }`;return`
    ${c.registerUniform("vec_size","u32").declareVariables(h,m)}
    ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${f}`},d=[{type:12,data:u},...ge(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:l,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d})}},qd=e=>{Nd(e.inputs),e.compute(Vd(e.inputs),{inputs:[0]})}}),Wd,Gd,om=S(()=>{"use strict";$e(),Ee(),U(),Rs(),Wd=e=>{let t=e[0].dataType,r=D.size(e[0].dims),i=D.size(e[1].dims),a=i%4===0,n=s=>{let o=y("x",t,[1],4),u=y("bias",t,[1],4),l=v("y",t,[1],4),d=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],c=m=>`
      let bias${m}_offset: u32 = (global_idx * 4 + ${m}) % uniforms.bias_size;
      let bias${m} = ${u.getByOffset(`bias${m}_offset / 4`)}[bias${m}_offset % 4];`,h=a?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${c(0)}${c(1)}${c(2)}${c(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(d).declareVariables(o,u,l)}

    ${zs(vt(t))}

    ${s.mainStart(Kr)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${l.setByOffset("global_idx",Os("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${a}`,inputDependencies:["type","type"]},getShaderSource:n,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/Kr/4)}})}},Gd=e=>{e.inputs.length<2||D.size(e.inputs[1].dims)===0?bl(e):e.compute(Wd(e.inputs))}}),Hd,jd,Kd,Zd,um=S(()=>{"use strict";$e(),Ee(),ct(),U(),Hd=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},jd=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,n=D.normalizeAxis(t.axis,a),s=r.slice(0);s.splice(n,1,...i);let o=r[n],u=e[0].dataType===9?4:1,l=Math.ceil(D.size(s)/u),d=[{type:12,data:l},{type:6,data:o},{type:12,data:n},...ge(e[0].dims,e[1].dims,s)],c=h=>{let m=y("data",e[0].dataType,e[0].dims.length,u),f=y("inputIndices",e[1].dataType,e[1].dims.length),_=v("output",e[0].dataType,s.length,u),T=w=>{let k=i.length,E=`var indicesIndices${w}  = ${f.type.indices}(0);`;for(let I=0;I<k;I++)E+=`${k>1?`indicesIndices${w}[${I}]`:`indicesIndices${w}`} = ${s.length>1?`outputIndices${w}[uniforms.axis + ${I}]`:`outputIndices${w}`};`;E+=`
          var idx${w} = ${f.getByIndices(`indicesIndices${w}`)};
          if (idx${w} < 0) {
            idx${w} = idx${w} + uniforms.axisDimLimit;
          }
          var dataIndices${w} : ${m.type.indices};
        `;for(let I=0,C=0;I<a;I++)I===n?(E+=`${a>1?`dataIndices${w}[${I}]`:`dataIndices${w}`} = u32(idx${w});`,C+=k):(E+=`${a>1?`dataIndices${w}[${I}]`:`dataIndices${w}`} = ${s.length>1?`outputIndices${w}[${C}]`:`outputIndices${w}`};`,C++);return E},b;if(e[0].dataType===9){let w=(k,E,I="")=>`
          let outputIndices${E} = ${_.offsetToIndices(`outputOffset + ${E}u`)};
          ${T(E)};
          let offset${E} = ${m.indicesToOffset(`dataIndices${E}`)};
          let index${E} = offset${E} / 4u;
          let component${E} = offset${E} % 4u;
          ${k}[${E}] = ${I}(${m.getByOffset(`index${E}`)}[component${E}]);
        `;b=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${w("value",0,"u32")}
        ${w("value",1,"u32")}
        ${w("value",2,"u32")}
        ${w("value",3,"u32")}
        ${_.setByOffset("global_idx","value")}
      `}else b=`
      let outputIndices = ${_.offsetToIndices("global_idx")};
      ${T("")};
      let value = ${m.getByIndices("dataIndices")};
      ${_.setByOffset("global_idx","value")};
      `;return`
      ${h.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(m,f,_)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${b}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d}),getShaderSource:c}},Kd=e=>Ke({axis:e.axis}),Zd=(e,t)=>{let r=e.inputs;Hd(r),e.compute(jd(e.inputs,t))}}),Xd,Qd,Yd,lm=S(()=>{"use strict";$e(),Ee(),U(),Xd=(e,t,r,i,a,n,s,o,u)=>{let l=[{type:12,data:n},{type:12,data:i},{type:12,data:a},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:u}],d=[n];l.push(...ge(t.dims,d));let c=h=>{let m=y("indices_data",t.dataType,t.dims.length),f=v("input_slice_offsets_data",12,1,1),_=[m,f],T=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:a.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${h.registerUniforms(T).declareVariables(..._)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${a.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${a.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:l}),getShaderSource:c},{inputs:[t],outputs:[-1]})[0]},Qd=(e,t)=>{let r=e.inputs,i=r[0].dims,a=r[0].dataType,n=r[1].dims,s=n[n.length-1],o=D.sizeToDimension(n,n.length-1),u=D.sizeFromDimension(i,t.batchDims+s),l=D.sizeToDimension(i,t.batchDims),d=D.sizeFromDimension(i,t.batchDims),c=o/l,h=new Array(s),m=u;for(let E=0;E<s;++E)h[s-1-E]=m,m*=i[t.batchDims+s-1-E];let f=Xd(e,r[1],h,t.batchDims,i,o,c,d,s),_=t.batchDims+s;if(_>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let T=n.slice(0,-1).concat(i.slice(_)),b=D.size(T),w=[{type:12,data:b},{type:12,data:u},...ge(r[0].dims,f.dims,T)],k=E=>{let I=y("data",r[0].dataType,r[0].dims.length),C=y("slice_offsets",12,f.dims.length),z=v("output",r[0].dataType,T.length);return`
          ${E.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(I,C,z)}
            ${E.mainStart()}
            ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:T,dataType:a}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:w}),getShaderSource:k},{inputs:[r[0],f]})},Yd=e=>({batchDims:e.batch_dims,cacheKey:""})}),Jd,ep,tp,rp,dm=S(()=>{"use strict";$e(),Ee(),ct(),U(),Jd=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=D.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,a=e[0],n=e[2],s=e.length===4?e[3]:void 0;if(n.dims.length!==a.dims.length||!a.dims.map((o,u)=>u===r?Math.ceil(o/i)===n.dims[u]:o===n.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==a.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==n.dims.length||!s.dims.map((o,u)=>o===n.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},ep=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,n=D.normalizeAxis(t.gatherAxis,a),s=D.normalizeAxis(t.quantizeAxis,a),o=r.slice(0);o.splice(n,1,...i);let u=D.size(o),l=e[2].dataType,d=e[0].dataType===22,c=[{type:12,data:u},{type:12,data:s},{type:12,data:n},{type:12,data:t.blockSize},...ge(...e.map((m,f)=>m.dims),o)],h=m=>{let f=y("data",e[0].dataType,e[0].dims.length),_=y("inputIndices",e[1].dataType,e[1].dims.length),T=y("scales",e[2].dataType,e[2].dims.length),b=e.length>3?y("zeroPoint",e[3].dataType,e[3].dims.length):void 0,w=v("output",l,o.length),k=[f,_,T];b&&k.push(b);let E=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${m.registerUniforms(E).declareVariables(...k,w)}
        ${m.mainStart()}
        let output_indices = ${w.offsetToIndices("global_idx")};
        var indices_indices = ${_.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${w.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${_.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${w.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${f.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${w.indicesGet("output_indices","i")};
          ${f.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${_.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[n]};
        }
        ${f.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${w.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${f.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${f.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${f.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${d?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${T.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${T.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${T.getByIndices("scale_indices")};
        ${b?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${b.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${b.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${d?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${vt(l)}(quantized_data - zero_point) * scale;
        ${w.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((m,f)=>f!==1).map(m=>m.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(m,f)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:l}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c}),getShaderSource:h}},tp=(e,t)=>{let r=e.inputs;Jd(r,t),e.compute(ep(e.inputs,t))},rp=e=>Ke({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),ip,ap,np,sp,pm=S(()=>{"use strict";$e(),Ee(),ct(),U(),ip=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},ap=(e,t)=>{let r=e[0].dims,i=e[0].dataType,a=r.length,n=e[1].dims,s=e[1].dataType,o=D.normalizeAxis(t.axis,a),u=r[o],l=n.slice(0),d=D.size(l),c=y("input",i,a),h=y("indicesInput",s,n.length),m=v("output",i,l.length),f=[{type:12,data:d},{type:6,data:u},{type:12,data:o}];return f.push(...ge(r,n,l)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f}),getShaderSource:_=>`
      ${_.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(c,h,m)}
      ${_.mainStart()}
      ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${m.offsetToIndices("global_idx")};

      var idx = ${h.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${c.type.indices}(outputIndices);
      ${c.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${c.getByIndices("inputIndices")};

      ${m.setByOffset("global_idx","value")};
  }`}},np=e=>Ke({axis:e.axis}),sp=(e,t)=>{let r=e.inputs;ip(r),e.compute(ap(e.inputs,t))}}),op,up,lp,dp,cm=S(()=>{"use strict";$e(),Ee(),U(),op=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},up=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[a,n,s]=Ja.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),o=[a,n];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,l=Math.ceil(n/u),d=Math.ceil(a/u),c=!0,h=D.size(o),m=[{type:12,data:c?l:h},{type:12,data:a},{type:12,data:n},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],f=["type","type"];e.length===3&&(m.push(...ge(e[2].dims)),f.push("rank")),m.push(...ge(o));let _=b=>{let w="";t.transA&&t.transB?w="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?w="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?w="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(w="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let k=t.alpha===1?"":"value *= uniforms.alpha;",E=y("a",e[0].dataType,e[0].dims),I=y("b",e[1].dataType,e[1].dims),C=E.type.value,z=null,L=[E,I];e.length===3&&(z=y("c",e[2].dataType,e[2].dims.length),L.push(z));let ee=v("output",e[0].dataType,o.length);L.push(ee);let de=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${b.registerUniforms(de).declareVariables(...L)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${C}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${w}
    }

    ${k}
    ${z!=null?`let cOffset = ${z.broadcastedIndicesToOffset("vec2(m, n)",ee)}; value += ${C}(uniforms.beta) * ${z.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},T=b=>{let w=y("a",e[0].dataType,e[0].dims),k=y("b",e[1].dataType,e[1].dims),E=null,I=[w,k];e.length===3&&(E=y("c",e[2].dataType,e[2].dims.length),I.push(E));let C=v("output",e[0].dataType,o.length);I.push(C);let z=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],L="",ee="";t.transA&&t.transB?(ee=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,L="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(ee=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,L="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(ee=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,L="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(ee=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${k.type.value}(0);
      }
      `,L="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let de=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${b.registerUniforms(z).declareVariables(...I)}
  var<workgroup> tile_a: array<array<${w.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${k.type.storage}, ${u}>, ${u}>;
  ${b.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${C.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${ee}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${L}
      }
      workgroupBarrier();
    }

    ${de}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",C)}; value += ${C.type.value}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return c?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:l*d},programUniforms:m}),getShaderSource:T}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:m}),getShaderSource:_}},lp=e=>{let t=e.transA,r=e.transB,i=e.alpha,a=e.beta;return{transA:t,transB:r,alpha:i,beta:a,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},dp=(e,t)=>{op(e.inputs),e.compute(up(e.inputs,t))}}),Pr,Qr,Ki,Zi,pp,cp,hp,fp,mp,gp,wp,yp,bp,_p,hm=S(()=>{"use strict";$e(),Ee(),ct(),U(),[Pr,Qr,Ki,Zi]=[0,1,2,3],pp=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},cp=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,hp=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,fp=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,mp=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,gp=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Pr}] = batch;
     indices[${Qr}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Ki}] = u32(r);
            indices[${Zi}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Ki}] = u32(clamp(r, 0, H - 1));
          indices[${Zi}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Ki}] = gs_reflect(r, border[1], border[3]);
          indices[${Zi}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,wp=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Pr}], indices[${Qr}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Pr}], indices[${Qr}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Pr}], indices[${Qr}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Pr}], indices[${Qr}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Pr}], indices[${Qr}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Pr}], indices[${Qr}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,yp=(e,t)=>{let r=y("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],a=y("grid",e[1].dataType,i.length,2),n=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(n=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Pr,Qr,Ki,Zi]=[0,3,1,2]);let s=v("output",e[0].dataType,n.length),o=r.type.value,u=D.size(n),l=[{type:12,data:u},...ge(e[0].dims,i,n)],d=c=>`
  ${c.registerUniform("output_size","u32").declareVariables(r,a,s)}
  ${cp}
  ${hp(o)}
  ${fp(t)}
  ${mp(t)}
  ${gp(r,o,t)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Ki}]);
      let W_in = i32(uniforms.x_shape[${Zi}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${Pr}], indices[${Ki}], indices[${Zi}]);
      let nxy = ${a.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${wp(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:c=>{let h=D.size(n);return{outputs:[{dims:n,dataType:c[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:l}},getShaderSource:d}},bp=(e,t)=>{pp(e.inputs),e.compute(yp(e.inputs,t))},_p=e=>Ke({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Gt,vp,$p,io,xp,wn,Sp,Tp=S(()=>{"use strict";$e(),Ee(),ct(),ma(),Cs(),U(),Me(),Gt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,vp=(e,t)=>{let r=e[0],i=Gt(e,1),a=Gt(e,2),n=Gt(e,3),s=Gt(e,4),o=Gt(e,5),u=Gt(e,6),l=Gt(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let d=r.dims[0],c=r.dims[1],h=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],m=c,f=0,_=0,T=Math.floor(h/t.numHeads);if(u&&l&&D.size(u.dims)&&D.size(l.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==d||u.dims[1]!==t.numHeads||u.dims[3]!==T)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(l.dims[0]!==d||l.dims[1]!==t.numHeads||l.dims[3]!==T)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==l.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(l.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');f=u.dims[2],_=u.dims[2]}else if(u&&D.size(u.dims)||l&&D.size(l.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b;if(i&&D.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');b=2,m=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==T)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');b=5,m=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==T)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');b=0,m=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}if(n&&D.size(n.dims)>0){if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let w=f+m,k=0;if(s&&D.size(s.dims)>0){k=8;let z=s.dims;throw z.length===1?z[0]===d?k=1:z[0]===3*d+2&&(k=3):z.length===2&&z[0]===d&&z[1]===w&&(k=5),k===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let E=!1,I=h;if(a&&D.size(a.dims)>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(m!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=a.dims[2]}else{if(m!==a.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');I=a.dims[1]*a.dims[3],E=!0}}let C=!1;if(s&&D.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&D.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==d||o.dims[1]!==t.numHeads||o.dims[2]!==c||o.dims[3]!==w)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:c,pastSequenceLength:f,kvSequenceLength:m,totalSequenceLength:w,maxSequenceLength:_,inputHiddenSize:0,hiddenSize:h,vHiddenSize:I,headSize:T,vHeadSize:Math.floor(I/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:k,scale:t.scale,broadcastResPosBias:C,passPastInKv:E,qkvFormat:b}},$p=e=>Ke({...e}),io=Ke({perm:[0,2,1,3]}),xp=(e,t,r,i,a,n,s)=>{let o=[i,a,n],u=D.size(o),l=[{type:12,data:u},{type:12,data:s},{type:12,data:n}],d=c=>{let h=v("qkv_with_bias",t.dataType,o),m=y("qkv",t.dataType,o),f=y("bias",r.dataType,o),_=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${c.registerUniforms(_).declareVariables(m,f,h)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:l}),getShaderSource:d},{inputs:[t,r],outputs:[-1]})[0]},wn=(e,t,r,i,a,n,s,o)=>{let u=n;if(s&&D.size(s.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=xp(e,n,s,t,i,r*a,o),u=u.reshape([t,i,r,a]),r===1||i===1?u:e.compute(Ge(u,io.perm),{inputs:[u],outputs:[-1]})[0]}else return n.dims.length===3&&(u=n.reshape([t,i,r,a])),r===1||i===1?u:e.compute(Ge(u,io.perm),{inputs:[u],outputs:[-1]})[0]},Sp=(e,t)=>{let r=vp(e.inputs,t),i=e.inputs[0],a=Gt(e.inputs,1),n=Gt(e.inputs,2),s=Gt(e.inputs,3),o=Gt(e.inputs,4),u=Gt(e.inputs,5),l=Gt(e.inputs,6),d=Gt(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(a?.dims.length===5)throw new Error("Packed KV is not implemented");let c=a&&n&&a.dims.length===4&&n.dims.length===4,h=wn(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,s,0);if(c)return pn(e,h,a,n,o,void 0,l,d,u,r);if(!a||!n)throw new Error("key and value must be provided");let m=wn(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,a,s,r.hiddenSize),f=wn(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,n,s,2*r.hiddenSize);pn(e,h,m,f,o,void 0,l,d,u,r)}}),kp,Ep,Ip,Cp,ao,Ap,zp,Op=S(()=>{"use strict";$e(),Ee(),ct(),U(),kp=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Ep=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),i=r.length),Ke({numOutputs:i,axis:t.axis,splitSizes:r})},Ip=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${g("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Cp=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let a=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(a):i===0?r.push(`if (output_number == ${i}u) { ${a} }`):i===t-1?r.push(`else { ${a} }`):r.push(`else if (output_number == ${i}) { ${a} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},ao=(e,t)=>{let r=e[0].dims,i=D.size(r),a=e[0].dataType,n=D.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=y("input",a,r.length),u=new Array(t.numOutputs),l=[],d=[],c=0,h=[{type:12,data:i}];for(let f=0;f<t.numOutputs;f++){c+=t.splitSizes[f],u[f]=c;let _=r.slice();_[n]=t.splitSizes[f],d.push(_),s[f]=v(`output${f}`,a,_.length),l.push({dims:d[f],dataType:e[0].dataType})}h.push({type:12,data:u},...ge(r,...d));let m=f=>`
  ${f.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...s)}
  ${Ip(u.length)}
  ${Cp(s)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",n)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${g("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",n,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:m,getRunData:()=>({outputs:l,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:h})}},Ap=(e,t)=>{kp(e.inputs);let r=e.inputs.length===1?t:Ep(e.inputs,t);e.compute(ao(e.inputs,r),{inputs:[0]})},zp=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return Ke({axis:t,numOutputs:i,splitSizes:r})}}),Rp,is,Mp,Bp=S(()=>{"use strict";$e(),Ee(),ct(),U(),Rp=(e,t)=>{let[r,i,a,n]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!D.areEqual(i.dims,[])&&!D.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(!D.areEqual(a.dims,n.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],l=r.dims[r.dims.length-2],d=a.dims[0],c=D.sizeFromDimension(r.dims,1)/l,h=o===0?a.dims[1]*2:c/s;if(o>h)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(u!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(l!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(l>d)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(h/2!==a.dims[1]&&o/2!==a.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${a.dims[1]}`)},is=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:a,scale:n}=t,s=e[0].dims[0],o=D.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],l=o/u,d=e[2].dims[1],c=a===0?d*2:l/i,h=new Array(s,u,l/c,c-d),m=D.computeStrides(h),f=[{type:1,data:n},{type:12,data:h},{type:12,data:m},...e[0].dims.length===3?new Array({type:12,data:[o,l,c,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,c,u*c,1]}):[],...ge(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],_=T=>{let b=y("input",e[0].dataType,e[0].dims.length),w=y("position_ids",e[1].dataType,e[1].dims.length),k=y("cos_cache",e[2].dataType,e[2].dims.length),E=y("sin_cache",e[3].dataType,e[3].dims.length),I=v("output",e[0].dataType,e[0].dims.length);return T.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:h.length},{name:"global_strides",type:"u32",length:m.length},{name:"input_output_strides",type:"u32",length:m.length}]),`
        ${T.declareVariables(b,w,k,E,I)}

        ${T.mainStart(Kr)}
          let half_rotary_emb_dim = uniforms.${k.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${T.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${w.broadcastedIndicesToOffset("bsnh.xy",v("",w.type.tensor,2))};
            let position_id =
                u32(${w.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${b.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} -
                ${b.getByOffset("j")} * ${E.get("position_id","bsnh[3]")};
            ${I.setByOffset("i","re")}
            let im = ${b.getByOffset("i")} * ${E.get("position_id","bsnh[3]")} +
                ${b.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${I.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${I.setByOffset("k",b.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Ke({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(D.size(h)/Kr)},programUniforms:f})}},Mp=(e,t)=>{Rp(e.inputs,t),e.compute(is(e.inputs,t))}}),Dp,Pp,no,Up,Lp,fm=S(()=>{"use strict";ct(),$e(),Cs(),Tp(),Op(),Me(),Bp(),U(),Dp=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],a=e[2],n=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],l=r.dims[1],d=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],c=l,h=0,m=!i||i.dims.length===0,f=Math.floor(m?d/(t.numHeads+2*t.kvNumHeads):d/t.numHeads);m&&(d=f*t.numHeads);let _=n&&n.dims.length!==0,T=s&&s.dims.length!==0;if(_&&n.dims.length===4&&n.dims[0]===u&&n.dims[1]!==t.kvNumHeads&&n.dims[2]===t.kvNumHeads&&n.dims[3]===f)throw new Error("BSNH pastKey/pastValue is not supported");if(_&&T){if(n.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=n.dims[2]}else if(_||T)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');c=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==f)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');c=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==f)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');c=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}let w=0,k=!1,E=t.kvNumHeads?f*t.kvNumHeads:d;if(a&&a.dims.length>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(c!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');E=a.dims[2]}else{if(c!==a.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');E=a.dims[1]*a.dims[3],k=!0}}let I=e.length>4?e[5]:void 0;if(I){if(I.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let C=I.dims.reduce((z,L)=>z*L,1);if(C!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${C}.`);for(let z=0;z<I.dims.length;z++)if(I.dims[z]!==1&&I.dims[z]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${z}] = ${I.dims[z]}.`)}return{batchSize:u,sequenceLength:l,pastSequenceLength:h,kvSequenceLength:c,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:d,vHiddenSize:E,headSize:f,vHeadSize:Math.floor(E/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:k,qkvFormat:b}},Pp=Ke({perm:[0,2,1,3]}),no=(e,t,r)=>{let i=t,a=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,a,r.headSize]),i=e.compute(Ge(i,Pp.perm),{inputs:[i],outputs:[-1]})[0]),i},Up=(e,t,r,i)=>{let a=7,n=["type","type"],s=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],l=d=>{let c=y("seq_lens",r.dataType,r.dims),h=y("total_seq_lens",i.dataType,i.dims),m=v("pos_ids",a,s),f=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${d.registerUniforms(f).declareVariables(c,h,m)}
  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${h.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${c.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${m.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${m.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${m.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:n},getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:l}},Lp=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=Dp(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],a=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,n=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,l=e.inputs.length>5?e.inputs[6]:void 0,d=r.kvNumHeads?r.kvNumHeads:r.numHeads,c=Ke({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,d*r.headSize,d*r.headSize]}),[h,m,f]=!a&&!n?e.compute(ao([i],c),{inputs:[i],outputs:[-1,-1,-1]}):[i,a,n],_,T;if(t.doRotary){let E=e.compute(Up(r.batchSize,r.sequenceLength,u,l),{inputs:[u,l],outputs:[-1]})[0],I=e.inputs[7],C=e.inputs[8],z=Ke({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),L=[h,E,I,C],ee=[-1];_=e.compute(is(L,z),{inputs:L,outputs:ee})[0],L.splice(0,1,m);let de=Ke({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});T=e.compute(is(L,de),{inputs:L,outputs:ee})[0]}let b=wn(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?_:h,void 0,0),w=no(e,t.doRotary?T:m,r),k=no(e,f,r);pn(e,b,w,k,void 0,void 0,s,o,void 0,r,u,l)}}),so,Np,Fp,Vp,mm=S(()=>{"use strict";$e(),Ee(),Me(),U(),so=(e,t,r,i,a,n,s,o)=>{let u=lt(n),l=u===1?"f32":`vec${u}f`,d=u===1?"vec2f":`mat2x${u}f`,c=a*s,h=64;c===1&&(h=256);let m=[a,s,n/u],f=[a,s,2],_=["rank","type","type"],T=[];T.push(...ge(m,f));let b=w=>{let k=y("x",t.dataType,3,u),E=y("scale",r.dataType,r.dims),I=y("bias",i.dataType,i.dims),C=v("output",1,3,2),z=[k,E,I,C];return`
  var<workgroup> workgroup_shared : array<${d}, ${h}>;
  const workgroup_size = ${h}u;
  ${w.declareVariables(...z)}
  ${w.mainStart(h)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${l}(0);
    var squared_sum = ${l}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${l}(${k.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${d}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${p("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${p("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${h}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:f,dataType:1}],dispatchGroup:{x:c},programUniforms:T}),getShaderSource:b},{inputs:[t,r,i],outputs:[-1]})[0]},Np=(e,t,r)=>{let i=t[0].dims,a=i,n=2,s=i[0],o=i[1],u=D.sizeFromDimension(i,n),l=lt(u),d=D.size(a)/l,c=so(e,t[0],t[1],t[2],s,u,o,r.epsilon),h=[s,o,u/l],m=[s,o],f=["type","none"],_=T=>{let b=y("x",t[0].dataType,h.length,l),w=y("scale_shift",1,m.length,2),k=v("output",t[0].dataType,h.length,l),E=[b,w,k];return`
  ${T.registerUniform("output_size","u32").declareVariables(...E)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${k.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${w.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${b.getByOffset("global_idx")} * ${k.type.value}(scale_shift.x) + ${k.type.value}(scale_shift.y);
      ${k.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${l}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:[{type:12,data:d},...ge(h,m,h)]}),getShaderSource:_},{inputs:[t[0],c]})},Fp=(e,t,r)=>{let i=t[0].dims,a=i,n=i[0],s=i[i.length-1],o=D.sizeFromDimension(i,1)/s,u=lt(s),l=D.size(a)/u,d=[{type:12,data:o},{type:12,data:Math.floor(s/u)}],c=["type","type"],h=!1,m=[0,i.length-1];for(let b=0;b<i.length-2;b++)h=h||i[b+1]!==1,m.push(b+1);h=h&&i[i.length-1]!==1;let f=h?e.compute(Ge(e.inputs[0],m),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(b,w)=>i[m[w]])),_=so(e,f,t[1],t[2],n,o,s,r.epsilon),T=b=>{let w=wt(t[0].dataType),k=u===1?"vec2f":`mat${u}x2f`,E=z=>{let L=z===0?"x":"y",ee=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${w}(${ee}(scale.${L}))`;case 2:return`vec2<${w}>(${ee}(scale[0].${L}, scale[1].${L}))`;case 4:return`vec4<${w}>(${ee}(scale[0].${L}, scale[1].${L}, scale[2].${L}, scale[3].${L}))`;default:throw new Error(`Not supported compoents ${u}`)}},I=y("input",t[0].dataType,t[0].dims,u),C=v("output",t[0].dataType,a,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${I.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${k}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${C.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${b.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${E(0)}, ${E(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d}),getShaderSource:T},{inputs:[t[0],_]})},Vp=(e,t)=>{t.format==="NHWC"?Fp(e,e.inputs,t):Np(e,e.inputs,t)}}),qp,Wp,Gp,gm=S(()=>{"use strict";$e(),Ee(),U(),qp=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Wp=(e,t,r)=>{let i=t.simplified,a=e[0].dims,n=e[1],s=!i&&e[2],o=a,u=D.normalizeAxis(t.axis,a.length),l=D.sizeToDimension(a,u),d=D.sizeFromDimension(a,u),c=D.size(n.dims),h=s?D.size(s.dims):0;if(c!==d||s&&h!==d)throw new Error(`Size of X.shape()[axis:] == ${d}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${c} and bias size of ${h}`);let m=[];for(let I=0;I<a.length;++I)I<u?m.push(a[I]):m.push(1);let f=lt(d),_=["type","type"],T=[{type:12,data:l},{type:1,data:d},{type:12,data:Math.floor(d/f)},{type:1,data:t.epsilon}];s&&_.push("type");let b=r>1,w=r>2,k=I=>{let C=wt(e[0].dataType),z=[y("x",e[0].dataType,e[0].dims,f),y("scale",n.dataType,n.dims,f)];s&&z.push(y("bias",s.dataType,s.dims,f)),z.push(v("output",e[0].dataType,o,f)),b&&z.push(v("mean_data_output",1,m)),w&&z.push(v("inv_std_output",1,m));let L=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${I.registerUniforms(L).declareVariables(...z)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${sn("f32",f)};
    var mean_square_vector = ${sn("f32",f)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${pi(C,f,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${p("mean_vector",f)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${p("mean_square_vector",f)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${pi(C,f,"x[j + offset]")};
      let f32scale = ${pi(C,f,"scale[j]")};
      output[j + offset] = ${z[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${pi(C,f,"bias[j]")}`:""}
      );
    }

    ${b?"mean_data_output[global_idx] = mean":""};
    ${w?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},E=[{dims:o,dataType:e[0].dataType}];return b&&E.push({dims:m,dataType:1}),w&&E.push({dims:m,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${f};${r};${i}`,inputDependencies:_},getRunData:()=>({outputs:E,dispatchGroup:{x:Math.ceil(l/64)},programUniforms:T}),getShaderSource:k}},Gp=(e,t)=>{qp(e.inputs),e.compute(Wp(e.inputs,t,e.outputCount))}}),Hp,jp,wm=S(()=>{"use strict";Ee(),Ps(),Fs(),Hp=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},jp=e=>{Hp(e.inputs);let t=mr.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute(Ds(e.inputs,{activation:""},t));else{let a=t[t.length-2],n=D.size(e.inputs[0].dims.slice(0,-2)),s=D.size(e.inputs[1].dims.slice(0,-2));if(n!==1&&a===1&&s===1){let o=e.inputs[0].reshape([1,n,i]),u=e.inputs[1].reshape([1,i,r]),l=[1,n,r],d=[o,u];e.compute(Yn(d,{activation:""},t,l),{inputs:d})}else e.compute(Yn(e.inputs,{activation:""},t))}}}),Kp,Zp,Xp,Qp,Yp,ym=S(()=>{"use strict";$e(),Ee(),ct(),U(),Kp=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let a=Math.floor((t.k+t.blockSize-1)/t.blockSize),n=t.blockSize/8*t.bits,s=e[1];if(!D.areEqual(s.dims,[t.n,a,n]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(D.size(o)!==t.n*a)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,l=t.n*(t.bits===8?a:Math.floor((a*t.bits+7)/8));if(D.size(u)!==l)throw new Error("zeroPoints input size error.")}},Zp=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],n=t.k,s=t.n,o=r.slice(0,i-2),u=D.size(o),l=e[1].dims[2]/4,d=e[0].dataType,c=lt(t.k),h=lt(l),m=lt(s),f=o.concat([a,s]),_=a>1&&s/m%2===0?2:1,T=D.size(f)/m/_,b=64,w=[],k=[u,a,n/c],E=D.convertShape(e[1].dims).slice();E.splice(-1,1,l/h),w.push(...ge(k)),w.push(...ge(E)),w.push(...ge(e[2].dims)),e.length===4&&w.push(...ge(D.convertShape(e[3].dims)));let I=[u,a,s/m];w.push(...ge(I));let C=z=>{let L=k.length,ee=y("a",e[0].dataType,L,c),de=y("b",12,E.length,h),De=y("scales",e[2].dataType,e[2].dims.length),Te=[ee,de,De],Ae=e.length===4?y("zero_points",12,e[3].dims.length):void 0;Ae&&Te.push(Ae);let ze=I.length,Re=v("output",e[0].dataType,ze,m),ke=wt(e[0].dataType),ae=(()=>{switch(c){case 1:return`array<${ke}, 8>`;case 2:return`mat4x2<${ke}>`;case 4:return`mat2x4<${ke}>`;default:throw new Error(`${c}-component is not supported.`)}})(),tt=Math.floor(32/t.bits),Ne=Math.floor(tt/8),Be=()=>{let ce="";for(let me=0;me<Ne;me++){let zt=me*t.bits*4,fi=zt+t.bits;ce+=`
          // reuse a data (pass ${me})
            var input_offset${me>0?me:""} = ${me===0?ee.indicesToOffset(`${ee.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${me>0?me:""}: ${ae};
            for (var j${me>0?me:""}: u32 = 0; j${me>0?me:""} < ${8/c}; j${me>0?me:""}++) {
              a_data${me>0?me:""}[j${me>0?me:""}] = ${ee.getByOffset(`input_offset${me>0?me:""}`)};
              input_offset${me>0?me:""}++;
            }
          `;for(let ir=0;ir<m*_;ir++)ce+=`
            b_value = ${h===1?`b${ir}_data`:`b${ir}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${me*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${zt}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${fi}u) & b_mask);`}
            b_quantized_values = ${ae}(${Array.from({length:4},(Nt,Dt)=>`${ke}(b_value_lower[${Dt}]), ${ke}(b_value_upper[${Dt}])`).join(", ")});
            b_dequantized_values = ${c===1?`${ae}(${Array.from({length:8},(Nt,Dt)=>`(b_quantized_values[${Dt}] - ${Ae?`zero_point${ir}`:"zero_point"}) * scale${ir}`).join(", ")});`:`(b_quantized_values - ${ae}(${Array(8).fill(`${Ae?`zero_point${ir}`:"zero_point"}`).join(",")})) * scale${ir};`};
            workgroup_shared[local_id.x * ${_} + ${Math.floor(ir/m)}]${m>1?`[${ir%m}]`:""} += ${Array.from({length:8/c},(Nt,Dt)=>`${c===1?`a_data${me>0?me:""}[${Dt}] * b_dequantized_values[${Dt}]`:`dot(a_data${me>0?me:""}[${Dt}], b_dequantized_values[${Dt}])`}`).join(" + ")};
          `}return ce},ie=()=>{let ce=`
            var col_index = col * ${m};
            ${Ae?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${ke}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let me=0;me<m*_;me++)ce+=`
            let scale${me} = ${De.getByOffset("col_index * nBlocksPerCol + block")};
            ${Ae?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${Ae.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${me} = ${ke}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return ce},fe=()=>{let ce=`col_index = col * ${m};`;for(let me=0;me<m*_;me++)ce+=`
            let b${me}_data = ${de.getByIndices(`${de.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return ce+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${ae};
            var b_dequantized_values: ${ae};`,ce};return`
        var<workgroup> workgroup_shared: array<${Re.type.value}, ${_*b}>;
        ${z.declareVariables(...Te,Re)}
        ${z.mainStart([b,1,1])}
          let output_indices = ${Re.offsetToIndices(`(global_idx / ${b}) * ${_}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${b}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/c};
            ${ie()}
            for (var word: u32 = 0; word < ${l}; word += ${h}) {
              ${fe()}
              for (var i: u32 = 0; i < ${h}; i++) {
                ${Be()}
                word_offset += ${tt/c};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${_}) {
            var output_value: ${Re.type.value} = ${Re.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${b}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${_};
            }
            ${Re.setByIndices(`${Re.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${c};${h};${m};${_};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:f,dataType:d}],dispatchGroup:{x:T},programUniforms:w}),getShaderSource:C}},Xp=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],n=t.k,s=t.n,o=r.slice(0,i-2),u=D.size(o),l=e[1].dims[2]/4,d=e[0].dataType,c=lt(t.k),h=lt(l),m=o.concat([a,s]),f=128,_=s%8===0?8:s%4===0?4:1,T=f/_,b=Math.floor(32/t.bits),w=T*h*b,k=w/c,E=w/t.blockSize,I=D.size(m)/_,C=[],z=[u,a,n/c],L=D.convertShape(e[1].dims).slice();L.splice(-1,1,l/h),C.push(...ge(z)),C.push(...ge(L)),C.push(...ge(e[2].dims)),e.length===4&&C.push(...ge(D.convertShape(e[3].dims)));let ee=[u,a,s];C.push(...ge(ee));let de=De=>{let Te=z.length,Ae=y("a",e[0].dataType,Te,c),ze=y("b",12,L.length,h),Re=y("scales",e[2].dataType,e[2].dims.length),ke=[Ae,ze,Re],ae=e.length===4?y("zero_points",12,e[3].dims.length):void 0;ae&&ke.push(ae);let tt=ee.length,Ne=v("output",e[0].dataType,tt),Be=wt(e[0].dataType),ie=()=>{switch(c){case 1:return`
          let a_data0 = vec4<${Be}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${Be}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${Be}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${Be}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${c}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${Ae.type.value}, ${k}>;
        var<workgroup> inter_results: array<array<${Ne.type.value}, ${T}>, ${_}>;
        ${De.declareVariables(...ke,Ne)}
        ${De.mainStart([T,_,1])}
          let output_indices = ${Ne.offsetToIndices(`workgroup_index * ${_}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${E} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${k};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${k}; a_offset += ${f})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${Ae.getByIndices(`${Ae.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${Ae.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${E} + local_id.x;
            ${ae?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${ae.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${Be}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${Be}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${Re.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${ze.getByIndices(`${ze.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/c};
            for (var i: u32 = 0; i < ${h}; i++) {
              let b_value = ${h===1?"b_data":"b_data[i]"};
              ${(()=>{let fe=Math.floor(b/8),ce="";for(let me=0;me<fe;me++){let zt=me*t.bits*4,fi=zt+t.bits;ce+=`
              ${ie()}
              {${t.bits===2?`
                let half_word = b_value >> ${me*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${zt}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${fi}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${Be}>(${Array.from({length:4},(ir,Nt)=>`${Be}(b_value_lower[${Nt}]), ${Be}(b_value_upper[${Nt}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${Be}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(ir,Nt)=>`${`dot(a_data${Nt}, b_dequantized_values[${Nt}])`}`).join(" + ")};
              }
              word_offset += ${8/c};`}return ce})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${_}) {
            var output_value: ${Ne.type.value} = ${Ne.type.value}(0);
            for (var b = 0u; b < ${T}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${Ne.setByIndices(`${Ne.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${c};${h};${T};${_}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:m,dataType:d}],dispatchGroup:{x:I},programUniforms:C}),getShaderSource:de}},Qp=(e,t)=>{Kp(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Xp(e.inputs,t)):e.compute(Zp(e.inputs,t))},Yp=e=>Ke(e)}),Jp,ec,tc,rc,ic,ac,nc,sc,oc,bm=S(()=>{"use strict";$e(),Ee(),U(),Jp=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},ec=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
            k = i32(${e.indicesGet("indices",a)}) - ${g("uniforms.pads",a,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${g("uniforms.x_shape",a,t)})) {
              break;
            }
            offset += k * i32(${g("uniforms.x_strides",a,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},tc=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${g("uniforms.pads",a,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${g("uniforms.x_shape",a,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${g("uniforms.x_shape",a,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${g("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},rc=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${g("uniforms.pads",a,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${g("uniforms.x_shape",a,t)})) {
                  k = i32(${g("uniforms.x_shape",a,t)}) - 1;
                }
                offset += k * i32(${g("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},ic=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${g("uniforms.pads",a,r)};
                if (k < 0)  {
                  k += i32(${g("uniforms.x_shape",a,t)}]);
                }
                if (k >= i32(${g("uniforms.x_shape",a,t)})) {
                  k -= i32(${g("uniforms.x_shape",a,t)});
                }
                offset += k * i32(${g("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},ac=(e,t,r)=>{switch(r.mode){case 0:return ec(e,t,r.pads.length);case 1:return tc(e,t,r.pads.length);case 2:return rc(e,t,r.pads.length);case 3:return ic(e,t,r.pads.length);default:throw new Error("Invalid mode")}},nc=(e,t)=>{let r=D.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,a=D.size(r),n=[{type:12,data:a},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&n.push({type:s?e[2].dataType:1,data:t.value}),n.push(...ge(e[0].dims,r));let o=["rank"],u=l=>{let d=v("output",e[0].dataType,r.length),c=y("x",e[0].dataType,i.length),h=c.type.value,m=ac(d,i.length,t),f=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&f.push({name:"constant_value",type:s?h:"f32"}),`
            ${l.registerUniforms(f).declareVariables(c,d)}
            ${l.mainStart()}
            ${l.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${d.offsetToIndices("global_idx")};

            var value = ${h}(0);
            ${m}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(D.size(r)/64)},programUniforms:n}),getShaderSource:u}},sc=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,a=e[0].dims.length,n=new Int32Array(2*a).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)n[Number(o[u])]=Number(r[u]),n[Number(o[u])+a]=Number(r[u+o.length])}else r.forEach((o,u)=>n[Number(u)]=Number(o));let s=[];return n.forEach(o=>s.push(o)),{mode:t.mode,value:i,pads:s}}else return t},oc=(e,t)=>{Jp(e.inputs);let r=sc(e.inputs,t);e.compute(nc(e.inputs,r),{inputs:[0]})}}),yn,oo,uo,lo,po,uc,lc,co,ho,dc,pc,fo,cc,hc,mo,fc,mc,gc,wc,_m=S(()=>{"use strict";_t(),$e(),Ee(),U(),yn=e=>{if(se.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},oo=(e,t,r)=>{let i=t.format==="NHWC",a=e.dims.slice();i&&a.splice(1,0,a.pop());let n=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),u=n?t.dilations.slice():[],l=t.pads.slice();gr.adjustPoolAttributes(r,a,s,o,u,l);let d=gr.computePoolOutputShape(r,a,o,u,s,l,t.autoPad,t.ceilMode),c=Object.assign({},t);n?Object.assign(c,{kernelShape:s,strides:o,pads:l,dilations:u,cacheKey:t.cacheKey}):Object.assign(c,{kernelShape:s,strides:o,pads:l,cacheKey:t.cacheKey});let h=d.slice();return h.push(h.splice(1,1)[0]),[c,i?h:d]},uo=(e,t)=>{let r=t.format==="NHWC",i=D.size(e),a=D.size(t.kernelShape),n=[{type:12,data:i},{type:12,data:a}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],l=t.pads[t.pads.length/2-1],d=t.pads[t.pads.length-1],c=!!(l+d);n.push({type:12,data:o},{type:12,data:u},{type:12,data:l},{type:12,data:d}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let h=!1;if(t.kernelShape.length===2){let m=t.kernelShape[t.kernelShape.length-2],f=t.strides[t.strides.length-2],_=t.pads[t.pads.length/2-2],T=t.pads[t.pads.length-2];h=!!(_+T),n.push({type:12,data:m},{type:12,data:f},{type:12,data:_},{type:12,data:T}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[n,s,!0,c,h]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=D.computeStrides(t.kernelShape);n.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((l,d)=>l+d);return[n,s,!!u,!1,!1]}},lo=(e,t,r,i,a,n,s,o,u,l,d,c)=>{let h=a.format==="NHWC",m=t.type.value,f=v("output",t.type.tensor,i);if(a.kernelShape.length<=2){let _="",T="",b="",w=r-(h?2:1);if(d?_=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${w}] < 0 || xIndices[${w}]
                      >= uniforms.x_shape[${w}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`:_=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`,a.kernelShape.length===2){let k=r-(h?3:2);c?T=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${k}] < 0 || xIndices[${k}] >= uniforms.x_shape[${k}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:T=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${k}] = indices[${k}] * uniforms.sh - uniforms.phStart + j;
                `,b=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,f)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${f.offsetToIndices("global_idx")};
              var xIndices = ${f.offsetToIndices("global_idx")};

              var value = ${m}(${o});
              var pad = 0;
              ${T}
              ${_}
              ${b}
              ${s}

              output[global_idx] = value;
            }`}else{if(h)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let _=a.kernelShape.length,T=a.pads.length,b="";return l?b=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${n}
              }`:b=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${n}
            `,`
            ${e.registerUniforms(u).declareVariables(t,f)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${f.offsetToIndices("global_idx")};
              var xIndices = ${f.offsetToIndices("global_idx")};

              var offsets: array<u32, ${_}>;

              var value = ${m}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${_-1}u; j++) {
                  offsets[j] = offset / ${g("uniforms.kernelStrides","j",_)};
                  offset -= offsets[j] * ${g("uniforms.kernelStrides","j",_)};
                }
                offsets[${_-1}] = offset;

                isPad = false;
                for (var j = ${r-_}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${g("uniforms.strides",`j - ${r-_}u`,_)}
                    + offsets[j - ${r-_}u] - ${g("uniforms.pads","j - 2u",T)};
                  ${b}
              }
              ${s}

              output[global_idx] = value;
            }`}},po=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,uc=e=>`${po(e)};${e.countIncludePad}`,lc=e=>`${po(e)};${e.storageOrder};${e.dilations}`,co=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),ho=(e,t,r,i)=>{let[a,n]=oo(t,i,r),s=y("x",t.dataType,t.dims.length),o=s.type.value,u="value += x_val;",l="";a.countIncludePad?l+=`value /= ${o}(uniforms.kernelSize);`:l+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[d,c,h,m,f]=uo(n,a);d.push(...ge(t.dims,n));let _=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${h};${m};${f}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(D.size(n)/64)},programUniforms:d}),getShaderSource:T=>lo(T,s,t.dims.length,n.length,a,u,l,0,c,h,m,f)}},dc=e=>{let t=e.count_include_pad!==0,r=co(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:uc(i)}},pc=(e,t)=>{yn(e.inputs),e.compute(ho("AveragePool",e.inputs[0],!1,t))},fo={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},cc=e=>{let t=e.format;return{format:t,...fo,cacheKey:t}},hc=(e,t)=>{yn(e.inputs),e.compute(ho("GlobalAveragePool",e.inputs[0],!0,t))},mo=(e,t,r,i)=>{let[a,n]=oo(t,i,r),s=`
      value = max(x_val, value);
    `,o="",u=y("x",t.dataType,t.dims.length),l=["rank"],[d,c,h,m,f]=uo(n,a);return d.push(...ge(t.dims,n)),{name:e,shaderCache:{hint:`${i.cacheKey};${h};${m};${f}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(D.size(n)/64)},programUniforms:d}),getShaderSource:_=>lo(_,u,t.dims.length,n.length,a,s,o,t.dataType===10?-65504:-1e5,c,h,m,f)}},fc=(e,t)=>{yn(e.inputs),e.compute(mo("MaxPool",e.inputs[0],!1,t))},mc=e=>{let t=e.storage_order,r=e.dilations,i=co(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let a={storageOrder:t,dilations:r,...i,cacheKey:""};return{...a,cacheKey:lc(a)}},gc=e=>{let t=e.format;return{format:t,...fo,cacheKey:t}},wc=(e,t)=>{yn(e.inputs),e.compute(mo("GlobalMaxPool",e.inputs[0],!0,t))}}),yc,bc,_c,vc,vm=S(()=>{"use strict";$e(),Ee(),ct(),U(),yc=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((a,n)=>n===t.axis||a===e[0].dims[n]).reduce((a,n)=>a&&n,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},bc=(e,t)=>{let r=D.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,a=i===3,n=e[0].dims,s=e[1].dataType,o=D.size(n),u=i===3||i===2,l=u?[Math.ceil(D.size(e[0].dims)/4)]:e[0].dims,d=e[1].dims,c=e.length>2?e[2]:void 0,h=c?u?[Math.ceil(D.size(c.dims)/4)]:c.dims:void 0,m=d.length===0||d.length===1&&d[0]===1,f=m===!1&&d.length===1,_=lt(o),T=m&&(!u||_===4),b=T?_:1,w=T&&!u?_:1,k=y("input",u?12:i,l.length,w),E=y("scale",s,d.length),I=c?y("zero_point",u?12:i,h.length):void 0,C=v("output",s,n.length,b),z=[k,E];I&&z.push(I);let L=[l,d];c&&L.push(h);let ee=[{type:12,data:o/b},{type:12,data:r},{type:12,data:t.blockSize},...ge(...L,n)],de=De=>{let Te=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${De.registerUniforms(Te).declareVariables(...z,C)}
      ${De.mainStart()}
          ${De.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${C.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${k.getByOffset("global_idx / 4")};
            let x_vec = ${a?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${b===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${k.getByOffset("global_idx")};`};

          // Set scale input
          ${m?`let scale_value= ${E.getByOffset("0")}`:f?`
            let scale_index = ${C.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${E.getByOffset("scale_index")};`:`
            var scale_indices: ${E.type.indices} = output_indices;
            let index = ${E.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${E.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${E.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${I?m?u?`
                let zero_point_input = ${I.getByOffset("0")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${I.getByOffset("0")}`:f?u?`
                let zero_point_index = ${C.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${I.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${C.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${I.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${E.indicesToOffset("scale_indices")};
                let zero_point_input = ${I.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${I.getByIndices("scale_indices")};`:`let zero_point_value = ${u?a?"i32":"u32":k.type.value}(0);`};
      // Compute and write output
      ${C.setByOffset("global_idx",`${C.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:I?["rank","rank","rank"]:["rank","rank"]},getShaderSource:de,getRunData:()=>({outputs:[{dims:n,dataType:s}],dispatchGroup:{x:Math.ceil(o/b/64),y:1,z:1},programUniforms:ee})}},_c=(e,t)=>{yc(e.inputs,t),e.compute(bc(e.inputs,t))},vc=e=>Ke({axis:e.axis,blockSize:e.blockSize})}),$c,xc,Sc,$m=S(()=>{"use strict";_t(),$e(),U(),$c=(e,t,r)=>{let i=e===t,a=e<t&&r<0,n=e>t&&r>0;if(i||a||n)throw new Error("Range these inputs' contents are invalid.")},xc=(e,t,r,i)=>{let a=Math.abs(Math.ceil((t-e)/r)),n=[a],s=a,o=[{type:12,data:s},{type:i,data:e},{type:i,data:r},...ge(n)],u=l=>{let d=v("output",i,n.length),c=d.type.value,h=[{name:"outputSize",type:"u32"},{name:"start",type:c},{name:"delta",type:c}];return`
        ${l.registerUniforms(h).declareVariables(d)}
        ${l.mainStart()}
        ${l.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${c}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:n,dataType:i}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},Sc=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),se.webgpu.validateInputContent&&$c(t,r,i),e.compute(xc(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),Tc,kc,Ec,Ic,xm=S(()=>{"use strict";$e(),Ee(),ct(),U(),Tc=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let a=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,n=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${a}bitcast<${i}>(oldValue) + (${r})${n}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${a}max(bitcast<f32>(oldValue), (${r}))${n}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${a}min(bitcast<${i}>(oldValue), (${r}))${n}`;case"mul":return`${a}(bitcast<${i}>(oldValue) * (${r}))${n}`;default:throw new Error(`Reduction ${e} is not supported.`)}},kc=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r,n=1,s=Math.ceil(D.sizeToDimension(i,i.length-1)/n),o=i[i.length-1],u=D.sizeFromDimension(r,o),l=[{type:12,data:s},{type:12,data:o},{type:12,data:u},...ge(e[1].dims,e[2].dims,a)],d=c=>{let h=y("indices",e[1].dataType,e[1].dims.length),m=y("updates",e[2].dataType,e[2].dims.length,n),f=t.reduction!=="none"&&t.reduction!==""?B("output",e[0].dataType,a.length):v("output",e[0].dataType,a.length,n);return`
      ${c.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(h,m,f)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Tc(t.reduction,"output[data_offset + i]","value",f.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:l}),getShaderSource:d}},Ec=e=>Ke({reduction:e.reduction}),Ic=(e,t)=>{e.compute(kc(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Cc,Ac,zc,go,Oc,Rc,Mc,Bc,Dc,Pc,Uc,Lc,wo,Nc,Fc,Vc,qc,Wc,Gc,Hc,Sm=S(()=>{"use strict";$e(),Ee(),ct(),U(),Cc=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Ac=(e,t,r)=>{t.every(a=>a>=0&&a<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((a,n)=>i[a]=e[n]),i},zc=(e,t,r,i,a,n)=>{let[s,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],l=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(d=>n.push(d));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(d=>i.push(d)),i.length!==0&&i.length!==l&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Cc(i,t),t.axes.length>0&&Ac(i,t.axes,l).forEach((d,c)=>i[c]=d)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(d=>a.push(Number(d))),a.length!==0&&a.length!==l&&r>=18&&a.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof a<"u"&&i.length>0&&a.length>l)throw new Error("Resize requires only of scales or sizes to be specified")},go=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,Oc=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${go("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${go("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Rc=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Mc=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),a=e.length===0?i:e.slice();return t.length>0?(t.forEach((n,s)=>{i[n]=a[s],i[s+r]=a[t.length+s]}),i):a},Bc=(e,t,r,i)=>{let a=[];if(r.length>0)if(i.length>0){if(e.forEach(n=>a.push(n)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((n,s)=>a[n]=r[s])}else r.forEach(n=>a.push(n));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");a=e.map((n,s)=>Math.round(n*t[s]))}return a},Dc=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(n=>t[n]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(n=>t[n]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let a=e.slice();return r.axes.length>0?(r.axes.forEach(n=>t[n]=i),r.axes.forEach(n=>a[n]=Math.round(e[n]*t[n]))):(t.fill(i,0,t.length),a.forEach((n,s)=>a[s]=Math.round(n*t[s]))),a},Pc=(e,t,r,i,a)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${g("uniforms.scales","i",i)};
        var roi_low = ${g("uniforms.roi","i",a)};
        var roi_hi = ${g("uniforms.roi",`i + ${t.length}`,a)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${g("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${g("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Uc=(e,t,r,i,a,n,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${g("uniforms.scales","i",a)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${g("uniforms.roi","i",n)};
          var roi_hi = ${g("uniforms.roi",`i + ${r.length}`,n)};
          var input_shape_i = ${g("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${g("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Lc=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${g("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,wo=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Nc=(e,t,r,i,a)=>{let[n,s,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],l=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${l} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${wo(e,u,n,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${l} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${l} = originalIndices[${s}];
      var col:${l} = originalIndices[${o}];
      ${i?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${a};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${n}])`:"0"};
      var x11: ${l} = getInputValue(batch, channel, row1, col1);
      var x12: ${l} = getInputValue(batch, channel, row1, col2);
      var x21: ${l} = getInputValue(batch, channel, row2, col1);
      var x22: ${l} = getInputValue(batch, channel, row2, col2);
      var dx1: ${l} = abs(row - ${l}(row1));
      var dx2: ${l} = abs(${l}(row2) - row);
      var dy1: ${l} = abs(col - ${l}(col1));
      var dy2: ${l} = abs(${l}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Fc=(e,t,r,i,a,n,s,o,u,l)=>{let d=r.length===2,c=!0,[h,m]=d?[0,1]:c?[2,3]:[1,2],f=e.type.value,_=T=>{let b=T===h?"row":"col";return`
      fn ${b}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${f} {
        var output_index = ${t.indicesGet("output_indices",T)};
        var originalIdx: ${f} = getOriginalCoordinateFromResizedCoordinate(output_index, ${a[T]},
        ${i[T]}, ${r[T]}, ${n[T]}, ${n[T]} + ${r.length});
        var fractOriginalIdx: ${f} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[T]} - 1))) {
          return ${u};
        }
        var data: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${b}: ${f} = originalIdx + ${f}(i);
          if (${b} < 0 || ${b} >= ${r[T]}) {
            ${l?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${b} = max(0, min(${b}, ${r[T]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",T,`u32(${b})`)};
          data[i + 1] = ${T===h?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${_(h)};
    ${_(m)};
  fn getCubicInterpolationCoefs(s: ${f}) -> array<${f}, 4> {
    var absS = abs(s);
    var coeffs: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${f} = 1.0 - absS;
    var twoMinusAbsS: ${f} = 2.0 - absS;
    var onePlusAbsS: ${f} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${f}, 4>, coefs: array<${f}, 4>) -> ${f} {
    var coefsSum: ${f} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${f} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Vc=(e,t,r,i,a)=>{let[n,s,o,u,l]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${wo(e,l,n,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${d} = originalIndices[${s}];
      var height:${d} = originalIndices[${o}];
      var width:${d} = originalIndices[${u}];
      ${i?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${a};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${l}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${n}])`:"0"};

      var x111: ${d} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${d} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${d} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${d} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${d} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${d} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${d} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${d} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${d} = abs(depth - ${d}(depth1));
      var dx2: ${d} = abs(${d}(depth2) - depth);
      var dy1: ${d} = abs(height - ${d}(height1));
      var dy2: ${d} = abs(${d}(height2) - height);
      var dz1: ${d} = abs(width - ${d}(width1));
      var dz2: ${d} = abs(${d}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},qc=(e,t,r,i,a,n)=>{let s=e.dims,o=Mc(n,t.axes,s.length),u=Bc(s,i,a,t.axes),l=i.slice();i.length===0&&(l=s.map((w,k)=>w===0?1:u[k]/w),t.keepAspectRatioPolicy!=="stretch"&&(u=Dc(s,l,t)));let d=v("output",e.dataType,u.length),c=y("input",e.dataType,s.length),h=D.size(u),m=s.length===u.length&&s.every((w,k)=>w===u[k]),f=t.coordinateTransformMode==="tf_crop_and_resize",_=t.extrapolationValue,T=c.type.value,b=w=>`
      ${m?"":`
      ${Oc(t.coordinateTransformMode,T)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Lc(c,s)};
              ${Rc(t.nearestMode,r,T)};
              ${Uc(c,d,s,u,l.length,o.length,f)};
              `;case"linear":return`
              ${Pc(d,s,u,l.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${Nc(c,d,s,f,_)}`;if(s.length===3||s.length===5)return`${Vc(c,d,s,f,_)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${Fc(c,d,s,u,l,o,t.cubicCoeffA,f,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${w.registerUniform("output_size","u32").registerUniform("scales","f32",l.length).registerUniform("roi","f32",o.length).declareVariables(c,d)}
      ${w.mainStart()}
        ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${m?"output[global_idx] = input[global_idx];":`
        let output_indices = ${d.offsetToIndices("global_idx")};
        var input_indices: ${c.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${c.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${l.length>0?t.mode==="cubic"?l:l.length:""}|${a.length>0?a:""}|${o.length>0?o:""}|${m}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},{type:1,data:l},{type:1,data:o},...ge(s,u)]})}},Wc=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},Gc=(e,t)=>{let r=[],i=[],a=[],n=Wc(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");zc(e.inputs,t,n,r,i,a),e.compute(qc(e.inputs[0],t,n,r,i,a),{inputs:[0]})},Hc=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,a=e.cubicCoeffA,n=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,l=e.nearestMode===""?"simple":e.nearestMode;return Ke({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:a,excludeOutside:n,extrapolationValue:s,keepAspectRatioPolicy:o,mode:u,nearestMode:l})}}),jc,Kc,Zc,Tm=S(()=>{"use strict";$e(),Ee(),U(),jc=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let a=t.dims[t.dims.length-1],n=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==a)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==n)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==a)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==a)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==a)throw new Error("Bias must have the same hidden size as input")}},Kc=(e,t,r,i)=>{let a=t.simplified,n=e[0].dims,s=D.size(n),o=n,u=s,l=n.slice(-1)[0],d=i?n.slice(0,-1).concat(1):[],c=!a&&e.length>3,h=e.length>4,m=i&&r>1,f=i&&r>2,_=r>3,T=64,b=lt(l),w=[{type:12,data:u},{type:12,data:b},{type:12,data:l},{type:1,data:t.epsilon}],k=I=>{let C=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],z=[y("x",e[0].dataType,e[0].dims,b),y("skip",e[1].dataType,e[1].dims,b),y("gamma",e[2].dataType,e[2].dims,b)];c&&z.push(y("beta",e[3].dataType,e[3].dims,b)),h&&z.push(y("bias",e[4].dataType,e[4].dims,b)),z.push(v("output",e[0].dataType,o,b)),m&&z.push(v("mean_output",1,d)),f&&z.push(v("inv_std_output",1,d)),_&&z.push(v("input_skip_bias_sum",e[0].dataType,o,b));let L=wt(e[0].dataType),ee=wt(1,b);return`

      ${I.registerUniforms(C).declareVariables(...z)}
      var<workgroup> sum_shared : array<${ee}, ${T}>;
      var<workgroup> sum_squared_shared : array<${ee}, ${T}>;

      ${I.mainStart([T,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${T};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${T};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${T-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${h?"bias[offset1d + i]":L+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${_?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${pi(L,b,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${T};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${p("sum",b)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${p("square_sum",b)} / f32(uniforms.hidden_size) ${a?"":"- mean * mean"} + uniforms.epsilon);
        ${m?"mean_output[global_idx] = mean;":""}
        ${f?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${a?"":`- ${L}(mean)`}) *
            ${L}(inv_std_dev) * gamma[offset1d + i]
            ${c?"+ beta[offset1d + i]":""};
        }
      }`},E=[{dims:o,dataType:e[0].dataType}];return r>1&&E.push({dims:d,dataType:1}),r>2&&E.push({dims:d,dataType:1}),r>3&&E.push({dims:n,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${b};${m};${f};${_}`,inputDependencies:e.map((I,C)=>"type")},getShaderSource:k,getRunData:()=>({outputs:E,dispatchGroup:{x:Math.ceil(u/l)},programUniforms:w})}},Zc=(e,t)=>{jc(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Kc(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Xc,bn,Qc,yo,Yc,Jc,eh,th,km=S(()=>{"use strict";$e(),Ee(),ct(),U(),Xc=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},bn=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Qc=(e,t)=>{if(e.length>1){let r=bn(e,1),i=bn(e,2),a=bn(e,3);return a.length===0&&(a=[...Array(e[0].dims.length).keys()]),Ke({starts:r,ends:i,axes:a})}else return t},yo=(e,t,r,i,a)=>{let n=e;return e<0&&(n+=r[i[t]]),a[t]<0?Math.max(0,Math.min(n,r[i[t]]-1)):Math.max(0,Math.min(n,r[i[t]]))},Yc=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${g("uniforms.input_shape","i",r.length)};
            let steps_i = ${g("uniforms.steps","i",r.length)};
            let signs_i = ${g("uniforms.signs","i",r.length)};
            let starts_i = ${g("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Jc=(e,t)=>{let r=e[0].dims,i=D.size(r),a=t.axes.length>0?D.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],n=bn(e,4);n.forEach(b=>b!==0||(()=>{throw new Error("step cannot be 0")})),n.length===0&&(n=Array(a.length).fill(1));let s=t.starts.map((b,w)=>yo(b,w,r,a,n)),o=t.ends.map((b,w)=>yo(b,w,r,a,n));if(a.length!==s.length||a.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(a.length!==r.length)for(let b=0;b<r.length;++b)a.includes(b)||(s.splice(b,0,0),o.splice(b,0,r[b]),n.splice(b,0,1));let u=n.map(b=>Math.sign(b));n.forEach((b,w,k)=>{if(b<0){let E=(o[w]-s[w])/b,I=s[w],C=I+E*n[w];s[w]=C,o[w]=I,k[w]=-b}});let l=r.slice(0);a.forEach((b,w)=>{l[b]=Math.ceil((o[b]-s[b])/n[b])});let d={dims:l,dataType:e[0].dataType},c=v("output",e[0].dataType,l.length),h=y("input",e[0].dataType,e[0].dims.length),m=D.size(l),f=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:n.length}],_=[{type:12,data:m},{type:12,data:s},{type:6,data:u},{type:12,data:n},...ge(e[0].dims,l)],T=b=>`
      ${b.registerUniforms(f).declareVariables(h,c)}
        ${Yc(h,c,r)}
        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${c.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${c.setByOffset("global_idx",h.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${s.length}_${n.length}`,inputDependencies:["rank"]},getShaderSource:T,getRunData:()=>({outputs:[d],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:_})}},eh=(e,t)=>{Xc(e.inputs,t);let r=Qc(e.inputs,t);e.compute(Jc(e.inputs,r),{inputs:[0]})},th=e=>{let t=e.starts,r=e.ends,i=e.axes;return Ke({starts:t,ends:r,axes:i})}}),rh,ih,ah,nh,Em=S(()=>{"use strict";$e(),Ee(),ct(),Me(),U(),rh=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},ih=(e,t)=>{let r=e.inputs[0],i=r.dims,a=D.size(i),n=i.length,s=D.normalizeAxis(t.axis,n),o=s<i.length-1,u,l=[];o?(l=Array.from({length:n},(z,L)=>L),l[s]=n-1,l[n-1]=s,u=e.compute(Ge(r,l),{inputs:[r],outputs:[-1]})[0]):u=r;let d=u.dims,c=d[n-1],h=a/c,m=lt(c),f=c/m,_=64;h===1&&(_=256);let T=(z,L)=>L===4?`max(max(${z}.x, ${z}.y), max(${z}.z, ${z}.w))`:L===2?`max(${z}.x, ${z}.y)`:L===3?`max(max(${z}.x, ${z}.y), ${z}.z)`:z,b=y("x",u.dataType,u.dims,m),w=v("result",u.dataType,u.dims,m),k=b.type.value,E=wt(u.dataType)==="f32"?`var threadMax = ${k}(-3.4028234663852886e+38f);`:`var threadMax = ${k}(-65504.0h);`,I=z=>`
      var<workgroup> rowMaxShared : ${k};
      var<workgroup> rowSumShared : ${k};
      var<workgroup> threadShared : array<${k}, ${_}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${k} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${k}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${z.registerUniform("packedCols","i32").declareVariables(b,w)}
      ${z.mainStart(_)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${_};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${E}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${k}(${T("threadShared[0]",m)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${k}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${k}(${p("threadShared[0]",m)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${k}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,C=e.compute({name:"Softmax",shaderCache:{hint:`${m};${_}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:d,dataType:u.dataType}],dispatchGroup:{x:h},programUniforms:[{type:6,data:f}]}),getShaderSource:I},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(Ge(C,l),{inputs:[C]})},ah=(e,t)=>{rh(e.inputs),ih(e,t)},nh=e=>Ke({axis:e.axis})}),bo,sh,oh,uh,lh,Im=S(()=>{"use strict";$e(),Ee(),U(),bo=e=>Array.from(e.getBigInt64Array(),Number),sh=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(bo(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},oh=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},uh=(e,t)=>{let r=e[0].dims,i=t??bo(e[1]),a=oh(r,i),n=D.size(a),s=e[0].dataType,o=y("input",s,r.length),u=v("output",s,a.length),l=d=>`
      const inputShape = ${o.indices(...r)};
      ${d.registerUniform("output_size","u32").declareVariables(o,u)}
      ${d.mainStart()}
      ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},...ge(e[0].dims,a)]}),getShaderSource:l}},lh=e=>{sh(e.inputs),e.compute(uh(e.inputs),{inputs:[0]})}}),dh,ph,ch,Cm=S(()=>{"use strict";$e(),Ee(),U(),dh=(e,t,r,i,a)=>{let n=v("output_data",a,r.length,4),s=y("a_data",t[1].dataType,t[1].dims.length,4),o=y("b_data",t[2].dataType,t[2].dims.length,4),u=y("c_data",t[0].dataType,t[0].dims.length,4),l,d=(c,h,m)=>`select(${h}, ${c}, ${m})`;if(!i)l=n.setByOffset("global_idx",d(s.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let c=(h,m,f="")=>{let _=`a_data[index_a${m}][component_a${m}]`,T=`b_data[index_b${m}][component_b${m}]`,b=`bool(c_data[index_c${m}] & (0xffu << (component_c${m} * 8)))`;return`
            let output_indices${m} = ${n.offsetToIndices(`global_idx * 4u + ${m}u`)};
            let offset_a${m} = ${s.broadcastedIndicesToOffset(`output_indices${m}`,n)};
            let offset_b${m} = ${o.broadcastedIndicesToOffset(`output_indices${m}`,n)};
            let offset_c${m} = ${u.broadcastedIndicesToOffset(`output_indices${m}`,n)};
            let index_a${m} = offset_a${m} / 4u;
            let index_b${m} = offset_b${m} / 4u;
            let index_c${m} = offset_c${m} / 4u;
            let component_a${m} = offset_a${m} % 4u;
            let component_b${m} = offset_b${m} % 4u;
            let component_c${m} = offset_c${m} % 4u;
            ${h}[${m}] = ${f}(${d(_,T,b)});
          `};a===9?l=`
            var data = vec4<u32>(0);
            ${c("data",0,"u32")}
            ${c("data",1,"u32")}
            ${c("data",2,"u32")}
            ${c("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:l=`
            ${c("output_data[global_idx]",0)}
            ${c("output_data[global_idx]",1)}
            ${c("output_data[global_idx]",2)}
            ${c("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,s,o,n)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${l}
      }`},ph=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,a=e[1].dataType,n=!(D.areEqual(t,r)&&D.areEqual(r,i)),s=t,o=D.size(t);if(n){let l=mr.calcShape(mr.calcShape(t,r,!1),i,!1);if(!l)throw new Error("Can't perform where op on the given tensors");s=l,o=D.size(s)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:l=>dh(l,e,s,n,a),getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...ge(i,t,r,s)]})}},ch=e=>{e.compute(ph(e.inputs))}}),hh,Am=S(()=>{"use strict";qf(),Cs(),Wf(),Gf(),Hf(),jf(),Kf(),Jf(),tm(),rm(),im(),am(),nm(),sm(),om(),um(),lm(),dm(),pm(),cm(),hm(),fm(),mm(),gm(),wm(),ym(),Tp(),bm(),_m(),vm(),$m(),xm(),ks(),Sm(),Bp(),Tm(),km(),Em(),Op(),Im(),Me(),Rs(),Cm(),hh=new Map([["Abs",[Nu]],["Acos",[Fu]],["Acosh",[Vu]],["Add",[Al]],["ArgMax",[Tu,Is]],["ArgMin",[Su,Is]],["Asin",[qu]],["Asinh",[Wu]],["Atan",[Gu]],["Atanh",[Hu]],["Attention",[zu]],["AveragePool",[pc,dc]],["BatchNormalization",[Bu]],["BiasAdd",[Uu]],["BiasSplitGelu",[El]],["Cast",[Ku,ju]],["Ceil",[Qu]],["Clip",[Xu]],["Concat",[Vl,ql]],["Conv",[Hs,Ws]],["ConvTranspose",[gd,hd]],["Cos",[Yu]],["Cosh",[Ju]],["CumSum",[yd,bd]],["DepthToSpace",[xd,Sd]],["DequantizeLinear",[_c,vc]],["DFT",[zd,Od]],["Div",[zl]],["Einsum",[Ud,Ld]],["Elu",[el,cn]],["Equal",[Ol]],["Erf",[tl]],["Exp",[rl]],["Expand",[qd]],["FastGelu",[Gd]],["Floor",[il]],["FusedConv",[Hs,Ws]],["Gather",[Zd,Kd]],["GatherElements",[sp,np]],["GatherBlockQuantized",[tp,rp]],["GatherND",[Qd,Yd]],["Gelu",[al]],["Gemm",[dp,lp]],["GlobalAveragePool",[hc,cc]],["GlobalMaxPool",[wc,gc]],["Greater",[Dl]],["GreaterOrEqual",[Ul]],["GridSample",[bp,_p]],["GroupQueryAttention",[Lp]],["HardSigmoid",[cl,pl]],["HardSwish",[hl]],["InstanceNormalization",[Vp]],["LayerNormalization",[Gp]],["LeakyRelu",[nl,cn]],["Less",[Pl]],["LessOrEqual",[Ll]],["Log",[vl]],["MatMul",[jp]],["MatMulNBits",[Qp,Yp]],["MaxPool",[fc,mc]],["Mul",[Rl]],["MultiHeadAttention",[Sp,$p]],["Neg",[ol]],["Not",[sl]],["Pad",[oc]],["Pow",[Ml]],["QuickGelu",[Sl,cn]],["Range",[Sc]],["Reciprocal",[ul]],["ReduceMin",[bu]],["ReduceMean",[fu]],["ReduceMax",[yu]],["ReduceSum",[vu]],["ReduceProd",[_u]],["ReduceL1",[mu]],["ReduceL2",[gu]],["ReduceLogSum",[xu]],["ReduceLogSumExp",[wu]],["ReduceSumSquare",[$u]],["Relu",[ll]],["Resize",[Gc,Hc]],["RotaryEmbedding",[Mp]],["ScatterND",[Ic,Ec]],["Sigmoid",[dl]],["Sin",[fl]],["Sinh",[ml]],["Slice",[eh,th]],["SkipLayerNormalization",[Zc]],["Split",[Ap,zp]],["Sqrt",[gl]],["Softmax",[ah,nh]],["Sub",[Bl]],["Tan",[wl]],["Tanh",[yl]],["ThresholdedRelu",[_l,cn]],["Tile",[lh]],["Transpose",[Ie,Ce]],["Where",[ch]]])}),fh,zm=S(()=>{"use strict";_t(),or(),U(),fh=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,a){qe(e.programInfo.name);let n=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let l of t)o.push({binding:o.length,resource:{buffer:l.buffer}});for(let l of r)o.push({binding:o.length,resource:{buffer:l.buffer}});a&&o.push({binding:o.length,resource:a});let u=n.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let l={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(l)}s.setPipeline(e.computePipeline),s.setBindGroup(0,u),s.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),et(e.programInfo.name)}dispose(){}build(e,t){qe(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(l=>{r.features.has(l.feature)&&i.push(`enable ${l.extension};`)});let a=M(t,this.backend.device.limits),n=e.getShaderSource(a),s=`${i.join(`
`)}
${a.additionalImplementations}
${n}`,o=r.createShaderModule({code:s,label:e.name});We("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return et(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:a.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,a=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=a&&r<=a&&i<=a)return[t,r,i];let n=t*r*i,s=Math.ceil(Math.sqrt(n));if(s>a){if(s=Math.ceil(Math.cbrt(n)),s>a)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),mh={};H(mh,{WebGpuBackend:()=>bh});var gh,wh,yh,bh,Om=S(()=>{"use strict";_t(),$e(),or(),ha(),qn(),Am(),zm(),gh=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let a=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${a}`);break}case"rank":{let n=e[i].dims.length;r.push(`${a};${n}`);break}case"dims":{let n=e[i].dims.join(",");r.push(`${a};${n}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},wh=(e,t,r)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${gh(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},yh=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},bh=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},a=o=>t.features.has(o)&&r.push(o)&&!0;a("chromium-experimental-timestamp-query-inside-passes")||a("timestamp-query"),a("shader-f16"),a("subgroups"),this.device=await t.requestDevice(i);let n=t,s=t.info??(typeof n.requestAdapterInfo=="function"?await n.requestAdapterInfo():void 0);this.adapterInfo=new yh(s),this.gpuDataManager=nn(this),this.programManager=new fh(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,la(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;qe(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],n=a.kernelId,s=this.kernels.get(n),o=s.kernelType,u=s.kernelName,l=a.programName,d=a.inputTensorViews,c=a.outputTensorViews,h=t[i*2],m=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=h);let f=Number(h-this.queryTimeBase),_=Number(m-this.queryTimeBase);if(!Number.isSafeInteger(f)||!Number.isSafeInteger(_))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:d.map(T=>({dims:T.dims,dataType:er(T.dataType)})),outputsMetadata:c.map(T=>({dims:T.dims,dataType:er(T.dataType)})),kernelId:n,kernelType:o,kernelName:u,programName:l,startTime:f,endTime:_});else{let T="";d.forEach((w,k)=>{T+=`input[${k}]: [${w.dims}] | ${er(w.dataType)}, `});let b="";c.forEach((w,k)=>{b+=`output[${k}]: [${w.dims}] | ${er(w.dataType)}, `}),console.log(`[profiling] kernel "${n}|${o}|${u}|${l}" ${T}${b}start time: ${f} ns, execution time: ${_-f} ns`)}dt("GPU",`${l}::${h}::${m}`)}e.unmap(),this.pendingQueries.delete(e)}),et()}run(e,t,r,i,a,n){qe(e.name);let s=[];for(let w=0;w<t.length;++w){let k=t[w].data;if(k===0)continue;let E=this.gpuDataManager.get(k);if(!E)throw new Error(`no GPU data for input: ${k}`);s.push(E)}let{outputs:o,dispatchGroup:u,programUniforms:l}=e.getRunData(t),d=r.length===0?o.map((w,k)=>k):r;if(d.length!==o.length)throw new Error(`Output size ${d.length} must be equal to ${o.length}.`);let c=[],h=[];for(let w=0;w<o.length;++w){if(!Number.isInteger(d[w])||d[w]<-3||d[w]>=n)throw new Error(`Invalid output index: ${d[w]}`);if(d[w]===-3)continue;let k=d[w]===-1,E=d[w]===-2,I=k||E?a(o[w].dataType,o[w].dims):i(d[w],o[w].dataType,o[w].dims);if(c.push(I),I.data===0)continue;let C=this.gpuDataManager.get(I.data);if(!C)throw new Error(`no GPU data for output: ${I.data}`);if(k&&this.temporaryData.push(C),E){let z=this.kernelPersistentData.get(this.currentKernelId);z||(z=[],this.kernelPersistentData.set(this.currentKernelId,z)),z.push(C)}h.push(C)}if(s.length!==t.length||h.length!==c.length){if(h.length===0)return et(e.name),c;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let m;if(l){let w=0,k=[];l.forEach(z=>{let L=typeof z.data=="number"?[z.data]:z.data;if(L.length===0)return;let ee=z.type===10?2:4,de,De;z.type===10?(De=L.length>4?16:L.length>2?8:L.length*ee,de=L.length>4?16:ee*L.length):(De=L.length<=2?L.length*ee:16,de=16),w=Math.ceil(w/De)*De,k.push(w);let Te=z.type===10?8:4;w+=L.length>4?Math.ceil(L.length/Te)*de:L.length*ee});let E=16;w=Math.ceil(w/E)*E;let I=new ArrayBuffer(w);l.forEach((z,L)=>{let ee=k[L],de=typeof z.data=="number"?[z.data]:z.data;if(z.type===6)new Int32Array(I,ee,de.length).set(de);else if(z.type===12)new Uint32Array(I,ee,de.length).set(de);else if(z.type===10)new Uint16Array(I,ee,de.length).set(de);else if(z.type===1)new Float32Array(I,ee,de.length).set(de);else throw new Error(`Unsupported uniform type: ${er(z.type)}`)});let C=this.gpuDataManager.create(w,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(C.buffer,0,I,0,w),this.gpuDataManager.release(C.id),m={offset:0,size:w,buffer:C.buffer}}let f=this.programManager.normalizeDispatchGroupSize(u),_=f[1]===1&&f[2]===1,T=wh(e,t,_),b=this.programManager.getArtifact(T);if(b||(b=this.programManager.build(e,f),this.programManager.setArtifact(T,b),We("info",()=>`[artifact] key: ${T}, programName: ${e.name}`)),l&&b.uniformVariablesInfo){if(l.length!==b.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${b.uniformVariablesInfo.length}, got ${l.length} in program "${b.programInfo.name}".`);for(let w=0;w<l.length;w++){let k=l[w],E=k.type,I=typeof k.data=="number"?1:k.data.length,[C,z]=b.uniformVariablesInfo[w];if(E!==C||I!==z)throw new Error(`Uniform variable ${w} mismatch: expect type ${C} with size ${z}, got type ${E} with size ${I} in program "${b.programInfo.name}".`)}}if(We("info",()=>`[ProgramManager] run "${e.name}" (key=${T}) with ${f[0]}x${f[1]}x${f[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let w={kernelId:this.currentKernelId,programName:b.programInfo.name,inputTensorViews:t,outputTensorViews:c};this.pendingKernels.push(w),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(w)}return this.programManager.run(b,s,h,f,m),et(e.name),c}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let a=hh.get(e);if(!a)throw new Error(`kernel not implemented: ${e}`);let n={kernelType:e,kernelName:i,kernelEntry:a[0],attributes:[a[1],r]};this.kernels.set(t,n)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let a=i.kernelType,n=i.kernelName,s=i.kernelEntry,o=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${a}] ${n}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),We("info",()=>`[WebGPU] Start to run kernel "[${a}] ${n}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(l){return r.push(Promise.resolve(`[WebGPU] Kernel "[${a}] ${n}" failed. ${l}`)),1}finally{u&&r.push(this.device.popErrorScope().then(l=>l?`GPU validation error for kernel "[${a}] ${n}": ${l.message}`:null));for(let l of this.temporaryData)this.gpuDataManager.release(l.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let a=this.sessionExternalDataMapping.get(e);a||(a=new Map,this.sessionExternalDataMapping.set(e,a));let n=a.get(t),s=this.gpuDataManager.registerExternalBuffer(r,i,n);return a.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await ya(this,e,t);return Ui(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){We("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){We("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){We("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let a=this.getComputePassEncoder(),n=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),a.setPipeline(n.computePipeline),a.setBindGroup(0,n.bindGroup),a.dispatchWorkgroups(...n.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),_h={};H(_h,{init:()=>$h});var as,vh,$h,Rm=S(()=>{"use strict";$e(),or(),Ee(),Vn(),as=class Uf{constructor(t,r,i,a){this.module=t,this.dataType=r,this.data=i,this.dims=a}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=D.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=D.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=D.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=D.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(D.size(t)!==D.size(this.dims))throw new Error("Invalid new shape");return new Uf(this.module,this.dataType,this.data,t)}},vh=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let i=e.PTR_SIZE,a=r/e.PTR_SIZE,n=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*a++,n));let s=Number(e.getValue(i*a++,n));this.outputCount=Number(e.getValue(i*a++,n)),this.customDataOffset=Number(e.getValue(i*a++,"*")),this.customDataSize=Number(e.getValue(i*a++,n));let o=[];for(let u=0;u<s;u++){let l=Number(e.getValue(i*a++,n)),d=Number(e.getValue(i*a++,"*")),c=Number(e.getValue(i*a++,n)),h=[];for(let m=0;m<c;m++)h.push(Number(e.getValue(i*a++,n)));o.push(new as(e,l,d,h))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,i=t?.outputs??[],a=(s,o,u)=>new as(this.module,o,this.output(s,u),u),n=(s,o)=>{let u=tr(s,o);if(!u)throw new Error(`Unsupported data type: ${s}`);let l=u>0?this.backend.gpuDataManager.create(u).id:0;return new as(this.module,s,l,o)};return this.backend.run(e,r,i,a,n,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,a=i===4?"i32":"i64",n=this.module.stackAlloc((1+t.length)*i);this.module.setValue(n,t.length,a);for(let s=0;s<t.length;s++)this.module.setValue(n+i*(s+1),t[s],a);return this.module._JsepOutput(this.opKernelContext,e,n)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},$h=async(e,t,r,i)=>{let a=t.jsepInit;if(!a)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let n=(Om(),pe(mh)).WebGpuBackend,s=new n;await s.initialize(r,i),a("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,u,l,d=!1)=>{if(d)We("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(l)}`),s.memcpy(Number(o),Number(u));else{We("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(l)}`);let c=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(l));s.upload(Number(u),c)}},async(o,u,l)=>{We("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${l}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+l)>>>0))},(o,u,l)=>s.createKernel(o,Number(u),l,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>s.releaseKernel(o),(o,u,l,d)=>{We("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${l}, kernel=${o}, contextDataOffset=${u}`);let c=new vh(t,s,Number(u));return s.computeKernel(Number(o),c,d)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let n=new rn(r);a("webnn",[n,()=>n.reserveTensorId(),s=>n.releaseTensorId(s),async(s,o,u,l,d)=>n.ensureTensor(s,o,u,l,d),(s,o)=>{n.uploadTensor(s,o)},async(s,o)=>n.downloadTensor(s,o),(s,o)=>n.registerMLContext(s,o),!!r.trace])}}}),xh,_o,vo,hi,Sh,$o,ns,xo,So,_n,Th,Xi,kh,Eh,To,ko,Eo,Io,Ih=S(()=>{"use strict";_t(),Ss(),Ts(),$e(),Yt(),Oi(),Pi(),xh=(e,t)=>{ve()._OrtInit(e,t)!==0&&he("Can't initialize onnxruntime.")},_o=async e=>{xh(e.wasm.numThreads,Mi(e.logLevel))},vo=async(e,t)=>{ve().asyncInit?.();let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let i=e.webgpu.powerPreference;if(i!==void 0&&i!=="low-power"&&i!=="high-performance")throw new Error(`Invalid powerPreference setting: "${i}"`);let a=e.webgpu.forceFallbackAdapter;if(a!==void 0&&typeof a!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${a}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:i,forceFallbackAdapter:a}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let i=(Rm(),pe(_h)).init;t==="webgpu"&&await i("webgpu",ve(),e,r),t==="webnn"&&await i("webnn",ve(),e)}},hi=new Map,Sh=e=>{let t=ve(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,a,a+i)!==0&&he("Can't get session input/output count.");let n=i===4?"i32":"i64";return[Number(t.getValue(a,n)),Number(t.getValue(a+i,n))]}finally{t.stackRestore(r)}},$o=(e,t)=>{let r=ve(),i=r.stackSave(),a=0;try{let n=r.PTR_SIZE,s=r.stackAlloc(2*n);r._OrtGetInputOutputMetadata(e,t,s,s+n)!==0&&he("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));a=Number(r.getValue(s+n,"*"));let u=r.HEAP32[a/4];if(u===0)return[o,0];let l=r.HEAPU32[a/4+1],d=[];for(let c=0;c<l;c++){let h=Number(r.getValue(a+8+c*n,"*"));d.push(h!==0?r.UTF8ToString(h):Number(r.getValue(a+8+(c+l)*n,"*")))}return[o,u,d]}finally{r.stackRestore(i),a!==0&&r._OrtFree(a)}},ns=e=>{let t=ve(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},xo=async(e,t)=>{let r,i,a=ve();Array.isArray(e)?[r,i]=e:e.buffer===a.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=ns(e);let n=0,s=0,o=0,u=[],l=[],d=[];try{if([s,u]=await Qa(t),t?.externalData&&a.mountExternalData){let E=[];for(let I of t.externalData){let C=typeof I=="string"?I:I.path,z=typeof I=="string"?I:I.data;E.push(Gr(z).then(L=>{a.mountExternalData(C,L)}))}await Promise.all(E)}for(let E of t?.executionProviders??[])if((typeof E=="string"?E:E.name)==="webnn"){if(a.shouldTransferToMLTensor=!1,typeof E!="string"){let I=E,C=I?.context,z=I?.gpuDevice,L=I?.deviceType,ee=I?.powerPreference;C?a.currentContext=C:z?a.currentContext=await a.webnnCreateMLContext(z):a.currentContext=await a.webnnCreateMLContext({deviceType:L,powerPreference:ee})}else a.currentContext=await a.webnnCreateMLContext();break}n=await a._OrtCreateSession(r,i,s),a.webgpuOnCreateSession?.(n),n===0&&he("Can't create a session."),a.jsepOnCreateSession?.(),a.currentContext&&(a.webnnRegisterMLContext(n,a.currentContext),a.currentContext=void 0,a.shouldTransferToMLTensor=!0);let[c,h]=Sh(n),m=!!t?.enableGraphCapture,f=[],_=[],T=[],b=[],w=[];for(let E=0;E<c;E++){let[I,C,z]=$o(n,E);I===0&&he("Can't get an input name."),l.push(I);let L=a.UTF8ToString(I);f.push(L),T.push(C===0?{name:L,isTensor:!1}:{name:L,isTensor:!0,type:er(C),shape:z})}for(let E=0;E<h;E++){let[I,C,z]=$o(n,E+c);I===0&&he("Can't get an output name."),d.push(I);let L=a.UTF8ToString(I);_.push(L),b.push(C===0?{name:L,isTensor:!1}:{name:L,isTensor:!0,type:er(C),shape:z});{if(m&&t?.preferredOutputLocation===void 0){w.push("gpu-buffer");continue}let ee=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[L]??"cpu",de=a.webnnIsGraphOutput;if(ee==="cpu"&&de&&de(n,L)){w.push("ml-tensor-cpu-output");continue}if(ee!=="cpu"&&ee!=="cpu-pinned"&&ee!=="gpu-buffer"&&ee!=="ml-tensor")throw new Error(`Not supported preferred output location: ${ee}.`);if(m&&ee!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${ee}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);w.push(ee)}}let k=null;return w.some(E=>E==="gpu-buffer"||E==="ml-tensor"||E==="ml-tensor-cpu-output")&&(o=a._OrtCreateBinding(n),o===0&&he("Can't create IO binding."),k={handle:o,outputPreferredLocations:w,outputPreferredLocationsEncoded:w.map(E=>E==="ml-tensor-cpu-output"?"ml-tensor":E).map(E=>sa(E))}),hi.set(n,[n,l,d,k,m,!1]),[n,f,_,T,b]}catch(c){throw l.forEach(h=>a._OrtFree(h)),d.forEach(h=>a._OrtFree(h)),o!==0&&a._OrtReleaseBinding(o)!==0&&he("Can't release IO binding."),n!==0&&a._OrtReleaseSession(n)!==0&&he("Can't release session."),c}finally{a._free(r),s!==0&&a._OrtReleaseSessionOptions(s)!==0&&he("Can't release session options."),u.forEach(c=>a._free(c)),a.unmountExternalData?.()}},So=e=>{let t=ve(),r=hi.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,a,n,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&he("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&he("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),a.forEach(u=>t._OrtFree(u)),n.forEach(u=>t._OrtFree(u)),t._OrtReleaseSession(i)!==0&&he("Can't release session."),hi.delete(e)},_n=new Map,Th=1,Xi=new Map,kh=e=>{let t=ve(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let i=t._OrtCreateLoraAdapter(r,e.byteLength);i===0&&he("Can't create a LoRA adapter.");let a=Th++;return _n.set(a,i),a}finally{t._free(r)}},Eh=e=>{let t=ve(),r=_n.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(Xi.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&he("Can't release LoRA adapter."),_n.delete(e)},To=async(e,t,r,i,a,n,s=!1)=>{if(!e){t.push(0);return}let o=ve(),u=o.PTR_SIZE,l=e[0],d=e[1],c=e[3],h=c,m,f;if(l==="string"&&(c==="gpu-buffer"||c==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&c!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${n} when enableGraphCapture is true.`);if(c==="gpu-buffer"){let b=e[2].gpuBuffer;f=tr(Jt(l),d);{let w=o.jsepRegisterBuffer;if(!w)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');m=w(i,n,b,f)}}else if(c==="ml-tensor"){let b=e[2].mlTensor;f=tr(Jt(l),d);let w=o.webnnRegisterMLTensor;if(!w)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');m=w(i,b,Jt(l),d)}else{let b=e[2];if(Array.isArray(b)){f=u*b.length,m=o._malloc(f),r.push(m);for(let w=0;w<b.length;w++){if(typeof b[w]!="string")throw new TypeError(`tensor data at index ${w} is not a string`);o.setValue(m+w*u,gt(b[w],r),"*")}}else{let w=o.webnnIsGraphInput,k=o.webnnIsGraphOutput;if(l!=="string"&&w&&k){let E=o.UTF8ToString(a);if(w(i,E)||k(i,E)){let I=Jt(l);f=tr(I,d),h="ml-tensor";let C=o.webnnCreateTemporaryTensor,z=o.webnnUploadTensor;if(!C||!z)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let L=await C(i,I,d);z(L,new Uint8Array(b.buffer,b.byteOffset,b.byteLength)),m=L}else f=b.byteLength,m=o._malloc(f),r.push(m),o.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,f),m)}else f=b.byteLength,m=o._malloc(f),r.push(m),o.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,f),m)}}let _=o.stackSave(),T=o.stackAlloc(4*d.length);try{d.forEach((w,k)=>o.setValue(T+k*u,w,u===4?"i32":"i64"));let b=o._OrtCreateTensor(Jt(l),m,f,T,d.length,sa(h));b===0&&he(`Can't create tensor for input/output. session=${i}, index=${n}.`),t.push(b)}finally{o.stackRestore(_)}},ko=async(e,t,r,i,a,n,s=[])=>{let o=ve(),u=o.PTR_SIZE,l=hi.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=l[0],c=l[1],h=l[2],m=l[3],f=l[4],_=l[5],T=[];if(s.length>0){if(m)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ze of s){let Re=_n.get(ze);if(Re===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ze}`);T.push(Re)}}let b=t.length,w=i.length,k=0,E=[],I=[],C=[],z=[],L=[],ee=o.stackSave(),de=o.stackAlloc(b*u),De=o.stackAlloc(b*u),Te=o.stackAlloc(w*u),Ae=o.stackAlloc(w*u);try{for(let ae of s)Xi.set(ae,(Xi.get(ae)??0)+1);[k,E]=Ha(n,T),Oe("wasm prepareInputOutputTensor");for(let ae=0;ae<b;ae++)await To(r[ae],I,z,e,c[t[ae]],t[ae],f);for(let ae=0;ae<w;ae++)await To(a[ae],C,z,e,h[i[ae]],b+i[ae],f);nt("wasm prepareInputOutputTensor");for(let ae=0;ae<b;ae++)o.setValue(de+ae*u,I[ae],"*"),o.setValue(De+ae*u,c[t[ae]],"*");for(let ae=0;ae<w;ae++)o.setValue(Te+ae*u,C[ae],"*"),o.setValue(Ae+ae*u,h[i[ae]],"*");if(m&&!_){let{handle:ae,outputPreferredLocations:tt,outputPreferredLocationsEncoded:Ne}=m;if(c.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${c.length}).`);Oe("wasm bindInputsOutputs");for(let Be=0;Be<b;Be++){let ie=t[Be];await o._OrtBindInput(ae,c[ie],I[Be])!==0&&he(`Can't bind input[${Be}] for session=${e}.`)}for(let Be=0;Be<w;Be++){let ie=i[Be];a[Be]?.[3]?(L.push(C[Be]),o._OrtBindOutput(ae,h[ie],C[Be],0)!==0&&he(`Can't bind pre-allocated output[${Be}] for session=${e}.`)):o._OrtBindOutput(ae,h[ie],0,Ne[ie])!==0&&he(`Can't bind output[${Be}] to ${tt[Be]} for session=${e}.`)}nt("wasm bindInputsOutputs"),hi.set(e,[d,c,h,m,f,!0])}o.jsepOnRunStart?.(d),o.webnnOnRunStart?.(d);let ze;m?ze=await o._OrtRunWithBinding(d,m.handle,w,Te,k):ze=await o._OrtRun(d,De,de,b,Ae,w,Te,k),ze!==0&&he("failed to call OrtRun().");let Re=[],ke=[];Oe("wasm ProcessOutputTensor");for(let ae=0;ae<w;ae++){let tt=Number(o.getValue(Te+ae*u,"*"));if(tt===C[ae]||L.includes(C[ae])){Re.push(a[ae]),tt!==C[ae]&&o._OrtReleaseTensor(tt)!==0&&he("Can't release tensor.");continue}let Ne=o.stackSave(),Be=o.stackAlloc(4*u),ie=!1,fe,ce=0;try{o._OrtGetTensorData(tt,Be,Be+u,Be+2*u,Be+3*u)!==0&&he(`Can't access output tensor data on index ${ae}.`);let me=u===4?"i32":"i64",zt=Number(o.getValue(Be,me));ce=o.getValue(Be+u,"*");let fi=o.getValue(Be+u*2,"*"),ir=Number(o.getValue(Be+u*3,me)),Nt=[];for(let Pt=0;Pt<ir;Pt++)Nt.push(Number(o.getValue(fi+Pt*u,me)));o._OrtFree(fi)!==0&&he("Can't free memory for tensor dims.");let Dt=Nt.reduce((Pt,kt)=>Pt*kt,1);fe=er(zt);let xn=m?.outputPreferredLocations[i[ae]];if(fe==="string"){if(xn==="gpu-buffer"||xn==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Pt=[];for(let kt=0;kt<Dt;kt++){let Yr=o.getValue(ce+kt*u,"*"),Lm=o.getValue(ce+(kt+1)*u,"*"),Nm=kt===Dt-1?void 0:Lm-Yr;Pt.push(o.UTF8ToString(Yr,Nm))}Re.push([fe,Nt,Pt,"cpu"])}else if(xn==="gpu-buffer"&&Dt>0){let Pt=o.jsepGetBuffer;if(!Pt)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let kt=Pt(ce),Yr=tr(zt,Dt);if(Yr===void 0||!Bi(fe))throw new Error(`Unsupported data type: ${fe}`);ie=!0,Re.push([fe,Nt,{gpuBuffer:kt,download:o.jsepCreateDownloader(kt,Yr,fe),dispose:()=>{o._OrtReleaseTensor(tt)!==0&&he("Can't release tensor.")}},"gpu-buffer"])}else if(xn==="ml-tensor"&&Dt>0){let Pt=o.webnnEnsureTensor,kt=o.webnnIsGraphInputOutputTypeSupported;if(!Pt||!kt)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(tr(zt,Dt)===void 0||!Di(fe))throw new Error(`Unsupported data type: ${fe}`);if(!kt(e,fe,!1))throw new Error(`preferredLocation "ml-tensor" for ${fe} output is not supported by current WebNN Context.`);let Yr=await Pt(e,ce,zt,Nt,!1);ie=!0,Re.push([fe,Nt,{mlTensor:Yr,download:o.webnnCreateMLTensorDownloader(ce,fe),dispose:()=>{o.webnnReleaseTensorId(ce),o._OrtReleaseTensor(tt)}},"ml-tensor"])}else if(xn==="ml-tensor-cpu-output"&&Dt>0){let Pt=o.webnnCreateMLTensorDownloader(ce,fe)(),kt=Re.length;ie=!0,ke.push((async()=>{let Yr=[kt,await Pt];return o.webnnReleaseTensorId(ce),o._OrtReleaseTensor(tt),Yr})()),Re.push([fe,Nt,[],"cpu"])}else{let Pt=Ri(fe),kt=new Pt(Dt);new Uint8Array(kt.buffer,kt.byteOffset,kt.byteLength).set(o.HEAPU8.subarray(ce,ce+kt.byteLength)),Re.push([fe,Nt,kt,"cpu"])}}finally{o.stackRestore(Ne),fe==="string"&&ce&&o._free(ce),ie||o._OrtReleaseTensor(tt)}}m&&!f&&(o._OrtClearBoundOutputs(m.handle)!==0&&he("Can't clear bound outputs."),hi.set(e,[d,c,h,m,f,!1]));for(let[ae,tt]of await Promise.all(ke))Re[ae][2]=tt;return nt("wasm ProcessOutputTensor"),Re}finally{o.webnnOnRunEnd?.(d),o.stackRestore(ee),I.forEach(ze=>o._OrtReleaseTensor(ze)),C.forEach(ze=>o._OrtReleaseTensor(ze)),z.forEach(ze=>o._free(ze)),k!==0&&o._OrtReleaseRunOptions(k),E.forEach(ze=>o._free(ze));for(let ze of s){let Re=Xi.get(ze)-1;Re===0?Xi.delete(ze):Xi.set(ze,Re)}}},Eo=e=>{let t=ve(),r=hi.get(e);if(!r)throw new Error("invalid session id");let i=r[0],a=t._OrtEndProfiling(i);a===0&&he("Can't get an profile file name."),t._OrtFree(a)},Io=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),Ur,br,xa,vn,$n,ss,Co,os,Qi,Yi,Ch,Ah,zh,Oh,Rh,Mh,Bh,Dh,Ph,Uh,Ao=S(()=>{"use strict";_t(),Ih(),Yt(),Ii(),Pi(),Ur=()=>!!se.wasm.proxy&&typeof document<"u",xa=!1,vn=!1,$n=!1,os=new Map,Qi=(e,t)=>{let r=os.get(e);r?r.push(t):os.set(e,[t])},Yi=()=>{if(xa||!vn||$n||!br)throw new Error("worker not ready")},Ch=e=>{switch(e.data.type){case"init-wasm":xa=!1,e.data.err?($n=!0,Co[1](e.data.err)):(vn=!0,Co[0]()),ss&&(URL.revokeObjectURL(ss),ss=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=os.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},Ah=async()=>{if(!vn){if(xa)throw new Error("multiple calls to 'initWasm()' detected.");if($n)throw new Error("previous call to 'initWasm()' failed.");if(xa=!0,Ur())return new Promise((e,t)=>{br?.terminate(),Fa().then(([r,i])=>{try{br=i,br.onerror=n=>t(n),br.onmessage=Ch,Co=[e,t];let a={type:"init-wasm",in:se};if(!a.in.wasm.wasmPaths&&r){let n=Si();n&&(a.in.wasm.wasmPaths=n)}br.postMessage(a),ss=r}catch(a){t(a)}},t)});try{await zi(se.wasm),await _o(se),vn=!0}catch(e){throw $n=!0,e}finally{xa=!1}}},zh=async e=>{if(Ur())return Yi(),new Promise((t,r)=>{Qi("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:se}};br.postMessage(i)});await vo(se,e)},Oh=async e=>Ur()?(Yi(),new Promise((t,r)=>{Qi("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};br.postMessage(i,[e.buffer])})):ns(e),Rh=async(e,t)=>{if(Ur()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Yi(),new Promise((r,i)=>{Qi("create",[r,i]);let a={type:"create",in:{model:e,options:{...t}}},n=[];e instanceof Uint8Array&&n.push(e.buffer),br.postMessage(a,n)})}else return xo(e,t)},Mh=async e=>{if(Ur())return Yi(),new Promise((t,r)=>{Qi("release",[t,r]);let i={type:"release",in:e};br.postMessage(i)});So(e)},Bh=async e=>{if(Ur())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Gr(e):e;return kh(t)},Dh=async e=>{if(Ur())throw new Error("LoRA adapter is not supported for proxy.");Eh(e)},Ph=async(e,t,r,i,a,n,s)=>{if(Ur()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(a.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return Yi(),new Promise((o,u)=>{Qi("run",[o,u]);let l=r,d={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:i,options:n}};br.postMessage(d,Io(l))})}else return ko(e,t,r,i,a,n,s)},Uh=async e=>{if(Ur())return Yi(),new Promise((t,r)=>{Qi("end-profiling",[t,r]);let i={type:"end-profiling",in:e};br.postMessage(i)});Eo(e)}}),zo,Lh=S(()=>{"use strict";_t(),Ao(),zo=class{async loadAdapter(e){qe(),this.adapterId=await Bh(e),et()}async dispose(){return Dh(this.adapterId)}}}),Oo,Nh,Fh,Mm=S(()=>{"use strict";_t(),Lh(),Ao(),$e(),vi(),Pi(),Oo=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Nh=e=>{switch(e[3]){case"cpu":return new st(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Bi(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:a}=e[2];return st.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:a})}case"ml-tensor":{let t=e[0];if(!Di(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:a}=e[2];return st.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:a})}default:throw new Error(`invalid data location: ${e[3]}`)}},Fh=class{async fetchModelAndCopyToWasmMemory(e){return Oh(await Gr(e))}async loadModel(e,t){qe();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Rh(r,t),et()}async dispose(){return Mh(this.sessionId)}async run(e,t,r,i=[]){qe();let a=i.map(m=>{if(!(m instanceof zo))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return m.adapterId}),n=[],s=[];Object.entries(e).forEach(m=>{let f=m[0],_=m[1],T=this.inputNames.indexOf(f);if(T===-1)throw new Error(`invalid input '${f}'`);n.push(_),s.push(T)});let o=[],u=[];Object.entries(t).forEach(m=>{let f=m[0],_=m[1],T=this.outputNames.indexOf(f);if(T===-1)throw new Error(`invalid output '${f}'`);o.push(_),u.push(T)});let l=n.map((m,f)=>Oo(m,()=>`input "${this.inputNames[s[f]]}"`)),d=o.map((m,f)=>m?Oo(m,()=>`output "${this.outputNames[u[f]]}"`):null),c=await Ph(this.sessionId,s,l,u,d,r,a),h={};for(let m=0;m<c.length;m++)h[this.outputNames[u[m]]]=o[m]??Nh(c[m]);return et(),h}startProfiling(){}endProfiling(){Uh(this.sessionId)}}}),Vh,Bm=S(()=>{"use strict";Vh=e=>{if(e?.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),qh={};H(qh,{OnnxruntimeWebAssemblyBackend:()=>Mo,initializeFlags:()=>Ro,wasmBackend:()=>Wh});var Ro,Mo,Wh,Dm=S(()=>{"use strict";_t(),Lh(),Ao(),Mm(),Bm(),Ro=()=>{(typeof se.wasm.initTimeout!="number"||se.wasm.initTimeout<0)&&(se.wasm.initTimeout=0);let e=se.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),se.wasm.simd=!1),typeof se.wasm.proxy!="boolean"&&(se.wasm.proxy=!1),typeof se.wasm.trace!="boolean"&&(se.wasm.trace=!1),typeof se.wasm.numThreads!="number"||!Number.isInteger(se.wasm.numThreads)||se.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)se.wasm.numThreads=1;else{let t=typeof navigator>"u"?V("node:os").cpus().length:navigator.hardwareConcurrency;se.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Mo=class{async init(e){Ro(),await Ah(),await zh(e)}async createInferenceSessionHandler(e,t){Vh(t);let r=new Fh;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new zo;return await t.loadAdapter(e),t}},Wh=new Mo}),Gh={};H(Gh,{InferenceSession:()=>Or,LoraAdapter:()=>Rr,TRACE:()=>dt,TRACE_EVENT_BEGIN:()=>Oe,TRACE_EVENT_END:()=>nt,TRACE_FUNC_BEGIN:()=>qe,TRACE_FUNC_END:()=>et,Tensor:()=>st,default:()=>Um,env:()=>se,registerBackend:()=>X}),_t(),_t(),_t();var Pm="1.31.1",Um=Ra;{let e=(Dm(),pe(qh)).wasmBackend;X("webgpu",e,5),X("webnn",e,5),X("cpu",e,10),X("wasm",e,10)}return Object.defineProperty(se.versions,"web",{value:Pm,enumerable:!0}),pe(Gh)})();x.exports=R})(Ho)),Ho.exports}var ta={},jo={},mf;function bg(){return mf||(mf=1,Object.defineProperty(jo,"__esModule",{value:!0})),jo}var On={},gf;function _g(){if(gf)return On;gf=1;var x;Object.defineProperty(On,"__esModule",{value:!0}),On.SileroLegacy=void 0;const O=Ln();class R{constructor(Y,J,P,V,S){this.ortInstance=Y,this._session=J,this._h=P,this._c=V,this._sr=S,this.reset_state=()=>{const H=Array(128).fill(0);this._h=new this.ortInstance.Tensor("float32",H,[2,1,64]),this._c=new this.ortInstance.Tensor("float32",H,[2,1,64])},this.process=async H=>{const pe={input:new this.ortInstance.Tensor("float32",H,[1,H.length]),h:this._h,c:this._c,sr:this._sr},oe=await this._session.run(pe);this._h=oe.hn,this._c=oe.cn;const[le]=oe.output?.data;return{notSpeech:1-le,isSpeech:le}}}}return On.SileroLegacy=R,x=R,R.new=async(F,Y)=>{O.log.debug("initializing vad");const J=await Y(),P=await F.InferenceSession.create(J),V=new F.Tensor("int64",[16000n]),S=Array(128).fill(0),H=new F.Tensor("float32",S,[2,1,64]),N=new F.Tensor("float32",S,[2,1,64]);return O.log.debug("vad is initialized"),new x(F,P,H,N,V)},On}var Rn={},wf;function vg(){if(wf)return Rn;wf=1;var x;Object.defineProperty(Rn,"__esModule",{value:!0}),Rn.SileroV5=void 0;const O=Ln();function R(Y){const J=Array(256).fill(0);return new Y.Tensor("float32",J,[2,1,128])}class F{constructor(J,P,V,S){this._session=J,this._state=P,this._sr=V,this.ortInstance=S,this.reset_state=()=>{this._state=R(this.ortInstance)},this.process=async H=>{const pe={input:new this.ortInstance.Tensor("float32",H,[1,H.length]),state:this._state,sr:this._sr},oe=await this._session.run(pe);if(!oe.stateN)throw new Error("No state from model");if(this._state=oe.stateN,!oe.output?.data)throw new Error("No output from model");const[le]=oe.output?.data;return{notSpeech:1-le,isSpeech:le}}}}return Rn.SileroV5=F,x=F,F.new=async(Y,J)=>{O.log.debug("Loading VAD...");const P=await J(),V=await Y.InferenceSession.create(P),S=new Y.Tensor("int64",[16000n]),H=R(Y);return O.log.debug("...finished loading VAD"),new x(V,H,S,Y)},Rn}var yf;function Lf(){return yf||(yf=1,(function(x){var O=ta&&ta.__createBinding||(Object.create?(function(J,P,V,S){S===void 0&&(S=V);var H=Object.getOwnPropertyDescriptor(P,V);(!H||("get"in H?!P.__esModule:H.writable||H.configurable))&&(H={enumerable:!0,get:function(){return P[V]}}),Object.defineProperty(J,S,H)}):(function(J,P,V,S){S===void 0&&(S=V),J[S]=P[V]})),R=ta&&ta.__exportStar||function(J,P){for(var V in J)V!=="default"&&!Object.prototype.hasOwnProperty.call(P,V)&&O(P,J,V)};Object.defineProperty(x,"__esModule",{value:!0}),x.SileroV5=x.SileroLegacy=void 0,R(bg(),x);var F=_g();Object.defineProperty(x,"SileroLegacy",{enumerable:!0,get:function(){return F.SileroLegacy}});var Y=vg();Object.defineProperty(x,"SileroV5",{enumerable:!0,get:function(){return Y.SileroV5}})})(ta)),ta}var Mn={},bf;function Nf(){if(bf)return Mn;bf=1,Object.defineProperty(Mn,"__esModule",{value:!0}),Mn.Resampler=void 0;const x=Ln();class O{constructor(F){this.options=F,this.process=Y=>{const J=[];for(const P of Y)for(this.inputBuffer.push(P);this.hasEnoughDataForFrame();){const V=this.generateOutputFrame();J.push(V)}return J},F.nativeSampleRate<16e3&&x.log.error("nativeSampleRate is too low. Should have 16000 = targetSampleRate <= nativeSampleRate"),this.inputBuffer=[]}async*stream(F){for(const Y of F)for(this.inputBuffer.push(Y);this.hasEnoughDataForFrame();)yield this.generateOutputFrame()}hasEnoughDataForFrame(){return this.inputBuffer.length*this.options.targetSampleRate/this.options.nativeSampleRate>=this.options.targetFrameSize}generateOutputFrame(){const F=new Float32Array(this.options.targetFrameSize);let Y=0,J=0;for(;Y<this.options.targetFrameSize;){let P=0,V=0;for(;J<Math.min(this.inputBuffer.length,(Y+1)*this.options.nativeSampleRate/this.options.targetSampleRate);){const S=this.inputBuffer[J];S!==void 0&&(P+=S,V++),J++}F[Y]=P/V,Y++}return this.inputBuffer=this.inputBuffer.slice(J),F}}return Mn.Resampler=O,Mn}var _f;function $g(){return _f||(_f=1,(function(x){var O=ti&&ti.__createBinding||(Object.create?(function(oe,le,ne,X){X===void 0&&(X=ne);var xe=Object.getOwnPropertyDescriptor(le,ne);(!xe||("get"in xe?!le.__esModule:xe.writable||xe.configurable))&&(xe={enumerable:!0,get:function(){return le[ne]}}),Object.defineProperty(oe,X,xe)}):(function(oe,le,ne,X){X===void 0&&(X=ne),oe[X]=le[ne]})),R=ti&&ti.__setModuleDefault||(Object.create?(function(oe,le){Object.defineProperty(oe,"default",{enumerable:!0,value:le})}):function(oe,le){oe.default=le}),F=ti&&ti.__importStar||function(oe){if(oe&&oe.__esModule)return oe;var le={};if(oe!=null)for(var ne in oe)ne!=="default"&&Object.prototype.hasOwnProperty.call(oe,ne)&&O(le,oe,ne);return R(le,oe),le};Object.defineProperty(x,"__esModule",{value:!0}),x.NonRealTimeVAD=x.defaultNonRealTimeVADOptions=void 0;const Y=F(yg()),J=Bf(),P=ou(),V=uu(),S=ys(),H=Lf(),N=Nf();x.defaultNonRealTimeVADOptions={...V.defaultFrameProcessorOptions,modelURL:J.baseAssetPath+"silero_vad_legacy.onnx",modelFetcher:P.defaultModelFetcher};class pe{static async new(le={}){const ne={...x.defaultNonRealTimeVADOptions,...le};(0,V.validateOptions)(ne),ne.ortConfig!==void 0&&ne.ortConfig(Y);const X=()=>ne.modelFetcher(ne.modelURL),xe=await H.SileroLegacy.new(Y,X),Fe=new V.FrameProcessor(xe.process,xe.reset_state,{positiveSpeechThreshold:ne.positiveSpeechThreshold,negativeSpeechThreshold:ne.negativeSpeechThreshold,redemptionMs:ne.redemptionMs,preSpeechPadMs:ne.preSpeechPadMs,minSpeechMs:ne.minSpeechMs,submitUserSpeechOnPause:ne.submitUserSpeechOnPause},1536/16);return Fe.resume(),new this(X,Y,ne,Fe)}constructor(le,ne,X,xe){this.modelFetcher=le,this.ort=ne,this.options=X,this.frameProcessor=xe,this.frameSamples=1536}async*run(le,ne){const X={nativeSampleRate:ne,targetSampleRate:16e3,targetFrameSize:this.frameSamples},xe=new N.Resampler(X);let Fe=0,Je=0,be=0;for await(const we of xe.stream(le)){const Qe=[];await this.frameProcessor.process(we,Ve=>{Qe.push(Ve)});for(const Ve of Qe)switch(Ve.msg){case S.Message.SpeechStart:Fe=be*this.frameSamples/16;break;case S.Message.SpeechEnd:Je=(be+1)*this.frameSamples/16,yield{audio:Ve.audio,start:Fe,end:Je};break}be++}const _e=[];this.frameProcessor.endSegment(we=>{_e.push(we)});for(const we of _e)we.msg===S.Message.SpeechEnd&&(yield{audio:we.audio,start:Fe,end:be*this.frameSamples/16})}}x.NonRealTimeVAD=pe})(ti)),ti}var Cr={},vf;function xg(){if(vf)return Cr;vf=1,Object.defineProperty(Cr,"__esModule",{value:!0}),Cr.audioFileToArray=Cr.encodeWAV=Cr.arrayBufferToBase64=Cr.minFramesForTargetMS=void 0;function x(V,S,H=16e3){return Math.ceil(V*H/1e3/S)}Cr.minFramesForTargetMS=x;function O(V){const S=new Uint8Array(V),H=S.byteLength,N=new Array(H);for(let pe=0;pe<H;pe++){const oe=S[pe];if(oe===void 0)break;N[pe]=String.fromCharCode(oe)}return btoa(N.join(""))}Cr.arrayBufferToBase64=O;function R(V,S=3,H=16e3,N=1,pe=32){const oe=pe/8,le=N*oe,ne=new ArrayBuffer(44+V.length*oe),X=new DataView(ne);return J(X,0,"RIFF"),X.setUint32(4,36+V.length*oe,!0),J(X,8,"WAVE"),J(X,12,"fmt "),X.setUint32(16,16,!0),X.setUint16(20,S,!0),X.setUint16(22,N,!0),X.setUint32(24,H,!0),X.setUint32(28,H*le,!0),X.setUint16(32,le,!0),X.setUint16(34,pe,!0),J(X,36,"data"),X.setUint32(40,V.length*oe,!0),S===1?Y(X,44,V):F(X,44,V),ne}Cr.encodeWAV=R;function F(V,S,H){for(let N=0;N<H.length;N++,S+=4)V.setFloat32(S,H[N],!0)}function Y(V,S,H){for(let N=0;N<H.length;N++,S+=2){const pe=Math.max(-1,Math.min(1,H[N]));V.setInt16(S,pe<0?pe*32768:pe*32767,!0)}}function J(V,S,H){for(let N=0;N<H.length;N++)V.setUint8(S+N,H.charCodeAt(N))}async function P(V){const S=new OfflineAudioContext(1,1,44100),H=new FileReader;let N=null;if(await new Promise(le=>{H.addEventListener("loadend",()=>{const ne=H.result;S.decodeAudioData(ne,X=>{N=X,S.startRendering().then(()=>{console.log("Rendering completed successfully"),le()}).catch(xe=>{console.error(`Rendering failed: ${xe}`)})},X=>{console.log(`Error with decoding audio data: ${X}`)})}),H.readAsArrayBuffer(V)}),N===null)throw Error("some shit");const pe=N,oe=new Float32Array(pe.length);for(let le=0;le<pe.length;le++)for(let ne=0;ne<pe.numberOfChannels;ne++){const X=pe.getChannelData(ne)[le],xe=oe[le];if(X===void 0||xe===void 0)throw new Error("sample or out[i] is undefined");oe[le]=xe+X}return{audio:oe,sampleRate:pe.sampleRate}}return Cr.audioFileToArray=P,Cr}var ri={},Ko={exports:{}},$f;function Sg(){return $f||($f=1,(function(x,O){var R=(()=>{var F=Object.defineProperty,Y=Object.getOwnPropertyDescriptor,J=Object.getOwnPropertyNames,P=Object.prototype.hasOwnProperty,V=(p=>typeof _r<"u"?_r:typeof Proxy<"u"?new Proxy(p,{get:(g,$)=>(typeof _r<"u"?_r:g)[$]}):p)(function(p){if(typeof _r<"u")return _r.apply(this,arguments);throw Error('Dynamic require of "'+p+'" is not supported')}),S=(p,g,$)=>()=>{if($)throw $[0];try{return p&&(g=p(p=0)),g}catch(y){throw $=[y],y}},H=(p,g)=>{for(var $ in g)F(p,$,{get:g[$],enumerable:!0})},N=(p,g,$,y)=>{if(g&&typeof g=="object"||typeof g=="function")for(let v of J(g))!P.call(p,v)&&v!==$&&F(p,v,{get:()=>g[v],enumerable:!(y=Y(g,v))||y.enumerable});return p},pe=p=>N(F({},"__esModule",{value:!0}),p),oe,le,ne,X,xe,Fe,Je,be=S(()=>{"use strict";oe=new Map,le=[],ne=new WeakMap,X=(p,g,$)=>{if(g&&typeof g.init=="function"&&typeof g.createInferenceSessionHandler=="function"){let y=oe.get(p);if(y===void 0)oe.set(p,{backend:g,priority:$});else{if(y.priority>$)return;if(y.priority===$&&y.backend!==g)throw new Error(`cannot register backend "${p}" using priority ${$}`)}if($>=0){let v=le.indexOf(p);v!==-1&&le.splice(v,1);for(let B=0;B<le.length;B++)if(oe.get(le[B]).priority<=$){le.splice(B,0,p);return}le.push(p)}return}throw new TypeError("not a valid backend")},xe=async p=>{let g=oe.get(p);if(!g)return"backend not found.";if(g.initialized)return g.backend;if(g.aborted)return g.error;{let $=!!g.initPromise;try{if(!$){let y=g.backend,v=ne.get(y);g.initPromise=v?v.then(async()=>y.init(p),async()=>y.init(p)):y.init(p),ne.set(y,g.initPromise)}return await g.initPromise,g.initialized=!0,g.backend}catch(y){return $||(g.error=`${y}`,g.aborted=!0),g.error}finally{delete g.initPromise}}},Fe=async p=>{let g=p.executionProviders||[],$=g.map(M=>typeof M=="string"?M:M.name),y=$.length===0?le:$,v,B=[],W=new Set;for(let M of y){let U=await xe(M);typeof U=="string"?B.push({name:M,err:U}):(v||(v=U),v===U&&W.add(M))}if(!v)throw new Error(`no available backend found. ERR: ${B.map(M=>`[${M.name}] ${M.err}`).join(", ")}`);for(let{name:M,err:U}of B)$.includes(M)&&console.warn(`removing requested execution provider "${M}" from session options because it is not available: ${U}`);let A=g.filter(M=>W.has(typeof M=="string"?M:M.name));return[v,new Proxy(p,{get:(M,U)=>U==="executionProviders"?A:Reflect.get(M,U)})]},Je=async()=>{let p=[];for(let $ of le){if(typeof oe.get($).backend.createLoraAdapterHandler!="function")continue;let y=await xe($);if(typeof y!="string")return y;p.push({name:$,err:y})}let g=p.length===0?"":` ERR: ${p.map($=>`[${$.name}] ${$.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${g}`)}}),_e=S(()=>{"use strict";be()}),we,Qe=S(()=>{"use strict";we="1.31.1"}),Ve,ye,Ue=S(()=>{"use strict";Qe(),Ve="warning",ye={wasm:{},webgl:{},webgpu:{},versions:{common:we},set logLevel(p){if(p!==void 0){if(typeof p!="string"||["verbose","info","warning","error","fatal"].indexOf(p)===-1)throw new Error(`Unsupported logging level: ${p}`);Ve=p}},get logLevel(){return Ve}},Object.defineProperty(ye,"logLevel",{enumerable:!0})}),se,mt=S(()=>{"use strict";Ue(),se=ye}),dt,Xe,qe,et,Oe,nt,jt=S(()=>{"use strict";Ue(),dt=(p,g)=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||console.timeStamp(`${p}::ORT::${g}`)},Xe=(p,g)=>{let $=new Error().stack?.split(/\r\n|\r|\n/g)||[],y=!1;for(let v=0;v<$.length;v++){if(y&&!$[v].includes("TRACE_FUNC")){let B=`FUNC_${p}::${$[v].trim().split(" ")[1]}`;g&&(B+=`::${g}`),dt("CPU",B);return}$[v].includes("TRACE_FUNC")&&(y=!0)}},qe=p=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||Xe("BEGIN",p)},et=p=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||Xe("END",p)},Oe=p=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||console.time(`ORT::${p}`)},nt=p=>{(typeof ye.trace>"u"?!ye.wasm.trace:!ye.trace)||console.timeEnd(`ORT::${p}`)}}),bt,Kt=S(()=>{"use strict";be(),jt(),bt=class Ff{constructor(g,$){this.backend=g,this.handler=$}static async create(g){if(qe(),typeof g!="string"&&!(g instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let $=await Je(),y=await $.createLoraAdapterHandler(g);return et(),new Ff($,y)}async release(){return this.handler.dispose()}}}),vr,$r,xr=S(()=>{"use strict";vr=(p,g)=>{let $=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);$.width=p.dims[3],$.height=p.dims[2];let y=$.getContext("2d");if(y!=null){let v,B;g?.tensorLayout!==void 0&&g.tensorLayout==="NHWC"?(v=p.dims[2],B=p.dims[3]):(v=p.dims[3],B=p.dims[2]);let W=g?.format!==void 0?g.format:"RGB",A=g?.norm,M,U;A===void 0||A.mean===void 0?M=[255,255,255,255]:typeof A.mean=="number"?M=[A.mean,A.mean,A.mean,A.mean]:(M=[A.mean[0],A.mean[1],A.mean[2],0],A.mean[3]!==void 0&&(M[3]=A.mean[3])),A===void 0||A.bias===void 0?U=[0,0,0,0]:typeof A.bias=="number"?U=[A.bias,A.bias,A.bias,A.bias]:(U=[A.bias[0],A.bias[1],A.bias[2],0],A.bias[3]!==void 0&&(U[3]=A.bias[3]));let G=B*v,re=0,te=G,ue=G*2,Se=-1;W==="RGBA"?(re=0,te=G,ue=G*2,Se=G*3):W==="RGB"?(re=0,te=G,ue=G*2):W==="RBG"&&(re=0,ue=G,te=G*2);for(let rt=0;rt<B;rt++)for(let Ge=0;Ge<v;Ge++){let Ie=(p.data[re++]-U[0])*M[0],Ce=(p.data[te++]-U[1])*M[1],Me=(p.data[ue++]-U[2])*M[2],Ze=Se===-1?255:(p.data[Se++]-U[3])*M[3];y.fillStyle="rgba("+Ie+","+Ce+","+Me+","+Ze+")",y.fillRect(Ge,rt,1,1)}if("toDataURL"in $)return $.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},$r=(p,g)=>{let $=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),y;if($!=null){let v,B,W;g?.tensorLayout!==void 0&&g.tensorLayout==="NHWC"?(v=p.dims[2],B=p.dims[1],W=p.dims[3]):(v=p.dims[3],B=p.dims[2],W=p.dims[1]);let A=g!==void 0&&g.format!==void 0?g.format:"RGB",M=g?.norm,U,G;M===void 0||M.mean===void 0?U=[255,255,255,255]:typeof M.mean=="number"?U=[M.mean,M.mean,M.mean,M.mean]:(U=[M.mean[0],M.mean[1],M.mean[2],255],M.mean[3]!==void 0&&(U[3]=M.mean[3])),M===void 0||M.bias===void 0?G=[0,0,0,0]:typeof M.bias=="number"?G=[M.bias,M.bias,M.bias,M.bias]:(G=[M.bias[0],M.bias[1],M.bias[2],0],M.bias[3]!==void 0&&(G[3]=M.bias[3]));let re=B*v;if(g!==void 0&&(g.format!==void 0&&W===4&&g.format!=="RGBA"||W===3&&g.format!=="RGB"&&g.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let te=4,ue=0,Se=1,rt=2,Ge=3,Ie=0,Ce=re,Me=re*2,Ze=-1;A==="RGBA"?(Ie=0,Ce=re,Me=re*2,Ze=re*3):A==="RGB"?(Ie=0,Ce=re,Me=re*2):A==="RBG"&&(Ie=0,Me=re,Ce=re*2),y=$.createImageData(v,B);for(let yt=0;yt<B*v;ue+=te,Se+=te,rt+=te,Ge+=te,yt++)y.data[ue]=(p.data[Ie++]-G[0])*U[0],y.data[Se]=(p.data[Ce++]-G[1])*U[1],y.data[rt]=(p.data[Me++]-G[2])*U[2],y.data[Ge]=Ze===-1?255:(p.data[Ze++]-G[3])*U[3]}else throw new Error("Can not access image data");return y}}),It,Ft,cr,Zt,Ct,Ut,pt=S(()=>{"use strict";sr(),It=(p,g)=>{if(p===void 0)throw new Error("Image buffer must be defined");if(g.height===void 0||g.width===void 0)throw new Error("Image height and width must be defined");if(g.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:$,width:y}=g,v=g.norm??{mean:255,bias:0},B,W;typeof v.mean=="number"?B=[v.mean,v.mean,v.mean,v.mean]:B=[v.mean[0],v.mean[1],v.mean[2],v.mean[3]??255],typeof v.bias=="number"?W=[v.bias,v.bias,v.bias,v.bias]:W=[v.bias[0],v.bias[1],v.bias[2],v.bias[3]??0];let A=g.format!==void 0?g.format:"RGBA",M=g.tensorFormat!==void 0&&g.tensorFormat!==void 0?g.tensorFormat:"RGB",U=$*y,G=M==="RGBA"?new Float32Array(U*4):new Float32Array(U*3),re=4,te=0,ue=1,Se=2,rt=3,Ge=0,Ie=U,Ce=U*2,Me=-1;A==="RGB"&&(re=3,te=0,ue=1,Se=2,rt=-1),M==="RGBA"?Me=U*3:M==="RBG"?(Ge=0,Ce=U,Ie=U*2):M==="BGR"&&(Ce=0,Ie=U,Ge=U*2);for(let Ze=0;Ze<U;Ze++,te+=re,Se+=re,ue+=re,rt+=re)G[Ge++]=(p[te]+W[0])/B[0],G[Ie++]=(p[ue]+W[1])/B[1],G[Ce++]=(p[Se]+W[2])/B[2],Me!==-1&&rt!==-1&&(G[Me++]=(p[rt]+W[3])/B[3]);return M==="RGBA"?new je("float32",G,[1,4,$,y]):new je("float32",G,[1,3,$,y])},Ft=async(p,g)=>{let $=typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement,y=typeof ImageData<"u"&&p instanceof ImageData,v=typeof ImageBitmap<"u"&&p instanceof ImageBitmap,B=typeof p=="string",W,A=g??{},M=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},U=G=>typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||G instanceof OffscreenCanvas?G.getContext("2d"):null;if($){let G=M();G.width=p.width,G.height=p.height;let re=U(G);if(re!=null){let te=p.height,ue=p.width;if(g!==void 0&&g.resizedHeight!==void 0&&g.resizedWidth!==void 0&&(te=g.resizedHeight,ue=g.resizedWidth),g!==void 0){if(A=g,g.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");A.tensorFormat="RGBA",A.height=te,A.width=ue}else A.tensorFormat="RGBA",A.height=te,A.width=ue;re.drawImage(p,0,0),W=re.getImageData(0,0,ue,te).data}else throw new Error("Can not access image data")}else if(y){let G,re;if(g!==void 0&&g.resizedWidth!==void 0&&g.resizedHeight!==void 0?(G=g.resizedHeight,re=g.resizedWidth):(G=p.height,re=p.width),g!==void 0&&(A=g),A.format="RGBA",A.height=G,A.width=re,g!==void 0){let te=M();te.width=re,te.height=G;let ue=U(te);if(ue!=null)ue.putImageData(p,0,0),W=ue.getImageData(0,0,re,G).data;else throw new Error("Can not access image data")}else W=p.data}else if(v){if(g===void 0)throw new Error("Please provide image config with format for Imagebitmap");let G=M();G.width=p.width,G.height=p.height;let re=U(G);if(re!=null){let te=p.height,ue=p.width;return re.drawImage(p,0,0,ue,te),W=re.getImageData(0,0,ue,te).data,A.height=te,A.width=ue,It(W,A)}else throw new Error("Can not access image data")}else{if(B)return new Promise((G,re)=>{let te=M(),ue=U(te);if(!p||!ue)return re();let Se=new Image;Se.crossOrigin="Anonymous",Se.src=p,Se.onload=()=>{te.width=Se.width,te.height=Se.height,ue.drawImage(Se,0,0,te.width,te.height);let rt=ue.getImageData(0,0,te.width,te.height);A.height=te.height,A.width=te.width,G(It(rt.data,A))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(W!==void 0)return It(W,A);throw new Error("Input data provided is not supported - aborted tensor creation")},cr=(p,g)=>{let{width:$,height:y,download:v,dispose:B}=g,W=[1,y,$,4];return new je({location:"texture",type:"float32",texture:p,dims:W,download:v,dispose:B})},Zt=(p,g)=>{let{dataType:$,dims:y,download:v,dispose:B}=g;return new je({location:"gpu-buffer",type:$??"float32",gpuBuffer:p,dims:y,download:v,dispose:B})},Ct=(p,g)=>{let{dataType:$,dims:y,download:v,dispose:B}=g;return new je({location:"ml-tensor",type:$??"float32",mlTensor:p,dims:y,download:v,dispose:B})},Ut=(p,g,$)=>new je({location:"cpu-pinned",type:p,data:g,dims:$??[g.length]})}),ht,At,ot,hr,aa=S(()=>{"use strict";ht=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),At=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),ot=!1,hr=()=>{if(!ot){ot=!0;let p=typeof BigInt64Array<"u"&&BigInt64Array.from,g=typeof BigUint64Array<"u"&&BigUint64Array.from,$=globalThis.Float16Array,y=typeof $<"u"&&$.from;p&&(ht.set("int64",BigInt64Array),At.set(BigInt64Array,"int64")),g&&(ht.set("uint64",BigUint64Array),At.set(BigUint64Array,"uint64")),y?(ht.set("float16",$),At.set($,"float16")):ht.set("float16",Uint16Array)}}}),Fr,Xt,fr=S(()=>{"use strict";sr(),Fr=p=>{let g=1;for(let $=0;$<p.length;$++){let y=p[$];if(typeof y!="number"||!Number.isSafeInteger(y))throw new TypeError(`dims[${$}] must be an integer, got: ${y}`);if(y<0)throw new RangeError(`dims[${$}] must be a non-negative integer, got: ${y}`);g*=y}return g},Xt=(p,g)=>{switch(p.location){case"cpu":return new je(p.type,p.data,g);case"cpu-pinned":return new je({location:"cpu-pinned",data:p.data,type:p.type,dims:g});case"texture":return new je({location:"texture",texture:p.texture,type:p.type,dims:g});case"gpu-buffer":return new je({location:"gpu-buffer",gpuBuffer:p.gpuBuffer,type:p.type,dims:g});case"ml-tensor":return new je({location:"ml-tensor",mlTensor:p.mlTensor,type:p.type,dims:g});default:throw new Error(`tensorReshape: tensor location ${p.location} is not supported`)}}}),je,sr=S(()=>{"use strict";xr(),pt(),aa(),fr(),je=class{constructor(p,g,$){hr();let y,v;if(typeof p=="object"&&"location"in p)switch(this.dataLocation=p.location,y=p.type,v=p.dims,p.location){case"cpu-pinned":{let W=ht.get(y);if(!W)throw new TypeError(`unsupported type "${y}" to create tensor from pinned buffer`);if(!(p.data instanceof W))throw new TypeError(`buffer should be of type ${W.name}`);this.cpuData=p.data;break}case"texture":{if(y!=="float32")throw new TypeError(`unsupported type "${y}" to create tensor from texture`);this.gpuTextureData=p.texture,this.downloader=p.download,this.disposer=p.dispose;break}case"gpu-buffer":{if(y!=="float32"&&y!=="float16"&&y!=="int32"&&y!=="int64"&&y!=="uint32"&&y!=="uint8"&&y!=="bool"&&y!=="uint4"&&y!=="int4")throw new TypeError(`unsupported type "${y}" to create tensor from gpu buffer`);this.gpuBufferData=p.gpuBuffer,this.downloader=p.download,this.disposer=p.dispose;break}case"ml-tensor":{if(y!=="float32"&&y!=="float16"&&y!=="int32"&&y!=="int64"&&y!=="uint32"&&y!=="uint64"&&y!=="int8"&&y!=="uint8"&&y!=="bool"&&y!=="uint4"&&y!=="int4")throw new TypeError(`unsupported type "${y}" to create tensor from MLTensor`);this.mlTensorData=p.mlTensor,this.downloader=p.download,this.disposer=p.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let W,A;if(typeof p=="string")if(y=p,A=$,p==="string"){if(!Array.isArray(g))throw new TypeError("A string tensor's data must be a string array.");W=g}else{let M=ht.get(p);if(M===void 0)throw new TypeError(`Unsupported tensor type: ${p}.`);if(Array.isArray(g)){if(p==="float16"&&M===Uint16Array||p==="uint4"||p==="int4")throw new TypeError(`Creating a ${p} tensor from number array is not supported. Please use ${M.name} as data.`);p==="uint64"||p==="int64"?W=M.from(g,BigInt):W=M.from(g)}else if(g instanceof M)W=g;else if(g instanceof Uint8ClampedArray)if(p==="uint8")W=Uint8Array.from(g);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(p==="float16"&&g instanceof Uint16Array&&M!==Uint16Array)W=new globalThis.Float16Array(g.buffer,g.byteOffset,g.length);else throw new TypeError(`A ${y} tensor's data must be type of ${M}`)}else if(A=g,Array.isArray(p)){if(p.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let M=typeof p[0];if(M==="string")y="string",W=p;else if(M==="boolean")y="bool",W=Uint8Array.from(p);else throw new TypeError(`Invalid element type of data array: ${M}.`)}else if(p instanceof Uint8ClampedArray)y="uint8",W=Uint8Array.from(p);else{let M=At.get(p.constructor);if(M===void 0)throw new TypeError(`Unsupported type for tensor data: ${p.constructor}.`);y=M,W=p}if(A===void 0)A=[W.length];else if(!Array.isArray(A))throw new TypeError("A tensor's dims must be a number array");v=A,this.cpuData=W,this.dataLocation="cpu"}let B=Fr(v);if(this.cpuData&&B!==this.cpuData.length&&!((y==="uint4"||y==="int4")&&Math.ceil(B/2)===this.cpuData.length))throw new Error(`Tensor's size(${B}) does not match data length(${this.cpuData.length}).`);this.type=y,this.dims=v,this.size=B}static async fromImage(p,g){return Ft(p,g)}static fromTexture(p,g){return cr(p,g)}static fromGpuBuffer(p,g){return Zt(p,g)}static fromMLTensor(p,g){return Ct(p,g)}static fromPinnedBuffer(p,g,$){return Ut(p,g,$)}toDataURL(p){return vr(this,p)}toImageData(p){return $r(this,p)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(p){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let g=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=g,p&&this.disposer&&(this.disposer(),this.disposer=void 0),g}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(p){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Xt(this,p)}}}),st,Qt=S(()=>{"use strict";sr(),st=je}),Sr,_i=S(()=>{"use strict";be(),Kt(),Qt(),jt(),Sr=class Vf{constructor(g,$){this.handler=g,this.backend=$}async run(g,$,y){qe(),Oe("InferenceSession.run");let v={},B={};if(typeof g!="object"||g===null||g instanceof st||Array.isArray(g))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let W=!0;if(typeof $=="object"){if($===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if($ instanceof st)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray($)){if($.length===0)throw new TypeError("'fetches' cannot be an empty array.");W=!1;for(let G of $){if(typeof G!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(G)===-1)throw new RangeError(`'fetches' contains invalid output name: ${G}.`);v[G]=null}if(typeof y=="object"&&y!==null)B=y;else if(typeof y<"u")throw new TypeError("'options' must be an object.")}else{let G=!1,re=Object.getOwnPropertyNames($);for(let te of this.outputNames)if(re.indexOf(te)!==-1){let ue=$[te];(ue===null||ue instanceof st)&&(G=!0,W=!1,v[te]=ue)}if(G){if(typeof y=="object"&&y!==null)B=y;else if(typeof y<"u")throw new TypeError("'options' must be an object.")}else B=$}}else if(typeof $<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let G of this.inputNames)if(typeof g[G]>"u")throw new Error(`input '${G}' is missing in 'feeds'.`);if(W)for(let G of this.outputNames)v[G]=null;let A;if(B.activeLoraAdapters!==void 0){if(!Array.isArray(B.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");A=B.activeLoraAdapters.map(G=>{if(!(G instanceof bt))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(G.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return G.handler})}let M=await this.handler.run(g,v,B,A),U={};for(let G in M)if(Object.hasOwnProperty.call(M,G)){let re=M[G];re instanceof st?U[G]=re:U[G]=new st(re.type,re.data,re.dims)}return nt("InferenceSession.run"),et(),U}async release(){return this.handler.dispose()}static async create(g,$,y,v){qe(),Oe("InferenceSession.create");let B,W={};if(typeof g=="string"){if(B=g,typeof $=="object"&&$!==null)W=$;else if(typeof $<"u")throw new TypeError("'options' must be an object.")}else if(g instanceof Uint8Array){if(B=g,typeof $=="object"&&$!==null)W=$;else if(typeof $<"u")throw new TypeError("'options' must be an object.")}else if(g instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&g instanceof SharedArrayBuffer){let G=g,re=0,te=g.byteLength;if(typeof $=="object"&&$!==null)W=$;else if(typeof $=="number"){if(re=$,!Number.isSafeInteger(re))throw new RangeError("'byteOffset' must be an integer.");if(re<0||re>=G.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${G.byteLength}).`);if(te=g.byteLength-re,typeof y=="number"){if(te=y,!Number.isSafeInteger(te))throw new RangeError("'byteLength' must be an integer.");if(te<=0||re+te>G.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${G.byteLength-re}].`);if(typeof v=="object"&&v!==null)W=v;else if(typeof v<"u")throw new TypeError("'options' must be an object.")}else if(typeof y<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof $<"u")throw new TypeError("'options' must be an object.");B=new Uint8Array(G,re,te)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[A,M]=await Fe(W),U=await A.createInferenceSessionHandler(B,M);return nt("InferenceSession.create"),et(),new Vf(U,A)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Or,na=S(()=>{"use strict";_i(),Or=Sr}),Rr,Nn=S(()=>{"use strict";Kt(),Rr=bt}),bs=S(()=>{"use strict"}),_s=S(()=>{"use strict"}),vs=S(()=>{"use strict"}),$s=S(()=>{"use strict"}),Ra={};H(Ra,{InferenceSession:()=>Or,LoraAdapter:()=>Rr,TRACE:()=>dt,TRACE_EVENT_BEGIN:()=>Oe,TRACE_EVENT_END:()=>nt,TRACE_FUNC_BEGIN:()=>qe,TRACE_FUNC_END:()=>et,Tensor:()=>st,env:()=>se,registerBackend:()=>X});var _t=S(()=>{"use strict";_e(),mt(),na(),Nn(),Qt(),bs(),_s(),jt(),vs(),$s()}),vi=S(()=>{"use strict"}),Ma={};H(Ma,{default:()=>Ba});var $i,xi,Ba,xs=S(()=>{"use strict";fa(),Yt(),Ii(),$i="ort-wasm-proxy-worker",xi=globalThis.self?.name===$i,xi&&(self.onmessage=p=>{let{type:g,in:$}=p.data;try{switch(g){case"init-wasm":zi($.wasm).then(()=>{oa($).then(()=>{postMessage({type:g})},y=>{postMessage({type:g,err:y})})},y=>{postMessage({type:g,err:y})});break;case"init-ep":{let{epName:y,env:v}=$;ua(v,y).then(()=>{postMessage({type:g})},B=>{postMessage({type:g,err:B})});break}case"copy-from":{let{buffer:y}=$,v=We(y);postMessage({type:g,out:v});break}case"create":{let{model:y,options:v}=$;or(y,v).then(B=>{postMessage({type:g,out:B})},B=>{postMessage({type:g,err:B})});break}case"release":pa($),postMessage({type:g});break;case"run":{let{sessionId:y,inputIndices:v,inputs:B,outputIndices:W,options:A}=$;Ee(y,v,B,W,new Array(W.length).fill(null),A).then(M=>{M.some(U=>U[3]!=="cpu")?postMessage({type:g,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:g,out:M},ha([...B,...M]))},M=>{postMessage({type:g,err:M})});break}case"end-profiling":Ui($),postMessage({type:g});break;default:}}catch(y){postMessage({type:g,err:y})}}),Ba=xi?null:p=>new Worker(p??ut,{type:"classic",name:$i})}),Da,Pa,ut,Si,Vr,Ua,La,Ti,Na,ki,Fa,Ei,Va,Ii=S(()=>{"use strict";vi(),Da=typeof location>"u"?void 0:location.origin,Pa=()=>typeof document<"u"?document.currentScript?.src:typeof self<"u"?self.location?.href:void 0,ut=Pa(),Si=()=>{if(ut&&!ut.startsWith("blob:"))return ut.substring(0,ut.lastIndexOf("/")+1)},Vr=(p,g)=>{try{let $=g??ut;return($?new URL(p,$):new URL(p)).origin===Da}catch{return!1}},Ua=(p,g)=>{let $=g??ut;try{return($?new URL(p,$):new URL(p)).href}catch{return}},La=(p,g)=>`${g??"./"}${p}`,Ti=async p=>{let g=await(await fetch(p,{credentials:"same-origin"})).blob();return URL.createObjectURL(g)},Na=async p=>(await import(p)).default,ki=(xs(),pe(Ma)).default,Fa=async()=>{if(!ut)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Vr(ut))return[void 0,ki()];let p=await Ti(ut);return[p,ki(p)]},Ei=void 0,Va=async(p,g,$,y)=>{let v=Ei&&!(p||g);if(v)if(ut)v=Vr(ut)||y&&!$;else if(y&&!$)v=!0;else throw new Error("cannot determine the script source URL.");if(v)return[void 0,Ei];{let B="ort-wasm-simd-threaded.mjs",W=p??Ua(B,g),A=$&&W&&!Vr(W,g),M=A?await Ti(W):W??La(B,g);return[A?M:void 0,await Na(M)]}}}),Ci,qr,Tr,Ai,qa,Wa,Ga,zi,ve,Yt=S(()=>{"use strict";Ii(),qr=!1,Tr=!1,Ai=!1,qa=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Wa=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Ga=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},zi=async p=>{if(qr)return Promise.resolve();if(Tr)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Ai)throw new Error("previous call to 'initializeWebAssembly()' failed.");Tr=!0;let g=p.initTimeout,$=p.numThreads;if(p.simd!==!1){if(p.simd==="relaxed"){if(!Ga())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Wa())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let y=qa();$>1&&!y&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+$+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),p.numThreads=$=1);let v=p.wasmPaths,B=typeof v=="string"?v:void 0,W=v?.mjs,A=W?.href??W,M=v?.wasm,U=M?.href??M,G=p.wasmBinary,[re,te]=await Va(A,B,$>1,!!G||!!U),ue=!1,Se=[];if(g>0&&Se.push(new Promise(rt=>{setTimeout(()=>{ue=!0,rt()},g)})),Se.push(new Promise((rt,Ge)=>{let Ie={numThreads:$};if(G)Ie.wasmBinary=G,Ie.locateFile=Ce=>Ce;else if(U||B)Ie.locateFile=Ce=>U??B+Ce;else if(A&&A.indexOf("blob:")!==0)Ie.locateFile=Ce=>new URL(Ce,A).href;else if(re){let Ce=Si();Ce&&(Ie.locateFile=Me=>Ce+Me)}te(Ie).then(Ce=>{Tr=!1,qr=!0,Ci=Ce,rt(),re&&URL.revokeObjectURL(re)},Ce=>{Tr=!1,Ai=!0,Ge(Ce)})})),await Promise.race(Se),ue)throw new Error(`WebAssembly backend initializing failed due to timeout: ${g}ms`)},ve=()=>{if(qr&&Ci)return Ci;throw new Error("WebAssembly is not initialized yet.")}}),gt,Wr,he,Oi=S(()=>{"use strict";Yt(),gt=(p,g)=>{let $=ve(),y=$.lengthBytesUTF8(p)+1,v=$._malloc(y);return $.stringToUTF8(p,v,y),g.push(v),v},Wr=(p,g,$,y)=>{if(typeof p=="object"&&p!==null){if($.has(p))throw new Error("Circular reference in options");$.add(p)}Object.entries(p).forEach(([v,B])=>{let W=g?g+v:v;if(typeof B=="object")Wr(B,W+".",$,y);else if(typeof B=="string"||typeof B=="number")y(W,B.toString());else if(typeof B=="boolean")y(W,B?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof B}`)})},he=p=>{let g=ve(),$=g.stackSave();try{let y=g.PTR_SIZE,v=g.stackAlloc(2*y);g._OrtGetLastError(v,v+y);let B=Number(g.getValue(v,y===4?"i32":"i64")),W=g.getValue(v+y,"*"),A=W?g.UTF8ToString(W):"";throw new Error(`${p} ERROR_CODE: ${B}, ERROR_MESSAGE: ${A}`)}finally{g.stackRestore($)}}}),Ha,Ss=S(()=>{"use strict";Yt(),Oi(),Ha=(p,g)=>{let $=ve(),y=0,v=[],B=p||{};try{if(p?.logSeverityLevel===void 0)B.logSeverityLevel=2;else if(typeof p.logSeverityLevel!="number"||!Number.isInteger(p.logSeverityLevel)||p.logSeverityLevel<0||p.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${p.logSeverityLevel}`);if(p?.logVerbosityLevel===void 0)B.logVerbosityLevel=0;else if(typeof p.logVerbosityLevel!="number"||!Number.isInteger(p.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${p.logVerbosityLevel}`);p?.terminate===void 0&&(B.terminate=!1);let W=0;p?.tag!==void 0&&(W=gt(p.tag,v)),y=$._OrtCreateRunOptions(B.logSeverityLevel,B.logVerbosityLevel,!!B.terminate,W),y===0&&he("Can't create run options."),p?.extra!==void 0&&Wr(p.extra,"",new WeakSet,(A,M)=>{let U=gt(A,v),G=gt(M,v);$._OrtAddRunConfigEntry(y,U,G)!==0&&he(`Can't set a run config entry: ${A} - ${M}.`)});for(let A of g)$._OrtRunOptionsAddActiveLoraAdapter(y,A)!==0&&he("Can't add an active LoRA adapter.");return[y,v]}catch(W){throw y!==0&&$._OrtReleaseRunOptions(y),v.forEach(A=>$._free(A)),W}}}),ja,Ka,Za,Wt,Xa,Qa,Ts=S(()=>{"use strict";Yt(),Oi(),ja=p=>{switch(p){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${p}`)}},Ka=p=>{switch(p){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${p}`)}},Za=p=>{p.extra||(p.extra={}),p.extra.session||(p.extra.session={});let g=p.extra.session;g.use_ort_model_bytes_directly||(g.use_ort_model_bytes_directly="1"),p.executionProviders&&p.executionProviders.some($=>(typeof $=="string"?$:$.name)==="webgpu")&&(p.enableMemPattern=!1)},Wt=(p,g,$,y)=>{let v=gt(g,y),B=gt($,y);ve()._OrtAddSessionConfigEntry(p,v,B)!==0&&he(`Can't set a session config entry: ${g} - ${$}.`)},Xa=async(p,g,$)=>{let y=g.executionProviders;for(let v of y){let B=typeof v=="string"?v:v.name,W=[],A;switch(B){case"webnn":if(B="WEBNN",Wt(p,"session.disable_quant_qdq","1",$),Wt(p,"session.disable_qdq_constant_folding","1",$),typeof v!="string"){let te=v?.deviceType;te&&Wt(p,"deviceType",te,$)}break;case"webgpu":if(B="JS",typeof v!="string"){let te=v;if(te?.preferredLayout){if(te.preferredLayout!=="NCHW"&&te.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${te.preferredLayout}`);Wt(p,"preferredLayout",te.preferredLayout,$)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${B}`)}let M=W.length,U=0,G=0;if(M>0){U=ve()._malloc(M*ve().PTR_SIZE),$.push(U),G=ve()._malloc(M*ve().PTR_SIZE),$.push(G);for(let te=0;te<M;te++)ve().setValue(U+te*ve().PTR_SIZE,W[te][0],"*"),ve().setValue(G+te*ve().PTR_SIZE,W[te][1],"*")}let re;if(A===void 0){let te=gt(B,$);re=await ve()._OrtAppendExecutionProvider(p,te,U,G,M)}re!==0&&he(`Can't append execution provider: ${B}.`)}},Qa=async p=>{let g=ve(),$=0,y=[],v=p||{};Za(v);try{let B=ja(v.graphOptimizationLevel??"all"),W=Ka(v.executionMode??"sequential"),A=typeof v.logId=="string"?gt(v.logId,y):0,M=v.logSeverityLevel??2;if(!Number.isInteger(M)||M<0||M>4)throw new Error(`log severity level is not valid: ${M}`);let U=v.logVerbosityLevel??0;if(!Number.isInteger(U)||U<0||U>4)throw new Error(`log verbosity level is not valid: ${U}`);let G=typeof v.optimizedModelFilePath=="string"?gt(v.optimizedModelFilePath,y):0;if($=g._OrtCreateSessionOptions(B,!!v.enableCpuMemArena,!!v.enableMemPattern,W,!!v.enableProfiling,0,A,M,U,G),$===0&&he("Can't create session options."),v.executionProviders&&await Xa($,v,y),v.enableGraphCapture!==void 0){if(typeof v.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${v.enableGraphCapture}`);Wt($,"enableGraphCapture",v.enableGraphCapture.toString(),y)}if(v.freeDimensionOverrides)for(let[re,te]of Object.entries(v.freeDimensionOverrides)){if(typeof re!="string")throw new Error(`free dimension override name must be a string: ${re}`);if(typeof te!="number"||!Number.isInteger(te)||te<0)throw new Error(`free dimension override value must be a non-negative integer: ${te}`);let ue=gt(re,y);g._OrtAddFreeDimensionOverride($,ue,te)!==0&&he(`Can't set a free dimension override: ${re} - ${te}.`)}return v.extra!==void 0&&Wr(v.extra,"",new WeakSet,(re,te)=>{Wt($,re,te,y)}),[$,y]}catch(B){throw $!==0&&g._OrtReleaseSessionOptions($)!==0&&he("Can't release session options."),y.forEach(W=>g._free(W)),B}}}),Jt,er,tr,Ri,Mi,Bi,Di,sa,$e=S(()=>{"use strict";Jt=p=>{switch(p){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${p}`)}},er=p=>{switch(p){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${p}`)}},tr=(p,g)=>{let $=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][p],y=typeof g=="number"?g:g.reduce((v,B)=>v*B,1);return $>0?Math.ceil(y*$):void 0},Ri=p=>{switch(p){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${p}`)}},Mi=p=>{switch(p){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${p}`)}},Bi=p=>p==="float32"||p==="float16"||p==="int32"||p==="int64"||p==="uint32"||p==="uint8"||p==="bool"||p==="uint4"||p==="int4",Di=p=>p==="float32"||p==="float16"||p==="int32"||p==="int64"||p==="uint32"||p==="uint64"||p==="int8"||p==="uint8"||p==="bool"||p==="uint4"||p==="int4",sa=p=>{switch(p){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${p}`)}}}),Gr,Pi=S(()=>{"use strict";vi(),Gr=async p=>{if(typeof p=="string"){let g=await fetch(p);if(!g.ok)throw new Error(`failed to load external data file: ${p}`);let $=g.headers.get("Content-Length"),y=$?parseInt($,10):0;if(y<1073741824)return new Uint8Array(await g.arrayBuffer());{if(!g.body)throw new Error(`failed to load external data file: ${p}, no response body.`);let v=g.body.getReader(),B;try{B=new ArrayBuffer(y)}catch(A){if(A instanceof RangeError){let M=Math.ceil(y/65536);B=new WebAssembly.Memory({initial:M,maximum:M}).buffer}else throw A}let W=0;for(;;){let{done:A,value:M}=await v.read();if(A)break;let U=M.byteLength;new Uint8Array(B,W,U).set(M),W+=U}return new Uint8Array(B,0,y)}}else return p instanceof Blob?new Uint8Array(await p.arrayBuffer()):p instanceof Uint8Array?p:new Uint8Array(p)}}),Ya,oa,ua,Mr,la,da,We,or,pa,mr,D,gr,Ja,en,ca,Ee,Ui,ha,fa=S(()=>{"use strict";_t(),Ss(),Ts(),$e(),Yt(),Oi(),Pi(),Ya=(p,g)=>{ve()._OrtInit(p,g)!==0&&he("Can't initialize onnxruntime.")},oa=async p=>{Ya(p.wasm.numThreads,Mi(p.logLevel))},ua=async(p,g)=>{ve().asyncInit?.();let $=p.webgpu.adapter;if(g==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if($){if(typeof $.limits!="object"||typeof $.features!="object"||typeof $.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let y=p.webgpu.powerPreference;if(y!==void 0&&y!=="low-power"&&y!=="high-performance")throw new Error(`Invalid powerPreference setting: "${y}"`);let v=p.webgpu.forceFallbackAdapter;if(v!==void 0&&typeof v!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${v}"`);if($=await navigator.gpu.requestAdapter({powerPreference:y,forceFallbackAdapter:v}),!$)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(g==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment")},Mr=new Map,la=p=>{let g=ve(),$=g.stackSave();try{let y=g.PTR_SIZE,v=g.stackAlloc(2*y);g._OrtGetInputOutputCount(p,v,v+y)!==0&&he("Can't get session input/output count.");let B=y===4?"i32":"i64";return[Number(g.getValue(v,B)),Number(g.getValue(v+y,B))]}finally{g.stackRestore($)}},da=(p,g)=>{let $=ve(),y=$.stackSave(),v=0;try{let B=$.PTR_SIZE,W=$.stackAlloc(2*B);$._OrtGetInputOutputMetadata(p,g,W,W+B)!==0&&he("Can't get session input/output metadata.");let A=Number($.getValue(W,"*"));v=Number($.getValue(W+B,"*"));let M=$.HEAP32[v/4];if(M===0)return[A,0];let U=$.HEAPU32[v/4+1],G=[];for(let re=0;re<U;re++){let te=Number($.getValue(v+8+re*B,"*"));G.push(te!==0?$.UTF8ToString(te):Number($.getValue(v+8+(re+U)*B,"*")))}return[A,M,G]}finally{$.stackRestore(y),v!==0&&$._OrtFree(v)}},We=p=>{let g=ve(),$=g._malloc(p.byteLength);if($===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${p.byteLength}.`);return g.HEAPU8.set(p,$),[$,p.byteLength]},or=async(p,g)=>{let $,y,v=ve();Array.isArray(p)?[$,y]=p:p.buffer===v.HEAPU8.buffer?[$,y]=[p.byteOffset,p.byteLength]:[$,y]=We(p);let B=0,W=0,A=0,M=[],U=[],G=[];try{if([W,M]=await Qa(g),g?.externalData&&v.mountExternalData){let Me=[];for(let Ze of g.externalData){let yt=typeof Ze=="string"?Ze:Ze.path,$t=typeof Ze=="string"?Ze:Ze.data;Me.push(Gr($t).then(xt=>{v.mountExternalData(yt,xt)}))}await Promise.all(Me)}for(let Me of g?.executionProviders??[])if((typeof Me=="string"?Me:Me.name)==="webnn"){if(v.shouldTransferToMLTensor=!1,typeof Me!="string"){let Ze=Me,yt=Ze?.context,$t=Ze?.gpuDevice,xt=Ze?.deviceType,Zr=Ze?.powerPreference;yt?v.currentContext=yt:$t?v.currentContext=await v.webnnCreateMLContext($t):v.currentContext=await v.webnnCreateMLContext({deviceType:xt,powerPreference:Zr})}else v.currentContext=await v.webnnCreateMLContext();break}B=await v._OrtCreateSession($,y,W),v.webgpuOnCreateSession?.(B),B===0&&he("Can't create a session."),v.jsepOnCreateSession?.(),v.currentContext&&(v.webnnRegisterMLContext(B,v.currentContext),v.currentContext=void 0,v.shouldTransferToMLTensor=!0);let[re,te]=la(B),ue=!!g?.enableGraphCapture,Se=[],rt=[],Ge=[],Ie=[],Ce=[];for(let Me=0;Me<re;Me++){let[Ze,yt,$t]=da(B,Me);Ze===0&&he("Can't get an input name."),U.push(Ze);let xt=v.UTF8ToString(Ze);Se.push(xt),Ge.push(yt===0?{name:xt,isTensor:!1}:{name:xt,isTensor:!0,type:er(yt),shape:$t})}for(let Me=0;Me<te;Me++){let[Ze,yt,$t]=da(B,Me+re);Ze===0&&he("Can't get an output name."),G.push(Ze);let xt=v.UTF8ToString(Ze);rt.push(xt),Ie.push(yt===0?{name:xt,isTensor:!1}:{name:xt,isTensor:!0,type:er(yt),shape:$t})}return Mr.set(B,[B,U,G,null,ue,!1]),[B,Se,rt,Ge,Ie]}catch(re){throw U.forEach(te=>v._OrtFree(te)),G.forEach(te=>v._OrtFree(te)),A!==0&&v._OrtReleaseBinding(A)!==0&&he("Can't release IO binding."),B!==0&&v._OrtReleaseSession(B)!==0&&he("Can't release session."),re}finally{v._free($),W!==0&&v._OrtReleaseSessionOptions(W)!==0&&he("Can't release session options."),M.forEach(re=>v._free(re)),v.unmountExternalData?.()}},pa=p=>{let g=ve(),$=Mr.get(p);if(!$)throw new Error(`cannot release session. invalid session id: ${p}`);let[y,v,B,W,A]=$;W&&(A&&g._OrtClearBoundOutputs(W.handle)!==0&&he("Can't clear bound outputs."),g._OrtReleaseBinding(W.handle)!==0&&he("Can't release IO binding.")),g.jsepOnReleaseSession?.(p),g.webnnOnReleaseSession?.(p),g.webgpuOnReleaseSession?.(p),v.forEach(M=>g._OrtFree(M)),B.forEach(M=>g._OrtFree(M)),g._OrtReleaseSession(y)!==0&&he("Can't release session."),Mr.delete(p)},mr=new Map,D=1,gr=new Map,Ja=p=>{let g=ve(),$=g._malloc(p.byteLength);if($===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${p.byteLength}.`);try{g.HEAPU8.set(p,$);let y=g._OrtCreateLoraAdapter($,p.byteLength);y===0&&he("Can't create a LoRA adapter.");let v=D++;return mr.set(v,y),v}finally{g._free($)}},en=p=>{let g=ve(),$=mr.get(p);if($===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${p}`);if(gr.has(p))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${p}`);g._OrtReleaseLoraAdapter($)!==0&&he("Can't release LoRA adapter."),mr.delete(p)},ca=async(p,g,$,y,v,B,W=!1)=>{if(!p){g.push(0);return}let A=ve(),M=A.PTR_SIZE,U=p[0],G=p[1],re=p[3],te=re,ue,Se;if(U==="string"&&(re==="gpu-buffer"||re==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(W&&re!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${B} when enableGraphCapture is true.`);if(re==="gpu-buffer"){let Ie=p[2].gpuBuffer;Se=tr(Jt(U),G);{let Ce=A.jsepRegisterBuffer;if(!Ce)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');ue=Ce(y,B,Ie,Se)}}else if(re==="ml-tensor"){let Ie=p[2].mlTensor;Se=tr(Jt(U),G);let Ce=A.webnnRegisterMLTensor;if(!Ce)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');ue=Ce(y,Ie,Jt(U),G)}else{let Ie=p[2];if(Array.isArray(Ie)){Se=M*Ie.length,ue=A._malloc(Se),$.push(ue);for(let Ce=0;Ce<Ie.length;Ce++){if(typeof Ie[Ce]!="string")throw new TypeError(`tensor data at index ${Ce} is not a string`);A.setValue(ue+Ce*M,gt(Ie[Ce],$),"*")}}else{let Ce=A.webnnIsGraphInput,Me=A.webnnIsGraphOutput;if(U!=="string"&&Ce&&Me){let Ze=A.UTF8ToString(v);if(Ce(y,Ze)||Me(y,Ze)){let yt=Jt(U);Se=tr(yt,G),te="ml-tensor";let $t=A.webnnCreateTemporaryTensor,xt=A.webnnUploadTensor;if(!$t||!xt)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let Zr=await $t(y,yt,G);xt(Zr,new Uint8Array(Ie.buffer,Ie.byteOffset,Ie.byteLength)),ue=Zr}else Se=Ie.byteLength,ue=A._malloc(Se),$.push(ue),A.HEAPU8.set(new Uint8Array(Ie.buffer,Ie.byteOffset,Se),ue)}else Se=Ie.byteLength,ue=A._malloc(Se),$.push(ue),A.HEAPU8.set(new Uint8Array(Ie.buffer,Ie.byteOffset,Se),ue)}}let rt=A.stackSave(),Ge=A.stackAlloc(4*G.length);try{G.forEach((Ce,Me)=>A.setValue(Ge+Me*M,Ce,M===4?"i32":"i64"));let Ie=A._OrtCreateTensor(Jt(U),ue,Se,Ge,G.length,sa(te));Ie===0&&he(`Can't create tensor for input/output. session=${y}, index=${B}.`),g.push(Ie)}finally{A.stackRestore(rt)}},Ee=async(p,g,$,y,v,B,W=[])=>{let A=ve(),M=A.PTR_SIZE,U=Mr.get(p);if(!U)throw new Error(`cannot run inference. invalid session id: ${p}`);let G=U[0],re=U[1],te=U[2],ue=U[3],Se=U[4],rt=U[5],Ge=[];if(W.length>0){if(ue)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let it of W){let Mt=mr.get(it);if(Mt===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${it}`);Ge.push(Mt)}}let Ie=g.length,Ce=y.length,Me=0,Ze=[],yt=[],$t=[],xt=[],Zr=[],Gn=A.stackSave(),on=A.stackAlloc(Ie*M),un=A.stackAlloc(Ie*M),_a=A.stackAlloc(Ce*M),ln=A.stackAlloc(Ce*M);try{for(let Le of W)gr.set(Le,(gr.get(Le)??0)+1);[Me,Ze]=Ha(B,Ge),Oe("wasm prepareInputOutputTensor");for(let Le=0;Le<Ie;Le++)await ca($[Le],yt,xt,p,re[g[Le]],g[Le],Se);for(let Le=0;Le<Ce;Le++)await ca(v[Le],$t,xt,p,te[y[Le]],Ie+y[Le],Se);nt("wasm prepareInputOutputTensor");for(let Le=0;Le<Ie;Le++)A.setValue(on+Le*M,yt[Le],"*"),A.setValue(un+Le*M,re[g[Le]],"*");for(let Le=0;Le<Ce;Le++)A.setValue(_a+Le*M,$t[Le],"*"),A.setValue(ln+Le*M,te[y[Le]],"*");A.jsepOnRunStart?.(G),A.webnnOnRunStart?.(G);let it;it=await A._OrtRun(G,un,on,Ie,ln,Ce,_a,Me),it!==0&&he("failed to call OrtRun().");let Mt=[],dn=[];Oe("wasm ProcessOutputTensor");for(let Le=0;Le<Ce;Le++){let lr=Number(A.getValue(_a+Le*M,"*"));if(lr===$t[Le]||Zr.includes($t[Le])){Mt.push(v[Le]),lr!==$t[Le]&&A._OrtReleaseTensor(lr)!==0&&he("Can't release tensor.");continue}let Hn=A.stackSave(),kr=A.stackAlloc(4*M),qi=!1,St,qt=0;try{A._OrtGetTensorData(lr,kr,kr+M,kr+2*M,kr+3*M)!==0&&he(`Can't access output tensor data on index ${Le}.`);let va=M===4?"i32":"i64",$a=Number(A.getValue(kr,va));qt=A.getValue(kr+M,"*");let rr=A.getValue(kr+M*2,"*"),jn=Number(A.getValue(kr+M*3,va)),dr=[];for(let Tt=0;Tt<jn;Tt++)dr.push(Number(A.getValue(rr+Tt*M,va)));A._OrtFree(rr)!==0&&he("Can't free memory for tensor dims.");let wr=dr.reduce((Tt,ft)=>Tt*ft,1);St=er($a);let Lt=ue?.outputPreferredLocations[y[Le]];if(St==="string"){if(Lt==="gpu-buffer"||Lt==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Tt=[];for(let ft=0;ft<wr;ft++){let yr=A.getValue(qt+ft*M,"*"),Kn=A.getValue(qt+(ft+1)*M,"*"),Zn=ft===wr-1?void 0:Kn-yr;Tt.push(A.UTF8ToString(yr,Zn))}Mt.push([St,dr,Tt,"cpu"])}else if(Lt==="gpu-buffer"&&wr>0){let Tt=A.jsepGetBuffer;if(!Tt)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ft=Tt(qt),yr=tr($a,wr);if(yr===void 0||!Bi(St))throw new Error(`Unsupported data type: ${St}`);qi=!0,Mt.push([St,dr,{gpuBuffer:ft,download:A.jsepCreateDownloader(ft,yr,St),dispose:()=>{A._OrtReleaseTensor(lr)!==0&&he("Can't release tensor.")}},"gpu-buffer"])}else if(Lt==="ml-tensor"&&wr>0){let Tt=A.webnnEnsureTensor,ft=A.webnnIsGraphInputOutputTypeSupported;if(!Tt||!ft)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(tr($a,wr)===void 0||!Di(St))throw new Error(`Unsupported data type: ${St}`);if(!ft(p,St,!1))throw new Error(`preferredLocation "ml-tensor" for ${St} output is not supported by current WebNN Context.`);let yr=await Tt(p,qt,$a,dr,!1);qi=!0,Mt.push([St,dr,{mlTensor:yr,download:A.webnnCreateMLTensorDownloader(qt,St),dispose:()=>{A.webnnReleaseTensorId(qt),A._OrtReleaseTensor(lr)}},"ml-tensor"])}else if(Lt==="ml-tensor-cpu-output"&&wr>0){let Tt=A.webnnCreateMLTensorDownloader(qt,St)(),ft=Mt.length;qi=!0,dn.push((async()=>{let yr=[ft,await Tt];return A.webnnReleaseTensorId(qt),A._OrtReleaseTensor(lr),yr})()),Mt.push([St,dr,[],"cpu"])}else{let Tt=Ri(St),ft=new Tt(wr);new Uint8Array(ft.buffer,ft.byteOffset,ft.byteLength).set(A.HEAPU8.subarray(qt,qt+ft.byteLength)),Mt.push([St,dr,ft,"cpu"])}}finally{A.stackRestore(Hn),St==="string"&&qt&&A._free(qt),qi||A._OrtReleaseTensor(lr)}}ue&&!Se&&(A._OrtClearBoundOutputs(ue.handle)!==0&&he("Can't clear bound outputs."),Mr.set(p,[G,re,te,ue,Se,!1]));for(let[Le,lr]of await Promise.all(dn))Mt[Le][2]=lr;return nt("wasm ProcessOutputTensor"),Mt}finally{A.webnnOnRunEnd?.(G),A.stackRestore(Gn),yt.forEach(it=>A._OrtReleaseTensor(it)),$t.forEach(it=>A._OrtReleaseTensor(it)),xt.forEach(it=>A._free(it)),Me!==0&&A._OrtReleaseRunOptions(Me),Ze.forEach(it=>A._free(it));for(let it of W){let Mt=gr.get(it)-1;Mt===0?gr.delete(it):gr.set(it,Mt)}}},Ui=p=>{let g=ve(),$=Mr.get(p);if(!$)throw new Error("invalid session id");let y=$[0],v=g._OrtEndProfiling(y);v===0&&he("Can't get an profile file name."),g._OrtFree(v)},ha=p=>{let g=[];for(let $ of p){let y=$[2];!Array.isArray(y)&&"buffer"in y&&g.push(y.buffer)}return g}}),ur,Vt,Hr,jr,si,oi,Li,ui,Br,Dr,Fn,li,tn,rn,Vn,ma,ga,Ni,Fi,an,wa=S(()=>{"use strict";_t(),fa(),Yt(),Ii(),Pi(),ur=()=>!!se.wasm.proxy&&typeof document<"u",Hr=!1,jr=!1,si=!1,ui=new Map,Br=(p,g)=>{let $=ui.get(p);$?$.push(g):ui.set(p,[g])},Dr=()=>{if(Hr||!jr||si||!Vt)throw new Error("worker not ready")},Fn=p=>{switch(p.data.type){case"init-wasm":Hr=!1,p.data.err?(si=!0,Li[1](p.data.err)):(jr=!0,Li[0]()),oi&&(URL.revokeObjectURL(oi),oi=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let g=ui.get(p.data.type);p.data.err?g.shift()[1](p.data.err):g.shift()[0](p.data.out);break}default:}},li=async()=>{if(!jr){if(Hr)throw new Error("multiple calls to 'initWasm()' detected.");if(si)throw new Error("previous call to 'initWasm()' failed.");if(Hr=!0,ur())return new Promise((p,g)=>{Vt?.terminate(),Fa().then(([$,y])=>{try{Vt=y,Vt.onerror=B=>g(B),Vt.onmessage=Fn,Li=[p,g];let v={type:"init-wasm",in:se};if(!v.in.wasm.wasmPaths&&$){let B=Si();B&&(v.in.wasm.wasmPaths=B)}Vt.postMessage(v),oi=$}catch(v){g(v)}},g)});try{await zi(se.wasm),await oa(se),jr=!0}catch(p){throw si=!0,p}finally{Hr=!1}}},tn=async p=>{if(ur())return Dr(),new Promise((g,$)=>{Br("init-ep",[g,$]);let y={type:"init-ep",in:{epName:p,env:se}};Vt.postMessage(y)});await ua(se,p)},rn=async p=>ur()?(Dr(),new Promise((g,$)=>{Br("copy-from",[g,$]);let y={type:"copy-from",in:{buffer:p}};Vt.postMessage(y,[p.buffer])})):We(p),Vn=async(p,g)=>{if(ur()){if(g?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Dr(),new Promise(($,y)=>{Br("create",[$,y]);let v={type:"create",in:{model:p,options:{...g}}},B=[];p instanceof Uint8Array&&B.push(p.buffer),Vt.postMessage(v,B)})}else return or(p,g)},ma=async p=>{if(ur())return Dr(),new Promise((g,$)=>{Br("release",[g,$]);let y={type:"release",in:p};Vt.postMessage(y)});pa(p)},ga=async p=>{if(ur())throw new Error("LoRA adapter is not supported for proxy.");let g=typeof p=="string"?await Gr(p):p;return Ja(g)},Ni=async p=>{if(ur())throw new Error("LoRA adapter is not supported for proxy.");en(p)},Fi=async(p,g,$,y,v,B,W)=>{if(ur()){if(W.length>0)throw new Error("LoRA adapter is not supported for proxy.");if($.some(A=>A[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(v.some(A=>A))throw new Error("pre-allocated output tensor is not supported for proxy.");return Dr(),new Promise((A,M)=>{Br("run",[A,M]);let U=$,G={type:"run",in:{sessionId:p,inputIndices:g,inputs:U,outputIndices:y,options:B}};Vt.postMessage(G,ha(U))})}else return Ee(p,g,$,y,v,B,W)},an=async p=>{if(ur())return Dr(),new Promise((g,$)=>{Br("end-profiling",[g,$]);let y={type:"end-profiling",in:p};Vt.postMessage(y)});Ui(p)}}),Vi,ya=S(()=>{"use strict";_t(),wa(),Vi=class{async loadAdapter(p){qe(),this.adapterId=await ga(p),et()}async dispose(){return Ni(this.adapterId)}}}),ba,nn,qn,Wn=S(()=>{"use strict";_t(),ya(),wa(),$e(),vi(),Pi(),ba=(p,g)=>{switch(p.location){case"cpu":return[p.type,p.dims,p.data,"cpu"];case"gpu-buffer":return[p.type,p.dims,{gpuBuffer:p.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[p.type,p.dims,{mlTensor:p.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${p.location} for ${g()}`)}},nn=p=>{switch(p[3]){case"cpu":return new st(p[0],p[2],p[1]);case"gpu-buffer":{let g=p[0];if(!Bi(g))throw new Error(`not supported data type: ${g} for deserializing GPU tensor`);let{gpuBuffer:$,download:y,dispose:v}=p[2];return st.fromGpuBuffer($,{dataType:g,dims:p[1],download:y,dispose:v})}case"ml-tensor":{let g=p[0];if(!Di(g))throw new Error(`not supported data type: ${g} for deserializing MLTensor tensor`);let{mlTensor:$,download:y,dispose:v}=p[2];return st.fromMLTensor($,{dataType:g,dims:p[1],download:y,dispose:v})}default:throw new Error(`invalid data location: ${p[3]}`)}},qn=class{async fetchModelAndCopyToWasmMemory(p){return rn(await Gr(p))}async loadModel(p,g){qe();let $;typeof p=="string"?$=await this.fetchModelAndCopyToWasmMemory(p):$=p,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Vn($,g),et()}async dispose(){return ma(this.sessionId)}async run(p,g,$,y=[]){qe();let v=y.map(ue=>{if(!(ue instanceof Vi))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return ue.adapterId}),B=[],W=[];Object.entries(p).forEach(ue=>{let Se=ue[0],rt=ue[1],Ge=this.inputNames.indexOf(Se);if(Ge===-1)throw new Error(`invalid input '${Se}'`);B.push(rt),W.push(Ge)});let A=[],M=[];Object.entries(g).forEach(ue=>{let Se=ue[0],rt=ue[1],Ge=this.outputNames.indexOf(Se);if(Ge===-1)throw new Error(`invalid output '${Se}'`);A.push(rt),M.push(Ge)});let U=B.map((ue,Se)=>ba(ue,()=>`input "${this.inputNames[W[Se]]}"`)),G=A.map((ue,Se)=>ue?ba(ue,()=>`output "${this.outputNames[M[Se]]}"`):null),re=await Fi(this.sessionId,W,U,M,G,$,v),te={};for(let ue=0;ue<re.length;ue++)te[this.outputNames[M[ue]]]=A[ue]??nn(re[ue]);return et(),te}startProfiling(){}endProfiling(){an(this.sessionId)}}}),Ke,ct=S(()=>{"use strict";Ke=p=>{if(p?.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),Kr={};H(Kr,{OnnxruntimeWebAssemblyBackend:()=>wt,initializeFlags:()=>di,wasmBackend:()=>vt});var di,wt,vt,ge=S(()=>{"use strict";_t(),ya(),wa(),Wn(),ct(),di=()=>{(typeof se.wasm.initTimeout!="number"||se.wasm.initTimeout<0)&&(se.wasm.initTimeout=0);let p=se.wasm.simd;if(typeof p!="boolean"&&p!==void 0&&p!=="fixed"&&p!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${p}". Reset it to \`false\` and ignore SIMD feature checking.`),se.wasm.simd=!1),typeof se.wasm.proxy!="boolean"&&(se.wasm.proxy=!1),typeof se.wasm.trace!="boolean"&&(se.wasm.trace=!1),typeof se.wasm.numThreads!="number"||!Number.isInteger(se.wasm.numThreads)||se.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)se.wasm.numThreads=1;else{let g=typeof navigator>"u"?V("node:os").cpus().length:navigator.hardwareConcurrency;se.wasm.numThreads=Math.min(4,Math.ceil((g||1)/2))}},wt=class{async init(p){di(),await li(),await tn(p)}async createInferenceSessionHandler(p,g){Ke(g);let $=new qn;return await $.loadModel(p,g),$}async createLoraAdapterHandler(p){let g=new Vi;return await g.loadAdapter(p),g}},vt=new wt}),lt={};H(lt,{InferenceSession:()=>Or,LoraAdapter:()=>Rr,TRACE:()=>dt,TRACE_EVENT_BEGIN:()=>Oe,TRACE_EVENT_END:()=>nt,TRACE_FUNC_BEGIN:()=>qe,TRACE_FUNC_END:()=>et,Tensor:()=>st,default:()=>pi,env:()=>se,registerBackend:()=>X}),_t(),_t(),_t();var sn="1.31.1",pi=Ra;{let p=(ge(),pe(Kr)).wasmBackend;X("cpu",p,10),X("wasm",p,10)}return Object.defineProperty(se.versions,"web",{value:sn,enumerable:!0}),pe(lt)})();x.exports=R})(Ko)),Ko.exports}var xf;function Tg(){return xf||(xf=1,(function(x){var O=ri&&ri.__createBinding||(Object.create?(function(be,_e,we,Qe){Qe===void 0&&(Qe=we);var Ve=Object.getOwnPropertyDescriptor(_e,we);(!Ve||("get"in Ve?!_e.__esModule:Ve.writable||Ve.configurable))&&(Ve={enumerable:!0,get:function(){return _e[we]}}),Object.defineProperty(be,Qe,Ve)}):(function(be,_e,we,Qe){Qe===void 0&&(Qe=we),be[Qe]=_e[we]})),R=ri&&ri.__setModuleDefault||(Object.create?(function(be,_e){Object.defineProperty(be,"default",{enumerable:!0,value:_e})}):function(be,_e){be.default=_e}),F=ri&&ri.__importStar||function(be){if(be&&be.__esModule)return be;var _e={};if(be!=null)for(var we in be)we!=="default"&&Object.prototype.hasOwnProperty.call(be,we)&&O(_e,be,we);return R(_e,be),_e};Object.defineProperty(x,"__esModule",{value:!0}),x.MicVAD=x.getDefaultRealTimeVADOptions=x.ort=x.DEFAULT_MODEL=void 0;const Y=F(Sg()),J=ou(),P=uu(),V=Ln(),S=ys(),H=Lf(),N=Nf();x.DEFAULT_MODEL="legacy",x.ort=Y;const pe="vad.worklet.bundle.min.js",oe="silero_vad_v5.onnx",le="silero_vad_legacy.onnx",ne=be=>({...P.defaultFrameProcessorOptions,onFrameProcessed:()=>{},onVADMisfire:()=>{V.log.debug("VAD misfire")},onSpeechStart:()=>{V.log.debug("Detected speech start")},onSpeechEnd:()=>{V.log.debug("Detected speech end")},onSpeechRealStart:()=>{V.log.debug("Detected real speech start")},baseAssetPath:"./",onnxWASMBasePath:"./",model:be,workletOptions:{},getStream:async()=>await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,autoGainControl:!0,noiseSuppression:!0}}),pauseStream:async _e=>{_e.getTracks().forEach(we=>{we.stop()})},resumeStream:async()=>await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,autoGainControl:!0,noiseSuppression:!0}}),ortConfig:_e=>{_e.env.logLevel="error"},startOnLoad:!0,processorType:"auto"});x.getDefaultRealTimeVADOptions=ne;const X=be=>"audioWorklet"in be&&typeof AudioWorkletNode=="function"?"AudioWorklet":"ScriptProcessor";async function xe(be,_e,we,Qe,Ve){await we.audioWorklet.addModule(be),_e.processorOptions={..._e.processorOptions??{},frameSamples:Qe};const ye=new AudioWorkletNode(we,"vad-helper-worklet",_e);return ye.port.onmessage=async Ue=>{if(Ue.data?.message===S.Message.AudioFrame){let se=Ue.data.data;se instanceof ArrayBuffer||(se=new ArrayBuffer(Ue.data.data.byteLength),new Uint8Array(se).set(new Uint8Array(Ue.data.data)));const mt=new Float32Array(se);await Ve(mt)}},ye}async function Fe(be,_e,we){const Qe=new N.Resampler({nativeSampleRate:be.sampleRate,targetSampleRate:16e3,targetFrameSize:_e??480});V.log.debug("using script processor");const ye=be.createScriptProcessor(4096,1,1);let Ue=!1;return ye.onaudioprocess=async se=>{if(!Ue){Ue=!0;try{const mt=se.inputBuffer.getChannelData(0);if(se.outputBuffer.getChannelData(0).fill(0),Qe){const Xe=Qe.process(mt);for(const qe of Xe)await we(qe)}}catch(mt){console.error("Error processing audio:",mt)}finally{Ue=!1}}},ye.connect(be.destination),ye}class Je{constructor(_e,we,Qe,Ve=!1,ye=null,Ue=null,se=null,mt=null,dt=null,Xe=null,qe="uninitialized",et=!1){this.options=_e,this.frameProcessor=we,this.frameSamples=Qe,this.listening=Ve,this.errored=ye,this._stream=Ue,this._audioContext=se,this._vadNode=mt,this._mediaStreamAudioSourceNode=dt,this._audioProcessorAdapterType=Xe,this.initializationState=qe,this.ownsAudioContext=et,this.getAudioInstances=()=>{if(this._stream===null||this._audioContext===null||this._vadNode==null||this._mediaStreamAudioSourceNode==null)throw new Error("MicVAD has null stream, audio context, or processor adapter");return{stream:this._stream,audioContext:this._audioContext,vadNode:this._vadNode,mediaStreamAudioSourceNode:this._mediaStreamAudioSourceNode}},this.setErrored=Oe=>{this.initializationState="errored",this.errored=Oe},this.start=async()=>{switch(this.initializationState){case"uninitialized":{V.log.debug("initializing micVAD"),this.initializationState="initializing",this.frameProcessor.resume();try{this._stream=await this.options.getStream()}catch(Oe){throw Oe instanceof Error?this.setErrored(Oe.message):this.setErrored(String(Oe)),Oe}if(this.options.audioContext||(this._audioContext=new AudioContext,this.ownsAudioContext=!0),!this._audioContext)throw this.setErrored("Audio context is null"),Error("Audio context is null");switch(this._audioProcessorAdapterType=this.options.processorType=="auto"?X(this._audioContext):this.options.processorType,this._audioProcessorAdapterType){case"AudioWorklet":this._vadNode=await xe(this.options.baseAssetPath+pe,this.options.workletOptions??{},this._audioContext,this.frameSamples,this.processFrame);break;case"ScriptProcessor":this._vadNode=await Fe(this._audioContext,this.frameSamples,this.processFrame);break;default:throw new Error(`Unsupported audio processor adapter type: ${this._audioProcessorAdapterType}`)}this._mediaStreamAudioSourceNode=new MediaStreamAudioSourceNode(this._audioContext,{mediaStream:this._stream}),this._mediaStreamAudioSourceNode.connect(this._vadNode),V.log.debug("started micVAD"),this.listening=!0,this.initializationState="initialized";break}case"initializing":{V.log.warn("start called while initializing");break}case"initialized":{if(this.listening)return;this.listening=!0,this.frameProcessor.resume();const{stream:Oe,audioContext:nt,vadNode:jt}=this.getAudioInstances();this._stream=await this.options.resumeStream(Oe);const bt=new MediaStreamAudioSourceNode(nt,{mediaStream:this._stream});this._mediaStreamAudioSourceNode=bt,bt.connect(jt);break}case"destroyed":{V.log.warn("start called after destroyed");break}case"errored":{V.log.error("start called after errored");break}default:{V.log.warn("weird initialization state");break}}},this.pause=async()=>{if(!this.listening)return;this.listening=!1;const{stream:Oe,mediaStreamAudioSourceNode:nt}=this.getAudioInstances();await this.options.pauseStream(Oe),nt.disconnect(),this.frameProcessor.pause(this.handleFrameProcessorEvent)},this.destroy=()=>{V.log.debug("destroy called"),this.initializationState="destroyed";const{vadNode:Oe}=this.getAudioInstances();Oe instanceof AudioWorkletNode&&Oe.port.postMessage(S.Message.SpeechStop),this.listening&&this.pause(),this.ownsAudioContext&&this._audioContext?.close()},this.setOptions=Oe=>{this.frameProcessor.setOptions(Oe)},this.processFrame=async Oe=>{await this.frameProcessor.process(Oe,this.handleFrameProcessorEvent)},this.handleFrameProcessorEvent=Oe=>{switch(Oe.msg){case S.Message.FrameProcessed:this.options.onFrameProcessed(Oe.probs,Oe.frame);break;case S.Message.SpeechStart:this.options.onSpeechStart();break;case S.Message.SpeechRealStart:this.options.onSpeechRealStart();break;case S.Message.VADMisfire:this.options.onVADMisfire();break;case S.Message.SpeechEnd:this.options.onSpeechEnd(Oe.audio);break}}}static async new(_e={}){const we={...(0,x.getDefaultRealTimeVADOptions)(_e.model??x.DEFAULT_MODEL),..._e};(0,P.validateOptions)(we),x.ort.env.wasm.wasmPaths=we.onnxWASMBasePath,we.ortConfig!==void 0&&we.ortConfig(x.ort);const Qe=we.model==="v5"?oe:le,Ve=we.baseAssetPath+Qe,ye=we.model==="v5"?H.SileroV5.new:H.SileroLegacy.new;let Ue;try{Ue=await ye(x.ort,()=>(0,J.defaultModelFetcher)(Ve))}catch(qe){throw console.error(`Encountered an error while loading model file ${Ve}`),qe}const se=we.model==="v5"?512:1536,mt=se/16,dt=new P.FrameProcessor(Ue.process,Ue.reset_state,{positiveSpeechThreshold:we.positiveSpeechThreshold,negativeSpeechThreshold:we.negativeSpeechThreshold,redemptionMs:we.redemptionMs,preSpeechPadMs:we.preSpeechPadMs,minSpeechMs:we.minSpeechMs,submitUserSpeechOnPause:we.submitUserSpeechOnPause},mt),Xe=new Je(we,dt,se);if(we.startOnLoad)try{await Xe.start()}catch(qe){throw console.error("Error starting micVad",qe),qe}return Xe}}x.MicVAD=Je})(ri)),ri}var Sf;function Tf(){return Sf||(Sf=1,(function(x){Object.defineProperty(x,"__esModule",{value:!0}),x.getDefaultRealTimeVADOptions=x.MicVAD=x.DEFAULT_MODEL=x.utils=x.NonRealTimeVAD=x.Message=x.FrameProcessor=x.defaultModelFetcher=x.baseAssetPath=void 0;var O=Bf();Object.defineProperty(x,"baseAssetPath",{enumerable:!0,get:function(){return O.baseAssetPath}});var R=ou();Object.defineProperty(x,"defaultModelFetcher",{enumerable:!0,get:function(){return R.defaultModelFetcher}});var F=uu();Object.defineProperty(x,"FrameProcessor",{enumerable:!0,get:function(){return F.FrameProcessor}});var Y=ys();Object.defineProperty(x,"Message",{enumerable:!0,get:function(){return Y.Message}});var J=$g();Object.defineProperty(x,"NonRealTimeVAD",{enumerable:!0,get:function(){return J.NonRealTimeVAD}});const P=xg();x.utils={audioFileToArray:P.audioFileToArray,minFramesForTargetMS:P.minFramesForTargetMS,arrayBufferToBase64:P.arrayBufferToBase64,encodeWAV:P.encodeWAV};var V=Tg();Object.defineProperty(x,"DEFAULT_MODEL",{enumerable:!0,get:function(){return V.DEFAULT_MODEL}}),Object.defineProperty(x,"MicVAD",{enumerable:!0,get:function(){return V.MicVAD}}),Object.defineProperty(x,"getDefaultRealTimeVADOptions",{enumerable:!0,get:function(){return V.getDefaultRealTimeVADOptions}})})(Go)),Go}var kf;function kg(){return kf||(kf=1,(function(x){Object.defineProperty(x,"__esModule",{value:!0}),x.useMicVAD=x.getDefaultReactRealTimeVADOptions=x.utils=void 0;const O=Tf(),R=Vm();var F=Tf();Object.defineProperty(x,"utils",{enumerable:!0,get:function(){return F.utils}});const Y={userSpeakingThreshold:.6},J=S=>({...(0,O.getDefaultRealTimeVADOptions)(S),...Y});x.getDefaultReactRealTimeVADOptions=J;function P(S){const H=S.model??O.DEFAULT_MODEL,N={...(0,x.getDefaultReactRealTimeVADOptions)(H),...S},pe={userSpeakingThreshold:N.userSpeakingThreshold},oe={positiveSpeechThreshold:N.positiveSpeechThreshold,negativeSpeechThreshold:N.negativeSpeechThreshold,redemptionMs:N.redemptionMs,preSpeechPadMs:N.preSpeechPadMs,minSpeechMs:N.minSpeechMs,submitUserSpeechOnPause:N.submitUserSpeechOnPause,onFrameProcessed:N.onFrameProcessed,onVADMisfire:N.onVADMisfire,onSpeechStart:N.onSpeechStart,onSpeechEnd:N.onSpeechEnd,onSpeechRealStart:N.onSpeechRealStart,baseAssetPath:N.baseAssetPath,onnxWASMBasePath:N.onnxWASMBasePath,model:N.model,workletOptions:N.workletOptions,getStream:N.getStream,pauseStream:N.pauseStream,resumeStream:N.resumeStream,startOnLoad:N.startOnLoad,processorType:N.processorType};return N.ortConfig&&(oe.ortConfig=N.ortConfig),N.audioContext&&(oe.audioContext=N.audioContext),[pe,oe]}function V(S){const[H,N]=P(S),pe=S.model??O.DEFAULT_MODEL,[oe,le]=(0,R.useState)(!1),[ne,X]=(0,R.useState)(!0),[xe,Fe]=(0,R.useState)(!1),[Je,be]=(0,R.useState)(!1),[_e,we]=(0,R.useState)(null),Qe=(0,R.useRef)(N.onFrameProcessed),Ve=(0,R.useRef)(N.onSpeechEnd),ye=(0,R.useRef)(N.onSpeechStart),Ue=(0,R.useRef)(N.onSpeechRealStart),se=(0,R.useRef)(N.onVADMisfire),mt=(0,R.useRef)(N.getStream);(0,R.useEffect)(()=>{Qe.current=N.onFrameProcessed,Ve.current=N.onSpeechEnd,ye.current=N.onSpeechStart,Ue.current=N.onSpeechRealStart,se.current=N.onVADMisfire},[N.onFrameProcessed,N.onSpeechEnd,N.onSpeechStart,N.onSpeechRealStart,N.onVADMisfire]),(0,R.useEffect)(()=>{mt.current=N.getStream},[N.getStream]);const dt=N.getStream.toString();(0,R.useEffect)(()=>{let Oe=null,nt=!1;return(async()=>{try{X(!0),Fe(!1);const bt={...N,onFrameProcessed:(Kt,vr)=>{const $r=Kt.isSpeech>H.userSpeakingThreshold;le($r),Qe.current(Kt,vr)},onSpeechEnd:Kt=>{Ve.current(Kt)},onSpeechStart:()=>{ye.current()},onSpeechRealStart:()=>{Ue.current()},onVADMisfire:()=>{se.current()},getStream:()=>mt.current()};if(Oe=await O.MicVAD.new(bt),nt){Oe.destroy();return}we(Oe),X(!1),N.startOnLoad&&(Oe.start(),be(!0))}catch(bt){X(!1),bt instanceof Error?Fe(bt.message):Fe(String(bt))}})().catch(()=>{}),function(){nt=!0,Oe&&Oe.destroy(),!ne&&!xe&&be(!1)}},[dt,pe]);const Xe=(0,R.useCallback)(()=>{!ne&&!xe&&(_e?.pause(),be(!1))},[ne,xe,_e]),qe=(0,R.useCallback)(()=>{!ne&&!xe&&(_e?.start(),be(!0))},[ne,xe,_e]),et=(0,R.useCallback)(()=>{Je?Xe():qe()},[Je,Xe,qe]);return{listening:Je,errored:xe,loading:ne,userSpeaking:oe,pause:Xe,start:qe,toggle:et}}x.useMicVAD=V})(Wo)),Wo}var Zo=kg();function Eg({bgColor:x,pColor:O,iconColor:R,onVoiceSend:F,handleInterrupt:Y}){const[J,P]=Rt.useState(!1),[V,S]=Rt.useState(null);Rt.useRef("");const H=Mf(),N=Zo.useMicVAD({model:"v5",startOnLoad:!1,positiveSpeechThreshold:.6,negativeSpeechThreshold:.3,minSpeechFrames:1,frameSamples:512,onSpeechStart:()=>{console.log("Speech started"),Y?.()},onSpeechEnd:async X=>{if(console.log("Speech ended"),X.length>0){const xe=Zo.utils.encodeWAV(X),Fe=Zo.utils.arrayBufferToBase64(xe);pe(Fe)}}});function pe(X){V&&V.readyState===WebSocket.OPEN&&V.send(JSON.stringify({data:X,languageCode:H.code}))}const oe=()=>{{console.error("WebSocket URL is not defined");return}},le=async()=>{try{const X=await navigator.permissions.query({name:"microphone"});return X.state==="granted"?!0:X.state==="prompt"?((await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(Fe=>Fe.stop()),!0):(alert("Microphone access denied. Please enable it from your browser settings."),!1)}catch(X){return console.error("Error accessing microphone:",X),!1}},ne=async()=>{await le()&&(J?(V&&V.close(),N.pause(),P(!1)):(oe(),N.start(),P(!0)))};return He.jsx("div",{style:{backgroundColor:x,outlineColor:O,color:R},role:"button",tabIndex:0,className:`voice-recorder-icon ${J?"recording":""}`,onClick:ne,children:Km})}function Ig({design:x,language:O,onSend:R,onChangeLanguage:F,promisesArray:Y,onVoiceSend:J,clearChat:P,activateVoiceBot:V}){const{placeholder:S="Type your message...",pColor:H,bgColor:N,secBgColor:pe,iconColor:oe,multiLanguageChat:le,translateLanguages:ne}=x||{};let X=x||{};X=[Mf()];const[Fe,Je]=Rt.useState(""),be=Rt.useRef("");Rt.useEffect(()=>{P&&(be.current="")},[P]);const _e=()=>{!R||!Fe?.trim()||(R({message:Fe.trim()}),Je(""))},we=ye=>{ye.keyCode===13&&_e()},Qe=Rt.useCallback(ye=>{const Ue=ye.currentTarget.value;Je(Ue)},[]);function Ve(){Y&&Y.length>0&&Y.map(ye=>{ye(),Y.pop(ye)})}return He.jsxs("div",{className:"message-block",children:[le&&He.jsx("div",{className:"language-picker-wrapper",children:He.jsx(wg,{pColor:H,value:O,onChange:F,translateLanguages:ne,defaultSelectedLanguage:X})}),He.jsx("input",{style:{borderColor:pe,fontSize:13,fontFamily:"inherit"},value:Fe,placeholder:S,disabled:!R,onChange:Qe,onKeyDown:we,id:"messageInputBox"}),He.jsxs("div",{className:"action-buttons",children:[V&&He.jsx(Eg,{bgColor:N,pColor:H,iconColor:oe,onVoiceSend:J,handleInterrupt:Ve}),He.jsx("div",{style:{backgroundColor:N,outlineColor:H,color:oe},role:"button",tabIndex:0,className:"send-icon",onClick:_e,onKeyDown:we,id:"msgSendButton",children:Zm})]})]})}function Lg({botDesign:x,messages:O,showTime:R,displayComponents:F,disabledMessage:Y,optionsRenderer:J,onUserMessage:P,onHistoryChange:V,onClear:S,onHide:H,onCallback:N,onLinkClick:pe,hostOrigin:oe,emitHostEvent:le,language:ne,setLanguage:X,fullScreen:xe,isCustomChatWindow:Fe,activateVoiceBot:Je}){const[be,_e]=Rt.useState([]),[we,Qe]=Rt.useState(!1),Ve=Rt.useRef({}),ye=Rt.useRef([]),Ue=Rt.useRef(null),se=Rt.useRef(null),mt=Rt.useRef(!1),dt=Rt.useRef([]);Ve.current.history=be,Ve.current.onUserMessage=P,Ve.current.onHistoryChange=V;const{window:Xe={},header:qe,body:et,composer:Oe}=x||{},nt=Xe?.chatWindowType||x?.chatWindowType||"default",jt={width:Xe.width,height:Xe.height,marginRight:Xe.spacingCorner,marginLeft:Xe.spacingCorner,fontFamily:Xe.fontFamily,bottom:Fe?"0px":(parseFloat(Xe.height)||500)+(parseFloat(Xe.spacingBottom)||0)+"px"},bt=Rt.useCallback(async xr=>{const{history:It,onHistoryChange:Ft,onUserMessage:cr}=Ve.current;let Zt=It.length;const Ct=xr.message||xr;if(typeof Ct=="string"){const Ut=[...It,{role:"user",type:"text",content:Ct}];Zt=Ut.length,_e(Ut),Ft?.(Ut)}else Ft?.(It);Qe(!0),cr(Ct).then(Ut=>{let pt=[...Ve.current.history];Array.isArray(Ut)?pt.splice(Zt,0,...Ut):pt.splice(Zt,0,Ut);const ht=pt.length-1;pt=pt.filter((At,ot)=>!Hh.includes(At.type)||ot===ht),_e(pt),Ft?.(pt)}).finally(()=>{Qe(!1)})},[]),Kt=Rt.useCallback(xr=>{const{history:It,onHistoryChange:Ft,onUserMessage:cr}=Ve.current;let Zt=It.length;const Ct=xr.message;mt.current&&(mt.current=!1);function Ut(pt,ht){let At,ot=!1,hr=!1;return{userPromises:new Promise((Fr,Xt)=>{At=()=>{ot||(hr=!0,ot=!0,Ue.current&&(Ue.current.pause(),Ue.current.currentTime=0,Ue.current=null),se.current&&(URL.revokeObjectURL(se.current),se.current=null),Xt(new Error("Audio playback cancelled.")))},pt.then(async fr=>{if(Fr(!0),ot)return;if(hr){ot=!0,Xt(new Error("cancelled"));return}let je=[...Ve.current.history];Array.isArray(fr.data)?je.splice(ht,0,...fr.data):je.splice(ht,0,fr.data);const sr=fr.audioUri;if(sr){Ue.current&&(Ue.current.pause(),Ue.current=null),se.current&&(URL.revokeObjectURL(se.current),se.current=null),Ue.current=new Audio(sr);const Qt=Ue.current.play();Qt&&typeof Qt.then=="function"&&Qt.catch(Sr=>{console.log("Audio playback error:",Sr),ot||(ot=!0,Ue.current=null,Xt(new Error("Audio playback error.")))}),Ue.current.onended=()=>{ot||(ot=!0,xr.resetData.current="",Ue.current=null,se.current&&(URL.revokeObjectURL(se.current),se.current=null),dt.current=[])},Ue.current.onerror=()=>{ot||(ot=!0,Ue.current=null,se.current&&(URL.revokeObjectURL(se.current),se.current=null),Xt(new Error("Audio playback error.")))}}else{ot||(ot=!0,Xt(new Error("Invalid audio buffer data.")));return}const st=je.length-1;je=je.filter((Qt,Sr)=>!Hh.includes(Qt.type)||Sr===st),_e(je),Ft?.(je)}).catch(fr=>{ot||(ot=!0,Xt(fr))}).finally(()=>{Qe(!1)})}),cancelPromises:At}}if(typeof Ct=="string")if(Ct&&Ct?.trim()===""){const pt=[...It,{role:"user",type:"text",content:"Language not detected please try again"}];_e(pt),Ft?.(pt)}else{const pt=[...It,{role:"user",type:"text",content:Ct}];Zt=pt.length,_e(pt),Ft?.(pt)}else Ft?.(It);try{if(Ct&&Ct.trim()!==""){Qe(!0),dt.current.push(Ct);const{userPromises:pt,cancelPromises:ht}=Ut(dt.current.length===1?cr(Ct,!0):cr(dt.current.join(" "),!0),Zt);return pt.then(()=>{dt.current=[]}).catch(At=>(console.log("Cancelled or error in userPromises",At),!1)),console.log(dt.current.length,"inCompletedMessages"),ye.current.push(ht),!0}return!1}catch(pt){console.log(pt)}},[Ue,se]),vr=()=>{S&&S(),mt.current=!0};Rt.useEffect(()=>{_e(O||[])},[O]);const $r=Rt.useMemo(()=>F?{...jh,...F}:jh,[F]);return He.jsx("div",{className:`${nt==="default"?"default":"theme-one"}`,children:He.jsx("div",{className:`chat-container ${Fe?"no-animation":""}`,style:jt,children:He.jsxs("div",{className:`chat-window ${Fe?"no-shadow":""}`,children:[!Fe&&He.jsx(fg,{design:qe,onClear:vr,onHide:H,fullScreen:xe}),He.jsx(qm,{chatWindowType:nt,design:et,messages:be,displayComponents:$r,showTime:R,showLoader:we,optionsRenderer:J,onSendMessage:P?bt:void 0,onCallback:N,openLinksInSameTab:Xe.openLinksInSameTab,onLinkClick:pe,hostOrigin:oe,emitHostEvent:le}),He.jsx(Ig,{design:Oe,language:ne,onSend:Y?void 0:bt,onChangeLanguage:X,promisesArray:ye.current,onVoiceSend:Kt,clearChat:mt.current,activateVoiceBot:Je}),He.jsx(mg,{message:Xe.disclaimer,hideLivservBranding:Xe.hideLivservBranding,domainSettings:Xe?.domainSettings})]})})})}export{Lg as C,Ug as a,Rg as b,Bg as c,zf as d,Pg as e,Mf as f,Dg as g,Mg as s};
