'use strict';

const gulp = require('gulp');
const less = require('gulp-less');
const concat = require('gulp-concat');
const cleanCSS = require('gulp-clean-css');

function fromLess () {
    return gulp.src(['./styles/style.less', './styles/adaptive.less'])
        .pipe(less())
        .pipe(concat('all.css'))
        .pipe(cleanCSS({compatibility: 'ie8'}))
        .pipe(gulp.dest('./dist/'))
}

exports.default = fromLess;

exports.watch = function() {
    gulp.watch(['./styles/style.less', './styles/adaptive.less'], gulp.series('default'));
}
