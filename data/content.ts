export const company = {
  name: 'บริษัท ไทย-อินเตอร์ อีเลคทริค อินดัสตรีส์ จำกัด',
  englishName: 'Thai-Inter Electric Industries Co., Ltd.',
  tagline: 'เราขายคุณภาพและบริการ',
  founded: 'พ.ศ. 2531',
  years: 'ประสบการณ์มากกว่า 30 ปี',
  email: 'sales@thai-interelectric.co.th',
  branches: [
    { name: 'สำนักงานใหญ่ · นิคมอุตสาหกรรมนวนคร ปทุมธานี', address: '54/38-39 หมู่ 13 ถ.พหลโยธิน ต.คลองหนึ่ง อ.คลองหลวง จ.ปทุมธานี 12120', phone: '02 529 3960 – 4' },
    { name: 'สาขา · นิคมอุตสาหกรรมอมตะนคร ชลบุรี', address: '111/66 หมู่ 6 ต.ดอนหัวฬ่อ อ.เมืองชลบุรี จ.ชลบุรี 20000', phone: '088 277 0592' },
    { name: 'สาขา · กรุงเทพมหานคร', address: '16 ถ.นครสวรรค์ ต.วัดโสมนัส อ.ป้อมปราบฯ กทม. 10100', phone: '02 281 3390' },
  ],
  registration: [
    ['ทะเบียนนิติบุคคล', '0115531002962'], ['เลขประจำตัวผู้เสียภาษี', '0115531002962'], ['วันเริ่มประกอบการ', '17 ตุลาคม 2531'], ['ทุนจดทะเบียน', '4 ล้านบาท'], ['ผู้มีอำนาจลงนาม / กรรมการผู้จัดการ', 'นายสมศักดิ์ อังศกุลชัย'], ['กรรมการบริหาร', 'นาง สินี อังศกุลชัย'], ['จำนวนพนักงาน', '40 คน'],
  ],
}

export const productGroups = [
  { title: 'อุปกรณ์ระบบไฟฟ้ากำลังและจ่ายไฟ', en: 'Power Distribution', items: ['ตู้เมนไฟฟ้า (Main Distribution Board : MDB)', 'Air Circuit Breaker (ACB)', 'Molded Case Circuit Breaker (MCCB)', 'ฟิวส์ (FUSE) ทุกขนาดและทุกยี่ห้อ'] },
  { title: 'อุปกรณ์ควบคุมมอเตอร์', en: 'Motor Control', items: ['Motor Control Panel', 'Magnetic Contactor', 'Overload Relay', 'Manual Motor Starter', 'Motor Breaker'] },
  { title: 'อุปกรณ์ควบคุมและซ่อมบำรุงเครื่องจักร', en: 'Machine Control & Maintenance', items: ['Push Button, Pilot Light', 'Control Relay, Timer Relay, Counter', 'Temperature Controller, Thermocouple', 'Limit Switch, Proximity Switch, Photoelectric Switch', 'Sensor Meter, Power Factor Controller, Heater'] },
  { title: 'ระบบควบคุมอัตโนมัติ', en: 'Automation & Control', items: ['Programmable Logic Controller (PLC) สำหรับควบคุมกระบวนการผลิต', 'Inverter (Variable Speed Drive) สำหรับการปรับรอบมอเตอร์'] },
  { title: 'ระบบไฟฟ้าแสงสว่าง', en: 'Industrial & LED Lighting', items: ['หลอดไฟและโคมไฟ LED ประสิทธิภาพสูง', 'บริการออกแบบและจำลองระบบไฟสว่างด้วยโปรแกรม DIAlux เพื่อให้ได้ผลลัพธ์ที่เหมาะสมกับพื้นที่ใช้งาน'] },
  { title: 'สายไฟและอุปกรณ์ติดตั้งระบบไฟฟ้า', en: 'Cables & Wiring', items: ['สายไฟฟ้าแรงดันต่ำและแรงดันสูง', 'สายเคเบิ้ล, สายคอนโทรล, สายสัญญาณ', 'ท่อร้อยสายไฟ (Conduit), Wire Duct, Wireway, Cable Ladder, Cable Tray', 'อุปกรณ์ติดตั้งไฟฟ้า (Fitting) ทุกชนิด'] },
]

export const brands = [
  { title: 'อุปกรณ์ไฟฟ้ากำลัง', en: 'Power Distribution', names: 'Fuji Electric, Mitsubishi Electric, Schneider, Himel, ABB, Siemens, Hitachi, IDEC, T-Lug, Tend, Wago, Togi', description: 'เชี่ยวชาญด้าน Circuit Breaker, Contactor, Overload Relay, Motor Starter และตู้เมนไฟฟ้า (MDB) ช่วยป้องกันระบบไฟฟ้าและควบคุมพลังงานได้อย่างปลอดภัยและมีประสิทธิภาพ' },
  { title: 'ระบบควบคุมอัตโนมัติ', en: 'Automation & Control', names: 'Omron, Balluff, IFM, Shinko, Autonic, RKC, Patlite, Delta', description: 'PLC, Inverter, Sensor, Temperature Controller, Control Relay และระบบสัญญาณไฟเตือน สำหรับโรงงานที่ต้องการความแม่นยำและการผลิตแบบอัตโนมัติ' },
  { title: 'ระบบแสงสว่างอุตสาหกรรม', en: 'Industrial & LED Lighting', names: 'Toshiba Lighting, Phillips, Sylvania, BEC, L&E, Patlite', description: 'โคมไฟ LED ประสิทธิภาพสูง, หลอดไฟโรงงาน, ระบบไฟฉุกเฉิน และสัญญาณไฟเตือน สำหรับโรงงาน อาคารสำนักงาน และโครงการขนาดใหญ่' },
  { title: 'สายไฟและสายเคเบิ้ล', en: 'Cables & Wiring', names: 'Pheldodge, Lapp, Helukable, Thai Yazaki, Kuramo, Prymian', description: 'สายไฟฟ้าแรงดันต่ำ-สูง, สายคอนโทรล, สายสัญญาณ และสายเคเบิ้ลอุตสาหกรรมที่ได้มาตรฐานความปลอดภัย' },
  { title: 'อุปกรณ์ประกอบการติดตั้งไฟฟ้า', en: 'Electrical Installation & Accessories', names: 'Steel City, Link, Panasonic Conduit, Bals, Menekes, Nitto, Bliss, Tamco, KJL', description: 'ท่อร้อยสายไฟ, รางสายไฟ, ข้อต่อไฟฟ้า, ปลั๊กอุตสาหกรรม, เต้ารับ, Conduit และอุปกรณ์ประกอบการติดตั้งอื่น ๆ' },
  { title: 'โซลูชันอุตสาหกรรมเฉพาะทาง', en: 'Specialized Industrial Solutions', names: 'SKF, Prymian, Delta, Patlite, RKC', description: 'อุปกรณ์เครื่องจักรและตลับลูกปืน, สายเคเบิ้ลพิเศษ, ระบบ Automation และ Inverter, ไฟสัญญาณเตือน และ Temperature Controller' },
]

export const reviews = [
  { name: 'Nuttawut Rodsanthia', text: 'บริการไม่ค่อยดี ครับ คงทานข้าวอยุ่แหละ', stars: 3 },
  { name: 'ชัฐนิช ศิริรัตน์', text: 'บริการดีครับ', stars: 5 },
  { name: 'Pattaradech Chaisaeng', text: 'อุปกณ์ไฟฟ้าโรงงาน นวนครต้องร้านนี้ครับ', stars: 5 },
  { name: 'ppoonpakdee', text: 'บริการดีมากครับ', stars: 5 },
  { name: 'Gautam Appliances pvt ltd', text: 'Nic', stars: 5 },
  { name: 'พงษ์เพ็ชร สุวรรณแย้ม', text: 'Sales เยอะมาก ดูเเลทั่วถึง', stars: 5 },
  { name: 'เชิดชัย ไชยพันธุ์', text: 'ครบครันอุปกรณ์ไฟฟ้า', stars: 5 },
]

export const articles = [
  { title: 'ลดค่า “ไฟฟ้าโรงงาน” ด้วย Energy Audit: ขั้นตอนการจัดการพลังงานที่เจ้าของธุรกิจต้องรู้', date: '26 พฤษภาคม 2026', slug: 'factory-electricity-energy-audit-management', excerpt: 'บิลค่าไฟฟ้าโรงงานมักเป็นต้นทุนแฝงที่กินสัดส่วนกำไร หลายโรงงานพยายามลดค่าไฟด้วยการปิดไฟหรือลดการทำงานของแอร์ แต่การแก้ปัญหาต้องเริ่มจากการตรวจประเมินพลังงาน เพื่อหาจุดรั่วไหลและวางแผนมาตรการอนุรักษ์พลังงานที่คุ้มค่ากับการลงทุน.' },
  { title: 'คู่มือตรวจรับงาน “ไฟฟ้าโรงงาน”: เช็กลิสต์ 5 ข้อ ที่ต้องรู้ก่อนจ่ายเงินงวดสุดท้าย', date: '12 พฤษภาคม 2026', slug: 'factory-electrical-handover-commissioning-checklist', excerpt: 'ก่อนเซ็นรับงานและจ่ายเงินงวดสุดท้าย ควรตรวจสอบความปลอดภัยและมาตรฐานของระบบ รวมถึงเอกสารส่งมอบ เช่น แบบ As-Built Drawing, Single Line Diagram และคู่มือพร้อมใบรับประกันอุปกรณ์หลัก.' },
  { title: 'คู่มือระบบ “ไฟฟ้าโรงงาน” ฉบับสมบูรณ์: ออกแบบ ติดตั้ง และบำรุงรักษา', date: '', slug: 'ultimate-guide-factory-electrical-system', excerpt: 'ในภาคอุตสาหกรรม ระบบไฟฟ้าที่ออกแบบ ติดตั้ง และบำรุงรักษาอย่างเหมาะสม เป็นส่วนสำคัญของการทำงานที่ปลอดภัยและต่อเนื่อง.' },
]
