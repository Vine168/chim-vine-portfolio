import type { MessageKey } from './en'

/**
 * Interface text in Khmer. Every key in en.ts must appear here (the type
 * enforces it). Brand and technology names stay in Latin script, as is usual
 * in Khmer technical writing.
 *
 * Extra keys (`skills.group.<id>.*`) translate data-driven labels; when one is
 * missing the English text from app/data is shown instead.
 */
export const km: Record<MessageKey, string> & Record<string, string> = {
  'meta.skip': 'រំលងទៅមាតិកា',

  'nav.about': 'អំពីខ្ញុំ',
  'nav.projects': 'គម្រោង',
  'nav.experience': 'បទពិសោធន៍',
  'nav.skills': 'ជំនាញ',
  'nav.education': 'ការសិក្សា',
  'nav.contact': 'ទំនាក់ទំនង',
  'nav.openMenu': 'បើកម៉ឺនុយ',
  'nav.closeMenu': 'បិទម៉ឺនុយ',
  'nav.search': 'ស្វែងរក',
  'nav.themeToDark': 'ប្ដូរទៅផ្ទៃងងឹត',
  'nav.themeToLight': 'ប្ដូរទៅផ្ទៃភ្លឺ',
  'nav.language': 'ប្ដូរភាសា',

  'profile.role': 'អ្នកអភិវឌ្ឍន៍ Full-Stack',
  'profile.location': 'ភ្នំពេញ កម្ពុជា',
  'profile.availability': 'កំពុងស្វែងរកការងារ Full-Stack និង Frontend',
  'profile.headline':
    'ខ្ញុំបង្កើតកម្មវិធីវេប REST API និងផ្ទាំងគ្រប់គ្រង — ចាប់ពីមូលដ្ឋានទិន្នន័យ រហូតដល់ការដាក់ឱ្យដំណើរការ។',
  'profile.summary.0':
    'ខ្ញុំជាអ្នកអភិវឌ្ឍន៍ Full-Stack និងជានិស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ ឯកទេសវិស្វកម្មសូហ្វវែរ នៅបណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា (CADT)។ ខ្ញុំបង្កើតកម្មវិធីវេប REST API ផ្ទាំងគ្រប់គ្រង និងប្រព័ន្ធដែលដំណើរការលើមូលដ្ឋានទិន្នន័យ ព្រមទាំងដំណើរការដាក់ឱ្យប្រើប្រាស់ — ដោយប្រើ React, NestJS, Node.js, PostgreSQL, MySQL, Docker និង CI/CD។',
  'profile.summary.1':
    'នៅ Bongkert Solution ខ្ញុំបានចូលរួមអភិវឌ្ឍប្រព័ន្ធដែលដាក់ឱ្យប្រើប្រាស់ជាក់ស្ដែង សម្រាប់វិស័យឯកជន និងវិស័យសាធារណៈ ក្នុងនោះមានប្រព័ន្ធដឹកជញ្ជូន ប្រព័ន្ធគ្រប់គ្រងសមាគមរបស់ក្រសួងមហាផ្ទៃ និងសេវាផែនទីជាភាសាខ្មែរ និងអង់គ្លេស។ មុននោះ ខ្ញុំបានធ្វើកម្មសិក្សានៅ Phillip Bank ដោយកសាងគេហទំព័រ Phillip Trustee ឡើងវិញ ពីគេហទំព័រ static ទៅជាប្រព័ន្ធគ្រប់គ្រងមាតិកា។',

  'hero.intro':
    'អ្នកអភិវឌ្ឍន៍ Full-Stack នៅភ្នំពេញ ដែលបង្កើតកម្មវិធីវេប REST API និងផ្ទាំងគ្រប់គ្រង សម្រាប់អតិថិជនទាំងវិស័យឯកជន និងវិស័យសាធារណៈ។',
  'hero.titleLead': 'ខ្ញុំបង្កើតផលិតផលវេបពីដើមដល់ចប់',
  'hero.titleRest': 'ចាប់ពីមូលដ្ឋានទិន្នន័យ រហូតដល់ការដាក់ឱ្យដំណើរការ។',
  'hero.selected': 'ស្នាដៃជ្រើសរើស',
  'hero.ctaProjects': 'មើលគម្រោង',
  'hero.ctaContact': 'ទាក់ទងមកខ្ញុំ',
  'cv.download': 'ទាញយក CV',
  'hero.explore': 'ឬចុច {key} ដើម្បីរុករក',

  'about.eyebrow': 'អំពីខ្ញុំ',
  'about.title': 'អ្នកអភិវឌ្ឍន៍ដែលធ្វើការគ្រប់ផ្នែកនៃប្រព័ន្ធ',
  'about.based': 'ទីតាំង',
  'about.code': 'កូដ',
  'about.localTime': 'ម៉ោងក្នុងស្រុក',
  'about.studying': 'ការសិក្សា',
  'about.studyingValue': 'បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ ឯកទេសវិស្វកម្មសូហ្វវែរ',
  'about.building': 'កំពុងបង្កើត',
  'about.buildingValue':
    'កម្មវិធីរៀនដែលប្រើបានដោយគ្មានអ៊ីនធឺណិត ជួយសិស្សថ្នាក់ទី១២ ត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។',
  'about.teaching': 'បង្រៀនផងដែរ',
  'about.teachingValue': 'គណិតវិទ្យាសម្រាប់សិស្សអនុវិទ្យាល័យ និងវិទ្យាល័យ ចាប់តាំងពីឆ្នាំ២០២៣។',
  'about.languages': 'ភាសា',
  'about.languagesValue': 'ខ្មែរ (ភាសាកំណើត) · អង់គ្លេស (កម្រិតការងារ)',

  'projects.eyebrow': 'គម្រោង',
  'projects.title': 'ស្នាដៃដែលខ្ញុំបានបង្កើត',
  'projects.description':
    'ប្រព័ន្ធប្រើប្រាស់ជាក់ស្ដែង កម្មសិក្សា និងគម្រោងផ្ទាល់ខ្លួន។ ច្រោះតាមបច្ចេកវិទ្យា ឬបើកគម្រោងណាមួយ ដើម្បីអានករណីសិក្សាពេញលេញ។',
  'projects.all': 'ទាំងអស់',
  'projects.filterLabel': 'ច្រោះគម្រោងតាមបច្ចេកវិទ្យា',
  'projects.showing': '{count} ក្នុងចំណោម {total} គម្រោង ប្រើ {tech}',
  'projects.clear': 'លុបការច្រោះ',
  'projects.caseStudy': 'ករណីសិក្សា',
  'projects.view': 'មើលករណីសិក្សា',

  'experience.eyebrow': 'បទពិសោធន៍',
  'experience.title': 'កន្លែងដែលខ្ញុំបានធ្វើការ',
  'experience.description':
    'តួនាទី និងគម្រោងនីមួយៗ ចាប់ពីថ្មីបំផុត។ គម្រោងដែលមានករណីសិក្សា អាចបើកមើលទំព័រដាច់ដោយឡែក។',
  'experience.projects': 'គម្រោង',

  'skills.eyebrow': 'ជំនាញ',
  'skills.title': 'បច្ចេកវិទ្យាដែលខ្ញុំប្រើ',
  'skills.description': 'ជ្រើសរើសបច្ចេកវិទ្យាណាមួយ ដើម្បីមើលគម្រោងដែលខ្ញុំបានប្រើវា។',
  'skills.usedIn': 'បង្ហាញ {count} គម្រោងដែលប្រើ {tech}',
  'skills.group.frontend.title': 'Frontend',
  'skills.group.frontend.description': 'ចំណុចប្រទាក់វេប ផ្ទាំងគ្រប់គ្រង និងកម្មវិធីទូរស័ព្ទ។',
  'skills.group.backend.title': 'Backend',
  'skills.group.backend.description': 'REST API ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ និងតក្កវិជ្ជាអាជីវកម្ម។',
  'skills.group.data.title': 'មូលដ្ឋានទិន្នន័យ និង ORM',
  'skills.group.data.description': 'ទិន្នន័យជាទម្រង់តារាង និងឯកសារ ព្រមទាំង ORM។',
  'skills.group.devops.title': 'DevOps',
  'skills.group.devops.description': 'Container, reverse proxy និងដំណើរការចេញផ្សាយ។',
  'skills.group.tools.title': 'ឧបករណ៍',
  'skills.group.tools.description': 'ការគ្រប់គ្រងកំណែ ការសាកល្បង API និងការរចនា។',

  'education.eyebrow': 'ការសិក្សា',
  'education.title': 'ប្រវត្តិការសិក្សា',
  'education.description': 'ការសិក្សាផ្លូវការ រួមជាមួយការប្រកួតប្រជែង និងវិញ្ញាបនបត្រផ្សេងៗ។',
  'education.details': 'ព័ត៌មានលម្អិត',
  'education.detailsAbout': 'អំពី {school}',
  'education.courses': 'មុខវិជ្ជាសំខាន់ៗ',
  'education.achievements': 'សមិទ្ធផល',
  'education.close': 'បិទ',

  'references.eyebrow': 'អ្នកផ្ដល់អនុសាសន៍',
  'references.title': 'អ្នកដែលអាចបញ្ជាក់អំពីការងាររបស់ខ្ញុំ',
  'references.description':
    'ព័ត៌មានទំនាក់ទំនងនឹងផ្ដល់ជូនតាមការស្នើសុំ — សូមផ្ញើសារមកខ្ញុំនៅខាងក្រោម។',

  'contact.eyebrow': 'ទំនាក់ទំនង',
  'contact.title': 'មានការងារ ឬគម្រោងនៅក្នុងគំនិតមែនទេ? តោះពិភាក្សាគ្នា។',
  'contact.description':
    'ខ្ញុំត្រៀមខ្លួនសម្រាប់ការងារ Full-Stack និង Frontend ការងារ freelance និងការសហការ។ វិធីលឿនបំផុតដើម្បីទាក់ទងខ្ញុំ គឺតាមអ៊ីមែល ឬ Telegram។',
  'contact.details': 'ព័ត៌មានទំនាក់ទំនង',
  'contact.direct': 'ឬសរសេរមកខ្ញុំដោយផ្ទាល់',
  'contact.copy': 'ចម្លងអាសយដ្ឋានអ៊ីមែល',
  'contact.email': 'អ៊ីមែល',
  'contact.phone': 'ទូរស័ព្ទ',
  'contact.address': 'អាសយដ្ឋាន',
  'contact.linkedin': 'LinkedIn',
  'contact.github': 'GitHub',
  'contact.telegram': 'Telegram',

  'form.name': 'ឈ្មោះ',
  'form.email': 'អ៊ីមែល',
  'form.message': 'សារ',
  'form.send': 'ផ្ញើសារ',
  'form.sending': 'កំពុងផ្ញើ…',
  'form.privacy': 'សារនឹងទៅដល់ប្រអប់សំបុត្ររបស់ខ្ញុំផ្ទាល់។ ព័ត៌មានរបស់អ្នក ប្រើសម្រាប់តែការឆ្លើយតបប៉ុណ្ណោះ។',
  'form.sent': 'សូមអរគុណ — សាររបស់អ្នកត្រូវបានផ្ញើហើយ។ ខ្ញុំនឹងឆ្លើយតបតាមអ៊ីមែល។',
  'form.mailto': 'កម្មវិធីអ៊ីមែលរបស់អ្នកគួរតែបានបើក ជាមួយសារដែលរួចរាល់សម្រាប់ផ្ញើ។',
  'form.failed': 'ការផ្ញើមានបញ្ហា។ សូមផ្ញើអ៊ីមែលមកខ្ញុំដោយផ្ទាល់តាម {email}។',
  'form.limited': 'អ្នកបានផ្ញើសារច្រើនរួចហើយ។ សូមព្យាយាមម្ដងទៀតក្នុងរយៈពេលប៉ុន្មាននាទីទៀត ឬផ្ញើអ៊ីមែលមកខ្ញុំដោយផ្ទាល់តាម {email}។',
  'form.unverified': 'មិនអាចបញ្ជាក់ថាអ្នកមិនមែនជាបូតបានទេ។ សូមព្យាយាមម្ដងទៀត ឬផ្ញើអ៊ីមែលមកខ្ញុំដោយផ្ទាល់តាម {email}។',
  'form.errorName': 'សូមបញ្ចូលឈ្មោះរបស់អ្នក។',
  'form.errorEmail': 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលរបស់អ្នក។',
  'form.errorEmailInvalid': 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។',
  'form.errorMessage': 'សូមសរសេរសារខ្លីមួយ។',
  'form.errorTooLong': 'វែងបន្តិចហើយ — សូមសរសេរមិនឱ្យលើសពី {max} តួអក្សរ។',

  'footer.built': 'បង្កើតដោយប្រើ Nuxt និង Tailwind CSS។',
  'footer.top': 'ត្រឡប់ទៅខាងលើ',

  'palette.label': 'ម៉ឺនុយបញ្ជា',
  'palette.placeholder': 'ស្វែងរកផ្នែក គម្រោង និងសកម្មភាព…',
  'palette.empty': 'រកមិនឃើញលទ្ធផលសម្រាប់ “{query}”',
  'palette.navigate': 'ទៅកាន់',
  'palette.projects': 'គម្រោង',
  'palette.actions': 'សកម្មភាព',
  'palette.links': 'តំណភ្ជាប់',
  'palette.home': 'ទំព័រដើម',
  'palette.copyEmail': 'ចម្លងអាសយដ្ឋានអ៊ីមែល',
  'palette.toggleTheme': 'ប្ដូរផ្ទៃភ្លឺ / ងងឹត',
  'palette.switchLanguage': 'Switch to English (ប្ដូរទៅភាសាអង់គ្លេស)',
  'palette.hintNavigate': 'រុករក',
  'palette.hintSelect': 'ជ្រើសរើស',
  'palette.hintClose': 'បិទ',
  'toast.emailCopied': 'បានចម្លងអាសយដ្ឋានអ៊ីមែល',

  'case.back': 'គម្រោងទាំងអស់',
  'case.overview': 'ទិដ្ឋភាពទូទៅ',
  'case.built': 'អ្វីដែលខ្ញុំបានបង្កើត',
  'case.architecture': 'ស្ថាបត្យកម្មប្រព័ន្ធ',
  'case.architectureNote': 'របៀបដែលផ្នែកនីមួយៗភ្ជាប់គ្នា ចាប់ពីអ្នកប្រើប្រាស់ រហូតដល់កន្លែងដែលប្រព័ន្ធដំណើរការ។',
  'case.stack': 'បច្ចេកវិទ្យា',
  'case.role': 'តួនាទី',
  'case.period': 'រយៈពេល',
  'case.company': 'ក្រុមហ៊ុន',
  'case.screenshots': 'រូបភាពអេក្រង់',
  'case.links': 'តំណភ្ជាប់',
  'case.previous': 'គម្រោងមុន',
  'case.next': 'គម្រោងបន្ទាប់',
  'case.ctaTitle': 'កំពុងបង្កើតអ្វីស្រដៀងគ្នានេះមែនទេ?',
  'case.ctaBody': 'ខ្ញុំត្រៀមខ្លួនសម្រាប់ការងារ Full-Stack និង Frontend ការងារ freelance និងការសហការ។',
  'case.englishOnly': 'ការពិពណ៌នាលម្អិតអំពីគម្រោង សរសេរជាភាសាអង់គ្លេស។',

  'error.label': 'កំហុស {code}',
  'error.notFoundTitle': 'រកមិនឃើញទំព័រនេះទេ',
  'error.notFoundBody': 'ទំព័រដែលអ្នកកំពុងស្វែងរក ត្រូវបានផ្លាស់ទី ឬមិនធ្លាប់មាន។',
  'error.genericTitle': 'មានបញ្ហាកើតឡើង',
  'error.genericBody': 'មានកំហុសដែលមិនបានរំពឹងទុក។ សូមព្យាយាមម្ដងទៀត។',
  'error.back': 'ត្រឡប់ទៅទំព័រដើម',
}
