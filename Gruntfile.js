module.exports = function(grunt) {

  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
    uglify: {
      options: {
        compress: {
          global_defs: {
            "DEBUG": false
          },
          dead_code: true
        },
        output: {
          comments: false
        },
        report: 'gzip',
        banner: '/*! <%= pkg.name %> - <%= grunt.template.today("yyyy-mm-dd hh:MM:ss") %> */'
      },
      dist: {
        files: {
          'dist/lebusmagique.min.js': [
            'src/js/main.js'
          ]
        }
      }
    },

    sass: {
      dist: {
        options: {
          style: 'compressed',
          sourcemap: 'none'
        },
        files: {
          'dist/lebusmagique.min.css': 'src/sass/main.scss'
        }
      }
    },

    watch: {
      css: {
        files: 'sass/*',
        tasks: ['sass'],
        options: {
          livereload: true,
        },
      },
      scripts: {
        files: 'js/*',
        tasks: ['uglify']
      }
    },
  });

  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-sass');
  grunt.loadNpmTasks('grunt-contrib-watch');

  grunt.registerTask('default', ['watch']);
  grunt.registerTask('build', ['sass', 'uglify']);

};