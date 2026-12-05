/* ==========================================================================
   UZM DENTAL — ÜRÜN ALTI AÇILIR TIRNAKLAR, OPTİK VITA RENK & İNTERAKTİF PDF MOTORU
   Pop-up Modal = YOK · Her kartın altında 4 satır-içi açılır tırnak çalışır.
   ========================================================================== */
(function(){
  "use strict";
  var URUNLER = {"zircrown-5d-ml": {"slug": "zircrown-5d-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown 5D-ML Multilayer", "img": "/uploads/uzm_zircrown_5d_ml_disc.png", "pdf": "/assets/uzm-zircrown-brosur-2026.pdf", "metrik": "700–1200 MPa · %43–%57 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "spec_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/5d-ml-spec-web.png", "curve_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/5d-ml-sinter-curve-web.png", "peak_t": "1480°C", "ramp_r": "8°C/dk", "hold_t": "120 dk", "olculer": ["10 mm", "12 mm", "14 mm", "16 mm", "18 mm", "20 mm", "22 mm", "25 mm"], "foy_sayfalar": ["/uploads/zircrown_brosur_2026/page-1.png", "/uploads/zircrown_brosur_2026/page-2.png", "/uploads/zircrown_brosur_2026/page-3.png", "/uploads/zircrown_brosur_2026/page-4.png", "/uploads/zircrown_brosur_2026/page-5.png", "/uploads/zircrown_brosur_2026/page-6.png", "/uploads/zircrown_brosur_2026/page-7.png", "/uploads/zircrown_brosur_2026/page-8.png"], "aciklama": {"tr": "Çok Katmanlı Zirkonyum Blok — Doğal İnsizal-Servikal Geçiş & Tam Ark Restorasyon", "en": "5D Multilayer Yttria-Stabilized Zirconia Disc — Seamless Shade & Translucency Gradient (700–1200 MPa)", "zh": "ZirCrown 5D-ML 多层渐变氧化锆瓷块 — 自然切端至颈部透光率渐变 (43%–57%, 700–1200 MPa)", "ar": "أقراص الزركونيا متعددة الطبقات ZirCrown 5D-ML — تدرج لوني وشفافية طبيعية (700–1200 ميجاباسكال)"}}, "zircrown-4d-ml": {"slug": "zircrown-4d-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown 4D-ML Multilayer", "img": "/uploads/uzm_zircrown_4d_ml_disc.png", "pdf": "/assets/uzm-zircrown-brosur-2026.pdf", "metrik": "800–1200 MPa · %43–%49 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "spec_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/4d-ml-spec-web.png", "curve_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/4d-ml-sinter-curve-web.png", "peak_t": "1500°C", "ramp_r": "8°C/dk", "hold_t": "120 dk", "olculer": ["10 mm", "12 mm", "14 mm", "16 mm", "18 mm", "20 mm", "22 mm", "25 mm"], "foy_sayfalar": ["/uploads/zircrown_brosur_2026/page-1.png", "/uploads/zircrown_brosur_2026/page-2.png", "/uploads/zircrown_brosur_2026/page-3.png", "/uploads/zircrown_brosur_2026/page-4.png", "/uploads/zircrown_brosur_2026/page-5.png", "/uploads/zircrown_brosur_2026/page-6.png", "/uploads/zircrown_brosur_2026/page-7.png", "/uploads/zircrown_brosur_2026/page-8.png"], "aciklama": {"tr": "4 Katmanlı Yüksek Dirençli Çoklu Geçişli Zirkonyum Disk — Uzun Gövdeli Köprü ve İmplant Üstü", "en": "4D Multilayer High-Strength Zirconia Blank — Long-Span Bridges & Full-Arch Implant Prosthetics", "zh": "ZirCrown 4D-ML 四层高强度渐变氧化锆瓷块 — 适用于长桥及全口种植上部修复 (800–1200 MPa)", "ar": "أقراص الزركونيا رباعية الطبقات ZirCrown 4D-ML — مقاومة انحناء عالية للجسور الطويلة وزراعة الأسنان"}}, "zircrown-3d-pro": {"slug": "zircrown-3d-pro", "grup": "zirkonyum", "urun_adi": "ZirCrown 3D-PRO Multilayer", "img": "/uploads/uzm_zircrown_3d_pro_disc.png", "pdf": "/assets/uzm-zircrown-brosur-2026.pdf", "metrik": "650–1100 MPa · %42–%57 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "spec_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/3d-pro-spec-web.png", "curve_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/3d-pro-sinter-curve-web.png", "peak_t": "1480°C", "ramp_r": "10°C/dk", "hold_t": "120 dk", "olculer": ["10 mm", "12 mm", "14 mm", "16 mm", "18 mm", "20 mm", "22 mm", "25 mm"], "foy_sayfalar": ["/uploads/zircrown_brosur_2026/page-1.png", "/uploads/zircrown_brosur_2026/page-2.png", "/uploads/zircrown_brosur_2026/page-3.png", "/uploads/zircrown_brosur_2026/page-4.png", "/uploads/zircrown_brosur_2026/page-5.png", "/uploads/zircrown_brosur_2026/page-6.png", "/uploads/zircrown_brosur_2026/page-7.png", "/uploads/zircrown_brosur_2026/page-8.png"], "aciklama": {"tr": "6 Katmanlı Progresif Estetik & Mekanik Gradyan Zirkonyum Blok — Anterior ve Posterior Tam Uyum", "en": "3D-PRO 6-Layer Progressive Gradient Zirconia Disc — Anterior Esthetics & Posterior Load Capacity", "zh": "ZirCrown 3D-PRO 六层渐进式美学氧化锆瓷块 — 兼顾前牙高透美学与后牙咀嚼强度 (98.5mm)", "ar": "أقراص الزركونيا ZirCrown 3D-PRO — تدرج سداسي الطبقات يجمع بين جمالية الأسنان الأمامية ومتانة الخلفية"}}, "zircrown-3d-ml": {"slug": "zircrown-3d-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown 3D-ML Multilayer", "img": "/uploads/uzm_zircrown_3d_ml_disc.png", "pdf": "/assets/uzm-zircrown-brosur-2026.pdf", "metrik": "900–1100 MPa · %43–%49 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "spec_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/3d-ml-spec-web.png", "curve_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/3d-ml-sinter-curve-web.png", "peak_t": "1500°C", "ramp_r": "10°C/dk", "hold_t": "120 dk", "olculer": ["10 mm", "12 mm", "14 mm", "16 mm", "18 mm", "20 mm", "22 mm", "25 mm"], "foy_sayfalar": ["/uploads/zircrown_brosur_2026/page-1.png", "/uploads/zircrown_brosur_2026/page-2.png", "/uploads/zircrown_brosur_2026/page-3.png", "/uploads/zircrown_brosur_2026/page-4.png", "/uploads/zircrown_brosur_2026/page-5.png", "/uploads/zircrown_brosur_2026/page-6.png", "/uploads/zircrown_brosur_2026/page-7.png", "/uploads/zircrown_brosur_2026/page-8.png"], "aciklama": {"tr": "3 Katmanlı Dengeli CAD/CAM Zirkonyum Disk — Günlük Laboratuvar Kron ve Köprü Standardı", "en": "3D-ML Balanced Multilayer Zirconia Disc — Daily CAD/CAM Crown & Bridge Laboratory Standard", "zh": "ZirCrown 3D-ML 三层平衡型氧化锆瓷块 — 技工所日常冠桥修复高性价比之选", "ar": "أقراص الزركونيا ثلاثية الطبقات ZirCrown 3D-ML — المعيار اليومي لتيجان وجسور مختبرات الأسنان"}}, "zircrown-st-ml": {"slug": "zircrown-st-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown ST-ML Super Translucent", "img": "/uploads/uzm_zircrown_st_ml_disc.png", "pdf": "/assets/uzm-zircrown-brosur-2026.pdf", "metrik": "900–1100 MPa · %45–%51 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "spec_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/st-ml-spec-web.png", "curve_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/st-ml-sinter-curve-web.png", "peak_t": "1500°C", "ramp_r": "10°C/dk", "hold_t": "120 dk", "olculer": ["10 mm", "12 mm", "14 mm", "16 mm", "18 mm", "20 mm", "22 mm", "25 mm"], "foy_sayfalar": ["/uploads/zircrown_brosur_2026/page-1.png", "/uploads/zircrown_brosur_2026/page-2.png", "/uploads/zircrown_brosur_2026/page-3.png", "/uploads/zircrown_brosur_2026/page-4.png", "/uploads/zircrown_brosur_2026/page-5.png", "/uploads/zircrown_brosur_2026/page-6.png", "/uploads/zircrown_brosur_2026/page-7.png", "/uploads/zircrown_brosur_2026/page-8.png"], "aciklama": {"tr": "Süper Translüsent Çok Katmanlı Zirkonyum Blok — Monolitik Anatomik Kron ve Köprü", "en": "ST-ML Super Translucent Multilayer Zirconia Disc — Monolithic Full-Contour Restorations", "zh": "ZirCrown ST-ML 超透多层氧化锆瓷块 — 全解剖式单冠及连冠修复 (透光率 45%–51%)", "ar": "أقراص الزركونيا فائقة الشفافية ZirCrown ST-ML — للتركيبات التشريحية الكاملة المتجانسة"}}, "zircrown-ut-ml": {"slug": "zircrown-ut-ml", "grup": "zirkonyum", "urun_adi": "ZirCrown UT-ML Ultra Translucent", "img": "/uploads/uzm_zircrown_5d_ml_disc.png", "pdf": "/assets/uzm-zircrown-brosur-2026.pdf", "metrik": "650–750 MPa · %49–%53 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 4", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "spec_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/ut-ml-spec-web.png", "curve_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/ut-ml-sinter-curve-web.png", "peak_t": "1450°C", "ramp_r": "8°C/dk", "hold_t": "120 dk", "olculer": ["10 mm", "12 mm", "14 mm", "16 mm", "18 mm", "20 mm", "22 mm", "25 mm"], "foy_sayfalar": ["/uploads/zircrown_brosur_2026/page-1.png", "/uploads/zircrown_brosur_2026/page-2.png", "/uploads/zircrown_brosur_2026/page-3.png", "/uploads/zircrown_brosur_2026/page-4.png", "/uploads/zircrown_brosur_2026/page-5.png", "/uploads/zircrown_brosur_2026/page-6.png", "/uploads/zircrown_brosur_2026/page-7.png", "/uploads/zircrown_brosur_2026/page-8.png"], "aciklama": {"tr": "Ultra Translüsent Anterior Estetik Zirkonyum Blok — Lamina, İnley/Onley ve Ön Bölge Kron", "en": "UT-ML Ultra Translucent Anterior Zirconia Disc — Veneers, Inlays/Onlays & Anterior Crowns", "zh": "ZirCrown UT-ML 极透前牙美学氧化锆瓷块 — 贴面、嵌体及前牙美学单冠专用", "ar": "أقراص الزركونيا عالية الشفافية ZirCrown UT-ML — للقشور الخزفية (الفينير) والتركيبات الأمامية التجميلية"}}, "zircrown-ut-c": {"slug": "zircrown-ut-c", "grup": "zirkonyum", "urun_adi": "ZirCrown UT-C Monolayer Pre-Shaded", "img": "/uploads/uzm_zircrown_4d_ml_disc.png", "pdf": "/assets/uzm-zircrown-brosur-2026.pdf", "metrik": "1100–1200 MPa · %43–%45 Işık Geçirgenliği", "iso_std": "ISO 6872 Tip II Sınıf 5", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "spec_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/ut-c-spec-web.png", "curve_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/ut-c-sinter-curve-web.png", "peak_t": "1500°C", "ramp_r": "10°C/dk", "hold_t": "120 dk", "olculer": ["10 mm", "12 mm", "14 mm", "16 mm", "18 mm", "20 mm", "22 mm", "25 mm"], "foy_sayfalar": ["/uploads/zircrown_brosur_2026/page-1.png", "/uploads/zircrown_brosur_2026/page-2.png", "/uploads/zircrown_brosur_2026/page-3.png", "/uploads/zircrown_brosur_2026/page-4.png", "/uploads/zircrown_brosur_2026/page-5.png", "/uploads/zircrown_brosur_2026/page-6.png", "/uploads/zircrown_brosur_2026/page-7.png", "/uploads/zircrown_brosur_2026/page-8.png"], "aciklama": {"tr": "Kendinden Renkli Yüksek Mukavemetli Monolayer Zirkonyum Disk — VITA 16 Renk Tam Uyum", "en": "UT-C Pre-Shaded High-Strength Monolayer Zirconia Blank — 16 VITA Classical Shades", "zh": "ZirCrown UT-C 预染色高强度单层氧化锆瓷块 — 匹配 VITA 16 色标准 (1100–1200 MPa)", "ar": "أقراص الزركونيا الملونة مسبقاً ZirCrown UT-C — متانة فائقة وتوافق كامل مع ألوان VITA الـ 16"}}, "zircrown-fast-3d-pro": {"slug": "zircrown-fast-3d-pro", "grup": "zirkonyum", "urun_adi": "ZirCrown Hızlı Sinterleme (Fast 3D-PRO)", "img": "/uploads/uzm_zircrown_fast_3d_pro_disc.png", "pdf": "/assets/uzm-zircrown-brosur-2026.pdf", "metrik": "700–1050 MPa · %43–%55 Işık Geçirgenliği", "iso_std": "ISO 6872 Hızlı Protokol", "qr": "/assets/qr/uzm-dental-zirkonyum.svg", "spec_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/hizli-sinter-spec-web.png", "curve_img": "/assets/gokhan_1106/zirkon_cesitleri/clean/hizli-sinter-curve-web.png", "peak_t": "1510°C", "ramp_r": "25°C/dk", "hold_t": "35 dk", "olculer": ["10 mm", "12 mm", "14 mm", "16 mm", "18 mm", "20 mm", "22 mm", "25 mm"], "foy_sayfalar": ["/uploads/zircrown_brosur_2026/page-1.png", "/uploads/zircrown_brosur_2026/page-2.png", "/uploads/zircrown_brosur_2026/page-3.png", "/uploads/zircrown_brosur_2026/page-4.png", "/uploads/zircrown_brosur_2026/page-5.png", "/uploads/zircrown_brosur_2026/page-6.png", "/uploads/zircrown_brosur_2026/page-7.png", "/uploads/zircrown_brosur_2026/page-8.png"], "aciklama": {"tr": "Chairside & Hızlı Laboratuvar Akışı İçin Optimize Zirkonyum Blok — Aynı Gün Teslim", "en": "Fast-Cycle Multilayer Zirconia Disc — Optimized for Same-Day Chairside & Rapid Lab Workflows", "zh": "ZirCrown Fast 3D-PRO 快速结晶多层氧化锆瓷块 — 支持椅旁及技工所当日戴牙高效流程", "ar": "أقراص الزركونيا سريعة المعالجة ZirCrown Fast 3D-PRO — مصممة للتسليم في نفس اليوم في العيادة والمختبر"}}, "pmma-monolayer": {"slug": "pmma-monolayer", "grup": "pmma", "urun_adi": "UZM Monolayer PMMA CAD/CAM Disk", "img": "/uploads/pmma_kartlari/monolayer-pmma-web.png", "pdf": "/assets/uzm-pmma-brosur-2026.pdf", "metrik": "≥100 MPa Bükülme · 16/18/20/30mm · 98.5mm Açık Sistem", "iso_std": "ISO 20795-1 Biyouyumlu", "qr": "/assets/qr/uzm-dental-pmma.svg", "spec_img": "/uploads/pmma_brosur_2026/pmma_brosur_page_2.png", "curve_img": "/uploads/pmma_brosur_2026/pmma_brosur_page_3.png", "peak_t": "24.000 RPM", "ramp_r": "1.800 mm/dk", "hold_t": "Tek Ağızlı Karbür", "olculer": ["16 mm", "18 mm", "20 mm", "25 mm", "30 mm"], "foy_sayfalar": ["/uploads/pmma_brosur_2026/pmma_brosur_page_1.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_2.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_3.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_4.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_5.png"], "aciklama": {"tr": "Tek Katmanlı Yüksek Yoğunluklu PMMA Disk — 5-Eksen Doğrudan Kazıma, Yüksek Polisaj ve Uzun Süreli Geçici Protez", "en": "High-Density Cross-Linked Monolayer PMMA Blank — Direct 5-Axis High-Speed Milling for Long-Term Provisionals", "zh": "UZM 单层高密度交联 PMMA 树脂盘 — 五轴高速直接切削、易抛光、低残余单体临时冠桥专用 (98.5mm)", "ar": "أقراص PMMA أحادية الطبقة عالية الكثافة — حفر خماسي المحاور مباشر وتلميع فائق للتركيبات المؤقتة طويلة الأمد"}}, "pmma-multilayer": {"slug": "pmma-multilayer", "grup": "pmma", "urun_adi": "UZM Multilayer PMMA CAD/CAM Disk", "img": "/uploads/pmma_kartlari/multilayer-pmma-web.png", "pdf": "/assets/uzm-pmma-brosur-2026.pdf", "metrik": "≥110 MPa Bükülme · Doğal Renk Geçişli · 98.5mm", "iso_std": "ISO 20795-1 Sınıf 1", "qr": "/assets/qr/uzm-dental-pmma.svg", "spec_img": "/uploads/pmma_brosur_2026/pmma_brosur_page_2.png", "curve_img": "/uploads/pmma_brosur_2026/pmma_brosur_page_3.png", "peak_t": "24.000 RPM", "ramp_r": "1.800 mm/dk", "hold_t": "Tek Ağızlı Karbür", "olculer": ["16 mm", "18 mm", "20 mm", "25 mm", "30 mm"], "foy_sayfalar": ["/uploads/pmma_brosur_2026/pmma_brosur_page_1.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_2.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_3.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_4.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_5.png"], "aciklama": {"tr": "Çok Katmanlı Estetik Geçişli PMMA Disk — İnsizal-Servikal Doğal Tonlamalı Geçici Kron ve Köprü", "en": "Multilayer Shade-Gradient PMMA Disc — Natural Cervical-to-Incisal Transition for Esthetic Provisionals", "zh": "UZM 多层自然渐变 PMMA 树脂盘 — 颈部至切端自然色彩过渡，适用于美学区长期临时修复", "ar": "أقراص PMMA متعددة الطبقات بتدرج لوني طبيعي — مثالية للتيجان والجسور المؤقتة التجميلية"}}, "pmma-clear": {"slug": "pmma-clear", "grup": "pmma", "urun_adi": "UZM Clear (Şeffaf) PMMA Splint Disk", "img": "/uploads/pmma_kartlari/clear-pmma-web.png", "pdf": "/assets/uzm-pmma-brosur-2026.pdf", "metrik": "≥105 MPa · Kristal Şeffaflık · Oklüzal Splint & Rehber", "iso_std": "ISO 20795-1 Ortodontik/Splint", "qr": "/assets/qr/uzm-dental-pmma.svg", "spec_img": "/uploads/pmma_brosur_2026/pmma_brosur_page_2.png", "curve_img": "/uploads/pmma_brosur_2026/pmma_brosur_page_3.png", "peak_t": "24.000 RPM", "ramp_r": "1.800 mm/dk", "hold_t": "Tek Ağızlı Karbür", "olculer": ["16 mm", "18 mm", "20 mm", "25 mm", "30 mm"], "foy_sayfalar": ["/uploads/pmma_brosur_2026/pmma_brosur_page_1.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_2.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_3.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_4.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_5.png"], "aciklama": {"tr": "Kristal Şeffaf PMMA CAD/CAM Disk — Oklüzal Gece Plağı, Bruksizm Splinti ve Cerrahi İmplant Rehberi", "en": "Crystal-Clear Optical PMMA Blank — Occlusal Splints, Nightguards & Surgical Implant Guides", "zh": "UZM 高透明 Clear PMMA 树脂盘 — 咬合垫、夜磨牙垫及数字化种植手术导板专用", "ar": "أقراص PMMA الشفافة الكريستالية — للجبائر الإطباقية والواقيات الليلية وأدلة زراعة الأسنان الجراحية"}}, "pmma-opaque": {"slug": "pmma-opaque", "grup": "pmma", "urun_adi": "UZM Opaque / X-Ray PMMA CAD/CAM Disk", "img": "/uploads/pmma_kartlari/opaque-pmma-web.png", "pdf": "/assets/uzm-pmma-brosur-2026.pdf", "metrik": "≥100 MPa · Radyoopak / Altyapı Prova · 98.5mm", "iso_std": "ISO 20795-1 Radyoopak", "qr": "/assets/qr/uzm-dental-pmma.svg", "spec_img": "/uploads/pmma_brosur_2026/pmma_brosur_page_2.png", "curve_img": "/uploads/pmma_brosur_2026/pmma_brosur_page_3.png", "peak_t": "24.000 RPM", "ramp_r": "1.800 mm/dk", "hold_t": "Tek Ağızlı Karbür", "olculer": ["16 mm", "18 mm", "20 mm", "25 mm", "30 mm"], "foy_sayfalar": ["/uploads/pmma_brosur_2026/pmma_brosur_page_1.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_2.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_3.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_4.png", "/uploads/pmma_brosur_2026/pmma_brosur_page_5.png"], "aciklama": {"tr": "Radyoopak & Opak PMMA Disk — İmplant Üstü Doğrulama, Altyapı Provası ve Radyografik Planlama", "en": "Radiopaque & Opaque PMMA Milling Disc — Implant Verification Jigs, Try-In Frameworks & Radiographic Stents", "zh": "UZM 阻射/不透明 Opaque PMMA 树脂盘 — 种植验证支架、基底试戴及放射诊断导板专用", "ar": "أقراص PMMA المعتمة والظليلة للأشعة — للتحقق من هياكل الزرعات والتجربة السريرية والتخطيط الشعاعي"}}, "gp-02-taper": {"slug": "gp-02-taper", "grup": "endodonti", "urun_adi": "UZM Gutta Percha .02 Taper", "img": "/uploads/uzm_gp_02_taper_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": ".02 Koniklik · ISO #15–#80 · Radyoopak", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": ".02 Taper Standart Kanal Dolum Konisi — Lateral ve Vertikal Kondensasyon Uyumlu", "en": ".02 Taper Standardized Gutta Percha Points — High Radiopacity & Dimensional Precision for Obturation", "zh": "UZM .02 锥度标准牙胶尖 (Gutta Percha) — 尺寸精准、高X线阻射性、适配冷侧压与热牙胶充填", "ar": "أقماع الكوتا بيركا القياسية بتدرج .02 — دقة أبعاد عالية وظلالية إشعاعية ممتازة لحشو القنوات اللبية"}}, "gp-03-taper": {"slug": "gp-03-taper", "grup": "endodonti", "urun_adi": "UZM Gutta Percha .03 Taper", "img": "/uploads/uzm_gp_03_taper_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": ".03 Koniklik · Dar/Eğri Kanallar · ISO Renk Kodlu", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": ".03 Taper İnce Kanal Gutta Percha — Kalsifiye ve Eğri Kök Kanallarında Hassas Apikal Uyum", "en": ".03 Taper Gutta Percha Points — Precision Apical Fit for Narrow & Curved Root Canals", "zh": "UZM .03 锥度专用牙胶尖 — 针对细小及弯曲根管的精密根尖封闭设计", "ar": "أقماع الكوتا بيركا بتدرج .03 — تطابق ذروي دقيق للقنوات الجذرية الضيقة والمنحنية"}}, "gp-04-taper": {"slug": "gp-04-taper", "grup": "endodonti", "urun_adi": "UZM Gutta Percha .04 Taper", "img": "/uploads/uzm_gp_04_taper_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": ".04 Koniklik · Rotary NiTi Uyumlu · Tek Kon", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": ".04 Taper Rotary Uyumlu Gutta Percha — .04 NiTi Döner Eğe Sistemleriyle Birebir Tek Kon Obtürasyon", "en": ".04 Taper Rotary-Matched Gutta Percha Points — Single-Cone & Warm Vertical Obturation", "zh": "UZM .04 锥度机用匹配牙胶尖 — 完美匹配 .04 锥度镍钛机用锉单尖法充填", "ar": "أقماع الكوتا بيركا بتدرج .04 — متوافقة تماماً مع مبارد النيكل تيتانيوم الدوارة للحشو أحادي القمع"}}, "gp-f-series": {"slug": "gp-f-series", "grup": "endodonti", "urun_adi": "UZM Gutta Percha F-Serisi (F1/F2/F3/F4/F5)", "img": "/uploads/uzm_gp_f_series_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": "F1–F5 Değişken Taper · ProTaper Uyumlu", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": "F-Serisi (F1–F5) Değişken Koniklikli Gutta Percha — Bitirme Eğeleriyle Tam Apikal Tıkaç", "en": "F-Series (F1–F5) Variable Taper Gutta Percha Points — Exact Apical Tug-Back for Finishing Files", "zh": "UZM F系列 (F1–F5) 变锥度牙胶尖 — 精确匹配主流成形锉系统，提供理想根尖止点感", "ar": "أقماع الكوتا بيركا سلسلة F (F1–F5) — تدرج متغير يوفر إحكاماً ذروياً فائقاً مع مبارد الإنهاء"}}, "gp-p-series": {"slug": "gp-p-series", "grup": "endodonti", "urun_adi": "UZM Gutta Percha P-Serisi (P1/P2/P3)", "img": "/uploads/uzm_gp_p_series_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": "P1–P3 Asimetrik Kesit · Resiprok/Rotary Uyumlu", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": "P-Serisi Özel Formlu Gutta Percha — Genişletilmiş Kanal Geometrilerine Tam Adaptasyon", "en": "P-Series Precision Gutta Percha Points — Engineered for Asymmetric & Reciprocating Canal Shapes", "zh": "UZM P系列 (P1–P3) 精密牙胶尖 — 适配偏心及往复运动镍钛系统预备后的根管形态", "ar": "أقماع الكوتا بيركا سلسلة P (P1–P3) — مصممة للتكيف الكامل مع القنوات المحضرة بالأنظمة الترددية"}}, "gp-x-series": {"slug": "gp-x-series", "grup": "endodonti", "urun_adi": "UZM Gutta Percha X-Serisi (X1/X2/X3/X4/X5)", "img": "/uploads/uzm_gp_x_series_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": "X1–X5 Yeni Nesil Taper · Lazer Ölçümlü", "iso_std": "ISO 6877 / CE", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": "X-Serisi Lazer Kalibreli Gutta Percha — Yeni Nesil Esnek NiTi Sistemleriyle Sıfır Boşluklu Dolum", "en": "X-Series Laser-Calibrated Gutta Percha Points — Seamless Fit for Next-Gen Flexible NiTi Systems", "zh": "UZM X系列 (X1–X5) 激光校准牙胶尖 — 专为新一代高柔性镍钛系统定制的高精度主尖", "ar": "أقماع الكوتا بيركا سلسلة X (X1–X5) — معايرة بالليزر لتتوافق بدقة مع أنظمة النيكل تيتانيوم الحديثة"}}, "pp-02-taper": {"slug": "pp-02-taper", "grup": "endodonti", "urun_adi": "UZM Paper Point .02 Taper", "img": "/uploads/uzm_pp_02_taper_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": ".02 Koniklik · Steril Yüksek Emiş · Lif Bırakmaz", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": ".02 Taper Steril Emici Kağıt Kon — Yapıştırıcı İçermeyen Saf Selüloz, Lif Bırakmayan Kurutma", "en": ".02 Taper Sterile Absorbent Paper Points — Binder-Free Pure Cellulose, Non-Linting Canal Drying", "zh": "UZM .02 锥度无菌吸潮纸尖 (Paper Point) — 纯天然纤维素、高吸水性、不掉毛、挺度适中", "ar": "أقماع الورق الماصة المعقمة بتدرج .02 — امتصاص فائق بدون ألياف متبقية لتجفيف القنوات الجذرية"}}, "pp-04-taper": {"slug": "pp-04-taper", "grup": "endodonti", "urun_adi": "UZM Paper Point .04 Taper", "img": "/uploads/uzm_pp_04_taper_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": ".04 Koniklik · Rotary Kanal Kurutma · Steril", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": ".04 Taper Steril Kağıt Kon — .04 Rotary Eğelerle Şekillendirilmiş Kanallarda Hızlı Kurulama", "en": ".04 Taper Sterile Absorbent Paper Points — Matched to .04 Rotary Instrumentation", "zh": "UZM .04 锥度无菌吸潮纸尖 — 匹配 .04 锥度机用镍钛预备根管的快速干燥", "ar": "أقماع الورق الماصة المعقمة بتدرج .04 — متوافقة مع تحضير القنوات الدوار لتجفيف سريع وآمن"}}, "pp-06-taper": {"slug": "pp-06-taper", "grup": "endodonti", "urun_adi": "UZM Paper Point .06 Taper", "img": "/uploads/uzm_pp_06_taper_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": ".06 Koniklik · Geniş/Koronal Kanal · Steril", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": ".06 Taper Steril Kağıt Kon — .06 Koniklikli Kanallarda Tek Adımda Tam Nem Kontrolü", "en": ".06 Taper Sterile Absorbent Paper Points — Single-Step Moisture Control for .06 Tapered Canals", "zh": "UZM .06 锥度无菌吸潮纸尖 — 专为 .06 大锥度根管预备设计的单步彻底干燥方案", "ar": "أقماع الورق الماصة المعقمة بتدرج .06 — تحكم كامل بالرطوبة بخطوة واحدة للقنوات ذات التدرج .06"}}, "pp-f-series": {"slug": "pp-f-series", "grup": "endodonti", "urun_adi": "UZM Paper Point F-Serisi (F1–F5)", "img": "/uploads/uzm_pp_f_series_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": "F1–F5 Değişken Taper · Steril Paket", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": "F-Serisi (F1–F5) Steril Emici Kağıt Kon — F-Serisi Bitirme Eğeleriyle Birebir Geometrik Uyum", "en": "F-Series (F1–F5) Variable Taper Sterile Paper Points — Geometrically Matched to F-Series Files", "zh": "UZM F系列 (F1–F5) 变锥度无菌吸潮纸尖 — 与 F1–F5 成形锉几何形态完全一致", "ar": "أقماع الورق الماصة المعقمة سلسلة F (F1–F5) — تطابق هندسي كامل مع مبارد الإنهاء"}}, "pp-p-series": {"slug": "pp-p-series", "grup": "endodonti", "urun_adi": "UZM Paper Point P-Serisi (P1–P3)", "img": "/uploads/uzm_pp_p_series_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": "P1–P3 Özel Form · Steril · Yüksek Rijitlik", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": "P-Serisi Steril Emici Kağıt Kon — Islakken Formunu Koruyan Yüksek Yapısal Bütünlük", "en": "P-Series Sterile Absorbent Paper Points — High Wet-Strength Structural Integrity", "zh": "UZM P系列 (P1–P3) 精密无菌吸潮纸尖 — 湿润状态下保持优异形态稳定性", "ar": "أقماع الورق الماصة المعقمة سلسلة P (P1–P3) — تحافظ على تماسكها الهيكلي حتى عند التشبع"}}, "pp-x-series": {"slug": "pp-x-series", "grup": "endodonti", "urun_adi": "UZM Paper Point X-Serisi (X1–X5)", "img": "/uploads/uzm_pp_x_series_box.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": "X1–X5 Yeni Nesil Taper · Steril", "iso_std": "ISO 3630-1 / Steril", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": "X-Serisi Steril Emici Kağıt Kon — X1–X5 Kanal Geometrisinde Apikal Уca Kadar Tam Kurutma", "en": "X-Series (X1–X5) Sterile Absorbent Paper Points — Complete Apical Drying for X-Series Canals", "zh": "UZM X系列 (X1–X5) 无菌吸潮纸尖 — 直达根尖狭窄区的快速无残留干燥", "ar": "أقماع الورق الماصة المعقمة سلسلة X (X1–X5) — تجفيف ذروي كامل ومتوافق مع أنظمة X"}}, "gutta-corrector": {"slug": "gutta-corrector", "grup": "endodonti", "urun_adi": "UZM Gutta Corrector (Apikal Kalibrasyon Cetveli)", "img": "/uploads/uzm_gutta_corrector.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": "Otoklavlanabilir (134°C) · ISO #20–#140 Kalibrasyon", "iso_std": "ISO 13485 Paslanmaz/Alüminyum", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": "Endodontik Gutta Percha Kalibrasyon ve Ölçüm Cetveli — 134°C Otoklavlanabilir Hassas Apikal Kesim", "en": "Autoclavable Endodontic Gutta Percha Calibration & Measuring Ruler (134°C) — ISO #20–#140 Gauging", "zh": "UZM 牙胶尖测量与尖端校准尺 (Gutta Corrector) — 耐 134°C 高温高压灭菌，支持 ISO #20–#140 精确修整", "ar": "مسطرة معايرة وقياس الكوتا بيركا (Gutta Corrector) — قابلة للتعقيم في الأوتوكلاف (134°C) لضبط القطر الذروي"}}, "gutta-makasi": {"slug": "gutta-makasi", "grup": "endodonti", "urun_adi": "UZM Endodontik Gutta Kesici & Kalibratör", "img": "/uploads/uzm_gutta_corrector.png", "pdf": "/assets/uzm-gutta-percha-brosur-2026.pdf", "metrik": "Hassas Mikro-Bıçak · Çapaksız Apikal Kesim", "iso_std": "ISO 13485 Klinik Alet", "qr": "/assets/qr/uzm-dental-guttaperka.svg", "spec_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "curve_img": "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "peak_t": "300–500 RPM", "ramp_r": "1.5–2.5 Ncm", "hold_t": "28 mm / 25 mm", "olculer": ["ISO #15–#40", "ISO #45–#80", "Asorti #15–#40", "F1 / F2 / F3", "P1 / P2 / P3", "X1 / X2 / X3"], "foy_sayfalar": ["/uploads/gutta_brosur_2026/gutta_brosur_page_1.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_2.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_3.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_4.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_5.png", "/uploads/gutta_brosur_2026/gutta_brosur_page_6.png"], "aciklama": {"tr": "Çapaksız Dik Açılı Apikal Kesim Sağlayan Endodontik Gutta Kesici — Tekrarlanabilir Çalışma Boyu", "en": "Precision Endodontic Gutta Cutter — Burr-Free Perpendicular Apical Trimming & Working Length Control", "zh": "UZM 精密牙胶尖修整器 — 提供无毛刺垂直切面，确保根管工作长度与尖端直径精准可重复", "ar": "قاطع ومعاير الكوتا بيركا الدقيق — قطع عمودي خالٍ من الزوائد لضبط طول العمل بدقة"}}};
  var VITA_SWATCHES = [{"kod": "BL1", "grup": "Bleach", "grad": "radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F7F6F2 58%, #E8E5DC 100%)", "trans": "%55", "kroma": "Ultra Açık İnsizal Bleach"}, {"kod": "BL2", "grup": "Bleach", "grad": "radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F5F3EC 58%, #E4DFD3 100%)", "trans": "%54", "kroma": "Doğal Parlak Bleach"}, {"kod": "BL3", "grup": "Bleach", "grad": "radial-gradient(circle at 32% 28%, #FDFCF8 0%, #F1EDE2 58%, #DFD8C8 100%)", "trans": "%53", "kroma": "Sıcak Estetik Bleach"}, {"kod": "BL4", "grup": "Bleach", "grad": "radial-gradient(circle at 32% 28%, #FCFBF5 0%, #EFE9DA 58%, #DAD0BA 100%)", "trans": "%52", "kroma": "Dengeli Klinik Bleach"}, {"kod": "A1", "grup": "VITA A", "grad": "radial-gradient(circle at 32% 28%, #FBF8F1 0%, #EFE5D0 55%, #DBC9A6 100%)", "trans": "%57→%46", "kroma": "Kırmızımsı-Kahverengi · Düşük Kroma"}, {"kod": "A2", "grup": "VITA A", "grad": "radial-gradient(circle at 32% 28%, #F9F4E8 0%, #E9DABB 55%, #D2B889 100%)", "trans": "%55→%45", "kroma": "Standart Doğal Dentin Tonu"}, {"kod": "A3", "grup": "VITA A", "grad": "radial-gradient(circle at 32% 28%, #F6EFE0 0%, #E3CEA6 55%, #C9AB74 100%)", "trans": "%53→%44", "kroma": "Yoğun Servikal Dentin doygunluğu"}, {"kod": "A3.5", "grup": "VITA A", "grad": "radial-gradient(circle at 32% 28%, #F3E9D6 0%, #DCC192 55%, #BF9B5E 100%)", "trans": "%51→%43", "kroma": "Derin Kroma Posterior/Anterior"}, {"kod": "A4", "grup": "VITA A", "grad": "radial-gradient(circle at 32% 28%, #EFE2CA 0%, #D4B580 55%, #B48D4D 100%)", "trans": "%49→%42", "kroma": "Maksimum Servikal Kroma"}, {"kod": "B1", "grup": "VITA B", "grad": "radial-gradient(circle at 32% 28%, #FCF9F2 0%, #F0E8D5 55%, #DDD0B1 100%)", "trans": "%57→%47", "kroma": "Kırmızımsı-Sarı · Parlak İnsizal"}, {"kod": "B2", "grup": "VITA B", "grad": "radial-gradient(circle at 32% 28%, #FAF5E8 0%, #EBDFC1 55%, #D5C194 100%)", "trans": "%55→%45", "kroma": "Sıcak Doğal Sarı-Fildişi"}, {"kod": "B3", "grup": "VITA B", "grad": "radial-gradient(circle at 32% 28%, #F7EEDC 0%, #E4D2A9 55%, #CCB078 100%)", "trans": "%52→%44", "kroma": "Belirgin Sıcak Dentin"}, {"kod": "B4", "grup": "VITA B", "grad": "radial-gradient(circle at 32% 28%, #F3E7D0 0%, #DEC796 55%, #C2A265 100%)", "trans": "%50→%43", "kroma": "Yüksek Sıcak Kroma"}, {"kod": "C1", "grup": "VITA C", "grad": "radial-gradient(circle at 32% 28%, #F8F5EE 0%, #E6DFD0 55%, #CFC4AE 100%)", "trans": "%54→%45", "kroma": "Grimsi-Fildişi Nötr Ton"}, {"kod": "C2", "grup": "VITA C", "grad": "radial-gradient(circle at 32% 28%, #F4EFE5 0%, #DFD5C1 55%, #C4B598 100%)", "trans": "%52→%44", "kroma": "Orta Gri-Dentin Geçişi"}, {"kod": "C3", "grup": "VITA C", "grad": "radial-gradient(circle at 32% 28%, #EFE9DC 0%, #D7CAB2 55%, #B9A785 100%)", "trans": "%50→%43", "kroma": "Karakterize Gri-Kahve"}, {"kod": "C4", "grup": "VITA C", "grad": "radial-gradient(circle at 32% 28%, #EAE2D3 0%, #CEC0A3 55%, #AD9972 100%)", "trans": "%48→%42", "kroma": "Yoğun Mineral Gri-Dentin"}, {"kod": "D2", "grup": "VITA D", "grad": "radial-gradient(circle at 32% 28%, #F7F2EA 0%, #E5DAC8 55%, #CBBAA0 100%)", "trans": "%54→%45", "kroma": "Kırmızımsı-Gri Doğal Mine"}, {"kod": "D3", "grup": "VITA D", "grad": "radial-gradient(circle at 32% 28%, #F3ECE1 0%, #DDD0BA 55%, #C1AE8E 100%)", "trans": "%52→%44", "kroma": "Dengeli Kırmızımsı-Gri Dentin"}, {"kod": "D4", "grup": "VITA D", "grad": "radial-gradient(circle at 32% 28%, #EFE6D8 0%, #D5C5AC 55%, #B6A07C 100%)", "trans": "%50→%43", "kroma": "Derin Kırmızımsı-Gri Servikal"}];
  var ENDO_SWATCHES = [{"kod": "ISO #15", "renk": "#FFFFFF", "border": "#94A3B8", "aciklama": "Beyaz · 0.15 mm Apikal Çap · Başlangıç Kanal Uyumu"}, {"kod": "ISO #20", "renk": "#FACC15", "border": "#CA8A04", "aciklama": "Sarı · 0.20 mm Apikal Çap · Dar/Eğri Kanal Obtürasyonu"}, {"kod": "ISO #25", "renk": "#EF4444", "border": "#B91C1C", "aciklama": "Kırmızı · 0.25 mm Apikal Çap · Standart Ana Kon (Master Cone)"}, {"kod": "ISO #30", "renk": "#3B82F6", "border": "#1D4ED8", "aciklama": "Mavi · 0.30 mm Apikal Çap · Orta-Geniş Kanal Uyumu"}, {"kod": "ISO #35", "renk": "#22C55E", "border": "#15803D", "aciklama": "Yeşil · 0.35 mm Apikal Çap · Geniş Apikal Foramen"}, {"kod": "ISO #40", "renk": "#1E293B", "border": "#0F172A", "aciklama": "Siyah · 0.40 mm Apikal Çap · Maksimum Apikal Tıkaç (Tug-Back)"}, {"kod": "F1 / P1 / X1", "renk": "#FDE047", "border": "#A16207", "aciklama": "Sarı Halka · Değişken Koniklikli (#20 / .06-.07) Rotary Uyum"}, {"kod": "F2 / P2 / X2", "renk": "#F87171", "border": "#991B1B", "aciklama": "Kırmızı Halka · Değişken Koniklikli (#25 / .06-.08) Tek Kon Standardı"}, {"kod": "F3 / P3 / X3", "renk": "#60A5FA", "border": "#1E40AF", "aciklama": "Mavi Halka · Değişken Koniklikli (#30 / .07-.09) Geniş Kanal"}];

  var UI_DIL = {
    tr: {
      brand_sub: "Porselen Seramik & Endodonti Monografisi",
      nav_home: "Ana Sayfa",
      nav_zir: "ZirCrown Zirkonyum (8)",
      nav_pmma: "CAD/CAM PMMA (4)",
      nav_endo: "Klinik Endodonti (14)",
      nav_all: "Tüm Katalog (26)",
      nav_docs: "Resmî Belgeler & İnteraktif PDF",
      t1: "Teknik Spek & Katman ▾",
      t2: "VITA Renk & Ölçü ▾",
      t3_zir: "Sinterleme Eğrisi ▾",
      t3_pmma: "5-Eksen Kazıma ▾",
      t3_endo: "Klinik Sekans ▾",
      t4: "İnteraktif PDF Föy ▾",
      btn_wa: "💬 WhatsApp B2B Sipariş / Bilgi Hattı",
      close_lbl: "✕ Kapat",
      adres: "Dumlupınar Mah. 2. Sedef Sk. Üstyıldız Sitesi H No:13 A, 43020 Merkez / Kütahya"
    },
    en: {
      brand_sub: "Dental Ceramics & Endodontics Monograph",
      nav_home: "Flagship Showroom",
      nav_zir: "ZirCrown Zirconia (8)",
      nav_pmma: "CAD/CAM PMMA (4)",
      nav_endo: "Clinical Endodontics (14)",
      nav_all: "Full Catalog (26)",
      nav_docs: "Regulatory Certificates & PDFs",
      t1: "Tech Spec & Gradient ▾",
      t2: "VITA Shade & Dimensions ▾",
      t3_zir: "Sintering Curve ▾",
      t3_pmma: "5-Axis Milling ▾",
      t3_endo: "Clinical Sequence ▾",
      t4: "Interactive PDF Sheet ▾",
      btn_wa: "💬 WhatsApp B2B Technical Desk",
      close_lbl: "✕ Close",
      adres: "Dumlupinar Dist. 2. Sedef St. Ustyildiz Complex H No:13 A, 43020 Kutahya / Turkiye"
    },
    zh: {
      brand_sub: "口腔精密陶瓷与根管材料工程专著",
      nav_home: "旗舰展厅",
      nav_zir: "ZirCrown 氧化锆 (8)",
      nav_pmma: "CAD/CAM PMMA (4)",
      nav_endo: "临床根管系列 (14)",
      nav_all: "完整目录 (26)",
      nav_docs: "官方认证与交互式图册",
      t1: "技术参数与渐变层 ▾",
      t2: "VITA 比色与盘片规格 ▾",
      t3_zir: "交互式结晶曲线 ▾",
      t3_pmma: "五轴高速切削规范 ▾",
      t3_endo: "临床操作序列 ▾",
      t4: "交互式 PDF 彩页 ▾",
      btn_wa: "💬 WhatsApp 商务与技术直线",
      close_lbl: "✕ 收起",
      adres: "土耳其屈塔希亚市中心 Dumlupınar 区 2. Sedef 街 Üstyıldız 园区 H 栋 13A 号 (43020)"
    },
    ar: {
      brand_sub: "مونوغرافيا الخزف السني وعلاج الجذور",
      nav_home: "واجهة المعرض",
      nav_zir: "زركونيا ZirCrown (8)",
      nav_pmma: "أقراص PMMA (4)",
      nav_endo: "علاج الجذور اللبي (14)",
      nav_all: "الكتالوج الكامل (26)",
      nav_docs: "الشهادات المعتمدة وملفات PDF",
      t1: "المواصفات وطبقات الشفافية ▾",
      t2: "تدرج ألوان VITA والمقاسات ▾",
      t3_zir: "منحنى المعالجة الحرارية ▾",
      t3_pmma: "بروتوكول الحفر الخماسي ▾",
      t3_endo: "التسلسل السريري ▾",
      t4: "الكتيب التفاعلي PDF ▾",
      btn_wa: "💬 خط واتساب المباشر للمختبرات",
      close_lbl: "✕ إغلاق",
      adres: "حي دوملوبينار، شارع صدف الثاني، مجمع أوست يلدز H رقم 13A، 43020 مركز / كوتاهيا، تركيا"
    }
  };

  var aktifDil = "tr";
  var seciliVaryant = {}; // slug -> {renk, olcu, foyIdx}

  function ensureState(slug) {
    if (!seciliVaryant[slug]) {
      var u = URUNLER[slug];
      seciliVaryant[slug] = {
        renk: u && u.grup === "endodonti" ? "ISO #25" : "A2",
        olcu: u && u.olculer && u.olculer.length ? u.olculer[1] || u.olculer[0] : "14 mm",
        foyIdx: 0
      };
    }
    return seciliVaryant[slug];
  }

  function updateCardWaLink(slug) {
    var u = URUNLER[slug];
    if (!u) return;
    var st = ensureState(slug);
    var card = document.querySelector('.uzm-card[data-slug="' + slug + '"]');
    if (!card) return;
    var waEl = card.querySelector(".uzm-btn-wa-full");
    if (waEl) {
      var msg = "Merhaba, UZM Dental " + u.urun_adi + " [" + st.renk + " / " + st.olcu + "] hakkında teknik föy ve B2B fiyat bilgisi almak istiyorum.";
      waEl.href = "https://wa.me/905426460220?text=" + encodeURIComponent(msg);
    }
  }

  function renderTabContent(slug, tabNo) {
    var u = URUNLER[slug];
    if (!u) return "";
    var st = ensureState(slug);
    var L = UI_DIL[aktifDil] || UI_DIL.tr;

    if (tabNo === 1) {
      return (
        '<div class="uzm-drawer-head"><strong>01 · TEKNİK SPESİFİKASYON & OPTİK KATMAN ŞEMASI</strong>' +
        '<button type="button" class="uzm-drawer-close" onclick="window.uzmCloseInlineTab(\'' + slug + '\')">' + L.close_lbl + '</button></div>' +
        '<p style="margin-bottom:8px;color:var(--muted);">' + (u.aciklama[aktifDil] || u.aciklama.tr) + '</p>' +
        '<div style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:10px;margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.75rem;margin-bottom:4px;">' +
        '<span>Standart: <strong>' + u.iso_std + '</strong></span><span>Parametre: <strong>' + u.metrik + '</strong></span></div>' +
        '<div style="height:10px;border-radius:5px;background:linear-gradient(90deg, #FAF8F5 0%, #E7D3A8 50%, #9A7B4F 100%);border:1px solid var(--border-strong);"></div>' +
        '</div>' +
        '<img class="uzm-diagram-img" src="' + u.spec_img + '" alt="' + u.urun_adi + ' Teknik Diyagramı"/>'
      );
    }

    if (tabNo === 2) {
      var swatchesHtml = "";
      if (u.grup === "endodonti") {
        swatchesHtml = '<div class="uzm-swatch-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));">';
        ENDO_SWATCHES.forEach(function(sw){
          var sel = st.renk === sw.kod ? " is-selected" : "";
          swatchesHtml +=
            '<button type="button" class="uzm-swatch-pill' + sel + '" onclick="window.uzmSelectShade(\'' + slug + '\', \'' + sw.kod + '\', \'' + sw.aciklama + '\')">' +
            '<span class="uzm-ceramic-disc" style="background:' + sw.renk + ';border-color:' + sw.border + ';"></span>' +
            '<span class="uzm-swatch-code">' + sw.kod + '</span></button>';
        });
        swatchesHtml += '</div>';
      } else {
        swatchesHtml = '<div class="uzm-swatch-grid">';
        VITA_SWATCHES.forEach(function(sw){
          var sel = st.renk === sw.kod ? " is-selected" : "";
          swatchesHtml +=
            '<button type="button" class="uzm-swatch-pill' + sel + '" onclick="window.uzmSelectShade(\'' + slug + '\', \'' + sw.kod + '\', \'Translüsensi: ' + sw.trans + ' · ' + sw.kroma + '\')">' +
            '<span class="uzm-ceramic-disc" style="background:' + sw.grad + ';"></span>' +
            '<span class="uzm-swatch-code">' + sw.kod + '</span></button>';
        });
        swatchesHtml += '</div>';
      }

      var sizesHtml = '<div class="uzm-size-pills">';
      u.olculer.forEach(function(ol){
        var sel = st.olcu === ol ? " is-selected" : "";
        sizesHtml += '<button type="button" class="uzm-size-chip' + sel + '" onclick="window.uzmSelectSize(\'' + slug + '\', \'' + ol + '\')">' + ol + '</button>';
      });
      sizesHtml += '</div>';

      return (
        '<div class="uzm-drawer-head"><strong>02 · OPTİK VITA RENK & KALINLIK / ÖLÇÜ MATRİSİ</strong>' +
        '<button type="button" class="uzm-drawer-close" onclick="window.uzmCloseInlineTab(\'' + slug + '\')">' + L.close_lbl + '</button></div>' +
        swatchesHtml +
        '<div style="font-size:0.75rem;font-weight:700;color:var(--muted);margin-top:6px;">Kalınlık / Boyut Seçimi (98.5mm Açık Sistem / ISO):</div>' +
        sizesHtml +
        '<div class="uzm-swatch-status" id="uzmSwatchStatus-' + slug + '">' +
        'Seçili Varyant: <strong>' + st.renk + '</strong> · Ölçü: <strong>' + st.olcu + '</strong> (WhatsApp sipariş bağlantısına otomatik işlendi)' +
        '</div>'
      );
    }

    if (tabNo === 3) {
      var headTitle = u.grup === "zirkonyum"
        ? "03 · İNTERAKTİF SİNTERLEME EĞRİSİ & FAZ PARAMETRELERİ"
        : (u.grup === "pmma" ? "03 · DOĞRUDAN 5-EKSEN FREZELEME & POLİSAJ PROTOKOLÜ" : "03 · KLİNİK KANAL HAZIRLIK & OBTÜRASYON SEKANSI");

      var svgInteractive = u.grup === "zirkonyum"
        ? '<svg viewBox="0 0 360 110" style="width:100%;height:auto;background:#FAF8F5;border:1px solid var(--border);border-radius:8px;padding:6px;margin-bottom:8px;">' +
          '<polyline fill="none" stroke="#9A7B4F" stroke-width="3" points="15,90 95,55 185,18 265,18 340,85"/>' +
          '<circle cx="95" cy="55" r="5" fill="#141413"/><text x="70" y="45" font-size="9" font-family="monospace" fill="#141413">' + u.ramp_r + '</text>' +
          '<circle cx="185" cy="18" r="6" fill="#B91C1C"/><text x="155" y="12" font-size="9" font-weight="bold" font-family="monospace" fill="#B91C1C">Tepe: ' + u.peak_t + '</text>' +
          '<circle cx="265" cy="18" r="5" fill="#15803D"/><text x="235" y="34" font-size="9" font-family="monospace" fill="#15803D">Bekleme: ' + u.hold_t + '</text>' +
          '</svg>'
        : '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;font-family:var(--font-mono);font-size:0.74rem;">' +
          '<div style="background:var(--bg);padding:8px;border:1px solid var(--border);border-radius:6px;">Devir / Hız:<br/><strong>' + u.peak_t + '</strong></div>' +
          '<div style="background:var(--bg);padding:8px;border:1px solid var(--border);border-radius:6px;">İlerleme / Tork:<br/><strong>' + u.ramp_r + '</strong></div>' +
          '<div style="background:var(--bg);padding:8px;border:1px solid var(--border);border-radius:6px;">Takım / Boy:<br/><strong>' + u.hold_t + '</strong></div>' +
          '</div>';

      return (
        '<div class="uzm-drawer-head"><strong>' + headTitle + '</strong>' +
        '<button type="button" class="uzm-drawer-close" onclick="window.uzmCloseInlineTab(\'' + slug + '\')">' + L.close_lbl + '</button></div>' +
        svgInteractive +
        '<img class="uzm-diagram-img" src="' + u.curve_img + '" alt="' + u.urun_adi + ' İşleme Diyagramı"/>'
      );
    }

    if (tabNo === 4) {
      var pages = u.foy_sayfalar && u.foy_sayfalar.length ? u.foy_sayfalar : [u.spec_img];
      var idx = st.foyIdx % pages.length;
      return (
        '<div class="uzm-drawer-head"><strong>04 · İNTERAKTİF PDF KATALOG FÖYÜ (' + (idx + 1) + ' / ' + pages.length + ') & BELGELER</strong>' +
        '<button type="button" class="uzm-drawer-close" onclick="window.uzmCloseInlineTab(\'' + slug + '\')">' + L.close_lbl + '</button></div>' +
        '<img id="uzmFoyImg-' + slug + '" class="uzm-diagram-img" style="max-height:290px;" src="' + pages[idx] + '" alt="PDF Katalog Sayfası"/>' +
        '<div class="uzm-foy-nav">' +
        '<button type="button" class="uzm-foy-btn" onclick="window.uzmStepFoy(\'' + slug + '\', -1)">◀ Önceki Sayfa</button>' +
        '<span id="uzmFoyCounter-' + slug + '" style="font-family:var(--font-mono);font-size:0.75rem;font-weight:700;">Sayfa ' + (idx + 1) + ' / ' + pages.length + '</span>' +
        '<button type="button" class="uzm-foy-btn" onclick="window.uzmStepFoy(\'' + slug + '\', 1)">Sonraki Sayfa ▶</button>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">' +
        '<div style="display:flex;align-items:center;gap:8px;"><img src="' + u.qr + '" alt="QR" style="width:42px;height:42px;"/>' +
        '<div style="font-size:0.73rem;color:var(--muted);"><strong style="color:var(--ink);display:block;">CE 1639 · ISO 13485 · ÜTS Kayıtlı</strong>Hangzhou IVISTA (Dr. Yao Cheng) & UZM Dental</div></div>' +
        '<a href="' + u.pdf + '" target="_blank" rel="noopener" class="uzm-foy-btn" style="background:var(--gold-soft);border-color:var(--gold);">📄 Tam PDF İndir</a>' +
        '</div>'
      );
    }
    return "";
  }

  window.uzmToggleInlineTab = function(slug, tabNo) {
    var card = document.querySelector('.uzm-card[data-slug="' + slug + '"]');
    if (!card) return;
    var drawer = card.querySelector(".uzm-tab-drawer");
    var btns = card.querySelectorAll(".uzm-tab-btn");
    var currentTab = drawer.getAttribute("data-active-tab");

    if (drawer.classList.contains("is-open") && currentTab === String(tabNo)) {
      window.uzmCloseInlineTab(slug);
      return;
    }

    btns.forEach(function(b){
      b.classList.toggle("is-active", b.getAttribute("data-tab") === String(tabNo));
    });
    drawer.setAttribute("data-active-tab", String(tabNo));
    drawer.innerHTML = renderTabContent(slug, tabNo);
    drawer.classList.add("is-open");
    card.classList.add("has-open-tab");
  };

  window.uzmCloseInlineTab = function(slug) {
    var card = document.querySelector('.uzm-card[data-slug="' + slug + '"]');
    if (!card) return;
    var drawer = card.querySelector(".uzm-tab-drawer");
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.removeAttribute("data-active-tab");
    }
    card.querySelectorAll(".uzm-tab-btn").forEach(function(b){ b.classList.remove("is-active"); });
    card.classList.remove("has-open-tab");
  };

  window.uzmSelectShade = function(slug, kod, info) {
    var st = ensureState(slug);
    st.renk = kod;
    updateCardWaLink(slug);
    window.uzmToggleInlineTab(slug, 2);
    window.uzmToggleInlineTab(slug, 2);
    var statusEl = document.getElementById("uzmSwatchStatus-" + slug);
    if (statusEl) {
      statusEl.innerHTML = 'Seçili Renk/Uç: <strong>' + kod + '</strong> (' + info + ') · Ölçü: <strong>' + st.olcu + '</strong>';
    }
  };

  window.uzmSelectSize = function(slug, olcu) {
    var st = ensureState(slug);
    st.olcu = olcu;
    updateCardWaLink(slug);
    window.uzmToggleInlineTab(slug, 2);
    window.uzmToggleInlineTab(slug, 2);
  };

  window.uzmStepFoy = function(slug, delta) {
    var u = URUNLER[slug];
    if (!u || !u.foy_sayfalar || !u.foy_sayfalar.length) return;
    var st = ensureState(slug);
    st.foyIdx = (st.foyIdx + delta + u.foy_sayfalar.length) % u.foy_sayfalar.length;
    var imgEl = document.getElementById("uzmFoyImg-" + slug);
    var cntEl = document.getElementById("uzmFoyCounter-" + slug);
    if (imgEl) imgEl.src = u.foy_sayfalar[st.foyIdx];
    if (cntEl) cntEl.textContent = "Sayfa " + (st.foyIdx + 1) + " / " + u.foy_sayfalar.length;
  };

  function applyLanguage(lang) {
    if (!UI_DIL[lang]) lang = "tr";
    aktifDil = lang;
    var L = UI_DIL[lang];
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

    document.querySelectorAll("[data-slug-desc]").forEach(function(el){
      var s = el.getAttribute("data-slug-desc");
      if (URUNLER[s] && URUNLER[s].aciklama && URUNLER[s].aciklama[lang]) {
        el.textContent = URUNLER[s].aciklama[lang];
      }
    });

    var addrEl = document.getElementById("uzmFooterAddress");
    if (addrEl) addrEl.textContent = L.adres;
  }

  document.addEventListener("DOMContentLoaded", function(){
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
    applyLanguage(params.get("lang") || "tr");
  });
})();
