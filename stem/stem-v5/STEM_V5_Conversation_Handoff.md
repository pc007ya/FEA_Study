# STEM_V5 專案對話交接文件（Conversation Handoff）

- **建立日期**：2026-11-30
- **專案主軸**：可調角度高把位電輔車／都會通勤車龍頭（`STEM_V5`）之走線架構研究、緊固件 3D CAD 建模、ISO 4210-5 MTB／電輔重載 3D FEA 結構驗證，以及與 `TREK 5330566 (Charter+)` 同條件 DOE 正面對標與 DFM 優化。
- **適用對象**：接續執行 `STEM_V5 Rev.2` 改圖、複測 FEA、輸出量產規範或整理簡報的新對話／工程師。

---

## 1. 已完成交付物與資源索引

### 1.1 Google Drive 雲端檔案索引
| 資源名稱 | 類型 | Google Drive ID | 連結 / 說明 |
|---|---|---|---|
| **STEM1130**（主要工作資料夾） | Folder | `1IqPY1AFOH145WIwItZbXU6OGvzGOYIKC` | https://drive.google.com/drive/folders/1IqPY1AFOH145WIwItZbXU6OGvzGOYIKC |
| **FEA 結果｜V5 與 Trek 對照**（子資料夾） | Folder | `1nWtT5C1r5OLNv_QyMyj40LKiB2BcjsG1` | https://drive.google.com/drive/folders/1nWtT5C1r5OLNv_QyMyj40LKiB2BcjsG1 （已收錄 3 份最終版 FEA 報告＋11 張 PNG 圖檔） |
| **STEM_V5_FEA_Report.md** | Markdown | `1PpYs0hOP9dXpYS6tRUU9GE8uzOWF5vm5` | 位於 `FEA 結果｜V5 與 Trek 對照`（已改為同資料夾相對圖片路徑） |
| **TREK_5330566_FEA_Report.md** | Markdown | `13C2Hb49tnjaoJ_YOZt1gBvJFVXton0_a` | 位於 `FEA 結果｜V5 與 Trek 對照`（已改為同資料夾相對圖片路徑） |
| **STEM_V5_vs_TREK_5330566_Comparison.md** | Markdown | `1T60nRt_d87e1meQgcx7NIxyn_KBIPPC-` | 位於 `FEA 結果｜V5 與 Trek 對照`（已改為同資料夾相對報告與圖片路徑） |
| **V5.stp**（STEM_V5 原始組裝模型） | STEP (101.2 MB) | `1P282-xv0fQjEx1GgpQ5HfmFUcNu9wVoX` | 位於 `STEM1130` 內，12 零件組裝體 |
| **M5x18.stp**（新建 M5×18 P0.8＋墊片） | STEP AP214 (1.08 MB) | `113XQObLCSRJQvPNoMYnl8C1E8KXGI_Ya`（`STEM1130`）<br>`1M4Z1RizG4X--9tvDDlcHXqTd8YOUQpRn`（`Trek2026`） | 1 Closed Watertight Solid（62 faces, BRepValid=True），與原 `M6x20.stp` 同軸 `(19.5, 28.5)` 與墊片座面 `Z=-7.0`；已同步寄送至 `pc007ya@gmail.com` |
| **Trek_CharterPlus_Stem_W5330566_AP214.stp** | STEP AP214 (201.5 MB) | `19cHqUj_9B27zBGiDSJD8DFOwTnMK0euP` | 位於 `Trek2026/CharterPlus_Stem_AP214`，11/11 Closed Solid 對標基準模型 |

### 1.2 GitHub 網頁報告（已上線）
- **Repository**：`pc007ya/TSMC_LEGO_GEMINI`（**注意：切勿修改根目錄 `index.html`**）
- **已更新檔案**：`BEARING STUDY/stem-routing.html`（最新 commit `b211909`）
- **線上網址**：https://pc007ya.github.io/TSMC_LEGO_GEMINI/BEARING%20STUDY/stem-routing.html
- **內容重點**：聚焦高把位可調電輔車過線方案（移除跑車與碳纖維比較），Mode 5 互動剖面整合 Steerer 前移偏置可調樞軸（+3 mm 級距）、花心上方 +8–12 mm 架空過線層與龍頭內側簍空向後落線至車架頭管內。

### 1.3 已上傳至雲端之 11 張驗證圖檔清單（均位於 `FEA 結果｜V5 與 Trek 對照`）
- 幾何基準／固定與施力／虛擬治具圖：`stem_v5_bc_and_fixtures.png`（`14SX7IYbRzeL2l6DWI9WIw53TQvUzDJi0`）、`trek_5330566_bc_and_fixtures.png`（`1wSYoPV59Mkryv0kRyV-jGYqw6vyE3Ejp`）
- 本體全域應力雲圖：`stem_v5_fea_body_stress.png`（`1VPe4BYMNyUPmWs5rKYC7OPxXQKylMbUJ`）、`trek_5330566_fea_body_stress.png`（`1RnJJN5OzmSitEPuzgUFolAdEUTXR1yz7`）
- 下座與緊固件應力雲圖：`stem_v5_fea_base_and_bolts.png`（`1CuJWQ-hP9b-DRop2FpAsA5ACEZAuTGMo`）、`trek_5330566_fea_base_and_bolts.png`（`1H7VxD9NgR9UPNgiRG0NHVFV-4HqNpa41`）
- 薄弱區高倍率特寫應力雲圖：`stem_v5_weakzones_closeup.png`（`1xI2sEie7_0czIYS8U7NAl80JrVg0BZMp`）、`trek_5330566_weakzones_closeup.png`（`1geNlT0CRoLYDCkT0nQzfGnkgu0Cbw9H5`）
- DFM 工程優化位置圖解：`stem_v5_dfm_annotated.png`（`1leobA4BQAHY0R8iuVM5_t6CIGdeUhX0r`）、`trek_5330566_dfm_annotated.png`（`1KNBVd5fDq6RU3g0jLYOQ9rvyS24NSZ6j`）
- 雙方綜合量化比較儀表板：`stem_v5_vs_trek_comparison.png`（`1FTdBg2vMrC2uB1hrq0vM6UZLXr-51390`）

---

## 2. FEA 求解架構、DOE 規格與虛擬治具條件（可 100% 復現）

### 2.1 工具鏈與網格規模
- **求解器與環境**：Ubuntu 24.04、`gmsh 4.12.1`、`calculix-ccx 2.21`（SPOOLES 直接稀疏求解器）、`python3-skimage`、`python3-scipy`；中文字型使用 `/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc` 與 `NotoSerifCJK-Bold.ttc`。
- **STEM_V5 網格**：12 零件組裝體，**40,285 個 C3D10 二階四面體元素（82,301 節點）**，全元素正 Jacobian 通過。
- **TREK 5330566 網格**：13 零件組裝體，**65,489 個 C3D10 二階四面體元素（121,150 節點）**，下座流形體積誤差 `< 0.1%`。

### 2.2 材料參數與測試 DOE
- **本體材料（6061-T6 鋁合金）**：`E = 68,900 MPa`, `ν = 0.33`, 降伏 `Sy = 276 MPa`, 抗拉 `Su = 310 MPa`, 疲勞極限 `Se ≈ 96 MPa`。
- **緊固件條件 A（10.9 級合金鋼）**：`E = 210,000 MPa`, `ν = 0.30`, `Sy = 940 MPa`, `Sp = 830 MPa`, `Su = 1,040 MPa`；預壓扭力：4×M5×18 `6.0 N·m（6.0 kN/顆）`、M8 樞軸 `16 N·m（10.0 kN）`。
- **緊固件條件 B（12.9 級合金鋼）**：`Sy = 1,100 MPa`, `Sp = 970 MPa`, `Su = 1,220 MPa`；同步比較同扭力（`6 / 16 N·m`）與高扭力（`7.5 N·m / 22 N·m`，對應 `7.5 kN / 13.75 kN`）。
- **測試角度**：`0°` 與 `+30°`。
- **5 步驟載荷（ISO 4210-5 MTB／電輔重載）**：
  - `Step 1`：正交熱縮法施加並校準 4×M5（沿 X）與 M8 樞軸（沿 Y）自由段預壓（空間解耦：`V5` 以 `Z=44 mm`、`TREK` 以 `Z=46 mm` 分區校準）。
  - `LC1`：前彎 L1，`1,600 N @ 向前下方 45°`（ISO 位移門檻 `< 10.0 mm`）。
  - `LC2`：極限前彎 L2，`2,600 N @ 向前下方 45°`（無斷裂／無裂紋）。
  - `LC3`：單側側彎，`1,000 N` 向下施加於虛擬把管偏心 `Y = +320 mm`（等效 `Fz = -1,000 N`＋滾轉力矩 `Mx = -320 N·m`，ISO 含把管門檻 `< 15.0 mm`）。
  - `LC4`：舵管扭轉，`Mz = 50 N·m`（無相對滑移）。
- **應力後處理方法**：全 6 分量應力張量疊加（$\sigma_{\text{total}} = \sigma_{\text{preload}} + \sigma_{\text{load}}$）計算真實 Von Mises 應力；鋁件採 P99 結構應力過濾 `*TIE` 接觸邊界奇異點，螺絲取自由伸長段中段真實軸向＋彎剪峰值。

### 2.3 虛擬測試治具與接觸條件
- **虛擬治具 1（Ø28.6 mm 鋼製測試舵管）**：位於 `(X=0, Y=0)`, `Z = -15..+41 mm`（`E = 210,000 MPa`, `ν = 0.30`），底部 `Z ≤ 0.5 mm` 全固定（`*BOUNDARY: UX=UY=UZ=0`）。
- **虛擬治具 2（Ø31.8 mm 剛性測試把管與耦合點 `REF_BAR`）**：
  - `STEM_V5` 把長 90.0 mm、樞軸 `(-5.0, 0, 68.0)`；`REF_BAR` 為 `0°: (-95.0, 0, 68.0)`、`+30°: (-82.94, 0, 113.0)`，經 `*COUPLING/*DISTRIBUTING`（6 DOF）耦合至把孔內壁 **1,089 個外表面元素**。
  - `TREK 5330566` 把長 80.0 mm、樞軸 `(-11.22, 0, 73.53)`；`REF_BAR` 為 `0°: (-91.18, 0, 73.53)`、`+30°: (-80.46, 0, 113.51)`，經 `*COUPLING/*DISTRIBUTING`（6 DOF）耦合至把孔內壁 **2,385 個外表面元素**。
- **組件貼合接觸**：`STEM_V5` 共 **17 組**、`TREK 5330566` 共 **18 組** `*TIE, ADJUST=NO` 介面。

---

## 3. 核心分析結果速查表（STEM_V5 vs TREK 5330566）

| 關鍵項目 | STEM_V5（新設計） | TREK 5330566（標竿） | 工程判讀 |
|---|---|---|---|
| **+30° 效應（前彎力矩放大）** | 165.5 → 226.0 N·m（+36.6%） | 147.1 → 200.9 N·m（+36.6%） | 可調高把位龍頭必須以 `+30°`（或更高）作為主校核角度 |
| **LC1 / LC2 前彎位移（0° / +30°）** | 0.28 / 0.37 mm；0.45 / 0.60 mm | 0.42 / 0.35 mm；0.67 / 0.57 mm | 雙雙遠低於 10 mm 門檻；V5 0° 硬 33% |
| **LC3 單側側彎 320 mm 推估位移** | **3.50 / 3.48 mm** ✅ | **9.25 / 12.61 mm** ⚠️ | **STEM_V5 側向剛性硬 3.6 倍**（一體前蓋＋箱形上臂完勝） |
| **LC4 扭轉位移（50 N·m）** | **0.08–0.11 mm** | 0.43–0.47 mm | STEM_V5 抗扭剛性高 4.3 倍 |
| **下座本體強度 & 重量** | 叉座 **87–122 MPa（SF 2.27–3.17）**<br>下座重 **227 g（84.1 cm³）** ✅ | 叉座 49–79 MPa（SF 3.48–5.68）<br>下座重 296 g（109.5 cm³） | V5 新下座（含後方架空藏線腔 `<20 MPa`）輕 23% 且強度完全過關 |
| **舵管夾塊（含 6 N·m 預壓）** | 後置夾塊 Solid 12：**163 MPa（SF 1.69）** ✅ | 前置夾塊 5330566C：**534–570 MPa（SF 0.48）** ⚠️ | 後置夾塊避開前彎主拉應力撬動，應力低 3.5 倍 |
| **上臂本體段（LC3 320 N·m）** | **114–127 MPa（SF 2.17–2.42）** ✅ | **296–381 MPa（SF 0.72–0.93）** ⚠️ | V5 閉合箱形螢幕槽遠優於 TREK 開放雙叉口 |
| **上臂－樞軸耳座（+30° LC2 / LC3）** | **527 / 581 MPa（SF 0.52 / 0.47）** ⚠️ | **77.6 / 126 MPa（SF 3.56 / 2.19）** ✅ | **V5 唯一核心短板**：須借鏡 TREK 厚壁全包式耳座補強 |
| **把夾前蓋（LC3 320 N·m）** | **322–356 MPa（SF 0.77–0.86）** ⚠️ | **1,113–1,512 MPa（SF 0.18–0.25）** ❌ | V5 勝 4 倍以上，僅外側耳片局部微超降伏、小改即可過關 |
| **4×M5 夾持螺絲（10.9 → 12.9 @ 6 N·m）** | **SF 1.21 → 1.42** ✅ | SF 1.07 → 1.26 | 同扭力換 12.9 級提升 +17% 餘裕，但 6061-T6 鋁牙（牙深 10 mm）不可鎖破 7.5 N·m |
| **M8 樞軸主心軸（10.9 → 12.9 @ 16 N·m）** | **SF 2.94 → 3.44** ✅ | SF 3.23 → 3.78 ✅ | 建議採用 12.9 級鎖 16–20 N·m 提升防跳齒軸力 |
| **鋁合金結構件總重** | 676 g（含 90 mm 整合錶座上臂 340 g） | 582 g（80 mm 簡約上臂 208 g） | 下座 V5 較輕，差異來自整合儀表座上臂 |

---

## 4. STEM_V5 Rev.2 待辦工程優化清單（Action Items）

1. **【P0 必改｜借鏡 TREK 5330566B】強化上臂樞軸耳座（Solid 26）**
   - 將上臂兩側齒孔外圈壁厚增加 **+1.5–2.0 mm**、耳座與臂身過渡圓角加大至 **R4–R6 mm**（或將可調上臂由 6061-T6 升級為 **7075-T6, `Sy = 503 MPa`**），目標將 +30° LC2/LC3 耳座安全係數拉升至 `SF > 1.5`。
2. **【P1 必改｜修正裝配貼合】收緊後夾塊 Solid 12 內孔尺寸**
   - 實測 `V5.stp` 中 `Solid 12` 內孔為 `Ø29.6 mm`（與 Ø28.6 舵管存在單邊 `0.5 mm` 間隙）、`Solid 17` 下座舵管孔後段為 `Ø30.8 mm`。量產圖面須修正夾持面為貼合 **Ø28.6 (+0.05–0.10) mm**，確保 4×M5 預壓均勻轉換為防滑面壓（6.0 N·m 對應抗扭滑移約 68.6 N·m > ISO 50 N·m）。
3. **【P1 必改｜前蓋耳片微調】把夾前蓋 Solid 40 四孔耳片加厚**
   - 保留一體式寬前蓋 3.6× 側向剛性優勢，將 4 顆螺絲耳座外側壁厚加厚 **+1.0 mm** 並加大內圓角，把 320 N·m 側彎局部應力由 356 MPa 壓回 6061-T6 降伏線（276 MPa）以下。
4. **【P2 緊固件與裝配規範定案】**
   - **M8 樞軸**：選 **12.9 級合金鋼**＋防鬆螺母／螺絲膠，鎖付扭力 **16–20 N·m**。
   - **4×M5×18 舵管螺絲**：選 **10.9 級或 12.9 級**皆可，**圖面務必強制標註鎖付上限 6.0–6.5 N·m**（保護 6061-T6 下座 10 mm 鋁螺紋不滑牙；若規範要求 7.5–8.0 N·m，鋁孔須埋 M5 不鏽鋼 Helicoil 牙套）。

---

## 5. 本地腳本索引（若沿用同 VM 可直接複用）

- **STEM_V5 工作目錄**：`/tmp/fea_v5/`
  - 求解結果：`run_0deg/stem_0deg.frd`、`run_30deg/stem_30deg.frd`、`deep_results.json`
  - 前處理與後處理腳本：`prep_and_mesh.py`、`build_decks.py`、`analyze_fea.py`、`deep_analysis.py`、`render_contours.py`、`fix_dfm_v5.py`
- **TREK 5330566 與對比繪圖目錄**：`/tmp/fea_trek/`
  - 求解結果：`run_0deg/trek_0deg.frd`、`run_30deg/trek_30deg.frd`、`trek_results.json`
  - 繪圖腳本：`render_bcs_and_weakzones.py`（虛擬治具＋施力箭頭圖）、`render_weakzones.py`（薄弱區特寫應力雲圖）、`render_dfm_and_compare.py`（DFM 標註與對比儀表板）

---

## 6. 下一輪對話建議接續起手式

> 「請先讀取 Google Drive `STEM1130` 內的 `STEM_V5_Conversation_Handoff.md` 與 `V5_Rev2.stp`，沿用相同的 ISO 4210-5 MTB DOE（6061-T6 本體、10.9/12.9 級螺絲、0° 與 +30°、Ø28.6 虛擬舵管與 Ø31.8 `REF_BAR` 耦合治具）重新驗證 Rev.2 上臂樞軸耳座、前蓋側耳與 Ø28.6 後夾塊貼合後的應力與安全係數，並與 V5 Rev.1 及 TREK 5330566 更新對照表。」
