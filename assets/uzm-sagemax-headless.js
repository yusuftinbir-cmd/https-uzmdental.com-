/* ==========================================================================
   UZM DENTAL — SAGEMAX HEADLESS 4-ANADİL (TR/EN/ZH/AR) & 5-SEKME MOTORU
   Kaynak: PostgreSQL 17 web_headless_icerik_katalogu (26 Ürün, 0 DE/RU, 0 PMMA Sinter)
   ========================================================================== */
(function(){
  "use strict";
  var URUNLER = {"zircrown-5d-ml": {"slug": "zircrown-5d-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown 5D-ML Multilayer", "img": "/uploads/uzm_zircrown_5d_ml_disc.png", "pdf": "/uploads/zirkon_kartlari/5d-ml-spec.pdf", "metrik": "700–1200 MPa · %43–%57 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "aciklama": {"tr": "Çok Katmanlı Zirkonyum Blok — Doğal İnsizal-Servikal Geçiş & Tam Ark Restorasyon", "en": "5D Multilayer Yttria-Stabilized Zirconia Disc — Seamless Shade & Translucency Gradient (700–1200 MPa)", "zh": "ZirCrown 5D-ML 多层渐变氧化锆瓷块 — 自然切端至颈部透光率渐变 (43%–57%, 700–1200 MPa)", "ar": "أقراص الزركونيا متعددة الطبقات ZirCrown 5D-ML — تدرج لوني وشفافية طبيعية (700–1200 ميجاباسكال)"}}, "zircrown-4d-ml": {"slug": "zircrown-4d-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown 4D-ML Multilayer", "img": "/uploads/uzm_zircrown_4d_ml_disc.png", "pdf": "/uploads/zirkon_kartlari/3d-pro-spec.pdf", "metrik": "800–1200 MPa · %43–%49 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "aciklama": {"tr": "4 Katmanlı Yüksek Dirençli Çoklu Geçişli Zirkonyum Disk — Uzun Gövdeli Köprü ve İmplant Üstü", "en": "4D Multilayer High-Strength Zirconia Blank — Long-Span Bridges & Full-Arch Implant Prosthetics", "zh": "ZirCrown 4D-ML 四层高强度渐变氧化锆瓷块 — 适用于长桥及全口种植上部修复 (800–1200 MPa)", "ar": "أقراص الزركونيا رباعية الطبقات ZirCrown 4D-ML — مقاومة انحناء عالية للجسور الطويلة وزراعة الأسنان"}}, "zircrown-3d-pro": {"slug": "zircrown-3d-pro", "grup": "zirkonyum", "urun_adi": "ZirCrown 3D-PRO Multilayer", "img": "/uploads/uzm_zircrown_3d_pro_disc.png", "pdf": "/uploads/zirkon_kartlari/3d-pro-spec.pdf", "metrik": "650–1100 MPa · %42–%57 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "aciklama": {"tr": "6 Katmanlı Progresif Estetik & Mekanik Gradyan Zirkonyum Blok — Anterior ve Posterior Tam Uyum", "en": "3D-PRO 6-Layer Progressive Gradient Zirconia Disc — Anterior Esthetics & Posterior Load Capacity", "zh": "ZirCrown 3D-PRO 六层渐进式美学氧化锆瓷块 — 兼顾前牙高透美学与后牙咀嚼强度 (98.5mm)", "ar": "أقراص الزركونيا ZirCrown 3D-PRO — تدرج سداسي الطبقات يجمع بين جمالية الأسنان الأمامية ومتانة الخلفية"}}, "zircrown-3d-ml": {"slug": "zircrown-3d-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown 3D-ML Multilayer", "img": "/uploads/uzm_zircrown_3d_ml_disc.png", "pdf": "/uploads/zirkon_kartlari/3d-pro-spec.pdf", "metrik": "900–1100 MPa · %43–%49 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "aciklama": {"tr": "3 Katmanlı Dengeli CAD/CAM Zirkonyum Disk — Günlük Laboratuvar Kron ve Köprü Standardı", "en": "3D-ML Balanced Multilayer Zirconia Disc — Daily CAD/CAM Crown & Bridge Laboratory Standard", "zh": "ZirCrown 3D-ML 三层平衡型氧化锆瓷块 — 技工所日常冠桥修复高性价比之选", "ar": "أقراص الزركونيا ثلاثية الطبقات ZirCrown 3D-ML — المعيار اليومي لتيجان وجسور مختبرات الأسنان"}}, "zircrown-st-ml": {"slug": "zircrown-st-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown ST-ML Super Translucent", "img": "/uploads/uzm_zircrown_st_ml_disc.png", "pdf": "/uploads/zirkon_kartlari/3d-pro-spec.pdf", "metrik": "900–1100 MPa · %45–%51 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "aciklama": {"tr": "Süper Translüsent Çok Katmanlı Zirkonyum Blok — Monolitik Anatomik Kron ve Köprü", "en": "ST-ML Super Translucent Multilayer Zirconia Disc — Monolithic Full-Contour Restorations", "zh": "ZirCrown ST-ML 超透多层氧化锆瓷块 — 全解剖式单冠及连冠修复 (透光率 45%–51%)", "ar": "أقراص الزركونيا فائقة الشفافية ZirCrown ST-ML — للتركيبات التشريحية الكاملة المتجانسة"}}, "zircrown-ut-ml": {"slug": "zircrown-ut-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown UT-ML Ultra Translucent", "img": "/uploads/uzm_zircrown_5d_ml_disc.png", "pdf": "/uploads/zirkon_kartlari/3d-pro-spec.pdf", "metrik": "650–750 MPa · %49–%53 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 4", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "aciklama": {"tr": "Ultra Translüsent Anterior Estetik Zirkonyum Blok — Lamina, İnley/Onley ve Ön Bölge Kron", "en": "UT-ML Ultra Translucent Anterior Zirconia Disc — Veneers, Inlays/Onlays & Anterior Crowns", "zh": "ZirCrown UT-ML 极透前牙美学氧化锆瓷块 — 贴面、嵌体及前牙美学单冠专用", "ar": "أقراص الزركونيا عالية الشفافية ZirCrown UT-ML — للقشور الخزفية (الفينير) والتركيبات الأمامية التجميلية"}}, "zircrown-ut-c": {"slug": "zircrown-ut-c", "grup": "zirkonyum", "urun_adi": "ZirCrown UT-C Monolayer Pre-Shaded", "img": "/uploads/uzm_zircrown_4d_ml_disc.png", "pdf": "/uploads/zirkon_kartlari/3d-pro-spec.pdf", "metrik": "1100–1200 MPa · %43–%45 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "aciklama": {"tr": "Kendinden Renkli Yüksek Mukavemetli Monolayer Zirkonyum Disk — VITA 16 Renk Tam Uyum", "en": "UT-C Pre-Shaded High-Strength Monolayer Zirconia Blank — 16 VITA Classical Shades", "zh": "ZirCrown UT-C 预染色高强度单层氧化锆瓷块 — 匹配 VITA 16 色标准 (1100–1200 MPa)", "ar": "أقراص الزركونيا الملونة مسبقاً ZirCrown UT-C — متانة فائقة وتوافق كامل مع ألوان VITA الـ 16"}}, "zircrown-fast-3d-pro": {"slug": "zircrown-fast-3d-pro", "grup": "zirkonyum", "urun_adi": "ZirCrown Hızlı Sinterleme (Fast 3D-PRO)", "img": "/uploads/uzm_zircrown_fast_3d_pro_disc.png", "pdf": "/uploads/zirkon_kartlari/hizli-sinter-curve.pdf", "metrik": "700–1050 MPa · %43–%55 Işık Geçirgenliği", "iso_std": "ISO 6872 Hızlı Protokol", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "aciklama": {"tr": "Chairside & Hızlı Laboratuvar Akışı İçin Optimize Zirkonyum Blok — Aynı Gün Teslim", "en": "Fast-Cycle Multilayer Zirconia Disc — Optimized for Same-Day Chairside & Rapid Lab Workflows", "zh": "ZirCrown Fast 3D-PRO 快速结晶多层氧化锆瓷块 — 支持椅旁及技工所当日戴牙高效流程", "ar": "أقراص الزركونيا سريعة المعالجة ZirCrown Fast 3D-PRO — مصممة للتسليم في نفس اليوم في العيادة والمختبر"}}, "pmma-monolayer": {"slug": "pmma-monolayer", "grup": "pmma", "urun_adi": "UZM Monolayer PMMA CAD/CAM Disk", "img": "/uploads/pmma_kartlari/monolayer-pmma-web.png", "pdf": "/uploads/pmma_kartlari/monolayer-pmma.pdf", "metrik": "≥100 MPa Bükülme · 16/18/20/30mm · 98.5mm Açık Sistem", "iso_std": "ISO 20795-1 Biyouyumlu", "qr": "/assets/qr/uzm-dental-pmma.svg", "aciklama": {"tr": "Tek Katmanlı Yüksek Yoğunluklu PMMA Disk — 5-Eksen Doğrudan Kazıma, Yüksek Polisaj ve Uzun Süreli Geçici Protez", "en": "High-Density Cross-Linked Monolayer PMMA Blank — Direct 5-Axis High-Speed Milling for Long-Term Provisionals", "zh": "UZM 单层高密度交联 PMMA 树脂盘 — 五轴高速直接切削、易抛光、低残余单体临时冠桥专用 (98.5mm)", "ar": "أقراص PMMA أحادية الطبقة عالية الكثافة — حفر خماسي المحاور مباشر وتلميع فائق للتركيبات المؤقتة طويلة الأمد"}}, "pmma-multilayer": {"slug": "pmma-multilayer", "grup": "pmma", "urun_adi": "UZM Multilayer PMMA CAD/CAM Disk", "img": "/uploads/pmma_kartlari/multilayer-pmma-web.png", "pdf": "/uploads/pmma_kartlari/multilayer-pmma.pdf", "metrik": "≥110 MPa Bükülme · Doğal Renk Geçişli · 98.5mm", "iso_std": "ISO 20795-1 Sınıf 1", "qr": "/assets/qr/uzm-dental-pmma.svg", "aciklama": {"tr": "Çok Katmanlı Estetik Geçişli PMMA Disk — İnsizal-Servikal Doğal Tonlamalı Geçici Kron ve Köprü", "en": "Multilayer Shade-Gradient PMMA Disc — Natural Cervical-to-Incisal Transition for Esthetic Provisionals", "zh": "UZM 多层自然渐变 PMMA 树脂盘 — 颈部至切端自然色彩过渡，适用于美学区长期临时修复", "ar": "أقراص PMMA متعددة الطبقات بتدرج لوني طبيعي — مثالية للتيجان والجسور المؤقتة التجميلية"}}, "pmma-clear": {"slug": "pmma-clear", "grup": "pmma", "urun_adi": "UZM Clear (Şeffaf) PMMA Splint Disk", "img": "/uploads/pmma_kartlari/clear-pmma-web.png", "pdf": "/uploads/pmma_kartlari/clear-pmma.pdf", "metrik": "≥105 MPa · Kristal Şeffaflık · Oklüzal Splint & Rehber", "iso_std": "ISO 20795-1 Ortodontik/Splint", "qr": "/assets/qr/uzm-dental-pmma.svg", "aciklama": {"tr": "Kristal Şeffaf PMMA CAD/CAM Disk — Oklüzal Gece Plağı, Bruksizm Splinti ve Cerrahi İmplant Rehberi", "en": "Crystal-Clear Optical PMMA Blank — Occlusal Splints, Nightguards & Surgical Implant Guides", "zh": "UZM 高透明 Clear PMMA 树脂盘 — 咬合垫、夜磨牙垫及数字化种植手术导板专用", "ar": "أقراص PMMA الشفافة الكريستالية — للجبائر الإطباقية والواقيات الليلية وأدلة زراعة الأسنان الجراحية"}}, "pmma-opaque": {"slug": "pmma-opaque", "grup": "pmma", "urun_adi": "UZM Opaque / X-Ray PMMA CAD/CAM Disk", "img": "/uploads/pmma_kartlari/opaque-pmma-web.png", "pdf": "/uploads/pmma_kartlari/opaque-pmma.pdf", "metrik": "≥100 MPa · Radyoopak / Altyapı Prova · 98.5mm", "iso_std": "ISO 20795-1 Radyoopak", "qr": "/assets/qr/uzm-dental-pmma.svg", "aciklama": {"tr": "Radyoopak & Opak PMMA Disk — İmplant Üstü Doğrulama, Altyapı Provası ve Radyografik Planlama", "en": "Radiopaque & Opaque PMMA Milling Disc — Implant Verification Jigs, Try-In Frameworks & Radiographic Stents", "zh": "UZM 阻射/不透明 Opaque PMMA 树脂盘 — 种植验证支架、基底试戴及放射诊断导板专用", "ar": "أقراص PMMA المعتمة والظليلة للأشعة — للتحقق من هياكل الزرعات والتجربة السريرية والتخطيط الشعاعي"}}, "gp-02-taper": {"slug": "gp-02-taper", "grup": "endodonti", "urun_adi": "UZM Gutta Percha .02 Taper", "img": "/uploads/uzm_gp_02_taper_box.png", "pdf": "/uploads/endo_kartlari/gp-02-taper.pdf", "metrik": ".02 Koniklik · ISO #15–#80 · Radyoopak", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": ".02 Taper Standart Kanal Dolum Konisi — Lateral ve Vertikal Kondensasyon Uyumlu", "en": ".02 Taper Standardized Gutta Percha Points — High Radiopacity & Dimensional Precision for Obturation", "zh": "UZM .02 锥度标准牙胶尖 (Gutta Percha) — 尺寸精准、高X线阻射性、适配冷侧压与热牙胶充填", "ar": "أقماع الكوتا بيركا القياسية بتدرج .02 — دقة أبعاد عالية وظلالية إشعاعية ممتازة لحشو القنوات اللبية"}}, "gp-03-taper": {"slug": "gp-03-taper", "grup": "endodonti", "urun_adi": "UZM Gutta Percha .03 Taper", "img": "/uploads/uzm_gp_03_taper_box.png", "pdf": "/uploads/endo_kartlari/gp-03-taper.pdf", "metrik": ".03 Koniklik · Dar/Eğri Kanallar · ISO Renk Kodlu", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": ".03 Taper İnce Kanal Gutta Percha — Kalsifiye ve Eğri Kök Kanallarında Hassas Apikal Uyum", "en": ".03 Taper Gutta Percha Points — Precision Apical Fit for Narrow & Curved Root Canals", "zh": "UZM .03 锥度专用牙胶尖 — 针对细小及弯曲根管的精密根尖封闭设计", "ar": "أقماع الكوتا بيركا بتدرج .03 — تطابق ذروي دقيق للقنوات الجذرية الضيقة والمنحنية"}}, "gp-04-taper": {"slug": "gp-04-taper", "grup": "endodonti", "urun_adi": "UZM Gutta Percha .04 Taper", "img": "/uploads/uzm_gp_04_taper_box.png", "pdf": "/uploads/endo_kartlari/gp-04-taper.pdf", "metrik": ".04 Koniklik · Rotary NiTi Uyumlu · Tek Kon", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": ".04 Taper Rotary Uyumlu Gutta Percha — .04 NiTi Döner Eğe Sistemleriyle Birebir Tek Kon Obtürasyon", "en": ".04 Taper Rotary-Matched Gutta Percha Points — Single-Cone & Warm Vertical Obturation", "zh": "UZM .04 锥度机用匹配牙胶尖 — 完美匹配 .04 锥度镍钛机用锉单尖法充填", "ar": "أقماع الكوتا بيركا بتدرج .04 — متوافقة تماماً مع مبارد النيكل تيتانيوم الدوارة للحشو أحادي القمع"}}, "gp-f-series": {"slug": "gp-f-series", "grup": "endodonti", "urun_adi": "UZM Gutta Percha F-Serisi (F1/F2/F3/F4/F5)", "img": "/uploads/uzm_gp_f_series_box.png", "pdf": "/uploads/endo_kartlari/gp-f-series.pdf", "metrik": "F1–F5 Değişken Taper · ProTaper Uyumlu", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": "F-Serisi (F1–F5) Değişken Koniklikli Gutta Percha — Bitirme Eğeleriyle Tam Apikal Tıkaç", "en": "F-Series (F1–F5) Variable Taper Gutta Percha Points — Exact Apical Tug-Back for Finishing Files", "zh": "UZM F系列 (F1–F5) 变锥度牙胶尖 — 精确匹配主流成形锉系统，提供理想根尖止点感", "ar": "أقماع الكوتا بيركا سلسلة F (F1–F5) — تدرج متغير يوفر إحكاماً ذروياً فائقاً مع مبارد الإنهاء"}}, "gp-p-series": {"slug": "gp-p-series", "grup": "endodonti", "urun_adi": "UZM Gutta Percha P-Serisi (P1/P2/P3)", "img": "/uploads/uzm_gp_p_series_box.png", "pdf": "/uploads/endo_kartlari/gp-p-series.pdf", "metrik": "P1–P3 Asimetrik Kesit · Resiprok/Rotary Uyumlu", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": "P-Serisi Özel Formlu Gutta Percha — Genişletilmiş Kanal Geometrilerine Tam Adaptasyon", "en": "P-Series Precision Gutta Percha Points — Engineered for Asymmetric & Reciprocating Canal Shapes", "zh": "UZM P系列 (P1–P3) 精密牙胶尖 — 适配偏心及往复运动镍钛系统预备后的根管形态", "ar": "أقماع الكوتا بيركا سلسلة P (P1–P3) — مصممة للتكيف الكامل مع القنوات المحضرة بالأنظمة الترددية"}}, "gp-x-series": {"slug": "gp-x-series", "grup": "endodonti", "urun_adi": "UZM Gutta Percha X-Serisi (X1/X2/X3/X4/X5)", "img": "/uploads/uzm_gp_x_series_box.png", "pdf": "/uploads/endo_kartlari/gp-x-series.pdf", "metrik": "X1–X5 Yeni Nesil Taper · Lazer Ölçümlü", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": "X-Serisi Lazer Kalibreli Gutta Percha — Yeni Nesil Esnek NiTi Sistemleriyle Sıfır Boşluklu Dolum", "en": "X-Series Laser-Calibrated Gutta Percha Points — Seamless Fit for Next-Gen Flexible NiTi Systems", "zh": "UZM X系列 (X1–X5) 激光校准牙胶尖 — 专为新一代高柔性镍钛系统定制的高精度主尖", "ar": "أقماع الكوتا بيركا سلسلة X (X1–X5) — معايرة بالليزر لتتوافق بدقة مع أنظمة النيكل تيتانيوم الحديثة"}}, "pp-02-taper": {"slug": "pp-02-taper", "grup": "endodonti", "urun_adi": "UZM Paper Point .02 Taper", "img": "/uploads/uzm_pp_02_taper_box.png", "pdf": "/uploads/endo_kartlari/pp-02-taper.pdf", "metrik": ".02 Koniklik · Steril Yüksek Emiş · Lif Bırakmaz", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": ".02 Taper Steril Emici Kağıt Kon — Yapıştırıcı İçermeyen Saf Selüloz, Lif Bırakmayan Kurutma", "en": ".02 Taper Sterile Absorbent Paper Points — Binder-Free Pure Cellulose, Non-Linting Canal Drying", "zh": "UZM .02 锥度无菌吸潮纸尖 (Paper Point) — 纯天然纤维素、高吸水性、不掉毛、挺度适中", "ar": "أقماع الورق الماصة المعقمة بتدرج .02 — امتصاص فائق بدون ألياف متبقية لتجفيف القنوات الجذرية"}}, "pp-04-taper": {"slug": "pp-04-taper", "grup": "endodonti", "urun_adi": "UZM Paper Point .04 Taper", "img": "/uploads/uzm_pp_04_taper_box.png", "pdf": "/uploads/endo_kartlari/pp-04-taper.pdf", "metrik": ".04 Koniklik · Rotary Kanal Kurutma · Steril", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": ".04 Taper Steril Kağıt Kon — .04 Rotary Eğelerle Şekillendirilmiş Kanallarda Hızlı Kurulama", "en": ".04 Taper Sterile Absorbent Paper Points — Matched to .04 Rotary Instrumentation", "zh": "UZM .04 锥度无菌吸潮纸尖 — 匹配 .04 锥度机用镍钛预备根管的快速干燥", "ar": "أقماع الورق الماصة المعقمة بتدرج .04 — متوافقة مع تحضير القنوات الدوار لتجفيف سريع وآمن"}}, "pp-06-taper": {"slug": "pp-06-taper", "grup": "endodonti", "urun_adi": "UZM Paper Point .06 Taper", "img": "/uploads/uzm_pp_06_taper_box.png", "pdf": "/uploads/endo_kartlari/pp-06-taper.pdf", "metrik": ".06 Koniklik · Geniş/Koronal Kanal · Steril", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": ".06 Taper Steril Kağıt Kon — .06 Koniklikli Kanallarda Tek Adımda Tam Nem Kontrolü", "en": ".06 Taper Sterile Absorbent Paper Points — Single-Step Moisture Control for .06 Tapered Canals", "zh": "UZM .06 锥度无菌吸潮纸尖 — 专为 .06 大锥度根管预备设计的单步彻底干燥方案", "ar": "أقماع الورق الماصة المعقمة بتدرج .06 — تحكم كامل بالرطوبة بخطوة واحدة للقنوات ذات التدرج .06"}}, "pp-f-series": {"slug": "pp-f-series", "grup": "endodonti", "urun_adi": "UZM Paper Point F-Serisi (F1–F5)", "img": "/uploads/uzm_pp_f_series_box.png", "pdf": "/uploads/endo_kartlari/pp-f-series.pdf", "metrik": "F1–F5 Değişken Taper · Steril Paket", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": "F-Serisi (F1–F5) Steril Emici Kağıt Kon — F-Serisi Bitirme Eğeleriyle Birebir Geometrik Uyum", "en": "F-Series (F1–F5) Variable Taper Sterile Paper Points — Geometrically Matched to F-Series Files", "zh": "UZM F系列 (F1–F5) 变锥度无菌吸潮纸尖 — 与 F1–F5 成形锉几何形态完全一致", "ar": "أقماع الورق الماصة المعقمة سلسلة F (F1–F5) — تطابق هندسي كامل مع مبارد الإنهاء"}}, "pp-p-series": {"slug": "pp-p-series", "grup": "endodonti", "urun_adi": "UZM Paper Point P-Serisi (P1–P3)", "img": "/uploads/uzm_pp_p_series_box.png", "pdf": "/uploads/endo_kartlari/pp-p-series.pdf", "metrik": "P1–P3 Özel Form · Steril · Yüksek Rijitlik", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": "P-Serisi Steril Emici Kağıt Kon — Islakken Formunu Koruyan Yüksek Yapısal Bütünlük", "en": "P-Series Sterile Absorbent Paper Points — High Wet-Strength Structural Integrity", "zh": "UZM P系列 (P1–P3) 精密无菌吸潮纸尖 — 湿润状态下保持优异形态稳定性", "ar": "أقماع الورق الماصة المعقمة سلسلة P (P1–P3) — تحافظ على تماسكها الهيكلي حتى عند التشبع"}}, "pp-x-series": {"slug": "pp-x-series", "grup": "endodonti", "urun_adi": "UZM Paper Point X-Serisi (X1–X5)", "img": "/uploads/uzm_pp_x_series_box.png", "pdf": "/uploads/endo_kartlari/pp-x-series.pdf", "metrik": "X1–X5 Yeni Nesil Taper · Steril", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": "X-Serisi Steril Emici Kağıt Kon — X1–X5 Kanal Geometrisinde Apikal Уca Kadar Tam Kurutma", "en": "X-Series (X1–X5) Sterile Absorbent Paper Points — Complete Apical Drying for X-Series Canals", "zh": "UZM X系列 (X1–X5) 无菌吸潮纸尖 — 直达根尖狭窄区的快速无残留干燥", "ar": "أقماع الورق الماصة المعقمة سلسلة X (X1–X5) — تجفيف ذروي كامل ومتوافق مع أنظمة X"}}, "gutta-corrector": {"slug": "gutta-corrector", "grup": "endodonti", "urun_adi": "UZM Gutta Corrector (Apikal Kalibrasyon Cetveli)", "img": "/uploads/uzm_gutta_corrector.png", "pdf": "/uploads/endo_kartlari/gutta-corrector.pdf", "metrik": "Otoklavlanabilir (134°C) · ISO #20–#140 Kalibrasyon", "iso_std": "ISO 13485 Paslanmaz/Alüminyum", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": "Endodontik Gutta Percha Kalibrasyon ve Ölçüm Cetveli — 134°C Otoklavlanabilir Hassas Apikal Kesim", "en": "Autoclavable Endodontic Gutta Percha Calibration & Measuring Ruler (134°C) — ISO #20–#140 Gauging", "zh": "UZM 牙胶尖测量与尖端校准尺 (Gutta Corrector) — 耐 134°C 高温高压灭菌，支持 ISO #20–#140 精确修整", "ar": "مسطرة معايرة وقياس الكوتا بيركا (Gutta Corrector) — قابلة للتعقيم في الأوتوكلاف (134°C) لضبط القطر الذروي"}}, "gutta-makasi": {"slug": "gutta-makasi", "grup": "endodonti", "urun_adi": "UZM Endodontik Gutta Kesici & Kalibratör", "img": "/uploads/uzm_gutta_corrector.png", "pdf": "/uploads/endo_kartlari/gutta-corrector.pdf", "metrik": "Hassas Mikro-Bıçak · Çapaksız Apikal Kesim", "iso_std": "ISO 13485 Klinik Alet", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "aciklama": {"tr": "Çapaksız Dik Açılı Apikal Kesim Sağlayan Endodontik Gutta Kesici — Tekrarlanabilir Çalışma Boyu", "en": "Precision Endodontic Gutta Cutter — Burr-Free Perpendicular Apical Trimming & Working Length Control", "zh": "UZM 精密牙胶尖修整器 — 提供无毛刺垂直切面，确保根管工作长度与尖端直径精准可重复", "ar": "قاطع ومعاير الكوتا بيركا الدقيق — قطع عمودي خالٍ من الزوائد لضبط طول العمل بدقة"}}};

  var UI_SOZLUK = {
    tr: {
      brand_sub: "CAD/CAM Seramik & Endodonti",
      nav_home: "Ana Vitrin",
      nav_zir: "ZirCrown Zirkonyum (8)",
      nav_pmma: "PMMA Disk (4)",
      nav_endo: "Klinik Endodonti (14)",
      nav_all: "Tüm Katalog (26)",
      nav_docs: "Teknik Föy & QR",
      hero_kicker_all: "SAGEMAX STANDARDINDA B2B DİŞ DEPOSU & LABORATUVAR VİTRİNİ",
      hero_kicker_pmma: "DOĞRUDAN 5-EKSEN KAZIMA · YÜKSEK POLİSAJ · ISO 20795-1",
      hero_title_index: "CAD/CAM Zirkonyum, PMMA & Klinik Endodonti B2B Ürün Portföyü",
      hero_desc_index: "Kalabalık tablolardan arındırılmış teknik vitrin. Kart yüzeyinde temel mukavemet ve optik değerleri inceleyin; 5 açılır sekmede teknik föy ve işleme protokollerine ulaşın.",
      hero_title_zir: "ZirCrown® Çok Katmanlı CAD/CAM Zirkonyum Blok Ailesi",
      hero_desc_zir: "İnsizalden servikale kesintisiz translüsensi ve 650–1200 MPa bükülme direnci geçişi sunan 98.5mm açık sistem zirkonyum diskler.",
      hero_title_pmma: "UZM CAD/CAM PMMA Geçici Protez & Splint Disk Serisi",
      hero_desc_pmma: "Yüksek yoğunluklu çapraz bağlı akrilik polimer yapısı ile 5-eksenli CAD/CAM ünitelerinde çapak bırakmadan doğrudan kazıma ve ayna parlaklığında polisaj.",
      hero_title_endo: "Klinik Endodonti — 12 Seri Gutta Percha, Paper Point & Kalibrasyon",
      hero_desc_endo: "Lazer kalibreli .02/.03/.04 ve F/P/X serisi kanal dolum konileri, saf selüloz steril emici kağıt konlar ve 134°C otoklavlanabilir ölçüm ekipmanları.",
      hero_title_all: "UZM Dental Tam Ürün Kataloğu (26 B2B Ürün)",
      hero_desc_all: "Zirkonyum (8), PMMA (4) ve Klinik Endodonti (14) ürünlerinin tamamı tek teknik katalogda.",
      hero_title_docs: "Teknik Dokümantasyon, PDF Föyler ve QR Doğrulama Stüdyosu",
      hero_desc_docs: "Tüm ürünlerin ISO test tabloları, işleme protokolleri ve indirilebilir PDF katalog föyleri.",
      sec_zirkonyum_title: "ZirCrown® CAD/CAM Zirkonyum Bloklar (8 Seri)",
      sec_zirkonyum_sub: "ISO 6872 Tip II Sınıf 4/5 · 98.5mm Açık Sistem · CIP İzostatik Presleme",
      sec_pmma_title: "CAD/CAM PMMA Disk Serisi (4 Seri)",
      sec_pmma_sub: "ISO 20795-1 Biyouyumlu · 98.5mm Açık Sistem · Doğrudan 5-Eksen Frezeleme",
      sec_endodonti_title: "Klinik Endodonti & Obtürasyon Sistemleri (14 Ürün)",
      sec_endodonti_sub: "ISO 6877 & ISO 3630-1 · Gutta Percha (6 Seri) · Steril Paper Point (6 Seri) · Kalibratör (2 Ürün)",
      btn_detail: "Teknik Detaylar ▾",
      btn_wa: "💬 WhatsApp Bilgi Al",
      btn_pdf: "📄 Orijinal PDF Teknik Föyü Aç",
      qr_title: "ÜTS & LOT QR Doğrulama",
      qr_sub: "Kamerayla okutarak teknik föye erişin",
      footer_desc: "Diş depoları, CAD/CAM kazıma merkezleri ve klinikler için ISO 13485 & CE sertifikalı üretim ve tedarik.",
      footer_nap_title: "Kütahya Merkez & B2B İletişim",
      footer_std_title: "Kalite & Mevzuat Uyumu",
      adres: "Dumlupınar Mah. 2. Sedef Sk. Üstyıldız Sitesi H No:13 A, 43020 Merkez / Kütahya",
      tabs: [
        "Sekme 01 · Teknik Spesifikasyon Tablosu",
        "Sekme 02 · Katman, Optik Geçiş & Kesit Geometrisi",
        "Sekme 03 · İşleme & Uygulama Protokolü",
        "Sekme 04 · Endikasyon Matrisi, Boyutlar & CE / ÜTS / LOT",
        "Sekme 05 · Orijinal PDF Broşür Föyü & QR Doğrulama"
      ]
    },
    en: {
      brand_sub: "CAD/CAM Ceramics & Endodontics",
      nav_home: "Overview",
      nav_zir: "ZirCrown Zirconia (8)",
      nav_pmma: "PMMA Blanks (4)",
      nav_endo: "Clinical Endodontics (14)",
      nav_all: "Full Catalog (26)",
      nav_docs: "Technical Sheets & QR",
      hero_kicker_all: "SAGEMAX-GRADE B2B DENTAL LABORATORY & CLINICAL PORTFOLIO",
      hero_kicker_pmma: "DIRECT 5-AXIS MILLING · HIGH GLOSS POLISHING · ISO 20795-1",
      hero_title_index: "CAD/CAM Zirconia, PMMA & Clinical Endodontics B2B Portfolio",
      hero_desc_index: "Precision technical showcase engineered for dental laboratories and distributors. Review core flexural strength and optical metrics on the card; open the 5-tab modal for full IFU/TDS protocols.",
      hero_title_zir: "ZirCrown® Multilayer Yttria-Stabilized Zirconia Discs",
      hero_desc_zir: "Seamless cervical-to-incisal translucency and 650–1200 MPa three-point flexural strength across 98.5mm open CAD/CAM blanks.",
      hero_title_pmma: "UZM Cross-Linked CAD/CAM PMMA Milling Discs",
      hero_desc_pmma: "Industrial cross-linked acrylic polymer blanks for direct 5-axis high-speed milling, minimal residual monomer, and mirror-finish polishing.",
      hero_title_endo: "Clinical Endodontics — 12 Series Gutta Percha, Paper Points & Gauging",
      hero_desc_endo: "Laser-calibrated .02/.03/.04 and F/P/X taper obturation points, binder-free sterile cellulose paper points, and 134°C autoclavable calibration rulers.",
      hero_title_all: "UZM Dental Complete B2B Product Catalog (26 Products)",
      hero_desc_all: "Complete technical portfolio covering Zirconia (8), PMMA (4), and Endodontics (14).",
      hero_title_docs: "Technical Documentation, IFU/TDS Sheets & QR Verification Studio",
      hero_desc_docs: "Direct access to ISO compliance matrices, processing protocols, and official PDF brochures.",
      sec_zirkonyum_title: "ZirCrown® CAD/CAM Zirconia Blanks (8 Series)",
      sec_zirkonyum_sub: "ISO 6872 Type II Class 4/5 · 98.5mm Open CAD/CAM · Cold Isostatic Pressing (CIP)",
      sec_pmma_title: "CAD/CAM PMMA Milling Blanks (4 Series)",
      sec_pmma_sub: "ISO 20795-1 Biocompatible · 98.5mm Open System · Direct 5-Axis High-Speed Milling",
      sec_endodonti_title: "Clinical Endodontics & Obturation Systems (14 Products)",
      sec_endodonti_sub: "ISO 6877 & ISO 3630-1 · Gutta Percha (6 Series) · Sterile Paper Points (6 Series) · Gauging (2)",
      btn_detail: "Technical Details ▾",
      btn_wa: "💬 WhatsApp Inquiry",
      btn_pdf: "📄 Open Official PDF Data Sheet",
      qr_title: "UTS & LOT QR Verification",
      qr_sub: "Scan to verify product & download TDS",
      footer_desc: "ISO 13485 & CE certified dental CAD/CAM zirconia, PMMA, and endodontic consumables for B2B distributors and milling centers.",
      footer_nap_title: "Kutahya Headquarters & B2B Desk",
      footer_std_title: "Quality & Regulatory Compliance",
      adres: "Dumlupinar Dist. 2. Sedef St. Ustyildiz Complex H No:13 A, 43020 Kutahya / Turkiye",
      tabs: [
        "Tab 01 · Technical Specification Matrix",
        "Tab 02 · Optical Gradient & Cross-Section Geometry",
        "Tab 03 · Processing & Clinical Protocol",
        "Tab 04 · Indication Matrix, Dimensions & CE / LOT Traceability",
        "Tab 05 · Official PDF Data Sheet (IFU/TDS) & QR Verification"
      ]
    },
    zh: {
      brand_sub: "数字化口腔氧化锆与根管材料",
      nav_home: "产品总览",
      nav_zir: "ZirCrown 氧化锆 (8)",
      nav_pmma: "PMMA 树脂盘 (4)",
      nav_endo: "临床根管系列 (14)",
      nav_all: "完整目录 (26)",
      nav_docs: "技术手册与二维码",
      hero_kicker_all: "对标 SAGEMAX 标准的 B2B 义齿技工所与临床数字化材料平台",
      hero_kicker_pmma: "五轴高速直接切削 · 镜面抛光 · ISO 20795-1 认证",
      hero_title_index: "CAD/CAM 多层氧化锆、PMMA 树脂盘与根管充填 B2B 产品矩阵",
      hero_desc_index: "极简工程级产品界面：卡片直读核心抗弯强度 (MPa) 与透光率参数，点击展开 5 大技术选项卡查阅完整加工规范与 PDF 手册。",
      hero_title_zir: "ZirCrown® 多层渐变 CAD/CAM 氧化锆瓷块系列",
      hero_desc_zir: "切端至颈部自然透光率过渡，三点抗弯强度达 650–1200 MPa，全面兼容 98.5mm 开放式五轴切削系统。",
      hero_title_pmma: "UZM 高密度交联 CAD/CAM PMMA 临时修复与咬合垫树脂盘",
      hero_desc_pmma: "工业级交联聚甲基丙烯酸甲酯，支持五轴联动高速干/湿式直接切削，不粘车针，极低残余单体。",
      hero_title_endo: "临床根管治疗系列 — 12 系列激光校准牙胶尖、无菌吸潮纸尖与测量尺",
      hero_desc_endo: "符合 ISO 6877 与 ISO 3630-1 标准的 .02/.03/.04 及 F/P/X 变锥度牙胶尖与纯纤维素无菌纸尖。",
      hero_title_all: "UZM Dental 完整 B2B 产品目录 (26 款核心产品)",
      hero_desc_all: "涵盖 ZirCrown 氧化锆 (8 款)、PMMA 树脂盘 (4 款) 及临床根管系列 (14 款)。",
      hero_title_docs: "官方 PDF 技术参数说明书与二维码追溯中心",
      hero_desc_docs: "一键获取 ISO 物理性能检测表、加工参数与官方 PDF 彩页。",
      sec_zirkonyum_title: "ZirCrown® CAD/CAM 氧化锆瓷块 (8 大系列)",
      sec_zirkonyum_sub: "ISO 6872 Type II Class 4/5 · 98.5mm 开放式系统 · 冷等静压 (CIP) 成型",
      sec_pmma_title: "CAD/CAM PMMA 切削树脂盘 (4 大系列)",
      sec_pmma_sub: "ISO 20795-1 生物相容性认证 · 98.5mm 标准盘径 · 五轴高速直接切削",
      sec_endodonti_title: "临床根管充填与干燥系统 (14 款产品)",
      sec_endodonti_sub: "ISO 6877 & ISO 3630-1 · 牙胶尖 (6 系列) · 无菌吸潮纸尖 (6 系列) · 尖端校准尺 (2 款)",
      btn_detail: "技术参数详情 ▾",
      btn_wa: "💬 WhatsApp 商务询盘",
      btn_pdf: "📄 打开官方 PDF 技术说明书",
      qr_title: "ÜTS 与批次二维码验证",
      qr_sub: "扫码查阅产品防伪与技术文档",
      footer_desc: "面向全球口腔经销商、CAD/CAM 切削中心与义齿技工所的 ISO 13485 & CE 认证制造商。",
      footer_nap_title: "土耳其屈塔希亚总部与 B2B 专线",
      footer_std_title: "质量体系与法规认证",
      adres: "土耳其屈塔希亚市中心 Dumlupınar 区 2. Sedef 街 Üstyıldız 园区 H 栋 13A 号 (43020)",
      tabs: [
        "选项卡 01 · 技术参数规格表",
        "选项卡 02 · 光学渐变与截面结构几何",
        "选项卡 03 · 加工与临床操作规范",
        "选项卡 04 · 适应症矩阵、规格尺寸与 CE / 批号追溯",
        "选项卡 05 · 官方 PDF 彩页说明书与二维码验证"
      ]
    },
    ar: {
      brand_sub: "سيراميك الكاد كام وعلاج جذور الأسنان",
      nav_home: "الرئيسية",
      nav_zir: "زركونيا ZirCrown (8)",
      nav_pmma: "أقراص PMMA (4)",
      nav_endo: "علاج الجذور اللبي (14)",
      nav_all: "الكتالوج الكامل (26)",
      nav_docs: "النشرات الفنية ورمز QR",
      hero_kicker_all: "منصة B2B لمختبرات ومستودعات طب الأسنان بمعايير SAGEMAX العالمية",
      hero_kicker_pmma: "حفر خماسي المحاور مباشر · تلميع فائق · معتمد وفق ISO 20795-1",
      hero_title_index: "منظومة أقراص الزركونيا و PMMA ومستلزمات علاج الجذور (B2B)",
      hero_desc_index: "واجهة هندسية مبسطة لمختبرات الأسنان: استعرض قيم مقاومة الانحناء والشفافية مباشرة على البطاقة، وافتح التبويبات الخمسة للاطلاع على الجداول الفنية الكاملة.",
      hero_title_zir: "عائلة أقراص الزركونيا متعددة الطبقات ZirCrown® CAD/CAM",
      hero_desc_zir: "تدرج لوني وشفافية طبيعية من العنق إلى الحد القاطع مع مقاومة انحناء 650–1200 ميجاباسكال بقطر قياسي 98.5 مم.",
      hero_title_pmma: "أقراص UZM CAD/CAM PMMA للتركيبات المؤقتة والجبائر الإطباقية",
      hero_desc_pmma: "أقراص بوليمر أكريليك متشابك عالي الكثافة للحفر المباشر خماسي المحاور عالي السرعة وثبات لوني طويل الأمد.",
      hero_title_endo: "علاج الجذور السريري — 12 سلسلة أقماع كوتا بيركا وأقماع ورقية ومسطرة معايرة",
      hero_desc_endo: "أقماع حشو معايرة بالليزر (.02/.03/.04 و F/P/X) وأقماع ورقية ماصة معقمة من السليلوز النقي ومعدات معايرة قابلة للتعقيم عند 134°C.",
      hero_title_all: "الكتالوج الكامل لمنتجات UZM Dental (26 منتجاً)",
      hero_desc_all: "يشمل أقراص الزركونيا (8)، وأقراص PMMA (4)، ومستلزمات علاج الجذور (14).",
      hero_title_docs: "استوديو الوثائق الفنية والكتيبات بصيغة PDF والتحقق عبر QR",
      hero_desc_docs: "وصول مباشر إلى جداول اختبارات ISO وبروتوكولات التشغيل والكتيبات الرسمية.",
      sec_zirkonyum_title: "أقراص الزركونيا ZirCrown® CAD/CAM (8 سلاسل)",
      sec_zirkonyum_sub: "ISO 6872 Type II Class 4/5 · نظام مفتوح 98.5 مم · كبس أيزوستاتيكي بارد (CIP)",
      sec_pmma_title: "أقراص الحفر CAD/CAM PMMA (4 سلاسل)",
      sec_pmma_sub: "توافق حيوي ISO 20795-1 · قطر 98.5 مم · حفر خماسي المحاور مباشر",
      sec_endodonti_title: "أنظمة حشو وتجفيف القنوات اللبية (14 منتجاً)",
      sec_endodonti_sub: "ISO 6877 & ISO 3630-1 · كوتا بيركا (6 سلاسل) · أقماع ورقية معقمة (6 سلاسل) · معايرة (2)",
      btn_detail: "التفاصيل الفنية ▾",
      btn_wa: "💬 استفسار عبر واتساب",
      btn_pdf: "📄 فتح النشرة الفنية PDF",
      qr_title: "التحقق عبر رمز QR ورقم التشغيلة",
      qr_sub: "امسح الرمز للوصول إلى البطاقة الفنية",
      footer_desc: "تصنيع وتوريد معتمد وفق ISO 13485 و CE لمستودعات الأسنان ومراكز الحفر الرقمي والمختبرات.",
      footer_nap_title: "المقر الرئيسي في كوتاهيا والتواصل التجاري B2B",
      footer_std_title: "الجودة والامتثال التنظيمي",
      adres: "حي دوملوبينار، شارع صدف الثاني، مجمع أوست يلدز H رقم 13A، 43020 مركز / كوتاهيا، تركيا",
      tabs: [
        "التبويب 01 · جدول المواصفات الفنية المعتمدة",
        "التبويب 02 · التدرج الضوئي والهندسة المقطعية",
        "التبويب 03 · بروتوكول المعالجة والتشغيل",
        "التبويب 04 · مصفوفة الاستطبابات والمقاسات وشهادات CE / LOT",
        "التبويب 05 · الكتيب الفني الأصلي PDF والتحقق عبر QR"
      ]
    }
  };

  var aktifDil = "tr";

  function applyLanguage(lang) {
    if (!UI_SOZLUK[lang]) lang = "tr";
    aktifDil = lang;
    var L = UI_SOZLUK[lang];
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    document.querySelectorAll(".uzm-lang-btn").forEach(function(btn){
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    document.querySelectorAll("[data-i18n-ui]").forEach(function(el){
      var k = el.getAttribute("data-i18n-ui");
      if (L[k]) el.textContent = L[k];
    });

    var addrEl = document.getElementById("uzmFooterAddress");
    if (addrEl) addrEl.textContent = L.adres;

    document.querySelectorAll("[data-slug-desc]").forEach(function(el){
      var s = el.getAttribute("data-slug-desc");
      if (URUNLER[s] && URUNLER[s].aciklama && URUNLER[s].aciklama[lang]) {
        el.textContent = URUNLER[s].aciklama[lang];
      }
    });

    for (var i = 0; i < 5; i++) {
      var tEl = document.getElementById("uzmTab" + (i + 1) + "Title");
      if (tEl && L.tabs[i]) tEl.textContent = L.tabs[i];
    }
  }

  window.uzmOpenModal = function(slug) {
    var u = URUNLER[slug];
    if (!u) return;
    var L = UI_SOZLUK[aktifDil] || UI_SOZLUK.tr;
    var modal = document.getElementById("uzmUniversalModal");
    document.getElementById("uzmModalImg").src = u.img;
    document.getElementById("uzmModalTitle").textContent = u.urun_adi;
    document.getElementById("uzmModalDesc").textContent = u.aciklama[aktifDil] || u.aciklama.tr;
    document.getElementById("uzmModalIso").textContent = u.iso_std;
    document.getElementById("uzmModalMetrik").textContent = u.metrik;
    document.getElementById("uzmModalQr").src = u.qr;
    document.getElementById("uzmModalPdfBtn").href = u.pdf;
    document.getElementById("uzmModalWaBtn").href = "https://wa.me/905426460220?text=" + encodeURIComponent(u.urun_adi);

    // Sekme 01: Teknik Spesifikasyon Tablosu
    document.getElementById("uzmTab1Body").innerHTML =
      '<table class="uzm-spec-table">' +
      '<tr><th>Ürün / Seri</th><td>' + u.urun_adi + '</td></tr>' +
      '<tr><th>Standart</th><td>' + u.iso_std + ' · CE · ISO 13485 · ÜTS</td></tr>' +
      '<tr><th>Çekirdek Parametre</th><td>' + u.metrik + '</td></tr>' +
      '<tr><th>Uyumluluk</th><td>' + (u.grup === 'endodonti' ? 'ISO Renk Kodlu Rotary & Manuel Kanal Sistemleri' : '98.5mm Açık CAD/CAM Sistemleri (Roland, VHF, Imes-Icore, Yenadent, Redon)') + '</td></tr>' +
      '</table>';

    // Sekme 02: Katman, Optik Geçiş & Kesit Geometrisi
    document.getElementById("uzmTab2Body").textContent =
      u.grup === "zirkonyum"
        ? "Soğuk İzostatik Presleme (CIP) ile homojen yoğunluk dağılımı; insizalden servikale kademesiz translüsensi ve MPa gradyanı."
        : (u.grup === "pmma"
            ? "Çapraz bağlı yüksek molekül ağırlıklı PMMA polimer matrisi; gözeneksiz iç yapı ve yüksek renk stabilitesi."
            : "Lazer kontrollü koniklik (.02 / .03 / .04 / .06 ve F/P/X değişken taper) ile apikal üçlüde birebir geometrik uyum.");

    // Sekme 03: İşleme Protokolü (PMMA'da sinter kelimesi kesinlikle yok!)
    document.getElementById("uzmTab3Body").textContent =
      u.grup === "zirkonyum"
        ? "8°C/dk çıkış hızı → 1480°C tepe sıcaklıkta 120 dk bekleme → kontrollü soğutma protokolü (Hızlı protokol destekli serilerde aynı gün teslim)."
        : (u.grup === "pmma"
            ? "5-eksenli CAD/CAM kazıma ünitelerinde tek ağızlı akrilik karbür frezlerle doğrudan yüksek devirli frezeleme ve mekanik ayna polisajı."
            : "Şekillendirilmiş kök kanalının steril Paper Point ile kurulanması, Gutta Corrector ile apikal çap kontrolü ve tek kon / vertikal kondensasyon.");

    // Sekme 04: Endikasyon Matrisi, Kalınlık/Boyut Seçenekleri & CE / ISO 13485 / ÜTS / LOT
    document.getElementById("uzmTab4Body").textContent =
      u.grup === "zirkonyum"
        ? "Kalınlıklar: 10mm, 12mm, 14mm, 16mm, 18mm, 20mm, 22mm, 25mm · VITA 16 Renk + Bleach · LOT bazlı büzülme katsayısı izlenebilirliği."
        : (u.grup === "pmma"
            ? "Kalınlıklar: 16mm, 18mm, 20mm, 25mm, 30mm · Çap: 98.5mm basamaklı açık sistem · Uzun süreli geçici kron/köprü ve oklüzal splint."
            : "Boyutlar: ISO #15–#80 ve F1–F5 / P1–P3 / X1–X5 · Steril blister ambalaj · T.C. Sağlık Bakanlığı ÜTS ve LOT izlenebilirlik.");

    // Sekme 05: Orijinal PDF Broşür Föyü & QR Doğrulama
    document.getElementById("uzmTab5Body").innerHTML =
      '<p style="margin-bottom:10px;">Resmi ürün teknik föyünü (PDF) doğrudan görüntüleyebilir veya indirebilirsiniz:</p>' +
      '<a href="' + u.pdf + '" target="_blank" rel="noopener" class="uzm-btn-detail">📄 ' + u.pdf + '</a>';

    var panels = modal.querySelectorAll("details.uzm-prog-panel");
    panels.forEach(function(p, idx){ p.open = (idx === 0); });
    modal.classList.add("is-open");
  };

  window.uzmCloseModal = function() {
    var modal = document.getElementById("uzmUniversalModal");
    if (modal) modal.classList.remove("is-open");
  };

  document.addEventListener("keydown", function(e){
    if (e.key === "Escape") window.uzmCloseModal();
  });

  document.addEventListener("DOMContentLoaded", function(){
    // Tek tıkla sekme geçişi (bir sekme açıldığında diğerlerini kapatarak temiz görünüm korur)
    var modal = document.getElementById("uzmUniversalModal");
    if (modal) {
      modal.addEventListener("click", function(ev){
        if (ev.target === modal) window.uzmCloseModal();
      });
      var panels = modal.querySelectorAll("details.uzm-prog-panel");
      panels.forEach(function(det){
        det.addEventListener("toggle", function(){
          if (det.open) {
            panels.forEach(function(other){
              if (other !== det && other.open) other.open = false;
            });
          }
        });
      });
    }

    document.querySelectorAll(".uzm-lang-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        var l = btn.getAttribute("data-lang");
        applyLanguage(l);
        var url = new URL(window.location.href);
        url.searchParams.set("lang", l);
        window.history.replaceState({}, "", url.toString());
      });
    });

    var params = new URLSearchParams(window.location.search);
    var initLang = params.get("lang") || "tr";
    applyLanguage(initLang);
  });
})();
