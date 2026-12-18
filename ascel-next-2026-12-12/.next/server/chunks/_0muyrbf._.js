module.exports=[987576,t=>{"use strict";var e,i=t.i(89171),r=t.i(798003),a=t.i(561886),o=t.i(440154);let n=(0,a.createClient)({projectId:o.projectId,dataset:o.dataset,apiVersion:o.apiVersion,useCdn:!0});function s(t,e){let i=new Date(`${t}T00:00:00`);return Number.isNaN(i.getTime())?t:new Intl.DateTimeFormat("hy"===e?"hy-AM":"ru"===e?"ru-RU":"en-GB",{day:"numeric",month:"long",year:"numeric"}).format(i)}let l="image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg";function u(t){return`image-${t.split("/").slice(-1)[0]}`.replace(/\.([a-z]+)$/,"-$1")}let h=[["width","w"],["height","h"],["format","fm"],["download","dl"],["blur","blur"],["sharpen","sharp"],["invert","invert"],["orientation","or"],["minHeight","min-h"],["maxHeight","max-h"],["minWidth","min-w"],["maxWidth","max-w"],["quality","q"],["fit","fit"],["crop","crop"],["saturation","sat"],["auto","auto"],["dpr","dpr"],["pad","pad"],["frame","frame"]],d=["clip","crop","fill","fillmax","max","scale","min"],c=["top","bottom","left","right","center","focalpoint","entropy"],p=["format"];function f(t){let{apiHost:e,projectId:i,dataset:r}=t,a={baseUrl:(e||"https://api.sanity.io").replace(/^https:\/\/api\./,"https://cdn.")},o=t.resource??t["~experimental_resource"];if(o?.type==="media-library"){if("string"!=typeof o.id||0===o.id.length)throw Error('Media library clients must include an id in "resource"');return{...a,mediaLibraryId:o.id}}if(o?.type==="canvas"){if("string"!=typeof o.id||0===o.id.length)throw Error('Canvas clients must include an id in "resource"');return{...a,canvasId:o.id}}if(o?.type==="dataset"){if("string"!=typeof o.id||0===o.id.length)throw Error('Dataset clients must include an id in "resource"');let[t,e]=o.id.split(".");if(!t||!e)throw Error('Dataset resource id must be in the format "projectId.dataset", got: '+o.id);return{...a,projectId:t,dataset:e}}return{...a,projectId:i,dataset:r}}function g(t){return t&&"config"in t&&"function"==typeof t.config?f(t.config()):t&&"clientConfig"in t&&"object"==typeof t.clientConfig?f(t.clientConfig):t||{}}class m{options;constructor(t,e){this.options=t?{...t.options||{},...e||{}}:{...e||{}}}withOptions(t){return new m(this,function(t,e){let i=e.baseUrl||t.baseUrl,r={baseUrl:i};for(let t in e)e.hasOwnProperty(t)&&(r[function(t){for(let e of h){let[i,r]=e;if(t===i||t===r)return i}return t}(t)]=e[t]);return{baseUrl:i,...r}}(this.options,t))}image(t){return this.withOptions({source:t})}dataset(t){return this.withOptions({dataset:t})}projectId(t){return this.withOptions({projectId:t})}withClient(t){let e=g(t),i={...this.options};return delete i.baseUrl,delete i.projectId,delete i.dataset,delete i.mediaLibraryId,delete i.canvasId,new m(null,{...e,...i})}bg(t){return this.withOptions({bg:t})}dpr(t){return this.withOptions(t&&1!==t?{dpr:t}:{})}width(t){return this.withOptions({width:t})}height(t){return this.withOptions({height:t})}focalPoint(t,e){return this.withOptions({focalPoint:{x:t,y:e}})}maxWidth(t){return this.withOptions({maxWidth:t})}minWidth(t){return this.withOptions({minWidth:t})}maxHeight(t){return this.withOptions({maxHeight:t})}minHeight(t){return this.withOptions({minHeight:t})}size(t,e){return this.withOptions({width:t,height:e})}blur(t){return this.withOptions({blur:t})}sharpen(t){return this.withOptions({sharpen:t})}rect(t,e,i,r){return this.withOptions({rect:{left:t,top:e,width:i,height:r}})}format(t){return this.withOptions({format:t})}invert(t){return this.withOptions({invert:t})}orientation(t){return this.withOptions({orientation:t})}quality(t){return this.withOptions({quality:t})}forceDownload(t){return this.withOptions({download:t})}flipHorizontal(){return this.withOptions({flipHorizontal:!0})}flipVertical(){return this.withOptions({flipVertical:!0})}ignoreImageParams(){return this.withOptions({ignoreImageParams:!0})}fit(t){if(-1===d.indexOf(t))throw Error(`Invalid fit mode "${t}"`);return this.withOptions({fit:t})}crop(t){if(-1===c.indexOf(t))throw Error(`Invalid crop mode "${t}"`);return this.withOptions({crop:t})}saturation(t){return this.withOptions({saturation:t})}auto(t){if(-1===p.indexOf(t))throw Error(`Invalid auto mode "${t}"`);return this.withOptions({auto:t})}pad(t){return this.withOptions({pad:t})}vanityName(t){return this.withOptions({vanityName:t})}frame(t){if(1!==t)throw Error(`Invalid frame value "${t}"`);return this.withOptions({frame:t})}url(){return function(t){let e={...t||{}},i=e.source;delete e.source;let r=function(t){var e;let i;if(!t)return null;if("string"==typeof t&&(e=t,/^https?:\/\//.test(`${e}`)))i={asset:{_ref:u(t)}};else if("string"==typeof t)i={asset:{_ref:t}};else if(t&&"string"==typeof t._ref)i={asset:t};else if(t&&"string"==typeof t._id)i={asset:{_ref:t._id||""}};else if(t&&t.asset&&"string"==typeof t.asset.url)i={asset:{_ref:u(t.asset.url)}};else{if("object"!=typeof t.asset)return null;i={...t}}return t.crop&&(i.crop=t.crop),t.hotspot&&(i.hotspot=t.hotspot),function(t){if(t.crop&&t.hotspot)return t;let e={...t};return e.crop||(e.crop={left:0,top:0,bottom:0,right:0}),e.hotspot||(e.hotspot={x:.5,y:.5,height:1,width:1}),e}(i)}(i);if(!r){if(i&&"object"==typeof i&&null!==i&&i._upload&&(!i.asset||!i.asset._ref))return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8HwQACfsD/QNViZkAAAAASUVORK5CYII=";throw Error(`Unable to resolve image URL from source (${JSON.stringify(i)})`)}let a=function(t){let[,e,i,r]=t.split("-");if(!e||!i||!r)throw Error(`Malformed asset _ref '${t}'. Expected an id like "${l}".`);let[a,o]=i.split("x"),n=+a,s=+o;if(!(isFinite(n)&&isFinite(s)))throw Error(`Malformed asset _ref '${t}'. Expected an id like "${l}".`);return{id:e,width:n,height:s,format:r}}(r.asset._ref||r.asset._id||""),o=Math.round(r.crop.left*a.width),n=Math.round(r.crop.top*a.height),s={left:o,top:n,width:Math.round(a.width-r.crop.right*a.width-o),height:Math.round(a.height-r.crop.bottom*a.height-n)},d=r.hotspot.height*a.height/2,c=r.hotspot.width*a.width/2,p=r.hotspot.x*a.width,f=r.hotspot.y*a.height;return e.rect||e.focalPoint||e.ignoreImageParams||e.crop||(e={...e,...function(t,e){let i,r=e.width,a=e.height;if(!(r&&a))return{width:r,height:a,rect:t.crop};let o=t.crop,n=t.hotspot,s=r/a;if(o.width/o.height>s){let t=Math.round(o.height),e=Math.round(t*s),r=Math.max(0,Math.round(o.top)),a=Math.max(0,Math.round(Math.round((n.right-n.left)/2+n.left)-e/2));a<o.left?a=o.left:a+e>o.left+o.width&&(a=o.left+o.width-e),i={left:a,top:r,width:e,height:t}}else{let t=o.width,e=Math.round(t/s),r=Math.max(0,Math.round(o.left)),a=Math.max(0,Math.round(Math.round((n.bottom-n.top)/2+n.top)-e/2));a<o.top?a=o.top:a+e>o.top+o.height&&(a=o.top+o.height-e),i={left:r,top:a,width:t,height:e}}return{width:r,height:a,rect:i}}({crop:s,hotspot:{left:p-c,top:f-d,right:p+c,bottom:f+d}},e)}),function(t){let e,i=(t.baseUrl||"https://cdn.sanity.io").replace(/\/+$/,""),r=t.vanityName?`/${t.vanityName}`:"",a=`${t.asset.id}-${t.asset.width}x${t.asset.height}.${t.asset.format}${r}`;e=t.mediaLibraryId?`${i}/media-libraries/${t.mediaLibraryId}/images/${a}`:t.canvasId?`${i}/images/canvases/${t.canvasId}/${a}`:`${i}/images/${t.projectId}/${t.dataset}/${a}`;let o=[];if(t.rect){let{left:e,top:i,width:r,height:a}=t.rect;(0!==e||0!==i||a!==t.asset.height||r!==t.asset.width)&&o.push(`rect=${e},${i},${r},${a}`)}t.bg&&o.push(`bg=${t.bg}`),t.focalPoint&&(o.push(`fp-x=${t.focalPoint.x}`),o.push(`fp-y=${t.focalPoint.y}`));let n=[t.flipHorizontal&&"h",t.flipVertical&&"v"].filter(Boolean).join("");return n&&o.push(`flip=${n}`),h.forEach(e=>{let[i,r]=e;"u">typeof t[i]?o.push(`${r}=${encodeURIComponent(t[i])}`):"u">typeof t[r]&&o.push(`${r}=${encodeURIComponent(t[r])}`)}),0===o.length?e:`${e}?${o.join("&")}`}({...e,asset:a})}(this.options)}toString(){return this.url()}}e=["The default export of @sanity/image-url has been deprecated. Use the named export `createImageUrlBuilder` instead."];let w=new m(null,g({projectId:o.projectId,dataset:o.dataset}));function y(t){return{ru:t?.ru??"",hy:t?.hy??"",en:t?.en??""}}function v(t){return t?.length?t.filter(t=>"block"===t._type).map(t=>t.children?.map(t=>t.text??"").join("")??"").filter(Boolean):[]}function $(t){var e,i,r;let a,o,n;return{id:t._id,slug:t.slug,title:y(t.title),excerpt:y(t.excerpt),body:(a=v((e=t.body).en),o=v(e.hy),n=v(e.ru),Array.from({length:Math.max(a.length,o.length,n.length)},(t,e)=>({ru:n[e]??"",hy:o[e]??"",en:a[e]??""}))),richBody:(i=t.richBody??null,{ru:i?.ru??void 0,hy:i?.hy??void 0,en:i?.en??void 0}),gallery:(t.gallery??[]).filter(t=>!!t?.asset?._id).map(t=>{var e;return{url:w.image(t).width(1600).height(1067).fit("crop").url(),alt:(e=t.alt,{ru:e?.ru??"",hy:e?.hy??"",en:e?.en??""})}}),sourceUrl:t.sourceUrl??"",date:t.date,dateLabel:{ru:s(r=t.date,"ru"),hy:s(r,"hy"),en:s(r,"en")},category:y(t.category),image:function(t){return t?.asset?._id?w.image(t).width(1600).height(1e3).fit("crop").url():""}(t.image),imageAlt:y(t.image?.alt),isPlaceholder:!1}}let b=`*[
  _type == "news" &&
  !(_id in path("drafts.**"))
] | order(date desc) {
  _id,
  "slug": slug.current,
  title,
  excerpt,
  body,
  richBody,
  sourceUrl,
  date,
  category,
  image {
    asset->{
      _id,
      url
    },
    alt,
    hotspot,
    crop
  },
  gallery[] {
    asset->{
      _id,
      url
    },
    alt,
    hotspot,
    crop
  }
}`;async function x(){return(await n.fetch(b)).map($)}let R=new Set(["gyumriOrthopedicSchool","damageControlCourses","eternalNation"]),A=new Set(["visitWebsite","exploreCourses","learnMore"]);function C(t){return{en:t?.en??"",hy:t?.hy??"",ru:t?.ru??""}}function O(t){return(t??[]).map(C)}function E(t){return{title:C(t?.title),body:O(t?.body)}}function _(t){return(t??[]).map(t=>({title:C(t.title),description:C(t.description)}))}function I(t){var e;let i=t.slug??t._id,r=C(t.title),a=function(t){return t?.asset?._id?w.image(t).width(1600).height(1200).fit("crop").url():""}(t.image),o=t.shortTitle?.en?C(t.shortTitle):r,n=t.relationshipNote?.en?C(t.relationshipNote):void 0,s=function(t){if(t?.tagline?.en)return{tagline:C(t.tagline),seoDescription:C(t.seoDescription),facts:(t.facts??[]).map(t=>({label:C(t.label),value:C(t.value)})),about:E(t.about),mission:{...E(t.mission),points:O(t.mission?.points)},education:{...E(t.education),formats:_(t.education?.formats)},audience:{...E(t.audience),groups:_(t.audience?.groups)},focusAreas:{...E(t.focusAreas),areas:_(t.focusAreas?.areas)},highlights:{...E(t.highlights),milestones:(t.highlights?.milestones??[]).map(t=>({date:C(t.date),title:C(t.title),description:C(t.description)}))},cta:t.cta?.url?{eyebrow:C(t.cta.eyebrow),title:C(t.cta.title),body:C(t.cta.body),label:C(t.cta.label),url:t.cta.url}:void 0,sourceNote:C(t.sourceNote)}}(t.profile),l=!!t.hasOnSiteProfile||!!s;return{id:t._id,slug:i,title:r,shortTitle:o,description:C(t.description),category:C(t.category),image:a,ctaLabel:(e=t.ctaLabel)&&A.has(e)?e:"learnMore",externalUrlKey:function(t){if(t&&R.has(t))return t}(t.externalUrlKey),hasOnSiteProfile:l,overview:C(t.overview),objectives:O(t.objectives),activities:O(t.activities),impact:O(t.impact),relationshipNote:n,detail:s}}let P=`{
  en,
  hy,
  ru
}`,M=`{
  asset->{
    _id,
    url
  },
  hotspot,
  crop
}`,N=`{
  title ${P},
  body[] ${P}
}`,T=`{
  title ${P},
  description ${P}
}`,U=`*[
  _type == "program" &&
  !(_id in path("drafts.**"))
] | order(_createdAt asc) {
  _id,
  "slug": slug.current,
  title ${P},
  shortTitle ${P},
  category ${P},
  description ${P},
  overview ${P},
  relationshipNote ${P},
  ctaLabel,
  externalUrlKey,
  hasOnSiteProfile,
  objectives[] ${P},
  activities[] ${P},
  impact[] ${P},
  image ${M},
  profile {
    tagline ${P},
    seoDescription ${P},
    facts[] {
      label ${P},
      value ${P}
    },
    about ${N},
    mission {
      title ${P},
      body[] ${P},
      points[] ${P}
    },
    education {
      title ${P},
      body[] ${P},
      formats[] ${T}
    },
    audience {
      title ${P},
      body[] ${P},
      groups[] ${T}
    },
    focusAreas {
      title ${P},
      body[] ${P},
      areas[] ${T}
    },
    highlights {
      title ${P},
      body[] ${P},
      milestones[] {
        date ${P},
        title ${P},
        description ${P}
      }
    },
    cta {
      eyebrow ${P},
      title ${P},
      body ${P},
      label ${P},
      url
    },
    sourceNote ${P}
  }
}`;async function S(){return(await n.fetch(U)).map(I)}var H=t.i(123014);function j(t,e){return new URL((0,H.localePrefixedPath)(t,e),r.siteConfig.url).toString()}let D=["/","/about","/founders","/programs","/courses","/simulation-center","/news","/donate","/contact","/refund-policy"];async function q(){return[...D,...(await S()).map(t=>`/programs/${t.slug}`),...(await x()).map(t=>`/news/${t.slug}`)].flatMap(t=>{let e=function(t){let e={};for(let i of H.routing.locales)e[i]=j(t,i);return e["x-default"]=j(t,H.routing.defaultLocale),e}(t);return H.routing.locales.map(i=>({url:new URL((0,H.localePrefixedPath)(t,i),r.siteConfig.url).toString(),lastModified:new Date,alternates:{languages:e}}))})}t.s(["default",0,q],463034);var L=t.i(973853);async function k(){let t=await q(),e=(0,L.resolveRouteData)(t,"sitemap");return new i.NextResponse(e,{headers:{"Content-Type":"application/xml","Cache-Control":"public, max-age=0, must-revalidate"}})}t.s(["GET",0,k],779512),t.i(779512),t.i(463034),t.s(["GET",0,k],987576)},283345,t=>{"use strict";var e=t.i(747909),i=t.i(174017),r=t.i(996250),a=t.i(759756),o=t.i(561916),n=t.i(174677),s=t.i(869741),l=t.i(316795),u=t.i(487718),h=t.i(995169),d=t.i(47587),c=t.i(666012),p=t.i(570101),f=t.i(626937),g=t.i(10372),m=t.i(193695);t.i(52474);var w=t.i(600220);let y=new e.AppRouteRouteModule({definition:{kind:i.RouteKind.APP_ROUTE,page:"/sitemap.xml/route",pathname:"/sitemap.xml",filename:"sitemap--route-entry",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/sitemap--route-entry.js",nextConfigOutput:"standalone",userland:()=>t.r(987576),...{}}),{workAsyncStorage:v,workUnitAsyncStorage:$,serverHooks:b}=y;async function x(t,e,r){r.requestMeta&&(0,a.setRequestMeta)(t,r.requestMeta),y.isDev&&(0,a.addRequestMeta)(t,"devRequestTimingInternalsEnd",process.hrtime.bigint());let v="/sitemap.xml/route";v=v.replace(/\/index$/,"")||"/";let $=await y.prepare(t,e,{srcPage:v,multiZoneDraftMode:!1});if(!$)return e.statusCode=400,e.end("Bad Request"),null==r.waitUntil||r.waitUntil.call(r,Promise.resolve()),null;let{buildId:b,deploymentId:x,params:R,nextConfig:A,parsedUrl:C,isDraftMode:O,prerenderManifest:E,routerServerContext:_,isOnDemandRevalidate:I,revalidateOnlyGenerated:P,resolvedPathname:M,clientReferenceManifest:N,serverActionsManifest:T}=$,U=(0,s.normalizeAppPath)(v),S=!!(E.dynamicRoutes[U]||E.routes[M]),H=async()=>((null==_?void 0:_.render404)?await _.render404(t,e,C,!1):e.end("This page could not be found"),null);if(S&&!O){let t=!!E.routes[M],e=E.dynamicRoutes[U];if(e&&!1===e.fallback&&!t){if(A.adapterPath)return await H();throw new m.NoFallbackError}}let j=null;!S||y.isDev||O||(j="/index"===(j=M)?"/":j);let D=!0===y.isDev||!S,q=S&&!D;T&&N&&(0,n.setManifestsSingleton)({page:v,clientReferenceManifest:N,serverActionsManifest:T});let L=t.method||"GET",k=(0,o.getTracer)(),B=k.getActiveScopeSpan(),K=!!(null==_?void 0:_.isWrappedByNextServer),V=!!(0,a.getRequestMeta)(t,"minimalMode"),F=(0,a.getRequestMeta)(t,"incrementalCache")||await y.getIncrementalCache(t,A,E,V);null==F||F.resetRequestCache(),globalThis.__incrementalCache=F;let G={params:R,previewProps:E.preview,renderOpts:{experimental:{authInterrupts:!!A.experimental.authInterrupts,useCacheTimeout:A.experimental.useCacheTimeout},cacheComponents:!!A.cacheComponents,validationLevel:A.experimental.instantInsights.validationLevel,supportsDynamicResponse:D,incrementalCache:F,hmrRefreshHash:(0,a.getRequestMeta)(t,"hmrRefreshHash"),cacheLifeProfiles:A.cacheLife,staticPageGenerationTimeout:A.staticPageGenerationTimeout,waitUntil:r.waitUntil,onClose:t=>{e.on("close",t)},onAfterTaskError:void 0,onInstrumentationRequestError:(e,i,r,a)=>y.onRequestError(t,e,r,a,_)},sharedContext:{buildId:b,deploymentId:x}},W=new l.NodeNextRequest(t),z=new l.NodeNextResponse(e),Q=u.NextRequestAdapter.fromNodeNextRequest(W,(0,u.signalFromNodeResponse)(e)),X=async({previousCacheEntry:i})=>{try{if(!V&&I&&P&&!i)return e.statusCode=404,e.setHeader("x-nextjs-cache","REVALIDATED"),e.end("This page could not be found"),null;let a=await y.handle(Q,G);t.fetchMetrics=G.renderOpts.fetchMetrics;let o=G.renderOpts.pendingWaitUntil;o&&r.waitUntil&&(r.waitUntil(o),o=void 0);let n=G.renderOpts.collectedTags;if(!S)return await (0,c.sendResponse)(W,z,a,o),null;{let t=await a.blob(),e=(0,p.toNodeOutgoingHttpHeaders)(a.headers);n&&(e[g.NEXT_CACHE_TAGS_HEADER]=n),!e["content-type"]&&t.type&&(e["content-type"]=t.type);let i=void 0!==G.renderOpts.collectedRevalidate&&!(G.renderOpts.collectedRevalidate>=g.INFINITE_CACHE)&&G.renderOpts.collectedRevalidate,r=void 0===G.renderOpts.collectedExpire||G.renderOpts.collectedExpire>=g.INFINITE_CACHE?!1!==i&&i>0?A.expireTime:void 0:G.renderOpts.collectedExpire;return{value:{kind:w.CachedRouteKind.APP_ROUTE,status:a.status,body:Buffer.from(await t.arrayBuffer()),headers:e},cacheControl:{revalidate:i,expire:r}}}}catch(e){throw(null==i?void 0:i.isStale)&&await y.onRequestError(t,e,{routerKind:"App Router",routePath:v,routeType:"route",revalidateReason:(0,d.getRevalidateReason)({isStaticGeneration:q,isOnDemandRevalidate:I})},!1,_),e}},Y=async(a,n)=>{try{var s,l;let a=await y.handleResponse({req:t,nextConfig:A,cacheKey:j,routeKind:i.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:E,isRoutePPREnabled:!1,isOnDemandRevalidate:I,revalidateOnlyGenerated:P,responseGenerator:X,waitUntil:r.waitUntil,isMinimalMode:V});if(!S)return;if((null==a||null==(s=a.value)?void 0:s.kind)!==w.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==a||null==(l=a.value)?void 0:l.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});V||e.setHeader("x-nextjs-cache",I?"REVALIDATED":a.isMiss?"MISS":a.isStale?"STALE":"HIT"),O&&e.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let o=(0,p.fromNodeOutgoingHttpHeaders)(a.value.headers);V&&S||o.delete(g.NEXT_CACHE_TAGS_HEADER),!a.cacheControl||e.getHeader("Cache-Control")||o.get("Cache-Control")||o.set("Cache-Control",(0,f.getCacheControlHeader)(a.cacheControl)),await (0,c.sendResponse)(W,z,new Response(a.value.body,{headers:o,status:a.value.status||200}));return}catch(e){if(e instanceof m.NoFallbackError||await y.onRequestError(t,e,{routerKind:"App Router",routePath:U,routeType:"route",revalidateReason:(0,d.getRevalidateReason)({isStaticGeneration:q,isOnDemandRevalidate:I})},!1,_),S)throw e;await (0,c.sendResponse)(W,z,new Response(null,{status:500}));return}finally{(()=>{if(!a)return;let t=e.statusCode;a.setAttributes({"http.status_code":t,"next.rsc":!1}),t&&t>=500&&(a.setStatus({code:o.SpanStatusCode.ERROR}),a.setAttribute("error.type",t.toString()));let i=k.getRootSpanAttributes();if(!i)return;if(i.get("next.span_type")!==h.BaseServerSpan.handleRequest)return console.warn(`Unexpected root span type '${i.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let r=i.get("next.route")||U,s=`${L} ${r}`;a.setAttributes({"next.route":r,"http.route":r,"next.span_name":s}),a.updateName(s),n&&n!==a&&(n.setAttribute("http.route",r),n.updateName(s))})()}};if(K&&B)await Y(B,void 0);else{let e=k.getActiveScopeSpan();await k.withPropagatedContext(t.headers,()=>k.trace(h.BaseServerSpan.handleRequest,{spanName:`${L} ${v}`,kind:o.SpanKind.SERVER,attributes:{"http.method":L,"http.target":t.url}},t=>Y(t,e)),void 0,!K)}}t.s(["handler",0,x,"patchFetch",0,function(){return(0,r.patchFetch)({workAsyncStorage:v,workUnitAsyncStorage:$})},"routeModule",0,y,"serverHooks",0,b,"workAsyncStorage",0,v,"workUnitAsyncStorage",0,$])}];

//# sourceMappingURL=_0muyrbf._.js.map