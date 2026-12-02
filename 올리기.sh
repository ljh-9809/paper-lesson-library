#!/bin/bash
# 서재(OneDrive) -> 이 저장소 -> GitHub Pages. 한 번 돌리면 끝.
# HTML과 목록.js만 올린다. PDF·연구노트(.md)·백업은 올리지 않는다.
set -e
L="/c/Users/wjdgu/OneDrive/문서/논문교육자료"
R="$(cd "$(dirname "$0")" && pwd)"
NOINDEX='<meta name="robots" content="noindex, nofollow">'

find "$R" -mindepth 1 -maxdepth 1 ! -name '.git' ! -name '올리기.sh' ! -name 'README.md' -exec rm -rf {} +

cp "$L/00_목록.html" "$L/목록.js" "$R/"
for d in "$L"/*/; do
  n=$(basename "$d"); [ "$n" = "_만드는법" ] && continue
  ls "$d"*.html >/dev/null 2>&1 || continue
  mkdir -p "$R/$n" && cp "$d"*.html "$R/$n/"
done

# 검색엔진 색인 차단
find "$R" -name '*.html' -print0 | while IFS= read -r -d '' f; do
  grep -qF "$NOINDEX" "$f" || sed -i '0,/<meta charset="utf-8">/s||<meta charset="utf-8">\n<meta name="robots" content="noindex, nofollow">|' "$f"
done
printf 'User-agent: *\nDisallow: /\n' > "$R/robots.txt"
touch "$R/.nojekyll"          # 한글 폴더명이 Jekyll에 걸리지 않게
cp "$R/00_목록.html" "$R/index.html"

cd "$R"
git add -A
if git diff --cached --quiet; then echo "바뀐 게 없다."; exit 0; fi
git commit -q -m "서재 갱신 $(date +%Y-%m-%d)

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
git push -q origin main
echo "올렸다. 1~2분 뒤 반영된다."
