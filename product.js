// product.js
let lenis; // تعریف متغیر به صورت سراسری

const productsData = [
    {
        id: 1,
        title: "کود اکوسول (EKOSOL)",
        category: "fertilizer",
        image: "image/ekosol.png",
        badge: "05-03-20",
        description: "نیترات پتاسیم آلی جهت افزایش سایز، طعم و رنگ میوه.",
        fullDescription: `
        <strong>اکوسول</strong><br>
        اکوسول نوعی نیترات پتاسیم با ساختار آلی است که با تحریک مکانیزم‌های ویژه در گیاه باعث آزادسازی رنگدانه‌ها و در نتیجه افزایش کیفیت رنگ، طعم و سایز میوه می‌شود. آزمایش‌های میدانی انجام شده روی اکوسول بهترین نتایج در افزایش سایز و کیفیت میوه‌های گلخانه‌ای به‌ویژه در گوجه‌فرنگی را نشان داده. در سایزگیری میوه‌هایی مانند هلو و شلیل بی‌نظیر عمل کرده و در سایزگیری و رنگ‌گیری میوه گیلاس عالی عمل نموده است.<br>
        وجود اسیدهای آلی و ترکیبات پلی‌ساکاریدی در این کود باعث افزایش مقاومت گیاه در برابر تنش‌های محیطی و غیرمحیطی می‌گردد.<br><br>
        <strong>مزایا:</strong><br>
        • رشد و رسیدگی میوه‌ها<br>
        • افزایش کیفیت، طعم و رنگ میوه‌ها<br>
        • افزایش قابلیت ماندگاری و انبارداری<br>
        • افزایش درصد روغن در زیتون و دانه‌های روغنی<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        ماده آلی: ۳۰٪<br>
        کربن آلی: ۱۵٪<br>
        نیتروژن نیتراتی: ۵٪<br>
        فسفر محلول: ۳٪<br>
        پتاسیم محلول: ۲۰٪<br>
        حداکثر کلر: ۰.۷٪
        `
    },
    {
        id: 2,
        title: "آنیمکس (ANIMAX)",
        category: "fertilizer",
        image: "image/animax.png",
        badge: "ضد تنش",
        description: "اسید آمینه آنزیمی با منشاء حیوانی جهت مقابله با تنش‌ها.",
        fullDescription: `
        <strong>آنیمکس</strong><br>
        اسید آمینه آنیمکس عصاره سیتوپلاسمی از مواد با منشاء حیوانی بوده که با روش هیدرولیز آنزیمی و شیوه ی تیمار حرارتی استخراج شده است. این محصول غنی از اسیدهای آمینه آزاد (لیزین، ترئونین، آلانین، پرولین، اسید گلوتامیک، لوسین، اسید آسپارتیک، والین و غیره) و انواع ویتامین‌ها می‌باشد.<br><br>
        <strong>مزایا:</strong><br>
        • مقاومت گیاهان را در برابر شرایط تنش ناشی از عوامل غیرزیستی و مصرف نادرست سموم و کودها را افزایش می‌دهد.<br>
        • جذب و انتقال سریعتر از طریق برگ و ریشه در گیاهان دارد.<br>
        • بدلیل دارا بودن اسید آمینه‌های آزاد به فرم L و پپتیدهای زنجیره کوتاه، باعث افزایش رشد زایشی و رویشی می‌شود.<br>
        • افزایش کیفیت (رنگ، طعم، اندازه، شکل، ماندگاری) و عملکرد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        ماده آلی: ۲۵٪<br>
        کربن آلی: ۱۵٪<br>
        نیتروژن آلی: ۳٪<br>
        اسید آمینه آزاد: ۲۰٪<br>
        پتاسیم محلول: ۱۵٪
        `
    },
    {
        id: 3,
        title: "یورو فول ۴۲ (EUROFULL 42)",
        category: "fertilizer",
        image: "image/eurofull_42.png",
        badge: "محرک رشد",
        description: "محرک زیستی حاوی هورمون‌های ریشه‌زایی و اسیدهای آلی.",
        fullDescription: `
        <strong>یورو فول ۴۲</strong><br>
        یوروفول محرک زیستی است که علاوه بر دارا بودن هورمون‌های ریشه‌زایی از خانواده اکسین، سرشار از انواع اسیدهای آلی محرک‌های رشد، اسیدهای آمینه و ویتامین‌هاست که می‌تواند قابلیت جذب مواد غذایی در اطراف ریشه را افزایش داده و موجب توسعه ریشه‌ها شود. وجود زنجیره‌های کربنی متصل به گروه کربوکسیلی باعث افزایش توان کلات‌کنندگی عناصر غذایی توسط یوروفول می‌شود.<br><br>
        <strong>ویژگی‌ها:</strong><br>
        • یوروفول بدلیل فرمولاسیون ویژه، سبب ریکاوری موفق گیاهان پس از تنش‌های زیستی و غیرزیستی شده و در رفع انسداد آوندی درختان بسیار موفق عمل می‌کند.<br>
        • وجود ترکیبات ذکر شده در کنار هورمون‌های ریشه‌زایی، استفاده از یوروفول به جهت استقرار هرچه بهتر گیاهان نشایی در مرحله انتقال نشاء را کارآمد می‌کند.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        ماده آلی: ۴۲٪<br>
        کربن آلی: ۱۵٪<br>
        نیتروژن کل: ۳٪<br>
        پتاسیم محلول: ۷٪<br>
        + تنظیم کننده‌های رشد گیاهی (PGRs)
        `
    },
    {
        id: 4,
        title: "فولیامل کلسی‌بور (FOLIAMEL CALSIBOR)",
        category: "fertilizer",
        image: "image/foliamel_calsibor.png",
        badge: "Ca + B",
        description: "ترکیب تخصصی کلسیم و بُر جهت افزایش استحکام و کیفیت میوه.",
        fullDescription: `
        <strong>فولیامل کلسی‌بور</strong><br>
        یون کلسیم (Ca2+) در ساخت دیواره سلولی، انتقال کربوهیدرات‌ها، متابولیسم نیتروژن و... نقش دارد. در بسیاری از مطالعات تاثیر مثبت وجود یون بُر روی افزایش کارایی کلسیم به اثبات رسیده است و بُر بعنوان یک حامل در کنار کلسیم سبب افزایش جذب کلسیم شده، به همین دلیل فولیامل کلسی‌بور در کنار درصد بالای کلسیم حاوی مقدار اندکی بُر می‌باشد تا کارایی استفاده از کلسیم در بالاترین سطح ممکن باشد.<br><br>
        <strong>مزایا:</strong><br>
        • استحکام دیواره سلولی و بافت میوه.<br>
        • جلوگیری از لکه تلخ و عوارض فیزیولوژیک کمبود کلسیم.<br>
        • استفاده در فروت‌ست مزایای بی‌شماری دارد زیرا کلسیم نیز در رشد لوله گرده و گرده‌افشانی موفق همانند عنصر بُر بسیار ضروری می‌باشد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        کلسیم محلول (CaO): ۱۴٪<br>
        بُر محلول (B): ۰.۱۷٪
        `
    },
    {
        id: 5,
        title: "فولیامل بُر (FOLIAMEL BOR)",
        category: "fertilizer",
        image: "image/foliamel_bor.png",
        badge: "10% Boron",
        description: "بُر اتانول آمین ۱۰٪ جهت تلقیح بهتر و جلوگیری از پوکی.",
        fullDescription: `
        <strong>فولیامل بُر</strong><br>
        فولیامل بُر، ترکیب کودی حاوی ۱۰ درصد بُر کمپلکس شده با اتانول آمین می‌باشد که این کمپلکس، باعث پایداری بُر در شرایط نامطلوب خاک شده و آن را به‌راحتی در اختیار گیاه قرار می‌دهد.<br>
        عنصر بُر در pH بالای خاک تثبیت شده و در خاک‌های اسیدی آبشویی می‌شود در نتیجه نیازمند یک ترکیب قوی مانند اتانول آمین در کلات‌سازی بُر می‌باشیم تا مانع هدررفت این عنصر ضروری برای گیاه شویم.<br><br>
        <strong>نقش بُر:</strong><br>
        • کمبود عنصر بُر سبب آسیب جدی مریستم انتهایی و نکروزه شدن آن شده و همچنین سبب ایجاد ساقه‌های بزرگ با رشد غیرطبیعی در کرفس (Stem crack) می‌شود.<br>
        • در درختان میوه (پسته، سیب و...) جوانه زنی موفق دانه گرده، رشد لوله گرده و گرده‌افشانی موفق مستلزم عنصر کلیدی بُر بوده و باید در زمان مناسب (قبل از آغاز پروسه گرده افشانی) برای گیاه تامین شود.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        بُر محلول (B): ۱۰٪
        `
    },
    {
        id: 6,
        title: "فولیامل پتاسیم (FOLIAMEL K)",
        category: "fertilizer",
        image: "image/foliamel_k.png",
        badge: "K2O 35%",
        description: "کود مایع پتاس بالا جهت درشت شدن و رنگ‌گیری محصول.",
        fullDescription: `
        <strong>فولیامل پتاسیم</strong><br>
        پتاسیم عنصری است که در بسیاری از فرآیندهای فیزیولوژیک گیاه نقشی حیاتی را ایفا می‌کند. مهم‌ترین نقش‌های پتاسیم در گیاهان شامل: فعال کردن آنزیم‌ها، تنظیمات روزنه‌ای، فتوسنتز، انتقال قندها، و انتقال آب و مواد غذایی است.<br><br>
        <strong>ویژگی‌ها:</strong><br>
        • فولیامل پتاسیم با دارا بودن درصد بالایی از پتاسیم بر پایه کربنات پتاسیم توانایی بالایی در رفع نیاز پتاسیم گیاهان در مراحل فنولوژیکی با تقاضای بالا برای این عنصر (خصوصاً از طریق محلولپاشی) را دارد.<br>
        • کربنات موجود در فرمولاسیون فولیامل K در مجاورت رطوبت تبدیل به دی‌اکسید کربن شده و میزان فتوسنتز گیاه را بالا برده و نقش ویژه‌ای در افزایش عملکرد ایفا می‌نماید.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۳٪<br>
        نیتروژن اوره‌ای: ۳٪<br>
        پتاسیم محلول (K2O): ۳۵٪
        `
    },
    {
        id: 7,
        title: "فولیامل کالنیت (FOLIAMEL CALNIT)",
        category: "fertilizer",
        image: "image/foliamel_calnit.png",
        badge: "Ca + N",
        description: "نیترات کلسیم مایع جهت رفع سریع کمبود کلسیم.",
        fullDescription: `
        <strong>فولیامل کالنیت</strong><br>
        فولیامل کالنیت دارای ۲۲.۵ درصد کلسیم گلایسینات و ۱۴ درصد ازت قابل حل در آب است. کلسیم غیرمتحرک‌ترین عنصر در بین عناصر ضروری درون گیاه است و جذب و انتقال آن به‌صورت غیرفعال هست. کلسیم از طریق ریشه وارد فضای آوند چوبی می‌شود و از طریق سیستم تعرق به‌طرف اندام فوقانی گیاه حرکت می‌کند.<br><br>
        <strong>مزایا:</strong><br>
        • جذب موفقیت‌آمیز کلسیم وابسته به فرمولاسیون قوی این کود می‌باشد تا به‌راحتی وارد فضای بین سلولی شود.<br>
        • کلات گلایسین در این ترکیب باعث القاء باز شدن روزنه‌ها و افزایش جذب کلسیم در گیاهان شده و به‌سرعت نیاز گیاه به کلسیم را برطرف می‌نماید.<br>
        • پیشگیری از علائم کمبود کلسیم شامل نکروزه شدن مناطق مریستمی جوان، سوختگی گلگاه در صیفی‌جات، و لکه تلخی میوه‌ها.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۱۰٪<br>
        نیتروژن نیتراتی: ۹٪<br>
        کلسیم محلول (CaO): ۱۵٪
        `
    },
    {
        id: 8,
        title: "فولیامل اوشن (OCEAN)",
        category: "fertilizer",
        image: "image/ocean.png",
        badge: "Seaweed",
        description: "عصاره جلبک دریایی غنی شده با مواد آلی و هورمون‌های گیاهی.",
        fullDescription: `
        <strong>فولیامل اوشن</strong><br>
        فولیامل اوشن به‌عنوان عصاره جلبک دریایی یک کود طبیعی و ارگانیک است که حاوی سیتوکینین، بتائین، اکسین، جیبرلین، کربوهیدرات‌ها، ویتامین‌ها، آمینو اسیدها و عناصر غذایی متنوع می‌باشد. فولیامل اوشن تولید قندها، پروتئین‌ها و اسیدهای آلی را افزایش می‌دهد که برای رشد گیاه ضروری است.<br><br>
        <strong>ویژگی‌ها:</strong><br>
        • با وجود سیتوکینین در محتوای خود، اثرات فعالیت‌های سلولی و سنتز پروتئین را تشویق می‌کند.<br>
        • این کود باعث افزایش توسعه ریشه و ریشه‌های مویین می‌شود که منجر به رشد سالم‌تر گیاه می‌گردد.<br>
        • فولیامل اوشن با دارا بودن آلژینیک اسید سبب نفوذپذیری بالای غشای سلولی و ورود ترکیبات کوثر همراه به درون گیاه شده و اثرپذیری کود را بالاتر می‌برد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        ماده آلی: ۱۰٪<br>
        اسید آلژینیک: ۰.۵٪<br>
        پتاسیم محلول (K2O): ۴.۵٪<br>
        pH: ۶-۸
        `
    },
    {
        id: 9,
        title: "فولماکس ۴۲ (FULLMAX 42)",
        category: "fertilizer",
        image: "image/fullmax_42.png",
        badge: "اصلاح خاک",
        description: "محرک زیستی سرشار از اسیدهای آلی و آمینه.",
        fullDescription: `
        <strong>فولماکس ۴۲</strong><br>
        فولماکس ۴۲ محرکی زیستی است که سرشار از انواع اسیدهای آلی محرک‌های رشد، اسیدهای آمینه و ویتامین‌هاست که می‌تواند قابلیت جذب مواد غذایی در اطراف ریشه را افزایش داده و موجب توسعه ریشه‌ها شود. وجود زنجیره‌های کربنی متصل به گروه کربوکسیلی باعث افزایش توان کلات‌کنندگی عناصر غذایی توسط فولماکس ۴۲ می‌شود و به این واسطه کارایی جذب عناصر غذایی موجود در خاک را افزایش می‌دهد.<br><br>
        <strong>تفاوت با یوروفول:</strong><br>
        فولماکس ۴۲ بدلیل فرمولاسیون ویژه، سبب ریکاوری موفق گیاهان پس از تنش‌های زیستی و غیرزیستی شده و در رفع انسداد آوندی درختان بسیار موفق عمل می‌کند. ترکیب فولماکس ۴۲ به همراه اسید آمینه آنیمکس، در حاصلخیزی خاک، افزایش عملکرد و کیفیت محصول بسیار شگفت‌انگیز می‌باشد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        ماده آلی: ۴۲٪<br>
        کربن آلی: ۱۵٪<br>
        نیتروژن کل: ۳٪<br>
        پتاسیم محلول: ۷٪
        `
    },
    {
        id: 10,
        title: "رنسانس (RONESANS)",
        category: "fertilizer",
        image: "image/ronesans.png",
        badge: "Organo-Mineral",
        description: "کود کامل مایع حاوی مواد آلی و عناصر میکرو.",
        fullDescription: `
        <strong>رنسانس</strong><br>
        عناصر موجود در رنسانس مانع از کلروز گیاهان زراعی و باغی شده و به کیفیت میوه و سبزیجات می‌افزاید. رنسانس گلدهی و میوه‌دهی گیاه را افزایش داده و به تشکیل پروتئین و فعال نمودن آنزیم‌ها در گیاه کمک می‌نماید. اگر در درختان میوه، محصولات زراعی و یا سبزی و صیفی با ریزبرگی و زردبرگی مواجه هستید، رنسانس بهترین ترکیب برای برطرف نمودن این مشکلات در گیاهان می‌باشد.<br><br>
        <strong>مزایا:</strong><br>
        • افزایش سبزینه برگ‌ها و افزایش غذاسازی.<br>
        • اسیدهای آمینه بدلیل دارا بودن ترکیبات آلی، اسیدهای آمینه و اسیدهای آلی، سبب افزایش مقاومت گیاه در مقابل تنش‌های متفاوت از جمله سرما، گرما، بیماری‌ها و آفات می‌شود.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        ماده آلی: ۲۵٪<br>
        نیتروژن کل: ۱۰٪<br>
        پتاسیم محلول: ۵٪<br>
        + عناصر ریزمغذی (آهن، روی، بور) و اسید آمینه آزاد
        `
    },
    {
        id: 11,
        title: "اکو میکس (ECO-MIX)",
        category: "fertilizer",
        image: "image/eco_mix.png",
        badge: "Micro Elements",
        description: "مخلوط عناصر ریزمغذی کلات شده جهت رفع کمبودها.",
        fullDescription: `
        <strong>اکو میکس</strong><br>
        ترکیب اکومیکس مخلوطی از عناصر ریزمغذی به شکل میکروگرانول بوده که کاملاً قابل حل در آب می‌باشد. درصد ماده آلی کم، قلیایی بودن و شوری خاک‌ها در ایران از عواملی هستند که باعث کمبود عناصر خصوصاً عناصر ریزمغذی در گیاهان می‌شوند.<br><br>
        <strong>کاربرد:</strong><br>
        از آنجا که کاربرد عناصر میکرو سولفاته با توجه به شرایط خاک‌های ایران راندمان جذبی بسیار پایینی دارند، کود اکومیکس با قیمتی مناسب و مقدار مصرف پایین به‌منظور رفع کمبود عناصر ریزمغذی از جمله بُر، روی، آهن و منگنز، در مقاطع مختلف فصل به‌صورت مصرف خاکی (خصوصاً در کوددهی زمستانه) یا کودآبیاری و محلول‌پاشی استفاده می‌شود.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        بُر محلول: ۴٪<br>
        مس محلول: ۰.۵٪<br>
        روی محلول: ۷٪<br>
        آهن محلول: ۴٪<br>
        منگنز محلول: ۴٪<br>
        مولیبدن: ۰.۰۵٪
        `
    },
    {
        id: 12,
        title: "اکو اسید (EKO ASIT)",
        category: "fertilizer",
        image: "image/eko_asit.png",
        badge: "pH Control",
        description: "اصلاح کننده pH آب و خاک همراه با تامین فسفر و ازت.",
        fullDescription: `
        <strong>اکو اسید</strong><br>
        اکو اسید یک ترکیب دو منظوره (اصلاح‌کننده خاک/کود) فرموله شده برای شرایط خاک‌های کشاورزی ایران می‌باشد. درصد بالای فسفر موجود در اکو اسید آن را تبدیل به ترکیبی مناسب برای استفاده در اولین آبیاری فصل در درختان میوه کرده است. اسیدیته پایین و درصد فسفر بالا به تحریک ریشه‌زایی و کاهش غلظت نمک در منطقه ریزوسفر کمک زیادی می‌کند.<br><br>
        <strong>خصوصیات اکواسید:</strong><br>
        • تنظیم pH خاک و مهیا کردن شرایط جذب عناصر غذایی.<br>
        • کاهش شوری خاک.<br>
        • افزایش رشد ریشه‌های مویرگی.<br>
        • رفع انسداد نازل‌ها و قطره‌چکان‌ها در سیستم‌های آبیاری تحت فشار.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۵٪<br>
        فسفر (P2O5): ۲۵٪
        `
    },
    {
        id: 13,
        title: "اکو کی-هیومی‌تک (K-HUMITECH)",
        category: "fertilizer",
        image: "image/eko_k_humitech.png",
        badge: "Humic + Fulvic",
        description: "هیومیک اسید پودری با کیفیت بالا و حلالیت عالی.",
        fullDescription: `
        <strong>اکو کی-هیومی‌تک</strong><br>
        هیومیک پودری اکین تاریم شاخص‌ترین کود غنی شده مواد هیومیکی می‌باشد. اکو کی‌هیومی‌تک حاوی اسید هیومیک تغلیظ یافته بر پایه هیومات و فولوات پتاسیم می‌باشد که از بهترین معادن لئوناردیت دنیا استخراج شده است.<br><br>
        <strong>مزایا:</strong><br>
        • اصلاح ساختمان خاک و بهبود تهویه.<br>
        • افزایش ظرفیت نگهداری آب در خاک.<br>
        • دارای درصد بالایی فولویک و ظرفیت تبادل کاتیونی بسیار بالا جهت کلات‌کنندگی فلزات.<br>
        • این کود کاملاً محلول در آب بوده و عاری از آلاینده‌های فلزی می‌باشد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        کل (هیومیک + فولویک) اسید: ۷۰٪<br>
        ماده آلی کل: ۶۰٪<br>
        پتاسیم محلول: ۶٪
        `
    },
    {
        id: 14,
        title: "اکو کوی بیو-مت (EKO KOY BIO MAT)",
        category: "fertilizer",
        image: "image/eko_koy_bio_mat.png",
        badge: "کود مرغی مایع",
        description: "کود آلی غنی شده (کود مرغی مایع) جهت اصلاح خاک.",
        fullDescription: `
        <strong>اکو کوی بیو-مت</strong><br>
        اسیدیته بالا، شوری و سدیمی بودن خاک‌ها، ماده آلی پایین و فعالیت بیولوژیکی اندک خاک‌ها در اکثر نقاط ایران یکی از مشکلات بزرگ کشاورزی می‌باشد. اکو کوی بیومت یک اصلاح‌کننده ویژه خاک بوده که موجب غنی‌سازی خاک شده و پوکی خاک را بهبود می‌بخشد.<br><br>
        <strong>مزایا:</strong><br>
        • توسعه سیستم ریشه گیاه.<br>
        • افزایش مقاومت گیاهان در برابر تنش سرما.<br>
        • افزایش فعالیت‌های بیولوژیک خاک.<br>
        • برخلاف کودهای مرغی خام، اکوکوی بیومت عاری از هرگونه آلودگی میکروبی، دارای شاخص شوری پایین و درصد ازت متعادل می‌باشد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        ماده آلی: ۳۰٪<br>
        کربن آلی: ۱۰٪<br>
        نیتروژن کل: ۳٪<br>
        پتاسیم محلول: ۳٪
        `
    },
    {
        id: 15,
        title: "اکو تی‌اس (EKOTS)",
        category: "fertilizer",
        image: "image/ekots.png",
        badge: "K2O + SO3",
        description: "تیوسولفات پتاسیم جهت تامین پتاس و کاهش pH.",
        fullDescription: `
        <strong>اکو تی‌اس</strong><br>
        کود مایع اکوتی‌اس، ترکیب تیوسولفات پتاسیم بوده که با پتاسیم و گوگرد غنی شده است. اکوتی‌اس سطح pH خاک را کاهش داده و با آزادسازی عناصر بلوکه شده در خاک آن‌ها را در اختیار گیاه قرار می‌دهد.<br><br>
        <strong>کاربردها:</strong><br>
        • رسیدگی، رنگ‌گیری و سایزگیری میوه.<br>
        • مغز پر کردن در درختانی مانند پسته.<br>
        • اکوتی‌اس با دارا بودن درصد بالایی از این عنصر را برای گیاه فراهم نموده و هم سبب دسترسی سریع گیاه به این عنصر می‌شود.<br>
        • علاوه بر کاهش شرایط نامساعد خاک و برطرف‌سازی نیاز گیاهان به گوگرد، سبب رنگ‌گیری بهتر میوه‌ها می‌شود.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        پتاسیم محلول (K2O): ۲۵٪<br>
        گوگرد محلول (SO3): ۴۲٪
        `
    },
    {
        id: 16,
        title: "فرتیوم ۲۰-۲۰-۲۰ (Fertium)",
        category: "fertilizer",
        image: "image/fertium_20_20_20.png",
        badge: "NPK 20-20-20",
        description: "کود کامل پودری متعادل با حلالیت بالا.",
        fullDescription: `
        <strong>فرتیوم ۲۰-۲۰-۲۰</strong><br>
        فرتیوم ۲۰-۲۰-۲۰ یکی از باکیفیت‌ترین ترکیبات NPK موجود در بازار ایران بوده که با دارا بودن درصد متعادلی از عناصر ماکرو و میکرو به همراه اسیدهای آمینه با منشاء جانوری، اسیدهای آلی و محرک‌های اختصاصی رشد، به‌عنوان یک ترکیب کلیدی در کشاورزی نوین مورد استفاده قرار می‌گیرد.<br>
        با توجه به فرمولاسیون فرتیوم ۲۰-۲۰-۲۰ این ترکیب عمدتاً در شروع رشد رویشی و در مرحله انتقال از رشد رویشی به زایشی در گیاهان مختلف مورد استفاده قرار می‌گیرد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۲۰٪<br>
        فسفر محلول: ۲۰٪<br>
        پتاسیم محلول: ۲۰٪<br>
        + عناصر ریزمغذی کلات شده (روی، آهن، منگنز، مس، بور)
        `
    },
    {
        id: 17,
        title: "فرتیوم ۱۵-۳۰-۱۵ (Fertium)",
        category: "fertilizer",
        image: "image/fertium_15_30_15.png",
        badge: "Starter",
        description: "کود استارتر فسفر بالا جهت ریشه‌زایی و گلدهی.",
        fullDescription: `
        <strong>فرتیوم ۱۵-۳۰-۱۵</strong><br>
        فرتیوم ۱۵-۳۰-۱۵ با دارا بودن درصد بالایی از با کیفیت‌ترین منبع فسفر در کنار نیتروژن و پتاسیم به‌عنوان یک ترکیب ماکرو استارتر و تامین انرژی مورد نیاز گیاهان در مرحله ریشه‌زایی و گلدهی مورد توصیه قرار می‌گیرد.<br>
        همراهی عناصر ماکرو، میکرومغذی‌ها و اسیدهای آمینه با منشاء جانوری فرتیوم ۱۵-۳۰-۱۵ را به یک ترکیب استارتر ارزشمند تبدیل کرده است.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۱۵٪<br>
        فسفر محلول: ۳۰٪<br>
        پتاسیم محلول: ۱۵٪<br>
        + عناصر ریزمغذی
        `
    },
    {
        id: 18,
        title: "فرتیوم ۲۴-۰۸-۱۶ (Fertium)",
        category: "fertilizer",
        image: "image/fertium_16_08_24.png",
        badge: "Potash High",
        description: "کود پتاس بالا جهت مرحله زایشی و کیفیت میوه.",
        fullDescription: `
        <strong>فرتیوم ۲۴-۰۸-۱۶</strong><br>
        فرتیوم ۲۴-۰۸-۱۶ با دارا بودن مقادیر بالای پتاسیم باعث بهبود کیفیت گل و میوه، رنگ بهتر، طعم مطلوب‌تر و افزایش مقاومت میوه‌ها به ترکیدگی و آفات می‌شود. نسبت بیشتر پتاسیم به نیتروژن در کنار درصد مناسبی از فسفر در هم‌افزایی با اسیدهای آمینه مؤثر، گیاه را از رشد رویشی شدید به سمت رشد زایشی (تولید گل و میوه) سوق می‌دهد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۱۶٪<br>
        فسفر محلول: ۸٪<br>
        پتاسیم محلول: ۲۴٪<br>
        + عناصر ریزمغذی
        `
    },
    {
        id: 19,
        title: "ماکزیمم ۲۰-۲۰-۲۰ (MAXIMUM)",
        category: "fertilizer",
        image: "image/maximum_20_20_20.png",
        badge: "Maximum NPK",
        description: "کود کامل با کیفیت و خلوص بالا برای دوره رشد رویشی.",
        fullDescription: `
        <strong>ماکزیمم ۲۰-۲۰-۲۰</strong><br>
        ماکزیمم ۲۰-۲۰-۲۰ با دارا بودن درصد متعادلی از سه عنصر اصلی در کنار عناصر میکرو کامل کلات شده و افزودنی‌های ویژه ترکیبی مناسب جهت استفاده در ابتدای فصل و در طول دوره زایشی است.<br>
        حلالیت بسیار بالا و کیفیت بی‌نظیر مواد اولیه ماکزیمم را به یک محصول بی‌رقیب تبدیل کرده است.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۲۰٪<br>
        فسفر محلول: ۲۰٪<br>
        پتاسیم محلول: ۲۰٪<br>
        + عناصر ریزمغذی
        `
    },
    {
        id: 20,
        title: "ماکزیمم ۱۰-۵۲-۱۰ (MAXIMUM)",
        category: "fertilizer",
        image: "image/maximum_10_52_10.png",
        badge: "High Phosphorus",
        description: "کود فسفر بالا (۱۰-۵۲-۱۰) برای توسعه ریشه و استارت قوی.",
        fullDescription: `
        <strong>ماکزیمم ۱۰-۵۲-۱۰</strong><br>
        ماکزیمم ۱۰-۵۲-۱۰ به‌عنوان یک استارتر قدرتمند با کیفیت کیفیت ممکن به بازار عرضه شده است. کیفیت بی‌نظیر مواد اولیه و افزودنی‌های منحصر به‌فرد در این ترکیب آن را جهت استفاده در دوره ریشه‌زایی و استقرار نشاء و تغذیه قبل از گلدهی در گیاهان مناسب کرده است.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۱۰٪<br>
        فسفر محلول: ۵۲٪<br>
        پتاسیم محلول: ۱۰٪<br>
        + عناصر ریزمغذی
        `
    },
    {
        id: 21,
        title: "ماکزیمم ۴۰-۰۵-۱۰ (MAXIMUM)",
        category: "fertilizer",
        image: "image/maximum_10_05_40.png",
        badge: "High Potash",
        description: "کود پتاس بالا جهت درشت‌کردن و رنگ‌آوری محصول.",
        fullDescription: `
        <strong>ماکزیمم ۴۰-۰۵-۱۰</strong><br>
        ماکزیمم ۴۰-۰۵-۱۰ به‌عنوان منبعی بسیار با ارزش از پتاسیم با منشاء نیترات پتاسیم در کنار افزودنی‌های منحصر به‌فرد به عنوان یک تامین کننده عنصر پتاسیم در سریعترین زمان ممکن از طریق کودآبیاری و محلولپاشی شناخته می‌شود. عاری بودن از کلر این ترکیب را جهت استفاده در مناطق با آب و خاک شور و گیاهان حساس به شوری مناسب کرده است.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۱۰٪<br>
        فسفر محلول: ۵٪<br>
        پتاسیم محلول: ۴۰٪<br>
        + عناصر ریزمغذی
        `
    },
    {
        id: 22,
        title: "نوترینت اوشن (Nutrient Ocean)",
        category: "fertilizer",
        image: "image/nutrient_ocean.png",
        badge: "Alginic Acid",
        description: "پودر جلبک دریایی غلیظ، محرک رشد طبیعی.",
        fullDescription: `
        <strong>نوترینت اوشن</strong><br>
        نوترینت اوشن به‌عنوان عصاره جلبک دریایی یک کود طبیعی و ارگانیک است که حاوی سیتوکینین، بتائین، اکسین، جیبرلین، کربوهیدرات‌ها، ویتامین‌ها و عناصر غذایی متنوع می‌باشد. فولیامل اوشن تولید قندها، پروتئین‌ها و اسیدهای آلی را افزایش می‌دهد که برای رشد گیاه ضروری است.<br>
        استفاده از نوترینت اوشن باعث افزایش توسعه ریشه و ریشه‌های مویین می‌شود که منجر به رشد سالم‌تر گیاه می‌گردد. این ترکیب می‌تواند در تقلیل اثرات انواع تنش‌ها و احیای بعد از تنش تاثیر چشم‌گیری داشته باشد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        ماده آلی: ۴۵٪<br>
        اسید آلژینیک: ۱.۵٪<br>
        پتاسیم محلول: ۱۲.۵٪
        `
    },
    {
        id: 23,
        title: "نوترینت آهن (Nutrient IRON)",
        category: "fertilizer",
        image: "image/nutrient_iron.png",
        badge: "6% EDDHA",
        description: "کود آهن کلات شده با EDDHA برای خاک‌های قلیایی.",
        fullDescription: `
        <strong>نوترینت آهن</strong><br>
        آهن از عناصر بسیار مهم و ضروری در سنتز کلروفیل و در ترکیب آنزیم‌های منتقل کننده الکترون می‌باشد. در خاک‌های قلیایی به علت تشکیل ترکیبات هیدروکسید و اکسید آهن غیرمحلول، کمبود این عنصر متداول است. علائم کمبود آهن معمولاً در برگ‌های جوان ظاهر شده و رگبرگ‌ها سبز باقی می‌مانند (کلروز آهن).<br>
        نوترینت آهن یک کلات آهن میکروگرانول بوده و دارای کلات ویژه و بسیار کارآمدی از آهن است که بهترین نتیجه را در بدترین شرایط pH خاک از خود نشان می‌دهد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        آهن محلول: ۶٪<br>
        کلات شده با EDDHA: ۶٪
        `
    },
    {
        id: 24,
        title: "نوترینت میکس گلد (MIX GOLD)",
        category: "fertilizer",
        image: "image/nutrient_mix_gold.png",
        badge: "Complete Micro",
        description: "کود کامل ریزمغذی (میکرو) با کلات EDTA.",
        fullDescription: `
        <strong>نوترینت میکس گلد</strong><br>
        ترکیب ریزمغذی میکس گلد مخلوطی از عناصر میکرو می‌باشد که به لحاظ فرم ساختاری خود (میکروگرانول) برخلاف سایر کودهای شیمیایی مشابه از سرعت جذب و تأثیرگذاری بالاتری برخوردار هست به همین دلیل در فاصله زمانی کوتاه تری علائم کمبود را برطرف می‌کند.<br>
        از آنجایی که گیاهان در مراحل رشد به مقادیر زیادی از عناصر غذایی نیاز دارند در فقدان یا کمبود آن‌ها عوارض متفاوتی از جمله کلروز، ریزش برگ‌ها و... به وجود می‌آید. استفاده از این‌گونه ترکیب ضمن رفع عوارض، عملکرد و کیفیت محصول را تا حد زیادی افزایش می‌دهد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        بُر: ۱.۵٪ | مس: ۱٪ | آهن: ۵٪<br>
        منگنز: ۴٪ | مولیبدن: ۰.۰۵٪ | روی: ۶٪
        `
    },
    {
        id: 25,
        title: "نوترینت منگنز (Nutrient-mang)",
        category: "fertilizer",
        image: "image/nutrient_mang.png",
        badge: "20% Mn",
        description: "کود منگنز ۲۰٪ جهت رفع کلروز و افزایش فتوسنتز.",
        fullDescription: `
        <strong>نوترینت منگنز</strong><br>
        گیاهان نسبت به کمبود منگنز حساسیت‌های متفاوتی دارند، به‌عنوان مثال سیب‌زمینی، غلات و درختان میوه بیشترین حساسیت را به کمبود منگنز از خود نشان می‌دهند. علائم کمبود منگنز ابتدا در بافت‌های جوان گیاه دیده می‌شود و در غلات نقاط قهوه‌ای رنگ بر روی حاشیه برگی به وجود می‌آید.<br>
        در پسته منگنز عنصری است که حتی باوجود کمبود ممکن است علائمی نشان ندهد و به‌عنوان عنصری با کمبود پنهان در پسته شناخته می‌شود ولی در پایان فصل سبب تارسیدگی محصول شود.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        منگنز محلول: ۲۰٪
        `
    },
    {
        id: 26,
        title: "نوترینت روی (Nutrient ZINC)",
        category: "fertilizer",
        image: "image/nutrient_zinc.png",
        badge: "15% Zn EDTA",
        description: "کود روی کلات شده ۱۵٪ جهت رشد و جلوگیری از ریزبرگی.",
        fullDescription: `
        <strong>نوترینت روی</strong><br>
        کود نوترینت روی شامل عنصر روی کلات شده با EDTA بوده و هم بصورت خاکی و هم برگی قابل استفاده می‌باشد. پیشنهاد می‌شود در صورت استفاده بصورت خاکی، به‌منظور افزایش سریع جذب عنصر روی، همراه با ترکیب فولماکس ۴۲ و یا اسید آمینه آنیمکس استفاده شود.<br>
        بسیاری از آنزیم‌های گیاهان برای فعال‌سازی خود به یون روی احتیاج دارند، این یون همچنین ممکن است برای ساخت زیستی کلروفیل در برخی گیاهان موردنیاز باشد. کمبود روی به‌وسیله کاهش رشد میان‌گره‌ها شناخته می‌شود (رزت).<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        روی محلول: ۱۵٪<br>
        روی کلات شده با EDTA: ۱۵٪
        `
    },
    {
        id: 27,
        title: "نوترینت روی-بُر (ZINC-BOR)",
        category: "fertilizer",
        image: "image/nutreint_zinc_bor.png",
        badge: "Zn + B",
        description: "ترکیب تخصصی روی و بُر برای فروت‌ست.",
        fullDescription: `
        <strong>نوترینت روی-بُر</strong><br>
        ترکیب نوترینت روی-بُر دارای ۷ درصد بُر و ۸ درصد روی دارای قابلیت حل کامل در آب می‌باشد. این ترکیب موجب افزایش عملکرد در درختان میوه و سبزیجات می‌شود و توانایی آن‌ها در مقابله با تنش‌های دمایی را افزایش می‌دهد. محلول پاشی روی و بُر در زمان تورم جوانه‌ها باعث افزایش گلدهی و درصد تشکیل میوه در درختان می‌شود.<br>
        روی (Zn) نقش عمده‌ای در گرده‌افشانی، گل‌دهی و افزایش مقاومت در برابر آفات دارد. بُر (B) نیز در تقسیم سلولی بافت‌های مریستمی، رشد لوله گرده و تشکیل برگ و گل نقش دارد.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        بُر محلول: ۷٪<br>
        روی محلول: ۸٪
        `
    },
    {
        id: 28,
        title: "رد کالر (Red Color)",
        category: "fertilizer",
        image: "image/red_color.png",
        badge: "Color Enhancer",
        description: "کود تخصصی رنگ‌گیری و تسریع رسیدگی محصول.",
        fullDescription: `
        <strong>رد کالر</strong><br>
        رد کالر ترکیبی ویژه است که رنگ‌گیری و رسیدن تمامی سبزیجات و میوه‌ها را تسریع می‌کند. با دارا بودن نیتروژن، پتاسیم و منگنز، تغذیه سالم را برای گیاهان فراهم می‌کند و با محتوای بالای گوگرد خود، علاوه بر تنظیم pH خاک، سبب تولید رنگ بهتر در میوه‌ها نیز می‌شود.<br>
        عنصر گوگرد در چرخه‌ی حیات تمام محصولات زراعی وجود دارد و نقش مهمی در متابولیسم گیاه ایفا می‌کند. گوگرد برای تشکیل پروتئین‌های گیاهی، اسیدهای آمینه و برخی ویتامین‌ها و آنزیم‌ها ضروری است.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        نیتروژن کل: ۱۰٪<br>
        پتاسیم محلول (K2O): ۱۷٪<br>
        تری‌اکسید گوگرد (SO3): ۵۲٪<br>
        منگنز محلول: ۳٪
        `
    },
    {
        id: 29,
        title: "یونیورسال (Universal)",
        category: "fertilizer",
        image: "image/universal_moliborzn.png",
        badge: "Mo + Zn + B",
        description: "کود فروت‌ست ویژه حاوی مولیبدن، کبالت، روی و بُر.",
        fullDescription: `
        <strong>یونیورسال (مولیبوزن)</strong><br>
        یونیورسال با داشتن ترکیبی متفاوت تبدیل به سمیگنانه‌ای کارآمد برای رفع کمبود سه ریزمغذی مهم شده است. یونیورسال با داشتن ۳ درصد بُر، ۱۰ درصد روی و ۷ درصد مولیبدن تبدیل به ترکیبی استثنایی خصوصاً جهت محلول پاشی فروت ست اول فصل و همچنین بعد از برداشت شده است.<br>
        حضور مقدار بسیار اندک کبالت در ترکیب یونیورسال از ریزش جوانه‌های گل در مواقع استرس جلوگیری می‌کند. درصد بالای مولیبدن در این ترکیب استفاده از آن در درختان میوه و پسته به‌منظور کاهش سال‌آوری و جلوگیری از ریزش جوانه‌های گل سال بعد بسیار موفق کرده است.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        بُر محلول: ۳٪<br>
        کبالت محلول: ۰.۲٪<br>
        مولیبدن محلول: ۷٪<br>
        روی محلول: ۱۰٪
        `
    },
    {
        id: 30,
        title: "سوپر اس‌او‌پی (SUPER SOP)",
        category: "fertilizer",
        image: "image/super_sop.png",
        badge: "Sulfate Potash",
        description: "سولفات پتاسیم کریستاله با حلالیت بسیار بالا.",
        fullDescription: `
        <strong>سوپر اس‌او‌پی</strong><br>
        سوپر اس‌او‌پی ۵۳ حاوی ۵۳٪ پتاسیم و ۴۵٪ سولفات، یک کود سولفات پتاسیم منحصر به‌فرد با بالاترین میزان پتاسیم است. سوپر اس‌او‌پی ۵۳ به دلیل فرآیند تولید ویژه و فرم کریستالی خود، تا ۹۹.۹٪ قابلیت حل شدن در آب را دارد.<br><br>
        <strong>ویژگی‌ها:</strong><br>
        • کلر نزدیک به صفر.<br>
        • حلالیت بسیار بالا.<br>
        • سرعت جذب بسیار بالا.<br>
        • ساختار کریستاله و قابلیت استفاده به صورت محلول‌پاشی.<br><br>
        <strong>آنالیز ضمانت شده (w/w):</strong><br>
        پتاسیم محلول (K2O): ۵۳٪<br>
        سولفات (SO4): ۴۵٪
        `
    }
];

// =========================================
// متغیرهای سراسری (Global Variables)
// =========================================

// =========================================
// انتخابگرها (Selectors)
// =========================================
const productsGrid = document.getElementById('productsGrid');
const productCountLabel = document.getElementById('productCount');
const searchInput = document.getElementById('searchInput');
const checkboxes = document.querySelectorAll('.filter-checkbox');

// المان‌های مودال
const modal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalContent = document.querySelector('.modal-content');

// المان‌های داخلی مودال
const toggleDescBtn = document.getElementById('toggleDescBtn');
const fullDescContainer = document.getElementById('fullDescContainer');
const toggleIcon = toggleDescBtn ? toggleDescBtn.querySelector('svg') : null;

// =========================================
// توابع کمکی (Helper Functions)
// =========================================

// تابع فرمت پول
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// ساخت کارت محصول
function createProductCard(product) {
    const categoryNames = {
        'fertilizer': 'کود کشاورزی',
        'pesticide': 'سموم دفع آفات',
        'tools': 'ابزار باغبانی'
    };
    
    const badgeHtml = product.badge 
        ? `<span class="shop-badge">${product.badge}</span>` 
        : '';

    return `
        <div class="shop-card reveal-item effect-slide-up">
            ${badgeHtml}
            <div class="shop-image-container cursor-pointer" onclick="openModal(${product.id})">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
            </div>
            <div class="shop-content">
                <span class="shop-category">${categoryNames[product.category]}</span>
                <h3 class="shop-title hover:text-primary transition-colors cursor-pointer" onclick="openModal(${product.id})">${product.title}</h3>
                
                <div class="shop-price-row">
                    <button class="details-btn" onclick="openModal(${product.id})">
                        <span>مشاهده توضیحات کامل</span>
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// رندر محصولات
function renderProducts(products) {
    productsGrid.innerHTML = '';
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="col-span-full text-center py-12">
                <p class="text-gray-500 text-lg">محصولی با این مشخصات یافت نشد.</p>
            </div>
        `;
        productCountLabel.textContent = '0';
        return;
    }

    productCountLabel.textContent = products.length;
    products.forEach(product => {
        productsGrid.innerHTML += createProductCard(product);
    });
    triggerAnimations();
}

// فیلتر کردن
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const checkedCategories = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    const filtered = productsData.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm);
        const matchesCategory = checkedCategories.includes('all') || checkedCategories.includes(product.category);
        return matchesSearch && matchesCategory;
    });

    renderProducts(filtered);
}

// =========================================
// Modal Logic (منطق پاپ‌آپ) - اصلاح شده
// =========================================

function openModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const categoryNames = {
        'fertilizer': 'کود کشاورزی',
        'pesticide': 'سموم دفع آفات',
        'tools': 'ابزار باغبانی'
    };  

    // 1. پر کردن اطلاعات پایه
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalCategory').textContent = categoryNames[product.category] || 'محصولات';
    
    // 2. مدیریت نمایش قیمت
    const priceElem = document.getElementById('modalPrice');
    const unitElem = priceElem.nextElementSibling; // المان "تومان"
    
    if(product.price) {
        priceElem.textContent = formatPrice(product.price);
        priceElem.style.fontSize = ''; 
        if(unitElem) unitElem.style.display = 'inline';
    } else {
        priceElem.textContent = "تماس بگیرید";
        priceElem.style.fontSize = '1.25rem'; 
        if(unitElem) unitElem.style.display = 'none';
    }

    // 3. پر کردن توضیحات کوتاه
    document.getElementById('modalShortDesc').textContent = product.description || "توضیحات کوتاهی ثبت نشده است.";

    // 4. پر کردن توضیحات کامل (HTML)
    document.getElementById('modalFullDesc').innerHTML = product.fullDescription || "";

    // 5. ریست کردن وضعیت آکاردئون (همیشه بسته باشد در شروع)
    if(fullDescContainer) {
        fullDescContainer.classList.remove('expanded');
        fullDescContainer.style.maxHeight = null;
    }
    if(toggleIcon) toggleIcon.style.transform = 'rotate(0deg)';
    
    // مدیریت نمایش دکمه "توضیحات بیشتر"
    if(!product.fullDescription) {
        if(toggleDescBtn) toggleDescBtn.style.display = 'none';
    } else {
        if(toggleDescBtn) toggleDescBtn.style.display = 'flex';
    }

    // 6. نمایش مودال
    modal.classList.remove('hidden');
    
    // قفل کردن اسکرول مرورگر
    document.body.style.overflow = 'hidden'; 
    
    // قفل کردن اسکرول Lenis (بسیار مهم)
    if (lenis) lenis.stop();

    // انیمیشن باز شدن
    setTimeout(() => {
        modalContent.classList.add('open');
    }, 10);
}

// هندلر باز و بسته کردن توضیحات کامل
if(toggleDescBtn) {
    toggleDescBtn.addEventListener('click', () => {
        const isExpanded = fullDescContainer.classList.contains('expanded');
        
        if (!isExpanded) {
            // باز شدن
            fullDescContainer.classList.add('expanded');
            fullDescContainer.style.maxHeight = fullDescContainer.scrollHeight + "px"; 
            if(toggleIcon) toggleIcon.style.transform = 'rotate(180deg)';
        } else {
            // بسته شدن
            fullDescContainer.classList.remove('expanded');
            fullDescContainer.style.maxHeight = null;
            if(toggleIcon) toggleIcon.style.transform = 'rotate(0deg)';
        }
    });
}

function closeModal() {
    modalContent.classList.remove('open');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        
        // آزادسازی اسکرول مرورگر
        document.body.style.overflow = ''; 
        
        // شروع مجدد اسکرول Lenis
        if (lenis) lenis.start();
        
        // ریست کامل وضعیت هنگام بسته شدن
        if(fullDescContainer) {
            fullDescContainer.classList.remove('expanded');
            fullDescContainer.style.maxHeight = null;
        }
        if(toggleIcon) toggleIcon.style.transform = 'rotate(0deg)';

    }, 300);
}

// =========================================
// Event Listeners (رویدادها)
// =========================================

// بستن مودال با دکمه ضربدر
closeModalBtn.addEventListener('click', closeModal);

// بستن مودال با کلیک روی پس‌زمینه
modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
        closeModal();
    }
});

// بستن با کلید ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
    }
});

// فیلترها
searchInput.addEventListener('input', filterProducts);
checkboxes.forEach(cb => {
    cb.addEventListener('change', (e) => {
        if(e.target.value === 'all' && e.target.checked) {
            checkboxes.forEach(box => { if(box.value !== 'all') box.checked = false; });
        } else if (e.target.value !== 'all' && e.target.checked) {
            document.querySelector('input[value="all"]').checked = false;
        }
        if(!Array.from(checkboxes).some(cb => cb.checked)) {
            document.querySelector('input[value="all"]').checked = true;
        }
        filterProducts();
    });
});

// مقداردهی اولیه (Initialization)
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(productsData);

    // راه‌اندازی Lenis Scroll
    lenis = new Lenis({ 
        duration: 1.2, 
        smooth: true, 
        mouseMultiplier: 1,
        touchMultiplier: 2
    });
    
    function raf(time) { 
        lenis.raf(time); 
        requestAnimationFrame(raf); 
    }
    requestAnimationFrame(raf);
});

function triggerAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal-item').forEach((item) => observer.observe(item));
}
