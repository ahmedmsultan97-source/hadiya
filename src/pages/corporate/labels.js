// نصوص وثوابت صفحة Corporate
export const L = {
  ar: {
    title: '🏢 هدايا الشركات',
    sub: 'هدايا موظفين وعملاء وشركاء نجاح — بوكسات جاهزة بهوية شركتك، من 10 بوكسات لحد آلاف.',
    perks: [
      { icon: '🎨', title: 'بهوية شركتك', text: 'شعارك وألوانك على البوكس والكارت، ورسالة مخصصة لكل مستلم.' },
      { icon: '💰', title: 'أسعار كميات', text: 'خصومات تصاعدية كل ما الكمية تكبر، وفاتورة ضريبية للشركات.' },
      { icon: '🚚', title: 'توصيل لكل فروعك', text: 'نوصل لمقر الشركة أو لعناوين الموظفين في كل المحافظات.' },
      { icon: '📅', title: 'مناسبات السنة كلها', text: 'رمضان والعيد ورأس السنة وأعياد ميلاد الموظفين — خطط مرة وانسَ.' },
    ],
    formTitle: 'اطلب عرض سعر',
    company: 'اسم الشركة *',
    person: 'اسمك ووظيفتك',
    phone: 'رقم موبايل للتواصل *',
    qty: 'عدد البوكسات التقريبي',
    budget: 'ميزانية البوكس الواحد (جنيه)',
    occasion: 'المناسبة',
    occasions: ['رمضان', 'عيد الفطر', 'عيد الأضحى', 'رأس السنة', 'تقدير موظفين', 'عملاء وشركاء', 'مناسبة أخرى'],
    notes: 'تفاصيل إضافية (ألوان، شعار، موعد التسليم...)',
    send: 'ابعت الطلب',
    sendWa: 'ابعت واتساب على طول',
    err: 'اكتب اسم الشركة ورقم الموبايل الأول ✍️',
    done: 'وصلنا طلبك ✓ هنكلمك بعرض سعر خلال يوم عمل.',
    estimate: (qty, budget) => `التكلفة التقديرية: ${(qty * budget).toLocaleString('ar-EG')} جنيه قبل خصم الكميات`,
  },
  en: {
    title: '🏢 Corporate Gifting',
    sub: 'Gifts for employees, clients and partners — ready boxes in your brand identity, from 10 boxes to thousands.',
    perks: [
      { icon: '🎨', title: 'Your brand identity', text: 'Your logo and colors on the box and card, with a personal message per recipient.' },
      { icon: '💰', title: 'Bulk pricing', text: 'Tiered discounts as quantity grows, with tax invoices for companies.' },
      { icon: '🚚', title: 'Delivery to every branch', text: 'We deliver to your HQ or to employee addresses in every governorate.' },
      { icon: '📅', title: 'Every occasion covered', text: 'Ramadan, Eid, New Year and employee birthdays — plan once and forget.' },
    ],
    formTitle: 'Request a quote',
    company: 'Company name *',
    person: 'Your name & title',
    phone: 'Contact mobile *',
    qty: 'Approximate number of boxes',
    budget: 'Budget per box (EGP)',
    occasion: 'Occasion',
    occasions: ['Ramadan', 'Eid al-Fitr', 'Eid al-Adha', 'New Year', 'Employee appreciation', 'Clients & partners', 'Other'],
    notes: 'Extra details (colors, logo, delivery date...)',
    send: 'Send request',
    sendWa: 'Send via WhatsApp',
    err: 'Write the company name and mobile first ✍️',
    done: 'Request received ✓ We will call you with a quote within one business day.',
    estimate: (qty, budget) => `Estimated total: ${(qty * budget).toLocaleString('en-GB')} EGP before bulk discount`,
  },
}

export const OCCASION_VALUES = ['رمضان', 'عيد الفطر', 'عيد الأضحى', 'رأس السنة', 'تقدير موظفين', 'عملاء وشركاء', 'مناسبة أخرى']

