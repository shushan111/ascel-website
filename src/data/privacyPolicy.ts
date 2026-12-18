import type { LocalizedString } from "@/types";
import type { PolicySection } from "./refundPolicy";

/**
 * The privacy policy (/privacy). Every statement below describes what the
 * site's code actually does: the donation form, the contact form, Ameriabank
 * vPOS, the Sanity store and the language cookie. When any of those change,
 * update this file. Contact details at the end come from `siteConfig.contact`.
 */
export const privacyUpdated: LocalizedString = {
  hy: "Ուժի մեջ է 2026 թ. դեկտեմբերի 18-ից",
  en: "In effect from 18 December 2026",
  ru: "Действует с 18 декабря 2026 г.",
};

export const privacyIntro: LocalizedString = {
  hy: "Այս քաղաքականությունը բացատրում է, թե ascel.am կայքում ինչ անձնական տվյալներ է հավաքում Գյումրու բժշկական ուսումնական կենտրոնը (ASCEL), ինչու և ինչպես է դրանք օգտագործում ու պաշտպանում։ Տվյալները մշակում ենք Հայաստանի Հանրապետության «Անձնական տվյալների պաշտպանության մասին» օրենքին համապատասխան։",
  en: "This policy explains what personal data the Gyumri Medical Training Center (ASCEL) collects on ascel.am, why, and how we use and protect it. We process data in accordance with the Law of the Republic of Armenia on Protection of Personal Data.",
  ru: "Эта политика объясняет, какие персональные данные Гюмрийский медицинский учебный центр (ASCEL) собирает на сайте ascel.am, зачем и как мы их используем и защищаем. Мы обрабатываем данные в соответствии с Законом Республики Армения «О защите персональных данных».",
};

export const privacySections: PolicySection[] = [
  {
    id: "collect",
    title: {
      hy: "Ինչ տվյալներ ենք հավաքում",
      en: "What we collect",
      ru: "Какие данные мы собираем",
    },
    body: [
      {
        hy: "Մենք հավաքում ենք միայն այն տվյալները, որոնք դուք ինքներդ եք մուտքագրում կայքի ձևերում.",
        en: "We collect only the data you enter yourself in the site's forms:",
        ru: "Мы собираем только те данные, которые вы сами вводите в формы на сайте:",
      },
    ],
    list: [
      {
        hy: "Նվիրատվության ժամանակ՝ անունը, ազգանունը, էլ. հասցեն, գումարը և ձեր համաձայնությունը (կամ ոչ)՝ անունը նվիրատուների ցանկում ցուցադրելու։",
        en: "When you donate: your first and last name, email address, the amount, and whether you agree to have your name shown in the list of donors.",
        ru: "При пожертвовании: имя, фамилию, электронную почту, сумму и ваше согласие (или несогласие) на показ имени в списке жертвователей.",
      },
      {
        hy: "Կապի ձևով գրելիս՝ անունը, էլ. հասցեն, ըստ ցանկության հեռախոսահամարը և կազմակերպությունը, ինչպես նաև ձեր հաղորդագրությունը։",
        en: "When you write to us through the contact form: your name, email address, optionally your phone number and organisation, and your message.",
        ru: "При обращении через форму связи: имя, электронную почту, по желанию телефон и организацию, а также ваше сообщение.",
      },
      {
        hy: "Տեխնիկական տվյալներ՝ ձեր IP հասցեն, որը մի քանի րոպեով պահվում է սերվերի հիշողության մեջ՝ ձևերը չարաշահումից պաշտպանելու համար, և հոստինգի ստանդարտ տեխնիկական մատյանները։ Այս տվյալները չենք կապում ձեր անվան հետ։",
        en: "Technical data: your IP address, held in the server's memory for a few minutes to protect the forms from abuse, and the hosting provider's standard technical logs. We do not link this data to your name.",
        ru: "Технические данные: ваш IP-адрес, который несколько минут хранится в памяти сервера для защиты форм от злоупотреблений, и стандартные технические журналы хостинга. Мы не связываем эти данные с вашим именем.",
      },
    ],
    after: [
      {
        hy: "Քարտի տվյալները (համարը, ժամկետը, CVV կոդը) մուտքագրվում են անմիջապես Ամերիաբանկի անվտանգ վճարային էջում։ Մենք դրանք չենք տեսնում և չենք պահում։ Բանկից ստանում ենք միայն վճարման արդյունքը, թաքցված քարտի համարը (օրինակ՝ 4111••••1111) և հաստատման կոդը։",
        en: "Card details (number, expiry date, CVV) are entered directly on Ameriabank's secure payment page. We never see or store them. From the bank we receive only the result of the payment, the masked card number (for example 4111••••1111) and the approval code.",
        ru: "Данные карты (номер, срок действия, CVV) вводятся непосредственно на защищённой платёжной странице Америабанка. Мы их не видим и не храним. От банка мы получаем только результат платежа, замаскированный номер карты (например, 4111••••1111) и код подтверждения.",
      },
    ],
  },
  {
    id: "use",
    title: {
      hy: "Ինչի համար ենք օգտագործում",
      en: "How we use it",
      ru: "Как мы используем данные",
    },
    list: [
      {
        hy: "նվիրատվությունն ընդունելու, հաշվառելու և, անհրաժեշտության դեպքում, գումարը վերադարձնելու համար,",
        en: "to accept and record your donation and, if needed, to refund it;",
        ru: "чтобы принять и учесть пожертвование и, при необходимости, вернуть деньги;",
      },
      {
        hy: "նվիրատվության կամ ձեր հարցի վերաբերյալ ձեզ հետ կապվելու համար,",
        en: "to contact you about your donation or your enquiry;",
        ru: "чтобы связаться с вами по поводу пожертвования или вашего обращения;",
      },
      {
        hy: "ձեր անունը նվիրատուների ցանկում ցուցադրելու համար՝ միայն եթե դրան համաձայնել եք,",
        en: "to show your name in the list of donors, only if you agreed to it;",
        ru: "чтобы показать ваше имя в списке жертвователей, только если вы на это согласились;",
      },
      {
        hy: "կայքը չարաշահումից պաշտպանելու համար (օրինակ՝ սահմանափակում ենք մեկ հասցեից եկող հարցումների քանակը)։",
        en: "to protect the site from abuse (for example, by limiting how many requests come from one address).",
        ru: "чтобы защитить сайт от злоупотреблений (например, ограничиваем число запросов с одного адреса).",
      },
    ],
    after: [
      {
        hy: "Մենք չենք վաճառում, չենք վարձակալում և գովազդային նպատակներով չենք փոխանցում ձեր տվյալները։",
        en: "We do not sell, rent or share your data for advertising.",
        ru: "Мы не продаём, не сдаём в аренду и не передаём ваши данные в рекламных целях.",
      },
    ],
  },
  {
    id: "share",
    title: {
      hy: "Ում հետ ենք կիսվում",
      en: "Who we share it with",
      ru: "С кем мы делимся данными",
    },
    body: [
      {
        hy: "Տվյալները հասանելի են միայն կենտրոնի լիազորված աշխատակիցներին և այն ծառայություններին, առանց որոնց կայքը չի աշխատի.",
        en: "Data is available only to authorised staff of the center and to the services the site cannot work without:",
        ru: "Данные доступны только уполномоченным сотрудникам центра и сервисам, без которых сайт не может работать:",
      },
    ],
    list: [
      {
        hy: "Ամերիաբանկ՝ վճարումների մշակում,",
        en: "Ameriabank: payment processing;",
        ru: "Америабанк: обработка платежей;",
      },
      {
        hy: "կայքի հոստինգ մատակարարը՝ կայքի աշխատանքի ապահովում։",
        en: "the site's hosting provider: running the website.",
        ru: "хостинг-провайдер сайта: обеспечение работы сайта.",
      },
    ],
    after: [
      {
        hy: "Տվյալները կարող ենք փոխանցել պետական մարմիններին միայն օրենքով նախատեսված դեպքերում։",
        en: "We may disclose data to public authorities only where the law requires it.",
        ru: "Мы можем передать данные государственным органам только в случаях, предусмотренных законом.",
      },
    ],
  },
  {
    id: "transfers",
    title: {
      hy: "Տվյալների փոխանցում այլ երկրներ",
      en: "Transfers outside Armenia",
      ru: "Передача данных за пределы Армении",
    },
    body: [
      {
        hy: "Վճարումները մշակվում են Հայաստանում՝ Ամերիաբանկի կողմից։ Կայքի աշխատանքի համար օգտագործվող որոշ ծառայությունների սերվերները կարող են գտնվել Հայաստանից դուրս։ Մենք օգտվում ենք միայն այնպիսի ծառայություններից, որոնք տվյալները պաշտպանում են գաղտնագրմամբ և մուտքի վերահսկմամբ։ Ձևը լրացնելով՝ դուք համաձայնում եք այդ փոխանցմանը։",
        en: "Payments are processed in Armenia by Ameriabank. Some of the services the site relies on may have servers located outside Armenia. We use only services that protect data with encryption and access control. By submitting a form you agree to this transfer.",
        ru: "Платежи обрабатываются в Армении Америабанком. Серверы некоторых сервисов, на которых работает сайт, могут находиться за пределами Армении. Мы пользуемся только сервисами, которые защищают данные шифрованием и контролем доступа. Отправляя форму, вы соглашаетесь на такую передачу.",
      },
    ],
  },
  {
    id: "cookies",
    title: {
      hy: "Cookie ֆայլեր",
      en: "Cookies",
      ru: "Файлы cookie",
    },
    body: [
      {
        hy: "Կայքը օգտագործում է միայն տեխնիկական cookie՝ ձեր ընտրած լեզուն հիշելու համար։ Մենք չենք օգտագործում գովազդային կամ հետևող cookie-ներ և այցելությունների վերլուծության ծառայություններ։",
        en: "The site uses only a technical cookie that remembers the language you chose. We do not use advertising or tracking cookies or visitor analytics services.",
        ru: "Сайт использует только технический cookie, который запоминает выбранный вами язык. Мы не используем рекламные и отслеживающие cookie и сервисы веб-аналитики.",
      },
    ],
  },
  {
    id: "links",
    title: {
      hy: "Արտաքին կայքեր և ձևեր",
      en: "Other websites and forms",
      ru: "Внешние сайты и формы",
    },
    body: [
      {
        hy: "Վճարման էջը գտնվում է Ամերիաբանկի կայքում, իսկ դասընթացների գրանցման ձևերը կարող են տեղադրված լինել արտաքին հարթակներում։ Կայքում կան նաև հղումներ գործընկեր կազմակերպություններին և սոցիալական ցանցերին։ Այդ կայքերն ունեն իրենց գաղտնիության քաղաքականությունը, և դրանց համար մենք պատասխանատվություն չենք կրում։",
        en: "The payment page is on Ameriabank's site, and course registration forms may be hosted on external platforms. The site also links to partner organisations and social networks. Those sites have their own privacy policies, and we are not responsible for them.",
        ru: "Страница оплаты находится на сайте Америабанка, а формы регистрации на курсы могут размещаться на внешних платформах. На сайте есть также ссылки на организации-партнёры и социальные сети. У этих сайтов собственные политики конфиденциальности, и мы не несём за них ответственности.",
      },
    ],
  },
  {
    id: "children",
    title: {
      hy: "Երեխաներ",
      en: "Children",
      ru: "Дети",
    },
    body: [
      {
        hy: "Կայքը նախատեսված է չափահասների համար։ Մենք գիտակցաբար չենք հավաքում 18 տարեկանից ցածր անձանց տվյալներ։ Եթե կարծում եք, որ երեխան մեզ տվյալներ է ուղարկել, գրեք մեզ, և մենք դրանք կջնջենք։",
        en: "The site is intended for adults. We do not knowingly collect data from anyone under 18. If you believe a child has sent us their data, write to us and we will delete it.",
        ru: "Сайт предназначен для совершеннолетних. Мы сознательно не собираем данные лиц младше 18 лет. Если вы считаете, что ребёнок отправил нам свои данные, напишите нам, и мы их удалим.",
      },
    ],
  },
  {
    id: "keep",
    title: {
      hy: "Որքան ժամանակ ենք պահում",
      en: "How long we keep it",
      ru: "Сколько мы храним данные",
    },
    body: [
      {
        hy: "Նվիրատվությունների գրառումները պահում ենք այնքան, որքան պահանջում են հաշվապահական հաշվառման և հաշվետվության կանոնները։ Կապի ձևով ուղարկված հաղորդագրությունները պահում ենք այնքան, որքան անհրաժեշտ է ձեր հարցին պատասխանելու համար։",
        en: "We keep donation records for as long as accounting and reporting rules require. We keep messages sent through the contact form for as long as needed to answer your enquiry.",
        ru: "Записи о пожертвованиях мы храним столько, сколько требуют правила бухгалтерского учёта и отчётности. Сообщения из формы связи храним столько, сколько нужно, чтобы ответить на ваше обращение.",
      },
    ],
  },
  {
    id: "rights",
    title: {
      hy: "Ձեր իրավունքները",
      en: "Your rights",
      ru: "Ваши права",
    },
    body: [
      {
        hy: "Դուք իրավունք ունեք.",
        en: "You have the right to:",
        ru: "Вы имеете право:",
      },
    ],
    list: [
      {
        hy: "իմանալ, թե ձեր մասին ինչ տվյալներ ունենք, և ստանալ դրանց պատճենը,",
        en: "know what data we hold about you and receive a copy;",
        ru: "узнать, какие данные о вас у нас есть, и получить их копию;",
      },
      {
        hy: "պահանջել ուղղել սխալ տվյալները,",
        en: "ask us to correct inaccurate data;",
        ru: "потребовать исправить неточные данные;",
      },
      {
        hy: "պահանջել ջնջել ձեր տվյալները, եթե օրենքը մեզ չի պարտավորեցնում դրանք պահել,",
        en: "ask us to delete your data, unless the law requires us to keep it;",
        ru: "потребовать удалить ваши данные, если закон не обязывает нас их хранить;",
      },
      {
        hy: "ցանկացած պահի հետ վերցնել ձեր անունը նվիրատուների ցանկում ցուցադրելու համաձայնությունը։",
        en: "withdraw at any time your consent to having your name shown in the list of donors.",
        ru: "в любой момент отозвать согласие на показ вашего имени в списке жертвователей.",
      },
    ],
    after: [
      {
        hy: "Դիմելու համար գրեք կամ զանգահարեք մեզ էջի վերջում նշված տվյալներով։ Կպատասխանենք 10 աշխատանքային օրվա ընթացքում։ Եթե համարում եք, որ ձեր իրավունքները խախտվել են, կարող եք դիմել նաև ՀՀ արդարադատության նախարարության Անձնական տվյալների պաշտպանության գործակալությանը։",
        en: "To make a request, write to us or call us using the details at the end of this page. We will reply within 10 working days. If you believe your rights have been violated, you can also contact the Personal Data Protection Agency of the Ministry of Justice of Armenia.",
        ru: "Чтобы обратиться, напишите или позвоните нам по контактам в конце страницы. Мы ответим в течение 10 рабочих дней. Если вы считаете, что ваши права нарушены, вы также можете обратиться в Агентство по защите персональных данных Министерства юстиции РА.",
      },
    ],
  },
  {
    id: "security",
    title: {
      hy: "Անվտանգություն",
      en: "Security",
      ru: "Безопасность",
    },
    body: [
      {
        hy: "Կայքն աշխատում է գաղտնագրված (HTTPS) կապով։ Տվյալների պահոցը հասանելի է միայն լիազորված աշխատակիցներին՝ անձնական հաշիվներով։ Ոչ մի համակարգ բացարձակ անվտանգ չէ, բայց մենք ձեռնարկում ենք ողջամիտ միջոցներ՝ ձեր տվյալները պաշտպանելու համար։",
        en: "The site runs over an encrypted (HTTPS) connection. The data store is accessible only to authorised staff through personal accounts. No system is perfectly secure, but we take reasonable measures to protect your data.",
        ru: "Сайт работает по зашифрованному соединению (HTTPS). Хранилище данных доступно только уполномоченным сотрудникам через личные учётные записи. Ни одна система не защищена абсолютно, но мы принимаем разумные меры для защиты ваших данных.",
      },
    ],
  },
  {
    id: "changes",
    title: {
      hy: "Փոփոխություններ",
      en: "Changes to this policy",
      ru: "Изменения политики",
    },
    body: [
      {
        hy: "Այս քաղաքականությունը կարող ենք թարմացնել։ Նոր տարբերակը կհրապարակվի այս էջում՝ ուժի մեջ մտնելու ամսաթվով։",
        en: "We may update this policy. The new version will be published on this page with the date it takes effect.",
        ru: "Мы можем обновлять эту политику. Новая редакция будет опубликована на этой странице с датой вступления в силу.",
      },
    ],
  },
];
