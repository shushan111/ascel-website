import type { LocalizedString } from "@/types";
import type { PolicySection } from "./refundPolicy";

/**
 * Terms of use (/terms). Describes the site as it works: information about
 * the center, voluntary card donations through Ameriabank vPOS (AMD only),
 * the refund policy and the contact form. Contact details at the end come
 * from `siteConfig.contact`.
 */
export const termsUpdated: LocalizedString = {
  hy: "Ուժի մեջ է 2026 թ. դեկտեմբերի 18-ից",
  en: "In effect from 18 December 2026",
  ru: "Действует с 18 декабря 2026 г.",
};

export const termsIntro: LocalizedString = {
  hy: "ascel.am կայքը պատկանում և վարվում է Գյումրու բժշկական ուսումնական կենտրոնի (ASCEL) կողմից։ Կայքից օգտվելով՝ դուք համաձայնում եք ստորև նշված պայմաններին։ Եթե համաձայն չեք, խնդրում ենք չօգտվել կայքից։",
  en: "The ascel.am website is owned and operated by the Gyumri Medical Training Center (ASCEL). By using the site you agree to the terms below. If you do not agree, please do not use the site.",
  ru: "Сайт ascel.am принадлежит Гюмрийскому медицинскому учебному центру (ASCEL), который им управляет. Пользуясь сайтом, вы соглашаетесь с условиями ниже. Если вы с ними не согласны, пожалуйста, не пользуйтесь сайтом.",
};

export const termsSections: PolicySection[] = [
  {
    id: "purpose",
    title: {
      hy: "Կայքի նպատակը",
      en: "What the site is for",
      ru: "Назначение сайта",
    },
    body: [
      {
        hy: "Կայքը տեղեկատվություն է տրամադրում կենտրոնի, նրա ծրագրերի, դասընթացների և Մյասնիկյան 20-22 հասցեում կառուցվող բժշկական ուսումնական կենտրոնի նախագծի մասին, ինչպես նաև հնարավորություն է տալիս նվիրատվություն կատարել այդ նախագծին։",
        en: "The site provides information about the center, its programmes and courses, and the project to build the medical training center at 20-22 Myasnikyan St., and lets you donate to that project.",
        ru: "Сайт рассказывает о центре, его программах и курсах, о проекте медицинского учебного центра на ул. Мясникяна 20-22 и даёт возможность сделать пожертвование на этот проект.",
      },
      {
        hy: "Կայքի բովանդակությունը բժշկական խորհրդատվություն չէ և չի փոխարինում բժշկի հետ խորհրդակցությանը։",
        en: "Nothing on the site is medical advice or a substitute for consulting a doctor.",
        ru: "Материалы сайта не являются медицинской консультацией и не заменяют обращения к врачу.",
      },
    ],
  },
  {
    id: "donations",
    title: {
      hy: "Նվիրատվություններ",
      en: "Donations",
      ru: "Пожертвования",
    },
    list: [
      {
        hy: "Նվիրատվությունը կամավոր է և անհատույց. դրա դիմաց ապրանք կամ ծառայություն չի տրամադրվում։",
        en: "A donation is voluntary and unconditional: no goods or services are provided in return.",
        ru: "Пожертвование добровольно и безвозмездно: взамен не предоставляются товары или услуги.",
      },
      {
        hy: "Նվիրատվություններն ուղղվում են Գյումրու բժշկական ուսումնական կենտրոնի ստեղծմանը։",
        en: "Donations go to creating the Gyumri Medical Training Center.",
        ru: "Пожертвования направляются на создание Гюмрийского медицинского учебного центра.",
      },
      {
        hy: "Վճարումները կատարվում են բանկային քարտով՝ Ամերիաբանկի անվտանգ վճարային էջի միջոցով, Հայաստանի դրամով։ Եթե ձեր քարտն այլ արժույթով է, փոխարկումը կատարում է ձեր բանկը՝ իր փոխարժեքով։",
        en: "Payments are made by bank card through Ameriabank's secure payment page, in Armenian drams. If your card is in another currency, your bank converts the amount at its own rate.",
        ru: "Платежи проводятся банковской картой через защищённую платёжную страницу Америабанка в армянских драмах. Если ваша карта в другой валюте, конвертацию проводит ваш банк по своему курсу.",
      },
      {
        hy: "Գումարի վերադարձը կատարվում է Գումարի վերադարձի քաղաքականությամբ սահմանված կարգով։",
        en: "Refunds are handled as set out in the Refund Policy.",
        ru: "Возврат средств осуществляется в порядке, установленном Политикой возврата средств.",
      },
    ],
  },
  {
    id: "courses",
    title: {
      hy: "Դասընթացներ",
      en: "Courses",
      ru: "Курсы",
    },
    body: [
      {
        hy: "Յուրաքանչյուր դասընթացի ամսաթվերը, վայրը, դասախոսները և մասնակցության պայմանները նշված են դրա էջում։ Գրանցումը կատարվում է դասընթացի էջում նշված ձևով, որը կարող է գտնվել արտաքին հարթակում։",
        en: "Each course's dates, venue, faculty and conditions of participation are given on its page. Registration is made through the form linked on the course page, which may be on an external platform.",
        ru: "Даты, место, преподаватели и условия участия каждого курса указаны на его странице. Регистрация проводится через форму, указанную на странице курса, которая может находиться на внешней платформе.",
      },
      {
        hy: "Կազմակերպիչները կարող են փոխել դասընթացի ամսաթվերը կամ ծրագիրը կամ չեղարկել այն։ Այդ դեպքում կփորձենք նախապես տեղեկացնել գրանցված մասնակիցներին։",
        en: "The organisers may change a course's dates or programme or cancel it. In that case we will try to inform registered participants in advance.",
        ru: "Организаторы могут изменить даты или программу курса либо отменить его. В этом случае мы постараемся заранее сообщить об этом зарегистрированным участникам.",
      },
    ],
  },
  {
    id: "content",
    title: {
      hy: "Բովանդակություն և մտավոր սեփականություն",
      en: "Content and intellectual property",
      ru: "Материалы и интеллектуальная собственность",
    },
    body: [
      {
        hy: "Կայքի տեքստերը, լուսանկարները, նախագծի գծագրերն ու պատկերները, ինչպես նաև ASCEL անվանումն ու լոգոն պատկանում են կենտրոնին կամ օգտագործվում են դրանց իրավատերերի թույլտվությամբ։ Դրանք կարող եք դիտել և կիսվել կայքի հղումով։ Այլ կերպ պատճենելու, փոփոխելու կամ առևտրային նպատակով օգտագործելու համար անհրաժեշտ է մեր գրավոր համաձայնությունը։",
        en: "The site's text, photographs, project drawings and images, as well as the ASCEL name and logo, belong to the center or are used with their owners' permission. You may view them and share links to the site. Copying, modifying or using them commercially in any other way requires our written consent.",
        ru: "Тексты, фотографии, чертежи и изображения проекта, а также название и логотип ASCEL принадлежат центру или используются с разрешения их правообладателей. Вы можете просматривать их и делиться ссылками на сайт. Для иного копирования, изменения или коммерческого использования необходимо наше письменное согласие.",
      },
      {
        hy: "Գործընկեր կազմակերպությունների անվանումներն ու լոգոները պատկանում են այդ կազմակերպություններին։",
        en: "Partner organisations' names and logos belong to those organisations.",
        ru: "Названия и логотипы организаций-партнёров принадлежат этим организациям.",
      },
    ],
  },
  {
    id: "use",
    title: {
      hy: "Կայքից օգտվելու կանոններ",
      en: "Acceptable use",
      ru: "Правила пользования сайтом",
    },
    body: [
      {
        hy: "Կայքից օգտվելիս չի թույլատրվում.",
        en: "When using the site you must not:",
        ru: "При пользовании сайтом запрещается:",
      },
    ],
    list: [
      {
        hy: "ձևերում մուտքագրել ուրիշի կամ կեղծ տվյալներ,",
        en: "enter someone else's or false details in the forms;",
        ru: "вводить в формы чужие или ложные данные;",
      },
      {
        hy: "վճարել ուրիշի քարտով՝ առանց քարտապանի համաձայնության,",
        en: "pay with someone else's card without the cardholder's consent;",
        ru: "оплачивать чужой картой без согласия её владельца;",
      },
      {
        hy: "փորձել խաթարել կայքի աշխատանքը, շրջանցել դրա պաշտպանությունը կամ ավտոմատ եղանակով զանգվածային հարցումներ ուղարկել։",
        en: "try to disrupt the site, bypass its protections or send automated bulk requests.",
        ru: "пытаться нарушить работу сайта, обойти его защиту или отправлять автоматические массовые запросы.",
      },
    ],
  },
  {
    id: "links",
    title: {
      hy: "Արտաքին հղումներ",
      en: "External links",
      ru: "Внешние ссылки",
    },
    body: [
      {
        hy: "Կայքը պարունակում է հղումներ գործընկեր կազմակերպությունների և այլ կայքերի։ Մենք պատասխանատվություն չենք կրում այդ կայքերի բովանդակության և գաղտնիության քաղաքականության համար։",
        en: "The site links to partner organisations and other websites. We are not responsible for their content or privacy practices.",
        ru: "Сайт содержит ссылки на сайты организаций-партнёров и другие ресурсы. Мы не отвечаем за их содержание и политику конфиденциальности.",
      },
    ],
  },
  {
    id: "liability",
    title: {
      hy: "Պատասխանատվության սահմանափակում",
      en: "Limitation of liability",
      ru: "Ограничение ответственности",
    },
    body: [
      {
        hy: "Մենք ջանում ենք, որ կայքի տեղեկատվությունը լինի ճշգրիտ և արդիական, սակայն չենք երաշխավորում, որ այն միշտ ամբողջական կամ անսխալ կլինի։ Դասընթացների ամսաթվերը, նախագծի ժամկետներն ու այլ տվյալներ կարող են փոխվել։ Կայքը կարող է ժամանակավորապես անհասանելի լինել տեխնիկական աշխատանքների կամ մեզնից անկախ պատճառներով։",
        en: "We try to keep the information on the site accurate and up to date, but we do not guarantee that it is always complete or error-free. Course dates, project timelines and other details may change. The site may be temporarily unavailable for maintenance or for reasons beyond our control.",
        ru: "Мы стараемся, чтобы информация на сайте была точной и актуальной, но не гарантируем, что она всегда полна и безошибочна. Даты курсов, сроки проекта и другие сведения могут меняться. Сайт может быть временно недоступен из-за технических работ или по независящим от нас причинам.",
      },
    ],
  },
  {
    id: "privacy",
    title: {
      hy: "Անձնական տվյալներ",
      en: "Personal data",
      ru: "Персональные данные",
    },
    body: [
      {
        hy: "Թե ինչպես ենք հավաքում և օգտագործում ձեր տվյալները, նկարագրված է Գաղտնիության քաղաքականությունում։",
        en: "How we collect and use your data is described in the Privacy Policy.",
        ru: "Как мы собираем и используем ваши данные, описано в Политике конфиденциальности.",
      },
    ],
  },
  {
    id: "law",
    title: {
      hy: "Կիրառելի իրավունք և փոփոխություններ",
      en: "Governing law and changes",
      ru: "Применимое право и изменения",
    },
    body: [
      {
        hy: "Այս պայմանները կարգավորվում են Հայաստանի Հանրապետության օրենսդրությամբ։ Վեճերը փորձում ենք լուծել բանակցությունների միջոցով, իսկ համաձայնության չգալու դեպքում դրանք լուծվում են ՀՀ դատարաններում։",
        en: "These terms are governed by the laws of the Republic of Armenia. We try to settle disputes by discussion; if we cannot agree, they are resolved by the courts of the Republic of Armenia.",
        ru: "Эти условия регулируются законодательством Республики Армения. Споры мы стараемся решать путём переговоров, а если договориться не удаётся, они разрешаются в судах Республики Армения.",
      },
      {
        hy: "Պայմանները կարող ենք թարմացնել։ Նոր տարբերակը կհրապարակվի այս էջում՝ ուժի մեջ մտնելու ամսաթվով։",
        en: "We may update these terms. The new version will be published on this page with the date it takes effect.",
        ru: "Мы можем обновлять эти условия. Новая редакция будет опубликована на этой странице с датой вступления в силу.",
      },
    ],
  },
];
