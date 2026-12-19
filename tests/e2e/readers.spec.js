import { test, expect } from '@playwright/test';

test('E2E-RD-01: create, search, update and archive a reader', async ({ page }) => {
  await page.goto('/readers');
  await expect(page.getByRole('heading', { name: /Hồ sơ độc giả/ })).toBeVisible();
  await page.getByRole('link', { name: 'Thêm độc giả', exact: true }).click();
  await page.getByRole('textbox', { name: 'Mã thẻ', exact: true }).fill('RD001');
  await page.getByRole('textbox', { name: 'Họ và tên', exact: true }).fill('Nguyễn Ánh');
  await page.getByRole('button', { name: 'Thêm độc giả', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Đã thêm độc giả');
  await page.getByRole('searchbox').fill('nguyễn');
  await page.getByRole('button', { name: 'Tìm kiếm' }).click();
  const row = page.getByRole('row').filter({ hasText: 'RD001' });
  await expect(row).toContainText('Nguyễn Ánh');
  await row.getByRole('link', { name: 'Sửa RD001' }).click();
  await page.getByRole('textbox', { name: 'Họ và tên', exact: true }).fill('Nguyễn Ánh cập nhật');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByRole('status')).toContainText('Đã cập nhật độc giả');
  const updated = page.getByRole('row').filter({ hasText: 'RD001' });
  await expect(updated).toContainText('Nguyễn Ánh cập nhật');
  await updated.getByRole('link', { name: 'Xóa mềm RD001' }).click();
  await page.getByRole('button', { name: 'Xác nhận xóa mềm' }).click();
  await expect(page.getByRole('status')).toContainText('Đã xóa mềm độc giả');
  await expect(page.getByRole('row').filter({ hasText: 'RD001' })).toHaveCount(0);
});
