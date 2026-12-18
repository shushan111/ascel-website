module.exports=[357678,a=>{"use strict";var b=a.i(907997),c=a.i(139138);let d={neutral:"border-line bg-paper text-muted",accent:"border-accent/40 bg-accent-soft text-accent-ink",ok:"border-ok/25 bg-ok-soft text-ok",dark:"border-on-dark/20 bg-night/70 text-on-dark backdrop-blur-sm"};a.s(["Badge",0,function({children:a,tone:e="neutral",dot:f=!1,className:g}){return(0,b.jsxs)("span",{className:(0,c.cn)("inline-flex min-h-7 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-[0.8125rem] font-medium leading-none",d[e],g),children:[f?(0,b.jsx)("span",{"aria-hidden":"true",className:"h-1.5 w-1.5 rounded-full bg-current"}):null,a]})}])},128935,a=>{"use strict";var b=a.i(907997),c=a.i(332776),d=a.i(376109),e=a.i(139138),f=a.i(669133);async function g({items:a,className:h}){let i=await (0,c.getTranslations)("Nav"),j=[{label:i("home"),href:"/"},...a],k=[...j].reverse().find((a,b)=>b>0&&a.href);return(0,b.jsxs)("nav",{"aria-label":i("breadcrumb"),className:(0,e.cn)("t-small text-muted",h),children:[k?.href?(0,b.jsxs)(d.Link,{href:k.href,className:"inline-flex min-h-10 items-center gap-1.5 transition-colors hover:text-ink sm:hidden",children:[(0,b.jsx)(f.ChevronRightIcon,{className:"h-3.5 w-3.5 rotate-180"}),k.label]}):null,(0,b.jsx)("ol",{className:"hidden flex-wrap items-center gap-x-1.5 gap-y-1 sm:flex",children:j.map((a,c)=>{let e=c===j.length-1;return(0,b.jsxs)("li",{className:"flex min-w-0 items-center gap-1.5",children:[a.href&&!e?(0,b.jsx)(d.Link,{href:a.href,className:"inline-flex min-h-10 items-center transition-colors hover:text-ink",children:a.label}):(0,b.jsx)("span",{"aria-current":e?"page":void 0,className:"line-clamp-1 max-w-[22rem] text-ink",children:a.label}),e?null:(0,b.jsx)(f.ChevronRightIcon,{className:"h-3.5 w-3.5 text-line-strong"})]},`${a.label}-${c}`)})})]})}a.s(["Breadcrumbs",0,g])},209168,a=>{"use strict";var b=a.i(907997),c=a.i(139138);a.s(["FactList",0,function({facts:a,title:d,variant:e="panel",footer:f,className:g}){return a.length||f?(0,b.jsxs)("div",{className:(0,c.cn)("panel"===e&&"card p-5 sm:p-6",g),children:[d?(0,b.jsx)("p",{className:"t-meta-sm mb-2 text-muted",children:d}):null,(0,b.jsx)("dl",{className:"divide-y divide-line",children:a.map((a,c)=>(0,b.jsxs)("div",{className:"grid grid-cols-[minmax(6.5rem,40%)_1fr] gap-4 py-3 first:pt-1 last:pb-1",children:[(0,b.jsx)("dt",{className:"text-[0.9375rem] leading-6 text-muted",children:a.label}),(0,b.jsx)("dd",{className:"text-[0.96875rem] leading-6 text-ink",children:a.value})]},c))}),f?(0,b.jsx)("div",{className:"mt-5 flex flex-col gap-3 border-t border-line pt-5",children:f}):null]}):null}])},176732,a=>{"use strict";var b=a.i(907997),c=a.i(139138),d=a.i(25265),e=a.i(128935);async function f({breadcrumbs:a,eyebrow:g,meta:h,title:i,intro:j,actions:k,aside:l,tone:m="canvas",className:n}){let o=!!j&&!l;return(0,b.jsx)("header",{className:(0,c.cn)("pb-12 md:pb-16",a?"pt-4 md:pt-6":"pt-12 md:pt-20","canvas"===m?"bg-canvas":"bg-paper",n),children:(0,b.jsxs)(d.Container,{width:"wide",children:[a?(0,b.jsx)(e.Breadcrumbs,{items:a}):null,(0,b.jsxs)("div",{className:(0,c.cn)("grid gap-8 lg:grid-cols-12 lg:gap-10",a&&"mt-6 md:mt-10"),children:[(0,b.jsxs)("div",{className:"lg:col-span-7",children:[g?(0,b.jsx)("p",{className:"t-eyebrow mb-5 text-muted",children:g}):null,h?(0,b.jsx)("div",{className:"mb-5 flex flex-wrap items-center gap-2",children:h}):null,(0,b.jsx)("h1",{className:"t-display text-balance text-ink",children:i}),j&&!o?(0,b.jsx)("p",{className:"t-lead mt-6 max-w-(--measure) text-muted",children:j}):null,k?(0,b.jsx)("div",{className:"mt-8 flex flex-wrap gap-3",children:k}):null]}),o?(0,b.jsx)("div",{className:"lg:col-span-4 lg:col-start-9 lg:self-end",children:(0,b.jsx)("p",{className:"t-lead text-muted",children:j})}):null,l?(0,b.jsx)("div",{className:"lg:col-span-5 lg:col-start-8 lg:self-end xl:col-span-4 xl:col-start-9",children:l}):null]})]})})}a.s(["PageHeader",0,f])},525256,a=>{"use strict";var b=a.i(907997),c=a.i(503236),d=a.i(139138),e=a.i(822885);a.s(["WideFigure",0,function({src:a,alt:f,caption:g,priority:h=!1,reveal:i=!1,aspect:j="aspect-[4/3] sm:aspect-[2/1] lg:aspect-[21/9]",position:k="object-center",className:l}){let m=(0,b.jsx)("div",{className:(0,d.cn)("relative overflow-hidden bg-mist md:rounded-lg",j),children:(0,b.jsx)(c.default,{src:a,alt:f,fill:!0,priority:h,className:(0,d.cn)("object-cover",k),sizes:"(min-width: 1600px) 1536px, 100vw"})});return(0,b.jsxs)("figure",{className:(0,d.cn)("mx-auto max-w-[100rem] md:px-8",l),children:[i?(0,b.jsx)(e.ImageReveal,{className:"md:rounded-lg",children:m}):m,g?(0,b.jsx)("figcaption",{className:"t-caption mt-3 px-5 text-muted sm:px-6 md:px-0",children:g}):null]})}])},379369,a=>{"use strict";var b=a.i(159146),c=a.i(671999),d=a.i(544280);function e(a){return{id:a._id,slug:a.slug??a._id,status:a.status??"past",title:(0,d.toLocalizedString)(a.title),date:(0,d.toLocalizedString)(a.date),location:(0,d.toLocalizedString)(a.location),type:(0,d.toLocalizedString)(a.type),instructor:(0,d.toLocalizedString)(a.instructor),description:(0,d.toLocalizedString)(a.description),image:(0,d.imageUrl)(a.image??null,""),imageAlt:(0,d.toLocalizedString)(a.image?.alt),gallery:(0,d.mapGallery)(a.gallery),body:(0,d.mapRichBody)(a.body??null),recap:(0,d.mapRichBody)(a.recap??null),highlights:(a.highlights??[]).map(d.toLocalizedString),faculty:(a.faculty??[]).map(a=>({name:(0,d.toLocalizedString)(a.name),credentials:(0,d.toLocalizedString)(a.credentials),bio:(0,d.toLocalizedString)(a.bio),photo:(0,d.imageUrl)(a.photo??null,"",320,320)})),eventPhotos:(a.eventPhotos??[]).flatMap(a=>{let b=a.asset?.url?.startsWith("/")?a.asset.url:"",e=(0,d.hasAsset)(a)?(0,c.urlFor)(a).width(2e3).fit("max").url():b;if(!e)return[];let f=a.asset?.metadata?.dimensions;return[{url:e,width:f?.width??void 0,height:f?.height??void 0,alt:(0,d.toLocalizedString)(a.alt),caption:(0,d.toLocalizedString)(a.caption),credit:a.credit??""}]}),sourceUrl:a.sourceUrl??"",registrationUrl:a.registrationUrl??"",isPlaceholder:!1}}var f=a.i(158833);let g=`
  _id,
  "slug": slug.current,
  status,
  title,
  type,
  date,
  location,
  instructor,
  description,
  registrationUrl,
  sourceUrl,
  body,
  image {
    asset->{ _id, url },
    alt,
    hotspot,
    crop
  },
  gallery[] {
    _key,
    asset->{ _id, url },
    alt,
    hotspot,
    crop
  },
  recap,
  highlights,
  faculty[] {
    name,
    credentials,
    bio,
    photo { asset->{ _id, url }, hotspot, crop }
  },
  eventPhotos[] {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt,
    caption,
    credit,
    hotspot,
    crop
  }
`,h=(0,f.defineQuery)(`*[
  _type == "course" &&
  !(_id in path("drafts.**"))
] | order(status asc, _createdAt desc) {${g}}`);function i(a){return a}async function j(){return(await b.client.fetch(h)).map(i).map(e)}async function k(a){return(await j()).find(b=>b.slug===a||b.id===a)}(0,f.defineQuery)(`*[
  _type == "course" &&
  slug.current == $slug &&
  !(_id in path("drafts.**"))
][0] {${g}}`),a.s(["getCourseBySlug",0,k,"getCourses",0,j],379369)},857082,a=>{"use strict";var b=a.i(875285),c=a.i(885221);let d={en:"en_US",hy:"hy_AM",ru:"ru_RU"};function e(a,d){return new URL((0,c.localePrefixedPath)(a,d),b.siteConfig.url).toString()}a.s(["buildMetadata",0,function({title:a,description:f,path:g="/",locale:h="en",image:i="/images/project/facade-after.webp",noIndex:j=!1}){let k=e(g,h),l=new URL(i,b.siteConfig.url).toString(),m=function(a){let b={};for(let d of c.routing.locales)b[d]=e(a,d);return b["x-default"]=e(a,c.routing.defaultLocale),b}(g),n=c.routing.locales.filter(a=>a!==h).map(a=>d[a]??a);return{metadataBase:new URL(b.siteConfig.url),title:a,description:f,alternates:{canonical:k,languages:m},openGraph:{type:"website",locale:d[h]??"en_US",alternateLocale:n,url:k,siteName:b.siteConfig.legalName,title:a,description:f,images:[{url:l,width:1200,height:630,alt:a}]},twitter:{card:"summary_large_image",title:a,description:f,images:[l]},robots:j?{index:!1,follow:!1}:{index:!0,follow:!0}}}])},544280,a=>{"use strict";var b=a.i(671999);function c(a){return{ru:a?.ru??"",hy:a?.hy??"",en:a?.en??""}}function d(a){return!!(a?.asset?._id||a?.asset?._ref)}a.s(["hasAsset",0,d,"imageUrl",0,function(a,c,e=1600,f=1e3){return d(a)?(0,b.urlFor)(a).width(e).height(f).fit("crop").url():c},"mapGallery",0,function(a){return(a??[]).filter(a=>!!a?.asset?._id).map(a=>({url:(0,b.urlFor)(a).width(1600).height(1067).fit("crop").url(),alt:c(a.alt)}))},"mapRichBody",0,function(a){return{ru:a?.ru??void 0,hy:a?.hy??void 0,en:a?.en??void 0}},"toLocalizedString",0,c])}];

//# sourceMappingURL=src_045equ7._.js.map