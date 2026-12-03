# Shell-Drone-Presets

Kho lưu trữ các mẫu pháo hoa trực tuyến dùng chung cho **FDShowStudio** (tải qua jsDelivr CDN).

## Cấu trúc thư mục

```text
Shell-Drone-Presets/
├── catalog.json          # Danh mục tự động sinh bởi build-catalog.mjs
├── presets/              # File cấu hình JSON của từng mẫu pháo
├── thumbs/               # Ảnh thumbnail (.jpg / .png / .webp) đặt cùng tên id
├── videos/               # Video xem trước (.webm / .mp4) đặt cùng tên id
└── scripts/
    └── build-catalog.mjs # Script tự động quét và tạo catalog.json
```

## Cách thêm mẫu pháo mới

1. Tạo file JSON trong `presets/<id_mau_phao>.json` (copy từ Custom Preset của FDShowStudio hoặc theo mẫu có sẵn).
2. Tùy chọn: thêm ảnh `thumbs/<id_mau_phao>.jpg` và video `videos/<id_mau_phao>.webm` trùng tên `id`.
3. Chạy lệnh tạo lại danh mục:
   ```bash
   npm run build:catalog
   ```
4. Commit và push lên nhánh `main`.
