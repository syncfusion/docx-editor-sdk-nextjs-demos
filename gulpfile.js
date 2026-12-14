var gulp = require('gulp');
var fs = require('fs');
var path = require('path');
var spawn = require('child_process').spawn;

var projectRoot = __dirname;
var themeSource = path.join(projectRoot, 'node_modules', '@syncfusion', 'ej2');
var themeDestination = path.join(projectRoot, 'public', 'styles', 'ej2');
var sampleSource = path.join(projectRoot, 'src', 'app', '[theme]');
var sampleDestination = path.join(projectRoot, 'public', 'src');

gulp.task('styles', function () {
    if (!fs.existsSync(themeSource)) {
        throw new Error('Syncfusion theme package was not found. Run npm install before gulp serve.');
    }

    var themeFiles = fs.readdirSync(themeSource)
        .filter(function (file) {
            return /\.css$/i.test(file);
        })
        .map(function (file) {
            return path.join(themeSource, file);
        });

    if (!themeFiles.length) {
        throw new Error('No Syncfusion theme CSS files were found in ' + themeSource);
    }

    return gulp.src(themeFiles).pipe(gulp.dest(themeDestination));
});

gulp.task('src-ship', function (done) {
    if (!fs.existsSync(sampleSource)) {
        return done(new Error('Sample source directory was not found: ' + sampleSource));
    }

    fs.cpSync(sampleSource, sampleDestination, { recursive: true });
    done();
});

gulp.task('serve', gulp.series('styles', 'src-ship', function (done) {
    var nextCli = require.resolve('next/dist/bin/next');
    var server = spawn(process.execPath, [nextCli, 'dev'], {
        cwd: projectRoot,
        env: Object.assign({}, process.env, {
            NEXT_DIST_DIR: process.env.NEXT_DIST_DIR || '.next-gulp'
        }),
        stdio: 'inherit'
    });
    var finished = false;

    function finish(error) {
        if (!finished) {
            finished = true;
            done(error);
        }
    }

    server.once('error', finish);
    server.once('exit', function (code, signal) {
        if (signal === 'SIGINT' || signal === 'SIGTERM') {
            finish();
        } else if (code !== 0) {
            finish(new Error('Next.js development server exited with code ' + code));
        } else {
            finish();
        }
    });
}));
