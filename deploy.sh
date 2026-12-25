#!/bin/bash
# Đóng dấu phiên bản rồi đưa lên GitHub: bash deploy.sh "nội dung thay đổi"
set -e
cd "$(dirname "$0")"
V=$(date +%Y%m%d%H%M%S)
sed -i -E "s/(\?v=|GP_VER=')[0-9A-Za-z_]+/\1$V/g" index.html
echo "$V" > version.txt
git add -A
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "$1"
git -c push.negotiate=true push origin main 2>&1 | tail -1
echo "version $V"
