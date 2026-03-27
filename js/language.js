// Language translations
const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'About Us',
        'nav.products': 'Products',
        'nav.process': 'Our Process',
        'nav.contact': 'Contact',
        'nav.order': 'Order Now',
        
        // Home page
        'home.title': 'Wawi Milk Production',
        'home.description': 'Trusted producer and distributor of high-quality dairy products in Bahir Dar. Experience the taste of tradition with our authentic dairy products—made with care for families, restaurants, and food lovers across Ethiopia.',
        'home.cta': 'Order in bulk? Contact us.',
        'home.viewProducts': 'View Products',
        'home.orderNow': 'Order Now',
        'home.contactUs': 'Contact Us',
        'home.bestProducts': 'Our Best Products',
        'home.viewAllProducts': 'View All Products',
        
        // Products page
        'products.title': 'Our Products',
        'products.intro': 'Browse our carefully curated selection of quality products.',
        'products.milk': 'Fresh Milk',
        'products.milk.desc': 'High-quality fresh milk produced daily with care and hygiene.',
        'products.yogurt': 'Traditional Yogurt',
        'products.yogurt.desc': 'Authentic Ethiopian yogurt made with traditional methods.',
        'products.strawberry': 'Strawberry Yogurt',
        'products.strawberry.desc': 'Delicious yogurt with natural strawberry flavor.',
        'products.cheese': 'Fresh Cheese',
        'products.cheese.desc': 'Premium quality cheese made from the finest ingredients.',
        'products.mozzarella': 'Mozzarella Cheese',
        'products.mozzarella.desc': 'Soft and creamy mozzarella cheese perfect for any dish.',
        'products.orderBtn': 'Order Now',
        
        // About page
        'about.title': 'About Us',
        'about.intro': 'We are dedicated to producing the finest dairy products and serving our customers with excellence.',
        'about.story': 'Our Story',
        'about.story.text': 'Founded in 2020 in Bahir Dar, Wawi Milk Production has grown from a small dairy startup to a trusted name in Ethiopia\'s dairy industry. We specialize in producing fresh milk, traditional yogurt, and quality cheese products using time-honored methods combined with modern hygiene standards.',
        'about.mission': 'Our Mission',
        'about.mission.text': 'To deliver fresh, nutritious dairy products that bring the authentic taste of Ethiopian tradition to families, restaurants, and businesses while maintaining the highest standards of quality and food safety.',
        'about.values': 'Our Values',
        'about.value1': 'Fresh, quality dairy products every day',
        'about.value2': 'Traditional methods with modern hygiene',
        'about.value3': 'Supporting local farmers and communities',
        'about.value4': 'Sustainable and ethical dairy production',
        
        // Process page
        'process.title': 'Our Production Process',
        'process.intro': 'Discover how we create our high-quality dairy products with care and tradition.',
        'process.step1': 'Sourcing Quality Ingredients',
        'process.step1.desc': 'We source fresh, pure milk directly from trusted local farmers around Bahir Dar. Every batch of raw milk is carefully inspected to meet our strict quality standards before entering production.',
        'process.step2': 'Quality Preparation',
        'process.step2.desc': 'Raw milk is filtered, tested, and prepared under strict hygienic conditions. Our team ensures the milk is at the right temperature and composition before moving to the next stage.',
        'process.step3': 'Quality Control',
        'process.step3.desc': 'Every batch is tested for taste, texture, and nutritional value. Our quality control team checks each product at multiple stages to guarantee consistency and safety in every unit we produce.',
        'process.step4': 'Hygienic Processing',
        'process.step4.desc': 'Our production facility follows strict food safety protocols. All equipment is regularly sanitized and staff follow hygiene guidelines to ensure every product is clean, safe, and ready for consumption.',
        'process.step5': 'Packaging & Storage',
        'process.step5.desc': 'Finished products are sealed in food-grade packaging to lock in freshness. They are stored at controlled temperatures to preserve quality until they reach our customers\' hands.',
        'process.step6': 'Distribution',
        'process.step6.desc': 'We deliver our dairy products fresh to homes, restaurants, and businesses across Bahir Dar and beyond. Our delivery process is fast and reliable to ensure products arrive in perfect condition.',
        'process.commitment': 'Our Commitment to Excellence',
        'process.commitment.text1': 'At Wawi Milk Production, quality is not just a step in our process — it is the foundation of everything we do. From the farm to your table, we ensure every product reflects our dedication to freshness, safety, and authentic Ethiopian dairy tradition.',
        'process.commitment.text2': 'We proudly support local farmers, invest in clean production practices, and continuously improve our methods to bring you the best dairy products in Bahir Dar.',
        
        // Contact page
        'contact.title': 'Contact Us',
        'contact.intro': 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
        'contact.form.title': 'Get In Touch',
        'contact.form.name': 'Name',
        'contact.form.email': 'Email',
        'contact.form.message': 'Message',
        'contact.form.submit': 'Send Message',
        'contact.info.title': 'Contact Information',
        'contact.info.address': 'Address',
        'contact.info.address.text': '123 Business Street<br>City, State 12345',
        'contact.info.phone': 'Phone',
        'contact.info.phone.text': '(555) 123-4567',
        'contact.info.email': 'Email',
        'contact.info.email.text': 'embetwawi@gmail.com',
        'contact.info.hours': 'Business Hours',
        'contact.info.hours.text': 'Monday - Friday: 9:00 AM - 6:00 PM<br>Saturday: 10:00 AM - 4:00 PM<br>Sunday: Closed',
        
        // Order page
        'order.title': 'Place Your Order',
        'order.intro': 'Fill out the form below to complete your purchase.',
        'order.form.name': 'Full Name',
        'order.form.email': 'Email',
        'order.form.product': 'Product',
        'order.form.quantity': 'Quantity',
        'order.form.address': 'Shipping Address',
        'order.form.submit': 'Place Order',
        'order.success': '✓ Opening your email client... Please send the email to complete your order.',
        
        // Footer
        'footer.rights': '© 2026 Wawi Milk Production. All rights reserved.',
        'footer.description': 'Trusted producer of high-quality dairy products in Bahir Dar, Ethiopia.',
        'footer.quickLinks': 'Quick Links',
        'footer.contactTitle': 'Contact Us'
    },
    am: {
        // Navigation
        'nav.home': 'መነሻ',
        'nav.about': 'ስለ እኛ',
        'nav.products': 'ምርቶች',
        'nav.process': 'የምርት ሂደት',
        'nav.contact': 'አግኙን',
        'nav.order': 'አሁን ይዘዙ',
        
        // Home page
        'home.title': 'ዋዊ ወተት ምርት',
        'home.description': 'በባህር ዳር ከፍተኛ ጥራት ያለው የወተት ምርቶችን አምራች እና አከፋፋይ። ለቤተሰቦች፣ ለምግብ ቤቶች እና በኢትዮጵያ ውስጥ ላሉ የምግብ ወዳጆች በጥንቃቄ የተሰሩ እውነተኛ የወተት ምርቶቻችንን ይለማመዱ።',
        'home.cta': 'በጅምላ ይዘዙ? ያግኙን።',
        'home.viewProducts': 'ምርቶችን ይመልከቱ',
        'home.orderNow': 'አሁን ይዘዙ',
        'home.contactUs': 'ያግኙን',
        'home.bestProducts': 'የእኛ ምርጥ ምርቶች',
        'home.viewAllProducts': 'ሁሉንም ምርቶች ይመልከቱ',
        
        // Products page
        'products.title': 'የእኛ ምርቶች',
        'products.intro': 'በጥንቃቄ የተመረጡ ጥራት ያላቸውን ምርቶቻችንን ይመልከቱ።',
        'products.milk': 'ትኩስ ወተት',
        'products.milk.desc': 'በየቀኑ በጥንቃቄ እና በንፅህና የሚመረት ከፍተኛ ጥራት ያለው ትኩስ ወተት።',
        'products.yogurt': 'ባህላዊ እርጎ',
        'products.yogurt.desc': 'በባህላዊ ዘዴዎች የተሰራ እውነተኛ የኢትዮጵያ እርጎ።',
        'products.strawberry': 'የስትሮቤሪ እርጎ',
        'products.strawberry.desc': 'በተፈጥሮ የስትሮቤሪ ጣዕም ጣፋጭ እርጎ።',
        'products.cheese': 'ትኩስ አይብ',
        'products.cheese.desc': 'ከምርጥ ንጥረ ነገሮች የተሰራ ከፍተኛ ጥራት ያለው አይብ።',
        'products.mozzarella': 'ሞዛሬላ አይብ',
        'products.mozzarella.desc': 'ለማንኛውም ምግብ ተስማሚ ለስላሳ እና ክሬም ሞዛሬላ አይብ።',
        'products.orderBtn': 'አሁን ይዘዙ',
        
        // About page
        'about.title': 'ስለ እኛ',
        'about.intro': 'ምርጥ የወተት ምርቶችን ለማምረት እና ደንበኞቻችንን በላቀ ሁኔታ ለማገልገል ቁርጠኞች ነን።',
        'about.story': 'የእኛ ታሪክ',
        'about.story.text': 'በ2020 በባህር ዳር የተመሰረተው ዋዊ ወተት ምርት ከትንሽ የወተት ጅምር ወደ በኢትዮጵያ የወተት ኢንዱስትሪ ውስጥ የታመነ ስም አድጓል። ትኩስ ወተት፣ ባህላዊ እርጎ እና ጥራት ያለው የአይብ ምርቶችን በጊዜ የተከበሩ ዘዴዎችን ከዘመናዊ የንፅህና ደረጃዎች ጋር በማጣመር እናመርታለን።',
        'about.mission': 'የእኛ ተልዕኮ',
        'about.mission.text': 'ትኩስ፣ ተመጣጣኝ የወተት ምርቶችን ማቅረብ የኢትዮጵያን ባህላዊ ጣዕም ለቤተሰቦች፣ ለምግብ ቤቶች እና ለንግድ ድርጅቶች በማምጣት ከፍተኛ የጥራት እና የምግብ ደህንነት ደረጃዎችን መጠበቅ።',
        'about.values': 'የእኛ እሴቶች',
        'about.value1': 'በየቀኑ ትኩስ፣ ጥራት ያላቸው የወተት ምርቶች',
        'about.value2': 'ባህላዊ ዘዴዎች ከዘመናዊ ንፅህና ጋር',
        'about.value3': 'የአካባቢ ገበሬዎችን እና ማህበረሰቦችን መደገፍ',
        'about.value4': 'ዘላቂ እና ስነምግባራዊ የወተት ምርት',
        
        // Process page
        'process.title': 'የእኛ የምርት ሂደት',
        'process.intro': 'ከፍተኛ ጥራት ያላቸውን የወተት ምርቶቻችንን በጥንቃቄ እና በባህል እንዴት እንደምንፈጥር ይወቁ።',
        'process.step1': 'ጥራት ያላቸውን ንጥረ ነገሮች መምረጥ',
        'process.step1.desc': 'ትኩስ እና ንፁህ ወተት በቀጥታ ከባህር ዳር አካባቢ ከታመኑ የአካባቢ ገበሬዎች እናሰባስባለን። እያንዳንዱ የጥሬ ወተት ምርት ወደ ምርት ከመግባቱ በፊት ጥብቅ የጥራት ደረጃዎቻችንን ለማሟላት በጥንቃቄ ይፈተሻል።',
        'process.step2': 'ጥራት ያለው ዝግጅት',
        'process.step2.desc': 'ጥሬ ወተት በጥብቅ ንፅህናዊ ሁኔታዎች ውስጥ ይጣራል፣ ይፈተሻል እና ይዘጋጃል። ቡድናችን ወተቱ ወደ ቀጣዩ ደረጃ ከመሄዱ በፊት ትክክለኛ የሙቀት መጠን እና ስብጥር ላይ መሆኑን ያረጋግጣል።',
        'process.step3': 'የጥራት ቁጥጥር',
        'process.step3.desc': 'እያንዳንዱ ምርት ለጣዕም፣ ለሸካራነት እና ለተመጣጠነ ምግብ እሴት ይፈተሻል። የጥራት ቁጥጥር ቡድናችን እያንዳንዱን ምርት በብዙ ደረጃዎች ይፈትሻል።',
        'process.step4': 'ንፅህናዊ ሂደት',
        'process.step4.desc': 'የምርት ቦታችን ጥብቅ የምግብ ደህንነት ፕሮቶኮሎችን ይከተላል። ሁሉም መሳሪያዎች በየጊዜው ይጸዳሉ እና ሰራተኞች የንፅህና መመሪያዎችን ይከተላሉ።',
        'process.step5': 'ማሸግ እና ማከማቻ',
        'process.step5.desc': 'የተጠናቀቁ ምርቶች ትኩስነትን ለመጠበቅ በምግብ ደረጃ ማሸጊያ ውስጥ ይታሸጋሉ። ወደ ደንበኞቻችን እጅ እስኪደርሱ ድረስ ጥራቱን ለመጠበቅ በቁጥጥር ስር ባለ የሙቀት መጠን ይቀመጣሉ።',
        'process.step6': 'ስርጭት',
        'process.step6.desc': 'የወተት ምርቶቻችንን ትኩስ ሆነው ወደ ቤቶች፣ ምግብ ቤቶች እና በባህር ዳር እና ከዚያ ባሻገር ላሉ ንግድ ድርጅቶች እናደርሳለን። የማድረሻ ሂደታችን ምርቶቹ ፍጹም ሁኔታ ላይ እንዲደርሱ ፈጣን እና አስተማማኝ ነው።',
        'process.commitment': 'ለምርጥነት ቁርጠኝነታችን',
        'process.commitment.text1': 'በዋዊ ወተት ምርት፣ ጥራት በሂደታችን ውስጥ አንድ እርምጃ ብቻ አይደለም — የምናደርገው ሁሉ መሰረት ነው። ከእርሻ እስከ ጠረጴዛዎ፣ እያንዳንዱ ምርት ለትኩስነት፣ ለደህንነት እና ለእውነተኛ የኢትዮጵያ የወተት ባህል ያለንን献身ነት እንደሚያንፀባርቅ እናረጋግጣለን።',
        'process.commitment.text2': 'የአካባቢ ገበሬዎችን በኩራት እንደግፋለን፣ ንፁህ የምርት ልምዶችን ውስጥ ኢንቨስት እናደርጋለን እና ምርጥ የወተት ምርቶችን ለማምጣት ዘዴዎቻችንን ያለማቋረጥ እናሻሽላለን።',
        
        // Contact page
        'contact.title': 'ያግኙን',
        'contact.intro': 'ከእርስዎ መስማት እንፈልጋለን። መልእክት ይላኩልን በተቻለ ፍጥነት እንመልሳለን።',
        'contact.form.title': 'ያግኙን',
        'contact.form.name': 'ስም',
        'contact.form.email': 'ኢሜይል',
        'contact.form.message': 'መልእክት',
        'contact.form.submit': 'መልእክት ላክ',
        'contact.info.title': 'የመገኛ መረጃ',
        'contact.info.address': 'አድራሻ',
        'contact.info.address.text': '123 የንግድ ጎዳና<br>ከተማ፣ ክልል 12345',
        'contact.info.phone': 'ስልክ',
        'contact.info.phone.text': '(555) 123-4567',
        'contact.info.email': 'ኢሜይል',
        'contact.info.email.text': 'embetwawi@gmail.com',
        'contact.info.hours': 'የስራ ሰዓት',
        'contact.info.hours.text': 'ሰኞ - አርብ: 9:00 ጠዋት - 6:00 ምሽት<br>ቅዳሜ: 10:00 ጠዋት - 4:00 ከሰዓት<br>እሁድ: ዝግ',
        
        // Order page
        'order.title': 'ትዕዛዝዎን ያስቀምጡ',
        'order.intro': 'ግዢዎን ለማጠናቀቅ ከዚህ በታች ያለውን ቅጽ ይሙሉ።',
        'order.form.name': 'ሙሉ ስም',
        'order.form.email': 'ኢሜይል',
        'order.form.product': 'ምርት',
        'order.form.quantity': 'ብዛት',
        'order.form.address': 'የማድረሻ አድራሻ',
        'order.form.submit': 'ትዕዛዝ ያስቀምጡ',
        
        // Footer
        'footer.rights': '© 2026 ዋዊ ወተት ምርት። ሁሉም መብቶች የተጠበቁ ናቸው።',
        'footer.description': 'በባህር ዳር፣ ኢትዮጵያ ከፍተኛ ጥራት ያለው የወተት ምርቶች አምራች።',
        'footer.quickLinks': 'ፈጣን አገናኞች',
        'footer.contactTitle': 'ያግኙን'
    }
};

// Get current language from localStorage or default to English
let currentLang = localStorage.getItem('language') || 'en';

// Function to change language
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    updatePageContent();
    updateLanguageButtons();
}

// Function to update page content
function updatePageContent() {
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
}

// Function to update language button states
function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updatePageContent();
    updateLanguageButtons();
    
    // Add click handlers to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            changeLanguage(this.getAttribute('data-lang'));
        });
    });
});
