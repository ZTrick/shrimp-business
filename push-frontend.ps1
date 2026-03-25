$gitPath = "D:\zll\work\software\git\bin\git.exe"

cd D:\zll\work\projects\shrimp-business

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Frontend Code Upload to GitHub" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Step 1: Initialize Git repository..." -ForegroundColor Yellow
& $gitPath init
Write-Host "OK" -ForegroundColor Green
Write-Host ""

Write-Host "Step 2: Configure user info..." -ForegroundColor Yellow
& $gitPath config --global user.name "ZTrick"
& $gitPath config --global user.email "your-email@example.com"
Write-Host "OK" -ForegroundColor Green
Write-Host ""

Write-Host "Step 3: Add all files..." -ForegroundColor Yellow
& $gitPath add .
Write-Host "OK" -ForegroundColor Green
Write-Host ""

Write-Host "Step 4: Commit code..." -ForegroundColor Yellow
& $gitPath commit -m "Initial commit: shrimp-business frontend"
Write-Host "OK" -ForegroundColor Green
Write-Host ""

Write-Host "Step 5: Add remote repository..." -ForegroundColor Yellow
& $gitPath remote add origin https://github.com/ZTrick/shrimp-business.git
Write-Host "OK" -ForegroundColor Green
Write-Host ""

Write-Host "Step 6: Rename branch..." -ForegroundColor Yellow
& $gitPath branch -M main
Write-Host "OK" -ForegroundColor Green
Write-Host ""

Write-Host "Step 7: Push code to GitHub..." -ForegroundColor Yellow
& $gitPath push -u origin main
Write-Host "OK" -ForegroundColor Green
Write-Host ""

Write-Host "================================" -ForegroundColor Cyan
Write-Host "SUCCESS: Frontend code uploaded!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Repository: https://github.com/ZTrick/shrimp-business" -ForegroundColor Cyan
Write-Host ""
