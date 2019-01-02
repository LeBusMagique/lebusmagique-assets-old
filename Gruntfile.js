module.exports = function(grunt) {

  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    import: {
      dist: {
        src: 'src/js/main.js',
        dest: 'stage/main.js',
        tasks: ['uglify:dist'],
      },
    },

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
            'stage/main.js'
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
        files: 'src/sass/*',
        tasks: ['sass'],
        options: {
          livereload: true,
        },
      },
      scripts: {
        files: 'stage/*.js',
        tasks: ['uglify:dist']
      },
      import: {
        files: 'src/js/*',
        tasks: ['import:dist']
      }
    },
  });

  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-sass');
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.loadNpmTasks('grunt-import');

  grunt.registerTask('default', ['watch']);
  grunt.registerTask('build', ['sass', 'import', 'uglify']);

};