# BB eBike UFI 3.0 車架測試規範與 FEA 邊界條件

本頁整理 BB eBike 系統 UFI 3.0 介面車架（適用 BDU47YY 與 BDG47YY 系統）之靜態頭管剛性測試（BTSI）與動態疲勞測試（ISO 4210-6 / EN 17404）邊界條件、治具約束、施力規格、FEM 模擬剛性目標與互動計算工具。

> [!WARNING]
> 本頁所引用之原始測試文件（`BB UFI 3.0 測試規範 V4.0`）與計算表（`OEM_Frame_Stiffness_v9.0.xlsx`）標註受 NDA 保護。原始 PDF、Excel、Steel Dummy STEP 與 FEM 剛性矩陣（`.mtx` / `.bdf`）僅保留於內部 Google Drive，不納入本公開儲存庫。

- 互動試算工具：[BB Head Tube Stiffness & BTSI 計算器](./btsi_calculator.html)（內建 `OEM_Frame_Stiffness_v9.0.xlsx` 官方公式與各介面門檻判定）

---

## 1. 靜態頭管剛性測試與 BTSI 指標（Static Head Tube Stiffness Test）

![BB UFI 3.0 靜態頭管剛性測試與 BTSI 邊界條件示意圖](./images/bb_ufi3_stiffness_bc.svg)

### 1.1 測試目的與判定邏輯
BB UFI 3.0 系統透過評估「未安裝 Steel Dummy」與「安裝 Steel Dummy（以標準扭力鎖附）」兩種狀態下的車架頭管扭轉剛性差值，計算 **BTSI（BB Torsional Stiffness Index）**。若車架本身過軟而過度依賴馬達殼體承擔扭轉負荷，BTSI 會超過上限，導致馬達鎖點與殼體在長期騎乘中承受異常應力。

### 1.2 治具固定與邊界條件（Section 5.1）
1. **車架擺放方位**：車架側躺，驅動側（Drive Side）朝向測試平台。
2. **後勾爪固定（Rear Dropout Fixation）**：後勾爪三向平動完全約束（`UX = UY = UZ = 0`），僅允許繞後軸心自由旋轉。
3. **頭管垂向支承（Hemisphere Support）**：於頭管中點下方設置半球形點支承，約束垂直方向（`UZ = 0`）並避免引入額外彎矩。
4. **下管側向防滑支承（Downtube Side Support）**：於下管側面設置輔助止擋，防止施力時車架從半球形支承上滑脫。
5. **全避震車架後避震器（Full-Suspension Rear Shock）**：拆除後避震器並以剛性連桿取代，連桿長度設定於 **20% SAG** 對應眼距。

### 1.3 施力、量測與校正程序
- **施力負荷**：於距頭管中心 `b = 1,000 mm` 的剛性桿端垂直施加 `F = 98.1 N`（10 kg 砝碼）。
- **位移量測**：於距頭管中心 `a = 400–700 mm` 處架設百分表／位移計（在量程內盡量加大 `a` 以提升角位移解析度）。
- **剛性桿校正位移（`Δx_CAL`）**：單獨固定剛性桿施加相同 `98.1 N` 負荷，量測桿件自身撓度 `Δx_CAL`，後續計算須予以扣除。
- **量測流程**：
  1. **無 Steel Dummy 狀態**：預載 2 分鐘 → 卸載歸零 → 載重 2 分鐘並讀取位移，重複 3 次取平均值 `avg(Δx_without)`。
  2. **安裝 Steel Dummy 狀態**：依標準扭力 **`30 N·m ± 2 N·m`**（工具精度 `< 5%`）鎖附 Steel Dummy，重複上述預載與 3 次量測，取得 `avg(Δx_with)`。

### 1.4 官方計算公式（`OEM_Frame_Stiffness_v9.0.xlsx`）

頭管扭轉剛性 $k_{\mathrm{HT}}$（單位：$\mathrm{N\cdot m/^\circ}$）：

$$k_{\mathrm{HT}} = \frac{\left(\frac{b}{1000}\right) \cdot F}{\arctan\!\left(\frac{\overline{\Delta x} - \Delta x_{\mathrm{CAL}}}{a}\right) \cdot \frac{180}{\pi}}$$

BTSI 指標（無因次）：

$$\mathrm{BTSI} = \frac{\left(\frac{1000}{k_{\mathrm{HT,\,without}}}\right) - \left(\frac{1000}{k_{\mathrm{HT,\,with}}}\right)}{3.2}$$

### 1.5 各介面 BTSI 合格門檻（V9.0）

| 驅動單元介面世代 | 適用馬達型號 | 合格門檻（PASS） | 判定說明 |
|---|---|---|---|
| **UFI 3.0** | **BDU47YY** | `BTSI ≤ 1.1` | `> 1.1` 判定車架過軟（Too Soft） |
| **UFI 3.0** | **BDG47YY** | `BTSI ≤ 0.8` | `> 0.8` 判定車架過軟（Too Soft） |
| UFI 2.0（參考對照） | BDU31 / 34 / 38YY | `BTSI ≤ 1.2` | `> 1.2` 判定車架過軟（Too Soft） |

---

## 2. 動態疲勞測試與馬達 FEM 等效剛性目標（Section 3 & 4）

### 2.1 標準與組裝規範（ISO 4210-6 / EN 17404）
- **鎖附扭力**：所有馬達固定螺栓統一採用 **`30 N·m ± 2 N·m`**，扭力扳手量測精度須優於 `5%`。
- **UFI 3.0 標準安裝套件（Mounting Kit）**：
  - `2x Friction Sleeve`（帶金字塔紋防滑凸點，須以手動壓床於平塊上壓入）
  - `Adapter Narrow to Wide`（窄介面轉寬介面轉接座）
  - `Special Screw`（Long `80.5 mm` / Short `68.7 mm`）
  - `Socket Insert`（Long `16.8 mm` / Short `11.6 mm`）
  - `Special Nut`
- **耗材更換規定**：每完成一次 ISO 4210-6 Clause 4.3 踏頻疲勞測試後，**Friction Sleeves、專用螺絲、專用螺母與 Drive Unit 均須全數更換**，不得沿用至下一測試樣品。

### 2.2 動態測試假塊（Dynamic Dummy）FEM 邊界條件與剛性目標（Section 4.1.1）
進行車架動態測試或建立 FEA 簡化馬達模型時，馬達假塊須與真實 Drive Unit 具備一致的縱向與扭轉剛性：

- **FEM 校核邊界條件**：固定 Drive Unit 後方鎖孔（Rear Boreholes），於前方鎖孔中點（Midpoint of Front Bore）**分別獨立施加**：
  1. 縱向拉／壓力：`F = 10 kN`
  2. 水平面扭轉力矩：`M_horiz = 10 N·m`
  3. 垂直面扭轉力矩：`M_vert = 10 N·m`

| 驅動單元版本 | 縱向剛性（Longitudinal） | 水平扭轉剛性（Torsional Horiz.） | 垂直扭轉剛性（Torsional Vert.） | 內部 FEM 剛性矩陣參考 |
|---|---|---|---|---|
| **BDU4741 (Version 1)** | `61 kN/mm` | `910 N·m/°` | `510 N·m/°` | `BDU4741_MTX.mtx`（Drive） |
| **BDU4742 (Version 2)** | `61 kN/mm` | `1,141 N·m/°` | `715 N·m/°` | `BDU4742_MTX.mtx`（Drive） |
| **BDG47YY** | `44 kN/mm` | `489 N·m/°` | `489 N·m/°` | `BDG47_MTX.mtx` / `.bdf`（Drive） |

---

## 3. 靜態測試 Steel Dummy 關鍵幾何規格（Section 3.2）

若需自製或於 FEA 中建立 UFI 3.0 靜態剛性測試用鋼製假塊（Steel Dummy），關鍵加工尺寸如下：

| 參數項目 | BDU47YY（Narrow） | BDG47YY | 備註 |
|---|---|---|---|
| 假塊寬度 | `53.7 ± 0.1 mm` | `53.7 ± 0.1 mm` | 材質：結構鋼 |
| 安裝鎖孔直徑 | `Ø11.5 (+0.08 / 0) mm` | `Ø11.5 (+0.08 / 0) mm` | 對應標準套筒與螺絲 |
| 三孔中心距（邊長 1） | `120.0 ± 0.05 mm` | `61.12 ± 0.05 mm` | 原始 STEP 存於內部 Drive |
| 三孔中心距（邊長 2） | `56.0 ± 0.05 mm` | `59.66 ± 0.05 mm` | — |
| 三孔中心距（邊長 3） | `173.3 ± 0.05 mm` | `117.96 ± 0.05 mm` | — |

---

## 4. FEA 建模與實測對標檢核清單

1. **對標方式**：於 FEA 中對同一車架模型分別執行「不裝假塊」與「裝設 Steel Dummy（`E = 210 GPa`，鎖點以剛性耦合模擬 `30 N·m` 夾持）」兩組靜力分析，提取距頭管中心 `a` 處的垂向位移（此時 `Δx_CAL = 0`），直接代入 [BTSI 計算器](./btsi_calculator.html) 預估實測 BTSI。
2. **誤差來源檢查**：
   - 頭管半球支承若誤設為全固支（固定 `RX/RY/RZ`），會人為高估 `k_HT` 並低估 BTSI。
   - 忘記扣除剛性桿自身撓度 `Δx_CAL` 會導致 `k_HT_without` 與 `k_HT_with` 同時偏低。
   - 全避震車架若未鎖定於 `20% SAG` 或轉點軸承間隙過大，會造成 3 次重複量測離散度超標。
