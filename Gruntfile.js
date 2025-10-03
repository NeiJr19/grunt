/*
 * Gruntfile configuration
 *
 * This file defines tasks for compiling LESS to CSS and for
 * compressing JavaScript files. The tasks below assume that
 * the required Grunt plugins (`grunt-contrib-less` and
 * `grunt-contrib-uglify`) are installed in the project. If
 * these dependencies are not installed, you can add them
 * using npm: `npm install grunt grunt-contrib-less
 * grunt-contrib-uglify --save-dev`.
 */

module.exports = function (grunt) {
  // Load the plugins that provide the "less" and "uglify" tasks.
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');

  // Project configuration.
  grunt.initConfig({
    // Compile LESS files into CSS.
    less: {
      // The "development" target compiles `styles.less` into `styles.css`.
      development: {
        files: {
          // destination: source
          'styles.css': 'styles.less',
        },
      },
    },

    // Minify/compress JavaScript files.
    uglify: {
      options: {
        // Preserve variable names for easier debugging. Set to true
        // if you want to mangle names for a smaller file.
        mangle: false,
      },
      // Target for JavaScript minification
      my_target: {
        files: {
          // destination: [source]
          'answer.min.js': ['answer.js'],
          'slides_template.min.js': ['slides_template.js'],
          // Minified file for the temperature converter
          'temp_converter.min.js': ['temp_converter.js'],
        },
      },
    },
  });

  // Default task(s). Running `grunt` in the terminal will
  // automatically execute the LESS compilation and JS minification.
  grunt.registerTask('default', ['less', 'uglify']);
};