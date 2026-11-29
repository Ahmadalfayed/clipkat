import { BRAND } from './config.js';

const ar = {
  email: 'البريد الإلكتروني', cloudNoteApi: 'تسجيل دخول حقيقي بالبريد وكلمة المرور (8 أحرف على الأقل).', demoNoticeCloud: 'نسخة تجريبية — مرتبطة بخادمك', confirmEmailSent: 'تم إنشاء الحساب. افتح بريدك واضغط رابط التأكيد ثم سجّل الدخول.', unconfirmed: 'يجب تأكيد بريدك أولاً (افتح رابط التأكيد في بريدك).', emailTaken: 'هذا البريد مسجّل مسبقاً', rentalPending: 'تم تسجيل طلب الإيجار — بانتظار التفعيل بعد تأكيد الدفع', pending: 'بانتظار التفعيل', pendingNote: 'إيجارك بانتظار التفعيل. يتم التفعيل تلقائياً بعد تأكيد بوابة الدفع (Webhook) أو يدوياً من المشرف. يمكنك تجهيز منتجاتك الآن.', activate: 'تفعيل', cancelRental: 'إلغاء', activated: 'تم تفعيل الإيجار', fileTooLarge: 'حجم المقطع أكبر من الحد ({n} ميجابايت)', cancelled: 'ملغى', failed: 'فشل', pendingRentals: 'طلبات بانتظار التفعيل', forYou: 'لك', following: 'المتابَعون', home: 'الرئيسية', stores: 'المتاجر', inbox: 'الصندوق', me: 'حسابي', create: 'إنشاء',
  search: 'بحث', searchPh: 'ابحث عن مقاطع، صنّاع، وسوم، متاجر…', discover: 'اكتشف', trendingTags: 'الوسوم الرائجة', topCreators: 'صنّاع بارزون',
  videos: 'مقاطع', views: 'مشاهدة', like: 'إعجاب', comment: 'تعليق', share: 'مشاركة', save: 'حفظ', follow: 'متابعة', followingBtn: 'تتابعه', unfollow: 'إلغاء المتابعة',
  followers: 'متابِعون', followingCount: 'يتابع', likes: 'إعجابات', saved: 'المحفوظات', liked: 'أعجبني',
  tapUnmute: 'اضغط لتشغيل الصوت', paused: 'متوقف مؤقتاً', originalSound: 'صوت أصلي',
  comments: 'التعليقات', addComment: 'أضف تعليقاً…', send: 'إرسال', noComments: 'لا توجد تعليقات بعد. كن أول من يعلّق!',
  close: 'إغلاق', linkCopied: 'تم نسخ الرابط', saved_ok: 'تم الحفظ', removed: 'تمت الإزالة',
  emptyFollowing: 'لا تتابع أحداً بعد', emptyFollowingSub: 'تابع صنّاع المحتوى لتظهر مقاطعهم هنا.', goDiscover: 'اكتشف صنّاعاً',
  loginRequired: 'سجّل الدخول للمتابعة', login: 'تسجيل الدخول', signup: 'إنشاء حساب', logout: 'تسجيل الخروج',
  username: 'اسم المستخدم', displayName: 'الاسم الظاهر', password: 'كلمة المرور', bio: 'نبذة',
  insecureNote: 'نموذج تجريبي — تسجيل الدخول هنا غير آمن: الحسابات وكلمات المرور (مُجزّأة) محفوظة في متصفحك فقط. لا تستخدم كلمة مرور حقيقية.',
  demoUser: 'دخول سريع كمستخدم تجريبي', demoSeller: 'دخول كبائع تجريبي', demoAdmin: 'دخول كمشرف تجريبي',
  badLogin: 'اسم المستخدم أو كلمة المرور غير صحيحة', userTaken: 'اسم المستخدم مستخدم مسبقاً', fillAll: 'يرجى تعبئة الحقول المطلوبة', pwShort: 'كلمة المرور 6 أحرف على الأقل', pwShort8: 'كلمة المرور 8 أحرف على الأقل',
  welcome: 'أهلاً بك في {brand}!',
  editProfile: 'تعديل الملف', saveChanges: 'حفظ التغييرات', changeAvatar: 'تغيير الصورة', cancel: 'إلغاء',
  noVideos: 'لا توجد مقاطع بعد', myStore: 'متجري', visitStore: 'زيارة المتجر',
  upload: 'نشر مقطع', pickVideo: 'اختر ملف فيديو', pickHint: 'MP4 / WebM / MOV — يُحفظ محلياً في IndexedDB', caption: 'الوصف', captionPh: 'اكتب وصفاً… استخدم #وسوم', hashtags: 'الوسوم', hashtagsPh: 'مثال: كويت قهوة',
  sound: 'اسم الصوت', attachProducts: 'اربط منتجات من متجرك', noStoreForTag: 'استأجر متجراً لتتمكن من ربط منتجاتك بالمقاطع.', rentNow: 'استأجر متجراً',
  publish: 'نشر', publishing: 'جارٍ النشر…', published: 'تم نشر المقطع!', pickFirst: 'اختر فيديو أولاً', change: 'تغيير',
  notifications: 'الإشعارات', messages: 'الرسائل', markAll: 'تعليم الكل كمقروء', mockInbox: 'صندوق تجريبي — الرسائل للعرض فقط',
  n_like: 'أُعجب بمقطعك', n_follow: 'بدأ بمتابعتك', n_comment: 'علّق: {text}', n_system: '{text}', n_order: 'استفسار عن منتج: {text}',
  storesTitle: 'سوق المتاجر', storesSub: 'متاجر صغيرة داخل {brand} — استأجر واجهتك واعرض منتجاتك في المقاطع.',
  slotsAvail: 'مساحات متاحة', featuredAvail: 'مساحات مميّزة', of: 'من', rentYourStore: 'استأجر متجرك', storeSearchPh: 'ابحث عن متجر أو منتج…', all: 'الكل',
  featured: 'مميّز', verified: 'موثّق', productsTitle: 'المنتجات', products: 'منتجات', product: 'منتج', noStores: 'لا توجد متاجر مطابقة', inactive: 'غير نشط',
  cat_perfume: 'عطور', cat_coffee: 'قهوة', cat_fashion: 'أزياء', cat_art: 'فنون', cat_digital: 'رقمي', cat_food: 'أكل', cat_beauty: 'تجميل', cat_other: 'أخرى',
  rentTitle: 'متاجر للإيجار', rentSub: 'اختر خطة، ادفع (تجريبياً)، واحصل على متجرك فوراً.',
  plan_weekly: 'أسبوعي', plan_monthly: 'شهري', plan_yearly: 'سنوي', per_weekly: '/ أسبوع', per_monthly: '/ شهر', per_yearly: '/ سنة',
  f_products: 'حتى {n} منتج', f_unlimited: 'منتجات غير محدودة', f_banner: 'بانر مخصّص للمتجر', f_noBanner: 'بانر افتراضي', f_featured: 'ظهور مميّز في السوق', f_verified: 'شارة توثيق', f_tag: 'ربط المنتجات بالمقاطع', f_page: 'صفحة متجر وزر تواصل/شراء',
  popular: 'الأكثر طلباً', choose: 'اختر الخطة', soldOut: 'المساحات ممتلئة', featuredFull: 'المساحات المميّزة ممتلئة — ستحصل على باقي المزايا',
  checkout: 'الدفع', demoPay: 'وضع تجريبي — لن يتم خصم أي مبلغ. بوابة الدفع (Tap / MyFatoorah) غير مفعّلة.',
  orderSummary: 'ملخص الطلب', total: 'الإجمالي', payMethod: 'طريقة الدفع', knet: 'كي نت', card: 'بطاقة ائتمان', applepay: 'Apple Pay',
  storeInfo: 'بيانات المتجر', storeName: 'اسم المتجر', category: 'التصنيف', description: 'الوصف', contactLink: 'رابط التواصل / الشراء', contactPh: 'رقم واتساب أو @انستغرام أو رابط', contactHint: 'مثال: رقم واتساب مع رمز الدولة 966501234567 أو ‎@mystore أو instagram.com/mystore — نحوّلها لرابط تلقائياً',
  payLinkReady: 'رابط دفع إيجار متجرك جاهز', payRent: 'ادفع الإيجار', payRentTitle: 'دفع إيجار المتجر', payAfter: 'بعد الدفع سيتم تفعيل متجرك من الإدارة', payWaiting: 'بانتظار رابط الدفع من الإدارة', payWaitingSub: 'سنرسل لك إشعاراً عند جاهزية رابط الدفع.', payLinkLabel: 'رابط الدفع', payNoteLabel: 'ملاحظة (اختياري)', payNotePh: 'مثال: حوّل على حساب بنك…', paySend: 'إرسال للتاجر', payClear: 'مسح الرابط', paySentAt: 'أُرسل {d}', payLinkPh: 'رابط دفع أو wa.me/965… أو رقم', payLinkBad: 'رابط الدفع غير صحيح — الصق رابطاً يبدأ بـ https أو رقم واتساب', payLinkSaved: 'تم إرسال رابط الدفع للتاجر', payLinkCleared: 'تم مسح رابط الدفع', payNotPending: 'هذا الإيجار لم يعد بانتظار التفعيل', waAdmin: 'تواصل مع الإدارة عبر واتساب', coinUnit: 'عملة', adminWaClear: 'مسح الرقم', coinPending: 'بانتظار الدفع', waAdminHint: 'يظهر زر التواصل للتاجر والمشترك عندما يكون الرقم محفوظاً. الرقم لا يظهر في صفحات الموقع.', adminWaLabel: 'رقم واتساب الإدارة', adminWaPh: 'رقم واتساب (مثال: 51234567)', adminWaSaved: 'تم حفظ رقم واتساب الإدارة', adminWaCleared: 'تم مسح رقم واتساب الإدارة', adminWaBad: 'رقم واتساب غير صحيح — اكتب الرقم مع رمز الدولة (الأرقام الكويتية من 8 خانات تُقبل بدون رمز)', paySendUser: 'إرسال للمشترك', coinReqs: 'طلبات شراء العملات', coinPayTitle: 'دفع شراء العملات', payNow: 'ادفع الآن', payCoinsAfter: 'بعد الدفع ستُضاف العملات إلى محفظتك من الإدارة', coinReqSent: 'تم إرسال طلب الشراء — بانتظار رابط الدفع من الإدارة', coinReqPendingExists: 'لديك طلب شراء بانتظار الدفع', coinApprove: 'اعتماد وإضافة العملات', coinReject: 'رفض', coinApproved: 'تم اعتماد الطلب وإضافة العملات', coinRejected: 'تم رفض الطلب', coinRejectQ: 'رفض طلب شراء العملات؟', coinPaid: 'مدفوع', noCoinReqs: 'لا توجد طلبات شراء', coinReqNote: 'اختر باقة لإرسال طلب شراء. الإدارة ترسل لك رابط الدفع، وبعد تأكيد الدفع تُضاف العملات إلى محفظتك.', coinPayLinkReady: 'رابط دفع شراء العملات جاهز', coinPayLinkSaved: 'تم إرسال رابط الدفع للمشترك',
  storeErr_name: 'اسم المتجر مطلوب ولا يزيد عن 40 حرفاً', storeErr_description: 'الوصف لا يزيد عن 200 حرف', storeErr_contact: 'رابط التواصل غير صحيح — اكتب رقم واتساب مع رمز الدولة (مثل 966501234567) أو حساب انستغرام (مثل ‎@mystore) أو رابطاً كاملاً، أو اتركه فارغاً', storeErr_logo: 'تعذّر رفع صورة الشعار — اختر صورة أخرى (JPG أو PNG)', storeErr_banner: 'تعذّر رفع صورة البانر — اختر صورة أخرى (JPG أو PNG)', storeErr_image: 'الصورة غير مدعومة — اختر صورة JPG أو PNG', storeErr_imageLarge: 'الصورة أكبر من الحد المسموح ({n} ميجابايت)', storeErr_exists: 'لديك متجر مسجّل مسبقاً — افتح لوحة متجرك', storeErr_auth: 'انتهت جلستك — سجّل الدخول ثم حاول مرة أخرى', storeErr_plan: 'الخطة غير موجودة — ارجع واختر خطة', storeErr_network: 'تعذّر الاتصال بالخادم — تأكد من الإنترنت وحاول مرة أخرى', storeErr_generic: 'تعذّر إرسال الطلب — حاول مرة أخرى بعد قليل',
  logo: 'الشعار', banner: 'البانر', bannerLocked: 'البانر المخصّص متاح في الخطة الشهرية والسنوية', payDemo: 'ادفع {amount} (تجريبي)', processing: 'جارٍ معالجة الدفع التجريبي…',
  paySuccess: 'تم الدفع التجريبي بنجاح — مرجع {ref}', renew: 'تجديد', renewTitle: 'تجديد الاشتراك', alreadyHaveStore: 'لديك متجر بالفعل — يمكنك التجديد أو تغيير الخطة.',
  dashboard: 'لوحة البائع', rentalStatus: 'حالة الإيجار', active: 'نشط', expired: 'منتهي', expires: 'ينتهي في', daysLeft: 'متبقٍ {n} يوم', plan: 'الخطة',
  addProduct: 'إضافة منتج', editProduct: 'تعديل المنتج', productName: 'اسم المنتج', price: 'السعر (د.ك)', stock: 'المخزون', image: 'الصورة', delete: 'حذف', edit: 'تعديل',
  confirmDelete: 'حذف هذا المنتج؟', limitReached: 'وصلت للحد الأقصى من المنتجات في خطتك ({n}). رقِّ خطتك.', productSaved: 'تم حفظ المنتج', productDeleted: 'تم حذف المنتج',
  outOfStock: 'نفد المخزون', inStock: 'متوفر: {n}', buy: 'شراء / تواصل', noProducts: 'لا توجد منتجات بعد', storeVideos: 'مقاطع تعرض منتجات المتجر', storeSettings: 'إعدادات المتجر', viewStore: 'عرض المتجر',
  noStoreYet: 'ليس لديك متجر بعد', noStoreSub: 'استأجر متجراً لتعرض منتجاتك وتربطها بمقاطعك.', storeInactive: 'هذا المتجر غير نشط حالياً (انتهى الإيجار).', rentals: 'الإيجارات',
  admin: 'لوحة المشرف (تجريبي)', revenue: 'الإيرادات', activeRentals: 'إيجارات نشطة', users: 'مستخدمون', totalVideos: 'مقاطع', monthlyRevenue: 'الإيرادات الشهرية', byPlan: 'حسب الخطة',
  store: 'المتجر', owner: 'المالك', amount: 'المبلغ', date: 'التاريخ', status: 'الحالة', method: 'الطريقة', adminOnly: 'هذه الصفحة للمشرف فقط', settings: 'الإعدادات',
  theme: 'المظهر', dark: 'داكن', light: 'فاتح', language: 'اللغة', shopNow: 'تسوّق', taggedProducts: 'منتجات في هذا المقطع', back: 'رجوع', notFound: 'الصفحة غير موجودة',
  prototype: 'نموذج أولي', tagline: 'مقاطع قصيرة ومتاجر للصنّاع', demoNotice: 'نسخة تجريبية — بياناتك تبقى على جهازك فقط', hideNotice: 'إخفاء التنبيه', results: 'النتائج', creators: 'صنّاع', resetDemo: 'إعادة ضبط البيانات التجريبية', resetConfirm: 'سيتم حذف كل البيانات المحلية وإعادة البيانات التجريبية. متابعة؟'
};

const en = {
  email: 'Email', cloudNoteApi: 'Real email/password login (8+ characters).', demoNoticeCloud: 'Demo version — connected to your server', pwShort8: 'Password must be at least 8 characters', confirmEmailSent: 'Account created. Open your email, click the confirmation link, then log in.', unconfirmed: 'Please confirm your email first (open the link we sent you).', emailTaken: 'This email is already registered', rentalPending: 'Rental request recorded — awaiting activation after payment confirmation', pending: 'Pending activation', pendingNote: 'Your rental is pending. It is activated automatically after the payment gateway confirms (webhook) or manually by an admin. You can prepare your products now.', activate: 'Activate', cancelRental: 'Cancel', activated: 'Rental activated', fileTooLarge: 'Video is larger than the limit ({n} MB)', cancelled: 'Cancelled', failed: 'Failed', pendingRentals: 'Pending rentals', forYou: 'For You', following: 'Following', home: 'Home', stores: 'Stores', inbox: 'Inbox', me: 'Me', create: 'Create',
  search: 'Search', searchPh: 'Search clips, creators, tags, stores…', discover: 'Discover', trendingTags: 'Trending hashtags', topCreators: 'Top creators',
  videos: 'Videos', views: 'views', like: 'Like', comment: 'Comment', share: 'Share', save: 'Save', follow: 'Follow', followingBtn: 'Following', unfollow: 'Unfollow',
  followers: 'Followers', followingCount: 'Following', likes: 'Likes', saved: 'Saved', liked: 'Liked',
  tapUnmute: 'Tap to unmute', paused: 'Paused', originalSound: 'Original sound',
  comments: 'Comments', addComment: 'Add a comment…', send: 'Send', noComments: 'No comments yet. Be the first!',
  close: 'Close', linkCopied: 'Link copied', saved_ok: 'Saved', removed: 'Removed',
  emptyFollowing: 'You are not following anyone yet', emptyFollowingSub: 'Follow creators to see their clips here.', goDiscover: 'Discover creators',
  loginRequired: 'Log in to continue', login: 'Log in', signup: 'Sign up', logout: 'Log out',
  username: 'Username', displayName: 'Display name', password: 'Password', bio: 'Bio',
  insecureNote: 'Prototype — this login is NOT secure: accounts and (hashed) passwords live only in your browser. Do not use a real password.',
  demoUser: 'Quick demo user login', demoSeller: 'Demo seller login', demoAdmin: 'Demo admin login',
  badLogin: 'Wrong username or password', userTaken: 'Username already taken', fillAll: 'Please fill the required fields', pwShort: 'Password must be at least 6 characters',
  welcome: 'Welcome to {brand}!',
  editProfile: 'Edit profile', saveChanges: 'Save changes', changeAvatar: 'Change photo', cancel: 'Cancel',
  noVideos: 'No clips yet', myStore: 'My store', visitStore: 'Visit store',
  upload: 'Post a clip', pickVideo: 'Choose a video file', pickHint: 'MP4 / WebM / MOV — stored locally in IndexedDB', caption: 'Caption', captionPh: 'Write a caption… use #hashtags', hashtags: 'Hashtags', hashtagsPh: 'e.g. kuwait coffee',
  sound: 'Sound name', attachProducts: 'Attach products from your store', noStoreForTag: 'Rent a store to tag your products in clips.', rentNow: 'Rent a store',
  publish: 'Post', publishing: 'Posting…', published: 'Clip posted!', pickFirst: 'Choose a video first', change: 'Change',
  notifications: 'Notifications', messages: 'Messages', markAll: 'Mark all read', mockInbox: 'Demo inbox — messages are for display only',
  n_like: 'liked your clip', n_follow: 'started following you', n_comment: 'commented: {text}', n_system: '{text}', n_order: 'asked about a product: {text}',
  storesTitle: 'Stores marketplace', storesSub: 'Small shops inside {brand} — rent a storefront and show products in clips.',
  slotsAvail: 'Slots available', featuredAvail: 'Featured slots', of: 'of', rentYourStore: 'Rent your store', storeSearchPh: 'Search stores or products…', all: 'All',
  featured: 'Featured', verified: 'Verified', productsTitle: 'Products', products: 'products', product: 'product', noStores: 'No matching stores', inactive: 'Inactive',
  cat_perfume: 'Perfume', cat_coffee: 'Coffee', cat_fashion: 'Fashion', cat_art: 'Art', cat_digital: 'Digital', cat_food: 'Food', cat_beauty: 'Beauty', cat_other: 'Other',
  rentTitle: 'Stores for rent', rentSub: 'Pick a plan, pay (demo), and get your store instantly.',
  plan_weekly: 'Weekly', plan_monthly: 'Monthly', plan_yearly: 'Yearly', per_weekly: '/ week', per_monthly: '/ month', per_yearly: '/ year',
  f_products: 'Up to {n} products', f_unlimited: 'Unlimited products', f_banner: 'Custom store banner', f_noBanner: 'Default banner', f_featured: 'Featured placement', f_verified: 'Verified badge', f_tag: 'Tag products in clips', f_page: 'Store page + contact/buy button',
  popular: 'Most popular', choose: 'Choose plan', soldOut: 'Slots are full', featuredFull: 'Featured slots full — other perks still apply',
  checkout: 'Checkout', demoPay: 'DEMO mode — no money is charged. The payment gateway (Tap / MyFatoorah) is not connected.',
  orderSummary: 'Order summary', total: 'Total', payMethod: 'Payment method', knet: 'KNET', card: 'Credit card', applepay: 'Apple Pay',
  storeInfo: 'Store details', storeName: 'Store name', category: 'Category', description: 'Description', contactLink: 'Contact / buy link', contactPh: 'WhatsApp number, @instagram or a link', contactHint: 'e.g. a WhatsApp number with country code 966501234567, @mystore or instagram.com/mystore — we turn it into a link',
  payLinkReady: 'Your store rent payment link is ready', payRent: 'Pay the rent', payRentTitle: 'Store rent payment', payAfter: 'After payment, your store will be activated by the admin', payWaiting: 'Waiting for the payment link from the admin', payWaitingSub: 'We will notify you when the payment link is ready.', payLinkLabel: 'Payment link', payNoteLabel: 'Note (optional)', payNotePh: 'e.g. transfer to bank account…', paySend: 'Send to merchant', payClear: 'Clear link', paySentAt: 'Sent {d}', payLinkPh: 'Payment link, wa.me/965… or a number', payLinkBad: 'Payment link is not valid — paste a link starting with https or a WhatsApp number', payLinkSaved: 'Payment link sent to the merchant', payLinkCleared: 'Payment link cleared', payNotPending: 'This rental is no longer pending', waAdmin: 'Contact admin on WhatsApp', coinUnit: 'coins', adminWaClear: 'Clear number', coinPending: 'Awaiting payment', waAdminHint: 'The contact button appears for merchants and subscribers only when a number is saved. The number is never shown on site pages.', adminWaLabel: 'Admin WhatsApp number', adminWaPh: 'WhatsApp number (e.g. 51234567)', adminWaSaved: 'Admin WhatsApp number saved', adminWaCleared: 'Admin WhatsApp number cleared', adminWaBad: 'WhatsApp number is not valid — enter it with the country code (8-digit Kuwaiti numbers are accepted without one)', paySendUser: 'Send to subscriber', coinReqs: 'Coin purchase requests', coinPayTitle: 'Coin purchase payment', payNow: 'Pay now', payCoinsAfter: 'After payment, coins will be added to your wallet by the admin', coinReqSent: 'Purchase request sent — waiting for the payment link from the admin', coinReqPendingExists: 'You already have a purchase request awaiting payment', coinApprove: 'Approve and credit coins', coinReject: 'Reject', coinApproved: 'Request approved and coins added', coinRejected: 'Request rejected', coinRejectQ: 'Reject this coin purchase request?', coinPaid: 'Paid', noCoinReqs: 'No purchase requests', coinReqNote: 'Pick a pack to send a purchase request. The admin will send you a payment link, and coins are added to your wallet after payment is confirmed.', coinPayLinkReady: 'Your coin purchase payment link is ready', coinPayLinkSaved: 'Payment link sent to the subscriber',
  storeErr_name: 'Store name is required (max 40 characters)', storeErr_description: 'Description must be 200 characters or less', storeErr_contact: 'Contact link is not valid — enter a WhatsApp number with country code (e.g. 966501234567), an Instagram handle (e.g. @mystore) or a full link, or leave it empty', storeErr_logo: 'Could not upload the logo — pick another image (JPG or PNG)', storeErr_banner: 'Could not upload the banner — pick another image (JPG or PNG)', storeErr_image: 'Unsupported image — pick a JPG or PNG', storeErr_imageLarge: 'Image is larger than the limit ({n} MB)', storeErr_exists: 'You already have a store — open your dashboard', storeErr_auth: 'Your session ended — log in and try again', storeErr_plan: 'Plan not found — go back and pick a plan', storeErr_network: 'Could not reach the server — check your connection and try again', storeErr_generic: 'Could not send the request — please try again shortly',
  logo: 'Logo', banner: 'Banner', bannerLocked: 'Custom banner is available on Monthly and Yearly', payDemo: 'Pay {amount} (demo)', processing: 'Processing demo payment…',
  paySuccess: 'Demo payment succeeded — ref {ref}', renew: 'Renew', renewTitle: 'Renew subscription', alreadyHaveStore: 'You already have a store — you can renew or switch plan.',
  dashboard: 'Seller dashboard', rentalStatus: 'Rental status', active: 'Active', expired: 'Expired', expires: 'Expires', daysLeft: '{n} days left', plan: 'Plan',
  addProduct: 'Add product', editProduct: 'Edit product', productName: 'Product name', price: 'Price (KWD)', stock: 'Stock', image: 'Image', delete: 'Delete', edit: 'Edit',
  confirmDelete: 'Delete this product?', limitReached: 'Product limit for your plan reached ({n}). Upgrade your plan.', productSaved: 'Product saved', productDeleted: 'Product deleted',
  outOfStock: 'Out of stock', inStock: 'In stock: {n}', buy: 'Buy / Contact', noProducts: 'No products yet', storeVideos: 'Clips featuring this store', storeSettings: 'Store settings', viewStore: 'View store',
  noStoreYet: 'You have no store yet', noStoreSub: 'Rent a store to list products and tag them in your clips.', storeInactive: 'This store is currently inactive (rental expired).', rentals: 'Rentals',
  admin: 'Admin dashboard (demo)', revenue: 'Revenue', activeRentals: 'Active rentals', users: 'Users', totalVideos: 'Clips', monthlyRevenue: 'Monthly revenue', byPlan: 'By plan',
  store: 'Store', owner: 'Owner', amount: 'Amount', date: 'Date', status: 'Status', method: 'Method', adminOnly: 'Admins only', settings: 'Settings',
  theme: 'Theme', dark: 'Dark', light: 'Light', language: 'Language', shopNow: 'Shop', taggedProducts: 'Products in this clip', back: 'Back', notFound: 'Page not found',
  prototype: 'Prototype', tagline: 'Short videos and creator stores', demoNotice: 'Demo version — your data stays on this device only', hideNotice: 'Hide notice', results: 'Results', creators: 'Creators', resetDemo: 'Reset demo data', resetConfirm: 'All local data will be erased and demo data restored. Continue?'
};

const dict = { ar, en };

// ===== المرحلة 1: الإعدادات والخصوصية والحظر والتبليغ والردود (© 2026 وطن النهار) =====
Object.assign(ar, {
  settings: 'الإعدادات والخصوصية', secAccount: 'الحساب', secPrivacy: 'الخصوصية', secRequests: 'طلبات المتابعة', secBlocked: 'الحسابات المحظورة', secSoon: 'غير متاح في هذه المرحلة',
  privateAccount: 'حساب خاص', privateAccountSub: 'فقط المتابِعون الذين توافق عليهم يشاهدون مقاطعك. الطلبات المعلّقة تُقبل تلقائياً إذا رجعت الحساب عاماً.',
  whoComments: 'من يستطيع التعليق على مقاطعي', cp_everyone: 'الجميع', cp_followers: 'المتابِعون فقط', cp_nobody: 'لا أحد',
  allowDuet: 'السماح بالديويتو على مقاطعي', allowDuetSub: 'الآخرون يصوّرون بجانب مقطعك في شاشة مقسمة.', allowStitch: 'السماح بالستيتش على مقاطعي', allowStitchSub: 'الآخرون يختارون حتى 5 ثوانٍ من مقطعك ويكملون بعدها.',
  duet: 'ديويتو', stitch: 'ستيتش', duetWith: 'ديويتو مع', stitchWith: 'ستيتش مع', sourceUnavailable: 'المصدر غير متاح', remixOff: 'صاحب المقطع أوقف هذه الإضافة',
  duetHint: 'سيظهر مقطع المصدر بجانبك أثناء التصوير', stitchHint: 'بعد المقطع المختار سيُلحق تسجيلك', stitchPick: 'اختر مقطعاً حتى 5 ثوانٍ من المصدر', stitchRange: 'مقطع المصدر', stitchThenRecord: 'التالي: سجّل تكملتك',
  layoutLR: 'جنبًا إلى جنب', layoutTB: 'أعلى وأسفل', sourceRight: 'المصدر يمين', sourceLeft: 'المصدر يسار', sourceTop: 'المصدر أعلى', sourceBottom: 'المصدر أسفل',
  volSource: 'صوت المصدر', volMe: 'صوتي', audioMix: 'مزج الصوت', remixes: 'الديويتو والستيتش', noRemixes: 'لا إضافات بعد', n_remix: 'أضاف على مقطعك', n_remix_duet: 'أضاف ديويتو على مقطعك', n_remix_stitch: 'أضاف ستيتش على مقطعك',
  whoMessages: 'من يستطيع مراسلتي', whoMessagesSub: 'يُطبَّق مع الحظر والحساب الخاص في كل رسالة.', mp_everyone: 'الجميع', mp_followers: 'من أتابعه فقط', mp_mutual: 'المتابعة المتبادلة فقط', mp_nobody: 'لا أحد',
  message: 'رسالة', drafts: 'المسودات', draft: 'مسودة', noDrafts: 'لا توجد مسودات', noScheduled: 'لا يوجد نشر مجدول', draftSaved: 'حُفظت المسودة', scheduledOk: 'جُدول النشر', publishNow: 'نشر الآن', saveDraft: 'حفظ كمسودة', schedulePublish: 'جدولة النشر', scheduleAt: 'موعد النشر', publishWhen: 'متى يُنشر؟', scheduleNeed: 'اختر موعداً صالحاً (بعد 30 ثانية وعلى الأكثر 30 يوماً)', scheduled: 'مجدول', scheduledFor: 'موعد النشر: {d}', confirmDeleteDraft: 'حذف هذه المسودة؟',
  noConversations: 'لا رسائل بعد', noConversationsSub: 'ابدأ محادثة من صفحة أي حساب عبر زر الرسالة.', messagePh: 'اكتب رسالة…', noMessages: 'ابدأ المحادثة', shareClip: 'مشاركة مقطع', sharedClip: 'مقطع مشارك', clipUnavailable: 'المقطع غير متاح', deleteMessage: 'حذف الرسالة', messageDeleted: 'تم حذف الرسالة',
  messagesOff: 'هذا الحساب لا يستقبل رسائل', msgFollowersOnly: 'المراسلة لمن يتابعهم صاحب الحساب فقط', msgMutualOnly: 'المراسلة للمتابعة المتبادلة فقط',
  changePassword: 'تغيير كلمة المرور', currentPassword: 'كلمة المرور الحالية', newPassword: 'كلمة المرور الجديدة (8 أحرف على الأقل)', passwordChanged: 'تم تغيير كلمة المرور وتسجيل الخروج من الأجهزة الأخرى',
  badPassword: 'كلمة المرور الحالية غير صحيحة', logoutAll: 'تسجيل الخروج من كل الأجهزة', logoutAllConfirm: 'سيتم تسجيل خروجك من كل الأجهزة بما فيها هذا الجهاز. متأكد؟',
  editProfileLink: 'تعديل الملف الشخصي (الاسم، النبذة، الصورة)', noRequests: 'لا توجد طلبات متابعة', noBlocked: 'لم تحظر أحداً', accept: 'قبول', decline: 'رفض', unblock: 'إلغاء الحظر',
  soonList: 'التحقق بخطوتين · حذف الحساب · تنزيل بياناتك — لم تُبنَ بعد، لذلك لا تظهر كخيارات.',
  serverOnly: 'الإعدادات الحقيقية تعمل فقط مع الخادم (نسخة VPS). هذه نسخة تجريبية محلية.',
  requested: 'تم الطلب', requestSent: 'تم إرسال طلب المتابعة', privateProfile: 'هذا الحساب خاص', privateProfileSub: 'تابع هذا الحساب لمشاهدة مقاطعه بعد موافقة صاحبه.',
  blockedProfile: 'أنت حظرت هذا الحساب', block: 'حظر', blockConfirm: 'حظر @{u}؟ لن يرى أحدكما محتوى الآخر وستُلغى المتابعة بينكما.', blockedOk: 'تم الحظر', unblockedOk: 'تم إلغاء الحظر',
  more: 'المزيد', copyLink: 'نسخ الرابط', report: 'تبليغ', reportVideo: 'تبليغ عن المقطع', reportUser: 'تبليغ عن الحساب', reportComment: 'تبليغ عن التعليق', reportDetails: 'تفاصيل إضافية (اختياري)',
  reportSent: 'شكراً، وصل تبليغك للمشرف', alreadyReported: 'سبق أن بلّغت عن هذا', reportReason: 'سبب التبليغ',
  r_spam: 'رسائل مزعجة أو احتيال متكرر', r_harassment: 'تنمّر أو إساءة', r_hate: 'خطاب كراهية', r_violence: 'عنف أو خطر', r_nudity: 'محتوى غير لائق', r_scam: 'نصب أو منتج مزيّف', r_ip: 'انتهاك حقوق ملكية', r_other: 'سبب آخر',
  reply: 'رد', replyingTo: 'رد على @{u}', cancel: 'إلغاء', deleteComment: 'حذف', deleted: 'تم الحذف', commentsOff: 'صاحب المقطع أوقف التعليقات', followersOnly: 'التعليق للمتابِعين فقط', blocked: 'غير متاح بسبب الحظر',
  n_follow_request: 'طلب متابعتك', n_follow_accept: 'وافق على طلب متابعتك', n_reply: 'ردّ على تعليقك: {text}',
  reports: 'التبليغات', openReports: 'مفتوحة', closedReports: 'محسومة', noReports: 'لا توجد تبليغات', reporter: 'المُبلِّغ', target: 'المُبلَّغ عنه',
  a_dismiss: 'رفض التبليغ', a_hide_video: 'إخفاء المقطع', a_delete_comment: 'حذف التعليق', a_ban_user: 'إيقاف الحساب', t_video: 'مقطع', t_user: 'حساب', t_comment: 'تعليق', removeFollower: 'إزالة'
});
Object.assign(en, {
  settings: 'Settings & privacy', secAccount: 'Account', secPrivacy: 'Privacy', secRequests: 'Follow requests', secBlocked: 'Blocked accounts', secSoon: 'Not available yet',
  privateAccount: 'Private account', privateAccountSub: 'Only followers you approve can watch your clips. Pending requests are auto-approved if you switch back to public.',
  whoComments: 'Who can comment on my clips', cp_everyone: 'Everyone', cp_followers: 'Followers only', cp_nobody: 'No one',
  allowDuet: 'Allow duets of my clips', allowDuetSub: 'Others can film beside your clip in a split screen.', allowStitch: 'Allow stitches of my clips', allowStitchSub: 'Others can take up to 5 seconds of your clip and continue it.',
  duet: 'Duet', stitch: 'Stitch', duetWith: 'Duet with', stitchWith: 'Stitch with', sourceUnavailable: 'Source unavailable', remixOff: 'The creator turned this remix off',
  duetHint: 'The source clip will play beside you while you record', stitchHint: 'Your recording will be appended after the chosen segment', stitchPick: 'Pick up to 5 seconds from the source', stitchRange: 'Source segment', stitchThenRecord: 'Next: record your continuation',
  layoutLR: 'Side by side', layoutTB: 'Top and bottom', sourceRight: 'Source on the right', sourceLeft: 'Source on the left', sourceTop: 'Source on top', sourceBottom: 'Source at the bottom',
  volSource: 'Source volume', volMe: 'My volume', audioMix: 'Audio mix', remixes: 'Duets & stitches', noRemixes: 'No remixes yet', n_remix: 'remixed your clip', n_remix_duet: 'added a duet of your clip', n_remix_stitch: 'added a stitch of your clip',
  whoMessages: 'Who can message me', whoMessagesSub: 'Applied with blocking and private accounts on every send.', mp_everyone: 'Everyone', mp_followers: 'People I follow only', mp_mutual: 'Mutual follows only', mp_nobody: 'No one',
  message: 'Message', drafts: 'Drafts', draft: 'Draft', noDrafts: 'No drafts', noScheduled: 'Nothing scheduled', draftSaved: 'Draft saved', scheduledOk: 'Scheduled', publishNow: 'Publish now', saveDraft: 'Save as draft', schedulePublish: 'Schedule publish', scheduleAt: 'Publish at', publishWhen: 'When should it go live?', scheduleNeed: 'Pick a valid time (at least 30 seconds and at most 30 days from now)', scheduled: 'Scheduled', scheduledFor: 'Publishes: {d}', confirmDeleteDraft: 'Delete this draft?',
  noConversations: 'No messages yet', noConversationsSub: 'Start a conversation from a profile with the Message button.', messagePh: 'Write a message…', noMessages: 'Start the conversation', shareClip: 'Share a clip', sharedClip: 'Shared clip', clipUnavailable: 'Clip unavailable', deleteMessage: 'Delete message', messageDeleted: 'Message deleted',
  messagesOff: 'This account is not accepting messages', msgFollowersOnly: 'Only people this account follows can message them', msgMutualOnly: 'Only mutual follows can message this account',
  changePassword: 'Change password', currentPassword: 'Current password', newPassword: 'New password (min 8 chars)', passwordChanged: 'Password changed; other devices signed out',
  badPassword: 'Current password is wrong', logoutAll: 'Log out of all devices', logoutAllConfirm: 'You will be logged out everywhere, including here. Continue?',
  editProfileLink: 'Edit profile (name, bio, photo)', noRequests: 'No follow requests', noBlocked: 'You have not blocked anyone', accept: 'Accept', decline: 'Decline', unblock: 'Unblock',
  soonList: 'Two-factor auth · account deletion · data download — not built yet, so they are not offered.',
  serverOnly: 'Real settings work only with the server (VPS) version. This is the local demo.',
  requested: 'Requested', requestSent: 'Follow request sent', privateProfile: 'This account is private', privateProfileSub: 'Follow this account to see its clips once approved.',
  blockedProfile: 'You blocked this account', block: 'Block', blockConfirm: 'Block @{u}? Neither of you will see the other\'s content and follows are removed.', blockedOk: 'Blocked', unblockedOk: 'Unblocked',
  more: 'More', copyLink: 'Copy link', report: 'Report', reportVideo: 'Report clip', reportUser: 'Report account', reportComment: 'Report comment', reportDetails: 'Extra details (optional)',
  reportSent: 'Thanks, your report reached the moderators', alreadyReported: 'You already reported this', reportReason: 'Reason',
  r_spam: 'Spam', r_harassment: 'Harassment or bullying', r_hate: 'Hate speech', r_violence: 'Violence or danger', r_nudity: 'Inappropriate content', r_scam: 'Scam or fake product', r_ip: 'Intellectual property', r_other: 'Other',
  reply: 'Reply', replyingTo: 'Replying to @{u}', cancel: 'Cancel', deleteComment: 'Delete', deleted: 'Deleted', commentsOff: 'Comments are turned off', followersOnly: 'Only followers can comment', blocked: 'Unavailable due to blocking',
  n_follow_request: 'requested to follow you', n_follow_accept: 'accepted your follow request', n_reply: 'replied to your comment: {text}',
  reports: 'Reports', openReports: 'Open', closedReports: 'Resolved', noReports: 'No reports', reporter: 'Reporter', target: 'Reported',
  a_dismiss: 'Dismiss', a_hide_video: 'Hide clip', a_delete_comment: 'Delete comment', a_ban_user: 'Suspend account', t_video: 'Clip', t_user: 'Account', t_comment: 'Comment', removeFollower: 'Remove'
});


// ===== المرحلة 2: الاستوديو ومكتبة الأصوات (© 2026 وطن النهار) =====
Object.assign(ar, {
  studio: 'الاستوديو', studioHint: 'صوّر من الكاميرا أو اختر ملفاً، ثم قصّ وأضف نصاً أو فلترًا قبل النشر.',
  recordCam: 'تصوير', recordCamSub: 'الكاميرا والميكروفون من المتصفح — حتى 3 دقائق', recMaxReached: 'وصلت للحد الأقصى ({n}) — توقف التصوير تلقائياً', pickHintStudio: 'MP4 أو WebM أو MOV — حتى 3 دقائق',
  startRec: 'بدء التصوير', stopRec: 'إيقاف', flipCam: 'قلب الكاميرا', recEmpty: 'لم يُحفظ أي تصوير',
  camDenied: 'لم يُسمح بالوصول للكاميرا أو الميكروفون. اسمح بالإذن من إعدادات المتصفح ثم حاول مرة أخرى.',
  camMissing: 'لا توجد كاميرا على هذا الجهاز.', camBusy: 'الكاميرا مشغولة في تطبيق آخر.', camInsecure: 'التصوير يحتاج صفحة آمنة (https أو localhost).',
  camFail: 'تعذر تشغيل الكاميرا.', camNoMic: 'تم التصوير بدون ميكروفون.',
  noRecorderHint: 'تعذّر تسجيل الفيديو في هذا المتصفح. حدّث المتصفح أو جرّب متصفحاً آخر، أو اختر مقطعاً جاهزاً من جهازك.', tapToStartCam: 'المس المعاينة لتشغيل الكاميرا',
  editClip: 'تحرير المقطع', trimRange: 'القص', speed: 'السرعة', filters: 'الفلاتر',
  flt_none: 'بدون', flt_gray: 'رمادي', flt_contrast: 'واضح', flt_warm: 'دافئ', flt_cool: 'بارد', flt_vintage: 'قديم',
  textOverlay: 'نص على المقطع', textPh: 'اكتب نصاً…', textColor: 'اللون', textSize: 'الحجم', textPos: 'الموضع', addText: 'إضافة نص',
  posTop: 'أعلى', posMid: 'وسط', posBot: 'أسفل',
  volOrig: 'صوت المقطع', volSound: 'صوت المكتبة', setCover: 'اعتماد هذه اللقطة غلافاً', coverSet: 'تم اختيار الغلاف', coverFail: 'تعذر التقاط الغلاف',
  exportNext: 'متابعة', exporting: 'جارٍ التصدير', preparing: 'جارٍ التجهيز…', uploadingPct: 'جارٍ الرفع {n}٪', serverProcessing: 'جارٍ المعالجة على الخادم…',
  exportHintServer: 'يُرفع مقطعك الأصلي مباشرة بلا انتظار، وتُطبَّق التعديلات (القص، السرعة، الفلتر، النص) على الخادم خلال ثوانٍ.', exportFail: 'فشل التصدير. جرّب متصفحاً أحدث أو اختر ملفاً أقصر.',
  exportHint: 'يُجهَّز المقطع داخل المتصفح (الفلاتر والنصوص تُدمج في الصورة)، ثم يحوّله الخادم تلقائياً ليعمل على كل الأجهزة.',
  saveAsSound: 'حفظ صوت هذا المقطع في المكتبة ليُعاد استخدامه', backEdit: 'العودة للتحرير',
  processingNote: 'جارٍ تجهيز المقطع… سيظهر للجميع عند الانتهاء', publishedProcessing: 'تم النشر! جارٍ تجهيز المقطع… سيظهر للجميع خلال دقائق',
  uploadFailed: 'تعذّر نشر المقطع. حاول مرة أخرى بعد قليل.', uploadNetFail: 'انقطع الاتصال أثناء الرفع. تأكد من الإنترنت وحاول مرة أخرى.', rawUploadNote: 'لا يدعم متصفحك تحرير هذا الملف — سيُنشر كما هو ويُجهَّز تلقائياً على الخادم.',
  badVideo: 'تعذر قراءة ملف الفيديو', videoTooLong: 'المقطع أطول من الحد ({n} ثانية)',
  soundLibrary: 'مكتبة الأصوات', soundLibNote: 'الأصوات هنا يرفعها المستخدمون أو تُستخرج من مقاطعهم. لا توجد مقاطع موسيقية محفوظة الحقوق في المكتبة. بلّغ عن أي صوت مخالف.',
  uploadSound: 'رفع صوت (ملف صوت أو مقطع لاستخراج الصوت)', soundTitle: 'اسم الصوت', soundTitlePh: 'مثال: نغمة قصيرة',
  publishSound: 'إضافة للمكتبة', soundSaved: 'أُضيف الصوت', noSounds: 'لا أصوات بعد', noSoundsSub: 'ارفع صوتاً أو استخرجه من مقطعك.',
  useSound: 'استخدام هذا الصوت', usingSound: 'سيُستخدم الصوت', clipsWithSound: 'مقاطع بهذا الصوت',
  usedBy: '{n} استخدام', reportSound: 'تبليغ عن الصوت', soundHidden: 'هذا الصوت غير متاح',
  badSound: 'ملف الصوت غير صالح', soundTooLong: 'الصوت أطول من الحد المسموح', noAudio: 'لا يوجد مسار صوتي في الملف',
  t_sound: 'صوت', a_hide_sound: 'إخفاء الصوت'
});
Object.assign(en, {
  studio: 'Studio', studioHint: 'Record from the camera or pick a file, then trim and add text or a filter before publishing.',
  recordCam: 'Record', recordCamSub: 'Camera and microphone in the browser — up to 3 minutes', recMaxReached: 'Reached the limit ({n}) — recording stopped automatically', pickHintStudio: 'MP4, WebM or MOV — up to 3 minutes',
  startRec: 'Start recording', stopRec: 'Stop', flipCam: 'Flip camera', recEmpty: 'Nothing was recorded',
  camDenied: 'Camera or microphone permission was denied. Allow it in the browser settings and try again.',
  camMissing: 'No camera was found on this device.', camBusy: 'The camera is in use by another app.', camInsecure: 'Recording needs a secure page (https or localhost).',
  camFail: 'Could not start the camera.', camNoMic: 'Recording without a microphone.',
  noRecorderHint: 'Video recording isn’t available in this browser. Update it or try another browser, or pick an existing clip from your device.', tapToStartCam: 'Tap the preview to start the camera',
  editClip: 'Edit clip', trimRange: 'Trim', speed: 'Speed', filters: 'Filters',
  flt_none: 'None', flt_gray: 'Gray', flt_contrast: 'Crisp', flt_warm: 'Warm', flt_cool: 'Cool', flt_vintage: 'Vintage',
  textOverlay: 'On-screen text', textPh: 'Type text…', textColor: 'Color', textSize: 'Size', textPos: 'Position', addText: 'Add text',
  posTop: 'Top', posMid: 'Middle', posBot: 'Bottom',
  volOrig: 'Clip volume', volSound: 'Library sound volume', setCover: 'Use this frame as cover', coverSet: 'Cover saved', coverFail: 'Could not capture a cover',
  exportNext: 'Continue', exporting: 'Exporting', preparing: 'Preparing…', uploadingPct: 'Uploading {n}%', serverProcessing: 'Processing on the server…',
  exportHintServer: 'Your original clip uploads straight away, and your edits (trim, speed, filter, text) are applied on the server in seconds.', exportFail: 'Export failed. Try a newer browser or a shorter file.',
  exportHint: 'The clip is prepared in your browser (filters and text are baked into the picture), then the server converts it so it plays on every device.',
  saveAsSound: 'Save this clip’s sound to the library so others can reuse it', backEdit: 'Back to edit',
  processingNote: 'Preparing your clip… it will be visible to everyone when ready', publishedProcessing: 'Posted! Preparing your clip… it will be visible to everyone in a few minutes',
  uploadFailed: 'Could not post the clip. Please try again shortly.', uploadNetFail: 'The connection dropped during upload. Check your internet and try again.', rawUploadNote: 'Your browser can’t edit this file — it will be posted as is and prepared on the server.',
  badVideo: 'Could not read the video file', videoTooLong: 'The clip is longer than the limit ({n} seconds)',
  soundLibrary: 'Sound library', soundLibNote: 'Sounds here are uploaded by users or extracted from their clips. The library does not ship copyrighted music. Report anything that should not be here.',
  uploadSound: 'Upload a sound (audio file, or a video to extract audio from)', soundTitle: 'Sound name', soundTitlePh: 'e.g. short tone',
  publishSound: 'Add to library', soundSaved: 'Sound added', noSounds: 'No sounds yet', noSoundsSub: 'Upload a sound or extract one from your clip.',
  useSound: 'Use this sound', usingSound: 'Using sound', clipsWithSound: 'Clips with this sound',
  usedBy: '{n} uses', reportSound: 'Report sound', soundHidden: 'This sound is not available',
  badSound: 'Invalid sound file', soundTooLong: 'The sound is longer than allowed', noAudio: 'The file has no audio track',
  t_sound: 'Sound', a_hide_sound: 'Hide sound'
});


// ===== الدخول بحساب Google (© 2026 وطن النهار) =====
Object.assign(ar, {
  continueWithGoogle: 'المتابعة بحساب Google',
  orDivider: 'أو',
  badGoogle: 'تعذر الدخول بحساب Google. حاول مرة أخرى.',
  googleDisabled: 'الدخول بحساب Google غير مفعّل حالياً.',
  googleUnavailable: 'تعذر تحميل زر Google. حدّث الصفحة ثم حاول.',
  googleLinked: 'هذا البريد مرتبط بحساب Google آخر.',
  privacyPolicy: 'سياسة الخصوصية', termsOfUse: 'شروط الاستخدام',
  aboutUs: 'من نحن', creatorGuides: 'أدلة الصنّاع', helpCenter: 'المساعدة', communityGuidelines: 'إرشادات المجتمع', contactUs: 'اتصل بنا'
});
Object.assign(en, {
  continueWithGoogle: 'Continue with Google',
  orDivider: 'or',
  badGoogle: 'Google sign-in failed. Please try again.',
  googleDisabled: 'Google sign-in is not enabled.',
  googleUnavailable: 'Could not load the Google button. Refresh and try again.',
  googleLinked: 'This email is already linked to a different Google account.',
  privacyPolicy: 'Privacy policy', termsOfUse: 'Terms of use',
  aboutUs: 'About', creatorGuides: 'Creator guides', helpCenter: 'Help', communityGuidelines: 'Community guidelines', contactUs: 'Contact'
});

// ===== البث المباشر والمكالمات (© 2026 وطن النهار) =====
Object.assign(ar, {
  goLive: 'بث مباشر', liveNow: 'مباشر', liveTitlePh: 'عنوان البث (اختياري)', startLive: 'ابدأ البث', endLive: 'إنهاء البث', endLiveQ: 'إنهاء البث المباشر؟',
  saveLiveClip: 'حفظ آخر ٣ دقائق من البث كمقطع في ملفي', saveLiveNote: 'يُحوَّل ويُنشر تلقائياً خلال دقائق.', liveEnded: 'انتهى البث', liveEndedBy: 'أنهى المشرف هذا البث', liveDropped: 'انقطع اتصال المضيف — انتهى البث',
  hostReconnecting: 'انقطع اتصال المضيف… بانتظار عودته', reconnecting: 'جارٍ إعادة الاتصال…', viewersN: '{n} مشاهد', liveComment: 'أضف تعليقاً…', send: 'إرسال',
  deleteComment: 'حذف التعليق', blockViewer: 'حظر هذا المشاهد', blockedViewer: 'تم حظر المشاهد وإخراجه', liveFull: 'البث ممتلئ حالياً', liveOff: 'البث المباشر غير مفعّل على هذا الخادم',
  liveStartFail: 'تعذّر بدء البث — تحقق من الاتصال وحاول مجدداً', liveJoinFail: 'تعذّر الاتصال بالبث', tapForSound: 'اضغط لتشغيل الصوت', enableCam: 'تشغيل الكاميرا والمايك',
  camDenied: 'لم يُسمح بالكاميرا أو المايك — فعّلها من إعدادات المتصفح', flipCam: 'تبديل الكاميرا', liveSummary: 'ملخص البث', liveDuration: 'المدة', peakViewers: 'أعلى عدد مشاهدين', hearts: 'القلوب',
  liveSavedOk: 'حُفظ البث كمقطع في ملفك', liveSaving: 'جارٍ رفع آخر ٣ دقائق…', liveSaveFail: 'تعذّر حفظ البث كمقطع', watchClip: 'شاهد المقطع', resumeLive: 'لديك بث جارٍ — متابعة', liveStartedToast: '{name} بدأ بثاً مباشراً',
  n_live: 'بدأ بثاً مباشراً', watchLive: 'شاهد', liveConfirmLeave: 'سينتهي البث إذا غادرت الصفحة.', liveAdminEnd: 'إنهاء البث (مشرف)',
  call: 'اتصال', voiceCall: 'مكالمة صوتية', videoCall: 'مكالمة فيديو', calling: 'جارٍ الاتصال…', ringing: 'يرنّ…', incomingVoice: 'مكالمة صوتية واردة', incomingVideo: 'مكالمة فيديو واردة',
  acceptCall: 'رد', declineCall: 'رفض', endCall: 'إنهاء', mute: 'كتم', unmute: 'إلغاء الكتم', camOff: 'إيقاف الكاميرا', camOn: 'تشغيل الكاميرا', speaker: 'السماعة',
  callDeclined: 'رُفضت المكالمة', callNoAnswer: 'لا يوجد رد', callEnded: 'انتهت المكالمة', callBusy: 'المستخدم في مكالمة أخرى', callNotAllowed: 'الاتصال متاح فقط بين المتابعين المتبادلين أو من بينكما محادثة',
  callBlocked: 'لا يمكن الاتصال بهذا الحساب', callFail: 'تعذّر الاتصال', callConnecting: 'جارٍ الربط…', callOffline: 'الطرف الآخر ليس على الموقع الآن — سيصله إشعار مكالمة فائتة إن لم يرد',
  slowDown: 'تمهّل قليلاً ثم حاول مجدداً', n_call_missed_audio: 'مكالمة صوتية فائتة', n_call_missed_video: 'مكالمة فيديو فائتة', callBack: 'معاودة الاتصال', micDenied: 'لم يُسمح بالمايك'
});
Object.assign(en, {
  goLive: 'Go live', liveNow: 'LIVE', liveTitlePh: 'Stream title (optional)', startLive: 'Start live', endLive: 'End live', endLiveQ: 'End the live stream?',
  saveLiveClip: 'Save the last 3 minutes as a clip on my profile', saveLiveNote: 'It is converted and published automatically within minutes.', liveEnded: 'Live ended', liveEndedBy: 'An admin ended this live', liveDropped: 'The host disconnected — live ended',
  hostReconnecting: 'Host disconnected… waiting for them to return', reconnecting: 'Reconnecting…', viewersN: '{n} watching', liveComment: 'Add a comment…', send: 'Send',
  deleteComment: 'Delete comment', blockViewer: 'Block this viewer', blockedViewer: 'Viewer blocked and removed', liveFull: 'This live is full right now', liveOff: 'Live is not enabled on this server',
  liveStartFail: 'Could not start the live — check your connection and retry', liveJoinFail: 'Could not connect to the live', tapForSound: 'Tap to play sound', enableCam: 'Turn on camera & mic',
  camDenied: 'Camera or microphone was blocked — allow it in browser settings', flipCam: 'Flip camera', liveSummary: 'Live summary', liveDuration: 'Duration', peakViewers: 'Peak viewers', hearts: 'Hearts',
  liveSavedOk: 'Your live was saved as a clip', liveSaving: 'Uploading the last 3 minutes…', liveSaveFail: 'Could not save the live as a clip', watchClip: 'Watch clip', resumeLive: 'You have a live in progress — resume', liveStartedToast: '{name} started a live',
  n_live: 'started a live', watchLive: 'Watch', liveConfirmLeave: 'The live will end if you leave.', liveAdminEnd: 'End live (admin)',
  call: 'Call', voiceCall: 'Voice call', videoCall: 'Video call', calling: 'Calling…', ringing: 'Ringing…', incomingVoice: 'Incoming voice call', incomingVideo: 'Incoming video call',
  acceptCall: 'Accept', declineCall: 'Decline', endCall: 'End', mute: 'Mute', unmute: 'Unmute', camOff: 'Camera off', camOn: 'Camera on', speaker: 'Speaker',
  callDeclined: 'Call declined', callNoAnswer: 'No answer', callEnded: 'Call ended', callBusy: 'User is on another call', callNotAllowed: 'Calls are only between mutual followers or people you already chat with',
  callBlocked: 'You cannot call this account', callFail: 'Call failed', callConnecting: 'Connecting…', callOffline: 'They are not on the site right now — they will see a missed call if they do not answer',
  slowDown: 'Slow down a little and try again', n_call_missed_audio: 'Missed voice call', n_call_missed_video: 'Missed video call', callBack: 'Call back', micDenied: 'Microphone was blocked'
});

// ===== العملات وهدايا البث (© 2026 وطن النهار) =====
Object.assign(ar, {
  demoMode: 'وضع تجريبي', demoCoinsNote: 'بوابة الدفع غير مربوطة بعد — الشحن هنا مجاني للتجربة ولا يُخصم أي مبلغ حقيقي.',
  demoPayoutNote: 'الأرباح الحالية من عملات تجريبية — طلبات السحب تُراجع فقط ولا تُحوَّل أموال حقيقية حتى تفعيل الدفع.',
  pkg_small: 'باقة صغيرة', pkg_medium: 'باقة متوسطة', pkg_large: 'باقة كبيرة', bonus: 'هدية',
  demoCoinsAdded: 'أُضيفت {n} عملة (وضع تجريبي)', coinsAdded: 'أُضيفت {n} عملة', coinsAddedShort: 'تم شحن العملات ✅', payFailed: 'لم تكتمل عملية الدفع',
  demoCap: 'وصلت للحد اليومي للشحن التجريبي', payNotReady: 'الدفع غير متاح حالياً', buyFail: 'تعذّر الشحن — حاول مجدداً',
  sentGift: 'أرسل {gift}', topGifters: 'أكبر الداعمين', noGiftersYet: 'لا هدايا بعد — كن أول داعم!', sendGift: 'إرسال هدية', recharge: 'شحن', quantity: 'العدد',
  notEnoughCoins: 'رصيدك من العملات لا يكفي — اشحن أولاً', giftFail: 'تعذّر إرسال الهدية', diamonds: 'الألماس',
  myCoins: 'عملاتي', myEarnings: 'أرباحي', walletSec: 'المحفظة والأرباح', coinBalance: 'رصيد العملات', coinsUse: 'استخدمها لإرسال هدايا في البث المباشر',
  rechargeCoins: 'شحن العملات', coinsTermsShort: 'العملات والهدايا عناصر افتراضية غير قابلة للاسترداد.', coinHistory: 'سجل العملات', noCoinHistory: 'لا حركات بعد',
  earningsSub: 'ألماس من هدايا البث وطلبات السحب',
  led_purchase: 'شحن عملات', led_grant: 'منحة من الإدارة', led_gift_sent: 'هدية مرسلة', led_gift_received: 'هدية مستلمة', led_payout_hold: 'طلب سحب', led_payout_refund: 'إرجاع سحب مرفوض',
  diamondBalance: 'رصيد الألماس', approxValue: 'القيمة التقريبية', lifetimeDiamonds: 'كل ما كسبته', giftsReceived: 'هدايا مستلمة',
  earnExplain: 'تحصل على {share}٪ من قيمة كل هدية على شكل ألماس، وكل ألماسة ≈ {value} د.ك عند السحب.',
  requestPayout: 'طلب سحب الأرباح', payoutPendingNote: 'لديك طلب سحب قيد المراجعة: 💎 {n} ({v})', payoutMinNote: 'أقل مبلغ للسحب 💎 {n} (≈ {v})',
  payoutAmount: 'عدد الألماس', accountName: 'اسم صاحب الحساب', ibanLabel: 'رقم الآيبان (IBAN)', payoutNote: 'ملاحظة (اختياري)',
  payoutManual: 'يُراجع كل طلب يدوياً من الإدارة ثم يُحوَّل المبلغ لحسابك البنكي. يُحجز الألماس حتى البت في الطلب، ويُعاد لرصيدك إن رُفض.',
  sendPayoutReq: 'إرسال طلب السحب', payoutHistory: 'طلبات السحب', po_pending: 'قيد المراجعة', po_approved: 'موافق عليه', po_rejected: 'مرفوض',
  giftHistory: 'الهدايا المستلمة', noGiftsYet: 'لا هدايا بعد', noGiftsYetSub: 'ابدأ بثاً مباشراً ليرسل لك متابعوك الهدايا.',
  payoutSent: 'أُرسل طلب السحب ✅', payoutMinErr: 'المبلغ أقل من الحد الأدنى للسحب', notEnoughDiamonds: 'رصيد الألماس لا يكفي', payoutPendingErr: 'لديك طلب سحب قيد المراجعة', payoutFail: 'تعذّر تنفيذ الطلب',
  giftRevenue: 'إيرادات هدايا البث', adminDemoNote: 'الدفع غير مربوط: كل العملات تجريبية — لا تحوّل أي مبلغ لطلبات السحب الموسومة «تجريبي».',
  giftCoinsSpent: 'عملات أُنفقت على الهدايا', platformShare: 'نصيب المنصة', hostsDiamonds: 'ألماس صنّاع المحتوى', pendingPayouts: 'سحوبات معلّقة', coinsSold: 'عملات مباعة', grantedCoins: 'عملات ممنوحة',
  payoutRequests: 'طلبات السحب', approve: 'موافقة', reject: 'رفض', noPayouts: 'لا طلبات', grantCoins: 'منح عملات', usernameLabel: 'اسم المستخدم', coinsLabel: 'عدد العملات', topHosts: 'أعلى صنّاع المحتوى',
  approveNoteQ: 'ملاحظة للمستخدم (اختياري) — حوّل المبلغ يدوياً ثم وافق', rejectNoteQ: 'سبب الرفض (يظهر للمستخدم)', payoutApproved: 'تمت الموافقة', payoutRejected: 'رُفض الطلب وأُعيد الألماس',
  granted: 'مُنح {n} عملة لـ @{u} — الرصيد {b}', noSuchUser: 'المستخدم غير موجود', grantFail: 'تعذّر المنح'
});
Object.assign(en, {
  demoMode: 'Demo mode', demoCoinsNote: 'No payment gateway is connected yet — recharging here is free for testing and no real money is charged.',
  demoPayoutNote: 'Current earnings come from demo coins — payout requests are reviewed only; no real money is sent until payments go live.',
  pkg_small: 'Small pack', pkg_medium: 'Medium pack', pkg_large: 'Large pack', bonus: 'bonus',
  demoCoinsAdded: '{n} coins added (demo)', coinsAdded: '{n} coins added', coinsAddedShort: 'Coins added ✅', payFailed: 'Payment was not completed',
  demoCap: 'Daily demo recharge limit reached', payNotReady: 'Payments are not available right now', buyFail: 'Recharge failed — try again',
  sentGift: 'sent {gift}', topGifters: 'Top gifters', noGiftersYet: 'No gifts yet — be the first!', sendGift: 'Send a gift', recharge: 'Recharge', quantity: 'Quantity',
  notEnoughCoins: 'Not enough coins — recharge first', giftFail: 'Could not send the gift', diamonds: 'Diamonds',
  myCoins: 'My coins', myEarnings: 'My earnings', walletSec: 'Wallet & earnings', coinBalance: 'Coin balance', coinsUse: 'Use them to send gifts in live streams',
  rechargeCoins: 'Recharge coins', coinsTermsShort: 'Coins and gifts are non-refundable virtual items.', coinHistory: 'Coin history', noCoinHistory: 'No activity yet',
  earningsSub: 'Diamonds from live gifts and payouts',
  led_purchase: 'Recharge', led_grant: 'Admin grant', led_gift_sent: 'Gift sent', led_gift_received: 'Gift received', led_payout_hold: 'Payout request', led_payout_refund: 'Rejected payout returned',
  diamondBalance: 'Diamond balance', approxValue: 'Approx. value', lifetimeDiamonds: 'Lifetime earned', giftsReceived: 'Gifts received',
  earnExplain: 'You receive {share}% of each gift as diamonds; each diamond ≈ KWD {value} at payout.',
  requestPayout: 'Request a payout', payoutPendingNote: 'You have a payout under review: 💎 {n} ({v})', payoutMinNote: 'Minimum payout is 💎 {n} (≈ {v})',
  payoutAmount: 'Diamonds', accountName: 'Account holder name', ibanLabel: 'IBAN', payoutNote: 'Note (optional)',
  payoutManual: 'Every request is reviewed manually, then transferred to your bank account. Diamonds are held until a decision and returned if rejected.',
  sendPayoutReq: 'Send payout request', payoutHistory: 'Payout requests', po_pending: 'Under review', po_approved: 'Approved', po_rejected: 'Rejected',
  giftHistory: 'Gifts received', noGiftsYet: 'No gifts yet', noGiftsYetSub: 'Go live so your followers can send you gifts.',
  payoutSent: 'Payout request sent ✅', payoutMinErr: 'Amount is below the minimum payout', notEnoughDiamonds: 'Not enough diamonds', payoutPendingErr: 'You already have a payout under review', payoutFail: 'Request failed',
  giftRevenue: 'Live gift revenue', adminDemoNote: 'Payments not connected: all coins are demo — do not transfer money for payouts marked “demo”.',
  giftCoinsSpent: 'Coins spent on gifts', platformShare: 'Platform share', hostsDiamonds: 'Creator diamonds', pendingPayouts: 'Pending payouts', coinsSold: 'Coins sold', grantedCoins: 'Coins granted',
  payoutRequests: 'Payout requests', approve: 'Approve', reject: 'Reject', noPayouts: 'No requests', grantCoins: 'Grant coins', usernameLabel: 'Username', coinsLabel: 'Coins', topHosts: 'Top creators',
  approveNoteQ: 'Note to the user (optional) — transfer the money manually, then approve', rejectNoteQ: 'Reason for rejection (shown to the user)', payoutApproved: 'Approved', payoutRejected: 'Rejected and diamonds returned',
  granted: 'Granted {n} coins to @{u} — balance {b}', noSuchUser: 'User not found', grantFail: 'Grant failed'
});

// ===== حذف الفيديو (© 2026 وطن النهار) =====
Object.assign(ar, { deleteVideo: 'حذف الفيديو', deleteVideoQ: 'متأكد تبي تحذف هالفيديو؟ ما تقدر ترجعه', videoDeleted: 'تم حذف الفيديو', deleteVideoFail: 'تعذّر حذف الفيديو — حاول مرة ثانية', deleteVideoForbidden: 'ما تقدر تحذف فيديو غيرك', videoOptions: 'خيارات الفيديو', watchVideo: 'مشاهدة الفيديو' });
Object.assign(en, { deleteVideo: 'Delete video', deleteVideoQ: 'Are you sure you want to delete this video? This cannot be undone.', videoDeleted: 'Video deleted', deleteVideoFail: 'Could not delete the video — try again', deleteVideoForbidden: 'You can only delete your own videos', videoOptions: 'Video options', watchVideo: 'Watch video' });

// ===== نسيت كلمة السر (© 2026 وطن النهار) =====
Object.assign(ar, { forgotPw: 'نسيت كلمة السر؟', forgotTitle: 'استعادة كلمة المرور', forgotIntro: 'اكتب البريد الإلكتروني اللي سجّلت فيه، ونرسل لك رابط تختار فيه كلمة مرور جديدة.', sendResetLink: 'أرسل رابط الاستعادة', forgotSentTitle: 'تحقّق من بريدك', backToLogin: 'رجوع لتسجيل الدخول', resendLink: 'إرسال الرابط مرة أخرى', badEmail: 'اكتب بريداً إلكترونياً صحيحاً', resetTitle: 'كلمة مرور جديدة', resetIntro: 'اختر كلمة مرور جديدة لحسابك (8 أحرف على الأقل). بعد الحفظ يتم تسجيل الخروج من كل الأجهزة.', newPassword: 'كلمة المرور الجديدة', confirmPassword: 'تأكيد كلمة المرور', savePassword: 'حفظ كلمة المرور', pwMismatch: 'كلمتا المرور غير متطابقتين', resetInvalid: 'الرابط غير صالح أو انتهت صلاحيته (الرابط صالح 30 دقيقة ولمرة واحدة).', requestNewLink: 'اطلب رابطاً جديداً', resetDone: 'تم تغيير كلمة المرور ✅ سجّل الدخول بكلمة المرور الجديدة.', showPw: 'إظهار', googleHint: 'إذا كان حسابك مسجّلاً بـ Google، ما تحتاج كلمة مرور — استخدم زر «المتابعة باستخدام Google».' });
Object.assign(en, { forgotPw: 'Forgot password?', forgotTitle: 'Reset your password', forgotIntro: 'Enter the email you signed up with and we will send you a link to choose a new password.', sendResetLink: 'Send reset link', forgotSentTitle: 'Check your email', backToLogin: 'Back to log in', resendLink: 'Send the link again', badEmail: 'Enter a valid email address', resetTitle: 'New password', resetIntro: 'Choose a new password (at least 8 characters). Saving it logs you out on every device.', newPassword: 'New password', confirmPassword: 'Confirm password', savePassword: 'Save password', pwMismatch: 'Passwords do not match', resetInvalid: 'This link is invalid or has expired (links work once, for 30 minutes).', requestNewLink: 'Request a new link', resetDone: 'Password changed ✅ Log in with your new password.', showPw: 'Show', googleHint: 'If you signed up with Google you do not need a password — use “Continue with Google”.' });

// ===== خلفيات الأماكن الشهيرة (© 2026 وطن النهار) =====
Object.assign(ar, { bgTitle: 'الخلفية', bgHint: 'إضاءة جيدة وابتعد خطوة لأفضل نتيجة', bgNone: 'بدون خلفية', bgLoading: 'جارٍ تجهيز الخلفية…', bgUnsupported: 'تغيير الخلفية غير مدعوم على هذا الجهاز أو المتصفح — حدّث المتصفح أو جرّب سفاري/كروم.', bgFail: 'تعذّر تشغيل الخلفيات على هذا الجهاز، تقدر تصوّر بدون خلفية.', bgLocked: 'ما تقدر تغيّر الخلفية أثناء التسجيل' });
Object.assign(en, { bgTitle: 'Background', bgHint: 'Good light and one step back work best', bgNone: 'No background', bgLoading: 'Preparing background…', bgUnsupported: 'Background replacement is not supported on this device or browser — update it or try Safari/Chrome.', bgFail: 'Backgrounds could not start on this device; you can record without one.', bgLocked: 'You cannot change the background while recording' });

// ===== «روّج فيديوك» — حملات الترويج بالعملات (© 2026 وطن النهار) =====
Object.assign(ar, {
  promote: 'روّج', promoteVideo: 'روّج فيديوك', myCampaigns: 'حملاتي', sponsored: 'مُموَّل', newCampaign: 'حملة جديدة',
  pr_stepGoal: 'الهدف', pr_stepAudience: 'الجمهور', pr_stepBudget: 'الميزانية والمدة', pr_stepReview: 'المراجعة',
  pr_goalQ: 'شنو تبي من هالترويج؟', pr_obj_views: 'مشاهدات أكثر', pr_obj_viewsSub: 'نعرض فيديوك لناس أكثر في «لك»',
  pr_obj_profile: 'زيارات للملف/المتجر', pr_obj_profileSub: 'زر يودّي المشاهد لملفك أو متجرك',
  pr_obj_follows: 'متابعين أكثر', pr_obj_followsSub: 'زر متابعة مباشر على الإعلان', pr_obj_messages: 'رسائل', pr_obj_messagesSub: 'زر مراسلة يفتح محادثة معك',
  pr_audSmart: 'ذكي (مُوصى به)', pr_audSmartSub: 'كليب كات يختار الجمهور تلقائياً حسب اهتمامات المشاهدين', pr_audManual: 'مخصّص', pr_audManualSub: 'اختر الدولة والعمر والجنس والاهتمامات',
  pr_gov: 'المحافظة', pr_govAll: 'كل المحافظات', gov_capital: 'العاصمة', gov_hawalli: 'حولي', gov_farwaniya: 'الفروانية', gov_ahmadi: 'الأحمدي', gov_jahra: 'الجهراء', gov_mubarak: 'مبارك الكبير',
  pr_age: 'العمر', pr_ageAll: 'كل الأعمار', pr_gender: 'الجنس', pr_g_all: 'الكل', pr_g_male: 'ذكور', pr_g_female: 'إناث', pr_interests: 'الاهتمامات', pr_noInterests: 'لا توجد وسوم بعد',
  pr_demoNote: 'الدولة والمحافظة والعمر والجنس تنطبق على اللي ضافوها بأنفسهم في إعداداتهم. اللي ما حدّد بياناته (والزوار بدون حساب) يشوف الإعلان عادي، عشان ما يوقف عرض حملتك.',
  pr_unknownShort: 'التقدير يشمل اللي ما حدّدوا دولتهم أو محافظتهم أو عمرهم أو جنسهم، لأنهم يشوفون الإعلان عادي.', pr_audSmall: 'جمهور صغير (أقل من 10 مستخدمين حالياً)', pr_audience: 'الجمهور المحتمل', pr_audOf: '{a} من أصل {b} مستخدم', pr_audUnknown: 'منهم {n} ما حدّدوا بياناتهم (نعتبرهم مطابقين)', pr_lt10: 'أقل من 10', pr_audAll: 'كل المستخدمين ({b}) + الزوار',
  pr_capWarn: 'جمهورك المحدد صغير، فممكن ما تنصرف كل الميزانية — والباقي يرجع لمحفظتك تلقائياً.', pr_capNote: 'الحد الأعلى المتوقع مع الاستهداف: {n} ظهور خلال المدة (المسجّلين فقط، {f} مرات لكل شخص يومياً كحد أقصى).',
  adProfile: 'بيانات الإعلانات (اختيارية)', adProfileNote: 'نستخدم هالبيانات بس عشان نعرض لك إعلانات تناسبك. ما تظهر في ملفك ولا يشوفها أحد، وتقدر تمسحها متى ما بغيت.',
  adGov: 'المحافظة', adAge: 'الفئة العمرية', adGender: 'الجنس', adUnset: 'غير محدد', adMale: 'ذكر', adFemale: 'أنثى', adNoSay: 'أفضّل عدم الذكر', adSaved: 'تم الحفظ',
  pr_budgetType: 'نوع الميزانية', pr_daily: 'يومية', pr_totalType: 'إجمالية', pr_coinsPerDay: 'عملة باليوم', pr_coinsTotal: 'عملة إجمالي', pr_days: 'المدة', pr_daysN: '{n} يوم', pr_day1: 'يوم واحد',
  pr_estimate: 'الوصول المتوقع', pr_estimateTag: 'تقدير', pr_impr: 'ظهور', pr_estimateHow: 'كل عملة ≈ {n} ظهور. الرقم الفعلي يعتمد على عدد المشاهدين النشطين.',
  pr_total: 'الإجمالي', pr_balance: 'رصيدك', pr_needCoins: 'رصيدك ما يكفي — اشحن عملات أولاً', pr_recharge: 'اشحن عملات', pr_min: 'أقل ميزانية {n} عملة',
  pr_next: 'التالي', pr_prev: 'السابق', pr_submit: 'أرسل الحملة ({n} عملة)', pr_submitted: 'تم إرسال الحملة ✅ بانتظار مراجعة الإدارة', pr_reviewNote: 'تنخصم العملات الحين. إذا انرفضت الحملة ترجع كاملة لمحفظتك، واللي ما ينصرف يرجع لك تلقائياً لما تخلص.',
  pr_pickVideo: 'اختر فيديو للترويج', pr_noVideos: 'ما عندك فيديوهات منشورة بعد', pr_privateAcc: 'حسابك خاص — خلّه عام عشان تقدر تروّج',
  pr_st_pending: 'قيد المراجعة', pr_st_active: 'نشطة', pr_st_paused: 'متوقفة مؤقتاً', pr_st_rejected: 'مرفوضة', pr_st_ended: 'منتهية', pr_st_cancelled: 'ملغاة',
  pr_impressions: 'مرات الظهور', pr_views: 'مشاهدات', pr_clicks: 'نقرات الزر', pr_follows: 'متابعين جدد', pr_spent: 'المصروف', pr_remaining: 'المتبقي', pr_refunded: 'المسترجع',
  pr_endsAt: 'تنتهي', pr_noCampaigns: 'ما عندك حملات بعد', pr_noCampaignsSub: 'روّج أي فيديو من فيديوهاتك ويوصل لناس أكثر', pr_cancel: 'إلغاء الحملة', pr_cancelQ: 'تلغي الحملة وترجع لك العملات كاملة؟', pr_cancelled: 'تم الإلغاء وإرجاع العملات',
  pr_reason: 'السبب', pr_end_budget: 'خلصت الميزانية', pr_end_endDate: 'انتهت المدة', pr_end_admin: 'أنهتها الإدارة', pr_end_videoDeleted: 'الفيديو انحذف', pr_end_byOwner: 'ألغيتها',
  cta_watchMore: 'شاهد المزيد', cta_visitProfile: 'زيارة الملف', cta_visitStore: 'زيارة المتجر', cta_follow: 'متابعة', cta_message: 'مراسلة',
  pr_admin: 'حملات الترويج', pr_tabPending: 'للمراجعة', pr_tabActive: 'نشطة', pr_tabEnded: 'منتهية', pr_of: '{a} من {b}', pr_approve: 'اعتماد', pr_reject: 'رفض وإرجاع العملات', pr_pause: 'إيقاف مؤقت', pr_resume: 'استئناف', pr_stop: 'إنهاء وإرجاع المتبقي',
  pr_rejectQ: 'سبب الرفض (يوصل للمعلن):', pr_noAdmin: 'لا توجد حملات هنا', pr_target: 'الاستهداف', pr_budget: 'الميزانية', pr_goal: 'الهدف',
  led_promo: 'حملة ترويج', led_promo_refund: 'استرجاع حملة ترويج',
  e_objective: 'اختر الهدف', e_budget: 'الميزانية غير صحيحة', e_days: 'المدة غير صحيحة', e_age: 'العمر غير صحيح', e_insufficient: 'رصيدك ما يكفي', e_tooMany: 'عندك 5 حملات مفتوحة — انتظر حتى تخلص وحدة', e_notPublished: 'الفيديو غير منشور', e_privateAccount: 'حسابك خاص — خلّه عام عشان تقدر تروّج'
});
Object.assign(en, {
  promote: 'Promote', promoteVideo: 'Promote your video', myCampaigns: 'My campaigns', sponsored: 'Sponsored', newCampaign: 'New campaign',
  pr_stepGoal: 'Goal', pr_stepAudience: 'Audience', pr_stepBudget: 'Budget & duration', pr_stepReview: 'Review',
  pr_goalQ: 'What do you want from this promotion?', pr_obj_views: 'More views', pr_obj_viewsSub: 'Show your video to more people in For You',
  pr_obj_profile: 'Profile/store visits', pr_obj_profileSub: 'A button that takes viewers to your profile or store',
  pr_obj_follows: 'More followers', pr_obj_followsSub: 'A direct follow button on the ad', pr_obj_messages: 'Messages', pr_obj_messagesSub: 'A message button that opens a chat with you',
  pr_audSmart: 'Smart (recommended)', pr_audSmartSub: 'ClipKat picks the audience automatically from viewer interests', pr_audManual: 'Custom', pr_audManualSub: 'Choose country, age, gender and interests',
  pr_gov: 'Governorate', pr_govAll: 'All governorates', gov_capital: 'Capital', gov_hawalli: 'Hawalli', gov_farwaniya: 'Farwaniya', gov_ahmadi: 'Ahmadi', gov_jahra: 'Jahra', gov_mubarak: 'Mubarak Al-Kabeer',
  pr_age: 'Age', pr_ageAll: 'All ages', pr_gender: 'Gender', pr_g_all: 'All', pr_g_male: 'Male', pr_g_female: 'Female', pr_interests: 'Interests', pr_noInterests: 'No hashtags yet',
  pr_demoNote: 'Country, governorate, age and gender apply to people who added them in their settings. Anyone who has not (and visitors without an account) still sees the ad, so your campaign keeps running.',
  pr_unknownShort: 'The estimate includes people who have not set their country, governorate, age or gender, since they still see the ad.', pr_audSmall: 'Small audience (fewer than 10 users for now)', pr_audience: 'Potential audience', pr_audOf: '{a} of {b} users', pr_audUnknown: '{n} of them have not set their details (counted as a match)', pr_lt10: 'fewer than 10', pr_audAll: 'All users ({b}) + visitors',
  pr_capWarn: 'Your audience is small, so the whole budget may not be spent — the rest is refunded to your wallet automatically.', pr_capNote: 'Expected maximum with this targeting: {n} impressions over the duration (registered users only, at most {f} per person per day).',
  adProfile: 'Ad details (optional)', adProfileNote: 'Used only to show you relevant ads. Never shown on your profile or to anyone, and you can clear them anytime.',
  adGov: 'Governorate', adAge: 'Age range', adGender: 'Gender', adUnset: 'Not set', adMale: 'Male', adFemale: 'Female', adNoSay: 'Prefer not to say', adSaved: 'Saved',
  pr_budgetType: 'Budget type', pr_daily: 'Daily', pr_totalType: 'Total', pr_coinsPerDay: 'coins / day', pr_coinsTotal: 'coins total', pr_days: 'Duration', pr_daysN: '{n} days', pr_day1: '1 day',
  pr_estimate: 'Estimated reach', pr_estimateTag: 'Estimate', pr_impr: 'impressions', pr_estimateHow: '1 coin ≈ {n} impressions. Actual delivery depends on how many viewers are active.',
  pr_total: 'Total', pr_balance: 'Your balance', pr_needCoins: 'Not enough coins — recharge first', pr_recharge: 'Recharge coins', pr_min: 'Minimum budget is {n} coins',
  pr_next: 'Next', pr_prev: 'Back', pr_submit: 'Submit campaign ({n} coins)', pr_submitted: 'Campaign submitted ✅ awaiting review', pr_reviewNote: 'Coins are deducted now. If the campaign is rejected you get everything back, and any unspent coins are refunded automatically when it ends.',
  pr_pickVideo: 'Pick a video to promote', pr_noVideos: 'You have no published videos yet', pr_privateAcc: 'Your account is private — make it public to promote',
  pr_st_pending: 'In review', pr_st_active: 'Active', pr_st_paused: 'Paused', pr_st_rejected: 'Rejected', pr_st_ended: 'Ended', pr_st_cancelled: 'Cancelled',
  pr_impressions: 'Impressions', pr_views: 'Views', pr_clicks: 'Button taps', pr_follows: 'New followers', pr_spent: 'Spent', pr_remaining: 'Remaining', pr_refunded: 'Refunded',
  pr_endsAt: 'Ends', pr_noCampaigns: 'No campaigns yet', pr_noCampaignsSub: 'Promote any of your videos to reach more people', pr_cancel: 'Cancel campaign', pr_cancelQ: 'Cancel the campaign and get all coins back?', pr_cancelled: 'Cancelled and refunded',
  pr_reason: 'Reason', pr_end_budget: 'Budget used up', pr_end_endDate: 'Duration ended', pr_end_admin: 'Ended by admin', pr_end_videoDeleted: 'Video deleted', pr_end_byOwner: 'Cancelled by you',
  cta_watchMore: 'Watch more', cta_visitProfile: 'Visit profile', cta_visitStore: 'Visit store', cta_follow: 'Follow', cta_message: 'Message',
  pr_admin: 'Promotions', pr_tabPending: 'Pending', pr_tabActive: 'Active', pr_tabEnded: 'Ended', pr_of: '{a} of {b}', pr_approve: 'Approve', pr_reject: 'Reject & refund', pr_pause: 'Pause', pr_resume: 'Resume', pr_stop: 'End & refund rest',
  pr_rejectQ: 'Rejection reason (sent to the advertiser):', pr_noAdmin: 'No campaigns here', pr_target: 'Targeting', pr_budget: 'Budget', pr_goal: 'Goal',
  led_promo: 'Promotion', led_promo_refund: 'Promotion refund',
  e_objective: 'Pick a goal', e_budget: 'Invalid budget', e_days: 'Invalid duration', e_age: 'Invalid age', e_insufficient: 'Not enough coins', e_tooMany: 'You have 5 open campaigns — wait for one to finish', e_notPublished: 'Video is not published', e_privateAccount: 'Your account is private — make it public to promote'
});

export let lang = localStorage.getItem('ck:lang') || 'ar';
export const brandName = () => BRAND[lang];

export function t(key, vars = {}) {
  let s = dict[lang][key] ?? dict.ar[key] ?? key;
  vars = { brand: brandName(), ...vars };
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
}
export function setLang(l) {
  lang = l; localStorage.setItem('ck:lang', l);
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
}
const loc = () => (lang === 'ar' ? 'ar-u-nu-latn' : 'en');
export const fmtNum = (n) => new Intl.NumberFormat(loc(), { notation: 'compact', maximumFractionDigits: 1 }).format(n || 0);
export const fmtKWD = (n) => (n === Infinity ? '∞' : (lang === 'ar' ? `${Number(n).toFixed(3)} د.ك` : `KWD ${Number(n).toFixed(3)}`));
export const fmtDate = (ts) => new Intl.DateTimeFormat(loc(), { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(ts));
export function timeAgo(ts) {
  const s = Math.max(1, Math.round((Date.now() - ts) / 1000));
  const rtf = new Intl.RelativeTimeFormat(loc(), { numeric: 'auto', style: 'short' });
  for (const [u, sec] of [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]]) if (s >= sec) return rtf.format(-Math.floor(s / sec), u);
  return rtf.format(-s, 'second');
}
// تنزيل الفيديو + كليب كات بلس (© 2026 وطن النهار)
Object.assign(ar, {
  dlFree: 'تنزيل (مجاني)', dlFreeSub: 'مع شعار كليب كات واسم صاحب الفيديو', dlNoWm: 'تنزيل بدون شعار', dlNoWmSub: 'بالجودة الأصلية — لمشتركي كليب كات بلس', dlNoWmOwn: 'فيديوك — مجاني لك',
  dlConfirmFreeQ: 'سيتم تنزيل نسخة من الفيديو عليها شعار كليب كات و@{u}. استخدمها للاستخدام الشخصي واحترم حقوق صاحب المحتوى.', dlConfirmNoWmQ: 'سيتم تنزيل الفيديو بدون شعار بالجودة الأصلية. استخدمه للاستخدام الشخصي واحترم حقوق صاحب المحتوى.', dlGo: 'تنزيل',
  dlPreparing: 'جارٍ تجهيز التنزيل…', dlPreparingSub: 'نضيف الشعار للفيديو — لحظات وبيكون جاهز', dlReady: 'التنزيل جاهز ✅', dlSaveVideo: 'حفظ الفيديو', dlSaveSub: 'على الآيفون اختر «حفظ الفيديو» ليُحفظ في الصور', dlFile: 'تنزيل الملف', dlStarted: 'بدأ التنزيل',
  dlOff: 'صاحب الفيديو أوقف التنزيل', dlNotReady: 'الفيديو لا يزال قيد التجهيز — حاول بعد قليل', dlFail: 'تعذّر تجهيز التنزيل — حاول مرة ثانية', dlLinkExpired: 'انتهت صلاحية رابط التنزيل — اطلبه من جديد', downloadsN: 'التنزيلات: {n}',
  allowDownload: 'السماح بتنزيل فيديوهاتي', allowDownloadSub: 'عند الإيقاف لا تظهر أزرار التنزيل للآخرين',
  plusName: 'كليب كات بلس', plusTag: 'بلس', plusSubTitle: 'نزّل أي فيديو بدون شعار', plusPerMonth: '/ شهر', plusB1: 'تنزيل بدون شعار لكل الفيديوهات المسموح تنزيلها', plusB2: 'بلا حدود طوال مدة الاشتراك', plusB3: 'بالجودة الأصلية بدون إعادة ضغط', plusB4: '{d} يوماً من تاريخ الاشتراك — التجديد المبكر يمدّ المدة',
  plusPayMoney: 'اشترك بـ {p}', plusPayCoins: 'اشترك بـ {c} عملة', plusYourCoins: 'رصيدك: {c} عملة', plusNeedCoins: 'رصيدك لا يكفي — تحتاج {c} عملة', plusRecharge: 'اشحن عملات', plusActiveUntil: 'مشترك حتى {d}', plusRenew: 'تجديد الاشتراك', plusSubscribe: 'اشترك', plusNotActive: 'غير مشترك',
  plusCoinsConfirmQ: 'سيُخصم {c} عملة من محفظتك مقابل اشتراك كليب كات بلس لمدة {d} يوماً.', plusMoneyConfirmQ: 'اشتراك كليب كات بلس لمدة {d} يوماً مقابل {p}.', plusDone: 'تم الاشتراك في كليب كات بلس حتى {d} 🎉', plusDemoDone: 'وضع تجريبي: تم تفعيل الاشتراك بدون أي دفع حقيقي — حتى {d}', plusFail: 'تعذّر الاشتراك — حاول مرة ثانية', plusDemoNote: 'الدفع بالمال تجريبي حالياً ولا يخصم أي مبلغ.', plusOr: 'أو',
  plusAdmin: 'كليب كات بلس', plusActiveSubs: 'المشتركون الحاليون', plusMoneyRev: 'إيراد الاشتراك (مال)', plusCoinsRev: 'إيراد الاشتراك (عملات)', plusGrant: 'منح اشتراك', plusRevoke: 'إلغاء الاشتراك', plusDays: 'عدد الأيام', plusGranted: 'تم منح @{u} الاشتراك', plusRevoked: 'تم إلغاء اشتراك @{u}', plusNoSubs: 'لا يوجد مشتركون حالياً', plusDownloads: 'التنزيلات', plusRevokeQ: 'إلغاء اشتراك @{u}؟'
});
Object.assign(en, {
  dlFree: 'Download (free)', dlFreeSub: 'With the ClipKat logo and creator name', dlNoWm: 'Download without logo', dlNoWmSub: 'Original quality — ClipKat Plus', dlNoWmOwn: 'Your video — free for you',
  dlConfirmFreeQ: 'A copy with the ClipKat logo and @{u} will be downloaded. For personal use — respect the creator’s rights.', dlConfirmNoWmQ: 'The video will be downloaded without a logo in original quality. For personal use — respect the creator’s rights.', dlGo: 'Download',
  dlPreparing: 'Preparing download…', dlPreparingSub: 'Adding the logo — it will be ready in a moment', dlReady: 'Download ready ✅', dlSaveVideo: 'Save video', dlSaveSub: 'On iPhone choose “Save Video” to keep it in Photos', dlFile: 'Download file', dlStarted: 'Download started',
  dlOff: 'The creator turned off downloads', dlNotReady: 'The video is still processing — try again shortly', dlFail: 'Could not prepare the download — try again', dlLinkExpired: 'The download link expired — request it again', downloadsN: 'Downloads: {n}',
  allowDownload: 'Allow downloading my videos', allowDownloadSub: 'When off, others won’t see download buttons',
  plusName: 'ClipKat Plus', plusTag: 'Plus', plusSubTitle: 'Download any video without the logo', plusPerMonth: '/ month', plusB1: 'No-logo downloads of every downloadable video', plusB2: 'Unlimited for the whole period', plusB3: 'Original quality, no re-compression', plusB4: '{d} days from purchase — renewing early extends it',
  plusPayMoney: 'Subscribe for {p}', plusPayCoins: 'Subscribe for {c} coins', plusYourCoins: 'Your balance: {c} coins', plusNeedCoins: 'Not enough coins — you need {c}', plusRecharge: 'Get coins', plusActiveUntil: 'Subscribed until {d}', plusRenew: 'Renew', plusSubscribe: 'Subscribe', plusNotActive: 'Not subscribed',
  plusCoinsConfirmQ: '{c} coins will be deducted for {d} days of ClipKat Plus.', plusMoneyConfirmQ: 'ClipKat Plus for {d} days for {p}.', plusDone: 'You’re on ClipKat Plus until {d} 🎉', plusDemoDone: 'Demo mode: subscription activated without real payment — until {d}', plusFail: 'Could not subscribe — try again', plusDemoNote: 'Money payment is in demo mode and charges nothing.', plusOr: 'or',
  plusAdmin: 'ClipKat Plus', plusActiveSubs: 'Active subscribers', plusMoneyRev: 'Subscription revenue (money)', plusCoinsRev: 'Subscription revenue (coins)', plusGrant: 'Grant subscription', plusRevoke: 'Revoke', plusDays: 'Days', plusGranted: 'Granted Plus to @{u}', plusRevoked: 'Revoked Plus for @{u}', plusNoSubs: 'No active subscribers', plusDownloads: 'Downloads', plusRevokeQ: 'Revoke Plus for @{u}?'
});
// إشعارات الهاتف (Web Push) — © 2026 وطن النهار
Object.assign(ar, {
  pushSec: 'إشعارات الهاتف', pushIntro: 'توصلك الإشعارات حتى لو الموقع مسكّر: رسائل، فيديوهات جديدة من اللي تتابعهم، بث مباشر، ومكالمات واردة بزر رد/رفض.',
  pushOn: 'مفعّلة على هذا الجهاز ✅', pushIdle: 'غير مفعّلة على هذا الجهاز', pushDenied: 'الإشعارات محظورة لهذا الموقع من إعدادات المتصفح/الهاتف', pushOff: 'الإشعارات غير متاحة حالياً من الخادم', pushUnsupported: 'هذا المتصفح لا يدعم الإشعارات — شوف الطريقة تحت',
  pushEnable: 'تفعيل الإشعارات', pushDisable: 'إيقاف على هذا الجهاز', pushTest: 'إرسال إشعار تجريبي', pushTestSent: 'تم الإرسال — شوف إشعارات جهازك', pushTestNone: 'ما فيه جهاز مفعّل لاستلام الإشعار',
  pushEnabledOk: 'تم تفعيل الإشعارات ✅', pushDisabledOk: 'تم إيقاف الإشعارات على هذا الجهاز', pushDevices: 'أجهزة مفعّلة: {n}', pushTypes: 'أنواع الإشعارات (لكل أجهزتك)',
  pushT_messages: 'الرسائل الخاصة', pushT_messagesSub: 'رسالة جديدة من أي شخص يقدر يراسلك', pushT_videos: 'فيديوهات جديدة', pushT_videosSub: 'لما ينشر حساب تتابعه فيديو (مرة كل 30 دقيقة لكل حساب كحد أقصى)',
  pushT_live: 'البث المباشر', pushT_liveSub: 'لما يبدأ حساب تتابعه بثاً مباشراً', pushT_calls: 'المكالمات الواردة', pushT_callsSub: 'رنين مع زر رد ورفض (على iPhone: اضغط الإشعار ثم رد/رفض)',
  pushErr_denied: 'رفضت الإذن. فعّله من إعدادات المتصفح ثم حاول مرة ثانية', pushErr_off: 'الإشعارات غير متاحة حالياً', pushErr_iosHome: 'على iPhone لازم تضيف كليب كات للشاشة الرئيسية وتفتحه من الأيقونة أولاً', pushErr_webview: 'هذا التطبيق/المتصفح ما يدعم الإشعارات — افتح clipkat.live في Chrome', pushErr_pushService: 'خدمة الإشعارات ما اشتغلت في هذا المتصفح (مثلاً: وضع التصفح الخفي، أو أجهزة Huawei بدون خدمات Google)', pushErr_browser: 'المتصفح ما قدر يفعّل الإشعارات', pushErr_iosOld: 'حدّث iPhone لإصدار iOS 16.4 أو أحدث', pushErr_iosNoPush: 'فعّل الإشعارات للتطبيق من إعدادات iPhone ← الإشعارات',
  pushGuide: 'طريقة التفعيل حسب جهازك', pushBg: 'ملاحظة: المتصفحات ما تسمح لأي موقع يشتغل بالخلفية طول الوقت؛ الإشعارات هي اللي توصلك والموقع مسكّر، وتضغط عليها فيفتح كليب كات على الرسالة أو البث أو المكالمة مباشرة.',
  g_iosSafari: 'iPhone — سفاري', g_iosChrome: 'iPhone — جوجل كروم', g_android: 'Android — Chrome / Samsung / Edge / Firefox', g_huawei: 'Huawei وتطبيق كليب كات للأندرويد',
  g_iosSafari_s: ['افتح clipkat.live في سفاري (iOS 16.4 أو أحدث)', 'اضغط زر المشاركة ⬆️ أسفل الشاشة', 'اختر «إضافة إلى الشاشة الرئيسية» وخلّ «فتح كتطبيق ويب» مفعّل ثم «إضافة»', 'افتح كليب كات من الأيقونة الجديدة (مو من سفاري) وسجّل دخولك', 'الإعدادات ← إشعارات الهاتف ← «تفعيل الإشعارات» ← «سماح»'].join('|'),
  g_iosChrome_s: ['افتح clipkat.live في كروم (iOS 16.4 أو أحدث، وآخر تحديث لكروم)', 'اضغط زر المشاركة ⬆️ بجانب شريط العنوان', 'انزل واختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة»', 'افتح كليب كات من الأيقونة الجديدة (مو من كروم) وسجّل دخولك', 'الإعدادات ← إشعارات الهاتف ← «تفعيل الإشعارات» ← «سماح»'].join('|'),
  g_iosNote: 'صفحة الموقع داخل سفاري أو كروم على iPhone ما تقدر تطلب إذن الإشعارات — قيود من Apple. الإشعارات تشتغل فقط من الأيقونة على الشاشة الرئيسية. أزرار رد/رفض ما تظهر داخل إشعار iPhone: اضغط الإشعار وتطلع لك شاشة الرنين بزر رد ورفض.',
  g_android_s: ['افتح clipkat.live في المتصفح وسجّل دخولك', 'الإعدادات ← إشعارات الهاتف ← «تفعيل الإشعارات» ← «سماح»', 'اختياري: من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة للشاشة الرئيسية»', 'لو ما وصلت الإشعارات: إعدادات الهاتف ← التطبيقات ← المتصفح ← البطارية ← «بدون قيود»'].join('|'),
  g_huawei_t: 'أجهزة Huawei الحديثة (بدون خدمات Google): متصفح Chrome يحتاج خدمات Google للإشعارات، ومتصفح Huawei ما يدعم إشعارات الويب رسمياً — جرّب زر التفعيل، ولو ظهر خطأ فالجهاز ما يدعمها. تطبيق كليب كات للأندرويد (WebView) ما يدعم إشعارات الويب حالياً؛ داخل التطبيق توصلك التنبيهات والرنين وهو مفتوح فقط. للإشعارات والموقع مسكّر استخدم Chrome على جهاز فيه خدمات Google أو iPhone.'
});
Object.assign(en, {
  pushSec: 'Phone notifications', pushIntro: 'Get notified even when the site is closed: messages, new videos from people you follow, live streams, and incoming calls with Answer/Decline.',
  pushOn: 'On for this device ✅', pushIdle: 'Off on this device', pushDenied: 'Notifications are blocked for this site in your browser/phone settings', pushOff: 'Notifications are unavailable right now', pushUnsupported: 'This browser does not support notifications — see the guide below',
  pushEnable: 'Turn on notifications', pushDisable: 'Turn off on this device', pushTest: 'Send a test notification', pushTestSent: 'Sent — check your device notifications', pushTestNone: 'No device is set up to receive it',
  pushEnabledOk: 'Notifications turned on ✅', pushDisabledOk: 'Notifications turned off on this device', pushDevices: 'Devices on: {n}', pushTypes: 'Notification types (all your devices)',
  pushT_messages: 'Direct messages', pushT_messagesSub: 'A new message from anyone allowed to message you', pushT_videos: 'New videos', pushT_videosSub: 'When someone you follow posts (at most once per 30 min per account)',
  pushT_live: 'Live streams', pushT_liveSub: 'When someone you follow goes live', pushT_calls: 'Incoming calls', pushT_callsSub: 'Ringing with Answer/Decline (on iPhone: tap the notification, then answer/decline)',
  pushErr_denied: 'Permission denied. Allow it in your browser settings and try again', pushErr_off: 'Notifications are unavailable right now', pushErr_iosHome: 'On iPhone, add ClipKat to your Home Screen and open it from the icon first', pushErr_webview: 'This app/browser does not support notifications — open clipkat.live in Chrome', pushErr_pushService: 'The push service failed in this browser (e.g. private/incognito mode, or Huawei phones without Google services)', pushErr_browser: 'The browser could not turn on notifications', pushErr_iosOld: 'Update your iPhone to iOS 16.4 or later', pushErr_iosNoPush: 'Allow notifications for the app in iPhone Settings → Notifications',
  pushGuide: 'How to turn it on for your device', pushBg: 'Note: browsers do not let any website keep running in the background; notifications are what reach you while the site is closed, and tapping one opens ClipKat straight to the message, stream or call.',
  g_iosSafari: 'iPhone — Safari', g_iosChrome: 'iPhone — Google Chrome', g_android: 'Android — Chrome / Samsung / Edge / Firefox', g_huawei: 'Huawei and the ClipKat Android app',
  g_iosSafari_s: ['Open clipkat.live in Safari (iOS 16.4 or later)', 'Tap the Share button ⬆️ at the bottom', 'Choose “Add to Home Screen”, keep “Open as Web App” on, then “Add”', 'Open ClipKat from the new icon (not from Safari) and sign in', 'Settings → Phone notifications → “Turn on notifications” → “Allow”'].join('|'),
  g_iosChrome_s: ['Open clipkat.live in Chrome (iOS 16.4 or later, latest Chrome)', 'Tap the Share button ⬆️ next to the address bar', 'Scroll and choose “Add to Home Screen”, then “Add”', 'Open ClipKat from the new icon (not from Chrome) and sign in', 'Settings → Phone notifications → “Turn on notifications” → “Allow”'].join('|'),
  g_iosNote: 'A web page inside Safari or Chrome on iPhone cannot ask for notification permission — an Apple restriction. Notifications only work from the Home Screen icon. Answer/Decline buttons do not appear inside iPhone notifications: tap the notification to get the ringing screen with Answer and Decline.',
  g_android_s: ['Open clipkat.live in your browser and sign in', 'Settings → Phone notifications → “Turn on notifications” → “Allow”', 'Optional: from the browser menu ⋮ choose “Install app” or “Add to Home screen”', 'If notifications do not arrive: phone Settings → Apps → your browser → Battery → “Unrestricted”'].join('|'),
  g_huawei_t: 'Newer Huawei phones (no Google services): Chrome needs Google services for notifications, and Huawei Browser does not officially support web notifications — try the button, and if it errors the device does not support it. The ClipKat Android app (WebView) does not support web notifications yet; inside the app you get alerts and ringing only while it is open. For notifications while closed, use Chrome on a phone with Google services, or an iPhone.'
});
// كليب كات للعالم: الدول — © 2026 وطن النهار
Object.assign(ar, { pr_country: 'الدولة', pr_ctyAll: 'كل الدول', pr_ctyRemove: 'إزالة {c}', pr_govKw: 'محافظات الكويت', ctySearch: 'ابحث عن دولة…', ctyNone: 'ما فيه نتائج', ctyTop: 'مقترحة', ctyAll: 'كل الدول', adCountry: 'الدولة', approxUsd: 'تقريباً بالدولار — الدفع بالدينار الكويتي' });
Object.assign(en, { pr_country: 'Country', pr_ctyAll: 'All countries', pr_ctyRemove: 'Remove {c}', pr_govKw: 'Kuwait governorates', ctySearch: 'Search for a country…', ctyNone: 'No results', ctyTop: 'Suggested', ctyAll: 'All countries', adCountry: 'Country', approxUsd: 'Approximate in US dollars — payment is in Kuwaiti dinars' });
