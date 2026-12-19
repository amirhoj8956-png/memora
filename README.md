# MEMORA — هوشمندسازی یادگیری

ساخت فایل نصبی ویندوز **`MEMORA-Setup.exe`** بدون نیاز به نصب هیچ ابزاری روی سیستم شما (تمام بیلد روی سرور GitHub Actions انجام می‌شود).

## مراحل ساخت نسخه ویندوز (.exe)

1. وارد حساب **GitHub** شوید و یک Repository جدید (مثلاً `memora-app`) بسازید.
2. فایل `memora-windows-exe-builder.zip` را روی کامپیوتر Extract کنید.
3. **همه فایل‌ها و پوشه‌ها** (از جمله پوشه مخفی `.github`) را در ریشه Repository آپلود و Commit کنید:
   - `main.js`
   - `preload.js`
   - `package.json`
   - `app/index.html`
   - `.github/workflows/build-exe.yml`
4. وارد تب **Actions** در صفحه Repository شوید.
5. اگر بیلد خودکار شروع نشد، از منوی سمت چپ روی **Build MEMORA Windows Setup** کلیک کرده و دکمه **Run workflow** را بزنید.
6. پس از حدود ۲ تا ۴ دقیقه و سبز شدن تیک بیلد، وارد همان Run شوید و از بخش **Artifacts** فایل **`MEMORA-Setup-Windows`** را دانلود و Extract کنید تا **`MEMORA-Setup.exe`** را نصب نمایید.

## میانبرهای کاربردی
- `Ctrl + Alt + Space`: باز/مینیمایز کردن سریع برنامه در ویندوز
- `Ctrl + K`: جستجوی سریع در دسته‌ها، کارت‌ها، برچسب‌ها و نقشه‌های ذهنی
- `Space`: نمایش پاسخ کارت هنگام مطالعه
- `1` تا `4`: امتیازدهی Again / Hard / Good / Easy
- `E`: ویرایش سریع کارت هنگام مطالعه
- `S`: ستاره‌دار کردن کارت

## نکته درباره پوشه `.github`
اگر در هنگام آپلود از طریق مرورگر پوشه `.github` آپلود نشد، از **GitHub Desktop** یا دستور زیر استفاده کنید تا فایل `.github/workflows/build-exe.yml` حتماً در Repository قرار بگیرد:
```
git add .
git commit -m "Add MEMORA"
git push
```
