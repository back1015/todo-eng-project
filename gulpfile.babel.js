import gulp from "gulp";
import gpug from "gulp-pug";
import sass from "gulp-sass";
import del from "del";
import ws from "gulp-webserver";
import image from "gulp-image";
import autopre from "gulp-autoprefixer";
import miniCss from "gulp-csso";
import changed from "gulp-changed";
import sourcemaps from "gulp-sourcemaps";

sass.compiler = require("node-sass");

// pug -> html
const routers = {
    pug: {
        watch: "src/**/*.pug",
        src: "src/*.pug", // src 바로 하위 파일만 src/**/*.pug src 하위 폴더에 있는 모든 파일
        dest: "build", // 컴파일 완료 후 build 폴더로..이동
    },
    img: {
        src: "src/img/**/*",
        dest: "build/img",
    },
    scss: {
        watch: "src/scss/**/*.scss",
        src: "src/scss/*.scss",
        dest: "build/css",
    },
    js: {
        watch: "src/js/**/*.js",
        src: "src/js/*.js",
        dest: "build/js",
    },
    fonts: {
        src: "src/fonts/**/*.woff",
        dest: "build/fonts",
    },
};
const pug = () =>
    gulp
        .src(routers.pug.src)
        .pipe(gpug({ pretty: true }))
        .pipe(gulp.dest(routers.pug.dest));

const clean = () => del(["build/"]);
const webserver = () => gulp.src("build").pipe(ws({ livereload: true, open: true }));

const img = (done) => {
    gulp.src(routers.img.src).pipe(changed(routers.img.src)).pipe(image()).pipe(gulp.dest(routers.img.dest));

    done();
};

const styles = (done) => {
    gulp.src(routers.scss.src)
        // .pipe(sourcemaps.init())
        .pipe(sass.sync({ outputStyle: "compact" }).on("error", sass.logError))
        // .pipe(sourcemaps.write())
        .pipe(autopre({ overrideBrowserslist: ["last 2 versions"], cascade: false }))
        .pipe(gulp.dest(routers.scss.dest));
    done();
};

const js = () =>
    gulp
        .src(routers.js.src)
        // .pipe(
        // 	bro({
        // 		transform: [babelify.configure({ presets: ['@babel/preset-env'] }), ['uglifyify', { global: true }]],
        // 	}),
        // )
        .pipe(gulp.dest(routers.js.dest));

const font = (done) => {
    gulp.src(routers.fonts.src).pipe(gulp.dest(routers.fonts.dest));
    done();
};

const watch = () => {
    gulp.watch(routers.pug.watch, pug);
    gulp.watch(routers.img.src, img);
    gulp.watch(routers.scss.watch, styles);
    gulp.watch(routers.js.watch, js);
    gulp.watch(routers.fonts.src, font);
};

const prepare = gulp.series([clean, img]);
const assets = gulp.series([pug, styles, js, font]);
// const assets = gulp.series([pug, styles, font]);
const live = gulp.series([webserver, watch]);

export const build = gulp.series([prepare, assets]);
export const dev = gulp.series([build, live]);
