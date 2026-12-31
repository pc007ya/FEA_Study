# FEA_Study｜自行車零組件有限元素結構分析資料庫

本儲存庫用於收納自行車與電輔車（E-Bike / EPAC）零組件之 3D 有限元素分析（FEA）模型設定、邊界條件規範、驗證報告、應力雲圖與跨版本演進資料。

## 目錄架構規範

所有分析依「大分類品項 → 專案別 → 版本別」三層收納，各品項主頁面皆須明列該品項的 FEA 邊界條件圖示、施力點位置、載重數值與固定條件基準：

```text
FEA_Study/
├── README.md                          # 總覽與目錄規範
├── index.html                         # GitHub Pages 網頁導覽入口
├── catalog.json                       # 網頁側邊欄與品項索引設定檔
├── stem/                              # 龍頭（Stem）
│   ├── README.md                      # 龍頭 FEA 邊界條件、示意圖、施力點與力量主頁
│   ├── images/stem_bc_loads.svg
│   └── <project>/                     # 專案別（例：stem-v5）
│       ├── README.md                  # 專案版本演進索引
│       ├── rev1/                      # 版本別（報告與應力雲圖）
│       └── rev2/                      # 後續改版
├── handlebar/                         # 車把（Handlebar）
│   ├── README.md                      # 車把 FEA 邊界條件、示意圖、施力點與力量主頁
│   └── images/handlebar_bc_loads.svg
├── frame-ebike/                       # 電輔車車架（FRAME EBIKE）
│   ├── README.md                      # 電輔車架 FEA 邊界條件、示意圖、施力點與力量主頁
│   ├── images/frame_ebike_bc_loads.svg
│   └── bb-ufi3-frame-test/         # BB UFI 3.0 車架測試規範與 BTSI 互動計算器
├── seatpost/                          # 座管（Seatpost）
│   ├── README.md                      # 座管 FEA 邊界條件、示意圖、施力點與力量主頁
│   └── images/seatpost_bc_loads.svg
├── fork/                              # 前叉（Fork）
│   ├── README.md                      # 前叉 FEA 邊界條件、示意圖、施力點與力量主頁
│   └── images/fork_bc_loads.svg
├── full-bike-impact/                  # 整車落下與衝擊（Full-Bike Impact）
│   ├── README.md                      # 整車衝擊 FEA 邊界條件、示意圖、配重與初速度主頁
│   └── images/full_bike_impact_bc_loads.svg
└── vibration/                         # 電池與治具震動分析（Vibration）
    ├── README.md                      # 震動機台實測座標、邊界條件與數值總表
    ├── images/vibration_rig_bc_loads.svg
    └── battery-mount-v1/simulator.html # 可調 Hz / Cycle 互動視覺化模擬器
```

## GitHub Pages 網頁導覽

- 線上導覽入口：https://pc007ya.github.io/FEA_Study/
- 目錄設定檔：[catalog.json](./catalog.json)（新增專案或版本時更新此檔即可自動掛載至側邊欄）

## 大分類品項導覽

| 品項分類 | 主頁面（含示意圖／施力點／力量／固定條件） | 參考測試標準 | 目前收錄專案 |
|---|---|---|---|
| 龍頭（Stem） | [stem/README.md](./stem/README.md) | ISO 4210-5 MTB / 電輔重載 | [STEM_V5](./stem/stem-v5/README.md)（Rev.1 完成、Rev.2 規劃中） |
| 車把（Handlebar） | [handlebar/README.md](./handlebar/README.md) | ISO 4210-5 | 待建置首個專案 |
| 電輔車車架（FRAME EBIKE） | [frame-ebike/README.md](./frame-ebike/README.md) | ISO 4210-6:2023 / EN 15194 / BB UFI 3.0 | [BB UFI 3.0 車架測試](./frame-ebike/bb-ufi3-frame-test/README.md) · [BTSI 計算器](./frame-ebike/bb-ufi3-frame-test/btsi_calculator.html) |
| 座管（Seatpost） | [seatpost/README.md](./seatpost/README.md) | ISO 4210-9:2023 | 待建置首個專案 |
| 前叉（Fork） | [fork/README.md](./fork/README.md) | ISO 4210-6:2023 | 待建置首個專案 |
| 整車落下與衝擊（Full-Bike Impact） | [full-bike-impact/README.md](./full-bike-impact/README.md) | E-MTB Drop Test / ISO 4210-6 4.2 | 待建置首個專案 |
| 電池與治具震動（Vibration） | [vibration/README.md](./vibration/README.md) | VibrationMC_1241 (±15 mm @ 10 Hz) | [互動視覺化模擬器](./vibration/battery-mount-v1/simulator.html) |

## 通用求解環境與常用材料參數

- 網格與求解器：Gmsh（C3D10 二階四面體元素，全元素正 Jacobian 驗證）＋ CalculiX `ccx`（SPOOLES 直接稀疏求解器）。
- 常用本體材料：
  - 6061-T6 鋁合金：`E = 68,900 MPa`, `ν = 0.33`, `Sy = 276 MPa`, `Su = 310 MPa`, `Se ≈ 96 MPa`
  - 7075-T6 鋁合金：`E = 71,700 MPa`, `ν = 0.33`, `Sy = 503 MPa`
- 常用合金鋼緊固件：
  - 10.9 級：`E = 210,000 MPa`, `ν = 0.30`, `Sy = 940 MPa`, `Sp = 830 MPa`, `Su = 1,040 MPa`
  - 12.9 級：`E = 210,000 MPa`, `ν = 0.30`, `Sy = 1,100 MPa`, `Sp = 970 MPa`, `Su = 1,220 MPa`
- 大型原始 CAD（`.stp`、`.FCStd`）與求解檔（`.frd`）保存於 Google Drive，本儲存庫收納 Markdown 報告、驗證圖檔與版本索引。