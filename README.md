# Bootstrap 4 to 5 Migration Tool for ClojureScript

Copy the `gulpfile.js` into your project root folder where `package.json` resides.

```
npm install -D gulp@5.0.1 gulp-replace@1.1.4
```

Then, if sources are in `./src`

```
npx gulp migrate
```

If the the fodler name differs

```
npx gulp migrate --src ./src-dir
```

Original repo is here https://github.com/coliff/bootstrap-5-migrate-tool.


