import { ref } from 'vue';

const messages = {
    en: {
        // inside messages.en
        'nav.home': 'Home',
        'nav.documents': 'Documents',
        'nav.api': 'API',

        'home.status.checking': 'Checking the server',
        'home.status.ok': 'Server is online',
        'home.status.down': 'Server is not reachable',

        'home.lead': 'Read Khmer ID cards and passports from a photo. Get the text, structured fields, and the exact location of every line.',
        'home.cta': 'Get started free',
        'home.result': 'Result',
        'home.ready': 'OCR ready',
        'home.field.id': 'ID number',
        'home.field.conf': 'Confidence',

        'home.stat.tools': 'Document tools',
        'home.stat.endpoints': 'API endpoints',
        'home.stat.server': 'Live server status',

        'home.tools.title': 'What it reads',
        'home.tools.subtitle': 'Supported documents and extraction tools',
        'home.tools.unit': 'tools',

        'home.api.title': 'API',
        'home.api.subtitle': 'Simple endpoints. Get a token and start reading documents.',
        'home.ep.id': 'Read an ID card',
        'home.ep.passport': 'Read a passport',
        'home.ep.face': 'Compare two faces',
        'home.ep.health': 'Check the server',
        'home.curl': 'cURL example',
        'home.copy': 'Copy',
        'home.copied': 'Copied',

        'home.final.title': 'Ready to read your first document?',
        'home.final.text': 'Create a free account and send your first image in minutes.',
        'login.title': 'Welcome back',
        'login.subtitle': 'Sign in to scan documents',
        'login.preview': 'Document preview',
        'login.visual': 'Photograph a document. Get the text back, line by line.',
        'login.submit': 'Sign in',
        'login.remember': 'Stay signed in',
        'login.missing': 'Enter your email and password.',
        'login.failed': 'Login failed.',
        'login.noAccount': 'No account?',
        'login.register': 'Create an account',

        'register.title': 'Create account',
        'register.subtitle': 'Sign up to start scanning documents',
        'register.preview': 'Getting started',
        'register.visual': 'Upload an image and get the text back quickly.',
        'register.submit': 'Create account',
        'register.fillAll': 'Fill in every field.',
        'register.short': 'Password must be at least 8 characters.',
        'register.mismatch': 'Passwords do not match.',
        'register.failed': 'Registration failed.',
        'register.have': 'Already registered?',
        'register.step1.title': 'Create an account',
        'register.step1.text': 'Sign up with your name and email.',
        'register.step2.title': 'Sign in',
        'register.step2.text': 'The API returns a short-lived access token.',
        'register.step3.title': 'Send the image',
        'register.step3.text': 'Post the photo with the token in the header.',

        'field.name': 'Name',
        'field.email': 'Email',
        'field.password': 'Password',
        'field.confirm': 'Confirm password',
        'field.namePh': 'Your name',
        'field.passwordNew': 'At least 8 characters',
        'field.confirmPh': 'Repeat your password',
        'field.show': 'Show',
        'field.hide': 'Hide',

        'nav.new': 'New here?',
        'nav.signin': 'Sign in',
        'nav.signup': 'Create account',
    },
    km: {
        // inside messages.km
        'nav.home': 'ទំព័រដើម',
        'nav.documents': 'ឯកសារ',
        'nav.api': 'API',

        'home.status.checking': 'កំពុងពិនិត្យម៉ាស៊ីនបម្រើ',
        'home.status.ok': 'ម៉ាស៊ីនបម្រើកំពុងដំណើរការ',
        'home.status.down': 'មិនអាចភ្ជាប់ទៅម៉ាស៊ីនបម្រើបានទេ',

        'home.lead': 'អានអត្តសញ្ញាណប័ណ្ណ និងលិខិតឆ្លងដែនខ្មែរពីរូបថត។ ទទួលបានអត្ថបទ ទិន្នន័យតាមប្រអប់ និងទីតាំងពិតប្រាកដនៃគ្រប់បន្ទាត់។',
        'home.cta': 'ចាប់ផ្តើមដោយឥតគិតថ្លៃ',
        'home.result': 'លទ្ធផល',
        'home.ready': 'OCR រួចរាល់',
        'home.field.id': 'លេខអត្តសញ្ញាណ',
        'home.field.conf': 'ភាពជឿជាក់',

        'home.stat.tools': 'ឧបករណ៍ឯកសារ',
        'home.stat.endpoints': 'ចំណុចប្រទាក់ API',
        'home.stat.server': 'ស្ថានភាពម៉ាស៊ីនបម្រើ',

        'home.tools.title': 'អ្វីដែលវាអាន',
        'home.tools.subtitle': 'ឯកសារ និងឧបករណ៍ទាញយកទិន្នន័យដែលគាំទ្រ',
        'home.tools.unit': 'ឧបករណ៍',

        'home.api.title': 'API',
        'home.api.subtitle': 'ចំណុចប្រទាក់សាមញ្ញ។ យក token ហើយចាប់ផ្តើមអានឯកសារ។',
        'home.ep.id': 'អានអត្តសញ្ញាណប័ណ្ណ',
        'home.ep.passport': 'អានលិខិតឆ្លងដែន',
        'home.ep.face': 'ប្រៀបធៀបមុខពីរ',
        'home.ep.health': 'ពិនិត្យម៉ាស៊ីនបម្រើ',
        'home.curl': 'ឧទាហរណ៍ cURL',
        'home.copy': 'ចម្លង',
        'home.copied': 'បានចម្លង',

        'home.final.title': 'ត្រៀមអានឯកសារដំបូងរបស់អ្នកហើយឬនៅ?',
        'home.final.text': 'បង្កើតគណនីឥតគិតថ្លៃ ហើយផ្ញើរូបភាពដំបូងរបស់អ្នកក្នុងរយៈពេលប៉ុន្មាននាទី។',

        'login.title': 'សូមស្វាគមន៍មកវិញ',
        'login.subtitle': 'ចូលគណនីដើម្បីស្កេនឯកសាររបស់អ្នក។',
        'login.preview': 'ការមើលឯកសារជាមុន',
        'login.visual': 'ថតឯកសារ ហើយទទួលបានអត្ថបទមកវិញម្តងមួយបន្ទាត់។',
        'login.submit': 'ចូលគណនី',
        'login.remember': 'ចងចាំខ្ញុំនៅលើឧបករណ៍នេះ',
        'login.missing': 'សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់របស់អ្នក។',
        'login.failed': 'ចូលគណនីមិនបានសម្រេច។',
        'login.noAccount': 'មិនទាន់មានគណនី?',
        'login.register': 'បង្កើតគណនី',

        'register.title': 'បង្កើតគណនី',
        'register.subtitle': 'ចុះឈ្មោះដើម្បីចាប់ផ្តើមស្កេនឯកសារ',
        'register.preview': 'ការចាប់ផ្តើម',
        'register.visual': 'បញ្ចូលរូបភាព ហើយទទួលបានអត្ថបទមកវិញយ៉ាងឆាប់រហ័ស។',
        'register.submit': 'បង្កើតគណនី',
        'register.fillAll': 'សូមបំពេញគ្រប់ប្រអប់។',
        'register.short': 'ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ ៨ តួអក្សរ។',
        'register.mismatch': 'ពាក្យសម្ងាត់មិនត្រូវគ្នា។',
        'register.failed': 'ការចុះឈ្មោះមិនបានសម្រេច។',
        'register.have': 'មានគណនីរួចហើយ?',
        'register.step1.title': 'បង្កើតគណនី',
        'register.step1.text': 'ចុះឈ្មោះដោយប្រើឈ្មោះ និងអ៊ីមែលរបស់អ្នក។',
        'register.step2.title': 'ចូលគណនី',
        'register.step2.text': 'API ផ្តល់ token ចូលប្រើដែលមានអាយុកាលខ្លី។',
        'register.step3.title': 'ផ្ញើរូបភាព',
        'register.step3.text': 'ផ្ញើរូបថតជាមួយ token នៅក្នុង header។',

        'field.name': 'ឈ្មោះ',
        'field.email': 'អ៊ីមែល',
        'field.password': 'ពាក្យសម្ងាត់',
        'field.confirm': 'បញ្ជាក់ពាក្យសម្ងាត់',
        'field.namePh': 'ឈ្មោះរបស់អ្នក',
        'field.passwordNew': 'យ៉ាងហោចណាស់ ៨ តួអក្សរ',
        'field.confirmPh': 'វាយពាក្យសម្ងាត់ម្តងទៀត',
        'field.show': 'បង្ហាញ',
        'field.hide': 'លាក់',

        'nav.new': 'ថ្មីនៅទីនេះ?',
        'nav.signin': 'ចូលគណនី',
        'nav.signup': 'បង្កើតគណនី',
    },
};

function initialLocale() {
    const saved = localStorage.getItem('locale');
    if (saved === 'en' || saved === 'km') return saved;
    return navigator.language.startsWith('km') ? 'km' : 'en';
}

// shared by every component: changing it re-renders all text that calls t()
export const locale = ref(initialLocale());
document.documentElement.lang = locale.value;

export function setLocale(code) {
    locale.value = code === 'km' ? 'km' : 'en';
    localStorage.setItem('locale', locale.value);
    document.documentElement.lang = locale.value;
}

export function t(key) {
    return messages[locale.value]?.[key] ?? messages.en[key] ?? key;
}

export function useI18n() {
    return { t, locale, setLocale };
}