UPDATE projects
SET summary = 'Trang giới thiệu hải sản nuôi hồ nước lợ ở Thuận An, Huế.', problem = '', updated_at = CURRENT_TIMESTAMP
WHERE slug = 'tan-an-fish';

INSERT INTO project_media (project_id, kind, url, alt, poster, sort_order)
SELECT id, 'video', '/videos/tan-an-fish-promo/video.m3u8', 'Video promo · 20 giây', '/projects/tan-an-fish-promo.webp', 1
FROM projects WHERE slug = 'tan-an-fish'
UNION ALL
SELECT id, 'video', '/videos/tan-an-fish-luot-trang/video.m3u8', 'Lướt cả trang · 40 giây', '/projects/tan-an-fish-luot-trang.webp', 2
FROM projects WHERE slug = 'tan-an-fish';
