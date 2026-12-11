// Menu content is kept separate from React components so it can later come from an API.
export const categories = [
  { id: 'grill', name: 'الفروج على الفحم', nameEn: 'Charcoal-Grilled Chicken' },
  { id: 'sandwiches', name: 'السندويشات', nameEn: 'Sandwiches' },
  { id: 'meals', name: 'الوجبات', nameEn: 'Meals' },
  { id: 'appetizers', name: 'المقبلات', nameEn: 'Appetizers' },
  { id: 'drinks', name: ' المشروبات', nameEn: 'Drinks' }
];

export const initialMenuItems = [
  // grill
  { id: 1, categoryId: 'grill', name: 'فروج كامل على الفحم', nameEn: 'Whole Charcoal-Grilled Chicken', price: 1300000 , description: ' فروج كامل مشوي على الفحم + ثوم + حار + كبيس ', descriptionEn: 'Whole chicken grilled over charcoal.', image: '/assets/whole-chicken.jpg', status: 'available' },
  { id: 2, categoryId: 'grill', name: 'نصف فروج على الفحم', nameEn: 'Half Charcoal-Grilled Chicken', price: 650000, description: 'نصف فروج مشوي على الفحم + ثوم + حار + كبيس', descriptionEn: 'Half a chicken grilled over charcoal.', image: '/assets/half-chicken.jpg', status: 'available' },
  { id: 3, categoryId: 'grill', name: 'نصف فروج سفاين على الفحم', nameEn: 'Half Safayen Chicken', price: 750000, description: 'نصف فروج سفاين مشوي على الفحم + ثوم + حار + كبيس', descriptionEn: 'Half a Safayen chicken grilled over charcoal.',image:'/assets/half-safeyen.jpg', status: 'available' },

  // sandwiches 
  { id: 4, categoryId: 'sandwiches', name: 'ساندويش دجاج كبير', nameEn: 'Large Chicken Sandwich', price: 450000, description: 'ساندويش دجاج بحجم كبير.', descriptionEn: 'A large chicken sandwich.', image: '/assets/sandwich-chicken-large.jpg', status: 'available' },
  { id: 5, categoryId: 'sandwiches', name: 'ساندويش دجاج وسط', nameEn: 'Regular Chicken Sandwich', price: 300000, description: 'ساندويش دجاج بحجم وسط.', descriptionEn: 'A regular-sized chicken sandwich.',image: '/assets/sandwich-chicken-large.jpg', status: 'available' },
  { id: 6, categoryId: 'sandwiches', name: 'ساندويش طاووق كبير', nameEn: 'Large Tawook Sandwich', price: 400000, description: 'ساندويش طاووق بحجم كبير.', descriptionEn: 'A large tawook sandwich.',image:'/assets/tawook-large.jpg', status: 'available' },
  { id: 7, categoryId: 'sandwiches', name: 'ساندويش طاووق وسط', nameEn: 'Regular Tawook Sandwich', price: 300000, description: 'ساندويش طاووق بحجم وسط.', descriptionEn: 'A regular-sized tawook sandwich.',image:'/assets/tawook-large.jpg', status: 'available' },
  { id: 8, categoryId: 'sandwiches', name: 'ساندويش بطاطا كبير', nameEn: 'Large French Fries Sandwich', price: 200000, description: 'ساندويش بطاطا بحجم كبير.', descriptionEn: 'A large fries sandwich.',image:'/assets/batata.jpg', status: 'available' },

  // meals 
  { id: 9, categoryId: 'meals', name: 'وجبة دجاج كبيرة', nameEn: 'Large Chicken Meal', price: 650000, description: 'ساندويش دجاج كبير + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', descriptionEn: 'Large chicken sandwich with coleslaw, garlic sauce, hot sauce, pickles, and fries.', image: '/assets/wajbeKbire.jpg', status: 'available' },
  { id: 10, categoryId: 'meals', name: 'وجبة دجاج وسط', nameEn: 'Regular Chicken Meal', price: 450000, description: 'ساندويش دجاج وسط + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', descriptionEn: 'Regular chicken sandwich with coleslaw, garlic sauce, hot sauce, pickles, and fries.', image:'/assets/wajbeWasat.jpg',status: 'available' },
  { id: 11, categoryId: 'meals', name: 'وجبة كرسبي 3 قطع', nameEn: '3-Piece Crispy Chicken Meal', price: 500000, description: '3 قطع كرسبي + سلطة مايونيز + صوص ثوم + صوص حار + صوص شيدر + كبيس + بطاطا', descriptionEn: '3 crispy chicken pieces with coleslaw, garlic sauce, hot sauce, cheddar sauce, pickles, and fries.', image: '/assets/crispy3.jpg', status: 'available' },
  { id: 12, categoryId: 'meals', name: 'وجبة كريسبي 6 قطع', nameEn: '6-Piece Crispy Chicken Meal', price: 800000, description: '6 قطع كرسبي + سلطة مايونيز + صوص ثوم + صوص حار + صوص شيدر + كبيس + بطاطا', descriptionEn: '6 crispy chicken pieces with coleslaw, garlic sauce, hot sauce, cheddar sauce, pickles, and fries.', image: '/assets/crispy6.jpg', status: 'available' },
  { id: 13, categoryId: 'meals', name: 'كعكة دجاج بالجبنة', nameEn: 'Grilled Chicken Cheese Roll', price: 600000, description: 'كعكة دجاج بالجبنة مشوية على الفحم + كبيس + صوص ثوم + صوص حار + سلطة مايونيز + بطاطا', descriptionEn: 'A grilled chicken and cheese roll with pickles, garlic sauce, hot sauce, coleslaw, and fries.', image: '/assets/chicken-cheese.jpg', status: 'available' },
  { id: 14, categoryId: 'meals', name: 'وجبة طاووق كبيرة', nameEn: 'Large Tawook Meal', price: 600000, description: 'ساندويش طاووق كبير + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', descriptionEn: 'Large tawook sandwich with coleslaw, garlic sauce, hot sauce, pickles, and fries.', image: '/assets/tawook-meal.jpg', status: 'available' },
  { id: 15, categoryId: 'meals', name: 'وجبة طاووق وسط', nameEn: 'Regular Tawook Meal', price: 400000, description: 'ساندويش طاووق وسط + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', descriptionEn: 'Regular tawook sandwich with coleslaw, garlic sauce, hot sauce, pickles, and fries.', image: '/assets/tawook-meal.jpg', status: 'available' },
  { id: 16, categoryId: 'meals', name: 'وجبة فخاد 6 قطع', nameEn: '6-Piece Grilled Chicken Thighs Meal', price: 600000, description: '6 قطع فخاد مشوية + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', descriptionEn: '6 grilled chicken thighs with coleslaw, garlic sauce, hot sauce, pickles, and fries.',image:'/assets/fkhad.jpg', status: 'available' },
  { id: 17, categoryId: 'meals', name: 'وجبة جوانح 8 ', nameEn: '8 Grilled Chicken Wings Meal', price: 450000, description: '8 قطع جوانح مشوية + سلطة مايونيز + صوص ثوم + صوص حار + كبيس + بطاطا', descriptionEn: '8 grilled chicken wings with coleslaw, garlic sauce, hot sauce, pickles, and fries.', image: '/assets/jaweneh.jpg', status: 'available' },
  { id: 18, categoryId: 'meals', name: 'وجبة الجواد', nameEn: 'Al-Jawad Special Meal', price: 900000, description: 'ساندويش دجاج كبيرة + 3 قطع كرسبي + سلطة مايونيز + صوص ثوم + صوص حار + صوص شيدر + كبيس + بطاطا', descriptionEn: 'Large chicken sandwich, 3 crispy chicken pieces, coleslaw, garlic sauce, hot sauce, cheddar sauce, pickles, and fries.', image: '/assets/aljawad-meal.jpg', status: 'available' },
  
  // appetizers
  { id: 19, categoryId: 'appetizers', name: 'موزاريلا ستيكس 3 قطع', nameEn: '3-Piece Mozzarella Sticks', price: 150000, description: '', descriptionEn: '', image: '/assets/sticks3.jpg', status: 'available' },
  { id: 20, categoryId: 'appetizers', name: 'موزاريلا ستيكس 6 قطع', nameEn: '6-Piece Mozzarella Sticks', price: 300000, description: '', descriptionEn: '', image: '/assets/sticks6.jpg', status: 'available' },
  { id: 22, categoryId: 'appetizers', name: 'فتوش', nameEn: 'Fattoush', price: 350000, description: 'فتوش طازج.', descriptionEn: 'Fresh fattoush salad.',image:'/assets/fatouch.jpg', status: 'available' },
  { id: 22, categoryId: 'appetizers', name: 'حمص', nameEn: 'Hummus', price: 150000, description: 'حمص.', descriptionEn: '',image:'/assets/homos.jpg', status: 'available' },
  { id: 23, categoryId: 'appetizers', name: ' صحن بطاطا كبير', nameEn: 'Large Fries', price: 450000, description: 'بطاطا مقلية بحجم كبير.', descriptionEn: 'A large serving of French fries.', image: '/assets/fries-large.jpg', status: 'available' },
  { id: 24, categoryId: 'appetizers', name: 'صحن بطاطا وسط', nameEn: 'Regular Fries', price: 300000, description: 'بطاطا مقلية بحجم وسط.', descriptionEn: 'A regular serving of French fries.',image:'/assets/fries-large.jpg', status: 'available' },

  // drinks
  { id: 25, categoryId: 'drinks', name: 'مياه', nameEn: 'Water', price: 40000, description: 'صغيرة', descriptionEn: 'Small bottle.', image: '/assets/water.jpg', status: 'available' },
  { id: 26, categoryId: 'drinks', name: 'مشروبات غازية', nameEn: 'Soft Drinks', price: 100000, description: 'بيبسي / سفن اب / ميرندا', descriptionEn: 'Pepsi / 7UP / Mirinda.', image: '/assets/pepsi.jpg', status: 'available' },
  { id: 27, categoryId: 'drinks', name: 'لبن', nameEn: 'Laban', price: 100000, description: '', descriptionEn: '', image: '/assets/laban.jpg', status: 'available' },
  { id: 28, categoryId: 'drinks', name: 'مرطبات كبير', nameEn: 'Large Soft Drink', price: 170000, description: '1.25L بيبسي / سفن اب / ميرندا', descriptionEn: '1.25 L Pepsi / 7UP / Mirinda.', image: '/assets/pepsi1.25.jpg', status: 'available' }
];

export const formatPrice = (price) => new Intl.NumberFormat('en-US').format(price);
