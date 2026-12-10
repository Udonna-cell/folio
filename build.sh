set -e
rm -rf dist/assets
mkdir -p dist
cp -r src/assets dist/assets
pug src/pug/pages/ -o dist
sass src/sass:dist/css
tsc
