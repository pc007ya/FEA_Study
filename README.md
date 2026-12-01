# FEA_Study｜自行車零組件有限元素結構分析資料庫

本儲存庫用於收納自行車與電輔車（E-Bike / EPAC）零組件之 3D 有限元素分析（FEA）模型設定、邊界條件規範、驗證報告、應力雲圖與跨版本／競品對照資料。

## 目錄架構規範

所有分析依「大分類品項 → 專案別 → 版本別」三層收納，各品項主頁面皆須明列該品項的 FEA 邊界條件、載重、受力與固定條件基準：

```text
FEA_Study/
├── README.md                          # 總覽與目錄規範
├── stem/                              # 龍頭（Stem）
│   ├── README.md                      # 龍頭 FEA 邊界條件、載重、受力與固定條件主頁面
│   ├── <project>/                     # 專案別（例：stem-v5、trek-5330566）
│   │   ├── README.md                  # 專案版本演進索引
│   │   ├── rev1/                      # 版本別（報告、圖檔、前處理紀錄）
│   │   └── rev2/                      # 後續改版
│   └── comparisons/                   # 同條件跨專案／對標比較報告
├── handlebar/                         # 車把（Handlebar）
│   └── README.md                      # 車把 FEA 邊界條件、載重、受力與固定條件主頁面
├── frame-ebike/                       # 電輔車車架（FRAME EBIKE）
│   └── README.md                      # 電輔車架 FEA 邊界條件、載重、受力與固定條件主頁面
└── seatpost/                          # 座管（Seatpost）
    └── README.md                      # 座管 FEA 邊界條件、載重、受力與固定條件主頁面
└── fork/                              # 前叉（Fork）
    └── README.md                      # 前叉 FEA 邊界條件、載重、受力與固定條件主頁面
```

## GitHub Pages 網頁導覽

啟用 GitHub Pages（`main` 分支根目錄）後，可透過互動式網頁瀏覽所有品項邊界條件、專案版本報告與高解析應力雲圖：

- 線上導覽入口：`https://pc007ya.github.io/FEA_Study/`
- 目錄設定檔：[catalog.json](./catalog.json)（新增專案或版本時更新此檔即可自動掛載至側邊欄）

## 大分類品項導覽

| 品項分類 | 主頁面（含 FEA 邊界／載重／受力／固定條件） | 參考測試標準 | 目前收錄專案 |
|---|---|---|---|
| 龍頭（Stem） | [stem/README.md](./stem/README.md) | ISO 4210-5 MTB / 電輔重載 | [STEM_V5](./stem/stem-v5/README.md)（Rev.1 完成、Rev.2 規劃中）、[TREK 5330566](./stem/trek-5330566/README.md)（Baseline）、[同條件對標報告](./stem/comparisons/stem-v5-rev1-vs-trek-5330566/STEM_V5_vs_TREK_5330566_Comparison.md) |
| 車把（Handlebar） | [handlebar/README.md](./handlebar/README.md) | ISO 4210-5 | 待建置首個專案 |
| 電輔車車架（FRAME EBIKE） | [frame-ebike/README.md](./frame-ebike/README.md) | ISO 4210-6 / EN 15194 | 待建置首個專案 |
| 座管（Seatpost） | [seatpost/README.md](./seatpost/README.md) | ISO 4210-9 | 待建置首個專案 |
| 前叉（Fork） | [fork/README.md](./fork/README.md) | ISO 4210-6 | 待建置首個專案 |

## 通用求解環境與常用材料參數

- 網格與求解器：Gmsh（C3D10 二階四面體元素，全元素正 Jacobian 驗證）＋ CalculiX `ccx`（SPOOLES 直接稀疏求解器）。
- 常用本體材料：
  - 6061-T6 鋁合金：`E = 68,900 MPa`, `ν = 0.33`, `Sy = 276 MPa`, `Su = 310 MPa`, `Se ≈ 96 MPa`
  - 7075-T6 鋁合金：`E = 71,700 MPa`, `ν = 0.33`, `Sy = 503 MPa`
- 常用合金鋼緊固件：
  - 10.9 級：`E = 210,000 MPa`, `ν = 0.30`, `Sy = 940 MPa`, `Sp = 830 MPa`, `Su = 1,040 MPa`
  - 12.9 級：`E = 210,000 MPa`, `ν = 0.30`, `Sy = 1,100 MPa`, `Sp = 970 MPa`, `Su = 1,220 MPa`
- 大型原始 CAD（`.stp`、`.FCStd`）與求解檔（`.frd`）保存於 Google Drive，本儲存庫收納 Markdown 報告、驗證圖檔與版本索引。