# Shell-Drone-Presets

Kho lưu trữ các mẫu pháo hoa trực tuyến dùng chung cho **FDShowStudio** (tải qua jsDelivr CDN).

## Cấu trúc thư mục (đồng bộ 1:1 với `FDShowStudio/data/presets`)

Mỗi mẫu pháo là một thư mục riêng chứa file JSON, ảnh và video của chính mẫu đó để dễ chia sẻ:

```text
Shell-Drone-Presets/
├── catalog.json
├── presets/
│   ├── cloud_golden_willow_palm/
│   │   ├── cloud_golden_willow_palm.json
│   │   ├── cloud_golden_willow_palm.jpg   (tùy chọn)
│   │   └── cloud_golden_willow_palm.webm  (tùy chọn)
│   └── custom_shell_.../
│       ├── custom_shell_....json
│       ├── custom_shell_....jpg
│       └── custom_shell_....webm
└── scripts/
    └── build-catalog.mjs
```

## Cách thêm mẫu pháo mới

1. Copy nguyên thư mục mẫu pháo từ `FDShowStudio/data/presets/<slug>/` dán vào `presets/<slug>/`.
2. Chạy lệnh tạo lại danh mục:
   ```bash
   npm run build:catalog
   ```
3. Commit và push lên nhánh `main`.
